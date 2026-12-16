(()=>{var tc="187",Vs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ws={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ff=0,nu=1,pf=2;var hr=1,ec=2,ha=3,Xs=0,An=1,Hn=2,ur=0,ua=1,iu=2,su=3,ru=4,mf=5;var dr=100,gf=101,xf=102,_f=103,yf=104,vf=200,Mf=201,Sf=202,bf=203,au=204,ou=205,Ef=206,wf=207,Tf=208,Af=209,Rf=210,Cf=211,Pf=212,If=213,Lf=214,gl=0,xl=1,_l=2,$r=3,yl=4,vl=5,Ml=6,Sl=7,lu=0,Nf=1,Df=2,Vi=0,cu=1,hu=2,uu=3,xo=4,du=5,fu=6,pu=7;var mu=300,fr=301,da=302,nc=303,ic=304,bl=1e3,zi=1001,El=1002,mn=1003,Uf=1004;var _o=1005;var kn=1006,sc=1007;var ds=1008;var qn=1009,gu=1010,xu=1011,fa=1012,rc=1013,Ri=1014,yi=1015,Ci=1016,ac=1017,oc=1018,pr=1020,_u=35902,yu=35899,vu=1021,Mu=1022,Pi=1023,rs=1026,fs=1027,lc=1028,cc=1029,qs=1030,hc=1031;var uc=1033,yo=33776,vo=33777,Mo=33778,So=33779,dc=35840,fc=35841,pc=35842,mc=35843,gc=36196,xc=37492,_c=37496,yc=37488,vc=37489,bo=37490,Mc=37491,Sc=37808,bc=37809,Ec=37810,wc=37811,Tc=37812,Ac=37813,Rc=37814,Cc=37815,Pc=37816,Ic=37817,Lc=37818,Nc=37819,Dc=37820,Uc=37821,Oc=36492,Fc=36494,Bc=36495,kc=36283,zc=36284,Eo=36285,Hc=36286;var Ja=2300,wl=2301,pl=2302,Zh=2303,Jh=2400,$h=2401,Kh=2402;var Of=3200;var Gc=0,Ff=1,ps="",an="srgb",$a="srgb-linear",Ka="linear",ze="srgb";var ml=7680;var Bf=519,kf=512,zf=513,Hf=514,Su=515,Gf=516,Vf=517,bu=518,Eu=519,Wf=35044;var wu="300 es",mi=2e3,Kr=2001;function Pm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Im(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ja(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xf(){let i=ja("canvas");return i.style.display="block",i}var Nd={},jr=null;function Tu(...i){let t="THREE."+i.shift();jr?jr("log",t,...i):console.log(t,...i)}function qf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function oe(...i){i=qf(i);let t="THREE."+i.shift();if(jr)jr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function fe(...i){i=qf(i);let t="THREE."+i.shift();if(jr)jr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Wa(...i){let t=i.join(" ");t in Nd||(Nd[t]=!0,oe(...i))}function Yf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Zf={[gl]:gl,[_l]:Ml,[yl]:yl,[$r]:vl,[xl]:xl,[Ml]:_l,[Sl]:Sl,[vl]:$r},Ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dd=1234567,Xa=Math.PI/180,Qr=180/Math.PI;function pa(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]+"-"+In[t&255]+In[t>>8&255]+"-"+In[t>>16&15|64]+In[t>>24&255]+"-"+In[e&63|128]+In[e>>8&255]+"-"+In[e>>16&255]+In[e>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function Ee(i,t,e){return Math.max(t,Math.min(e,i))}function Au(i,t){return(i%t+t)%t}function Lm(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Nm(i,t,e){return i!==t?(e-i)/(t-i):0}function qa(i,t,e){return(1-e)*i+e*t}function Dm(i,t,e,n){return qa(i,t,1-Math.exp(-e*n))}function Um(i,t=1){return t-Math.abs(Au(i,t*2)-t)}function Om(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Fm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Bm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function km(i,t){return i+Math.random()*(t-i)}function zm(i){return i*(.5-Math.random())}function Hm(i){i!==void 0&&(Dd=i);let t=Dd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Gm(i){return i*Xa}function Vm(i){return i*Qr}function Wm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Xm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ru(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function qm(i,t,e,n,s){let r=Math.cos,a=Math.sin,l=r(e/2),h=a(e/2),u=r((t+n)/2),f=a((t+n)/2),p=r((t-n)/2),m=a((t-n)/2),d=r((n-t)/2),y=a((n-t)/2);switch(s){case"XYX":i.set(l*f,h*p,h*m,l*u);break;case"YZY":i.set(h*m,l*f,h*p,l*u);break;case"ZXZ":i.set(h*p,h*m,l*f,l*u);break;case"XZX":i.set(l*f,h*y,h*d,l*u);break;case"YXY":i.set(h*d,l*f,h*y,l*u);break;case"ZYZ":i.set(h*y,h*d,l*f,l*u);break;default:oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Cu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jf(i,t){if(t.constructor===Float32Array)return i;let e=Cu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function $f(i,t){if(t.constructor===Float32Array)return i;let e=Cu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Pu={DEG2RAD:Xa,RAD2DEG:Qr,generateUUID:pa,clamp:Ee,euclideanModulo:Au,mapLinear:Lm,inverseLerp:Nm,lerp:qa,damp:Dm,pingpong:Um,smoothstep:Om,smootherstep:Fm,randInt:Bm,randFloat:km,randFloatSpread:zm,seededRandom:Hm,degToRad:Gm,radToDeg:Vm,isPowerOfTwo:Wm,ceilPowerOfTwo:Xm,floorPowerOfTwo:Ru,setQuaternionFromProperEuler:qm,normalize:$f,denormalize:Jf},Zt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ii=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let h=n[s+0],u=n[s+1],f=n[s+2],p=n[s+3],m=r[a+0],d=r[a+1],y=r[a+2],T=r[a+3];if(p!==T||h!==m||u!==d||f!==y){let _=h*m+u*d+f*y+p*T;_<0&&(m=-m,d=-d,y=-y,T=-T,_=-_);let x=1-l;if(_<.9995){let R=Math.acos(_),N=Math.sin(R);x=Math.sin(x*R)/N,l=Math.sin(l*R)/N,h=h*x+m*l,u=u*x+d*l,f=f*x+y*l,p=p*x+T*l}else{h=h*x+m*l,u=u*x+d*l,f=f*x+y*l,p=p*x+T*l;let R=1/Math.sqrt(h*h+u*u+f*f+p*p);h*=R,u*=R,f*=R,p*=R}}t[e]=h,t[e+1]=u,t[e+2]=f,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],h=n[s+1],u=n[s+2],f=n[s+3],p=r[a],m=r[a+1],d=r[a+2],y=r[a+3];return t[e]=l*y+f*p+h*d-u*m,t[e+1]=h*y+f*m+u*p-l*d,t[e+2]=u*y+f*d+l*m-h*p,t[e+3]=f*y-l*p-h*m-u*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,h=Math.sin,u=l(n/2),f=l(s/2),p=l(r/2),m=h(n/2),d=h(s/2),y=h(r/2);switch(a){case"XYZ":this._x=m*f*p+u*d*y,this._y=u*d*p-m*f*y,this._z=u*f*y+m*d*p,this._w=u*f*p-m*d*y;break;case"YXZ":this._x=m*f*p+u*d*y,this._y=u*d*p-m*f*y,this._z=u*f*y-m*d*p,this._w=u*f*p+m*d*y;break;case"ZXY":this._x=m*f*p-u*d*y,this._y=u*d*p+m*f*y,this._z=u*f*y+m*d*p,this._w=u*f*p-m*d*y;break;case"ZYX":this._x=m*f*p-u*d*y,this._y=u*d*p+m*f*y,this._z=u*f*y-m*d*p,this._w=u*f*p+m*d*y;break;case"YZX":this._x=m*f*p+u*d*y,this._y=u*d*p+m*f*y,this._z=u*f*y-m*d*p,this._w=u*f*p-m*d*y;break;case"XZY":this._x=m*f*p-u*d*y,this._y=u*d*p-m*f*y,this._z=u*f*y+m*d*p,this._w=u*f*p+m*d*y;break;default:oe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],h=e[9],u=e[2],f=e[6],p=e[10],m=n+l+p;if(m>0){let d=.5/Math.sqrt(m+1);this._w=.25/d,this._x=(f-h)*d,this._y=(r-u)*d,this._z=(a-s)*d}else if(n>l&&n>p){let d=2*Math.sqrt(1+n-l-p);this._w=(f-h)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+u)/d}else if(l>p){let d=2*Math.sqrt(1+l-n-p);this._w=(r-u)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(h+f)/d}else{let d=2*Math.sqrt(1+p-n-l);this._w=(a-s)/d,this._x=(r+u)/d,this._y=(h+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,h=e._y,u=e._z,f=e._w;return this._x=n*f+a*l+s*u-r*h,this._y=s*f+a*h+r*l-n*u,this._z=r*f+a*u+n*h-s*l,this._w=a*f-n*l-s*h-r*u,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let h=1-e;if(l<.9995){let u=Math.acos(l),f=Math.sin(u);h=Math.sin(h*u)/f,e=Math.sin(e*u)/f,this._x=this._x*h+n*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+a*e,this._onChangeCallback()}else this._x=this._x*h+n*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ud.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ud.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,h=t.w,u=2*(a*s-l*n),f=2*(l*e-r*s),p=2*(r*n-a*e);return this.x=e+h*u+a*p-l*f,this.y=n+h*f+l*u-r*p,this.z=s+h*p+r*f-a*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,h=e.z;return this.x=s*h-r*l,this.y=r*a-n*h,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Eh.copy(this).projectOnVector(t),this.sub(Eh)}reflect(t){return this.sub(Eh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Eh=new G,Ud=new ii,_e=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,l,h,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,h,u)}set(t,e,n,s,r,a,l,h,u){let f=this.elements;return f[0]=t,f[1]=s,f[2]=l,f[3]=e,f[4]=r,f[5]=h,f[6]=n,f[7]=a,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],h=n[6],u=n[1],f=n[4],p=n[7],m=n[2],d=n[5],y=n[8],T=s[0],_=s[3],x=s[6],R=s[1],N=s[4],C=s[7],B=s[2],L=s[5],v=s[8];return r[0]=a*T+l*R+h*B,r[3]=a*_+l*N+h*L,r[6]=a*x+l*C+h*v,r[1]=u*T+f*R+p*B,r[4]=u*_+f*N+p*L,r[7]=u*x+f*C+p*v,r[2]=m*T+d*R+y*B,r[5]=m*_+d*N+y*L,r[8]=m*x+d*C+y*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],h=t[6],u=t[7],f=t[8];return e*a*f-e*l*u-n*r*f+n*l*h+s*r*u-s*a*h}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],h=t[6],u=t[7],f=t[8],p=f*a-l*u,m=l*h-f*r,d=u*r-a*h,y=e*p+n*m+s*d;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/y;return t[0]=p*T,t[1]=(s*u-f*n)*T,t[2]=(l*n-s*a)*T,t[3]=m*T,t[4]=(f*e-s*h)*T,t[5]=(s*r-l*e)*T,t[6]=d*T,t[7]=(n*h-u*e)*T,t[8]=(a*e-n*r)*T,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let h=Math.cos(r),u=Math.sin(r);return this.set(n*h,n*u,-n*(h*a+u*l)+a+t,-s*u,s*h,-s*(-u*a+h*l)+l+e,0,0,1),this}scale(t,e){return Wa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wh.makeScale(t,e)),this}rotate(t){return Wa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wh.makeRotation(-t)),this}translate(t,e){return Wa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},wh=new _e,Od=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fd=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ym(){let i={enabled:!0,workingColorSpace:$a,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ze&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ze&&(s.r=Jr(s.r),s.g=Jr(s.g),s.b=Jr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ps?Ka:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$a]:{primaries:t,whitePoint:n,transfer:Ka,toXYZ:Od,fromXYZ:Fd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:t,whitePoint:n,transfer:ze,toXYZ:Od,fromXYZ:Fd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),i}var Pe=Ym();function ss(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Jr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ur,Tl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ur===void 0&&(Ur=ja("canvas")),Ur.width=t.width,Ur.height=t.height;let s=Ur.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ur}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ja("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ss(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ss(e[n]/255)*255):e[n]=ss(e[n]);return{data:e,width:t.width,height:t.height}}else return oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Zm=0,ta=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=pa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Th(s[a].image)):r.push(Th(s[a]))}else r=Th(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Th(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Tl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(oe("Texture: Unable to serialize Texture."),{})}var Jm=0,Ah=new G,zn=class i extends Ti{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=zi,s=zi,r=kn,a=ds,l=Pi,h=qn,u=i.DEFAULT_ANISOTROPY,f=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=pa(),this.name="",this.source=new ta(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=h,this.offset=new Zt(0,0),this.repeat=new Zt(1,1),this.center=new Zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ah).x}get height(){return this.source.getSize(Ah).y}get depth(){return this.source.getSize(Ah).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){oe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){oe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bl:t.x=t.x-Math.floor(t.x);break;case zi:t.x=t.x<0?0:1;break;case El:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bl:t.y=t.y-Math.floor(t.y);break;case zi:t.y=t.y<0?0:1;break;case El:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=mu;zn.DEFAULT_ANISOTROPY=1;var nn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,h=t.elements,u=h[0],f=h[4],p=h[8],m=h[1],d=h[5],y=h[9],T=h[2],_=h[6],x=h[10];if(Math.abs(f-m)<.01&&Math.abs(p-T)<.01&&Math.abs(y-_)<.01){if(Math.abs(f+m)<.1&&Math.abs(p+T)<.1&&Math.abs(y+_)<.1&&Math.abs(u+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let N=(u+1)/2,C=(d+1)/2,B=(x+1)/2,L=(f+m)/4,v=(p+T)/4,A=(y+_)/4;return N>C&&N>B?N<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(N),s=L/n,r=v/n):C>B?C<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),n=L/s,r=A/s):B<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(B),n=v/r,s=A/r),this.set(n,s,r,e),this}let R=Math.sqrt((_-y)*(_-y)+(p-T)*(p-T)+(m-f)*(m-f));return Math.abs(R)<.001&&(R=1),this.x=(_-y)/R,this.y=(p-T)/R,this.z=(m-f)/R,this.w=Math.acos((u+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this.w=Ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this.w=Ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Al=class extends Ti{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new nn(0,0,t,e),this.scissorTest=!1,this.viewport=new nn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new zn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:kn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ta(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends Al{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qa=class extends zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rl=class extends zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Oe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,l,h,u,f,p,m,d,y,T,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,h,u,f,p,m,d,y,T,_)}set(t,e,n,s,r,a,l,h,u,f,p,m,d,y,T,_){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=l,x[13]=h,x[2]=u,x[6]=f,x[10]=p,x[14]=m,x[3]=d,x[7]=y,x[11]=T,x[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Or.setFromMatrixColumn(t,0).length(),r=1/Or.setFromMatrixColumn(t,1).length(),a=1/Or.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),h=Math.cos(s),u=Math.sin(s),f=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let m=a*f,d=a*p,y=l*f,T=l*p;e[0]=h*f,e[4]=-h*p,e[8]=u,e[1]=d+y*u,e[5]=m-T*u,e[9]=-l*h,e[2]=T-m*u,e[6]=y+d*u,e[10]=a*h}else if(t.order==="YXZ"){let m=h*f,d=h*p,y=u*f,T=u*p;e[0]=m+T*l,e[4]=y*l-d,e[8]=a*u,e[1]=a*p,e[5]=a*f,e[9]=-l,e[2]=d*l-y,e[6]=T+m*l,e[10]=a*h}else if(t.order==="ZXY"){let m=h*f,d=h*p,y=u*f,T=u*p;e[0]=m-T*l,e[4]=-a*p,e[8]=y+d*l,e[1]=d+y*l,e[5]=a*f,e[9]=T-m*l,e[2]=-a*u,e[6]=l,e[10]=a*h}else if(t.order==="ZYX"){let m=a*f,d=a*p,y=l*f,T=l*p;e[0]=h*f,e[4]=y*u-d,e[8]=m*u+T,e[1]=h*p,e[5]=T*u+m,e[9]=d*u-y,e[2]=-u,e[6]=l*h,e[10]=a*h}else if(t.order==="YZX"){let m=a*h,d=a*u,y=l*h,T=l*u;e[0]=h*f,e[4]=T-m*p,e[8]=y*p+d,e[1]=p,e[5]=a*f,e[9]=-l*f,e[2]=-u*f,e[6]=d*p+y,e[10]=m-T*p}else if(t.order==="XZY"){let m=a*h,d=a*u,y=l*h,T=l*u;e[0]=h*f,e[4]=-p,e[8]=u*f,e[1]=m*p+T,e[5]=a*f,e[9]=d*p-y,e[2]=y*p-d,e[6]=l*f,e[10]=T*p+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($m,t,Km)}lookAt(t,e,n){let s=this.elements;return Qn.subVectors(t,e),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),Is.crossVectors(n,Qn),Is.lengthSq()===0&&(Math.abs(n.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),Is.crossVectors(n,Qn)),Is.normalize(),Xo.crossVectors(Qn,Is),s[0]=Is.x,s[4]=Xo.x,s[8]=Qn.x,s[1]=Is.y,s[5]=Xo.y,s[9]=Qn.y,s[2]=Is.z,s[6]=Xo.z,s[10]=Qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],h=n[8],u=n[12],f=n[1],p=n[5],m=n[9],d=n[13],y=n[2],T=n[6],_=n[10],x=n[14],R=n[3],N=n[7],C=n[11],B=n[15],L=s[0],v=s[4],A=s[8],K=s[12],V=s[1],J=s[5],tt=s[9],lt=s[13],X=s[2],ot=s[6],ht=s[10],rt=s[14],vt=s[3],ct=s[7],xt=s[11],yt=s[15];return r[0]=a*L+l*V+h*X+u*vt,r[4]=a*v+l*J+h*ot+u*ct,r[8]=a*A+l*tt+h*ht+u*xt,r[12]=a*K+l*lt+h*rt+u*yt,r[1]=f*L+p*V+m*X+d*vt,r[5]=f*v+p*J+m*ot+d*ct,r[9]=f*A+p*tt+m*ht+d*xt,r[13]=f*K+p*lt+m*rt+d*yt,r[2]=y*L+T*V+_*X+x*vt,r[6]=y*v+T*J+_*ot+x*ct,r[10]=y*A+T*tt+_*ht+x*xt,r[14]=y*K+T*lt+_*rt+x*yt,r[3]=R*L+N*V+C*X+B*vt,r[7]=R*v+N*J+C*ot+B*ct,r[11]=R*A+N*tt+C*ht+B*xt,r[15]=R*K+N*lt+C*rt+B*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],h=t[9],u=t[13],f=t[2],p=t[6],m=t[10],d=t[14],y=t[3],T=t[7],_=t[11],x=t[15],R=h*d-u*m,N=l*d-u*p,C=l*m-h*p,B=a*d-u*f,L=a*m-h*f,v=a*p-l*f;return e*(T*R-_*N+x*C)-n*(y*R-_*B+x*L)+s*(y*N-T*B+x*v)-r*(y*C-T*L+_*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],h=t[2],u=t[6],f=t[10];return e*(a*f-l*u)-n*(r*f-l*h)+s*(r*u-a*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],h=t[6],u=t[7],f=t[8],p=t[9],m=t[10],d=t[11],y=t[12],T=t[13],_=t[14],x=t[15],R=e*l-n*a,N=e*h-s*a,C=e*u-r*a,B=n*h-s*l,L=n*u-r*l,v=s*u-r*h,A=f*T-p*y,K=f*_-m*y,V=f*x-d*y,J=p*_-m*T,tt=p*x-d*T,lt=m*x-d*_,X=R*lt-N*tt+C*J+B*V-L*K+v*A;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ot=1/X;return t[0]=(l*lt-h*tt+u*J)*ot,t[1]=(s*tt-n*lt-r*J)*ot,t[2]=(T*v-_*L+x*B)*ot,t[3]=(m*L-p*v-d*B)*ot,t[4]=(h*V-a*lt-u*K)*ot,t[5]=(e*lt-s*V+r*K)*ot,t[6]=(_*C-y*v-x*N)*ot,t[7]=(f*v-m*C+d*N)*ot,t[8]=(a*tt-l*V+u*A)*ot,t[9]=(n*V-e*tt-r*A)*ot,t[10]=(y*L-T*C+x*R)*ot,t[11]=(p*C-f*L-d*R)*ot,t[12]=(l*K-a*J-h*A)*ot,t[13]=(e*J-n*K+s*A)*ot,t[14]=(T*N-y*B-_*R)*ot,t[15]=(f*B-p*N+m*R)*ot,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,h=t.z,u=r*a,f=r*l;return this.set(u*a+n,u*l-s*h,u*h+s*l,0,u*l+s*h,f*l+n,f*h-s*a,0,u*h-s*l,f*h+s*a,r*h*h+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,h=e._w,u=r+r,f=a+a,p=l+l,m=r*u,d=r*f,y=r*p,T=a*f,_=a*p,x=l*p,R=h*u,N=h*f,C=h*p,B=n.x,L=n.y,v=n.z;return s[0]=(1-(T+x))*B,s[1]=(d+C)*B,s[2]=(y-N)*B,s[3]=0,s[4]=(d-C)*L,s[5]=(1-(m+x))*L,s[6]=(_+R)*L,s[7]=0,s[8]=(y+N)*v,s[9]=(_-R)*v,s[10]=(1-(m+T))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Or.set(s[0],s[1],s[2]).length(),l=Or.set(s[4],s[5],s[6]).length(),h=Or.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Si.copy(this);let u=1/a,f=1/l,p=1/h;return Si.elements[0]*=u,Si.elements[1]*=u,Si.elements[2]*=u,Si.elements[4]*=f,Si.elements[5]*=f,Si.elements[6]*=f,Si.elements[8]*=p,Si.elements[9]*=p,Si.elements[10]*=p,e.setFromRotationMatrix(Si),n.x=a,n.y=l,n.z=h,this}makePerspective(t,e,n,s,r,a,l=mi,h=!1){let u=this.elements,f=2*r/(e-t),p=2*r/(n-s),m=(e+t)/(e-t),d=(n+s)/(n-s),y,T;if(h)y=r/(a-r),T=a*r/(a-r);else if(l===mi)y=-(a+r)/(a-r),T=-2*a*r/(a-r);else if(l===Kr)y=-a/(a-r),T=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=f,u[4]=0,u[8]=m,u[12]=0,u[1]=0,u[5]=p,u[9]=d,u[13]=0,u[2]=0,u[6]=0,u[10]=y,u[14]=T,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=mi,h=!1){let u=this.elements,f=2/(e-t),p=2/(n-s),m=-(e+t)/(e-t),d=-(n+s)/(n-s),y,T;if(h)y=1/(a-r),T=a/(a-r);else if(l===mi)y=-2/(a-r),T=-(a+r)/(a-r);else if(l===Kr)y=-1/(a-r),T=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=f,u[4]=0,u[8]=0,u[12]=m,u[1]=0,u[5]=p,u[9]=0,u[13]=d,u[2]=0,u[6]=0,u[10]=y,u[14]=T,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Or=new G,Si=new Oe,$m=new G(0,0,0),Km=new G(1,1,1),Is=new G,Xo=new G,Qn=new G,Bd=new Oe,kd=new ii,as=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],h=s[1],u=s[5],f=s[9],p=s[2],m=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(h,u)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Ee(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(m,d),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Ee(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-Ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,u),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kd.setFromEuler(this),this.setFromQuaternion(kd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};as.DEFAULT_ORDER="XYZ";var ea=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},jm=0,zd=new G,Fr=new ii,Qi=new Oe,qo=new G,Fa=new G,Qm=new G,tg=new ii,Hd=new G(1,0,0),Gd=new G(0,1,0),Vd=new G(0,0,1),Wd={type:"added"},eg={type:"removed"},Br={type:"childadded",child:null},Rh={type:"childremoved",child:null},yn=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=pa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new as,n=new ii,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Oe},normalMatrix:{value:new _e}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fr.setFromAxisAngle(t,e),this.quaternion.multiply(Fr),this}rotateOnWorldAxis(t,e){return Fr.setFromAxisAngle(t,e),this.quaternion.premultiply(Fr),this}rotateX(t){return this.rotateOnAxis(Hd,t)}rotateY(t){return this.rotateOnAxis(Gd,t)}rotateZ(t){return this.rotateOnAxis(Vd,t)}translateOnAxis(t,e){return zd.copy(t).applyQuaternion(this.quaternion),this.position.add(zd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hd,t)}translateY(t){return this.translateOnAxis(Gd,t)}translateZ(t){return this.translateOnAxis(Vd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qo.copy(t):qo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(Fa,qo,this.up):Qi.lookAt(qo,Fa,this.up),this.quaternion.setFromRotationMatrix(Qi),s&&(Qi.extractRotation(s.matrixWorld),Fr.setFromRotationMatrix(Qi),this.quaternion.premultiply(Fr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(fe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wd),Br.child=t,this.dispatchEvent(Br),Br.child=null):fe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(eg),Rh.child=t,this.dispatchEvent(Rh),Rh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wd),Br.child=t,this.dispatchEvent(Br),Br.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fa,t,Qm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fa,tg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,h){return l[h.uuid]===void 0&&(l[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let h=l.shapes;if(Array.isArray(h))for(let u=0,f=h.length;u<f;u++){let p=h[u];r(t.shapes,p)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let h=0,u=this.material.length;h<u;h++)l.push(r(t.materials,this.material[h]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let h=this.animations[l];s.animations.push(r(t.animations,h))}}if(e){let l=a(t.geometries),h=a(t.materials),u=a(t.textures),f=a(t.images),p=a(t.shapes),m=a(t.skeletons),d=a(t.animations),y=a(t.nodes);l.length>0&&(n.geometries=l),h.length>0&&(n.materials=h),u.length>0&&(n.textures=u),f.length>0&&(n.images=f),p.length>0&&(n.shapes=p),m.length>0&&(n.skeletons=m),d.length>0&&(n.animations=d),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(l){let h=[];for(let u in l){let f=l[u];delete f.metadata,h.push(f)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};yn.DEFAULT_UP=new G(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ni=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ng={type:"move"},na=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ni,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ni,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ni,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,h=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){a=!0;for(let T of t.hand.values()){let _=e.getJointPose(T,n),x=this._getHandJoint(u,T);_!==null&&(x.matrix.fromArray(_.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=_.radius),x.visible=_!==null}let f=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],m=f.position.distanceTo(p.position),d=.02,y=.005;u.inputState.pinching&&m>d+y?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&m<=d-y&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(ng)))}return l!==null&&(l.visible=s!==null),h!==null&&(h.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ni;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ls={h:0,s:0,l:0},Yo={h:0,s:0,l:0};function Ch(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var xe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Pe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Pe.workingColorSpace){if(t=Au(t,1),e=Ee(e,0,1),n=Ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ch(a,r,t+1/3),this.g=Ch(a,r,t),this.b=Ch(a,r,t-1/3)}return Pe.colorSpaceToWorking(this,s),this}setStyle(t,e=an){function n(r){r!==void 0&&parseFloat(r)<1&&oe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:oe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);oe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){let n=Kf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):oe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}copyLinearToSRGB(t){return this.r=Jr(t.r),this.g=Jr(t.g),this.b=Jr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return Pe.workingToColorSpace(Ln.copy(this),t),Math.round(Ee(Ln.r*255,0,255))*65536+Math.round(Ee(Ln.g*255,0,255))*256+Math.round(Ee(Ln.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Pe.workingColorSpace){Pe.workingToColorSpace(Ln.copy(this),e);let n=Ln.r,s=Ln.g,r=Ln.b,a=Math.max(n,s,r),l=Math.min(n,s,r),h,u,f=(l+a)/2;if(l===a)h=0,u=0;else{let p=a-l;switch(u=f<=.5?p/(a+l):p/(2-a-l),a){case n:h=(s-r)/p+(s<r?6:0);break;case s:h=(r-n)/p+2;break;case r:h=(n-s)/p+4;break}h/=6}return t.h=h,t.s=u,t.l=f,t}getRGB(t,e=Pe.workingColorSpace){return Pe.workingToColorSpace(Ln.copy(this),e),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t=an){Pe.workingToColorSpace(Ln.copy(this),t);let e=Ln.r,n=Ln.g,s=Ln.b;return t!==an?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ls),this.setHSL(Ls.h+t,Ls.s+e,Ls.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ls),t.getHSL(Yo);let n=qa(Ls.h,Yo.h,e),s=qa(Ls.s,Yo.s,e),r=qa(Ls.l,Yo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new xe;xe.NAMES=Kf;var ia=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new as,this.environmentIntensity=1,this.environmentRotation=new as,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},bi=new G,ts=new G,Ph=new G,es=new G,kr=new G,zr=new G,Xd=new G,Ih=new G,Lh=new G,Nh=new G,Dh=new nn,Uh=new nn,Oh=new nn,Os=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),bi.subVectors(t,e),s.cross(bi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){bi.subVectors(s,e),ts.subVectors(n,e),Ph.subVectors(t,e);let a=bi.dot(bi),l=bi.dot(ts),h=bi.dot(Ph),u=ts.dot(ts),f=ts.dot(Ph),p=a*u-l*l;if(p===0)return r.set(0,0,0),null;let m=1/p,d=(u*h-l*f)*m,y=(a*f-l*h)*m;return r.set(1-d-y,y,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,es)===null?!1:es.x>=0&&es.y>=0&&es.x+es.y<=1}static getInterpolation(t,e,n,s,r,a,l,h){return this.getBarycoord(t,e,n,s,es)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,es.x),h.addScaledVector(a,es.y),h.addScaledVector(l,es.z),h)}static getInterpolatedAttribute(t,e,n,s,r,a){return Dh.setScalar(0),Uh.setScalar(0),Oh.setScalar(0),Dh.fromBufferAttribute(t,e),Uh.fromBufferAttribute(t,n),Oh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Dh,r.x),a.addScaledVector(Uh,r.y),a.addScaledVector(Oh,r.z),a}static isFrontFacing(t,e,n,s){return bi.subVectors(n,e),ts.subVectors(t,e),bi.cross(ts).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bi.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),bi.cross(ts).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;kr.subVectors(s,n),zr.subVectors(r,n),Ih.subVectors(t,n);let h=kr.dot(Ih),u=zr.dot(Ih);if(h<=0&&u<=0)return e.copy(n);Lh.subVectors(t,s);let f=kr.dot(Lh),p=zr.dot(Lh);if(f>=0&&p<=f)return e.copy(s);let m=h*p-f*u;if(m<=0&&h>=0&&f<=0&&h-f>0)return a=h/(h-f),e.copy(n).addScaledVector(kr,a);Nh.subVectors(t,r);let d=kr.dot(Nh),y=zr.dot(Nh);if(y>=0&&d<=y)return e.copy(r);let T=d*u-h*y;if(T<=0&&u>=0&&y<=0)return l=u/(u-y),e.copy(n).addScaledVector(zr,l);let _=f*y-d*p;if(_<=0&&p-f>=0&&d-y>=0)return Xd.subVectors(r,s),l=(p-f)/(p-f+(d-y)),e.copy(s).addScaledVector(Xd,l);let x=1/(_+T+m);return a=T*x,l=m*x,e.copy(n).addScaledVector(kr,a).addScaledVector(zr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Hi=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,Ei):Ei.fromBufferAttribute(r,a),Ei.applyMatrix4(t.matrixWorld),this.expandByPoint(Ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zo.copy(n.boundingBox)),Zo.applyMatrix4(t.matrixWorld),this.union(Zo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ei),Ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ba),Jo.subVectors(this.max,Ba),Hr.subVectors(t.a,Ba),Gr.subVectors(t.b,Ba),Vr.subVectors(t.c,Ba),Ns.subVectors(Gr,Hr),Ds.subVectors(Vr,Gr),rr.subVectors(Hr,Vr);let e=[0,-Ns.z,Ns.y,0,-Ds.z,Ds.y,0,-rr.z,rr.y,Ns.z,0,-Ns.x,Ds.z,0,-Ds.x,rr.z,0,-rr.x,-Ns.y,Ns.x,0,-Ds.y,Ds.x,0,-rr.y,rr.x,0];return!Fh(e,Hr,Gr,Vr,Jo)||(e=[1,0,0,0,1,0,0,0,1],!Fh(e,Hr,Gr,Vr,Jo))?!1:($o.crossVectors(Ns,Ds),e=[$o.x,$o.y,$o.z],Fh(e,Hr,Gr,Vr,Jo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ns),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ns=[new G,new G,new G,new G,new G,new G,new G,new G],Ei=new G,Zo=new Hi,Hr=new G,Gr=new G,Vr=new G,Ns=new G,Ds=new G,rr=new G,Ba=new G,Jo=new G,$o=new G,ar=new G;function Fh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ar.fromArray(i,r);let l=s.x*Math.abs(ar.x)+s.y*Math.abs(ar.y)+s.z*Math.abs(ar.z),h=t.dot(ar),u=e.dot(ar),f=n.dot(ar);if(Math.max(-Math.max(h,u,f),Math.min(h,u,f))>l)return!1}return!0}var pn=new G,Ko=new Zt,ig=0,wi=class extends Ti{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ig++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Wf,this.updateRanges=[],this.gpuType=yi,this.version=0,this._normalizationScale=t!==void 0?Cu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ko.fromBufferAttribute(this,e),Ko.applyMatrix3(t),this.setXY(e,Ko.x,Ko.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix3(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$f(t,this.array)}};var to=class extends wi{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var eo=class extends wi{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ge=class extends wi{constructor(t,e,n){super(new Float32Array(t),e,n)}},sg=new Hi,ka=new G,Bh=new G,os=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):sg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ka.subVectors(t,this.center);let e=ka.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ka,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ka.copy(t.center).add(Bh)),this.expandByPoint(ka.copy(t.center).sub(Bh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},rg=0,pi=new Oe,kh=new yn,Wr=new G,ti=new Hi,za=new Hi,wn=new G,Tn=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=pa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pm(t)?eo:to)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new _e().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return pi.makeRotationFromQuaternion(t),this.applyMatrix4(pi),this}rotateX(t){return pi.makeRotationX(t),this.applyMatrix4(pi),this}rotateY(t){return pi.makeRotationY(t),this.applyMatrix4(pi),this}rotateZ(t){return pi.makeRotationZ(t),this.applyMatrix4(pi),this}translate(t,e,n){return pi.makeTranslation(t,e,n),this.applyMatrix4(pi),this}scale(t,e,n){return pi.makeScale(t,e,n),this.applyMatrix4(pi),this}lookAt(t){return kh.lookAt(t),kh.updateMatrix(),this.applyMatrix4(kh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wr).negate(),this.translate(Wr.x,Wr.y,Wr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ge(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ti.setFromBufferAttribute(r),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new os);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(ti.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];za.setFromBufferAttribute(l),this.morphTargetsRelative?(wn.addVectors(ti.min,za.min),ti.expandByPoint(wn),wn.addVectors(ti.max,za.max),ti.expandByPoint(wn)):(ti.expandByPoint(za.min),ti.expandByPoint(za.max))}ti.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)wn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(wn));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],h=this.morphTargetsRelative;for(let u=0,f=l.count;u<f;u++)wn.fromBufferAttribute(l,u),h&&(Wr.fromBufferAttribute(t,u),wn.add(Wr)),s=Math.max(s,n.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new wi(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],h=[],u=new Uint8Array(n.count);for(let K=0;K<n.count;K++)l[K]=new G,h[K]=new G;let f=new G,p=new G,m=new G,d=new Zt,y=new Zt,T=new Zt,_=new G,x=new G;function R(K,V,J){u[K]=u[V]=u[J]=1,f.fromBufferAttribute(n,K),p.fromBufferAttribute(n,V),m.fromBufferAttribute(n,J),d.fromBufferAttribute(r,K),y.fromBufferAttribute(r,V),T.fromBufferAttribute(r,J),p.sub(f),m.sub(f),y.sub(d),T.sub(d);let tt=1/(y.x*T.y-T.x*y.y);isFinite(tt)&&(_.copy(p).multiplyScalar(T.y).addScaledVector(m,-y.y).multiplyScalar(tt),x.copy(m).multiplyScalar(y.x).addScaledVector(p,-T.x).multiplyScalar(tt),l[K].add(_),l[V].add(_),l[J].add(_),h[K].add(x),h[V].add(x),h[J].add(x))}let N=this.groups;N.length===0&&(N=[{start:0,count:t.count}]);for(let K=0,V=N.length;K<V;++K){let J=N[K],tt=J.start,lt=J.count;for(let X=tt,ot=tt+lt;X<ot;X+=3)R(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let C=new G,B=new G,L=new G,v=new G;function A(K){L.fromBufferAttribute(s,K),v.copy(L);let V=l[K];C.copy(V),C.sub(L.multiplyScalar(L.dot(V))).normalize(),B.crossVectors(v,V);let tt=B.dot(h[K])<0?-1:1;a.setXYZW(K,C.x,C.y,C.z,tt)}for(let K=0,V=n.count;K<V;++K)u[K]&&A(K);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new wi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,d=n.count;m<d;m++)n.setXYZ(m,0,0,0);let s=new G,r=new G,a=new G,l=new G,h=new G,u=new G,f=new G,p=new G;if(t)for(let m=0,d=t.count;m<d;m+=3){let y=t.getX(m+0),T=t.getX(m+1),_=t.getX(m+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,T),a.fromBufferAttribute(e,_),f.subVectors(a,r),p.subVectors(s,r),f.cross(p),l.fromBufferAttribute(n,y),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,_),l.add(f),h.add(f),u.add(f),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(T,h.x,h.y,h.z),n.setXYZ(_,u.x,u.y,u.z)}else for(let m=0,d=e.count;m<d;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),a.fromBufferAttribute(e,m+2),f.subVectors(a,r),p.subVectors(s,r),f.cross(p),n.setXYZ(m+0,f.x,f.y,f.z),n.setXYZ(m+1,f.x,f.y,f.z),n.setXYZ(m+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)wn.fromBufferAttribute(t,e),wn.normalize(),t.setXYZ(e,wn.x,wn.y,wn.z)}toNonIndexed(){function t(l,h){let u=l.array,f=l.itemSize,p=l.normalized,m=new u.constructor(h.length*f),d=0,y=0;for(let T=0,_=h.length;T<_;T++){l.isInterleavedBufferAttribute?d=h[T]*l.data.stride+l.offset:d=h[T]*f;for(let x=0;x<f;x++)m[y++]=u[d++]}return new wi(m,f,p)}if(this.index===null)return oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let h=s[l],u=t(h,n);e.setAttribute(l,u)}let r=this.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,p=u.length;f<p;f++){let m=u[f],d=t(m,n);h.push(d)}e.morphAttributes[l]=h}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let u in h)h[u]!==void 0&&(t[u]=h[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let h in n){let u=n[h];t.data.attributes[h]=u.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let u=this.morphAttributes[h],f=[];for(let p=0,m=u.length;p<m;p++){let d=u[p];f.push(d.toJSON(t.data))}f.length>0&&(s[h]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let u in s){let f=s[u];this.setAttribute(u,f.clone(e))}let r=t.morphAttributes;for(let u in r){let f=[],p=r[u];for(let m=0,d=p.length;m<d;m++)f.push(p[m].clone(e));this.morphAttributes[u]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let u=0,f=a.length;u<f;u++){let p=a[u];this.addGroup(p.start,p.count,p.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var zh=new G,ag=new G,og=new _e,ei=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=zh.subVectors(n,e).cross(ag.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(zh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||og.getNormalMatrix(t),s=this.coplanarPoint(zh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},lg=0,ls=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=pa(),this.name="",this.type="Material",this.blending=ua,this.side=Xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=au,this.blendDst=ou,this.blendEquation=dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=$r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ml,this.stencilZFail=ml,this.stencilZPass=ml,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){oe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){oe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let h=r[l];delete h.metadata,a.push(h)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new xe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ei().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var is=new G,Hh=new G,jo=new G,Qo=new G,Fs=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,is)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=is.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(is.copy(this.origin).addScaledVector(this.direction,e),is.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Hh.copy(t).add(e).multiplyScalar(.5),jo.copy(e).sub(t).normalize(),Qo.copy(this.origin).sub(Hh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(jo),l=Qo.dot(this.direction),h=-Qo.dot(jo),u=Qo.lengthSq(),f=Math.abs(1-a*a),p,m,d,y;if(f>0)if(p=a*h-l,m=a*l-h,y=r*f,p>=0)if(m>=-y)if(m<=y){let T=1/f;p*=T,m*=T,d=p*(p+a*m+2*l)+m*(a*p+m+2*h)+u}else m=r,p=Math.max(0,-(a*m+l)),d=-p*p+m*(m+2*h)+u;else m=-r,p=Math.max(0,-(a*m+l)),d=-p*p+m*(m+2*h)+u;else m<=-y?(p=Math.max(0,-(-a*r+l)),m=p>0?-r:Math.min(Math.max(-r,-h),r),d=-p*p+m*(m+2*h)+u):m<=y?(p=0,m=Math.min(Math.max(-r,-h),r),d=m*(m+2*h)+u):(p=Math.max(0,-(a*r+l)),m=p>0?r:Math.min(Math.max(-r,-h),r),d=-p*p+m*(m+2*h)+u);else m=a>0?-r:r,p=Math.max(0,-(a*m+l)),d=-p*p+m*(m+2*h)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Hh).addScaledVector(jo,m),d}intersectSphere(t,e){if(t.radius<0)return null;is.subVectors(t.center,this.origin);let n=is.dot(this.direction),s=is.dot(is)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,h=n+a;return h<0?null:l<0?this.at(h,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,h,u=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,m=this.origin;return u>=0?(n=(t.min.x-m.x)*u,s=(t.max.x-m.x)*u):(n=(t.max.x-m.x)*u,s=(t.min.x-m.x)*u),f>=0?(r=(t.min.y-m.y)*f,a=(t.max.y-m.y)*f):(r=(t.max.y-m.y)*f,a=(t.min.y-m.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(l=(t.min.z-m.z)*p,h=(t.max.z-m.z)*p):(l=(t.max.z-m.z)*p,h=(t.min.z-m.z)*p),n>h||l>s)||((l>n||n!==n)&&(n=l),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,is)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,h=l.x,u=l.y,f=l.z,p=t.x-a.x,m=t.y-a.y,d=t.z-a.z,y=e.x-a.x,T=e.y-a.y,_=e.z-a.z,x=n.x-a.x,R=n.y-a.y,N=n.z-a.z,C=Math.abs(h),B=Math.abs(u),L=Math.abs(f),v,A,K,V,J,tt,lt,X,ot,ht,rt,vt;if(C>=B&&C>=L?(K=h,tt=p,ot=y,vt=x,h>=0?(v=u,A=f,V=m,J=d,lt=T,X=_,ht=R,rt=N):(v=f,A=u,V=d,J=m,lt=_,X=T,ht=N,rt=R)):B>=L?(K=u,tt=m,ot=T,vt=R,u>=0?(v=f,A=h,V=d,J=p,lt=_,X=y,ht=N,rt=x):(v=h,A=f,V=p,J=d,lt=y,X=_,ht=x,rt=N)):(K=f,tt=d,ot=_,vt=N,f>=0?(v=h,A=u,V=p,J=m,lt=y,X=T,ht=x,rt=R):(v=u,A=h,V=m,J=p,lt=T,X=y,ht=R,rt=x)),K===0)return null;let ct=v/K,xt=A/K,yt=1/K,ne=V-ct*tt,pe=J-xt*tt,pt=lt-ct*ot,zt=X-xt*ot,Jt=ht-ct*vt,Dt=rt-xt*vt,wt=Jt*zt-Dt*pt,he=ne*Dt-pe*Jt,on=pt*pe-zt*ne;if(s){if(wt<0||he<0||on<0)return null}else if((wt<0||he<0||on<0)&&(wt>0||he>0||on>0))return null;let Xt=wt+he+on;if(Xt===0)return null;let le=yt*(wt*tt+he*ot+on*vt);return(Xt>0?le<0:le>0)?null:this.at(le/Xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nn=class extends ls{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new as,this.combine=lu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},qd=new Oe,or=new Fs,tl=new os,Yd=new G,el=new G,nl=new G,il=new G,Gh=new G,sl=new G,Zd=new G,rl=new G,re=class extends yn{constructor(t=new Tn,e=new Nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(r&&l){sl.set(0,0,0);for(let h=0,u=r.length;h<u;h++){let f=l[h],p=r[h];f!==0&&(Gh.fromBufferAttribute(p,t),a?sl.addScaledVector(Gh,f):sl.addScaledVector(Gh.sub(e),f))}e.add(sl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tl.copy(n.boundingSphere),tl.applyMatrix4(r),or.copy(t.ray).recast(t.near),!(tl.containsPoint(or.origin)===!1&&(or.intersectSphere(tl,Yd)===null||or.origin.distanceToSquared(Yd)>(t.far-t.near)**2))&&(qd.copy(r).invert(),or.copy(t.ray).applyMatrix4(qd),!(n.boundingBox!==null&&or.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,or)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,h=r.attributes.position,u=r.attributes.uv,f=r.attributes.uv1,p=r.attributes.normal,m=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(a))for(let y=0,T=m.length;y<T;y++){let _=m[y],x=a[_.materialIndex],R=Math.max(_.start,d.start),N=Math.min(l.count,Math.min(_.start+_.count,d.start+d.count));for(let C=R,B=N;C<B;C+=3){let L=l.getX(C),v=l.getX(C+1),A=l.getX(C+2);s=al(this,x,t,n,u,f,p,L,v,A),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let y=Math.max(0,d.start),T=Math.min(l.count,d.start+d.count);for(let _=y,x=T;_<x;_+=3){let R=l.getX(_),N=l.getX(_+1),C=l.getX(_+2);s=al(this,a,t,n,u,f,p,R,N,C),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let y=0,T=m.length;y<T;y++){let _=m[y],x=a[_.materialIndex],R=Math.max(_.start,d.start),N=Math.min(h.count,Math.min(_.start+_.count,d.start+d.count));for(let C=R,B=N;C<B;C+=3){let L=C,v=C+1,A=C+2;s=al(this,x,t,n,u,f,p,L,v,A),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let y=Math.max(0,d.start),T=Math.min(h.count,d.start+d.count);for(let _=y,x=T;_<x;_+=3){let R=_,N=_+1,C=_+2;s=al(this,a,t,n,u,f,p,R,N,C),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}};function cg(i,t,e,n,s,r,a,l){let h;if(t.side===An?h=n.intersectTriangle(a,r,s,!0,l):h=n.intersectTriangle(s,r,a,t.side===Xs,l),h===null)return null;rl.copy(l),rl.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(rl);return u<e.near||u>e.far?null:{distance:u,point:rl.clone(),object:i}}function al(i,t,e,n,s,r,a,l,h,u){i.getVertexPosition(l,el),i.getVertexPosition(h,nl),i.getVertexPosition(u,il);let f=cg(i,t,e,n,el,nl,il,Zd);if(f){let p=new G;Os.getBarycoord(Zd,el,nl,il,p),s&&(f.uv=Os.getInterpolatedAttribute(s,l,h,u,p,new Zt)),r&&(f.uv1=Os.getInterpolatedAttribute(r,l,h,u,p,new Zt)),a&&(f.normal=Os.getInterpolatedAttribute(a,l,h,u,p,new G),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let m={a:l,b:h,c:u,normal:new G,materialIndex:0};Os.getNormal(el,nl,il,m.normal),f.face=m,f.barycoord=p}return f}var no=class extends zn{constructor(t=null,e=1,n=1,s,r,a,l,h,u=mn,f=mn,p,m){super(null,a,l,h,u,f,s,r,p,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var io=class extends wi{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Xr=new Oe,Jd=new Oe,ol=[],$d=new Hi,hg=new Oe,Ha=new re,Ga=new os,Bs=class extends re{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new io(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xr),$d.copy(t.boundingBox).applyMatrix4(Xr),this.boundingBox.union($d)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new os),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xr),Ga.copy(t.boundingSphere).applyMatrix4(Xr),this.boundingSphere.union(Ga)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ha.geometry=this.geometry,Ha.material=this.material,Ha.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ga.copy(this.boundingSphere),Ga.applyMatrix4(n),t.ray.intersectsSphere(Ga)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xr),Jd.multiplyMatrices(n,Xr),Ha.matrixWorld=Jd,Ha.raycast(t,ol);for(let a=0,l=ol.length;a<l;a++){let h=ol[a];h.instanceId=r,h.object=this,e.push(h)}ol.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new io(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new no(new Float32Array(s*this.count),s,this.count,lc,yi));let r=this.morphTexture.source.data.data,a=0;for(let u=0;u<n.length;u++)a+=n[u];let l=this.geometry.morphTargetsRelative?1:1-a,h=s*t;return r[h]=l,r.set(n,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},lr=new os,ug=new Zt(.5,.5),ll=new G,ks=class{constructor(t=new ei,e=new ei,n=new ei,s=new ei,r=new ei,a=new ei){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=mi,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],h=r[2],u=r[3],f=r[4],p=r[5],m=r[6],d=r[7],y=r[8],T=r[9],_=r[10],x=r[11],R=r[12],N=r[13],C=r[14],B=r[15];if(s[0].setComponents(u-a,d-f,x-y,B-R).normalize(),s[1].setComponents(u+a,d+f,x+y,B+R).normalize(),s[2].setComponents(u+l,d+p,x+T,B+N).normalize(),s[3].setComponents(u-l,d-p,x-T,B-N).normalize(),n)s[4].setComponents(h,m,_,C).normalize(),s[5].setComponents(u-h,d-m,x-_,B-C).normalize();else if(s[4].setComponents(u-h,d-m,x-_,B-C).normalize(),e===mi)s[5].setComponents(u+h,d+m,x+_,B+C).normalize();else if(e===Kr)s[5].setComponents(h,m,_,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),lr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),lr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(lr)}intersectsSprite(t){lr.center.set(0,0,0);let e=ug.distanceTo(t.center);return lr.radius=.7071067811865476+e,lr.applyMatrix4(t.matrixWorld),this.intersectsSphere(lr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ll.x=s.normal.x>0?t.max.x:t.min.x,ll.y=s.normal.y>0?t.max.y:t.min.y,ll.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ll)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Kd=new Oe,Cl=class i{constructor(){this.coordinateSystem=mi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Kd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ks),n[s].setFromProjectionMatrix(Kd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ks),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var sa=class extends ls{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Pl=new G,Il=new G,jd=new Oe,Va=new Fs,cl=new os,Vh=new G,Qd=new G,so=class extends yn{constructor(t=new Tn,e=new sa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Pl.fromBufferAttribute(e,s-1),Il.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Pl.distanceTo(Il);t.setAttribute("lineDistance",new Ge(n,1))}else oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cl.copy(n.boundingSphere),cl.applyMatrix4(s),cl.radius+=r,t.ray.intersectsSphere(cl)===!1)return;jd.copy(s).invert(),Va.copy(t.ray).applyMatrix4(jd);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=l*l,u=this.isLineSegments?2:1,f=n.index,m=n.attributes.position;if(f!==null){let d=Math.max(0,a.start),y=Math.min(f.count,a.start+a.count);for(let T=d,_=y-1;T<_;T+=u){let x=f.getX(T),R=f.getX(T+1),N=hl(this,t,Va,h,x,R,T);N&&e.push(N)}if(this.isLineLoop){let T=f.getX(y-1),_=f.getX(d),x=hl(this,t,Va,h,T,_,y-1);x&&e.push(x)}}else{let d=Math.max(0,a.start),y=Math.min(m.count,a.start+a.count);for(let T=d,_=y-1;T<_;T+=u){let x=hl(this,t,Va,h,T,T+1,T);x&&e.push(x)}if(this.isLineLoop){let T=hl(this,t,Va,h,y-1,d,y-1);T&&e.push(T)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function hl(i,t,e,n,s,r,a){let l=i.geometry.attributes.position;if(Pl.fromBufferAttribute(l,s),Il.fromBufferAttribute(l,r),e.distanceSqToSegment(Pl,Il,Vh,Qd)>n)return;Vh.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo(Vh);if(!(u<t.near||u>t.far))return{distance:u,point:Qd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var ro=class extends zn{constructor(t=[],e=fr,n,s,r,a,l,h,u,f){super(t,e,n,s,r,a,l,h,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ri=class extends zn{constructor(t,e,n,s,r,a,l,h,u){super(t,e,n,s,r,a,l,h,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var cs=class extends zn{constructor(t,e,n=Ri,s,r,a,l=mn,h=mn,u,f=rs,p=1){if(f!==rs&&f!==fs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:p};super(m,s,r,a,l,h,f,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ta(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ao=class extends cs{constructor(t,e=Ri,n=fr,s,r,a=mn,l=mn,h,u=rs){let f={width:t,height:t,depth:1},p=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,l,h,u),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},oo=class extends zn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ai=class i extends Tn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let h=[],u=[],f=[],p=[],m=0,d=0;y("z","y","x",-1,-1,n,e,t,a,r,0),y("z","y","x",1,-1,n,e,-t,a,r,1),y("x","z","y",1,1,t,n,e,s,a,2),y("x","z","y",1,-1,t,n,-e,s,a,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new Ge(u,3)),this.setAttribute("normal",new Ge(f,3)),this.setAttribute("uv",new Ge(p,2));function y(T,_,x,R,N,C,B,L,v,A,K){let V=C/v,J=B/A,tt=C/2,lt=B/2,X=L/2,ot=v+1,ht=A+1,rt=0,vt=0,ct=new G;for(let xt=0;xt<ht;xt++){let yt=xt*J-lt;for(let ne=0;ne<ot;ne++){let pe=ne*V-tt;ct[T]=pe*R,ct[_]=yt*N,ct[x]=X,u.push(ct.x,ct.y,ct.z),ct[T]=0,ct[_]=0,ct[x]=L>0?1:-1,f.push(ct.x,ct.y,ct.z),p.push(ne/v),p.push(1-xt/A),rt+=1}}for(let xt=0;xt<A;xt++)for(let yt=0;yt<v;yt++){let ne=m+yt+ot*xt,pe=m+yt+ot*(xt+1),pt=m+(yt+1)+ot*(xt+1),zt=m+(yt+1)+ot*xt;h.push(ne,pe,zt),h.push(pe,pt,zt),vt+=6}l.addGroup(d,vt,K),d+=vt,m+=rt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var gi=class i extends Tn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,l=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:h};let u=this;s=Math.floor(s),r=Math.floor(r);let f=[],p=[],m=[],d=[],y=0,T=[],_=n/2,x=0;R(),a===!1&&(t>0&&N(!0),e>0&&N(!1)),this.setIndex(f),this.setAttribute("position",new Ge(p,3)),this.setAttribute("normal",new Ge(m,3)),this.setAttribute("uv",new Ge(d,2));function R(){let C=new G,B=new G,L=0,v=(e-t)/n;for(let A=0;A<=r;A++){let K=[],V=A/r,J=V*(e-t)+t;for(let tt=0;tt<=s;tt++){let lt=tt/s,X=lt*h+l,ot=Math.sin(X),ht=Math.cos(X);B.x=J*ot,B.y=-V*n+_,B.z=J*ht,p.push(B.x,B.y,B.z),C.set(ot,v,ht).normalize(),m.push(C.x,C.y,C.z),d.push(lt,1-V),K.push(y++)}T.push(K)}for(let A=0;A<s;A++)for(let K=0;K<r;K++){let V=T[K][A],J=T[K+1][A],tt=T[K+1][A+1],lt=T[K][A+1];(t>0||K!==0)&&(f.push(V,J,lt),L+=3),(e>0||K!==r-1)&&(f.push(J,tt,lt),L+=3)}u.addGroup(x,L,0),x+=L}function N(C){let B=y,L=new Zt,v=new G,A=0,K=C===!0?t:e,V=C===!0?1:-1;for(let tt=1;tt<=s;tt++)p.push(0,_*V,0),m.push(0,V,0),d.push(.5,.5),y++;let J=y;for(let tt=0;tt<=s;tt++){let X=tt/s*h+l,ot=Math.cos(X),ht=Math.sin(X);v.x=K*ht,v.y=_*V,v.z=K*ot,p.push(v.x,v.y,v.z),m.push(0,V,0),L.x=ot*.5+.5,L.y=ht*.5*V+.5,d.push(L.x,L.y),y++}for(let tt=0;tt<s;tt++){let lt=B+tt,X=J+tt;C===!0?f.push(X,X+1,lt):f.push(X+1,X,lt),A+=3}u.addGroup(x,A,C===!0?1:2),x+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ra=class i extends gi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,t,e,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var xi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){oe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let l=0,h=r-1,u;for(;l<=h;)if(s=Math.floor(l+(h-l)/2),u=n[s]-a,u<0)l=s+1;else if(u>0)h=s-1;else{h=s;break}if(s=h,n[s]===a)return s/(r-1);let f=n[s],m=n[s+1]-f,d=(a-f)/m;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),h=e||(a.isVector2?new Zt:new G);return h.copy(l).sub(a).normalize(),h}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new G,s=[],r=[],a=[],l=new G,h=new Oe;for(let d=0;d<=t;d++){let y=d/t;s[d]=this.getTangentAt(y,new G)}r[0]=new G,a[0]=new G;let u=Number.MAX_VALUE,f=Math.abs(s[0].x),p=Math.abs(s[0].y),m=Math.abs(s[0].z);f<=u&&(u=f,n.set(1,0,0)),p<=u&&(u=p,n.set(0,1,0)),m<=u&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),l.crossVectors(s[d-1],s[d]),l.length()>Number.EPSILON){l.normalize();let y=Math.acos(Ee(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(h.makeRotationAxis(l,y))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ee(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(d=-d);for(let y=1;y<=t;y++)r[y].applyMatrix4(h.makeRotationAxis(s[y],d*y)),a[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},lo=class extends xi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=h}getPoint(t,e=new Zt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,h=this.aX+this.xRadius*Math.cos(l),u=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let f=Math.cos(this.aRotation),p=Math.sin(this.aRotation),m=h-this.aX,d=u-this.aY;h=m*f-d*p+this.aX,u=m*p+d*f+this.aY}return n.set(h,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ll=class extends lo{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Iu(){let i=0,t=0,e=0,n=0;function s(r,a,l,h){i=r,t=l,e=-3*r+3*a-2*l-h,n=2*r-2*a+l+h}return{initCatmullRom:function(r,a,l,h,u){s(a,l,u*(l-r),u*(h-a))},initNonuniformCatmullRom:function(r,a,l,h,u,f,p){let m=(a-r)/u-(l-r)/(u+f)+(l-a)/f,d=(l-a)/f-(h-a)/(f+p)+(h-l)/p;m*=f,d*=f,s(a,l,m,d)},calc:function(r){let a=r*r,l=a*r;return i+t*r+e*a+n*l}}}var tf=new G,ef=new G,Wh=new Iu,Xh=new Iu,qh=new Iu,ai=class extends xi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new G){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,l=Math.floor(a),h=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:h===0&&l===r-1&&(l=r-2,h=1);let u,f;this.closed||l>0?u=s[(l-1)%r]:(ef.subVectors(s[0],s[1]).add(s[0]),u=ef);let p=s[l%r],m=s[(l+1)%r];if(this.closed||l+2<r?f=s[(l+2)%r]:(tf.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=tf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,y=Math.pow(u.distanceToSquared(p),d),T=Math.pow(p.distanceToSquared(m),d),_=Math.pow(m.distanceToSquared(f),d);T<1e-4&&(T=1),y<1e-4&&(y=T),_<1e-4&&(_=T),Wh.initNonuniformCatmullRom(u.x,p.x,m.x,f.x,y,T,_),Xh.initNonuniformCatmullRom(u.y,p.y,m.y,f.y,y,T,_),qh.initNonuniformCatmullRom(u.z,p.z,m.z,f.z,y,T,_)}else this.curveType==="catmullrom"&&(Wh.initCatmullRom(u.x,p.x,m.x,f.x,this.tension),Xh.initCatmullRom(u.y,p.y,m.y,f.y,this.tension),qh.initCatmullRom(u.z,p.z,m.z,f.z,this.tension));return n.set(Wh.calc(h),Xh.calc(h),qh.calc(h)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new G().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function nf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,l=i*i,h=i*l;return(2*e-2*n+r+a)*h+(-3*e+3*n-2*r-a)*l+r*i+e}function dg(i,t){let e=1-i;return e*e*t}function fg(i,t){return 2*(1-i)*i*t}function pg(i,t){return i*i*t}function Ya(i,t,e,n){return dg(i,t)+fg(i,e)+pg(i,n)}function mg(i,t){let e=1-i;return e*e*e*t}function gg(i,t){let e=1-i;return 3*e*e*i*t}function xg(i,t){return 3*(1-i)*i*i*t}function _g(i,t){return i*i*i*t}function Za(i,t,e,n,s){return mg(i,t)+gg(i,e)+xg(i,n)+_g(i,s)}var Nl=class extends xi{constructor(t=new Zt,e=new Zt,n=new Zt,s=new Zt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Zt){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Za(t,s.x,r.x,a.x,l.x),Za(t,s.y,r.y,a.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Dl=class extends xi{constructor(t=new G,e=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Za(t,s.x,r.x,a.x,l.x),Za(t,s.y,r.y,a.y,l.y),Za(t,s.z,r.z,a.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ul=class extends xi{constructor(t=new Zt,e=new Zt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Zt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Zt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ol=class extends xi{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fl=class extends xi{constructor(t=new Zt,e=new Zt,n=new Zt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Zt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ya(t,s.x,r.x,a.x),Ya(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},co=class extends xi{constructor(t=new G,e=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ya(t,s.x,r.x,a.x),Ya(t,s.y,r.y,a.y),Ya(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bl=class extends xi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Zt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),l=r-a,h=s[a===0?a:a-1],u=s[a],f=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(nf(l,h.x,u.x,f.x,p.x),nf(l,h.y,u.y,f.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Zt().fromArray(s))}return this}},yg=Object.freeze({__proto__:null,ArcCurve:Ll,CatmullRomCurve3:ai,CubicBezierCurve:Nl,CubicBezierCurve3:Dl,EllipseCurve:lo,LineCurve:Ul,LineCurve3:Ol,QuadraticBezierCurve:Fl,QuadraticBezierCurve3:co,SplineCurve:Bl});var hs=class i extends Tn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),h=Math.floor(s),u=l+1,f=h+1,p=t/l,m=e/h,d=[],y=[],T=[],_=[];for(let x=0;x<f;x++){let R=x*m-a;for(let N=0;N<u;N++){let C=N*p-r;y.push(C,-R,0),T.push(0,0,1),_.push(N/l),_.push(1-x/h)}}for(let x=0;x<h;x++)for(let R=0;R<l;R++){let N=R+u*x,C=R+u*(x+1),B=R+1+u*(x+1),L=R+1+u*x;d.push(N,C,L),d.push(C,B,L)}this.setIndex(d),this.setAttribute("position",new Ge(y,3)),this.setAttribute("normal",new Ge(T,3)),this.setAttribute("uv",new Ge(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var us=class i extends Tn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let h=Math.min(a+l,Math.PI),u=0,f=[],p=new G,m=new G,d=[],y=[],T=[],_=[];for(let x=0;x<=n;x++){let R=[],N=x/n,C=a+N*l,B=t*Math.cos(C),L=Math.sqrt(t*t-B*B),v=0;x===0&&a===0?v=.5/e:x===n&&h===Math.PI&&(v=-.5/e);for(let A=0;A<=e;A++){let K=A/e,V=s+K*r;p.x=-L*Math.cos(V),p.y=B,p.z=L*Math.sin(V),y.push(p.x,p.y,p.z),m.copy(p).normalize(),T.push(m.x,m.y,m.z),_.push(K+v,1-N),R.push(u++)}f.push(R)}for(let x=0;x<n;x++)for(let R=0;R<e;R++){let N=f[x][R+1],C=f[x][R],B=f[x+1][R],L=f[x+1][R+1];(x!==0||a>0)&&d.push(N,C,L),(x!==n-1||h<Math.PI)&&d.push(C,B,L)}this.setIndex(d),this.setAttribute("position",new Ge(y,3)),this.setAttribute("normal",new Ge(T,3)),this.setAttribute("uv",new Ge(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var cr=class i extends Tn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let h=[],u=[],f=[],p=[],m=new G,d=new G,y=new G;for(let T=0;T<=n;T++){let _=a+T/n*l;for(let x=0;x<=s;x++){let R=x/s*r;d.x=(t+e*Math.cos(_))*Math.cos(R),d.y=(t+e*Math.cos(_))*Math.sin(R),d.z=e*Math.sin(_),u.push(d.x,d.y,d.z),m.x=t*Math.cos(R),m.y=t*Math.sin(R),y.subVectors(d,m).normalize(),f.push(y.x,y.y,y.z),p.push(x/s),p.push(T/n)}}for(let T=1;T<=n;T++)for(let _=1;_<=s;_++){let x=(s+1)*T+_-1,R=(s+1)*(T-1)+_-1,N=(s+1)*(T-1)+_,C=(s+1)*T+_;h.push(x,R,C),h.push(R,N,C)}this.setIndex(h),this.setAttribute("position",new Ge(u,3)),this.setAttribute("normal",new Ge(f,3)),this.setAttribute("uv",new Ge(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Gi=class i extends Tn{constructor(t=new co(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new G,h=new G,u=new Zt,f=new G,p=[],m=[],d=[],y=[];T(),this.setIndex(y),this.setAttribute("position",new Ge(p,3)),this.setAttribute("normal",new Ge(m,3)),this.setAttribute("uv",new Ge(d,2));function T(){for(let N=0;N<e;N++)_(N);_(r===!1?e:0),R(),x()}function _(N){f=t.getPointAt(N/e,f);let C=a.normals[N],B=a.binormals[N];for(let L=0;L<=s;L++){let v=L/s*Math.PI*2,A=Math.sin(v),K=-Math.cos(v);h.x=K*C.x+A*B.x,h.y=K*C.y+A*B.y,h.z=K*C.z+A*B.z,h.normalize(),m.push(h.x,h.y,h.z),l.x=f.x+n*h.x,l.y=f.y+n*h.y,l.z=f.z+n*h.z,p.push(l.x,l.y,l.z)}}function x(){for(let N=1;N<=e;N++)for(let C=1;C<=s;C++){let B=(s+1)*(N-1)+(C-1),L=(s+1)*N+(C-1),v=(s+1)*N+C,A=(s+1)*(N-1)+C;y.push(B,L,A),y.push(L,v,A)}}function R(){for(let N=0;N<=e;N++)for(let C=0;C<=s;C++)u.x=N/e,u.y=C/s,d.push(u.x,u.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new yg[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function mr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(sf(s))s.isRenderTargetTexture?(oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(sf(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Dn(i){let t={};for(let e=0;e<i.length;e++){let n=mr(i[e]);for(let s in n)t[s]=n[s]}return t}function sf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function vg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Lu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Pe.workingColorSpace}var jf={clone:mr,merge:Dn},Mg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_i=class extends ls{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mg,this.fragmentShader=Sg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=mr(t.uniforms),this.uniformsGroups=vg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new xe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Zt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new nn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new _e().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Oe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},kl=class extends _i{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},He=class extends ls{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gc,this.normalScale=new Zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new as,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var zl=class extends ls{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Of,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Hl=class extends ls{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function qr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ul(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var zs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break e}a=e.length;break n}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Gl=class extends zs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jh,endingEnd:Jh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],h=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case $h:r=t,l=2*e-n;break;case Kh:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(h===void 0)switch(this.getSettings_().endingEnd){case $h:a=t,h=2*n-e;break;case Kh:a=1,h=n+s[1]-s[0];break;default:a=t-1,h=e}let u=(n-e)*.5,f=this.valueSize;this._weightPrev=u/(e-l),this._weightNext=u/(h-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=t*l,u=h-l,f=this._offsetPrev,p=this._offsetNext,m=this._weightPrev,d=this._weightNext,y=(n-e)/(s-e),T=y*y,_=T*y,x=-m*_+2*m*T-m*y,R=(1+m)*_+(-1.5-2*m)*T+(-.5+m)*y+1,N=(-1-d)*_+(1.5+d)*T+.5*y,C=d*_-d*T;for(let B=0;B!==l;++B)r[B]=x*a[f+B]+R*a[u+B]+N*a[h+B]+C*a[p+B];return r}},Vl=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=t*l,u=h-l,f=(n-e)/(s-e),p=1-f;for(let m=0;m!==l;++m)r[m]=a[u+m]*p+a[h+m]*f;return r}},Wl=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xl=class extends zs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=t*l,u=h-l,f=this.inTangents,p=this.outTangents;if(!f||!p){let y=(n-e)/(s-e),T=1-y;for(let _=0;_!==l;++_)r[_]=a[u+_]*T+a[h+_]*y;return r}let m=l*2,d=t-1;for(let y=0;y!==l;++y){let T=a[u+y],_=a[h+y],x=d*m+y*2,R=p[x],N=p[x+1],C=t*m+y*2,B=f[C],L=f[C+1],v=Eg(n,e,R,B,s);r[y]=Qf(v,T,N,L,_)}return r}};function Qf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function bg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Eg(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=Qf(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let h=bg(r,t,e,n,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-l/h))}return r}var oi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qr(e,this.TimeBufferType),this.values=qr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qr(t.times,Array),values:qr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ul(t.settings)&&(n.settings={inTangents:qr(t.settings.inTangents,Array),outTangents:qr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Xl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ja:e=this.InterpolantFactoryMethodDiscrete;break;case wl:e=this.InterpolantFactoryMethodLinear;break;case pl:e=this.InterpolantFactoryMethodSmooth;break;case Zh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return oe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ja;case this.InterpolantFactoryMethodLinear:return wl;case this.InterpolantFactoryMethodSmooth:return pl;case this.InterpolantFactoryMethodBezier:return Zh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ul(this.settings)&&(rf(this.settings.inTangents,t),rf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ul(this.settings)&&(af(this.settings.inTangents,t),af(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(fe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(fe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let h=n[l];if(typeof h=="number"&&isNaN(h)){fe("KeyframeTrack: Time is not a valid number.",this,l,h),t=!1;break}if(a!==null&&a>h){fe("KeyframeTrack: Out of order keys.",this,l,h,a),t=!1;break}a=h}if(s!==void 0&&Im(s))for(let l=0,h=s.length;l!==h;++l){let u=s[l];if(isNaN(u)){fe("KeyframeTrack: Value is not a valid number.",this,l,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===pl,r=t.length-1,a=1;for(let l=1;l<r;++l){let h=!1,u=t[l],f=t[l+1];if(u!==f&&(l!==1||u!==t[0]))if(s)h=!0;else{let p=l*n,m=p-n,d=p+n;for(let y=0;y!==n;++y){let T=e[p+y];if(T!==e[m+y]||T!==e[d+y]){h=!0;break}}}if(h){if(l!==a){t[a]=t[l];let p=l*n,m=a*n;for(let d=0;d!==n;++d)e[m+d]=e[p+d]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,h=a*n,u=0;u!==n;++u)e[h+u]=e[l+u];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ul(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function rf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function af(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}oi.prototype.ValueTypeName="";oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=wl;var Hs=class extends oi{constructor(t,e,n){super(t,e,n)}};Hs.prototype.ValueTypeName="bool";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=Ja;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var ql=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}};ql.prototype.ValueTypeName="color";var Yl=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}};Yl.prototype.ValueTypeName="number";var Zl=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=(n-e)/(s-e),u=t*l;for(let f=u+l;u!==f;u+=4)ii.slerpFlat(r,0,a,u-l,a,u,h);return r}},ho=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Zl(this.times,this.values,this.getValueSize(),t)}};ho.prototype.ValueTypeName="quaternion";ho.prototype.InterpolantFactoryMethodSmooth=void 0;var Gs=class extends oi{constructor(t,e,n){super(t,e,n)}};Gs.prototype.ValueTypeName="string";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=Ja;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Jl=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}};Jl.prototype.ValueTypeName="vector";var $l=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,h,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){l++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,l),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),h?h(f):f},this.setURLModifier=function(f){return h=f,this},this.addHandler=function(f,p){return u.push(f,p),this},this.removeHandler=function(f){let p=u.indexOf(f);return p!==-1&&u.splice(p,2),this},this.getHandler=function(f){for(let p=0,m=u.length;p<m;p+=2){let d=u[p],y=u[p+1];if(d.global&&(d.lastIndex=0),d.test(f))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},tp=new $l,Kl=class{constructor(t){this.manager=t!==void 0?t:tp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Kl.DEFAULT_MATERIAL_NAME="__DEFAULT";var uo=class extends yn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},aa=class extends uo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Yh=new Oe,of=new G,lf=new G,jl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Zt(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ks,this._frameExtents=new Zt(1,1),this._viewportCount=1,this._viewports=[new nn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;of.setFromMatrixPosition(t.matrixWorld),e.position.copy(of),lf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(lf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Yh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Yh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,h=s?s.x/r.x:0,u=s?s.y/r.y:0;t.coordinateSystem===Kr||t.reversedDepth?e.set(.5*a,0,0,.5*a+h,0,.5*l,0,.5*l+u,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+h,0,.5*l,0,.5*l+u,0,0,.5,.5,0,0,0,1),e.multiply(Yh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},dl=new G,fl=new ii,ki=new G,fo=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(dl,fl,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dl,fl,ki.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(dl,fl,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dl,fl,ki.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Us=new G,cf=new Zt,hf=new Zt,Bn=class extends fo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qr*2*Math.atan(Math.tan(Xa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Us.x,Us.y).multiplyScalar(-t/Us.z),Us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Us.x,Us.y).multiplyScalar(-t/Us.z)}getViewSize(t,e){return this.getViewBounds(t,cf,hf),e.subVectors(hf,cf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Xa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/h,e-=a.offsetY*n/u,s*=a.width/h,n*=a.height/u}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var po=class extends fo{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,l-=f*this.view.offsetY,h=l-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},jh=class extends jl{constructor(){super(new po(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oa=class extends uo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new jh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Yr=-90,Zr=1,la=class extends yn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Bn(Yr,Zr,t,e);s.layers=this.layers,this.add(s);let r=new Bn(Yr,Zr,t,e);r.layers=this.layers,this.add(r);let a=new Bn(Yr,Zr,t,e);a.layers=this.layers,this.add(a);let l=new Bn(Yr,Zr,t,e);l.layers=this.layers,this.add(l);let h=new Bn(Yr,Zr,t,e);h.layers=this.layers,this.add(h);let u=new Bn(Yr,Zr,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,h]=e;for(let u of e)this.remove(u);if(t===mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===Kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,h,u,f]=this.children,p=t.getRenderTarget(),m=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(n,4,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),n.texture.mipmapsAutoUpdate=T,t.setRenderTarget(n,5,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(p,m,d),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},Ql=class extends Bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Nu="\\[\\]\\.:\\/",wg=new RegExp("["+Nu+"]","g"),Du="[^"+Nu+"]",Tg="[^"+Nu.replace("\\.","")+"]",Ag=/((?:WC+[\/:])*)/.source.replace("WC",Du),Rg=/(WCOD+)?/.source.replace("WCOD",Tg),Cg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Du),Pg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Du),Ig=new RegExp("^"+Ag+Rg+Cg+Pg+"$"),Lg=["material","materials","bones","map"],Qh=class{constructor(t,e,n){let s=n||je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},je=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(wg,"")}static parseTrackName(t){let e=Ig.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Lg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let h=n(l.children);if(h)return h}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===u){u=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[s];if(a===void 0){let u=e.nodeName;fe("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};je.Composite=Qh;je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};je.prototype.GetterByBindingType=[je.prototype._getValue_direct,je.prototype._getValue_array,je.prototype._getValue_arrayElement,je.prototype._getValue_toArray];je.prototype.SetterByBindingTypeAndVersioning=[[je.prototype._setValue_direct,je.prototype._setValue_direct_setNeedsUpdate,je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[je.prototype._setValue_array,je.prototype._setValue_array_setNeedsUpdate,je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[je.prototype._setValue_arrayElement,je.prototype._setValue_arrayElement_setNeedsUpdate,je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[je.prototype._setValue_fromArray,je.prototype._setValue_fromArray_setNeedsUpdate,je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hv=new Float32Array(1);var uf=new Oe,mo=class{constructor(t,e,n=0,s=1/0){this.ray=new Fs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ea,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):fe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return uf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(uf),this}intersectObject(t,e=!0,n=[]){return tu(t,this,n,e),n.sort(df),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)tu(t[s],this,n,e);return n.sort(df),n}};function df(i,t){return i.distance-t.distance}function tu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)tu(r[a],t,e,!0)}}var ca=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ee(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ee(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var eu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var go=class extends Ti{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Uu(i,t,e,n){let s=Ng(n);switch(e){case vu:return i*t;case lc:return i*t/s.components*s.byteLength;case cc:return i*t/s.components*s.byteLength;case qs:return i*t*2/s.components*s.byteLength;case hc:return i*t*2/s.components*s.byteLength;case Mu:return i*t*3/s.components*s.byteLength;case Pi:return i*t*4/s.components*s.byteLength;case uc:return i*t*4/s.components*s.byteLength;case yo:case vo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Mo:case So:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fc:case mc:return Math.max(i,16)*Math.max(t,8)/4;case dc:case pc:return Math.max(i,8)*Math.max(t,8)/2;case gc:case xc:case yc:case vc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _c:case bo:case Mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ec:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case wc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Dc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Uc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Oc:case Fc:case Bc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case kc:case zc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Eo:case Hc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ng(i){switch(i){case qn:case gu:return{byteLength:1,components:1};case fa:case xu:case Ci:return{byteLength:2,components:1};case ac:case oc:return{byteLength:2,components:4};case Ri:case rc:case yi:return{byteLength:4,components:1};case _u:case yu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:tc}}));typeof window<"u"&&(window.__THREE__?oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=tc);function Sp(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Dg(i){let t=new WeakMap;function e(l,h){let u=l.array,f=l.usage,p=u.byteLength,m=i.createBuffer();i.bindBuffer(h,m),i.bufferData(h,u,f),l.onUploadCallback();let d;if(u instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)d=i.HALF_FLOAT;else if(u instanceof Uint16Array)l.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=i.SHORT;else if(u instanceof Uint32Array)d=i.UNSIGNED_INT;else if(u instanceof Int32Array)d=i.INT;else if(u instanceof Int8Array)d=i.BYTE;else if(u instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,h,u){let f=h.array,p=h.updateRanges;if(i.bindBuffer(u,l),p.length===0)i.bufferSubData(u,0,f);else{p.sort((d,y)=>d.start-y.start);let m=0;for(let d=1;d<p.length;d++){let y=p[m],T=p[d];T.start<=y.start+y.count+1?y.count=Math.max(y.count,T.start+T.count-y.start):(++m,p[m]=T)}p.length=m+1;for(let d=0,y=p.length;d<y;d++){let T=p[d];i.bufferSubData(u,T.start*f.BYTES_PER_ELEMENT,f,T.start,T.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(i.deleteBuffer(h.buffer),t.delete(l))}function a(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,h),u.version=l.version}}return{get:s,remove:r,update:a}}var Ug=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Og=`#ifdef USE_ALPHAHASH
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
#endif`,Fg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hg=`#ifdef USE_AOMAP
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
#endif`,Gg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vg=`#ifdef USE_BATCHING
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
#endif`,Wg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zg=`#ifdef USE_IRIDESCENCE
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
#endif`,Jg=`#ifdef USE_BUMPMAP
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
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,t0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,e0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,n0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,s0=`#define PI 3.141592653589793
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
} // validated`,r0=`vec3 transformedNormal = objectNormal;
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
#endif`,a0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,o0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,l0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,c0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,h0="gl_FragColor = linearToOutputTexel( gl_FragColor );",u0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,d0=`#ifdef USE_ENVMAP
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
#endif`,f0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,g0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,y0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,v0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,M0=`#ifdef USE_GRADIENTMAP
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
}`,S0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,b0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,E0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,w0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,T0=`#ifdef USE_ENVMAP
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
#endif`,A0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,C0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,I0=`PhysicalMaterial material;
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
#endif`,L0=`uniform sampler2D dfgLUT;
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
}`,N0=`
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
#endif`,D0=`#if defined( RE_IndirectDiffuse )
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
#endif`,U0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,O0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,F0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,H0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,G0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,V0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,W0=`#if defined( USE_POINTS_UV )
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
#endif`,X0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,q0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Y0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Z0=`#if defined( USE_MORPHCOLORS )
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
#endif`,J0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$0=`#ifdef USE_MORPHTARGETS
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
#endif`,K0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Q0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ix=`#ifdef USE_NORMALMAP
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
#endif`,sx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ax=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ox=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ux=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,px=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_x=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yx=`float getShadowMask() {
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
}`,vx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mx=`#ifdef USE_SKINNING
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
#endif`,Sx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bx=`#ifdef USE_SKINNING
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
#endif`,Ex=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ax=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rx=`#ifdef USE_TRANSMISSION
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
#endif`,Cx=`#ifdef USE_TRANSMISSION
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
#endif`,Px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ux=`uniform sampler2D t2D;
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
}`,Ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fx=`uniform float backgroundBlurriness;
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
}`,Bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zx=`#include <common>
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
}`,Hx=`#if DEPTH_PACKING == 3200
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
}`,Gx=`#define DISTANCE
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
}`,Vx=`#define DISTANCE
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
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qx=`uniform float scale;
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
}`,Yx=`uniform vec3 diffuse;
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
}`,Zx=`#include <common>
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
}`,Jx=`uniform vec3 diffuse;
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
}`,$x=`#define LAMBERT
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
}`,Kx=`#define LAMBERT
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
}`,jx=`#define MATCAP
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
}`,Qx=`#define MATCAP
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
}`,t_=`#define NORMAL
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
}`,e_=`#define NORMAL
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
}`,n_=`#define PHONG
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
}`,i_=`#define PHONG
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
}`,s_=`#define STANDARD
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
}`,r_=`#define STANDARD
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
}`,a_=`#define TOON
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
}`,o_=`#define TOON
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
}`,l_=`uniform float size;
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
}`,c_=`uniform vec3 diffuse;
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
}`,h_=`#include <common>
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
}`,u_=`uniform vec3 color;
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
}`,d_=`uniform float rotation;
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
}`,f_=`uniform vec3 diffuse;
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
}`,we={alphahash_fragment:Ug,alphahash_pars_fragment:Og,alphamap_fragment:Fg,alphamap_pars_fragment:Bg,alphatest_fragment:kg,alphatest_pars_fragment:zg,aomap_fragment:Hg,aomap_pars_fragment:Gg,batching_pars_vertex:Vg,batching_vertex:Wg,begin_vertex:Xg,beginnormal_vertex:qg,bsdfs:Yg,iridescence_fragment:Zg,bumpmap_pars_fragment:Jg,clipping_planes_fragment:$g,clipping_planes_pars_fragment:Kg,clipping_planes_pars_vertex:jg,clipping_planes_vertex:Qg,color_fragment:t0,color_pars_fragment:e0,color_pars_vertex:n0,color_vertex:i0,common:s0,defaultnormal_vertex:r0,displacementmap_pars_vertex:a0,displacementmap_vertex:o0,emissivemap_fragment:l0,emissivemap_pars_fragment:c0,colorspace_fragment:h0,colorspace_pars_fragment:u0,envmap_fragment:d0,envmap_common_pars_fragment:f0,envmap_pars_fragment:p0,envmap_pars_vertex:m0,envmap_physical_pars_fragment:T0,envmap_vertex:g0,fog_vertex:x0,fog_pars_vertex:_0,fog_fragment:y0,fog_pars_fragment:v0,gradientmap_pars_fragment:M0,lightmap_pars_fragment:S0,lights_lambert_fragment:b0,lights_lambert_pars_fragment:E0,lights_pars_begin:w0,lights_toon_fragment:A0,lights_toon_pars_fragment:R0,lights_phong_fragment:C0,lights_phong_pars_fragment:P0,lights_physical_fragment:I0,lights_physical_pars_fragment:L0,lights_fragment_begin:N0,lights_fragment_maps:D0,lights_fragment_end:U0,lightprobes_pars_fragment:O0,logdepthbuf_fragment:F0,logdepthbuf_pars_fragment:B0,logdepthbuf_pars_vertex:k0,logdepthbuf_vertex:z0,map_fragment:H0,map_pars_fragment:G0,map_particle_fragment:V0,map_particle_pars_fragment:W0,metalnessmap_fragment:X0,metalnessmap_pars_fragment:q0,morphinstance_vertex:Y0,morphcolor_vertex:Z0,morphnormal_vertex:J0,morphtarget_pars_vertex:$0,morphtarget_vertex:K0,normal_fragment_begin:j0,normal_fragment_maps:Q0,normal_pars_fragment:tx,normal_pars_vertex:ex,normal_vertex:nx,normalmap_pars_fragment:ix,clearcoat_normal_fragment_begin:sx,clearcoat_normal_fragment_maps:rx,clearcoat_pars_fragment:ax,iridescence_pars_fragment:ox,opaque_fragment:lx,packing:cx,premultiplied_alpha_fragment:hx,project_vertex:ux,dithering_fragment:dx,dithering_pars_fragment:fx,roughnessmap_fragment:px,roughnessmap_pars_fragment:mx,shadowmap_pars_fragment:gx,shadowmap_pars_vertex:xx,shadowmap_vertex:_x,shadowmask_pars_fragment:yx,skinbase_vertex:vx,skinning_pars_vertex:Mx,skinning_vertex:Sx,skinnormal_vertex:bx,specularmap_fragment:Ex,specularmap_pars_fragment:wx,tonemapping_fragment:Tx,tonemapping_pars_fragment:Ax,transmission_fragment:Rx,transmission_pars_fragment:Cx,uv_pars_fragment:Px,uv_pars_vertex:Ix,uv_vertex:Lx,worldpos_vertex:Nx,background_vert:Dx,background_frag:Ux,backgroundCube_vert:Ox,backgroundCube_frag:Fx,cube_vert:Bx,cube_frag:kx,depth_vert:zx,depth_frag:Hx,distance_vert:Gx,distance_frag:Vx,equirect_vert:Wx,equirect_frag:Xx,linedashed_vert:qx,linedashed_frag:Yx,meshbasic_vert:Zx,meshbasic_frag:Jx,meshlambert_vert:$x,meshlambert_frag:Kx,meshmatcap_vert:jx,meshmatcap_frag:Qx,meshnormal_vert:t_,meshnormal_frag:e_,meshphong_vert:n_,meshphong_frag:i_,meshphysical_vert:s_,meshphysical_frag:r_,meshtoon_vert:a_,meshtoon_frag:o_,points_vert:l_,points_frag:c_,shadow_vert:h_,shadow_frag:u_,sprite_vert:d_,sprite_frag:f_},Gt={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new Zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new Zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},Xi={basic:{uniforms:Dn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:Dn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new xe(0)},envMapIntensity:{value:1}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:Dn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:Dn([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:Dn([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new xe(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:Dn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:Dn([Gt.points,Gt.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:Dn([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:Dn([Gt.common,Gt.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:Dn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:Dn([Gt.sprite,Gt.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distance:{uniforms:Dn([Gt.common,Gt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distance_vert,fragmentShader:we.distance_frag},shadow:{uniforms:Dn([Gt.lights,Gt.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};Xi.physical={uniforms:Dn([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new Zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new Zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new Zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};var Vc={r:0,b:0,g:0},p_=new Oe,bp=new _e;bp.set(-1,0,0,0,1,0,0,0,1);function m_(i,t,e,n,s,r){let a=new xe(0),l=s===!0?0:1,h,u,f=null,p=0,m=null;function d(R){let N=R.isScene===!0?R.background:null;if(N&&N.isTexture){let C=R.backgroundBlurriness>0;N=t.get(N,C)}return N}function y(R){let N=!1,C=d(R);C===null?_(a,l):C&&C.isColor&&(_(C,1),N=!0);let B=i.xr.getEnvironmentBlendMode();B==="additive"?e.buffers.color.setClear(0,0,0,1,r):B==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||N)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function T(R,N){let C=d(N);C&&C.isCubeTexture?(u===void 0&&(u=new re(new Ai(1,1,1),new _i({name:"BackgroundCubeMaterial",uniforms:mr(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(B,L,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=C,u.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(p_.makeRotationFromEuler(N.backgroundRotation)).transpose(),C.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(bp),u.material.toneMapped=Pe.getTransfer(C.colorSpace)!==ze,(f!==C||p!==C.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,f=C,p=C.version,m=i.toneMapping),u.layers.enableAll(),R.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(h===void 0&&(h=new re(new hs(2,2),new _i({name:"BackgroundMaterial",uniforms:mr(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:Xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=C,h.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,h.material.toneMapped=Pe.getTransfer(C.colorSpace)!==ze,C.matrixAutoUpdate===!0&&C.updateMatrix(),h.material.uniforms.uvTransform.value.copy(C.matrix),(f!==C||p!==C.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,f=C,p=C.version,m=i.toneMapping),h.layers.enableAll(),R.unshift(h,h.geometry,h.material,0,0,null))}function _(R,N){R.getRGB(Vc,Lu(i)),e.buffers.color.setClear(Vc.r,Vc.g,Vc.b,N,r)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(R,N=1){a.set(R),l=N,_(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(R){l=R,_(a,l)},render:y,addToRenderList:T,dispose:x}}function g_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,a=!1;function l(J,tt,lt,X,ot){let ht=!1,rt=p(J,X,lt,tt);r!==rt&&(r=rt,u(r.object)),ht=d(J,X,lt,ot),ht&&y(J,X,lt,ot),ot!==null&&t.update(ot,i.ELEMENT_ARRAY_BUFFER),(ht||a)&&(a=!1,C(J,tt,lt,X),ot!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(ot).buffer))}function h(){return i.createVertexArray()}function u(J){return i.bindVertexArray(J)}function f(J){return i.deleteVertexArray(J)}function p(J,tt,lt,X){let ot=X.wireframe===!0,ht=n[tt.id];ht===void 0&&(ht={},n[tt.id]=ht);let rt=J.isInstancedMesh===!0?J.id:0,vt=ht[rt];vt===void 0&&(vt={},ht[rt]=vt);let ct=vt[lt.id];ct===void 0&&(ct={},vt[lt.id]=ct);let xt=ct[ot];return xt===void 0&&(xt=m(h()),ct[ot]=xt),xt}function m(J){let tt=[],lt=[],X=[];for(let ot=0;ot<e;ot++)tt[ot]=0,lt[ot]=0,X[ot]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:tt,enabledAttributes:lt,attributeDivisors:X,object:J,attributes:{},index:null}}function d(J,tt,lt,X){let ot=r.attributes,ht=tt.attributes,rt=0,vt=lt.getAttributes();for(let ct in vt)if(vt[ct].location>=0){let yt=ot[ct],ne=ht[ct];if(ne===void 0&&(ct==="instanceMatrix"&&J.instanceMatrix&&(ne=J.instanceMatrix),ct==="instanceColor"&&J.instanceColor&&(ne=J.instanceColor)),yt===void 0||yt.attribute!==ne||ne&&yt.data!==ne.data)return!0;rt++}return r.attributesNum!==rt||r.index!==X}function y(J,tt,lt,X){let ot={},ht=tt.attributes,rt=0,vt=lt.getAttributes();for(let ct in vt)if(vt[ct].location>=0){let yt=ht[ct];yt===void 0&&(ct==="instanceMatrix"&&J.instanceMatrix&&(yt=J.instanceMatrix),ct==="instanceColor"&&J.instanceColor&&(yt=J.instanceColor));let ne={};ne.attribute=yt,yt&&yt.data&&(ne.data=yt.data),ot[ct]=ne,rt++}r.attributes=ot,r.attributesNum=rt,r.index=X}function T(){let J=r.newAttributes;for(let tt=0,lt=J.length;tt<lt;tt++)J[tt]=0}function _(J){x(J,0)}function x(J,tt){let lt=r.newAttributes,X=r.enabledAttributes,ot=r.attributeDivisors;lt[J]=1,X[J]===0&&(i.enableVertexAttribArray(J),X[J]=1),ot[J]!==tt&&(i.vertexAttribDivisor(J,tt),ot[J]=tt)}function R(){let J=r.newAttributes,tt=r.enabledAttributes;for(let lt=0,X=tt.length;lt<X;lt++)tt[lt]!==J[lt]&&(i.disableVertexAttribArray(lt),tt[lt]=0)}function N(J,tt,lt,X,ot,ht,rt){rt===!0?i.vertexAttribIPointer(J,tt,lt,ot,ht):i.vertexAttribPointer(J,tt,lt,X,ot,ht)}function C(J,tt,lt,X){T();let ot=X.attributes,ht=lt.getAttributes(),rt=tt.defaultAttributeValues;for(let vt in ht){let ct=ht[vt];if(ct.location>=0){let xt=ot[vt];if(xt===void 0&&(vt==="instanceMatrix"&&J.instanceMatrix&&(xt=J.instanceMatrix),vt==="instanceColor"&&J.instanceColor&&(xt=J.instanceColor)),xt!==void 0){let yt=xt.normalized,ne=xt.itemSize,pe=t.get(xt);if(pe===void 0)continue;let pt=pe.buffer,zt=pe.type,Jt=pe.bytesPerElement,Dt=zt===i.INT||zt===i.UNSIGNED_INT||xt.gpuType===rc;if(xt.isInterleavedBufferAttribute){let wt=xt.data,he=wt.isInterleavedBuffer===!0?wt.stride:wt.itemSize,on=xt.offset;if(wt.isInstancedInterleavedBuffer||wt.isInstancedBufferAttribute){for(let Xt=0;Xt<ct.locationSize;Xt++)x(ct.location+Xt,wt.meshPerAttribute);J.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let Xt=0;Xt<ct.locationSize;Xt++)_(ct.location+Xt);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let Xt=0;Xt<ct.locationSize;Xt++)N(ct.location+Xt,ne/ct.locationSize,zt,yt,he*Jt,(on+ne/ct.locationSize*Xt)*Jt,Dt)}else{if(xt.isInstancedBufferAttribute){for(let wt=0;wt<ct.locationSize;wt++)x(ct.location+wt,xt.meshPerAttribute);J.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let wt=0;wt<ct.locationSize;wt++)_(ct.location+wt);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let wt=0;wt<ct.locationSize;wt++)N(ct.location+wt,ne/ct.locationSize,zt,yt,ne*Jt,ne/ct.locationSize*wt*Jt,Dt)}}else if(rt!==void 0){let yt=rt[vt];if(yt!==void 0)switch(yt.length){case 2:i.vertexAttrib2fv(ct.location,yt);break;case 3:i.vertexAttrib3fv(ct.location,yt);break;case 4:i.vertexAttrib4fv(ct.location,yt);break;default:i.vertexAttrib1fv(ct.location,yt)}}}}R()}function B(){K();for(let J in n){let tt=n[J];for(let lt in tt){let X=tt[lt];for(let ot in X){let ht=X[ot];for(let rt in ht)f(ht[rt].object),delete ht[rt];delete X[ot]}}delete n[J]}}function L(J){if(n[J.id]===void 0)return;let tt=n[J.id];for(let lt in tt){let X=tt[lt];for(let ot in X){let ht=X[ot];for(let rt in ht)f(ht[rt].object),delete ht[rt];delete X[ot]}}delete n[J.id]}function v(J){for(let tt in n){let lt=n[tt];for(let X in lt){let ot=lt[X];if(ot[J.id]===void 0)continue;let ht=ot[J.id];for(let rt in ht)f(ht[rt].object),delete ht[rt];delete ot[J.id]}}}function A(J){for(let tt in n){let lt=n[tt],X=J.isInstancedMesh===!0?J.id:0,ot=lt[X];if(ot!==void 0){for(let ht in ot){let rt=ot[ht];for(let vt in rt)f(rt[vt].object),delete rt[vt];delete ot[ht]}delete lt[X],Object.keys(lt).length===0&&delete n[tt]}}}function K(){V(),a=!0,r!==s&&(r=s,u(r.object))}function V(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:K,resetDefaultState:V,dispose:B,releaseStatesOfGeometry:L,releaseStatesOfObject:A,releaseStatesOfProgram:v,initAttributes:T,enableAttribute:_,disableUnusedAttributes:R}}function x_(i,t,e){let n;function s(h){n=h}function r(h,u){i.drawArrays(n,h,u),e.update(u,n,1)}function a(h,u,f){f!==0&&(i.drawArraysInstanced(n,h,u,f),e.update(u,n,f))}function l(h,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,u,0,f);let m=0;for(let d=0;d<f;d++)m+=u[d];e.update(m,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function __(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Pi&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(v){let A=v===Ci&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==qn&&v!==yi&&!A&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",f=h(u);f!==u&&(oe("WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),R=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),N=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),B=i.getParameter(i.MAX_SAMPLES),L=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:m,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:y,maxTextureSize:T,maxCubemapSize:_,maxAttributes:x,maxVertexUniforms:R,maxVaryings:N,maxFragmentUniforms:C,maxSamples:B,samples:L}}function y_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ei,l=new _e,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(p,m){let d=p.length!==0||m||n!==0||s;return s=m,n=p.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,m){e=f(p,m,0)},this.setState=function(p,m,d){let y=p.clippingPlanes,T=p.clipIntersection,_=p.clipShadows,x=i.get(p);if(!s||y===null||y.length===0||r&&!_)r?f(null):u();else{let R=r?0:n,N=R*4,C=x.clippingState||null;h.value=C,C=f(y,m,N,d);for(let B=0;B!==N;++B)C[B]=e[B];x.clippingState=C,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=R}};function u(){h.value!==e&&(h.value=e,h.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(p,m,d,y){let T=p!==null?p.length:0,_=null;if(T!==0){if(_=h.value,y!==!0||_===null){let x=d+T*4,R=m.matrixWorldInverse;l.getNormalMatrix(R),(_===null||_.length<x)&&(_=new Float32Array(x));for(let N=0,C=d;N!==T;++N,C+=4)a.copy(p[N]).applyMatrix4(R,l),a.normal.toArray(_,C),_[C+3]=a.constant}h.value=_,h.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,_}}var Ao=class extends si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ro(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ai(5,5,5),r=new _i({name:"CubemapFromEquirect",uniforms:mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:ur});r.uniforms.tEquirect.value=e;let a=new re(s,r),l=e.minFilter;return e.minFilter===ds&&(e.minFilter=kn),new la(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ep=256,v_=3,M_=20,Ep=256,wp=16,S_=3,b_=new G,E_=new xe,ga=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new la(1,10,null),this._boxMesh=new re(new Ai(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=b_}=r,h=this._renderer;this._setSize(a);let u=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let p=h.autoClear,m=h.autoClearColor,d=h.autoClearDepth,y=h.autoClearStencil,T=t.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,T===null&&(t.background=h.getClearColor(E_));let _=new la(n,s,f);return _.position.copy(l),_.update(h,t),h.autoClear=p,h.autoClearColor=m,h.autoClearDepth=d,h.autoClearStencil=y,t.background=T,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(u,e)),this._applyPMREM(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ip(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ep,Ru(t))}_fromTexture(t,e){t.mapping===fr||t.mapping===da?this._setSize(t.image.length===0?ep:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=np(t,!1,!1),n=Math.log2(t)-v_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=np(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===fr||t.mapping===da?(this._cubemapMaterial===null&&(this._cubemapMaterial=sp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ip()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=w_(),this._integrationMaterial=T_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/wp);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-S_)r.roughness.value=l,this._renderCube(t,a,this._integrationMaterial);else{let h=l>0?Math.log2(e)+.5*Math.log2(6/(Ep*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=h,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=A_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function np(i,t,e){return new Ao(i,{minFilter:ds,generateMipmaps:t,type:Ci,colorSpace:$a,depthBuffer:e})}function Ro(i,t,e){return new _i({name:i,uniforms:t,vertexShader:we.cube_vert,fragmentShader:e,side:An,blending:ur,depthTest:!1,depthWrite:!1})}function w_(){return Ro("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ep}u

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
	`)}function T_(){return Ro("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wp}},`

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
	`)}function A_(){return Ro("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${M_}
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
	`)}function ip(){return Ro("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sp(){return Ro("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function R_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(m,d=!1){return m==null?null:d?a(m):r(m)}function r(m){if(m&&m.isTexture){let d=m.mapping;if(d===nc||d===ic)if(t.has(m)){let y=t.get(m).texture;return l(y,m.mapping)}else{let y=m.image;if(y&&y.height>0){let T=new Ao(y.height);return T.fromEquirectangularTexture(i,m),t.set(m,T),m.addEventListener("dispose",u),l(T.texture,m.mapping)}else return null}}return m}function a(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let d=m.mapping,y=d===nc||d===ic,T=d===fr||d===da;if(y||T){let _=e.get(m),x=_!==void 0?_.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==x)return n===null&&(n=new ga(i)),_=y?n.fromEquirectangular(m,_):n.fromCubemap(m,_),_.texture.pmremVersion=m.pmremVersion,e.set(m,_),_.texture;if(_!==void 0)return _.texture;{let R=m.image;return y&&R&&R.height>0||T&&R&&h(R)?(n===null&&(n=new ga(i)),_=y?n.fromEquirectangular(m):n.fromCubemap(m),_.texture.pmremVersion=m.pmremVersion,e.set(m,_),m.addEventListener("dispose",f),_.texture):null}}}return m}function l(m,d){return d===nc?m.mapping=fr:d===ic&&(m.mapping=da),m}function h(m){let d=0,y=6;for(let T=0;T<y;T++)m[T]!==void 0&&d++;return d===y}function u(m){let d=m.target;d.removeEventListener("dispose",u);let y=t.get(d);y!==void 0&&(t.delete(d),y.dispose())}function f(m){let d=m.target;d.removeEventListener("dispose",f);let y=e.get(d);y!==void 0&&(e.delete(d),y.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function C_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Wa("WebGLRenderer: "+n+" extension not supported."),s}}}function P_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(y=>delete s[y]);function l(y){h(y.target)}function h(y){y.index!==null&&t.remove(y.index);for(let _ in y.attributes)t.remove(y.attributes[_]);y.removeEventListener("dispose",l),delete s[y.id],a.unregister(y);let T=r.get(y);T&&(t.remove(T),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,e.memory.geometries--}function u(y,T){return s[T.id]!==void 0||(T.addEventListener("dispose",l),s[T.id]=new WeakRef(T),a.register(T,T.id,T),e.memory.geometries++),T}function f(y){let T=y.attributes;for(let _ in T)t.update(T[_],i.ARRAY_BUFFER)}function p(y){let T=y.index,_=y.attributes.position,x=0;if(_===void 0)return;let R=T!==null?T.array.length:_.array.length/3-1,N=_.count>=65535?eo:to,C=new N(Math.ceil(R/3)*6,1),B=C.array;if(T!==null){let v=T.array;x=T.version;for(let A=0,K=0;A<R;A+=3){let V=v[A+0],J=v[A+1],tt=v[A+2];B[K++]=V,B[K++]=J,B[K++]=J,B[K++]=tt,B[K++]=tt,B[K++]=V}}else{x=_.version;for(let v=0,A=0;v<R;v+=3){let K=v+0,V=v+1,J=v+2;B[A++]=K,B[A++]=V,B[A++]=V,B[A++]=J,B[A++]=J,B[A++]=K}}C.version=x;let L=r.get(y);L&&t.remove(L),r.set(y,C)}function m(y){let T=r.get(y);if(T){let _=y.index;_!==null&&T.version<_.version&&p(y)}else p(y);return r.get(y)}function d(){for(let y in s){let T=s[y].deref();T!==void 0&&h(T)}}return{get:u,update:f,getWireframeAttribute:m,dispose:d}}function I_(i,t,e){let n;function s(p){n=p}let r,a;function l(p){r=p.type,a=p.bytesPerElement}function h(p,m){i.drawElements(n,m,r,p*a),e.update(m,n,1)}function u(p,m,d){d!==0&&(i.drawElementsInstanced(n,m,r,p*a,d),e.update(m,n,d))}function f(p,m,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,p,0,d);let T=0;for(let _=0;_<d;_++)T+=m[_];e.update(T,n,1)}this.setMode=s,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function L_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:fe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function N_(i,t,e){let n=new WeakMap,s=new nn;function r(a,l,h){let u=a.morphTargetInfluences,f=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,p=f!==void 0?f.length:0,m=n.get(l);if(m===void 0||m.count!==p){let K=function(){v.dispose(),n.delete(l),l.removeEventListener("dispose",K)};m!==void 0&&m.texture.dispose();let d=l.morphAttributes.position!==void 0,y=l.morphAttributes.normal!==void 0,T=l.morphAttributes.color!==void 0,_=l.morphAttributes.position||[],x=l.morphAttributes.normal||[],R=l.morphAttributes.color||[],N=0;d===!0&&(N=1),y===!0&&(N=2),T===!0&&(N=3);let C=l.attributes.position.count*N,B=1;C>t.maxTextureSize&&(B=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);let L=new Float32Array(C*B*4*p),v=new Qa(L,C,B,p);v.type=yi,v.needsUpdate=!0;let A=N*4;for(let V=0;V<p;V++){let J=_[V],tt=x[V],lt=R[V],X=C*B*4*V;for(let ot=0;ot<J.count;ot++){let ht=ot*A;d===!0&&(s.fromBufferAttribute(J,ot),L[X+ht+0]=s.x,L[X+ht+1]=s.y,L[X+ht+2]=s.z,L[X+ht+3]=0),y===!0&&(s.fromBufferAttribute(tt,ot),L[X+ht+4]=s.x,L[X+ht+5]=s.y,L[X+ht+6]=s.z,L[X+ht+7]=0),T===!0&&(s.fromBufferAttribute(lt,ot),L[X+ht+8]=s.x,L[X+ht+9]=s.y,L[X+ht+10]=s.z,L[X+ht+11]=lt.itemSize===4?s.w:1)}}m={count:p,texture:v,size:new Zt(C,B)},n.set(l,m),l.addEventListener("dispose",K)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let T=0;T<u.length;T++)d+=u[T];let y=l.morphTargetsRelative?1:1-d;h.getUniforms().setValue(i,"morphTargetBaseInfluence",y),h.getUniforms().setValue(i,"morphTargetInfluences",u)}h.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),h.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function D_(i,t,e,n,s){let r=new WeakMap;function a(u){let f=s.render.frame,p=u.geometry,m=t.get(u,p);if(r.get(m)!==f&&(t.update(m),r.set(m,f)),u.isInstancedMesh&&(u.hasEventListener("dispose",h)===!1&&u.addEventListener("dispose",h),r.get(u)!==f&&(e.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,i.ARRAY_BUFFER),r.set(u,f))),u.isSkinnedMesh){let d=u.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return m}function l(){r=new WeakMap}function h(u){let f=u.target;f.removeEventListener("dispose",h),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:l}}var U_={[cu]:"LINEAR_TONE_MAPPING",[hu]:"REINHARD_TONE_MAPPING",[uu]:"CINEON_TONE_MAPPING",[xo]:"ACES_FILMIC_TONE_MAPPING",[fu]:"AGX_TONE_MAPPING",[pu]:"NEUTRAL_TONE_MAPPING",[du]:"CUSTOM_TONE_MAPPING"};function O_(i,t,e,n,s,r){let a=new si(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,h=null,u=null,f=new Tn;f.setAttribute("position",new Ge([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Ge([0,2,0,0,2,0],2));let p=new kl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new re(f,p),d=new po(-1,1,1,-1,0,1),y=null,T=null,_=!1,x,R=null,N=[],C=!1;this.setSize=function(B,L){a.setSize(B,L),l!==null&&l.setSize(B,L),h!==null&&h.setSize(B,L);for(let v=0;v<N.length;v++){let A=N[v];A.setSize&&A.setSize(B,L)}},this.setEffects=function(B){N=B,C=N.length>0&&N[0].isRenderPass===!0;let L=a.width,v=a.height;N.length>0&&l===null&&(l=new si(L,v,{type:Ci,depthBuffer:!1,stencilBuffer:!1}),h=new si(L,v,{type:Ci,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&N.some(K=>K.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&u===null&&(u=new cs(L,v),r===!0&&(u.format=fs,u.type=pr)),a.dispose(),a.depthTexture=A?u:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let K=0;K<N.length;K++){let V=N[K];V.setSize&&V.setSize(L,v),A&&V.needsDepthTexture===!0&&V.setDepthTexture&&V.setDepthTexture(u)}},this.begin=function(B,L){if(_||B.toneMapping===Vi&&N.length===0)return!1;if(R=L,L!==null){let v=L.width,A=L.height;(a.width!==v||a.height!==A)&&this.setSize(v,A)}return C===!1&&B.setRenderTarget(a),x=B.toneMapping,B.toneMapping=Vi,!0},this.hasRenderPass=function(){return C},this.end=function(B,L){B.toneMapping=x,_=!0;let v=a,A=l;for(let K=0;K<N.length;K++){let V=N[K];V.enabled!==!1&&(V.render(B,A,v,L),V.needsSwap!==!1&&(v=A,A=A===l?h:l))}if(y!==B.outputColorSpace||T!==B.toneMapping){y=B.outputColorSpace,T=B.toneMapping,p.defines={},Pe.getTransfer(y)===ze&&(p.defines.SRGB_TRANSFER="");let K=U_[T];K&&(p.defines[K]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=v.texture,B.setRenderTarget(R),B.render(m,d),R=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),f.dispose(),p.dispose()}}var Tp=new zn,Ap=new cs(1,1),Rp=new ao(1),Cp=new Qa,Pp=new Rl,Ip=new ro,rp=[],ap=[],op=new Float32Array(16),lp=new Float32Array(9),cp=new Float32Array(4);function xa(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=rp[s];if(r===void 0&&(r=new Float32Array(s),rp[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function vn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Mn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function qc(i,t){let e=ap[t];e===void 0&&(e=new Int32Array(t),ap[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function F_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function B_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2fv(this.addr,t),Mn(e,t)}}function k_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(vn(e,t))return;i.uniform3fv(this.addr,t),Mn(e,t)}}function z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4fv(this.addr,t),Mn(e,t)}}function H_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Mn(e,t)}else{if(vn(e,n))return;cp.set(n),i.uniformMatrix2fv(this.addr,!1,cp),Mn(e,n)}}function G_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Mn(e,t)}else{if(vn(e,n))return;lp.set(n),i.uniformMatrix3fv(this.addr,!1,lp),Mn(e,n)}}function V_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Mn(e,t)}else{if(vn(e,n))return;op.set(n),i.uniformMatrix4fv(this.addr,!1,op),Mn(e,n)}}function W_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function X_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2iv(this.addr,t),Mn(e,t)}}function q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;i.uniform3iv(this.addr,t),Mn(e,t)}}function Y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4iv(this.addr,t),Mn(e,t)}}function Z_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function J_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2uiv(this.addr,t),Mn(e,t)}}function $_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;i.uniform3uiv(this.addr,t),Mn(e,t)}}function K_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4uiv(this.addr,t),Mn(e,t)}}function Yc(i){return i.version===0&&(i.compareFunction=Eu,i.needsUpdate=!0),i}function j_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Yc(Ap):r=Tp,e.setTexture2D(t||r,s)}function Q_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Pp,s)}function ty(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Yc(Rp):r=Ip,e.setTextureCube(t||r,s)}function ey(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Cp,s)}function ny(i){switch(i){case 5126:return F_;case 35664:return B_;case 35665:return k_;case 35666:return z_;case 35674:return H_;case 35675:return G_;case 35676:return V_;case 5124:case 35670:return W_;case 35667:case 35671:return X_;case 35668:case 35672:return q_;case 35669:case 35673:return Y_;case 5125:return Z_;case 36294:return J_;case 36295:return $_;case 36296:return K_;case 35678:case 36198:case 36298:case 36306:case 35682:return j_;case 35679:case 36299:case 36307:return Q_;case 35680:case 36300:case 36308:case 36293:return ty;case 36289:case 36303:case 36311:case 36292:return ey}}function iy(i,t){i.uniform1fv(this.addr,t)}function sy(i,t){let e=xa(t,this.size,2);i.uniform2fv(this.addr,e)}function ry(i,t){let e=xa(t,this.size,3);i.uniform3fv(this.addr,e)}function ay(i,t){let e=xa(t,this.size,4);i.uniform4fv(this.addr,e)}function oy(i,t){let e=xa(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ly(i,t){let e=xa(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function cy(i,t){let e=xa(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function hy(i,t){i.uniform1iv(this.addr,t)}function uy(i,t){i.uniform2iv(this.addr,t)}function dy(i,t){i.uniform3iv(this.addr,t)}function fy(i,t){i.uniform4iv(this.addr,t)}function py(i,t){i.uniform1uiv(this.addr,t)}function my(i,t){i.uniform2uiv(this.addr,t)}function gy(i,t){i.uniform3uiv(this.addr,t)}function xy(i,t){i.uniform4uiv(this.addr,t)}function _y(i,t,e){let n=this.cache,s=t.length,r=qc(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Yc(Ap):a=Tp;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function yy(i,t,e){let n=this.cache,s=t.length,r=qc(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Pp,r[a])}function vy(i,t,e){let n=this.cache,s=t.length,r=qc(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Yc(Rp):a=Ip;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function My(i,t,e){let n=this.cache,s=t.length,r=qc(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Cp,r[a])}function Sy(i){switch(i){case 5126:return iy;case 35664:return sy;case 35665:return ry;case 35666:return ay;case 35674:return oy;case 35675:return ly;case 35676:return cy;case 5124:case 35670:return hy;case 35667:case 35671:return uy;case 35668:case 35672:return dy;case 35669:case 35673:return fy;case 5125:return py;case 36294:return my;case 36295:return gy;case 36296:return xy;case 35678:case 36198:case 36298:case 36306:case 35682:return _y;case 35679:case 36299:case 36307:return yy;case 35680:case 36300:case 36308:case 36293:return vy;case 36289:case 36303:case 36311:case 36292:return My}}var Bu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ny(e.type)}},ku=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sy(e.type)}},zu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Ou=/(\w+)(\])?(\[|\.)?/g;function hp(i,t){i.seq.push(t),i.map[t.id]=t}function by(i,t,e){let n=i.name,s=n.length;for(Ou.lastIndex=0;;){let r=Ou.exec(n),a=Ou.lastIndex,l=r[1],h=r[2]==="]",u=r[3];if(h&&(l=l|0),u===void 0||u==="["&&a+2===s){hp(e,u===void 0?new Bu(l,i,t):new ku(l,i,t));break}else{let p=e.map[l];p===void 0&&(p=new zu(l),hp(e,p)),e=p}}}var ma=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),h=t.getUniformLocation(e,l.name);by(l,h,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],h=n[l.id];h.needsUpdate!==!1&&l.setValue(t,h.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function up(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ey=37297,wy=0;function Ty(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var dp=new _e;function Ay(i){Pe._getMatrix(dp,Pe.workingColorSpace,i);let t=`mat3( ${dp.elements.map(e=>e.toFixed(4))} )`;switch(Pe.getTransfer(i)){case Ka:return[t,"LinearTransferOETF"];case ze:return[t,"sRGBTransferOETF"];default:return oe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function fp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ty(i.getShaderSource(t),l)}else return r}function Ry(i,t){let e=Ay(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Cy={[cu]:"Linear",[hu]:"Reinhard",[uu]:"Cineon",[xo]:"ACESFilmic",[fu]:"AgX",[pu]:"Neutral",[du]:"Custom"};function Py(i,t){let e=Cy[t];return e===void 0?(oe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Wc=new G;function Iy(){Pe.getLuminanceCoefficients(Wc);let i=Wc.x.toFixed(4),t=Wc.y.toFixed(4),e=Wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ly(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(To).join(`
`)}function Ny(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Dy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function To(i){return i!==""}function pp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function mp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Uy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hu(i){return i.replace(Uy,Oy)}function Oy(i,t){let e=we[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Hu(e)}var Fy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gp(i){return i.replace(Fy,By)}function By(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var ky={[hr]:"SHADOWMAP_TYPE_PCF",[ha]:"SHADOWMAP_TYPE_VSM"};function zy(i){return ky[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Hy={[da]:"ENVMAP_MODE_REFRACTION"};function Gy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Hy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Vy={[lu]:"ENVMAP_BLENDING_MULTIPLY",[Nf]:"ENVMAP_BLENDING_MIX",[Df]:"ENVMAP_BLENDING_ADD"};function Wy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Vy[i.combine]||"ENVMAP_BLENDING_NONE"}function Xy(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,h=zy(e),u=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Gy(e),p=Wy(e),m=Ly(e),d=Ny(r),y=s.createProgram(),T,_,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(T=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(To).join(`
`),T.length>0&&(T+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(To).join(`
`),_.length>0&&(_+=`
`)):(T=[xp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(To).join(`
`),_=[xp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vi?"#define TONE_MAPPING":"",e.toneMapping!==Vi?we.tonemapping_pars_fragment:"",e.toneMapping!==Vi?Py("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,Ry("linearToOutputTexel",e.outputColorSpace),Iy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(To).join(`
`)),a=Hu(a),a=pp(a,e),a=mp(a,e),l=Hu(l),l=pp(l,e),l=mp(l,e),a=gp(a),l=gp(l),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,T=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,_=["#define varying in",e.glslVersion===wu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let R=x+T+a,N=x+_+l,C=up(s,s.VERTEX_SHADER,R),B=up(s,s.FRAGMENT_SHADER,N);s.attachShader(y,C),s.attachShader(y,B),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function L(V){if(i.debug.checkShaderErrors){let J=s.getProgramInfoLog(y)||"",tt=s.getShaderInfoLog(C)||"",lt=s.getShaderInfoLog(B)||"",X=J.trim(),ot=tt.trim(),ht=lt.trim(),rt=!0,vt=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(rt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,C,B);else{let ct=fp(s,C,"vertex"),xt=fp(s,B,"fragment");fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+X+`
`+ct+`
`+xt)}else X!==""?oe("WebGLProgram: Program Info Log:",X):(ot===""||ht==="")&&(vt=!1);vt&&(V.diagnostics={runnable:rt,programLog:X,vertexShader:{log:ot,prefix:T},fragmentShader:{log:ht,prefix:_}})}s.deleteShader(C),s.deleteShader(B),v=new ma(s,y),A=Dy(s,y)}let v;this.getUniforms=function(){return v===void 0&&L(this),v};let A;this.getAttributes=function(){return A===void 0&&L(this),A};let K=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return K===!1&&(K=s.getProgramParameter(y,Ey)),K},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=wy++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=C,this.fragmentShader=B,this}var qy=0,Gu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Vu(t),e.set(t,n)),n}},Vu=class{constructor(t){this.id=qy++,this.code=t,this.usedTimes=0}};function Yy(i){return i===qs||i===bo||i===Eo}function Zy(i,t,e,n,s,r){let a=new ea,l=new Gu,h=new Set,u=[],f=new Map,p=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return h.add(v),v===0?"uv":`uv${v}`}function y(v,A,K,V,J,tt){let lt=V.fog,X=J.geometry,ot=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?V.environment:null,ht=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,rt=t.get(v.envMap||ot,ht),vt=m[v.type],ct=n.precision;v.precision!==null&&(ct=n.getMaxPrecision(v.precision),ct!==v.precision&&oe("WebGLProgram.getParameters:",v.precision,"not supported, using",ct,"instead."));let xt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,yt=xt!==void 0?xt.length:0,ne=0;X.morphAttributes.position!==void 0&&(ne=1),X.morphAttributes.normal!==void 0&&(ne=2),X.morphAttributes.color!==void 0&&(ne=3);let pe,pt,zt,Jt;if(vt){let Ct=Xi[vt];pe=Ct.vertexShader,pt=Ct.fragmentShader}else{pe=v.vertexShader,pt=v.fragmentShader;let Ct=l.getVertexShaderStage(v),De=l.getFragmentShaderStage(v);l.update(v,Ct,De),zt=Ct.id,Jt=De.id}let Dt=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),he=J.isInstancedMesh===!0,on=J.isBatchedMesh===!0,Xt=!!v.map,le=!!v.matcap,Ne=!!rt,ue=Ne&&rt.isPMREMTexture===!0,Wt=!!v.aoMap,me=!!v.lightMap,ln=!!v.bumpMap&&v.wireframe===!1,Ye=!!v.normalMap,Gn=!!v.displacementMap,Ze=!!v.emissiveMap,xn=!!v.metalnessMap,Rn=!!v.roughnessMap,Un=v.anisotropy>0,z=v.clearcoat>0,On=v.diffuseRoughness>0,ie=v.dispersion>0,ce=v.retroreflectivity>0,At=v.iridescence>0,We=v.sheen>0,se=v.transmission>0,ae=Un&&!!v.anisotropyMap,P=z&&!!v.clearcoatMap,S=z&&!!v.clearcoatNormalMap,it=z&&!!v.clearcoatRoughnessMap,St=On&&!!v.diffuseRoughnessMap,gt=At&&!!v.iridescenceMap,Rt=At&&!!v.iridescenceThicknessMap,Ut=We&&!!v.sheenColorMap,dt=We&&!!v.sheenRoughnessMap,ft=!!v.specularMap,It=!!v.specularColorMap,U=!!v.specularIntensityMap,et=se&&!!v.transmissionMap,Q=se&&!!v.thicknessMap,mt=!!v.gradientMap,bt=!!v.alphaMap,Pt=v.alphaTest>0,ee=!!v.alphaHash,ye=!!v.extensions,Et=Vi;v.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(Et=i.toneMapping);let Tt=ue?rt.isCompressedCubeTexture?rt.image[0].mipmaps:rt.mipmaps:null,kt={shaderID:vt,shaderType:v.type,shaderName:v.name,vertexShader:pe,fragmentShader:pt,defines:v.defines,customVertexShaderID:zt,customFragmentShaderID:Jt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:ct,batching:on,batchingColor:on&&J._colorsTexture!==null,instancing:he,instancingColor:he&&J.instanceColor!==null,instancingMorph:he&&J.morphTexture!==null,outputColorSpace:Dt===null?i.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:Pe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Xt,matcap:le,envMap:Ne,envMapMode:Ne&&rt.mapping,envMapPMREM:ue,envMapMaxLod:ue?Tt.length-1:null,envMapSize:ue?Tt[0].width:null,aoMap:Wt,lightMap:me,bumpMap:ln,normalMap:Ye,displacementMap:Gn,emissiveMap:Ze,normalMapObjectSpace:Ye&&v.normalMapType===Ff,normalMapTangentSpace:Ye&&v.normalMapType===Gc,packedNormalMap:Ye&&v.normalMapType===Gc&&Yy(v.normalMap.format),metalnessMap:xn,roughnessMap:Rn,anisotropy:Un,anisotropyMap:ae,clearcoat:z,clearcoatMap:P,clearcoatNormalMap:S,clearcoatRoughnessMap:it,diffuseRoughness:On,diffuseRoughnessMap:St,dispersion:ie,retroreflection:ce,iridescence:At,iridescenceMap:gt,iridescenceThicknessMap:Rt,sheen:We,sheenColorMap:Ut,sheenRoughnessMap:dt,specularMap:ft,specularColorMap:It,specularIntensityMap:U,transmission:se,transmissionMap:et,thicknessMap:Q,gradientMap:mt,opaque:v.transparent===!1&&v.blending===ua&&v.alphaToCoverage===!1,alphaMap:bt,alphaTest:Pt,alphaHash:ee,combine:v.combine,mapUv:Xt&&d(v.map.channel),aoMapUv:Wt&&d(v.aoMap.channel),lightMapUv:me&&d(v.lightMap.channel),bumpMapUv:ln&&d(v.bumpMap.channel),normalMapUv:Ye&&d(v.normalMap.channel),displacementMapUv:Gn&&d(v.displacementMap.channel),emissiveMapUv:Ze&&d(v.emissiveMap.channel),metalnessMapUv:xn&&d(v.metalnessMap.channel),roughnessMapUv:Rn&&d(v.roughnessMap.channel),anisotropyMapUv:ae&&d(v.anisotropyMap.channel),clearcoatMapUv:P&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:St&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:gt&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:dt&&d(v.sheenRoughnessMap.channel),specularMapUv:ft&&d(v.specularMap.channel),specularColorMapUv:It&&d(v.specularColorMap.channel),specularIntensityMapUv:U&&d(v.specularIntensityMap.channel),transmissionMapUv:et&&d(v.transmissionMap.channel),thicknessMapUv:Q&&d(v.thicknessMap.channel),alphaMapUv:bt&&d(v.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Ye||Un),vertexNormals:!!X.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!X.attributes.uv&&(Xt||bt),fog:!!lt,useFog:v.fog===!0,fogExp2:!!lt&&lt.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||X.attributes.normal===void 0&&Ye===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:wt,skinning:J.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:ne,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:tt.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&K.length>0,shadowMapType:i.shadowMap.type,toneMapping:Et,decodeVideoTexture:Xt&&v.map.isVideoTexture===!0&&Pe.getTransfer(v.map.colorSpace)===ze,decodeVideoTextureEmissive:Ze&&v.emissiveMap.isVideoTexture===!0&&Pe.getTransfer(v.emissiveMap.colorSpace)===ze,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Hn,flipSided:v.side===An,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ye&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&v.extensions.multiDraw===!0||on)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return kt.vertexUv1s=h.has(1),kt.vertexUv2s=h.has(2),kt.vertexUv3s=h.has(3),h.clear(),kt}function T(v){let A=[];if(v.shaderID?A.push(v.shaderID):(A.push(v.customVertexShaderID),A.push(v.customFragmentShaderID)),v.defines!==void 0)for(let K in v.defines)A.push(K),A.push(v.defines[K]);return v.isRawShaderMaterial===!1&&(_(A,v),x(A,v),A.push(i.outputColorSpace)),A.push(v.customProgramCacheKey),A.join()}function _(v,A){v.push(A.precision),v.push(A.outputColorSpace),v.push(A.envMapMode),v.push(A.envMapPMREM),v.push(A.envMapMaxLod),v.push(A.envMapSize),v.push(A.mapUv),v.push(A.alphaMapUv),v.push(A.lightMapUv),v.push(A.aoMapUv),v.push(A.bumpMapUv),v.push(A.normalMapUv),v.push(A.displacementMapUv),v.push(A.emissiveMapUv),v.push(A.metalnessMapUv),v.push(A.roughnessMapUv),v.push(A.anisotropyMapUv),v.push(A.clearcoatMapUv),v.push(A.clearcoatNormalMapUv),v.push(A.clearcoatRoughnessMapUv),v.push(A.diffuseRoughnessMapUv),v.push(A.iridescenceMapUv),v.push(A.iridescenceThicknessMapUv),v.push(A.sheenColorMapUv),v.push(A.sheenRoughnessMapUv),v.push(A.specularMapUv),v.push(A.specularColorMapUv),v.push(A.specularIntensityMapUv),v.push(A.transmissionMapUv),v.push(A.thicknessMapUv),v.push(A.combine),v.push(A.fogExp2),v.push(A.sizeAttenuation),v.push(A.morphTargetsCount),v.push(A.numSunLights),v.push(A.numDirLights),v.push(A.numPointLights),v.push(A.numSpotLights),v.push(A.numSpotLightMaps),v.push(A.numHemiLights),v.push(A.numRectAreaLights),v.push(A.numSunLightShadows),v.push(A.numDirLightShadows),v.push(A.numPointLightShadows),v.push(A.numSpotLightShadows),v.push(A.numSpotLightShadowsWithMaps),v.push(A.numLightProbes),v.push(A.numLightProbeGrids),v.push(A.shadowMapType),v.push(A.toneMapping),v.push(A.numClippingPlanes),v.push(A.numClipIntersection),v.push(A.depthPacking)}function x(v,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function R(v){let A=m[v.type],K;if(A){let V=Xi[A];K=jf.clone(V.uniforms)}else K=v.uniforms;return K}function N(v,A){let K=f.get(A);return K!==void 0?++K.usedTimes:(K=new Xy(i,A,v,s),u.push(K),f.set(A,K)),K}function C(v){if(--v.usedTimes===0){let A=u.indexOf(v);u[A]=u[u.length-1],u.pop(),f.delete(v.cacheKey),v.destroy()}}function B(v){l.remove(v)}function L(){l.dispose()}return{getParameters:y,getProgramCacheKey:T,getUniforms:R,acquireProgram:N,releaseProgram:C,releaseShaderCache:B,programs:u,dispose:L}}function Jy(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,h){i.get(a)[l]=h}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function $y(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function _p(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function yp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(m){let d=0;return m.isInstancedMesh&&(d+=2),m.isSkinnedMesh&&(d+=1),d}function l(m,d,y,T,_,x){let R=i[t];return R===void 0?(R={id:m.id,object:m,geometry:d,material:y,materialVariant:a(m),groupOrder:T,renderOrder:m.renderOrder,z:_,group:x},i[t]=R):(R.id=m.id,R.object=m,R.geometry=d,R.material=y,R.materialVariant=a(m),R.groupOrder=T,R.renderOrder=m.renderOrder,R.z=_,R.group=x),t++,R}function h(m,d,y,T,_,x,R){R.reversedDepth===!0&&(_=-_);let N=l(m,d,y,T,_,x);y.transmission>0?n.push(N):y.transparent===!0?s.push(N):e.push(N)}function u(m,d,y,T,_,x){let R=l(m,d,y,T,_,x);y.transmission>0?n.unshift(R):y.transparent===!0?s.unshift(R):e.unshift(R)}function f(m,d){e.length>1&&e.sort(m||$y),n.length>1&&n.sort(d||_p),s.length>1&&s.sort(d||_p)}function p(){for(let m=t,d=i.length;m<d;m++){let y=i[m];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:h,unshift:u,finish:p,sort:f}}function Ky(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new yp,i.set(n,[a])):s>=r.length?(a=new yp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function jy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new xe};break;case"SpotLight":e={position:new G,direction:new G,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new xe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":e={color:new xe,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function Qy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var tv=0;function ev(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function nv(i){let t=new jy,e=Qy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new G);let s=new G,r=new Oe,a=new Oe;function l(u){let f=0,p=0,m=0;for(let tt=0;tt<9;tt++)n.probe[tt].set(0,0,0);let d=0,y=0,T=0,_=0,x=0,R=0,N=0,C=0,B=0,L=0,v=0,A=0,K=0,V=0;u.sort(ev);for(let tt=0,lt=u.length;tt<lt;tt++){let X=u[tt],ot=X.color,ht=X.intensity,rt=X.distance,vt=null;if(X.shadow&&X.shadow.map&&(X.shadow.map.texture.format===qs?vt=X.shadow.map.texture:vt=X.shadow.map.depthTexture||X.shadow.map.texture),X.isAmbientLight)f+=ot.r*ht,p+=ot.g*ht,m+=ot.b*ht;else if(X.isLightProbe){for(let ct=0;ct<9;ct++)n.probe[ct].addScaledVector(X.sh.coefficients[ct],ht);V++}else if(X.isSunLight){let ct=t.get(X);if(ct.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){let xt=X.shadow,yt=e.get(X);yt.shadowIntensity=xt.intensity,yt.shadowBias=xt.bias,yt.shadowNormalBias=xt.normalBias,yt.shadowRadius=xt.radius,yt.shadowMapSize.copy(xt.mapSize).multiply(xt.getFrameExtents()),n.sunShadow[y]=yt,n.sunShadowMap[y]=vt;let ne=xt.getViewportCount();for(let pe=0;pe<ne;pe++)n.sunShadowMatrix[T+pe]=xt.getMatrix(pe),n.sunShadowCascade[T+pe]=xt._cascadeData[pe];T+=ne,y++}n.sun[d]=ct,d++}else if(X.isDirectionalLight){let ct=t.get(X);if(ct.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){let xt=X.shadow,yt=e.get(X);yt.shadowIntensity=xt.intensity,yt.shadowBias=xt.bias,yt.shadowNormalBias=xt.normalBias,yt.shadowRadius=xt.radius,yt.shadowMapSize=xt.mapSize,n.directionalShadow[_]=yt,n.directionalShadowMap[_]=vt,n.directionalShadowMatrix[_]=X.shadow.matrix,B++}n.directional[_]=ct,_++}else if(X.isSpotLight){let ct=t.get(X);ct.position.setFromMatrixPosition(X.matrixWorld),ct.color.copy(ot).multiplyScalar(ht),ct.distance=rt,ct.coneCos=Math.cos(X.angle),ct.penumbraCos=Math.cos(X.angle*(1-X.penumbra)),ct.decay=X.decay,n.spot[R]=ct;let xt=X.shadow;if(X.map&&(n.spotLightMap[A]=X.map,A++,xt.updateMatrices(X),X.castShadow&&K++),n.spotLightMatrix[R]=xt.matrix,X.castShadow){let yt=e.get(X);yt.shadowIntensity=xt.intensity,yt.shadowBias=xt.bias,yt.shadowNormalBias=xt.normalBias,yt.shadowRadius=xt.radius,yt.shadowMapSize=xt.mapSize,n.spotShadow[R]=yt,n.spotShadowMap[R]=vt,v++}R++}else if(X.isRectAreaLight){let ct=t.get(X);ct.color.copy(ot).multiplyScalar(ht),ct.halfWidth.set(X.width*.5,0,0),ct.halfHeight.set(0,X.height*.5,0),n.rectArea[N]=ct,N++}else if(X.isPointLight){let ct=t.get(X);if(ct.color.copy(X.color).multiplyScalar(X.intensity),ct.distance=X.distance,ct.decay=X.decay,X.castShadow){let xt=X.shadow,yt=e.get(X);yt.shadowIntensity=xt.intensity,yt.shadowBias=xt.bias,yt.shadowNormalBias=xt.normalBias,yt.shadowRadius=xt.radius,yt.shadowMapSize=xt.mapSize,yt.shadowCameraNear=xt.camera.near,yt.shadowCameraFar=xt.camera.far,n.pointShadow[x]=yt,n.pointShadowMap[x]=vt,n.pointShadowMatrix[x]=X.shadow.matrix,L++}n.point[x]=ct,x++}else if(X.isHemisphereLight){let ct=t.get(X);ct.skyColor.copy(X.color).multiplyScalar(ht),ct.groundColor.copy(X.groundColor).multiplyScalar(ht),n.hemi[C]=ct,C++}}N>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Gt.LTC_FLOAT_1,n.rectAreaLTC2=Gt.LTC_FLOAT_2):(n.rectAreaLTC1=Gt.LTC_HALF_1,n.rectAreaLTC2=Gt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=p,n.ambient[2]=m;let J=n.hash;(J.sunLength!==d||J.directionalLength!==_||J.pointLength!==x||J.spotLength!==R||J.rectAreaLength!==N||J.hemiLength!==C||J.numSunShadows!==y||J.numDirectionalShadows!==B||J.numPointShadows!==L||J.numSpotShadows!==v||J.numSpotMaps!==A||J.numLightProbes!==V)&&(n.sun.length=d,n.directional.length=_,n.spot.length=R,n.rectArea.length=N,n.point.length=x,n.hemi.length=C,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=B,n.directionalShadowMap.length=B,n.directionalShadowMatrix.length=B,n.pointShadow.length=L,n.pointShadowMap.length=L,n.pointShadowMatrix.length=L,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+A-K,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=K,n.numLightProbes=V,J.sunLength=d,J.directionalLength=_,J.pointLength=x,J.spotLength=R,J.rectAreaLength=N,J.hemiLength=C,J.numSunShadows=y,J.numDirectionalShadows=B,J.numPointShadows=L,J.numSpotShadows=v,J.numSpotMaps=A,J.numLightProbes=V,n.version=tv++)}function h(u,f){let p=0,m=0,d=0,y=0,T=0,_=0,x=f.matrixWorldInverse;for(let R=0,N=u.length;R<N;R++){let C=u[R];if(C.isSunLight){let B=n.sun[p];B.direction.setFromMatrixPosition(C.matrixWorld),B.direction.transformDirection(x),p++}else if(C.isDirectionalLight){let B=n.directional[m];B.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),B.direction.sub(s),B.direction.transformDirection(x),m++}else if(C.isSpotLight){let B=n.spot[y];B.position.setFromMatrixPosition(C.matrixWorld),B.position.applyMatrix4(x),B.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),B.direction.sub(s),B.direction.transformDirection(x),y++}else if(C.isRectAreaLight){let B=n.rectArea[T];B.position.setFromMatrixPosition(C.matrixWorld),B.position.applyMatrix4(x),a.identity(),r.copy(C.matrixWorld),r.premultiply(x),a.extractRotation(r),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),B.halfWidth.applyMatrix4(a),B.halfHeight.applyMatrix4(a),T++}else if(C.isPointLight){let B=n.point[d];B.position.setFromMatrixPosition(C.matrixWorld),B.position.applyMatrix4(x),d++}else if(C.isHemisphereLight){let B=n.hemi[_];B.direction.setFromMatrixPosition(C.matrixWorld),B.direction.transformDirection(x),_++}}}return{setup:l,setupView:h,state:n}}function vp(i){let t=new nv(i),e=[],n=[],s=[];function r(p){f.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function l(p){n.push(p)}function h(){t.setup(e),s.sort((p,m)=>p.priority-m.priority||p.id-m.id)}function u(p){t.setupView(e,p)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:h,setupLightsView:u,pushLight:a,pushShadow:l}}function iv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new vp(i),t.set(s,[l])):r>=a.length?(l=new vp(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var sv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rv=`uniform sampler2D shadow_pass;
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
}`,av=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],ov=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Mp=new Oe,wo=new G,Fu=new G;function lv(i,t,e){let n=new ks,s=new Zt,r=new Zt,a=new nn,l=new zl,h=new Hl,u={},f=e.maxTextureSize,p={[Xs]:An,[An]:Xs,[Hn]:Hn},m=new _i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Zt},radius:{value:4}},vertexShader:sv,fragmentShader:rv}),d=m.clone();d.defines.HORIZONTAL_PASS=1;let y=new Tn;y.setAttribute("position",new wi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new re(y,m),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hr;let x=this.type;this.render=function(L,v,A){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||L.length===0)return;this.type===ec&&(oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=hr);let K=i.getRenderTarget(),V=i.getActiveCubeFace(),J=i.getActiveMipmapLevel(),tt=i.state;tt.setBlending(ur),tt.buffers.depth.getReversed()===!0?tt.buffers.color.setClear(0,0,0,0):tt.buffers.color.setClear(1,1,1,1),tt.buffers.depth.setTest(!0),tt.setScissorTest(!1);let lt=x!==this.type;lt&&v.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(ot=>ot.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,ot=L.length;X<ot;X++){let ht=L[X],rt=ht.shadow;if(rt===void 0){oe("WebGLShadowMap:",ht,"has no shadow.");continue}if(rt.autoUpdate===!1&&rt.needsUpdate===!1)continue;s.copy(rt.mapSize);let vt=rt.getFrameExtents();s.multiply(vt),r.copy(rt.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/vt.x),s.x=r.x*vt.x,rt.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/vt.y),s.y=r.y*vt.y,rt.mapSize.y=r.y));let ct=i.state.buffers.depth.getReversed();if(rt.camera._reversedDepth=ct,rt.map===null||lt===!0){if(rt.map!==null&&(rt.map.depthTexture!==null&&(rt.map.depthTexture.dispose(),rt.map.depthTexture=null),rt.map.dispose()),this.type===ha){if(ht.isPointLight){oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}rt.map=new si(s.x,s.y,{format:qs,type:Ci,minFilter:kn,magFilter:kn,generateMipmaps:!1}),rt.map.texture.name=ht.name+".shadowMap",rt.map.depthTexture=new cs(s.x,s.y,yi),rt.map.depthTexture.name=ht.name+".shadowMapDepth",rt.map.depthTexture.format=rs,rt.map.depthTexture.compareFunction=null,rt.map.depthTexture.minFilter=mn,rt.map.depthTexture.magFilter=mn}else ht.isPointLight?(rt.map=new Ao(s.x),rt.map.depthTexture=new ao(s.x,Ri)):(rt.map=new si(s.x,s.y),rt.map.depthTexture=new cs(s.x,s.y,Ri)),rt.map.depthTexture.name=ht.name+".shadowMap",rt.map.depthTexture.format=rs,this.type===hr?(rt.map.depthTexture.compareFunction=ct?bu:Su,rt.map.depthTexture.minFilter=kn,rt.map.depthTexture.magFilter=kn):(rt.map.depthTexture.compareFunction=null,rt.map.depthTexture.minFilter=mn,rt.map.depthTexture.magFilter=mn);rt.camera.updateProjectionMatrix()}rt.map.isWebGLCubeRenderTarget!==!0&&(rt.map.width!==s.x||rt.map.height!==s.y)&&rt.map.setSize(s.x,s.y);let xt=rt.map.isWebGLCubeRenderTarget?6:rt.getViewportCount();ht.isPointLight!==!0&&rt.updateMatrices(ht,A);let yt=rt.camera.layers.mask&4294967294?rt.camera.layers:A.layers;for(let ne=0;ne<xt;ne++){let pe=rt.getCamera(ne);if(ht.isPointLight){let pt=rt.camera,zt=rt.matrix,Jt=ht.distance||pt.far;Jt!==pt.far&&(pt.far=Jt,pt.updateProjectionMatrix()),wo.setFromMatrixPosition(ht.matrixWorld),pt.position.copy(wo),Fu.copy(pt.position),Fu.add(av[ne]),pt.up.copy(ov[ne]),pt.lookAt(Fu),pt.updateMatrixWorld(),zt.makeTranslation(-wo.x,-wo.y,-wo.z),Mp.multiplyMatrices(pt.projectionMatrix,pt.matrixWorldInverse),rt._frustum.setFromProjectionMatrix(Mp,pt.coordinateSystem,pt.reversedDepth)}if(rt.map.isWebGLCubeRenderTarget)i.setRenderTarget(rt.map,ne),i.clear();else{ne===0&&(i.setRenderTarget(rt.map),i.clear());let pt=rt.getViewport(ne);a.set(r.x*pt.x,r.y*pt.y,r.x*pt.z,r.y*pt.w),tt.viewport(a)}n=rt.getFrustum(ne),C(v,A,pe,ht,yt,this.type)}rt.isPointLightShadow!==!0&&this.type===ha&&R(rt,A),rt.needsUpdate=!1}x=this.type,_.needsUpdate=!1,i.setRenderTarget(K,V,J)};function R(L,v){let A=t.update(T);m.defines.VSM_SAMPLES!==L.blurSamples&&(m.defines.VSM_SAMPLES=L.blurSamples,d.defines.VSM_SAMPLES=L.blurSamples,m.needsUpdate=!0,d.needsUpdate=!0),L.mapPass===null?L.mapPass=new si(s.x,s.y,{format:qs,type:Ci}):(L.mapPass.width!==L.map.width||L.mapPass.height!==L.map.height)&&L.mapPass.setSize(L.map.width,L.map.height),m.uniforms.shadow_pass.value=L.map.depthTexture,m.uniforms.resolution.value.set(L.map.width,L.map.height),m.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(v,null,A,m,T,null),d.uniforms.shadow_pass.value=L.mapPass.texture,d.uniforms.resolution.value.set(L.map.width,L.map.height),d.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(v,null,A,d,T,null)}function N(L,v,A,K){let V=null,J=A.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(J!==void 0)V=J;else if(V=A.isPointLight===!0?h:l,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let tt=V.uuid,lt=v.uuid,X=u[tt];X===void 0&&(X={},u[tt]=X);let ot=X[lt];ot===void 0&&(ot=V.clone(),X[lt]=ot,v.addEventListener("dispose",B)),V=ot}if(V.visible=v.visible,V.wireframe=v.wireframe,K===ha?V.side=v.shadowSide!==null?v.shadowSide:v.side:V.side=v.shadowSide!==null?v.shadowSide:p[v.side],V.alphaMap=v.alphaMap,V.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,V.map=v.map,V.clipShadows=v.clipShadows,V.clippingPlanes=v.clippingPlanes,V.clipIntersection=v.clipIntersection,V.displacementMap=v.displacementMap,V.displacementScale=v.displacementScale,V.displacementBias=v.displacementBias,V.wireframeLinewidth=v.wireframeLinewidth,V.linewidth=v.linewidth,A.isPointLight===!0&&V.isMeshDistanceMaterial===!0){let tt=i.properties.get(V);tt.light=A}return V}function C(L,v,A,K,V,J){if(L.visible===!1)return;if(L.layers.test(V)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&J===ha)&&(!L.frustumCulled||L.intersectsFrustum(n))){L.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,L.matrixWorld);let X=t.update(L),ot=L.material;if(Array.isArray(ot)){let ht=X.groups;for(let rt=0,vt=ht.length;rt<vt;rt++){let ct=ht[rt],xt=ot[ct.materialIndex];if(xt&&xt.visible){let yt=N(L,xt,K,J);L.onBeforeShadow(i,L,v,A,X,yt,ct),i.renderBufferDirect(A,null,X,yt,L,ct),L.onAfterShadow(i,L,v,A,X,yt,ct)}}}else if(ot.visible){let ht=N(L,ot,K,J);L.onBeforeShadow(i,L,v,A,X,ht,null),i.renderBufferDirect(A,null,X,ht,L,null),L.onAfterShadow(i,L,v,A,X,ht,null)}}let lt=L.children;for(let X=0,ot=lt.length;X<ot;X++)C(lt[X],v,A,K,V,J)}function B(L){L.target.removeEventListener("dispose",B);for(let A in u){let K=u[A],V=L.target.uuid;V in K&&(K[V].dispose(),delete K[V])}}}function cv(i,t){function e(){let U=!1,et=new nn,Q=null,mt=new nn(0,0,0,0);return{setMask:function(bt){Q!==bt&&!U&&(i.colorMask(bt,bt,bt,bt),Q=bt)},setLocked:function(bt){U=bt},setClear:function(bt,Pt,ee,ye,Et){Et===!0&&(bt*=ye,Pt*=ye,ee*=ye),et.set(bt,Pt,ee,ye),mt.equals(et)===!1&&(i.clearColor(bt,Pt,ee,ye),mt.copy(et))},reset:function(){U=!1,Q=null,mt.set(-1,0,0,0)}}}function n(){let U=!1,et=!1,Q=null,mt=null,bt=null;return{setReversed:function(Pt){if(et!==Pt){let ee=t.get("EXT_clip_control");Pt?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT),et=Pt;let ye=bt;bt=null,this.setClear(ye)}},getReversed:function(){return et},setTest:function(Pt){Pt?wt(i.DEPTH_TEST):he(i.DEPTH_TEST)},setMask:function(Pt){Q!==Pt&&!U&&(i.depthMask(Pt),Q=Pt)},setFunc:function(Pt){if(et&&(Pt=Zf[Pt]),mt!==Pt){switch(Pt){case gl:i.depthFunc(i.NEVER);break;case xl:i.depthFunc(i.ALWAYS);break;case _l:i.depthFunc(i.LESS);break;case $r:i.depthFunc(i.LEQUAL);break;case yl:i.depthFunc(i.EQUAL);break;case vl:i.depthFunc(i.GEQUAL);break;case Ml:i.depthFunc(i.GREATER);break;case Sl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=Pt}},setLocked:function(Pt){U=Pt},setClear:function(Pt){bt!==Pt&&(bt=Pt,et&&(Pt=1-Pt),i.clearDepth(Pt))},reset:function(){U=!1,Q=null,mt=null,bt=null,et=!1}}}function s(){let U=!1,et=null,Q=null,mt=null,bt=null,Pt=null,ee=null,ye=null,Et=null;return{setTest:function(Tt){U||(Tt?wt(i.STENCIL_TEST):he(i.STENCIL_TEST))},setMask:function(Tt){et!==Tt&&!U&&(i.stencilMask(Tt),et=Tt)},setFunc:function(Tt,kt,Ct){(Q!==Tt||mt!==kt||bt!==Ct)&&(i.stencilFunc(Tt,kt,Ct),Q=Tt,mt=kt,bt=Ct)},setOp:function(Tt,kt,Ct){(Pt!==Tt||ee!==kt||ye!==Ct)&&(i.stencilOp(Tt,kt,Ct),Pt=Tt,ee=kt,ye=Ct)},setLocked:function(Tt){U=Tt},setClear:function(Tt){Et!==Tt&&(i.clearStencil(Tt),Et=Tt)},reset:function(){U=!1,et=null,Q=null,mt=null,bt=null,Pt=null,ee=null,ye=null,Et=null}}}let r=new e,a=new n,l=new s,h={},u=new WeakMap,f={},p={},m={},d=new WeakMap,y=[],T=null,_=!1,x=null,R=null,N=null,C=null,B=null,L=null,v=null,A=new xe(0,0,0),K=0,V=!1,J=null,tt=null,lt=null,X=null,ot=null,ht=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),rt=!1,vt=0,ct=i.getParameter(i.VERSION);ct.indexOf("WebGL")!==-1?(vt=parseFloat(/^WebGL (\d)/.exec(ct)[1]),rt=vt>=1):ct.indexOf("OpenGL ES")!==-1&&(vt=parseFloat(/^OpenGL ES (\d)/.exec(ct)[1]),rt=vt>=2);let xt=null,yt={},ne=i.getParameter(i.SCISSOR_BOX),pe=i.getParameter(i.VIEWPORT),pt=new nn().fromArray(ne),zt=new nn().fromArray(pe);function Jt(U,et,Q,mt){let bt=new Uint8Array(4),Pt=i.createTexture();i.bindTexture(U,Pt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ee=0;ee<Q;ee++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(et,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(et+ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return Pt}let Dt={};Dt[i.TEXTURE_2D]=Jt(i.TEXTURE_2D,i.TEXTURE_2D,1),Dt[i.TEXTURE_CUBE_MAP]=Jt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[i.TEXTURE_2D_ARRAY]=Jt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Dt[i.TEXTURE_3D]=Jt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),wt(i.DEPTH_TEST),a.setFunc($r),ln(!1),Ye(nu),wt(i.CULL_FACE),Wt(ur);function wt(U){f[U]!==!0&&(i.enable(U),f[U]=!0)}function he(U){f[U]!==!1&&(i.disable(U),f[U]=!1)}function on(U,et){return m[U]!==et?(i.bindFramebuffer(U,et),m[U]=et,U===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=et),U===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=et),!0):!1}function Xt(U,et){let Q=y,mt=!1;if(U){Q=d.get(et),Q===void 0&&(Q=[],d.set(et,Q));let bt=U.textures;if(Q.length!==bt.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let Pt=0,ee=bt.length;Pt<ee;Pt++)Q[Pt]=i.COLOR_ATTACHMENT0+Pt;Q.length=bt.length,mt=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,mt=!0);mt&&i.drawBuffers(Q)}function le(U){return T!==U?(i.useProgram(U),T=U,!0):!1}let Ne={[dr]:i.FUNC_ADD,[gf]:i.FUNC_SUBTRACT,[xf]:i.FUNC_REVERSE_SUBTRACT};Ne[_f]=i.MIN,Ne[yf]=i.MAX;let ue={[vf]:i.ZERO,[Mf]:i.ONE,[Sf]:i.SRC_COLOR,[au]:i.SRC_ALPHA,[Rf]:i.SRC_ALPHA_SATURATE,[Tf]:i.DST_COLOR,[Ef]:i.DST_ALPHA,[bf]:i.ONE_MINUS_SRC_COLOR,[ou]:i.ONE_MINUS_SRC_ALPHA,[Af]:i.ONE_MINUS_DST_COLOR,[wf]:i.ONE_MINUS_DST_ALPHA,[Cf]:i.CONSTANT_COLOR,[Pf]:i.ONE_MINUS_CONSTANT_COLOR,[If]:i.CONSTANT_ALPHA,[Lf]:i.ONE_MINUS_CONSTANT_ALPHA};function Wt(U,et,Q,mt,bt,Pt,ee,ye,Et,Tt){if(U===ur){_===!0&&(he(i.BLEND),_=!1);return}if(_===!1&&(wt(i.BLEND),_=!0),U!==mf){if(U!==x||Tt!==V){if((R!==dr||B!==dr)&&(i.blendEquation(i.FUNC_ADD),R=dr,B=dr),Tt)switch(U){case ua:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case iu:i.blendFunc(i.ONE,i.ONE);break;case su:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ru:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:fe("WebGLState: Invalid blending: ",U);break}else switch(U){case ua:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case iu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case su:fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ru:fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:fe("WebGLState: Invalid blending: ",U);break}N=null,C=null,L=null,v=null,A.set(0,0,0),K=0,x=U,V=Tt}return}bt=bt||et,Pt=Pt||Q,ee=ee||mt,(et!==R||bt!==B)&&(i.blendEquationSeparate(Ne[et],Ne[bt]),R=et,B=bt),(Q!==N||mt!==C||Pt!==L||ee!==v)&&(i.blendFuncSeparate(ue[Q],ue[mt],ue[Pt],ue[ee]),N=Q,C=mt,L=Pt,v=ee),(ye.equals(A)===!1||Et!==K)&&(i.blendColor(ye.r,ye.g,ye.b,Et),A.copy(ye),K=Et),x=U,V=!1}function me(U,et){U.side===Hn?he(i.CULL_FACE):wt(i.CULL_FACE);let Q=U.side===An;et&&(Q=!Q),ln(Q),U.blending===ua&&U.transparent===!1?Wt(ur):Wt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let mt=U.stencilWrite;l.setTest(mt),mt&&(l.setMask(U.stencilWriteMask),l.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),l.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ze(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?wt(i.SAMPLE_ALPHA_TO_COVERAGE):he(i.SAMPLE_ALPHA_TO_COVERAGE)}function ln(U){J!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),J=U)}function Ye(U){U!==ff?(wt(i.CULL_FACE),U!==tt&&(U===nu?i.cullFace(i.BACK):U===pf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):he(i.CULL_FACE),tt=U}function Gn(U){U!==lt&&(rt&&i.lineWidth(U),lt=U)}function Ze(U,et,Q){U?(wt(i.POLYGON_OFFSET_FILL),(X!==et||ot!==Q)&&(X=et,ot=Q,a.getReversed()&&(et=-et,Q=-Q),i.polygonOffset(et,Q))):he(i.POLYGON_OFFSET_FILL)}function xn(U){U?wt(i.SCISSOR_TEST):he(i.SCISSOR_TEST)}function Rn(U){U===void 0&&(U=i.TEXTURE0+ht-1),xt!==U&&(i.activeTexture(U),xt=U)}function Un(U,et,Q){Q===void 0&&(xt===null?Q=i.TEXTURE0+ht-1:Q=xt);let mt=yt[Q];mt===void 0&&(mt={type:void 0,texture:void 0},yt[Q]=mt),(mt.type!==U||mt.texture!==et)&&(xt!==Q&&(i.activeTexture(Q),xt=Q),i.bindTexture(U,et||Dt[U]),mt.type=U,mt.texture=et)}function z(){let U=yt[xt];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function On(){try{i.compressedTexImage2D(...arguments)}catch(U){fe("WebGLState:",U)}}function ie(){try{i.compressedTexImage3D(...arguments)}catch(U){fe("WebGLState:",U)}}function ce(){try{i.texSubImage2D(...arguments)}catch(U){fe("WebGLState:",U)}}function At(){try{i.texSubImage3D(...arguments)}catch(U){fe("WebGLState:",U)}}function We(){try{i.compressedTexSubImage2D(...arguments)}catch(U){fe("WebGLState:",U)}}function se(){try{i.compressedTexSubImage3D(...arguments)}catch(U){fe("WebGLState:",U)}}function ae(){try{i.texStorage2D(...arguments)}catch(U){fe("WebGLState:",U)}}function P(){try{i.texStorage3D(...arguments)}catch(U){fe("WebGLState:",U)}}function S(){try{i.texImage2D(...arguments)}catch(U){fe("WebGLState:",U)}}function it(){try{i.texImage3D(...arguments)}catch(U){fe("WebGLState:",U)}}function St(U){return p[U]!==void 0?p[U]:i.getParameter(U)}function gt(U,et){p[U]!==et&&(i.pixelStorei(U,et),p[U]=et)}function Rt(U){pt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),pt.copy(U))}function Ut(U){zt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),zt.copy(U))}function dt(U,et){let Q=u.get(et);Q===void 0&&(Q=new WeakMap,u.set(et,Q));let mt=Q.get(U);mt===void 0&&(mt=i.getUniformBlockIndex(et,U.name),i.uniformBlockBinding(et,mt,mt),Q.set(U,mt))}function ft(U,et,Q){let bt=u.get(et).get(U);h[bt]!==Q&&(i.bindBufferBase(i.UNIFORM_BUFFER,bt,Q),h[bt]=Q)}function It(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},p={},xt=null,yt={},m={},h={},d=new WeakMap,y=[],T=null,_=!1,x=null,R=null,N=null,C=null,B=null,L=null,v=null,A=new xe(0,0,0),K=0,V=!1,J=null,tt=null,lt=null,X=null,ot=null,pt.set(0,0,i.canvas.width,i.canvas.height),zt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:wt,disable:he,bindFramebuffer:on,drawBuffers:Xt,useProgram:le,setBlending:Wt,setMaterial:me,setFlipSided:ln,setCullFace:Ye,setLineWidth:Gn,setPolygonOffset:Ze,setScissorTest:xn,activeTexture:Rn,bindTexture:Un,unbindTexture:z,compressedTexImage2D:On,compressedTexImage3D:ie,texImage2D:S,texImage3D:it,pixelStorei:gt,getParameter:St,updateUBOMapping:dt,uniformBlockBinding:ft,texStorage2D:ae,texStorage3D:P,texSubImage2D:ce,texSubImage3D:At,compressedTexSubImage2D:We,compressedTexSubImage3D:se,scissor:Rt,viewport:Ut,reset:It}}function hv(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Zt,f=new WeakMap,p=new Set,m,d=new WeakMap,y=new Set,T=new FinalizationRegistry(P=>y.delete(P)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,S){return _?new OffscreenCanvas(P,S):ja("canvas")}function R(P,S,it){let St=1,gt=ae(P);if((gt.width>it||gt.height>it)&&(St=it/Math.max(gt.width,gt.height)),St<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Rt=Math.floor(St*gt.width),Ut=Math.floor(St*gt.height);m===void 0&&(m=x(Rt,Ut));let dt=S?x(Rt,Ut):m;return dt.width=Rt,dt.height=Ut,dt.getContext("2d").drawImage(P,0,0,Rt,Ut),oe("WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+Rt+"x"+Ut+")."),dt}else return"data"in P&&oe("WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),P;return P}function N(P){return P.generateMipmaps}function C(P){i.generateMipmap(P)}function B(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function L(P,S,it,St,gt,Rt=!1){if(P!==null){if(i[P]!==void 0)return i[P];oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ut;St&&(Ut=t.get("EXT_texture_norm16"),Ut||oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=S;if(S===i.RED&&(it===i.FLOAT&&(dt=i.R32F),it===i.HALF_FLOAT&&(dt=i.R16F),it===i.UNSIGNED_BYTE&&(dt=i.R8),it===i.UNSIGNED_SHORT&&Ut&&(dt=Ut.R16_EXT),it===i.SHORT&&Ut&&(dt=Ut.R16_SNORM_EXT)),S===i.RED_INTEGER&&(it===i.UNSIGNED_BYTE&&(dt=i.R8UI),it===i.UNSIGNED_SHORT&&(dt=i.R16UI),it===i.UNSIGNED_INT&&(dt=i.R32UI),it===i.BYTE&&(dt=i.R8I),it===i.SHORT&&(dt=i.R16I),it===i.INT&&(dt=i.R32I)),S===i.RG&&(it===i.FLOAT&&(dt=i.RG32F),it===i.HALF_FLOAT&&(dt=i.RG16F),it===i.UNSIGNED_BYTE&&(dt=i.RG8),it===i.UNSIGNED_SHORT&&Ut&&(dt=Ut.RG16_EXT),it===i.SHORT&&Ut&&(dt=Ut.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(it===i.UNSIGNED_BYTE&&(dt=i.RG8UI),it===i.UNSIGNED_SHORT&&(dt=i.RG16UI),it===i.UNSIGNED_INT&&(dt=i.RG32UI),it===i.BYTE&&(dt=i.RG8I),it===i.SHORT&&(dt=i.RG16I),it===i.INT&&(dt=i.RG32I)),S===i.RGB_INTEGER&&(it===i.UNSIGNED_BYTE&&(dt=i.RGB8UI),it===i.UNSIGNED_SHORT&&(dt=i.RGB16UI),it===i.UNSIGNED_INT&&(dt=i.RGB32UI),it===i.BYTE&&(dt=i.RGB8I),it===i.SHORT&&(dt=i.RGB16I),it===i.INT&&(dt=i.RGB32I)),S===i.RGBA_INTEGER&&(it===i.UNSIGNED_BYTE&&(dt=i.RGBA8UI),it===i.UNSIGNED_SHORT&&(dt=i.RGBA16UI),it===i.UNSIGNED_INT&&(dt=i.RGBA32UI),it===i.BYTE&&(dt=i.RGBA8I),it===i.SHORT&&(dt=i.RGBA16I),it===i.INT&&(dt=i.RGBA32I)),S===i.RGB&&(it===i.UNSIGNED_SHORT&&Ut&&(dt=Ut.RGB16_EXT),it===i.SHORT&&Ut&&(dt=Ut.RGB16_SNORM_EXT),it===i.UNSIGNED_INT_5_9_9_9_REV&&(dt=i.RGB9_E5),it===i.UNSIGNED_INT_10F_11F_11F_REV&&(dt=i.R11F_G11F_B10F)),S===i.RGBA){let ft=Rt?Ka:Pe.getTransfer(gt);it===i.FLOAT&&(dt=i.RGBA32F),it===i.HALF_FLOAT&&(dt=i.RGBA16F),it===i.UNSIGNED_BYTE&&(dt=ft===ze?i.SRGB8_ALPHA8:i.RGBA8),it===i.UNSIGNED_SHORT&&Ut&&(dt=Ut.RGBA16_EXT),it===i.SHORT&&Ut&&(dt=Ut.RGBA16_SNORM_EXT),it===i.UNSIGNED_SHORT_4_4_4_4&&(dt=i.RGBA4),it===i.UNSIGNED_SHORT_5_5_5_1&&(dt=i.RGB5_A1)}return(dt===i.R16F||dt===i.R32F||dt===i.RG16F||dt===i.RG32F||dt===i.RGBA16F||dt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function v(P,S){let it;return P?S===null||S===Ri||S===pr?it=i.DEPTH24_STENCIL8:S===yi?it=i.DEPTH32F_STENCIL8:S===fa&&(it=i.DEPTH24_STENCIL8,oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ri||S===pr?it=i.DEPTH_COMPONENT24:S===yi?it=i.DEPTH_COMPONENT32F:S===fa&&(it=i.DEPTH_COMPONENT16),it}function A(P,S){return N(P)===!0||P.isFramebufferTexture&&P.minFilter!==mn&&P.minFilter!==kn?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function K(P){let S=new WeakRef(P);n.get(P).__ref=S,y.add(S),T.register(P,S,S)}function V(P){let S=n.get(P).__ref;S!==void 0&&(y.delete(S),T.unregister(S))}function J(P){lt(P.target)}function tt(P){X(P.target)}function lt(P){P.removeEventListener("dispose",J),V(P),ht(P),P.isVideoTexture&&f.delete(P),P.isHTMLTexture&&p.delete(P)}function X(P){P.removeEventListener("dispose",tt),V(P),vt(P)}function ot(){for(let P of y){let S=P.deref();S!==void 0&&(S.isRenderTarget===!0?X(S):lt(S))}y.clear(),p.clear()}function ht(P){let S=n.get(P);if(S.__webglInit===void 0)return;let it=P.source,St=d.get(it);if(St){let gt=St[S.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&rt(P),Object.keys(St).length===0&&d.delete(it)}n.remove(P)}function rt(P){let S=n.get(P);i.deleteTexture(S.__webglTexture);let it=P.source,St=d.get(it);delete St[S.__cacheKey],a.memory.textures--}function vt(P){let S=n.get(P);S.__depthDisposeCallback&&S.__depthDisposeCallback();let it=P.depthTexture;if(it&&it.renderTarget===P&&lt(it),P.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(S.__webglFramebuffer[gt]))for(let Rt=0;Rt<S.__webglFramebuffer[gt].length;Rt++)i.deleteFramebuffer(S.__webglFramebuffer[gt][Rt]);else i.deleteFramebuffer(S.__webglFramebuffer[gt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[gt])}else{if(Array.isArray(S.__webglFramebuffer))for(let gt=0;gt<S.__webglFramebuffer.length;gt++)i.deleteFramebuffer(S.__webglFramebuffer[gt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let gt=0;gt<S.__webglColorRenderbuffer.length;gt++)S.__webglColorRenderbuffer[gt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[gt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let St=P.textures;for(let gt=0,Rt=St.length;gt<Rt;gt++){let Ut=n.get(St[gt]);Ut.__webglTexture&&(i.deleteTexture(Ut.__webglTexture),a.memory.textures--),n.remove(St[gt])}n.remove(P)}let ct=0;function xt(){ct=0}function yt(){return ct}function ne(P){ct=P}function pe(){let P=ct;return P>=s.maxTextures&&oe("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),ct+=1,P}function pt(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.mipmapsAutoUpdate),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function zt(P,S){let it=n.get(P);if(P.isVideoTexture&&We(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&it.__version!==P.version){let St=P.image;if(St===null)oe("WebGLRenderer: Texture marked for update but no image data found.");else if(St.complete===!1)oe("WebGLRenderer: Texture marked for update but image is incomplete");else{me(it,P,S);return}}else P.isExternalTexture&&(it.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,it.__webglTexture,i.TEXTURE0+S)}function Jt(P,S){let it=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&it.__version!==P.version){me(it,P,S);return}else P.isExternalTexture&&(it.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,it.__webglTexture,i.TEXTURE0+S)}function Dt(P,S){let it=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&it.__version!==P.version){me(it,P,S);return}e.bindTexture(i.TEXTURE_3D,it.__webglTexture,i.TEXTURE0+S)}function wt(P,S){let it=n.get(P);if(P.version>0&&it.__version!==P.version){ln(it,P,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture,i.TEXTURE0+S)}let he={[bl]:i.REPEAT,[zi]:i.CLAMP_TO_EDGE,[El]:i.MIRRORED_REPEAT},on={[mn]:i.NEAREST,[Uf]:i.NEAREST_MIPMAP_NEAREST,[_o]:i.NEAREST_MIPMAP_LINEAR,[kn]:i.LINEAR,[sc]:i.LINEAR_MIPMAP_NEAREST,[ds]:i.LINEAR_MIPMAP_LINEAR},Xt={[kf]:i.NEVER,[Eu]:i.ALWAYS,[zf]:i.LESS,[Su]:i.LEQUAL,[Hf]:i.EQUAL,[bu]:i.GEQUAL,[Gf]:i.GREATER,[Vf]:i.NOTEQUAL};function le(P,S){if(S.type===yi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===kn||S.magFilter===sc||S.magFilter===_o||S.magFilter===ds||S.minFilter===kn||S.minFilter===sc||S.minFilter===_o||S.minFilter===ds)&&oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,he[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,he[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,he[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,on[S.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,on[S.minFilter]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Xt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===mn||S.minFilter!==_o&&S.minFilter!==ds||S.type===yi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ne(P,S){let it=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",J),K(S));let St=S.source,gt=d.get(St);gt===void 0&&(gt={},d.set(St,gt));let Rt=pt(S);if(Rt!==P.__cacheKey){gt[Rt]===void 0&&(gt[Rt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,it=!0),gt[Rt].usedTimes++;let Ut=gt[P.__cacheKey];Ut!==void 0&&(gt[P.__cacheKey].usedTimes--,Ut.usedTimes===0&&rt(S)),P.__cacheKey=Rt,P.__webglTexture=gt[Rt].texture}return it}function ue(P,S,it){return Math.floor(Math.floor(P/it)/S)}function Wt(P,S,it,St){let Rt=P.updateRanges;if(Rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,it,St,S.data);else{Rt.sort((U,et)=>U.start-et.start);let Ut=0;for(let U=1;U<Rt.length;U++){let et=Rt[Ut],Q=Rt[U],mt=et.start+et.count,bt=ue(Q.start,S.width,4),Pt=ue(et.start,S.width,4);Q.start<=mt+1&&bt===Pt&&ue(Q.start+Q.count-1,S.width,4)===bt?et.count=Math.max(et.count,Q.start+Q.count-et.start):(++Ut,Rt[Ut]=Q)}Rt.length=Ut+1;let dt=e.getParameter(i.UNPACK_ROW_LENGTH),ft=e.getParameter(i.UNPACK_SKIP_PIXELS),It=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let U=0,et=Rt.length;U<et;U++){let Q=Rt[U],mt=Math.floor(Q.start/4),bt=Math.ceil(Q.count/4),Pt=mt%S.width,ee=Math.floor(mt/S.width),ye=bt,Et=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,ee),e.texSubImage2D(i.TEXTURE_2D,0,Pt,ee,ye,Et,it,St,S.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,dt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,It)}}function me(P,S,it){let St=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(St=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(St=i.TEXTURE_3D);let gt=Ne(P,S),Rt=S.source;e.bindTexture(St,P.__webglTexture,i.TEXTURE0+it);let Ut=n.get(Rt);if(Rt.version!==Ut.__version||gt===!0){if(e.activeTexture(i.TEXTURE0+it),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let Et=Pe.getPrimaries(Pe.workingColorSpace),Tt=S.colorSpace===ps?null:Pe.getPrimaries(S.colorSpace),kt=S.colorSpace===ps||Et===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let ft=R(S.image,!1,s.maxTextureSize);ft=se(S,ft);let It=r.convert(S.format,S.colorSpace),U=r.convert(S.type),et=L(S.internalFormat,It,U,S.normalized,S.colorSpace,S.isVideoTexture);le(St,S);let Q,mt=S.mipmaps,bt=S.isVideoTexture!==!0,Pt=Ut.__version===void 0||gt===!0,ee=Rt.dataReady,ye=A(S,ft);if(S.isDepthTexture)et=v(S.format===fs,S.type),Pt&&(bt?e.texStorage2D(i.TEXTURE_2D,1,et,ft.width,ft.height):e.texImage2D(i.TEXTURE_2D,0,et,ft.width,ft.height,0,It,U,null));else if(S.isDataTexture)if(mt.length>0){bt&&Pt&&e.texStorage2D(i.TEXTURE_2D,ye,et,mt[0].width,mt[0].height);for(let Et=0,Tt=mt.length;Et<Tt;Et++)Q=mt[Et],bt?ee&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,Q.width,Q.height,It,U,Q.data):e.texImage2D(i.TEXTURE_2D,Et,et,Q.width,Q.height,0,It,U,Q.data);S.generateMipmaps=!1}else bt?(Pt&&e.texStorage2D(i.TEXTURE_2D,ye,et,ft.width,ft.height),ee&&Wt(S,ft,It,U)):e.texImage2D(i.TEXTURE_2D,0,et,ft.width,ft.height,0,It,U,ft.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){bt&&Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ye,et,mt[0].width,mt[0].height,ft.depth);for(let Et=0,Tt=mt.length;Et<Tt;Et++)if(Q=mt[Et],S.format!==Pi)if(It!==null)if(bt){if(ee)if(S.layerUpdates.size>0){let kt=Uu(Q.width,Q.height,S.format,S.type);for(let Ct of S.layerUpdates){let De=Q.data.subarray(Ct*kt/Q.data.BYTES_PER_ELEMENT,(Ct+1)*kt/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,Ct,Q.width,Q.height,1,It,De)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,0,Q.width,Q.height,ft.depth,It,Q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Et,et,Q.width,Q.height,ft.depth,0,Q.data,0,0);else oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else bt?ee&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,0,Q.width,Q.height,ft.depth,It,U,Q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Et,et,Q.width,Q.height,ft.depth,0,It,U,Q.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{bt&&Pt&&e.texStorage2D(i.TEXTURE_2D,ye,et,mt[0].width,mt[0].height);for(let Et=0,Tt=mt.length;Et<Tt;Et++)Q=mt[Et],S.format!==Pi?It!==null?bt?ee&&e.compressedTexSubImage2D(i.TEXTURE_2D,Et,0,0,Q.width,Q.height,It,Q.data):e.compressedTexImage2D(i.TEXTURE_2D,Et,et,Q.width,Q.height,0,Q.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bt?ee&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,Q.width,Q.height,It,U,Q.data):e.texImage2D(i.TEXTURE_2D,Et,et,Q.width,Q.height,0,It,U,Q.data)}else if(S.isDataArrayTexture)if(bt){if(Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ye,et,ft.width,ft.height,ft.depth),ee)if(S.layerUpdates.size>0){let Et=Uu(ft.width,ft.height,S.format,S.type);for(let Tt of S.layerUpdates){let kt=ft.data.subarray(Tt*Et/ft.data.BYTES_PER_ELEMENT,(Tt+1)*Et/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Tt,ft.width,ft.height,1,It,U,kt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,It,U,ft.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,et,ft.width,ft.height,ft.depth,0,It,U,ft.data);else if(S.isData3DTexture)bt?(Pt&&e.texStorage3D(i.TEXTURE_3D,ye,et,ft.width,ft.height,ft.depth),ee&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,It,U,ft.data)):e.texImage3D(i.TEXTURE_3D,0,et,ft.width,ft.height,ft.depth,0,It,U,ft.data);else if(S.isFramebufferTexture){if(Pt)if(bt)e.texStorage2D(i.TEXTURE_2D,ye,et,ft.width,ft.height);else{let Et=ft.width,Tt=ft.height;for(let kt=0;kt<ye;kt++)e.texImage2D(i.TEXTURE_2D,kt,et,Et,Tt,0,It,U,null),Et>>=1,Tt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let Et=i.canvas;if(Et.hasAttribute("layoutsubtree")||Et.setAttribute("layoutsubtree","true"),ft.parentNode!==Et){Et.appendChild(ft),p.add(S),Et.onpaint=Tt=>{let kt=Tt.changedElements;for(let Ct of p)kt.includes(Ct.image)&&(Ct.needsUpdate=!0)},Et.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ft);else{let kt=i.RGBA,Ct=i.RGBA,De=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,kt,Ct,De,ft)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(mt.length>0){if(bt&&Pt){let Et=ae(mt[0]);e.texStorage2D(i.TEXTURE_2D,ye,et,Et.width,Et.height)}for(let Et=0,Tt=mt.length;Et<Tt;Et++)Q=mt[Et],bt?ee&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,It,U,Q):e.texImage2D(i.TEXTURE_2D,Et,et,It,U,Q);S.generateMipmaps=!1}else if(bt){if(Pt){let Et=ae(ft);e.texStorage2D(i.TEXTURE_2D,ye,et,Et.width,Et.height)}ee&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,It,U,ft)}else e.texImage2D(i.TEXTURE_2D,0,et,It,U,ft);N(S)&&S.mipmapsAutoUpdate===!0&&C(St),Ut.__version=Rt.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function ln(P,S,it){if(S.image.length!==6)return;let St=Ne(P,S),gt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+it);let Rt=n.get(gt);if(gt.version!==Rt.__version||St===!0){e.activeTexture(i.TEXTURE0+it);let Ut=Pe.getPrimaries(Pe.workingColorSpace),dt=S.colorSpace===ps?null:Pe.getPrimaries(S.colorSpace),ft=S.colorSpace===ps||Ut===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let It=S.isCompressedTexture||S.image[0].isCompressedTexture,U=S.image[0]&&S.image[0].isDataTexture,et=[];for(let Ct=0;Ct<6;Ct++)!It&&!U?et[Ct]=R(S.image[Ct],!0,s.maxCubemapSize):et[Ct]=U?S.image[Ct].image:S.image[Ct],et[Ct]=se(S,et[Ct]);let Q=et[0],mt=r.convert(S.format,S.colorSpace),bt=r.convert(S.type),Pt=L(S.internalFormat,mt,bt,S.normalized,S.colorSpace),ee=S.isVideoTexture!==!0,ye=Rt.__version===void 0||St===!0,Et=gt.dataReady,Tt=A(S,Q);le(i.TEXTURE_CUBE_MAP,S);let kt;if(S.isDepthTexture){if(Pt=v(S.format===fs,S.type),ye)if(ee)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Pt,Q.width,Q.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Pt,Q.width,Q.height,0,mt,bt,null)}else if(It){ee&&ye&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,Pt,Q.width,Q.height);for(let Ct=0;Ct<6;Ct++){kt=et[Ct].mipmaps;for(let De=0;De<kt.length;De++){let Je=kt[De];S.format!==Pi?mt!==null?ee?Et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,De,0,0,Je.width,Je.height,mt,Je.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,De,Pt,Je.width,Je.height,0,Je.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ee?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,De,0,0,Je.width,Je.height,mt,bt,Je.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,De,Pt,Je.width,Je.height,0,mt,bt,Je.data)}}}else{if(kt=S.mipmaps,ee&&ye){kt.length>0&&Tt++;let Ct=ae(et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,Pt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(U){ee?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,et[Ct].width,et[Ct].height,mt,bt,et[Ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Pt,et[Ct].width,et[Ct].height,0,mt,bt,et[Ct].data);for(let De=0;De<kt.length;De++){let Qe=kt[De].image[Ct].image;ee?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,De+1,0,0,Qe.width,Qe.height,mt,bt,Qe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,De+1,Pt,Qe.width,Qe.height,0,mt,bt,Qe.data)}}else{ee?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,mt,bt,et[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Pt,mt,bt,et[Ct]);for(let De=0;De<kt.length;De++){let Je=kt[De];ee?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,De+1,0,0,mt,bt,Je.image[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,De+1,Pt,mt,bt,Je.image[Ct])}}}N(S)&&S.mipmapsAutoUpdate===!0&&C(i.TEXTURE_CUBE_MAP),Rt.__version=gt.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function Ye(P,S,it,St,gt,Rt){let Ut=r.convert(it.format,it.colorSpace),dt=r.convert(it.type),ft=L(it.internalFormat,Ut,dt,it.normalized,it.colorSpace),It=n.get(S),U=n.get(it);if(U.__renderTarget=S,!It.__hasExternalTextures){let et=Math.max(1,S.width>>Rt),Q=Math.max(1,S.height>>Rt);gt===i.TEXTURE_3D||gt===i.TEXTURE_2D_ARRAY?e.texImage3D(gt,Rt,ft,et,Q,S.depth,0,Ut,dt,null):e.texImage2D(gt,Rt,ft,et,Q,0,Ut,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),At(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,gt,U.__webglTexture,0,ce(S)):(gt===i.TEXTURE_2D||gt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,St,gt,U.__webglTexture,Rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gn(P,S,it){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){let St=S.depthTexture,gt=St&&St.isDepthTexture?St.type:null,Rt=v(S.stencilBuffer,gt),Ut=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;At(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce(S),Rt,S.width,S.height):it?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce(S),Rt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,P)}else{let St=S.textures;for(let gt=0;gt<St.length;gt++){let Rt=St[gt],Ut=r.convert(Rt.format,Rt.colorSpace),dt=r.convert(Rt.type),ft=L(Rt.internalFormat,Ut,dt,Rt.normalized,Rt.colorSpace);At(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce(S),ft,S.width,S.height):it?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce(S),ft,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ft,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ze(P,S,it){let St=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let gt=n.get(S.depthTexture);gt.__renderTarget=S;let Rt=St?S.depthTexture.image[0]:S.depthTexture.image;(!gt.__webglTexture||Rt.width!==S.width||Rt.height!==S.height)&&(Rt.width=S.width,Rt.height=S.height,S.depthTexture.needsUpdate=!0),St?wt(S.depthTexture,0):zt(S.depthTexture,0);let Ut=gt.__webglTexture,dt=ce(S),ft=St?i.TEXTURE_CUBE_MAP_POSITIVE_X+it:i.TEXTURE_2D,It=S.depthTexture.format===fs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===rs)At(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,It,ft,Ut,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,It,ft,Ut,0);else if(S.depthTexture.format===fs)At(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,It,ft,Ut,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,It,ft,Ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xn(P){let S=n.get(P),it=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let St=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),St){let gt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,St.removeEventListener("dispose",gt)};St.addEventListener("dispose",gt),S.__depthDisposeCallback=gt}S.__boundDepthTexture=St}if(P.depthTexture&&!S.__autoAllocateDepthBuffer)if(it)for(let St=0;St<6;St++)Ze(S.__webglFramebuffer[St],P,St);else P.texture.mipmaps.length>0?Ze(S.__webglFramebuffer[0],P,0):Ze(S.__webglFramebuffer,P,0);else if(it){S.__webglDepthbuffer=[];for(let St=0;St<6;St++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[St]),S.__webglDepthbuffer[St]===void 0)S.__webglDepthbuffer[St]=i.createRenderbuffer(),Gn(S.__webglDepthbuffer[St],P,!1);else{let gt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=S.__webglDepthbuffer[St];i.bindRenderbuffer(i.RENDERBUFFER,Rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,Rt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Gn(S.__webglDepthbuffer,P,!1);else{let gt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,Rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rn(P,S,it){let St=n.get(P);S!==void 0&&Ye(St.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),it!==void 0&&xn(P)}function Un(P){let S=P.texture,it=n.get(P),St=n.get(S);P.addEventListener("dispose",tt),K(P);let gt=P.textures,Rt=P.isWebGLCubeRenderTarget===!0,Ut=gt.length>1;if(Ut||(St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture()),St.__version=S.version,a.memory.textures++),Rt){it.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(S.mipmaps.length>0){it.__webglFramebuffer[dt]=[];for(let ft=0;ft<S.mipmaps.length;ft++)it.__webglFramebuffer[dt][ft]=i.createFramebuffer()}else it.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(S.mipmaps.length>0){it.__webglFramebuffer=[];for(let dt=0;dt<S.mipmaps.length;dt++)it.__webglFramebuffer[dt]=i.createFramebuffer()}else it.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let dt=0,ft=gt.length;dt<ft;dt++){let It=n.get(gt[dt]);It.__webglTexture===void 0&&(It.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&At(P)===!1){it.__webglMultisampledFramebuffer=i.createFramebuffer(),it.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let dt=0;dt<gt.length;dt++){let ft=gt[dt];it.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,it.__webglColorRenderbuffer[dt]);let It=r.convert(ft.format,ft.colorSpace),U=r.convert(ft.type),et=L(ft.internalFormat,It,U,ft.normalized,ft.colorSpace,P.isXRRenderTarget===!0),Q=ce(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,et,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,it.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(it.__webglDepthRenderbuffer=i.createRenderbuffer(),Gn(it.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Rt){e.bindTexture(i.TEXTURE_CUBE_MAP,St.__webglTexture),le(i.TEXTURE_CUBE_MAP,S);for(let dt=0;dt<6;dt++)if(S.mipmaps.length>0)for(let ft=0;ft<S.mipmaps.length;ft++)Ye(it.__webglFramebuffer[dt][ft],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,ft);else Ye(it.__webglFramebuffer[dt],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);N(S)?C(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(Ut){for(let dt=0,ft=gt.length;dt<ft;dt++){let It=gt[dt],U=n.get(It),et=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(et=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,U.__webglTexture),le(et,It),Ye(it.__webglFramebuffer,P,It,i.COLOR_ATTACHMENT0+dt,et,0),N(It)&&C(et)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(dt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,St.__webglTexture),le(dt,S),S.mipmaps.length>0)for(let ft=0;ft<S.mipmaps.length;ft++)Ye(it.__webglFramebuffer[ft],P,S,i.COLOR_ATTACHMENT0,dt,ft);else Ye(it.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,dt,0);N(S)?C(dt):S.mipmaps.length>0&&i.texParameteri(dt,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&xn(P)}function z(P){let S=P.textures;for(let it=0,St=S.length;it<St;it++){let gt=S[it];if(N(gt)&&gt.mipmapsAutoUpdate===!0){let Rt=B(P),Ut=n.get(gt).__webglTexture;e.bindTexture(Rt,Ut),C(Rt),e.unbindTexture()}}}let On=[];function ie(P){if(P.samples>0){if(At(P)===!1){let S=P.textures,it=P.width,St=P.height,gt=i.COLOR_BUFFER_BIT,Rt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(P),dt=S.length>1;if(dt)for(let It=0;It<S.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let It=0;It<S.length;It++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(gt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(gt|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[It]);let U=n.get(S[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,it,St,0,0,it,St,gt,i.NEAREST),h===!0&&(On.length=0,On.push(i.COLOR_ATTACHMENT0+It),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&On.push(Rt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,On))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let It=0;It<S.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[It]);let U=n.get(S[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,U,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&h){let S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ce(P){return Math.min(s.maxSamples,P.samples)}function At(P){let S=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function We(P){let S=a.render.frame;f.get(P)!==S&&(f.set(P,S),P.update())}function se(P,S){let it=P.colorSpace,St=P.format,gt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||it!==$a&&it!==ps&&(Pe.getTransfer(it)===ze?(St!==Pi||gt!==qn)&&oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):fe("WebGLTextures: Unsupported texture color space:",it)),S}function ae(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(u.width=P.naturalWidth||P.width,u.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(u.width=P.displayWidth,u.height=P.displayHeight):(u.width=P.width,u.height=P.height),u}this.allocateTextureUnit=pe,this.resetTextureUnits=xt,this.getTextureUnits=yt,this.setTextureUnits=ne,this.setTexture2D=zt,this.setTexture2DArray=Jt,this.setTexture3D=Dt,this.setTextureCube=wt,this.rebindTextures=Rn,this.setupRenderTarget=Un,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=xn,this.setupFrameBufferTexture=Ye,this.useMultisampledRTT=At,this.dispose=ot}function uv(i,t){function e(n,s=ps){let r,a=Pe.getTransfer(s);if(n===qn)return i.UNSIGNED_BYTE;if(n===ac)return i.UNSIGNED_SHORT_4_4_4_4;if(n===oc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_u)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gu)return i.BYTE;if(n===xu)return i.SHORT;if(n===fa)return i.UNSIGNED_SHORT;if(n===rc)return i.INT;if(n===Ri)return i.UNSIGNED_INT;if(n===yi)return i.FLOAT;if(n===Ci)return i.HALF_FLOAT;if(n===vu)return i.ALPHA;if(n===Mu)return i.RGB;if(n===Pi)return i.RGBA;if(n===rs)return i.DEPTH_COMPONENT;if(n===fs)return i.DEPTH_STENCIL;if(n===lc)return i.RED;if(n===cc)return i.RED_INTEGER;if(n===qs)return i.RG;if(n===hc)return i.RG_INTEGER;if(n===uc)return i.RGBA_INTEGER;if(n===yo||n===vo||n===Mo||n===So)if(a===ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===yo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===yo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dc||n===fc||n===pc||n===mc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===dc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gc||n===xc||n===_c||n===yc||n===vc||n===bo||n===Mc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===gc||n===xc)return a===ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_c)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===yc)return r.COMPRESSED_R11_EAC;if(n===vc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===bo)return r.COMPRESSED_RG11_EAC;if(n===Mc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Sc||n===bc||n===Ec||n===wc||n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Ic||n===Lc||n===Nc||n===Dc||n===Uc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ec)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ac)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ic)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Lc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uc)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oc||n===Fc||n===Bc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Oc)return a===ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kc||n===zc||n===Eo||n===Hc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===kc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Eo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var dv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fv=`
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

}`,Wu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new oo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new _i({vertexShader:dv,fragmentShader:fv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new re(new hs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xu=class extends Ti{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",h=1,u=null,f=null,p=null,m=null,d=null,y=null,T=typeof XRWebGLBinding<"u",_=new Wu,x={},R=e.getContextAttributes(),N=null,C=null,B=[],L=[],v=new Zt,A=null,K=null,V=new Bn;V.viewport=new nn;let J=new Bn;J.viewport=new nn;let tt=[V,J],lt=new Ql,X=null,ot=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(pt){let zt=B[pt];return zt===void 0&&(zt=new na,B[pt]=zt),zt.getTargetRaySpace()},this.getControllerGrip=function(pt){let zt=B[pt];return zt===void 0&&(zt=new na,B[pt]=zt),zt.getGripSpace()},this.getHand=function(pt){let zt=B[pt];return zt===void 0&&(zt=new na,B[pt]=zt),zt.getHandSpace()};function ht(pt){let zt=L.indexOf(pt.inputSource);if(zt===-1)return;let Jt=B[zt];Jt!==void 0&&(Jt.update(pt.inputSource,pt.frame,u||a),Jt.dispatchEvent({type:pt.type,data:pt.inputSource}))}function rt(){s.removeEventListener("select",ht),s.removeEventListener("selectstart",ht),s.removeEventListener("selectend",ht),s.removeEventListener("squeeze",ht),s.removeEventListener("squeezestart",ht),s.removeEventListener("squeezeend",ht),s.removeEventListener("end",rt),s.removeEventListener("inputsourceschange",vt);for(let pt=0;pt<B.length;pt++){let zt=L[pt];zt!==null&&(L[pt]=null,B[pt].disconnect(zt))}X=null,ot=null,_.reset();for(let pt in x)delete x[pt];if(t.setRenderTarget(N),d=null,m=null,p=null,s=null,C=null,pe.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(v.width,v.height,!1),K!==null){let pt=K.camera;pt.fov=K.fov,pt.zoom=K.zoom,pt.updateProjectionMatrix(),K=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(pt){r=pt,n.isPresenting===!0&&oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(pt){l=pt,n.isPresenting===!0&&oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(pt){u=pt},this.getBaseLayer=function(){return m!==null?m:d},this.getBinding=function(){return p===null&&T&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(pt){if(s=pt,s!==null){if(N=t.getRenderTarget(),s.addEventListener("select",ht),s.addEventListener("selectstart",ht),s.addEventListener("selectend",ht),s.addEventListener("squeeze",ht),s.addEventListener("squeezestart",ht),s.addEventListener("squeezeend",ht),s.addEventListener("end",rt),s.addEventListener("inputsourceschange",vt),R.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(v),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let Jt=null,Dt=null,wt=null;R.depth&&(wt=R.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Jt=R.stencil?fs:rs,Dt=R.stencil?pr:Ri);let he={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};p=this.getBinding(),m=p.createProjectionLayer(he),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),C=new si(m.textureWidth,m.textureHeight,{format:Pi,type:qn,depthTexture:new cs(m.textureWidth,m.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,Jt),stencilBuffer:R.stencil,colorSpace:t.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let Jt={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Jt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),C=new si(d.framebufferWidth,d.framebufferHeight,{format:Pi,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(h),u=null,a=await s.requestReferenceSpace(l),pe.setContext(s),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function vt(pt){for(let zt=0;zt<pt.removed.length;zt++){let Jt=pt.removed[zt],Dt=L.indexOf(Jt);Dt>=0&&(L[Dt]=null,B[Dt].disconnect(Jt))}for(let zt=0;zt<pt.added.length;zt++){let Jt=pt.added[zt],Dt=L.indexOf(Jt);if(Dt===-1){for(let he=0;he<B.length;he++)if(he>=L.length){L.push(Jt),Dt=he;break}else if(L[he]===null){L[he]=Jt,Dt=he;break}if(Dt===-1)break}let wt=B[Dt];wt&&wt.connect(Jt)}}function ct(pt,zt){zt===null?pt.matrixWorld.copy(pt.matrix):pt.matrixWorld.multiplyMatrices(zt.matrixWorld,pt.matrix),pt.matrixWorldInverse.copy(pt.matrixWorld).invert()}this.updateCamera=function(pt){if(s===null)return;let zt=pt.near,Jt=pt.far;_.texture!==null&&(_.depthNear>0&&(zt=_.depthNear),_.depthFar>0&&(Jt=_.depthFar)),lt.near=J.near=V.near=zt,lt.far=J.far=V.far=Jt,(X!==lt.near||ot!==lt.far)&&(s.updateRenderState({depthNear:lt.near,depthFar:lt.far}),X=lt.near,ot=lt.far),lt.layers.mask=pt.layers.mask|6,V.layers.mask=lt.layers.mask&-5,J.layers.mask=lt.layers.mask&-3;let Dt=pt.parent,wt=lt.cameras;ct(lt,Dt);for(let he=0;he<wt.length;he++)ct(wt[he],Dt);lt.projectionMatrix.copy(V.projectionMatrix),lt.projectionMatrixInverse.copy(V.projectionMatrixInverse),K===null&&pt.isPerspectiveCamera&&(K={camera:pt,fov:pt.fov,zoom:pt.zoom}),xt(pt,lt,Dt)};function xt(pt,zt,Jt){Jt===null?pt.matrix.copy(zt.matrixWorld):(pt.matrix.copy(Jt.matrixWorld),pt.matrix.invert(),pt.matrix.multiply(zt.matrixWorld)),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.updateMatrixWorld(!0),pt.projectionMatrix.copy(zt.projectionMatrix),pt.projectionMatrixInverse.copy(zt.projectionMatrixInverse),pt.isPerspectiveCamera&&(pt.fov=Qr*2*Math.atan(1/pt.projectionMatrix.elements[5]),pt.zoom=1)}this.getCamera=function(){return lt},this.getFoveation=function(){if(!(m===null&&d===null))return h},this.setFoveation=function(pt){h=pt,m!==null&&(m.fixedFoveation=pt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=pt)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(lt)},this.getCameraTexture=function(pt){return x[pt]};let yt=null;function ne(pt,zt){if(f=zt.getViewerPose(u||a),y=zt,f!==null){let Jt=f.views;d!==null&&(t.setRenderTargetFramebuffer(C,d.framebuffer),t.setRenderTarget(C));let Dt=!1;Jt.length!==lt.cameras.length&&(lt.cameras.length=0,Dt=!0);for(let Xt=0;Xt<Jt.length;Xt++){let le=Jt[Xt],Ne=null;if(d!==null)Ne=d.getViewport(le);else{let Wt=p.getViewSubImage(m,le);Ne=Wt.viewport,Xt===0&&(t.setRenderTargetTextures(C,Wt.colorTexture,Wt.depthStencilTexture),t.setRenderTarget(C))}let ue=tt[Xt];ue===void 0&&(ue=new Bn,ue.layers.enable(Xt),ue.viewport=new nn,tt[Xt]=ue),ue.matrix.fromArray(le.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(le.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),Xt===0&&(lt.matrix.copy(ue.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale)),Dt===!0&&lt.cameras.push(ue)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&T){p=n.getBinding();let Xt=p.getDepthInformation(Jt[0]);Xt&&Xt.isValid&&Xt.texture&&_.init(Xt,s.renderState)}if(wt&&wt.includes("camera-access")&&T){t.state.unbindTexture(),p=n.getBinding();for(let Xt=0;Xt<Jt.length;Xt++){let le=Jt[Xt].camera;if(le){let Ne=x[le];Ne||(Ne=new oo,x[le]=Ne);let ue=p.getCameraImage(le);Ne.sourceTexture=ue}}}}for(let Jt=0;Jt<B.length;Jt++){let Dt=L[Jt],wt=B[Jt];Dt!==null&&wt!==void 0&&wt.update(Dt,zt,u||a)}yt&&yt(pt,zt),zt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:zt}),y=null}let pe=new Sp;pe.setAnimationLoop(ne),this.setAnimationLoop=function(pt){yt=pt},this.dispose=function(){}}},pv=new Oe,Lp=new _e;Lp.set(-1,0,0,0,1,0,0,0,1);function mv(i,t){function e(_,x){_.matrixAutoUpdate===!0&&_.updateMatrix(),x.value.copy(_.matrix)}function n(_,x){x.color.getRGB(_.fogColor.value,Lu(i)),x.isFog?(_.fogNear.value=x.near,_.fogFar.value=x.far):x.isFogExp2&&(_.fogDensity.value=x.density)}function s(_,x,R,N,C){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(_,x):x.isMeshLambertMaterial?(r(_,x),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(_,x),p(_,x)):x.isMeshPhongMaterial?(r(_,x),f(_,x),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(_,x),m(_,x),x.isMeshPhysicalMaterial&&d(_,x,C)):x.isMeshMatcapMaterial?(r(_,x),y(_,x)):x.isMeshDepthMaterial?r(_,x):x.isMeshDistanceMaterial?(r(_,x),T(_,x)):x.isMeshNormalMaterial?r(_,x):x.isLineBasicMaterial?(a(_,x),x.isLineDashedMaterial&&l(_,x)):x.isPointsMaterial?h(_,x,R,N):x.isSpriteMaterial?u(_,x):x.isShadowMaterial?(_.color.value.copy(x.color),_.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(_,x){_.opacity.value=x.opacity,x.color&&_.diffuse.value.copy(x.color),x.emissive&&_.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(_.map.value=x.map,e(x.map,_.mapTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,e(x.alphaMap,_.alphaMapTransform)),x.bumpMap&&(_.bumpMap.value=x.bumpMap,e(x.bumpMap,_.bumpMapTransform),_.bumpScale.value=x.bumpScale,x.side===An&&(_.bumpScale.value*=-1)),x.normalMap&&(_.normalMap.value=x.normalMap,e(x.normalMap,_.normalMapTransform),_.normalScale.value.copy(x.normalScale),x.side===An&&_.normalScale.value.negate()),x.displacementMap&&(_.displacementMap.value=x.displacementMap,e(x.displacementMap,_.displacementMapTransform),_.displacementScale.value=x.displacementScale,_.displacementBias.value=x.displacementBias),x.emissiveMap&&(_.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,_.emissiveMapTransform)),x.specularMap&&(_.specularMap.value=x.specularMap,e(x.specularMap,_.specularMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest);let R=t.get(x),N=R.envMap,C=R.envMapRotation;N&&(_.envMap.value=N,_.envMapRotation.value.setFromMatrix4(pv.makeRotationFromEuler(C)).transpose(),N.isCubeTexture&&N.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(Lp),_.reflectivity.value=x.reflectivity,_.ior.value=x.ior,_.refractionRatio.value=x.refractionRatio),x.lightMap&&(_.lightMap.value=x.lightMap,_.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,_.lightMapTransform)),x.aoMap&&(_.aoMap.value=x.aoMap,_.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,_.aoMapTransform))}function a(_,x){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,x.map&&(_.map.value=x.map,e(x.map,_.mapTransform))}function l(_,x){_.dashSize.value=x.dashSize,_.totalSize.value=x.dashSize+x.gapSize,_.scale.value=x.scale}function h(_,x,R,N){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,_.size.value=x.size*R,_.scale.value=N*.5,x.map&&(_.map.value=x.map,e(x.map,_.uvTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,e(x.alphaMap,_.alphaMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest)}function u(_,x){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,_.rotation.value=x.rotation,x.map&&(_.map.value=x.map,e(x.map,_.mapTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,e(x.alphaMap,_.alphaMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest)}function f(_,x){_.specular.value.copy(x.specular),_.shininess.value=Math.max(x.shininess,1e-4)}function p(_,x){x.gradientMap&&(_.gradientMap.value=x.gradientMap)}function m(_,x){_.metalness.value=x.metalness,x.metalnessMap&&(_.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,_.metalnessMapTransform)),_.roughness.value=x.roughness,x.roughnessMap&&(_.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,_.roughnessMapTransform)),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)}function d(_,x,R){_.ior.value=x.ior,x.diffuseRoughness>0&&(_.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),x.sheen>0&&(_.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),_.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(_.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,_.sheenColorMapTransform)),x.sheenRoughnessMap&&(_.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,_.sheenRoughnessMapTransform))),x.clearcoat>0&&(_.clearcoat.value=x.clearcoat,_.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(_.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,_.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(_.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===An&&_.clearcoatNormalScale.value.negate())),x.dispersion>0&&(_.dispersion.value=x.dispersion),x.retroreflectivity>0&&(_.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(_.iridescence.value=x.iridescence,_.iridescenceIOR.value=x.iridescenceIOR,_.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(_.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,_.iridescenceMapTransform)),x.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),x.transmission>0&&(_.transmission.value=x.transmission,_.transmissionSamplerMap.value=R.texture,_.transmissionSamplerSize.value.set(R.width,R.height),x.transmissionMap&&(_.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,_.transmissionMapTransform)),_.thickness.value=x.thickness,x.thicknessMap&&(_.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=x.attenuationDistance,_.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(_.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(_.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=x.specularIntensity,_.specularColor.value.copy(x.specularColor),x.specularColorMap&&(_.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,_.specularColorMapTransform)),x.specularIntensityMap&&(_.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,_.specularIntensityMapTransform))}function y(_,x){x.matcap&&(_.matcap.value=x.matcap)}function T(_,x){let R=t.get(x).light;_.referencePosition.value.setFromMatrixPosition(R.matrixWorld),_.nearDistance.value=R.shadow.camera.near,_.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function gv(i,t,e,n){let s={},r={};function a(R,N){let C=N.program;n.uniformBlockBinding(R,C,s[R.id])}function l(R,N){let C=s[R.id];C===void 0&&(y(R),C=h(R),s[R.id]=C,R.addEventListener("dispose",_));let B=N.program;n.updateUBOMapping(R,B);let L=t.render.frame;r[R.id]!==L&&(u(R),r[R.id]=L)}function h(R){let N=i.createBuffer(),C=R.__size,B=R.usage;return i.bindBuffer(i.UNIFORM_BUFFER,N),i.bufferData(i.UNIFORM_BUFFER,C,B),i.bindBuffer(i.UNIFORM_BUFFER,null),N}function u(R){let N=s[R.id],C=R.uniforms,B=R.__cache;i.bindBuffer(i.UNIFORM_BUFFER,N);for(let L=0,v=C.length;L<v;L++){let A=C[L];if(Array.isArray(A))for(let K=0,V=A.length;K<V;K++)f(A[K],L,K,B);else f(A,L,0,B)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(R,N,C,B){if(m(R,N,C,B)===!0){let L=R.__offset,v=R.value;if(Array.isArray(v)){let A=0;for(let K=0;K<v.length;K++){let V=v[K],J=T(V,!0);p(V,R.__data,A),A+=J.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,R.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,L,R.__data)}}function p(R,N,C){typeof R=="number"||typeof R=="boolean"?N[C]=R:R.isMatrix3?(N[C]=R.elements[0],N[C+1]=R.elements[1],N[C+2]=R.elements[2],N[C+3]=0,N[C+4]=R.elements[3],N[C+5]=R.elements[4],N[C+6]=R.elements[5],N[C+7]=0,N[C+8]=R.elements[6],N[C+9]=R.elements[7],N[C+10]=R.elements[8],N[C+11]=0):ArrayBuffer.isView(R)?N.set(R.subarray(0,N.length-C),C):R.toArray(N,C)}function m(R,N,C,B){let L=R.value,v=N+"_"+C;if(Array.isArray(L)){B[v]===void 0&&(B[v]=[]);let A=B[v],K=!1;for(let V=0;V<L.length;V++)d(L[V],A,V)===!0&&(K=!0);return K}return d(L,B,v)}function d(R,N,C){if(N[C]===void 0)return typeof R=="number"||typeof R=="boolean"?N[C]=R:ArrayBuffer.isView(R)?N[C]=R.slice():N[C]=R.clone(),!0;{let B=N[C];if(typeof R=="number"||typeof R=="boolean"){if(B!==R)return N[C]=R,!0}else{if(ArrayBuffer.isView(R))return!0;if(B.equals(R)===!1)return B.copy(R),!0}}return!1}function y(R){let N=R.uniforms,C=0,B=16;for(let v=0,A=N.length;v<A;v++){let K=Array.isArray(N[v])?N[v]:[N[v]];for(let V=0,J=K.length;V<J;V++){let tt=K[V],lt=Array.isArray(tt.value)?tt.value:[tt.value],X=Array.isArray(N[v])||Array.isArray(tt.value),ot=C;for(let rt=0,vt=lt.length;rt<vt;rt++){let ct=lt[rt],xt=T(ct,X),yt=C%B,ne=yt%xt.boundary,pe=yt+ne;C+=ne,pe!==0&&B-pe<xt.storage&&(C+=B-pe),rt===0&&(ot=C),C+=xt.storage}let ht=tt.type==="int"?Int32Array:tt.type==="uint"?Uint32Array:Float32Array;tt.__data=new ht((C-ot)/Float32Array.BYTES_PER_ELEMENT),tt.__offset=ot}}let L=C%B;return L>0&&(C+=B-L),R.__size=C,R.__cache={},this}function T(R,N){let C={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(C.boundary=4,C.storage=4):R.isVector2?(C.boundary=8,C.storage=8):R.isVector3||R.isColor?(C.boundary=16,C.storage=12):R.isVector4?(C.boundary=16,C.storage=16):R.isMatrix3?(C.boundary=16,C.storage=48):R.isMatrix4?(C.boundary=16,C.storage=64):R.isTexture?oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(R)?(C.boundary=16,C.storage=R.byteLength):oe("WebGLRenderer: Unsupported uniform value type.",R),N===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function _(R){let N=R.target;N.removeEventListener("dispose",_),i.deleteBuffer(s[N.id]),delete s[N.id],delete r[N.id]}function x(){for(let R in s)i.deleteBuffer(s[R]);s={},r={}}return{bind:a,update:l,dispose:x}}var xv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wi=null;function _v(){return Wi===null&&(Wi=new no(xv,16,16,qs,Ci),Wi.name="DFG_LUT",Wi.minFilter=kn,Wi.magFilter=kn,Wi.wrapS=zi,Wi.wrapT=zi,Wi.generateMipmaps=!1,Wi.needsUpdate=!0),Wi}var Xc=class{constructor(t={}){let{canvas:e=Xf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:m=!1,outputBufferType:d=qn}=t;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=a;let T=d,_=new Set([uc,hc,cc]),x=new Set([qn,Ri,fa,pr,ac,oc]),R=new Uint32Array(4),N=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[]},B=null,L=null,v=[],A=[],K=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let V=this,J=!1,tt=null,lt=null,X=null,ot=null;this._outputColorSpace=an;let ht=0,rt=0,vt=null,ct=-1,xt=null,yt=new nn,ne=new nn,pe=null,pt=new xe(0),zt=0,Jt=e.width,Dt=e.height,wt=1,he=null,on=null,Xt=new nn(0,0,Jt,Dt),le=new nn(0,0,Jt,Dt),Ne=!1,ue=new ks,Wt=new Cl,me=!1,ln=!1,Ye=new Oe,Gn=new G,Ze=new nn,xn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Rn=!1;function Un(){return vt===null?wt:1}let z=n;function On(E,Y){return e.getContext(E,Y)}let ie,ce,At,We,se,ae,P,S,it,St,gt,Rt,Ut,dt,ft,It,U,et,Q,mt,bt,Pt,ee;try{let E={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${tc}`),e.addEventListener("webglcontextlost",Tt,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),z===null){let Y="webgl2";if(z=On(Y,E),z===null)throw On(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ye()}catch(E){throw e.removeEventListener("webglcontextlost",Tt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),fe("WebGLRenderer: "+E.message),E}function ye(){ie=new C_(z),ie.init(),bt=new uv(z,ie),ce=new __(z,ie,t,bt),At=new cv(z,ie),ce.reversedDepthBuffer&&m&&At.buffers.depth.setReversed(!0),lt=z.createFramebuffer(),X=z.createFramebuffer(),ot=z.createFramebuffer(),We=new L_(z),se=new Jy,ae=new hv(z,ie,At,se,ce,bt,We),P=new R_(V),S=new Dg(z),Pt=new g_(z,S),it=new P_(z,S,We,Pt),St=new D_(z,it,S,Pt,We),et=new N_(z,ce,ae),ft=new y_(se),gt=new Zy(V,P,ie,ce,Pt,ft),Rt=new mv(V,se),Ut=new Ky,dt=new iv(ie),U=new m_(V,P,At,St,y,h),It=new lv(V,St,ce),ee=new gv(z,We,ce,At),Q=new x_(z,ie,We),mt=new I_(z,ie,We),We.programs=gt.programs,V.capabilities=ce,V.extensions=ie,V.properties=se,V.renderLists=Ut,V.shadowMap=It,V.state=At,V.info=We}T!==qn&&(K=new O_(T,e.width,e.height,l,s,r));let Et=new Xu(V,z);this.xr=Et,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let E=ie.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ie.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return wt},this.setPixelRatio=function(E){E!==void 0&&(wt=E,this.setSize(Jt,Dt,!1))},this.getSize=function(E){return E.set(Jt,Dt)},this.setSize=function(E,Y,at=!0){if(Et.isPresenting){oe("WebGLRenderer: Can't change size while VR device is presenting.");return}Jt=E,Dt=Y,e.width=Math.floor(E*wt),e.height=Math.floor(Y*wt),at===!0&&(e.style.width=E+"px",e.style.height=Y+"px"),K!==null&&K.setSize(e.width,e.height),this.setViewport(0,0,E,Y)},this.getDrawingBufferSize=function(E){return E.set(Jt*wt,Dt*wt).floor()},this.setDrawingBufferSize=function(E,Y,at){Jt=E,Dt=Y,wt=at,e.width=Math.floor(E*at),e.height=Math.floor(Y*at),this.setViewport(0,0,E,Y)},this.setEffects=function(E){if(T===qn){fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let Y=0;Y<E.length;Y++)if(E[Y].isOutputPass===!0){oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}K.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(yt)},this.getViewport=function(E){return E.copy(Xt)},this.setViewport=function(E,Y,at,nt){E.isVector4?Xt.set(E.x,E.y,E.z,E.w):Xt.set(E,Y,at,nt),At.viewport(yt.copy(Xt).multiplyScalar(Un()).round())},this.getScissor=function(E){return E.copy(le)},this.setScissor=function(E,Y,at,nt){E.isVector4?le.set(E.x,E.y,E.z,E.w):le.set(E,Y,at,nt),At.scissor(ne.copy(le).multiplyScalar(Un()).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(E){At.setScissorTest(Ne=E)},this.setOpaqueSort=function(E){he=E},this.setTransparentSort=function(E){on=E},this.getClearColor=function(E){return E.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(E=!0,Y=!0,at=!0){let nt=0;if(E){let st=!1;if(vt!==null){let Lt=vt.texture.format;st=_.has(Lt)}if(st){let Lt=vt.texture.type,$t=x.has(Lt),Nt=U.getClearColor(),Ft=U.getClearAlpha(),Ht=Nt.r,Kt=Nt.g,ve=Nt.b;$t?(R[0]=Ht,R[1]=Kt,R[2]=ve,R[3]=Ft,z.clearBufferuiv(z.COLOR,0,R)):(N[0]=Ht,N[1]=Kt,N[2]=ve,N[3]=Ft,z.clearBufferiv(z.COLOR,0,N))}else nt|=z.COLOR_BUFFER_BIT}Y&&(nt|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),at&&(nt|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),nt!==0&&z.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),tt=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Tt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),U.dispose(),Ut.dispose(),dt.dispose(),ae.dispose(),se.dispose(),P.dispose(),St.dispose(),it.dispose(),Pt.dispose(),ee.dispose(),gt.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",_a),Et.removeEventListener("sessionend",Co),Ii.stop()};function Tt(E){E.preventDefault(),Tu("WebGLRenderer: Context Lost."),J=!0}function kt(){Tu("WebGLRenderer: Context Restored."),J=!1;let E=We.autoReset,Y=It.enabled,at=It.autoUpdate,nt=It.needsUpdate,st=It.type;ye(),We.autoReset=E,It.enabled=Y,It.autoUpdate=at,It.needsUpdate=nt,It.type=st}function Ct(E){fe("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function De(E){let Y=E.target;Y.removeEventListener("dispose",De),Je(Y)}function Je(E){Qe(E),se.remove(E)}function Qe(E){let Y=se.get(E).programs;Y!==void 0&&(Y.forEach(function(at){gt.releaseProgram(at)}),E.isShaderMaterial&&gt.releaseShaderCache(E))}this.renderBufferDirect=function(E,Y,at,nt,st,Lt){Y===null&&(Y=xn);let $t=st.isMesh&&st.matrixWorld.determinantAffine()<0,Nt=xr(E,Y,at,nt,st);At.setMaterial(nt,$t);let Ft=at.index,Ht=1;if(nt.wireframe===!0){if(Ft=it.getWireframeAttribute(at),Ft===void 0)return;Ht=2}let Kt=at.drawRange,ve=at.attributes.position,Vt=Kt.start*Ht,Te=(Kt.start+Kt.count)*Ht;Lt!==null&&(Vt=Math.max(Vt,Lt.start*Ht),Te=Math.min(Te,(Lt.start+Lt.count)*Ht)),Ft!==null?(Vt=Math.max(Vt,0),Te=Math.min(Te,Ft.count)):ve!=null&&(Vt=Math.max(Vt,0),Te=Math.min(Te,ve.count));let sn=Te-Vt;if(sn<0||sn===1/0)return;Pt.setup(st,nt,Nt,at,Ft);let Fe,Le=Q;if(Ft!==null&&(Fe=S.get(Ft),Le=mt,Le.setIndex(Fe)),st.isMesh)nt.wireframe===!0?(At.setLineWidth(nt.wireframeLinewidth*Un()),Le.setMode(z.LINES)):Le.setMode(z.TRIANGLES);else if(st.isLine){let $e=nt.linewidth;$e===void 0&&($e=1),At.setLineWidth($e*Un()),st.isLineSegments?Le.setMode(z.LINES):st.isLineLoop?Le.setMode(z.LINE_LOOP):Le.setMode(z.LINE_STRIP)}else st.isPoints?Le.setMode(z.POINTS):st.isSprite&&Le.setMode(z.TRIANGLES);if(st.isBatchedMesh)if(ie.get("WEBGL_multi_draw"))Le.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else{let $e=st._multiDrawStarts,jt=st._multiDrawCounts,Xe=st._multiDrawCount,Se=Ft?S.get(Ft).bytesPerElement:1,Ni=se.get(nt).currentProgram.getUniforms();for(let En=0;En<Xe;En++)Ni.setValue(z,"_gl_DrawID",En),Le.render($e[En]/Se,jt[En])}else if(st.isInstancedMesh)Le.renderInstances(Vt,sn,st.count);else if(at.isInstancedBufferGeometry){let $e=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,jt=Math.min(at.instanceCount,$e);Le.renderInstances(Vt,sn,jt)}else Le.render(Vt,sn)};function ms(E,Y,at,nt){tt!==null&&E.isNodeMaterial&&tt.setObject(nt,E),me===!0&&ft.setState(E,at,!1),E.transparent===!0&&E.side===Hn&&E.forceSinglePass===!1?(E.side=An,E.needsUpdate=!0,Vn(E,Y,nt),E.side=Xs,E.needsUpdate=!0,Vn(E,Y,nt),E.side=Hn):Vn(E,Y,nt)}this.compile=function(E,Y,at=null){at===null&&(at=E),tt!==null&&tt.renderStart(E,Y,at),L=dt.get(at),L.init(Y),A.push(L),at.traverseVisible(function(st){st.isLight&&st.layers.test(Y.layers)&&(L.pushLight(st),st.castShadow&&L.pushShadow(st))}),E!==at&&E.traverseVisible(function(st){st.isLight&&st.layers.test(Y.layers)&&(L.pushLight(st),st.castShadow&&L.pushShadow(st))}),L.setupLights(),tt!==null&&tt.updateLights(L.state.lightsArray),ln=this.localClippingEnabled,me=ft.init(this.clippingPlanes,ln),me===!0&&ft.setGlobalState(this.clippingPlanes,Y),tt!==null&&It.render(L.state.shadowsArray,at,Y);let nt=new Set;return E.traverse(function(st){if(!(st.isMesh||st.isPoints||st.isLine||st.isSprite))return;let Lt=st.material;if(Lt)if(Array.isArray(Lt))for(let $t=0;$t<Lt.length;$t++){let Nt=Lt[$t];ms(Nt,at,Y,st),nt.add(Nt)}else ms(Lt,at,Y,st),nt.add(Lt)}),L=A.pop(),tt!==null&&tt.renderEnd(),nt},this.compileAsync=function(E,Y,at=null){let nt=this.compile(E,Y,at);return new Promise(st=>{function Lt(){if(nt.forEach(function($t){let Ft=se.get($t).currentProgram;(Ft===void 0||Ft.isReady())&&nt.delete($t)}),nt.size===0){st(E);return}setTimeout(Lt,10)}ie.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let Jn=null;function Ys(E){Jn&&Jn(E)}function _a(){Ii.stop()}function Co(){Ii.start()}let Ii=new Sp;Ii.setAnimationLoop(Ys),typeof self<"u"&&Ii.setContext(self),this.setAnimationLoop=function(E){Jn=E,Et.setAnimationLoop(E),E===null?Ii.stop():Ii.start()},Et.addEventListener("sessionstart",_a),Et.addEventListener("sessionend",Co),this.render=function(E,Y){if(Y!==void 0&&Y.isCamera!==!0){fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(J===!0)return;tt!==null&&tt.renderStart(E,Y);let at=Et.enabled===!0&&Et.isPresenting===!0,nt=K!==null&&(vt===null||at)&&K.begin(V,vt);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(K===null||K.isCompositing()===!1)&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(Y),Y=Et.getCamera()),E.isScene===!0&&E.onBeforeRender(V,E,Y,vt),L=dt.get(E,A.length),L.init(Y),L.state.textureUnits=ae.getTextureUnits(),A.push(L),Ye.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?Wt.setFromArrayCamera(Y):ue.setFromProjectionMatrix(Ye,mi,Y.reversedDepth),ln=this.localClippingEnabled,me=ft.init(this.clippingPlanes,ln),B=Ut.get(E,v.length),B.init(),v.push(B),this.info.render.frame++,Et.enabled===!0&&Et.isPresenting===!0){let $t=V.xr.getDepthSensingMesh();$t!==null&&Li($t,Y,-1/0,V.sortObjects)}Li(E,Y,0,V.sortObjects),B.finish(),tt!==null&&tt.updateLights(L.state.lightsArray),V.sortObjects===!0&&B.sort(he,on),Rn=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1,Rn&&U.addToRenderList(B,E),this.info.autoReset===!0&&this.info.reset(),me===!0&&ft.beginShadows();let st=L.state.shadowsArray;if(It.render(st,E,Y),me===!0&&ft.endShadows(),(nt&&K.hasRenderPass())===!1){let $t=B.opaque,Nt=B.transmissive;if(L.setupLights(),Y.isArrayCamera){let Ft=Y.cameras;if(Nt.length>0)for(let Ht=0,Kt=Ft.length;Ht<Kt;Ht++){let ve=Ft[Ht];ya($t,Nt,E,ve)}Rn&&U.render(E);for(let Ht=0,Kt=Ft.length;Ht<Kt;Ht++){let ve=Ft[Ht];gs(B,E,ve,ve.viewport)}}else Nt.length>0&&ya($t,Nt,E,Y),Rn&&U.render(E),gs(B,E,Y)}vt!==null&&rt===0&&(ae.updateMultisampleRenderTarget(vt),ae.updateRenderTargetMipmap(vt)),nt&&K.end(V),E.isScene===!0&&E.onAfterRender(V,E,Y),Pt.resetDefaultState(),ct=-1,xt=null,A.pop(),A.length>0?(L=A[A.length-1],ae.setTextureUnits(L.state.textureUnits),me===!0&&ft.setGlobalState(V.clippingPlanes,L.state.camera)):L=null,v.pop(),v.length>0?B=v[v.length-1]:B=null,tt!==null&&tt.renderEnd()};function Li(E,Y,at,nt){if(E.visible===!1)return;if(E.layers.test(Y.layers)){if(E.isGroup)at=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(Y);else if(E.isLight)L.pushLight(E),E.castShadow&&L.pushShadow(E);else if(E.isSprite){let $t=Y.isArrayCamera?Wt:ue;if(!E.frustumCulled||E.intersectsFrustum($t)){nt&&Ze.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ye);let Nt=St.update(E),Ft=E.material;Ft.visible&&B.push(E,Nt,Ft,at,Ze.z,null,Y)}}else if(E.isMesh||E.isLine||E.isPoints){let $t=Y.isArrayCamera?Wt:ue;if(!E.frustumCulled||E.intersectsFrustum($t)){let Nt=St.update(E),Ft=E.material;if(nt&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ze.copy(E.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),Ze.copy(Nt.boundingSphere.center)),Ze.applyMatrix4(E.matrixWorld).applyMatrix4(Ye)),Array.isArray(Ft)){let Ht=Nt.groups;for(let Kt=0,ve=Ht.length;Kt<ve;Kt++){let Vt=Ht[Kt],Te=Ft[Vt.materialIndex];Te&&Te.visible&&B.push(E,Nt,Te,at,Ze.z,Vt,Y)}}else Ft.visible&&B.push(E,Nt,Ft,at,Ze.z,null,Y)}}}let Lt=E.children;for(let $t=0,Nt=Lt.length;$t<Nt;$t++)Li(Lt[$t],Y,at,nt)}function gs(E,Y,at,nt){let{opaque:st,transmissive:Lt,transparent:$t}=E;L.setupLightsView(at),me===!0&&ft.setGlobalState(V.clippingPlanes,at),nt&&At.viewport(yt.copy(nt)),st.length>0&&gr(st,Y,at),Lt.length>0&&gr(Lt,Y,at),$t.length>0&&gr($t,Y,at),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function ya(E,Y,at,nt){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[nt.id]===void 0){let Vt=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[nt.id]=new si(1,1,{generateMipmaps:!0,type:Vt?Ci:qn,minFilter:ds,samples:Math.max(4,ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Pe.workingColorSpace})}let Lt=L.state.transmissionRenderTarget[nt.id],$t=nt.viewport||yt;Lt.setSize($t.z*V.transmissionResolutionScale,$t.w*V.transmissionResolutionScale);let Nt=V.getRenderTarget(),Ft=V.getActiveCubeFace(),Ht=V.getActiveMipmapLevel();V.setRenderTarget(Lt),V.getClearColor(pt),zt=V.getClearAlpha(),zt<1&&V.setClearColor(16777215,.5),V.clear(),Rn&&U.render(at);let Kt=V.toneMapping;V.toneMapping=Vi;let ve=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),L.setupLightsView(nt),me===!0&&ft.setGlobalState(V.clippingPlanes,nt),gr(E,at,nt),ae.updateMultisampleRenderTarget(Lt),ae.updateRenderTargetMipmap(Lt),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let Te=0,sn=Y.length;Te<sn;Te++){let Fe=Y[Te],{object:Le,geometry:$e,material:jt,group:Xe}=Fe;if(jt.side===Hn&&Le.layers.test(nt.layers)){let Se=jt.side;jt.side=An,jt.needsUpdate=!0,va(Le,at,nt,$e,jt,Xe),jt.side=Se,jt.needsUpdate=!0,Vt=!0}}Vt===!0&&(ae.updateMultisampleRenderTarget(Lt),ae.updateRenderTargetMipmap(Lt))}V.setRenderTarget(Nt,Ft,Ht),V.setClearColor(pt,zt),ve!==void 0&&(nt.viewport=ve),V.toneMapping=Kt}function gr(E,Y,at){let nt=Y.isScene===!0?Y.overrideMaterial:null;for(let st=0,Lt=E.length;st<Lt;st++){let $t=E[st],{object:Nt,geometry:Ft,group:Ht}=$t,Kt=$t.material;Kt.allowOverride===!0&&nt!==null&&(Kt=nt),Nt.layers.test(at.layers)&&va(Nt,Y,at,Ft,Kt,Ht)}}function va(E,Y,at,nt,st,Lt){tt!==null&&st.isNodeMaterial&&tt.setObject(E,st),E.onBeforeRender(V,Y,at,nt,st,Lt),E.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),st.onBeforeRender(V,Y,at,nt,E,Lt),st.transparent===!0&&st.side===Hn&&st.forceSinglePass===!1?(st.side=An,st.needsUpdate=!0,V.renderBufferDirect(at,Y,nt,st,E,Lt),st.side=Xs,st.needsUpdate=!0,V.renderBufferDirect(at,Y,nt,st,E,Lt),st.side=Hn):V.renderBufferDirect(at,Y,nt,st,E,Lt),E.onAfterRender(V,Y,at,nt,st,Lt)}function Ma(E){let Y=0;for(let at of E)at.texture!==null&&Y++;return Y}function Vn(E,Y,at){Y.isScene!==!0&&(Y=xn);let nt=se.get(E),st=L.state.lights,Lt=L.state.shadowsArray,$t=st.state.version,Nt=gt.getParameters(E,st.state,Lt,Y,at,L.state.lightProbeGridArray),Ft=gt.getProgramCacheKey(Nt),Ht=nt.programs;nt.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?Y.environment:null,nt.fog=Y.fog;let Kt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;nt.envMap=P.get(E.envMap||nt.environment,Kt),nt.envMapRotation=nt.environment!==null&&E.envMap===null?Y.environmentRotation:E.envMapRotation,Ht===void 0&&(E.addEventListener("dispose",De),Ht=new Map,nt.programs=Ht,nt.programVariants=new Map);let ve=Ht.get(Ft);if(ve!==void 0){if(nt.currentProgram===ve&&nt.lightsStateVersion===$t)return bn(E,Nt),ve}else Nt.uniforms=gt.getUniforms(E),tt!==null&&E.isNodeMaterial&&tt.build(E,at,Nt),E.onBeforeCompile(Nt,V),ve=gt.acquireProgram(Nt,Ft),Ht.set(Ft,ve),nt.uniforms=Nt.uniforms;let Vt=nt.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Vt.clippingPlanes=ft.uniform),bn(E,Nt),nt.needsLights=$n(E),nt.lightsStateVersion=$t,nt.needsLights&&(Vt.ambientLightColor.value=st.state.ambient,Vt.lightProbe.value=st.state.probe,Vt.sunLights.value=st.state.sun,Vt.sunLightShadows.value=st.state.sunShadow,Vt.directionalLights.value=st.state.directional,Vt.directionalLightShadows.value=st.state.directionalShadow,Vt.spotLights.value=st.state.spot,Vt.spotLightShadows.value=st.state.spotShadow,Vt.rectAreaLights.value=st.state.rectArea,Vt.ltc_1.value=st.state.rectAreaLTC1,Vt.ltc_2.value=st.state.rectAreaLTC2,Vt.pointLights.value=st.state.point,Vt.pointLightShadows.value=st.state.pointShadow,Vt.hemisphereLights.value=st.state.hemi,Vt.sunShadowMatrix.value=st.state.sunShadowMatrix,Vt.sunShadowCascade.value=st.state.sunShadowCascade,Vt.directionalShadowMatrix.value=st.state.directionalShadowMatrix,Vt.spotLightMatrix.value=st.state.spotLightMatrix,Vt.spotLightMap.value=st.state.spotLightMap,Vt.pointShadowMatrix.value=st.state.pointShadowMatrix),nt.numLightProbeGrids=Ma(L.state.lightProbeGridArray),nt.currentProgram=ve,nt.uniformsList=null,ve}function qi(E,Y,at,nt,st){let Lt=se.get(E),$t=Lt.currentProgram.id+","+nt+","+st,Nt=Lt.programVariants.get($t);return Nt===void 0?(Nt=Vn(E,Y,at),Lt.programVariants.set($t,Nt)):(Lt.currentProgram=Nt,Lt.uniformsList=null,Lt.outputColorSpace=nt,Lt.toneMapping=st),Nt}function ci(E){if(E.uniformsList===null){let Y=E.currentProgram.getUniforms();E.uniformsList=ma.seqWithValue(Y.seq,E.uniforms)}return E.uniformsList}function bn(E,Y){let at=se.get(E);at.outputColorSpace=Y.outputColorSpace,at.batching=Y.batching,at.batchingColor=Y.batchingColor,at.instancing=Y.instancing,at.instancingColor=Y.instancingColor,at.instancingMorph=Y.instancingMorph,at.skinning=Y.skinning,at.morphTargets=Y.morphTargets,at.morphNormals=Y.morphNormals,at.morphColors=Y.morphColors,at.morphTargetsCount=Y.morphTargetsCount,at.numClippingPlanes=Y.numClippingPlanes,at.numIntersection=Y.numClipIntersection,at.vertexAlphas=Y.vertexAlphas,at.vertexTangents=Y.vertexTangents,at.toneMapping=Y.toneMapping}function xr(E,Y,at,nt,st){Y.isScene!==!0&&(Y=xn),ae.resetTextureUnits();let Lt=Y.fog,$t=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial?Y.environment:null,Nt=vt===null?V.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:Pe.workingColorSpace,Ft=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial&&!nt.envMap||nt.isMeshPhongMaterial&&!nt.envMap,Ht=P.get(nt.envMap||$t,Ft),Kt=nt.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,ve=!!at.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Vt=!!at.morphAttributes.position,Te=!!at.morphAttributes.normal,sn=!!at.morphAttributes.color,Fe=Vi;nt.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(Fe=V.toneMapping);let Le=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,$e=Le!==void 0?Le.length:0,jt=se.get(nt),Xe=L.state.lights;if(me===!0&&(ln===!0||E!==xt)){let Ke=E===xt&&nt.id===ct;ft.setState(nt,E,Ke)}let Se=!1,Ni=!1;nt.version===jt.__version?jt.needsLights&&jt.lightsStateVersion!==Xe.state.version||st.isBatchedMesh&&jt.batching===!1||!st.isBatchedMesh&&jt.batching===!0||st.isBatchedMesh&&jt.batchingColor===!0&&st._colorsTexture===null||st.isBatchedMesh&&jt.batchingColor===!1&&st._colorsTexture!==null||st.isInstancedMesh&&jt.instancing===!1||!st.isInstancedMesh&&jt.instancing===!0||st.isSkinnedMesh&&jt.skinning===!1||!st.isSkinnedMesh&&jt.skinning===!0||st.isInstancedMesh&&jt.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&jt.instancingColor===!1&&st.instanceColor!==null||st.isInstancedMesh&&jt.instancingMorph===!0&&st.morphTexture===null||st.isInstancedMesh&&jt.instancingMorph===!1&&st.morphTexture!==null||jt.envMap!==Ht||nt.fog===!0&&jt.fog!==Lt||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==ft.numPlanes||jt.numIntersection!==ft.numIntersection)||jt.vertexAlphas!==Kt||jt.vertexTangents!==ve||jt.morphTargets!==Vt||jt.morphNormals!==Te||jt.morphColors!==sn||jt.morphTargetsCount!==$e||jt.numLightProbeGrids!==Ma(L.state.lightProbeGridArray)?Se=!0:(jt.outputColorSpace!==Nt||jt.toneMapping!==Fe)&&(Ni=!0):(Se=!0,jt.__version=nt.version);let En=jt.currentProgram;(Se===!0||Ni===!0)&&(En=Ni===!0?qi(nt,Y,st,Nt,Fe):Vn(nt,Y,st),tt&&nt.isNodeMaterial&&tt.onUpdateProgram(nt,En,jt));let yr=!1,vi=!1,Di=!1,Ae=En.getUniforms(),un=jt.uniforms;if(At.useProgram(En.program)&&(yr=!0,vi=!0,Di=!0),nt.id!==ct&&(ct=nt.id,vi=!0),yr||xt!==E){At.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ae.setValue(z,"projectionMatrix",E.projectionMatrix),Ae.setValue(z,"viewMatrix",E.matrixWorldInverse);let dn=Ae.map.cameraPosition;dn!==void 0&&dn.setValue(z,Gn.setFromMatrixPosition(E.matrixWorld)),ce.logarithmicDepthBuffer&&Ae.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&Ae.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),xt!==E&&(xt=E,vi=!0,Di=!0)}if(jt.needsLights&&(Xe.state.sunShadowMap.length>0&&Ae.setValue(z,"sunShadowMap",Xe.state.sunShadowMap,ae),Xe.state.directionalShadowMap.length>0&&Ae.setValue(z,"directionalShadowMap",Xe.state.directionalShadowMap,ae),Xe.state.spotShadowMap.length>0&&Ae.setValue(z,"spotShadowMap",Xe.state.spotShadowMap,ae),Xe.state.pointShadowMap.length>0&&Ae.setValue(z,"pointShadowMap",Xe.state.pointShadowMap,ae)),st.isSkinnedMesh){Ae.setOptional(z,st,"bindMatrix"),Ae.setOptional(z,st,"bindMatrixInverse");let Ke=st.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),Ae.setValue(z,"boneTexture",Ke.boneTexture,ae))}st.isBatchedMesh&&(Ae.setOptional(z,st,"batchingTexture"),Ae.setValue(z,"batchingTexture",st._matricesTexture,ae),Ae.setOptional(z,st,"batchingIdTexture"),Ae.setValue(z,"batchingIdTexture",st._indirectTexture,ae),Ae.setOptional(z,st,"batchingColorTexture"),st._colorsTexture!==null&&Ae.setValue(z,"batchingColorTexture",st._colorsTexture,ae));let Kn=at.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&et.update(st,at,En),(vi||jt.receiveShadow!==st.receiveShadow)&&(jt.receiveShadow=st.receiveShadow,Ae.setValue(z,"receiveShadow",st.receiveShadow)),(nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial)&&nt.envMap===null&&Y.environment!==null&&(un.envMapIntensity.value=Y.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=_v()),vi){if(Ae.setValue(z,"toneMappingExposure",V.toneMappingExposure),jt.needsLights&&jc(un,Di),Lt&&nt.fog===!0&&Rt.refreshFogUniforms(un,Lt),Rt.refreshMaterialUniforms(un,nt,wt,Dt,L.state.transmissionRenderTarget[E.id]),jt.needsLights&&jt.numLightProbeGrids>0){let Ke=C,dn=0;for(let Wn of L.state.lightProbeGridArray)Wn.texture!==null&&(Ke.textures[dn]=Wn.texture,Ke.min[dn]=Wn.boundingBox.min,Ke.max[dn]=Wn.boundingBox.max,Ke.resolution[dn]=Wn.resolution,dn++);for(let Wn in Ke)Ke[Wn].length=dn;un.probesSH.value=Ke.textures,un.probesMin.value=Ke.min,un.probesMax.value=Ke.max,un.probesResolution.value=Ke.resolution}ma.upload(z,ci(jt),un,ae)}if(nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(ma.upload(z,ci(jt),un,ae),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&Ae.setValue(z,"center",st.center),Ae.setValue(z,"modelViewMatrix",st.modelViewMatrix),Ae.setValue(z,"normalMatrix",st.normalMatrix),Ae.setValue(z,"modelMatrix",st.matrixWorld),nt.uniformsGroups!==void 0){let Ke=nt.uniformsGroups;for(let dn=0,Wn=Ke.length;dn<Wn;dn++){let vr=Ke[dn];ee.update(vr,En),ee.bind(vr,En)}}return En}function jc(E,Y){E.ambientLightColor.needsUpdate=Y,E.lightProbe.needsUpdate=Y,E.sunLights.needsUpdate=Y,E.sunLightShadows.needsUpdate=Y,E.directionalLights.needsUpdate=Y,E.directionalLightShadows.needsUpdate=Y,E.pointLights.needsUpdate=Y,E.pointLightShadows.needsUpdate=Y,E.spotLights.needsUpdate=Y,E.spotLightShadows.needsUpdate=Y,E.rectAreaLights.needsUpdate=Y,E.hemisphereLights.needsUpdate=Y}function $n(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return ht},this.getActiveMipmapLevel=function(){return rt},this.getRenderTarget=function(){return vt},this.setRenderTargetTextures=function(E,Y,at){let nt=se.get(E);nt.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,nt.__autoAllocateDepthBuffer===!1&&(nt.__useRenderToTexture=!1),se.get(E.texture).__webglTexture=Y,se.get(E.depthTexture).__webglTexture=nt.__autoAllocateDepthBuffer?void 0:at,nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,Y){let at=se.get(E);at.__webglFramebuffer=Y,at.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(E,Y=0,at=0){vt=E,ht=Y,rt=at;let nt=null,st=!1,Lt=!1;if(E){let Nt=se.get(E);if(Nt.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(z.FRAMEBUFFER,Nt.__webglFramebuffer),yt.copy(E.viewport),ne.copy(E.scissor),pe=E.scissorTest,At.viewport(yt),At.scissor(ne),At.setScissorTest(pe),ct=-1;return}else if(Nt.__webglFramebuffer===void 0)ae.setupRenderTarget(E);else if(Nt.__hasExternalTextures)ae.rebindTextures(E,se.get(E.texture).__webglTexture,se.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Kt=E.depthTexture;if(Nt.__boundDepthTexture!==Kt){if(Kt!==null&&se.has(Kt)&&(E.width!==Kt.image.width||E.height!==Kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(E)}}let Ft=E.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(Lt=!0);let Ht=se.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ht[Y])?nt=Ht[Y][at]:nt=Ht[Y],st=!0):E.samples>0&&ae.useMultisampledRTT(E)===!1?nt=se.get(E).__webglMultisampledFramebuffer:Array.isArray(Ht)?nt=Ht[at]:nt=Ht,yt.copy(E.viewport),ne.copy(E.scissor),pe=E.scissorTest}else yt.copy(Xt).multiplyScalar(wt).floor(),ne.copy(le).multiplyScalar(wt).floor(),pe=Ne;if(at!==0&&(nt=lt),At.bindFramebuffer(z.FRAMEBUFFER,nt)&&At.drawBuffers(E,nt),At.viewport(yt),At.scissor(ne),At.setScissorTest(pe),st){let Nt=se.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Nt.__webglTexture,at)}else if(Lt){let Nt=Y;for(let Ft=0;Ft<E.textures.length;Ft++){let Ht=se.get(E.textures[Ft]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ft,Ht.__webglTexture,at,Nt)}}else if(E!==null&&at!==0){let Nt=se.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Nt.__webglTexture,at)}ct=-1};function _r(E){let Y=se.get(E);return(Y.__readFormat!==E.format||Y.__readType!==E.type)&&(Y.__readFormat=E.format,Y.__readType=E.type,Y.__formatReadable=ce.textureFormatReadable(E.format),Y.__typeReadable=ce.textureTypeReadable(E.type)),Y}this.readRenderTargetPixels=function(E,Y,at,nt,st,Lt,$t,Nt=0){if(!(E&&E.isWebGLRenderTarget)){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=se.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&$t!==void 0&&(Ft=Ft[$t],Array.isArray(Ft)&&(Ft=Ft[0])),Ft){At.bindFramebuffer(z.FRAMEBUFFER,Ft);try{let Ht=E.textures[Nt],Kt=Ht.format,ve=Ht.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Nt);let Vt=_r(Ht);if(Vt.__formatReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Vt.__typeReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=E.width-nt&&at>=0&&at<=E.height-st&&z.readPixels(Y,at,nt,st,bt.convert(Kt),bt.convert(ve),Lt)}finally{let Ht=vt!==null?se.get(vt).__webglFramebuffer:null;At.bindFramebuffer(z.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(E,Y,at,nt,st,Lt,$t,Nt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=se.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&$t!==void 0&&(Ft=Ft[$t],Array.isArray(Ft)&&(Ft=Ft[0])),Ft)if(Y>=0&&Y<=E.width-nt&&at>=0&&at<=E.height-st){At.bindFramebuffer(z.FRAMEBUFFER,Ft);let Ht=E.textures[Nt],Kt=Ht.format,ve=Ht.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Nt);let Vt=_r(Ht);if(Vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Te=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Te),z.bufferData(z.PIXEL_PACK_BUFFER,Lt.byteLength,z.STREAM_READ),z.readPixels(Y,at,nt,st,bt.convert(Kt),bt.convert(ve),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let sn=vt!==null?se.get(vt).__webglFramebuffer:null;At.bindFramebuffer(z.FRAMEBUFFER,sn);let Fe=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Yf(z,Fe,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Te),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Lt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Te),z.deleteSync(Fe),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,Y=null,at=0){let nt=Math.pow(2,-at),st=Math.floor(E.image.width*nt),Lt=Math.floor(E.image.height*nt),$t=Y!==null?Y.x:0,Nt=Y!==null?Y.y:0;ae.setTexture2D(E,0),z.copyTexSubImage2D(z.TEXTURE_2D,at,0,0,$t,Nt,st,Lt),At.unbindTexture()},this.copyTextureToTexture=function(E,Y,at=null,nt=null,st=0,Lt=0){let $t,Nt,Ft,Ht,Kt,ve,Vt,Te,sn,Fe=E.isCompressedTexture?E.mipmaps[Lt]:E.image;if(at!==null)$t=at.max.x-at.min.x,Nt=at.max.y-at.min.y,Ft=at.isBox3?at.max.z-at.min.z:1,Ht=at.min.x,Kt=at.min.y,ve=at.isBox3?at.min.z:0;else{let Ae=Math.pow(2,-st);$t=Math.floor(Fe.width*Ae),Nt=Math.floor(Fe.height*Ae),E.isDataArrayTexture?Ft=Fe.depth:E.isData3DTexture?Ft=Math.floor(Fe.depth*Ae):Ft=1,Ht=0,Kt=0,ve=0}nt!==null?(Vt=nt.x,Te=nt.y,sn=nt.z):(Vt=0,Te=0,sn=0);let Le=bt.convert(Y.format),$e=bt.convert(Y.type),jt;Y.isData3DTexture?(ae.setTexture3D(Y,0),jt=z.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(ae.setTexture2DArray(Y,0),jt=z.TEXTURE_2D_ARRAY):(ae.setTexture2D(Y,0),jt=z.TEXTURE_2D),At.activeTexture(z.TEXTURE0),At.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,Y.flipY),At.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),At.pixelStorei(z.UNPACK_ALIGNMENT,Y.unpackAlignment);let Xe=At.getParameter(z.UNPACK_ROW_LENGTH),Se=At.getParameter(z.UNPACK_IMAGE_HEIGHT),Ni=At.getParameter(z.UNPACK_SKIP_PIXELS),En=At.getParameter(z.UNPACK_SKIP_ROWS),yr=At.getParameter(z.UNPACK_SKIP_IMAGES);At.pixelStorei(z.UNPACK_ROW_LENGTH,Fe.width),At.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Fe.height),At.pixelStorei(z.UNPACK_SKIP_PIXELS,Ht),At.pixelStorei(z.UNPACK_SKIP_ROWS,Kt),At.pixelStorei(z.UNPACK_SKIP_IMAGES,ve);let vi=E.isDataArrayTexture||E.isData3DTexture,Di=Y.isDataArrayTexture||Y.isData3DTexture;if(E.isDepthTexture){let Ae=se.get(E),un=se.get(Y),Kn=se.get(Ae.__renderTarget),Ke=se.get(un.__renderTarget);At.bindFramebuffer(z.READ_FRAMEBUFFER,Kn.__webglFramebuffer),At.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let dn=0;dn<Ft;dn++)vi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,se.get(E).__webglTexture,st,ve+dn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,se.get(Y).__webglTexture,Lt,sn+dn)),z.blitFramebuffer(Ht,Kt,Ht+$t,Kt+Nt,Vt,Te,Vt+$t,Te+Nt,z.DEPTH_BUFFER_BIT,z.NEAREST);At.bindFramebuffer(z.READ_FRAMEBUFFER,null),At.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(st!==0||E.isRenderTargetTexture||se.has(E)){let Ae=se.get(E),un=se.get(Y);At.bindFramebuffer(z.READ_FRAMEBUFFER,X),At.bindFramebuffer(z.DRAW_FRAMEBUFFER,ot);for(let Kn=0;Kn<Ft;Kn++)vi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ae.__webglTexture,st,ve+Kn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ae.__webglTexture,st),Di?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,un.__webglTexture,Lt,sn+Kn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,un.__webglTexture,Lt),st!==0?z.blitFramebuffer(Ht,Kt,Ht+$t,Kt+Nt,Vt,Te,Vt+$t,Te+Nt,z.COLOR_BUFFER_BIT,z.NEAREST):Di?z.copyTexSubImage3D(jt,Lt,Vt,Te,sn+Kn,Ht,Kt,$t,Nt):z.copyTexSubImage2D(jt,Lt,Vt,Te,Ht,Kt,$t,Nt);At.bindFramebuffer(z.READ_FRAMEBUFFER,null),At.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Di?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(jt,Lt,Vt,Te,sn,$t,Nt,Ft,Le,$e,Fe.data):Y.isCompressedArrayTexture?z.compressedTexSubImage3D(jt,Lt,Vt,Te,sn,$t,Nt,Ft,Le,Fe.data):z.texSubImage3D(jt,Lt,Vt,Te,sn,$t,Nt,Ft,Le,$e,Fe):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Lt,Vt,Te,$t,Nt,Le,$e,Fe.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Lt,Vt,Te,Fe.width,Fe.height,Le,Fe.data):z.texSubImage2D(z.TEXTURE_2D,Lt,Vt,Te,$t,Nt,Le,$e,Fe);At.pixelStorei(z.UNPACK_ROW_LENGTH,Xe),At.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Se),At.pixelStorei(z.UNPACK_SKIP_PIXELS,Ni),At.pixelStorei(z.UNPACK_SKIP_ROWS,En),At.pixelStorei(z.UNPACK_SKIP_IMAGES,yr),Lt===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&z.generateMipmap(jt),At.unbindTexture()},this.initRenderTarget=function(E){se.get(E).__webglFramebuffer===void 0&&ae.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ae.setTextureCube(E,0):E.isData3DTexture?ae.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ae.setTexture2DArray(E,0):ae.setTexture2D(E,0),At.unbindTexture()},this.resetState=function(){ht=0,rt=0,vt=null,At.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Pe._getUnpackColorSpace()}};var Np={type:"change"},Yu={type:"start"},Up={type:"end"},Zc=new Fs,Dp=new ei,vv=Math.cos(70*Pu.DEG2RAD),Sn=new G,Yn=2*Math.PI,Be={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},qu=1e-6,Jc=class extends go{constructor(t,e=null){super(t,e),this.state=Be.NONE,this.target=new G,this.cursor=new G,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Vs.ROTATE,MIDDLE:Vs.DOLLY,RIGHT:Vs.PAN},this.touches={ONE:Ws.ROTATE,TWO:Ws.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new G,this._lastQuaternion=new ii,this._lastTargetPosition=new G,this._quat=new ii().setFromUnitVectors(t.up,new G(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ca,this._sphericalDelta=new ca,this._scale=1,this._panOffset=new G,this._rotateStart=new Zt,this._rotateEnd=new Zt,this._rotateDelta=new Zt,this._panStart=new Zt,this._panEnd=new Zt,this._panDelta=new Zt,this._dollyStart=new Zt,this._dollyEnd=new Zt,this._dollyDelta=new Zt,this._dollyDirection=new G,this._mouse=new Zt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Sv.bind(this),this._onPointerDown=Mv.bind(this),this._onPointerUp=bv.bind(this),this._onContextMenu=Pv.bind(this),this._onMouseWheel=Tv.bind(this),this._onKeyDown=Av.bind(this),this._onTouchStart=Rv.bind(this),this._onTouchMove=Cv.bind(this),this._onMouseDown=Ev.bind(this),this._onMouseMove=wv.bind(this),this._interceptControlDown=Iv.bind(this),this._interceptControlUp=Lv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Be.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Np),this.update(),this.state=Be.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Sn.copy(e).sub(this.target),Sn.applyQuaternion(this._quat),this._spherical.setFromVector3(Sn),this.autoRotate&&this.state===Be.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Yn:n>Math.PI&&(n-=Yn),s<-Math.PI?s+=Yn:s>Math.PI&&(s-=Yn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Sn.setFromSpherical(this._spherical),Sn.applyQuaternion(this._quatInverse),e.copy(this.target).add(Sn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let l=Sn.length();a=this._clampDistance(l*this._scale);let h=l-a;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),r=!!h}else if(this.object.isOrthographicCamera){let l=new G(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=h!==this.object.zoom;let u=new G(this._mouse.x,this._mouse.y,0);u.unproject(this.object),this.object.position.sub(u).add(l),this.object.updateMatrixWorld(),a=Sn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Zc.origin.copy(this.object.position),Zc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Zc.direction))<vv?this.object.lookAt(this.target):(Dp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Zc.intersectPlane(Dp,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>qu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>qu||this._lastTargetPosition.distanceToSquared(this.target)>qu?(this.dispatchEvent(Np),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Yn/60*this.autoRotateSpeed*t:Yn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Sn.setFromMatrixColumn(e,0),Sn.multiplyScalar(-t),this._panOffset.add(Sn)}_panUp(t,e){this.screenSpacePanning===!0?Sn.setFromMatrixColumn(e,1):(Sn.setFromMatrixColumn(e,0),Sn.crossVectors(this.object.up,Sn)),Sn.multiplyScalar(t),this._panOffset.add(Sn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Sn.copy(s).sub(this.target);let r=Sn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,l=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Yn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Yn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Yn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Yn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,l=(t.pageY+e.y)*.5;this._updateZoomParameters(a,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Zt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Mv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Sv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function bv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Up),this.state=Be.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Ev(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Vs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Be.DOLLY;break;case Vs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Be.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Be.ROTATE}break;case Vs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Be.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Be.PAN}break;default:this.state=Be.NONE}this.state!==Be.NONE&&this.dispatchEvent(Yu)}function wv(i){switch(this.state){case Be.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Be.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Be.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Tv(i){this.enabled===!1||this.enableZoom===!1||this.state!==Be.NONE||(i.preventDefault(),this.dispatchEvent(Yu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Up))}function Av(i){this.enabled!==!1&&this._handleKeyDown(i)}function Rv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ws.ROTATE:if(this.enableRotate===!1){this.state=Be.NONE;break}this._handleTouchStartRotate(i),this.state=Be.TOUCH_ROTATE;break;case Ws.PAN:if(this.enablePan===!1){this.state=Be.NONE;break}this._handleTouchStartPan(i),this.state=Be.TOUCH_PAN;break;default:this.state=Be.NONE}break;case 2:switch(this.touches.TWO){case Ws.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Be.TOUCH_DOLLY_PAN;break;case Ws.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Be.TOUCH_DOLLY_ROTATE;break;default:this.state=Be.NONE}break;default:this.state=Be.NONE}this.state!==Be.NONE&&this.dispatchEvent(Yu)}function Cv(i){switch(this._trackPointer(i),this.state){case Be.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Be.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Be.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Be.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Be.NONE}}function Pv(i){this.enabled!==!1&&i.preventDefault()}function Iv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Lv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Nv=`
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
.grleg .grlf>summary{cursor:pointer;font-size:12.5px;color:#666;text-decoration:underline;margin:2px 0}`;function qe(i,t){let e=i*374761393+t*668265263;return e=(e^e>>>13)*1274126177,((e^e>>>16)>>>0)/4294967295}function Zn(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),l=r*r*(3-2*r),h=qe(e,n),u=qe(e+1,n),f=qe(e,n+1),p=qe(e+1,n+1);return h+(u-h)*a+(f-h)*l+(h-u-f+p)*a*l}function li(i,t,e=5){let n=0,s=.5,r=1;for(let a=0;a<e;a++)n+=s*Zn(i*r,t*r),r*=2.03,s*=.5;return n}function Dv(i,t,e=4){let n=0,s=.5,r=1;for(let a=0;a<e;a++){let l=1-Math.abs(Zn(i*r,t*r)*2-1);n+=s*l*l,r*=2.1,s*=.5}return n}var be=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},gn=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e];function Uv(i,t){let[e,n,s]=i.map(y=>y/255),r=Math.max(e,n,s),a=Math.min(e,n,s),l=(r+a)/2,h=0,u=0,f=r-a;f>1e-6&&(h=l>.5?f/(2-r-a):f/(r+a),u=r===e?(n-s)/f+(n<s?6:0):r===n?(s-e)/f+2:(e-n)/f+4,u/=6),h=Math.min(1,h*1.5+.08),l=t?Math.min(.36,Math.max(.24,l)):Math.min(.62,Math.max(.42,l));let p=l<.5?l*(1+h):l+h-l*h,m=2*l-p,d=y=>(y=(y+1)%1,y<1/6?m+(p-m)*6*y:y<.5?p:y<2/3?m+(p-m)*(2/3-y)*6:m);return[d(u+1/3)*255,d(u)*255,d(u-1/3)*255]}var $c=new Map;function Ov(i){let t=0;for(let e=0;e<i.hn.length;e+=97)t+=i.hn[e]*(e+1);return(i.dataView&&i.place?"dv|":i.plain&&i.place?"pl|":"")+i.VX+","+i.VY+","+i.notes.length+","+t.toFixed(4)+","+i.notes.map(e=>e.k+":"+e.e+":"+Math.round(e.x)+":"+Math.round(e.y)).join(";")}function Kc(i,t){if(!document.getElementById("gsm-relcss")){let o=document.createElement("style");o.id="gsm-relcss",o.textContent=Nv,document.head.appendChild(o)}let e=t.VX,n=t.VY,s=t.CX,r=t.CY,a=(e-1)*s,l=(n-1)*r,h=58,u=.45,f=t.place||null,p=f&&!t.dataView?f:null,m=!!(f&&!p),d=document.createElement("div");d.className="grel pnet",i.appendChild(d);let y=document.createElement("div");y.className="lbs",d.appendChild(y);let T=document.createElement("div");T.className="attr",T.style.display="none",T.textContent="Imagery \xA9 Esri, Maxar, Earthstar Geographics, and the GIS User Community \xB7 Powered by Esri",d.appendChild(T);let _=document.createElement("div");_.className="busy",_.textContent="Building the landscape\u2026",d.appendChild(_);let x=document.createElement("div");x.className="grbrand",x.innerHTML="<b>THE BEAR CANYON METHOD</b> \xB7 BY OPERATIONAL COHERENCE",i.appendChild(x);let R=document.createElement("div");R.className="grleg",i.appendChild(R);function N(o,c,g){let M=Math.max(0,Math.min(e-1.001,c/s)),b=Math.max(0,Math.min(n-1.001,g/r)),w=M|0,I=b|0,O=M-w,k=b-I,D=(F,Z)=>o[Z*e+F];return D(w,I)*(1-O)*(1-k)+D(w+1,I)*O*(1-k)+D(w,I+1)*(1-O)*k+D(w+1,I+1)*O*k}let C=12,B=28,L=24,v=65,A=(t.notes||[]).filter(o=>o.e!=null),K=(o,c)=>{let g=1e9;for(let M of A){let b=(M.x-o)**2+(M.y-c)**2;b<g&&(g=b)}return Math.sqrt(g)},V=220,J=Math.max(2,Math.round(V*l/a)),tt=new Float32Array(V*J);if(!p&&A.length)for(let o=0;o<J;o++)for(let c=0;c<V;c++)tt[o*V+c]=K(c/(V-1)*a,o/(J-1)*l);let lt=(o,c)=>{let g=Math.max(0,Math.min(V-1.001,o/a*(V-1))),M=Math.max(0,Math.min(J-1.001,c/l*(J-1))),b=g|0,w=M|0,I=g-b,O=M-w,k=(D,F)=>tt[F*V+D];return k(b,w)*(1-I)*(1-O)+k(b+1,w)*I*(1-O)+k(b,w+1)*(1-I)*O+k(b+1,w+1)*I*O},X=(o,c)=>p||!A.length?1:1-be(C,B,lt(o,c)),ot=(o,c)=>p||!A.length?1:1-be(L,v,lt(o,c)),ht=0;if(!p)if(t.__hneu!=null)ht=t.__hneu;else{let o=Array.from(t.hn).sort((c,g)=>c-g);ht=o[o.length>>1]}let rt=(o,c)=>{let g=N(t.hn,o,c)*h;if(p)return g;let M=ot(o,c);return M>.999?g:g*M+(ht*h+(li(o*.02+40,c*.02-9,3)-.5)*9)*(1-M)},vt=p?156543.03392*Math.cos(Math.atan(Math.sinh(Math.PI*(1-2*(p.Y0+l/2/p.k)/256))))/p.k:1,ct=p&&p.elev&&p.elev.hi>p.elev.lo?(p.elev.hi-p.elev.lo)/vt:0,xt=ct?Math.max(1,Math.min(2.5,140/ct)):2.5,yt=xt>1.05?"with heights exaggerated "+Math.round(xt*10)/10+"\xD7 so its slopes and benches show":"true to scale";function ne(o,c){let g=Math.floor(o),M=Math.floor(c),b=9,w=9,I=0;for(let O=-1;O<=1;O++)for(let k=-1;k<=1;k++){let D=g+O,F=M+k,Z=D+qe(D,F)-o,W=F+qe(F+71,D+13)-c,q=Z*Z+W*W;q<b?(w=b,b=q,I=qe(D+5,F+3)):q<w&&(w=q)}return[Math.sqrt(b),Math.sqrt(w),I]}let pe=6,pt=(o,c,g)=>{let M=g/pe+o*.025-c*.012+(li(o*.05+11,c*.05,3)-.5)*1.8;return M+.3*Math.sin(M*2.1+1.3)+.12*Math.sin(M*4.7)};function zt(o,c){if(p)return p.elev?p.elev(o,c)/vt*xt:0;let g=.6,M=(rt(o+g,c)-rt(o-g,c))/(2*g),b=(rt(o,c+g)-rt(o,c-g))/(2*g),w=Math.hypot(M,b),I=be(.25,1.1,w),O=w>1e-4?-b/w:1,k=w>1e-4?M/w:0,D=o*O+c*k,F=(o*M+c*b)/(w||1),Z=(Dv(D*.18+Zn(o*.04,c*.04)*2,F*.025,3)-.4)*1.6*I,W=rt(o,c),q=pt(o,c,W),$=Math.floor(q),j=q-$,H=.2+.8*be(.55,.7,qe($+77,31)*.6+Zn(o*.035+$*1.7,c*.035-$*.9)*.7),ut=be(.5,1.25,w)*be(.2,.45,li(D*.07+$*3.7,F*.05+5,3)),Mt=(be(.68,.9,j)-j+.29)*pe*.95*ut*H;return W+Z*(1-.5*ut)+Mt+(li(o*.08+3,c*.08+7,4)-.5)*1.1*(1-.8*ut)+(li(o*.35,c*.35,3)-.5)*.3*(1-.6*ut)}let Jt=p?2:3,Dt=Jt*(e-1)+1,wt=Jt*(n-1)+1,he=Ov(t),on=$c.has(he),Xt=$c.get(he)||{},le=Xt.hGrid||new Float32Array(Dt*wt),Ne=1e9;if(!Xt.hGrid)for(let o=0;o<wt;o++)for(let c=0;c<Dt;c++){let g=zt(c/(Dt-1)*a,o/(wt-1)*l);le[o*Dt+c]=g}for(let o=0;o<le.length;o++)le[o]<Ne&&(Ne=le[o]);Xt.hGrid=le,$c.set(he,Xt);let ue=Ne-7;function Wt(o,c){let g=Math.max(0,Math.min(Dt-1.001,o/a*(Dt-1))),M=Math.max(0,Math.min(wt-1.001,c/l*(wt-1))),b=g|0,w=M|0,I=g-b,O=M-w,k=(D,F)=>le[F*Dt+D];return k(b,w)*(1-I)*(1-O)+k(b+1,w)*I*(1-O)+k(b,w+1)*(1-I)*O+k(b+1,w+1)*I*O}let me=t.emo.length,ln=t.emo.map(o=>/accept/i.test(o[0])?0:/indiff/i.test(o[0])?1:/distrust/i.test(o[0])?2:/aggress/i.test(o[0])?3:4),Ye=ln.indexOf(4),Gn=t.notes.filter(o=>o.e!=null),Ze=t.emo.map((o,c)=>Uv(o[1],c===Ye)),xn=ln.indexOf(1),Rn=[];if(xn>=0&&!p){let o=Gn.filter(b=>b.e===xn),c=o.map((b,w)=>w),g=b=>c[b]===b?b:c[b]=g(c[b]),M=[];for(let b=0;b<o.length;b++)for(let w=b+1;w<o.length;w++)M.push([Math.hypot(o[b].x-o[w].x,o[b].y-o[w].y),b,w]);M.sort((b,w)=>b[0]-w[0]).forEach(([b,w,I])=>{b>95||g(w)===g(I)||(c[g(w)]=g(I),Rn.push([o[w].x,o[w].y,o[I].x,o[I].y]))})}let Un=(o,c)=>{let g=0;return Rn.forEach(([M,b,w,I])=>{let O=w-M,k=I-b,D=Math.max(0,Math.min(1,((o-M)*O+(c-b)*k)/(O*O+k*k||1))),F=(M+D*O-o)**2+(b+D*k-c)**2;g+=2.4*Math.exp(-F/(2*8*8))}),g},z={w:150};z.h=Math.round(z.w*l/a),z.a=new Float32Array(z.w*z.h*(me+3));for(let o=0;o<z.h;o++)for(let c=0;c<z.w;c++){let g=c/(z.w-1)*a,M=o/(z.h-1)*l,b=new Float32Array(me),w=(o*z.w+c)*(me+3);Gn.forEach(j=>{b[j.e]+=Math.exp(-((j.x-g)**2+(j.y-M)**2)/(2*26*26))}),Rn.length&&(b[xn]+=Un(g,M));let I=0,O=0;for(let j=0;j<me;j++){let H=(b[j]*(j===Ye?1.6:1))**2.2;z.a[w+j]=H,O+=H,I+=b[j]}for(let j=0;j<me;j++)z.a[w+j]/=O||1;z.a[w+me]=be(.04,.5,I),z.a[w+me+2]=Rn.length?be(.9,2,Un(g,M)):0;let k=[...b.keys()].sort((j,H)=>b[H]-b[j]),D=k[0],F=k[1],Z=b[D],W=b[F];z.a[w+me+1]=Math.abs(ln[D]-ln[F])<2||ln[D]===1||ln[F]===1||W<.03?0:be(.22,.42,W/(Z+W));let q=-1,$=0;if(Gn.forEach(j=>{let H=Math.exp(-((j.x-g)**2+(j.y-M)**2)/128);H>$&&($=H,q=j.e)}),q>=0){let j=be(.25,.7,$)*(1-z.a[w+q]);if(j>.001){for(let H=0;H<me;H++)z.a[w+H]=z.a[w+H]*(1-j)+(H===q?j:0);z.a[w+me+1]*=1-j,q!==xn&&(z.a[w+me+2]*=1-j),z.a[w+me]=Math.max(z.a[w+me],j)}}{let j=X(g,M);z.a[w+me]*=j,z.a[w+me+1]*=j}}function On(o,c){let g=Math.min(z.w-1.001,o/a*(z.w-1)),M=Math.min(z.h-1.001,c/l*(z.h-1)),b=g|0,w=M|0,I=g-b,O=M-w,k=(Z,W,q)=>z.a[(W*z.w+Z)*(me+3)+q],D=Z=>k(b,w,Z)*(1-I)*(1-O)+k(b+1,w,Z)*I*(1-O)+k(b,w+1,Z)*(1-I)*O+k(b+1,w+1,Z)*I*O,F=[0,0,0];for(let Z=0;Z<me;Z++){let W=D(Z);F=[F[0]+Ze[Z][0]*W,F[1]+Ze[Z][1]*W,F[2]+Ze[Z][2]*W]}return[F,D(me),D(me+1),D(me+2)]}let ie=p?2560:1600,ce=Math.round(ie*l/a),At=t.__into||null,We=At?At.tcv:Xt.tcv||document.createElement("canvas");!At&&!Xt.tcv&&(We.width=ie,We.height=ce);let se=p?null:At?At.ncv:Xt.ncv||document.createElement("canvas");se&&!At&&!Xt.ncv&&(se.width=ie,se.height=ce);let ae=p?null:At?At.mcv:Xt.mcv||document.createElement("canvas");ae&&!At&&!Xt.mcv&&(ae.width=ie,ae.height=ce);let P=Jt,S=Math.floor((Dt-1)/P)+1,it=Math.floor((wt-1)/P)+1,St=Xt.hao||new Float32Array(S*it);if(!p&&!Xt.hao)for(let o=0;o<it;o++)for(let c=0;c<S;c++){let g=Math.min(a,c*P/(Dt-1)*a),M=Math.min(l,o*P/(wt-1)*l),b=Wt(g,M),w=0;for(let I=0;I<8;I++){let O=I*Math.PI/4+.3,k=Math.cos(O),D=Math.sin(O),F=0;for(let Z of[1.5,3,5,8,12,17,24]){let W=g+k*Z,q=M+D*Z;if(W<0||q<0||W>a||q>l)break;F=Math.max(F,(Wt(W,q)-b)/Z)}w+=F/Math.sqrt(1+F*F)}St[o*S+c]=w/8}p||(Xt.hao=St);let gt=(o,c)=>{let g=Math.max(0,Math.min(S-1.001,o/a*(Dt-1)/P)),M=Math.max(0,Math.min(it-1.001,c/l*(wt-1)/P)),b=g|0,w=M|0,I=g-b,O=M-w,k=(D,F)=>St[F*S+D];return k(b,w)*(1-I)*(1-O)+k(b+1,w)*I*(1-O)+k(b,w+1)*(1-I)*O+k(b+1,w+1)*I*O};function Rt(o,c,g){c=c||[[0,0,ie,ce]],g=g||{};let M=We.getContext("2d"),b=g.img||(g.img=M.createImageData(ie,ce)),w=b.data,I=o&&o.data,O=se?g.DT||(g.DT=new Float32Array(ie*ce)):null,k=se?g.RW||(g.RW=new Uint8Array(ie*ce)):null,D=[98,108,62],F=[140,134,86],Z=[124,96,66],W=[86,68,50],q=[122,118,112],$=[168,160,148],j=Qt=>.3*Qt[0]+.59*Qt[1]+.11*Qt[2],H=[184,170,150],ut=[176,144,126],Mt=[150,146,140],Bt=[158,156,108],_t=[104,96,88],Yt=[150,138,94],Ot=[100,112,64],te=[66,80,50],ge=[142,98,70],Ue=[100,74,56],Re=[170,156,138];for(let Qt of c)for(let ke=Qt[1];ke<Qt[3];ke++)for(let Ve=Qt[0];Ve<Qt[2];Ve++){let de=Ve/(ie-1)*a,Me=ke/(ce-1)*l,rn=a/ie*1.5,Ki=Wt(de,Me),As=(Wt(de+rn,Me)-Wt(de-rn,Me))/(2*rn),Ce=(Wt(de,Me+rn)-Wt(de,Me-rn))/(2*rn),fn=Math.hypot(As,Ce),jn=Wt(de+3*rn,Me)+Wt(de-3*rn,Me)+Wt(de,Me+3*rn)+Wt(de,Me-3*rn)-4*Ki,Bi=li(de*.08,Me*.08,4),vh=Zn(de*1.7,Me*1.7),Ho=qe(Ve,ke),Na=li(de*.05+9,Me*.05,4),Da=be(.55,1.15,fn+(Bi-.5)*.5),Ua=p?1:X(de,Me),ui=Da*Ua,ir=Math.min(1,be(.25,.55,fn+(Bi-.5)*.6)*(1-ui)+Da*(1-Ua)*.85),[Mh,ym,Ir,wd]=On(de,Me);p&&(Ir=0);let Rs,Go,Oa,Td=0,Vo=0;if(p)Rs=gn(D,F,be(.35,.75,Na)),Go=gn(Z,W,be(-.2,-.9,Ki/h)*.8),Oa=gn(q,$,vh*.7).map(cn=>cn*(.92+.08*Zn(de*.6,Me*.6)));else{let cn=Math.max(ui,Ir),Cs=Math.min(1,ir+be(-.4,-1,Ki/h)*.5*(1-ui));if(Oa=Go=Rs=[0,0,0],cn>.003){let Ps=fn>1e-4?-Ce/fn:1,ji=fn>1e-4?As/fn:0,di=de*Ps+Me*ji,Nr=(de*As+Me*Ce)/(fn||1),Dr=pt(de,Me,rt(de,Me)),sr=Dr*3,fi=Math.floor(Dr),Ad=sr-Math.floor(sr),Rd=qe(fi+300,17),bm=be(.45,.6,Dr-fi)*(1-be(.9,.97,Dr-fi)),Em=Rd<.42?gn(H,Mt,qe(fi+9,4)*.5):Rd<.75?gn(ut,H,qe(fi+2,8)*.6):gn(Mt,ut,qe(fi+5,1)*.4),Cd=be(.78,.98,Ad),Pd=1-be(0,.07,Ad),[wm,Tm]=ne(di*.42+sr*.35,sr*.9+di*.05),bh=1-be(.015,.09,Tm-wm),Id=(1-be(0,.06,Math.abs(Math.sin(di*.55+(Zn(de*.2,Me*.2)-.5)*4))))*be(.55,.75,qe(fi+40,2)),Am=be(.62,.72,li(de*.22+40,Me*.22,3))*(1-bh)*.4,Rm=be(.62,.82,Zn(di*1.1,Nr*.07+fi*.3))*.3,Ld=li(de*2.2,Me*2.2,3)-.5;Oa=gn(gn(Em,Bt,Am),_t,Math.max(Rm,bh*.2,Id*.15,Cd*.2,bm*.22)).map(Cm=>Cm*(1+Ld*.1)*(1+Pd*.04)),Td=(-.32*Cd+.08*Pd-.45*bh-.25*Id+.36*Ld)*.3}if(Cs>.003&&ui<.997){let[Ps,,ji]=ne(de*1.6,Me*1.6),di=be(.3,.16,Ps)*be(.62,.75,ji);Go=gn(gn(ge,Ue,be(-.2,-.9,Ki/h)*.8+(Zn(de*.3,Me*.3)-.5)*.5),Re.map(Nr=>Nr*(.8+.25*ji)),di*.55),Vo+=.1*di*Cs}if(Cs<.997&&ui<.997){let Ps=Zn(de*6.5,Me*6.5)*.65+Zn(de*13.1,Me*13.1)*.35,ji=li(de*.6+7,Me*.6-3,2);Rs=gn(gn(Ot,Yt,be(.3,.7,Na)),te,be(.55,.85,ji)*.3).map(fi=>fi*(.94+.12*Ps)),Vo+=(.06*(Ps-.5)+.08*(ji-.5))*(1-Cs);let di=Zn(de*22+Zn(de*3,Me*3)*2,Me*5.5)-.5,Nr=be(.62,.74,li(de*.18-13,Me*.18+5,3))*(1-be(.4,.75,Na)),Dr=be(.5,.72,li(de*.035+21,Me*.035-4,3)),sr=be(.55,.8,qe(Ve*3+1,ke*7+2));Rs=gn(Rs.map(fi=>fi*(1+di*.14)),gn(ge,Re,.35+sr*.35),Nr*.7),Rs=gn(Rs,[92,78,58],Dr*.35*(.6+.4*Zn(de*2.5,Me*2.5))),Vo+=(di*.05+sr*Nr*.08)*(1-Cs)}}let Sh=(ke*ie+Ve)*4,Pn=I?[I[Sh],I[Sh+1],I[Sh+2]]:gn(gn(Rs,Go,ir+be(-.4,-1,Ki/h)*.5*(1-ui)),Oa,ui),vm=I?1:p?.93+.14*Ho:.96+.08*Ho;Pn=Pn.map(cn=>cn*vm);let Lr=Math.max(-.28,Math.min(.18,-jn*(p?.5:.11)));if(!p){Lr=Math.max(-.42,Lr*.7-gt(de,Me)*.5);let cn=Wt(de+rn,Me)+Wt(de-rn,Me)+Wt(de,Me+rn)+Wt(de,Me-rn)-4*Ki;Lr+=Math.min(.1,Math.max(0,-cn-.02)*.6)*be(.15,.5,fn)}if(Pn=Pn.map(cn=>cn*(1+Lr)),p){let cn=(Wt(de+rn,Me)-Wt(de-rn,Me))/(2*rn),Cs=(Wt(de,Me+rn)-Wt(de,Me-rn))/(2*rn),Ps=Math.hypot(cn,Cs,1),ji=((cn+Cs)*.7071+1)*.7071/Ps/.7071-1;Pn=Pn.map(di=>Math.min(255,di*(1+Math.max(-.45,Math.min(.3,ji*.9)))))}Ir>.01&&(Pn=gn(Pn,Oa.map(cn=>cn*(1+Lr)),Ir*.85));let Mm=j(Pn),Sm=j(Mh)||1;Pn=gn(Pn,p?Mh:Mh.map(cn=>Math.min(255,cn*Mm/Sm*1.05)),(p?t.plain?0:.42:u)*ym*(1-Ir)),wd>.01&&!(p&&t.plain)&&(Pn=gn(Pn,Ze[xn].map(cn=>cn*(.9+.1*(1+Lr))),.8*wd));let Wo=(ke*ie+Ve)*4;if(w[Wo]=Pn[0],w[Wo+1]=Pn[1],w[Wo+2]=Pn[2],w[Wo+3]=255,O){let cn=Math.max(ui,Ir);O[ke*ie+Ve]=Vo*(1-cn)+Td*cn,k[ke*ie+Ve]=cn*255}}if(c.forEach(Qt=>M.putImageData(b,0,0,Qt[0],Qt[1],Qt[2]-Qt[0],Qt[3]-Qt[1])),O){let Qt=se.getContext("2d"),ke=g.ni||(g.ni=Qt.createImageData(ie,ce)),Ve=ke.data,de=.5/(a/ie),Me=c.map(Ce=>[Ce[0]?Ce[0]+1:0,Ce[1]?Ce[1]+1:0,Ce[2]<ie?Ce[2]-1:ie,Ce[3]<ce?Ce[3]-1:ce]);for(let Ce of Me)for(let fn=Ce[1];fn<Ce[3];fn++)for(let jn=Ce[0];jn<Ce[2];jn++){let Bi=O[fn*ie+Math.max(0,jn-1)],vh=O[fn*ie+Math.min(ie-1,jn+1)],Ho=O[Math.max(0,fn-1)*ie+jn],Na=O[Math.min(ce-1,fn+1)*ie+jn],Da=-(vh-Bi)/2*de,Ua=(Na-Ho)/2*de,ui=Math.hypot(Da,Ua,1),ir=(fn*ie+jn)*4;Ve[ir]=(Da/ui*.5+.5)*255,Ve[ir+1]=(Ua/ui*.5+.5)*255,Ve[ir+2]=(1/ui*.5+.5)*255,Ve[ir+3]=255}Me.forEach(Ce=>Qt.putImageData(ke,0,0,Ce[0],Ce[1],Ce[2]-Ce[0],Ce[3]-Ce[1]));let rn=ae.getContext("2d"),Ki=g.mi||(g.mi=rn.createImageData(ie,ce)),As=Ki.data;for(let Ce of c)for(let fn=Ce[1];fn<Ce[3];fn++)for(let jn=Ce[0];jn<Ce[2];jn++){let Bi=fn*ie+jn;As[4*Bi]=As[4*Bi+1]=As[4*Bi+2]=k[Bi],As[4*Bi+3]=255}c.forEach(Ce=>rn.putImageData(Ki,0,0,Ce[0],Ce[1],Ce[2]-Ce[0],Ce[3]-Ce[1]))}}function Ut(o){let c=!o||!o.hGrid||o.hGrid.length!==le.length||!o.EF,g=new Float32Array((Dt+1)*(wt+1)),M=me+3,b=z.w,w=z.h,I=!c&&o.EF.a&&o.EF.a.length===z.a.length;if(!c)for(let q=0;q<wt;q++)for(let $=0;$<Dt;$++){let j=q*Dt+$,H=Math.abs(le[j]-o.hGrid[j])>.12?1:0;if(!H)if(!I)H=1;else{let ut=(Math.round(q/(wt-1)*(w-1))*b+Math.round($/(Dt-1)*(b-1)))*M;for(let Mt=0;Mt<M;Mt++)if(Math.abs(z.a[ut+Mt]-o.EF.a[ut+Mt])>.02){H=1;break}}g[(q+1)*(Dt+1)+$+1]=H+g[q*(Dt+1)+$+1]+g[(q+1)*(Dt+1)+$]-g[q*(Dt+1)+$]}let O=(q,$,j,H)=>g[(H+1)*(Dt+1)+j+1]-g[$*(Dt+1)+j+1]-g[(H+1)*(Dt+1)+q]+g[$*(Dt+1)+q],k=48,D=26,F=[],Z=q=>Math.max(0,Math.min(Dt-1,Math.floor(q/a*(Dt-1)))),W=q=>Math.max(0,Math.min(wt-1,Math.floor(q/l*(wt-1))));for(let q=0;q<ce;q+=k)for(let $=0;$<ie;$+=k){let j=$/(ie-1)*a-D,H=Math.min(ie,$+k)/(ie-1)*a+D,ut=q/(ce-1)*l-D,Mt=Math.min(ce,q+k)/(ce-1)*l+D;if(!c&&O(Z(j),W(ut),Math.min(Dt-1,Z(H)+1),Math.min(wt-1,W(Mt)+1))<=0)continue;let Bt=[Math.max(0,$-2),Math.max(0,q-2),Math.min(ie,$+k+2),Math.min(ce,q+k+2)];Bt.k=$+","+q,Bt.x=($+k/2)/(ie-1)*a,Bt.y=(q+k/2)/(ce-1)*l,F.push(Bt)}return F}let dt=null,ft={};if(At?dt=Ut(t.__prev):Xt.tcv||Rt(null),At||(Xt.tcv=We,se&&(Xt.ncv=se,Xt.mcv=ae)),t.__ground)return on||$c.delete(he),{hGrid:le,tcv:We,ncv:se,mcv:ae,EF:z,tiles:dt||[],paintTiles:o=>Rt(null,o,ft)};function It(){if(!p)return;if(Xt.placed){T.style.display="";return}let o=a/p.k,c=Math.max(1,Math.min(18,Math.round(Math.log2(ie*1.3/o)))),g,M,b,w,I=()=>{let W=2**c;g=Math.floor(p.X0*W/256),M=Math.floor((p.X0+o)*W/256),b=Math.floor(p.Y0*W/256),w=Math.floor((p.Y0+l/p.k)*W/256)};for(I();(M-g+1)*(w-b+1)>64&&c>1;)c--,I();let O=2**c,k=ie/(o*O),D=ce/(l/p.k*O),F=(W,q)=>new Promise($=>{let j=document.createElement("canvas");j.width=ie,j.height=ce;let H=j.getContext("2d");q&&(H.fillStyle="#c9c4b8",H.fillRect(0,0,ie,ce));let ut=(M-g+1)*(w-b+1),Mt=0,Bt=()=>{--ut===0&&$(Mt?j:null)};setTimeout(()=>{ut=1,Bt()},2e4);for(let _t=g;_t<=M;_t++)for(let Yt=b;Yt<=w;Yt++){let Ot=new Image;Ot.crossOrigin="anonymous",Ot.onload=()=>{try{H.drawImage(Ot,(_t*256-p.X0*O)*k,(Yt*256-p.Y0*O)*D,256*k+1,256*D+1),Mt++}catch{}Bt()},Ot.onerror=Bt,Ot.src=W.replace("{z}",c).replace("{y}",Yt).replace("{x}",_t)}}),Z="https://server.arcgisonline.com/ArcGIS/rest/services/";Promise.all([F(Z+"World_Imagery/MapServer/tile/{z}/{y}/{x}",1),F(Z+"Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}"),F(Z+"Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}")]).then(([W,q,$])=>{if(!Rr)return;let j=null;try{j=W&&W.getContext("2d").getImageData(0,0,ie,ce)}catch{j=null}j&&Rt(j);let H=We.getContext("2d");(t.plain?[]:[q,$]).forEach(ut=>{if(ut)try{H.drawImage(ut,0,0)}catch{}}),(t.plain?[]:p.areas||[]).forEach(ut=>{if(!ut.pts||ut.pts.length<3)return;H.beginPath(),ut.pts.forEach((Bt,_t)=>H[_t?"lineTo":"moveTo"](Bt[0]/a*ie,Bt[1]/l*ce)),H.closePath();let Mt=ut.e==null?[255,255,255]:Ze[ut.e];H.fillStyle=`rgba(${Mt.map(Bt=>Bt|0).join(",")},0.5)`,H.fill(),H.lineJoin="round",H.lineWidth=10,H.strokeStyle="rgba(255,255,255,0.9)",H.stroke(),H.lineWidth=5,H.strokeStyle=`rgb(${Mt.map(Bt=>Bt*.7|0).join(",")})`,H.stroke()}),j&&(Xt.placed=1,T.style.display=""),Je.needsUpdate=!0,Ie=!0})}let U=new Xc({antialias:!0,preserveDrawingBuffer:!0});U.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),U.shadowMap.enabled=!0,U.shadowMap.type=p?hr:ec,U.outputColorSpace=an,U.toneMapping=xo,U.toneMappingExposure=1.3,d.insertBefore(U.domElement,y),_.remove();let et=new ia;et.background=new xe("#ffffff");let Q=new Bn(30,1.6,1,5e3),mt=new Jc(Q,U.domElement);mt.enableDamping=!0,mt.maxPolarAngle=Math.PI*.47,mt.minDistance=120,mt.maxDistance=1400,et.add(p?new aa(16777215,10130308,1):new aa(14871541,9403494,.85));let bt=new oa(p?16774890:16773340,3.3);p?bt.position.set(-260,260,-160):bt.position.set(-290,215,-175),bt.castShadow=!0,bt.shadow.mapSize.set(p?2048:4096,p?2048:4096),bt.shadow.bias=-6e-4,bt.shadow.normalBias=.6,Object.assign(bt.shadow.camera,{left:-260,right:260,top:200,bottom:-200,near:10,far:900}),et.add(bt);let Pt=new oa(16777215,.9);if(Pt.position.set(120,90,400),et.add(Pt),!p){let o=new ia,c=new us(10,32,16),g=new _i({side:An,vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec3 d; void main(){ float y = normalize(d).y; vec3 c = y > 0.0 ? mix(vec3(0.95, 0.93, 0.88), vec3(0.55, 0.68, 0.88), pow(y, 0.6)) : mix(vec3(0.62, 0.52, 0.42), vec3(0.32, 0.27, 0.22), -y); gl_FragColor = vec4(c * 1.4, 1.0); }"});o.add(new re(c,g));let M=new ga(U);et.environment=M.fromScene(o,.02).texture,et.environmentIntensity=.3,M.dispose()}let ee={n:{value:1e5},f:{value:2e5}},ye=!1,Et=()=>{if(!p&&ye)ee.n.value=1e5,ee.f.value=2e5;else if(!p){let o=Q.position.distanceTo(mt.target);ee.n.value=o*.9,ee.f.value=o*1.5}U.render(et,Q)},Tt=o=>o-a/2,kt=o=>o-l/2,Ct=new hs(a,l,Dt-1,wt-1);Ct.rotateX(-Math.PI/2);let De=Ct.attributes.position;for(let o=0;o<Dt*wt;o++)De.setY(o,le[o]);Ct.computeVertexNormals();let Je=new ri(We);Je.colorSpace=an,Je.anisotropy=8;let Qe=new He({map:Je,roughness:.95});if(se){let o=new ri(se);o.anisotropy=8,Qe.normalMap=o,Qe.normalScale.set(1,1)}if(ae){let o=new ri(ae);Qe.userData.mt=o,Qe.onBeforeCompile=c=>{c.uniforms.rockMask={value:o},c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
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
{ float hz = clamp((length(vViewPosition) - hazeN) / max(1.0, hazeF - hazeN), 0.0, 1.0); gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.86, 0.89, 0.93), hz * 0.2); }`).replace("uniform sampler2D rockMask;","uniform sampler2D rockMask; uniform float hazeN; uniform float hazeF;"),c.uniforms.hazeN=ee.n,c.uniforms.hazeF=ee.f}}let ms=new re(Ct,Qe);ms.castShadow=ms.receiveShadow=!0,ms.userData.fix=1,et.add(ms);let Jn=null;if(m){let o=f.ref,c=document.createElement("canvas");c.width=o?o.width:1600,c.height=o?o.height:Math.round(1600*l/a);let g=c.getContext("2d");if(o)try{g.drawImage(o,0,0)}catch{}try{let w=g.getImageData(0,0,c.width,c.height).data,I=new Uint8Array(c.width*c.height),O=0;for(let k=0;k<I.length;k++)I[k]=w[4*k+3],I[k]>60&&(O=1);O&&(Jn={A:I,w:c.width,h:c.height})}catch{}(f.areas||[]).forEach(w=>{if(!w.pts||w.pts.length<3)return;let I=c.width/a,O=c.height/l;g.beginPath(),w.pts.forEach((D,F)=>g[F?"lineTo":"moveTo"](D[0]*I,D[1]*O)),g.closePath();let k=w.e==null?[255,255,255]:Ze[w.e];g.lineJoin="round",g.lineWidth=6,g.strokeStyle="rgba(255,255,255,0.9)",g.stroke(),g.lineWidth=3,g.strokeStyle=`rgb(${k.map(D=>D*.7|0).join(",")})`,g.setLineDash([10,6]),g.stroke(),g.setLineDash([])});let M=new ri(c);M.colorSpace=an,M.anisotropy=8;let b=new re(Ct,new He({map:M,transparent:!0,roughness:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));b.renderOrder=1,b.receiveShadow=!0,et.add(b),T.textContent="Roads and place names \xA9 Esri, HERE, Garmin, \xA9 OpenStreetMap contributors, and the GIS User Community \xB7 Powered by Esri",o&&(T.style.display="")}let Ys=(o,c)=>{if(!Jn)return 0;let g=Math.max(0,Math.min(Jn.w-1,Math.round(o/a*(Jn.w-1)))),M=Math.max(0,Math.min(Jn.h-1,Math.round(c/l*(Jn.h-1))));return Jn.A[M*Jn.w+g]/255};if(!p){let o=[],c=[],M=[];(t.routes||[]).forEach(I=>I.pts.forEach((O,k)=>{k%3===0&&M.push(O)}));for(let I=3;I<l-3;I+=2)for(let O=3;O<a-3;O+=2){let k=O+(qe(O*7|0,I*13|0)-.5)*2,D=I+(qe(I*11|0,O*5|0)-.5)*2,[,F,Z,W]=On(k,D);if(Z>.03||W>.03||Jn&&Math.max(Ys(k,D),Ys(k+1.5,D),Ys(k-1.5,D),Ys(k,D+1.5),Ys(k,D-1.5))>.2)continue;let q=1e9;for(let _t of t.notes||[]){let Yt=Math.hypot(_t.x-k,_t.y-D);Yt<q&&(q=Yt)}let $=0;if(F>.34||Math.hypot(k-t.GOAL.x,D-t.GOAL.y)<24||Math.hypot(k-t.START.x,D-t.START.y)<12||M.some(_t=>Math.hypot(_t[0]-k,_t[1]-D)<7))continue;let j=.8;if(Math.hypot(Wt(k+j,D)-Wt(k-j,D),Wt(k,D+j)-Wt(k,D-j))/(2*j)>.55)continue;let ut=li(k*.035+21,D*.035-4,3),Mt=qe(k*31|0,D*17|0),Bt=Math.max(1-be(.04,.34,F),$);Mt<Math.min(.95,be(.28,.58,ut)*1.05+.12)*Bt?o.push([k,D,.75+.5*qe(D*3|0,k*9|0),qe(k|0,D*29|0)]):Mt>1-(.08+be(.3,.6,ut)*.16)*Bt?o.push([k,D,.4+.25*qe(k*5|0,D*3|0),qe(D*7|0,k|0)]):Mt>1-.85*Bt*(1-.6*be(.55,.75,ut))&&c.push([k,D,1.5+.9*qe(k*3|0,D*19|0),qe(D*23|0,k*3|0)])}let b=new yn,w=(I,O,k)=>{O.forEach((D,F)=>{k(D),b.updateMatrix(),I.setMatrixAt(F,b.matrix)}),I.instanceMatrix.needsUpdate=!0,I.castShadow=!0,I.receiveShadow=!0,et.add(I)};if(o.length){let I=new ra(1.35,4.6,7);I.translate(0,3.9,0);let O=new ra(1.05,3.2,6);O.rotateY(.5),O.translate(.12,5.8,-.08);let k=new gi(.16,.24,2.2,5);k.translate(0,1.1,0);let D=new He({color:16777215,roughness:.85,flatShading:!0,emissive:1054475,emissiveIntensity:.35}),F=new He({color:5916214,roughness:.95}),Z=new Bs(I,D,o.length),W=new Bs(O,D,o.length),q=new Bs(k,F,o.length),$=new xe,j=H=>{b.position.set(Tt(H[0]),Wt(H[0],H[1])-.2,kt(H[1])),b.rotation.set((H[3]-.5)*.08,H[3]*6.28,(H[2]-1)*.1),b.scale.set(H[2]*(.9+.2*H[3]),H[2],H[2]*(.9+.2*H[3]))};w(Z,o,j),w(W,o,j),w(q,o,j),o.forEach((H,ut)=>{$.setRGB(.2+.05*H[3],.28+.06*H[3],.17+.04*H[3],an),Z.setColorAt(ut,$),$.setRGB(.24+.05*H[3],.33+.06*H[3],.2+.04*H[3],an),W.setColorAt(ut,$)})}if(c.length){let I=[];for(let Z=0;Z<14;Z++){let W=Z/14*6.28+qe(Z,3)*.6,q=.25+.35*qe(Z,7),$=1.1+.9*qe(Z,11),j=.09,H=Math.cos(W)*.18,ut=Math.sin(W)*.18,Mt=H+Math.cos(W)*q,Bt=ut+Math.sin(W)*q,_t=-Math.sin(W)*j,Yt=Math.cos(W)*j;I.push(H-_t,0,ut-Yt,H+_t,0,ut+Yt,Mt,$,Bt)}let k=new Tn;k.setAttribute("position",new Ge(I,3)),k.computeVertexNormals();let D=new Bs(k,new He({color:16777215,roughness:1,side:Hn}),c.length),F=new xe;w(D,c,Z=>{b.position.set(Tt(Z[0]),Wt(Z[0],Z[1])-.05,kt(Z[1])),b.rotation.set(0,Z[3]*6.28,0),b.scale.set(Z[2],Z[2]*(.9+.4*Z[3]),Z[2])}),c.forEach((Z,W)=>{let q=Z[3];F.setRGB(.6-.2*q,.55-.08*q,.3-.06*q,an),D.setColorAt(W,F)}),D.castShadow=!1}}function _a(o){let c=new Tn,g=[],M=[];o.forEach(b=>{g.push(Tt(b[0]),Wt(b[0],b[1]),kt(b[1]),Tt(b[0]),ue,kt(b[1]))});for(let b=0;b<o.length-1;b++){let w=2*b;M.push(w,w+1,w+2,w+2,w+1,w+3)}return c.setAttribute("position",new Ge(g,3)),c.setIndex(M),c.computeVertexNormals(),c}let Co=new He({color:1907738,roughness:1,side:Hn}),Ii=200,Li={s:[],n:[],w:[],e:[]};for(let o=0;o<=Ii;o++){let c=o/Ii;Li.s.push([c*a,l]),Li.n.push([a-c*a,0]),Li.w.push([0,c*l]),Li.e.push([a,l-c*l])}Object.values(Li).forEach(o=>{let c=new re(_a(o),Co);c.receiveShadow=!0,c.userData.wall=o,et.add(c)});{let o=1e9;Li.s.forEach(g=>{o=Math.min(o,Wt(g[0],g[1]))});let c=o-ue;if(c>1.5){let g=document.createElement("canvas");g.width=2048,g.height=96;let M=g.getContext("2d");M.fillStyle="#d8d4cc",M.textAlign="center",M.textBaseline="middle",M.font="600 52px Helvetica, Arial, sans-serif";let b="The Bear Canyon Method by Operational Coherence";"letterSpacing"in M&&(M.letterSpacing="4px"),M.fillText(b,1024,50);let w=Math.min(2040,M.measureText(b).width+40),I=Math.min(c*.42,9),O=I*g.width/g.height*.98,k=new ri(g);k.colorSpace=an,k.anisotropy=8;let D=new re(new hs(Math.min(O,a*.9),I),new Nn({map:k,transparent:!0,opacity:.85,depthWrite:!1}));O>a*.9&&(D.scale.y=a*.9/O),D.userData.fix=1,D.position.set(0,ue+c*.5,l/2+.25),I>=4&&et.add(D)}if(!(c>1.5)||Math.min(c*.42,9)<4){let g=document.createElement("canvas");g.width=2048,g.height=96;let M=g.getContext("2d");M.fillStyle="#55524c",M.textAlign="center",M.textBaseline="middle",M.font="600 52px Helvetica, Arial, sans-serif","letterSpacing"in M&&(M.letterSpacing="4px"),M.fillText("The Bear Canyon Method by Operational Coherence",1024,50);let b=new ri(g);b.colorSpace=an,b.anisotropy=8;let w=7,I=Math.min(w*g.width/g.height*.98,a*.9),O=new Nn({map:b,transparent:!0,opacity:.85,depthWrite:!1}),k=new re(new hs(I,w*I/(w*g.width/g.height*.98)),O);k.rotation.x=-Math.PI/2,k.userData.fix=1,k.position.set(0,ue+.05,l/2+8),et.add(k)}}let gs=new re(new Ai(a+30,4,l+30),new He({color:15658732,roughness:.9}));gs.position.y=ue-2,gs.receiveShadow=!0,gs.userData.fix=1,et.add(gs);let ya=t.notes.map(o=>[o.x,o.y]).concat([[t.GOAL.x,t.GOAL.y],[t.START.x,t.START.y]]),gr=[0,Math.PI,.35,Math.PI-.35,-.35,Math.PI+.35,.8,Math.PI-.8,-.8,Math.PI+.8,Math.PI/2,-Math.PI/2];function va(o,c){let M=(w,I)=>w>=3&&w<=a-3&&I>=3&&I<=l-3&&ya.every(O=>Math.hypot(O[0]-w,O[1]-I)>=15),b=[o,c];if(!M(o,c))t:for(let w=4;w<=40;w+=4)for(let I of gr){let O=o+Math.cos(I)*w,k=c+Math.sin(I)*w;if(M(O,k)){b=[O,k];break t}}return ya.push(b),b}let Ma=(t.qpos||[]).map(o=>{if(!o)return o;let c=va(o.x,o.y);return Object.assign({},o,{x:c[0],y:c[1]})}),Vn=(t.read||[]).map(o=>o.at?va(o.at[0],o.at[1]):o.at),qi=[],ci=new He({color:1118481,roughness:.6});function bn(o,c,g,M,b,w,I,O,k){let D=document.createElement("div");D.className="lb "+c+(k?" hit":""),D.textContent=o,y.appendChild(D);let F={el:D,v:new G(Tt(g),Wt(g,M)+b,kt(M)),pri:w,ax:I||0,ay:O||0,info:k};return qi.push(F),k&&(D.addEventListener("mouseenter",Z=>{Kt||ve(F,Z)}),D.addEventListener("mouseleave",()=>{Kt||Vt()}),D.addEventListener("click",Z=>{Z.stopPropagation(),Kt=Kt===F?null:F,Kt?ve(F,Z):Vt()})),F}let xr=[],jc=new sa({color:2236962,transparent:!0,opacity:.55}),$n=t.clusters||null,_r={},E=[];$n&&$n.list.forEach((o,c)=>o.ks.forEach(g=>{_r[g]=c}));let Y={},at=[];$n&&(t.read||[]).forEach((o,c)=>((o.text||"")+" "+(o.title||"")+" "+(o.cap||"")).replace(new RegExp("\\b"+(t.np||"N")+"(\\d+)\\b","g"),(g,M)=>((Y[+M]=Y[+M]||{})[c]=1,g)));function nt(o){at.forEach(c=>{c.hid=!(o!=null&&c.rds[o]),c.hid&&(c.el.style.display="none")}),Ie=!0}let st=!!t.card;t.notes.forEach(o=>{if(st)return;let c=Wt(o.x,o.y);if($n){let O=_r[o.k],k=O!=null,D=o.e==null?16777215:new xe(`rgb(${t.emo[o.e][1].join(",")})`),F=new He({color:D,roughness:.5,transparent:!0,opacity:k?1:.5}),Z=new re(new us(k?2.4:1.5,14,10),F);Z.position.set(Tt(o.x),c+(k?7:4.5),kt(o.y)),k&&(Z.castShadow=!0),et.add(Z);let W=new Nn({color:16777215,side:An,transparent:!0,opacity:k?1:.5}),q=new re(new us(k?3.1:1.9,14,10),W);q.position.copy(Z.position),et.add(q);let $=null;k&&($=new re(new gi(.3,.3,7,6),ci),$.position.set(Tt(o.x),c+3.5,kt(o.y)),et.add($)),E.push({ci:k?O:-1,m:F,rm:W,st:$,base:k?1:.5});let j={el:document.createElement("div")};Y[o.k]&&(j=bn((t.np||"N")+o.k,"nl",o.x,o.y,k?7:4.5,1,6,-8,{head:(t.np||"N")+o.k+" \xB7 "+(o.e==null?"no emotion marked":t.emo[o.e][0].toUpperCase())+(o.q?" \xB7 Q."+o.q:""),body:o.t||""}),j.head=Z.position,j.isN=1,j.rds=Y[o.k],j.hid=!0,j.el.style.display="none",at.push(j)),xr.push({q:o.q,st:q,hd:Z,lo:j,sp:null}),$&&xr.push({q:o.q,st:$,hd:Z,lo:{el:document.createElement("div")},sp:null});return}let g=new re(new gi(.4,.4,10,6),ci);g.position.set(Tt(o.x),c+5,kt(o.y)),g.castShadow=!0,et.add(g);let M=!String(o.t||"").trim(),b=new re(new us(M?2.2:2.8,18,12),new He({color:o.e==null?16777215:new xe(`rgb(${t.emo[o.e][1].join(",")})`),roughness:.5}));b.position.set(Tt(o.x),c+11,kt(o.y)),b.castShadow=!0,et.add(b);let w=M?bn("","nl nw",o.x,o.y,11,0,6,-8,{head:(t.np||"N")+o.k+" \xB7 "+(o.e==null?"no emotion marked":t.emo[o.e][0].toUpperCase())+(o.q?" \xB7 Q."+o.q:""),body:"No words on this note."}):bn((t.np||"N")+o.k,"nl",o.x,o.y,11,1,6,-8,{head:(t.np||"N")+o.k+" \xB7 "+(o.e==null?"no emotion marked":t.emo[o.e][0].toUpperCase())+(o.q?" \xB7 Q."+o.q:""),body:o.t||""});M&&(w.hid=!0);let I=null;if(t.spokes&&o.q){let O=Ma.find(k=>k&&k.q===o.q);if(O){let k=[];for(let D=0;D<=24;D++){let F=D/24,Z=O.x+(o.x-O.x)*F,W=O.y+(o.y-O.y)*F;k.push(new G(Tt(Z),Wt(Z,W)+1.4,kt(W)))}I=new so(new Tn().setFromPoints(k),jc),et.add(I)}}w.head=b.position,w.isN=1,xr.push({q:o.q,st:g,hd:b,lo:w,sp:I})});let Lt=[];Ma.forEach(o=>{if(!o||st)return;let c=Wt(o.x,o.y),g=new re(new gi(.55,.55,18,6),ci);g.position.set(Tt(o.x),c+9,kt(o.y)),g.castShadow=!0,et.add(g);let M=new re(new Ai(7,4.2,.6),ci);M.position.set(Tt(o.x)+3.2,c+16.4,kt(o.y)),M.castShadow=!0,et.add(M),Lt.push(g,M),bn("Q."+o.q,"ql",o.x,o.y,16.4,2,-4,-10,{head:"Q."+o.q+(o.title?" \xB7 "+o.title:""),body:o.ans||"No answer written yet.",sm:o.n?"Placed at the middle of its "+o.n+" note"+(o.n>1?"s":"")+".":"No notes yet; placed on the line between present and goal."})});{let o=t.START,c=Wt(o.x,o.y),g=new re(new gi(.6,.6,22,6),ci);g.position.set(Tt(o.x),c+11,kt(o.y)),g.castShadow=!0,et.add(g);let M=new re(new Ai(.5,7,11),new He({color:3054405,roughness:.55}));M.position.set(Tt(o.x),c+18.5,kt(o.y)+5.5),M.castShadow=!0,et.add(M),bn("START","pl",o.x,o.y,24,3,-30,-24,f?{head:"START",body:"The note farthest from the goal. The ways run from here to the goal."}:{head:"START",body:"Where things stand now. The landscape runs from here toward the goal."})}let $t=(o,c,g)=>{let M=[];for(let b=0;b<=64;b++){let w=b/64*Math.PI*2,I=o+Math.cos(w)*g,O=c+Math.sin(w)*g;M.push(new G(Tt(I),Wt(I,O)+.5,kt(O)))}return M},Nt=[];[22,14,6].forEach(o=>{let c=$t(t.GOAL.x,t.GOAL.y,o);for(let g=0;g<64;g+=o>10?2:4)Nt.push(c[g])}),[22,14,6].forEach(o=>{let c=new ai($t(t.GOAL.x,t.GOAL.y,o),!0);et.add(new re(new Gi(c,80,1,6,!0),new He({color:16777215}))),et.add(new re(new Gi(c,80,.5,6,!0),ci))});{let o=t.GOAL,c=Wt(o.x,o.y),g=new re(new gi(.6,.6,16,6),ci);g.position.set(Tt(o.x),c+8,kt(o.y)),et.add(g),g.scale.y=1.5,g.position.y=c+12;let M=document.createElement("canvas");M.width=96,M.height=64;{let I=M.getContext("2d");for(let O=0;O<6;O++)for(let k=0;k<4;k++)I.fillStyle=(O+k)%2?"#111111":"#ffffff",I.fillRect(O*16,k*16,16,16)}let b=new ri(M);b.colorSpace=an,b.magFilter=mn;let w=new re(new Ai(.5,8,12),new He({map:b,roughness:.6}));w.position.set(Tt(o.x),c+20,kt(o.y)+6),w.castShadow=!0,et.add(w),bn("GOAL","pl",o.x,o.y,25,3,-22,-22,{head:"GOAL",body:t.goalText||"No goal written yet."})}if(!f){let o=-1e9;for(let w=0;w<=60;w++)o=Math.max(o,Wt(0,w/60*20));let c=bn("\u2191 HELP","side",0,2,0,4,-104,-10);c.rt=1,c.v.set(Tt(-6),o+4,kt(2));let g=bn("\u2193 HINDER","side hd",0,l-2,0,4,-128,-10);g.rt=1,g.v.set(Tt(-6),(Wt(0,l-2)+ue)/2,kt(l)),bn("\u2190 PRESENT","side ax",0,l,0,4,0,10).v.set(Tt(0),ue,kt(l)+4);let b=bn("FUTURE \u2192","side ax",a,l,0,4,-120,10);b.rt=1,b.v.set(Tt(a),ue,kt(l)+4)}let Ft=(t.read||[]).map((o,c)=>{let g=bn(String(c+1),"rdm",Vn[c][0],Vn[c][1],21,5,-11,-11,{head:c+1+" \xB7 "+(o.title||""),body:o.text||"",rd:c}),M=Wt(Vn[c][0],Vn[c][1]),b=new re(new gi(.35,.35,20,6),ci);b.position.set(Tt(Vn[c][0]),M+10,kt(Vn[c][1])),b.castShadow=!0,et.add(b);let w=new re(new us(2.6,16,12),ci);w.position.set(Tt(Vn[c][0]),M+21,kt(Vn[c][1])),w.castShadow=!0,et.add(w);let I=new re(new cr(2.7,.35,6,24),new He({color:16777215}));return I.position.copy(w.position),et.add(I),Lt.push(b,w,I),g.rim=I,g.head=w.position,g}),Ht=document.createElement("div");Ht.className="tip",d.appendChild(Ht);let Kt=null;function ve(o,c){if(hn&&hn.paused==null)return;Ht.innerHTML="";let g=document.createElement("b");g.textContent=o.info.head,Ht.appendChild(g);let M=String(o.info.body||"");if(Ht.appendChild(document.createTextNode(M.length>(o.info.long?900:420)?M.slice(0,400).replace(/\s+\S*$/,"")+"\u2026":M)),o.info.sm){let O=document.createElement("div");O.className="sm",O.textContent=o.info.sm,Ht.appendChild(O)}Ie=!0,Ht.style.display="block";let b=d.getBoundingClientRect(),w=(c?c.clientX:b.left)-b.left,I=(c?c.clientY:b.top)-b.top;Ht.style.left=Math.max(4+(parseFloat(y.style.left)||0),Math.min(b.width-Ht.offsetWidth-4,w+12))+"px",Ht.style.top=Math.max(4,I-10-Ht.offsetHeight)+"px",Ft.forEach((O,k)=>O.el.classList.toggle("on",k===o.info.rd)),at.length&&nt(o.info.rd),t.onHL&&t.onHL(o.info.rd==null?null:o.info.rd),o.info.way&&Yi(o.info.way)}function Vt(){Ie=!0,Kt||Yi(null),Ht.style.display="none",Ft.forEach(o=>o.el.classList.remove("on")),at.length&&nt(null),t.onHL&&t.onHL(null)}function Te(o){let c=U.domElement.getBoundingClientRect(),g=o.clientX-c.left,M=o.clientY-c.top,b=null,w=20;return qi.forEach(I=>{if(!I.info||I.sx==null||I.off)return;let O=Math.hypot(I.sx-g,I.sy-M);O<w&&(w=O,b=I)}),b}let sn=o=>{Kt&&!d.contains(o.target)&&(Kt=null,Yi(null),Vt())};document.addEventListener("click",sn,!0);let Fe=null;U.domElement.addEventListener("pointermove",o=>{if(o.buttons||Kt)return;let c=Te(o);if(c){ve(c,o);return}let g=$u(o);if(Yi(g),g){let M=t.routes.find(b=>b.key===g);ve({info:{head:g+" \xB7 "+M.name,body:M.text||""}},o)}else Ht.style.display!=="none"&&Vt()}),U.domElement.addEventListener("pointerdown",o=>{Fe=[o.clientX,o.clientY]}),U.domElement.addEventListener("pointerup",o=>{if(!Fe||Math.hypot(o.clientX-Fe[0],o.clientY-Fe[1])>5)return;let c=Te(o);if(c){Kt=c,ve(c,o);return}let g=$u(o);if(g){let M=t.routes.find(b=>b.key===g);Kt={info:{head:g+" \xB7 "+M.name,body:M.text||""}},Yi(g),ve(Kt,o)}else{let M=t.onGround&&zp(o),b=M&&t.onGround(M[0],M[1]);b?(Kt={info:b},Yi(null),ve(Kt,o)):(Kt=null,Yi(null),Vt())}}),U.domElement.addEventListener("pointerleave",()=>{Kt||(Yi(null),Ht.style.display!=="none"&&Vt())});let Le={A:"#111111",B:"#f4f4f4",C:"#e0007a"},$e={},jt=[];function Xe(o,c,g,M,b,w,I){b=b||0,w=w??1,M=M||Math.max(60,Math.min(1400,Math.ceil(o.getLength()*(w-b)/.7)));let O=[],k=[],D=[];for(let W=0;W<=M;W++)O.push(o.getPointAt(b+(w-b)*W/M));let F=(W,q)=>Wt(W+a/2,q+l/2);for(let W=0;W<=M;W++){let q=O[Math.max(0,W-1)],$=O[Math.min(M,W+1)],j=$.x-q.x,H=$.z-q.z,ut=Math.hypot(j,H)||1,Mt=-H/ut,Bt=j/ut,_t=I?c*(1-W/M):c,Yt=F(O[W].x,O[W].z);for(let Ot of[-1,1]){let te=O[W].x+Mt*_t/2*Ot,ge=O[W].z+Bt*_t/2*Ot;k.push(te,Math.max(F(te,ge),Yt,F((te+O[W].x)/2,(ge+O[W].z)/2))+g,ge)}}for(let W=0;W<M;W++){let q=2*W;D.push(q,q+1,q+2,q+1,q+3,q+2)}let Z=new Tn;return Z.setAttribute("position",new Ge(k,3)),Z.setIndex(D),Z.computeVertexNormals(),Z}let Se=(o,c)=>(o.side=Hn,o.transparent=!0,o.depthWrite=!1,o.polygonOffset=!0,o.polygonOffsetFactor=-c,o.polygonOffsetUnits=-c*2,o),Ni=[];$n&&$n.list.forEach((o,c)=>{let g=t.notes.filter(H=>_r[H.k]===c);if(!g.length)return;let M=g.reduce((H,ut)=>H+ut.x,0)/g.length,b=g.reduce((H,ut)=>H+ut.y,0)/g.length,w=Math.max(8,Math.min(60,Math.max(...g.map(H=>Math.abs(H.x-M)))+6)),I=Math.max(8,Math.min(45,Math.max(...g.map(H=>Math.abs(H.y-b)))+6)),O=[];for(let H=0;H<72;H++){let ut=H/72*Math.PI*2,Mt=Math.max(1,Math.min(a-1,M+Math.cos(ut)*w)),Bt=Math.max(1,Math.min(l-1,b+Math.sin(ut)*I));O.push(new G(Tt(Mt),Wt(Mt,Bt),kt(Bt)))}let k=new ai(O,!0),D=new xe(`rgb(${t.emo[o.e][1].join(",")})`),F=Se(new He({color:D,roughness:.8,opacity:1}),5),Z=Se(new He({color:16777215,roughness:.9,opacity:.85}),4),W=Math.max(14,Math.round(k.getLength()/7));for(let H=0;H<W;H++){let ut=H/W,Mt=(H+.55)/W,Bt=new re(Xe(k,3.4,3.2,12,ut,Mt),Z);Bt.renderOrder=4,et.add(Bt);let _t=new re(Xe(k,2,3.4,12,ut,Mt),F);_t.renderOrder=5,et.add(_t)}let q=Math.max(2,b-I),$=bn("","clt",M,q,3,4,0,-30,{head:o.head,body:o.body,long:1});$.cen=1,$.el.textContent="";let j=document.createElement("i");j.textContent=String(o.k),j.style.background=`rgb(${t.emo[o.e][1].join(",")})`,j.style.color=o.ink||"#fff",$.el.appendChild(j),$.el.appendChild(document.createTextNode(o.tag)),$.el.addEventListener("click",()=>{t.onCluster&&t.onCluster(o.k)}),Ni.push({k:o.k,mat:F,wm:Z,tg:$})});function En(o){let c=$n?$n.list.findIndex(g=>g.k===o):-1;Ni.forEach((g,M)=>{let b=c<0||$n.list[c]&&$n.list[c].k===g.k;g.mat.opacity=b?1:.25,g.wm.opacity=b?.85:.2,g.tg.el.style.opacity=b?"":"0.3"}),E.forEach(g=>{let M=c<0?g.base:g.ci===c?1:g.ci<0?.15:.22;g.m.opacity=M,g.rm.opacity=M,g.st&&(g.st.visible=c<0||g.ci===c)}),Ie=!0}let yr=(t.routes||[]).length,vi=[],Di=(o,c,g)=>{let M=1e9;return(t.routes||[]).forEach((b,w)=>{if(w!==g)for(let I=0;I<b.pts.length;I+=2)M=Math.min(M,Math.hypot(b.pts[I][0]-o,b.pts[I][1]-c))}),M};(t.routes||[]).forEach((o,c)=>{let g=(c-(yr-1)/2)*2.6,M=o.pts.map((Ot,te,ge)=>{let Ue=ge[Math.max(0,te-2)],Re=ge[Math.min(ge.length-1,te+2)],Qt=Re[0]-Ue[0],ke=Re[1]-Ue[1],Ve=Math.hypot(Qt,ke)||1;return Di(Ot[0],Ot[1],c)<4?[Ot[0]-ke/Ve*g,Ot[1]+Qt/Ve*g]:Ot}),b=M.filter((Ot,te)=>te%2===0||te===M.length-1).map(Ot=>new G(Tt(Ot[0]),Wt(Ot[0],Ot[1])+1.6+c*.4,kt(Ot[1])));if(b.length<2)return;let w=new ai(b),I=new He({color:Le[o.key]||"#111",roughness:.45,emissive:o.key==="B"?"#ffffff":"#000000",emissiveIntensity:o.key==="B"?.35:0,transparent:!0});I.roughness=.8,Se(I,4+c);let O=new re(Xe(w,3.4,1.1+c*.2),I);O.receiveShadow=!0,O.renderOrder=3+c*2,et.add(O);let k=new re(Xe(w,4.6,.9+c*.2),Se(new He({color:o.key==="B"?"#222":"#f3efe6",roughness:.9,transparent:!0,opacity:.8}),3+c));k.receiveShadow=!0,k.renderOrder=2+c*2,et.add(k);let D=new re(new Gi(w,200,5,6),new Nn({transparent:!0,opacity:0,depthWrite:!1}));D.userData.key=o.key,et.add(D),jt.push(D);let F={head:o.key+" \xB7 "+o.name,body:o.text||"",way:o.key},Z=Math.floor(M.length/2),W=-1;for(let Ot=.2;Ot<=.8;Ot+=.04){let te=Math.floor(M.length*Ot),ge=M[te],Ue=Math.min(Di(ge[0],ge[1],c),40)+Math.min(40,...vi.map(Re=>Math.hypot(Re[0]-ge[0],Re[1]-ge[1])),40)-Math.abs(Ot-.5)*10;Ue>W&&(W=Ue,Z=te)}vi.push(M[Z]);let q=[M[Z]].map(Ot=>{let te=bn(o.key,"wl",Ot[0],Ot[1],5,6,-13,-13,F);return te.el.style.background=Le[o.key],te.el.style.color=o.key==="B"?"#111":"#fff",te.el.style.borderColor=o.key==="B"?"#111":"#fff",te}),$=Se(new Nn({color:o.key==="B"?"#222222":"#ffffff",transparent:!0,opacity:.95}),3+c),j=[],H=w.getLength(),ut=Math.max(2,Math.min(14,Math.round(H/42))),Mt=new G(0,1,0),Bt=new G(Tt(M[Z][0]),0,kt(M[Z][1]));for(let Ot=0;Ot<ut;Ot++){let te=(Ot+.5)/ut,ge=w.getPointAt(te),Ue=w.getTangentAt(te).normalize();if(Math.hypot(ge.x-Bt.x,ge.z-Bt.z)<9)continue;let Re=11/H,Qt=Math.max(0,te-Re*.4),ke=Math.min(1,te+Re*.6),Ve=new re(Xe(w,9,1.5+c*.2,16,Qt,ke,!0),I);Ve.renderOrder=4+c*2,et.add(Ve),j.push(Ve);let de=new re(Xe(w,12.5,1.5+c*.2,16,Math.max(0,Qt-Re*.12),Math.min(1,ke+Re*.12),!0),$);de.renderOrder=3+c*2,et.add(de),j.push(de)}let _t=[],Yt=null;(st&&(o.stops||[]).length>14?[]:(o.stops||[]).slice(1,-1)).forEach(Ot=>{if(Yt&&Math.hypot(Ot[0]-Yt[0],Ot[1]-Yt[1])<3)return;Yt=Ot;let te=0,ge=1e9;M.forEach((Re,Qt)=>{let ke=Math.hypot(Re[0]-Ot[0],Re[1]-Ot[1]);ke<ge&&(ge=ke,te=Qt)});let Ue=bn(String(_t.length+1),"wn",M[te][0],M[te][1],4,7,-9,-9,null);Ue.el.style.background=Le[o.key],Ue.el.style.color=o.key==="B"?"#111":"#fff",Ue.el.style.borderColor=o.key==="B"?"#111":"#fff",Ue.hid=o.key!=="A",_t.push(Ue)}),$e[o.key]={tube:O,edge:k,badges:q,mat:I,arrows:j,shell:$,nums:_t,rp:M,ri:c,stops:o.stops||null,name:o.name}});let Ae=new ni;et.add(Ae);let un="",Kn=new He({color:3809036,roughness:.5,emissive:2757125,emissiveIntensity:.4}),Ke=new He({color:16777215,roughness:.8});function dn(o){let c=(o||[]).map(g=>g.w).join("|");if(c!==un){for(un=c;Ae.children.length;)Ae.children.pop().geometry.dispose();(o||[]).forEach(g=>(g.lines||[]).forEach(M=>{if(!M||M.length<2)return;let b=M.map(O=>new G(Tt(O[0]),Wt(O[0],O[1])+1.2,kt(O[1]))),w=new ai(b),I=Math.max(24,b.length*3);Ae.add(new re(new Gi(w,I,1.05,6),Ke)),Ae.add(new re(new Gi(w,I,.9,6),Kn))})),Ie=!0}}let Wn=new ni;et.add(Wn);let vr=0;function kp(o){for(;Wn.children.length;){let c=Wn.children.pop();c.geometry.dispose(),c.material.dispose()}if(vr=0,o&&o.pts&&o.pts.length>1){let c=o.pts,g=!!o.ask;for(let M=1;M<c.length;M++){let b=c[M-1],w=c[M],I=Math.max(8,Math.ceil(Math.hypot(w[0]-b[0],w[1]-b[1])/3)),O=[];for(let F=0;F<=I;F++){let Z=F/I,W=b[0]+(w[0]-b[0])*Z,q=b[1]+(w[1]-b[1])*Z;O.push(new G(Tt(W),Wt(W,q)+2+Math.sin(Math.PI*Z)*4,kt(q)))}let k=new ai(O),D=g?Math.max(4,Math.round(k.getLength()/6)):1;for(let F=0;F<D;F+=g?2:1){let Z=[];for(let W=0;W<=8;W++)Z.push(k.getPoint((F+W/8)/D));Wn.add(new re(new Gi(new ai(Z),g?8:I*4,.85,6),new He({color:g?"#b3261e":"#111111",roughness:.5,emissive:g?"#5a0d08":"#000000",emissiveIntensity:g?.35:0})))}vr++}}Ie=!0}let Sa=null,Qc=null;function th(){if(typeof tn<"u"&&tn)return;let o=Qc||Sa;Object.keys($e).forEach(c=>{let g=$e[c],M=!o||c===o;g.mat.opacity=M?1:.15,g.edge&&(g.edge.material.opacity=M?.9:.1),g.shell&&(g.shell.opacity=M?.95:.12),(g.nums||[]).forEach(b=>{b.hid=!(o?c===o:c==="A")}),g.badges.forEach(b=>{b.el.style.opacity=M?1:.25})}),Ie=!0}let Po=new mo,Io=new Zt;function $u(o){if(!jt.length)return null;let c=U.domElement.getBoundingClientRect();Io.set((o.clientX-c.left)/c.width*2-1,-(o.clientY-c.top)/c.height*2+1),Po.setFromCamera(Io,Q);let g=Po.intersectObjects(jt,!1)[0];return g?g.object.userData.key:null}function zp(o){let c=U.domElement.getBoundingClientRect();Io.set((o.clientX-c.left)/c.width*2-1,-(o.clientY-c.top)/c.height*2+1),Po.setFromCamera(Io,Q);let g=Po.intersectObject(ms,!1)[0];return g?[g.point.x+a/2,g.point.z+l/2]:null}function Yi(o){o!==Qc&&(Qc=o,th(),t.onWay&&t.onWay(o))}let Hp=o=>`rgb(${o.map(c=>c|0).join(",")})`,Gp=[[0,"the highest ground"],[1,"a ridge"],[2,"low ground"],[3,"lower ground"],[4,"the lowest ground"]];R.innerHTML="<b>LEGEND</b>"+Gp.map(([o,c])=>{let g=ln.indexOf(o);return g<0?"":`<div class="r"><i style="background:${Hp(Ze[g])}"></i><span>${t.emo[g][0]}${p?"":": "+c}</span></div>`}).join("")+(p?'<div class="r"><i style="background:linear-gradient(#cfc8b8,#7d7566)"></i><span>The ground is the real terrain, '+yt+". Emotion shows only as color.</span></div>":m?'<div class="r"><i style="background:linear-gradient(90deg,rgb(42,157,143),rgb(233,196,106),rgb(178,34,34))"></i><span>Your landscape: the land is built from your notes\u2019 emotions, not from the real land. Each note stays where you pinned it. Roads and place names are kept so you can find your way. Choose Real land to see the ground as it is.</span></div>':"")+(p?'<div class="r"><i style="background:rgba(120,160,120,.45);border:2px solid #2a9d8f"></i><span>Shaded patches: areas you drew on the place map, in their emotion\u2019s color.</span></div><div class="r"><i style="background:#8a8577"></i><span>The hinterlands: satellite image without color. No notes are near, so there is no information here.</span></div>':'<div class="r"><i style="background:rgb(140,135,127)"></i><span>Bare rock face: two distant emotions meet with no ridge of indifference between them, so getting across is a climb. A big move takes energy either way; most moves go through indifference.</span></div><div class="r"><i style="background:linear-gradient(90deg,rgb(42,157,143),rgb(27,42,143))"></i><span>How high or deep a note\u2019s ground goes follows its own words: strong ones (\u201Cnever\u201D, \u201Cfurious\u201D, \u201Ceveryone\u201D) go further, soft ones (\u201Ca little\u201D, \u201Csome\u201D, \u201Cfor now\u201D) less. Each emotion keeps its place in the order above.</span></div><div class="r"><i style="background:rgb(116,122,74)"></i><span>The hinterlands: trees, tall grass, and soil with no color. Your questions and notes are the data set that drives this landscape; no notes are near here, so the data set says nothing about this land.</span></div>')+(t.routes&&t.routes.length?t.routes.map(o=>`<div class="r"><i style="background:${Le[o.key]};border-color:#111;height:6px;margin-top:5px"></i><span><b style="display:inline;letter-spacing:0;font-size:12.5px">${o.key}</b> \xB7 ${o.name.replace(/[<>&]/g,"")}</span></div>`).join(""):"")+(t.spokes?'<div class="r"><i style="background:#222;height:2px;margin-top:7px"></i><span>Thin lines: from each question\u2019s flag to its notes.</span></div>':"")+((t.read||[]).length?'<div class="r"><i style="background:#111;border-radius:50%"></i><span>Numbered: what the landscape says'+(t.spokes?" (from Pattern Synthesis). Hover or tap a number to read it.":", read above the map.")+'</span></div><div class="r"><i style="background:#3a1f0c;height:6px;margin-top:5px;border:1px solid #fff;box-shadow:0 0 0 1px #bbb"></i><span>A brown line: a pattern you ticked under PATTERNS THAT RUN THROUGH IT.</span></div>':"")+(st?'<div class="r"><span>Notes and questions are left off this map: the landscape and the ways only. The green flag is '+(f?"the start":"the present")+"; the checkered flag is the goal. Walk a pathway stop by stop to see what may change along it.</span></div>":f?'<div class="r"><i style="background:#111;border-radius:50%"></i><span>Pins are notes in their emotion\u2019s color, where you placed them; black flags are questions.'+((t.notes||[]).some(o=>!String(o.t||"").trim())?" A pin with no number is a note with an emotion and no words; hover or tap it to see its number and emotion.":"")+" The green flag (START) is the note farthest from the goal; the checkered flag is the goal, at "+(f.name?f.name.replace(/[<>&]/g,""):"your location")+". North is at the back.</span></div>":'<div class="r"><i style="background:#111;border-radius:50%"></i><span>Pins are notes in their emotion\u2019s color; black flags are questions.'+((t.notes||[]).some(o=>!String(o.t||"").trim())?" A pin with no number is a note with an emotion and no words; hover or tap it to see which.":"")+" The green flag is the present; the checkered flag is the goal. \u2190 PRESENT and FUTURE \u2192 run along the front; \u2191 HELP and \u2193 HINDER run back to front.</span></div>")+($n?'<div class="r"><i style="background:#fff;border:2px dashed #111;border-radius:50%"></i><span>A dashed ring: a cluster, notes from three or more people with the same emotion about the same thing. A faint dot: a note in no cluster. Tap a tag to read it; the list is under the map.</span></div>':"")+'<div class="r"><span style="color:#666">Drag to turn, scroll or pinch to zoom. '+(st?"Hover or tap the goal or a way to read it.":"Hover or tap a note, question, the goal, a number, or a way to read it.")+"</span></div>",(t.card||t.bare)&&(R.innerHTML='<details class="grlf"><summary>Legend</summary>'+R.innerHTML.replace("<b>LEGEND</b>","")+"</details>");let Fn=document.createElement("div");Fn.className="grfs fsleg";let Ui=document.createElement("button");Ui.type="button",Ui.className="grfs fslb",Ui.textContent="Hide legend";let eh=document.createElement("div");eh.className="grfs brand",eh.innerHTML="<b>THE BEAR CANYON METHOD</b> \xB7 BY OPERATIONAL COHERENCE",Ui.onclick=o=>{o.stopPropagation();let c=!Fn.classList.contains("shut");Fn.classList.toggle("shut",c),Ui.textContent=c?"Legend":"Hide legend",hi=!1,_n()},[Fn,Ui,eh].forEach(o=>d.appendChild(o));let nh=()=>{Fn.innerHTML="";let o=R.cloneNode(!0);o.style.display="",o.querySelectorAll("details").forEach(c=>{c.open=!0}),Fn.appendChild(o)},Lo=document.createElement("button"),Xn=document.createElement("button");Lo.className=Xn.className="bt",Lo.textContent="Reset view",Xn.textContent="Full screen";let Cn=document.createElement("button");Cn.className="bt tpb",Cn.textContent="Play the tour",Cn.dataset.st="play";let Mr=document.createElement("button");Mr.className="bt tpe",Mr.textContent="End tour";let Zs=document.createElement("button"),Js=document.createElement("button");Zs.className=Js.className="bt tpn",Zs.textContent="\u2039 Back",Js.textContent="Next \u203A",Zs.title="The stop before",Js.title="The next stop";let Oi=document.createElement("div");Oi.className="tourbar",Oi.appendChild(Zs),Oi.appendChild(Cn),Oi.appendChild(Js),Oi.appendChild(Mr),d.appendChild(Oi);let xs=(t.intro||[]).concat(t.read||[]),ba=(t.intro||[]).length,Zi=document.createElement("div");Zi.style.cssText="position:absolute;top:8px;right:8px;display:flex;gap:6px;z-index:3",[Lo,Xn].forEach(o=>{o.style.position="static",Zi.appendChild(o)});let zv=Zi;if(Zi.classList.add("rbar"),t.__tog){let o=document.createElement("div");o.className="bt rtog",o.style.position="static",o.setAttribute("role","group"),o.setAttribute("aria-label","Which land to show"),[["Real land",!1],["Your landscape",!0]].forEach(([c,g])=>{let M=document.createElement("button");M.type="button",M.textContent=c;let b=g===m;M.className=b?"on":"",M.setAttribute("aria-pressed",b?"true":"false"),M.title=g?"The land your notes build: their emotions shape it, as on a problem map. Your pins stay where you put them.":"The real ground at this place, with your notes pinned on it.",M.onclick=w=>{w.stopPropagation(),b||t.__tog(g)},o.appendChild(M)}),Zi.insertBefore(o,Zi.firstChild)}(t.card||xs.length<2)&&(Oi.style.display="none"),t.card&&(Xn.style.display="none"),d.appendChild(Zi);let Sr=document.createElement("button");Sr.type="button",Sr.className="bt",Sr.textContent="Download",Sr.style.position="static",Zi.insertBefore(Sr,Zi.firstChild);let Vp=!t.card&&xs.length>=2&&!!window.MediaRecorder&&!!HTMLCanvasElement.prototype.captureStream,Ji=document.createElement("div");Ji.className="dlm",Ji.style.display="none",Ji.innerHTML='<div class="dlh">DOWNLOAD, WITH THE LEGEND</div><button type="button" data-k="png">Picture of this view (PNG)</button>'+(Vp?'<button type="button" data-k="vid">Video of the tour</button>':""),d.appendChild(Ji);let ih=document.createElement("div");ih.className="recb",ih.textContent="\u25CF RECORDING \xB7 the video downloads when the tour ends",d.appendChild(ih),Sr.onclick=o=>{o.stopPropagation(),Ji.style.display=Ji.style.display==="none"?"flex":"none"},d.addEventListener("pointerdown",o=>{o.target.closest&&o.target.closest(".dlm,.bt")||(Ji.style.display="none")}),Ji.onclick=o=>{let c=o.target.closest("button");c&&(o.stopPropagation(),Ji.style.display="none",c.dataset.k==="png"?Xp():qp())};let sh=()=>{if(t.title)return t.title;let o=I=>{let O=I.cloneNode(!0);return O.querySelectorAll("span,button,i,a,.psum,.chev").forEach(k=>k.remove()),O.textContent.replace(/[+\u2212\u25BE\u25B8]\s*$/,"").replace(/\s+/g," ").trim()},c=i.closest&&i.closest(".secb"),g=c&&c.previousElementSibling;if(g&&/plab/.test(g.className)&&o(g))return o(g);let M=i.closest&&i.closest(".coa"),b=M&&M.querySelector(".hd b");if(b&&b.textContent.trim())return b.textContent.trim();let w=i;for(let I=0;I<30&&w;I++){let O=w.previousElementSibling;for(;O;){let k=O.matches&&O.matches(".plab,.gsec,h2,h3")?[O]:O.querySelectorAll?[].slice.call(O.querySelectorAll(".plab,h2,h3")):[],D=Z=>!(Z.style&&Z.style.display==="none")&&getComputedStyle(Z).display!=="none",F=k.filter(D)[k.filter(D).length-1];if(F){let Z=F.cloneNode(!0);Z.querySelectorAll(".psum,.chev,button").forEach(q=>q.remove());let W=Z.textContent.replace(/[+\u2212\u25BE\u25B8]\s*$/,"").replace(/\s+/g," ").trim();if(W)return W}O=O.previousElementSibling}w=w.parentElement}return"The landscape"},Wp=()=>[].slice.call(R.querySelectorAll(".r")).map(o=>{let c=o.querySelector("i"),g=o.textContent.replace(/\s+/g," ").trim();if(!g||/^Drag to turn/.test(g))return null;let M=null;if(c){let b=getComputedStyle(c);M={bg:b.backgroundColor,img:b.backgroundImage,br:b.borderTopColor,bw:parseFloat(b.borderTopWidth)||0,round:parseFloat(b.borderTopLeftRadius)>4,h:Math.min(12,c.offsetHeight||12)}}return{c:M,t:g}}).filter(Boolean);function No(o,c,g){let M=String(c).split(/\s+/),b=[],w="";return M.forEach(I=>{let O=w?w+" "+I:I;o.measureText(O).width>g&&w?(b.push(w),w=I):w=O}),w&&b.push(w),b}function Do(o,c,g,M){let b=18*c,w=g>760*c?2:1,I=(g-b*2-(w-1)*24*c)/w,O=Wp(),k=0;o.font=`${12.5*c}px Helvetica,Arial,sans-serif`;let D=O.map(j=>({r:j,L:No(o,j.t,I-36*c)})),F=16*c,Z=Math.ceil(D.length/w),W=[0,0];D.forEach((j,H)=>{let ut=w===2&&H>=Z?1:0,Mt=b+ut*(I+24*c),Bt=W[ut]+30*c;if(M){if(j.r.c){let _t=j.r.c;o.save();let Yt=Mt,Ot=Bt+2*c,te=26*c,ge=_t.h*c;if(/gradient/.test(_t.img)){let Ue=o.createLinearGradient(0,Ot,0,Ot+ge);Ue.addColorStop(0,"#cfc8b8"),Ue.addColorStop(1,"#7d7566"),o.fillStyle=Ue}else o.fillStyle=_t.bg&&!/rgba\(0, 0, 0, 0\)/.test(_t.bg)?_t.bg:"#ccc";o.beginPath(),_t.round?o.arc(Yt+ge/2,Ot+ge/2,ge/2,0,7):o.rect(Yt,Ot,te,ge),o.fill(),_t.bw&&(o.lineWidth=_t.bw*c,o.strokeStyle=_t.br,o.stroke()),o.restore()}o.fillStyle="#333",o.textBaseline="top",o.font=`${12.5*c}px Helvetica,Arial,sans-serif`,j.L.forEach((_t,Yt)=>o.fillText(_t,Mt+(j.r.c?36*c:0),Bt+Yt*F))}W[ut]+=j.L.length*F+6*c}),k=Math.max(W[0],W[1])+30*c;let q=[(f?T.textContent+". ":"")+"Landscape after Vigneaux (2026) and Juarrero (2023).","The Bear Canyon Method is free to use; attribution to Operational Coherence is required. operationalcoherence.com/bcm \xB7 "+new Date().toISOString().slice(0,10)];o.font=`${11*c}px Helvetica,Arial,sans-serif`;let $=[];return q.forEach(j=>No(o,j,g-b*2).forEach(H=>$.push(H))),M&&(o.fillStyle="#222",o.font=`bold ${11*c}px Helvetica,Arial,sans-serif`,o.textBaseline="top",o.fillText("LEGEND",b,10*c),o.fillStyle="#666",o.font=`${11*c}px Helvetica,Arial,sans-serif`,$.forEach((j,H)=>o.fillText(j,b,k+H*15*c))),k+$.length*15*c+14*c}function Ku(o,c,g,M,b,w,I,O){let k=U.domElement;o.drawImage(k,g,M,b*c,w*c);let D=y.getBoundingClientRect();if(o.save(),o.beginPath(),o.rect(g,M,b*c,w*c),o.clip(),[].slice.call(y.children).forEach(F=>{let Z=getComputedStyle(F);if(Z.display==="none"||Z.visibility==="hidden"||+Z.opacity<.05)return;if(F.classList.contains("ldr")){let te=/translate\(([-\d.]+)px,\s*([-\d.]+)px\)\s*rotate\(([-\d.]+)rad\)/.exec(F.style.transform||"");if(!te)return;let ge=+te[1],Ue=+te[2],Re=+te[3],Qt=parseFloat(F.style.width)||0;o.strokeStyle="rgba(255,255,255,.7)",o.lineWidth=3*c,o.beginPath(),o.moveTo(g+ge*c,M+Ue*c),o.lineTo(g+(ge+Math.cos(Re)*Qt)*c,M+(Ue+Math.sin(Re)*Qt)*c),o.stroke(),o.strokeStyle="rgba(20,20,20,.8)",o.lineWidth=1*c,o.stroke();return}let W=F.getBoundingClientRect();if(!W.width)return;let q=g+(W.left-D.left)*c,$=M+(W.top-D.top)*c,j=W.width*c,H=W.height*c,ut=F.textContent.trim();if(!ut)return;let Mt=/opacity\(([\d.]+)\)/.exec(F.style.filter||"");o.globalAlpha=(+Z.opacity||1)*(Mt?+Mt[1]:1);let Bt=Z.backgroundColor,_t=Bt&&!/rgba\(0, 0, 0, 0\)|transparent/.test(Bt),Yt=Math.min(H/2,(parseFloat(Z.borderTopLeftRadius)||0)*c);if(_t){o.fillStyle=Bt,o.beginPath(),o.roundRect?o.roundRect(q,$,j,H,Yt):o.rect(q,$,j,H),o.fill();let te=parseFloat(Z.borderTopWidth)||0;te&&(o.lineWidth=te*c,o.strokeStyle=Z.borderTopColor,o.stroke())}o.font=`${Z.fontWeight} ${parseFloat(Z.fontSize)*c}px ${Z.fontFamily}`,o.textBaseline="middle",o.textAlign="center";let Ot=parseFloat(Z.letterSpacing)||0;try{o.letterSpacing=Ot*c+"px"}catch{}_t||(o.strokeStyle="rgba(255,255,255,.95)",o.lineWidth=3.5*c,o.lineJoin="round",o.strokeText(ut,q+j/2,$+H/2+.5*c)),o.fillStyle=Z.color,o.fillText(ut,q+j/2,$+H/2+.5*c);try{o.letterSpacing="0px"}catch{}o.textAlign="left",o.globalAlpha=1}),I&&qt.style.display==="block"){let F=(qt.querySelector(".tt")||{}).textContent||"",Z=(qt.querySelector(".tx")||{}).textContent||"",W=Math.min(620,b*.62)*c,q=14*c;o.font=`bold ${17*c}px Helvetica,Arial,sans-serif`;let $=F?No(o,F,W-q*2):[];o.font=`${15*c}px Helvetica,Arial,sans-serif`;let j=Z?No(o,Z,W-q*2):[],H=q*2+$.length*22*c+j.length*20*c+($.length&&j.length?6*c:0),ut=g+12*c,Mt=M+14*c;o.fillStyle="rgba(255,255,255,.96)",o.fillRect(ut,Mt,W,H),o.strokeStyle="#222",o.lineWidth=c,o.strokeRect(ut,Mt,W,H),o.fillStyle="#111",o.textBaseline="top";let Bt=Mt+q;o.font=`bold ${17*c}px Helvetica,Arial,sans-serif`,$.forEach(_t=>{o.fillText(_t,ut+q,Bt),Bt+=22*c}),$.length&&(Bt+=6*c),o.font=`${15*c}px Helvetica,Arial,sans-serif`,o.fillStyle="#333",j.forEach(_t=>{o.fillText(_t,ut+q,Bt),Bt+=20*c})}O||rh(o,c,g,M,b,w),o.restore()}function ju(o,c,g){o.save(),o.font=`bold ${12*c}px Helvetica,Arial,sans-serif`;try{o.letterSpacing="0px"}catch{}let M=o.measureText("THE BEAR CANYON METHOD \xB7 BY OPERATIONAL COHERENCE").width+48*1.4*c;return o.restore(),M<=g*c-36*c}function rh(o,c,g,M,b,w){o.save();let I="THE BEAR CANYON METHOD \xB7 BY OPERATIONAL COHERENCE";o.font=`bold ${12*c}px Helvetica,Arial,sans-serif`;try{o.letterSpacing=1.4*c+"px"}catch{}let O=o.measureText(I).width;if(ju(o,c,b))o.fillStyle="rgba(255,255,255,.78)",o.fillRect(g+b*c-O-26*c,M+8*c,O+16*c,22*c),o.fillStyle="#222",o.textBaseline="middle",o.fillText(I,g+b*c-O-18*c,M+19*c);else{let k=["THE BEAR CANYON METHOD","BY OPERATIONAL COHERENCE"],D=Math.max.apply(null,k.map(Z=>o.measureText(Z).width)),F=g+b*c/2;o.fillStyle="rgba(255,255,255,.78)",o.fillRect(F-D/2-8*c,M+8*c,D+16*c,38*c),o.fillStyle="#222",o.textBaseline="middle",o.textAlign="center",k.forEach((Z,W)=>o.fillText(Z,F+.7*c,M+(19+16*W)*c)),o.textAlign="left"}try{o.letterSpacing="0px"}catch{}if(!w){o.restore();return}o.globalAlpha=.09,o.translate(g+b*c/2,M+w*c/2),o.rotate(-.32),o.font=`bold ${Math.max(28,b/17)*c}px Helvetica,Arial,sans-serif`,o.textAlign="center",o.fillStyle="#fff",o.fillText("THE BEAR CANYON METHOD",0,0),o.restore()}function Qu(o,c,g,M){o.fillStyle="#111";let b=15,w=M.toUpperCase();for(;b>9;b-=.5){o.font=`bold ${b*c}px Helvetica,Arial,sans-serif`;try{o.letterSpacing="0px"}catch{}if(o.measureText(w).width+w.length*1.6*c*b/15<=g-36*c)break}try{o.letterSpacing=1.6*c*b/15+"px"}catch{}o.textBaseline="middle",o.fillText(M.toUpperCase(),18*c,24*c);try{o.letterSpacing="0px"}catch{}o.strokeStyle="#222",o.lineWidth=c,o.beginPath(),o.moveTo(18*c,44*c),o.lineTo(g-18*c,44*c),o.stroke()}let td=o=>"bcm-"+sh().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,48)+"-"+new Date().toISOString().slice(0,10)+"."+o;function ed(o,c){let g=document.createElement("a");g.href=URL.createObjectURL(o),g.download=c,document.body.appendChild(g),g.click(),setTimeout(()=>{URL.revokeObjectURL(g.href),g.remove()},4e3)}function Xp(){let o=U.getPixelRatio(),c=Math.max(2,o);U.setPixelRatio(c),_n(),Et(),Md();let g=U.domElement,M=g.clientWidth,b=g.clientHeight,w=g.width/M,I=sh(),O=document.createElement("canvas").getContext("2d"),k=Do(O,w,M*w,!1),D=52*w,F=document.createElement("canvas");F.width=Math.round(M*w),F.height=Math.round(b*w);let Z=F.getContext("2d");Z.fillStyle="#fff",Z.fillRect(0,0,F.width,F.height),Ku(Z,w,0,0,M,b,!0,!0);let W=0,q=F.height;try{let Yt=Z.getImageData(0,0,F.width,F.height).data,Ot=F.width*4,te=ge=>{for(let Ue=ge*Ot;Ue<ge*Ot+Ot;Ue+=4)if(Yt[Ue]<238||Yt[Ue+1]<238||Yt[Ue+2]<238)return!0;return!1};for(;W<F.height&&!te(W);)W++;for(;q>W&&!te(q-1);)q--;q<=W&&(W=0,q=F.height)}catch{}let $=ju(O,w,M),j=$?0:44*w,H=14*w;W=Math.max(0,W-H-($?34*w:0)),q=Math.min(F.height,q+H);let ut=q-W,Mt=ut/w,Bt=document.createElement("canvas");Bt.width=Math.round(M*w),Bt.height=Math.round(D+j+ut+k);let _t=Bt.getContext("2d");_t.fillStyle="#fff",_t.fillRect(0,0,Bt.width,Bt.height),Qu(_t,w,Bt.width,I),_t.drawImage(F,0,W,F.width,ut,0,D+j,F.width,ut),$?rh(_t,w,0,D,M,Mt):(rh(_t,w,0,D-4*w,M,0),_t.save(),_t.globalAlpha=.09,_t.translate(M*w/2,D+j+ut/2),_t.rotate(-.32),_t.font=`bold ${Math.max(28,M/17)*w}px Helvetica,Arial,sans-serif`,_t.textAlign="center",_t.fillStyle="#fff",_t.fillText("THE BEAR CANYON METHOD",0,0),_t.restore()),_t.save(),_t.translate(0,D+j+ut),Do(_t,w,Bt.width,!0),_t.restore(),U.setPixelRatio(o),_n(),Ie=!0;try{Bt.toBlob(Yt=>{Yt&&ed(Yt,td("png"))},"image/png")}catch{alert("This picture could not be saved: the map imagery would not allow it.")}}var Ea=null;function qp(){if(Ea)return;hn&&Ks(),oh();let o=!Fn.classList.contains("shut");o&&Ui.onclick({stopPropagation(){}});let c=U.domElement,g=c.clientWidth,M=c.clientHeight,b=c.width/g,w=sh(),I=document.createElement("canvas").getContext("2d"),O=Do(I,b,g*b,!1),k=52*b,D=document.createElement("canvas");D.width=Math.round(g*b)&-2,D.height=Math.round(k+M*b+O)&-2;let F=document.createElement("canvas");F.width=D.width,F.height=Math.ceil(O),Do(F.getContext("2d"),b,D.width,!0);let Z=["video/mp4;codecs=avc1","video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"],W=Z.find(H=>MediaRecorder.isTypeSupported(H))||"",q=D.captureStream(30),$=new MediaRecorder(q,W?{mimeType:W,videoBitsPerSecond:8e6}:void 0),j=[];$.ondataavailable=H=>{H.data&&H.data.size&&j.push(H.data)},$.onstop=()=>{let H=$.mimeType||W||"video/webm";ed(new Blob(j,{type:H}),td(/mp4/.test(H)?"mp4":"webm"))},Ea={cv:D,c:D.getContext("2d"),s:b,vw:g,h:M,TOP:k,bandCv:F,title:w,mr:$,legOpen:o,t0:performance.now()},d.classList.add("recording"),$.start(500)}function Yp(){let o=Ea;if(!hn){Ea=null,d.classList.remove("recording");try{o.mr.stop()}catch{}o.legOpen&&Fn.classList.contains("shut")&&Ui.onclick({stopPropagation(){}});return}let c=U.domElement;if(c.clientWidth!==o.vw||c.clientHeight!==o.h)return;let g=o.c;g.fillStyle="#fff",g.fillRect(0,0,o.cv.width,o.cv.height),Qu(g,o.s,o.cv.width,o.title),Ku(g,o.s,0,o.TOP,o.vw,o.h,!0),g.drawImage(o.bandCv,0,o.TOP+o.h*o.s)}let br=-1e9;for(let o=0;o<le.length;o++)le[o]>br&&(br=le[o]);let Uo=[];[-a/2-16,a/2].forEach(o=>[ue-30,br+14].forEach(c=>[-l/2,l/2].forEach(g=>Uo.push(new G(o,c,g)))));function $s(){let o=new G(0,(ue+br)/2-6,8),c=new G(0,290,330).normalize(),g=440;for(let Z=0;Z<6;Z++){Q.position.copy(o).addScaledVector(c,g),Q.lookAt(o),Q.updateMatrixWorld();let W=0;Uo.forEach(q=>{let $=q.clone().project(Q);W=Math.max(W,Math.abs($.x),Math.abs($.y))}),g*=W/.99}Q.position.copy(o).addScaledVector(c,g),Q.lookAt(o),Q.updateMatrixWorld();let M=1,b=-1,w=1,I=-1;Uo.forEach(Z=>{let W=Z.clone().project(Q);M=Math.min(M,W.y),b=Math.max(b,W.y),w=Math.min(w,W.x),I=Math.max(I,W.x)});let O=new G(0,1,0).applyQuaternion(Q.quaternion),k=new G(1,0,0).applyQuaternion(Q.quaternion),D=Math.tan(Q.fov*Math.PI/360)*g,F=O.multiplyScalar((M+b)/2*D).add(k.multiplyScalar((w+I)/2*D*Q.aspect));o.add(F),Q.position.copy(o).addScaledVector(c,g),mt.target.copy(o),mt.update(),Ie=!0}let qt=document.createElement("div");qt.className="tourcap",qt.setAttribute("aria-live","polite"),d.appendChild(qt);let hn=null,Zp=new Nn({color:"#ffffff",transparent:!0,opacity:.95,depthTest:!1,depthWrite:!1}),nd=new Nn({color:"#ffffff",transparent:!0,opacity:.3,depthTest:!1,depthWrite:!1}),_s=new ni,Jp=new re(new cr(16,.9,8,72),Zp),$p=new re(new cr(16,3.4,8,72),nd);[Jp,$p].forEach(o=>{o.rotation.x=-Math.PI/2,o.renderOrder=999,_s.add(o)}),_s.visible=!1,et.add(_s);function wa(o){if(qi.forEach(g=>g.el.classList.remove("tfoc")),!o||!o.at){_s.visible=!1,Ie=!0;return}_s.position.set(Tt(o.at[0]),Wt(o.at[0],o.at[1])+2,kt(o.at[1])),_s.visible=!0;let c={};(((o.title||"")+" "+(o.cap||o.text||"")).match(/\b[NP]\d+\b/g)||[]).forEach(g=>{c[g]=1}),qi.forEach(g=>{/\bnl\b/.test(g.el.className)&&c[g.el.textContent.trim()]&&g.el.classList.add("tfoc")}),Ie=!0}function Kp(o){if(!_s.visible)return;let c=Math.sin(o/280);_s.scale.setScalar(1+.07*c),nd.opacity=.26+.14*c}let id=o=>o<.5?2*o*o:1-Math.pow(-2*o+2,2)/2;function jp(){let o=Q.position.clone(),c=mt.target.clone();$s();let g=Q.position.clone(),M=mt.target.clone();return Q.position.copy(o),mt.target.copy(c),Q.lookAt(c),[g,M]}function sd(o){let c=xs[o];if(o<ba||!c||c.grp==null||!t.actMean)return"";let g=xs[o-1];return(o===ba||!g||g.grp!==c.grp)&&t.actMean[c.grp]||""}function Qp(o){let c=xs[o],g=t.groups||[];qt.innerHTML='<div class="ta"></div><div class="tm"></div><div class="tt"></div><div class="tx"></div><div class="tp"><i></i></div>';let M=sd(o);qt.querySelector(".tm").textContent=M,qt.querySelector(".tm").style.display=M?"":"none",qt.querySelector(".ta").textContent=c.act||g[c.grp]||"",qt.querySelector(".tt").textContent=(o<ba?"":o-ba+1+" \xB7 ")+(c.title||""),qt.querySelector(".tx").textContent=String(c.cap||c.text||"").replace(/\s*\(\s*(?:after\s+)?Vigneaux,?\s*2026\s*\)/g,"").replace(/\s+in Vigneaux \(2026\)/g,"")}let ah=!1;function Ks(){hn&&(hn=null,wa(null),d.classList.remove("touring"),mt.enabled=!0,qt.style.display="none",Cn.textContent="Play the tour",Cn.dataset.st="play",Cn.title="",Mr.style.display=Zs.style.display=Js.style.display="none",ah&&(ah=!1,d.classList.contains("fs")&&Xn.onclick()),Ft.forEach(o=>o.el.classList.remove("on")),t.onHL&&t.onHL(null),hi=!1,$s(),Ie=!0)}function rd(){let o=hn;!o||o.paused!=null||(o.paused=(performance.now()-o.start)/1e3,mt.enabled=!0,Cn.textContent="Play",Cn.dataset.st="play",Ie=!0)}function tm(){let o=hn;if(!o||o.paused==null)return;let c=o.legs[0];for(let g of o.legs)o.paused>=g.t0&&(c=g);c.a=[Q.position.clone(),mt.target.clone()],o.start=performance.now()-c.t0*1e3,o.paused=null,mt.enabled=!1,Cn.textContent="Pause",Cn.dataset.st="pause",Kt=null,Vt(),Ie=!0}function oh(){if(hn)return hn.paused!=null?tm():rd();!t.card&&!d.classList.contains("fs")&&(ah=!0,Xn.onclick());let[o,c]=jp(),g=o.distanceTo(c),M=xs.length,b=+window.gsmTourSlow||1,w=1.2*b,I=[],O=(F,Z)=>(Math.max(2.4,Math.min(6,((F.title||"")+" "+(F.cap||F.text||"")).split(/\s+/).length/3.3))+Math.min(5,sd(Z).split(/\s+/).filter(Boolean).length/3.6))*b,k=[Q.position.clone(),mt.target.clone()];xs.forEach((F,Z)=>{if(!F.at){I.push({i:Z,a:k,b:[o.clone(),c.clone()],fly:w,hold:O(F,Z)}),k=[o.clone(),c.clone()];return}let W=new G(Tt(F.at[0]),Wt(F.at[0],F.at[1]),kt(F.at[1])),q=-.55+1.1*(M>1?Z/(M-1):.5),$=.74,j=Math.max(mt.minDistance+10,g*.55),H=W.clone().add(new G(Math.sin($)*Math.sin(q),Math.cos($),Math.sin($)*Math.cos(q)).multiplyScalar(j)),ut=W.clone().add(new G(0,j*.08,0));I.push({i:Z,a:k,b:[H,ut],fly:w,hold:O(F,Z)}),k=[H,ut]}),I.push({i:-1,a:k,b:[o,c],fly:1.4*b,hold:0});let D=0;I.forEach(F=>{F.t0=D,D+=F.fly+F.hold}),d.classList.add("touring"),hn={legs:I,start:performance.now(),total:D,cur:-2,paused:null},mt.enabled=!1,qt.style.display="block",Cn.textContent="Pause",Cn.dataset.st="pause",Cn.title="Escape also ends the tour",Mr.style.display=Zs.style.display=Js.style.display="inline-block",Kt=null,Vt(),Ie=!0}function ad(o){let c=hn;if(!c)return;let g=c.legs.findIndex(w=>w.i===c.cur);g<0&&(g=0);let M=Math.max(0,Math.min(c.legs.length-1,g+o));if(M===c.legs.length-1&&o>0&&g===c.legs.length-2){Ks();return}let b=c.legs[M];b.a=[Q.position.clone(),mt.target.clone()],c.start=performance.now()-b.t0*1e3,c.paused=null,c.cur=-2,mt.enabled=!1,Cn.textContent="Pause",Cn.dataset.st="pause",Kt=null,Vt(),Ie=!0}Zs.onclick=o=>{o.stopPropagation(),ad(-1)},Js.onclick=o=>{o.stopPropagation(),ad(1)};function em(o){let c=hn;if(c.paused!=null){mt.update();return}let g=(o-c.start)/1e3;if(g>=c.total){Ks();return}let M=c.legs[0];for(let I of c.legs)g>=I.t0&&(M=I);if(Kp(o),M.i!==c.cur)if(c.cur=M.i,wa(M.i>=0?xs[M.i]:null),M.i>=0){Qp(M.i);let I=M.i-ba;Ft.forEach((O,k)=>O.el.classList.toggle("on",k===I)),t.onHL&&t.onHL(I>=0?I:null)}else qt.style.display="none",Ft.forEach(I=>I.el.classList.remove("on")),t.onHL&&t.onHL(null);let b=id(Math.min(1,(g-M.t0)/M.fly));Q.position.lerpVectors(M.a[0],M.b[0],b),mt.target.lerpVectors(M.a[1],M.b[1],b),Q.lookAt(mt.target);let w=qt.querySelector(".tp i");w&&(w.style.width=(100*g/c.total).toFixed(1)+"%"),Ie=!0}var tn=null;let Mi=new ni;et.add(Mi);let Ta=new He({color:"#f2b400",roughness:.4,emissive:"#5a3c00",emissiveIntensity:.35}),Aa=new Nn({color:"#111111"});Se(Ta,9),Se(Aa,8);let lh=new Nn({color:"#f2b400",transparent:!0,opacity:.5,depthTest:!1,depthWrite:!1,side:Hn}),od=(o,c,g)=>{if(c===0)return"START";if(c===g-1)return"GOAL";let M=null,b=4.5;return t.notes.forEach(w=>{let I=Math.hypot(w.x-o[0],w.y-o[1]);I<b&&(b=I,M=w)}),M?{k:(t.np||"N")+M.k,n:M}:{k:"a turn",n:null}};function ld(o){let c=$e[o];if(!c||!c.stops||c.stops.length<3)return null;let g=c.rp,M=[],b=[],w=0,I={};c.stops.forEach((D,F)=>{if(F&&Math.hypot(D[0]-c.stops[F-1][0],D[1]-c.stops[F-1][1])<3&&F<c.stops.length-1){(I[M.length-1]=I[M.length-1]||[]).push(D);return}let Z=-1,W=1e9;for(let q=w;q<g.length;q++){let $=Math.hypot(g[q][0]-D[0],g[q][1]-D[1]);if($<4.5){Z=q;break}$<W&&(W=$,Z=q)}F===c.stops.length-1&&(Z=g.length-1),F===0&&(Z=0),w=Z,M.push(D),b.push(Z)});let O=M.map((D,F)=>{let Z=od(D,F,M.length);if(typeof Z=="string"||!I[F])return Z;let W=[Z.k];return I[F].forEach(q=>{let $=od(q,1,3);typeof $!="string"&&$.n&&W.indexOf($.k)<0&&W.push($.k)}),{k:W.join(" + "),n:Z.n,all:W}}),k=M.length-2;if(k>9){let D=Math.min(7,Math.max(3,Math.round(k/7))),F=Mt=>typeof O[Mt]=="string"||!O[Mt].n?null:O[Mt].n.e,Z=[];for(let Mt=1;Mt<k;Mt++)Z.push({at:Mt,s:Math.hypot(M[Mt+1][0]-M[Mt][0],M[Mt+1][1]-M[Mt][1])+(F(Mt)!==F(Mt+1)?14:0)});let W=Z.sort((Mt,Bt)=>Bt.s-Mt.s).slice(0,D-1).map(Mt=>Mt.at).sort((Mt,Bt)=>Mt-Bt),q=[],$=1;W.concat([k]).forEach(Mt=>{let Bt=[];for(let _t=$;_t<=Mt;_t++)Bt.push(_t);Bt.length&&q.push(Bt),$=Mt+1});let j=[M[0]],H=[0],ut=[O[0]];return q.forEach((Mt,Bt)=>{let _t=Mt.reduce((Re,Qt)=>Re+M[Qt][0],0)/Mt.length,Yt=Mt.reduce((Re,Qt)=>Re+M[Qt][1],0)/Mt.length,Ot=[],te={},ge=null,Ue=1e9;Mt.forEach(Re=>{let Qt=O[Re];if(typeof Qt=="string"||!Qt.n)return;(Qt.all||[Qt.k]).forEach(Ve=>{Ot.indexOf(Ve)<0&&Ot.push(Ve)}),Qt.n.e!=null&&(te[Qt.n.e]=(te[Qt.n.e]||0)+(Qt.all?Qt.all.length:1));let ke=Math.hypot(Qt.n.x-_t,Qt.n.y-Yt);ke<Ue&&(Ue=ke,ge=Qt.n)}),j.push([_t,Yt]),H.push(b[Mt[Mt.length-1]]),ut.push({k:"Cluster "+(Bt+1),n:ge,cl:{i:Bt+1,ids:Ot,E:te,pts:Mt.map(Re=>M[Re]),cx:_t,cy:Yt}})}),j.push(M[M.length-1]),H.push(b[b.length-1]),ut.push(O[O.length-1]),{k:o,w:c,st:j,idx:H,names:ut,ncl:q.length,nstops:k}}return{k:o,w:c,st:M,idx:b,names:O}}let ys=new ni;et.add(ys);let Er=[];function nm(o){for(;ys.children.length;)ys.children.pop().geometry.dispose();Er.forEach(c=>{c.hid=!0,c.el.style.display="none"}),Er=[],o.names.forEach(c=>{if(typeof c=="string"||!c.cl)return;let g=c.cl,M=Object.keys(g.E).sort((q,$)=>g.E[$]-g.E[q])[0],b=M!=null?`rgb(${t.emo[M][1].join(",")})`:"#555",w=Math.max(7,Math.min(60,Math.max(...g.pts.map(q=>Math.abs(q[0]-g.cx)))+6)),I=Math.max(7,Math.min(45,Math.max(...g.pts.map(q=>Math.abs(q[1]-g.cy)))+6)),O=[];for(let q=0;q<72;q++){let $=q/72*Math.PI*2,j=Math.max(1,Math.min(a-1,g.cx+Math.cos($)*w)),H=Math.max(1,Math.min(l-1,g.cy+Math.sin($)*I));O.push(new G(Tt(j),Wt(j,H),kt(H)))}let k=new ai(O,!0),D=Se(new He({color:new xe(b),roughness:.8,opacity:1}),10),F=Se(new He({color:16777215,roughness:.9,opacity:.9}),9),Z=Math.max(14,Math.round(k.getLength()/7));for(let q=0;q<Z;q++){let $=q/Z,j=(q+.55)/Z,H=new re(Xe(k,3.6,3.4,12,$,j),F);H.renderOrder=23,H.userData.cl=g.i,ys.add(H);let ut=new re(Xe(k,2.2,3.6,12,$,j),D);ut.renderOrder=24,ut.userData.cl=g.i,ys.add(ut)}let W=bn(String(g.i),"wl",g.cx,Math.max(2,g.cy-I),4,7,-13,-13);W.el.style.background=b,W.el.style.color="#fff",W.el.style.borderColor="#fff",W.cl=g.i,Er.push(W)})}function cd(o){ys.children.forEach(c=>{let g=c.userData.cl===o;c.material=c.material,c.visible=!0,c.material.opacity=g?1:.35}),Er.forEach(c=>{c.el.style.opacity=c.cl===o?"1":"0.45"})}let Oo=(o,c,g)=>{let M=o.filter((w,I)=>I%2===0||I===o.length-1).map(w=>new G(Tt(w[0]),Wt(w[0],w[1])+2+c*.4,kt(w[1])));if(M.length<2)return null;M.length===2&&M.splice(1,0,M[0].clone().lerp(M[1],.5));let b=new ai(M);return{c:b,g:Xe(b,g*2.4,g>2.5?1.6:g>1.5?1.8:1.6)}};function ch(){for(;Mi.children.length;){let o=Mi.children.pop();o.geometry.dispose(),o.material!==Ta&&o.material!==Aa&&o.material!==lh&&o.material.dispose()}}let hd=0;function ud(o){let c=window.gsmNav;if(!c)return;let g=hd;hd=o,!(c.busy()||o===g)&&(!g&&o?c.push("walk",()=>$i(),{h:i}):o?o>g?c.push("walkstep",()=>vs(g-1),{h:i,f:g}):c.dropWhile(M=>M.k==="walkstep"&&M.x&&M.x.h===i&&M.x.f>=o):c.dropLast(M=>M.k==="walk"&&M.x&&M.x.h===i))}let im=o=>{let c=String(o).slice((t.np||"N").length);return t.notes.find(g=>String(g.k)===c)||null};function hh(o,c){let g=o.names[c],M=o.st.length-1,b={i:c,n:M,k:o.k,goal:c===M,x:o.st[c]?o.st[c][0]:null,y:o.st[c]?o.st[c][1]:null,name:typeof g=="string"?g:g.k,ks:[],E:{},cl:!1};if(typeof g!="string"){let w=g.cl?g.cl.ids:g.n?g.all||[g.k]:[];b.cl=!!g.cl,b.nt=[],w.forEach(I=>{let O=im(I);O&&(b.ks.push(+O.k),b.nt.push({id:(t.np||"N")+O.k,t:String(O.t||""),e:O.e,emo:O.e!=null&&t.emo[O.e]?t.emo[O.e][0].toLowerCase():null,rgb:O.e!=null&&t.emo[O.e]?"rgb("+t.emo[O.e][1].join(",")+")":null}),O.e!=null&&(b.E[O.e]=(b.E[O.e]||0)+1))})}return b}let js=document.createElement("div");js.className="wnp",d.appendChild(js);let uh=o=>String(o??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");function sm(o){js.innerHTML='<div class="wnph">THE NOTES HERE</div>'+o.ks.map(c=>{let g=t.notes.find(M=>String(M.k)===String(c));return g?'<div class="wnr"><b>'+uh((t.np||"N")+g.k)+"</b>"+(g.e!=null?' <span class="wne" style="background:rgb('+t.emo[g.e][1].join(",")+')"></span>'+t.emo[g.e][0].toLowerCase():"")+" \xB7 "+uh(String(g.t||"").replace(/\s+/g," "))+"</div>":""}).join("")}function dd(o,c,g,M){let b=qt.querySelector(".wk"),w=o.names,I=O=>typeof O=="string"?O:O.k;if(w.forEach((O,k)=>{if(k){let F=document.createElement("i");F.textContent="\u203A",b.appendChild(F)}let D=document.createElement("span");D.textContent=I(O),D.className=g?"dn":k===c?"at":k===c-1?"fr":k<c?"dn":"",D.title=k?"Go to stop "+k:"The start",D.onclick=F=>{F.stopPropagation(),vs(k)},b.appendChild(D)}),t.onAhead){let O=document.createElement("i");O.textContent="\u203A",b.appendChild(O);let k=document.createElement("span");k.textContent="LOOKING AHEAD",k.className=g?M&&M.names&&M.names.length>1?"dn":"at":"",k.title="What the landscape may be disposed to do, if this pathway is followed to the end",k.onclick=D=>{D.stopPropagation(),wr(0)},b.appendChild(k),g&&M&&M.names&&M.names.length>1&&M.names.forEach((D,F)=>{let Z=document.createElement("i");Z.textContent="\u203A",b.appendChild(Z);let W=document.createElement("span");W.textContent=D,W.className=F===M.step?"at":F<M.step?"dn":"",W.onclick=q=>{q.stopPropagation(),wr(F)},b.appendChild(W)})}}function vs(o){let c=tn;if(!c)return;let g=c.st.length;o=Math.max(0,Math.min(g-1,o)),c.i=o,c.ah=null,ud(o+1),ch();let M=c.w.ri,b=c.idx[Math.max(0,o-1)],w=c.idx[o];if(o&&b>0){let W=Oo(c.w.rp.slice(0,b+1),M,.9);W&&Mi.add(new re(W.g,Se(new He({color:c.k==="B"?"#666666":Le[c.k]||"#111",roughness:.8}),7)))}let I=o?Oo(c.w.rp.slice(b,Math.max(b+2,w+1)),M,2.1):null;if(I){Mi.add(new re(I.g,Ta)),Mi.add(new re(I.g.clone(),lh));let W=Oo(c.w.rp.slice(b,Math.max(b+2,w+1)),M,3.6);W&&Mi.add(new re(W.g,Aa));let q=I.c.getLength(),$=Math.max(0,1-13/q);Mi.add(new re(Xe(I.c,11,1.9,16,$,1,!0),Ta)),Mi.add(new re(Xe(I.c,14.5,1.8,16,Math.max(0,$-1.5/q),1,!0),Aa))}Mi.children.forEach(W=>{W.renderOrder=W.material===Ta?22:W.material===Aa?21:W.material===lh?19:20});let O=c.names,k=O[o],D=O[Math.max(0,o-1)];wa({at:c.st[o],title:(o?[D,k]:[k]).map(W=>typeof W=="string"?"":W.k).join(" ")}),c.ncl&&cd(k&&k.cl?k.cl.i:-1);let F=hh(c,o),Z=null;if(t.onStop)try{Z=t.onStop(F)}catch{Z=null}else if(t.onWalk)try{t.onWalk(o,g-1)}catch{}fd(c,o,F,Z),qt.scrollTop=0,Ms.disabled=o<=0,Ss.textContent=o>=g-1?t.onAhead?"Look ahead \u203A":"Done":"Next \u203A",gd(o),fh(),Ie=!0}function fd(o,c,g,M){let b=o.st.length,w=o.names[c];if(xd(!1),dd(o,c,!1),qt.querySelector(".ta").textContent="PATHWAY "+o.k+(c?" \xB7 STOP "+c+" OF "+(b-1)+" \xB7 "+(g.goal?"THE GOAL":String(g.name).toUpperCase()):" \xB7 START \xB7 THE LANDSCAPE AS IT IS NOW"),M)qt.querySelector(".tx").innerHTML=M.story||"",qt.querySelector(".wbk").innerHTML=(M.blocks||[]).map(I=>'<div class="wb1"><span class="wbl">'+uh(I.lab)+"</span> "+I.html+"</div>").join("");else{let I=typeof w=="string"?null:w.n;qt.querySelector(".tx").textContent=w==="GOAL"?t.goalText||"The goal.":I?String(I.t||"").slice(0,220):""}js.classList.remove("on"),bs.classList.toggle("off",!g.ks.length||!!(M&&M.said)),bs.textContent="The notes here",sm(g)}function wr(o){let c=tn;if(!c||!t.onAhead)return;let g=null;try{g=t.onAhead(o)}catch{g=null}if(!g){$i();return}c.ah=g,ch(),wa(null),c.ncl&&cd(-1);let M=Oo(c.w.rp,c.w.ri,1.2);if(M){let b=new re(M.g,Se(new He({color:c.k==="B"?"#666666":Le[c.k]||"#111",roughness:.8}),7));b.renderOrder=20,Mi.add(b)}pd(c,g),qt.scrollTop=0,Ms.disabled=!1,Ss.textContent=g.max&&g.step<g.max?"Next \u203A":"Done",gd(c.st.length+(g.step||0)),fh(),Ie=!0}function pd(o,c){xd(!0),dd(o,-1,!0,c),qt.querySelector(".ta").textContent="PATHWAY "+o.k+" \xB7 LOOKING AHEAD, IF THIS PATHWAY IS FOLLOWED TO THE END"+(c.label?" \xB7 "+c.label:c.max?" \xB7 STEP "+c.step+" OF "+c.max:""),qt.querySelector(".tx").innerHTML=c.story||"",qt.querySelector(".wbk").innerHTML=c.side||"",js.classList.remove("on"),bs.classList.add("off")}function rm(o){if(!t.card)return;qt.style.removeProperty("height"),qt.style.removeProperty("overflow-y");let c=0,g=()=>{c=Math.max(c,qt.offsetHeight)};for(let b=0;b<o.st.length;b++){let w=hh(o,b),I=null;if(t.onStop)try{I=t.onStop(w)}catch{I=null}fd(o,b,w,I),g()}for(let b=0;b<(o.na||0);b++){let w=null;try{w=t.onAhead(b,"text")}catch{w=null}w&&(pd(o,w),g())}let M=Math.max(160,Math.round(window.innerHeight*.45));c=Math.min(M,c||M),o.capH=c,qt.style.setProperty("height",c+"px","important"),qt.style.setProperty("overflow-y","auto","important")}function am(){qt.style.removeProperty("height"),qt.style.removeProperty("overflow-y")}let dh=new G;function fh(){let o=tn;if(!o)return;if(d.classList.contains("capdock")){qt.style.top="",(d.classList.contains("fs")||d.classList.contains("cfs"))&&Math.abs(qt.offsetHeight+16-(d._capH||0))>2&&_n();return}let c=U.domElement.clientWidth,g=U.domElement.clientHeight,M=parseFloat(U.domElement.style.marginLeft)||0,b=o.idx[Math.max(0,o.i-1)],w=o.idx[o.i],I=[];for(let H=b;H<=w;H+=Math.max(1,Math.floor((w-b)/12)))I.push(o.w.rp[H]);I.push(o.w.rp[w]);let O=I.map(H=>(dh.set(Tt(H[0]),Wt(H[0],H[1])+2,kt(H[1])).project(Q),[M+(dh.x*.5+.5)*c,(-dh.y*.5+.5)*g])),k=qt.offsetWidth,D=qt.offsetHeight,F=d.clientWidth,Z=d.clientHeight,W=18,q=[[M+12,44],[M+12,Z-D-12],[F-k-12,Z-D-12],[F-k-12,44]],$=q[0],j=1e9;q.forEach(([H,ut])=>{let Mt=O.filter(([Bt,_t])=>Bt>H-W&&Bt<H+k+W&&_t>ut-W&&_t<ut+D+W).length;Mt<j&&(j=Mt,$=[H,ut])}),qt.style.left=Math.max(M+4,$[0])+"px",qt.style.right="auto",qt.style.top=Math.max(4,$[1])+"px"}let Tr=null;function om(){!t.card||Tr||(Tr={fs:!d.classList.contains("fs"),leg:!Fn.classList.contains("shut"),z:mt.enableZoom,p:mt.enablePan},Tr.fs&&(nh(),d.classList.add("fs"),document.documentElement.style.overflow="hidden"),d.classList.add("console"),Fn.classList.add("shut"),Ui.textContent="Legend",mt.enableZoom=!1,mt.enablePan=!1,hi=!1,_n())}function lm(){if(!Tr)return;let o=Tr;Tr=null,d.classList.remove("console"),mt.enableZoom=o.z,mt.enablePan=o.p,js.classList.remove("on"),o.leg&&(Fn.classList.remove("shut"),Ui.textContent="Hide legend"),o.fs&&(d.classList.remove("fs"),document.documentElement.style.overflow="",Xn.textContent="Full screen"),hi=!1,_n()}function md(o){hn&&Ks(),o=o||Sa||"A";let c=ld(o);if(!c)return;if(t.onWalkStart)try{t.onWalkStart(o,c.names.map((b,w)=>w?hh(c,w):null))}catch{}let g=ld(o)||c;tn=g,d.classList.add("walking"),Kt=null,Vt(),om(),Object.keys($e).forEach(b=>{let w=$e[b];w.mat.opacity=b===g.k?.22:.06,w.edge&&(w.edge.material.opacity=b===g.k?.15:.05),w.shell&&(w.shell.opacity=.05),(w.nums||[]).forEach(I=>{I.hid=!0}),w.badges.forEach(I=>{I.el.style.opacity=.2})}),g.ncl&&nm(g);let M=0;if(t.onAhead)try{let b=t.onAhead(0,!0);M=b?b.names&&b.names.length?b.names.length:1:0}catch{M=0}g.na=M,en.min=0,en.max=String(g.st.length-1+M),rm(g),_n(),vs(0)}mt.addEventListener("end",()=>{tn&&fh()});function $i(){if(tn){for(Fo(!1),tn=null,ud(0),ch();ys.children.length;)ys.children.pop().geometry.dispose();if(Er.forEach(o=>{o.hid=!0,o.el.style.display="none"}),Er=[],wa(null),d.classList.remove("walking"),qt.style.display="none",am(),qt.innerHTML="",qt.style.top="",qt.style.right="",th(),gh(),t.onWalk)try{t.onWalk(null)}catch{}lm(),Ie=!0}}let Ra=document.createElement("div");Ra.className="walkbar";let Ca=document.createElement("button"),Ms=document.createElement("button"),Ss=document.createElement("button"),Ar=document.createElement("button"),bs=document.createElement("button");Ca.className="bt wpl",Ms.className="bt",Ar.className="bt wend",Ss.className="bt wnx",bs.className="bt wnts",Ms.textContent="\u2039 Back",Ss.textContent="Next \u203A",Ar.textContent="\u2715",Ar.title="End the walk (Esc)",Ar.setAttribute("aria-label","End the walk"),bs.textContent="The notes here",[Ms,Ss,Ar,bs].forEach(o=>{o.type="button",Ra.appendChild(o)}),Ca.type="button";let en=document.createElement("input");en.type="range",en.className="wsld",en.step="1",en.min="0",en.max="2",en.value="0",en.setAttribute("aria-label","Move along the pathway"),Ra.insertBefore(en,Ms);let ph=0,mh=!1;function gd(o){mh=!0,en.value=String(o);let c=(o-+en.min)/Math.max(1,+en.max-+en.min);en.style.setProperty("--p",(100*c).toFixed(1)+"%"),mh=!1}function cm(){ph=0;let o=tn;if(!o)return;let c=+en.value,g=o.st.length;if(c<=g-1)(o.ah||o.i!==c)&&vs(c);else{let M=c-g;(!o.ah||o.ah.step!==M)&&wr(M)}}en.addEventListener("input",o=>{o.stopPropagation(),!mh&&(en.style.setProperty("--p",(100*(+en.value-+en.min)/Math.max(1,+en.max-+en.min)).toFixed(1)+"%"),ph||(ph=requestAnimationFrame(cm)))}),["pointerdown","click","keydown"].forEach(o=>en.addEventListener(o,c=>c.stopPropagation()));function xd(o){(Ra.parentNode!==qt||!qt.querySelector(":scope > .wrow"))&&(qt.innerHTML='<div class="wk"></div><div class="ta"></div><div class="wrow"><div class="tx"></div><div class="wbk"></div></div>',qt.appendChild(Ra)),qt.querySelector(".wk").innerHTML="",qt.querySelector(".ta").textContent="",qt.querySelector(".tx").innerHTML="",qt.querySelector(".wbk").innerHTML="",qt.querySelectorAll(".tx, .wbk").forEach(c=>c.classList.toggle("wah",o))}let Es=!1,Pa=null,Qs=document.createElement("div");Qs.className="wplb",Qs.innerHTML="<i></i>";function _d(o){let c=Qs.firstChild;if(c.style.transition="none",c.style.width="0%",!o){Qs.style.display="none";return}Qs.parentNode!==qt&&qt.appendChild(Qs),Qs.style.display="block",c.offsetWidth,c.style.transition="width "+o+"ms linear",c.style.width="100%"}function Fo(o){Es=!!o,clearTimeout(Pa),Pa=null,_d(0),Ca.textContent=Es?"\u275A\u275A Pause":"\u25B6 Play",Ca.title=Es?"Pause the walk":"Play the walk on its own",d.classList.toggle("wplaying",Es)}function hm(){if(clearTimeout(Pa),Pa=null,!Es||!tn)return;let o=tn;if(o.ah&&!(o.ah.max&&o.ah.step<o.ah.max)){Fo(!1);return}let c=qt.querySelector(".tx"),g=c?c.textContent.length:300,M=Math.min(14e3,5e3+g*12);_d(M),Pa=setTimeout(()=>{Es&&tn===o&&Ss.onclick({stopPropagation(){}})},M)}Ca.onclick=o=>{o.stopPropagation(),tn&&(Fo(!Es),Es&&hm())},Fo(!1),Ms.onclick=o=>{o.stopPropagation();let c=tn;c&&(c.ah?c.ah.max&&c.ah.step>c.ah.min?wr(c.ah.step-1):vs(c.st.length-1):vs(c.i-1))},Ss.onclick=o=>{o.stopPropagation();let c=tn;c&&(c.ah?c.ah.max&&c.ah.step<c.ah.max?wr(c.ah.step+1):$i():c.i>=c.st.length-1?t.onAhead?wr(0):$i():vs(c.i+1))},Ar.onclick=o=>{o.stopPropagation(),$i()},bs.onclick=o=>{o.stopPropagation();let c=js.classList.toggle("on");bs.textContent=c?"Hide the notes":"The notes here"};let Ia=document.createElement("div");Ia.className="wad",Ia.innerHTML='<span class="wadt">See the dynamics of change in action</span>',d.appendChild(Ia);let tr=document.createElement("button");tr.type="button",tr.className="bt wgo",tr.style.position="static",tr.textContent="Walk through it and look ahead",Ia.appendChild(tr);function gh(){let o=Sa||"A",c=$e[o]&&$e[o].stops&&$e[o].stops.length>=3;Ia.style.display=t.card&&c?"":"none",tr.title="Pathway "+o+", stop by stop, then what the landscape may be disposed to do if it is followed to the end"}tr.onclick=o=>{o.stopPropagation(),tn?$i():md()},document.addEventListener("keydown",o=>{!tn||!i.isConnected||o.target!==en&&(o.key==="ArrowRight"?(o.preventDefault(),Ss.onclick(o)):o.key==="ArrowLeft"?(o.preventDefault(),Ms.onclick(o)):o.key==="Escape"&&$i())}),gh(),Cn.onclick=o=>{o.stopPropagation(),oh()},Mr.onclick=o=>{o.stopPropagation(),Ks()},d.addEventListener("pointerdown",o=>{hn&&!(o.target.closest&&o.target.closest(".bt,.grfs"))&&rd()}),Lo.onclick=()=>{hn&&Ks(),hi=!1,$s()},Xn.onclick=()=>{let o=!d.classList.contains("fs");o&&nh(),hi=!1,d.classList.toggle("fs",o),t.onFs&&t.onFs(o,d),Xn.textContent=o?"Close full screen":"Full screen",document.documentElement.style.overflow=o?"hidden":"",_n()};let yd=o=>{if(o.key!=="Escape")return;hn?Ks():d.classList.contains("fs")&&Xn.onclick();let c=d.classList.contains("fs");Xn.textContent==="Close full screen"!==c&&(Xn.textContent=c?"Close full screen":"Full screen",c||(document.documentElement.style.overflow=""),hi=!1,_n())};document.addEventListener("keydown",yd);let Ie=!0,Rr=!0,vd=0,xh=!1;function _n(){let o=d.classList.contains("fs"),c=o?window.innerWidth:d.clientWidth;if(!c)return;let g=t.card&&i.closest(".gtfs-on"),M=(o||g)&&d.classList.contains("capdock"),b=o?window.innerHeight:Math.round(g?Math.max(M?520:420,window.innerHeight*(M?1:.78)-(M?72:0)):Math.max(c<480&&!t.card?240:300,Math.min(t.card?520:620,c*(t.card?.62:.56))));d.classList.toggle("cfs",!!g),g&&nh(),R.style.display=x.style.display=g?"none":"";let w=(o||g)&&!Fn.classList.contains("shut")?Math.min(340,Math.round(c*.86)):0,I=Math.max(200,c-w);typeof qt<"u"&&(qt.style.right=M?"12px":qt.style.right);let O=M&&typeof qt<"u"?qt.offsetHeight+16:0,k=Math.max(240,b-O-(O&&U.domElement.offsetTop||0));d._capH=O,d.style.height=o?"":b+"px",U.setSize(I,k),U.domElement.style.marginLeft=w+"px",y.style.left=w+"px",T.style.left=w+6+"px",typeof qt<"u"&&(qt.style.left=w+12+"px"),typeof Oi<"u"&&(Oi.style.left=w+I/2+"px",Oi.style.bottom=O?O+14+"px":"");let D=d.querySelector(".fslay");D&&(D.style.left=w+12+"px",D.style.maxWidth=Math.max(220,I*.62)+"px"),Q.aspect=I/k,Q.fov=30,Q.updateProjectionMatrix(),vd=c,typeof $s=="function"&&!hi&&$s(),Ie=!0}let Bo=window.ResizeObserver?new ResizeObserver(_n):null;Bo&&Bo.observe(d),window.addEventListener("resize",_n);let hi=!1;mt.addEventListener("start",()=>{hi=!0}),mt.addEventListener("change",()=>{Ie=!0,Kt||(Ht.style.display="none")});let ko=new G,Fi=new G,_h=new G;function Md(){let o=U.domElement.clientWidth,c=U.domElement.clientHeight,g=[],M=[],b=new G(0,1,0).applyQuaternion(Q.quaternion);qi.forEach(D=>{if(!D.head||D.hid||D.off||(Fi.copy(D.head).project(Q),Fi.z>1))return;_h.copy(D.head).addScaledVector(b,2.8).project(Q);let F=1.5*Math.max(3,Math.hypot((_h.x-Fi.x)*.5*o,(_h.y-Fi.y)*.5*c));M.push({o:D,x:(Fi.x*.5+.5)*o,y:(-Fi.y*.5+.5)*c,r:F})});let w=[];Nt.forEach(D=>{Fi.copy(D).project(Q),Fi.z<=1&&w.push([(Fi.x*.5+.5)*o,(-Fi.y*.5+.5)*c])});let I=(D,F,Z,W,q)=>{if(D.el.textContent==="GOAL")return 0;let $=0;for(let j of w)j[0]>F-3&&j[0]<F+W+3&&j[1]>Z-3&&j[1]<Z+q+3&&($+=30);return $},O=(D,F,Z,W)=>{let q=0;for(let $ of g)D<$[0]+$[2]&&D+Z>$[0]&&F<$[1]+$[3]&&F+W>$[1]&&(q+=Math.min(D+Z,$[0]+$[2])-Math.max(D,$[0])+1);return q},k=(D,F,Z,W,q)=>{let $=0;if(!D.isN)return 0;for(let j of M){if(j.o===D)continue;let H=Math.max(F,Math.min(j.x,F+W)),ut=Math.max(Z,Math.min(j.y,Z+q));(H-j.x)**2+(ut-j.y)**2<(j.r+1)**2&&($+=40+j.r)}return $};qi.map(D=>(ko.copy(D.v).project(Q),D.sx=(ko.x*.5+.5)*o,D.sy=(-ko.y*.5+.5)*c,{o:D,x:D.sx+(D.rt&&o<560?-(D.el.offsetWidth||0)-6:D.ax)-(D.cen?(D.el.offsetWidth||0)/2:0),y:D.sy+D.ay,off:ko.z>1})).sort((D,F)=>F.o.pri-D.o.pri||D.o.sy-F.o.sy).forEach(D=>{let F=D.o,Z=/\bside\b/.test(F.el.className);if(F.hid||D.off||!Z&&(D.x<-24||D.x>o+24||D.y<-24||D.y>c+24)){F.el.style.display="none",F.ld&&(F.ld.style.display="none");return}F.el.style.display="";let W=F.el.offsetWidth||30,q=F.el.offsetHeight||16,$=D.x,j=D.y;if(!/\bside\b/.test(F.el.className)&&(O($,j,W,q)||k(F,$,j,W,q)||I(F,$,j,W,q))){let _t=F.sx,Yt=F.sy,Ot=4,te=[];[0,1,2,3].forEach(Re=>{let Qt=Re*(q+2);te.push([D.x,D.y-Qt-0],[_t+Ot+Qt,Yt-q/2],[_t-Ot-W-Qt,Yt-q/2],[_t-W/2,Yt-Ot-q-Qt],[_t-W/2,Yt+Ot+Qt],[_t+Ot+Qt*.7,Yt-Ot-q-Qt*.7],[_t-Ot-W-Qt*.7,Yt-Ot-q-Qt*.7],[_t+Ot+Qt*.7,Yt+Ot+Qt*.7],[_t-Ot-W-Qt*.7,Yt+Ot+Qt*.7])});let ge=null,Ue=1e9;for(let Re=0;Re<te.length;Re++){let[Qt,ke]=te[Re];if(Qt<2||Qt+W>o-2||ke<2||ke+q>c-2)continue;let Ve=O(Qt,ke,W,q)*20+k(F,Qt,ke,W,q)*20+I(F,Qt,ke,W,q)*20+Re;if(Ve<Ue&&(Ue=Ve,ge=te[Re]),Ve===Re)break}ge&&($=ge[0],j=ge[1])}if(F.isN){let _t=Q.position.distanceTo(F.v),Yt=Q.position.distanceTo(mt.target),Ot=Math.max(0,Math.min(1,(_t-Yt*.95)/(Yt*.4))),te=(1-.35*Ot).toFixed(2);F.el.style.filter=te==="1.00"?"":"opacity("+te+")"}$=Math.max(2,Math.min(o-W-2,$)),Z&&(j=Math.max(2,Math.min(c-q-2-0,j))),Z&&o<560?g.push([$-8,j-6,W+16,q+12]):g.push([$,j,W,q]),F.el.style.transform=`translate(${$.toFixed(1)}px,${j.toFixed(1)}px)`;let H=Math.max($,Math.min(F.sx,$+W)),ut=Math.max(j,Math.min(F.sy,j+q)),Mt=Math.hypot(H-F.sx,ut-F.sy);if(Math.hypot($-D.x,j-D.y)>3&&Mt>7&&!Z){F.ld||(F.ld=document.createElement("div"),F.ld.className="ldr",y.insertBefore(F.ld,y.firstChild));let _t=3.5,Yt=Mt-_t;F.ld.style.display="block",F.ld.style.width=Yt.toFixed(1)+"px";let Ot=Math.atan2(ut-F.sy,H-F.sx);F.ld.style.transform=`translate(${(F.sx+Math.cos(Ot)*_t).toFixed(1)}px,${(F.sy+Math.sin(Ot)*_t).toFixed(1)}px) rotate(${Ot.toFixed(3)}rad)`,F.ld.style.opacity=F.el.style.opacity||""}else F.ld&&(F.ld.style.display="none")})}let ws=null,Cr=null,er=null,yh={};t.notes.forEach(o=>{yh[o.k]=o.e});let nr=[];function Sd(){if(Rr){if(!i.isConnected){bd();return}hn?em(performance.now()):mt.update(),Cr&&Ed(performance.now()),er&&pm(performance.now()),nr.fade&&nr.fade(performance.now()),!!(t.card&&i.closest(".gtfs-on"))!==xh&&(Ie=!0);{let o=qt.style.display==="block"||d.classList.contains("walking");if(o!==d.classList.contains("capdock")&&(d.classList.toggle("capdock",o),qt.style.top=qt.style.right="",_n(),o&&_n(),Ie=!0),o&&(d.classList.contains("fs")||d.classList.contains("cfs"))&&Math.abs(qt.offsetHeight+16-(d._capH||0))>2&&(_n(),Ie=!0),o){let c=qt.querySelector(".wk .at"),g=qt.querySelector(".wk");c&&g&&g._at!==c&&(g._at=c,g.scrollLeft=Math.max(0,c.offsetLeft-g.clientWidth/2))}}Ie&&d.clientWidth&&(Ft.forEach(o=>o.rim&&o.rim.quaternion.copy(Q.quaternion)),(d.clientWidth!==vd||!!(t.card&&i.closest(".gtfs-on"))!==xh)&&!d.classList.contains("fs")&&(xh=!!(t.card&&i.closest(".gtfs-on")),_n()),Et(),Md(),Ie=!1),Ea&&Yp(),requestAnimationFrame(Sd)}}function bd(){if(Rr){Rr=!1,Bo&&Bo.disconnect(),window.removeEventListener("resize",_n),document.removeEventListener("keydown",yd),document.removeEventListener("click",sn,!0),U.dispose();try{U.forceContextLoss()}catch{}}}_n(),$s(),Sd(),It();let Ts=null;function um(o){if(Ts&&(et.remove(Ts),Ts.material.alphaMap.dispose(),Ts.material.dispose(),Ts=null),Ie=!0,o==null||o<0||o>=me)return;let c=document.createElement("canvas");c.width=z.w,c.height=z.h;let g=c.getContext("2d"),M=g.createImageData(z.w,z.h);for(let I=0;I<z.h;I++)for(let O=0;O<z.w;O++){let k=(I*z.w+O)*(me+3),D=be(.2,.5,z.a[k+o])*be(.1,.4,z.a[k+me])+(o===xn?z.a[k+me+2]:0),F=(I*z.w+O)*4;M.data[F]=M.data[F+1]=M.data[F+2]=Math.round(255*(1-Math.min(1,D))),M.data[F+3]=255}g.putImageData(M,0,0);let b=new ri(c),w=new Nn({color:855309,transparent:!0,opacity:.62,alphaMap:b,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});Ts=new re(Ct,w),Ts.renderOrder=1,et.add(Ts)}let zo=(o,c,g)=>{let M=Math.max(0,Math.min(Dt-1.001,c/a*(Dt-1))),b=Math.max(0,Math.min(wt-1.001,g/l*(wt-1))),w=M|0,I=b|0,O=M-w,k=b-I,D=(F,Z)=>o[Z*Dt+F];return D(w,I)*(1-O)*(1-k)+D(w+1,I)*O*(1-k)+D(w,I+1)*(1-O)*k+D(w+1,I+1)*O*k};function Ed(o){let c=Cr;if(!c)return;let g=c.dur?id(Math.min(1,(o-c.t0)/c.dur)):1,M=g-c.f;c.f=g;for(let b=0;b<Dt*wt;b++)De.setY(b,c.old[b]+(le[b]-c.old[b])*g);De.needsUpdate=!0,Ct.computeVertexNormals(),c.ops.forEach(b=>b(M)),Ie=!0,g>=1&&(Cr=null,Ct.computeBoundingSphere(),Ct.computeBoundingBox(),c.walls.forEach(b=>{b.geometry.dispose(),b.geometry=_a(b.userData.wall)}),c.done())}function dm(o){if(nr.splice(0).forEach(q=>{et.remove(q),q.material.alphaMap.dispose(),q.material.dispose()}),!o)return;let c=240,g=Math.max(2,Math.round(c*l/a)),M=new Float32Array(c*g);for(let q=0;q<g;q++)for(let $=0;$<c;$++)M[q*c+$]=o($/(c-1)*a,q/(g-1)*l);let b=new Float32Array(M.length);for(let q=0;q<g;q++)for(let $=0;$<c;$++){let j=0,H=0;for(let ut=-2;ut<=2;ut++)for(let Mt=-2;Mt<=2;Mt++){let Bt=$+Mt,_t=q+ut;Bt>=0&&_t>=0&&Bt<c&&_t<g&&(j+=M[_t*c+Bt],H++)}b[q*c+$]=j/H}let w=!1,I=q=>{let $=document.createElement("canvas");$.width=c,$.height=g;let j=$.getContext("2d"),H=j.createImageData(c,g);for(let ut=0;ut<b.length;ut++){let Mt=Math.round(255*Math.max(0,Math.min(1,q(b[ut]))));H.data[4*ut]=H.data[4*ut+1]=H.data[4*ut+2]=Mt,H.data[4*ut+3]=255,b[ut]>.5&&(w=!0)}return j.putImageData(H,0,0),new ri($)},O=I(q=>1-be(.3,.55,q)),k=I(q=>1-Math.min(1,Math.abs(q-.45)/.07));if(!w){O.dispose(),k.dispose();return}let D=(q,$,j)=>new Nn({color:q,transparent:!0,opacity:0,alphaMap:$,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-j,polygonOffsetUnits:-j*2}),F=new re(Ct,D(855309,O,3)),Z=new re(Ct,D(16777215,k,4));F.renderOrder=2,Z.renderOrder=3,et.add(F),et.add(Z),nr.push(F,Z);let W=performance.now();nr.fade=q=>{let $=(q-W)/1e3,j=$<.35?$/.35:$<2.2?1:Math.max(0,1-($-2.2)/1.2);F.material.opacity=.5*j,Z.material.opacity=.95*j,Ie=!0,j<=0&&$>1&&(nr.fade=null,nr.splice(0).forEach(H=>{et.remove(H),H.material.alphaMap.dispose(),H.material.dispose()}))}}function fm(o,c,g){Cr&&(Cr.dur=0,Ed(performance.now()));let M=le,b=le,w=z.a;le=o.hGrid,o.EF&&o.EF.a.length===z.a.length&&(z.a=o.EF.a);let I=(H,ut)=>zo(le,H+a/2,ut+l/2)-zo(b,H+a/2,ut+l/2),O=new Set,k=new Oe,D=[],F=[];et.traverse(H=>{if(!(H.isMesh||H.isLine||H.isPoints)||H.userData.fix||H.geometry===Ct)return;if(H.userData.wall){F.push(H);return}if(H.isInstancedMesh){let _t=[];for(let Yt=0;Yt<H.count;Yt++)H.getMatrixAt(Yt,k),_t.push(I(k.elements[12],k.elements[14]));D.push(Yt=>{for(let Ot=0;Ot<H.count;Ot++)H.getMatrixAt(Ot,k),k.elements[13]+=_t[Ot]*Yt,H.setMatrixAt(Ot,k);H.instanceMatrix.needsUpdate=!0});return}let ut=H.position;if(H.geometry&&H.geometry.attributes.position&&ut.lengthSq()<1e-9&&H.parent&&H.parent.position.lengthSq()<1e-9){if(O.has(H.geometry))return;O.add(H.geometry);let _t=H.geometry.attributes.position,Yt=new Float32Array(_t.count),Ot=!1;for(let te=0;te<_t.count;te++)Yt[te]=I(_t.getX(te),_t.getZ(te)),Math.abs(Yt[te])>1e-4&&(Ot=!0);Ot&&D.push(te=>{for(let ge=0;ge<_t.count;ge++)_t.setY(ge,_t.getY(ge)+Yt[ge]*te);_t.needsUpdate=!0,H.geometry.computeBoundingSphere()});return}let Bt=I(ut.x,ut.z);Math.abs(Bt)>1e-4&&D.push(_t=>{ut.y+=Bt*_t})}),qi.forEach(H=>{if(H.el.classList.contains("side"))return;let ut=I(H.v.x,H.v.z);Math.abs(ut)>1e-4&&D.push(Mt=>{H.v.y+=ut*Mt})});let Z=[];(c.notes||[]).forEach(H=>{H.e!=null&&yh[H.k]!==H.e&&Z.push(H),yh[H.k]=H.e}),Cr={t0:performance.now(),dur:700,f:0,old:M,ops:D,walls:F,done:()=>dm(g||!Z.length?null:(H,ut)=>{let Mt=me+3,Bt=(Math.round(ut/l*(z.h-1))*z.w+Math.round(H/a*(z.w-1)))*Mt,_t=0;if(w!==z.a)for(let Yt=0;Yt<me;Yt++)_t=Math.max(_t,Math.abs(z.a[Bt+Yt]-w[Bt+Yt]));return Math.min(1,Math.abs(zo(le,H,ut)-zo(b,H,ut))/1.5+_t*4)})},Ie=!0;let W={},q=[];(o.tiles||[]).concat(er?er.list.slice(er.i):[]).forEach(H=>{W[H.k]||(W[H.k]=1,q.push(H))});let $=Z.length?Z:c.notes.filter(H=>H.e!=null),j=H=>{let ut=1e9;return $.forEach(Mt=>{ut=Math.min(ut,Math.hypot(Mt.x-H.x,Mt.y-H.y))}),ut};q.forEach(H=>{H.d=j(H)}),q.sort((H,ut)=>H.d-ut.d),er=q.length?{G:o,list:q,i:0,up:0}:null}function pm(o){let c=er;if(!c)return;let g=performance.now(),M=Math.min(400,Math.max(14,c.last?(o-c.last)*.6:14));for(c.last=o;c.i<c.list.length&&performance.now()-g<M;){try{c.G.paintTiles([c.list[c.i]])}catch{}c.i++}let b=c.i>=c.list.length;(b||o-c.up>140)&&(c.up=o,Je.needsUpdate=!0,Qe.normalMap&&(Qe.normalMap.needsUpdate=!0),Qe.userData.mt&&(Qe.userData.mt.needsUpdate=!0),Ie=!0),b&&(er=null)}function mm(o){return p||!Rr||!o?Promise.resolve(!1):new Promise(c=>{setTimeout(()=>{if(!Rr)return c(!1);let M=null;if(!ws){let b=w=>{if(!w)return null;let I=document.createElement("canvas");return I.width=w.width,I.height=w.height,I.getContext("2d").drawImage(w,0,0),I};ws={tcv:b(Je.image),ncv:Qe.normalMap?b(Qe.normalMap.image):null,mcv:Qe.userData.mt?b(Qe.userData.mt.image):null},Je.image=ws.tcv,ws.ncv&&(Qe.normalMap.image=ws.ncv),ws.mcv&&(Qe.userData.mt.image=ws.mcv)}try{M=Kc(document.createElement("div"),Object.assign({},o,{dataView:t.dataView,__ground:1,__into:ws,__prev:{hGrid:le,EF:z},__hneu:ht}))}catch{M=null}if(!M||!M.hGrid||M.hGrid.length!==le.length)return c(!1);fm(M,o,o.__quick),c(!0)},30)})}function gm(o){xr.forEach(c=>{let g=!o||c.q===o;c.st.visible=c.hd.visible=g,c.sp&&(c.sp.visible=g),c.lo.off=!g,c.lo.el.style.opacity=g?"":"0",c.lo.el.style.pointerEvents=g?"":"none"}),Ie=!0}let Pr=null,La=null;function xm(o){if(o&&o.print&&La==null?(La=Fn.classList.contains("shut")?1:0,Fn.classList.add("shut"),hi=!0,_n()):!o&&La!=null&&(La||Fn.classList.remove("shut"),La=null,_n()),Lt.forEach(I=>{I.visible=!(o&&o.print)}),gs.visible=!(o&&o.bg),!o){Pr&&(et.background=Pr,Pr=null),ye=!1,$s(),hi=!1;return}hi=!0,ye=!!o.bg,Pr=Pr||et.background,et.background=o.bg?new xe(o.bg):Pr;let c=(o.az||0)*Math.PI/180,g=(o.el||41.3)*Math.PI/180,M=new G(Math.sin(c)*Math.cos(g),Math.sin(g),Math.cos(c)*Math.cos(g)),b=Math.tan(Q.fov*Math.PI/360),w=(I,O)=>{Q.position.copy(I).addScaledVector(M,O),mt.target.copy(I),Q.lookAt(I),Q.updateMatrixWorld()};if(o.at){let I=o.at[0],O=o.at[1];w(new G(Tt(I),Wt(I,O),kt(O)),Math.max(mt.minDistance,(o.span||190)/2/(b*Q.aspect)))}else{let I=new G(0,(ue+br)/2,0),O=440,k=o.bg?[]:Uo.slice();if(o.bg)for(let D=0;D<=12;D++)[[D/12*a,0],[D/12*a,l/2],[D/12*a,l],[0,D/12*l],[a,D/12*l]].forEach(F=>k.push(new G(Tt(F[0]),Wt(F[0],F[1])+(F[1]?0:10),kt(F[1]))));for(let D=1;D<16;D++)for(let F=1;F<12;F++){let Z=D/16*a,W=F/12*l;k.push(new G(Tt(Z),Wt(Z,W),kt(W)))}for(let D=0;D<8;D++){w(I,O);let F=9,Z=-9,W=9,q=-9;k.forEach(H=>{let ut=H.clone().project(Q);F=Math.min(F,ut.x),Z=Math.max(Z,ut.x),W=Math.min(W,ut.y),q=Math.max(q,ut.y)});let $=new G(0,1,0).applyQuaternion(Q.quaternion),j=new G(1,0,0).applyQuaternion(Q.quaternion);I.add($.multiplyScalar((W+q)/2*b*O)).add(j.multiplyScalar((F+Z)/2*b*O*Q.aspect)),O*=Math.max(Z-F,(q-W)/(o.band||1))/2/.96}w(I,O)}mt.update(),Ie=!0}function _m(){let o=t.notes.map(w=>[w.x,w.y,1]).concat([[t.GOAL.x,t.GOAL.y,Math.max(4,t.notes.length/5)]]),c=null,g=46*Math.PI/180,M=Math.tan(g),b=Math.max(1,br-Ne);for(let w=0;w<360;w+=15){if(Math.abs(Math.sin(w*Math.PI/180))>.51)continue;let I=w*Math.PI/180,O=Math.sin(I),k=Math.cos(I),D=0,F=0,Z=0,W=0;o.forEach($=>{F+=$[2];let j=Wt($[0],$[1])+5;for(let H=4;H<420;H+=4){let ut=$[0]+O*H,Mt=$[1]+k*H;if(ut<0||Mt<0||ut>a||Mt>l)break;if(Wt(ut,Mt)>j+H*M)return}D+=$[2]});for(let $=-1;$<=1;$+=.05){let j=a/2+k*$*a/2,H=l/2-O*$*l/2;for(;j>=0&&H>=0&&j<=a&&H<=l;j+=O*3,H+=k*3);Z+=Wt(Math.max(0,Math.min(a,j)),Math.max(0,Math.min(l,H)))-Ne,W++}let q=D/F-.75*Z/W/b-.4*Math.abs(O)-4e-4*Math.min(w,360-w);(!c||q>c.sc)&&(c={sc:q,az:w,seen:D/F})}return c}return{emo:um,cluster:En,loops:dn,hoses:kp,_pose:xm,_best:_m,_spots(){return{n:t.notes.map(o=>[o.x,o.y,o.e]),start:[t.START.x,t.START.y],goal:[t.GOAL.x,t.GOAL.y]}},hoseCount(){return vr},focusQ:gm,tour:oh,touring(){return!!hn},paused(){return!!hn&&hn.paused!=null},hl(o){Kt||(Ft.forEach((c,g)=>c.el.classList.toggle("on",g===o)),at.length&&nt(o))},setWay(o){o!==Sa&&(Sa=o,tn&&$i(),th(),gh())},walk(o){md(o)},walking(){return tn?{k:tn.k,i:tn.i,n:tn.st.length-1,names:tn.names.map(o=>typeof o=="string"?o:o.k)}:null},walkStep(o){vs(o)},walkEnd(){$i()},hoverWay(o){Yi(o)},_isFs(){return d.classList.contains("fs")},_fsClose(){d.classList.contains("fs")&&Xn.onclick()},_fsOpen(){d.classList.contains("fs")||Xn.click()},repaint:mm,snap(){return Et(),U.domElement.toDataURL("image/jpeg",.85)},height(){return d.offsetHeight},dispose:bd}}var Zu=new Map;function Bp(i){if(!i||i.elev!==void 0)return Promise.resolve();let t=[i.X0,i.Y0,i.k].map(e=>(+e).toFixed(7)).join("|");return Zu.has(t)||Zu.set(t,Bv(i)),Ju.has(t)||Ju.set(t,Fv(i)),Promise.all([Zu.get(t).then(e=>{i.elev=e},()=>{i.elev=null}),Ju.get(t).then(e=>{i.ref=e},()=>{i.ref=null})])}var Ju=new Map;function Fv(i){let s=Math.round(1082.3529411764705),r=340/i.k,a=Math.max(1,Math.min(18,Math.round(Math.log2(1600*1.3/r)))),l,h,u,f,p=()=>{let x=2**a;l=Math.floor(i.X0*x/256),h=Math.floor((i.X0+r)*x/256),u=Math.floor(i.Y0*x/256),f=Math.floor((i.Y0+230/i.k)*x/256)};for(p();(h-l+1)*(f-u+1)>64&&a>1;)a--,p();let m=2**a,d=1600/(r*m),y=s/(230/i.k*m),T="https://server.arcgisonline.com/ArcGIS/rest/services/Reference/",_=x=>new Promise(R=>{let N=document.createElement("canvas");N.width=1600,N.height=s;let C=N.getContext("2d"),B=(h-l+1)*(f-u+1),L=0,v=!1,A=()=>{!v&&--B<=0&&(v=!0,R(L?N:null))};setTimeout(()=>{v||(v=!0,R(L?N:null))},12e3);for(let K=l;K<=h;K++)for(let V=u;V<=f;V++){let J=new Image;J.crossOrigin="anonymous",J.onload=()=>{try{C.drawImage(J,(K*256-i.X0*m)*d,(V*256-i.Y0*m)*y,256*d+1,256*y+1),L++}catch{}A()},J.onerror=A,J.src=T+x+"/MapServer/tile/"+a+"/"+V+"/"+K}});return Promise.all([_("World_Transportation"),_("World_Boundaries_and_Places")]).then(([x,R])=>{if(!x&&!R)return null;let N=document.createElement("canvas");N.width=1600,N.height=s;let C=N.getContext("2d");return[x,R].forEach(B=>{B&&C.drawImage(B,0,0)}),N})}function Bv(i){let n=340/i.k,s=Math.max(1,Math.min(15,Math.round(Math.log2(640/n)))),r,a,l,h,u=()=>{let _=2**s;r=Math.floor(i.X0*_/256),a=Math.floor((i.X0+n)*_/256),l=Math.floor(i.Y0*_/256),h=Math.floor((i.Y0+230/i.k)*_/256)};for(u();(a-r+1)*(h-l+1)>36&&s>1;)s--,u();let f=2**s,p=(a-r+1)*256,m=(h-l+1)*256,d=document.createElement("canvas");d.width=p,d.height=m;let y=d.getContext("2d",{willReadFrequently:!0}),T=(a-r+1)*(h-l+1);return new Promise(_=>{let x=T,R=0,N=!1,C=()=>{if(N)return;if(N=!0,R<T)return _(null);let B;try{B=y.getImageData(0,0,p,m).data}catch{return _(null)}let L=new Float32Array(p*m);for(let J=0,tt=0;J<L.length;J++,tt+=4)L[J]=B[tt]*256+B[tt+1]+B[tt+2]/256-32768;let v=(J,tt)=>{let lt=Math.max(0,Math.min(p-1.001,(i.X0+J/i.k)*f-r*256)),X=Math.max(0,Math.min(m-1.001,(i.Y0+tt/i.k)*f-l*256)),ot=lt|0,ht=X|0,rt=lt-ot,vt=X-ht,ct=(xt,yt)=>L[yt*p+xt];return ct(ot,ht)*(1-rt)*(1-vt)+ct(ot+1,ht)*rt*(1-vt)+ct(ot,ht+1)*(1-rt)*vt+ct(ot+1,ht+1)*rt*vt},A=1e9,K=-1e9;for(let J=0;J<=40;J++)for(let tt=0;tt<=60;tt++){let lt=v(tt/60*340,J/40*230);A=Math.min(A,lt),K=Math.max(K,lt)}if(!isFinite(A)||K-A>9e3)return _(null);let V=(J,tt)=>v(J,tt)-A;V.lo=A,V.hi=K,_(V)};setTimeout(C,12e3);for(let B=r;B<=a;B++)for(let L=l;L<=h;L++){let v=new Image;v.crossOrigin="anonymous",v.onload=()=>{try{y.drawImage(v,(B-r)*256,(L-l)*256),R++}catch{}--x===0&&C()},v.onerror=()=>{--x===0&&C()},v.src="https://s3.amazonaws.com/elevation-tiles-prod/terrarium/"+s+"/"+B+"/"+L+".png"}})}var Op=!1,Fp=["setWay","focusQ","cluster","loops","hoses"];function kv(i,t){if(!t||!t.place||t.__ground)return Kc(i,t);let e=document.createElement("div");i.appendChild(e);let n={},s=null,r=!1,a=l=>{if(r||!s||!!l==!!t.dataView)return;Op=!!l;let h=s._isFs();h&&s._fsClose(),s.dispose(),e.innerHTML="",t.dataView=!!l,Promise.resolve(l?Bp(t.place):null).then(()=>{if(!r){if(s=Kc(e,t),t.__after)try{t.__after(e)}catch{}Fp.forEach(u=>{if(n[u]&&s[u])try{s[u](...n[u])}catch{}}),h&&s._fsOpen()}})};return t.__tog=a,t.dataView=Op,s=Kc(e,t),new Proxy({},{get(l,h){if(h==="dispose")return()=>{r=!0,s&&s.dispose()};if(Fp.includes(h))return(...f)=>(n[h]=f,s[h](...f));let u=s[h];return typeof u=="function"?u.bind(s):u},has(l,h){return h in s}})}window.gsmRelief={mount:kv,prep:Bp,version:"r4"};})();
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
