(()=>{var nc="187",Xs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},qs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},mf=0,su=1,gf=2;var dr=1,ic=2,oa=3,Ys=0,An=1,Xn=2,fr=0,la=1,ru=2,au=3,ou=4,xf=5;var pr=100,_f=101,yf=102,vf=103,Mf=104,Sf=200,bf=201,Ef=202,wf=203,lu=204,cu=205,Tf=206,Af=207,Rf=208,Cf=209,Pf=210,If=211,Lf=212,Nf=213,Df=214,_l=0,yl=1,vl=2,Yr=3,Ml=4,Sl=5,bl=6,El=7,hu=0,Uf=1,Of=2,Wi=0,uu=1,du=2,fu=3,mo=4,pu=5,mu=6,gu=7;var xu=300,mr=301,ca=302,sc=303,rc=304,wl=1e3,Hi=1001,Tl=1002,xn=1003,Ff=1004;var go=1005;var Vn=1006,ac=1007;var fs=1008;var Zn=1009,_u=1010,yu=1011,ha=1012,oc=1013,Ci=1014,_i=1015,Pi=1016,lc=1017,cc=1018,gr=1020,vu=35902,Mu=35899,Su=1021,bu=1022,Ii=1023,as=1026,ps=1027,hc=1028,uc=1029,Zs=1030,dc=1031;var fc=1033,xo=33776,_o=33777,yo=33778,vo=33779,pc=35840,mc=35841,gc=35842,xc=35843,_c=36196,yc=37492,vc=37496,Mc=37488,Sc=37489,Mo=37490,bc=37491,Ec=37808,wc=37809,Tc=37810,Ac=37811,Rc=37812,Cc=37813,Pc=37814,Ic=37815,Lc=37816,Nc=37817,Dc=37818,Uc=37819,Oc=37820,Fc=37821,Bc=36492,kc=36494,zc=36495,Hc=36283,Gc=36284,So=36285,Vc=36286;var Ya=2300,Al=2301,gl=2302,$h=2303,Kh=2400,jh=2401,Qh=2402;var Bf=3200;var Wc=0,kf=1,ms="",ln="srgb",Za="srgb-linear",Ja="linear",He="srgb";var xl=7680;var zf=519,Hf=512,Gf=513,Vf=514,Eu=515,Wf=516,Xf=517,wu=518,Tu=519,qf=35044;var Au="300 es",pi=2e3,Zr=2001;function Dm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Um(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function $a(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yf(){let i=$a("canvas");return i.style.display="block",i}var Ud={},Jr=null;function Ru(...i){let t="THREE."+i.shift();Jr?Jr("log",t,...i):console.log(t,...i)}function Zf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function pe(...i){i=Zf(i);let t="THREE."+i.shift();if(Jr)Jr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ve(...i){i=Zf(i);let t="THREE."+i.shift();if(Jr)Jr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ga(...i){let t=i.join(" ");t in Ud||(Ud[t]=!0,pe(...i))}function Jf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var $f={[_l]:_l,[vl]:bl,[Ml]:Ml,[Yr]:Sl,[yl]:yl,[bl]:vl,[El]:El,[Sl]:Yr},Ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Od=1234567,Va=Math.PI/180,$r=180/Math.PI;function ua(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]+"-"+Un[t&255]+Un[t>>8&255]+"-"+Un[t>>16&15|64]+Un[t>>24&255]+"-"+Un[e&63|128]+Un[e>>8&255]+"-"+Un[e>>16&255]+Un[e>>24&255]+Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]).toLowerCase()}function Ce(i,t,e){return Math.max(t,Math.min(e,i))}function Cu(i,t){return(i%t+t)%t}function Om(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Fm(i,t,e){return i!==t?(e-i)/(t-i):0}function Wa(i,t,e){return(1-e)*i+e*t}function Bm(i,t,e,n){return Wa(i,t,1-Math.exp(-e*n))}function km(i,t=1){return t-Math.abs(Cu(i,t*2)-t)}function zm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Hm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Gm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Vm(i,t){return i+Math.random()*(t-i)}function Wm(i){return i*(.5-Math.random())}function Xm(i){i!==void 0&&(Od=i);let t=Od+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function qm(i){return i*Va}function Ym(i){return i*$r}function Zm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Jm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Pu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function $m(i,t,e,n,s){let r=Math.cos,a=Math.sin,l=r(e/2),h=a(e/2),u=r((t+n)/2),f=a((t+n)/2),p=r((t-n)/2),m=a((t-n)/2),d=r((n-t)/2),y=a((n-t)/2);switch(s){case"XYX":i.set(l*f,h*p,h*m,l*u);break;case"YZY":i.set(h*m,l*f,h*p,l*u);break;case"ZXZ":i.set(h*p,h*m,l*f,l*u);break;case"XZX":i.set(l*f,h*y,h*d,l*u);break;case"YXY":i.set(h*d,l*f,h*y,l*u);break;case"ZYZ":i.set(h*y,h*d,l*f,l*u);break;default:pe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Iu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kf(i,t){if(t.constructor===Float32Array)return i;let e=Iu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function jf(i,t){if(t.constructor===Float32Array)return i;let e=Iu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Lu={DEG2RAD:Va,RAD2DEG:$r,generateUUID:ua,clamp:Ce,euclideanModulo:Cu,mapLinear:Om,inverseLerp:Fm,lerp:Wa,damp:Bm,pingpong:km,smoothstep:zm,smootherstep:Hm,randInt:Gm,randFloat:Vm,randFloatSpread:Wm,seededRandom:Xm,degToRad:qm,radToDeg:Ym,isPowerOfTwo:Zm,ceilPowerOfTwo:Jm,floorPowerOfTwo:Pu,setQuaternionFromProperEuler:$m,normalize:jf,denormalize:Kf},te=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ii=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let h=n[s+0],u=n[s+1],f=n[s+2],p=n[s+3],m=r[a+0],d=r[a+1],y=r[a+2],T=r[a+3];if(p!==T||h!==m||u!==d||f!==y){let _=h*m+u*d+f*y+p*T;_<0&&(m=-m,d=-d,y=-y,T=-T,_=-_);let x=1-l;if(_<.9995){let R=Math.acos(_),U=Math.sin(R);x=Math.sin(x*R)/U,l=Math.sin(l*R)/U,h=h*x+m*l,u=u*x+d*l,f=f*x+y*l,p=p*x+T*l}else{h=h*x+m*l,u=u*x+d*l,f=f*x+y*l,p=p*x+T*l;let R=1/Math.sqrt(h*h+u*u+f*f+p*p);h*=R,u*=R,f*=R,p*=R}}t[e]=h,t[e+1]=u,t[e+2]=f,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],h=n[s+1],u=n[s+2],f=n[s+3],p=r[a],m=r[a+1],d=r[a+2],y=r[a+3];return t[e]=l*y+f*p+h*d-u*m,t[e+1]=h*y+f*m+u*p-l*d,t[e+2]=u*y+f*d+l*m-h*p,t[e+3]=f*y-l*p-h*m-u*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,h=Math.sin,u=l(n/2),f=l(s/2),p=l(r/2),m=h(n/2),d=h(s/2),y=h(r/2);switch(a){case"XYZ":this._x=m*f*p+u*d*y,this._y=u*d*p-m*f*y,this._z=u*f*y+m*d*p,this._w=u*f*p-m*d*y;break;case"YXZ":this._x=m*f*p+u*d*y,this._y=u*d*p-m*f*y,this._z=u*f*y-m*d*p,this._w=u*f*p+m*d*y;break;case"ZXY":this._x=m*f*p-u*d*y,this._y=u*d*p+m*f*y,this._z=u*f*y+m*d*p,this._w=u*f*p-m*d*y;break;case"ZYX":this._x=m*f*p-u*d*y,this._y=u*d*p+m*f*y,this._z=u*f*y-m*d*p,this._w=u*f*p+m*d*y;break;case"YZX":this._x=m*f*p+u*d*y,this._y=u*d*p+m*f*y,this._z=u*f*y-m*d*p,this._w=u*f*p-m*d*y;break;case"XZY":this._x=m*f*p-u*d*y,this._y=u*d*p-m*f*y,this._z=u*f*y+m*d*p,this._w=u*f*p+m*d*y;break;default:pe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],h=e[9],u=e[2],f=e[6],p=e[10],m=n+l+p;if(m>0){let d=.5/Math.sqrt(m+1);this._w=.25/d,this._x=(f-h)*d,this._y=(r-u)*d,this._z=(a-s)*d}else if(n>l&&n>p){let d=2*Math.sqrt(1+n-l-p);this._w=(f-h)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+u)/d}else if(l>p){let d=2*Math.sqrt(1+l-n-p);this._w=(r-u)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(h+f)/d}else{let d=2*Math.sqrt(1+p-n-l);this._w=(a-s)/d,this._x=(r+u)/d,this._y=(h+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,h=e._y,u=e._z,f=e._w;return this._x=n*f+a*l+s*u-r*h,this._y=s*f+a*h+r*l-n*u,this._z=r*f+a*u+n*h-s*l,this._w=a*f-n*l-s*h-r*u,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let h=1-e;if(l<.9995){let u=Math.acos(l),f=Math.sin(u);h=Math.sin(h*u)/f,e=Math.sin(e*u)/f,this._x=this._x*h+n*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+a*e,this._onChangeCallback()}else this._x=this._x*h+n*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,h=t.w,u=2*(a*s-l*n),f=2*(l*e-r*s),p=2*(r*n-a*e);return this.x=e+h*u+a*p-l*f,this.y=n+h*f+l*u-r*p,this.z=s+h*p+r*f-a*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,h=e.z;return this.x=s*h-r*l,this.y=r*a-n*h,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Th.copy(this).projectOnVector(t),this.sub(Th)}reflect(t){return this.sub(Th.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Th=new G,Fd=new ii,Ee=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,l,h,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,h,u)}set(t,e,n,s,r,a,l,h,u){let f=this.elements;return f[0]=t,f[1]=s,f[2]=l,f[3]=e,f[4]=r,f[5]=h,f[6]=n,f[7]=a,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],h=n[6],u=n[1],f=n[4],p=n[7],m=n[2],d=n[5],y=n[8],T=s[0],_=s[3],x=s[6],R=s[1],U=s[4],C=s[7],k=s[2],D=s[5],v=s[8];return r[0]=a*T+l*R+h*k,r[3]=a*_+l*U+h*D,r[6]=a*x+l*C+h*v,r[1]=u*T+f*R+p*k,r[4]=u*_+f*U+p*D,r[7]=u*x+f*C+p*v,r[2]=m*T+d*R+y*k,r[5]=m*_+d*U+y*D,r[8]=m*x+d*C+y*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],h=t[6],u=t[7],f=t[8];return e*a*f-e*l*u-n*r*f+n*l*h+s*r*u-s*a*h}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],h=t[6],u=t[7],f=t[8],p=f*a-l*u,m=l*h-f*r,d=u*r-a*h,y=e*p+n*m+s*d;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/y;return t[0]=p*T,t[1]=(s*u-f*n)*T,t[2]=(l*n-s*a)*T,t[3]=m*T,t[4]=(f*e-s*h)*T,t[5]=(s*r-l*e)*T,t[6]=d*T,t[7]=(n*h-u*e)*T,t[8]=(a*e-n*r)*T,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let h=Math.cos(r),u=Math.sin(r);return this.set(n*h,n*u,-n*(h*a+u*l)+a+t,-s*u,s*h,-s*(-u*a+h*l)+l+e,0,0,1),this}scale(t,e){return Ga("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ah.makeScale(t,e)),this}rotate(t){return Ga("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ah.makeRotation(-t)),this}translate(t,e){return Ga("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ah.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ah=new Ee,Bd=new Ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kd=new Ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Km(){let i={enabled:!0,workingColorSpace:Za,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===He&&(s.r=rs(s.r),s.g=rs(s.g),s.b=rs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===He&&(s.r=qr(s.r),s.g=qr(s.g),s.b=qr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ms?Ja:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Za]:{primaries:t,whitePoint:n,transfer:Ja,toXYZ:Bd,fromXYZ:kd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:n,transfer:He,toXYZ:Bd,fromXYZ:kd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}var Ne=Km();function rs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Lr,Rl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Lr===void 0&&(Lr=$a("canvas")),Lr.width=t.width,Lr.height=t.height;let s=Lr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Lr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$a("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=rs(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(rs(e[n]/255)*255):e[n]=rs(e[n]);return{data:e,width:t.width,height:t.height}}else return pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},jm=0,Kr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=ua(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Rh(s[a].image)):r.push(Rh(s[a]))}else r=Rh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Rh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Rl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(pe("Texture: Unable to serialize Texture."),{})}var Qm=0,Ch=new G,Wn=class i extends Ai{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Hi,s=Hi,r=Vn,a=fs,l=Ii,h=Zn,u=i.DEFAULT_ANISOTROPY,f=ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=ua(),this.name="",this.source=new Kr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=h,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ch).x}get height(){return this.source.getSize(Ch).y}get depth(){return this.source.getSize(Ch).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){pe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){pe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wl:t.x=t.x-Math.floor(t.x);break;case Hi:t.x=t.x<0?0:1;break;case Tl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wl:t.y=t.y-Math.floor(t.y);break;case Hi:t.y=t.y<0?0:1;break;case Tl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=xu;Wn.DEFAULT_ANISOTROPY=1;var an=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,h=t.elements,u=h[0],f=h[4],p=h[8],m=h[1],d=h[5],y=h[9],T=h[2],_=h[6],x=h[10];if(Math.abs(f-m)<.01&&Math.abs(p-T)<.01&&Math.abs(y-_)<.01){if(Math.abs(f+m)<.1&&Math.abs(p+T)<.1&&Math.abs(y+_)<.1&&Math.abs(u+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let U=(u+1)/2,C=(d+1)/2,k=(x+1)/2,D=(f+m)/4,v=(p+T)/4,A=(y+_)/4;return U>C&&U>k?U<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(U),s=D/n,r=v/n):C>k?C<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),n=D/s,r=A/s):k<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(k),n=v/r,s=A/r),this.set(n,s,r,e),this}let R=Math.sqrt((_-y)*(_-y)+(p-T)*(p-T)+(m-f)*(m-f));return Math.abs(R)<.001&&(R=1),this.x=(_-y)/R,this.y=(p-T)/R,this.z=(m-f)/R,this.w=Math.acos((u+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this.w=Ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this.w=Ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cl=class extends Ai{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new an(0,0,t,e),this.scissorTest=!1,this.viewport=new an(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Wn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Kr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends Cl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ka=class extends Wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pl=class extends Wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Fe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,l,h,u,f,p,m,d,y,T,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,h,u,f,p,m,d,y,T,_)}set(t,e,n,s,r,a,l,h,u,f,p,m,d,y,T,_){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=l,x[13]=h,x[2]=u,x[6]=f,x[10]=p,x[14]=m,x[3]=d,x[7]=y,x[11]=T,x[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Nr.setFromMatrixColumn(t,0).length(),r=1/Nr.setFromMatrixColumn(t,1).length(),a=1/Nr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),h=Math.cos(s),u=Math.sin(s),f=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let m=a*f,d=a*p,y=l*f,T=l*p;e[0]=h*f,e[4]=-h*p,e[8]=u,e[1]=d+y*u,e[5]=m-T*u,e[9]=-l*h,e[2]=T-m*u,e[6]=y+d*u,e[10]=a*h}else if(t.order==="YXZ"){let m=h*f,d=h*p,y=u*f,T=u*p;e[0]=m+T*l,e[4]=y*l-d,e[8]=a*u,e[1]=a*p,e[5]=a*f,e[9]=-l,e[2]=d*l-y,e[6]=T+m*l,e[10]=a*h}else if(t.order==="ZXY"){let m=h*f,d=h*p,y=u*f,T=u*p;e[0]=m-T*l,e[4]=-a*p,e[8]=y+d*l,e[1]=d+y*l,e[5]=a*f,e[9]=T-m*l,e[2]=-a*u,e[6]=l,e[10]=a*h}else if(t.order==="ZYX"){let m=a*f,d=a*p,y=l*f,T=l*p;e[0]=h*f,e[4]=y*u-d,e[8]=m*u+T,e[1]=h*p,e[5]=T*u+m,e[9]=d*u-y,e[2]=-u,e[6]=l*h,e[10]=a*h}else if(t.order==="YZX"){let m=a*h,d=a*u,y=l*h,T=l*u;e[0]=h*f,e[4]=T-m*p,e[8]=y*p+d,e[1]=p,e[5]=a*f,e[9]=-l*f,e[2]=-u*f,e[6]=d*p+y,e[10]=m-T*p}else if(t.order==="XZY"){let m=a*h,d=a*u,y=l*h,T=l*u;e[0]=h*f,e[4]=-p,e[8]=u*f,e[1]=m*p+T,e[5]=a*f,e[9]=d*p-y,e[2]=y*p-d,e[6]=l*f,e[10]=T*p+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tg,t,eg)}lookAt(t,e,n){let s=this.elements;return Qn.subVectors(t,e),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),Ns.crossVectors(n,Qn),Ns.lengthSq()===0&&(Math.abs(n.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),Ns.crossVectors(n,Qn)),Ns.normalize(),Yo.crossVectors(Qn,Ns),s[0]=Ns.x,s[4]=Yo.x,s[8]=Qn.x,s[1]=Ns.y,s[5]=Yo.y,s[9]=Qn.y,s[2]=Ns.z,s[6]=Yo.z,s[10]=Qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],h=n[8],u=n[12],f=n[1],p=n[5],m=n[9],d=n[13],y=n[2],T=n[6],_=n[10],x=n[14],R=n[3],U=n[7],C=n[11],k=n[15],D=s[0],v=s[4],A=s[8],tt=s[12],X=s[1],J=s[5],et=s[9],lt=s[13],q=s[2],ct=s[6],dt=s[10],at=s[14],wt=s[3],ut=s[7],Mt=s[11],Et=s[15];return r[0]=a*D+l*X+h*q+u*wt,r[4]=a*v+l*J+h*ct+u*ut,r[8]=a*A+l*et+h*dt+u*Mt,r[12]=a*tt+l*lt+h*at+u*Et,r[1]=f*D+p*X+m*q+d*wt,r[5]=f*v+p*J+m*ct+d*ut,r[9]=f*A+p*et+m*dt+d*Mt,r[13]=f*tt+p*lt+m*at+d*Et,r[2]=y*D+T*X+_*q+x*wt,r[6]=y*v+T*J+_*ct+x*ut,r[10]=y*A+T*et+_*dt+x*Mt,r[14]=y*tt+T*lt+_*at+x*Et,r[3]=R*D+U*X+C*q+k*wt,r[7]=R*v+U*J+C*ct+k*ut,r[11]=R*A+U*et+C*dt+k*Mt,r[15]=R*tt+U*lt+C*at+k*Et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],h=t[9],u=t[13],f=t[2],p=t[6],m=t[10],d=t[14],y=t[3],T=t[7],_=t[11],x=t[15],R=h*d-u*m,U=l*d-u*p,C=l*m-h*p,k=a*d-u*f,D=a*m-h*f,v=a*p-l*f;return e*(T*R-_*U+x*C)-n*(y*R-_*k+x*D)+s*(y*U-T*k+x*v)-r*(y*C-T*D+_*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],h=t[2],u=t[6],f=t[10];return e*(a*f-l*u)-n*(r*f-l*h)+s*(r*u-a*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],h=t[6],u=t[7],f=t[8],p=t[9],m=t[10],d=t[11],y=t[12],T=t[13],_=t[14],x=t[15],R=e*l-n*a,U=e*h-s*a,C=e*u-r*a,k=n*h-s*l,D=n*u-r*l,v=s*u-r*h,A=f*T-p*y,tt=f*_-m*y,X=f*x-d*y,J=p*_-m*T,et=p*x-d*T,lt=m*x-d*_,q=R*lt-U*et+C*J+k*X-D*tt+v*A;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ct=1/q;return t[0]=(l*lt-h*et+u*J)*ct,t[1]=(s*et-n*lt-r*J)*ct,t[2]=(T*v-_*D+x*k)*ct,t[3]=(m*D-p*v-d*k)*ct,t[4]=(h*X-a*lt-u*tt)*ct,t[5]=(e*lt-s*X+r*tt)*ct,t[6]=(_*C-y*v-x*U)*ct,t[7]=(f*v-m*C+d*U)*ct,t[8]=(a*et-l*X+u*A)*ct,t[9]=(n*X-e*et-r*A)*ct,t[10]=(y*D-T*C+x*R)*ct,t[11]=(p*C-f*D-d*R)*ct,t[12]=(l*tt-a*J-h*A)*ct,t[13]=(e*J-n*tt+s*A)*ct,t[14]=(T*U-y*k-_*R)*ct,t[15]=(f*k-p*U+m*R)*ct,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,h=t.z,u=r*a,f=r*l;return this.set(u*a+n,u*l-s*h,u*h+s*l,0,u*l+s*h,f*l+n,f*h-s*a,0,u*h-s*l,f*h+s*a,r*h*h+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,h=e._w,u=r+r,f=a+a,p=l+l,m=r*u,d=r*f,y=r*p,T=a*f,_=a*p,x=l*p,R=h*u,U=h*f,C=h*p,k=n.x,D=n.y,v=n.z;return s[0]=(1-(T+x))*k,s[1]=(d+C)*k,s[2]=(y-U)*k,s[3]=0,s[4]=(d-C)*D,s[5]=(1-(m+x))*D,s[6]=(_+R)*D,s[7]=0,s[8]=(y+U)*v,s[9]=(_-R)*v,s[10]=(1-(m+T))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Nr.set(s[0],s[1],s[2]).length(),l=Nr.set(s[4],s[5],s[6]).length(),h=Nr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),bi.copy(this);let u=1/a,f=1/l,p=1/h;return bi.elements[0]*=u,bi.elements[1]*=u,bi.elements[2]*=u,bi.elements[4]*=f,bi.elements[5]*=f,bi.elements[6]*=f,bi.elements[8]*=p,bi.elements[9]*=p,bi.elements[10]*=p,e.setFromRotationMatrix(bi),n.x=a,n.y=l,n.z=h,this}makePerspective(t,e,n,s,r,a,l=pi,h=!1){let u=this.elements,f=2*r/(e-t),p=2*r/(n-s),m=(e+t)/(e-t),d=(n+s)/(n-s),y,T;if(h)y=r/(a-r),T=a*r/(a-r);else if(l===pi)y=-(a+r)/(a-r),T=-2*a*r/(a-r);else if(l===Zr)y=-a/(a-r),T=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=f,u[4]=0,u[8]=m,u[12]=0,u[1]=0,u[5]=p,u[9]=d,u[13]=0,u[2]=0,u[6]=0,u[10]=y,u[14]=T,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=pi,h=!1){let u=this.elements,f=2/(e-t),p=2/(n-s),m=-(e+t)/(e-t),d=-(n+s)/(n-s),y,T;if(h)y=1/(a-r),T=a/(a-r);else if(l===pi)y=-2/(a-r),T=-(a+r)/(a-r);else if(l===Zr)y=-1/(a-r),T=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=f,u[4]=0,u[8]=0,u[12]=m,u[1]=0,u[5]=p,u[9]=0,u[13]=d,u[2]=0,u[6]=0,u[10]=y,u[14]=T,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Nr=new G,bi=new Fe,tg=new G(0,0,0),eg=new G(1,1,1),Ns=new G,Yo=new G,Qn=new G,zd=new Fe,Hd=new ii,os=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],h=s[1],u=s[5],f=s[9],p=s[2],m=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(h,u)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Ce(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(m,d),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Ce(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,u),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return zd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hd.setFromEuler(this),this.setFromQuaternion(Hd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};os.DEFAULT_ORDER="XYZ";var jr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ng=0,Gd=new G,Dr=new ii,ts=new Fe,Zo=new G,Ua=new G,ig=new G,sg=new ii,Vd=new G(1,0,0),Wd=new G(0,1,0),Xd=new G(0,0,1),qd={type:"added"},rg={type:"removed"},Ur={type:"childadded",child:null},Ph={type:"childremoved",child:null},Mn=class i extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=ua(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new os,n=new ii,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new Ee}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Dr.setFromAxisAngle(t,e),this.quaternion.multiply(Dr),this}rotateOnWorldAxis(t,e){return Dr.setFromAxisAngle(t,e),this.quaternion.premultiply(Dr),this}rotateX(t){return this.rotateOnAxis(Vd,t)}rotateY(t){return this.rotateOnAxis(Wd,t)}rotateZ(t){return this.rotateOnAxis(Xd,t)}translateOnAxis(t,e){return Gd.copy(t).applyQuaternion(this.quaternion),this.position.add(Gd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vd,t)}translateY(t){return this.translateOnAxis(Wd,t)}translateZ(t){return this.translateOnAxis(Xd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ts.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Zo.copy(t):Zo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ts.lookAt(Ua,Zo,this.up):ts.lookAt(Zo,Ua,this.up),this.quaternion.setFromRotationMatrix(ts),s&&(ts.extractRotation(s.matrixWorld),Dr.setFromRotationMatrix(ts),this.quaternion.premultiply(Dr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ve("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qd),Ur.child=t,this.dispatchEvent(Ur),Ur.child=null):ve("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rg),Ph.child=t,this.dispatchEvent(Ph),Ph.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ts.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ts.multiply(t.parent.matrixWorld)),t.applyMatrix4(ts),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qd),Ur.child=t,this.dispatchEvent(Ur),Ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ua,t,ig),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ua,sg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,h){return l[h.uuid]===void 0&&(l[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let h=l.shapes;if(Array.isArray(h))for(let u=0,f=h.length;u<f;u++){let p=h[u];r(t.shapes,p)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let h=0,u=this.material.length;h<u;h++)l.push(r(t.materials,this.material[h]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let h=this.animations[l];s.animations.push(r(t.animations,h))}}if(e){let l=a(t.geometries),h=a(t.materials),u=a(t.textures),f=a(t.images),p=a(t.shapes),m=a(t.skeletons),d=a(t.animations),y=a(t.nodes);l.length>0&&(n.geometries=l),h.length>0&&(n.materials=h),u.length>0&&(n.textures=u),f.length>0&&(n.images=f),p.length>0&&(n.shapes=p),m.length>0&&(n.skeletons=m),d.length>0&&(n.animations=d),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(l){let h=[];for(let u in l){let f=l[u];delete f.metadata,h.push(f)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Mn.DEFAULT_UP=new G(0,1,0);Mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ni=class extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ag={type:"move"},Qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ni,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ni,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ni,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,h=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){a=!0;for(let T of t.hand.values()){let _=e.getJointPose(T,n),x=this._getHandJoint(u,T);_!==null&&(x.matrix.fromArray(_.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=_.radius),x.visible=_!==null}let f=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],m=f.position.distanceTo(p.position),d=.02,y=.005;u.inputState.pinching&&m>d+y?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&m<=d-y&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(ag)))}return l!==null&&(l.visible=s!==null),h!==null&&(h.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ni;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Qf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ds={h:0,s:0,l:0},Jo={h:0,s:0,l:0};function Ih(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var be=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ne.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ne.workingColorSpace){if(t=Cu(t,1),e=Ce(e,0,1),n=Ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ih(a,r,t+1/3),this.g=Ih(a,r,t),this.b=Ih(a,r,t-1/3)}return Ne.colorSpaceToWorking(this,s),this}setStyle(t,e=ln){function n(r){r!==void 0&&parseFloat(r)<1&&pe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:pe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);pe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let n=Qf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):pe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=rs(t.r),this.g=rs(t.g),this.b=rs(t.b),this}copyLinearToSRGB(t){return this.r=qr(t.r),this.g=qr(t.g),this.b=qr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return Ne.workingToColorSpace(On.copy(this),t),Math.round(Ce(On.r*255,0,255))*65536+Math.round(Ce(On.g*255,0,255))*256+Math.round(Ce(On.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ne.workingColorSpace){Ne.workingToColorSpace(On.copy(this),e);let n=On.r,s=On.g,r=On.b,a=Math.max(n,s,r),l=Math.min(n,s,r),h,u,f=(l+a)/2;if(l===a)h=0,u=0;else{let p=a-l;switch(u=f<=.5?p/(a+l):p/(2-a-l),a){case n:h=(s-r)/p+(s<r?6:0);break;case s:h=(r-n)/p+2;break;case r:h=(n-s)/p+4;break}h/=6}return t.h=h,t.s=u,t.l=f,t}getRGB(t,e=Ne.workingColorSpace){return Ne.workingToColorSpace(On.copy(this),e),t.r=On.r,t.g=On.g,t.b=On.b,t}getStyle(t=ln){Ne.workingToColorSpace(On.copy(this),t);let e=On.r,n=On.g,s=On.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ds),this.setHSL(Ds.h+t,Ds.s+e,Ds.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ds),t.getHSL(Jo);let n=Wa(Ds.h,Jo.h,e),s=Wa(Ds.s,Jo.s,e),r=Wa(Ds.l,Jo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},On=new be;be.NAMES=Qf;var ta=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new os,this.environmentIntensity=1,this.environmentRotation=new os,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ei=new G,es=new G,Lh=new G,ns=new G,Or=new G,Fr=new G,Yd=new G,Nh=new G,Dh=new G,Uh=new G,Oh=new an,Fh=new an,Bh=new an,Bs=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ei.subVectors(t,e),s.cross(Ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ei.subVectors(s,e),es.subVectors(n,e),Lh.subVectors(t,e);let a=Ei.dot(Ei),l=Ei.dot(es),h=Ei.dot(Lh),u=es.dot(es),f=es.dot(Lh),p=a*u-l*l;if(p===0)return r.set(0,0,0),null;let m=1/p,d=(u*h-l*f)*m,y=(a*f-l*h)*m;return r.set(1-d-y,y,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ns)===null?!1:ns.x>=0&&ns.y>=0&&ns.x+ns.y<=1}static getInterpolation(t,e,n,s,r,a,l,h){return this.getBarycoord(t,e,n,s,ns)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,ns.x),h.addScaledVector(a,ns.y),h.addScaledVector(l,ns.z),h)}static getInterpolatedAttribute(t,e,n,s,r,a){return Oh.setScalar(0),Fh.setScalar(0),Bh.setScalar(0),Oh.fromBufferAttribute(t,e),Fh.fromBufferAttribute(t,n),Bh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Oh,r.x),a.addScaledVector(Fh,r.y),a.addScaledVector(Bh,r.z),a}static isFrontFacing(t,e,n,s){return Ei.subVectors(n,e),es.subVectors(t,e),Ei.cross(es).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ei.subVectors(this.c,this.b),es.subVectors(this.a,this.b),Ei.cross(es).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;Or.subVectors(s,n),Fr.subVectors(r,n),Nh.subVectors(t,n);let h=Or.dot(Nh),u=Fr.dot(Nh);if(h<=0&&u<=0)return e.copy(n);Dh.subVectors(t,s);let f=Or.dot(Dh),p=Fr.dot(Dh);if(f>=0&&p<=f)return e.copy(s);let m=h*p-f*u;if(m<=0&&h>=0&&f<=0&&h-f>0)return a=h/(h-f),e.copy(n).addScaledVector(Or,a);Uh.subVectors(t,r);let d=Or.dot(Uh),y=Fr.dot(Uh);if(y>=0&&d<=y)return e.copy(r);let T=d*u-h*y;if(T<=0&&u>=0&&y<=0)return l=u/(u-y),e.copy(n).addScaledVector(Fr,l);let _=f*y-d*p;if(_<=0&&p-f>=0&&d-y>=0)return Yd.subVectors(r,s),l=(p-f)/(p-f+(d-y)),e.copy(s).addScaledVector(Yd,l);let x=1/(_+T+m);return a=T*x,l=m*x,e.copy(n).addScaledVector(Or,a).addScaledVector(Fr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Gi=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=wi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,wi):wi.fromBufferAttribute(r,a),wi.applyMatrix4(t.matrixWorld),this.expandByPoint(wi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$o.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$o.copy(n.boundingBox)),$o.applyMatrix4(t.matrixWorld),this.union($o)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,wi),wi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Oa),Ko.subVectors(this.max,Oa),Br.subVectors(t.a,Oa),kr.subVectors(t.b,Oa),zr.subVectors(t.c,Oa),Us.subVectors(kr,Br),Os.subVectors(zr,kr),or.subVectors(Br,zr);let e=[0,-Us.z,Us.y,0,-Os.z,Os.y,0,-or.z,or.y,Us.z,0,-Us.x,Os.z,0,-Os.x,or.z,0,-or.x,-Us.y,Us.x,0,-Os.y,Os.x,0,-or.y,or.x,0];return!kh(e,Br,kr,zr,Ko)||(e=[1,0,0,0,1,0,0,0,1],!kh(e,Br,kr,zr,Ko))?!1:(jo.crossVectors(Us,Os),e=[jo.x,jo.y,jo.z],kh(e,Br,kr,zr,Ko))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(is),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},is=[new G,new G,new G,new G,new G,new G,new G,new G],wi=new G,$o=new Gi,Br=new G,kr=new G,zr=new G,Us=new G,Os=new G,or=new G,Oa=new G,Ko=new G,jo=new G,lr=new G;function kh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){lr.fromArray(i,r);let l=s.x*Math.abs(lr.x)+s.y*Math.abs(lr.y)+s.z*Math.abs(lr.z),h=t.dot(lr),u=e.dot(lr),f=n.dot(lr);if(Math.max(-Math.max(h,u,f),Math.min(h,u,f))>l)return!1}return!0}var gn=new G,Qo=new te,og=0,Ti=class extends Ai{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:og++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=qf,this.updateRanges=[],this.gpuType=_i,this.version=0,this._normalizationScale=t!==void 0?Iu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Qo.fromBufferAttribute(this,e),Qo.applyMatrix3(t),this.setXY(e,Qo.x,Qo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix3(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Kf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):jf(t,this.array)}};var ja=class extends Ti{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Qa=class extends Ti{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Xe=class extends Ti{constructor(t,e,n){super(new Float32Array(t),e,n)}},lg=new Gi,Fa=new G,zh=new G,ls=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):lg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fa.subVectors(t,this.center);let e=Fa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Fa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fa.copy(t.center).add(zh)),this.expandByPoint(Fa.copy(t.center).sub(zh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},cg=0,fi=new Fe,Hh=new Mn,Hr=new G,ti=new Gi,Ba=new Gi,wn=new G,Tn=class i extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=ua(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Dm(t)?Qa:ja)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return fi.makeRotationFromQuaternion(t),this.applyMatrix4(fi),this}rotateX(t){return fi.makeRotationX(t),this.applyMatrix4(fi),this}rotateY(t){return fi.makeRotationY(t),this.applyMatrix4(fi),this}rotateZ(t){return fi.makeRotationZ(t),this.applyMatrix4(fi),this}translate(t,e,n){return fi.makeTranslation(t,e,n),this.applyMatrix4(fi),this}scale(t,e,n){return fi.makeScale(t,e,n),this.applyMatrix4(fi),this}lookAt(t){return Hh.lookAt(t),Hh.updateMatrix(),this.applyMatrix4(Hh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ti.setFromBufferAttribute(r),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ls);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(ti.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];Ba.setFromBufferAttribute(l),this.morphTargetsRelative?(wn.addVectors(ti.min,Ba.min),ti.expandByPoint(wn),wn.addVectors(ti.max,Ba.max),ti.expandByPoint(wn)):(ti.expandByPoint(Ba.min),ti.expandByPoint(Ba.max))}ti.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)wn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(wn));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],h=this.morphTargetsRelative;for(let u=0,f=l.count;u<f;u++)wn.fromBufferAttribute(l,u),h&&(Hr.fromBufferAttribute(t,u),wn.add(Hr)),s=Math.max(s,n.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ti(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],h=[],u=new Uint8Array(n.count);for(let tt=0;tt<n.count;tt++)l[tt]=new G,h[tt]=new G;let f=new G,p=new G,m=new G,d=new te,y=new te,T=new te,_=new G,x=new G;function R(tt,X,J){u[tt]=u[X]=u[J]=1,f.fromBufferAttribute(n,tt),p.fromBufferAttribute(n,X),m.fromBufferAttribute(n,J),d.fromBufferAttribute(r,tt),y.fromBufferAttribute(r,X),T.fromBufferAttribute(r,J),p.sub(f),m.sub(f),y.sub(d),T.sub(d);let et=1/(y.x*T.y-T.x*y.y);isFinite(et)&&(_.copy(p).multiplyScalar(T.y).addScaledVector(m,-y.y).multiplyScalar(et),x.copy(m).multiplyScalar(y.x).addScaledVector(p,-T.x).multiplyScalar(et),l[tt].add(_),l[X].add(_),l[J].add(_),h[tt].add(x),h[X].add(x),h[J].add(x))}let U=this.groups;U.length===0&&(U=[{start:0,count:t.count}]);for(let tt=0,X=U.length;tt<X;++tt){let J=U[tt],et=J.start,lt=J.count;for(let q=et,ct=et+lt;q<ct;q+=3)R(t.getX(q+0),t.getX(q+1),t.getX(q+2))}let C=new G,k=new G,D=new G,v=new G;function A(tt){D.fromBufferAttribute(s,tt),v.copy(D);let X=l[tt];C.copy(X),C.sub(D.multiplyScalar(D.dot(X))).normalize(),k.crossVectors(v,X);let et=k.dot(h[tt])<0?-1:1;a.setXYZW(tt,C.x,C.y,C.z,et)}for(let tt=0,X=n.count;tt<X;++tt)u[tt]&&A(tt);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ti(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,d=n.count;m<d;m++)n.setXYZ(m,0,0,0);let s=new G,r=new G,a=new G,l=new G,h=new G,u=new G,f=new G,p=new G;if(t)for(let m=0,d=t.count;m<d;m+=3){let y=t.getX(m+0),T=t.getX(m+1),_=t.getX(m+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,T),a.fromBufferAttribute(e,_),f.subVectors(a,r),p.subVectors(s,r),f.cross(p),l.fromBufferAttribute(n,y),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,_),l.add(f),h.add(f),u.add(f),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(T,h.x,h.y,h.z),n.setXYZ(_,u.x,u.y,u.z)}else for(let m=0,d=e.count;m<d;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),a.fromBufferAttribute(e,m+2),f.subVectors(a,r),p.subVectors(s,r),f.cross(p),n.setXYZ(m+0,f.x,f.y,f.z),n.setXYZ(m+1,f.x,f.y,f.z),n.setXYZ(m+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)wn.fromBufferAttribute(t,e),wn.normalize(),t.setXYZ(e,wn.x,wn.y,wn.z)}toNonIndexed(){function t(l,h){let u=l.array,f=l.itemSize,p=l.normalized,m=new u.constructor(h.length*f),d=0,y=0;for(let T=0,_=h.length;T<_;T++){l.isInterleavedBufferAttribute?d=h[T]*l.data.stride+l.offset:d=h[T]*f;for(let x=0;x<f;x++)m[y++]=u[d++]}return new Ti(m,f,p)}if(this.index===null)return pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let h=s[l],u=t(h,n);e.setAttribute(l,u)}let r=this.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,p=u.length;f<p;f++){let m=u[f],d=t(m,n);h.push(d)}e.morphAttributes[l]=h}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let u in h)h[u]!==void 0&&(t[u]=h[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let h in n){let u=n[h];t.data.attributes[h]=u.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let u=this.morphAttributes[h],f=[];for(let p=0,m=u.length;p<m;p++){let d=u[p];f.push(d.toJSON(t.data))}f.length>0&&(s[h]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let u in s){let f=s[u];this.setAttribute(u,f.clone(e))}let r=t.morphAttributes;for(let u in r){let f=[],p=r[u];for(let m=0,d=p.length;m<d;m++)f.push(p[m].clone(e));this.morphAttributes[u]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let u=0,f=a.length;u<f;u++){let p=a[u];this.addGroup(p.start,p.count,p.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Gh=new G,hg=new G,ug=new Ee,ei=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Gh.subVectors(n,e).cross(hg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Gh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ug.getNormalMatrix(t),s=this.coplanarPoint(Gh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},dg=0,cs=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=ua(),this.name="",this.type="Material",this.blending=la,this.side=Ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lu,this.blendDst=cu,this.blendEquation=pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=Yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xl,this.stencilZFail=xl,this.stencilZPass=xl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){pe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){pe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let h=r[l];delete h.metadata,a.push(h)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new be().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ei().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new te().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new te().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ss=new G,Vh=new G,tl=new G,el=new G,ks=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ss)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ss.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ss.copy(this.origin).addScaledVector(this.direction,e),ss.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Vh.copy(t).add(e).multiplyScalar(.5),tl.copy(e).sub(t).normalize(),el.copy(this.origin).sub(Vh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(tl),l=el.dot(this.direction),h=-el.dot(tl),u=el.lengthSq(),f=Math.abs(1-a*a),p,m,d,y;if(f>0)if(p=a*h-l,m=a*l-h,y=r*f,p>=0)if(m>=-y)if(m<=y){let T=1/f;p*=T,m*=T,d=p*(p+a*m+2*l)+m*(a*p+m+2*h)+u}else m=r,p=Math.max(0,-(a*m+l)),d=-p*p+m*(m+2*h)+u;else m=-r,p=Math.max(0,-(a*m+l)),d=-p*p+m*(m+2*h)+u;else m<=-y?(p=Math.max(0,-(-a*r+l)),m=p>0?-r:Math.min(Math.max(-r,-h),r),d=-p*p+m*(m+2*h)+u):m<=y?(p=0,m=Math.min(Math.max(-r,-h),r),d=m*(m+2*h)+u):(p=Math.max(0,-(a*r+l)),m=p>0?r:Math.min(Math.max(-r,-h),r),d=-p*p+m*(m+2*h)+u);else m=a>0?-r:r,p=Math.max(0,-(a*m+l)),d=-p*p+m*(m+2*h)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Vh).addScaledVector(tl,m),d}intersectSphere(t,e){if(t.radius<0)return null;ss.subVectors(t.center,this.origin);let n=ss.dot(this.direction),s=ss.dot(ss)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,h=n+a;return h<0?null:l<0?this.at(h,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,h,u=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,m=this.origin;return u>=0?(n=(t.min.x-m.x)*u,s=(t.max.x-m.x)*u):(n=(t.max.x-m.x)*u,s=(t.min.x-m.x)*u),f>=0?(r=(t.min.y-m.y)*f,a=(t.max.y-m.y)*f):(r=(t.max.y-m.y)*f,a=(t.min.y-m.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(l=(t.min.z-m.z)*p,h=(t.max.z-m.z)*p):(l=(t.max.z-m.z)*p,h=(t.min.z-m.z)*p),n>h||l>s)||((l>n||n!==n)&&(n=l),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ss)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,h=l.x,u=l.y,f=l.z,p=t.x-a.x,m=t.y-a.y,d=t.z-a.z,y=e.x-a.x,T=e.y-a.y,_=e.z-a.z,x=n.x-a.x,R=n.y-a.y,U=n.z-a.z,C=Math.abs(h),k=Math.abs(u),D=Math.abs(f),v,A,tt,X,J,et,lt,q,ct,dt,at,wt;if(C>=k&&C>=D?(tt=h,et=p,ct=y,wt=x,h>=0?(v=u,A=f,X=m,J=d,lt=T,q=_,dt=R,at=U):(v=f,A=u,X=d,J=m,lt=_,q=T,dt=U,at=R)):k>=D?(tt=u,et=m,ct=T,wt=R,u>=0?(v=f,A=h,X=d,J=p,lt=_,q=y,dt=U,at=x):(v=h,A=f,X=p,J=d,lt=y,q=_,dt=x,at=U)):(tt=f,et=d,ct=_,wt=U,f>=0?(v=h,A=u,X=p,J=m,lt=y,q=T,dt=x,at=R):(v=u,A=h,X=m,J=p,lt=T,q=y,dt=R,at=x)),tt===0)return null;let ut=v/tt,Mt=A/tt,Et=1/tt,ie=X-ut*et,Me=J-Mt*et,xt=lt-ut*ct,Yt=q-Mt*ct,ee=dt-ut*wt,Vt=at-Mt*wt,It=ee*Yt-Vt*xt,ye=ie*Vt-Me*ee,cn=xt*Me-Yt*ie;if(s){if(It<0||ye<0||cn<0)return null}else if((It<0||ye<0||cn<0)&&(It>0||ye>0||cn>0))return null;let jt=It+ye+cn;if(jt===0)return null;let me=Et*(It*et+ye*ct+cn*wt);return(jt>0?me<0:me>0)?null:this.at(me/jt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fn=class extends cs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.combine=hu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Zd=new Fe,cr=new ks,nl=new ls,Jd=new G,il=new G,sl=new G,rl=new G,Wh=new G,al=new G,$d=new G,ol=new G,oe=class extends Mn{constructor(t=new Tn,e=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(r&&l){al.set(0,0,0);for(let h=0,u=r.length;h<u;h++){let f=l[h],p=r[h];f!==0&&(Wh.fromBufferAttribute(p,t),a?al.addScaledVector(Wh,f):al.addScaledVector(Wh.sub(e),f))}e.add(al)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nl.copy(n.boundingSphere),nl.applyMatrix4(r),cr.copy(t.ray).recast(t.near),!(nl.containsPoint(cr.origin)===!1&&(cr.intersectSphere(nl,Jd)===null||cr.origin.distanceToSquared(Jd)>(t.far-t.near)**2))&&(Zd.copy(r).invert(),cr.copy(t.ray).applyMatrix4(Zd),!(n.boundingBox!==null&&cr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,cr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,h=r.attributes.position,u=r.attributes.uv,f=r.attributes.uv1,p=r.attributes.normal,m=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(a))for(let y=0,T=m.length;y<T;y++){let _=m[y],x=a[_.materialIndex],R=Math.max(_.start,d.start),U=Math.min(l.count,Math.min(_.start+_.count,d.start+d.count));for(let C=R,k=U;C<k;C+=3){let D=l.getX(C),v=l.getX(C+1),A=l.getX(C+2);s=ll(this,x,t,n,u,f,p,D,v,A),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let y=Math.max(0,d.start),T=Math.min(l.count,d.start+d.count);for(let _=y,x=T;_<x;_+=3){let R=l.getX(_),U=l.getX(_+1),C=l.getX(_+2);s=ll(this,a,t,n,u,f,p,R,U,C),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let y=0,T=m.length;y<T;y++){let _=m[y],x=a[_.materialIndex],R=Math.max(_.start,d.start),U=Math.min(h.count,Math.min(_.start+_.count,d.start+d.count));for(let C=R,k=U;C<k;C+=3){let D=C,v=C+1,A=C+2;s=ll(this,x,t,n,u,f,p,D,v,A),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let y=Math.max(0,d.start),T=Math.min(h.count,d.start+d.count);for(let _=y,x=T;_<x;_+=3){let R=_,U=_+1,C=_+2;s=ll(this,a,t,n,u,f,p,R,U,C),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}};function fg(i,t,e,n,s,r,a,l){let h;if(t.side===An?h=n.intersectTriangle(a,r,s,!0,l):h=n.intersectTriangle(s,r,a,t.side===Ys,l),h===null)return null;ol.copy(l),ol.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(ol);return u<e.near||u>e.far?null:{distance:u,point:ol.clone(),object:i}}function ll(i,t,e,n,s,r,a,l,h,u){i.getVertexPosition(l,il),i.getVertexPosition(h,sl),i.getVertexPosition(u,rl);let f=fg(i,t,e,n,il,sl,rl,$d);if(f){let p=new G;Bs.getBarycoord($d,il,sl,rl,p),s&&(f.uv=Bs.getInterpolatedAttribute(s,l,h,u,p,new te)),r&&(f.uv1=Bs.getInterpolatedAttribute(r,l,h,u,p,new te)),a&&(f.normal=Bs.getInterpolatedAttribute(a,l,h,u,p,new G),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let m={a:l,b:h,c:u,normal:new G,materialIndex:0};Bs.getNormal(il,sl,rl,m.normal),f.face=m,f.barycoord=p}return f}var to=class extends Wn{constructor(t=null,e=1,n=1,s,r,a,l,h,u=xn,f=xn,p,m){super(null,a,l,h,u,f,s,r,p,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var eo=class extends Ti{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Gr=new Fe,Kd=new Fe,cl=[],jd=new Gi,pg=new Fe,ka=new oe,za=new ls,zs=class extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new eo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,pg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gr),jd.copy(t.boundingBox).applyMatrix4(Gr),this.boundingBox.union(jd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ls),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gr),za.copy(t.boundingSphere).applyMatrix4(Gr),this.boundingSphere.union(za)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ka.geometry=this.geometry,ka.material=this.material,ka.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),za.copy(this.boundingSphere),za.applyMatrix4(n),t.ray.intersectsSphere(za)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gr),Kd.multiplyMatrices(n,Gr),ka.matrixWorld=Kd,ka.raycast(t,cl);for(let a=0,l=cl.length;a<l;a++){let h=cl[a];h.instanceId=r,h.object=this,e.push(h)}cl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new eo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new to(new Float32Array(s*this.count),s,this.count,hc,_i));let r=this.morphTexture.source.data.data,a=0;for(let u=0;u<n.length;u++)a+=n[u];let l=this.geometry.morphTargetsRelative?1:1-a,h=s*t;return r[h]=l,r.set(n,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},hr=new ls,mg=new te(.5,.5),hl=new G,Hs=class{constructor(t=new ei,e=new ei,n=new ei,s=new ei,r=new ei,a=new ei){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=pi,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],h=r[2],u=r[3],f=r[4],p=r[5],m=r[6],d=r[7],y=r[8],T=r[9],_=r[10],x=r[11],R=r[12],U=r[13],C=r[14],k=r[15];if(s[0].setComponents(u-a,d-f,x-y,k-R).normalize(),s[1].setComponents(u+a,d+f,x+y,k+R).normalize(),s[2].setComponents(u+l,d+p,x+T,k+U).normalize(),s[3].setComponents(u-l,d-p,x-T,k-U).normalize(),n)s[4].setComponents(h,m,_,C).normalize(),s[5].setComponents(u-h,d-m,x-_,k-C).normalize();else if(s[4].setComponents(u-h,d-m,x-_,k-C).normalize(),e===pi)s[5].setComponents(u+h,d+m,x+_,k+C).normalize();else if(e===Zr)s[5].setComponents(h,m,_,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hr)}intersectsSprite(t){hr.center.set(0,0,0);let e=mg.distanceTo(t.center);return hr.radius=.7071067811865476+e,hr.applyMatrix4(t.matrixWorld),this.intersectsSphere(hr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(hl.x=s.normal.x>0?t.max.x:t.min.x,hl.y=s.normal.y>0?t.max.y:t.min.y,hl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(hl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qd=new Fe,Il=class i{constructor(){this.coordinateSystem=pi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Qd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Hs),n[s].setFromProjectionMatrix(Qd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Hs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ea=class extends cs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ll=new G,Nl=new G,tf=new Fe,Ha=new ks,ul=new ls,Xh=new G,ef=new G,no=class extends Mn{constructor(t=new Tn,e=new ea){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ll.fromBufferAttribute(e,s-1),Nl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ll.distanceTo(Nl);t.setAttribute("lineDistance",new Xe(n,1))}else pe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ul.copy(n.boundingSphere),ul.applyMatrix4(s),ul.radius+=r,t.ray.intersectsSphere(ul)===!1)return;tf.copy(s).invert(),Ha.copy(t.ray).applyMatrix4(tf);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=l*l,u=this.isLineSegments?2:1,f=n.index,m=n.attributes.position;if(f!==null){let d=Math.max(0,a.start),y=Math.min(f.count,a.start+a.count);for(let T=d,_=y-1;T<_;T+=u){let x=f.getX(T),R=f.getX(T+1),U=dl(this,t,Ha,h,x,R,T);U&&e.push(U)}if(this.isLineLoop){let T=f.getX(y-1),_=f.getX(d),x=dl(this,t,Ha,h,T,_,y-1);x&&e.push(x)}}else{let d=Math.max(0,a.start),y=Math.min(m.count,a.start+a.count);for(let T=d,_=y-1;T<_;T+=u){let x=dl(this,t,Ha,h,T,T+1,T);x&&e.push(x)}if(this.isLineLoop){let T=dl(this,t,Ha,h,y-1,d,y-1);T&&e.push(T)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function dl(i,t,e,n,s,r,a){let l=i.geometry.attributes.position;if(Ll.fromBufferAttribute(l,s),Nl.fromBufferAttribute(l,r),e.distanceSqToSegment(Ll,Nl,Xh,ef)>n)return;Xh.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo(Xh);if(!(u<t.near||u>t.far))return{distance:u,point:ef.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var io=class extends Wn{constructor(t=[],e=mr,n,s,r,a,l,h,u,f){super(t,e,n,s,r,a,l,h,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ri=class extends Wn{constructor(t,e,n,s,r,a,l,h,u){super(t,e,n,s,r,a,l,h,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var hs=class extends Wn{constructor(t,e,n=Ci,s,r,a,l=xn,h=xn,u,f=as,p=1){if(f!==as&&f!==ps)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:p};super(m,s,r,a,l,h,f,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Kr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},so=class extends hs{constructor(t,e=Ci,n=mr,s,r,a=xn,l=xn,h,u=as){let f={width:t,height:t,depth:1},p=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,l,h,u),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ro=class extends Wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ri=class i extends Tn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let h=[],u=[],f=[],p=[],m=0,d=0;y("z","y","x",-1,-1,n,e,t,a,r,0),y("z","y","x",1,-1,n,e,-t,a,r,1),y("x","z","y",1,1,t,n,e,s,a,2),y("x","z","y",1,-1,t,n,-e,s,a,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(f,3)),this.setAttribute("uv",new Xe(p,2));function y(T,_,x,R,U,C,k,D,v,A,tt){let X=C/v,J=k/A,et=C/2,lt=k/2,q=D/2,ct=v+1,dt=A+1,at=0,wt=0,ut=new G;for(let Mt=0;Mt<dt;Mt++){let Et=Mt*J-lt;for(let ie=0;ie<ct;ie++){let Me=ie*X-et;ut[T]=Me*R,ut[_]=Et*U,ut[x]=q,u.push(ut.x,ut.y,ut.z),ut[T]=0,ut[_]=0,ut[x]=D>0?1:-1,f.push(ut.x,ut.y,ut.z),p.push(ie/v),p.push(1-Mt/A),at+=1}}for(let Mt=0;Mt<A;Mt++)for(let Et=0;Et<v;Et++){let ie=m+Et+ct*Mt,Me=m+Et+ct*(Mt+1),xt=m+(Et+1)+ct*(Mt+1),Yt=m+(Et+1)+ct*Mt;h.push(ie,Me,Yt),h.push(Me,xt,Yt),wt+=6}l.addGroup(d,wt,tt),d+=wt,m+=at}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var mi=class i extends Tn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,l=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:h};let u=this;s=Math.floor(s),r=Math.floor(r);let f=[],p=[],m=[],d=[],y=0,T=[],_=n/2,x=0;R(),a===!1&&(t>0&&U(!0),e>0&&U(!1)),this.setIndex(f),this.setAttribute("position",new Xe(p,3)),this.setAttribute("normal",new Xe(m,3)),this.setAttribute("uv",new Xe(d,2));function R(){let C=new G,k=new G,D=0,v=(e-t)/n;for(let A=0;A<=r;A++){let tt=[],X=A/r,J=X*(e-t)+t;for(let et=0;et<=s;et++){let lt=et/s,q=lt*h+l,ct=Math.sin(q),dt=Math.cos(q);k.x=J*ct,k.y=-X*n+_,k.z=J*dt,p.push(k.x,k.y,k.z),C.set(ct,v,dt).normalize(),m.push(C.x,C.y,C.z),d.push(lt,1-X),tt.push(y++)}T.push(tt)}for(let A=0;A<s;A++)for(let tt=0;tt<r;tt++){let X=T[tt][A],J=T[tt+1][A],et=T[tt+1][A+1],lt=T[tt][A+1];(t>0||tt!==0)&&(f.push(X,J,lt),D+=3),(e>0||tt!==r-1)&&(f.push(J,et,lt),D+=3)}u.addGroup(x,D,0),x+=D}function U(C){let k=y,D=new te,v=new G,A=0,tt=C===!0?t:e,X=C===!0?1:-1;for(let et=1;et<=s;et++)p.push(0,_*X,0),m.push(0,X,0),d.push(.5,.5),y++;let J=y;for(let et=0;et<=s;et++){let q=et/s*h+l,ct=Math.cos(q),dt=Math.sin(q);v.x=tt*dt,v.y=_*X,v.z=tt*ct,p.push(v.x,v.y,v.z),m.push(0,X,0),D.x=ct*.5+.5,D.y=dt*.5*X+.5,d.push(D.x,D.y),y++}for(let et=0;et<s;et++){let lt=k+et,q=J+et;C===!0?f.push(q,q+1,lt):f.push(q+1,q,lt),A+=3}u.addGroup(x,A,C===!0?1:2),x+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},na=class i extends mi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,t,e,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var gi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){pe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let l=0,h=r-1,u;for(;l<=h;)if(s=Math.floor(l+(h-l)/2),u=n[s]-a,u<0)l=s+1;else if(u>0)h=s-1;else{h=s;break}if(s=h,n[s]===a)return s/(r-1);let f=n[s],m=n[s+1]-f,d=(a-f)/m;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),h=e||(a.isVector2?new te:new G);return h.copy(l).sub(a).normalize(),h}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new G,s=[],r=[],a=[],l=new G,h=new Fe;for(let d=0;d<=t;d++){let y=d/t;s[d]=this.getTangentAt(y,new G)}r[0]=new G,a[0]=new G;let u=Number.MAX_VALUE,f=Math.abs(s[0].x),p=Math.abs(s[0].y),m=Math.abs(s[0].z);f<=u&&(u=f,n.set(1,0,0)),p<=u&&(u=p,n.set(0,1,0)),m<=u&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),l.crossVectors(s[d-1],s[d]),l.length()>Number.EPSILON){l.normalize();let y=Math.acos(Ce(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(h.makeRotationAxis(l,y))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ce(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(d=-d);for(let y=1;y<=t;y++)r[y].applyMatrix4(h.makeRotationAxis(s[y],d*y)),a[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ao=class extends gi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=h}getPoint(t,e=new te){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,h=this.aX+this.xRadius*Math.cos(l),u=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let f=Math.cos(this.aRotation),p=Math.sin(this.aRotation),m=h-this.aX,d=u-this.aY;h=m*f-d*p+this.aX,u=m*p+d*f+this.aY}return n.set(h,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Dl=class extends ao{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Nu(){let i=0,t=0,e=0,n=0;function s(r,a,l,h){i=r,t=l,e=-3*r+3*a-2*l-h,n=2*r-2*a+l+h}return{initCatmullRom:function(r,a,l,h,u){s(a,l,u*(l-r),u*(h-a))},initNonuniformCatmullRom:function(r,a,l,h,u,f,p){let m=(a-r)/u-(l-r)/(u+f)+(l-a)/f,d=(l-a)/f-(h-a)/(f+p)+(h-l)/p;m*=f,d*=f,s(a,l,m,d)},calc:function(r){let a=r*r,l=a*r;return i+t*r+e*a+n*l}}}var nf=new G,sf=new G,qh=new Nu,Yh=new Nu,Zh=new Nu,ai=class extends gi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new G){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,l=Math.floor(a),h=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:h===0&&l===r-1&&(l=r-2,h=1);let u,f;this.closed||l>0?u=s[(l-1)%r]:(sf.subVectors(s[0],s[1]).add(s[0]),u=sf);let p=s[l%r],m=s[(l+1)%r];if(this.closed||l+2<r?f=s[(l+2)%r]:(nf.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=nf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,y=Math.pow(u.distanceToSquared(p),d),T=Math.pow(p.distanceToSquared(m),d),_=Math.pow(m.distanceToSquared(f),d);T<1e-4&&(T=1),y<1e-4&&(y=T),_<1e-4&&(_=T),qh.initNonuniformCatmullRom(u.x,p.x,m.x,f.x,y,T,_),Yh.initNonuniformCatmullRom(u.y,p.y,m.y,f.y,y,T,_),Zh.initNonuniformCatmullRom(u.z,p.z,m.z,f.z,y,T,_)}else this.curveType==="catmullrom"&&(qh.initCatmullRom(u.x,p.x,m.x,f.x,this.tension),Yh.initCatmullRom(u.y,p.y,m.y,f.y,this.tension),Zh.initCatmullRom(u.z,p.z,m.z,f.z,this.tension));return n.set(qh.calc(h),Yh.calc(h),Zh.calc(h)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new G().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function rf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,l=i*i,h=i*l;return(2*e-2*n+r+a)*h+(-3*e+3*n-2*r-a)*l+r*i+e}function gg(i,t){let e=1-i;return e*e*t}function xg(i,t){return 2*(1-i)*i*t}function _g(i,t){return i*i*t}function Xa(i,t,e,n){return gg(i,t)+xg(i,e)+_g(i,n)}function yg(i,t){let e=1-i;return e*e*e*t}function vg(i,t){let e=1-i;return 3*e*e*i*t}function Mg(i,t){return 3*(1-i)*i*i*t}function Sg(i,t){return i*i*i*t}function qa(i,t,e,n,s){return yg(i,t)+vg(i,e)+Mg(i,n)+Sg(i,s)}var Ul=class extends gi{constructor(t=new te,e=new te,n=new te,s=new te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new te){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(qa(t,s.x,r.x,a.x,l.x),qa(t,s.y,r.y,a.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ol=class extends gi{constructor(t=new G,e=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(qa(t,s.x,r.x,a.x,l.x),qa(t,s.y,r.y,a.y,l.y),qa(t,s.z,r.z,a.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fl=class extends gi{constructor(t=new te,e=new te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new te){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new te){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bl=class extends gi{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kl=class extends gi{constructor(t=new te,e=new te,n=new te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new te){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Xa(t,s.x,r.x,a.x),Xa(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oo=class extends gi{constructor(t=new G,e=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Xa(t,s.x,r.x,a.x),Xa(t,s.y,r.y,a.y),Xa(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zl=class extends gi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new te){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),l=r-a,h=s[a===0?a:a-1],u=s[a],f=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(rf(l,h.x,u.x,f.x,p.x),rf(l,h.y,u.y,f.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new te().fromArray(s))}return this}},bg=Object.freeze({__proto__:null,ArcCurve:Dl,CatmullRomCurve3:ai,CubicBezierCurve:Ul,CubicBezierCurve3:Ol,EllipseCurve:ao,LineCurve:Fl,LineCurve3:Bl,QuadraticBezierCurve:kl,QuadraticBezierCurve3:oo,SplineCurve:zl});var us=class i extends Tn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),h=Math.floor(s),u=l+1,f=h+1,p=t/l,m=e/h,d=[],y=[],T=[],_=[];for(let x=0;x<f;x++){let R=x*m-a;for(let U=0;U<u;U++){let C=U*p-r;y.push(C,-R,0),T.push(0,0,1),_.push(U/l),_.push(1-x/h)}}for(let x=0;x<h;x++)for(let R=0;R<l;R++){let U=R+u*x,C=R+u*(x+1),k=R+1+u*(x+1),D=R+1+u*x;d.push(U,C,D),d.push(C,k,D)}this.setIndex(d),this.setAttribute("position",new Xe(y,3)),this.setAttribute("normal",new Xe(T,3)),this.setAttribute("uv",new Xe(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ds=class i extends Tn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let h=Math.min(a+l,Math.PI),u=0,f=[],p=new G,m=new G,d=[],y=[],T=[],_=[];for(let x=0;x<=n;x++){let R=[],U=x/n,C=a+U*l,k=t*Math.cos(C),D=Math.sqrt(t*t-k*k),v=0;x===0&&a===0?v=.5/e:x===n&&h===Math.PI&&(v=-.5/e);for(let A=0;A<=e;A++){let tt=A/e,X=s+tt*r;p.x=-D*Math.cos(X),p.y=k,p.z=D*Math.sin(X),y.push(p.x,p.y,p.z),m.copy(p).normalize(),T.push(m.x,m.y,m.z),_.push(tt+v,1-U),R.push(u++)}f.push(R)}for(let x=0;x<n;x++)for(let R=0;R<e;R++){let U=f[x][R+1],C=f[x][R],k=f[x+1][R],D=f[x+1][R+1];(x!==0||a>0)&&d.push(U,C,D),(x!==n-1||h<Math.PI)&&d.push(C,k,D)}this.setIndex(d),this.setAttribute("position",new Xe(y,3)),this.setAttribute("normal",new Xe(T,3)),this.setAttribute("uv",new Xe(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ur=class i extends Tn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let h=[],u=[],f=[],p=[],m=new G,d=new G,y=new G;for(let T=0;T<=n;T++){let _=a+T/n*l;for(let x=0;x<=s;x++){let R=x/s*r;d.x=(t+e*Math.cos(_))*Math.cos(R),d.y=(t+e*Math.cos(_))*Math.sin(R),d.z=e*Math.sin(_),u.push(d.x,d.y,d.z),m.x=t*Math.cos(R),m.y=t*Math.sin(R),y.subVectors(d,m).normalize(),f.push(y.x,y.y,y.z),p.push(x/s),p.push(T/n)}}for(let T=1;T<=n;T++)for(let _=1;_<=s;_++){let x=(s+1)*T+_-1,R=(s+1)*(T-1)+_-1,U=(s+1)*(T-1)+_,C=(s+1)*T+_;h.push(x,R,C),h.push(R,U,C)}this.setIndex(h),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(f,3)),this.setAttribute("uv",new Xe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Vi=class i extends Tn{constructor(t=new oo(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new G,h=new G,u=new te,f=new G,p=[],m=[],d=[],y=[];T(),this.setIndex(y),this.setAttribute("position",new Xe(p,3)),this.setAttribute("normal",new Xe(m,3)),this.setAttribute("uv",new Xe(d,2));function T(){for(let U=0;U<e;U++)_(U);_(r===!1?e:0),R(),x()}function _(U){f=t.getPointAt(U/e,f);let C=a.normals[U],k=a.binormals[U];for(let D=0;D<=s;D++){let v=D/s*Math.PI*2,A=Math.sin(v),tt=-Math.cos(v);h.x=tt*C.x+A*k.x,h.y=tt*C.y+A*k.y,h.z=tt*C.z+A*k.z,h.normalize(),m.push(h.x,h.y,h.z),l.x=f.x+n*h.x,l.y=f.y+n*h.y,l.z=f.z+n*h.z,p.push(l.x,l.y,l.z)}}function x(){for(let U=1;U<=e;U++)for(let C=1;C<=s;C++){let k=(s+1)*(U-1)+(C-1),D=(s+1)*U+(C-1),v=(s+1)*U+C,A=(s+1)*(U-1)+C;y.push(k,D,A),y.push(D,v,A)}}function R(){for(let U=0;U<=e;U++)for(let C=0;C<=s;C++)u.x=U/e,u.y=C/s,d.push(u.x,u.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new bg[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function xr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(af(s))s.isRenderTargetTexture?(pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(af(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Bn(i){let t={};for(let e=0;e<i.length;e++){let n=xr(i[e]);for(let s in n)t[s]=n[s]}return t}function af(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Eg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Du(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ne.workingColorSpace}var tp={clone:xr,merge:Bn},wg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xi=class extends cs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wg,this.fragmentShader=Tg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xr(t.uniforms),this.uniformsGroups=Eg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new be().setHex(s.value);break;case"v2":this.uniforms[n].value=new te().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new an().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ee().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Fe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Hl=class extends xi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ge=class extends cs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wc,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Gl=class extends cs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vl=class extends cs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Vr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function fl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Gs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break e}a=e.length;break n}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wl=class extends Gs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kh,endingEnd:Kh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],h=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case jh:r=t,l=2*e-n;break;case Qh:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(h===void 0)switch(this.getSettings_().endingEnd){case jh:a=t,h=2*n-e;break;case Qh:a=1,h=n+s[1]-s[0];break;default:a=t-1,h=e}let u=(n-e)*.5,f=this.valueSize;this._weightPrev=u/(e-l),this._weightNext=u/(h-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=t*l,u=h-l,f=this._offsetPrev,p=this._offsetNext,m=this._weightPrev,d=this._weightNext,y=(n-e)/(s-e),T=y*y,_=T*y,x=-m*_+2*m*T-m*y,R=(1+m)*_+(-1.5-2*m)*T+(-.5+m)*y+1,U=(-1-d)*_+(1.5+d)*T+.5*y,C=d*_-d*T;for(let k=0;k!==l;++k)r[k]=x*a[f+k]+R*a[u+k]+U*a[h+k]+C*a[p+k];return r}},Xl=class extends Gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=t*l,u=h-l,f=(n-e)/(s-e),p=1-f;for(let m=0;m!==l;++m)r[m]=a[u+m]*p+a[h+m]*f;return r}},ql=class extends Gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Yl=class extends Gs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=t*l,u=h-l,f=this.inTangents,p=this.outTangents;if(!f||!p){let y=(n-e)/(s-e),T=1-y;for(let _=0;_!==l;++_)r[_]=a[u+_]*T+a[h+_]*y;return r}let m=l*2,d=t-1;for(let y=0;y!==l;++y){let T=a[u+y],_=a[h+y],x=d*m+y*2,R=p[x],U=p[x+1],C=t*m+y*2,k=f[C],D=f[C+1],v=Rg(n,e,R,k,s);r[y]=ep(v,T,U,D,_)}return r}};function ep(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Ag(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Rg(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=ep(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let h=Ag(r,t,e,n,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-l/h))}return r}var oi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Vr(e,this.TimeBufferType),this.values=Vr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Vr(t.times,Array),values:Vr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),fl(t.settings)&&(n.settings={inTangents:Vr(t.settings.inTangents,Array),outTangents:Vr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Yl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ya:e=this.InterpolantFactoryMethodDiscrete;break;case Al:e=this.InterpolantFactoryMethodLinear;break;case gl:e=this.InterpolantFactoryMethodSmooth;break;case $h:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return pe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ya;case this.InterpolantFactoryMethodLinear:return Al;case this.InterpolantFactoryMethodSmooth:return gl;case this.InterpolantFactoryMethodBezier:return $h}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;fl(this.settings)&&(of(this.settings.inTangents,t),of(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;fl(this.settings)&&(lf(this.settings.inTangents,t),lf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ve("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ve("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let h=n[l];if(typeof h=="number"&&isNaN(h)){ve("KeyframeTrack: Time is not a valid number.",this,l,h),t=!1;break}if(a!==null&&a>h){ve("KeyframeTrack: Out of order keys.",this,l,h,a),t=!1;break}a=h}if(s!==void 0&&Um(s))for(let l=0,h=s.length;l!==h;++l){let u=s[l];if(isNaN(u)){ve("KeyframeTrack: Value is not a valid number.",this,l,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===gl,r=t.length-1,a=1;for(let l=1;l<r;++l){let h=!1,u=t[l],f=t[l+1];if(u!==f&&(l!==1||u!==t[0]))if(s)h=!0;else{let p=l*n,m=p-n,d=p+n;for(let y=0;y!==n;++y){let T=e[p+y];if(T!==e[m+y]||T!==e[d+y]){h=!0;break}}}if(h){if(l!==a){t[a]=t[l];let p=l*n,m=a*n;for(let d=0;d!==n;++d)e[m+d]=e[p+d]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,h=a*n,u=0;u!==n;++u)e[h+u]=e[l+u];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,fl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function of(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function lf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}oi.prototype.ValueTypeName="";oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=Al;var Vs=class extends oi{constructor(t,e,n){super(t,e,n)}};Vs.prototype.ValueTypeName="bool";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=Ya;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Zl=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}};Zl.prototype.ValueTypeName="color";var Jl=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}};Jl.prototype.ValueTypeName="number";var $l=class extends Gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=(n-e)/(s-e),u=t*l;for(let f=u+l;u!==f;u+=4)ii.slerpFlat(r,0,a,u-l,a,u,h);return r}},lo=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new $l(this.times,this.values,this.getValueSize(),t)}};lo.prototype.ValueTypeName="quaternion";lo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ws=class extends oi{constructor(t,e,n){super(t,e,n)}};Ws.prototype.ValueTypeName="string";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=Ya;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Kl=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}};Kl.prototype.ValueTypeName="vector";var jl=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,h,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){l++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,l),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),h?h(f):f},this.setURLModifier=function(f){return h=f,this},this.addHandler=function(f,p){return u.push(f,p),this},this.removeHandler=function(f){let p=u.indexOf(f);return p!==-1&&u.splice(p,2),this},this.getHandler=function(f){for(let p=0,m=u.length;p<m;p+=2){let d=u[p],y=u[p+1];if(d.global&&(d.lastIndex=0),d.test(f))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},np=new jl,Ql=class{constructor(t){this.manager=t!==void 0?t:np,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ql.DEFAULT_MATERIAL_NAME="__DEFAULT";var co=class extends Mn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new be(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ia=class extends co{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new be(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Jh=new Fe,cf=new G,hf=new G,tc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hs,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new an(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;cf.setFromMatrixPosition(t.matrixWorld),e.position.copy(cf),hf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Jh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Jh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,h=s?s.x/r.x:0,u=s?s.y/r.y:0;t.coordinateSystem===Zr||t.reversedDepth?e.set(.5*a,0,0,.5*a+h,0,.5*l,0,.5*l+u,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+h,0,.5*l,0,.5*l+u,0,0,.5,.5,0,0,0,1),e.multiply(Jh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},pl=new G,ml=new ii,zi=new G,ho=class extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(pl,ml,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pl,ml,zi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(pl,ml,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pl,ml,zi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Fs=new G,uf=new te,df=new te,Gn=class extends ho{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$r*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Va*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $r*2*Math.atan(Math.tan(Va*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z),Fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z)}getViewSize(t,e){return this.getViewBounds(t,uf,df),e.subVectors(df,uf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Va*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/h,e-=a.offsetY*n/u,s*=a.width/h,n*=a.height/u}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var uo=class extends ho{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,l-=f*this.view.offsetY,h=l-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},tu=class extends tc{constructor(){super(new uo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sa=class extends co{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.target=new Mn,this.shadow=new tu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Wr=-90,Xr=1,ra=class extends Mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gn(Wr,Xr,t,e);s.layers=this.layers,this.add(s);let r=new Gn(Wr,Xr,t,e);r.layers=this.layers,this.add(r);let a=new Gn(Wr,Xr,t,e);a.layers=this.layers,this.add(a);let l=new Gn(Wr,Xr,t,e);l.layers=this.layers,this.add(l);let h=new Gn(Wr,Xr,t,e);h.layers=this.layers,this.add(h);let u=new Gn(Wr,Xr,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,h]=e;for(let u of e)this.remove(u);if(t===pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===Zr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,h,u,f]=this.children,p=t.getRenderTarget(),m=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(n,4,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),n.texture.mipmapsAutoUpdate=T,t.setRenderTarget(n,5,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(p,m,d),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},ec=class extends Gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Uu="\\[\\]\\.:\\/",Cg=new RegExp("["+Uu+"]","g"),Ou="[^"+Uu+"]",Pg="[^"+Uu.replace("\\.","")+"]",Ig=/((?:WC+[\/:])*)/.source.replace("WC",Ou),Lg=/(WCOD+)?/.source.replace("WCOD",Pg),Ng=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ou),Dg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ou),Ug=new RegExp("^"+Ig+Lg+Ng+Dg+"$"),Og=["material","materials","bones","map"],eu=class{constructor(t,e,n){let s=n||tn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},tn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Cg,"")}static parseTrackName(t){let e=Ug.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Og.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let h=n(l.children);if(h)return h}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){pe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===u){u=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[s];if(a===void 0){let u=e.nodeName;ve("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tn.Composite=eu;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xv=new Float32Array(1);var ff=new Fe,fo=class{constructor(t,e,n=0,s=1/0){this.ray=new ks(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new jr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ve("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ff.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ff),this}intersectObject(t,e=!0,n=[]){return nu(t,this,n,e),n.sort(pf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)nu(t[s],this,n,e);return n.sort(pf),n}};function pf(i,t){return i.distance-t.distance}function nu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)nu(r[a],t,e,!0)}}var aa=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ce(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ce(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var iu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var po=class extends Ai{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Fu(i,t,e,n){let s=Fg(n);switch(e){case Su:return i*t;case hc:return i*t/s.components*s.byteLength;case uc:return i*t/s.components*s.byteLength;case Zs:return i*t*2/s.components*s.byteLength;case dc:return i*t*2/s.components*s.byteLength;case bu:return i*t*3/s.components*s.byteLength;case Ii:return i*t*4/s.components*s.byteLength;case fc:return i*t*4/s.components*s.byteLength;case xo:case _o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case yo:case vo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mc:case xc:return Math.max(i,16)*Math.max(t,8)/4;case pc:case gc:return Math.max(i,8)*Math.max(t,8)/2;case _c:case yc:case Mc:case Sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vc:case Mo:case bc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Oc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Fc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Bc:case kc:case zc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Hc:case Gc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case So:case Vc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Fg(i){switch(i){case Zn:case _u:return{byteLength:1,components:1};case ha:case yu:case Pi:return{byteLength:2,components:1};case lc:case cc:return{byteLength:2,components:4};case Ci:case oc:case _i:return{byteLength:4,components:1};case vu:case Mu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:nc}}));typeof window<"u"&&(window.__THREE__?pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=nc);function Ep(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Bg(i){let t=new WeakMap;function e(l,h){let u=l.array,f=l.usage,p=u.byteLength,m=i.createBuffer();i.bindBuffer(h,m),i.bufferData(h,u,f),l.onUploadCallback();let d;if(u instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)d=i.HALF_FLOAT;else if(u instanceof Uint16Array)l.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=i.SHORT;else if(u instanceof Uint32Array)d=i.UNSIGNED_INT;else if(u instanceof Int32Array)d=i.INT;else if(u instanceof Int8Array)d=i.BYTE;else if(u instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,h,u){let f=h.array,p=h.updateRanges;if(i.bindBuffer(u,l),p.length===0)i.bufferSubData(u,0,f);else{p.sort((d,y)=>d.start-y.start);let m=0;for(let d=1;d<p.length;d++){let y=p[m],T=p[d];T.start<=y.start+y.count+1?y.count=Math.max(y.count,T.start+T.count-y.start):(++m,p[m]=T)}p.length=m+1;for(let d=0,y=p.length;d<y;d++){let T=p[d];i.bufferSubData(u,T.start*f.BYTES_PER_ELEMENT,f,T.start,T.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(i.deleteBuffer(h.buffer),t.delete(l))}function a(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,h),u.version=l.version}}return{get:s,remove:r,update:a}}var kg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zg=`#ifdef USE_ALPHAHASH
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
#endif`,Hg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xg=`#ifdef USE_AOMAP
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
#endif`,qg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yg=`#ifdef USE_BATCHING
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
#endif`,Zg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$g=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jg=`#ifdef USE_IRIDESCENCE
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
#endif`,Qg=`#ifdef USE_BUMPMAP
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
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,s0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,r0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,a0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,o0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,l0=`#define PI 3.141592653589793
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
} // validated`,c0=`vec3 transformedNormal = objectNormal;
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
#endif`,h0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,u0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,d0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,f0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,p0="gl_FragColor = linearToOutputTexel( gl_FragColor );",m0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,g0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_0=`#ifdef USE_ENVMAP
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
#endif`,y0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,v0=`#ifdef USE_ENVMAP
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
#endif`,M0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,S0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,b0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,E0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,w0=`#ifdef USE_GRADIENTMAP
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
}`,T0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,A0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,C0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,P0=`#ifdef USE_ENVMAP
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
#endif`,I0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,L0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,N0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,D0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,U0=`PhysicalMaterial material;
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
#endif`,O0=`uniform sampler2D dfgLUT;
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
}`,F0=`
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
#endif`,B0=`#if defined( RE_IndirectDiffuse )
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
#endif`,k0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,z0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,H0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,G0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,X0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,q0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Y0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Z0=`#if defined( USE_POINTS_UV )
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
#endif`,J0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,K0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,j0=`#if defined( USE_MORPHCOLORS )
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
#endif`,Q0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tx=`#ifdef USE_MORPHTARGETS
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
#endif`,ex=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ix=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ax=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ox=`#ifdef USE_NORMALMAP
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
#endif`,lx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ux=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,px=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_x=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bx=`float getShadowMask() {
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
}`,Ex=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wx=`#ifdef USE_SKINNING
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
#endif`,Tx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ax=`#ifdef USE_SKINNING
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
#endif`,Rx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Px=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ix=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lx=`#ifdef USE_TRANSMISSION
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
#endif`,Nx=`#ifdef USE_TRANSMISSION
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
#endif`,Dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kx=`uniform sampler2D t2D;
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
}`,zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hx=`uniform float backgroundBlurriness;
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
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wx=`#include <common>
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
}`,Xx=`#if DEPTH_PACKING == 3200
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
}`,qx=`#define DISTANCE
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
}`,Yx=`#define DISTANCE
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
}`,Zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$x=`uniform float scale;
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
}`,Kx=`uniform vec3 diffuse;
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
}`,jx=`#include <common>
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
}`,Qx=`uniform vec3 diffuse;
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
}`,t_=`#define LAMBERT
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
}`,e_=`#define LAMBERT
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
}`,n_=`#define MATCAP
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
}`,i_=`#define MATCAP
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
}`,s_=`#define NORMAL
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
}`,r_=`#define NORMAL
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
}`,a_=`#define PHONG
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
}`,o_=`#define PHONG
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
}`,l_=`#define STANDARD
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
}`,c_=`#define STANDARD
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
}`,h_=`#define TOON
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
}`,u_=`#define TOON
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
}`,d_=`uniform float size;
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
}`,f_=`uniform vec3 diffuse;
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
}`,p_=`#include <common>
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
}`,m_=`uniform vec3 color;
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
}`,g_=`uniform float rotation;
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
}`,x_=`uniform vec3 diffuse;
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
}`,Pe={alphahash_fragment:kg,alphahash_pars_fragment:zg,alphamap_fragment:Hg,alphamap_pars_fragment:Gg,alphatest_fragment:Vg,alphatest_pars_fragment:Wg,aomap_fragment:Xg,aomap_pars_fragment:qg,batching_pars_vertex:Yg,batching_vertex:Zg,begin_vertex:Jg,beginnormal_vertex:$g,bsdfs:Kg,iridescence_fragment:jg,bumpmap_pars_fragment:Qg,clipping_planes_fragment:t0,clipping_planes_pars_fragment:e0,clipping_planes_pars_vertex:n0,clipping_planes_vertex:i0,color_fragment:s0,color_pars_fragment:r0,color_pars_vertex:a0,color_vertex:o0,common:l0,defaultnormal_vertex:c0,displacementmap_pars_vertex:h0,displacementmap_vertex:u0,emissivemap_fragment:d0,emissivemap_pars_fragment:f0,colorspace_fragment:p0,colorspace_pars_fragment:m0,envmap_fragment:g0,envmap_common_pars_fragment:x0,envmap_pars_fragment:_0,envmap_pars_vertex:y0,envmap_physical_pars_fragment:P0,envmap_vertex:v0,fog_vertex:M0,fog_pars_vertex:S0,fog_fragment:b0,fog_pars_fragment:E0,gradientmap_pars_fragment:w0,lightmap_pars_fragment:T0,lights_lambert_fragment:A0,lights_lambert_pars_fragment:R0,lights_pars_begin:C0,lights_toon_fragment:I0,lights_toon_pars_fragment:L0,lights_phong_fragment:N0,lights_phong_pars_fragment:D0,lights_physical_fragment:U0,lights_physical_pars_fragment:O0,lights_fragment_begin:F0,lights_fragment_maps:B0,lights_fragment_end:k0,lightprobes_pars_fragment:z0,logdepthbuf_fragment:H0,logdepthbuf_pars_fragment:G0,logdepthbuf_pars_vertex:V0,logdepthbuf_vertex:W0,map_fragment:X0,map_pars_fragment:q0,map_particle_fragment:Y0,map_particle_pars_fragment:Z0,metalnessmap_fragment:J0,metalnessmap_pars_fragment:$0,morphinstance_vertex:K0,morphcolor_vertex:j0,morphnormal_vertex:Q0,morphtarget_pars_vertex:tx,morphtarget_vertex:ex,normal_fragment_begin:nx,normal_fragment_maps:ix,normal_pars_fragment:sx,normal_pars_vertex:rx,normal_vertex:ax,normalmap_pars_fragment:ox,clearcoat_normal_fragment_begin:lx,clearcoat_normal_fragment_maps:cx,clearcoat_pars_fragment:hx,iridescence_pars_fragment:ux,opaque_fragment:dx,packing:fx,premultiplied_alpha_fragment:px,project_vertex:mx,dithering_fragment:gx,dithering_pars_fragment:xx,roughnessmap_fragment:_x,roughnessmap_pars_fragment:yx,shadowmap_pars_fragment:vx,shadowmap_pars_vertex:Mx,shadowmap_vertex:Sx,shadowmask_pars_fragment:bx,skinbase_vertex:Ex,skinning_pars_vertex:wx,skinning_vertex:Tx,skinnormal_vertex:Ax,specularmap_fragment:Rx,specularmap_pars_fragment:Cx,tonemapping_fragment:Px,tonemapping_pars_fragment:Ix,transmission_fragment:Lx,transmission_pars_fragment:Nx,uv_pars_fragment:Dx,uv_pars_vertex:Ux,uv_vertex:Ox,worldpos_vertex:Fx,background_vert:Bx,background_frag:kx,backgroundCube_vert:zx,backgroundCube_frag:Hx,cube_vert:Gx,cube_frag:Vx,depth_vert:Wx,depth_frag:Xx,distance_vert:qx,distance_frag:Yx,equirect_vert:Zx,equirect_frag:Jx,linedashed_vert:$x,linedashed_frag:Kx,meshbasic_vert:jx,meshbasic_frag:Qx,meshlambert_vert:t_,meshlambert_frag:e_,meshmatcap_vert:n_,meshmatcap_frag:i_,meshnormal_vert:s_,meshnormal_frag:r_,meshphong_vert:a_,meshphong_frag:o_,meshphysical_vert:l_,meshphysical_frag:c_,meshtoon_vert:h_,meshtoon_frag:u_,points_vert:d_,points_frag:f_,shadow_vert:p_,shadow_frag:m_,sprite_vert:g_,sprite_frag:x_},Jt={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ee}},envmap:{envMap:{value:null},envMapRotation:{value:new Ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ee},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0},uvTransform:{value:new Ee}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}}},qi={basic:{uniforms:Bn([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.fog]),vertexShader:Pe.meshbasic_vert,fragmentShader:Pe.meshbasic_frag},lambert:{uniforms:Bn([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,Jt.lights,{emissive:{value:new be(0)},envMapIntensity:{value:1}}]),vertexShader:Pe.meshlambert_vert,fragmentShader:Pe.meshlambert_frag},phong:{uniforms:Bn([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,Jt.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Pe.meshphong_vert,fragmentShader:Pe.meshphong_frag},standard:{uniforms:Bn([Jt.common,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.roughnessmap,Jt.metalnessmap,Jt.fog,Jt.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag},toon:{uniforms:Bn([Jt.common,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.gradientmap,Jt.fog,Jt.lights,{emissive:{value:new be(0)}}]),vertexShader:Pe.meshtoon_vert,fragmentShader:Pe.meshtoon_frag},matcap:{uniforms:Bn([Jt.common,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,{matcap:{value:null}}]),vertexShader:Pe.meshmatcap_vert,fragmentShader:Pe.meshmatcap_frag},points:{uniforms:Bn([Jt.points,Jt.fog]),vertexShader:Pe.points_vert,fragmentShader:Pe.points_frag},dashed:{uniforms:Bn([Jt.common,Jt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pe.linedashed_vert,fragmentShader:Pe.linedashed_frag},depth:{uniforms:Bn([Jt.common,Jt.displacementmap]),vertexShader:Pe.depth_vert,fragmentShader:Pe.depth_frag},normal:{uniforms:Bn([Jt.common,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,{opacity:{value:1}}]),vertexShader:Pe.meshnormal_vert,fragmentShader:Pe.meshnormal_frag},sprite:{uniforms:Bn([Jt.sprite,Jt.fog]),vertexShader:Pe.sprite_vert,fragmentShader:Pe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pe.background_vert,fragmentShader:Pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ee}},vertexShader:Pe.backgroundCube_vert,fragmentShader:Pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pe.cube_vert,fragmentShader:Pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pe.equirect_vert,fragmentShader:Pe.equirect_frag},distance:{uniforms:Bn([Jt.common,Jt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pe.distance_vert,fragmentShader:Pe.distance_frag},shadow:{uniforms:Bn([Jt.lights,Jt.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:Pe.shadow_vert,fragmentShader:Pe.shadow_frag}};qi.physical={uniforms:Bn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ee},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ee},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ee},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ee},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ee},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ee}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag};var Xc={r:0,b:0,g:0},__=new Fe,wp=new Ee;wp.set(-1,0,0,0,1,0,0,0,1);function y_(i,t,e,n,s,r){let a=new be(0),l=s===!0?0:1,h,u,f=null,p=0,m=null;function d(R){let U=R.isScene===!0?R.background:null;if(U&&U.isTexture){let C=R.backgroundBlurriness>0;U=t.get(U,C)}return U}function y(R){let U=!1,C=d(R);C===null?_(a,l):C&&C.isColor&&(_(C,1),U=!0);let k=i.xr.getEnvironmentBlendMode();k==="additive"?e.buffers.color.setClear(0,0,0,1,r):k==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||U)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function T(R,U){let C=d(U);C&&C.isCubeTexture?(u===void 0&&(u=new oe(new Ri(1,1,1),new xi({name:"BackgroundCubeMaterial",uniforms:xr(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(k,D,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=C,u.material.uniforms.backgroundBlurriness.value=U.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(__.makeRotationFromEuler(U.backgroundRotation)).transpose(),C.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(wp),u.material.toneMapped=Ne.getTransfer(C.colorSpace)!==He,(f!==C||p!==C.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,f=C,p=C.version,m=i.toneMapping),u.layers.enableAll(),R.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(h===void 0&&(h=new oe(new us(2,2),new xi({name:"BackgroundMaterial",uniforms:xr(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:Ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=C,h.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,h.material.toneMapped=Ne.getTransfer(C.colorSpace)!==He,C.matrixAutoUpdate===!0&&C.updateMatrix(),h.material.uniforms.uvTransform.value.copy(C.matrix),(f!==C||p!==C.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,f=C,p=C.version,m=i.toneMapping),h.layers.enableAll(),R.unshift(h,h.geometry,h.material,0,0,null))}function _(R,U){R.getRGB(Xc,Du(i)),e.buffers.color.setClear(Xc.r,Xc.g,Xc.b,U,r)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(R,U=1){a.set(R),l=U,_(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(R){l=R,_(a,l)},render:y,addToRenderList:T,dispose:x}}function v_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,a=!1;function l(J,et,lt,q,ct){let dt=!1,at=p(J,q,lt,et);r!==at&&(r=at,u(r.object)),dt=d(J,q,lt,ct),dt&&y(J,q,lt,ct),ct!==null&&t.update(ct,i.ELEMENT_ARRAY_BUFFER),(dt||a)&&(a=!1,C(J,et,lt,q),ct!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(ct).buffer))}function h(){return i.createVertexArray()}function u(J){return i.bindVertexArray(J)}function f(J){return i.deleteVertexArray(J)}function p(J,et,lt,q){let ct=q.wireframe===!0,dt=n[et.id];dt===void 0&&(dt={},n[et.id]=dt);let at=J.isInstancedMesh===!0?J.id:0,wt=dt[at];wt===void 0&&(wt={},dt[at]=wt);let ut=wt[lt.id];ut===void 0&&(ut={},wt[lt.id]=ut);let Mt=ut[ct];return Mt===void 0&&(Mt=m(h()),ut[ct]=Mt),Mt}function m(J){let et=[],lt=[],q=[];for(let ct=0;ct<e;ct++)et[ct]=0,lt[ct]=0,q[ct]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:et,enabledAttributes:lt,attributeDivisors:q,object:J,attributes:{},index:null}}function d(J,et,lt,q){let ct=r.attributes,dt=et.attributes,at=0,wt=lt.getAttributes();for(let ut in wt)if(wt[ut].location>=0){let Et=ct[ut],ie=dt[ut];if(ie===void 0&&(ut==="instanceMatrix"&&J.instanceMatrix&&(ie=J.instanceMatrix),ut==="instanceColor"&&J.instanceColor&&(ie=J.instanceColor)),Et===void 0||Et.attribute!==ie||ie&&Et.data!==ie.data)return!0;at++}return r.attributesNum!==at||r.index!==q}function y(J,et,lt,q){let ct={},dt=et.attributes,at=0,wt=lt.getAttributes();for(let ut in wt)if(wt[ut].location>=0){let Et=dt[ut];Et===void 0&&(ut==="instanceMatrix"&&J.instanceMatrix&&(Et=J.instanceMatrix),ut==="instanceColor"&&J.instanceColor&&(Et=J.instanceColor));let ie={};ie.attribute=Et,Et&&Et.data&&(ie.data=Et.data),ct[ut]=ie,at++}r.attributes=ct,r.attributesNum=at,r.index=q}function T(){let J=r.newAttributes;for(let et=0,lt=J.length;et<lt;et++)J[et]=0}function _(J){x(J,0)}function x(J,et){let lt=r.newAttributes,q=r.enabledAttributes,ct=r.attributeDivisors;lt[J]=1,q[J]===0&&(i.enableVertexAttribArray(J),q[J]=1),ct[J]!==et&&(i.vertexAttribDivisor(J,et),ct[J]=et)}function R(){let J=r.newAttributes,et=r.enabledAttributes;for(let lt=0,q=et.length;lt<q;lt++)et[lt]!==J[lt]&&(i.disableVertexAttribArray(lt),et[lt]=0)}function U(J,et,lt,q,ct,dt,at){at===!0?i.vertexAttribIPointer(J,et,lt,ct,dt):i.vertexAttribPointer(J,et,lt,q,ct,dt)}function C(J,et,lt,q){T();let ct=q.attributes,dt=lt.getAttributes(),at=et.defaultAttributeValues;for(let wt in dt){let ut=dt[wt];if(ut.location>=0){let Mt=ct[wt];if(Mt===void 0&&(wt==="instanceMatrix"&&J.instanceMatrix&&(Mt=J.instanceMatrix),wt==="instanceColor"&&J.instanceColor&&(Mt=J.instanceColor)),Mt!==void 0){let Et=Mt.normalized,ie=Mt.itemSize,Me=t.get(Mt);if(Me===void 0)continue;let xt=Me.buffer,Yt=Me.type,ee=Me.bytesPerElement,Vt=Yt===i.INT||Yt===i.UNSIGNED_INT||Mt.gpuType===oc;if(Mt.isInterleavedBufferAttribute){let It=Mt.data,ye=It.isInterleavedBuffer===!0?It.stride:It.itemSize,cn=Mt.offset;if(It.isInstancedInterleavedBuffer||It.isInstancedBufferAttribute){for(let jt=0;jt<ut.locationSize;jt++)x(ut.location+jt,It.meshPerAttribute);J.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=It.meshPerAttribute*It.count)}else for(let jt=0;jt<ut.locationSize;jt++)_(ut.location+jt);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let jt=0;jt<ut.locationSize;jt++)U(ut.location+jt,ie/ut.locationSize,Yt,Et,ye*ee,(cn+ie/ut.locationSize*jt)*ee,Vt)}else{if(Mt.isInstancedBufferAttribute){for(let It=0;It<ut.locationSize;It++)x(ut.location+It,Mt.meshPerAttribute);J.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let It=0;It<ut.locationSize;It++)_(ut.location+It);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let It=0;It<ut.locationSize;It++)U(ut.location+It,ie/ut.locationSize,Yt,Et,ie*ee,ie/ut.locationSize*It*ee,Vt)}}else if(at!==void 0){let Et=at[wt];if(Et!==void 0)switch(Et.length){case 2:i.vertexAttrib2fv(ut.location,Et);break;case 3:i.vertexAttrib3fv(ut.location,Et);break;case 4:i.vertexAttrib4fv(ut.location,Et);break;default:i.vertexAttrib1fv(ut.location,Et)}}}}R()}function k(){tt();for(let J in n){let et=n[J];for(let lt in et){let q=et[lt];for(let ct in q){let dt=q[ct];for(let at in dt)f(dt[at].object),delete dt[at];delete q[ct]}}delete n[J]}}function D(J){if(n[J.id]===void 0)return;let et=n[J.id];for(let lt in et){let q=et[lt];for(let ct in q){let dt=q[ct];for(let at in dt)f(dt[at].object),delete dt[at];delete q[ct]}}delete n[J.id]}function v(J){for(let et in n){let lt=n[et];for(let q in lt){let ct=lt[q];if(ct[J.id]===void 0)continue;let dt=ct[J.id];for(let at in dt)f(dt[at].object),delete dt[at];delete ct[J.id]}}}function A(J){for(let et in n){let lt=n[et],q=J.isInstancedMesh===!0?J.id:0,ct=lt[q];if(ct!==void 0){for(let dt in ct){let at=ct[dt];for(let wt in at)f(at[wt].object),delete at[wt];delete ct[dt]}delete lt[q],Object.keys(lt).length===0&&delete n[et]}}}function tt(){X(),a=!0,r!==s&&(r=s,u(r.object))}function X(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:tt,resetDefaultState:X,dispose:k,releaseStatesOfGeometry:D,releaseStatesOfObject:A,releaseStatesOfProgram:v,initAttributes:T,enableAttribute:_,disableUnusedAttributes:R}}function M_(i,t,e){let n;function s(h){n=h}function r(h,u){i.drawArrays(n,h,u),e.update(u,n,1)}function a(h,u,f){f!==0&&(i.drawArraysInstanced(n,h,u,f),e.update(u,n,f))}function l(h,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,u,0,f);let m=0;for(let d=0;d<f;d++)m+=u[d];e.update(m,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function S_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Ii&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(v){let A=v===Pi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Zn&&v!==_i&&!A&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",f=h(u);f!==u&&(pe("WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&pe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),R=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),U=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),k=i.getParameter(i.MAX_SAMPLES),D=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:m,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:y,maxTextureSize:T,maxCubemapSize:_,maxAttributes:x,maxVertexUniforms:R,maxVaryings:U,maxFragmentUniforms:C,maxSamples:k,samples:D}}function b_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ei,l=new Ee,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(p,m){let d=p.length!==0||m||n!==0||s;return s=m,n=p.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,m){e=f(p,m,0)},this.setState=function(p,m,d){let y=p.clippingPlanes,T=p.clipIntersection,_=p.clipShadows,x=i.get(p);if(!s||y===null||y.length===0||r&&!_)r?f(null):u();else{let R=r?0:n,U=R*4,C=x.clippingState||null;h.value=C,C=f(y,m,U,d);for(let k=0;k!==U;++k)C[k]=e[k];x.clippingState=C,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=R}};function u(){h.value!==e&&(h.value=e,h.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(p,m,d,y){let T=p!==null?p.length:0,_=null;if(T!==0){if(_=h.value,y!==!0||_===null){let x=d+T*4,R=m.matrixWorldInverse;l.getNormalMatrix(R),(_===null||_.length<x)&&(_=new Float32Array(x));for(let U=0,C=d;U!==T;++U,C+=4)a.copy(p[U]).applyMatrix4(R,l),a.normal.toArray(_,C),_[C+3]=a.constant}h.value=_,h.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,_}}var wo=class extends si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new io(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ri(5,5,5),r=new xi({name:"CubemapFromEquirect",uniforms:xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:fr});r.uniforms.tEquirect.value=e;let a=new oe(s,r),l=e.minFilter;return e.minFilter===fs&&(e.minFilter=Vn),new ra(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ip=256,E_=3,w_=20,Tp=256,Ap=16,T_=3,A_=new G,R_=new be,fa=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ra(1,10,null),this._boxMesh=new oe(new Ri(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=A_}=r,h=this._renderer;this._setSize(a);let u=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let p=h.autoClear,m=h.autoClearColor,d=h.autoClearDepth,y=h.autoClearStencil,T=t.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,T===null&&(t.background=h.getClearColor(R_));let _=new ra(n,s,f);return _.position.copy(l),_.update(h,t),h.autoClear=p,h.autoClearColor=m,h.autoClearDepth=d,h.autoClearStencil=y,t.background=T,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(u,e)),this._applyPMREM(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ap(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ip,Pu(t))}_fromTexture(t,e){t.mapping===mr||t.mapping===ca?this._setSize(t.image.length===0?ip:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=sp(t,!1,!1),n=Math.log2(t)-E_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===mr||t.mapping===ca?(this._cubemapMaterial===null&&(this._cubemapMaterial=ap()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=C_(),this._integrationMaterial=P_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ap);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-T_)r.roughness.value=l,this._renderCube(t,a,this._integrationMaterial);else{let h=l>0?Math.log2(e)+.5*Math.log2(6/(Tp*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=h,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=I_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function sp(i,t,e){return new wo(i,{minFilter:fs,generateMipmaps:t,type:Pi,colorSpace:Za,depthBuffer:e})}function To(i,t,e){return new xi({name:i,uniforms:t,vertexShader:Pe.cube_vert,fragmentShader:e,side:An,blending:fr,depthTest:!1,depthWrite:!1})}function C_(){return To("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Tp}u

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
	`)}function P_(){return To("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ap}},`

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
	`)}function I_(){return To("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${w_}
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
	`)}function rp(){return To("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ap(){return To("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function L_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(m,d=!1){return m==null?null:d?a(m):r(m)}function r(m){if(m&&m.isTexture){let d=m.mapping;if(d===sc||d===rc)if(t.has(m)){let y=t.get(m).texture;return l(y,m.mapping)}else{let y=m.image;if(y&&y.height>0){let T=new wo(y.height);return T.fromEquirectangularTexture(i,m),t.set(m,T),m.addEventListener("dispose",u),l(T.texture,m.mapping)}else return null}}return m}function a(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let d=m.mapping,y=d===sc||d===rc,T=d===mr||d===ca;if(y||T){let _=e.get(m),x=_!==void 0?_.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==x)return n===null&&(n=new fa(i)),_=y?n.fromEquirectangular(m,_):n.fromCubemap(m,_),_.texture.pmremVersion=m.pmremVersion,e.set(m,_),_.texture;if(_!==void 0)return _.texture;{let R=m.image;return y&&R&&R.height>0||T&&R&&h(R)?(n===null&&(n=new fa(i)),_=y?n.fromEquirectangular(m):n.fromCubemap(m),_.texture.pmremVersion=m.pmremVersion,e.set(m,_),m.addEventListener("dispose",f),_.texture):null}}}return m}function l(m,d){return d===sc?m.mapping=mr:d===rc&&(m.mapping=ca),m}function h(m){let d=0,y=6;for(let T=0;T<y;T++)m[T]!==void 0&&d++;return d===y}function u(m){let d=m.target;d.removeEventListener("dispose",u);let y=t.get(d);y!==void 0&&(t.delete(d),y.dispose())}function f(m){let d=m.target;d.removeEventListener("dispose",f);let y=e.get(d);y!==void 0&&(e.delete(d),y.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function N_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ga("WebGLRenderer: "+n+" extension not supported."),s}}}function D_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(y=>delete s[y]);function l(y){h(y.target)}function h(y){y.index!==null&&t.remove(y.index);for(let _ in y.attributes)t.remove(y.attributes[_]);y.removeEventListener("dispose",l),delete s[y.id],a.unregister(y);let T=r.get(y);T&&(t.remove(T),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,e.memory.geometries--}function u(y,T){return s[T.id]!==void 0||(T.addEventListener("dispose",l),s[T.id]=new WeakRef(T),a.register(T,T.id,T),e.memory.geometries++),T}function f(y){let T=y.attributes;for(let _ in T)t.update(T[_],i.ARRAY_BUFFER)}function p(y){let T=y.index,_=y.attributes.position,x=0;if(_===void 0)return;let R=T!==null?T.array.length:_.array.length/3-1,U=_.count>=65535?Qa:ja,C=new U(Math.ceil(R/3)*6,1),k=C.array;if(T!==null){let v=T.array;x=T.version;for(let A=0,tt=0;A<R;A+=3){let X=v[A+0],J=v[A+1],et=v[A+2];k[tt++]=X,k[tt++]=J,k[tt++]=J,k[tt++]=et,k[tt++]=et,k[tt++]=X}}else{x=_.version;for(let v=0,A=0;v<R;v+=3){let tt=v+0,X=v+1,J=v+2;k[A++]=tt,k[A++]=X,k[A++]=X,k[A++]=J,k[A++]=J,k[A++]=tt}}C.version=x;let D=r.get(y);D&&t.remove(D),r.set(y,C)}function m(y){let T=r.get(y);if(T){let _=y.index;_!==null&&T.version<_.version&&p(y)}else p(y);return r.get(y)}function d(){for(let y in s){let T=s[y].deref();T!==void 0&&h(T)}}return{get:u,update:f,getWireframeAttribute:m,dispose:d}}function U_(i,t,e){let n;function s(p){n=p}let r,a;function l(p){r=p.type,a=p.bytesPerElement}function h(p,m){i.drawElements(n,m,r,p*a),e.update(m,n,1)}function u(p,m,d){d!==0&&(i.drawElementsInstanced(n,m,r,p*a,d),e.update(m,n,d))}function f(p,m,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,p,0,d);let T=0;for(let _=0;_<d;_++)T+=m[_];e.update(T,n,1)}this.setMode=s,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function O_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:ve("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function F_(i,t,e){let n=new WeakMap,s=new an;function r(a,l,h){let u=a.morphTargetInfluences,f=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,p=f!==void 0?f.length:0,m=n.get(l);if(m===void 0||m.count!==p){let tt=function(){v.dispose(),n.delete(l),l.removeEventListener("dispose",tt)};m!==void 0&&m.texture.dispose();let d=l.morphAttributes.position!==void 0,y=l.morphAttributes.normal!==void 0,T=l.morphAttributes.color!==void 0,_=l.morphAttributes.position||[],x=l.morphAttributes.normal||[],R=l.morphAttributes.color||[],U=0;d===!0&&(U=1),y===!0&&(U=2),T===!0&&(U=3);let C=l.attributes.position.count*U,k=1;C>t.maxTextureSize&&(k=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);let D=new Float32Array(C*k*4*p),v=new Ka(D,C,k,p);v.type=_i,v.needsUpdate=!0;let A=U*4;for(let X=0;X<p;X++){let J=_[X],et=x[X],lt=R[X],q=C*k*4*X;for(let ct=0;ct<J.count;ct++){let dt=ct*A;d===!0&&(s.fromBufferAttribute(J,ct),D[q+dt+0]=s.x,D[q+dt+1]=s.y,D[q+dt+2]=s.z,D[q+dt+3]=0),y===!0&&(s.fromBufferAttribute(et,ct),D[q+dt+4]=s.x,D[q+dt+5]=s.y,D[q+dt+6]=s.z,D[q+dt+7]=0),T===!0&&(s.fromBufferAttribute(lt,ct),D[q+dt+8]=s.x,D[q+dt+9]=s.y,D[q+dt+10]=s.z,D[q+dt+11]=lt.itemSize===4?s.w:1)}}m={count:p,texture:v,size:new te(C,k)},n.set(l,m),l.addEventListener("dispose",tt)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let T=0;T<u.length;T++)d+=u[T];let y=l.morphTargetsRelative?1:1-d;h.getUniforms().setValue(i,"morphTargetBaseInfluence",y),h.getUniforms().setValue(i,"morphTargetInfluences",u)}h.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),h.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function B_(i,t,e,n,s){let r=new WeakMap;function a(u){let f=s.render.frame,p=u.geometry,m=t.get(u,p);if(r.get(m)!==f&&(t.update(m),r.set(m,f)),u.isInstancedMesh&&(u.hasEventListener("dispose",h)===!1&&u.addEventListener("dispose",h),r.get(u)!==f&&(e.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,i.ARRAY_BUFFER),r.set(u,f))),u.isSkinnedMesh){let d=u.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return m}function l(){r=new WeakMap}function h(u){let f=u.target;f.removeEventListener("dispose",h),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:l}}var k_={[uu]:"LINEAR_TONE_MAPPING",[du]:"REINHARD_TONE_MAPPING",[fu]:"CINEON_TONE_MAPPING",[mo]:"ACES_FILMIC_TONE_MAPPING",[mu]:"AGX_TONE_MAPPING",[gu]:"NEUTRAL_TONE_MAPPING",[pu]:"CUSTOM_TONE_MAPPING"};function z_(i,t,e,n,s,r){let a=new si(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,h=null,u=null,f=new Tn;f.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Xe([0,2,0,0,2,0],2));let p=new Hl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new oe(f,p),d=new uo(-1,1,1,-1,0,1),y=null,T=null,_=!1,x,R=null,U=[],C=!1;this.setSize=function(k,D){a.setSize(k,D),l!==null&&l.setSize(k,D),h!==null&&h.setSize(k,D);for(let v=0;v<U.length;v++){let A=U[v];A.setSize&&A.setSize(k,D)}},this.setEffects=function(k){U=k,C=U.length>0&&U[0].isRenderPass===!0;let D=a.width,v=a.height;U.length>0&&l===null&&(l=new si(D,v,{type:Pi,depthBuffer:!1,stencilBuffer:!1}),h=new si(D,v,{type:Pi,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&U.some(tt=>tt.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&u===null&&(u=new hs(D,v),r===!0&&(u.format=ps,u.type=gr)),a.dispose(),a.depthTexture=A?u:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let tt=0;tt<U.length;tt++){let X=U[tt];X.setSize&&X.setSize(D,v),A&&X.needsDepthTexture===!0&&X.setDepthTexture&&X.setDepthTexture(u)}},this.begin=function(k,D){if(_||k.toneMapping===Wi&&U.length===0)return!1;if(R=D,D!==null){let v=D.width,A=D.height;(a.width!==v||a.height!==A)&&this.setSize(v,A)}return C===!1&&k.setRenderTarget(a),x=k.toneMapping,k.toneMapping=Wi,!0},this.hasRenderPass=function(){return C},this.end=function(k,D){k.toneMapping=x,_=!0;let v=a,A=l;for(let tt=0;tt<U.length;tt++){let X=U[tt];X.enabled!==!1&&(X.render(k,A,v,D),X.needsSwap!==!1&&(v=A,A=A===l?h:l))}if(y!==k.outputColorSpace||T!==k.toneMapping){y=k.outputColorSpace,T=k.toneMapping,p.defines={},Ne.getTransfer(y)===He&&(p.defines.SRGB_TRANSFER="");let tt=k_[T];tt&&(p.defines[tt]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=v.texture,k.setRenderTarget(R),k.render(m,d),R=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),f.dispose(),p.dispose()}}var Rp=new Wn,Cp=new hs(1,1),Pp=new so(1),Ip=new Ka,Lp=new Pl,Np=new io,op=[],lp=[],cp=new Float32Array(16),hp=new Float32Array(9),up=new Float32Array(4);function pa(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=op[s];if(r===void 0&&(r=new Float32Array(s),op[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function Sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function bn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Zc(i,t){let e=lp[t];e===void 0&&(e=new Int32Array(t),lp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function H_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function G_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2fv(this.addr,t),bn(e,t)}}function V_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Sn(e,t))return;i.uniform3fv(this.addr,t),bn(e,t)}}function W_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4fv(this.addr,t),bn(e,t)}}function X_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),bn(e,t)}else{if(Sn(e,n))return;up.set(n),i.uniformMatrix2fv(this.addr,!1,up),bn(e,n)}}function q_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),bn(e,t)}else{if(Sn(e,n))return;hp.set(n),i.uniformMatrix3fv(this.addr,!1,hp),bn(e,n)}}function Y_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),bn(e,t)}else{if(Sn(e,n))return;cp.set(n),i.uniformMatrix4fv(this.addr,!1,cp),bn(e,n)}}function Z_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function J_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2iv(this.addr,t),bn(e,t)}}function $_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;i.uniform3iv(this.addr,t),bn(e,t)}}function K_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4iv(this.addr,t),bn(e,t)}}function j_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2uiv(this.addr,t),bn(e,t)}}function ty(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;i.uniform3uiv(this.addr,t),bn(e,t)}}function ey(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4uiv(this.addr,t),bn(e,t)}}function Jc(i){return i.version===0&&(i.compareFunction=Tu,i.needsUpdate=!0),i}function ny(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Jc(Cp):r=Rp,e.setTexture2D(t||r,s)}function iy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Lp,s)}function sy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Jc(Pp):r=Np,e.setTextureCube(t||r,s)}function ry(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ip,s)}function ay(i){switch(i){case 5126:return H_;case 35664:return G_;case 35665:return V_;case 35666:return W_;case 35674:return X_;case 35675:return q_;case 35676:return Y_;case 5124:case 35670:return Z_;case 35667:case 35671:return J_;case 35668:case 35672:return $_;case 35669:case 35673:return K_;case 5125:return j_;case 36294:return Q_;case 36295:return ty;case 36296:return ey;case 35678:case 36198:case 36298:case 36306:case 35682:return ny;case 35679:case 36299:case 36307:return iy;case 35680:case 36300:case 36308:case 36293:return sy;case 36289:case 36303:case 36311:case 36292:return ry}}function oy(i,t){i.uniform1fv(this.addr,t)}function ly(i,t){let e=pa(t,this.size,2);i.uniform2fv(this.addr,e)}function cy(i,t){let e=pa(t,this.size,3);i.uniform3fv(this.addr,e)}function hy(i,t){let e=pa(t,this.size,4);i.uniform4fv(this.addr,e)}function uy(i,t){let e=pa(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function dy(i,t){let e=pa(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function fy(i,t){let e=pa(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function py(i,t){i.uniform1iv(this.addr,t)}function my(i,t){i.uniform2iv(this.addr,t)}function gy(i,t){i.uniform3iv(this.addr,t)}function xy(i,t){i.uniform4iv(this.addr,t)}function _y(i,t){i.uniform1uiv(this.addr,t)}function yy(i,t){i.uniform2uiv(this.addr,t)}function vy(i,t){i.uniform3uiv(this.addr,t)}function My(i,t){i.uniform4uiv(this.addr,t)}function Sy(i,t,e){let n=this.cache,s=t.length,r=Zc(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Jc(Cp):a=Rp;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function by(i,t,e){let n=this.cache,s=t.length,r=Zc(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Lp,r[a])}function Ey(i,t,e){let n=this.cache,s=t.length,r=Zc(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Jc(Pp):a=Np;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function wy(i,t,e){let n=this.cache,s=t.length,r=Zc(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ip,r[a])}function Ty(i){switch(i){case 5126:return oy;case 35664:return ly;case 35665:return cy;case 35666:return hy;case 35674:return uy;case 35675:return dy;case 35676:return fy;case 5124:case 35670:return py;case 35667:case 35671:return my;case 35668:case 35672:return gy;case 35669:case 35673:return xy;case 5125:return _y;case 36294:return yy;case 36295:return vy;case 36296:return My;case 35678:case 36198:case 36298:case 36306:case 35682:return Sy;case 35679:case 36299:case 36307:return by;case 35680:case 36300:case 36308:case 36293:return Ey;case 36289:case 36303:case 36311:case 36292:return wy}}var zu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ay(e.type)}},Hu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ty(e.type)}},Gu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Bu=/(\w+)(\])?(\[|\.)?/g;function dp(i,t){i.seq.push(t),i.map[t.id]=t}function Ay(i,t,e){let n=i.name,s=n.length;for(Bu.lastIndex=0;;){let r=Bu.exec(n),a=Bu.lastIndex,l=r[1],h=r[2]==="]",u=r[3];if(h&&(l=l|0),u===void 0||u==="["&&a+2===s){dp(e,u===void 0?new zu(l,i,t):new Hu(l,i,t));break}else{let p=e.map[l];p===void 0&&(p=new Gu(l),dp(e,p)),e=p}}}var da=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),h=t.getUniformLocation(e,l.name);Ay(l,h,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],h=n[l.id];h.needsUpdate!==!1&&l.setValue(t,h.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function fp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ry=37297,Cy=0;function Py(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var pp=new Ee;function Iy(i){Ne._getMatrix(pp,Ne.workingColorSpace,i);let t=`mat3( ${pp.elements.map(e=>e.toFixed(4))} )`;switch(Ne.getTransfer(i)){case Ja:return[t,"LinearTransferOETF"];case He:return[t,"sRGBTransferOETF"];default:return pe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function mp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Py(i.getShaderSource(t),l)}else return r}function Ly(i,t){let e=Iy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ny={[uu]:"Linear",[du]:"Reinhard",[fu]:"Cineon",[mo]:"ACESFilmic",[mu]:"AgX",[gu]:"Neutral",[pu]:"Custom"};function Dy(i,t){let e=Ny[t];return e===void 0?(pe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var qc=new G;function Uy(){Ne.getLuminanceCoefficients(qc);let i=qc.x.toFixed(4),t=qc.y.toFixed(4),e=qc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Oy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Eo).join(`
`)}function Fy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function By(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function Eo(i){return i!==""}function gp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function xp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ky=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vu(i){return i.replace(ky,zy)}function zy(i,t){let e=Pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Vu(e)}var Hy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _p(i){return i.replace(Hy,Gy)}function Gy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Vy={[dr]:"SHADOWMAP_TYPE_PCF",[oa]:"SHADOWMAP_TYPE_VSM"};function Wy(i){return Vy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Xy={[ca]:"ENVMAP_MODE_REFRACTION"};function qy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Xy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Yy={[hu]:"ENVMAP_BLENDING_MULTIPLY",[Uf]:"ENVMAP_BLENDING_MIX",[Of]:"ENVMAP_BLENDING_ADD"};function Zy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Yy[i.combine]||"ENVMAP_BLENDING_NONE"}function Jy(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,h=Wy(e),u=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=qy(e),p=Zy(e),m=Oy(e),d=Fy(r),y=s.createProgram(),T,_,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(T=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Eo).join(`
`),T.length>0&&(T+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Eo).join(`
`),_.length>0&&(_+=`
`)):(T=[yp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Eo).join(`
`),_=[yp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wi?"#define TONE_MAPPING":"",e.toneMapping!==Wi?Pe.tonemapping_pars_fragment:"",e.toneMapping!==Wi?Dy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Pe.colorspace_pars_fragment,Ly("linearToOutputTexel",e.outputColorSpace),Uy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Eo).join(`
`)),a=Vu(a),a=gp(a,e),a=xp(a,e),l=Vu(l),l=gp(l,e),l=xp(l,e),a=_p(a),l=_p(l),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,T=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,_=["#define varying in",e.glslVersion===Au?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Au?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let R=x+T+a,U=x+_+l,C=fp(s,s.VERTEX_SHADER,R),k=fp(s,s.FRAGMENT_SHADER,U);s.attachShader(y,C),s.attachShader(y,k),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function D(X){if(i.debug.checkShaderErrors){let J=s.getProgramInfoLog(y)||"",et=s.getShaderInfoLog(C)||"",lt=s.getShaderInfoLog(k)||"",q=J.trim(),ct=et.trim(),dt=lt.trim(),at=!0,wt=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(at=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,C,k);else{let ut=mp(s,C,"vertex"),Mt=mp(s,k,"fragment");ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+X.name+`
Material Type: `+X.type+`

Program Info Log: `+q+`
`+ut+`
`+Mt)}else q!==""?pe("WebGLProgram: Program Info Log:",q):(ct===""||dt==="")&&(wt=!1);wt&&(X.diagnostics={runnable:at,programLog:q,vertexShader:{log:ct,prefix:T},fragmentShader:{log:dt,prefix:_}})}s.deleteShader(C),s.deleteShader(k),v=new da(s,y),A=By(s,y)}let v;this.getUniforms=function(){return v===void 0&&D(this),v};let A;this.getAttributes=function(){return A===void 0&&D(this),A};let tt=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return tt===!1&&(tt=s.getProgramParameter(y,Ry)),tt},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Cy++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=C,this.fragmentShader=k,this}var $y=0,Wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Xu(t),e.set(t,n)),n}},Xu=class{constructor(t){this.id=$y++,this.code=t,this.usedTimes=0}};function Ky(i){return i===Zs||i===Mo||i===So}function jy(i,t,e,n,s,r){let a=new jr,l=new Wu,h=new Set,u=[],f=new Map,p=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return h.add(v),v===0?"uv":`uv${v}`}function y(v,A,tt,X,J,et){let lt=X.fog,q=J.geometry,ct=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?X.environment:null,dt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,at=t.get(v.envMap||ct,dt),wt=m[v.type],ut=n.precision;v.precision!==null&&(ut=n.getMaxPrecision(v.precision),ut!==v.precision&&pe("WebGLProgram.getParameters:",v.precision,"not supported, using",ut,"instead."));let Mt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Et=Mt!==void 0?Mt.length:0,ie=0;q.morphAttributes.position!==void 0&&(ie=1),q.morphAttributes.normal!==void 0&&(ie=2),q.morphAttributes.color!==void 0&&(ie=3);let Me,xt,Yt,ee;if(wt){let Dt=qi[wt];Me=Dt.vertexShader,xt=Dt.fragmentShader}else{Me=v.vertexShader,xt=v.fragmentShader;let Dt=l.getVertexShaderStage(v),Oe=l.getFragmentShaderStage(v);l.update(v,Dt,Oe),Yt=Dt.id,ee=Oe.id}let Vt=i.getRenderTarget(),It=i.state.buffers.depth.getReversed(),ye=J.isInstancedMesh===!0,cn=J.isBatchedMesh===!0,jt=!!v.map,me=!!v.matcap,Ie=!!at,xe=Ie&&at.isPMREMTexture===!0,Ft=!!v.aoMap,ge=!!v.lightMap,on=!!v.bumpMap&&v.wireframe===!1,Je=!!v.normalMap,qn=!!v.displacementMap,$e=!!v.emissiveMap,un=!!v.metalnessMap,Rn=!!v.roughnessMap,kn=v.anisotropy>0,z=v.clearcoat>0,zn=v.diffuseRoughness>0,se=v.dispersion>0,_e=v.retroreflectivity>0,Lt=v.iridescence>0,Ye=v.sheen>0,re=v.transmission>0,he=kn&&!!v.anisotropyMap,I=z&&!!v.clearcoatMap,S=z&&!!v.clearcoatNormalMap,st=z&&!!v.clearcoatRoughnessMap,Tt=zn&&!!v.diffuseRoughnessMap,yt=Lt&&!!v.iridescenceMap,Nt=Lt&&!!v.iridescenceThicknessMap,Wt=Ye&&!!v.sheenColorMap,pt=Ye&&!!v.sheenRoughnessMap,gt=!!v.specularMap,zt=!!v.specularColorMap,B=!!v.specularIntensityMap,nt=re&&!!v.transmissionMap,K=re&&!!v.thicknessMap,_t=!!v.gradientMap,Rt=!!v.alphaMap,Ot=v.alphaTest>0,ne=!!v.alphaHash,we=!!v.extensions,Ct=Wi;v.toneMapped&&(Vt===null||Vt.isXRRenderTarget===!0)&&(Ct=i.toneMapping);let Pt=xe?at.isCompressedCubeTexture?at.image[0].mipmaps:at.mipmaps:null,qt={shaderID:wt,shaderType:v.type,shaderName:v.name,vertexShader:Me,fragmentShader:xt,defines:v.defines,customVertexShaderID:Yt,customFragmentShaderID:ee,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:ut,batching:cn,batchingColor:cn&&J._colorsTexture!==null,instancing:ye,instancingColor:ye&&J.instanceColor!==null,instancingMorph:ye&&J.morphTexture!==null,outputColorSpace:Vt===null?i.outputColorSpace:Vt.isXRRenderTarget===!0?Vt.texture.colorSpace:Ne.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:jt,matcap:me,envMap:Ie,envMapMode:Ie&&at.mapping,envMapPMREM:xe,envMapMaxLod:xe?Pt.length-1:null,envMapSize:xe?Pt[0].width:null,aoMap:Ft,lightMap:ge,bumpMap:on,normalMap:Je,displacementMap:qn,emissiveMap:$e,normalMapObjectSpace:Je&&v.normalMapType===kf,normalMapTangentSpace:Je&&v.normalMapType===Wc,packedNormalMap:Je&&v.normalMapType===Wc&&Ky(v.normalMap.format),metalnessMap:un,roughnessMap:Rn,anisotropy:kn,anisotropyMap:he,clearcoat:z,clearcoatMap:I,clearcoatNormalMap:S,clearcoatRoughnessMap:st,diffuseRoughness:zn,diffuseRoughnessMap:Tt,dispersion:se,retroreflection:_e,iridescence:Lt,iridescenceMap:yt,iridescenceThicknessMap:Nt,sheen:Ye,sheenColorMap:Wt,sheenRoughnessMap:pt,specularMap:gt,specularColorMap:zt,specularIntensityMap:B,transmission:re,transmissionMap:nt,thicknessMap:K,gradientMap:_t,opaque:v.transparent===!1&&v.blending===la&&v.alphaToCoverage===!1,alphaMap:Rt,alphaTest:Ot,alphaHash:ne,combine:v.combine,mapUv:jt&&d(v.map.channel),aoMapUv:Ft&&d(v.aoMap.channel),lightMapUv:ge&&d(v.lightMap.channel),bumpMapUv:on&&d(v.bumpMap.channel),normalMapUv:Je&&d(v.normalMap.channel),displacementMapUv:qn&&d(v.displacementMap.channel),emissiveMapUv:$e&&d(v.emissiveMap.channel),metalnessMapUv:un&&d(v.metalnessMap.channel),roughnessMapUv:Rn&&d(v.roughnessMap.channel),anisotropyMapUv:he&&d(v.anisotropyMap.channel),clearcoatMapUv:I&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Tt&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:yt&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Wt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:pt&&d(v.sheenRoughnessMap.channel),specularMapUv:gt&&d(v.specularMap.channel),specularColorMapUv:zt&&d(v.specularColorMap.channel),specularIntensityMapUv:B&&d(v.specularIntensityMap.channel),transmissionMapUv:nt&&d(v.transmissionMap.channel),thicknessMapUv:K&&d(v.thicknessMap.channel),alphaMapUv:Rt&&d(v.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Je||kn),vertexNormals:!!q.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!q.attributes.uv&&(jt||Rt),fog:!!lt,useFog:v.fog===!0,fogExp2:!!lt&&lt.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||q.attributes.normal===void 0&&Je===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:It,skinning:J.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:ie,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:et.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&tt.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ct,decodeVideoTexture:jt&&v.map.isVideoTexture===!0&&Ne.getTransfer(v.map.colorSpace)===He,decodeVideoTextureEmissive:$e&&v.emissiveMap.isVideoTexture===!0&&Ne.getTransfer(v.emissiveMap.colorSpace)===He,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Xn,flipSided:v.side===An,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:we&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&v.extensions.multiDraw===!0||cn)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return qt.vertexUv1s=h.has(1),qt.vertexUv2s=h.has(2),qt.vertexUv3s=h.has(3),h.clear(),qt}function T(v){let A=[];if(v.shaderID?A.push(v.shaderID):(A.push(v.customVertexShaderID),A.push(v.customFragmentShaderID)),v.defines!==void 0)for(let tt in v.defines)A.push(tt),A.push(v.defines[tt]);return v.isRawShaderMaterial===!1&&(_(A,v),x(A,v),A.push(i.outputColorSpace)),A.push(v.customProgramCacheKey),A.join()}function _(v,A){v.push(A.precision),v.push(A.outputColorSpace),v.push(A.envMapMode),v.push(A.envMapPMREM),v.push(A.envMapMaxLod),v.push(A.envMapSize),v.push(A.mapUv),v.push(A.alphaMapUv),v.push(A.lightMapUv),v.push(A.aoMapUv),v.push(A.bumpMapUv),v.push(A.normalMapUv),v.push(A.displacementMapUv),v.push(A.emissiveMapUv),v.push(A.metalnessMapUv),v.push(A.roughnessMapUv),v.push(A.anisotropyMapUv),v.push(A.clearcoatMapUv),v.push(A.clearcoatNormalMapUv),v.push(A.clearcoatRoughnessMapUv),v.push(A.diffuseRoughnessMapUv),v.push(A.iridescenceMapUv),v.push(A.iridescenceThicknessMapUv),v.push(A.sheenColorMapUv),v.push(A.sheenRoughnessMapUv),v.push(A.specularMapUv),v.push(A.specularColorMapUv),v.push(A.specularIntensityMapUv),v.push(A.transmissionMapUv),v.push(A.thicknessMapUv),v.push(A.combine),v.push(A.fogExp2),v.push(A.sizeAttenuation),v.push(A.morphTargetsCount),v.push(A.numSunLights),v.push(A.numDirLights),v.push(A.numPointLights),v.push(A.numSpotLights),v.push(A.numSpotLightMaps),v.push(A.numHemiLights),v.push(A.numRectAreaLights),v.push(A.numSunLightShadows),v.push(A.numDirLightShadows),v.push(A.numPointLightShadows),v.push(A.numSpotLightShadows),v.push(A.numSpotLightShadowsWithMaps),v.push(A.numLightProbes),v.push(A.numLightProbeGrids),v.push(A.shadowMapType),v.push(A.toneMapping),v.push(A.numClippingPlanes),v.push(A.numClipIntersection),v.push(A.depthPacking)}function x(v,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function R(v){let A=m[v.type],tt;if(A){let X=qi[A];tt=tp.clone(X.uniforms)}else tt=v.uniforms;return tt}function U(v,A){let tt=f.get(A);return tt!==void 0?++tt.usedTimes:(tt=new Jy(i,A,v,s),u.push(tt),f.set(A,tt)),tt}function C(v){if(--v.usedTimes===0){let A=u.indexOf(v);u[A]=u[u.length-1],u.pop(),f.delete(v.cacheKey),v.destroy()}}function k(v){l.remove(v)}function D(){l.dispose()}return{getParameters:y,getProgramCacheKey:T,getUniforms:R,acquireProgram:U,releaseProgram:C,releaseShaderCache:k,programs:u,dispose:D}}function Qy(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,h){i.get(a)[l]=h}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function tv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function vp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Mp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(m){let d=0;return m.isInstancedMesh&&(d+=2),m.isSkinnedMesh&&(d+=1),d}function l(m,d,y,T,_,x){let R=i[t];return R===void 0?(R={id:m.id,object:m,geometry:d,material:y,materialVariant:a(m),groupOrder:T,renderOrder:m.renderOrder,z:_,group:x},i[t]=R):(R.id=m.id,R.object=m,R.geometry=d,R.material=y,R.materialVariant=a(m),R.groupOrder=T,R.renderOrder=m.renderOrder,R.z=_,R.group=x),t++,R}function h(m,d,y,T,_,x,R){R.reversedDepth===!0&&(_=-_);let U=l(m,d,y,T,_,x);y.transmission>0?n.push(U):y.transparent===!0?s.push(U):e.push(U)}function u(m,d,y,T,_,x){let R=l(m,d,y,T,_,x);y.transmission>0?n.unshift(R):y.transparent===!0?s.unshift(R):e.unshift(R)}function f(m,d){e.length>1&&e.sort(m||tv),n.length>1&&n.sort(d||vp),s.length>1&&s.sort(d||vp)}function p(){for(let m=t,d=i.length;m<d;m++){let y=i[m];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:h,unshift:u,finish:p,sort:f}}function ev(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Mp,i.set(n,[a])):s>=r.length?(a=new Mp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function nv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new be};break;case"SpotLight":e={position:new G,direction:new G,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new be,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new be,groundColor:new be};break;case"RectAreaLight":e={color:new be,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function iv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var sv=0;function rv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function av(i){let t=new nv,e=iv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new G);let s=new G,r=new Fe,a=new Fe;function l(u){let f=0,p=0,m=0;for(let et=0;et<9;et++)n.probe[et].set(0,0,0);let d=0,y=0,T=0,_=0,x=0,R=0,U=0,C=0,k=0,D=0,v=0,A=0,tt=0,X=0;u.sort(rv);for(let et=0,lt=u.length;et<lt;et++){let q=u[et],ct=q.color,dt=q.intensity,at=q.distance,wt=null;if(q.shadow&&q.shadow.map&&(q.shadow.map.texture.format===Zs?wt=q.shadow.map.texture:wt=q.shadow.map.depthTexture||q.shadow.map.texture),q.isAmbientLight)f+=ct.r*dt,p+=ct.g*dt,m+=ct.b*dt;else if(q.isLightProbe){for(let ut=0;ut<9;ut++)n.probe[ut].addScaledVector(q.sh.coefficients[ut],dt);X++}else if(q.isSunLight){let ut=t.get(q);if(ut.color.copy(q.color).multiplyScalar(q.intensity),q.castShadow){let Mt=q.shadow,Et=e.get(q);Et.shadowIntensity=Mt.intensity,Et.shadowBias=Mt.bias,Et.shadowNormalBias=Mt.normalBias,Et.shadowRadius=Mt.radius,Et.shadowMapSize.copy(Mt.mapSize).multiply(Mt.getFrameExtents()),n.sunShadow[y]=Et,n.sunShadowMap[y]=wt;let ie=Mt.getViewportCount();for(let Me=0;Me<ie;Me++)n.sunShadowMatrix[T+Me]=Mt.getMatrix(Me),n.sunShadowCascade[T+Me]=Mt._cascadeData[Me];T+=ie,y++}n.sun[d]=ut,d++}else if(q.isDirectionalLight){let ut=t.get(q);if(ut.color.copy(q.color).multiplyScalar(q.intensity),q.castShadow){let Mt=q.shadow,Et=e.get(q);Et.shadowIntensity=Mt.intensity,Et.shadowBias=Mt.bias,Et.shadowNormalBias=Mt.normalBias,Et.shadowRadius=Mt.radius,Et.shadowMapSize=Mt.mapSize,n.directionalShadow[_]=Et,n.directionalShadowMap[_]=wt,n.directionalShadowMatrix[_]=q.shadow.matrix,k++}n.directional[_]=ut,_++}else if(q.isSpotLight){let ut=t.get(q);ut.position.setFromMatrixPosition(q.matrixWorld),ut.color.copy(ct).multiplyScalar(dt),ut.distance=at,ut.coneCos=Math.cos(q.angle),ut.penumbraCos=Math.cos(q.angle*(1-q.penumbra)),ut.decay=q.decay,n.spot[R]=ut;let Mt=q.shadow;if(q.map&&(n.spotLightMap[A]=q.map,A++,Mt.updateMatrices(q),q.castShadow&&tt++),n.spotLightMatrix[R]=Mt.matrix,q.castShadow){let Et=e.get(q);Et.shadowIntensity=Mt.intensity,Et.shadowBias=Mt.bias,Et.shadowNormalBias=Mt.normalBias,Et.shadowRadius=Mt.radius,Et.shadowMapSize=Mt.mapSize,n.spotShadow[R]=Et,n.spotShadowMap[R]=wt,v++}R++}else if(q.isRectAreaLight){let ut=t.get(q);ut.color.copy(ct).multiplyScalar(dt),ut.halfWidth.set(q.width*.5,0,0),ut.halfHeight.set(0,q.height*.5,0),n.rectArea[U]=ut,U++}else if(q.isPointLight){let ut=t.get(q);if(ut.color.copy(q.color).multiplyScalar(q.intensity),ut.distance=q.distance,ut.decay=q.decay,q.castShadow){let Mt=q.shadow,Et=e.get(q);Et.shadowIntensity=Mt.intensity,Et.shadowBias=Mt.bias,Et.shadowNormalBias=Mt.normalBias,Et.shadowRadius=Mt.radius,Et.shadowMapSize=Mt.mapSize,Et.shadowCameraNear=Mt.camera.near,Et.shadowCameraFar=Mt.camera.far,n.pointShadow[x]=Et,n.pointShadowMap[x]=wt,n.pointShadowMatrix[x]=q.shadow.matrix,D++}n.point[x]=ut,x++}else if(q.isHemisphereLight){let ut=t.get(q);ut.skyColor.copy(q.color).multiplyScalar(dt),ut.groundColor.copy(q.groundColor).multiplyScalar(dt),n.hemi[C]=ut,C++}}U>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Jt.LTC_FLOAT_1,n.rectAreaLTC2=Jt.LTC_FLOAT_2):(n.rectAreaLTC1=Jt.LTC_HALF_1,n.rectAreaLTC2=Jt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=p,n.ambient[2]=m;let J=n.hash;(J.sunLength!==d||J.directionalLength!==_||J.pointLength!==x||J.spotLength!==R||J.rectAreaLength!==U||J.hemiLength!==C||J.numSunShadows!==y||J.numDirectionalShadows!==k||J.numPointShadows!==D||J.numSpotShadows!==v||J.numSpotMaps!==A||J.numLightProbes!==X)&&(n.sun.length=d,n.directional.length=_,n.spot.length=R,n.rectArea.length=U,n.point.length=x,n.hemi.length=C,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=k,n.directionalShadowMap.length=k,n.directionalShadowMatrix.length=k,n.pointShadow.length=D,n.pointShadowMap.length=D,n.pointShadowMatrix.length=D,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+A-tt,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=tt,n.numLightProbes=X,J.sunLength=d,J.directionalLength=_,J.pointLength=x,J.spotLength=R,J.rectAreaLength=U,J.hemiLength=C,J.numSunShadows=y,J.numDirectionalShadows=k,J.numPointShadows=D,J.numSpotShadows=v,J.numSpotMaps=A,J.numLightProbes=X,n.version=sv++)}function h(u,f){let p=0,m=0,d=0,y=0,T=0,_=0,x=f.matrixWorldInverse;for(let R=0,U=u.length;R<U;R++){let C=u[R];if(C.isSunLight){let k=n.sun[p];k.direction.setFromMatrixPosition(C.matrixWorld),k.direction.transformDirection(x),p++}else if(C.isDirectionalLight){let k=n.directional[m];k.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),k.direction.sub(s),k.direction.transformDirection(x),m++}else if(C.isSpotLight){let k=n.spot[y];k.position.setFromMatrixPosition(C.matrixWorld),k.position.applyMatrix4(x),k.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),k.direction.sub(s),k.direction.transformDirection(x),y++}else if(C.isRectAreaLight){let k=n.rectArea[T];k.position.setFromMatrixPosition(C.matrixWorld),k.position.applyMatrix4(x),a.identity(),r.copy(C.matrixWorld),r.premultiply(x),a.extractRotation(r),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),k.halfWidth.applyMatrix4(a),k.halfHeight.applyMatrix4(a),T++}else if(C.isPointLight){let k=n.point[d];k.position.setFromMatrixPosition(C.matrixWorld),k.position.applyMatrix4(x),d++}else if(C.isHemisphereLight){let k=n.hemi[_];k.direction.setFromMatrixPosition(C.matrixWorld),k.direction.transformDirection(x),_++}}}return{setup:l,setupView:h,state:n}}function Sp(i){let t=new av(i),e=[],n=[],s=[];function r(p){f.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function l(p){n.push(p)}function h(){t.setup(e),s.sort((p,m)=>p.priority-m.priority||p.id-m.id)}function u(p){t.setupView(e,p)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:h,setupLightsView:u,pushLight:a,pushShadow:l}}function ov(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new Sp(i),t.set(s,[l])):r>=a.length?(l=new Sp(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cv=`uniform sampler2D shadow_pass;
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
}`,hv=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],uv=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],bp=new Fe,bo=new G,ku=new G;function dv(i,t,e){let n=new Hs,s=new te,r=new te,a=new an,l=new Gl,h=new Vl,u={},f=e.maxTextureSize,p={[Ys]:An,[An]:Ys,[Xn]:Xn},m=new xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:lv,fragmentShader:cv}),d=m.clone();d.defines.HORIZONTAL_PASS=1;let y=new Tn;y.setAttribute("position",new Ti(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new oe(y,m),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dr;let x=this.type;this.render=function(D,v,A){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||D.length===0)return;this.type===ic&&(pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=dr);let tt=i.getRenderTarget(),X=i.getActiveCubeFace(),J=i.getActiveMipmapLevel(),et=i.state;et.setBlending(fr),et.buffers.depth.getReversed()===!0?et.buffers.color.setClear(0,0,0,0):et.buffers.color.setClear(1,1,1,1),et.buffers.depth.setTest(!0),et.setScissorTest(!1);let lt=x!==this.type;lt&&v.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(ct=>ct.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,ct=D.length;q<ct;q++){let dt=D[q],at=dt.shadow;if(at===void 0){pe("WebGLShadowMap:",dt,"has no shadow.");continue}if(at.autoUpdate===!1&&at.needsUpdate===!1)continue;s.copy(at.mapSize);let wt=at.getFrameExtents();s.multiply(wt),r.copy(at.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/wt.x),s.x=r.x*wt.x,at.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/wt.y),s.y=r.y*wt.y,at.mapSize.y=r.y));let ut=i.state.buffers.depth.getReversed();if(at.camera._reversedDepth=ut,at.map===null||lt===!0){if(at.map!==null&&(at.map.depthTexture!==null&&(at.map.depthTexture.dispose(),at.map.depthTexture=null),at.map.dispose()),this.type===oa){if(dt.isPointLight){pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}at.map=new si(s.x,s.y,{format:Zs,type:Pi,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),at.map.texture.name=dt.name+".shadowMap",at.map.depthTexture=new hs(s.x,s.y,_i),at.map.depthTexture.name=dt.name+".shadowMapDepth",at.map.depthTexture.format=as,at.map.depthTexture.compareFunction=null,at.map.depthTexture.minFilter=xn,at.map.depthTexture.magFilter=xn}else dt.isPointLight?(at.map=new wo(s.x),at.map.depthTexture=new so(s.x,Ci)):(at.map=new si(s.x,s.y),at.map.depthTexture=new hs(s.x,s.y,Ci)),at.map.depthTexture.name=dt.name+".shadowMap",at.map.depthTexture.format=as,this.type===dr?(at.map.depthTexture.compareFunction=ut?wu:Eu,at.map.depthTexture.minFilter=Vn,at.map.depthTexture.magFilter=Vn):(at.map.depthTexture.compareFunction=null,at.map.depthTexture.minFilter=xn,at.map.depthTexture.magFilter=xn);at.camera.updateProjectionMatrix()}at.map.isWebGLCubeRenderTarget!==!0&&(at.map.width!==s.x||at.map.height!==s.y)&&at.map.setSize(s.x,s.y);let Mt=at.map.isWebGLCubeRenderTarget?6:at.getViewportCount();dt.isPointLight!==!0&&at.updateMatrices(dt,A);let Et=at.camera.layers.mask&4294967294?at.camera.layers:A.layers;for(let ie=0;ie<Mt;ie++){let Me=at.getCamera(ie);if(dt.isPointLight){let xt=at.camera,Yt=at.matrix,ee=dt.distance||xt.far;ee!==xt.far&&(xt.far=ee,xt.updateProjectionMatrix()),bo.setFromMatrixPosition(dt.matrixWorld),xt.position.copy(bo),ku.copy(xt.position),ku.add(hv[ie]),xt.up.copy(uv[ie]),xt.lookAt(ku),xt.updateMatrixWorld(),Yt.makeTranslation(-bo.x,-bo.y,-bo.z),bp.multiplyMatrices(xt.projectionMatrix,xt.matrixWorldInverse),at._frustum.setFromProjectionMatrix(bp,xt.coordinateSystem,xt.reversedDepth)}if(at.map.isWebGLCubeRenderTarget)i.setRenderTarget(at.map,ie),i.clear();else{ie===0&&(i.setRenderTarget(at.map),i.clear());let xt=at.getViewport(ie);a.set(r.x*xt.x,r.y*xt.y,r.x*xt.z,r.y*xt.w),et.viewport(a)}n=at.getFrustum(ie),C(v,A,Me,dt,Et,this.type)}at.isPointLightShadow!==!0&&this.type===oa&&R(at,A),at.needsUpdate=!1}x=this.type,_.needsUpdate=!1,i.setRenderTarget(tt,X,J)};function R(D,v){let A=t.update(T);m.defines.VSM_SAMPLES!==D.blurSamples&&(m.defines.VSM_SAMPLES=D.blurSamples,d.defines.VSM_SAMPLES=D.blurSamples,m.needsUpdate=!0,d.needsUpdate=!0),D.mapPass===null?D.mapPass=new si(s.x,s.y,{format:Zs,type:Pi}):(D.mapPass.width!==D.map.width||D.mapPass.height!==D.map.height)&&D.mapPass.setSize(D.map.width,D.map.height),m.uniforms.shadow_pass.value=D.map.depthTexture,m.uniforms.resolution.value.set(D.map.width,D.map.height),m.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(v,null,A,m,T,null),d.uniforms.shadow_pass.value=D.mapPass.texture,d.uniforms.resolution.value.set(D.map.width,D.map.height),d.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(v,null,A,d,T,null)}function U(D,v,A,tt){let X=null,J=A.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(J!==void 0)X=J;else if(X=A.isPointLight===!0?h:l,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let et=X.uuid,lt=v.uuid,q=u[et];q===void 0&&(q={},u[et]=q);let ct=q[lt];ct===void 0&&(ct=X.clone(),q[lt]=ct,v.addEventListener("dispose",k)),X=ct}if(X.visible=v.visible,X.wireframe=v.wireframe,tt===oa?X.side=v.shadowSide!==null?v.shadowSide:v.side:X.side=v.shadowSide!==null?v.shadowSide:p[v.side],X.alphaMap=v.alphaMap,X.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,X.map=v.map,X.clipShadows=v.clipShadows,X.clippingPlanes=v.clippingPlanes,X.clipIntersection=v.clipIntersection,X.displacementMap=v.displacementMap,X.displacementScale=v.displacementScale,X.displacementBias=v.displacementBias,X.wireframeLinewidth=v.wireframeLinewidth,X.linewidth=v.linewidth,A.isPointLight===!0&&X.isMeshDistanceMaterial===!0){let et=i.properties.get(X);et.light=A}return X}function C(D,v,A,tt,X,J){if(D.visible===!1)return;if(D.layers.test(X)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&J===oa)&&(!D.frustumCulled||D.intersectsFrustum(n))){D.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,D.matrixWorld);let q=t.update(D),ct=D.material;if(Array.isArray(ct)){let dt=q.groups;for(let at=0,wt=dt.length;at<wt;at++){let ut=dt[at],Mt=ct[ut.materialIndex];if(Mt&&Mt.visible){let Et=U(D,Mt,tt,J);D.onBeforeShadow(i,D,v,A,q,Et,ut),i.renderBufferDirect(A,null,q,Et,D,ut),D.onAfterShadow(i,D,v,A,q,Et,ut)}}}else if(ct.visible){let dt=U(D,ct,tt,J);D.onBeforeShadow(i,D,v,A,q,dt,null),i.renderBufferDirect(A,null,q,dt,D,null),D.onAfterShadow(i,D,v,A,q,dt,null)}}let lt=D.children;for(let q=0,ct=lt.length;q<ct;q++)C(lt[q],v,A,tt,X,J)}function k(D){D.target.removeEventListener("dispose",k);for(let A in u){let tt=u[A],X=D.target.uuid;X in tt&&(tt[X].dispose(),delete tt[X])}}}function fv(i,t){function e(){let B=!1,nt=new an,K=null,_t=new an(0,0,0,0);return{setMask:function(Rt){K!==Rt&&!B&&(i.colorMask(Rt,Rt,Rt,Rt),K=Rt)},setLocked:function(Rt){B=Rt},setClear:function(Rt,Ot,ne,we,Ct){Ct===!0&&(Rt*=we,Ot*=we,ne*=we),nt.set(Rt,Ot,ne,we),_t.equals(nt)===!1&&(i.clearColor(Rt,Ot,ne,we),_t.copy(nt))},reset:function(){B=!1,K=null,_t.set(-1,0,0,0)}}}function n(){let B=!1,nt=!1,K=null,_t=null,Rt=null;return{setReversed:function(Ot){if(nt!==Ot){let ne=t.get("EXT_clip_control");Ot?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),nt=Ot;let we=Rt;Rt=null,this.setClear(we)}},getReversed:function(){return nt},setTest:function(Ot){Ot?It(i.DEPTH_TEST):ye(i.DEPTH_TEST)},setMask:function(Ot){K!==Ot&&!B&&(i.depthMask(Ot),K=Ot)},setFunc:function(Ot){if(nt&&(Ot=$f[Ot]),_t!==Ot){switch(Ot){case _l:i.depthFunc(i.NEVER);break;case yl:i.depthFunc(i.ALWAYS);break;case vl:i.depthFunc(i.LESS);break;case Yr:i.depthFunc(i.LEQUAL);break;case Ml:i.depthFunc(i.EQUAL);break;case Sl:i.depthFunc(i.GEQUAL);break;case bl:i.depthFunc(i.GREATER);break;case El:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=Ot}},setLocked:function(Ot){B=Ot},setClear:function(Ot){Rt!==Ot&&(Rt=Ot,nt&&(Ot=1-Ot),i.clearDepth(Ot))},reset:function(){B=!1,K=null,_t=null,Rt=null,nt=!1}}}function s(){let B=!1,nt=null,K=null,_t=null,Rt=null,Ot=null,ne=null,we=null,Ct=null;return{setTest:function(Pt){B||(Pt?It(i.STENCIL_TEST):ye(i.STENCIL_TEST))},setMask:function(Pt){nt!==Pt&&!B&&(i.stencilMask(Pt),nt=Pt)},setFunc:function(Pt,qt,Dt){(K!==Pt||_t!==qt||Rt!==Dt)&&(i.stencilFunc(Pt,qt,Dt),K=Pt,_t=qt,Rt=Dt)},setOp:function(Pt,qt,Dt){(Ot!==Pt||ne!==qt||we!==Dt)&&(i.stencilOp(Pt,qt,Dt),Ot=Pt,ne=qt,we=Dt)},setLocked:function(Pt){B=Pt},setClear:function(Pt){Ct!==Pt&&(i.clearStencil(Pt),Ct=Pt)},reset:function(){B=!1,nt=null,K=null,_t=null,Rt=null,Ot=null,ne=null,we=null,Ct=null}}}let r=new e,a=new n,l=new s,h={},u=new WeakMap,f={},p={},m={},d=new WeakMap,y=[],T=null,_=!1,x=null,R=null,U=null,C=null,k=null,D=null,v=null,A=new be(0,0,0),tt=0,X=!1,J=null,et=null,lt=null,q=null,ct=null,dt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),at=!1,wt=0,ut=i.getParameter(i.VERSION);ut.indexOf("WebGL")!==-1?(wt=parseFloat(/^WebGL (\d)/.exec(ut)[1]),at=wt>=1):ut.indexOf("OpenGL ES")!==-1&&(wt=parseFloat(/^OpenGL ES (\d)/.exec(ut)[1]),at=wt>=2);let Mt=null,Et={},ie=i.getParameter(i.SCISSOR_BOX),Me=i.getParameter(i.VIEWPORT),xt=new an().fromArray(ie),Yt=new an().fromArray(Me);function ee(B,nt,K,_t){let Rt=new Uint8Array(4),Ot=i.createTexture();i.bindTexture(B,Ot),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ne=0;ne<K;ne++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,_t,0,i.RGBA,i.UNSIGNED_BYTE,Rt):i.texImage2D(nt+ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Rt);return Ot}let Vt={};Vt[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),Vt[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Vt[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Vt[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),It(i.DEPTH_TEST),a.setFunc(Yr),on(!1),Je(su),It(i.CULL_FACE),Ft(fr);function It(B){f[B]!==!0&&(i.enable(B),f[B]=!0)}function ye(B){f[B]!==!1&&(i.disable(B),f[B]=!1)}function cn(B,nt){return m[B]!==nt?(i.bindFramebuffer(B,nt),m[B]=nt,B===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=nt),B===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=nt),!0):!1}function jt(B,nt){let K=y,_t=!1;if(B){K=d.get(nt),K===void 0&&(K=[],d.set(nt,K));let Rt=B.textures;if(K.length!==Rt.length||K[0]!==i.COLOR_ATTACHMENT0){for(let Ot=0,ne=Rt.length;Ot<ne;Ot++)K[Ot]=i.COLOR_ATTACHMENT0+Ot;K.length=Rt.length,_t=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,_t=!0);_t&&i.drawBuffers(K)}function me(B){return T!==B?(i.useProgram(B),T=B,!0):!1}let Ie={[pr]:i.FUNC_ADD,[_f]:i.FUNC_SUBTRACT,[yf]:i.FUNC_REVERSE_SUBTRACT};Ie[vf]=i.MIN,Ie[Mf]=i.MAX;let xe={[Sf]:i.ZERO,[bf]:i.ONE,[Ef]:i.SRC_COLOR,[lu]:i.SRC_ALPHA,[Pf]:i.SRC_ALPHA_SATURATE,[Rf]:i.DST_COLOR,[Tf]:i.DST_ALPHA,[wf]:i.ONE_MINUS_SRC_COLOR,[cu]:i.ONE_MINUS_SRC_ALPHA,[Cf]:i.ONE_MINUS_DST_COLOR,[Af]:i.ONE_MINUS_DST_ALPHA,[If]:i.CONSTANT_COLOR,[Lf]:i.ONE_MINUS_CONSTANT_COLOR,[Nf]:i.CONSTANT_ALPHA,[Df]:i.ONE_MINUS_CONSTANT_ALPHA};function Ft(B,nt,K,_t,Rt,Ot,ne,we,Ct,Pt){if(B===fr){_===!0&&(ye(i.BLEND),_=!1);return}if(_===!1&&(It(i.BLEND),_=!0),B!==xf){if(B!==x||Pt!==X){if((R!==pr||k!==pr)&&(i.blendEquation(i.FUNC_ADD),R=pr,k=pr),Pt)switch(B){case la:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ru:i.blendFunc(i.ONE,i.ONE);break;case au:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ou:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ve("WebGLState: Invalid blending: ",B);break}else switch(B){case la:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ru:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case au:ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ou:ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ve("WebGLState: Invalid blending: ",B);break}U=null,C=null,D=null,v=null,A.set(0,0,0),tt=0,x=B,X=Pt}return}Rt=Rt||nt,Ot=Ot||K,ne=ne||_t,(nt!==R||Rt!==k)&&(i.blendEquationSeparate(Ie[nt],Ie[Rt]),R=nt,k=Rt),(K!==U||_t!==C||Ot!==D||ne!==v)&&(i.blendFuncSeparate(xe[K],xe[_t],xe[Ot],xe[ne]),U=K,C=_t,D=Ot,v=ne),(we.equals(A)===!1||Ct!==tt)&&(i.blendColor(we.r,we.g,we.b,Ct),A.copy(we),tt=Ct),x=B,X=!1}function ge(B,nt){B.side===Xn?ye(i.CULL_FACE):It(i.CULL_FACE);let K=B.side===An;nt&&(K=!K),on(K),B.blending===la&&B.transparent===!1?Ft(fr):Ft(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let _t=B.stencilWrite;l.setTest(_t),_t&&(l.setMask(B.stencilWriteMask),l.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),l.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),$e(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?It(i.SAMPLE_ALPHA_TO_COVERAGE):ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function on(B){J!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),J=B)}function Je(B){B!==mf?(It(i.CULL_FACE),B!==et&&(B===su?i.cullFace(i.BACK):B===gf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ye(i.CULL_FACE),et=B}function qn(B){B!==lt&&(at&&i.lineWidth(B),lt=B)}function $e(B,nt,K){B?(It(i.POLYGON_OFFSET_FILL),(q!==nt||ct!==K)&&(q=nt,ct=K,a.getReversed()&&(nt=-nt,K=-K),i.polygonOffset(nt,K))):ye(i.POLYGON_OFFSET_FILL)}function un(B){B?It(i.SCISSOR_TEST):ye(i.SCISSOR_TEST)}function Rn(B){B===void 0&&(B=i.TEXTURE0+dt-1),Mt!==B&&(i.activeTexture(B),Mt=B)}function kn(B,nt,K){K===void 0&&(Mt===null?K=i.TEXTURE0+dt-1:K=Mt);let _t=Et[K];_t===void 0&&(_t={type:void 0,texture:void 0},Et[K]=_t),(_t.type!==B||_t.texture!==nt)&&(Mt!==K&&(i.activeTexture(K),Mt=K),i.bindTexture(B,nt||Vt[B]),_t.type=B,_t.texture=nt)}function z(){let B=Et[Mt];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function zn(){try{i.compressedTexImage2D(...arguments)}catch(B){ve("WebGLState:",B)}}function se(){try{i.compressedTexImage3D(...arguments)}catch(B){ve("WebGLState:",B)}}function _e(){try{i.texSubImage2D(...arguments)}catch(B){ve("WebGLState:",B)}}function Lt(){try{i.texSubImage3D(...arguments)}catch(B){ve("WebGLState:",B)}}function Ye(){try{i.compressedTexSubImage2D(...arguments)}catch(B){ve("WebGLState:",B)}}function re(){try{i.compressedTexSubImage3D(...arguments)}catch(B){ve("WebGLState:",B)}}function he(){try{i.texStorage2D(...arguments)}catch(B){ve("WebGLState:",B)}}function I(){try{i.texStorage3D(...arguments)}catch(B){ve("WebGLState:",B)}}function S(){try{i.texImage2D(...arguments)}catch(B){ve("WebGLState:",B)}}function st(){try{i.texImage3D(...arguments)}catch(B){ve("WebGLState:",B)}}function Tt(B){return p[B]!==void 0?p[B]:i.getParameter(B)}function yt(B,nt){p[B]!==nt&&(i.pixelStorei(B,nt),p[B]=nt)}function Nt(B){xt.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),xt.copy(B))}function Wt(B){Yt.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),Yt.copy(B))}function pt(B,nt){let K=u.get(nt);K===void 0&&(K=new WeakMap,u.set(nt,K));let _t=K.get(B);_t===void 0&&(_t=i.getUniformBlockIndex(nt,B.name),i.uniformBlockBinding(nt,_t,_t),K.set(B,_t))}function gt(B,nt,K){let Rt=u.get(nt).get(B);h[Rt]!==K&&(i.bindBufferBase(i.UNIFORM_BUFFER,Rt,K),h[Rt]=K)}function zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},p={},Mt=null,Et={},m={},h={},d=new WeakMap,y=[],T=null,_=!1,x=null,R=null,U=null,C=null,k=null,D=null,v=null,A=new be(0,0,0),tt=0,X=!1,J=null,et=null,lt=null,q=null,ct=null,xt.set(0,0,i.canvas.width,i.canvas.height),Yt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:It,disable:ye,bindFramebuffer:cn,drawBuffers:jt,useProgram:me,setBlending:Ft,setMaterial:ge,setFlipSided:on,setCullFace:Je,setLineWidth:qn,setPolygonOffset:$e,setScissorTest:un,activeTexture:Rn,bindTexture:kn,unbindTexture:z,compressedTexImage2D:zn,compressedTexImage3D:se,texImage2D:S,texImage3D:st,pixelStorei:yt,getParameter:Tt,updateUBOMapping:pt,uniformBlockBinding:gt,texStorage2D:he,texStorage3D:I,texSubImage2D:_e,texSubImage3D:Lt,compressedTexSubImage2D:Ye,compressedTexSubImage3D:re,scissor:Nt,viewport:Wt,reset:zt}}function pv(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new te,f=new WeakMap,p=new Set,m,d=new WeakMap,y=new Set,T=new FinalizationRegistry(I=>y.delete(I)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,S){return _?new OffscreenCanvas(I,S):$a("canvas")}function R(I,S,st){let Tt=1,yt=he(I);if((yt.width>st||yt.height>st)&&(Tt=st/Math.max(yt.width,yt.height)),Tt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Nt=Math.floor(Tt*yt.width),Wt=Math.floor(Tt*yt.height);m===void 0&&(m=x(Nt,Wt));let pt=S?x(Nt,Wt):m;return pt.width=Nt,pt.height=Wt,pt.getContext("2d").drawImage(I,0,0,Nt,Wt),pe("WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+Nt+"x"+Wt+")."),pt}else return"data"in I&&pe("WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),I;return I}function U(I){return I.generateMipmaps}function C(I){i.generateMipmap(I)}function k(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function D(I,S,st,Tt,yt,Nt=!1){if(I!==null){if(i[I]!==void 0)return i[I];pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Wt;Tt&&(Wt=t.get("EXT_texture_norm16"),Wt||pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pt=S;if(S===i.RED&&(st===i.FLOAT&&(pt=i.R32F),st===i.HALF_FLOAT&&(pt=i.R16F),st===i.UNSIGNED_BYTE&&(pt=i.R8),st===i.UNSIGNED_SHORT&&Wt&&(pt=Wt.R16_EXT),st===i.SHORT&&Wt&&(pt=Wt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(st===i.UNSIGNED_BYTE&&(pt=i.R8UI),st===i.UNSIGNED_SHORT&&(pt=i.R16UI),st===i.UNSIGNED_INT&&(pt=i.R32UI),st===i.BYTE&&(pt=i.R8I),st===i.SHORT&&(pt=i.R16I),st===i.INT&&(pt=i.R32I)),S===i.RG&&(st===i.FLOAT&&(pt=i.RG32F),st===i.HALF_FLOAT&&(pt=i.RG16F),st===i.UNSIGNED_BYTE&&(pt=i.RG8),st===i.UNSIGNED_SHORT&&Wt&&(pt=Wt.RG16_EXT),st===i.SHORT&&Wt&&(pt=Wt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(st===i.UNSIGNED_BYTE&&(pt=i.RG8UI),st===i.UNSIGNED_SHORT&&(pt=i.RG16UI),st===i.UNSIGNED_INT&&(pt=i.RG32UI),st===i.BYTE&&(pt=i.RG8I),st===i.SHORT&&(pt=i.RG16I),st===i.INT&&(pt=i.RG32I)),S===i.RGB_INTEGER&&(st===i.UNSIGNED_BYTE&&(pt=i.RGB8UI),st===i.UNSIGNED_SHORT&&(pt=i.RGB16UI),st===i.UNSIGNED_INT&&(pt=i.RGB32UI),st===i.BYTE&&(pt=i.RGB8I),st===i.SHORT&&(pt=i.RGB16I),st===i.INT&&(pt=i.RGB32I)),S===i.RGBA_INTEGER&&(st===i.UNSIGNED_BYTE&&(pt=i.RGBA8UI),st===i.UNSIGNED_SHORT&&(pt=i.RGBA16UI),st===i.UNSIGNED_INT&&(pt=i.RGBA32UI),st===i.BYTE&&(pt=i.RGBA8I),st===i.SHORT&&(pt=i.RGBA16I),st===i.INT&&(pt=i.RGBA32I)),S===i.RGB&&(st===i.UNSIGNED_SHORT&&Wt&&(pt=Wt.RGB16_EXT),st===i.SHORT&&Wt&&(pt=Wt.RGB16_SNORM_EXT),st===i.UNSIGNED_INT_5_9_9_9_REV&&(pt=i.RGB9_E5),st===i.UNSIGNED_INT_10F_11F_11F_REV&&(pt=i.R11F_G11F_B10F)),S===i.RGBA){let gt=Nt?Ja:Ne.getTransfer(yt);st===i.FLOAT&&(pt=i.RGBA32F),st===i.HALF_FLOAT&&(pt=i.RGBA16F),st===i.UNSIGNED_BYTE&&(pt=gt===He?i.SRGB8_ALPHA8:i.RGBA8),st===i.UNSIGNED_SHORT&&Wt&&(pt=Wt.RGBA16_EXT),st===i.SHORT&&Wt&&(pt=Wt.RGBA16_SNORM_EXT),st===i.UNSIGNED_SHORT_4_4_4_4&&(pt=i.RGBA4),st===i.UNSIGNED_SHORT_5_5_5_1&&(pt=i.RGB5_A1)}return(pt===i.R16F||pt===i.R32F||pt===i.RG16F||pt===i.RG32F||pt===i.RGBA16F||pt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function v(I,S){let st;return I?S===null||S===Ci||S===gr?st=i.DEPTH24_STENCIL8:S===_i?st=i.DEPTH32F_STENCIL8:S===ha&&(st=i.DEPTH24_STENCIL8,pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ci||S===gr?st=i.DEPTH_COMPONENT24:S===_i?st=i.DEPTH_COMPONENT32F:S===ha&&(st=i.DEPTH_COMPONENT16),st}function A(I,S){return U(I)===!0||I.isFramebufferTexture&&I.minFilter!==xn&&I.minFilter!==Vn?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function tt(I){let S=new WeakRef(I);n.get(I).__ref=S,y.add(S),T.register(I,S,S)}function X(I){let S=n.get(I).__ref;S!==void 0&&(y.delete(S),T.unregister(S))}function J(I){lt(I.target)}function et(I){q(I.target)}function lt(I){I.removeEventListener("dispose",J),X(I),dt(I),I.isVideoTexture&&f.delete(I),I.isHTMLTexture&&p.delete(I)}function q(I){I.removeEventListener("dispose",et),X(I),wt(I)}function ct(){for(let I of y){let S=I.deref();S!==void 0&&(S.isRenderTarget===!0?q(S):lt(S))}y.clear(),p.clear()}function dt(I){let S=n.get(I);if(S.__webglInit===void 0)return;let st=I.source,Tt=d.get(st);if(Tt){let yt=Tt[S.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&at(I),Object.keys(Tt).length===0&&d.delete(st)}n.remove(I)}function at(I){let S=n.get(I);i.deleteTexture(S.__webglTexture);let st=I.source,Tt=d.get(st);delete Tt[S.__cacheKey],a.memory.textures--}function wt(I){let S=n.get(I);S.__depthDisposeCallback&&S.__depthDisposeCallback();let st=I.depthTexture;if(st&&st.renderTarget===I&&lt(st),I.isWebGLCubeRenderTarget)for(let yt=0;yt<6;yt++){if(Array.isArray(S.__webglFramebuffer[yt]))for(let Nt=0;Nt<S.__webglFramebuffer[yt].length;Nt++)i.deleteFramebuffer(S.__webglFramebuffer[yt][Nt]);else i.deleteFramebuffer(S.__webglFramebuffer[yt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[yt])}else{if(Array.isArray(S.__webglFramebuffer))for(let yt=0;yt<S.__webglFramebuffer.length;yt++)i.deleteFramebuffer(S.__webglFramebuffer[yt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let yt=0;yt<S.__webglColorRenderbuffer.length;yt++)S.__webglColorRenderbuffer[yt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[yt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let Tt=I.textures;for(let yt=0,Nt=Tt.length;yt<Nt;yt++){let Wt=n.get(Tt[yt]);Wt.__webglTexture&&(i.deleteTexture(Wt.__webglTexture),a.memory.textures--),n.remove(Tt[yt])}n.remove(I)}let ut=0;function Mt(){ut=0}function Et(){return ut}function ie(I){ut=I}function Me(){let I=ut;return I>=s.maxTextures&&pe("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),ut+=1,I}function xt(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.mipmapsAutoUpdate),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function Yt(I,S){let st=n.get(I);if(I.isVideoTexture&&Ye(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&st.__version!==I.version){let Tt=I.image;if(Tt===null)pe("WebGLRenderer: Texture marked for update but no image data found.");else if(Tt.complete===!1)pe("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(st,I,S);return}}else I.isExternalTexture&&(st.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,st.__webglTexture,i.TEXTURE0+S)}function ee(I,S){let st=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&st.__version!==I.version){ge(st,I,S);return}else I.isExternalTexture&&(st.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,st.__webglTexture,i.TEXTURE0+S)}function Vt(I,S){let st=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&st.__version!==I.version){ge(st,I,S);return}e.bindTexture(i.TEXTURE_3D,st.__webglTexture,i.TEXTURE0+S)}function It(I,S){let st=n.get(I);if(I.version>0&&st.__version!==I.version){on(st,I,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture,i.TEXTURE0+S)}let ye={[wl]:i.REPEAT,[Hi]:i.CLAMP_TO_EDGE,[Tl]:i.MIRRORED_REPEAT},cn={[xn]:i.NEAREST,[Ff]:i.NEAREST_MIPMAP_NEAREST,[go]:i.NEAREST_MIPMAP_LINEAR,[Vn]:i.LINEAR,[ac]:i.LINEAR_MIPMAP_NEAREST,[fs]:i.LINEAR_MIPMAP_LINEAR},jt={[Hf]:i.NEVER,[Tu]:i.ALWAYS,[Gf]:i.LESS,[Eu]:i.LEQUAL,[Vf]:i.EQUAL,[wu]:i.GEQUAL,[Wf]:i.GREATER,[Xf]:i.NOTEQUAL};function me(I,S){if(S.type===_i&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Vn||S.magFilter===ac||S.magFilter===go||S.magFilter===fs||S.minFilter===Vn||S.minFilter===ac||S.minFilter===go||S.minFilter===fs)&&pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,ye[S.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,ye[S.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,ye[S.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,cn[S.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,cn[S.minFilter]),S.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,jt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===xn||S.minFilter!==go&&S.minFilter!==fs||S.type===_i&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ie(I,S){let st=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",J),tt(S));let Tt=S.source,yt=d.get(Tt);yt===void 0&&(yt={},d.set(Tt,yt));let Nt=xt(S);if(Nt!==I.__cacheKey){yt[Nt]===void 0&&(yt[Nt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,st=!0),yt[Nt].usedTimes++;let Wt=yt[I.__cacheKey];Wt!==void 0&&(yt[I.__cacheKey].usedTimes--,Wt.usedTimes===0&&at(S)),I.__cacheKey=Nt,I.__webglTexture=yt[Nt].texture}return st}function xe(I,S,st){return Math.floor(Math.floor(I/st)/S)}function Ft(I,S,st,Tt){let Nt=I.updateRanges;if(Nt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,st,Tt,S.data);else{Nt.sort((B,nt)=>B.start-nt.start);let Wt=0;for(let B=1;B<Nt.length;B++){let nt=Nt[Wt],K=Nt[B],_t=nt.start+nt.count,Rt=xe(K.start,S.width,4),Ot=xe(nt.start,S.width,4);K.start<=_t+1&&Rt===Ot&&xe(K.start+K.count-1,S.width,4)===Rt?nt.count=Math.max(nt.count,K.start+K.count-nt.start):(++Wt,Nt[Wt]=K)}Nt.length=Wt+1;let pt=e.getParameter(i.UNPACK_ROW_LENGTH),gt=e.getParameter(i.UNPACK_SKIP_PIXELS),zt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let B=0,nt=Nt.length;B<nt;B++){let K=Nt[B],_t=Math.floor(K.start/4),Rt=Math.ceil(K.count/4),Ot=_t%S.width,ne=Math.floor(_t/S.width),we=Rt,Ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ot),e.pixelStorei(i.UNPACK_SKIP_ROWS,ne),e.texSubImage2D(i.TEXTURE_2D,0,Ot,ne,we,Ct,st,Tt,S.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,pt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,zt)}}function ge(I,S,st){let Tt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Tt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Tt=i.TEXTURE_3D);let yt=Ie(I,S),Nt=S.source;e.bindTexture(Tt,I.__webglTexture,i.TEXTURE0+st);let Wt=n.get(Nt);if(Nt.version!==Wt.__version||yt===!0){if(e.activeTexture(i.TEXTURE0+st),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let Ct=Ne.getPrimaries(Ne.workingColorSpace),Pt=S.colorSpace===ms?null:Ne.getPrimaries(S.colorSpace),qt=S.colorSpace===ms||Ct===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let gt=R(S.image,!1,s.maxTextureSize);gt=re(S,gt);let zt=r.convert(S.format,S.colorSpace),B=r.convert(S.type),nt=D(S.internalFormat,zt,B,S.normalized,S.colorSpace,S.isVideoTexture);me(Tt,S);let K,_t=S.mipmaps,Rt=S.isVideoTexture!==!0,Ot=Wt.__version===void 0||yt===!0,ne=Nt.dataReady,we=A(S,gt);if(S.isDepthTexture)nt=v(S.format===ps,S.type),Ot&&(Rt?e.texStorage2D(i.TEXTURE_2D,1,nt,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,nt,gt.width,gt.height,0,zt,B,null));else if(S.isDataTexture)if(_t.length>0){Rt&&Ot&&e.texStorage2D(i.TEXTURE_2D,we,nt,_t[0].width,_t[0].height);for(let Ct=0,Pt=_t.length;Ct<Pt;Ct++)K=_t[Ct],Rt?ne&&e.texSubImage2D(i.TEXTURE_2D,Ct,0,0,K.width,K.height,zt,B,K.data):e.texImage2D(i.TEXTURE_2D,Ct,nt,K.width,K.height,0,zt,B,K.data);S.generateMipmaps=!1}else Rt?(Ot&&e.texStorage2D(i.TEXTURE_2D,we,nt,gt.width,gt.height),ne&&Ft(S,gt,zt,B)):e.texImage2D(i.TEXTURE_2D,0,nt,gt.width,gt.height,0,zt,B,gt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Rt&&Ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,we,nt,_t[0].width,_t[0].height,gt.depth);for(let Ct=0,Pt=_t.length;Ct<Pt;Ct++)if(K=_t[Ct],S.format!==Ii)if(zt!==null)if(Rt){if(ne)if(S.layerUpdates.size>0){let qt=Fu(K.width,K.height,S.format,S.type);for(let Dt of S.layerUpdates){let Oe=K.data.subarray(Dt*qt/K.data.BYTES_PER_ELEMENT,(Dt+1)*qt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ct,0,0,Dt,K.width,K.height,1,zt,Oe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ct,0,0,0,K.width,K.height,gt.depth,zt,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ct,nt,K.width,K.height,gt.depth,0,K.data,0,0);else pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Rt?ne&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Ct,0,0,0,K.width,K.height,gt.depth,zt,B,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Ct,nt,K.width,K.height,gt.depth,0,zt,B,K.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Rt&&Ot&&e.texStorage2D(i.TEXTURE_2D,we,nt,_t[0].width,_t[0].height);for(let Ct=0,Pt=_t.length;Ct<Pt;Ct++)K=_t[Ct],S.format!==Ii?zt!==null?Rt?ne&&e.compressedTexSubImage2D(i.TEXTURE_2D,Ct,0,0,K.width,K.height,zt,K.data):e.compressedTexImage2D(i.TEXTURE_2D,Ct,nt,K.width,K.height,0,K.data):pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Rt?ne&&e.texSubImage2D(i.TEXTURE_2D,Ct,0,0,K.width,K.height,zt,B,K.data):e.texImage2D(i.TEXTURE_2D,Ct,nt,K.width,K.height,0,zt,B,K.data)}else if(S.isDataArrayTexture)if(Rt){if(Ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,we,nt,gt.width,gt.height,gt.depth),ne)if(S.layerUpdates.size>0){let Ct=Fu(gt.width,gt.height,S.format,S.type);for(let Pt of S.layerUpdates){let qt=gt.data.subarray(Pt*Ct/gt.data.BYTES_PER_ELEMENT,(Pt+1)*Ct/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Pt,gt.width,gt.height,1,zt,B,qt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,zt,B,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,nt,gt.width,gt.height,gt.depth,0,zt,B,gt.data);else if(S.isData3DTexture)Rt?(Ot&&e.texStorage3D(i.TEXTURE_3D,we,nt,gt.width,gt.height,gt.depth),ne&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,zt,B,gt.data)):e.texImage3D(i.TEXTURE_3D,0,nt,gt.width,gt.height,gt.depth,0,zt,B,gt.data);else if(S.isFramebufferTexture){if(Ot)if(Rt)e.texStorage2D(i.TEXTURE_2D,we,nt,gt.width,gt.height);else{let Ct=gt.width,Pt=gt.height;for(let qt=0;qt<we;qt++)e.texImage2D(i.TEXTURE_2D,qt,nt,Ct,Pt,0,zt,B,null),Ct>>=1,Pt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let Ct=i.canvas;if(Ct.hasAttribute("layoutsubtree")||Ct.setAttribute("layoutsubtree","true"),gt.parentNode!==Ct){Ct.appendChild(gt),p.add(S),Ct.onpaint=Pt=>{let qt=Pt.changedElements;for(let Dt of p)qt.includes(Dt.image)&&(Dt.needsUpdate=!0)},Ct.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,gt);else{let qt=i.RGBA,Dt=i.RGBA,Oe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,qt,Dt,Oe,gt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_t.length>0){if(Rt&&Ot){let Ct=he(_t[0]);e.texStorage2D(i.TEXTURE_2D,we,nt,Ct.width,Ct.height)}for(let Ct=0,Pt=_t.length;Ct<Pt;Ct++)K=_t[Ct],Rt?ne&&e.texSubImage2D(i.TEXTURE_2D,Ct,0,0,zt,B,K):e.texImage2D(i.TEXTURE_2D,Ct,nt,zt,B,K);S.generateMipmaps=!1}else if(Rt){if(Ot){let Ct=he(gt);e.texStorage2D(i.TEXTURE_2D,we,nt,Ct.width,Ct.height)}ne&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,zt,B,gt)}else e.texImage2D(i.TEXTURE_2D,0,nt,zt,B,gt);U(S)&&S.mipmapsAutoUpdate===!0&&C(Tt),Wt.__version=Nt.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function on(I,S,st){if(S.image.length!==6)return;let Tt=Ie(I,S),yt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+st);let Nt=n.get(yt);if(yt.version!==Nt.__version||Tt===!0){e.activeTexture(i.TEXTURE0+st);let Wt=Ne.getPrimaries(Ne.workingColorSpace),pt=S.colorSpace===ms?null:Ne.getPrimaries(S.colorSpace),gt=S.colorSpace===ms||Wt===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let zt=S.isCompressedTexture||S.image[0].isCompressedTexture,B=S.image[0]&&S.image[0].isDataTexture,nt=[];for(let Dt=0;Dt<6;Dt++)!zt&&!B?nt[Dt]=R(S.image[Dt],!0,s.maxCubemapSize):nt[Dt]=B?S.image[Dt].image:S.image[Dt],nt[Dt]=re(S,nt[Dt]);let K=nt[0],_t=r.convert(S.format,S.colorSpace),Rt=r.convert(S.type),Ot=D(S.internalFormat,_t,Rt,S.normalized,S.colorSpace),ne=S.isVideoTexture!==!0,we=Nt.__version===void 0||Tt===!0,Ct=yt.dataReady,Pt=A(S,K);me(i.TEXTURE_CUBE_MAP,S);let qt;if(S.isDepthTexture){if(Ot=v(S.format===ps,S.type),we)if(ne)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ot,K.width,K.height);else for(let Dt=0;Dt<6;Dt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Ot,K.width,K.height,0,_t,Rt,null)}else if(zt){ne&&we&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Ot,K.width,K.height);for(let Dt=0;Dt<6;Dt++){qt=nt[Dt].mipmaps;for(let Oe=0;Oe<qt.length;Oe++){let Ke=qt[Oe];S.format!==Ii?_t!==null?ne?Ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Oe,0,0,Ke.width,Ke.height,_t,Ke.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Oe,Ot,Ke.width,Ke.height,0,Ke.data):pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ne?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Oe,0,0,Ke.width,Ke.height,_t,Rt,Ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Oe,Ot,Ke.width,Ke.height,0,_t,Rt,Ke.data)}}}else{if(qt=S.mipmaps,ne&&we){qt.length>0&&Pt++;let Dt=he(nt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Ot,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(B){ne?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,nt[Dt].width,nt[Dt].height,_t,Rt,nt[Dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Ot,nt[Dt].width,nt[Dt].height,0,_t,Rt,nt[Dt].data);for(let Oe=0;Oe<qt.length;Oe++){let en=qt[Oe].image[Dt].image;ne?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Oe+1,0,0,en.width,en.height,_t,Rt,en.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Oe+1,Ot,en.width,en.height,0,_t,Rt,en.data)}}else{ne?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,_t,Rt,nt[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Ot,_t,Rt,nt[Dt]);for(let Oe=0;Oe<qt.length;Oe++){let Ke=qt[Oe];ne?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Oe+1,0,0,_t,Rt,Ke.image[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Oe+1,Ot,_t,Rt,Ke.image[Dt])}}}U(S)&&S.mipmapsAutoUpdate===!0&&C(i.TEXTURE_CUBE_MAP),Nt.__version=yt.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function Je(I,S,st,Tt,yt,Nt){let Wt=r.convert(st.format,st.colorSpace),pt=r.convert(st.type),gt=D(st.internalFormat,Wt,pt,st.normalized,st.colorSpace),zt=n.get(S),B=n.get(st);if(B.__renderTarget=S,!zt.__hasExternalTextures){let nt=Math.max(1,S.width>>Nt),K=Math.max(1,S.height>>Nt);yt===i.TEXTURE_3D||yt===i.TEXTURE_2D_ARRAY?e.texImage3D(yt,Nt,gt,nt,K,S.depth,0,Wt,pt,null):e.texImage2D(yt,Nt,gt,nt,K,0,Wt,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Lt(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,yt,B.__webglTexture,0,_e(S)):(yt===i.TEXTURE_2D||yt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Tt,yt,B.__webglTexture,Nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function qn(I,S,st){if(i.bindRenderbuffer(i.RENDERBUFFER,I),S.depthBuffer){let Tt=S.depthTexture,yt=Tt&&Tt.isDepthTexture?Tt.type:null,Nt=v(S.stencilBuffer,yt),Wt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Lt(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(S),Nt,S.width,S.height):st?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(S),Nt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Nt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Wt,i.RENDERBUFFER,I)}else{let Tt=S.textures;for(let yt=0;yt<Tt.length;yt++){let Nt=Tt[yt],Wt=r.convert(Nt.format,Nt.colorSpace),pt=r.convert(Nt.type),gt=D(Nt.internalFormat,Wt,pt,Nt.normalized,Nt.colorSpace);Lt(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(S),gt,S.width,S.height):st?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(S),gt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,gt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $e(I,S,st){let Tt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let yt=n.get(S.depthTexture);yt.__renderTarget=S;let Nt=Tt?S.depthTexture.image[0]:S.depthTexture.image;(!yt.__webglTexture||Nt.width!==S.width||Nt.height!==S.height)&&(Nt.width=S.width,Nt.height=S.height,S.depthTexture.needsUpdate=!0),Tt?It(S.depthTexture,0):Yt(S.depthTexture,0);let Wt=yt.__webglTexture,pt=_e(S),gt=Tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+st:i.TEXTURE_2D,zt=S.depthTexture.format===ps?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===as)Lt(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,zt,gt,Wt,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,zt,gt,Wt,0);else if(S.depthTexture.format===ps)Lt(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,zt,gt,Wt,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,zt,gt,Wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function un(I){let S=n.get(I),st=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let Tt=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Tt){let yt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Tt.removeEventListener("dispose",yt)};Tt.addEventListener("dispose",yt),S.__depthDisposeCallback=yt}S.__boundDepthTexture=Tt}if(I.depthTexture&&!S.__autoAllocateDepthBuffer)if(st)for(let Tt=0;Tt<6;Tt++)$e(S.__webglFramebuffer[Tt],I,Tt);else I.texture.mipmaps.length>0?$e(S.__webglFramebuffer[0],I,0):$e(S.__webglFramebuffer,I,0);else if(st){S.__webglDepthbuffer=[];for(let Tt=0;Tt<6;Tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Tt]),S.__webglDepthbuffer[Tt]===void 0)S.__webglDepthbuffer[Tt]=i.createRenderbuffer(),qn(S.__webglDepthbuffer[Tt],I,!1);else{let yt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=S.__webglDepthbuffer[Tt];i.bindRenderbuffer(i.RENDERBUFFER,Nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,Nt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),qn(S.__webglDepthbuffer,I,!1);else{let yt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,Nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rn(I,S,st){let Tt=n.get(I);S!==void 0&&Je(Tt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),st!==void 0&&un(I)}function kn(I){let S=I.texture,st=n.get(I),Tt=n.get(S);I.addEventListener("dispose",et),tt(I);let yt=I.textures,Nt=I.isWebGLCubeRenderTarget===!0,Wt=yt.length>1;if(Wt||(Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture()),Tt.__version=S.version,a.memory.textures++),Nt){st.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(S.mipmaps.length>0){st.__webglFramebuffer[pt]=[];for(let gt=0;gt<S.mipmaps.length;gt++)st.__webglFramebuffer[pt][gt]=i.createFramebuffer()}else st.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(S.mipmaps.length>0){st.__webglFramebuffer=[];for(let pt=0;pt<S.mipmaps.length;pt++)st.__webglFramebuffer[pt]=i.createFramebuffer()}else st.__webglFramebuffer=i.createFramebuffer();if(Wt)for(let pt=0,gt=yt.length;pt<gt;pt++){let zt=n.get(yt[pt]);zt.__webglTexture===void 0&&(zt.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&Lt(I)===!1){st.__webglMultisampledFramebuffer=i.createFramebuffer(),st.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let pt=0;pt<yt.length;pt++){let gt=yt[pt];st.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,st.__webglColorRenderbuffer[pt]);let zt=r.convert(gt.format,gt.colorSpace),B=r.convert(gt.type),nt=D(gt.internalFormat,zt,B,gt.normalized,gt.colorSpace,I.isXRRenderTarget===!0),K=_e(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,nt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,st.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(st.__webglDepthRenderbuffer=i.createRenderbuffer(),qn(st.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Nt){e.bindTexture(i.TEXTURE_CUBE_MAP,Tt.__webglTexture),me(i.TEXTURE_CUBE_MAP,S);for(let pt=0;pt<6;pt++)if(S.mipmaps.length>0)for(let gt=0;gt<S.mipmaps.length;gt++)Je(st.__webglFramebuffer[pt][gt],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,gt);else Je(st.__webglFramebuffer[pt],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);U(S)?C(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(Wt){for(let pt=0,gt=yt.length;pt<gt;pt++){let zt=yt[pt],B=n.get(zt),nt=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(nt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,B.__webglTexture),me(nt,zt),Je(st.__webglFramebuffer,I,zt,i.COLOR_ATTACHMENT0+pt,nt,0),U(zt)&&C(nt)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(pt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,Tt.__webglTexture),me(pt,S),S.mipmaps.length>0)for(let gt=0;gt<S.mipmaps.length;gt++)Je(st.__webglFramebuffer[gt],I,S,i.COLOR_ATTACHMENT0,pt,gt);else Je(st.__webglFramebuffer,I,S,i.COLOR_ATTACHMENT0,pt,0);U(S)?C(pt):S.mipmaps.length>0&&i.texParameteri(pt,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&un(I)}function z(I){let S=I.textures;for(let st=0,Tt=S.length;st<Tt;st++){let yt=S[st];if(U(yt)&&yt.mipmapsAutoUpdate===!0){let Nt=k(I),Wt=n.get(yt).__webglTexture;e.bindTexture(Nt,Wt),C(Nt),e.unbindTexture()}}}let zn=[];function se(I){if(I.samples>0){if(Lt(I)===!1){let S=I.textures,st=I.width,Tt=I.height,yt=i.COLOR_BUFFER_BIT,Nt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Wt=n.get(I),pt=S.length>1;if(pt)for(let zt=0;zt<S.length;zt++)e.bindFramebuffer(i.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let zt=0;zt<S.length;zt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(yt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(yt|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Wt.__webglColorRenderbuffer[zt]);let B=n.get(S[zt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,B,0)}i.blitFramebuffer(0,0,st,Tt,0,0,st,Tt,yt,i.NEAREST),h===!0&&(zn.length=0,zn.push(i.COLOR_ATTACHMENT0+zt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&zn.push(Nt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,zn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let zt=0;zt<S.length;zt++){e.bindFramebuffer(i.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,Wt.__webglColorRenderbuffer[zt]);let B=n.get(S[zt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,B,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&h){let S=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function _e(I){return Math.min(s.maxSamples,I.samples)}function Lt(I){let S=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ye(I){let S=a.render.frame;f.get(I)!==S&&(f.set(I,S),I.update())}function re(I,S){let st=I.colorSpace,Tt=I.format,yt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||st!==Za&&st!==ms&&(Ne.getTransfer(st)===He?(Tt!==Ii||yt!==Zn)&&pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ve("WebGLTextures: Unsupported texture color space:",st)),S}function he(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(u.width=I.naturalWidth||I.width,u.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(u.width=I.displayWidth,u.height=I.displayHeight):(u.width=I.width,u.height=I.height),u}this.allocateTextureUnit=Me,this.resetTextureUnits=Mt,this.getTextureUnits=Et,this.setTextureUnits=ie,this.setTexture2D=Yt,this.setTexture2DArray=ee,this.setTexture3D=Vt,this.setTextureCube=It,this.rebindTextures=Rn,this.setupRenderTarget=kn,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=un,this.setupFrameBufferTexture=Je,this.useMultisampledRTT=Lt,this.dispose=ct}function mv(i,t){function e(n,s=ms){let r,a=Ne.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===lc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===cc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_u)return i.BYTE;if(n===yu)return i.SHORT;if(n===ha)return i.UNSIGNED_SHORT;if(n===oc)return i.INT;if(n===Ci)return i.UNSIGNED_INT;if(n===_i)return i.FLOAT;if(n===Pi)return i.HALF_FLOAT;if(n===Su)return i.ALPHA;if(n===bu)return i.RGB;if(n===Ii)return i.RGBA;if(n===as)return i.DEPTH_COMPONENT;if(n===ps)return i.DEPTH_STENCIL;if(n===hc)return i.RED;if(n===uc)return i.RED_INTEGER;if(n===Zs)return i.RG;if(n===dc)return i.RG_INTEGER;if(n===fc)return i.RGBA_INTEGER;if(n===xo||n===_o||n===yo||n===vo)if(a===He)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pc||n===mc||n===gc||n===xc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===pc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_c||n===yc||n===vc||n===Mc||n===Sc||n===Mo||n===bc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_c||n===yc)return a===He?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Mc)return r.COMPRESSED_R11_EAC;if(n===Sc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Mo)return r.COMPRESSED_RG11_EAC;if(n===bc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ec||n===wc||n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Ic||n===Lc||n===Nc||n===Dc||n===Uc||n===Oc||n===Fc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ec)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ac)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ic)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Uc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bc||n===kc||n===zc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Bc)return a===He?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hc||n===Gc||n===So||n===Vc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Hc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Gc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===So)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xv=`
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

}`,qu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ro(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new xi({vertexShader:gv,fragmentShader:xv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new us(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yu=class extends Ai{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",h=1,u=null,f=null,p=null,m=null,d=null,y=null,T=typeof XRWebGLBinding<"u",_=new qu,x={},R=e.getContextAttributes(),U=null,C=null,k=[],D=[],v=new te,A=null,tt=null,X=new Gn;X.viewport=new an;let J=new Gn;J.viewport=new an;let et=[X,J],lt=new ec,q=null,ct=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(xt){let Yt=k[xt];return Yt===void 0&&(Yt=new Qr,k[xt]=Yt),Yt.getTargetRaySpace()},this.getControllerGrip=function(xt){let Yt=k[xt];return Yt===void 0&&(Yt=new Qr,k[xt]=Yt),Yt.getGripSpace()},this.getHand=function(xt){let Yt=k[xt];return Yt===void 0&&(Yt=new Qr,k[xt]=Yt),Yt.getHandSpace()};function dt(xt){let Yt=D.indexOf(xt.inputSource);if(Yt===-1)return;let ee=k[Yt];ee!==void 0&&(ee.update(xt.inputSource,xt.frame,u||a),ee.dispatchEvent({type:xt.type,data:xt.inputSource}))}function at(){s.removeEventListener("select",dt),s.removeEventListener("selectstart",dt),s.removeEventListener("selectend",dt),s.removeEventListener("squeeze",dt),s.removeEventListener("squeezestart",dt),s.removeEventListener("squeezeend",dt),s.removeEventListener("end",at),s.removeEventListener("inputsourceschange",wt);for(let xt=0;xt<k.length;xt++){let Yt=D[xt];Yt!==null&&(D[xt]=null,k[xt].disconnect(Yt))}q=null,ct=null,_.reset();for(let xt in x)delete x[xt];if(t.setRenderTarget(U),d=null,m=null,p=null,s=null,C=null,Me.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(v.width,v.height,!1),tt!==null){let xt=tt.camera;xt.fov=tt.fov,xt.zoom=tt.zoom,xt.updateProjectionMatrix(),tt=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(xt){r=xt,n.isPresenting===!0&&pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(xt){l=xt,n.isPresenting===!0&&pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(xt){u=xt},this.getBaseLayer=function(){return m!==null?m:d},this.getBinding=function(){return p===null&&T&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(xt){if(s=xt,s!==null){if(U=t.getRenderTarget(),s.addEventListener("select",dt),s.addEventListener("selectstart",dt),s.addEventListener("selectend",dt),s.addEventListener("squeeze",dt),s.addEventListener("squeezestart",dt),s.addEventListener("squeezeend",dt),s.addEventListener("end",at),s.addEventListener("inputsourceschange",wt),R.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(v),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,Vt=null,It=null;R.depth&&(It=R.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ee=R.stencil?ps:as,Vt=R.stencil?gr:Ci);let ye={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:r};p=this.getBinding(),m=p.createProjectionLayer(ye),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),C=new si(m.textureWidth,m.textureHeight,{format:Ii,type:Zn,depthTexture:new hs(m.textureWidth,m.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:R.stencil,colorSpace:t.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let ee={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ee),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),C=new si(d.framebufferWidth,d.framebufferHeight,{format:Ii,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(h),u=null,a=await s.requestReferenceSpace(l),Me.setContext(s),Me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function wt(xt){for(let Yt=0;Yt<xt.removed.length;Yt++){let ee=xt.removed[Yt],Vt=D.indexOf(ee);Vt>=0&&(D[Vt]=null,k[Vt].disconnect(ee))}for(let Yt=0;Yt<xt.added.length;Yt++){let ee=xt.added[Yt],Vt=D.indexOf(ee);if(Vt===-1){for(let ye=0;ye<k.length;ye++)if(ye>=D.length){D.push(ee),Vt=ye;break}else if(D[ye]===null){D[ye]=ee,Vt=ye;break}if(Vt===-1)break}let It=k[Vt];It&&It.connect(ee)}}function ut(xt,Yt){Yt===null?xt.matrixWorld.copy(xt.matrix):xt.matrixWorld.multiplyMatrices(Yt.matrixWorld,xt.matrix),xt.matrixWorldInverse.copy(xt.matrixWorld).invert()}this.updateCamera=function(xt){if(s===null)return;let Yt=xt.near,ee=xt.far;_.texture!==null&&(_.depthNear>0&&(Yt=_.depthNear),_.depthFar>0&&(ee=_.depthFar)),lt.near=J.near=X.near=Yt,lt.far=J.far=X.far=ee,(q!==lt.near||ct!==lt.far)&&(s.updateRenderState({depthNear:lt.near,depthFar:lt.far}),q=lt.near,ct=lt.far),lt.layers.mask=xt.layers.mask|6,X.layers.mask=lt.layers.mask&-5,J.layers.mask=lt.layers.mask&-3;let Vt=xt.parent,It=lt.cameras;ut(lt,Vt);for(let ye=0;ye<It.length;ye++)ut(It[ye],Vt);lt.projectionMatrix.copy(X.projectionMatrix),lt.projectionMatrixInverse.copy(X.projectionMatrixInverse),tt===null&&xt.isPerspectiveCamera&&(tt={camera:xt,fov:xt.fov,zoom:xt.zoom}),Mt(xt,lt,Vt)};function Mt(xt,Yt,ee){ee===null?xt.matrix.copy(Yt.matrixWorld):(xt.matrix.copy(ee.matrixWorld),xt.matrix.invert(),xt.matrix.multiply(Yt.matrixWorld)),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.updateMatrixWorld(!0),xt.projectionMatrix.copy(Yt.projectionMatrix),xt.projectionMatrixInverse.copy(Yt.projectionMatrixInverse),xt.isPerspectiveCamera&&(xt.fov=$r*2*Math.atan(1/xt.projectionMatrix.elements[5]),xt.zoom=1)}this.getCamera=function(){return lt},this.getFoveation=function(){if(!(m===null&&d===null))return h},this.setFoveation=function(xt){h=xt,m!==null&&(m.fixedFoveation=xt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=xt)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(lt)},this.getCameraTexture=function(xt){return x[xt]};let Et=null;function ie(xt,Yt){if(f=Yt.getViewerPose(u||a),y=Yt,f!==null){let ee=f.views;d!==null&&(t.setRenderTargetFramebuffer(C,d.framebuffer),t.setRenderTarget(C));let Vt=!1;ee.length!==lt.cameras.length&&(lt.cameras.length=0,Vt=!0);for(let jt=0;jt<ee.length;jt++){let me=ee[jt],Ie=null;if(d!==null)Ie=d.getViewport(me);else{let Ft=p.getViewSubImage(m,me);Ie=Ft.viewport,jt===0&&(t.setRenderTargetTextures(C,Ft.colorTexture,Ft.depthStencilTexture),t.setRenderTarget(C))}let xe=et[jt];xe===void 0&&(xe=new Gn,xe.layers.enable(jt),xe.viewport=new an,et[jt]=xe),xe.matrix.fromArray(me.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(me.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),jt===0&&(lt.matrix.copy(xe.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale)),Vt===!0&&lt.cameras.push(xe)}let It=s.enabledFeatures;if(It&&It.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&T){p=n.getBinding();let jt=p.getDepthInformation(ee[0]);jt&&jt.isValid&&jt.texture&&_.init(jt,s.renderState)}if(It&&It.includes("camera-access")&&T){t.state.unbindTexture(),p=n.getBinding();for(let jt=0;jt<ee.length;jt++){let me=ee[jt].camera;if(me){let Ie=x[me];Ie||(Ie=new ro,x[me]=Ie);let xe=p.getCameraImage(me);Ie.sourceTexture=xe}}}}for(let ee=0;ee<k.length;ee++){let Vt=D[ee],It=k[ee];Vt!==null&&It!==void 0&&It.update(Vt,Yt,u||a)}Et&&Et(xt,Yt),Yt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Yt}),y=null}let Me=new Ep;Me.setAnimationLoop(ie),this.setAnimationLoop=function(xt){Et=xt},this.dispose=function(){}}},_v=new Fe,Dp=new Ee;Dp.set(-1,0,0,0,1,0,0,0,1);function yv(i,t){function e(_,x){_.matrixAutoUpdate===!0&&_.updateMatrix(),x.value.copy(_.matrix)}function n(_,x){x.color.getRGB(_.fogColor.value,Du(i)),x.isFog?(_.fogNear.value=x.near,_.fogFar.value=x.far):x.isFogExp2&&(_.fogDensity.value=x.density)}function s(_,x,R,U,C){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(_,x):x.isMeshLambertMaterial?(r(_,x),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(_,x),p(_,x)):x.isMeshPhongMaterial?(r(_,x),f(_,x),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(_,x),m(_,x),x.isMeshPhysicalMaterial&&d(_,x,C)):x.isMeshMatcapMaterial?(r(_,x),y(_,x)):x.isMeshDepthMaterial?r(_,x):x.isMeshDistanceMaterial?(r(_,x),T(_,x)):x.isMeshNormalMaterial?r(_,x):x.isLineBasicMaterial?(a(_,x),x.isLineDashedMaterial&&l(_,x)):x.isPointsMaterial?h(_,x,R,U):x.isSpriteMaterial?u(_,x):x.isShadowMaterial?(_.color.value.copy(x.color),_.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(_,x){_.opacity.value=x.opacity,x.color&&_.diffuse.value.copy(x.color),x.emissive&&_.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(_.map.value=x.map,e(x.map,_.mapTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,e(x.alphaMap,_.alphaMapTransform)),x.bumpMap&&(_.bumpMap.value=x.bumpMap,e(x.bumpMap,_.bumpMapTransform),_.bumpScale.value=x.bumpScale,x.side===An&&(_.bumpScale.value*=-1)),x.normalMap&&(_.normalMap.value=x.normalMap,e(x.normalMap,_.normalMapTransform),_.normalScale.value.copy(x.normalScale),x.side===An&&_.normalScale.value.negate()),x.displacementMap&&(_.displacementMap.value=x.displacementMap,e(x.displacementMap,_.displacementMapTransform),_.displacementScale.value=x.displacementScale,_.displacementBias.value=x.displacementBias),x.emissiveMap&&(_.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,_.emissiveMapTransform)),x.specularMap&&(_.specularMap.value=x.specularMap,e(x.specularMap,_.specularMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest);let R=t.get(x),U=R.envMap,C=R.envMapRotation;U&&(_.envMap.value=U,_.envMapRotation.value.setFromMatrix4(_v.makeRotationFromEuler(C)).transpose(),U.isCubeTexture&&U.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(Dp),_.reflectivity.value=x.reflectivity,_.ior.value=x.ior,_.refractionRatio.value=x.refractionRatio),x.lightMap&&(_.lightMap.value=x.lightMap,_.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,_.lightMapTransform)),x.aoMap&&(_.aoMap.value=x.aoMap,_.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,_.aoMapTransform))}function a(_,x){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,x.map&&(_.map.value=x.map,e(x.map,_.mapTransform))}function l(_,x){_.dashSize.value=x.dashSize,_.totalSize.value=x.dashSize+x.gapSize,_.scale.value=x.scale}function h(_,x,R,U){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,_.size.value=x.size*R,_.scale.value=U*.5,x.map&&(_.map.value=x.map,e(x.map,_.uvTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,e(x.alphaMap,_.alphaMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest)}function u(_,x){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,_.rotation.value=x.rotation,x.map&&(_.map.value=x.map,e(x.map,_.mapTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,e(x.alphaMap,_.alphaMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest)}function f(_,x){_.specular.value.copy(x.specular),_.shininess.value=Math.max(x.shininess,1e-4)}function p(_,x){x.gradientMap&&(_.gradientMap.value=x.gradientMap)}function m(_,x){_.metalness.value=x.metalness,x.metalnessMap&&(_.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,_.metalnessMapTransform)),_.roughness.value=x.roughness,x.roughnessMap&&(_.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,_.roughnessMapTransform)),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)}function d(_,x,R){_.ior.value=x.ior,x.diffuseRoughness>0&&(_.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),x.sheen>0&&(_.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),_.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(_.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,_.sheenColorMapTransform)),x.sheenRoughnessMap&&(_.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,_.sheenRoughnessMapTransform))),x.clearcoat>0&&(_.clearcoat.value=x.clearcoat,_.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(_.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,_.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(_.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===An&&_.clearcoatNormalScale.value.negate())),x.dispersion>0&&(_.dispersion.value=x.dispersion),x.retroreflectivity>0&&(_.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(_.iridescence.value=x.iridescence,_.iridescenceIOR.value=x.iridescenceIOR,_.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(_.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,_.iridescenceMapTransform)),x.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),x.transmission>0&&(_.transmission.value=x.transmission,_.transmissionSamplerMap.value=R.texture,_.transmissionSamplerSize.value.set(R.width,R.height),x.transmissionMap&&(_.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,_.transmissionMapTransform)),_.thickness.value=x.thickness,x.thicknessMap&&(_.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=x.attenuationDistance,_.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(_.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(_.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=x.specularIntensity,_.specularColor.value.copy(x.specularColor),x.specularColorMap&&(_.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,_.specularColorMapTransform)),x.specularIntensityMap&&(_.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,_.specularIntensityMapTransform))}function y(_,x){x.matcap&&(_.matcap.value=x.matcap)}function T(_,x){let R=t.get(x).light;_.referencePosition.value.setFromMatrixPosition(R.matrixWorld),_.nearDistance.value=R.shadow.camera.near,_.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vv(i,t,e,n){let s={},r={};function a(R,U){let C=U.program;n.uniformBlockBinding(R,C,s[R.id])}function l(R,U){let C=s[R.id];C===void 0&&(y(R),C=h(R),s[R.id]=C,R.addEventListener("dispose",_));let k=U.program;n.updateUBOMapping(R,k);let D=t.render.frame;r[R.id]!==D&&(u(R),r[R.id]=D)}function h(R){let U=i.createBuffer(),C=R.__size,k=R.usage;return i.bindBuffer(i.UNIFORM_BUFFER,U),i.bufferData(i.UNIFORM_BUFFER,C,k),i.bindBuffer(i.UNIFORM_BUFFER,null),U}function u(R){let U=s[R.id],C=R.uniforms,k=R.__cache;i.bindBuffer(i.UNIFORM_BUFFER,U);for(let D=0,v=C.length;D<v;D++){let A=C[D];if(Array.isArray(A))for(let tt=0,X=A.length;tt<X;tt++)f(A[tt],D,tt,k);else f(A,D,0,k)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(R,U,C,k){if(m(R,U,C,k)===!0){let D=R.__offset,v=R.value;if(Array.isArray(v)){let A=0;for(let tt=0;tt<v.length;tt++){let X=v[tt],J=T(X,!0);p(X,R.__data,A),A+=J.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,R.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,D,R.__data)}}function p(R,U,C){typeof R=="number"||typeof R=="boolean"?U[C]=R:R.isMatrix3?(U[C]=R.elements[0],U[C+1]=R.elements[1],U[C+2]=R.elements[2],U[C+3]=0,U[C+4]=R.elements[3],U[C+5]=R.elements[4],U[C+6]=R.elements[5],U[C+7]=0,U[C+8]=R.elements[6],U[C+9]=R.elements[7],U[C+10]=R.elements[8],U[C+11]=0):ArrayBuffer.isView(R)?U.set(R.subarray(0,U.length-C),C):R.toArray(U,C)}function m(R,U,C,k){let D=R.value,v=U+"_"+C;if(Array.isArray(D)){k[v]===void 0&&(k[v]=[]);let A=k[v],tt=!1;for(let X=0;X<D.length;X++)d(D[X],A,X)===!0&&(tt=!0);return tt}return d(D,k,v)}function d(R,U,C){if(U[C]===void 0)return typeof R=="number"||typeof R=="boolean"?U[C]=R:ArrayBuffer.isView(R)?U[C]=R.slice():U[C]=R.clone(),!0;{let k=U[C];if(typeof R=="number"||typeof R=="boolean"){if(k!==R)return U[C]=R,!0}else{if(ArrayBuffer.isView(R))return!0;if(k.equals(R)===!1)return k.copy(R),!0}}return!1}function y(R){let U=R.uniforms,C=0,k=16;for(let v=0,A=U.length;v<A;v++){let tt=Array.isArray(U[v])?U[v]:[U[v]];for(let X=0,J=tt.length;X<J;X++){let et=tt[X],lt=Array.isArray(et.value)?et.value:[et.value],q=Array.isArray(U[v])||Array.isArray(et.value),ct=C;for(let at=0,wt=lt.length;at<wt;at++){let ut=lt[at],Mt=T(ut,q),Et=C%k,ie=Et%Mt.boundary,Me=Et+ie;C+=ie,Me!==0&&k-Me<Mt.storage&&(C+=k-Me),at===0&&(ct=C),C+=Mt.storage}let dt=et.type==="int"?Int32Array:et.type==="uint"?Uint32Array:Float32Array;et.__data=new dt((C-ct)/Float32Array.BYTES_PER_ELEMENT),et.__offset=ct}}let D=C%k;return D>0&&(C+=k-D),R.__size=C,R.__cache={},this}function T(R,U){let C={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(C.boundary=4,C.storage=4):R.isVector2?(C.boundary=8,C.storage=8):R.isVector3||R.isColor?(C.boundary=16,C.storage=12):R.isVector4?(C.boundary=16,C.storage=16):R.isMatrix3?(C.boundary=16,C.storage=48):R.isMatrix4?(C.boundary=16,C.storage=64):R.isTexture?pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(R)?(C.boundary=16,C.storage=R.byteLength):pe("WebGLRenderer: Unsupported uniform value type.",R),U===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function _(R){let U=R.target;U.removeEventListener("dispose",_),i.deleteBuffer(s[U.id]),delete s[U.id],delete r[U.id]}function x(){for(let R in s)i.deleteBuffer(s[R]);s={},r={}}return{bind:a,update:l,dispose:x}}var Mv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xi=null;function Sv(){return Xi===null&&(Xi=new to(Mv,16,16,Zs,Pi),Xi.name="DFG_LUT",Xi.minFilter=Vn,Xi.magFilter=Vn,Xi.wrapS=Hi,Xi.wrapT=Hi,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}var Yc=class{constructor(t={}){let{canvas:e=Yf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:m=!1,outputBufferType:d=Zn}=t;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=a;let T=d,_=new Set([fc,dc,uc]),x=new Set([Zn,Ci,ha,gr,lc,cc]),R=new Uint32Array(4),U=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[]},k=null,D=null,v=[],A=[],tt=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let X=this,J=!1,et=null,lt=null,q=null,ct=null;this._outputColorSpace=ln;let dt=0,at=0,wt=null,ut=-1,Mt=null,Et=new an,ie=new an,Me=null,xt=new be(0),Yt=0,ee=e.width,Vt=e.height,It=1,ye=null,cn=null,jt=new an(0,0,ee,Vt),me=new an(0,0,ee,Vt),Ie=!1,xe=new Hs,Ft=new Il,ge=!1,on=!1,Je=new Fe,qn=new G,$e=new an,un={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Rn=!1;function kn(){return wt===null?It:1}let z=n;function zn(E,Z){return e.getContext(E,Z)}let se,_e,Lt,Ye,re,he,I,S,st,Tt,yt,Nt,Wt,pt,gt,zt,B,nt,K,_t,Rt,Ot,ne;try{let E={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${nc}`),e.addEventListener("webglcontextlost",Pt,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),z===null){let Z="webgl2";if(z=zn(Z,E),z===null)throw zn(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}we()}catch(E){throw e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),ve("WebGLRenderer: "+E.message),E}function we(){se=new N_(z),se.init(),Rt=new mv(z,se),_e=new S_(z,se,t,Rt),Lt=new fv(z,se),_e.reversedDepthBuffer&&m&&Lt.buffers.depth.setReversed(!0),lt=z.createFramebuffer(),q=z.createFramebuffer(),ct=z.createFramebuffer(),Ye=new O_(z),re=new Qy,he=new pv(z,se,Lt,re,_e,Rt,Ye),I=new L_(X),S=new Bg(z),Ot=new v_(z,S),st=new D_(z,S,Ye,Ot),Tt=new B_(z,st,S,Ot,Ye),nt=new F_(z,_e,he),gt=new b_(re),yt=new jy(X,I,se,_e,Ot,gt),Nt=new yv(X,re),Wt=new ev,pt=new ov(se),B=new y_(X,I,Lt,Tt,y,h),zt=new dv(X,Tt,_e),ne=new vv(z,Ye,_e,Lt),K=new M_(z,se,Ye),_t=new U_(z,se,Ye),Ye.programs=yt.programs,X.capabilities=_e,X.extensions=se,X.properties=re,X.renderLists=Wt,X.shadowMap=zt,X.state=Lt,X.info=Ye}T!==Zn&&(tt=new z_(T,e.width,e.height,l,s,r));let Ct=new Yu(X,z);this.xr=Ct,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let E=se.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=se.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return It},this.setPixelRatio=function(E){E!==void 0&&(It=E,this.setSize(ee,Vt,!1))},this.getSize=function(E){return E.set(ee,Vt)},this.setSize=function(E,Z,ot=!0){if(Ct.isPresenting){pe("WebGLRenderer: Can't change size while VR device is presenting.");return}ee=E,Vt=Z,e.width=Math.floor(E*It),e.height=Math.floor(Z*It),ot===!0&&(e.style.width=E+"px",e.style.height=Z+"px"),tt!==null&&tt.setSize(e.width,e.height),this.setViewport(0,0,E,Z)},this.getDrawingBufferSize=function(E){return E.set(ee*It,Vt*It).floor()},this.setDrawingBufferSize=function(E,Z,ot){ee=E,Vt=Z,It=ot,e.width=Math.floor(E*ot),e.height=Math.floor(Z*ot),this.setViewport(0,0,E,Z)},this.setEffects=function(E){if(T===Zn){ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let Z=0;Z<E.length;Z++)if(E[Z].isOutputPass===!0){pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}tt.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Et)},this.getViewport=function(E){return E.copy(jt)},this.setViewport=function(E,Z,ot,it){E.isVector4?jt.set(E.x,E.y,E.z,E.w):jt.set(E,Z,ot,it),Lt.viewport(Et.copy(jt).multiplyScalar(kn()).round())},this.getScissor=function(E){return E.copy(me)},this.setScissor=function(E,Z,ot,it){E.isVector4?me.set(E.x,E.y,E.z,E.w):me.set(E,Z,ot,it),Lt.scissor(ie.copy(me).multiplyScalar(kn()).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(E){Lt.setScissorTest(Ie=E)},this.setOpaqueSort=function(E){ye=E},this.setTransparentSort=function(E){cn=E},this.getClearColor=function(E){return E.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(E=!0,Z=!0,ot=!0){let it=0;if(E){let rt=!1;if(wt!==null){let Ht=wt.texture.format;rt=_.has(Ht)}if(rt){let Ht=wt.texture.type,$t=x.has(Ht),Bt=B.getClearColor(),Zt=B.getClearAlpha(),ae=Bt.r,ue=Bt.g,de=Bt.b;$t?(R[0]=ae,R[1]=ue,R[2]=de,R[3]=Zt,z.clearBufferuiv(z.COLOR,0,R)):(U[0]=ae,U[1]=ue,U[2]=de,U[3]=Zt,z.clearBufferiv(z.COLOR,0,U))}else it|=z.COLOR_BUFFER_BIT}Z&&(it|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(it|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),it!==0&&z.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),et=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),B.dispose(),Wt.dispose(),pt.dispose(),he.dispose(),re.dispose(),I.dispose(),Tt.dispose(),st.dispose(),Ot.dispose(),ne.dispose(),yt.dispose(),Ct.dispose(),Ct.removeEventListener("sessionstart",ga),Ct.removeEventListener("sessionend",xs),Li.stop()};function Pt(E){E.preventDefault(),Ru("WebGLRenderer: Context Lost."),J=!0}function qt(){Ru("WebGLRenderer: Context Restored."),J=!1;let E=Ye.autoReset,Z=zt.enabled,ot=zt.autoUpdate,it=zt.needsUpdate,rt=zt.type;we(),Ye.autoReset=E,zt.enabled=Z,zt.autoUpdate=ot,zt.needsUpdate=it,zt.type=rt}function Dt(E){ve("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Oe(E){let Z=E.target;Z.removeEventListener("dispose",Oe),Ke(Z)}function Ke(E){en(E),re.remove(E)}function en(E){let Z=re.get(E).programs;Z!==void 0&&(Z.forEach(function(ot){yt.releaseProgram(ot)}),E.isShaderMaterial&&yt.releaseShaderCache(E))}this.renderBufferDirect=function(E,Z,ot,it,rt,Ht){Z===null&&(Z=un);let $t=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,Bt=vi(E,Z,ot,it,rt);Lt.setMaterial(it,$t);let Zt=ot.index,ae=1;if(it.wireframe===!0){if(Zt=st.getWireframeAttribute(ot),Zt===void 0)return;ae=2}let ue=ot.drawRange,de=ot.attributes.position,kt=ue.start*ae,Te=(ue.start+ue.count)*ae;Ht!==null&&(kt=Math.max(kt,Ht.start*ae),Te=Math.min(Te,(Ht.start+Ht.count)*ae)),Zt!==null?(kt=Math.max(kt,0),Te=Math.min(Te,Zt.count)):de!=null&&(kt=Math.max(kt,0),Te=Math.min(Te,de.count));let Be=Te-kt;if(Be<0||Be===1/0)return;Ot.setup(rt,it,Bt,ot,Zt);let Ve,ze=K;if(Zt!==null&&(Ve=S.get(Zt),ze=_t,ze.setIndex(Ve)),rt.isMesh)it.wireframe===!0?(Lt.setLineWidth(it.wireframeLinewidth*kn()),ze.setMode(z.LINES)):ze.setMode(z.TRIANGLES);else if(rt.isLine){let dn=it.linewidth;dn===void 0&&(dn=1),Lt.setLineWidth(dn*kn()),rt.isLineSegments?ze.setMode(z.LINES):rt.isLineLoop?ze.setMode(z.LINE_LOOP):ze.setMode(z.LINE_STRIP)}else rt.isPoints?ze.setMode(z.POINTS):rt.isSprite&&ze.setMode(z.TRIANGLES);if(rt.isBatchedMesh)if(se.get("WEBGL_multi_draw"))ze.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{let dn=rt._multiDrawStarts,Kt=rt._multiDrawCounts,Qe=rt._multiDrawCount,De=Zt?S.get(Zt).bytesPerElement:1,yn=re.get(it).currentProgram.getUniforms();for(let qe=0;qe<Qe;qe++)yn.setValue(z,"_gl_DrawID",qe),ze.render(dn[qe]/De,Kt[qe])}else if(rt.isInstancedMesh)ze.renderInstances(kt,Be,rt.count);else if(ot.isInstancedBufferGeometry){let dn=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Kt=Math.min(ot.instanceCount,dn);ze.renderInstances(kt,Be,Kt)}else ze.render(kt,Be)};function gs(E,Z,ot,it){et!==null&&E.isNodeMaterial&&et.setObject(it,E),ge===!0&&gt.setState(E,ot,!1),E.transparent===!0&&E.side===Xn&&E.forceSinglePass===!1?(E.side=An,E.needsUpdate=!0,_s(E,Z,it),E.side=Ys,E.needsUpdate=!0,_s(E,Z,it),E.side=Xn):_s(E,Z,it)}this.compile=function(E,Z,ot=null){ot===null&&(ot=E),et!==null&&et.renderStart(E,Z,ot),D=pt.get(ot),D.init(Z),A.push(D),ot.traverseVisible(function(rt){rt.isLight&&rt.layers.test(Z.layers)&&(D.pushLight(rt),rt.castShadow&&D.pushShadow(rt))}),E!==ot&&E.traverseVisible(function(rt){rt.isLight&&rt.layers.test(Z.layers)&&(D.pushLight(rt),rt.castShadow&&D.pushShadow(rt))}),D.setupLights(),et!==null&&et.updateLights(D.state.lightsArray),on=this.localClippingEnabled,ge=gt.init(this.clippingPlanes,on),ge===!0&&gt.setGlobalState(this.clippingPlanes,Z),et!==null&&zt.render(D.state.shadowsArray,ot,Z);let it=new Set;return E.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;let Ht=rt.material;if(Ht)if(Array.isArray(Ht))for(let $t=0;$t<Ht.length;$t++){let Bt=Ht[$t];gs(Bt,ot,Z,rt),it.add(Bt)}else gs(Ht,ot,Z,rt),it.add(Ht)}),D=A.pop(),et!==null&&et.renderEnd(),it},this.compileAsync=function(E,Z,ot=null){let it=this.compile(E,Z,ot);return new Promise(rt=>{function Ht(){if(it.forEach(function($t){let Zt=re.get($t).currentProgram;(Zt===void 0||Zt.isReady())&&it.delete($t)}),it.size===0){rt(E);return}setTimeout(Ht,10)}se.get("KHR_parallel_shader_compile")!==null?Ht():setTimeout(Ht,10)})};let Kn=null;function ma(E){Kn&&Kn(E)}function ga(){Li.stop()}function xs(){Li.start()}let Li=new Ep;Li.setAnimationLoop(ma),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(E){Kn=E,Ct.setAnimationLoop(E),E===null?Li.stop():Li.start()},Ct.addEventListener("sessionstart",ga),Ct.addEventListener("sessionend",xs),this.render=function(E,Z){if(Z!==void 0&&Z.isCamera!==!0){ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(J===!0)return;et!==null&&et.renderStart(E,Z);let ot=Ct.enabled===!0&&Ct.isPresenting===!0,it=tt!==null&&(wt===null||ot)&&tt.begin(X,wt);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Ct.enabled===!0&&Ct.isPresenting===!0&&(tt===null||tt.isCompositing()===!1)&&(Ct.cameraAutoUpdate===!0&&Ct.updateCamera(Z),Z=Ct.getCamera()),E.isScene===!0&&E.onBeforeRender(X,E,Z,wt),D=pt.get(E,A.length),D.init(Z),D.state.textureUnits=he.getTextureUnits(),A.push(D),Je.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?Ft.setFromArrayCamera(Z):xe.setFromProjectionMatrix(Je,pi,Z.reversedDepth),on=this.localClippingEnabled,ge=gt.init(this.clippingPlanes,on),k=Wt.get(E,v.length),k.init(),v.push(k),this.info.render.frame++,Ct.enabled===!0&&Ct.isPresenting===!0){let $t=X.xr.getDepthSensingMesh();$t!==null&&xa($t,Z,-1/0,X.sortObjects)}xa(E,Z,0,X.sortObjects),k.finish(),et!==null&&et.updateLights(D.state.lightsArray),X.sortObjects===!0&&k.sort(ye,cn),Rn=Ct.enabled===!1||Ct.isPresenting===!1||Ct.hasDepthSensing()===!1,Rn&&B.addToRenderList(k,E),this.info.autoReset===!0&&this.info.reset(),ge===!0&&gt.beginShadows();let rt=D.state.shadowsArray;if(zt.render(rt,E,Z),ge===!0&&gt.endShadows(),(it&&tt.hasRenderPass())===!1){let $t=k.opaque,Bt=k.transmissive;if(D.setupLights(),Z.isArrayCamera){let Zt=Z.cameras;if(Bt.length>0)for(let ae=0,ue=Zt.length;ae<ue;ae++){let de=Zt[ae];Yi($t,Bt,E,de)}Rn&&B.render(E);for(let ae=0,ue=Zt.length;ae<ue;ae++){let de=Zt[ae];_a(k,E,de,de.viewport)}}else Bt.length>0&&Yi($t,Bt,E,Z),Rn&&B.render(E),_a(k,E,Z)}wt!==null&&at===0&&(he.updateMultisampleRenderTarget(wt),he.updateRenderTargetMipmap(wt)),it&&tt.end(X),E.isScene===!0&&E.onAfterRender(X,E,Z),Ot.resetDefaultState(),ut=-1,Mt=null,A.pop(),A.length>0?(D=A[A.length-1],he.setTextureUnits(D.state.textureUnits),ge===!0&&gt.setGlobalState(X.clippingPlanes,D.state.camera)):D=null,v.pop(),v.length>0?k=v[v.length-1]:k=null,et!==null&&et.renderEnd()};function xa(E,Z,ot,it){if(E.visible===!1)return;if(E.layers.test(Z.layers)){if(E.isGroup)ot=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(Z);else if(E.isLight)D.pushLight(E),E.castShadow&&D.pushShadow(E);else if(E.isSprite){let $t=Z.isArrayCamera?Ft:xe;if(!E.frustumCulled||E.intersectsFrustum($t)){it&&$e.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Je);let Bt=Tt.update(E),Zt=E.material;Zt.visible&&k.push(E,Bt,Zt,ot,$e.z,null,Z)}}else if(E.isMesh||E.isLine||E.isPoints){let $t=Z.isArrayCamera?Ft:xe;if(!E.frustumCulled||E.intersectsFrustum($t)){let Bt=Tt.update(E),Zt=E.material;if(it&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),$e.copy(E.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),$e.copy(Bt.boundingSphere.center)),$e.applyMatrix4(E.matrixWorld).applyMatrix4(Je)),Array.isArray(Zt)){let ae=Bt.groups;for(let ue=0,de=ae.length;ue<de;ue++){let kt=ae[ue],Te=Zt[kt.materialIndex];Te&&Te.visible&&k.push(E,Bt,Te,ot,$e.z,kt,Z)}}else Zt.visible&&k.push(E,Bt,Zt,ot,$e.z,null,Z)}}}let Ht=E.children;for(let $t=0,Bt=Ht.length;$t<Bt;$t++)xa(Ht[$t],Z,ot,it)}function _a(E,Z,ot,it){let{opaque:rt,transmissive:Ht,transparent:$t}=E;D.setupLightsView(ot),ge===!0&&gt.setGlobalState(X.clippingPlanes,ot),it&&Lt.viewport(Et.copy(it)),rt.length>0&&Ni(rt,Z,ot),Ht.length>0&&Ni(Ht,Z,ot),$t.length>0&&Ni($t,Z,ot),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function Yi(E,Z,ot,it){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[it.id]===void 0){let kt=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");D.state.transmissionRenderTarget[it.id]=new si(1,1,{generateMipmaps:!0,type:kt?Pi:Zn,minFilter:fs,samples:Math.max(4,_e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ne.workingColorSpace})}let Ht=D.state.transmissionRenderTarget[it.id],$t=it.viewport||Et;Ht.setSize($t.z*X.transmissionResolutionScale,$t.w*X.transmissionResolutionScale);let Bt=X.getRenderTarget(),Zt=X.getActiveCubeFace(),ae=X.getActiveMipmapLevel();X.setRenderTarget(Ht),X.getClearColor(xt),Yt=X.getClearAlpha(),Yt<1&&X.setClearColor(16777215,.5),X.clear(),Rn&&B.render(ot);let ue=X.toneMapping;X.toneMapping=Wi;let de=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),D.setupLightsView(it),ge===!0&&gt.setGlobalState(X.clippingPlanes,it),Ni(E,ot,it),he.updateMultisampleRenderTarget(Ht),he.updateRenderTargetMipmap(Ht),se.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let Te=0,Be=Z.length;Te<Be;Te++){let Ve=Z[Te],{object:ze,geometry:dn,material:Kt,group:Qe}=Ve;if(Kt.side===Xn&&ze.layers.test(it.layers)){let De=Kt.side;Kt.side=An,Kt.needsUpdate=!0,ya(ze,ot,it,dn,Kt,Qe),Kt.side=De,Kt.needsUpdate=!0,kt=!0}}kt===!0&&(he.updateMultisampleRenderTarget(Ht),he.updateRenderTargetMipmap(Ht))}X.setRenderTarget(Bt,Zt,ae),X.setClearColor(xt,Yt),de!==void 0&&(it.viewport=de),X.toneMapping=ue}function Ni(E,Z,ot){let it=Z.isScene===!0?Z.overrideMaterial:null;for(let rt=0,Ht=E.length;rt<Ht;rt++){let $t=E[rt],{object:Bt,geometry:Zt,group:ae}=$t,ue=$t.material;ue.allowOverride===!0&&it!==null&&(ue=it),Bt.layers.test(ot.layers)&&ya(Bt,Z,ot,Zt,ue,ae)}}function ya(E,Z,ot,it,rt,Ht){et!==null&&rt.isNodeMaterial&&et.setObject(E,rt),E.onBeforeRender(X,Z,ot,it,rt,Ht),E.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),rt.onBeforeRender(X,Z,ot,it,E,Ht),rt.transparent===!0&&rt.side===Xn&&rt.forceSinglePass===!1?(rt.side=An,rt.needsUpdate=!0,X.renderBufferDirect(ot,Z,it,rt,E,Ht),rt.side=Ys,rt.needsUpdate=!0,X.renderBufferDirect(ot,Z,it,rt,E,Ht),rt.side=Xn):X.renderBufferDirect(ot,Z,it,rt,E,Ht),E.onAfterRender(X,Z,ot,it,rt,Ht)}function Ao(E){let Z=0;for(let ot of E)ot.texture!==null&&Z++;return Z}function _s(E,Z,ot){Z.isScene!==!0&&(Z=un);let it=re.get(E),rt=D.state.lights,Ht=D.state.shadowsArray,$t=rt.state.version,Bt=yt.getParameters(E,rt.state,Ht,Z,ot,D.state.lightProbeGridArray),Zt=yt.getProgramCacheKey(Bt),ae=it.programs;it.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?Z.environment:null,it.fog=Z.fog;let ue=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;it.envMap=I.get(E.envMap||it.environment,ue),it.envMapRotation=it.environment!==null&&E.envMap===null?Z.environmentRotation:E.envMapRotation,ae===void 0&&(E.addEventListener("dispose",Oe),ae=new Map,it.programs=ae,it.programVariants=new Map);let de=ae.get(Zt);if(de!==void 0){if(it.currentProgram===de&&it.lightsStateVersion===$t)return Di(E,Bt),de}else Bt.uniforms=yt.getUniforms(E),et!==null&&E.isNodeMaterial&&et.build(E,ot,Bt),E.onBeforeCompile(Bt,X),de=yt.acquireProgram(Bt,Zt),ae.set(Zt,de),it.uniforms=Bt.uniforms;let kt=it.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(kt.clippingPlanes=gt.uniform),Di(E,Bt),it.needsLights=_r(E),it.lightsStateVersion=$t,it.needsLights&&(kt.ambientLightColor.value=rt.state.ambient,kt.lightProbe.value=rt.state.probe,kt.sunLights.value=rt.state.sun,kt.sunLightShadows.value=rt.state.sunShadow,kt.directionalLights.value=rt.state.directional,kt.directionalLightShadows.value=rt.state.directionalShadow,kt.spotLights.value=rt.state.spot,kt.spotLightShadows.value=rt.state.spotShadow,kt.rectAreaLights.value=rt.state.rectArea,kt.ltc_1.value=rt.state.rectAreaLTC1,kt.ltc_2.value=rt.state.rectAreaLTC2,kt.pointLights.value=rt.state.point,kt.pointLightShadows.value=rt.state.pointShadow,kt.hemisphereLights.value=rt.state.hemi,kt.sunShadowMatrix.value=rt.state.sunShadowMatrix,kt.sunShadowCascade.value=rt.state.sunShadowCascade,kt.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,kt.spotLightMatrix.value=rt.state.spotLightMatrix,kt.spotLightMap.value=rt.state.spotLightMap,kt.pointShadowMatrix.value=rt.state.pointShadowMatrix),it.numLightProbeGrids=Ao(D.state.lightProbeGridArray),it.currentProgram=de,it.uniformsList=null,de}function Ro(E,Z,ot,it,rt){let Ht=re.get(E),$t=Ht.currentProgram.id+","+it+","+rt,Bt=Ht.programVariants.get($t);return Bt===void 0?(Bt=_s(E,Z,ot),Ht.programVariants.set($t,Bt)):(Ht.currentProgram=Bt,Ht.uniformsList=null,Ht.outputColorSpace=it,Ht.toneMapping=rt),Bt}function yi(E){if(E.uniformsList===null){let Z=E.currentProgram.getUniforms();E.uniformsList=da.seqWithValue(Z.seq,E.uniforms)}return E.uniformsList}function Di(E,Z){let ot=re.get(E);ot.outputColorSpace=Z.outputColorSpace,ot.batching=Z.batching,ot.batchingColor=Z.batchingColor,ot.instancing=Z.instancing,ot.instancingColor=Z.instancingColor,ot.instancingMorph=Z.instancingMorph,ot.skinning=Z.skinning,ot.morphTargets=Z.morphTargets,ot.morphNormals=Z.morphNormals,ot.morphColors=Z.morphColors,ot.morphTargetsCount=Z.morphTargetsCount,ot.numClippingPlanes=Z.numClippingPlanes,ot.numIntersection=Z.numClipIntersection,ot.vertexAlphas=Z.vertexAlphas,ot.vertexTangents=Z.vertexTangents,ot.toneMapping=Z.toneMapping}function vi(E,Z,ot,it,rt){Z.isScene!==!0&&(Z=un),he.resetTextureUnits();let Ht=Z.fog,$t=it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial?Z.environment:null,Bt=wt===null?X.outputColorSpace:wt.isXRRenderTarget===!0?wt.texture.colorSpace:Ne.workingColorSpace,Zt=it.isMeshStandardMaterial||it.isMeshLambertMaterial&&!it.envMap||it.isMeshPhongMaterial&&!it.envMap,ae=I.get(it.envMap||$t,Zt),ue=it.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,de=!!ot.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),kt=!!ot.morphAttributes.position,Te=!!ot.morphAttributes.normal,Be=!!ot.morphAttributes.color,Ve=Wi;it.toneMapped&&(wt===null||wt.isXRRenderTarget===!0)&&(Ve=X.toneMapping);let ze=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,dn=ze!==void 0?ze.length:0,Kt=re.get(it),Qe=D.state.lights;if(ge===!0&&(on===!0||E!==Mt)){let je=E===Mt&&it.id===ut;gt.setState(it,E,je)}let De=!1,yn=!1;it.version===Kt.__version?Kt.needsLights&&Kt.lightsStateVersion!==Qe.state.version||rt.isBatchedMesh&&Kt.batching===!1||!rt.isBatchedMesh&&Kt.batching===!0||rt.isBatchedMesh&&Kt.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&Kt.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&Kt.instancing===!1||!rt.isInstancedMesh&&Kt.instancing===!0||rt.isSkinnedMesh&&Kt.skinning===!1||!rt.isSkinnedMesh&&Kt.skinning===!0||rt.isInstancedMesh&&Kt.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&Kt.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&Kt.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&Kt.instancingMorph===!1&&rt.morphTexture!==null||Kt.envMap!==ae||it.fog===!0&&Kt.fog!==Ht||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==gt.numPlanes||Kt.numIntersection!==gt.numIntersection)||Kt.vertexAlphas!==ue||Kt.vertexTangents!==de||Kt.morphTargets!==kt||Kt.morphNormals!==Te||Kt.morphColors!==Be||Kt.morphTargetsCount!==dn||Kt.numLightProbeGrids!==Ao(D.state.lightProbeGridArray)?De=!0:(Kt.outputColorSpace!==Bt||Kt.toneMapping!==Ve)&&(yn=!0):(De=!0,Kt.__version=it.version);let qe=Kt.currentProgram;(De===!0||yn===!0)&&(qe=yn===!0?Ro(it,Z,rt,Bt,Ve):_s(it,Z,rt),et&&it.isNodeMaterial&&et.onUpdateProgram(it,qe,Kt));let Js=!1,Ui=!1,Zi=!1,Le=qe.getUniforms(),pn=Kt.uniforms;if(Lt.useProgram(qe.program)&&(Js=!0,Ui=!0,Zi=!0),it.id!==ut&&(ut=it.id,Ui=!0),Js||Mt!==E){Lt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Le.setValue(z,"projectionMatrix",E.projectionMatrix),Le.setValue(z,"viewMatrix",E.matrixWorldInverse);let mn=Le.map.cameraPosition;mn!==void 0&&mn.setValue(z,qn.setFromMatrixPosition(E.matrixWorld)),_e.logarithmicDepthBuffer&&Le.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&Le.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),Mt!==E&&(Mt=E,Ui=!0,Zi=!0)}if(Kt.needsLights&&(Qe.state.sunShadowMap.length>0&&Le.setValue(z,"sunShadowMap",Qe.state.sunShadowMap,he),Qe.state.directionalShadowMap.length>0&&Le.setValue(z,"directionalShadowMap",Qe.state.directionalShadowMap,he),Qe.state.spotShadowMap.length>0&&Le.setValue(z,"spotShadowMap",Qe.state.spotShadowMap,he),Qe.state.pointShadowMap.length>0&&Le.setValue(z,"pointShadowMap",Qe.state.pointShadowMap,he)),rt.isSkinnedMesh){Le.setOptional(z,rt,"bindMatrix"),Le.setOptional(z,rt,"bindMatrixInverse");let je=rt.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),Le.setValue(z,"boneTexture",je.boneTexture,he))}rt.isBatchedMesh&&(Le.setOptional(z,rt,"batchingTexture"),Le.setValue(z,"batchingTexture",rt._matricesTexture,he),Le.setOptional(z,rt,"batchingIdTexture"),Le.setValue(z,"batchingIdTexture",rt._indirectTexture,he),Le.setOptional(z,rt,"batchingColorTexture"),rt._colorsTexture!==null&&Le.setValue(z,"batchingColorTexture",rt._colorsTexture,he));let Pn=ot.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&nt.update(rt,ot,qe),(Ui||Kt.receiveShadow!==rt.receiveShadow)&&(Kt.receiveShadow=rt.receiveShadow,Le.setValue(z,"receiveShadow",rt.receiveShadow)),(it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial)&&it.envMap===null&&Z.environment!==null&&(pn.envMapIntensity.value=Z.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=Sv()),Ui){if(Le.setValue(z,"toneMappingExposure",X.toneMappingExposure),Kt.needsLights&&Cn(pn,Zi),Ht&&it.fog===!0&&Nt.refreshFogUniforms(pn,Ht),Nt.refreshMaterialUniforms(pn,it,It,Vt,D.state.transmissionRenderTarget[E.id]),Kt.needsLights&&Kt.numLightProbeGrids>0){let je=C,mn=0;for(let Mi of D.state.lightProbeGridArray)Mi.texture!==null&&(je.textures[mn]=Mi.texture,je.min[mn]=Mi.boundingBox.min,je.max[mn]=Mi.boundingBox.max,je.resolution[mn]=Mi.resolution,mn++);for(let Mi in je)je[Mi].length=mn;pn.probesSH.value=je.textures,pn.probesMin.value=je.min,pn.probesMax.value=je.max,pn.probesResolution.value=je.resolution}da.upload(z,yi(Kt),pn,he)}if(it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(da.upload(z,yi(Kt),pn,he),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&Le.setValue(z,"center",rt.center),Le.setValue(z,"modelViewMatrix",rt.modelViewMatrix),Le.setValue(z,"normalMatrix",rt.normalMatrix),Le.setValue(z,"modelMatrix",rt.matrixWorld),it.uniformsGroups!==void 0){let je=it.uniformsGroups;for(let mn=0,Mi=je.length;mn<Mi;mn++){let Po=je[mn];ne.update(Po,qe),ne.bind(Po,qe)}}return qe}function Cn(E,Z){E.ambientLightColor.needsUpdate=Z,E.lightProbe.needsUpdate=Z,E.sunLights.needsUpdate=Z,E.sunLightShadows.needsUpdate=Z,E.directionalLights.needsUpdate=Z,E.directionalLightShadows.needsUpdate=Z,E.pointLights.needsUpdate=Z,E.pointLightShadows.needsUpdate=Z,E.spotLights.needsUpdate=Z,E.spotLightShadows.needsUpdate=Z,E.rectAreaLights.needsUpdate=Z,E.hemisphereLights.needsUpdate=Z}function _r(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return dt},this.getActiveMipmapLevel=function(){return at},this.getRenderTarget=function(){return wt},this.setRenderTargetTextures=function(E,Z,ot){let it=re.get(E);it.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),re.get(E.texture).__webglTexture=Z,re.get(E.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:ot,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,Z){let ot=re.get(E);ot.__webglFramebuffer=Z,ot.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(E,Z=0,ot=0){wt=E,dt=Z,at=ot;let it=null,rt=!1,Ht=!1;if(E){let Bt=re.get(E);if(Bt.__useDefaultFramebuffer!==void 0){Lt.bindFramebuffer(z.FRAMEBUFFER,Bt.__webglFramebuffer),Et.copy(E.viewport),ie.copy(E.scissor),Me=E.scissorTest,Lt.viewport(Et),Lt.scissor(ie),Lt.setScissorTest(Me),ut=-1;return}else if(Bt.__webglFramebuffer===void 0)he.setupRenderTarget(E);else if(Bt.__hasExternalTextures)he.rebindTextures(E,re.get(E.texture).__webglTexture,re.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ue=E.depthTexture;if(Bt.__boundDepthTexture!==ue){if(ue!==null&&re.has(ue)&&(E.width!==ue.image.width||E.height!==ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(E)}}let Zt=E.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Ht=!0);let ae=re.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ae[Z])?it=ae[Z][ot]:it=ae[Z],rt=!0):E.samples>0&&he.useMultisampledRTT(E)===!1?it=re.get(E).__webglMultisampledFramebuffer:Array.isArray(ae)?it=ae[ot]:it=ae,Et.copy(E.viewport),ie.copy(E.scissor),Me=E.scissorTest}else Et.copy(jt).multiplyScalar(It).floor(),ie.copy(me).multiplyScalar(It).floor(),Me=Ie;if(ot!==0&&(it=lt),Lt.bindFramebuffer(z.FRAMEBUFFER,it)&&Lt.drawBuffers(E,it),Lt.viewport(Et),Lt.scissor(ie),Lt.setScissorTest(Me),rt){let Bt=re.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Bt.__webglTexture,ot)}else if(Ht){let Bt=Z;for(let Zt=0;Zt<E.textures.length;Zt++){let ae=re.get(E.textures[Zt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Zt,ae.__webglTexture,ot,Bt)}}else if(E!==null&&ot!==0){let Bt=re.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Bt.__webglTexture,ot)}ut=-1};function Co(E){let Z=re.get(E);return(Z.__readFormat!==E.format||Z.__readType!==E.type)&&(Z.__readFormat=E.format,Z.__readType=E.type,Z.__formatReadable=_e.textureFormatReadable(E.format),Z.__typeReadable=_e.textureTypeReadable(E.type)),Z}this.readRenderTargetPixels=function(E,Z,ot,it,rt,Ht,$t,Bt=0){if(!(E&&E.isWebGLRenderTarget)){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Zt=re.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&$t!==void 0&&(Zt=Zt[$t],Array.isArray(Zt)&&(Zt=Zt[0])),Zt){Lt.bindFramebuffer(z.FRAMEBUFFER,Zt);try{let ae=E.textures[Bt],ue=ae.format,de=ae.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Bt);let kt=Co(ae);if(kt.__formatReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(kt.__typeReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=E.width-it&&ot>=0&&ot<=E.height-rt&&z.readPixels(Z,ot,it,rt,Rt.convert(ue),Rt.convert(de),Ht)}finally{let ae=wt!==null?re.get(wt).__webglFramebuffer:null;Lt.bindFramebuffer(z.FRAMEBUFFER,ae)}}},this.readRenderTargetPixelsAsync=async function(E,Z,ot,it,rt,Ht,$t,Bt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Zt=re.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&$t!==void 0&&(Zt=Zt[$t],Array.isArray(Zt)&&(Zt=Zt[0])),Zt)if(Z>=0&&Z<=E.width-it&&ot>=0&&ot<=E.height-rt){Lt.bindFramebuffer(z.FRAMEBUFFER,Zt);let ae=E.textures[Bt],ue=ae.format,de=ae.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Bt);let kt=Co(ae);if(kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Te=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Te),z.bufferData(z.PIXEL_PACK_BUFFER,Ht.byteLength,z.STREAM_READ),z.readPixels(Z,ot,it,rt,Rt.convert(ue),Rt.convert(de),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let Be=wt!==null?re.get(wt).__webglFramebuffer:null;Lt.bindFramebuffer(z.FRAMEBUFFER,Be);let Ve=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Jf(z,Ve,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Te),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ht),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Te),z.deleteSync(Ve),Ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,Z=null,ot=0){let it=Math.pow(2,-ot),rt=Math.floor(E.image.width*it),Ht=Math.floor(E.image.height*it),$t=Z!==null?Z.x:0,Bt=Z!==null?Z.y:0;he.setTexture2D(E,0),z.copyTexSubImage2D(z.TEXTURE_2D,ot,0,0,$t,Bt,rt,Ht),Lt.unbindTexture()},this.copyTextureToTexture=function(E,Z,ot=null,it=null,rt=0,Ht=0){let $t,Bt,Zt,ae,ue,de,kt,Te,Be,Ve=E.isCompressedTexture?E.mipmaps[Ht]:E.image;if(ot!==null)$t=ot.max.x-ot.min.x,Bt=ot.max.y-ot.min.y,Zt=ot.isBox3?ot.max.z-ot.min.z:1,ae=ot.min.x,ue=ot.min.y,de=ot.isBox3?ot.min.z:0;else{let Le=Math.pow(2,-rt);$t=Math.floor(Ve.width*Le),Bt=Math.floor(Ve.height*Le),E.isDataArrayTexture?Zt=Ve.depth:E.isData3DTexture?Zt=Math.floor(Ve.depth*Le):Zt=1,ae=0,ue=0,de=0}it!==null?(kt=it.x,Te=it.y,Be=it.z):(kt=0,Te=0,Be=0);let ze=Rt.convert(Z.format),dn=Rt.convert(Z.type),Kt;Z.isData3DTexture?(he.setTexture3D(Z,0),Kt=z.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(he.setTexture2DArray(Z,0),Kt=z.TEXTURE_2D_ARRAY):(he.setTexture2D(Z,0),Kt=z.TEXTURE_2D),Lt.activeTexture(z.TEXTURE0),Lt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,Z.flipY),Lt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),Lt.pixelStorei(z.UNPACK_ALIGNMENT,Z.unpackAlignment);let Qe=Lt.getParameter(z.UNPACK_ROW_LENGTH),De=Lt.getParameter(z.UNPACK_IMAGE_HEIGHT),yn=Lt.getParameter(z.UNPACK_SKIP_PIXELS),qe=Lt.getParameter(z.UNPACK_SKIP_ROWS),Js=Lt.getParameter(z.UNPACK_SKIP_IMAGES);Lt.pixelStorei(z.UNPACK_ROW_LENGTH,Ve.width),Lt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ve.height),Lt.pixelStorei(z.UNPACK_SKIP_PIXELS,ae),Lt.pixelStorei(z.UNPACK_SKIP_ROWS,ue),Lt.pixelStorei(z.UNPACK_SKIP_IMAGES,de);let Ui=E.isDataArrayTexture||E.isData3DTexture,Zi=Z.isDataArrayTexture||Z.isData3DTexture;if(E.isDepthTexture){let Le=re.get(E),pn=re.get(Z),Pn=re.get(Le.__renderTarget),je=re.get(pn.__renderTarget);Lt.bindFramebuffer(z.READ_FRAMEBUFFER,Pn.__webglFramebuffer),Lt.bindFramebuffer(z.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let mn=0;mn<Zt;mn++)Ui&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,re.get(E).__webglTexture,rt,de+mn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,re.get(Z).__webglTexture,Ht,Be+mn)),z.blitFramebuffer(ae,ue,ae+$t,ue+Bt,kt,Te,kt+$t,Te+Bt,z.DEPTH_BUFFER_BIT,z.NEAREST);Lt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(rt!==0||E.isRenderTargetTexture||re.has(E)){let Le=re.get(E),pn=re.get(Z);Lt.bindFramebuffer(z.READ_FRAMEBUFFER,q),Lt.bindFramebuffer(z.DRAW_FRAMEBUFFER,ct);for(let Pn=0;Pn<Zt;Pn++)Ui?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Le.__webglTexture,rt,de+Pn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Le.__webglTexture,rt),Zi?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,pn.__webglTexture,Ht,Be+Pn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,pn.__webglTexture,Ht),rt!==0?z.blitFramebuffer(ae,ue,ae+$t,ue+Bt,kt,Te,kt+$t,Te+Bt,z.COLOR_BUFFER_BIT,z.NEAREST):Zi?z.copyTexSubImage3D(Kt,Ht,kt,Te,Be+Pn,ae,ue,$t,Bt):z.copyTexSubImage2D(Kt,Ht,kt,Te,ae,ue,$t,Bt);Lt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Zi?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(Kt,Ht,kt,Te,Be,$t,Bt,Zt,ze,dn,Ve.data):Z.isCompressedArrayTexture?z.compressedTexSubImage3D(Kt,Ht,kt,Te,Be,$t,Bt,Zt,ze,Ve.data):z.texSubImage3D(Kt,Ht,kt,Te,Be,$t,Bt,Zt,ze,dn,Ve):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Ht,kt,Te,$t,Bt,ze,dn,Ve.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Ht,kt,Te,Ve.width,Ve.height,ze,Ve.data):z.texSubImage2D(z.TEXTURE_2D,Ht,kt,Te,$t,Bt,ze,dn,Ve);Lt.pixelStorei(z.UNPACK_ROW_LENGTH,Qe),Lt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,De),Lt.pixelStorei(z.UNPACK_SKIP_PIXELS,yn),Lt.pixelStorei(z.UNPACK_SKIP_ROWS,qe),Lt.pixelStorei(z.UNPACK_SKIP_IMAGES,Js),Ht===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&z.generateMipmap(Kt),Lt.unbindTexture()},this.initRenderTarget=function(E){re.get(E).__webglFramebuffer===void 0&&he.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?he.setTextureCube(E,0):E.isData3DTexture?he.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?he.setTexture2DArray(E,0):he.setTexture2D(E,0),Lt.unbindTexture()},this.resetState=function(){dt=0,at=0,wt=null,Lt.reset(),Ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ne._getUnpackColorSpace()}};var Up={type:"change"},Ju={type:"start"},Fp={type:"end"},$c=new ks,Op=new ei,Ev=Math.cos(70*Lu.DEG2RAD),En=new G,Jn=2*Math.PI,ke={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Zu=1e-6,Kc=class extends po{constructor(t,e=null){super(t,e),this.state=ke.NONE,this.target=new G,this.cursor=new G,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Xs.ROTATE,MIDDLE:Xs.DOLLY,RIGHT:Xs.PAN},this.touches={ONE:qs.ROTATE,TWO:qs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new G,this._lastQuaternion=new ii,this._lastTargetPosition=new G,this._quat=new ii().setFromUnitVectors(t.up,new G(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new aa,this._sphericalDelta=new aa,this._scale=1,this._panOffset=new G,this._rotateStart=new te,this._rotateEnd=new te,this._rotateDelta=new te,this._panStart=new te,this._panEnd=new te,this._panDelta=new te,this._dollyStart=new te,this._dollyEnd=new te,this._dollyDelta=new te,this._dollyDirection=new G,this._mouse=new te,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Tv.bind(this),this._onPointerDown=wv.bind(this),this._onPointerUp=Av.bind(this),this._onContextMenu=Dv.bind(this),this._onMouseWheel=Pv.bind(this),this._onKeyDown=Iv.bind(this),this._onTouchStart=Lv.bind(this),this._onTouchMove=Nv.bind(this),this._onMouseDown=Rv.bind(this),this._onMouseMove=Cv.bind(this),this._interceptControlDown=Uv.bind(this),this._interceptControlUp=Ov.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ke.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Up),this.update(),this.state=ke.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;En.copy(e).sub(this.target),En.applyQuaternion(this._quat),this._spherical.setFromVector3(En),this.autoRotate&&this.state===ke.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Jn:n>Math.PI&&(n-=Jn),s<-Math.PI?s+=Jn:s>Math.PI&&(s-=Jn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(En.setFromSpherical(this._spherical),En.applyQuaternion(this._quatInverse),e.copy(this.target).add(En),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let l=En.length();a=this._clampDistance(l*this._scale);let h=l-a;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),r=!!h}else if(this.object.isOrthographicCamera){let l=new G(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=h!==this.object.zoom;let u=new G(this._mouse.x,this._mouse.y,0);u.unproject(this.object),this.object.position.sub(u).add(l),this.object.updateMatrixWorld(),a=En.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):($c.origin.copy(this.object.position),$c.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot($c.direction))<Ev?this.object.lookAt(this.target):(Op.setFromNormalAndCoplanarPoint(this.object.up,this.target),$c.intersectPlane(Op,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Zu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Zu||this._lastTargetPosition.distanceToSquared(this.target)>Zu?(this.dispatchEvent(Up),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Jn/60*this.autoRotateSpeed*t:Jn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){En.setFromMatrixColumn(e,0),En.multiplyScalar(-t),this._panOffset.add(En)}_panUp(t,e){this.screenSpacePanning===!0?En.setFromMatrixColumn(e,1):(En.setFromMatrixColumn(e,0),En.crossVectors(this.object.up,En)),En.multiplyScalar(t),this._panOffset.add(En)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;En.copy(s).sub(this.target);let r=En.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,l=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Jn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Jn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Jn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Jn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Jn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Jn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Jn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Jn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,l=(t.pageY+e.y)*.5;this._updateZoomParameters(a,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new te,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function wv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Tv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Av(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Fp),this.state=ke.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Rv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Xs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ke.DOLLY;break;case Xs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ke.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ke.ROTATE}break;case Xs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ke.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ke.PAN}break;default:this.state=ke.NONE}this.state!==ke.NONE&&this.dispatchEvent(Ju)}function Cv(i){switch(this.state){case ke.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ke.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ke.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Pv(i){this.enabled===!1||this.enableZoom===!1||this.state!==ke.NONE||(i.preventDefault(),this.dispatchEvent(Ju),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Fp))}function Iv(i){this.enabled!==!1&&this._handleKeyDown(i)}function Lv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case qs.ROTATE:if(this.enableRotate===!1){this.state=ke.NONE;break}this._handleTouchStartRotate(i),this.state=ke.TOUCH_ROTATE;break;case qs.PAN:if(this.enablePan===!1){this.state=ke.NONE;break}this._handleTouchStartPan(i),this.state=ke.TOUCH_PAN;break;default:this.state=ke.NONE}break;case 2:switch(this.touches.TWO){case qs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ke.TOUCH_DOLLY_PAN;break;case qs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ke.TOUCH_DOLLY_ROTATE;break;default:this.state=ke.NONE}break;default:this.state=ke.NONE}this.state!==ke.NONE&&this.dispatchEvent(Ju)}function Nv(i){switch(this._trackPointer(i),this.state){case ke.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ke.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ke.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ke.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ke.NONE}}function Dv(i){this.enabled!==!1&&i.preventDefault()}function Uv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ov(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Fv=`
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
.grleg .grlf>summary{cursor:pointer;font-size:12.5px;color:#666;text-decoration:underline;margin:2px 0}`;function Ze(i,t){let e=i*374761393+t*668265263;return e=(e^e>>>13)*1274126177,((e^e>>>16)>>>0)/4294967295}function $n(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),l=r*r*(3-2*r),h=Ze(e,n),u=Ze(e+1,n),f=Ze(e,n+1),p=Ze(e+1,n+1);return h+(u-h)*a+(f-h)*l+(h-u-f+p)*a*l}function li(i,t,e=5){let n=0,s=.5,r=1;for(let a=0;a<e;a++)n+=s*$n(i*r,t*r),r*=2.03,s*=.5;return n}function Bv(i,t,e=4){let n=0,s=.5,r=1;for(let a=0;a<e;a++){let l=1-Math.abs($n(i*r,t*r)*2-1);n+=s*l*l,r*=2.1,s*=.5}return n}var Ae=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},_n=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e];function kv(i,t){let[e,n,s]=i.map(y=>y/255),r=Math.max(e,n,s),a=Math.min(e,n,s),l=(r+a)/2,h=0,u=0,f=r-a;f>1e-6&&(h=l>.5?f/(2-r-a):f/(r+a),u=r===e?(n-s)/f+(n<s?6:0):r===n?(s-e)/f+2:(e-n)/f+4,u/=6),h=Math.min(1,h*1.5+.08),l=t?Math.min(.36,Math.max(.24,l)):Math.min(.62,Math.max(.42,l));let p=l<.5?l*(1+h):l+h-l*h,m=2*l-p,d=y=>(y=(y+1)%1,y<1/6?m+(p-m)*6*y:y<.5?p:y<2/3?m+(p-m)*(2/3-y)*6:m);return[d(u+1/3)*255,d(u)*255,d(u-1/3)*255]}var jc=new Map;function zv(i){let t=0;for(let e=0;e<i.hn.length;e+=97)t+=i.hn[e]*(e+1);return(i.dataView&&i.place?"dv|":i.plain&&i.place?"pl|":"")+(i.place&&window.gsmNoRef?"nr|":"")+i.VX+","+i.VY+","+i.notes.length+","+t.toFixed(4)+","+i.notes.map(e=>e.k+":"+e.e+":"+Math.round(e.x)+":"+Math.round(e.y)).join(";")}function Qc(i,t){if(!document.getElementById("gsm-relcss")){let o=document.createElement("style");o.id="gsm-relcss",o.textContent=Fv,document.head.appendChild(o)}let e=t.VX,n=t.VY,s=t.CX,r=t.CY,a=(e-1)*s,l=(n-1)*r,h=58,u=.45,f=t.place||null,p=f&&!t.dataView?f:null,m=!!(f&&!p),d=document.createElement("div");d.className="grel pnet",i.appendChild(d);let y=document.createElement("div");y.className="lbs",d.appendChild(y);let T=document.createElement("div");T.className="attr",T.style.display="none",T.textContent="Imagery \xA9 Esri, Maxar, Earthstar Geographics, and the GIS User Community \xB7 Powered by Esri",d.appendChild(T);let _=document.createElement("div");_.className="busy",_.textContent="Building the landscape\u2026",d.appendChild(_);let x=document.createElement("div");x.className="grbrand",x.innerHTML="<b>THE BEAR CANYON METHOD</b> \xB7 BY OPERATIONAL COHERENCE",i.appendChild(x);let R=document.createElement("div");R.className="grleg",i.appendChild(R);function U(o,c,g){let M=Math.max(0,Math.min(e-1.001,c/s)),b=Math.max(0,Math.min(n-1.001,g/r)),w=M|0,P=b|0,O=M-w,F=b-P,L=(N,Y)=>o[Y*e+N];return L(w,P)*(1-O)*(1-F)+L(w+1,P)*O*(1-F)+L(w,P+1)*(1-O)*F+L(w+1,P+1)*O*F}let C=12,k=28,D=24,v=65,A=(t.notes||[]).filter(o=>o.e!=null),tt=(o,c)=>{let g=1e9;for(let M of A){let b=(M.x-o)**2+(M.y-c)**2;b<g&&(g=b)}return Math.sqrt(g)},X=220,J=Math.max(2,Math.round(X*l/a)),et=new Float32Array(X*J);if(!p&&A.length)for(let o=0;o<J;o++)for(let c=0;c<X;c++)et[o*X+c]=tt(c/(X-1)*a,o/(J-1)*l);let lt=(o,c)=>{let g=Math.max(0,Math.min(X-1.001,o/a*(X-1))),M=Math.max(0,Math.min(J-1.001,c/l*(J-1))),b=g|0,w=M|0,P=g-b,O=M-w,F=(L,N)=>et[N*X+L];return F(b,w)*(1-P)*(1-O)+F(b+1,w)*P*(1-O)+F(b,w+1)*(1-P)*O+F(b+1,w+1)*P*O},q=(o,c)=>p||!A.length?1:1-Ae(C,k,lt(o,c)),ct=(o,c)=>p||!A.length?1:1-Ae(D,v,lt(o,c)),dt=0;if(!p)if(t.__hneu!=null)dt=t.__hneu;else{let o=Array.from(t.hn).sort((c,g)=>c-g);dt=o[o.length>>1]}let at=(o,c)=>{let g=U(t.hn,o,c)*h;if(p)return g;let M=ct(o,c);return M>.999?g:g*M+(dt*h+(li(o*.02+40,c*.02-9,3)-.5)*9)*(1-M)},wt=p?156543.03392*Math.cos(Math.atan(Math.sinh(Math.PI*(1-2*(p.Y0+l/2/p.k)/256))))/p.k:1,ut=p&&p.elev&&p.elev.hi>p.elev.lo?(p.elev.hi-p.elev.lo)/wt:0,Mt=ut?Math.max(1,Math.min(2.5,140/ut)):2.5,Et=Mt>1.05?"with heights exaggerated "+Math.round(Mt*10)/10+"\xD7 so its slopes and benches show":"true to scale";function ie(o,c){let g=Math.floor(o),M=Math.floor(c),b=9,w=9,P=0;for(let O=-1;O<=1;O++)for(let F=-1;F<=1;F++){let L=g+O,N=M+F,Y=L+Ze(L,N)-o,W=N+Ze(N+71,L+13)-c,V=Y*Y+W*W;V<b?(w=b,b=V,P=Ze(L+5,N+3)):V<w&&(w=V)}return[Math.sqrt(b),Math.sqrt(w),P]}let Me=6,xt=(o,c,g)=>{let M=g/Me+o*.025-c*.012+(li(o*.05+11,c*.05,3)-.5)*1.8;return M+.3*Math.sin(M*2.1+1.3)+.12*Math.sin(M*4.7)};function Yt(o,c){if(p)return p.elev?p.elev(o,c)/wt*Mt:0;let g=.6,M=(at(o+g,c)-at(o-g,c))/(2*g),b=(at(o,c+g)-at(o,c-g))/(2*g),w=Math.hypot(M,b),P=Ae(.25,1.1,w),O=w>1e-4?-b/w:1,F=w>1e-4?M/w:0,L=o*O+c*F,N=(o*M+c*b)/(w||1),Y=(Bv(L*.18+$n(o*.04,c*.04)*2,N*.025,3)-.4)*1.6*P,W=at(o,c),V=xt(o,c,W),$=Math.floor(V),Q=V-$,H=.2+.8*Ae(.55,.7,Ze($+77,31)*.6+$n(o*.035+$*1.7,c*.035-$*.9)*.7),ht=Ae(.5,1.25,w)*Ae(.2,.45,li(L*.07+$*3.7,N*.05+5,3)),bt=(Ae(.68,.9,Q)-Q+.29)*Me*.95*ht*H;return W+Y*(1-.5*ht)+bt+(li(o*.08+3,c*.08+7,4)-.5)*1.1*(1-.8*ht)+(li(o*.35,c*.35,3)-.5)*.3*(1-.6*ht)}let ee=p?2:3,Vt=ee*(e-1)+1,It=ee*(n-1)+1,ye=zv(t),cn=jc.has(ye),jt=jc.get(ye)||{},me=jt.hGrid||new Float32Array(Vt*It),Ie=1e9;if(!jt.hGrid)for(let o=0;o<It;o++)for(let c=0;c<Vt;c++){let g=Yt(c/(Vt-1)*a,o/(It-1)*l);me[o*Vt+c]=g}for(let o=0;o<me.length;o++)me[o]<Ie&&(Ie=me[o]);jt.hGrid=me,jc.set(ye,jt);let xe=Ie-7;function Ft(o,c){let g=Math.max(0,Math.min(Vt-1.001,o/a*(Vt-1))),M=Math.max(0,Math.min(It-1.001,c/l*(It-1))),b=g|0,w=M|0,P=g-b,O=M-w,F=(L,N)=>me[N*Vt+L];return F(b,w)*(1-P)*(1-O)+F(b+1,w)*P*(1-O)+F(b,w+1)*(1-P)*O+F(b+1,w+1)*P*O}let ge=t.emo.length,on=t.emo.map(o=>/accept/i.test(o[0])?0:/indiff/i.test(o[0])?1:/distrust/i.test(o[0])?2:/aggress/i.test(o[0])?3:4),Je=on.indexOf(4),qn=t.notes.filter(o=>o.e!=null),$e=t.emo.map((o,c)=>kv(o[1],c===Je)),un=on.indexOf(1),Rn=[];if(un>=0&&!p){let o=qn.filter(b=>b.e===un),c=o.map((b,w)=>w),g=b=>c[b]===b?b:c[b]=g(c[b]),M=[];for(let b=0;b<o.length;b++)for(let w=b+1;w<o.length;w++)M.push([Math.hypot(o[b].x-o[w].x,o[b].y-o[w].y),b,w]);M.sort((b,w)=>b[0]-w[0]).forEach(([b,w,P])=>{b>95||g(w)===g(P)||(c[g(w)]=g(P),Rn.push([o[w].x,o[w].y,o[P].x,o[P].y]))})}let kn=(o,c)=>{let g=0;return Rn.forEach(([M,b,w,P])=>{let O=w-M,F=P-b,L=Math.max(0,Math.min(1,((o-M)*O+(c-b)*F)/(O*O+F*F||1))),N=(M+L*O-o)**2+(b+L*F-c)**2;g+=2.4*Math.exp(-N/(2*8*8))}),g},z={w:150};z.h=Math.round(z.w*l/a),z.a=new Float32Array(z.w*z.h*(ge+3));for(let o=0;o<z.h;o++)for(let c=0;c<z.w;c++){let g=c/(z.w-1)*a,M=o/(z.h-1)*l,b=new Float32Array(ge),w=(o*z.w+c)*(ge+3);qn.forEach(Q=>{b[Q.e]+=Math.exp(-((Q.x-g)**2+(Q.y-M)**2)/(2*26*26))}),Rn.length&&(b[un]+=kn(g,M));let P=0,O=0;for(let Q=0;Q<ge;Q++){let H=(b[Q]*(Q===Je?1.6:1))**2.2;z.a[w+Q]=H,O+=H,P+=b[Q]}for(let Q=0;Q<ge;Q++)z.a[w+Q]/=O||1;z.a[w+ge]=Ae(.04,.5,P),z.a[w+ge+2]=Rn.length?Ae(.9,2,kn(g,M)):0;let F=[...b.keys()].sort((Q,H)=>b[H]-b[Q]),L=F[0],N=F[1],Y=b[L],W=b[N];z.a[w+ge+1]=Math.abs(on[L]-on[N])<2||on[L]===1||on[N]===1||W<.03?0:Ae(.22,.42,W/(Y+W));let V=-1,$=0;if(qn.forEach(Q=>{let H=Math.exp(-((Q.x-g)**2+(Q.y-M)**2)/128);H>$&&($=H,V=Q.e)}),V>=0){let Q=Ae(.25,.7,$)*(1-z.a[w+V]);if(Q>.001){for(let H=0;H<ge;H++)z.a[w+H]=z.a[w+H]*(1-Q)+(H===V?Q:0);z.a[w+ge+1]*=1-Q,V!==un&&(z.a[w+ge+2]*=1-Q),z.a[w+ge]=Math.max(z.a[w+ge],Q)}}{let Q=q(g,M);z.a[w+ge]*=Q,z.a[w+ge+1]*=Q}}function zn(o,c){let g=Math.min(z.w-1.001,o/a*(z.w-1)),M=Math.min(z.h-1.001,c/l*(z.h-1)),b=g|0,w=M|0,P=g-b,O=M-w,F=(Y,W,V)=>z.a[(W*z.w+Y)*(ge+3)+V],L=Y=>F(b,w,Y)*(1-P)*(1-O)+F(b+1,w,Y)*P*(1-O)+F(b,w+1,Y)*(1-P)*O+F(b+1,w+1,Y)*P*O,N=[0,0,0];for(let Y=0;Y<ge;Y++){let W=L(Y);N=[N[0]+$e[Y][0]*W,N[1]+$e[Y][1]*W,N[2]+$e[Y][2]*W]}return[N,L(ge),L(ge+1),L(ge+2)]}let se=p?2560:1600,_e=Math.round(se*l/a),Lt=t.__into||null,Ye=Lt?Lt.tcv:jt.tcv||document.createElement("canvas");!Lt&&!jt.tcv&&(Ye.width=se,Ye.height=_e);let re=p?null:Lt?Lt.ncv:jt.ncv||document.createElement("canvas");re&&!Lt&&!jt.ncv&&(re.width=se,re.height=_e);let he=p?null:Lt?Lt.mcv:jt.mcv||document.createElement("canvas");he&&!Lt&&!jt.mcv&&(he.width=se,he.height=_e);let I=ee,S=Math.floor((Vt-1)/I)+1,st=Math.floor((It-1)/I)+1,Tt=jt.hao||new Float32Array(S*st);if(!p&&!jt.hao)for(let o=0;o<st;o++)for(let c=0;c<S;c++){let g=Math.min(a,c*I/(Vt-1)*a),M=Math.min(l,o*I/(It-1)*l),b=Ft(g,M),w=0;for(let P=0;P<8;P++){let O=P*Math.PI/4+.3,F=Math.cos(O),L=Math.sin(O),N=0;for(let Y of[1.5,3,5,8,12,17,24]){let W=g+F*Y,V=M+L*Y;if(W<0||V<0||W>a||V>l)break;N=Math.max(N,(Ft(W,V)-b)/Y)}w+=N/Math.sqrt(1+N*N)}Tt[o*S+c]=w/8}p||(jt.hao=Tt);let yt=(o,c)=>{let g=Math.max(0,Math.min(S-1.001,o/a*(Vt-1)/I)),M=Math.max(0,Math.min(st-1.001,c/l*(It-1)/I)),b=g|0,w=M|0,P=g-b,O=M-w,F=(L,N)=>Tt[N*S+L];return F(b,w)*(1-P)*(1-O)+F(b+1,w)*P*(1-O)+F(b,w+1)*(1-P)*O+F(b+1,w+1)*P*O};function Nt(o,c,g){c=c||[[0,0,se,_e]],g=g||{};let M=Ye.getContext("2d"),b=g.img||(g.img=M.createImageData(se,_e)),w=b.data,P=o&&o.data,O=re?g.DT||(g.DT=new Float32Array(se*_e)):null,F=re?g.RW||(g.RW=new Uint8Array(se*_e)):null,L=[98,108,62],N=[140,134,86],Y=[124,96,66],W=[86,68,50],V=[122,118,112],$=[168,160,148],Q=At=>.3*At[0]+.59*At[1]+.11*At[2],H=[184,170,150],ht=[176,144,126],bt=[150,146,140],Xt=[158,156,108],j=[104,96,88],mt=[150,138,94],ft=[100,112,64],vt=[66,80,50],St=[142,98,70],Ut=[100,74,56],Gt=[170,156,138];for(let At of c)for(let le=At[1];le<At[3];le++)for(let Se=At[0];Se<At[2];Se++){let ce=Se/(se-1)*a,fe=le/(_e-1)*l,We=a/se*1.5,Ln=Ft(ce,fe),Nn=(Ft(ce+We,fe)-Ft(ce-We,fe))/(2*We),Re=(Ft(ce,fe+We)-Ft(ce,fe-We))/(2*We),rn=Math.hypot(Nn,Re),jn=Ft(ce+3*We,fe)+Ft(ce-3*We,fe)+Ft(ce,fe+3*We)+Ft(ce,fe-3*We)-4*Ln,ki=li(ce*.08,fe*.08,4),Sh=$n(ce*1.7,fe*1.7),Vo=Ze(Se,le),Ia=li(ce*.05+9,fe*.05,4),La=Ae(.55,1.15,rn+(ki-.5)*.5),Na=p?1:q(ce,fe),hi=La*Na,rr=Math.min(1,Ae(.25,.55,rn+(ki-.5)*.6)*(1-hi)+La*(1-Na)*.85),[bh,bm,Rr,Ad]=zn(ce,fe);p&&(Rr=0);let Ps,Wo,Da,Rd=0,Xo=0;if(p)Ps=_n(L,N,Ae(.35,.75,Ia)),Wo=_n(Y,W,Ae(-.2,-.9,Ln/h)*.8),Da=_n(V,$,Sh*.7).map(hn=>hn*(.92+.08*$n(ce*.6,fe*.6)));else{let hn=Math.max(hi,Rr),Is=Math.min(1,rr+Ae(-.4,-1,Ln/h)*.5*(1-hi));if(Da=Wo=Ps=[0,0,0],hn>.003){let Ls=rn>1e-4?-Re/rn:1,Qi=rn>1e-4?Nn/rn:0,ui=ce*Ls+fe*Qi,Pr=(ce*Nn+fe*Re)/(rn||1),Ir=xt(ce,fe,at(ce,fe)),ar=Ir*3,di=Math.floor(Ir),Cd=ar-Math.floor(ar),Pd=Ze(di+300,17),Am=Ae(.45,.6,Ir-di)*(1-Ae(.9,.97,Ir-di)),Rm=Pd<.42?_n(H,bt,Ze(di+9,4)*.5):Pd<.75?_n(ht,H,Ze(di+2,8)*.6):_n(bt,ht,Ze(di+5,1)*.4),Id=Ae(.78,.98,Cd),Ld=1-Ae(0,.07,Cd),[Cm,Pm]=ie(ui*.42+ar*.35,ar*.9+ui*.05),wh=1-Ae(.015,.09,Pm-Cm),Nd=(1-Ae(0,.06,Math.abs(Math.sin(ui*.55+($n(ce*.2,fe*.2)-.5)*4))))*Ae(.55,.75,Ze(di+40,2)),Im=Ae(.62,.72,li(ce*.22+40,fe*.22,3))*(1-wh)*.4,Lm=Ae(.62,.82,$n(ui*1.1,Pr*.07+di*.3))*.3,Dd=li(ce*2.2,fe*2.2,3)-.5;Da=_n(_n(Rm,Xt,Im),j,Math.max(Lm,wh*.2,Nd*.15,Id*.2,Am*.22)).map(Nm=>Nm*(1+Dd*.1)*(1+Ld*.04)),Rd=(-.32*Id+.08*Ld-.45*wh-.25*Nd+.36*Dd)*.3}if(Is>.003&&hi<.997){let[Ls,,Qi]=ie(ce*1.6,fe*1.6),ui=Ae(.3,.16,Ls)*Ae(.62,.75,Qi);Wo=_n(_n(St,Ut,Ae(-.2,-.9,Ln/h)*.8+($n(ce*.3,fe*.3)-.5)*.5),Gt.map(Pr=>Pr*(.8+.25*Qi)),ui*.55),Xo+=.1*ui*Is}if(Is<.997&&hi<.997){let Ls=$n(ce*6.5,fe*6.5)*.65+$n(ce*13.1,fe*13.1)*.35,Qi=li(ce*.6+7,fe*.6-3,2);Ps=_n(_n(ft,mt,Ae(.3,.7,Ia)),vt,Ae(.55,.85,Qi)*.3).map(di=>di*(.94+.12*Ls)),Xo+=(.06*(Ls-.5)+.08*(Qi-.5))*(1-Is);let ui=$n(ce*22+$n(ce*3,fe*3)*2,fe*5.5)-.5,Pr=Ae(.62,.74,li(ce*.18-13,fe*.18+5,3))*(1-Ae(.4,.75,Ia)),Ir=Ae(.5,.72,li(ce*.035+21,fe*.035-4,3)),ar=Ae(.55,.8,Ze(Se*3+1,le*7+2));Ps=_n(Ps.map(di=>di*(1+ui*.14)),_n(St,Gt,.35+ar*.35),Pr*.7),Ps=_n(Ps,[92,78,58],Ir*.35*(.6+.4*$n(ce*2.5,fe*2.5))),Xo+=(ui*.05+ar*Pr*.08)*(1-Is)}}let Eh=(le*se+Se)*4,Dn=P?[P[Eh],P[Eh+1],P[Eh+2]]:_n(_n(Ps,Wo,rr+Ae(-.4,-1,Ln/h)*.5*(1-hi)),Da,hi),Em=P?1:p?.93+.14*Vo:.96+.08*Vo;Dn=Dn.map(hn=>hn*Em);let Cr=Math.max(-.28,Math.min(.18,-jn*(p?.5:.11)));if(!p){Cr=Math.max(-.42,Cr*.7-yt(ce,fe)*.5);let hn=Ft(ce+We,fe)+Ft(ce-We,fe)+Ft(ce,fe+We)+Ft(ce,fe-We)-4*Ln;Cr+=Math.min(.1,Math.max(0,-hn-.02)*.6)*Ae(.15,.5,rn)}if(Dn=Dn.map(hn=>hn*(1+Cr)),p){let hn=(Ft(ce+We,fe)-Ft(ce-We,fe))/(2*We),Is=(Ft(ce,fe+We)-Ft(ce,fe-We))/(2*We),Ls=Math.hypot(hn,Is,1),Qi=((hn+Is)*.7071+1)*.7071/Ls/.7071-1;Dn=Dn.map(ui=>Math.min(255,ui*(1+Math.max(-.45,Math.min(.3,Qi*.9)))))}Rr>.01&&(Dn=_n(Dn,Da.map(hn=>hn*(1+Cr)),Rr*.85));let wm=Q(Dn),Tm=Q(bh)||1;Dn=_n(Dn,p?bh:bh.map(hn=>Math.min(255,hn*wm/Tm*1.05)),(p?t.plain?0:.42:u)*bm*(1-Rr)),Ad>.01&&!(p&&t.plain)&&(Dn=_n(Dn,$e[un].map(hn=>hn*(.9+.1*(1+Cr))),.8*Ad));let qo=(le*se+Se)*4;if(w[qo]=Dn[0],w[qo+1]=Dn[1],w[qo+2]=Dn[2],w[qo+3]=255,O){let hn=Math.max(hi,Rr);O[le*se+Se]=Xo*(1-hn)+Rd*hn,F[le*se+Se]=hn*255}}if(c.forEach(At=>M.putImageData(b,0,0,At[0],At[1],At[2]-At[0],At[3]-At[1])),O){let At=re.getContext("2d"),le=g.ni||(g.ni=At.createImageData(se,_e)),Se=le.data,ce=.5/(a/se),fe=c.map(Re=>[Re[0]?Re[0]+1:0,Re[1]?Re[1]+1:0,Re[2]<se?Re[2]-1:se,Re[3]<_e?Re[3]-1:_e]);for(let Re of fe)for(let rn=Re[1];rn<Re[3];rn++)for(let jn=Re[0];jn<Re[2];jn++){let ki=O[rn*se+Math.max(0,jn-1)],Sh=O[rn*se+Math.min(se-1,jn+1)],Vo=O[Math.max(0,rn-1)*se+jn],Ia=O[Math.min(_e-1,rn+1)*se+jn],La=-(Sh-ki)/2*ce,Na=(Ia-Vo)/2*ce,hi=Math.hypot(La,Na,1),rr=(rn*se+jn)*4;Se[rr]=(La/hi*.5+.5)*255,Se[rr+1]=(Na/hi*.5+.5)*255,Se[rr+2]=(1/hi*.5+.5)*255,Se[rr+3]=255}fe.forEach(Re=>At.putImageData(le,0,0,Re[0],Re[1],Re[2]-Re[0],Re[3]-Re[1]));let We=he.getContext("2d"),Ln=g.mi||(g.mi=We.createImageData(se,_e)),Nn=Ln.data;for(let Re of c)for(let rn=Re[1];rn<Re[3];rn++)for(let jn=Re[0];jn<Re[2];jn++){let ki=rn*se+jn;Nn[4*ki]=Nn[4*ki+1]=Nn[4*ki+2]=F[ki],Nn[4*ki+3]=255}c.forEach(Re=>We.putImageData(Ln,0,0,Re[0],Re[1],Re[2]-Re[0],Re[3]-Re[1]))}}function Wt(o){let c=!o||!o.hGrid||o.hGrid.length!==me.length||!o.EF,g=new Float32Array((Vt+1)*(It+1)),M=ge+3,b=z.w,w=z.h,P=!c&&o.EF.a&&o.EF.a.length===z.a.length;if(!c)for(let V=0;V<It;V++)for(let $=0;$<Vt;$++){let Q=V*Vt+$,H=Math.abs(me[Q]-o.hGrid[Q])>.12?1:0;if(!H)if(!P)H=1;else{let ht=(Math.round(V/(It-1)*(w-1))*b+Math.round($/(Vt-1)*(b-1)))*M;for(let bt=0;bt<M;bt++)if(Math.abs(z.a[ht+bt]-o.EF.a[ht+bt])>.02){H=1;break}}g[(V+1)*(Vt+1)+$+1]=H+g[V*(Vt+1)+$+1]+g[(V+1)*(Vt+1)+$]-g[V*(Vt+1)+$]}let O=(V,$,Q,H)=>g[(H+1)*(Vt+1)+Q+1]-g[$*(Vt+1)+Q+1]-g[(H+1)*(Vt+1)+V]+g[$*(Vt+1)+V],F=48,L=26,N=[],Y=V=>Math.max(0,Math.min(Vt-1,Math.floor(V/a*(Vt-1)))),W=V=>Math.max(0,Math.min(It-1,Math.floor(V/l*(It-1))));for(let V=0;V<_e;V+=F)for(let $=0;$<se;$+=F){let Q=$/(se-1)*a-L,H=Math.min(se,$+F)/(se-1)*a+L,ht=V/(_e-1)*l-L,bt=Math.min(_e,V+F)/(_e-1)*l+L;if(!c&&O(Y(Q),W(ht),Math.min(Vt-1,Y(H)+1),Math.min(It-1,W(bt)+1))<=0)continue;let Xt=[Math.max(0,$-2),Math.max(0,V-2),Math.min(se,$+F+2),Math.min(_e,V+F+2)];Xt.k=$+","+V,Xt.x=($+F/2)/(se-1)*a,Xt.y=(V+F/2)/(_e-1)*l,N.push(Xt)}return N}let pt=null,gt={};if(Lt?pt=Wt(t.__prev):jt.tcv||Nt(null),Lt||(jt.tcv=Ye,re&&(jt.ncv=re,jt.mcv=he)),t.__ground)return cn||jc.delete(ye),{hGrid:me,tcv:Ye,ncv:re,mcv:he,EF:z,tiles:pt||[],paintTiles:o=>Nt(null,o,gt)};function zt(){if(!p)return;if(jt.placed){T.style.display="";return}let o=a/p.k,c=Math.max(1,Math.min(18,Math.round(Math.log2(se*1.3/o)))),g,M,b,w,P=()=>{let W=2**c;g=Math.floor(p.X0*W/256),M=Math.floor((p.X0+o)*W/256),b=Math.floor(p.Y0*W/256),w=Math.floor((p.Y0+l/p.k)*W/256)};for(P();(M-g+1)*(w-b+1)>64&&c>1;)c--,P();let O=2**c,F=se/(o*O),L=_e/(l/p.k*O),N=(W,V)=>new Promise($=>{let Q=document.createElement("canvas");Q.width=se,Q.height=_e;let H=Q.getContext("2d");V&&(H.fillStyle="#c9c4b8",H.fillRect(0,0,se,_e));let ht=(M-g+1)*(w-b+1),bt=0,Xt=()=>{--ht===0&&$(bt?Q:null)};setTimeout(()=>{ht=1,Xt()},2e4);for(let j=g;j<=M;j++)for(let mt=b;mt<=w;mt++){let ft=new Image;ft.crossOrigin="anonymous",ft.onload=()=>{try{H.drawImage(ft,(j*256-p.X0*O)*F,(mt*256-p.Y0*O)*L,256*F+1,256*L+1),bt++}catch{}Xt()},ft.onerror=Xt,ft.src=W.replace("{z}",c).replace("{y}",mt).replace("{x}",j)}}),Y="https://server.arcgisonline.com/ArcGIS/rest/services/";Promise.all([N(Y+"World_Imagery/MapServer/tile/{z}/{y}/{x}",1),N(Y+"Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}"),N(Y+"Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}")]).then(([W,V,$])=>{if(!wr)return;let Q=null;try{Q=W&&W.getContext("2d").getImageData(0,0,se,_e)}catch{Q=null}Q&&Nt(Q);let H=Ye.getContext("2d");(t.plain||window.gsmNoRef?[]:[V,$]).forEach(ht=>{if(ht)try{H.drawImage(ht,0,0)}catch{}}),(t.plain?[]:p.areas||[]).forEach(ht=>{if(!ht.pts||ht.pts.length<3)return;H.beginPath(),ht.pts.forEach((Xt,j)=>H[j?"lineTo":"moveTo"](Xt[0]/a*se,Xt[1]/l*_e)),H.closePath();let bt=ht.e==null?[255,255,255]:$e[ht.e];H.fillStyle=`rgba(${bt.map(Xt=>Xt|0).join(",")},0.5)`,H.fill(),H.lineJoin="round",H.lineWidth=10,H.strokeStyle="rgba(255,255,255,0.9)",H.stroke(),H.lineWidth=5,H.strokeStyle=`rgb(${bt.map(Xt=>Xt*.7|0).join(",")})`,H.stroke()}),Q&&(jt.placed=1,T.style.display=""),Ke.needsUpdate=!0,Ue=!0})}let B=new Yc({antialias:!0,preserveDrawingBuffer:!0});B.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),B.shadowMap.enabled=!0,B.shadowMap.type=p?dr:ic,B.outputColorSpace=ln,B.toneMapping=mo,B.toneMappingExposure=1.3,d.insertBefore(B.domElement,y),_.remove();let nt=new ta;nt.background=new be("#ffffff");let K=new Gn(30,1.6,1,5e3),_t=new Kc(K,B.domElement);_t.enableDamping=!0,_t.maxPolarAngle=Math.PI*.47,_t.minDistance=120,_t.maxDistance=1400,nt.add(p?new ia(16777215,10130308,1):new ia(14871541,9403494,.85));let Rt=new sa(p?16774890:16773340,3.3);p?Rt.position.set(-260,260,-160):Rt.position.set(-290,215,-175),Rt.castShadow=!0,Rt.shadow.mapSize.set(p?2048:4096,p?2048:4096),Rt.shadow.bias=-6e-4,Rt.shadow.normalBias=.6,Object.assign(Rt.shadow.camera,{left:-260,right:260,top:200,bottom:-200,near:10,far:900}),nt.add(Rt);let Ot=new sa(16777215,.9);if(Ot.position.set(120,90,400),nt.add(Ot),!p){let o=new ta,c=new ds(10,32,16),g=new xi({side:An,vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec3 d; void main(){ float y = normalize(d).y; vec3 c = y > 0.0 ? mix(vec3(0.95, 0.93, 0.88), vec3(0.55, 0.68, 0.88), pow(y, 0.6)) : mix(vec3(0.62, 0.52, 0.42), vec3(0.32, 0.27, 0.22), -y); gl_FragColor = vec4(c * 1.4, 1.0); }"});o.add(new oe(c,g));let M=new fa(B);nt.environment=M.fromScene(o,.02).texture,nt.environmentIntensity=.3,M.dispose()}let ne={n:{value:1e5},f:{value:2e5}},we=!1,Ct=()=>{if(!p&&we)ne.n.value=1e5,ne.f.value=2e5;else if(!p){let o=K.position.distanceTo(_t.target);ne.n.value=o*.9,ne.f.value=o*1.5}B.render(nt,K)},Pt=o=>o-a/2,qt=o=>o-l/2,Dt=new us(a,l,Vt-1,It-1);Dt.rotateX(-Math.PI/2);let Oe=Dt.attributes.position;for(let o=0;o<Vt*It;o++)Oe.setY(o,me[o]);Dt.computeVertexNormals();let Ke=new ri(Ye);Ke.colorSpace=ln,Ke.anisotropy=8;let en=new Ge({map:Ke,roughness:.95});if(re){let o=new ri(re);o.anisotropy=8,en.normalMap=o,en.normalScale.set(1,1)}if(he){let o=new ri(he);en.userData.mt=o,en.onBeforeCompile=c=>{c.uniforms.rockMask={value:o},c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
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
{ float hz = clamp((length(vViewPosition) - hazeN) / max(1.0, hazeF - hazeN), 0.0, 1.0); gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.86, 0.89, 0.93), hz * 0.2); }`).replace("uniform sampler2D rockMask;","uniform sampler2D rockMask; uniform float hazeN; uniform float hazeF;"),c.uniforms.hazeN=ne.n,c.uniforms.hazeF=ne.f}}let gs=new oe(Dt,en);gs.castShadow=gs.receiveShadow=!0,gs.userData.fix=1,nt.add(gs);let Kn=null,ma=null;if(m){let o=window.gsmNoRef?null:f.ref,c=document.createElement("canvas");c.width=o?o.width:1600,c.height=o?o.height:Math.round(1600*l/a);let g=c.getContext("2d");if(o)try{g.drawImage(o,0,0)}catch{}try{let w=g.getImageData(0,0,c.width,c.height).data,P=new Uint8Array(c.width*c.height),O=0;for(let F=0;F<P.length;F++)P[F]=w[4*F+3],P[F]>60&&(O=1);O&&(Kn={A:P,w:c.width,h:c.height})}catch{}(f.areas||[]).forEach(w=>{if(!w.pts||w.pts.length<3)return;let P=c.width/a,O=c.height/l;g.beginPath(),w.pts.forEach((L,N)=>g[N?"lineTo":"moveTo"](L[0]*P,L[1]*O)),g.closePath();let F=w.e==null?[255,255,255]:$e[w.e];g.lineJoin="round",g.lineWidth=6,g.strokeStyle="rgba(255,255,255,0.9)",g.stroke(),g.lineWidth=3,g.strokeStyle=`rgb(${F.map(L=>L*.7|0).join(",")})`,g.setLineDash([10,6]),g.stroke(),g.setLineDash([])});let M=new ri(c);M.colorSpace=ln,M.anisotropy=8;let b=new oe(Dt,new Ge({map:M,transparent:!0,roughness:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));b.renderOrder=1,b.receiveShadow=!0,nt.add(b),ma=b,T.textContent="Roads and place names \xA9 Esri, HERE, Garmin, \xA9 OpenStreetMap contributors, and the GIS User Community \xB7 Powered by Esri",o&&(T.style.display="")}let ga=[],xs=(o,c)=>{if(!Kn)return 0;let g=Math.max(0,Math.min(Kn.w-1,Math.round(o/a*(Kn.w-1)))),M=Math.max(0,Math.min(Kn.h-1,Math.round(c/l*(Kn.h-1))));return Kn.A[M*Kn.w+g]/255};if(!p){let o=[],c=[],M=[];(t.routes||[]).forEach(P=>P.pts.forEach((O,F)=>{F%3===0&&M.push(O)}));for(let P=3;P<l-3;P+=2)for(let O=3;O<a-3;O+=2){let F=O+(Ze(O*7|0,P*13|0)-.5)*2,L=P+(Ze(P*11|0,O*5|0)-.5)*2,[,N,Y,W]=zn(F,L);if(Y>.03||W>.03||Kn&&Math.max(xs(F,L),xs(F+1.5,L),xs(F-1.5,L),xs(F,L+1.5),xs(F,L-1.5))>.2)continue;let V=1e9;for(let j of t.notes||[]){let mt=Math.hypot(j.x-F,j.y-L);mt<V&&(V=mt)}let $=0;if(N>.34||Math.hypot(F-t.GOAL.x,L-t.GOAL.y)<24||Math.hypot(F-t.START.x,L-t.START.y)<12||M.some(j=>Math.hypot(j[0]-F,j[1]-L)<7))continue;let Q=.8;if(Math.hypot(Ft(F+Q,L)-Ft(F-Q,L),Ft(F,L+Q)-Ft(F,L-Q))/(2*Q)>.55)continue;let ht=li(F*.035+21,L*.035-4,3),bt=Ze(F*31|0,L*17|0),Xt=Math.max(1-Ae(.04,.34,N),$);bt<Math.min(.95,Ae(.28,.58,ht)*1.05+.12)*Xt?o.push([F,L,.75+.5*Ze(L*3|0,F*9|0),Ze(F|0,L*29|0)]):bt>1-(.08+Ae(.3,.6,ht)*.16)*Xt?o.push([F,L,.4+.25*Ze(F*5|0,L*3|0),Ze(L*7|0,F|0)]):bt>1-.85*Xt*(1-.6*Ae(.55,.75,ht))&&c.push([F,L,1.5+.9*Ze(F*3|0,L*19|0),Ze(L*23|0,F*3|0)])}let b=new Mn,w=(P,O,F)=>{O.forEach((L,N)=>{F(L),b.updateMatrix(),P.setMatrixAt(N,b.matrix)}),P.instanceMatrix.needsUpdate=!0,P.castShadow=!0,P.receiveShadow=!0,nt.add(P)};if(o.forEach(P=>ga.push([P[0],P[1]])),o.length){let P=new na(1.35,4.6,7);P.translate(0,3.9,0);let O=new na(1.05,3.2,6);O.rotateY(.5),O.translate(.12,5.8,-.08);let F=new mi(.16,.24,2.2,5);F.translate(0,1.1,0);let L=new Ge({color:16777215,roughness:.85,flatShading:!0,emissive:1054475,emissiveIntensity:.35}),N=new Ge({color:5916214,roughness:.95}),Y=new zs(P,L,o.length),W=new zs(O,L,o.length),V=new zs(F,N,o.length),$=new be,Q=H=>{b.position.set(Pt(H[0]),Ft(H[0],H[1])-.2,qt(H[1])),b.rotation.set((H[3]-.5)*.08,H[3]*6.28,(H[2]-1)*.1),b.scale.set(H[2]*(.9+.2*H[3]),H[2],H[2]*(.9+.2*H[3]))};w(Y,o,Q),w(W,o,Q),w(V,o,Q),o.forEach((H,ht)=>{$.setRGB(.2+.05*H[3],.28+.06*H[3],.17+.04*H[3],ln),Y.setColorAt(ht,$),$.setRGB(.24+.05*H[3],.33+.06*H[3],.2+.04*H[3],ln),W.setColorAt(ht,$)})}if(c.length){let P=[];for(let Y=0;Y<14;Y++){let W=Y/14*6.28+Ze(Y,3)*.6,V=.25+.35*Ze(Y,7),$=1.1+.9*Ze(Y,11),Q=.09,H=Math.cos(W)*.18,ht=Math.sin(W)*.18,bt=H+Math.cos(W)*V,Xt=ht+Math.sin(W)*V,j=-Math.sin(W)*Q,mt=Math.cos(W)*Q;P.push(H-j,0,ht-mt,H+j,0,ht+mt,bt,$,Xt)}let F=new Tn;F.setAttribute("position",new Xe(P,3)),F.computeVertexNormals();let L=new zs(F,new Ge({color:16777215,roughness:1,side:Xn}),c.length),N=new be;w(L,c,Y=>{b.position.set(Pt(Y[0]),Ft(Y[0],Y[1])-.05,qt(Y[1])),b.rotation.set(0,Y[3]*6.28,0),b.scale.set(Y[2],Y[2]*(.9+.4*Y[3]),Y[2])}),c.forEach((Y,W)=>{let V=Y[3];N.setRGB(.6-.2*V,.55-.08*V,.3-.06*V,ln),L.setColorAt(W,N)}),L.castShadow=!1}}function Li(o){let c=new Tn,g=[],M=[];o.forEach(b=>{g.push(Pt(b[0]),Ft(b[0],b[1]),qt(b[1]),Pt(b[0]),xe,qt(b[1]))});for(let b=0;b<o.length-1;b++){let w=2*b;M.push(w,w+1,w+2,w+2,w+1,w+3)}return c.setAttribute("position",new Xe(g,3)),c.setIndex(M),c.computeVertexNormals(),c}let xa=new Ge({color:1907738,roughness:1,side:Xn}),_a=200,Yi={s:[],n:[],w:[],e:[]};for(let o=0;o<=_a;o++){let c=o/_a;Yi.s.push([c*a,l]),Yi.n.push([a-c*a,0]),Yi.w.push([0,c*l]),Yi.e.push([a,l-c*l])}Object.values(Yi).forEach(o=>{let c=new oe(Li(o),xa);c.receiveShadow=!0,c.userData.wall=o,nt.add(c)});{let o=1e9;Yi.s.forEach(g=>{o=Math.min(o,Ft(g[0],g[1]))});let c=o-xe;if(c>1.5){let g=document.createElement("canvas");g.width=2048,g.height=96;let M=g.getContext("2d");M.fillStyle="#d8d4cc",M.textAlign="center",M.textBaseline="middle",M.font="600 52px Helvetica, Arial, sans-serif";let b="The Bear Canyon Method by Operational Coherence";"letterSpacing"in M&&(M.letterSpacing="4px"),M.fillText(b,1024,50);let w=Math.min(2040,M.measureText(b).width+40),P=Math.min(c*.42,9),O=P*g.width/g.height*.98,F=new ri(g);F.colorSpace=ln,F.anisotropy=8;let L=new oe(new us(Math.min(O,a*.9),P),new Fn({map:F,transparent:!0,opacity:.85,depthWrite:!1}));O>a*.9&&(L.scale.y=a*.9/O),L.userData.fix=1,L.position.set(0,xe+c*.5,l/2+.25),P>=4&&nt.add(L)}if(!(c>1.5)||Math.min(c*.42,9)<4){let g=document.createElement("canvas");g.width=2048,g.height=96;let M=g.getContext("2d");M.fillStyle="#55524c",M.textAlign="center",M.textBaseline="middle",M.font="600 52px Helvetica, Arial, sans-serif","letterSpacing"in M&&(M.letterSpacing="4px"),M.fillText("The Bear Canyon Method by Operational Coherence",1024,50);let b=new ri(g);b.colorSpace=ln,b.anisotropy=8;let w=7,P=Math.min(w*g.width/g.height*.98,a*.9),O=new Fn({map:b,transparent:!0,opacity:.85,depthWrite:!1}),F=new oe(new us(P,w*P/(w*g.width/g.height*.98)),O);F.rotation.x=-Math.PI/2,F.userData.fix=1,F.position.set(0,xe+.05,l/2+8),nt.add(F)}}let Ni=new oe(new Ri(a+30,4,l+30),new Ge({color:15658732,roughness:.9}));Ni.position.y=xe-2,Ni.receiveShadow=!0,Ni.userData.fix=1,nt.add(Ni);let ya=t.notes.map(o=>[o.x,o.y]).concat([[t.GOAL.x,t.GOAL.y],[t.START.x,t.START.y]]),Ao=[0,Math.PI,.35,Math.PI-.35,-.35,Math.PI+.35,.8,Math.PI-.8,-.8,Math.PI+.8,Math.PI/2,-Math.PI/2];function _s(o,c){let M=(w,P)=>w>=3&&w<=a-3&&P>=3&&P<=l-3&&ya.every(O=>Math.hypot(O[0]-w,O[1]-P)>=15),b=[o,c];if(!M(o,c))t:for(let w=4;w<=40;w+=4)for(let P of Ao){let O=o+Math.cos(P)*w,F=c+Math.sin(P)*w;if(M(O,F)){b=[O,F];break t}}return ya.push(b),b}let Ro=(t.qpos||[]).map(o=>{if(!o)return o;let c=_s(o.x,o.y);return Object.assign({},o,{x:c[0],y:c[1]})}),yi=(t.read||[]).map(o=>o.at?_s(o.at[0],o.at[1]):o.at),Di=[],vi=new Ge({color:1118481,roughness:.6});function Cn(o,c,g,M,b,w,P,O,F){let L=document.createElement("div");L.className="lb "+c+(F?" hit":""),L.textContent=o,y.appendChild(L);let N={el:L,v:new G(Pt(g),Ft(g,M)+b,qt(M)),pri:w,ax:P||0,ay:O||0,info:F};return Di.push(N),F&&(L.addEventListener("mouseenter",Y=>{kt||Te(N,Y)}),L.addEventListener("mouseleave",()=>{kt||Be()}),L.addEventListener("click",Y=>{Y.stopPropagation(),kt=kt===N?null:N,kt?Te(N,Y):Be()})),N}let _r=[],Co=new ea({color:2236962,transparent:!0,opacity:.55}),E=t.clusters||null,Z={},ot=[];E&&E.list.forEach((o,c)=>o.ks.forEach(g=>{Z[g]=c}));let it={},rt=[];E&&(t.read||[]).forEach((o,c)=>((o.text||"")+" "+(o.title||"")+" "+(o.cap||"")).replace(new RegExp("\\b"+(t.np||"N")+"(\\d+)\\b","g"),(g,M)=>((it[+M]=it[+M]||{})[c]=1,g)));function Ht(o){rt.forEach(c=>{c.hid=!(o!=null&&c.rds[o]),c.hid&&(c.el.style.display="none")}),Ue=!0}let $t=!!t.card;t.notes.forEach(o=>{if($t)return;let c=Ft(o.x,o.y);if(E){let O=Z[o.k],F=O!=null,L=o.e==null?16777215:new be(`rgb(${t.emo[o.e][1].join(",")})`),N=new Ge({color:L,roughness:.5,transparent:!0,opacity:F?1:.5}),Y=new oe(new ds(F?2.4:1.5,14,10),N);Y.position.set(Pt(o.x),c+(F?7:4.5),qt(o.y)),F&&(Y.castShadow=!0),nt.add(Y);let W=new Fn({color:16777215,side:An,transparent:!0,opacity:F?1:.5}),V=new oe(new ds(F?3.1:1.9,14,10),W);V.position.copy(Y.position),nt.add(V);let $=null;F&&($=new oe(new mi(.3,.3,7,6),vi),$.position.set(Pt(o.x),c+3.5,qt(o.y)),nt.add($)),ot.push({ci:F?O:-1,m:N,rm:W,st:$,base:F?1:.5});let Q={el:document.createElement("div")};it[o.k]&&(Q=Cn((t.np||"N")+o.k,"nl",o.x,o.y,F?7:4.5,1,6,-8,{head:(t.np||"N")+o.k+" \xB7 "+(o.e==null?"no emotion marked":t.emo[o.e][0].toUpperCase())+(o.q?" \xB7 Q."+o.q:""),body:o.t||""}),Q.head=Y.position,Q.isN=1,Q.rds=it[o.k],Q.hid=!0,Q.el.style.display="none",rt.push(Q)),_r.push({q:o.q,st:V,hd:Y,lo:Q,sp:null}),$&&_r.push({q:o.q,st:$,hd:Y,lo:{el:document.createElement("div")},sp:null});return}let g=new oe(new mi(.4,.4,10,6),vi);g.position.set(Pt(o.x),c+5,qt(o.y)),g.castShadow=!0,nt.add(g);let M=!String(o.t||"").trim(),b=new oe(new ds(M?2.2:2.8,18,12),new Ge({color:o.e==null?16777215:new be(`rgb(${t.emo[o.e][1].join(",")})`),roughness:.5}));b.position.set(Pt(o.x),c+11,qt(o.y)),b.castShadow=!0,nt.add(b);let w=M?Cn("","nl nw",o.x,o.y,11,0,6,-8,{head:(t.np||"N")+o.k+" \xB7 "+(o.e==null?"no emotion marked":t.emo[o.e][0].toUpperCase())+(o.q?" \xB7 Q."+o.q:""),body:"No words on this note."}):Cn((t.np||"N")+o.k,"nl",o.x,o.y,11,1,6,-8,{head:(t.np||"N")+o.k+" \xB7 "+(o.e==null?"no emotion marked":t.emo[o.e][0].toUpperCase())+(o.q?" \xB7 Q."+o.q:""),body:o.t||""});M&&(w.hid=!0);let P=null;if(t.spokes&&o.q){let O=Ro.find(F=>F&&F.q===o.q);if(O){let F=[];for(let L=0;L<=24;L++){let N=L/24,Y=O.x+(o.x-O.x)*N,W=O.y+(o.y-O.y)*N;F.push(new G(Pt(Y),Ft(Y,W)+1.4,qt(W)))}P=new no(new Tn().setFromPoints(F),Co),nt.add(P)}}w.head=b.position,w.isN=1,_r.push({q:o.q,st:g,hd:b,lo:w,sp:P})});let Bt=[];Ro.forEach(o=>{if(!o||$t)return;let c=Ft(o.x,o.y),g=new oe(new mi(.55,.55,18,6),vi);g.position.set(Pt(o.x),c+9,qt(o.y)),g.castShadow=!0,nt.add(g);let M=new oe(new Ri(7,4.2,.6),vi);M.position.set(Pt(o.x)+3.2,c+16.4,qt(o.y)),M.castShadow=!0,nt.add(M),Bt.push(g,M),Cn("Q."+o.q,"ql",o.x,o.y,16.4,2,-4,-10,{head:"Q."+o.q+(o.title?" \xB7 "+o.title:""),body:o.ans||"No answer written yet.",sm:o.n?"Placed at the middle of its "+o.n+" note"+(o.n>1?"s":"")+".":"No notes yet; placed on the line between present and goal."})});{let o=t.START,c=Ft(o.x,o.y),g=new oe(new mi(.6,.6,22,6),vi);g.position.set(Pt(o.x),c+11,qt(o.y)),g.castShadow=!0,nt.add(g);let M=new oe(new Ri(.5,7,11),new Ge({color:3054405,roughness:.55}));M.position.set(Pt(o.x),c+18.5,qt(o.y)+5.5),M.castShadow=!0,nt.add(M),Cn("START","pl",o.x,o.y,24,3,-30,-24,f?{head:"START",body:"The note farthest from the goal. The ways run from here to the goal."}:{head:"START",body:"Where things stand now. The landscape runs from here toward the goal."})}let Zt=(o,c,g)=>{let M=[];for(let b=0;b<=64;b++){let w=b/64*Math.PI*2,P=o+Math.cos(w)*g,O=c+Math.sin(w)*g;M.push(new G(Pt(P),Ft(P,O)+.5,qt(O)))}return M},ae=[];[22,14,6].forEach(o=>{let c=Zt(t.GOAL.x,t.GOAL.y,o);for(let g=0;g<64;g+=o>10?2:4)ae.push(c[g])}),[22,14,6].forEach(o=>{let c=new ai(Zt(t.GOAL.x,t.GOAL.y,o),!0);nt.add(new oe(new Vi(c,80,1,6,!0),new Ge({color:16777215}))),nt.add(new oe(new Vi(c,80,.5,6,!0),vi))});{let o=t.GOAL,c=Ft(o.x,o.y),g=new oe(new mi(.6,.6,16,6),vi);g.position.set(Pt(o.x),c+8,qt(o.y)),nt.add(g),g.scale.y=1.5,g.position.y=c+12;let M=document.createElement("canvas");M.width=96,M.height=64;{let P=M.getContext("2d");for(let O=0;O<6;O++)for(let F=0;F<4;F++)P.fillStyle=(O+F)%2?"#111111":"#ffffff",P.fillRect(O*16,F*16,16,16)}let b=new ri(M);b.colorSpace=ln,b.magFilter=xn;let w=new oe(new Ri(.5,8,12),new Ge({map:b,roughness:.6}));w.position.set(Pt(o.x),c+20,qt(o.y)+6),w.castShadow=!0,nt.add(w),Cn("GOAL","pl",o.x,o.y,25,3,-22,-22,{head:"GOAL",body:t.goalText||"No goal written yet."})}if(!f){let o=-1e9;for(let w=0;w<=60;w++)o=Math.max(o,Ft(0,w/60*20));let c=Cn("\u2191 HELP","side",0,2,0,4,-104,-10);c.rt=1,c.v.set(Pt(-6),o+4,qt(2));let g=Cn("\u2193 HINDER","side hd",0,l-2,0,4,-128,-10);g.rt=1,g.v.set(Pt(-6),(Ft(0,l-2)+xe)/2,qt(l)),Cn("\u2190 PRESENT","side ax",0,l,0,4,0,10).v.set(Pt(0),xe,qt(l)+4);let b=Cn("FUTURE \u2192","side ax",a,l,0,4,-120,10);b.rt=1,b.v.set(Pt(a),xe,qt(l)+4)}let ue=(t.read||[]).map((o,c)=>{let g=Cn(String(c+1),"rdm",yi[c][0],yi[c][1],21,5,-11,-11,{head:c+1+" \xB7 "+(o.title||""),body:o.text||"",rd:c}),M=Ft(yi[c][0],yi[c][1]),b=new oe(new mi(.35,.35,20,6),vi);b.position.set(Pt(yi[c][0]),M+10,qt(yi[c][1])),b.castShadow=!0,nt.add(b);let w=new oe(new ds(2.6,16,12),vi);w.position.set(Pt(yi[c][0]),M+21,qt(yi[c][1])),w.castShadow=!0,nt.add(w);let P=new oe(new ur(2.7,.35,6,24),new Ge({color:16777215}));return P.position.copy(w.position),nt.add(P),Bt.push(b,w,P),g.rim=P,g.head=w.position,g}),de=document.createElement("div");de.className="tip",d.appendChild(de);let kt=null;function Te(o,c){if(fn&&fn.paused==null)return;de.innerHTML="";let g=document.createElement("b");g.textContent=o.info.head,de.appendChild(g);let M=String(o.info.body||"");if(de.appendChild(document.createTextNode(M.length>(o.info.long?900:420)?M.slice(0,400).replace(/\s+\S*$/,"")+"\u2026":M)),o.info.sm){let O=document.createElement("div");O.className="sm",O.textContent=o.info.sm,de.appendChild(O)}Ue=!0,de.style.display="block";let b=d.getBoundingClientRect(),w=(c?c.clientX:b.left)-b.left,P=(c?c.clientY:b.top)-b.top;de.style.left=Math.max(4+(parseFloat(y.style.left)||0),Math.min(b.width-de.offsetWidth-4,w+12))+"px",de.style.top=Math.max(4,P-10-de.offsetHeight)+"px",ue.forEach((O,F)=>O.el.classList.toggle("on",F===o.info.rd)),rt.length&&Ht(o.info.rd),t.onHL&&t.onHL(o.info.rd==null?null:o.info.rd),o.info.way&&Ji(o.info.way)}function Be(){Ue=!0,kt||Ji(null),de.style.display="none",ue.forEach(o=>o.el.classList.remove("on")),rt.length&&Ht(null),t.onHL&&t.onHL(null)}function Ve(o){let c=B.domElement.getBoundingClientRect(),g=o.clientX-c.left,M=o.clientY-c.top,b=null,w=20;return Di.forEach(P=>{if(!P.info||P.sx==null||P.off)return;let O=Math.hypot(P.sx-g,P.sy-M);O<w&&(w=O,b=P)}),b}let ze=o=>{kt&&!d.contains(o.target)&&(kt=null,Ji(null),Be())};document.addEventListener("click",ze,!0);let dn=null;B.domElement.addEventListener("pointermove",o=>{if(o.buttons||kt)return;let c=Ve(o);if(c){Te(c,o);return}let g=ju(o);if(Ji(g),g){let M=t.routes.find(b=>b.key===g);Te({info:{head:g+" \xB7 "+M.name,body:M.text||""}},o)}else de.style.display!=="none"&&Be()}),B.domElement.addEventListener("pointerdown",o=>{dn=[o.clientX,o.clientY]}),B.domElement.addEventListener("pointerup",o=>{if(!dn||Math.hypot(o.clientX-dn[0],o.clientY-dn[1])>5)return;let c=Ve(o);if(c){kt=c,Te(c,o);return}let g=ju(o);if(g){let M=t.routes.find(b=>b.key===g);kt={info:{head:g+" \xB7 "+M.name,body:M.text||""}},Ji(g),Te(kt,o)}else{let M=t.onGround&&Gp(o),b=M&&t.onGround(M[0],M[1]);b?(kt={info:b},Ji(null),Te(kt,o)):(kt=null,Ji(null),Be())}}),B.domElement.addEventListener("pointerleave",()=>{kt||(Ji(null),de.style.display!=="none"&&Be())});let Kt={A:"#111111",B:"#f4f4f4",C:"#e0007a"},Qe={},De=[];function yn(o,c,g,M,b,w,P){b=b||0,w=w??1,M=M||Math.max(60,Math.min(1400,Math.ceil(o.getLength()*(w-b)/.7)));let O=[],F=[],L=[];for(let W=0;W<=M;W++)O.push(o.getPointAt(b+(w-b)*W/M));let N=(W,V)=>Ft(W+a/2,V+l/2);for(let W=0;W<=M;W++){let V=O[Math.max(0,W-1)],$=O[Math.min(M,W+1)],Q=$.x-V.x,H=$.z-V.z,ht=Math.hypot(Q,H)||1,bt=-H/ht,Xt=Q/ht,j=P?c*(1-W/M):c,mt=N(O[W].x,O[W].z);for(let ft of[-1,1]){let vt=O[W].x+bt*j/2*ft,St=O[W].z+Xt*j/2*ft;F.push(vt,Math.max(N(vt,St),mt,N((vt+O[W].x)/2,(St+O[W].z)/2))+g,St)}}for(let W=0;W<M;W++){let V=2*W;L.push(V,V+1,V+2,V+1,V+3,V+2)}let Y=new Tn;return Y.setAttribute("position",new Xe(F,3)),Y.setIndex(L),Y.computeVertexNormals(),Y}let qe=(o,c)=>(o.side=Xn,o.transparent=!0,o.depthWrite=!1,o.polygonOffset=!0,o.polygonOffsetFactor=-c,o.polygonOffsetUnits=-c*2,o),Js=[];E&&E.list.forEach((o,c)=>{let g=t.notes.filter(H=>Z[H.k]===c);if(!g.length)return;let M=g.reduce((H,ht)=>H+ht.x,0)/g.length,b=g.reduce((H,ht)=>H+ht.y,0)/g.length,w=Math.max(8,Math.min(60,Math.max(...g.map(H=>Math.abs(H.x-M)))+6)),P=Math.max(8,Math.min(45,Math.max(...g.map(H=>Math.abs(H.y-b)))+6)),O=[];for(let H=0;H<72;H++){let ht=H/72*Math.PI*2,bt=Math.max(1,Math.min(a-1,M+Math.cos(ht)*w)),Xt=Math.max(1,Math.min(l-1,b+Math.sin(ht)*P));O.push(new G(Pt(bt),Ft(bt,Xt),qt(Xt)))}let F=new ai(O,!0),L=new be(`rgb(${t.emo[o.e][1].join(",")})`),N=qe(new Ge({color:L,roughness:.8,opacity:1}),5),Y=qe(new Ge({color:16777215,roughness:.9,opacity:.85}),4),W=Math.max(14,Math.round(F.getLength()/7));for(let H=0;H<W;H++){let ht=H/W,bt=(H+.55)/W,Xt=new oe(yn(F,3.4,3.2,12,ht,bt),Y);Xt.renderOrder=4,nt.add(Xt);let j=new oe(yn(F,2,3.4,12,ht,bt),N);j.renderOrder=5,nt.add(j)}let V=Math.max(2,b-P),$=Cn("","clt",M,V,3,4,0,-30,{head:o.head,body:o.body,long:1});$.cen=1,$.el.textContent="";let Q=document.createElement("i");Q.textContent=String(o.k),Q.style.background=`rgb(${t.emo[o.e][1].join(",")})`,Q.style.color=o.ink||"#fff",$.el.appendChild(Q),$.el.appendChild(document.createTextNode(o.tag)),$.el.addEventListener("click",()=>{t.onCluster&&t.onCluster(o.k)}),Js.push({k:o.k,mat:N,wm:Y,tg:$})});function Ui(o){let c=E?E.list.findIndex(g=>g.k===o):-1;Js.forEach((g,M)=>{let b=c<0||E.list[c]&&E.list[c].k===g.k;g.mat.opacity=b?1:.25,g.wm.opacity=b?.85:.2,g.tg.el.style.opacity=b?"":"0.3"}),ot.forEach(g=>{let M=c<0?g.base:g.ci===c?1:g.ci<0?.15:.22;g.m.opacity=M,g.rm.opacity=M,g.st&&(g.st.visible=c<0||g.ci===c)}),Ue=!0}let Zi=(t.routes||[]).length,Le=[],pn=(o,c,g)=>{let M=1e9;return(t.routes||[]).forEach((b,w)=>{if(w!==g)for(let P=0;P<b.pts.length;P+=2)M=Math.min(M,Math.hypot(b.pts[P][0]-o,b.pts[P][1]-c))}),M};(t.routes||[]).forEach((o,c)=>{let g=(c-(Zi-1)/2)*2.6,M=o.pts.map((ft,vt,St)=>{let Ut=St[Math.max(0,vt-2)],Gt=St[Math.min(St.length-1,vt+2)],At=Gt[0]-Ut[0],le=Gt[1]-Ut[1],Se=Math.hypot(At,le)||1;return pn(ft[0],ft[1],c)<4?[ft[0]-le/Se*g,ft[1]+At/Se*g]:ft}),b=M.filter((ft,vt)=>vt%2===0||vt===M.length-1).map(ft=>new G(Pt(ft[0]),Ft(ft[0],ft[1])+1.6+c*.4,qt(ft[1])));if(b.length<2)return;let w=new ai(b),P=new Ge({color:Kt[o.key]||"#111",roughness:.45,emissive:o.key==="B"?"#ffffff":"#000000",emissiveIntensity:o.key==="B"?.35:0,transparent:!0});P.roughness=.8,qe(P,4+c);let O=new oe(yn(w,3.4,1.1+c*.2),P);O.receiveShadow=!0,O.renderOrder=3+c*2,nt.add(O);let F=new oe(yn(w,4.6,.9+c*.2),qe(new Ge({color:o.key==="B"?"#222":"#f3efe6",roughness:.9,transparent:!0,opacity:.8}),3+c));F.receiveShadow=!0,F.renderOrder=2+c*2,nt.add(F);let L=new oe(new Vi(w,200,5,6),new Fn({transparent:!0,opacity:0,depthWrite:!1}));L.userData.key=o.key,nt.add(L),De.push(L);let N={head:o.key+" \xB7 "+o.name,body:o.text||"",way:o.key},Y=Math.floor(M.length/2),W=-1;for(let ft=.2;ft<=.8;ft+=.04){let vt=Math.floor(M.length*ft),St=M[vt],Ut=Math.min(pn(St[0],St[1],c),40)+Math.min(40,...Le.map(Gt=>Math.hypot(Gt[0]-St[0],Gt[1]-St[1])),40)-Math.abs(ft-.5)*10;Ut>W&&(W=Ut,Y=vt)}Le.push(M[Y]);let V=[M[Y]].map(ft=>{let vt=Cn(o.key,"wl",ft[0],ft[1],5,6,-13,-13,N);return vt.el.style.background=Kt[o.key],vt.el.style.color=o.key==="B"?"#111":"#fff",vt.el.style.borderColor=o.key==="B"?"#111":"#fff",vt}),$=qe(new Fn({color:o.key==="B"?"#222222":"#ffffff",transparent:!0,opacity:.95}),3+c),Q=[],H=w.getLength(),ht=Math.max(2,Math.min(14,Math.round(H/42))),bt=new G(0,1,0),Xt=new G(Pt(M[Y][0]),0,qt(M[Y][1]));for(let ft=0;ft<ht;ft++){let vt=(ft+.5)/ht,St=w.getPointAt(vt),Ut=w.getTangentAt(vt).normalize();if(Math.hypot(St.x-Xt.x,St.z-Xt.z)<9)continue;let Gt=11/H,At=Math.max(0,vt-Gt*.4),le=Math.min(1,vt+Gt*.6),Se=new oe(yn(w,9,1.5+c*.2,16,At,le,!0),P);Se.renderOrder=4+c*2,nt.add(Se),Q.push(Se);let ce=new oe(yn(w,12.5,1.5+c*.2,16,Math.max(0,At-Gt*.12),Math.min(1,le+Gt*.12),!0),$);ce.renderOrder=3+c*2,nt.add(ce),Q.push(ce)}let j=[],mt=null;($t&&(o.stops||[]).length>14?[]:(o.stops||[]).slice(1,-1)).forEach(ft=>{if(mt&&Math.hypot(ft[0]-mt[0],ft[1]-mt[1])<3)return;mt=ft;let vt=0,St=1e9;M.forEach((Gt,At)=>{let le=Math.hypot(Gt[0]-ft[0],Gt[1]-ft[1]);le<St&&(St=le,vt=At)});let Ut=Cn(String(j.length+1),"wn",M[vt][0],M[vt][1],4,7,-9,-9,null);Ut.el.style.background=Kt[o.key],Ut.el.style.color=o.key==="B"?"#111":"#fff",Ut.el.style.borderColor=o.key==="B"?"#111":"#fff",Ut.hid=o.key!=="A",j.push(Ut)}),Qe[o.key]={tube:O,edge:F,badges:V,mat:P,arrows:Q,shell:$,nums:j,rp:M,ri:c,stops:o.stops||null,name:o.name}});let Pn=new ni;nt.add(Pn);let je="",mn=new Ge({color:3809036,roughness:.5,emissive:2757125,emissiveIntensity:.4}),Mi=new Ge({color:16777215,roughness:.8});function Po(o){let c=(o||[]).map(g=>g.w).join("|");if(c!==je){for(je=c;Pn.children.length;)Pn.children.pop().geometry.dispose();(o||[]).forEach(g=>(g.lines||[]).forEach(M=>{if(!M||M.length<2)return;let b=M.map(O=>new G(Pt(O[0]),Ft(O[0],O[1])+1.2,qt(O[1]))),w=new ai(b),P=Math.max(24,b.length*3);Pn.add(new oe(new Vi(w,P,1.05,6),Mi)),Pn.add(new oe(new Vi(w,P,.9,6),mn))})),Ue=!0}}let Io=new ni;nt.add(Io);let th=0;function Hp(o){for(;Io.children.length;){let c=Io.children.pop();c.geometry.dispose(),c.material.dispose()}if(th=0,o&&o.pts&&o.pts.length>1){let c=o.pts,g=!!o.ask;for(let M=1;M<c.length;M++){let b=c[M-1],w=c[M],P=Math.max(8,Math.ceil(Math.hypot(w[0]-b[0],w[1]-b[1])/3)),O=[];for(let N=0;N<=P;N++){let Y=N/P,W=b[0]+(w[0]-b[0])*Y,V=b[1]+(w[1]-b[1])*Y;O.push(new G(Pt(W),Ft(W,V)+2+Math.sin(Math.PI*Y)*4,qt(V)))}let F=new ai(O),L=g?Math.max(4,Math.round(F.getLength()/6)):1;for(let N=0;N<L;N+=g?2:1){let Y=[];for(let W=0;W<=8;W++)Y.push(F.getPoint((N+W/8)/L));Io.add(new oe(new Vi(new ai(Y),g?8:P*4,.85,6),new Ge({color:g?"#b3261e":"#111111",roughness:.5,emissive:g?"#5a0d08":"#000000",emissiveIntensity:g?.35:0})))}th++}}Ue=!0}let va=null,eh=null;function nh(){if(typeof nn<"u"&&nn)return;let o=eh||va;Object.keys(Qe).forEach(c=>{let g=Qe[c],M=!o||c===o;g.mat.opacity=M?1:.15,g.edge&&(g.edge.material.opacity=M?.9:.1),g.shell&&(g.shell.opacity=M?.95:.12),(g.nums||[]).forEach(b=>{b.hid=!(o?c===o:c==="A")}),g.badges.forEach(b=>{b.el.style.opacity=M?1:.25})}),Ue=!0}let Lo=new fo,No=new te;function ju(o){if(!De.length)return null;let c=B.domElement.getBoundingClientRect();No.set((o.clientX-c.left)/c.width*2-1,-(o.clientY-c.top)/c.height*2+1),Lo.setFromCamera(No,K);let g=Lo.intersectObjects(De,!1)[0];return g?g.object.userData.key:null}function Gp(o){let c=B.domElement.getBoundingClientRect();No.set((o.clientX-c.left)/c.width*2-1,-(o.clientY-c.top)/c.height*2+1),Lo.setFromCamera(No,K);let g=Lo.intersectObject(gs,!1)[0];return g?[g.point.x+a/2,g.point.z+l/2]:null}function Ji(o){o!==eh&&(eh=o,nh(),t.onWay&&t.onWay(o))}let Vp=o=>`rgb(${o.map(c=>c|0).join(",")})`,Wp=[[0,"the highest ground"],[1,"a ridge"],[2,"low ground"],[3,"lower ground"],[4,"the lowest ground"]];R.innerHTML="<b>LEGEND</b>"+Wp.map(([o,c])=>{let g=on.indexOf(o);return g<0?"":`<div class="r"><i style="background:${Vp($e[g])}"></i><span>${t.emo[g][0]}${p?"":": "+c}</span></div>`}).join("")+(p?'<div class="r"><i style="background:linear-gradient(#cfc8b8,#7d7566)"></i><span>The ground is the real terrain, '+Et+". Emotion shows only as color.</span></div>":m?'<div class="r"><i style="background:linear-gradient(90deg,rgb(42,157,143),rgb(233,196,106),rgb(178,34,34))"></i><span>Your landscape: the land is built from your notes\u2019 emotions, not from the real land. Each note stays where you pinned it. Roads and place names are kept so you can find your way. Choose Real land to see the ground as it is.</span></div>':"")+(p?'<div class="r"><i style="background:rgba(120,160,120,.45);border:2px solid #2a9d8f"></i><span>Shaded patches: areas you drew on the place map, in their emotion\u2019s color.</span></div><div class="r"><i style="background:#8a8577"></i><span>The hinterlands: satellite image without color. No notes are near, so there is no information here.</span></div>':'<div class="r"><i style="background:rgb(140,135,127)"></i><span>Bare rock face: two distant emotions meet with no ridge of indifference between them, so getting across is a climb. A big move takes energy either way; most moves go through indifference.</span></div><div class="r"><i style="background:linear-gradient(90deg,rgb(42,157,143),rgb(27,42,143))"></i><span>How high or deep a note\u2019s ground goes follows its own words: strong ones (\u201Cnever\u201D, \u201Cfurious\u201D, \u201Ceveryone\u201D) go further, soft ones (\u201Ca little\u201D, \u201Csome\u201D, \u201Cfor now\u201D) less. Each emotion keeps its place in the order above.</span></div><div class="r"><i style="background:rgb(116,122,74)"></i><span>The hinterlands: trees, tall grass, and soil with no color. Your questions and notes are the data set that drives this landscape; no notes are near here, so the data set says nothing about this land.</span></div>')+(t.routes&&t.routes.length?t.routes.map(o=>`<div class="r"><i style="background:${Kt[o.key]};border-color:#111;height:6px;margin-top:5px"></i><span><b style="display:inline;letter-spacing:0;font-size:12.5px">${o.key}</b> \xB7 ${o.name.replace(/[<>&]/g,"")}</span></div>`).join(""):"")+(t.spokes?'<div class="r"><i style="background:#222;height:2px;margin-top:7px"></i><span>Thin lines: from each question\u2019s flag to its notes.</span></div>':"")+((t.read||[]).length?'<div class="r"><i style="background:#111;border-radius:50%"></i><span>Numbered: what the landscape says'+(t.spokes?" (from Pattern Synthesis). Hover or tap a number to read it.":", read above the map.")+'</span></div><div class="r"><i style="background:#3a1f0c;height:6px;margin-top:5px;border:1px solid #fff;box-shadow:0 0 0 1px #bbb"></i><span>A brown line: a pattern you ticked under PATTERNS THAT RUN THROUGH IT.</span></div>':"")+($t?'<div class="r"><span>Notes and questions are left off this map: the landscape and the ways only. The green flag is '+(f?"the start":"the present")+"; the checkered flag is the goal. Walk a pathway stop by stop to see what may change along it.</span></div>":f?'<div class="r"><i style="background:#111;border-radius:50%"></i><span>Pins are notes in their emotion\u2019s color, where you placed them; black flags are questions.'+((t.notes||[]).some(o=>!String(o.t||"").trim())?" A pin with no number is a note with an emotion and no words; hover or tap it to see its number and emotion.":"")+" The green flag (START) is the note farthest from the goal; the checkered flag is the goal, at "+(f.name?f.name.replace(/[<>&]/g,""):"your location")+". North is at the back.</span></div>":'<div class="r"><i style="background:#111;border-radius:50%"></i><span>Pins are notes in their emotion\u2019s color; black flags are questions.'+((t.notes||[]).some(o=>!String(o.t||"").trim())?" A pin with no number is a note with an emotion and no words; hover or tap it to see which.":"")+" The green flag is the present; the checkered flag is the goal. \u2190 PRESENT and FUTURE \u2192 run along the front; \u2191 HELP and \u2193 HINDER run back to front.</span></div>")+(E?'<div class="r"><i style="background:#fff;border:2px dashed #111;border-radius:50%"></i><span>A dashed ring: a cluster, notes from three or more people with the same emotion about the same thing. A faint dot: a note in no cluster. Tap a tag to read it; the list is under the map.</span></div>':"")+'<div class="r"><span style="color:#666">Drag to turn, scroll or pinch to zoom. '+($t?"Hover or tap the goal or a way to read it.":"Hover or tap a note, question, the goal, a number, or a way to read it.")+"</span></div>",(t.card||t.bare)&&(R.innerHTML='<details class="grlf"><summary>Legend</summary>'+R.innerHTML.replace("<b>LEGEND</b>","")+"</details>");let Hn=document.createElement("div");Hn.className="grfs fsleg";let Oi=document.createElement("button");Oi.type="button",Oi.className="grfs fslb",Oi.textContent="Hide legend";let ih=document.createElement("div");ih.className="grfs brand",ih.innerHTML="<b>THE BEAR CANYON METHOD</b> \xB7 BY OPERATIONAL COHERENCE",Oi.onclick=o=>{o.stopPropagation();let c=!Hn.classList.contains("shut");Hn.classList.toggle("shut",c),Oi.textContent=c?"Legend":"Hide legend",ci=!1,vn()},[Hn,Oi,ih].forEach(o=>d.appendChild(o));let sh=()=>{Hn.innerHTML="";let o=R.cloneNode(!0);o.style.display="",o.querySelectorAll("details").forEach(c=>{c.open=!0}),Hn.appendChild(o)},Do=document.createElement("button"),Yn=document.createElement("button");Do.className=Yn.className="bt",Do.textContent="Reset view",Yn.textContent="Full screen";let In=document.createElement("button");In.className="bt tpb",In.textContent="Play the tour",In.dataset.st="play";let yr=document.createElement("button");yr.className="bt tpe",yr.textContent="End tour";let $s=document.createElement("button"),Ks=document.createElement("button");$s.className=Ks.className="bt tpn",$s.textContent="\u2039 Back",Ks.textContent="Next \u203A",$s.title="The stop before",Ks.title="The next stop";let Fi=document.createElement("div");Fi.className="tourbar",Fi.appendChild($s),Fi.appendChild(In),Fi.appendChild(Ks),Fi.appendChild(yr),d.appendChild(Fi);let ys=(t.intro||[]).concat(t.read||[]),Ma=(t.intro||[]).length,$i=document.createElement("div");$i.style.cssText="position:absolute;top:8px;right:8px;display:flex;gap:6px;z-index:3",[Do,Yn].forEach(o=>{o.style.position="static",$i.appendChild(o)});let Wv=$i;if($i.classList.add("rbar"),t.__tog){let o=document.createElement("div");o.className="bt rtog",o.style.position="static",o.setAttribute("role","group"),o.setAttribute("aria-label","Which land to show"),[["Real land",!1],["Your landscape",!0]].forEach(([c,g])=>{let M=document.createElement("button");M.type="button",M.textContent=c;let b=g===m;M.className=b?"on":"",M.setAttribute("aria-pressed",b?"true":"false"),M.title=g?"The land your notes build: their emotions shape it, as on a problem map. Your pins stay where you put them.":"The real ground at this place, with your notes pinned on it.",M.onclick=w=>{w.stopPropagation(),b||t.__tog(g)},o.appendChild(M)}),$i.insertBefore(o,$i.firstChild)}(t.card||ys.length<2)&&(Fi.style.display="none"),t.card&&(Yn.style.display="none"),d.appendChild($i);let vr=document.createElement("button");vr.type="button",vr.className="bt",vr.textContent="Download",vr.style.position="static",$i.insertBefore(vr,$i.firstChild);let Xp=!t.card&&ys.length>=2&&!!window.MediaRecorder&&!!HTMLCanvasElement.prototype.captureStream,Ki=document.createElement("div");Ki.className="dlm",Ki.style.display="none",Ki.innerHTML='<div class="dlh">DOWNLOAD, WITH THE LEGEND</div><button type="button" data-k="png">Picture of this view (PNG)</button>'+(Xp?'<button type="button" data-k="vid">Video of the tour</button>':""),d.appendChild(Ki);let rh=document.createElement("div");rh.className="recb",rh.textContent="\u25CF RECORDING \xB7 the video downloads when the tour ends",d.appendChild(rh),vr.onclick=o=>{o.stopPropagation(),Ki.style.display=Ki.style.display==="none"?"flex":"none"},d.addEventListener("pointerdown",o=>{o.target.closest&&o.target.closest(".dlm,.bt")||(Ki.style.display="none")}),Ki.onclick=o=>{let c=o.target.closest("button");c&&(o.stopPropagation(),Ki.style.display="none",c.dataset.k==="png"?Yp():Zp())};let ah=()=>{if(t.title)return t.title;let o=P=>{let O=P.cloneNode(!0);return O.querySelectorAll("span,button,i,a,.psum,.chev").forEach(F=>F.remove()),O.textContent.replace(/[+\u2212\u25BE\u25B8]\s*$/,"").replace(/\s+/g," ").trim()},c=i.closest&&i.closest(".secb"),g=c&&c.previousElementSibling;if(g&&/plab/.test(g.className)&&o(g))return o(g);let M=i.closest&&i.closest(".coa"),b=M&&M.querySelector(".hd b");if(b&&b.textContent.trim())return b.textContent.trim();let w=i;for(let P=0;P<30&&w;P++){let O=w.previousElementSibling;for(;O;){let F=O.matches&&O.matches(".plab,.gsec,h2,h3")?[O]:O.querySelectorAll?[].slice.call(O.querySelectorAll(".plab,h2,h3")):[],L=Y=>!(Y.style&&Y.style.display==="none")&&getComputedStyle(Y).display!=="none",N=F.filter(L)[F.filter(L).length-1];if(N){let Y=N.cloneNode(!0);Y.querySelectorAll(".psum,.chev,button").forEach(V=>V.remove());let W=Y.textContent.replace(/[+\u2212\u25BE\u25B8]\s*$/,"").replace(/\s+/g," ").trim();if(W)return W}O=O.previousElementSibling}w=w.parentElement}return"The landscape"},qp=()=>[].slice.call(R.querySelectorAll(".r")).map(o=>{let c=o.querySelector("i"),g=o.textContent.replace(/\s+/g," ").trim();if(!g||/^Drag to turn/.test(g))return null;let M=null;if(c){let b=getComputedStyle(c);M={bg:b.backgroundColor,img:b.backgroundImage,br:b.borderTopColor,bw:parseFloat(b.borderTopWidth)||0,round:parseFloat(b.borderTopLeftRadius)>4,h:Math.min(12,c.offsetHeight||12)}}return{c:M,t:g}}).filter(Boolean);function Uo(o,c,g){let M=String(c).split(/\s+/),b=[],w="";return M.forEach(P=>{let O=w?w+" "+P:P;o.measureText(O).width>g&&w?(b.push(w),w=P):w=O}),w&&b.push(w),b}function Oo(o,c,g,M){let b=18*c,w=g>760*c?2:1,P=(g-b*2-(w-1)*24*c)/w,O=qp(),F=0;o.font=`${12.5*c}px Helvetica,Arial,sans-serif`;let L=O.map(Q=>({r:Q,L:Uo(o,Q.t,P-36*c)})),N=16*c,Y=Math.ceil(L.length/w),W=[0,0];L.forEach((Q,H)=>{let ht=w===2&&H>=Y?1:0,bt=b+ht*(P+24*c),Xt=W[ht]+30*c;if(M){if(Q.r.c){let j=Q.r.c;o.save();let mt=bt,ft=Xt+2*c,vt=26*c,St=j.h*c;if(/gradient/.test(j.img)){let Ut=o.createLinearGradient(0,ft,0,ft+St);Ut.addColorStop(0,"#cfc8b8"),Ut.addColorStop(1,"#7d7566"),o.fillStyle=Ut}else o.fillStyle=j.bg&&!/rgba\(0, 0, 0, 0\)/.test(j.bg)?j.bg:"#ccc";o.beginPath(),j.round?o.arc(mt+St/2,ft+St/2,St/2,0,7):o.rect(mt,ft,vt,St),o.fill(),j.bw&&(o.lineWidth=j.bw*c,o.strokeStyle=j.br,o.stroke()),o.restore()}o.fillStyle="#333",o.textBaseline="top",o.font=`${12.5*c}px Helvetica,Arial,sans-serif`,Q.L.forEach((j,mt)=>o.fillText(j,bt+(Q.r.c?36*c:0),Xt+mt*N))}W[ht]+=Q.L.length*N+6*c}),F=Math.max(W[0],W[1])+30*c;let V=[(f?T.textContent+". ":"")+"Landscape after Vigneaux (2026) and Juarrero (2023).","The Bear Canyon Method is free to use; attribution to Operational Coherence is required. operationalcoherence.com/bcm \xB7 "+new Date().toISOString().slice(0,10)];o.font=`${11*c}px Helvetica,Arial,sans-serif`;let $=[];return V.forEach(Q=>Uo(o,Q,g-b*2).forEach(H=>$.push(H))),M&&(o.fillStyle="#222",o.font=`bold ${11*c}px Helvetica,Arial,sans-serif`,o.textBaseline="top",o.fillText("LEGEND",b,10*c),o.fillStyle="#666",o.font=`${11*c}px Helvetica,Arial,sans-serif`,$.forEach((Q,H)=>o.fillText(Q,b,F+H*15*c))),F+$.length*15*c+14*c}function Qu(o,c,g,M,b,w,P,O){let F=B.domElement;o.drawImage(F,g,M,b*c,w*c);let L=y.getBoundingClientRect();if(o.save(),o.beginPath(),o.rect(g,M,b*c,w*c),o.clip(),[].slice.call(y.children).forEach(N=>{let Y=getComputedStyle(N);if(Y.display==="none"||Y.visibility==="hidden"||+Y.opacity<.05)return;if(N.classList.contains("ldr")){let vt=/translate\(([-\d.]+)px,\s*([-\d.]+)px\)\s*rotate\(([-\d.]+)rad\)/.exec(N.style.transform||"");if(!vt)return;let St=+vt[1],Ut=+vt[2],Gt=+vt[3],At=parseFloat(N.style.width)||0;o.strokeStyle="rgba(255,255,255,.7)",o.lineWidth=3*c,o.beginPath(),o.moveTo(g+St*c,M+Ut*c),o.lineTo(g+(St+Math.cos(Gt)*At)*c,M+(Ut+Math.sin(Gt)*At)*c),o.stroke(),o.strokeStyle="rgba(20,20,20,.8)",o.lineWidth=1*c,o.stroke();return}let W=N.getBoundingClientRect();if(!W.width)return;let V=g+(W.left-L.left)*c,$=M+(W.top-L.top)*c,Q=W.width*c,H=W.height*c,ht=N.textContent.trim();if(!ht)return;let bt=/opacity\(([\d.]+)\)/.exec(N.style.filter||"");o.globalAlpha=(+Y.opacity||1)*(bt?+bt[1]:1);let Xt=Y.backgroundColor,j=Xt&&!/rgba\(0, 0, 0, 0\)|transparent/.test(Xt),mt=Math.min(H/2,(parseFloat(Y.borderTopLeftRadius)||0)*c);if(j){o.fillStyle=Xt,o.beginPath(),o.roundRect?o.roundRect(V,$,Q,H,mt):o.rect(V,$,Q,H),o.fill();let vt=parseFloat(Y.borderTopWidth)||0;vt&&(o.lineWidth=vt*c,o.strokeStyle=Y.borderTopColor,o.stroke())}o.font=`${Y.fontWeight} ${parseFloat(Y.fontSize)*c}px ${Y.fontFamily}`,o.textBaseline="middle",o.textAlign="center";let ft=parseFloat(Y.letterSpacing)||0;try{o.letterSpacing=ft*c+"px"}catch{}j||(o.strokeStyle="rgba(255,255,255,.95)",o.lineWidth=3.5*c,o.lineJoin="round",o.strokeText(ht,V+Q/2,$+H/2+.5*c)),o.fillStyle=Y.color,o.fillText(ht,V+Q/2,$+H/2+.5*c);try{o.letterSpacing="0px"}catch{}o.textAlign="left",o.globalAlpha=1}),P&&Qt.style.display==="block"){let N=(Qt.querySelector(".tt")||{}).textContent||"",Y=(Qt.querySelector(".tx")||{}).textContent||"",W=Math.min(620,b*.62)*c,V=14*c;o.font=`bold ${17*c}px Helvetica,Arial,sans-serif`;let $=N?Uo(o,N,W-V*2):[];o.font=`${15*c}px Helvetica,Arial,sans-serif`;let Q=Y?Uo(o,Y,W-V*2):[],H=V*2+$.length*22*c+Q.length*20*c+($.length&&Q.length?6*c:0),ht=g+12*c,bt=M+14*c;o.fillStyle="rgba(255,255,255,.96)",o.fillRect(ht,bt,W,H),o.strokeStyle="#222",o.lineWidth=c,o.strokeRect(ht,bt,W,H),o.fillStyle="#111",o.textBaseline="top";let Xt=bt+V;o.font=`bold ${17*c}px Helvetica,Arial,sans-serif`,$.forEach(j=>{o.fillText(j,ht+V,Xt),Xt+=22*c}),$.length&&(Xt+=6*c),o.font=`${15*c}px Helvetica,Arial,sans-serif`,o.fillStyle="#333",Q.forEach(j=>{o.fillText(j,ht+V,Xt),Xt+=20*c})}O||oh(o,c,g,M,b,w),o.restore()}function td(o,c,g){o.save(),o.font=`bold ${12*c}px Helvetica,Arial,sans-serif`;try{o.letterSpacing="0px"}catch{}let M=o.measureText("THE BEAR CANYON METHOD \xB7 BY OPERATIONAL COHERENCE").width+48*1.4*c;return o.restore(),M<=g*c-36*c}function oh(o,c,g,M,b,w){o.save();let P="THE BEAR CANYON METHOD \xB7 BY OPERATIONAL COHERENCE";o.font=`bold ${12*c}px Helvetica,Arial,sans-serif`;try{o.letterSpacing=1.4*c+"px"}catch{}let O=o.measureText(P).width;if(td(o,c,b))o.fillStyle="rgba(255,255,255,.78)",o.fillRect(g+b*c-O-26*c,M+8*c,O+16*c,22*c),o.fillStyle="#222",o.textBaseline="middle",o.fillText(P,g+b*c-O-18*c,M+19*c);else{let F=["THE BEAR CANYON METHOD","BY OPERATIONAL COHERENCE"],L=Math.max.apply(null,F.map(Y=>o.measureText(Y).width)),N=g+b*c/2;o.fillStyle="rgba(255,255,255,.78)",o.fillRect(N-L/2-8*c,M+8*c,L+16*c,38*c),o.fillStyle="#222",o.textBaseline="middle",o.textAlign="center",F.forEach((Y,W)=>o.fillText(Y,N+.7*c,M+(19+16*W)*c)),o.textAlign="left"}try{o.letterSpacing="0px"}catch{}if(!w){o.restore();return}o.globalAlpha=.09,o.translate(g+b*c/2,M+w*c/2),o.rotate(-.32),o.font=`bold ${Math.max(28,b/17)*c}px Helvetica,Arial,sans-serif`,o.textAlign="center",o.fillStyle="#fff",o.fillText("THE BEAR CANYON METHOD",0,0),o.restore()}function ed(o,c,g,M){o.fillStyle="#111";let b=15,w=M.toUpperCase();for(;b>9;b-=.5){o.font=`bold ${b*c}px Helvetica,Arial,sans-serif`;try{o.letterSpacing="0px"}catch{}if(o.measureText(w).width+w.length*1.6*c*b/15<=g-36*c)break}try{o.letterSpacing=1.6*c*b/15+"px"}catch{}o.textBaseline="middle",o.fillText(M.toUpperCase(),18*c,24*c);try{o.letterSpacing="0px"}catch{}o.strokeStyle="#222",o.lineWidth=c,o.beginPath(),o.moveTo(18*c,44*c),o.lineTo(g-18*c,44*c),o.stroke()}let nd=o=>"bcm-"+ah().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,48)+"-"+new Date().toISOString().slice(0,10)+"."+o;function id(o,c){let g=document.createElement("a");g.href=URL.createObjectURL(o),g.download=c,document.body.appendChild(g),g.click(),setTimeout(()=>{URL.revokeObjectURL(g.href),g.remove()},4e3)}function Yp(){let o=B.getPixelRatio(),c=Math.max(2,o);B.setPixelRatio(c),vn(),Ct(),bd();let g=B.domElement,M=g.clientWidth,b=g.clientHeight,w=g.width/M,P=ah(),O=document.createElement("canvas").getContext("2d"),F=Oo(O,w,M*w,!1),L=52*w,N=document.createElement("canvas");N.width=Math.round(M*w),N.height=Math.round(b*w);let Y=N.getContext("2d");Y.fillStyle="#fff",Y.fillRect(0,0,N.width,N.height),Qu(Y,w,0,0,M,b,!0,!0);let W=0,V=N.height;try{let mt=Y.getImageData(0,0,N.width,N.height).data,ft=N.width*4,vt=St=>{for(let Ut=St*ft;Ut<St*ft+ft;Ut+=4)if(mt[Ut]<238||mt[Ut+1]<238||mt[Ut+2]<238)return!0;return!1};for(;W<N.height&&!vt(W);)W++;for(;V>W&&!vt(V-1);)V--;V<=W&&(W=0,V=N.height)}catch{}let $=td(O,w,M),Q=$?0:44*w,H=14*w;W=Math.max(0,W-H-($?34*w:0)),V=Math.min(N.height,V+H);let ht=V-W,bt=ht/w,Xt=document.createElement("canvas");Xt.width=Math.round(M*w),Xt.height=Math.round(L+Q+ht+F);let j=Xt.getContext("2d");j.fillStyle="#fff",j.fillRect(0,0,Xt.width,Xt.height),ed(j,w,Xt.width,P),j.drawImage(N,0,W,N.width,ht,0,L+Q,N.width,ht),$?oh(j,w,0,L,M,bt):(oh(j,w,0,L-4*w,M,0),j.save(),j.globalAlpha=.09,j.translate(M*w/2,L+Q+ht/2),j.rotate(-.32),j.font=`bold ${Math.max(28,M/17)*w}px Helvetica,Arial,sans-serif`,j.textAlign="center",j.fillStyle="#fff",j.fillText("THE BEAR CANYON METHOD",0,0),j.restore()),j.save(),j.translate(0,L+Q+ht),Oo(j,w,Xt.width,!0),j.restore(),B.setPixelRatio(o),vn(),Ue=!0;try{Xt.toBlob(mt=>{mt&&id(mt,nd("png"))},"image/png")}catch{alert("This picture could not be saved: the map imagery would not allow it.")}}var Sa=null;function Zp(){if(Sa)return;fn&&Qs(),ch();let o=!Hn.classList.contains("shut");o&&Oi.onclick({stopPropagation(){}});let c=B.domElement,g=c.clientWidth,M=c.clientHeight,b=c.width/g,w=ah(),P=document.createElement("canvas").getContext("2d"),O=Oo(P,b,g*b,!1),F=52*b,L=document.createElement("canvas");L.width=Math.round(g*b)&-2,L.height=Math.round(F+M*b+O)&-2;let N=document.createElement("canvas");N.width=L.width,N.height=Math.ceil(O),Oo(N.getContext("2d"),b,L.width,!0);let Y=["video/mp4;codecs=avc1","video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"],W=Y.find(H=>MediaRecorder.isTypeSupported(H))||"",V=L.captureStream(30),$=new MediaRecorder(V,W?{mimeType:W,videoBitsPerSecond:8e6}:void 0),Q=[];$.ondataavailable=H=>{H.data&&H.data.size&&Q.push(H.data)},$.onstop=()=>{let H=$.mimeType||W||"video/webm";id(new Blob(Q,{type:H}),nd(/mp4/.test(H)?"mp4":"webm"))},Sa={cv:L,c:L.getContext("2d"),s:b,vw:g,h:M,TOP:F,bandCv:N,title:w,mr:$,legOpen:o,t0:performance.now()},d.classList.add("recording"),$.start(500)}function Jp(){let o=Sa;if(!fn){Sa=null,d.classList.remove("recording");try{o.mr.stop()}catch{}o.legOpen&&Hn.classList.contains("shut")&&Oi.onclick({stopPropagation(){}});return}let c=B.domElement;if(c.clientWidth!==o.vw||c.clientHeight!==o.h)return;let g=o.c;g.fillStyle="#fff",g.fillRect(0,0,o.cv.width,o.cv.height),ed(g,o.s,o.cv.width,o.title),Qu(g,o.s,0,o.TOP,o.vw,o.h,!0),g.drawImage(o.bandCv,0,o.TOP+o.h*o.s)}let vs=-1e9;for(let o=0;o<me.length;o++)me[o]>vs&&(vs=me[o]);let Fo=[];[-a/2-16,a/2].forEach(o=>[xe-30,vs+14].forEach(c=>[-l/2,l/2].forEach(g=>Fo.push(new G(o,c,g)))));function js(){let o=new G(0,(xe+vs)/2-6,8),c=new G(0,290,330).normalize(),g=440;for(let Y=0;Y<6;Y++){K.position.copy(o).addScaledVector(c,g),K.lookAt(o),K.updateMatrixWorld();let W=0;Fo.forEach(V=>{let $=V.clone().project(K);W=Math.max(W,Math.abs($.x),Math.abs($.y))}),g*=W/.99}K.position.copy(o).addScaledVector(c,g),K.lookAt(o),K.updateMatrixWorld();let M=1,b=-1,w=1,P=-1;Fo.forEach(Y=>{let W=Y.clone().project(K);M=Math.min(M,W.y),b=Math.max(b,W.y),w=Math.min(w,W.x),P=Math.max(P,W.x)});let O=new G(0,1,0).applyQuaternion(K.quaternion),F=new G(1,0,0).applyQuaternion(K.quaternion),L=Math.tan(K.fov*Math.PI/360)*g,N=O.multiplyScalar((M+b)/2*L).add(F.multiplyScalar((w+P)/2*L*K.aspect));o.add(N),K.position.copy(o).addScaledVector(c,g),_t.target.copy(o),_t.update(),Ue=!0}let Qt=document.createElement("div");Qt.className="tourcap",Qt.setAttribute("aria-live","polite"),d.appendChild(Qt);let fn=null,$p=new Fn({color:"#ffffff",transparent:!0,opacity:.95,depthTest:!1,depthWrite:!1}),sd=new Fn({color:"#ffffff",transparent:!0,opacity:.3,depthTest:!1,depthWrite:!1}),Ms=new ni,Kp=new oe(new ur(16,.9,8,72),$p),jp=new oe(new ur(16,3.4,8,72),sd);[Kp,jp].forEach(o=>{o.rotation.x=-Math.PI/2,o.renderOrder=999,Ms.add(o)}),Ms.visible=!1,nt.add(Ms);function ba(o){if(Di.forEach(g=>g.el.classList.remove("tfoc")),!o||!o.at){Ms.visible=!1,Ue=!0;return}Ms.position.set(Pt(o.at[0]),Ft(o.at[0],o.at[1])+2,qt(o.at[1])),Ms.visible=!0;let c={};(((o.title||"")+" "+(o.cap||o.text||"")).match(/\b[NP]\d+\b/g)||[]).forEach(g=>{c[g]=1}),Di.forEach(g=>{/\bnl\b/.test(g.el.className)&&c[g.el.textContent.trim()]&&g.el.classList.add("tfoc")}),Ue=!0}function Qp(o){if(!Ms.visible)return;let c=Math.sin(o/280);Ms.scale.setScalar(1+.07*c),sd.opacity=.26+.14*c}let rd=o=>o<.5?2*o*o:1-Math.pow(-2*o+2,2)/2;function tm(){let o=K.position.clone(),c=_t.target.clone();js();let g=K.position.clone(),M=_t.target.clone();return K.position.copy(o),_t.target.copy(c),K.lookAt(c),[g,M]}function ad(o){let c=ys[o];if(o<Ma||!c||c.grp==null||!t.actMean)return"";let g=ys[o-1];return(o===Ma||!g||g.grp!==c.grp)&&t.actMean[c.grp]||""}function em(o){let c=ys[o],g=t.groups||[];Qt.innerHTML='<div class="ta"></div><div class="tm"></div><div class="tt"></div><div class="tx"></div><div class="tp"><i></i></div>';let M=ad(o);Qt.querySelector(".tm").textContent=M,Qt.querySelector(".tm").style.display=M?"":"none",Qt.querySelector(".ta").textContent=c.act||g[c.grp]||"",Qt.querySelector(".tt").textContent=(o<Ma?"":o-Ma+1+" \xB7 ")+(c.title||""),Qt.querySelector(".tx").textContent=String(c.cap||c.text||"").replace(/\s*\(\s*(?:after\s+)?Vigneaux,?\s*2026\s*\)/g,"").replace(/\s+in Vigneaux \(2026\)/g,"")}let lh=!1;function Qs(){fn&&(fn=null,ba(null),d.classList.remove("touring"),_t.enabled=!0,Qt.style.display="none",In.textContent="Play the tour",In.dataset.st="play",In.title="",yr.style.display=$s.style.display=Ks.style.display="none",lh&&(lh=!1,d.classList.contains("fs")&&Yn.onclick()),ue.forEach(o=>o.el.classList.remove("on")),t.onHL&&t.onHL(null),ci=!1,js(),Ue=!0)}function od(){let o=fn;!o||o.paused!=null||(o.paused=(performance.now()-o.start)/1e3,_t.enabled=!0,In.textContent="Play",In.dataset.st="play",Ue=!0)}function nm(){let o=fn;if(!o||o.paused==null)return;let c=o.legs[0];for(let g of o.legs)o.paused>=g.t0&&(c=g);c.a=[K.position.clone(),_t.target.clone()],o.start=performance.now()-c.t0*1e3,o.paused=null,_t.enabled=!1,In.textContent="Pause",In.dataset.st="pause",kt=null,Be(),Ue=!0}function ch(){if(fn)return fn.paused!=null?nm():od();!t.card&&!d.classList.contains("fs")&&(lh=!0,Yn.onclick());let[o,c]=tm(),g=o.distanceTo(c),M=ys.length,b=+window.gsmTourSlow||1,w=1.2*b,P=[],O=(N,Y)=>(Math.max(2.4,Math.min(6,((N.title||"")+" "+(N.cap||N.text||"")).split(/\s+/).length/3.3))+Math.min(5,ad(Y).split(/\s+/).filter(Boolean).length/3.6))*b,F=[K.position.clone(),_t.target.clone()];ys.forEach((N,Y)=>{if(!N.at){P.push({i:Y,a:F,b:[o.clone(),c.clone()],fly:w,hold:O(N,Y)}),F=[o.clone(),c.clone()];return}let W=new G(Pt(N.at[0]),Ft(N.at[0],N.at[1]),qt(N.at[1])),V=-.55+1.1*(M>1?Y/(M-1):.5),$=.74,Q=Math.max(_t.minDistance+10,g*.55),H=W.clone().add(new G(Math.sin($)*Math.sin(V),Math.cos($),Math.sin($)*Math.cos(V)).multiplyScalar(Q)),ht=W.clone().add(new G(0,Q*.08,0));P.push({i:Y,a:F,b:[H,ht],fly:w,hold:O(N,Y)}),F=[H,ht]}),P.push({i:-1,a:F,b:[o,c],fly:1.4*b,hold:0});let L=0;P.forEach(N=>{N.t0=L,L+=N.fly+N.hold}),d.classList.add("touring"),fn={legs:P,start:performance.now(),total:L,cur:-2,paused:null},_t.enabled=!1,Qt.style.display="block",In.textContent="Pause",In.dataset.st="pause",In.title="Escape also ends the tour",yr.style.display=$s.style.display=Ks.style.display="inline-block",kt=null,Be(),Ue=!0}function ld(o){let c=fn;if(!c)return;let g=c.legs.findIndex(w=>w.i===c.cur);g<0&&(g=0);let M=Math.max(0,Math.min(c.legs.length-1,g+o));if(M===c.legs.length-1&&o>0&&g===c.legs.length-2){Qs();return}let b=c.legs[M];b.a=[K.position.clone(),_t.target.clone()],c.start=performance.now()-b.t0*1e3,c.paused=null,c.cur=-2,_t.enabled=!1,In.textContent="Pause",In.dataset.st="pause",kt=null,Be(),Ue=!0}$s.onclick=o=>{o.stopPropagation(),ld(-1)},Ks.onclick=o=>{o.stopPropagation(),ld(1)};function im(o){let c=fn;if(c.paused!=null){_t.update();return}let g=(o-c.start)/1e3;if(g>=c.total){Qs();return}let M=c.legs[0];for(let P of c.legs)g>=P.t0&&(M=P);if(Qp(o),M.i!==c.cur)if(c.cur=M.i,ba(M.i>=0?ys[M.i]:null),M.i>=0){em(M.i);let P=M.i-Ma;ue.forEach((O,F)=>O.el.classList.toggle("on",F===P)),t.onHL&&t.onHL(P>=0?P:null)}else Qt.style.display="none",ue.forEach(P=>P.el.classList.remove("on")),t.onHL&&t.onHL(null);let b=rd(Math.min(1,(g-M.t0)/M.fly));K.position.lerpVectors(M.a[0],M.b[0],b),_t.target.lerpVectors(M.a[1],M.b[1],b),K.lookAt(_t.target);let w=Qt.querySelector(".tp i");w&&(w.style.width=(100*g/c.total).toFixed(1)+"%"),Ue=!0}var nn=null;let Si=new ni;nt.add(Si);let Ea=new Ge({color:"#f2b400",roughness:.4,emissive:"#5a3c00",emissiveIntensity:.35}),wa=new Fn({color:"#111111"});qe(Ea,9),qe(wa,8);let hh=new Fn({color:"#f2b400",transparent:!0,opacity:.5,depthTest:!1,depthWrite:!1,side:Xn}),cd=(o,c,g)=>{if(c===0)return"START";if(c===g-1)return"GOAL";let M=null,b=4.5;return t.notes.forEach(w=>{let P=Math.hypot(w.x-o[0],w.y-o[1]);P<b&&(b=P,M=w)}),M?{k:(t.np||"N")+M.k,n:M}:{k:"a turn",n:null}};function hd(o){let c=Qe[o];if(!c||!c.stops||c.stops.length<3)return null;let g=c.rp,M=[],b=[],w=0,P={};c.stops.forEach((L,N)=>{if(N&&Math.hypot(L[0]-c.stops[N-1][0],L[1]-c.stops[N-1][1])<3&&N<c.stops.length-1){(P[M.length-1]=P[M.length-1]||[]).push(L);return}let Y=-1,W=1e9;for(let V=w;V<g.length;V++){let $=Math.hypot(g[V][0]-L[0],g[V][1]-L[1]);if($<4.5){Y=V;break}$<W&&(W=$,Y=V)}N===c.stops.length-1&&(Y=g.length-1),N===0&&(Y=0),w=Y,M.push(L),b.push(Y)});let O=M.map((L,N)=>{let Y=cd(L,N,M.length);if(typeof Y=="string"||!P[N])return Y;let W=[Y.k];return P[N].forEach(V=>{let $=cd(V,1,3);typeof $!="string"&&$.n&&W.indexOf($.k)<0&&W.push($.k)}),{k:W.join(" + "),n:Y.n,all:W}}),F=M.length-2;if(F>9){let L=Math.min(7,Math.max(3,Math.round(F/7))),N=bt=>typeof O[bt]=="string"||!O[bt].n?null:O[bt].n.e,Y=[];for(let bt=1;bt<F;bt++)Y.push({at:bt,s:Math.hypot(M[bt+1][0]-M[bt][0],M[bt+1][1]-M[bt][1])+(N(bt)!==N(bt+1)?14:0)});let W=Y.sort((bt,Xt)=>Xt.s-bt.s).slice(0,L-1).map(bt=>bt.at).sort((bt,Xt)=>bt-Xt),V=[],$=1;W.concat([F]).forEach(bt=>{let Xt=[];for(let j=$;j<=bt;j++)Xt.push(j);Xt.length&&V.push(Xt),$=bt+1});let Q=[M[0]],H=[0],ht=[O[0]];return V.forEach((bt,Xt)=>{let j=bt.reduce((Gt,At)=>Gt+M[At][0],0)/bt.length,mt=bt.reduce((Gt,At)=>Gt+M[At][1],0)/bt.length,ft=[],vt={},St=null,Ut=1e9;bt.forEach(Gt=>{let At=O[Gt];if(typeof At=="string"||!At.n)return;(At.all||[At.k]).forEach(Se=>{ft.indexOf(Se)<0&&ft.push(Se)}),At.n.e!=null&&(vt[At.n.e]=(vt[At.n.e]||0)+(At.all?At.all.length:1));let le=Math.hypot(At.n.x-j,At.n.y-mt);le<Ut&&(Ut=le,St=At.n)}),Q.push([j,mt]),H.push(b[bt[bt.length-1]]),ht.push({k:"Cluster "+(Xt+1),n:St,cl:{i:Xt+1,ids:ft,E:vt,pts:bt.map(Gt=>M[Gt]),cx:j,cy:mt}})}),Q.push(M[M.length-1]),H.push(b[b.length-1]),ht.push(O[O.length-1]),{k:o,w:c,st:Q,idx:H,names:ht,ncl:V.length,nstops:F}}return{k:o,w:c,st:M,idx:b,names:O}}let Ss=new ni;nt.add(Ss);let Mr=[];function sm(o){for(;Ss.children.length;)Ss.children.pop().geometry.dispose();Mr.forEach(c=>{c.hid=!0,c.el.style.display="none"}),Mr=[],o.names.forEach(c=>{if(typeof c=="string"||!c.cl)return;let g=c.cl,M=Object.keys(g.E).sort((V,$)=>g.E[$]-g.E[V])[0],b=M!=null?`rgb(${t.emo[M][1].join(",")})`:"#555",w=Math.max(7,Math.min(60,Math.max(...g.pts.map(V=>Math.abs(V[0]-g.cx)))+6)),P=Math.max(7,Math.min(45,Math.max(...g.pts.map(V=>Math.abs(V[1]-g.cy)))+6)),O=[];for(let V=0;V<72;V++){let $=V/72*Math.PI*2,Q=Math.max(1,Math.min(a-1,g.cx+Math.cos($)*w)),H=Math.max(1,Math.min(l-1,g.cy+Math.sin($)*P));O.push(new G(Pt(Q),Ft(Q,H),qt(H)))}let F=new ai(O,!0),L=qe(new Ge({color:new be(b),roughness:.8,opacity:1}),10),N=qe(new Ge({color:16777215,roughness:.9,opacity:.9}),9),Y=Math.max(14,Math.round(F.getLength()/7));for(let V=0;V<Y;V++){let $=V/Y,Q=(V+.55)/Y,H=new oe(yn(F,3.6,3.4,12,$,Q),N);H.renderOrder=23,H.userData.cl=g.i,Ss.add(H);let ht=new oe(yn(F,2.2,3.6,12,$,Q),L);ht.renderOrder=24,ht.userData.cl=g.i,Ss.add(ht)}let W=Cn(String(g.i),"wl",g.cx,Math.max(2,g.cy-P),4,7,-13,-13);W.el.style.background=b,W.el.style.color="#fff",W.el.style.borderColor="#fff",W.cl=g.i,Mr.push(W)})}function ud(o){Ss.children.forEach(c=>{let g=c.userData.cl===o;c.material=c.material,c.visible=!0,c.material.opacity=g?1:.35}),Mr.forEach(c=>{c.el.style.opacity=c.cl===o?"1":"0.45"})}let Bo=(o,c,g)=>{let M=o.filter((w,P)=>P%2===0||P===o.length-1).map(w=>new G(Pt(w[0]),Ft(w[0],w[1])+2+c*.4,qt(w[1])));if(M.length<2)return null;M.length===2&&M.splice(1,0,M[0].clone().lerp(M[1],.5));let b=new ai(M);return{c:b,g:yn(b,g*2.4,g>2.5?1.6:g>1.5?1.8:1.6)}};function uh(){for(;Si.children.length;){let o=Si.children.pop();o.geometry.dispose(),o.material!==Ea&&o.material!==wa&&o.material!==hh&&o.material.dispose()}}let dd=0;function fd(o){let c=window.gsmNav;if(!c)return;let g=dd;dd=o,!(c.busy()||o===g)&&(!g&&o?c.push("walk",()=>ji(),{h:i}):o?o>g?c.push("walkstep",()=>bs(g-1),{h:i,f:g}):c.dropWhile(M=>M.k==="walkstep"&&M.x&&M.x.h===i&&M.x.f>=o):c.dropLast(M=>M.k==="walk"&&M.x&&M.x.h===i))}let rm=o=>{let c=String(o).slice((t.np||"N").length);return t.notes.find(g=>String(g.k)===c)||null};function dh(o,c){let g=o.names[c],M=o.st.length-1,b={i:c,n:M,k:o.k,goal:c===M,x:o.st[c]?o.st[c][0]:null,y:o.st[c]?o.st[c][1]:null,name:typeof g=="string"?g:g.k,ks:[],E:{},cl:!1};if(typeof g!="string"){let w=g.cl?g.cl.ids:g.n?g.all||[g.k]:[];b.cl=!!g.cl,b.nt=[],w.forEach(P=>{let O=rm(P);O&&(b.ks.push(+O.k),b.nt.push({id:(t.np||"N")+O.k,t:String(O.t||""),e:O.e,emo:O.e!=null&&t.emo[O.e]?t.emo[O.e][0].toLowerCase():null,rgb:O.e!=null&&t.emo[O.e]?"rgb("+t.emo[O.e][1].join(",")+")":null}),O.e!=null&&(b.E[O.e]=(b.E[O.e]||0)+1))})}return b}let tr=document.createElement("div");tr.className="wnp",d.appendChild(tr);let fh=o=>String(o??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");function am(o){tr.innerHTML='<div class="wnph">THE NOTES HERE</div>'+o.ks.map(c=>{let g=t.notes.find(M=>String(M.k)===String(c));return g?'<div class="wnr"><b>'+fh((t.np||"N")+g.k)+"</b>"+(g.e!=null?' <span class="wne" style="background:rgb('+t.emo[g.e][1].join(",")+')"></span>'+t.emo[g.e][0].toLowerCase():"")+" \xB7 "+fh(String(g.t||"").replace(/\s+/g," "))+"</div>":""}).join("")}function pd(o,c,g,M){let b=Qt.querySelector(".wk"),w=o.names,P=O=>typeof O=="string"?O:O.k;if(w.forEach((O,F)=>{if(F){let N=document.createElement("i");N.textContent="\u203A",b.appendChild(N)}let L=document.createElement("span");L.textContent=P(O),L.className=g?"dn":F===c?"at":F===c-1?"fr":F<c?"dn":"",L.title=F?"Go to stop "+F:"The start",L.onclick=N=>{N.stopPropagation(),bs(F)},b.appendChild(L)}),t.onAhead){let O=document.createElement("i");O.textContent="\u203A",b.appendChild(O);let F=document.createElement("span");F.textContent="LOOKING AHEAD",F.className=g?M&&M.names&&M.names.length>1?"dn":"at":"",F.title="What the landscape may be disposed to do, if this pathway is followed to the end",F.onclick=L=>{L.stopPropagation(),Sr(0)},b.appendChild(F),g&&M&&M.names&&M.names.length>1&&M.names.forEach((L,N)=>{let Y=document.createElement("i");Y.textContent="\u203A",b.appendChild(Y);let W=document.createElement("span");W.textContent=L,W.className=N===M.step?"at":N<M.step?"dn":"",W.onclick=V=>{V.stopPropagation(),Sr(N)},b.appendChild(W)})}}function bs(o){let c=nn;if(!c)return;let g=c.st.length;o=Math.max(0,Math.min(g-1,o)),c.i=o,c.ah=null,fd(o+1),uh();let M=c.w.ri,b=c.idx[Math.max(0,o-1)],w=c.idx[o];if(o&&b>0){let W=Bo(c.w.rp.slice(0,b+1),M,.9);W&&Si.add(new oe(W.g,qe(new Ge({color:c.k==="B"?"#666666":Kt[c.k]||"#111",roughness:.8}),7)))}let P=o?Bo(c.w.rp.slice(b,Math.max(b+2,w+1)),M,2.1):null;if(P){Si.add(new oe(P.g,Ea)),Si.add(new oe(P.g.clone(),hh));let W=Bo(c.w.rp.slice(b,Math.max(b+2,w+1)),M,3.6);W&&Si.add(new oe(W.g,wa));let V=P.c.getLength(),$=Math.max(0,1-13/V);Si.add(new oe(yn(P.c,11,1.9,16,$,1,!0),Ea)),Si.add(new oe(yn(P.c,14.5,1.8,16,Math.max(0,$-1.5/V),1,!0),wa))}Si.children.forEach(W=>{W.renderOrder=W.material===Ea?22:W.material===wa?21:W.material===hh?19:20});let O=c.names,F=O[o],L=O[Math.max(0,o-1)];ba({at:c.st[o],title:(o?[L,F]:[F]).map(W=>typeof W=="string"?"":W.k).join(" ")}),c.ncl&&ud(F&&F.cl?F.cl.i:-1);let N=dh(c,o),Y=null;if(t.onStop)try{Y=t.onStop(N)}catch{Y=null}else if(t.onWalk)try{t.onWalk(o,g-1)}catch{}md(c,o,N,Y),Qt.scrollTop=0,Es.disabled=o<=0,ws.textContent=o>=g-1?t.onAhead?"Look ahead \u203A":"Done":"Next \u203A",_d(o),mh(),Ue=!0}function md(o,c,g,M){let b=o.st.length,w=o.names[c];if(yd(!1),pd(o,c,!1),Qt.querySelector(".ta").textContent="PATHWAY "+o.k+(c?" \xB7 STOP "+c+" OF "+(b-1)+" \xB7 "+(g.goal?"THE GOAL":String(g.name).toUpperCase()):" \xB7 START \xB7 THE LANDSCAPE AS IT IS NOW"),M)Qt.querySelector(".tx").innerHTML=M.story||"",Qt.querySelector(".wbk").innerHTML=(M.blocks||[]).map(P=>'<div class="wb1"><span class="wbl">'+fh(P.lab)+"</span> "+P.html+"</div>").join("");else{let P=typeof w=="string"?null:w.n;Qt.querySelector(".tx").textContent=w==="GOAL"?t.goalText||"The goal.":P?String(P.t||"").slice(0,220):""}tr.classList.remove("on"),Ts.classList.toggle("off",!g.ks.length||!!(M&&M.said)),Ts.textContent="The notes here",am(g)}function Sr(o){let c=nn;if(!c||!t.onAhead)return;let g=null;try{g=t.onAhead(o)}catch{g=null}if(!g){ji();return}c.ah=g,uh(),ba(null),c.ncl&&ud(-1);let M=Bo(c.w.rp,c.w.ri,1.2);if(M){let b=new oe(M.g,qe(new Ge({color:c.k==="B"?"#666666":Kt[c.k]||"#111",roughness:.8}),7));b.renderOrder=20,Si.add(b)}gd(c,g),Qt.scrollTop=0,Es.disabled=!1,ws.textContent=g.max&&g.step<g.max?"Next \u203A":"Done",_d(c.st.length+(g.step||0)),mh(),Ue=!0}function gd(o,c){yd(!0),pd(o,-1,!0,c),Qt.querySelector(".ta").textContent="PATHWAY "+o.k+" \xB7 LOOKING AHEAD, IF THIS PATHWAY IS FOLLOWED TO THE END"+(c.label?" \xB7 "+c.label:c.max?" \xB7 STEP "+c.step+" OF "+c.max:""),Qt.querySelector(".tx").innerHTML=c.story||"",Qt.querySelector(".wbk").innerHTML=c.side||"",tr.classList.remove("on"),Ts.classList.add("off")}function om(o){if(!t.card)return;Qt.style.removeProperty("height"),Qt.style.removeProperty("overflow-y");let c=0,g=()=>{c=Math.max(c,Qt.offsetHeight)};for(let b=0;b<o.st.length;b++){let w=dh(o,b),P=null;if(t.onStop)try{P=t.onStop(w)}catch{P=null}md(o,b,w,P),g()}for(let b=0;b<(o.na||0);b++){let w=null;try{w=t.onAhead(b,"text")}catch{w=null}w&&(gd(o,w),g())}let M=Math.max(160,Math.round(window.innerHeight*.45));c=Math.min(M,c||M),o.capH=c,Qt.style.setProperty("height",c+"px","important"),Qt.style.setProperty("overflow-y","auto","important")}function lm(){Qt.style.removeProperty("height"),Qt.style.removeProperty("overflow-y")}let ph=new G;function mh(){let o=nn;if(!o)return;if(d.classList.contains("capdock")){Qt.style.top="",(d.classList.contains("fs")||d.classList.contains("cfs"))&&Math.abs(Qt.offsetHeight+16-(d._capH||0))>2&&vn();return}let c=B.domElement.clientWidth,g=B.domElement.clientHeight,M=parseFloat(B.domElement.style.marginLeft)||0,b=o.idx[Math.max(0,o.i-1)],w=o.idx[o.i],P=[];for(let H=b;H<=w;H+=Math.max(1,Math.floor((w-b)/12)))P.push(o.w.rp[H]);P.push(o.w.rp[w]);let O=P.map(H=>(ph.set(Pt(H[0]),Ft(H[0],H[1])+2,qt(H[1])).project(K),[M+(ph.x*.5+.5)*c,(-ph.y*.5+.5)*g])),F=Qt.offsetWidth,L=Qt.offsetHeight,N=d.clientWidth,Y=d.clientHeight,W=18,V=[[M+12,44],[M+12,Y-L-12],[N-F-12,Y-L-12],[N-F-12,44]],$=V[0],Q=1e9;V.forEach(([H,ht])=>{let bt=O.filter(([Xt,j])=>Xt>H-W&&Xt<H+F+W&&j>ht-W&&j<ht+L+W).length;bt<Q&&(Q=bt,$=[H,ht])}),Qt.style.left=Math.max(M+4,$[0])+"px",Qt.style.right="auto",Qt.style.top=Math.max(4,$[1])+"px"}let br=null;function cm(){!t.card||br||(br={fs:!d.classList.contains("fs"),leg:!Hn.classList.contains("shut"),z:_t.enableZoom,p:_t.enablePan},br.fs&&(sh(),d.classList.add("fs"),document.documentElement.style.overflow="hidden"),d.classList.add("console"),Hn.classList.add("shut"),Oi.textContent="Legend",_t.enableZoom=!1,_t.enablePan=!1,ci=!1,vn())}function hm(){if(!br)return;let o=br;br=null,d.classList.remove("console"),_t.enableZoom=o.z,_t.enablePan=o.p,tr.classList.remove("on"),o.leg&&(Hn.classList.remove("shut"),Oi.textContent="Hide legend"),o.fs&&(d.classList.remove("fs"),document.documentElement.style.overflow="",Yn.textContent="Full screen"),ci=!1,vn()}function xd(o){fn&&Qs(),o=o||va||"A";let c=hd(o);if(!c)return;if(t.onWalkStart)try{t.onWalkStart(o,c.names.map((b,w)=>w?dh(c,w):null))}catch{}let g=hd(o)||c;nn=g,d.classList.add("walking"),kt=null,Be(),cm(),Object.keys(Qe).forEach(b=>{let w=Qe[b];w.mat.opacity=b===g.k?.22:.06,w.edge&&(w.edge.material.opacity=b===g.k?.15:.05),w.shell&&(w.shell.opacity=.05),(w.nums||[]).forEach(P=>{P.hid=!0}),w.badges.forEach(P=>{P.el.style.opacity=.2})}),g.ncl&&sm(g);let M=0;if(t.onAhead)try{let b=t.onAhead(0,!0);M=b?b.names&&b.names.length?b.names.length:1:0}catch{M=0}g.na=M,sn.min=0,sn.max=String(g.st.length-1+M),om(g),vn(),bs(0)}_t.addEventListener("end",()=>{nn&&mh()});function ji(){if(nn){for(ko(!1),nn=null,fd(0),uh();Ss.children.length;)Ss.children.pop().geometry.dispose();if(Mr.forEach(o=>{o.hid=!0,o.el.style.display="none"}),Mr=[],ba(null),d.classList.remove("walking"),Qt.style.display="none",lm(),Qt.innerHTML="",Qt.style.top="",Qt.style.right="",nh(),_h(),t.onWalk)try{t.onWalk(null)}catch{}hm(),Ue=!0}}let Ta=document.createElement("div");Ta.className="walkbar";let Aa=document.createElement("button"),Es=document.createElement("button"),ws=document.createElement("button"),Er=document.createElement("button"),Ts=document.createElement("button");Aa.className="bt wpl",Es.className="bt",Er.className="bt wend",ws.className="bt wnx",Ts.className="bt wnts",Es.textContent="\u2039 Back",ws.textContent="Next \u203A",Er.textContent="\u2715",Er.title="End the walk (Esc)",Er.setAttribute("aria-label","End the walk"),Ts.textContent="The notes here",[Es,ws,Er,Ts].forEach(o=>{o.type="button",Ta.appendChild(o)}),Aa.type="button";let sn=document.createElement("input");sn.type="range",sn.className="wsld",sn.step="1",sn.min="0",sn.max="2",sn.value="0",sn.setAttribute("aria-label","Move along the pathway"),Ta.insertBefore(sn,Es);let gh=0,xh=!1;function _d(o){xh=!0,sn.value=String(o);let c=(o-+sn.min)/Math.max(1,+sn.max-+sn.min);sn.style.setProperty("--p",(100*c).toFixed(1)+"%"),xh=!1}function um(){gh=0;let o=nn;if(!o)return;let c=+sn.value,g=o.st.length;if(c<=g-1)(o.ah||o.i!==c)&&bs(c);else{let M=c-g;(!o.ah||o.ah.step!==M)&&Sr(M)}}sn.addEventListener("input",o=>{o.stopPropagation(),!xh&&(sn.style.setProperty("--p",(100*(+sn.value-+sn.min)/Math.max(1,+sn.max-+sn.min)).toFixed(1)+"%"),gh||(gh=requestAnimationFrame(um)))}),["pointerdown","click","keydown"].forEach(o=>sn.addEventListener(o,c=>c.stopPropagation()));function yd(o){(Ta.parentNode!==Qt||!Qt.querySelector(":scope > .wrow"))&&(Qt.innerHTML='<div class="wk"></div><div class="ta"></div><div class="wrow"><div class="tx"></div><div class="wbk"></div></div>',Qt.appendChild(Ta)),Qt.querySelector(".wk").innerHTML="",Qt.querySelector(".ta").textContent="",Qt.querySelector(".tx").innerHTML="",Qt.querySelector(".wbk").innerHTML="",Qt.querySelectorAll(".tx, .wbk").forEach(c=>c.classList.toggle("wah",o))}let As=!1,Ra=null,er=document.createElement("div");er.className="wplb",er.innerHTML="<i></i>";function vd(o){let c=er.firstChild;if(c.style.transition="none",c.style.width="0%",!o){er.style.display="none";return}er.parentNode!==Qt&&Qt.appendChild(er),er.style.display="block",c.offsetWidth,c.style.transition="width "+o+"ms linear",c.style.width="100%"}function ko(o){As=!!o,clearTimeout(Ra),Ra=null,vd(0),Aa.textContent=As?"\u275A\u275A Pause":"\u25B6 Play",Aa.title=As?"Pause the walk":"Play the walk on its own",d.classList.toggle("wplaying",As)}function dm(){if(clearTimeout(Ra),Ra=null,!As||!nn)return;let o=nn;if(o.ah&&!(o.ah.max&&o.ah.step<o.ah.max)){ko(!1);return}let c=Qt.querySelector(".tx"),g=c?c.textContent.length:300,M=Math.min(14e3,5e3+g*12);vd(M),Ra=setTimeout(()=>{As&&nn===o&&ws.onclick({stopPropagation(){}})},M)}Aa.onclick=o=>{o.stopPropagation(),nn&&(ko(!As),As&&dm())},ko(!1),Es.onclick=o=>{o.stopPropagation();let c=nn;c&&(c.ah?c.ah.max&&c.ah.step>c.ah.min?Sr(c.ah.step-1):bs(c.st.length-1):bs(c.i-1))},ws.onclick=o=>{o.stopPropagation();let c=nn;c&&(c.ah?c.ah.max&&c.ah.step<c.ah.max?Sr(c.ah.step+1):ji():c.i>=c.st.length-1?t.onAhead?Sr(0):ji():bs(c.i+1))},Er.onclick=o=>{o.stopPropagation(),ji()},Ts.onclick=o=>{o.stopPropagation();let c=tr.classList.toggle("on");Ts.textContent=c?"Hide the notes":"The notes here"};let Ca=document.createElement("div");Ca.className="wad",Ca.innerHTML='<span class="wadt">See the dynamics of change in action</span>',d.appendChild(Ca);let nr=document.createElement("button");nr.type="button",nr.className="bt wgo",nr.style.position="static",nr.textContent="Walk through it and look ahead",Ca.appendChild(nr);function _h(){let o=va||"A",c=Qe[o]&&Qe[o].stops&&Qe[o].stops.length>=3;Ca.style.display=t.card&&c?"":"none",nr.title="Pathway "+o+", stop by stop, then what the landscape may be disposed to do if it is followed to the end"}nr.onclick=o=>{o.stopPropagation(),nn?ji():xd()},document.addEventListener("keydown",o=>{!nn||!i.isConnected||o.target!==sn&&(o.key==="ArrowRight"?(o.preventDefault(),ws.onclick(o)):o.key==="ArrowLeft"?(o.preventDefault(),Es.onclick(o)):o.key==="Escape"&&ji())}),_h(),In.onclick=o=>{o.stopPropagation(),ch()},yr.onclick=o=>{o.stopPropagation(),Qs()},d.addEventListener("pointerdown",o=>{fn&&!(o.target.closest&&o.target.closest(".bt,.grfs"))&&od()}),Do.onclick=()=>{fn&&Qs(),ci=!1,js()},Yn.onclick=()=>{let o=!d.classList.contains("fs");o&&sh(),ci=!1,d.classList.toggle("fs",o),t.onFs&&t.onFs(o,d),Yn.textContent=o?"Close full screen":"Full screen",document.documentElement.style.overflow=o?"hidden":"",vn()};let Md=o=>{if(o.key!=="Escape")return;fn?Qs():d.classList.contains("fs")&&Yn.onclick();let c=d.classList.contains("fs");Yn.textContent==="Close full screen"!==c&&(Yn.textContent=c?"Close full screen":"Full screen",c||(document.documentElement.style.overflow=""),ci=!1,vn())};document.addEventListener("keydown",Md);let Ue=!0,wr=!0,Sd=0,yh=!1;function vn(){let o=d.classList.contains("fs"),c=o?window.innerWidth:d.clientWidth;if(!c)return;let g=t.card&&i.closest(".gtfs-on"),M=(o||g)&&d.classList.contains("capdock"),b=o?window.innerHeight:Math.round(g?Math.max(M?520:420,window.innerHeight*(M?1:.78)-(M?72:0)):Math.max(c<480&&!t.card?240:300,Math.min(t.card?520:620,c*(t.card?.62:.56))));d.classList.toggle("cfs",!!g),g&&sh(),R.style.display=x.style.display=g?"none":"";let w=(o||g)&&!Hn.classList.contains("shut")?Math.min(340,Math.round(c*.86)):0,P=Math.max(200,c-w);typeof Qt<"u"&&(Qt.style.right=M?"12px":Qt.style.right);let O=M&&typeof Qt<"u"?Qt.offsetHeight+16:0,F=Math.max(240,b-O-(O&&B.domElement.offsetTop||0));d._capH=O,d.style.height=o?"":b+"px",B.setSize(P,F),B.domElement.style.marginLeft=w+"px",y.style.left=w+"px",T.style.left=w+6+"px",typeof Qt<"u"&&(Qt.style.left=w+12+"px"),typeof Fi<"u"&&(Fi.style.left=w+P/2+"px",Fi.style.bottom=O?O+14+"px":"");let L=d.querySelector(".fslay");L&&(L.style.left=w+12+"px",L.style.maxWidth=Math.max(220,P*.62)+"px"),K.aspect=P/F,K.fov=30,K.updateProjectionMatrix(),Sd=c,typeof js=="function"&&!ci&&js(),Ue=!0}let zo=window.ResizeObserver?new ResizeObserver(vn):null;zo&&zo.observe(d),window.addEventListener("resize",vn);let ci=!1;_t.addEventListener("start",()=>{ci=!0}),_t.addEventListener("change",()=>{Ue=!0,kt||(de.style.display="none")});let Ho=new G,Bi=new G,vh=new G;function bd(){let o=B.domElement.clientWidth,c=B.domElement.clientHeight,g=[],M=[],b=new G(0,1,0).applyQuaternion(K.quaternion);Di.forEach(L=>{if(!L.head||L.hid||L.off||(Bi.copy(L.head).project(K),Bi.z>1))return;vh.copy(L.head).addScaledVector(b,2.8).project(K);let N=1.5*Math.max(3,Math.hypot((vh.x-Bi.x)*.5*o,(vh.y-Bi.y)*.5*c));M.push({o:L,x:(Bi.x*.5+.5)*o,y:(-Bi.y*.5+.5)*c,r:N})});let w=[];ae.forEach(L=>{Bi.copy(L).project(K),Bi.z<=1&&w.push([(Bi.x*.5+.5)*o,(-Bi.y*.5+.5)*c])});let P=(L,N,Y,W,V)=>{if(L.el.textContent==="GOAL")return 0;let $=0;for(let Q of w)Q[0]>N-3&&Q[0]<N+W+3&&Q[1]>Y-3&&Q[1]<Y+V+3&&($+=30);return $},O=(L,N,Y,W)=>{let V=0;for(let $ of g)L<$[0]+$[2]&&L+Y>$[0]&&N<$[1]+$[3]&&N+W>$[1]&&(V+=Math.min(L+Y,$[0]+$[2])-Math.max(L,$[0])+1);return V},F=(L,N,Y,W,V)=>{let $=0;if(!L.isN)return 0;for(let Q of M){if(Q.o===L)continue;let H=Math.max(N,Math.min(Q.x,N+W)),ht=Math.max(Y,Math.min(Q.y,Y+V));(H-Q.x)**2+(ht-Q.y)**2<(Q.r+1)**2&&($+=40+Q.r)}return $};Di.map(L=>(Ho.copy(L.v).project(K),L.sx=(Ho.x*.5+.5)*o,L.sy=(-Ho.y*.5+.5)*c,{o:L,x:L.sx+(L.rt&&o<560?-(L.el.offsetWidth||0)-6:L.ax)-(L.cen?(L.el.offsetWidth||0)/2:0),y:L.sy+L.ay,off:Ho.z>1})).sort((L,N)=>N.o.pri-L.o.pri||L.o.sy-N.o.sy).forEach(L=>{let N=L.o,Y=/\bside\b/.test(N.el.className);if(N.hid||L.off||!Y&&(L.x<-24||L.x>o+24||L.y<-24||L.y>c+24)){N.el.style.display="none",N.ld&&(N.ld.style.display="none");return}N.el.style.display="";let W=N.el.offsetWidth||30,V=N.el.offsetHeight||16,$=L.x,Q=L.y;if(!/\bside\b/.test(N.el.className)&&(O($,Q,W,V)||F(N,$,Q,W,V)||P(N,$,Q,W,V))){let j=N.sx,mt=N.sy,ft=4,vt=[];[0,1,2,3].forEach(Gt=>{let At=Gt*(V+2);vt.push([L.x,L.y-At-0],[j+ft+At,mt-V/2],[j-ft-W-At,mt-V/2],[j-W/2,mt-ft-V-At],[j-W/2,mt+ft+At],[j+ft+At*.7,mt-ft-V-At*.7],[j-ft-W-At*.7,mt-ft-V-At*.7],[j+ft+At*.7,mt+ft+At*.7],[j-ft-W-At*.7,mt+ft+At*.7])});let St=null,Ut=1e9;for(let Gt=0;Gt<vt.length;Gt++){let[At,le]=vt[Gt];if(At<2||At+W>o-2||le<2||le+V>c-2)continue;let Se=O(At,le,W,V)*20+F(N,At,le,W,V)*20+P(N,At,le,W,V)*20+Gt;if(Se<Ut&&(Ut=Se,St=vt[Gt]),Se===Gt)break}St&&($=St[0],Q=St[1])}if(N.isN){let j=K.position.distanceTo(N.v),mt=K.position.distanceTo(_t.target),ft=Math.max(0,Math.min(1,(j-mt*.95)/(mt*.4))),vt=(1-.35*ft).toFixed(2);N.el.style.filter=vt==="1.00"?"":"opacity("+vt+")"}$=Math.max(2,Math.min(o-W-2,$)),Y&&(Q=Math.max(2,Math.min(c-V-2-0,Q))),Y&&o<560?g.push([$-8,Q-6,W+16,V+12]):g.push([$,Q,W,V]),N.el.style.transform=`translate(${$.toFixed(1)}px,${Q.toFixed(1)}px)`;let H=Math.max($,Math.min(N.sx,$+W)),ht=Math.max(Q,Math.min(N.sy,Q+V)),bt=Math.hypot(H-N.sx,ht-N.sy);if(Math.hypot($-L.x,Q-L.y)>3&&bt>7&&!Y){N.ld||(N.ld=document.createElement("div"),N.ld.className="ldr",y.insertBefore(N.ld,y.firstChild));let j=3.5,mt=bt-j;N.ld.style.display="block",N.ld.style.width=mt.toFixed(1)+"px";let ft=Math.atan2(ht-N.sy,H-N.sx);N.ld.style.transform=`translate(${(N.sx+Math.cos(ft)*j).toFixed(1)}px,${(N.sy+Math.sin(ft)*j).toFixed(1)}px) rotate(${ft.toFixed(3)}rad)`,N.ld.style.opacity=N.el.style.opacity||""}else N.ld&&(N.ld.style.display="none")})}let Rs=null,Tr=null,ir=null,Mh={};t.notes.forEach(o=>{Mh[o.k]=o.e});let sr=[];function Ed(){if(wr){if(!i.isConnected){wd();return}fn?im(performance.now()):_t.update(),Tr&&Td(performance.now()),ir&&gm(performance.now()),sr.fade&&sr.fade(performance.now()),!!(t.card&&i.closest(".gtfs-on"))!==yh&&(Ue=!0);{let o=Qt.style.display==="block"||d.classList.contains("walking");if(o!==d.classList.contains("capdock")&&(d.classList.toggle("capdock",o),Qt.style.top=Qt.style.right="",vn(),o&&vn(),Ue=!0),o&&(d.classList.contains("fs")||d.classList.contains("cfs"))&&Math.abs(Qt.offsetHeight+16-(d._capH||0))>2&&(vn(),Ue=!0),o){let c=Qt.querySelector(".wk .at"),g=Qt.querySelector(".wk");c&&g&&g._at!==c&&(g._at=c,g.scrollLeft=Math.max(0,c.offsetLeft-g.clientWidth/2))}}Ue&&d.clientWidth&&(ue.forEach(o=>o.rim&&o.rim.quaternion.copy(K.quaternion)),(d.clientWidth!==Sd||!!(t.card&&i.closest(".gtfs-on"))!==yh)&&!d.classList.contains("fs")&&(yh=!!(t.card&&i.closest(".gtfs-on")),vn()),Ct(),bd(),Ue=!1),Sa&&Jp(),requestAnimationFrame(Ed)}}function wd(){if(wr){wr=!1,zo&&zo.disconnect(),window.removeEventListener("resize",vn),document.removeEventListener("keydown",Md),document.removeEventListener("click",ze,!0),B.dispose();try{B.forceContextLoss()}catch{}}}vn(),js(),Ed(),zt();let Cs=null;function fm(o){if(Cs&&(nt.remove(Cs),Cs.material.alphaMap.dispose(),Cs.material.dispose(),Cs=null),Ue=!0,o==null||o<0||o>=ge)return;let c=document.createElement("canvas");c.width=z.w,c.height=z.h;let g=c.getContext("2d"),M=g.createImageData(z.w,z.h);for(let P=0;P<z.h;P++)for(let O=0;O<z.w;O++){let F=(P*z.w+O)*(ge+3),L=Ae(.2,.5,z.a[F+o])*Ae(.1,.4,z.a[F+ge])+(o===un?z.a[F+ge+2]:0),N=(P*z.w+O)*4;M.data[N]=M.data[N+1]=M.data[N+2]=Math.round(255*(1-Math.min(1,L))),M.data[N+3]=255}g.putImageData(M,0,0);let b=new ri(c),w=new Fn({color:855309,transparent:!0,opacity:.62,alphaMap:b,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});Cs=new oe(Dt,w),Cs.renderOrder=1,nt.add(Cs)}let Go=(o,c,g)=>{let M=Math.max(0,Math.min(Vt-1.001,c/a*(Vt-1))),b=Math.max(0,Math.min(It-1.001,g/l*(It-1))),w=M|0,P=b|0,O=M-w,F=b-P,L=(N,Y)=>o[Y*Vt+N];return L(w,P)*(1-O)*(1-F)+L(w+1,P)*O*(1-F)+L(w,P+1)*(1-O)*F+L(w+1,P+1)*O*F};function Td(o){let c=Tr;if(!c)return;let g=c.dur?rd(Math.min(1,(o-c.t0)/c.dur)):1,M=g-c.f;c.f=g;for(let b=0;b<Vt*It;b++)Oe.setY(b,c.old[b]+(me[b]-c.old[b])*g);Oe.needsUpdate=!0,Dt.computeVertexNormals(),c.ops.forEach(b=>b(M)),Ue=!0,g>=1&&(Tr=null,Dt.computeBoundingSphere(),Dt.computeBoundingBox(),c.walls.forEach(b=>{b.geometry.dispose(),b.geometry=Li(b.userData.wall)}),c.done())}function pm(o){if(sr.splice(0).forEach(V=>{nt.remove(V),V.material.alphaMap.dispose(),V.material.dispose()}),!o)return;let c=240,g=Math.max(2,Math.round(c*l/a)),M=new Float32Array(c*g);for(let V=0;V<g;V++)for(let $=0;$<c;$++)M[V*c+$]=o($/(c-1)*a,V/(g-1)*l);let b=new Float32Array(M.length);for(let V=0;V<g;V++)for(let $=0;$<c;$++){let Q=0,H=0;for(let ht=-2;ht<=2;ht++)for(let bt=-2;bt<=2;bt++){let Xt=$+bt,j=V+ht;Xt>=0&&j>=0&&Xt<c&&j<g&&(Q+=M[j*c+Xt],H++)}b[V*c+$]=Q/H}let w=!1,P=V=>{let $=document.createElement("canvas");$.width=c,$.height=g;let Q=$.getContext("2d"),H=Q.createImageData(c,g);for(let ht=0;ht<b.length;ht++){let bt=Math.round(255*Math.max(0,Math.min(1,V(b[ht]))));H.data[4*ht]=H.data[4*ht+1]=H.data[4*ht+2]=bt,H.data[4*ht+3]=255,b[ht]>.5&&(w=!0)}return Q.putImageData(H,0,0),new ri($)},O=P(V=>1-Ae(.3,.55,V)),F=P(V=>1-Math.min(1,Math.abs(V-.45)/.07));if(!w){O.dispose(),F.dispose();return}let L=(V,$,Q)=>new Fn({color:V,transparent:!0,opacity:0,alphaMap:$,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-Q,polygonOffsetUnits:-Q*2}),N=new oe(Dt,L(855309,O,3)),Y=new oe(Dt,L(16777215,F,4));N.renderOrder=2,Y.renderOrder=3,nt.add(N),nt.add(Y),sr.push(N,Y);let W=performance.now();sr.fade=V=>{let $=(V-W)/1e3,Q=$<.35?$/.35:$<2.2?1:Math.max(0,1-($-2.2)/1.2);N.material.opacity=.5*Q,Y.material.opacity=.95*Q,Ue=!0,Q<=0&&$>1&&(sr.fade=null,sr.splice(0).forEach(H=>{nt.remove(H),H.material.alphaMap.dispose(),H.material.dispose()}))}}function mm(o,c,g){Tr&&(Tr.dur=0,Td(performance.now()));let M=me,b=me,w=z.a;me=o.hGrid,o.EF&&o.EF.a.length===z.a.length&&(z.a=o.EF.a);let P=(H,ht)=>Go(me,H+a/2,ht+l/2)-Go(b,H+a/2,ht+l/2),O=new Set,F=new Fe,L=[],N=[];nt.traverse(H=>{if(!(H.isMesh||H.isLine||H.isPoints)||H.userData.fix||H.geometry===Dt)return;if(H.userData.wall){N.push(H);return}if(H.isInstancedMesh){let j=[];for(let mt=0;mt<H.count;mt++)H.getMatrixAt(mt,F),j.push(P(F.elements[12],F.elements[14]));L.push(mt=>{for(let ft=0;ft<H.count;ft++)H.getMatrixAt(ft,F),F.elements[13]+=j[ft]*mt,H.setMatrixAt(ft,F);H.instanceMatrix.needsUpdate=!0});return}let ht=H.position;if(H.geometry&&H.geometry.attributes.position&&ht.lengthSq()<1e-9&&H.parent&&H.parent.position.lengthSq()<1e-9){if(O.has(H.geometry))return;O.add(H.geometry);let j=H.geometry.attributes.position,mt=new Float32Array(j.count),ft=!1;for(let vt=0;vt<j.count;vt++)mt[vt]=P(j.getX(vt),j.getZ(vt)),Math.abs(mt[vt])>1e-4&&(ft=!0);ft&&L.push(vt=>{for(let St=0;St<j.count;St++)j.setY(St,j.getY(St)+mt[St]*vt);j.needsUpdate=!0,H.geometry.computeBoundingSphere()});return}let Xt=P(ht.x,ht.z);Math.abs(Xt)>1e-4&&L.push(j=>{ht.y+=Xt*j})}),Di.forEach(H=>{if(H.el.classList.contains("side"))return;let ht=P(H.v.x,H.v.z);Math.abs(ht)>1e-4&&L.push(bt=>{H.v.y+=ht*bt})});let Y=[];(c.notes||[]).forEach(H=>{H.e!=null&&Mh[H.k]!==H.e&&Y.push(H),Mh[H.k]=H.e}),Tr={t0:performance.now(),dur:700,f:0,old:M,ops:L,walls:N,done:()=>pm(g||!Y.length?null:(H,ht)=>{let bt=ge+3,Xt=(Math.round(ht/l*(z.h-1))*z.w+Math.round(H/a*(z.w-1)))*bt,j=0;if(w!==z.a)for(let mt=0;mt<ge;mt++)j=Math.max(j,Math.abs(z.a[Xt+mt]-w[Xt+mt]));return Math.min(1,Math.abs(Go(me,H,ht)-Go(b,H,ht))/1.5+j*4)})},Ue=!0;let W={},V=[];(o.tiles||[]).concat(ir?ir.list.slice(ir.i):[]).forEach(H=>{W[H.k]||(W[H.k]=1,V.push(H))});let $=Y.length?Y:c.notes.filter(H=>H.e!=null),Q=H=>{let ht=1e9;return $.forEach(bt=>{ht=Math.min(ht,Math.hypot(bt.x-H.x,bt.y-H.y))}),ht};V.forEach(H=>{H.d=Q(H)}),V.sort((H,ht)=>H.d-ht.d),ir=V.length?{G:o,list:V,i:0,up:0}:null}function gm(o){let c=ir;if(!c)return;let g=performance.now(),M=Math.min(400,Math.max(14,c.last?(o-c.last)*.6:14));for(c.last=o;c.i<c.list.length&&performance.now()-g<M;){try{c.G.paintTiles([c.list[c.i]])}catch{}c.i++}let b=c.i>=c.list.length;(b||o-c.up>140)&&(c.up=o,Ke.needsUpdate=!0,en.normalMap&&(en.normalMap.needsUpdate=!0),en.userData.mt&&(en.userData.mt.needsUpdate=!0),Ue=!0),b&&(ir=null)}function xm(o){return p||!wr||!o?Promise.resolve(!1):new Promise(c=>{setTimeout(()=>{if(!wr)return c(!1);let M=null;if(!Rs){let b=w=>{if(!w)return null;let P=document.createElement("canvas");return P.width=w.width,P.height=w.height,P.getContext("2d").drawImage(w,0,0),P};Rs={tcv:b(Ke.image),ncv:en.normalMap?b(en.normalMap.image):null,mcv:en.userData.mt?b(en.userData.mt.image):null},Ke.image=Rs.tcv,Rs.ncv&&(en.normalMap.image=Rs.ncv),Rs.mcv&&(en.userData.mt.image=Rs.mcv)}try{M=Qc(document.createElement("div"),Object.assign({},o,{dataView:t.dataView,__ground:1,__into:Rs,__prev:{hGrid:me,EF:z},__hneu:dt}))}catch{M=null}if(!M||!M.hGrid||M.hGrid.length!==me.length)return c(!1);mm(M,o,o.__quick),c(!0)},30)})}function _m(o){_r.forEach(c=>{let g=!o||c.q===o;c.st.visible=c.hd.visible=g,c.sp&&(c.sp.visible=g),c.lo.off=!g,c.lo.el.style.opacity=g?"":"0",c.lo.el.style.pointerEvents=g?"":"none"}),Ue=!0}let Ar=null,Pa=null;function ym(o){o&&o.print&&Pa==null?(Pa=Hn.classList.contains("shut")?1:0,Hn.classList.add("shut"),ci=!0,vn()):!o&&Pa!=null&&(Pa||Hn.classList.remove("shut"),Pa=null,vn()),Bt.forEach(P=>{P.visible=!(o&&o.print)}),Ni.visible=!(o&&o.bg),ma&&(ma.visible=!(o&&o.noref));{let P=o&&o.zoom||1;K.zoom!==P&&(K.zoom=P,K.updateProjectionMatrix())}if(!o){Ar&&(nt.background=Ar,Ar=null),we=!1,js(),ci=!1;return}ci=!0,we=!!o.bg,Ar=Ar||nt.background,nt.background=o.bg?new be(o.bg):Ar;let c=(o.az||0)*Math.PI/180,g=(o.el||41.3)*Math.PI/180,M=new G(Math.sin(c)*Math.cos(g),Math.sin(g),Math.cos(c)*Math.cos(g)),b=Math.tan(K.fov*Math.PI/360),w=(P,O)=>{K.position.copy(P).addScaledVector(M,O),_t.target.copy(P),K.lookAt(P),K.updateMatrixWorld()};if(o.at){let P=o.at[0],O=o.at[1];w(new G(Pt(P),Ft(P,O),qt(O)),Math.max(_t.minDistance,(o.span||190)/2/(b*K.aspect)))}else{let P=new G(0,(xe+vs)/2,0),O=440,F=o.bg?[]:Fo.slice();if(o.bg&&o.band){[-a/2,a/2].forEach(L=>[-l/2,l/2].forEach(N=>F.push(new G(L,xe,N))));for(let L=0;L<=12;L++)[[L/12*a,0],[L/12*a,l],[0,L/12*l],[a,L/12*l]].forEach(N=>F.push(new G(Pt(N[0]),Ft(N[0],N[1])+11,qt(N[1]))));[t.START,t.GOAL].forEach(L=>F.push(new G(Pt(L.x),Ft(L.x,L.y)+40,qt(L.y))))}if(o.bg)for(let L=0;L<=12;L++)[[L/12*a,0],[L/12*a,l/2],[L/12*a,l],[0,L/12*l],[a,L/12*l]].forEach(N=>F.push(new G(Pt(N[0]),Ft(N[0],N[1])+(N[1]?0:10),qt(N[1]))));for(let L=1;L<16;L++)for(let N=1;N<12;N++){let Y=L/16*a,W=N/12*l;F.push(new G(Pt(Y),Ft(Y,W),qt(W)))}for(let L=0;L<8;L++){w(P,O);let N=9,Y=-9,W=9,V=-9;F.forEach(H=>{let ht=H.clone().project(K);N=Math.min(N,ht.x),Y=Math.max(Y,ht.x),W=Math.min(W,ht.y),V=Math.max(V,ht.y)});let $=new G(0,1,0).applyQuaternion(K.quaternion),Q=new G(1,0,0).applyQuaternion(K.quaternion);P.add($.multiplyScalar((W+V)/2*b*O)).add(Q.multiplyScalar((N+Y)/2*b*O*K.aspect)),O*=Math.max(Y-N,(V-W)/(o.band||1))/2/.96}w(P,O)}_t.update(),Ue=!0}function vm(){let o=t.notes.map(w=>[w.x,w.y,1]).concat([[t.GOAL.x,t.GOAL.y,Math.max(4,t.notes.length/5)]]),c=null,g=46*Math.PI/180,M=Math.tan(g),b=Math.max(1,vs-Ie);for(let w=0;w<360;w+=15){if(Math.abs(Math.sin(w*Math.PI/180))>.51)continue;let P=w*Math.PI/180,O=Math.sin(P),F=Math.cos(P),L=0,N=0,Y=0,W=0;o.forEach($=>{N+=$[2];let Q=Ft($[0],$[1])+5;for(let H=4;H<420;H+=4){let ht=$[0]+O*H,bt=$[1]+F*H;if(ht<0||bt<0||ht>a||bt>l)break;if(Ft(ht,bt)>Q+H*M)return}L+=$[2]});for(let $=-1;$<=1;$+=.05){let Q=a/2+F*$*a/2,H=l/2-O*$*l/2;for(;Q>=0&&H>=0&&Q<=a&&H<=l;Q+=O*3,H+=F*3);Y+=Ft(Math.max(0,Math.min(a,Q)),Math.max(0,Math.min(l,H)))-Ie,W++}let V=L/N-.75*Y/W/b-.4*Math.abs(O)-4e-4*Math.min(w,360-w);(!c||V>c.sc)&&(c={sc:V,az:w,seen:L/N})}return c}function Mm(){if(p)return[];let o=4,c=K.position.x+a/2,g=K.position.z+l/2,M=K.position.y,b=(j,mt)=>{let ft=Math.max(0,Math.min(z.w-1,Math.round(j/a*(z.w-1)))),vt=Math.max(0,Math.min(z.h-1,Math.round(mt/l*(z.h-1)))),St=(vt*z.w+ft)*(ge+3);return{p:Ut=>z.a[St+Ut],st:z.a[St+ge],gap:z.a[St+ge+1],rb:z.a[St+ge+2]}},w=(j,mt)=>Math.hypot(Ft(j+2,mt)-Ft(j-2,mt),Ft(j,mt+2)-Ft(j,mt-2))/4,P=(j,mt)=>{let ft=0,vt=0;for(let St=-1;St<=1;St++)for(let Ut=-1;Ut<=1;Ut++)ft+=Ft(j+St*5,mt+Ut*5),vt++;return ft/vt},O=(j,mt)=>{let ft=Ft(j,mt)+1.2,vt=c-j,St=g-mt,Ut=Math.hypot(vt,St),Gt=vt/Ut,At=St/Ut,le=(M-ft)/Ut;if((Ft(j+Gt*3,mt+At*3)-Ft(j,mt))/3>le*.8)return 0;for(let Se=3;Se<Ut;Se+=3){let ce=j+Gt*Se,fe=mt+At*Se;if(ce<0||fe<0||ce>a||fe>l)return 1;if(Ft(ce,fe)>ft+Se*le)return 0}return 1},F=(j,mt,ft,vt)=>{let St=0,Ut=0;for(let Gt=-2;Gt<=2;Gt++)for(let At=-2;At<=2;At++){let le=j+Gt*ft/2,Se=mt+At*ft/2;if(le<0||Se<0||le>a||Se>l){Ut++;continue}St+=vt(le,Se),Ut++}return St/Ut},L=Math.max(1,vs-Ie),N=[],Y=[[t.GOAL.x,t.GOAL.y,34],[t.START.x,t.START.y,20]],W=(j,mt)=>{let ft=Math.hypot(c-j,g-mt),vt=(c-j)/ft,St=(g-mt)/ft;return!ga.some(Ut=>{let Gt=Ut[0]-j,At=Ut[1]-mt,le=Gt*vt+At*St;return le>-4&&le<15&&Math.abs(Gt*St-At*vt)<4.5})},V=(j,mt,ft,vt)=>{let St=N.length;j!=="hinter"&&$(j,(Ut,Gt)=>{let At=mt(Ut,Gt);return At>ft&&W(Ut,Gt)?At:0},ft,vt),N.length===St&&$(j,mt,ft,vt)},$=(j,mt,ft,vt)=>{let St=null;for(let Ut=14;Ut<=l-12;Ut+=o)for(let Gt=14;Gt<=a-14;Gt+=o){if(Y.some(Se=>Math.hypot(Se[0]-Gt,Se[1]-Ut)<Se[2]))continue;let At=mt(Gt,Ut);if(!(At>ft))continue;let le=At*(.3+.7*Ae(8,40,Math.min(Gt,Ut,a-Gt,l-Ut)));St&&le<=St.v||O(Gt,Ut)&&F(Gt,Ut,vt||8,O)>(vt?.75:.6)&&(St={v:le,x:Gt,y:Ut})}St&&(N.push({k:j,at:[St.x,St.y],v:St.v}),Y.push([St.x,St.y,24]))},Q=j=>on.indexOf(j),H=(j,mt,ft)=>{let vt=b(j,mt);return vt.p(ft)>.6&&vt.st>.35?1:0},ht=(j,mt,ft,vt)=>{let St=Q(j);return St<0?()=>0:(Ut,Gt)=>H(Ut,Gt,St)&&F(Ut,Gt,vt||9,(At,le)=>H(At,le,St))>=(ft||.55)?(mt?(vs-P(Ut,Gt))/L:(P(Ut,Gt)-Ie)/L)+.2:0},bt=(j,mt,ft)=>{for(let vt of[1,0])for(let[St,Ut]of[[.9,16],[.95,9],[.75,9],[.55,9]]){let Gt=mt(St,Ut);if(V(j,(At,le)=>!vt||At>34&&le>30&&At<a-34&&le<l-36?Gt(At,le):0,.2,ft),N.some(At=>At.k===j))return}},Xt=(j,mt)=>{let ft=P(j,mt),vt=0;for(let St=0;St<8;St++){let Ut=j+Math.cos(St*Math.PI/4)*20,Gt=mt+Math.sin(St*Math.PI/4)*20;Ut>0&&Gt>0&&Ut<a&&Gt<l&&Ft(Ut,Gt)>ft+2&&vt++}return vt/8};V("rock",(j,mt)=>F(j,mt,6,(ft,vt)=>b(ft,vt).gap>.5?1:0),.3),un>=0&&V("ridge",(j,mt)=>{let ft=F(j,mt,6,(vt,St)=>b(vt,St).rb>.6?1:0);return ft>=.6?ft+(P(j,mt)-Ie)/L*.2:0},.5),un>=0&&!N.some(j=>j.k==="ridge")&&V("ridge",ht(1,0),.2),bt("hole",(j,mt)=>ht(4,1,j,mt),12),bt("raised",(j,mt)=>ht(0,0,j,mt)),bt("hollow",(j,mt)=>{let ft=ht(2,1,j,mt),vt=ht(3,1,j,mt);return(St,Ut)=>{let Gt=Math.max(ft(St,Ut),vt(St,Ut));return Gt?Gt*(.4+.6*Xt(St,Ut)):0}},16),V("canyon",(j,mt)=>{let ft=P(j,mt),vt=0;for(let St=0;St<8;St++){let Ut=St*Math.PI/8,Gt=Math.cos(Ut),At=Math.sin(Ut),le=We=>{let Ln=-1e9;for(let Nn=8;Nn<=24;Nn+=4){let Re=j+Gt*Nn*We,rn=mt+At*Nn*We;if(Re<0||rn<0||Re>a||rn>l)break;Ln=Math.max(Ln,Ft(Re,rn))}return Ln-ft},Se=Math.min(le(1),le(-1));if(Se<5)continue;let ce=0,fe=0;for(let We of[-28,-21,-14,-7,7,14,21,28]){let Ln=j-At*We,Nn=mt+Gt*We,Re=Ln<0||Nn<0||Ln>a||Nn>l?12:Ft(Ln,Nn)-ft;ce=Math.max(ce,Re),fe=Math.max(fe,-Re)}vt=Math.max(vt,Se-ce*1.2-Math.max(0,fe-16)*.8)}return vt},7);{let j=vt=>(St,Ut)=>F(St,Ut,8,(Gt,At)=>{let le=b(Gt,At),Se=w(Gt,At);return le.st<vt&&le.gap<.1&&le.rb<.1&&Se>(vt>.22?.45:.55)?1:0}),mt=Y[0][2],ft=(vt,St)=>{let Ut=(Gt,At)=>W(Gt,At)?vt(Gt,At):0;N.some(Gt=>Gt.k==="scree")||$("scree",Ut,St)};ft(j(.22),.5),Y[0][2]=25,ft(j(.22),.35),ft(j(.34),.5),ft(j(.34),.3),Y[0][2]=mt,N.some(vt=>vt.k==="scree")||$("scree",j(.22),.5)}return V("hinter",(j,mt)=>{let ft=F(j,mt,14,(vt,St)=>b(vt,St).st<.04&&lt(vt,St)>k&&w(vt,St)<.5?1:0);return ft>=.7?ft+Math.min(1,lt(j,mt)/80)*.5:0},.6),N.forEach(j=>{let mt=/hole|hollow|canyon/.test(j.k),ft=(vt,St,Ut)=>Math.max(St,Math.min(Ut,vt));j.el=j.k==="canyon"?58:mt?46:36,j.aim=[ft(j.at[0],48,a-48),ft(j.at[1],mt?40:44,l-(mt?44:50))]}),N}function Sm(o){return K.updateMatrixWorld(),o.map(c=>{let g=new G(Pt(c[0]),Ft(c[0],c[1])+(c[2]||0),qt(c[1])).project(K);return[(g.x+1)/2,(1-g.y)/2]})}return{emo:fm,cluster:Ui,loops:Po,hoses:Hp,_pose:ym,_best:vm,_marks:Mm,_see:Sm,_spots(){return{n:t.notes.map(o=>[o.x,o.y,o.e]),start:[t.START.x,t.START.y],goal:[t.GOAL.x,t.GOAL.y]}},hoseCount(){return th},focusQ:_m,tour:ch,touring(){return!!fn},paused(){return!!fn&&fn.paused!=null},hl(o){kt||(ue.forEach((c,g)=>c.el.classList.toggle("on",g===o)),rt.length&&Ht(o))},setWay(o){o!==va&&(va=o,nn&&ji(),nh(),_h())},walk(o){xd(o)},walking(){return nn?{k:nn.k,i:nn.i,n:nn.st.length-1,names:nn.names.map(o=>typeof o=="string"?o:o.k)}:null},walkStep(o){bs(o)},walkEnd(){ji()},hoverWay(o){Ji(o)},_isFs(){return d.classList.contains("fs")},_fsClose(){d.classList.contains("fs")&&Yn.onclick()},_fsOpen(){d.classList.contains("fs")||Yn.click()},repaint:xm,snap(){return Ct(),B.domElement.toDataURL("image/jpeg",.85)},height(){return d.offsetHeight},dispose:wd}}var $u=new Map;function zp(i){if(!i||i.elev!==void 0)return Promise.resolve();let t=[i.X0,i.Y0,i.k].map(e=>(+e).toFixed(7)).join("|");return $u.has(t)||$u.set(t,Gv(i)),Ku.has(t)||Ku.set(t,Hv(i)),Promise.all([$u.get(t).then(e=>{i.elev=e},()=>{i.elev=null}),Ku.get(t).then(e=>{i.ref=e},()=>{i.ref=null})])}var Ku=new Map;function Hv(i){let s=Math.round(1082.3529411764705),r=340/i.k,a=Math.max(1,Math.min(18,Math.round(Math.log2(1600*1.3/r)))),l,h,u,f,p=()=>{let x=2**a;l=Math.floor(i.X0*x/256),h=Math.floor((i.X0+r)*x/256),u=Math.floor(i.Y0*x/256),f=Math.floor((i.Y0+230/i.k)*x/256)};for(p();(h-l+1)*(f-u+1)>64&&a>1;)a--,p();let m=2**a,d=1600/(r*m),y=s/(230/i.k*m),T="https://server.arcgisonline.com/ArcGIS/rest/services/Reference/",_=x=>new Promise(R=>{let U=document.createElement("canvas");U.width=1600,U.height=s;let C=U.getContext("2d"),k=(h-l+1)*(f-u+1),D=0,v=!1,A=()=>{!v&&--k<=0&&(v=!0,R(D?U:null))};setTimeout(()=>{v||(v=!0,R(D?U:null))},12e3);for(let tt=l;tt<=h;tt++)for(let X=u;X<=f;X++){let J=new Image;J.crossOrigin="anonymous",J.onload=()=>{try{C.drawImage(J,(tt*256-i.X0*m)*d,(X*256-i.Y0*m)*y,256*d+1,256*y+1),D++}catch{}A()},J.onerror=A,J.src=T+x+"/MapServer/tile/"+a+"/"+X+"/"+tt}});return Promise.all([_("World_Transportation"),_("World_Boundaries_and_Places")]).then(([x,R])=>{if(!x&&!R)return null;let U=document.createElement("canvas");U.width=1600,U.height=s;let C=U.getContext("2d");return[x,R].forEach(k=>{k&&C.drawImage(k,0,0)}),U})}function Gv(i){let n=340/i.k,s=Math.max(1,Math.min(15,Math.round(Math.log2(640/n)))),r,a,l,h,u=()=>{let _=2**s;r=Math.floor(i.X0*_/256),a=Math.floor((i.X0+n)*_/256),l=Math.floor(i.Y0*_/256),h=Math.floor((i.Y0+230/i.k)*_/256)};for(u();(a-r+1)*(h-l+1)>36&&s>1;)s--,u();let f=2**s,p=(a-r+1)*256,m=(h-l+1)*256,d=document.createElement("canvas");d.width=p,d.height=m;let y=d.getContext("2d",{willReadFrequently:!0}),T=(a-r+1)*(h-l+1);return new Promise(_=>{let x=T,R=0,U=!1,C=()=>{if(U)return;if(U=!0,R<T)return _(null);let k;try{k=y.getImageData(0,0,p,m).data}catch{return _(null)}let D=new Float32Array(p*m);for(let J=0,et=0;J<D.length;J++,et+=4)D[J]=k[et]*256+k[et+1]+k[et+2]/256-32768;let v=(J,et)=>{let lt=Math.max(0,Math.min(p-1.001,(i.X0+J/i.k)*f-r*256)),q=Math.max(0,Math.min(m-1.001,(i.Y0+et/i.k)*f-l*256)),ct=lt|0,dt=q|0,at=lt-ct,wt=q-dt,ut=(Mt,Et)=>D[Et*p+Mt];return ut(ct,dt)*(1-at)*(1-wt)+ut(ct+1,dt)*at*(1-wt)+ut(ct,dt+1)*(1-at)*wt+ut(ct+1,dt+1)*at*wt},A=1e9,tt=-1e9;for(let J=0;J<=40;J++)for(let et=0;et<=60;et++){let lt=v(et/60*340,J/40*230);A=Math.min(A,lt),tt=Math.max(tt,lt)}if(!isFinite(A)||tt-A>9e3)return _(null);let X=(J,et)=>v(J,et)-A;X.lo=A,X.hi=tt,_(X)};setTimeout(C,12e3);for(let k=r;k<=a;k++)for(let D=l;D<=h;D++){let v=new Image;v.crossOrigin="anonymous",v.onload=()=>{try{y.drawImage(v,(k-r)*256,(D-l)*256),R++}catch{}--x===0&&C()},v.onerror=()=>{--x===0&&C()},v.src="https://s3.amazonaws.com/elevation-tiles-prod/terrarium/"+s+"/"+k+"/"+D+".png"}})}var Bp=!1,kp=["setWay","focusQ","cluster","loops","hoses"];function Vv(i,t){if(!t||!t.place||t.__ground)return Qc(i,t);let e=document.createElement("div");i.appendChild(e);let n={},s=null,r=!1,a=l=>{if(r||!s||!!l==!!t.dataView)return;Bp=!!l;let h=s._isFs();h&&s._fsClose(),s.dispose(),e.innerHTML="",t.dataView=!!l,Promise.resolve(l?zp(t.place):null).then(()=>{if(!r){if(s=Qc(e,t),t.__after)try{t.__after(e)}catch{}kp.forEach(u=>{if(n[u]&&s[u])try{s[u](...n[u])}catch{}}),h&&s._fsOpen()}})};return t.__tog=a,t.dataView=Bp,s=Qc(e,t),new Proxy({},{get(l,h){if(h==="dispose")return()=>{r=!0,s&&s.dispose()};if(kp.includes(h))return(...f)=>(n[h]=f,s[h](...f));let u=s[h];return typeof u=="function"?u.bind(s):u},has(l,h){return h in s}})}window.gsmRelief={mount:Vv,prep:zp,version:"r4"};})();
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
