(()=>{var tc="187",Ws={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Xs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ff=0,nu=1,pf=2;var ur=1,ec=2,ha=3,qs=0,An=1,Hn=2,dr=0,ua=1,iu=2,su=3,ru=4,mf=5;var fr=100,gf=101,xf=102,_f=103,yf=104,vf=200,Mf=201,Sf=202,bf=203,au=204,ou=205,Ef=206,wf=207,Tf=208,Af=209,Rf=210,Cf=211,Pf=212,If=213,Lf=214,gl=0,xl=1,_l=2,$r=3,yl=4,vl=5,Ml=6,Sl=7,lu=0,Nf=1,Df=2,Vi=0,cu=1,hu=2,uu=3,xo=4,du=5,fu=6,pu=7;var mu=300,pr=301,da=302,nc=303,ic=304,bl=1e3,zi=1001,El=1002,gn=1003,Uf=1004;var _o=1005;var kn=1006,sc=1007;var ds=1008;var qn=1009,gu=1010,xu=1011,fa=1012,rc=1013,Ri=1014,yi=1015,Ci=1016,ac=1017,oc=1018,mr=1020,_u=35902,yu=35899,vu=1021,Mu=1022,Pi=1023,rs=1026,fs=1027,lc=1028,cc=1029,Ys=1030,hc=1031;var uc=1033,yo=33776,vo=33777,Mo=33778,So=33779,dc=35840,fc=35841,pc=35842,mc=35843,gc=36196,xc=37492,_c=37496,yc=37488,vc=37489,bo=37490,Mc=37491,Sc=37808,bc=37809,Ec=37810,wc=37811,Tc=37812,Ac=37813,Rc=37814,Cc=37815,Pc=37816,Ic=37817,Lc=37818,Nc=37819,Dc=37820,Uc=37821,Oc=36492,Fc=36494,Bc=36495,kc=36283,zc=36284,Eo=36285,Hc=36286;var Ja=2300,wl=2301,pl=2302,Zh=2303,Jh=2400,$h=2401,Kh=2402;var Of=3200;var Gc=0,Ff=1,ps="",on="srgb",$a="srgb-linear",Ka="linear",He="srgb";var ml=7680;var Bf=519,kf=512,zf=513,Hf=514,Su=515,Gf=516,Vf=517,bu=518,Eu=519,Wf=35044;var wu="300 es",mi=2e3,Kr=2001;function Lm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Nm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ja(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xf(){let i=ja("canvas");return i.style.display="block",i}var Nd={},jr=null;function Tu(...i){let t="THREE."+i.shift();jr?jr("log",t,...i):console.log(t,...i)}function qf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ce(...i){i=qf(i);let t="THREE."+i.shift();if(jr)jr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ge(...i){i=qf(i);let t="THREE."+i.shift();if(jr)jr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Wa(...i){let t=i.join(" ");t in Nd||(Nd[t]=!0,ce(...i))}function Yf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Zf={[gl]:gl,[_l]:Ml,[yl]:yl,[$r]:vl,[xl]:xl,[Ml]:_l,[Sl]:Sl,[vl]:$r},Ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dd=1234567,Xa=Math.PI/180,Qr=180/Math.PI;function pa(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]+"-"+In[t&255]+In[t>>8&255]+"-"+In[t>>16&15|64]+In[t>>24&255]+"-"+In[e&63|128]+In[e>>8&255]+"-"+In[e>>16&255]+In[e>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function Te(i,t,e){return Math.max(t,Math.min(e,i))}function Au(i,t){return(i%t+t)%t}function Dm(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Um(i,t,e){return i!==t?(e-i)/(t-i):0}function qa(i,t,e){return(1-e)*i+e*t}function Om(i,t,e,n){return qa(i,t,1-Math.exp(-e*n))}function Fm(i,t=1){return t-Math.abs(Au(i,t*2)-t)}function Bm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function km(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function zm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Hm(i,t){return i+Math.random()*(t-i)}function Gm(i){return i*(.5-Math.random())}function Vm(i){i!==void 0&&(Dd=i);let t=Dd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Wm(i){return i*Xa}function Xm(i){return i*Qr}function qm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Ym(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ru(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Zm(i,t,e,n,s){let r=Math.cos,a=Math.sin,l=r(e/2),h=a(e/2),u=r((t+n)/2),f=a((t+n)/2),p=r((t-n)/2),m=a((t-n)/2),d=r((n-t)/2),y=a((n-t)/2);switch(s){case"XYX":i.set(l*f,h*p,h*m,l*u);break;case"YZY":i.set(h*m,l*f,h*p,l*u);break;case"ZXZ":i.set(h*p,h*m,l*f,l*u);break;case"XZX":i.set(l*f,h*y,h*d,l*u);break;case"YXY":i.set(h*d,l*f,h*y,l*u);break;case"ZYZ":i.set(h*y,h*d,l*f,l*u);break;default:ce("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Cu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jf(i,t){if(t.constructor===Float32Array)return i;let e=Cu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function $f(i,t){if(t.constructor===Float32Array)return i;let e=Cu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Pu={DEG2RAD:Xa,RAD2DEG:Qr,generateUUID:pa,clamp:Te,euclideanModulo:Au,mapLinear:Dm,inverseLerp:Um,lerp:qa,damp:Om,pingpong:Fm,smoothstep:Bm,smootherstep:km,randInt:zm,randFloat:Hm,randFloatSpread:Gm,seededRandom:Vm,degToRad:Wm,radToDeg:Xm,isPowerOfTwo:qm,ceilPowerOfTwo:Ym,floorPowerOfTwo:Ru,setQuaternionFromProperEuler:Zm,normalize:$f,denormalize:Jf},$t=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ii=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let h=n[s+0],u=n[s+1],f=n[s+2],p=n[s+3],m=r[a+0],d=r[a+1],y=r[a+2],T=r[a+3];if(p!==T||h!==m||u!==d||f!==y){let _=h*m+u*d+f*y+p*T;_<0&&(m=-m,d=-d,y=-y,T=-T,_=-_);let x=1-l;if(_<.9995){let R=Math.acos(_),O=Math.sin(R);x=Math.sin(x*R)/O,l=Math.sin(l*R)/O,h=h*x+m*l,u=u*x+d*l,f=f*x+y*l,p=p*x+T*l}else{h=h*x+m*l,u=u*x+d*l,f=f*x+y*l,p=p*x+T*l;let R=1/Math.sqrt(h*h+u*u+f*f+p*p);h*=R,u*=R,f*=R,p*=R}}t[e]=h,t[e+1]=u,t[e+2]=f,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],h=n[s+1],u=n[s+2],f=n[s+3],p=r[a],m=r[a+1],d=r[a+2],y=r[a+3];return t[e]=l*y+f*p+h*d-u*m,t[e+1]=h*y+f*m+u*p-l*d,t[e+2]=u*y+f*d+l*m-h*p,t[e+3]=f*y-l*p-h*m-u*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,h=Math.sin,u=l(n/2),f=l(s/2),p=l(r/2),m=h(n/2),d=h(s/2),y=h(r/2);switch(a){case"XYZ":this._x=m*f*p+u*d*y,this._y=u*d*p-m*f*y,this._z=u*f*y+m*d*p,this._w=u*f*p-m*d*y;break;case"YXZ":this._x=m*f*p+u*d*y,this._y=u*d*p-m*f*y,this._z=u*f*y-m*d*p,this._w=u*f*p+m*d*y;break;case"ZXY":this._x=m*f*p-u*d*y,this._y=u*d*p+m*f*y,this._z=u*f*y+m*d*p,this._w=u*f*p-m*d*y;break;case"ZYX":this._x=m*f*p-u*d*y,this._y=u*d*p+m*f*y,this._z=u*f*y-m*d*p,this._w=u*f*p+m*d*y;break;case"YZX":this._x=m*f*p+u*d*y,this._y=u*d*p+m*f*y,this._z=u*f*y-m*d*p,this._w=u*f*p-m*d*y;break;case"XZY":this._x=m*f*p-u*d*y,this._y=u*d*p-m*f*y,this._z=u*f*y+m*d*p,this._w=u*f*p+m*d*y;break;default:ce("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],h=e[9],u=e[2],f=e[6],p=e[10],m=n+l+p;if(m>0){let d=.5/Math.sqrt(m+1);this._w=.25/d,this._x=(f-h)*d,this._y=(r-u)*d,this._z=(a-s)*d}else if(n>l&&n>p){let d=2*Math.sqrt(1+n-l-p);this._w=(f-h)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+u)/d}else if(l>p){let d=2*Math.sqrt(1+l-n-p);this._w=(r-u)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(h+f)/d}else{let d=2*Math.sqrt(1+p-n-l);this._w=(a-s)/d,this._x=(r+u)/d,this._y=(h+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,h=e._y,u=e._z,f=e._w;return this._x=n*f+a*l+s*u-r*h,this._y=s*f+a*h+r*l-n*u,this._z=r*f+a*u+n*h-s*l,this._w=a*f-n*l-s*h-r*u,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let h=1-e;if(l<.9995){let u=Math.acos(l),f=Math.sin(u);h=Math.sin(h*u)/f,e=Math.sin(e*u)/f,this._x=this._x*h+n*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+a*e,this._onChangeCallback()}else this._x=this._x*h+n*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ud.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ud.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,h=t.w,u=2*(a*s-l*n),f=2*(l*e-r*s),p=2*(r*n-a*e);return this.x=e+h*u+a*p-l*f,this.y=n+h*f+l*u-r*p,this.z=s+h*p+r*f-a*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,h=e.z;return this.x=s*h-r*l,this.y=r*a-n*h,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Eh.copy(this).projectOnVector(t),this.sub(Eh)}reflect(t){return this.sub(Eh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Eh=new W,Ud=new ii,ye=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,l,h,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,h,u)}set(t,e,n,s,r,a,l,h,u){let f=this.elements;return f[0]=t,f[1]=s,f[2]=l,f[3]=e,f[4]=r,f[5]=h,f[6]=n,f[7]=a,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],h=n[6],u=n[1],f=n[4],p=n[7],m=n[2],d=n[5],y=n[8],T=s[0],_=s[3],x=s[6],R=s[1],O=s[4],C=s[7],z=s[2],N=s[5],v=s[8];return r[0]=a*T+l*R+h*z,r[3]=a*_+l*O+h*N,r[6]=a*x+l*C+h*v,r[1]=u*T+f*R+p*z,r[4]=u*_+f*O+p*N,r[7]=u*x+f*C+p*v,r[2]=m*T+d*R+y*z,r[5]=m*_+d*O+y*N,r[8]=m*x+d*C+y*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],h=t[6],u=t[7],f=t[8];return e*a*f-e*l*u-n*r*f+n*l*h+s*r*u-s*a*h}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],h=t[6],u=t[7],f=t[8],p=f*a-l*u,m=l*h-f*r,d=u*r-a*h,y=e*p+n*m+s*d;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/y;return t[0]=p*T,t[1]=(s*u-f*n)*T,t[2]=(l*n-s*a)*T,t[3]=m*T,t[4]=(f*e-s*h)*T,t[5]=(s*r-l*e)*T,t[6]=d*T,t[7]=(n*h-u*e)*T,t[8]=(a*e-n*r)*T,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let h=Math.cos(r),u=Math.sin(r);return this.set(n*h,n*u,-n*(h*a+u*l)+a+t,-s*u,s*h,-s*(-u*a+h*l)+l+e,0,0,1),this}scale(t,e){return Wa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wh.makeScale(t,e)),this}rotate(t){return Wa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wh.makeRotation(-t)),this}translate(t,e){return Wa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},wh=new ye,Od=new ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fd=new ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jm(){let i={enabled:!0,workingColorSpace:$a,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===He&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===He&&(s.r=Jr(s.r),s.g=Jr(s.g),s.b=Jr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ps?Ka:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$a]:{primaries:t,whitePoint:n,transfer:Ka,toXYZ:Od,fromXYZ:Fd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:t,whitePoint:n,transfer:He,toXYZ:Od,fromXYZ:Fd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}var De=Jm();function ss(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Jr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ur,Tl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ur===void 0&&(Ur=ja("canvas")),Ur.width=t.width,Ur.height=t.height;let s=Ur.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ur}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ja("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ss(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ss(e[n]/255)*255):e[n]=ss(e[n]);return{data:e,width:t.width,height:t.height}}else return ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$m=0,ta=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=pa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Th(s[a].image)):r.push(Th(s[a]))}else r=Th(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Th(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Tl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ce("Texture: Unable to serialize Texture."),{})}var Km=0,Ah=new W,zn=class i extends Ti{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=zi,s=zi,r=kn,a=ds,l=Pi,h=qn,u=i.DEFAULT_ANISOTROPY,f=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=pa(),this.name="",this.source=new ta(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=h,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ah).x}get height(){return this.source.getSize(Ah).y}get depth(){return this.source.getSize(Ah).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ce(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bl:t.x=t.x-Math.floor(t.x);break;case zi:t.x=t.x<0?0:1;break;case El:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bl:t.y=t.y-Math.floor(t.y);break;case zi:t.y=t.y<0?0:1;break;case El:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=mu;zn.DEFAULT_ANISOTROPY=1;var nn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,h=t.elements,u=h[0],f=h[4],p=h[8],m=h[1],d=h[5],y=h[9],T=h[2],_=h[6],x=h[10];if(Math.abs(f-m)<.01&&Math.abs(p-T)<.01&&Math.abs(y-_)<.01){if(Math.abs(f+m)<.1&&Math.abs(p+T)<.1&&Math.abs(y+_)<.1&&Math.abs(u+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let O=(u+1)/2,C=(d+1)/2,z=(x+1)/2,N=(f+m)/4,v=(p+T)/4,A=(y+_)/4;return O>C&&O>z?O<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(O),s=N/n,r=v/n):C>z?C<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),n=N/s,r=A/s):z<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(z),n=v/r,s=A/r),this.set(n,s,r,e),this}let R=Math.sqrt((_-y)*(_-y)+(p-T)*(p-T)+(m-f)*(m-f));return Math.abs(R)<.001&&(R=1),this.x=(_-y)/R,this.y=(p-T)/R,this.z=(m-f)/R,this.w=Math.acos((u+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this.w=Te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this.w=Te(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Al=class extends Ti{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new nn(0,0,t,e),this.scissorTest=!1,this.viewport=new nn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new zn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:kn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ta(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends Al{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qa=class extends zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rl=class extends zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Be=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,l,h,u,f,p,m,d,y,T,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,h,u,f,p,m,d,y,T,_)}set(t,e,n,s,r,a,l,h,u,f,p,m,d,y,T,_){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=l,x[13]=h,x[2]=u,x[6]=f,x[10]=p,x[14]=m,x[3]=d,x[7]=y,x[11]=T,x[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Or.setFromMatrixColumn(t,0).length(),r=1/Or.setFromMatrixColumn(t,1).length(),a=1/Or.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),h=Math.cos(s),u=Math.sin(s),f=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let m=a*f,d=a*p,y=l*f,T=l*p;e[0]=h*f,e[4]=-h*p,e[8]=u,e[1]=d+y*u,e[5]=m-T*u,e[9]=-l*h,e[2]=T-m*u,e[6]=y+d*u,e[10]=a*h}else if(t.order==="YXZ"){let m=h*f,d=h*p,y=u*f,T=u*p;e[0]=m+T*l,e[4]=y*l-d,e[8]=a*u,e[1]=a*p,e[5]=a*f,e[9]=-l,e[2]=d*l-y,e[6]=T+m*l,e[10]=a*h}else if(t.order==="ZXY"){let m=h*f,d=h*p,y=u*f,T=u*p;e[0]=m-T*l,e[4]=-a*p,e[8]=y+d*l,e[1]=d+y*l,e[5]=a*f,e[9]=T-m*l,e[2]=-a*u,e[6]=l,e[10]=a*h}else if(t.order==="ZYX"){let m=a*f,d=a*p,y=l*f,T=l*p;e[0]=h*f,e[4]=y*u-d,e[8]=m*u+T,e[1]=h*p,e[5]=T*u+m,e[9]=d*u-y,e[2]=-u,e[6]=l*h,e[10]=a*h}else if(t.order==="YZX"){let m=a*h,d=a*u,y=l*h,T=l*u;e[0]=h*f,e[4]=T-m*p,e[8]=y*p+d,e[1]=p,e[5]=a*f,e[9]=-l*f,e[2]=-u*f,e[6]=d*p+y,e[10]=m-T*p}else if(t.order==="XZY"){let m=a*h,d=a*u,y=l*h,T=l*u;e[0]=h*f,e[4]=-p,e[8]=u*f,e[1]=m*p+T,e[5]=a*f,e[9]=d*p-y,e[2]=y*p-d,e[6]=l*f,e[10]=T*p+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jm,t,Qm)}lookAt(t,e,n){let s=this.elements;return Qn.subVectors(t,e),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),Ls.crossVectors(n,Qn),Ls.lengthSq()===0&&(Math.abs(n.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),Ls.crossVectors(n,Qn)),Ls.normalize(),Xo.crossVectors(Qn,Ls),s[0]=Ls.x,s[4]=Xo.x,s[8]=Qn.x,s[1]=Ls.y,s[5]=Xo.y,s[9]=Qn.y,s[2]=Ls.z,s[6]=Xo.z,s[10]=Qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],h=n[8],u=n[12],f=n[1],p=n[5],m=n[9],d=n[13],y=n[2],T=n[6],_=n[10],x=n[14],R=n[3],O=n[7],C=n[11],z=n[15],N=s[0],v=s[4],A=s[8],Q=s[12],X=s[1],$=s[5],tt=s[9],ct=s[13],q=s[2],ht=s[6],ft=s[10],at=s[14],St=s[3],dt=s[7],vt=s[11],Mt=s[15];return r[0]=a*N+l*X+h*q+u*St,r[4]=a*v+l*$+h*ht+u*dt,r[8]=a*A+l*tt+h*ft+u*vt,r[12]=a*Q+l*ct+h*at+u*Mt,r[1]=f*N+p*X+m*q+d*St,r[5]=f*v+p*$+m*ht+d*dt,r[9]=f*A+p*tt+m*ft+d*vt,r[13]=f*Q+p*ct+m*at+d*Mt,r[2]=y*N+T*X+_*q+x*St,r[6]=y*v+T*$+_*ht+x*dt,r[10]=y*A+T*tt+_*ft+x*vt,r[14]=y*Q+T*ct+_*at+x*Mt,r[3]=R*N+O*X+C*q+z*St,r[7]=R*v+O*$+C*ht+z*dt,r[11]=R*A+O*tt+C*ft+z*vt,r[15]=R*Q+O*ct+C*at+z*Mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],h=t[9],u=t[13],f=t[2],p=t[6],m=t[10],d=t[14],y=t[3],T=t[7],_=t[11],x=t[15],R=h*d-u*m,O=l*d-u*p,C=l*m-h*p,z=a*d-u*f,N=a*m-h*f,v=a*p-l*f;return e*(T*R-_*O+x*C)-n*(y*R-_*z+x*N)+s*(y*O-T*z+x*v)-r*(y*C-T*N+_*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],h=t[2],u=t[6],f=t[10];return e*(a*f-l*u)-n*(r*f-l*h)+s*(r*u-a*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],h=t[6],u=t[7],f=t[8],p=t[9],m=t[10],d=t[11],y=t[12],T=t[13],_=t[14],x=t[15],R=e*l-n*a,O=e*h-s*a,C=e*u-r*a,z=n*h-s*l,N=n*u-r*l,v=s*u-r*h,A=f*T-p*y,Q=f*_-m*y,X=f*x-d*y,$=p*_-m*T,tt=p*x-d*T,ct=m*x-d*_,q=R*ct-O*tt+C*$+z*X-N*Q+v*A;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ht=1/q;return t[0]=(l*ct-h*tt+u*$)*ht,t[1]=(s*tt-n*ct-r*$)*ht,t[2]=(T*v-_*N+x*z)*ht,t[3]=(m*N-p*v-d*z)*ht,t[4]=(h*X-a*ct-u*Q)*ht,t[5]=(e*ct-s*X+r*Q)*ht,t[6]=(_*C-y*v-x*O)*ht,t[7]=(f*v-m*C+d*O)*ht,t[8]=(a*tt-l*X+u*A)*ht,t[9]=(n*X-e*tt-r*A)*ht,t[10]=(y*N-T*C+x*R)*ht,t[11]=(p*C-f*N-d*R)*ht,t[12]=(l*Q-a*$-h*A)*ht,t[13]=(e*$-n*Q+s*A)*ht,t[14]=(T*O-y*z-_*R)*ht,t[15]=(f*z-p*O+m*R)*ht,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,h=t.z,u=r*a,f=r*l;return this.set(u*a+n,u*l-s*h,u*h+s*l,0,u*l+s*h,f*l+n,f*h-s*a,0,u*h-s*l,f*h+s*a,r*h*h+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,h=e._w,u=r+r,f=a+a,p=l+l,m=r*u,d=r*f,y=r*p,T=a*f,_=a*p,x=l*p,R=h*u,O=h*f,C=h*p,z=n.x,N=n.y,v=n.z;return s[0]=(1-(T+x))*z,s[1]=(d+C)*z,s[2]=(y-O)*z,s[3]=0,s[4]=(d-C)*N,s[5]=(1-(m+x))*N,s[6]=(_+R)*N,s[7]=0,s[8]=(y+O)*v,s[9]=(_-R)*v,s[10]=(1-(m+T))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Or.set(s[0],s[1],s[2]).length(),l=Or.set(s[4],s[5],s[6]).length(),h=Or.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Si.copy(this);let u=1/a,f=1/l,p=1/h;return Si.elements[0]*=u,Si.elements[1]*=u,Si.elements[2]*=u,Si.elements[4]*=f,Si.elements[5]*=f,Si.elements[6]*=f,Si.elements[8]*=p,Si.elements[9]*=p,Si.elements[10]*=p,e.setFromRotationMatrix(Si),n.x=a,n.y=l,n.z=h,this}makePerspective(t,e,n,s,r,a,l=mi,h=!1){let u=this.elements,f=2*r/(e-t),p=2*r/(n-s),m=(e+t)/(e-t),d=(n+s)/(n-s),y,T;if(h)y=r/(a-r),T=a*r/(a-r);else if(l===mi)y=-(a+r)/(a-r),T=-2*a*r/(a-r);else if(l===Kr)y=-a/(a-r),T=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=f,u[4]=0,u[8]=m,u[12]=0,u[1]=0,u[5]=p,u[9]=d,u[13]=0,u[2]=0,u[6]=0,u[10]=y,u[14]=T,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=mi,h=!1){let u=this.elements,f=2/(e-t),p=2/(n-s),m=-(e+t)/(e-t),d=-(n+s)/(n-s),y,T;if(h)y=1/(a-r),T=a/(a-r);else if(l===mi)y=-2/(a-r),T=-(a+r)/(a-r);else if(l===Kr)y=-1/(a-r),T=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=f,u[4]=0,u[8]=0,u[12]=m,u[1]=0,u[5]=p,u[9]=0,u[13]=d,u[2]=0,u[6]=0,u[10]=y,u[14]=T,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Or=new W,Si=new Be,jm=new W(0,0,0),Qm=new W(1,1,1),Ls=new W,Xo=new W,Qn=new W,Bd=new Be,kd=new ii,as=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],h=s[1],u=s[5],f=s[9],p=s[2],m=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(h,u)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Te(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Te(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(m,d),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Te(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-Te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,u),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kd.setFromEuler(this),this.setFromQuaternion(kd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};as.DEFAULT_ORDER="XYZ";var ea=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},tg=0,zd=new W,Fr=new ii,Qi=new Be,qo=new W,Fa=new W,eg=new W,ng=new ii,Hd=new W(1,0,0),Gd=new W(0,1,0),Vd=new W(0,0,1),Wd={type:"added"},ig={type:"removed"},Br={type:"childadded",child:null},Rh={type:"childremoved",child:null},yn=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=pa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new as,n=new ii,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new ye}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fr.setFromAxisAngle(t,e),this.quaternion.multiply(Fr),this}rotateOnWorldAxis(t,e){return Fr.setFromAxisAngle(t,e),this.quaternion.premultiply(Fr),this}rotateX(t){return this.rotateOnAxis(Hd,t)}rotateY(t){return this.rotateOnAxis(Gd,t)}rotateZ(t){return this.rotateOnAxis(Vd,t)}translateOnAxis(t,e){return zd.copy(t).applyQuaternion(this.quaternion),this.position.add(zd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hd,t)}translateY(t){return this.translateOnAxis(Gd,t)}translateZ(t){return this.translateOnAxis(Vd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qo.copy(t):qo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(Fa,qo,this.up):Qi.lookAt(qo,Fa,this.up),this.quaternion.setFromRotationMatrix(Qi),s&&(Qi.extractRotation(s.matrixWorld),Fr.setFromRotationMatrix(Qi),this.quaternion.premultiply(Fr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ge("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wd),Br.child=t,this.dispatchEvent(Br),Br.child=null):ge("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ig),Rh.child=t,this.dispatchEvent(Rh),Rh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wd),Br.child=t,this.dispatchEvent(Br),Br.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fa,t,eg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fa,ng,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,h){return l[h.uuid]===void 0&&(l[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let h=l.shapes;if(Array.isArray(h))for(let u=0,f=h.length;u<f;u++){let p=h[u];r(t.shapes,p)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let h=0,u=this.material.length;h<u;h++)l.push(r(t.materials,this.material[h]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let h=this.animations[l];s.animations.push(r(t.animations,h))}}if(e){let l=a(t.geometries),h=a(t.materials),u=a(t.textures),f=a(t.images),p=a(t.shapes),m=a(t.skeletons),d=a(t.animations),y=a(t.nodes);l.length>0&&(n.geometries=l),h.length>0&&(n.materials=h),u.length>0&&(n.textures=u),f.length>0&&(n.images=f),p.length>0&&(n.shapes=p),m.length>0&&(n.skeletons=m),d.length>0&&(n.animations=d),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(l){let h=[];for(let u in l){let f=l[u];delete f.metadata,h.push(f)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};yn.DEFAULT_UP=new W(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ni=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},sg={type:"move"},na=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ni,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ni,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ni,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,h=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){a=!0;for(let T of t.hand.values()){let _=e.getJointPose(T,n),x=this._getHandJoint(u,T);_!==null&&(x.matrix.fromArray(_.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=_.radius),x.visible=_!==null}let f=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],m=f.position.distanceTo(p.position),d=.02,y=.005;u.inputState.pinching&&m>d+y?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&m<=d-y&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(sg)))}return l!==null&&(l.visible=s!==null),h!==null&&(h.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ni;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ns={h:0,s:0,l:0},Yo={h:0,s:0,l:0};function Ch(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var _e=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,De.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=De.workingColorSpace){return this.r=t,this.g=e,this.b=n,De.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=De.workingColorSpace){if(t=Au(t,1),e=Te(e,0,1),n=Te(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ch(a,r,t+1/3),this.g=Ch(a,r,t),this.b=Ch(a,r,t-1/3)}return De.colorSpaceToWorking(this,s),this}setStyle(t,e=on){function n(r){r!==void 0&&parseFloat(r)<1&&ce("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ce("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ce("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){let n=Kf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ce("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}copyLinearToSRGB(t){return this.r=Jr(t.r),this.g=Jr(t.g),this.b=Jr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return De.workingToColorSpace(Ln.copy(this),t),Math.round(Te(Ln.r*255,0,255))*65536+Math.round(Te(Ln.g*255,0,255))*256+Math.round(Te(Ln.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=De.workingColorSpace){De.workingToColorSpace(Ln.copy(this),e);let n=Ln.r,s=Ln.g,r=Ln.b,a=Math.max(n,s,r),l=Math.min(n,s,r),h,u,f=(l+a)/2;if(l===a)h=0,u=0;else{let p=a-l;switch(u=f<=.5?p/(a+l):p/(2-a-l),a){case n:h=(s-r)/p+(s<r?6:0);break;case s:h=(r-n)/p+2;break;case r:h=(n-s)/p+4;break}h/=6}return t.h=h,t.s=u,t.l=f,t}getRGB(t,e=De.workingColorSpace){return De.workingToColorSpace(Ln.copy(this),e),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t=on){De.workingToColorSpace(Ln.copy(this),t);let e=Ln.r,n=Ln.g,s=Ln.b;return t!==on?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ns),this.setHSL(Ns.h+t,Ns.s+e,Ns.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ns),t.getHSL(Yo);let n=qa(Ns.h,Yo.h,e),s=qa(Ns.s,Yo.s,e),r=qa(Ns.l,Yo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new _e;_e.NAMES=Kf;var ia=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new as,this.environmentIntensity=1,this.environmentRotation=new as,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},bi=new W,ts=new W,Ph=new W,es=new W,kr=new W,zr=new W,Xd=new W,Ih=new W,Lh=new W,Nh=new W,Dh=new nn,Uh=new nn,Oh=new nn,Fs=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),bi.subVectors(t,e),s.cross(bi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){bi.subVectors(s,e),ts.subVectors(n,e),Ph.subVectors(t,e);let a=bi.dot(bi),l=bi.dot(ts),h=bi.dot(Ph),u=ts.dot(ts),f=ts.dot(Ph),p=a*u-l*l;if(p===0)return r.set(0,0,0),null;let m=1/p,d=(u*h-l*f)*m,y=(a*f-l*h)*m;return r.set(1-d-y,y,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,es)===null?!1:es.x>=0&&es.y>=0&&es.x+es.y<=1}static getInterpolation(t,e,n,s,r,a,l,h){return this.getBarycoord(t,e,n,s,es)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,es.x),h.addScaledVector(a,es.y),h.addScaledVector(l,es.z),h)}static getInterpolatedAttribute(t,e,n,s,r,a){return Dh.setScalar(0),Uh.setScalar(0),Oh.setScalar(0),Dh.fromBufferAttribute(t,e),Uh.fromBufferAttribute(t,n),Oh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Dh,r.x),a.addScaledVector(Uh,r.y),a.addScaledVector(Oh,r.z),a}static isFrontFacing(t,e,n,s){return bi.subVectors(n,e),ts.subVectors(t,e),bi.cross(ts).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bi.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),bi.cross(ts).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;kr.subVectors(s,n),zr.subVectors(r,n),Ih.subVectors(t,n);let h=kr.dot(Ih),u=zr.dot(Ih);if(h<=0&&u<=0)return e.copy(n);Lh.subVectors(t,s);let f=kr.dot(Lh),p=zr.dot(Lh);if(f>=0&&p<=f)return e.copy(s);let m=h*p-f*u;if(m<=0&&h>=0&&f<=0&&h-f>0)return a=h/(h-f),e.copy(n).addScaledVector(kr,a);Nh.subVectors(t,r);let d=kr.dot(Nh),y=zr.dot(Nh);if(y>=0&&d<=y)return e.copy(r);let T=d*u-h*y;if(T<=0&&u>=0&&y<=0)return l=u/(u-y),e.copy(n).addScaledVector(zr,l);let _=f*y-d*p;if(_<=0&&p-f>=0&&d-y>=0)return Xd.subVectors(r,s),l=(p-f)/(p-f+(d-y)),e.copy(s).addScaledVector(Xd,l);let x=1/(_+T+m);return a=T*x,l=m*x,e.copy(n).addScaledVector(kr,a).addScaledVector(zr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Hi=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,Ei):Ei.fromBufferAttribute(r,a),Ei.applyMatrix4(t.matrixWorld),this.expandByPoint(Ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zo.copy(n.boundingBox)),Zo.applyMatrix4(t.matrixWorld),this.union(Zo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ei),Ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ba),Jo.subVectors(this.max,Ba),Hr.subVectors(t.a,Ba),Gr.subVectors(t.b,Ba),Vr.subVectors(t.c,Ba),Ds.subVectors(Gr,Hr),Us.subVectors(Vr,Gr),ar.subVectors(Hr,Vr);let e=[0,-Ds.z,Ds.y,0,-Us.z,Us.y,0,-ar.z,ar.y,Ds.z,0,-Ds.x,Us.z,0,-Us.x,ar.z,0,-ar.x,-Ds.y,Ds.x,0,-Us.y,Us.x,0,-ar.y,ar.x,0];return!Fh(e,Hr,Gr,Vr,Jo)||(e=[1,0,0,0,1,0,0,0,1],!Fh(e,Hr,Gr,Vr,Jo))?!1:($o.crossVectors(Ds,Us),e=[$o.x,$o.y,$o.z],Fh(e,Hr,Gr,Vr,Jo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ns),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ns=[new W,new W,new W,new W,new W,new W,new W,new W],Ei=new W,Zo=new Hi,Hr=new W,Gr=new W,Vr=new W,Ds=new W,Us=new W,ar=new W,Ba=new W,Jo=new W,$o=new W,or=new W;function Fh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){or.fromArray(i,r);let l=s.x*Math.abs(or.x)+s.y*Math.abs(or.y)+s.z*Math.abs(or.z),h=t.dot(or),u=e.dot(or),f=n.dot(or);if(Math.max(-Math.max(h,u,f),Math.min(h,u,f))>l)return!1}return!0}var mn=new W,Ko=new $t,rg=0,wi=class extends Ti{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Wf,this.updateRanges=[],this.gpuType=yi,this.version=0,this._normalizationScale=t!==void 0?Cu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ko.fromBufferAttribute(this,e),Ko.applyMatrix3(t),this.setXY(e,Ko.x,Ko.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix3(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$f(t,this.array)}};var to=class extends wi{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var eo=class extends wi{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ve=class extends wi{constructor(t,e,n){super(new Float32Array(t),e,n)}},ag=new Hi,ka=new W,Bh=new W,os=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ag.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ka.subVectors(t,this.center);let e=ka.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ka,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ka.copy(t.center).add(Bh)),this.expandByPoint(ka.copy(t.center).sub(Bh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},og=0,pi=new Be,kh=new yn,Wr=new W,ti=new Hi,za=new Hi,wn=new W,Tn=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=pa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lm(t)?eo:to)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ye().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return pi.makeRotationFromQuaternion(t),this.applyMatrix4(pi),this}rotateX(t){return pi.makeRotationX(t),this.applyMatrix4(pi),this}rotateY(t){return pi.makeRotationY(t),this.applyMatrix4(pi),this}rotateZ(t){return pi.makeRotationZ(t),this.applyMatrix4(pi),this}translate(t,e,n){return pi.makeTranslation(t,e,n),this.applyMatrix4(pi),this}scale(t,e,n){return pi.makeScale(t,e,n),this.applyMatrix4(pi),this}lookAt(t){return kh.lookAt(t),kh.updateMatrix(),this.applyMatrix4(kh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wr).negate(),this.translate(Wr.x,Wr.y,Wr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ve(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ti.setFromBufferAttribute(r),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new os);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(ti.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];za.setFromBufferAttribute(l),this.morphTargetsRelative?(wn.addVectors(ti.min,za.min),ti.expandByPoint(wn),wn.addVectors(ti.max,za.max),ti.expandByPoint(wn)):(ti.expandByPoint(za.min),ti.expandByPoint(za.max))}ti.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)wn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(wn));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],h=this.morphTargetsRelative;for(let u=0,f=l.count;u<f;u++)wn.fromBufferAttribute(l,u),h&&(Wr.fromBufferAttribute(t,u),wn.add(Wr)),s=Math.max(s,n.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new wi(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],h=[],u=new Uint8Array(n.count);for(let Q=0;Q<n.count;Q++)l[Q]=new W,h[Q]=new W;let f=new W,p=new W,m=new W,d=new $t,y=new $t,T=new $t,_=new W,x=new W;function R(Q,X,$){u[Q]=u[X]=u[$]=1,f.fromBufferAttribute(n,Q),p.fromBufferAttribute(n,X),m.fromBufferAttribute(n,$),d.fromBufferAttribute(r,Q),y.fromBufferAttribute(r,X),T.fromBufferAttribute(r,$),p.sub(f),m.sub(f),y.sub(d),T.sub(d);let tt=1/(y.x*T.y-T.x*y.y);isFinite(tt)&&(_.copy(p).multiplyScalar(T.y).addScaledVector(m,-y.y).multiplyScalar(tt),x.copy(m).multiplyScalar(y.x).addScaledVector(p,-T.x).multiplyScalar(tt),l[Q].add(_),l[X].add(_),l[$].add(_),h[Q].add(x),h[X].add(x),h[$].add(x))}let O=this.groups;O.length===0&&(O=[{start:0,count:t.count}]);for(let Q=0,X=O.length;Q<X;++Q){let $=O[Q],tt=$.start,ct=$.count;for(let q=tt,ht=tt+ct;q<ht;q+=3)R(t.getX(q+0),t.getX(q+1),t.getX(q+2))}let C=new W,z=new W,N=new W,v=new W;function A(Q){N.fromBufferAttribute(s,Q),v.copy(N);let X=l[Q];C.copy(X),C.sub(N.multiplyScalar(N.dot(X))).normalize(),z.crossVectors(v,X);let tt=z.dot(h[Q])<0?-1:1;a.setXYZW(Q,C.x,C.y,C.z,tt)}for(let Q=0,X=n.count;Q<X;++Q)u[Q]&&A(Q);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new wi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,d=n.count;m<d;m++)n.setXYZ(m,0,0,0);let s=new W,r=new W,a=new W,l=new W,h=new W,u=new W,f=new W,p=new W;if(t)for(let m=0,d=t.count;m<d;m+=3){let y=t.getX(m+0),T=t.getX(m+1),_=t.getX(m+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,T),a.fromBufferAttribute(e,_),f.subVectors(a,r),p.subVectors(s,r),f.cross(p),l.fromBufferAttribute(n,y),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,_),l.add(f),h.add(f),u.add(f),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(T,h.x,h.y,h.z),n.setXYZ(_,u.x,u.y,u.z)}else for(let m=0,d=e.count;m<d;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),a.fromBufferAttribute(e,m+2),f.subVectors(a,r),p.subVectors(s,r),f.cross(p),n.setXYZ(m+0,f.x,f.y,f.z),n.setXYZ(m+1,f.x,f.y,f.z),n.setXYZ(m+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)wn.fromBufferAttribute(t,e),wn.normalize(),t.setXYZ(e,wn.x,wn.y,wn.z)}toNonIndexed(){function t(l,h){let u=l.array,f=l.itemSize,p=l.normalized,m=new u.constructor(h.length*f),d=0,y=0;for(let T=0,_=h.length;T<_;T++){l.isInterleavedBufferAttribute?d=h[T]*l.data.stride+l.offset:d=h[T]*f;for(let x=0;x<f;x++)m[y++]=u[d++]}return new wi(m,f,p)}if(this.index===null)return ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let h=s[l],u=t(h,n);e.setAttribute(l,u)}let r=this.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,p=u.length;f<p;f++){let m=u[f],d=t(m,n);h.push(d)}e.morphAttributes[l]=h}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let u in h)h[u]!==void 0&&(t[u]=h[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let h in n){let u=n[h];t.data.attributes[h]=u.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let u=this.morphAttributes[h],f=[];for(let p=0,m=u.length;p<m;p++){let d=u[p];f.push(d.toJSON(t.data))}f.length>0&&(s[h]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let u in s){let f=s[u];this.setAttribute(u,f.clone(e))}let r=t.morphAttributes;for(let u in r){let f=[],p=r[u];for(let m=0,d=p.length;m<d;m++)f.push(p[m].clone(e));this.morphAttributes[u]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let u=0,f=a.length;u<f;u++){let p=a[u];this.addGroup(p.start,p.count,p.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var zh=new W,lg=new W,cg=new ye,ei=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=zh.subVectors(n,e).cross(lg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(zh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||cg.getNormalMatrix(t),s=this.coplanarPoint(zh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},hg=0,ls=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=pa(),this.name="",this.type="Material",this.blending=ua,this.side=qs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=au,this.blendDst=ou,this.blendEquation=fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=$r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ml,this.stencilZFail=ml,this.stencilZPass=ml,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ce(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let h=r[l];delete h.metadata,a.push(h)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new _e().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ei().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new $t().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var is=new W,Hh=new W,jo=new W,Qo=new W,Bs=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,is)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=is.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(is.copy(this.origin).addScaledVector(this.direction,e),is.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Hh.copy(t).add(e).multiplyScalar(.5),jo.copy(e).sub(t).normalize(),Qo.copy(this.origin).sub(Hh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(jo),l=Qo.dot(this.direction),h=-Qo.dot(jo),u=Qo.lengthSq(),f=Math.abs(1-a*a),p,m,d,y;if(f>0)if(p=a*h-l,m=a*l-h,y=r*f,p>=0)if(m>=-y)if(m<=y){let T=1/f;p*=T,m*=T,d=p*(p+a*m+2*l)+m*(a*p+m+2*h)+u}else m=r,p=Math.max(0,-(a*m+l)),d=-p*p+m*(m+2*h)+u;else m=-r,p=Math.max(0,-(a*m+l)),d=-p*p+m*(m+2*h)+u;else m<=-y?(p=Math.max(0,-(-a*r+l)),m=p>0?-r:Math.min(Math.max(-r,-h),r),d=-p*p+m*(m+2*h)+u):m<=y?(p=0,m=Math.min(Math.max(-r,-h),r),d=m*(m+2*h)+u):(p=Math.max(0,-(a*r+l)),m=p>0?r:Math.min(Math.max(-r,-h),r),d=-p*p+m*(m+2*h)+u);else m=a>0?-r:r,p=Math.max(0,-(a*m+l)),d=-p*p+m*(m+2*h)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Hh).addScaledVector(jo,m),d}intersectSphere(t,e){if(t.radius<0)return null;is.subVectors(t.center,this.origin);let n=is.dot(this.direction),s=is.dot(is)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,h=n+a;return h<0?null:l<0?this.at(h,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,h,u=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,m=this.origin;return u>=0?(n=(t.min.x-m.x)*u,s=(t.max.x-m.x)*u):(n=(t.max.x-m.x)*u,s=(t.min.x-m.x)*u),f>=0?(r=(t.min.y-m.y)*f,a=(t.max.y-m.y)*f):(r=(t.max.y-m.y)*f,a=(t.min.y-m.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(l=(t.min.z-m.z)*p,h=(t.max.z-m.z)*p):(l=(t.max.z-m.z)*p,h=(t.min.z-m.z)*p),n>h||l>s)||((l>n||n!==n)&&(n=l),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,is)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,h=l.x,u=l.y,f=l.z,p=t.x-a.x,m=t.y-a.y,d=t.z-a.z,y=e.x-a.x,T=e.y-a.y,_=e.z-a.z,x=n.x-a.x,R=n.y-a.y,O=n.z-a.z,C=Math.abs(h),z=Math.abs(u),N=Math.abs(f),v,A,Q,X,$,tt,ct,q,ht,ft,at,St;if(C>=z&&C>=N?(Q=h,tt=p,ht=y,St=x,h>=0?(v=u,A=f,X=m,$=d,ct=T,q=_,ft=R,at=O):(v=f,A=u,X=d,$=m,ct=_,q=T,ft=O,at=R)):z>=N?(Q=u,tt=m,ht=T,St=R,u>=0?(v=f,A=h,X=d,$=p,ct=_,q=y,ft=O,at=x):(v=h,A=f,X=p,$=d,ct=y,q=_,ft=x,at=O)):(Q=f,tt=d,ht=_,St=O,f>=0?(v=h,A=u,X=p,$=m,ct=y,q=T,ft=x,at=R):(v=u,A=h,X=m,$=p,ct=T,q=y,ft=R,at=x)),Q===0)return null;let dt=v/Q,vt=A/Q,Mt=1/Q,ne=X-dt*tt,xe=$-vt*tt,xt=ct-dt*ht,Vt=q-vt*ht,Kt=ft-dt*St,Ot=at-vt*St,At=Kt*Vt-Ot*xt,fe=ne*Ot-xe*Kt,ln=xt*xe-Vt*ne;if(s){if(At<0||fe<0||ln<0)return null}else if((At<0||fe<0||ln<0)&&(At>0||fe>0||ln>0))return null;let Zt=At+fe+ln;if(Zt===0)return null;let he=Mt*(At*tt+fe*ht+ln*St);return(Zt>0?he<0:he>0)?null:this.at(he/Zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nn=class extends ls{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new as,this.combine=lu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},qd=new Be,lr=new Bs,tl=new os,Yd=new W,el=new W,nl=new W,il=new W,Gh=new W,sl=new W,Zd=new W,rl=new W,ae=class extends yn{constructor(t=new Tn,e=new Nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(r&&l){sl.set(0,0,0);for(let h=0,u=r.length;h<u;h++){let f=l[h],p=r[h];f!==0&&(Gh.fromBufferAttribute(p,t),a?sl.addScaledVector(Gh,f):sl.addScaledVector(Gh.sub(e),f))}e.add(sl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tl.copy(n.boundingSphere),tl.applyMatrix4(r),lr.copy(t.ray).recast(t.near),!(tl.containsPoint(lr.origin)===!1&&(lr.intersectSphere(tl,Yd)===null||lr.origin.distanceToSquared(Yd)>(t.far-t.near)**2))&&(qd.copy(r).invert(),lr.copy(t.ray).applyMatrix4(qd),!(n.boundingBox!==null&&lr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,lr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,h=r.attributes.position,u=r.attributes.uv,f=r.attributes.uv1,p=r.attributes.normal,m=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(a))for(let y=0,T=m.length;y<T;y++){let _=m[y],x=a[_.materialIndex],R=Math.max(_.start,d.start),O=Math.min(l.count,Math.min(_.start+_.count,d.start+d.count));for(let C=R,z=O;C<z;C+=3){let N=l.getX(C),v=l.getX(C+1),A=l.getX(C+2);s=al(this,x,t,n,u,f,p,N,v,A),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let y=Math.max(0,d.start),T=Math.min(l.count,d.start+d.count);for(let _=y,x=T;_<x;_+=3){let R=l.getX(_),O=l.getX(_+1),C=l.getX(_+2);s=al(this,a,t,n,u,f,p,R,O,C),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let y=0,T=m.length;y<T;y++){let _=m[y],x=a[_.materialIndex],R=Math.max(_.start,d.start),O=Math.min(h.count,Math.min(_.start+_.count,d.start+d.count));for(let C=R,z=O;C<z;C+=3){let N=C,v=C+1,A=C+2;s=al(this,x,t,n,u,f,p,N,v,A),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let y=Math.max(0,d.start),T=Math.min(h.count,d.start+d.count);for(let _=y,x=T;_<x;_+=3){let R=_,O=_+1,C=_+2;s=al(this,a,t,n,u,f,p,R,O,C),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}};function ug(i,t,e,n,s,r,a,l){let h;if(t.side===An?h=n.intersectTriangle(a,r,s,!0,l):h=n.intersectTriangle(s,r,a,t.side===qs,l),h===null)return null;rl.copy(l),rl.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(rl);return u<e.near||u>e.far?null:{distance:u,point:rl.clone(),object:i}}function al(i,t,e,n,s,r,a,l,h,u){i.getVertexPosition(l,el),i.getVertexPosition(h,nl),i.getVertexPosition(u,il);let f=ug(i,t,e,n,el,nl,il,Zd);if(f){let p=new W;Fs.getBarycoord(Zd,el,nl,il,p),s&&(f.uv=Fs.getInterpolatedAttribute(s,l,h,u,p,new $t)),r&&(f.uv1=Fs.getInterpolatedAttribute(r,l,h,u,p,new $t)),a&&(f.normal=Fs.getInterpolatedAttribute(a,l,h,u,p,new W),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let m={a:l,b:h,c:u,normal:new W,materialIndex:0};Fs.getNormal(el,nl,il,m.normal),f.face=m,f.barycoord=p}return f}var no=class extends zn{constructor(t=null,e=1,n=1,s,r,a,l,h,u=gn,f=gn,p,m){super(null,a,l,h,u,f,s,r,p,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var io=class extends wi{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Xr=new Be,Jd=new Be,ol=[],$d=new Hi,dg=new Be,Ha=new ae,Ga=new os,ks=class extends ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new io(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,dg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xr),$d.copy(t.boundingBox).applyMatrix4(Xr),this.boundingBox.union($d)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new os),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xr),Ga.copy(t.boundingSphere).applyMatrix4(Xr),this.boundingSphere.union(Ga)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ha.geometry=this.geometry,Ha.material=this.material,Ha.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ga.copy(this.boundingSphere),Ga.applyMatrix4(n),t.ray.intersectsSphere(Ga)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xr),Jd.multiplyMatrices(n,Xr),Ha.matrixWorld=Jd,Ha.raycast(t,ol);for(let a=0,l=ol.length;a<l;a++){let h=ol[a];h.instanceId=r,h.object=this,e.push(h)}ol.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new io(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new no(new Float32Array(s*this.count),s,this.count,lc,yi));let r=this.morphTexture.source.data.data,a=0;for(let u=0;u<n.length;u++)a+=n[u];let l=this.geometry.morphTargetsRelative?1:1-a,h=s*t;return r[h]=l,r.set(n,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},cr=new os,fg=new $t(.5,.5),ll=new W,zs=class{constructor(t=new ei,e=new ei,n=new ei,s=new ei,r=new ei,a=new ei){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=mi,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],h=r[2],u=r[3],f=r[4],p=r[5],m=r[6],d=r[7],y=r[8],T=r[9],_=r[10],x=r[11],R=r[12],O=r[13],C=r[14],z=r[15];if(s[0].setComponents(u-a,d-f,x-y,z-R).normalize(),s[1].setComponents(u+a,d+f,x+y,z+R).normalize(),s[2].setComponents(u+l,d+p,x+T,z+O).normalize(),s[3].setComponents(u-l,d-p,x-T,z-O).normalize(),n)s[4].setComponents(h,m,_,C).normalize(),s[5].setComponents(u-h,d-m,x-_,z-C).normalize();else if(s[4].setComponents(u-h,d-m,x-_,z-C).normalize(),e===mi)s[5].setComponents(u+h,d+m,x+_,z+C).normalize();else if(e===Kr)s[5].setComponents(h,m,_,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cr)}intersectsSprite(t){cr.center.set(0,0,0);let e=fg.distanceTo(t.center);return cr.radius=.7071067811865476+e,cr.applyMatrix4(t.matrixWorld),this.intersectsSphere(cr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ll.x=s.normal.x>0?t.max.x:t.min.x,ll.y=s.normal.y>0?t.max.y:t.min.y,ll.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ll)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Kd=new Be,Cl=class i{constructor(){this.coordinateSystem=mi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Kd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new zs),n[s].setFromProjectionMatrix(Kd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new zs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var sa=class extends ls{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Pl=new W,Il=new W,jd=new Be,Va=new Bs,cl=new os,Vh=new W,Qd=new W,so=class extends yn{constructor(t=new Tn,e=new sa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Pl.fromBufferAttribute(e,s-1),Il.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Pl.distanceTo(Il);t.setAttribute("lineDistance",new Ve(n,1))}else ce("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cl.copy(n.boundingSphere),cl.applyMatrix4(s),cl.radius+=r,t.ray.intersectsSphere(cl)===!1)return;jd.copy(s).invert(),Va.copy(t.ray).applyMatrix4(jd);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=l*l,u=this.isLineSegments?2:1,f=n.index,m=n.attributes.position;if(f!==null){let d=Math.max(0,a.start),y=Math.min(f.count,a.start+a.count);for(let T=d,_=y-1;T<_;T+=u){let x=f.getX(T),R=f.getX(T+1),O=hl(this,t,Va,h,x,R,T);O&&e.push(O)}if(this.isLineLoop){let T=f.getX(y-1),_=f.getX(d),x=hl(this,t,Va,h,T,_,y-1);x&&e.push(x)}}else{let d=Math.max(0,a.start),y=Math.min(m.count,a.start+a.count);for(let T=d,_=y-1;T<_;T+=u){let x=hl(this,t,Va,h,T,T+1,T);x&&e.push(x)}if(this.isLineLoop){let T=hl(this,t,Va,h,y-1,d,y-1);T&&e.push(T)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function hl(i,t,e,n,s,r,a){let l=i.geometry.attributes.position;if(Pl.fromBufferAttribute(l,s),Il.fromBufferAttribute(l,r),e.distanceSqToSegment(Pl,Il,Vh,Qd)>n)return;Vh.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo(Vh);if(!(u<t.near||u>t.far))return{distance:u,point:Qd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var ro=class extends zn{constructor(t=[],e=pr,n,s,r,a,l,h,u,f){super(t,e,n,s,r,a,l,h,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ri=class extends zn{constructor(t,e,n,s,r,a,l,h,u){super(t,e,n,s,r,a,l,h,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var cs=class extends zn{constructor(t,e,n=Ri,s,r,a,l=gn,h=gn,u,f=rs,p=1){if(f!==rs&&f!==fs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:p};super(m,s,r,a,l,h,f,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ta(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ao=class extends cs{constructor(t,e=Ri,n=pr,s,r,a=gn,l=gn,h,u=rs){let f={width:t,height:t,depth:1},p=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,l,h,u),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},oo=class extends zn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ai=class i extends Tn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let h=[],u=[],f=[],p=[],m=0,d=0;y("z","y","x",-1,-1,n,e,t,a,r,0),y("z","y","x",1,-1,n,e,-t,a,r,1),y("x","z","y",1,1,t,n,e,s,a,2),y("x","z","y",1,-1,t,n,-e,s,a,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new Ve(u,3)),this.setAttribute("normal",new Ve(f,3)),this.setAttribute("uv",new Ve(p,2));function y(T,_,x,R,O,C,z,N,v,A,Q){let X=C/v,$=z/A,tt=C/2,ct=z/2,q=N/2,ht=v+1,ft=A+1,at=0,St=0,dt=new W;for(let vt=0;vt<ft;vt++){let Mt=vt*$-ct;for(let ne=0;ne<ht;ne++){let xe=ne*X-tt;dt[T]=xe*R,dt[_]=Mt*O,dt[x]=q,u.push(dt.x,dt.y,dt.z),dt[T]=0,dt[_]=0,dt[x]=N>0?1:-1,f.push(dt.x,dt.y,dt.z),p.push(ne/v),p.push(1-vt/A),at+=1}}for(let vt=0;vt<A;vt++)for(let Mt=0;Mt<v;Mt++){let ne=m+Mt+ht*vt,xe=m+Mt+ht*(vt+1),xt=m+(Mt+1)+ht*(vt+1),Vt=m+(Mt+1)+ht*vt;h.push(ne,xe,Vt),h.push(xe,xt,Vt),St+=6}l.addGroup(d,St,Q),d+=St,m+=at}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var gi=class i extends Tn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,l=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:h};let u=this;s=Math.floor(s),r=Math.floor(r);let f=[],p=[],m=[],d=[],y=0,T=[],_=n/2,x=0;R(),a===!1&&(t>0&&O(!0),e>0&&O(!1)),this.setIndex(f),this.setAttribute("position",new Ve(p,3)),this.setAttribute("normal",new Ve(m,3)),this.setAttribute("uv",new Ve(d,2));function R(){let C=new W,z=new W,N=0,v=(e-t)/n;for(let A=0;A<=r;A++){let Q=[],X=A/r,$=X*(e-t)+t;for(let tt=0;tt<=s;tt++){let ct=tt/s,q=ct*h+l,ht=Math.sin(q),ft=Math.cos(q);z.x=$*ht,z.y=-X*n+_,z.z=$*ft,p.push(z.x,z.y,z.z),C.set(ht,v,ft).normalize(),m.push(C.x,C.y,C.z),d.push(ct,1-X),Q.push(y++)}T.push(Q)}for(let A=0;A<s;A++)for(let Q=0;Q<r;Q++){let X=T[Q][A],$=T[Q+1][A],tt=T[Q+1][A+1],ct=T[Q][A+1];(t>0||Q!==0)&&(f.push(X,$,ct),N+=3),(e>0||Q!==r-1)&&(f.push($,tt,ct),N+=3)}u.addGroup(x,N,0),x+=N}function O(C){let z=y,N=new $t,v=new W,A=0,Q=C===!0?t:e,X=C===!0?1:-1;for(let tt=1;tt<=s;tt++)p.push(0,_*X,0),m.push(0,X,0),d.push(.5,.5),y++;let $=y;for(let tt=0;tt<=s;tt++){let q=tt/s*h+l,ht=Math.cos(q),ft=Math.sin(q);v.x=Q*ft,v.y=_*X,v.z=Q*ht,p.push(v.x,v.y,v.z),m.push(0,X,0),N.x=ht*.5+.5,N.y=ft*.5*X+.5,d.push(N.x,N.y),y++}for(let tt=0;tt<s;tt++){let ct=z+tt,q=$+tt;C===!0?f.push(q,q+1,ct):f.push(q+1,q,ct),A+=3}u.addGroup(x,A,C===!0?1:2),x+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ra=class i extends gi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,t,e,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var xi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ce("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let l=0,h=r-1,u;for(;l<=h;)if(s=Math.floor(l+(h-l)/2),u=n[s]-a,u<0)l=s+1;else if(u>0)h=s-1;else{h=s;break}if(s=h,n[s]===a)return s/(r-1);let f=n[s],m=n[s+1]-f,d=(a-f)/m;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),h=e||(a.isVector2?new $t:new W);return h.copy(l).sub(a).normalize(),h}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new W,s=[],r=[],a=[],l=new W,h=new Be;for(let d=0;d<=t;d++){let y=d/t;s[d]=this.getTangentAt(y,new W)}r[0]=new W,a[0]=new W;let u=Number.MAX_VALUE,f=Math.abs(s[0].x),p=Math.abs(s[0].y),m=Math.abs(s[0].z);f<=u&&(u=f,n.set(1,0,0)),p<=u&&(u=p,n.set(0,1,0)),m<=u&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),l.crossVectors(s[d-1],s[d]),l.length()>Number.EPSILON){l.normalize();let y=Math.acos(Te(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(h.makeRotationAxis(l,y))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Te(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(d=-d);for(let y=1;y<=t;y++)r[y].applyMatrix4(h.makeRotationAxis(s[y],d*y)),a[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},lo=class extends xi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=h}getPoint(t,e=new $t){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,h=this.aX+this.xRadius*Math.cos(l),u=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let f=Math.cos(this.aRotation),p=Math.sin(this.aRotation),m=h-this.aX,d=u-this.aY;h=m*f-d*p+this.aX,u=m*p+d*f+this.aY}return n.set(h,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ll=class extends lo{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Iu(){let i=0,t=0,e=0,n=0;function s(r,a,l,h){i=r,t=l,e=-3*r+3*a-2*l-h,n=2*r-2*a+l+h}return{initCatmullRom:function(r,a,l,h,u){s(a,l,u*(l-r),u*(h-a))},initNonuniformCatmullRom:function(r,a,l,h,u,f,p){let m=(a-r)/u-(l-r)/(u+f)+(l-a)/f,d=(l-a)/f-(h-a)/(f+p)+(h-l)/p;m*=f,d*=f,s(a,l,m,d)},calc:function(r){let a=r*r,l=a*r;return i+t*r+e*a+n*l}}}var tf=new W,ef=new W,Wh=new Iu,Xh=new Iu,qh=new Iu,ai=class extends xi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,l=Math.floor(a),h=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:h===0&&l===r-1&&(l=r-2,h=1);let u,f;this.closed||l>0?u=s[(l-1)%r]:(ef.subVectors(s[0],s[1]).add(s[0]),u=ef);let p=s[l%r],m=s[(l+1)%r];if(this.closed||l+2<r?f=s[(l+2)%r]:(tf.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=tf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,y=Math.pow(u.distanceToSquared(p),d),T=Math.pow(p.distanceToSquared(m),d),_=Math.pow(m.distanceToSquared(f),d);T<1e-4&&(T=1),y<1e-4&&(y=T),_<1e-4&&(_=T),Wh.initNonuniformCatmullRom(u.x,p.x,m.x,f.x,y,T,_),Xh.initNonuniformCatmullRom(u.y,p.y,m.y,f.y,y,T,_),qh.initNonuniformCatmullRom(u.z,p.z,m.z,f.z,y,T,_)}else this.curveType==="catmullrom"&&(Wh.initCatmullRom(u.x,p.x,m.x,f.x,this.tension),Xh.initCatmullRom(u.y,p.y,m.y,f.y,this.tension),qh.initCatmullRom(u.z,p.z,m.z,f.z,this.tension));return n.set(Wh.calc(h),Xh.calc(h),qh.calc(h)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function nf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,l=i*i,h=i*l;return(2*e-2*n+r+a)*h+(-3*e+3*n-2*r-a)*l+r*i+e}function pg(i,t){let e=1-i;return e*e*t}function mg(i,t){return 2*(1-i)*i*t}function gg(i,t){return i*i*t}function Ya(i,t,e,n){return pg(i,t)+mg(i,e)+gg(i,n)}function xg(i,t){let e=1-i;return e*e*e*t}function _g(i,t){let e=1-i;return 3*e*e*i*t}function yg(i,t){return 3*(1-i)*i*i*t}function vg(i,t){return i*i*i*t}function Za(i,t,e,n,s){return xg(i,t)+_g(i,e)+yg(i,n)+vg(i,s)}var Nl=class extends xi{constructor(t=new $t,e=new $t,n=new $t,s=new $t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new $t){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Za(t,s.x,r.x,a.x,l.x),Za(t,s.y,r.y,a.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Dl=class extends xi{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Za(t,s.x,r.x,a.x,l.x),Za(t,s.y,r.y,a.y,l.y),Za(t,s.z,r.z,a.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ul=class extends xi{constructor(t=new $t,e=new $t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new $t){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new $t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ol=class extends xi{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fl=class extends xi{constructor(t=new $t,e=new $t,n=new $t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new $t){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ya(t,s.x,r.x,a.x),Ya(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},co=class extends xi{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ya(t,s.x,r.x,a.x),Ya(t,s.y,r.y,a.y),Ya(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bl=class extends xi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new $t){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),l=r-a,h=s[a===0?a:a-1],u=s[a],f=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(nf(l,h.x,u.x,f.x,p.x),nf(l,h.y,u.y,f.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new $t().fromArray(s))}return this}},Mg=Object.freeze({__proto__:null,ArcCurve:Ll,CatmullRomCurve3:ai,CubicBezierCurve:Nl,CubicBezierCurve3:Dl,EllipseCurve:lo,LineCurve:Ul,LineCurve3:Ol,QuadraticBezierCurve:Fl,QuadraticBezierCurve3:co,SplineCurve:Bl});var hs=class i extends Tn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),h=Math.floor(s),u=l+1,f=h+1,p=t/l,m=e/h,d=[],y=[],T=[],_=[];for(let x=0;x<f;x++){let R=x*m-a;for(let O=0;O<u;O++){let C=O*p-r;y.push(C,-R,0),T.push(0,0,1),_.push(O/l),_.push(1-x/h)}}for(let x=0;x<h;x++)for(let R=0;R<l;R++){let O=R+u*x,C=R+u*(x+1),z=R+1+u*(x+1),N=R+1+u*x;d.push(O,C,N),d.push(C,z,N)}this.setIndex(d),this.setAttribute("position",new Ve(y,3)),this.setAttribute("normal",new Ve(T,3)),this.setAttribute("uv",new Ve(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var us=class i extends Tn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let h=Math.min(a+l,Math.PI),u=0,f=[],p=new W,m=new W,d=[],y=[],T=[],_=[];for(let x=0;x<=n;x++){let R=[],O=x/n,C=a+O*l,z=t*Math.cos(C),N=Math.sqrt(t*t-z*z),v=0;x===0&&a===0?v=.5/e:x===n&&h===Math.PI&&(v=-.5/e);for(let A=0;A<=e;A++){let Q=A/e,X=s+Q*r;p.x=-N*Math.cos(X),p.y=z,p.z=N*Math.sin(X),y.push(p.x,p.y,p.z),m.copy(p).normalize(),T.push(m.x,m.y,m.z),_.push(Q+v,1-O),R.push(u++)}f.push(R)}for(let x=0;x<n;x++)for(let R=0;R<e;R++){let O=f[x][R+1],C=f[x][R],z=f[x+1][R],N=f[x+1][R+1];(x!==0||a>0)&&d.push(O,C,N),(x!==n-1||h<Math.PI)&&d.push(C,z,N)}this.setIndex(d),this.setAttribute("position",new Ve(y,3)),this.setAttribute("normal",new Ve(T,3)),this.setAttribute("uv",new Ve(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var hr=class i extends Tn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let h=[],u=[],f=[],p=[],m=new W,d=new W,y=new W;for(let T=0;T<=n;T++){let _=a+T/n*l;for(let x=0;x<=s;x++){let R=x/s*r;d.x=(t+e*Math.cos(_))*Math.cos(R),d.y=(t+e*Math.cos(_))*Math.sin(R),d.z=e*Math.sin(_),u.push(d.x,d.y,d.z),m.x=t*Math.cos(R),m.y=t*Math.sin(R),y.subVectors(d,m).normalize(),f.push(y.x,y.y,y.z),p.push(x/s),p.push(T/n)}}for(let T=1;T<=n;T++)for(let _=1;_<=s;_++){let x=(s+1)*T+_-1,R=(s+1)*(T-1)+_-1,O=(s+1)*(T-1)+_,C=(s+1)*T+_;h.push(x,R,C),h.push(R,O,C)}this.setIndex(h),this.setAttribute("position",new Ve(u,3)),this.setAttribute("normal",new Ve(f,3)),this.setAttribute("uv",new Ve(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Gi=class i extends Tn{constructor(t=new co(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new W,h=new W,u=new $t,f=new W,p=[],m=[],d=[],y=[];T(),this.setIndex(y),this.setAttribute("position",new Ve(p,3)),this.setAttribute("normal",new Ve(m,3)),this.setAttribute("uv",new Ve(d,2));function T(){for(let O=0;O<e;O++)_(O);_(r===!1?e:0),R(),x()}function _(O){f=t.getPointAt(O/e,f);let C=a.normals[O],z=a.binormals[O];for(let N=0;N<=s;N++){let v=N/s*Math.PI*2,A=Math.sin(v),Q=-Math.cos(v);h.x=Q*C.x+A*z.x,h.y=Q*C.y+A*z.y,h.z=Q*C.z+A*z.z,h.normalize(),m.push(h.x,h.y,h.z),l.x=f.x+n*h.x,l.y=f.y+n*h.y,l.z=f.z+n*h.z,p.push(l.x,l.y,l.z)}}function x(){for(let O=1;O<=e;O++)for(let C=1;C<=s;C++){let z=(s+1)*(O-1)+(C-1),N=(s+1)*O+(C-1),v=(s+1)*O+C,A=(s+1)*(O-1)+C;y.push(z,N,A),y.push(N,v,A)}}function R(){for(let O=0;O<=e;O++)for(let C=0;C<=s;C++)u.x=O/e,u.y=C/s,d.push(u.x,u.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Mg[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function gr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(sf(s))s.isRenderTargetTexture?(ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(sf(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Dn(i){let t={};for(let e=0;e<i.length;e++){let n=gr(i[e]);for(let s in n)t[s]=n[s]}return t}function sf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Sg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Lu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:De.workingColorSpace}var jf={clone:gr,merge:Dn},bg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Eg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_i=class extends ls{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bg,this.fragmentShader=Eg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gr(t.uniforms),this.uniformsGroups=Sg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new _e().setHex(s.value);break;case"v2":this.uniforms[n].value=new $t().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new nn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ye().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Be().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},kl=class extends _i{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ge=class extends ls{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gc,this.normalScale=new $t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new as,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var zl=class extends ls{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Of,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Hl=class extends ls{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function qr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ul(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Hs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break e}a=e.length;break n}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Gl=class extends Hs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jh,endingEnd:Jh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],h=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case $h:r=t,l=2*e-n;break;case Kh:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(h===void 0)switch(this.getSettings_().endingEnd){case $h:a=t,h=2*n-e;break;case Kh:a=1,h=n+s[1]-s[0];break;default:a=t-1,h=e}let u=(n-e)*.5,f=this.valueSize;this._weightPrev=u/(e-l),this._weightNext=u/(h-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=t*l,u=h-l,f=this._offsetPrev,p=this._offsetNext,m=this._weightPrev,d=this._weightNext,y=(n-e)/(s-e),T=y*y,_=T*y,x=-m*_+2*m*T-m*y,R=(1+m)*_+(-1.5-2*m)*T+(-.5+m)*y+1,O=(-1-d)*_+(1.5+d)*T+.5*y,C=d*_-d*T;for(let z=0;z!==l;++z)r[z]=x*a[f+z]+R*a[u+z]+O*a[h+z]+C*a[p+z];return r}},Vl=class extends Hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=t*l,u=h-l,f=(n-e)/(s-e),p=1-f;for(let m=0;m!==l;++m)r[m]=a[u+m]*p+a[h+m]*f;return r}},Wl=class extends Hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xl=class extends Hs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=t*l,u=h-l,f=this.inTangents,p=this.outTangents;if(!f||!p){let y=(n-e)/(s-e),T=1-y;for(let _=0;_!==l;++_)r[_]=a[u+_]*T+a[h+_]*y;return r}let m=l*2,d=t-1;for(let y=0;y!==l;++y){let T=a[u+y],_=a[h+y],x=d*m+y*2,R=p[x],O=p[x+1],C=t*m+y*2,z=f[C],N=f[C+1],v=Tg(n,e,R,z,s);r[y]=Qf(v,T,O,N,_)}return r}};function Qf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function wg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Tg(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=Qf(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let h=wg(r,t,e,n,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-l/h))}return r}var oi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qr(e,this.TimeBufferType),this.values=qr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qr(t.times,Array),values:qr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ul(t.settings)&&(n.settings={inTangents:qr(t.settings.inTangents,Array),outTangents:qr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Xl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ja:e=this.InterpolantFactoryMethodDiscrete;break;case wl:e=this.InterpolantFactoryMethodLinear;break;case pl:e=this.InterpolantFactoryMethodSmooth;break;case Zh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ce("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ja;case this.InterpolantFactoryMethodLinear:return wl;case this.InterpolantFactoryMethodSmooth:return pl;case this.InterpolantFactoryMethodBezier:return Zh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ul(this.settings)&&(rf(this.settings.inTangents,t),rf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ul(this.settings)&&(af(this.settings.inTangents,t),af(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ge("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ge("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let h=n[l];if(typeof h=="number"&&isNaN(h)){ge("KeyframeTrack: Time is not a valid number.",this,l,h),t=!1;break}if(a!==null&&a>h){ge("KeyframeTrack: Out of order keys.",this,l,h,a),t=!1;break}a=h}if(s!==void 0&&Nm(s))for(let l=0,h=s.length;l!==h;++l){let u=s[l];if(isNaN(u)){ge("KeyframeTrack: Value is not a valid number.",this,l,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===pl,r=t.length-1,a=1;for(let l=1;l<r;++l){let h=!1,u=t[l],f=t[l+1];if(u!==f&&(l!==1||u!==t[0]))if(s)h=!0;else{let p=l*n,m=p-n,d=p+n;for(let y=0;y!==n;++y){let T=e[p+y];if(T!==e[m+y]||T!==e[d+y]){h=!0;break}}}if(h){if(l!==a){t[a]=t[l];let p=l*n,m=a*n;for(let d=0;d!==n;++d)e[m+d]=e[p+d]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,h=a*n,u=0;u!==n;++u)e[h+u]=e[l+u];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ul(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function rf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function af(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}oi.prototype.ValueTypeName="";oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=wl;var Gs=class extends oi{constructor(t,e,n){super(t,e,n)}};Gs.prototype.ValueTypeName="bool";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=Ja;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var ql=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}};ql.prototype.ValueTypeName="color";var Yl=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}};Yl.prototype.ValueTypeName="number";var Zl=class extends Hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=(n-e)/(s-e),u=t*l;for(let f=u+l;u!==f;u+=4)ii.slerpFlat(r,0,a,u-l,a,u,h);return r}},ho=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Zl(this.times,this.values,this.getValueSize(),t)}};ho.prototype.ValueTypeName="quaternion";ho.prototype.InterpolantFactoryMethodSmooth=void 0;var Vs=class extends oi{constructor(t,e,n){super(t,e,n)}};Vs.prototype.ValueTypeName="string";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=Ja;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Jl=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}};Jl.prototype.ValueTypeName="vector";var $l=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,h,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){l++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,l),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),h?h(f):f},this.setURLModifier=function(f){return h=f,this},this.addHandler=function(f,p){return u.push(f,p),this},this.removeHandler=function(f){let p=u.indexOf(f);return p!==-1&&u.splice(p,2),this},this.getHandler=function(f){for(let p=0,m=u.length;p<m;p+=2){let d=u[p],y=u[p+1];if(d.global&&(d.lastIndex=0),d.test(f))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},tp=new $l,Kl=class{constructor(t){this.manager=t!==void 0?t:tp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Kl.DEFAULT_MATERIAL_NAME="__DEFAULT";var uo=class extends yn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},aa=class extends uo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Yh=new Be,of=new W,lf=new W,jl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $t(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zs,this._frameExtents=new $t(1,1),this._viewportCount=1,this._viewports=[new nn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;of.setFromMatrixPosition(t.matrixWorld),e.position.copy(of),lf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(lf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Yh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Yh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,h=s?s.x/r.x:0,u=s?s.y/r.y:0;t.coordinateSystem===Kr||t.reversedDepth?e.set(.5*a,0,0,.5*a+h,0,.5*l,0,.5*l+u,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+h,0,.5*l,0,.5*l+u,0,0,.5,.5,0,0,0,1),e.multiply(Yh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},dl=new W,fl=new ii,ki=new W,fo=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(dl,fl,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dl,fl,ki.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(dl,fl,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dl,fl,ki.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Os=new W,cf=new $t,hf=new $t,Bn=class extends fo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qr*2*Math.atan(Math.tan(Xa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Os.x,Os.y).multiplyScalar(-t/Os.z),Os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Os.x,Os.y).multiplyScalar(-t/Os.z)}getViewSize(t,e){return this.getViewBounds(t,cf,hf),e.subVectors(hf,cf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Xa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/h,e-=a.offsetY*n/u,s*=a.width/h,n*=a.height/u}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var po=class extends fo{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,l-=f*this.view.offsetY,h=l-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},jh=class extends jl{constructor(){super(new po(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oa=class extends uo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new jh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Yr=-90,Zr=1,la=class extends yn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Bn(Yr,Zr,t,e);s.layers=this.layers,this.add(s);let r=new Bn(Yr,Zr,t,e);r.layers=this.layers,this.add(r);let a=new Bn(Yr,Zr,t,e);a.layers=this.layers,this.add(a);let l=new Bn(Yr,Zr,t,e);l.layers=this.layers,this.add(l);let h=new Bn(Yr,Zr,t,e);h.layers=this.layers,this.add(h);let u=new Bn(Yr,Zr,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,h]=e;for(let u of e)this.remove(u);if(t===mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===Kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,h,u,f]=this.children,p=t.getRenderTarget(),m=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(n,4,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),n.texture.mipmapsAutoUpdate=T,t.setRenderTarget(n,5,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(p,m,d),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},Ql=class extends Bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Nu="\\[\\]\\.:\\/",Ag=new RegExp("["+Nu+"]","g"),Du="[^"+Nu+"]",Rg="[^"+Nu.replace("\\.","")+"]",Cg=/((?:WC+[\/:])*)/.source.replace("WC",Du),Pg=/(WCOD+)?/.source.replace("WCOD",Rg),Ig=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Du),Lg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Du),Ng=new RegExp("^"+Cg+Pg+Ig+Lg+"$"),Dg=["material","materials","bones","map"],Qh=class{constructor(t,e,n){let s=n||je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},je=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ag,"")}static parseTrackName(t){let e=Ng.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Dg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let h=n(l.children);if(h)return h}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===u){u=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[s];if(a===void 0){let u=e.nodeName;ge("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};je.Composite=Qh;je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};je.prototype.GetterByBindingType=[je.prototype._getValue_direct,je.prototype._getValue_array,je.prototype._getValue_arrayElement,je.prototype._getValue_toArray];je.prototype.SetterByBindingTypeAndVersioning=[[je.prototype._setValue_direct,je.prototype._setValue_direct_setNeedsUpdate,je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[je.prototype._setValue_array,je.prototype._setValue_array_setNeedsUpdate,je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[je.prototype._setValue_arrayElement,je.prototype._setValue_arrayElement_setNeedsUpdate,je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[je.prototype._setValue_fromArray,je.prototype._setValue_fromArray_setNeedsUpdate,je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vv=new Float32Array(1);var uf=new Be,mo=class{constructor(t,e,n=0,s=1/0){this.ray=new Bs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ea,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ge("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return uf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(uf),this}intersectObject(t,e=!0,n=[]){return tu(t,this,n,e),n.sort(df),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)tu(t[s],this,n,e);return n.sort(df),n}};function df(i,t){return i.distance-t.distance}function tu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)tu(r[a],t,e,!0)}}var ca=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Te(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Te(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var eu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var go=class extends Ti{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Uu(i,t,e,n){let s=Ug(n);switch(e){case vu:return i*t;case lc:return i*t/s.components*s.byteLength;case cc:return i*t/s.components*s.byteLength;case Ys:return i*t*2/s.components*s.byteLength;case hc:return i*t*2/s.components*s.byteLength;case Mu:return i*t*3/s.components*s.byteLength;case Pi:return i*t*4/s.components*s.byteLength;case uc:return i*t*4/s.components*s.byteLength;case yo:case vo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Mo:case So:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fc:case mc:return Math.max(i,16)*Math.max(t,8)/4;case dc:case pc:return Math.max(i,8)*Math.max(t,8)/2;case gc:case xc:case yc:case vc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _c:case bo:case Mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ec:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case wc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Dc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Uc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Oc:case Fc:case Bc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case kc:case zc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Eo:case Hc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ug(i){switch(i){case qn:case gu:return{byteLength:1,components:1};case fa:case xu:case Ci:return{byteLength:2,components:1};case ac:case oc:return{byteLength:2,components:4};case Ri:case rc:case yi:return{byteLength:4,components:1};case _u:case yu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:tc}}));typeof window<"u"&&(window.__THREE__?ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=tc);function Sp(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Og(i){let t=new WeakMap;function e(l,h){let u=l.array,f=l.usage,p=u.byteLength,m=i.createBuffer();i.bindBuffer(h,m),i.bufferData(h,u,f),l.onUploadCallback();let d;if(u instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)d=i.HALF_FLOAT;else if(u instanceof Uint16Array)l.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=i.SHORT;else if(u instanceof Uint32Array)d=i.UNSIGNED_INT;else if(u instanceof Int32Array)d=i.INT;else if(u instanceof Int8Array)d=i.BYTE;else if(u instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,h,u){let f=h.array,p=h.updateRanges;if(i.bindBuffer(u,l),p.length===0)i.bufferSubData(u,0,f);else{p.sort((d,y)=>d.start-y.start);let m=0;for(let d=1;d<p.length;d++){let y=p[m],T=p[d];T.start<=y.start+y.count+1?y.count=Math.max(y.count,T.start+T.count-y.start):(++m,p[m]=T)}p.length=m+1;for(let d=0,y=p.length;d<y;d++){let T=p[d];i.bufferSubData(u,T.start*f.BYTES_PER_ELEMENT,f,T.start,T.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(i.deleteBuffer(h.buffer),t.delete(l))}function a(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,h),u.version=l.version}}return{get:s,remove:r,update:a}}var Fg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bg=`#ifdef USE_ALPHAHASH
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
#endif`,kg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vg=`#ifdef USE_AOMAP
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
#endif`,Wg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xg=`#ifdef USE_BATCHING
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
#endif`,qg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$g=`#ifdef USE_IRIDESCENCE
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
#endif`,Kg=`#ifdef USE_BUMPMAP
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
#endif`,jg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,n0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,s0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,r0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,a0=`#define PI 3.141592653589793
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
} // validated`,o0=`vec3 transformedNormal = objectNormal;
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
#endif`,l0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,c0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,h0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,u0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,d0="gl_FragColor = linearToOutputTexel( gl_FragColor );",f0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,g0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_0=`#ifdef USE_ENVMAP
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
#endif`,y0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,v0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,M0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,S0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,b0=`#ifdef USE_GRADIENTMAP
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
}`,E0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,w0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,A0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,R0=`#ifdef USE_ENVMAP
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
#endif`,C0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,I0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,L0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,N0=`PhysicalMaterial material;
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
#endif`,D0=`uniform sampler2D dfgLUT;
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
}`,U0=`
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
#endif`,O0=`#if defined( RE_IndirectDiffuse )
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
#endif`,F0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,B0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,k0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,V0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,W0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,X0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,q0=`#if defined( USE_POINTS_UV )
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
#endif`,Y0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Z0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,J0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$0=`#if defined( USE_MORPHCOLORS )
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
#endif`,K0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j0=`#ifdef USE_MORPHTARGETS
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
#endif`,Q0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ex=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rx=`#ifdef USE_NORMALMAP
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
#endif`,ax=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ox=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ux=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,px=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_x=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mx=`float getShadowMask() {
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
}`,Sx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bx=`#ifdef USE_SKINNING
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
#endif`,Ex=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wx=`#ifdef USE_SKINNING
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
#endif`,Tx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ax=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Px=`#ifdef USE_TRANSMISSION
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
#endif`,Ix=`#ifdef USE_TRANSMISSION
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
#endif`,Lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ux=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ox=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fx=`uniform sampler2D t2D;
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
}`,Bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kx=`uniform float backgroundBlurriness;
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
}`,zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gx=`#include <common>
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
}`,Vx=`#if DEPTH_PACKING == 3200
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
}`,Wx=`#define DISTANCE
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
}`,Xx=`#define DISTANCE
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
}`,qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zx=`uniform float scale;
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
}`,Jx=`uniform vec3 diffuse;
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
}`,$x=`#include <common>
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
}`,Kx=`uniform vec3 diffuse;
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
}`,jx=`#define LAMBERT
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
}`,Qx=`#define LAMBERT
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
}`,t_=`#define MATCAP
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
}`,e_=`#define MATCAP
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
}`,n_=`#define NORMAL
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
}`,i_=`#define NORMAL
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
}`,s_=`#define PHONG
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
}`,r_=`#define PHONG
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
}`,a_=`#define STANDARD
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
}`,o_=`#define STANDARD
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
}`,l_=`#define TOON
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
}`,c_=`#define TOON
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
}`,h_=`uniform float size;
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
}`,u_=`uniform vec3 diffuse;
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
}`,d_=`#include <common>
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
}`,f_=`uniform vec3 color;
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
}`,p_=`uniform float rotation;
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
}`,m_=`uniform vec3 diffuse;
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
}`,Ae={alphahash_fragment:Fg,alphahash_pars_fragment:Bg,alphamap_fragment:kg,alphamap_pars_fragment:zg,alphatest_fragment:Hg,alphatest_pars_fragment:Gg,aomap_fragment:Vg,aomap_pars_fragment:Wg,batching_pars_vertex:Xg,batching_vertex:qg,begin_vertex:Yg,beginnormal_vertex:Zg,bsdfs:Jg,iridescence_fragment:$g,bumpmap_pars_fragment:Kg,clipping_planes_fragment:jg,clipping_planes_pars_fragment:Qg,clipping_planes_pars_vertex:t0,clipping_planes_vertex:e0,color_fragment:n0,color_pars_fragment:i0,color_pars_vertex:s0,color_vertex:r0,common:a0,defaultnormal_vertex:o0,displacementmap_pars_vertex:l0,displacementmap_vertex:c0,emissivemap_fragment:h0,emissivemap_pars_fragment:u0,colorspace_fragment:d0,colorspace_pars_fragment:f0,envmap_fragment:p0,envmap_common_pars_fragment:m0,envmap_pars_fragment:g0,envmap_pars_vertex:x0,envmap_physical_pars_fragment:R0,envmap_vertex:_0,fog_vertex:y0,fog_pars_vertex:v0,fog_fragment:M0,fog_pars_fragment:S0,gradientmap_pars_fragment:b0,lightmap_pars_fragment:E0,lights_lambert_fragment:w0,lights_lambert_pars_fragment:T0,lights_pars_begin:A0,lights_toon_fragment:C0,lights_toon_pars_fragment:P0,lights_phong_fragment:I0,lights_phong_pars_fragment:L0,lights_physical_fragment:N0,lights_physical_pars_fragment:D0,lights_fragment_begin:U0,lights_fragment_maps:O0,lights_fragment_end:F0,lightprobes_pars_fragment:B0,logdepthbuf_fragment:k0,logdepthbuf_pars_fragment:z0,logdepthbuf_pars_vertex:H0,logdepthbuf_vertex:G0,map_fragment:V0,map_pars_fragment:W0,map_particle_fragment:X0,map_particle_pars_fragment:q0,metalnessmap_fragment:Y0,metalnessmap_pars_fragment:Z0,morphinstance_vertex:J0,morphcolor_vertex:$0,morphnormal_vertex:K0,morphtarget_pars_vertex:j0,morphtarget_vertex:Q0,normal_fragment_begin:tx,normal_fragment_maps:ex,normal_pars_fragment:nx,normal_pars_vertex:ix,normal_vertex:sx,normalmap_pars_fragment:rx,clearcoat_normal_fragment_begin:ax,clearcoat_normal_fragment_maps:ox,clearcoat_pars_fragment:lx,iridescence_pars_fragment:cx,opaque_fragment:hx,packing:ux,premultiplied_alpha_fragment:dx,project_vertex:fx,dithering_fragment:px,dithering_pars_fragment:mx,roughnessmap_fragment:gx,roughnessmap_pars_fragment:xx,shadowmap_pars_fragment:_x,shadowmap_pars_vertex:yx,shadowmap_vertex:vx,shadowmask_pars_fragment:Mx,skinbase_vertex:Sx,skinning_pars_vertex:bx,skinning_vertex:Ex,skinnormal_vertex:wx,specularmap_fragment:Tx,specularmap_pars_fragment:Ax,tonemapping_fragment:Rx,tonemapping_pars_fragment:Cx,transmission_fragment:Px,transmission_pars_fragment:Ix,uv_pars_fragment:Lx,uv_pars_vertex:Nx,uv_vertex:Dx,worldpos_vertex:Ux,background_vert:Ox,background_frag:Fx,backgroundCube_vert:Bx,backgroundCube_frag:kx,cube_vert:zx,cube_frag:Hx,depth_vert:Gx,depth_frag:Vx,distance_vert:Wx,distance_frag:Xx,equirect_vert:qx,equirect_frag:Yx,linedashed_vert:Zx,linedashed_frag:Jx,meshbasic_vert:$x,meshbasic_frag:Kx,meshlambert_vert:jx,meshlambert_frag:Qx,meshmatcap_vert:t_,meshmatcap_frag:e_,meshnormal_vert:n_,meshnormal_frag:i_,meshphong_vert:s_,meshphong_frag:r_,meshphysical_vert:a_,meshphysical_frag:o_,meshtoon_vert:l_,meshtoon_frag:c_,points_vert:h_,points_frag:u_,shadow_vert:d_,shadow_frag:f_,sprite_vert:p_,sprite_frag:m_},Xt={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ye}},envmap:{envMap:{value:null},envMapRotation:{value:new ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ye},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0},uvTransform:{value:new ye}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}}},Xi={basic:{uniforms:Dn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:Dn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new _e(0)},envMapIntensity:{value:1}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:Dn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:Dn([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:Dn([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new _e(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:Dn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:Dn([Xt.points,Xt.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:Dn([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:Dn([Xt.common,Xt.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:Dn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:Dn([Xt.sprite,Xt.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ye}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distance:{uniforms:Dn([Xt.common,Xt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distance_vert,fragmentShader:Ae.distance_frag},shadow:{uniforms:Dn([Xt.lights,Xt.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};Xi.physical={uniforms:Dn([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ye},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ye},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ye},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ye},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ye},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ye}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};var Vc={r:0,b:0,g:0},g_=new Be,bp=new ye;bp.set(-1,0,0,0,1,0,0,0,1);function x_(i,t,e,n,s,r){let a=new _e(0),l=s===!0?0:1,h,u,f=null,p=0,m=null;function d(R){let O=R.isScene===!0?R.background:null;if(O&&O.isTexture){let C=R.backgroundBlurriness>0;O=t.get(O,C)}return O}function y(R){let O=!1,C=d(R);C===null?_(a,l):C&&C.isColor&&(_(C,1),O=!0);let z=i.xr.getEnvironmentBlendMode();z==="additive"?e.buffers.color.setClear(0,0,0,1,r):z==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||O)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function T(R,O){let C=d(O);C&&C.isCubeTexture?(u===void 0&&(u=new ae(new Ai(1,1,1),new _i({name:"BackgroundCubeMaterial",uniforms:gr(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(z,N,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=C,u.material.uniforms.backgroundBlurriness.value=O.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(g_.makeRotationFromEuler(O.backgroundRotation)).transpose(),C.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(bp),u.material.toneMapped=De.getTransfer(C.colorSpace)!==He,(f!==C||p!==C.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,f=C,p=C.version,m=i.toneMapping),u.layers.enableAll(),R.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(h===void 0&&(h=new ae(new hs(2,2),new _i({name:"BackgroundMaterial",uniforms:gr(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:qs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=C,h.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,h.material.toneMapped=De.getTransfer(C.colorSpace)!==He,C.matrixAutoUpdate===!0&&C.updateMatrix(),h.material.uniforms.uvTransform.value.copy(C.matrix),(f!==C||p!==C.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,f=C,p=C.version,m=i.toneMapping),h.layers.enableAll(),R.unshift(h,h.geometry,h.material,0,0,null))}function _(R,O){R.getRGB(Vc,Lu(i)),e.buffers.color.setClear(Vc.r,Vc.g,Vc.b,O,r)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(R,O=1){a.set(R),l=O,_(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(R){l=R,_(a,l)},render:y,addToRenderList:T,dispose:x}}function __(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,a=!1;function l($,tt,ct,q,ht){let ft=!1,at=p($,q,ct,tt);r!==at&&(r=at,u(r.object)),ft=d($,q,ct,ht),ft&&y($,q,ct,ht),ht!==null&&t.update(ht,i.ELEMENT_ARRAY_BUFFER),(ft||a)&&(a=!1,C($,tt,ct,q),ht!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(ht).buffer))}function h(){return i.createVertexArray()}function u($){return i.bindVertexArray($)}function f($){return i.deleteVertexArray($)}function p($,tt,ct,q){let ht=q.wireframe===!0,ft=n[tt.id];ft===void 0&&(ft={},n[tt.id]=ft);let at=$.isInstancedMesh===!0?$.id:0,St=ft[at];St===void 0&&(St={},ft[at]=St);let dt=St[ct.id];dt===void 0&&(dt={},St[ct.id]=dt);let vt=dt[ht];return vt===void 0&&(vt=m(h()),dt[ht]=vt),vt}function m($){let tt=[],ct=[],q=[];for(let ht=0;ht<e;ht++)tt[ht]=0,ct[ht]=0,q[ht]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:tt,enabledAttributes:ct,attributeDivisors:q,object:$,attributes:{},index:null}}function d($,tt,ct,q){let ht=r.attributes,ft=tt.attributes,at=0,St=ct.getAttributes();for(let dt in St)if(St[dt].location>=0){let Mt=ht[dt],ne=ft[dt];if(ne===void 0&&(dt==="instanceMatrix"&&$.instanceMatrix&&(ne=$.instanceMatrix),dt==="instanceColor"&&$.instanceColor&&(ne=$.instanceColor)),Mt===void 0||Mt.attribute!==ne||ne&&Mt.data!==ne.data)return!0;at++}return r.attributesNum!==at||r.index!==q}function y($,tt,ct,q){let ht={},ft=tt.attributes,at=0,St=ct.getAttributes();for(let dt in St)if(St[dt].location>=0){let Mt=ft[dt];Mt===void 0&&(dt==="instanceMatrix"&&$.instanceMatrix&&(Mt=$.instanceMatrix),dt==="instanceColor"&&$.instanceColor&&(Mt=$.instanceColor));let ne={};ne.attribute=Mt,Mt&&Mt.data&&(ne.data=Mt.data),ht[dt]=ne,at++}r.attributes=ht,r.attributesNum=at,r.index=q}function T(){let $=r.newAttributes;for(let tt=0,ct=$.length;tt<ct;tt++)$[tt]=0}function _($){x($,0)}function x($,tt){let ct=r.newAttributes,q=r.enabledAttributes,ht=r.attributeDivisors;ct[$]=1,q[$]===0&&(i.enableVertexAttribArray($),q[$]=1),ht[$]!==tt&&(i.vertexAttribDivisor($,tt),ht[$]=tt)}function R(){let $=r.newAttributes,tt=r.enabledAttributes;for(let ct=0,q=tt.length;ct<q;ct++)tt[ct]!==$[ct]&&(i.disableVertexAttribArray(ct),tt[ct]=0)}function O($,tt,ct,q,ht,ft,at){at===!0?i.vertexAttribIPointer($,tt,ct,ht,ft):i.vertexAttribPointer($,tt,ct,q,ht,ft)}function C($,tt,ct,q){T();let ht=q.attributes,ft=ct.getAttributes(),at=tt.defaultAttributeValues;for(let St in ft){let dt=ft[St];if(dt.location>=0){let vt=ht[St];if(vt===void 0&&(St==="instanceMatrix"&&$.instanceMatrix&&(vt=$.instanceMatrix),St==="instanceColor"&&$.instanceColor&&(vt=$.instanceColor)),vt!==void 0){let Mt=vt.normalized,ne=vt.itemSize,xe=t.get(vt);if(xe===void 0)continue;let xt=xe.buffer,Vt=xe.type,Kt=xe.bytesPerElement,Ot=Vt===i.INT||Vt===i.UNSIGNED_INT||vt.gpuType===rc;if(vt.isInterleavedBufferAttribute){let At=vt.data,fe=At.isInterleavedBuffer===!0?At.stride:At.itemSize,ln=vt.offset;if(At.isInstancedInterleavedBuffer||At.isInstancedBufferAttribute){for(let Zt=0;Zt<dt.locationSize;Zt++)x(dt.location+Zt,At.meshPerAttribute);$.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let Zt=0;Zt<dt.locationSize;Zt++)_(dt.location+Zt);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let Zt=0;Zt<dt.locationSize;Zt++)O(dt.location+Zt,ne/dt.locationSize,Vt,Mt,fe*Kt,(ln+ne/dt.locationSize*Zt)*Kt,Ot)}else{if(vt.isInstancedBufferAttribute){for(let At=0;At<dt.locationSize;At++)x(dt.location+At,vt.meshPerAttribute);$.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let At=0;At<dt.locationSize;At++)_(dt.location+At);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let At=0;At<dt.locationSize;At++)O(dt.location+At,ne/dt.locationSize,Vt,Mt,ne*Kt,ne/dt.locationSize*At*Kt,Ot)}}else if(at!==void 0){let Mt=at[St];if(Mt!==void 0)switch(Mt.length){case 2:i.vertexAttrib2fv(dt.location,Mt);break;case 3:i.vertexAttrib3fv(dt.location,Mt);break;case 4:i.vertexAttrib4fv(dt.location,Mt);break;default:i.vertexAttrib1fv(dt.location,Mt)}}}}R()}function z(){Q();for(let $ in n){let tt=n[$];for(let ct in tt){let q=tt[ct];for(let ht in q){let ft=q[ht];for(let at in ft)f(ft[at].object),delete ft[at];delete q[ht]}}delete n[$]}}function N($){if(n[$.id]===void 0)return;let tt=n[$.id];for(let ct in tt){let q=tt[ct];for(let ht in q){let ft=q[ht];for(let at in ft)f(ft[at].object),delete ft[at];delete q[ht]}}delete n[$.id]}function v($){for(let tt in n){let ct=n[tt];for(let q in ct){let ht=ct[q];if(ht[$.id]===void 0)continue;let ft=ht[$.id];for(let at in ft)f(ft[at].object),delete ft[at];delete ht[$.id]}}}function A($){for(let tt in n){let ct=n[tt],q=$.isInstancedMesh===!0?$.id:0,ht=ct[q];if(ht!==void 0){for(let ft in ht){let at=ht[ft];for(let St in at)f(at[St].object),delete at[St];delete ht[ft]}delete ct[q],Object.keys(ct).length===0&&delete n[tt]}}}function Q(){X(),a=!0,r!==s&&(r=s,u(r.object))}function X(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:Q,resetDefaultState:X,dispose:z,releaseStatesOfGeometry:N,releaseStatesOfObject:A,releaseStatesOfProgram:v,initAttributes:T,enableAttribute:_,disableUnusedAttributes:R}}function y_(i,t,e){let n;function s(h){n=h}function r(h,u){i.drawArrays(n,h,u),e.update(u,n,1)}function a(h,u,f){f!==0&&(i.drawArraysInstanced(n,h,u,f),e.update(u,n,f))}function l(h,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,u,0,f);let m=0;for(let d=0;d<f;d++)m+=u[d];e.update(m,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function v_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Pi&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(v){let A=v===Ci&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==qn&&v!==yi&&!A&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",f=h(u);f!==u&&(ce("WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),R=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),O=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),z=i.getParameter(i.MAX_SAMPLES),N=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:m,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:y,maxTextureSize:T,maxCubemapSize:_,maxAttributes:x,maxVertexUniforms:R,maxVaryings:O,maxFragmentUniforms:C,maxSamples:z,samples:N}}function M_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ei,l=new ye,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(p,m){let d=p.length!==0||m||n!==0||s;return s=m,n=p.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,m){e=f(p,m,0)},this.setState=function(p,m,d){let y=p.clippingPlanes,T=p.clipIntersection,_=p.clipShadows,x=i.get(p);if(!s||y===null||y.length===0||r&&!_)r?f(null):u();else{let R=r?0:n,O=R*4,C=x.clippingState||null;h.value=C,C=f(y,m,O,d);for(let z=0;z!==O;++z)C[z]=e[z];x.clippingState=C,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=R}};function u(){h.value!==e&&(h.value=e,h.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(p,m,d,y){let T=p!==null?p.length:0,_=null;if(T!==0){if(_=h.value,y!==!0||_===null){let x=d+T*4,R=m.matrixWorldInverse;l.getNormalMatrix(R),(_===null||_.length<x)&&(_=new Float32Array(x));for(let O=0,C=d;O!==T;++O,C+=4)a.copy(p[O]).applyMatrix4(R,l),a.normal.toArray(_,C),_[C+3]=a.constant}h.value=_,h.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,_}}var Ao=class extends si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ro(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ai(5,5,5),r=new _i({name:"CubemapFromEquirect",uniforms:gr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:dr});r.uniforms.tEquirect.value=e;let a=new ae(s,r),l=e.minFilter;return e.minFilter===ds&&(e.minFilter=kn),new la(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ep=256,S_=3,b_=20,Ep=256,wp=16,E_=3,w_=new W,T_=new _e,ga=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new la(1,10,null),this._boxMesh=new ae(new Ai(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=w_}=r,h=this._renderer;this._setSize(a);let u=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let p=h.autoClear,m=h.autoClearColor,d=h.autoClearDepth,y=h.autoClearStencil,T=t.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,T===null&&(t.background=h.getClearColor(T_));let _=new la(n,s,f);return _.position.copy(l),_.update(h,t),h.autoClear=p,h.autoClearColor=m,h.autoClearDepth=d,h.autoClearStencil=y,t.background=T,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(u,e)),this._applyPMREM(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ip(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ep,Ru(t))}_fromTexture(t,e){t.mapping===pr||t.mapping===da?this._setSize(t.image.length===0?ep:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=np(t,!1,!1),n=Math.log2(t)-S_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=np(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===pr||t.mapping===da?(this._cubemapMaterial===null&&(this._cubemapMaterial=sp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ip()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=A_(),this._integrationMaterial=R_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/wp);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-E_)r.roughness.value=l,this._renderCube(t,a,this._integrationMaterial);else{let h=l>0?Math.log2(e)+.5*Math.log2(6/(Ep*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=h,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=C_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function np(i,t,e){return new Ao(i,{minFilter:ds,generateMipmaps:t,type:Ci,colorSpace:$a,depthBuffer:e})}function Ro(i,t,e){return new _i({name:i,uniforms:t,vertexShader:Ae.cube_vert,fragmentShader:e,side:An,blending:dr,depthTest:!1,depthWrite:!1})}function A_(){return Ro("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function R_(){return Ro("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wp}},`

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
	`)}function C_(){return Ro("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${b_}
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
	`)}function P_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(m,d=!1){return m==null?null:d?a(m):r(m)}function r(m){if(m&&m.isTexture){let d=m.mapping;if(d===nc||d===ic)if(t.has(m)){let y=t.get(m).texture;return l(y,m.mapping)}else{let y=m.image;if(y&&y.height>0){let T=new Ao(y.height);return T.fromEquirectangularTexture(i,m),t.set(m,T),m.addEventListener("dispose",u),l(T.texture,m.mapping)}else return null}}return m}function a(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let d=m.mapping,y=d===nc||d===ic,T=d===pr||d===da;if(y||T){let _=e.get(m),x=_!==void 0?_.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==x)return n===null&&(n=new ga(i)),_=y?n.fromEquirectangular(m,_):n.fromCubemap(m,_),_.texture.pmremVersion=m.pmremVersion,e.set(m,_),_.texture;if(_!==void 0)return _.texture;{let R=m.image;return y&&R&&R.height>0||T&&R&&h(R)?(n===null&&(n=new ga(i)),_=y?n.fromEquirectangular(m):n.fromCubemap(m),_.texture.pmremVersion=m.pmremVersion,e.set(m,_),m.addEventListener("dispose",f),_.texture):null}}}return m}function l(m,d){return d===nc?m.mapping=pr:d===ic&&(m.mapping=da),m}function h(m){let d=0,y=6;for(let T=0;T<y;T++)m[T]!==void 0&&d++;return d===y}function u(m){let d=m.target;d.removeEventListener("dispose",u);let y=t.get(d);y!==void 0&&(t.delete(d),y.dispose())}function f(m){let d=m.target;d.removeEventListener("dispose",f);let y=e.get(d);y!==void 0&&(e.delete(d),y.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function I_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Wa("WebGLRenderer: "+n+" extension not supported."),s}}}function L_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(y=>delete s[y]);function l(y){h(y.target)}function h(y){y.index!==null&&t.remove(y.index);for(let _ in y.attributes)t.remove(y.attributes[_]);y.removeEventListener("dispose",l),delete s[y.id],a.unregister(y);let T=r.get(y);T&&(t.remove(T),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,e.memory.geometries--}function u(y,T){return s[T.id]!==void 0||(T.addEventListener("dispose",l),s[T.id]=new WeakRef(T),a.register(T,T.id,T),e.memory.geometries++),T}function f(y){let T=y.attributes;for(let _ in T)t.update(T[_],i.ARRAY_BUFFER)}function p(y){let T=y.index,_=y.attributes.position,x=0;if(_===void 0)return;let R=T!==null?T.array.length:_.array.length/3-1,O=_.count>=65535?eo:to,C=new O(Math.ceil(R/3)*6,1),z=C.array;if(T!==null){let v=T.array;x=T.version;for(let A=0,Q=0;A<R;A+=3){let X=v[A+0],$=v[A+1],tt=v[A+2];z[Q++]=X,z[Q++]=$,z[Q++]=$,z[Q++]=tt,z[Q++]=tt,z[Q++]=X}}else{x=_.version;for(let v=0,A=0;v<R;v+=3){let Q=v+0,X=v+1,$=v+2;z[A++]=Q,z[A++]=X,z[A++]=X,z[A++]=$,z[A++]=$,z[A++]=Q}}C.version=x;let N=r.get(y);N&&t.remove(N),r.set(y,C)}function m(y){let T=r.get(y);if(T){let _=y.index;_!==null&&T.version<_.version&&p(y)}else p(y);return r.get(y)}function d(){for(let y in s){let T=s[y].deref();T!==void 0&&h(T)}}return{get:u,update:f,getWireframeAttribute:m,dispose:d}}function N_(i,t,e){let n;function s(p){n=p}let r,a;function l(p){r=p.type,a=p.bytesPerElement}function h(p,m){i.drawElements(n,m,r,p*a),e.update(m,n,1)}function u(p,m,d){d!==0&&(i.drawElementsInstanced(n,m,r,p*a,d),e.update(m,n,d))}function f(p,m,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,p,0,d);let T=0;for(let _=0;_<d;_++)T+=m[_];e.update(T,n,1)}this.setMode=s,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function D_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:ge("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function U_(i,t,e){let n=new WeakMap,s=new nn;function r(a,l,h){let u=a.morphTargetInfluences,f=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,p=f!==void 0?f.length:0,m=n.get(l);if(m===void 0||m.count!==p){let Q=function(){v.dispose(),n.delete(l),l.removeEventListener("dispose",Q)};m!==void 0&&m.texture.dispose();let d=l.morphAttributes.position!==void 0,y=l.morphAttributes.normal!==void 0,T=l.morphAttributes.color!==void 0,_=l.morphAttributes.position||[],x=l.morphAttributes.normal||[],R=l.morphAttributes.color||[],O=0;d===!0&&(O=1),y===!0&&(O=2),T===!0&&(O=3);let C=l.attributes.position.count*O,z=1;C>t.maxTextureSize&&(z=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);let N=new Float32Array(C*z*4*p),v=new Qa(N,C,z,p);v.type=yi,v.needsUpdate=!0;let A=O*4;for(let X=0;X<p;X++){let $=_[X],tt=x[X],ct=R[X],q=C*z*4*X;for(let ht=0;ht<$.count;ht++){let ft=ht*A;d===!0&&(s.fromBufferAttribute($,ht),N[q+ft+0]=s.x,N[q+ft+1]=s.y,N[q+ft+2]=s.z,N[q+ft+3]=0),y===!0&&(s.fromBufferAttribute(tt,ht),N[q+ft+4]=s.x,N[q+ft+5]=s.y,N[q+ft+6]=s.z,N[q+ft+7]=0),T===!0&&(s.fromBufferAttribute(ct,ht),N[q+ft+8]=s.x,N[q+ft+9]=s.y,N[q+ft+10]=s.z,N[q+ft+11]=ct.itemSize===4?s.w:1)}}m={count:p,texture:v,size:new $t(C,z)},n.set(l,m),l.addEventListener("dispose",Q)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let T=0;T<u.length;T++)d+=u[T];let y=l.morphTargetsRelative?1:1-d;h.getUniforms().setValue(i,"morphTargetBaseInfluence",y),h.getUniforms().setValue(i,"morphTargetInfluences",u)}h.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),h.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function O_(i,t,e,n,s){let r=new WeakMap;function a(u){let f=s.render.frame,p=u.geometry,m=t.get(u,p);if(r.get(m)!==f&&(t.update(m),r.set(m,f)),u.isInstancedMesh&&(u.hasEventListener("dispose",h)===!1&&u.addEventListener("dispose",h),r.get(u)!==f&&(e.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,i.ARRAY_BUFFER),r.set(u,f))),u.isSkinnedMesh){let d=u.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return m}function l(){r=new WeakMap}function h(u){let f=u.target;f.removeEventListener("dispose",h),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:l}}var F_={[cu]:"LINEAR_TONE_MAPPING",[hu]:"REINHARD_TONE_MAPPING",[uu]:"CINEON_TONE_MAPPING",[xo]:"ACES_FILMIC_TONE_MAPPING",[fu]:"AGX_TONE_MAPPING",[pu]:"NEUTRAL_TONE_MAPPING",[du]:"CUSTOM_TONE_MAPPING"};function B_(i,t,e,n,s,r){let a=new si(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,h=null,u=null,f=new Tn;f.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Ve([0,2,0,0,2,0],2));let p=new kl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new ae(f,p),d=new po(-1,1,1,-1,0,1),y=null,T=null,_=!1,x,R=null,O=[],C=!1;this.setSize=function(z,N){a.setSize(z,N),l!==null&&l.setSize(z,N),h!==null&&h.setSize(z,N);for(let v=0;v<O.length;v++){let A=O[v];A.setSize&&A.setSize(z,N)}},this.setEffects=function(z){O=z,C=O.length>0&&O[0].isRenderPass===!0;let N=a.width,v=a.height;O.length>0&&l===null&&(l=new si(N,v,{type:Ci,depthBuffer:!1,stencilBuffer:!1}),h=new si(N,v,{type:Ci,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&O.some(Q=>Q.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&u===null&&(u=new cs(N,v),r===!0&&(u.format=fs,u.type=mr)),a.dispose(),a.depthTexture=A?u:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let Q=0;Q<O.length;Q++){let X=O[Q];X.setSize&&X.setSize(N,v),A&&X.needsDepthTexture===!0&&X.setDepthTexture&&X.setDepthTexture(u)}},this.begin=function(z,N){if(_||z.toneMapping===Vi&&O.length===0)return!1;if(R=N,N!==null){let v=N.width,A=N.height;(a.width!==v||a.height!==A)&&this.setSize(v,A)}return C===!1&&z.setRenderTarget(a),x=z.toneMapping,z.toneMapping=Vi,!0},this.hasRenderPass=function(){return C},this.end=function(z,N){z.toneMapping=x,_=!0;let v=a,A=l;for(let Q=0;Q<O.length;Q++){let X=O[Q];X.enabled!==!1&&(X.render(z,A,v,N),X.needsSwap!==!1&&(v=A,A=A===l?h:l))}if(y!==z.outputColorSpace||T!==z.toneMapping){y=z.outputColorSpace,T=z.toneMapping,p.defines={},De.getTransfer(y)===He&&(p.defines.SRGB_TRANSFER="");let Q=F_[T];Q&&(p.defines[Q]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=v.texture,z.setRenderTarget(R),z.render(m,d),R=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),f.dispose(),p.dispose()}}var Tp=new zn,Ap=new cs(1,1),Rp=new ao(1),Cp=new Qa,Pp=new Rl,Ip=new ro,rp=[],ap=[],op=new Float32Array(16),lp=new Float32Array(9),cp=new Float32Array(4);function xa(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=rp[s];if(r===void 0&&(r=new Float32Array(s),rp[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function vn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Mn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function qc(i,t){let e=ap[t];e===void 0&&(e=new Int32Array(t),ap[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function k_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2fv(this.addr,t),Mn(e,t)}}function H_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(vn(e,t))return;i.uniform3fv(this.addr,t),Mn(e,t)}}function G_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4fv(this.addr,t),Mn(e,t)}}function V_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Mn(e,t)}else{if(vn(e,n))return;cp.set(n),i.uniformMatrix2fv(this.addr,!1,cp),Mn(e,n)}}function W_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Mn(e,t)}else{if(vn(e,n))return;lp.set(n),i.uniformMatrix3fv(this.addr,!1,lp),Mn(e,n)}}function X_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Mn(e,t)}else{if(vn(e,n))return;op.set(n),i.uniformMatrix4fv(this.addr,!1,op),Mn(e,n)}}function q_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2iv(this.addr,t),Mn(e,t)}}function Z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;i.uniform3iv(this.addr,t),Mn(e,t)}}function J_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4iv(this.addr,t),Mn(e,t)}}function $_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function K_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2uiv(this.addr,t),Mn(e,t)}}function j_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;i.uniform3uiv(this.addr,t),Mn(e,t)}}function Q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4uiv(this.addr,t),Mn(e,t)}}function Yc(i){return i.version===0&&(i.compareFunction=Eu,i.needsUpdate=!0),i}function ty(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Yc(Ap):r=Tp,e.setTexture2D(t||r,s)}function ey(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Pp,s)}function ny(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Yc(Rp):r=Ip,e.setTextureCube(t||r,s)}function iy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Cp,s)}function sy(i){switch(i){case 5126:return k_;case 35664:return z_;case 35665:return H_;case 35666:return G_;case 35674:return V_;case 35675:return W_;case 35676:return X_;case 5124:case 35670:return q_;case 35667:case 35671:return Y_;case 35668:case 35672:return Z_;case 35669:case 35673:return J_;case 5125:return $_;case 36294:return K_;case 36295:return j_;case 36296:return Q_;case 35678:case 36198:case 36298:case 36306:case 35682:return ty;case 35679:case 36299:case 36307:return ey;case 35680:case 36300:case 36308:case 36293:return ny;case 36289:case 36303:case 36311:case 36292:return iy}}function ry(i,t){i.uniform1fv(this.addr,t)}function ay(i,t){let e=xa(t,this.size,2);i.uniform2fv(this.addr,e)}function oy(i,t){let e=xa(t,this.size,3);i.uniform3fv(this.addr,e)}function ly(i,t){let e=xa(t,this.size,4);i.uniform4fv(this.addr,e)}function cy(i,t){let e=xa(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function hy(i,t){let e=xa(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function uy(i,t){let e=xa(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function dy(i,t){i.uniform1iv(this.addr,t)}function fy(i,t){i.uniform2iv(this.addr,t)}function py(i,t){i.uniform3iv(this.addr,t)}function my(i,t){i.uniform4iv(this.addr,t)}function gy(i,t){i.uniform1uiv(this.addr,t)}function xy(i,t){i.uniform2uiv(this.addr,t)}function _y(i,t){i.uniform3uiv(this.addr,t)}function yy(i,t){i.uniform4uiv(this.addr,t)}function vy(i,t,e){let n=this.cache,s=t.length,r=qc(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Yc(Ap):a=Tp;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function My(i,t,e){let n=this.cache,s=t.length,r=qc(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Pp,r[a])}function Sy(i,t,e){let n=this.cache,s=t.length,r=qc(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Yc(Rp):a=Ip;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function by(i,t,e){let n=this.cache,s=t.length,r=qc(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Cp,r[a])}function Ey(i){switch(i){case 5126:return ry;case 35664:return ay;case 35665:return oy;case 35666:return ly;case 35674:return cy;case 35675:return hy;case 35676:return uy;case 5124:case 35670:return dy;case 35667:case 35671:return fy;case 35668:case 35672:return py;case 35669:case 35673:return my;case 5125:return gy;case 36294:return xy;case 36295:return _y;case 36296:return yy;case 35678:case 36198:case 36298:case 36306:case 35682:return vy;case 35679:case 36299:case 36307:return My;case 35680:case 36300:case 36308:case 36293:return Sy;case 36289:case 36303:case 36311:case 36292:return by}}var Bu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=sy(e.type)}},ku=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ey(e.type)}},zu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Ou=/(\w+)(\])?(\[|\.)?/g;function hp(i,t){i.seq.push(t),i.map[t.id]=t}function wy(i,t,e){let n=i.name,s=n.length;for(Ou.lastIndex=0;;){let r=Ou.exec(n),a=Ou.lastIndex,l=r[1],h=r[2]==="]",u=r[3];if(h&&(l=l|0),u===void 0||u==="["&&a+2===s){hp(e,u===void 0?new Bu(l,i,t):new ku(l,i,t));break}else{let p=e.map[l];p===void 0&&(p=new zu(l),hp(e,p)),e=p}}}var ma=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),h=t.getUniformLocation(e,l.name);wy(l,h,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],h=n[l.id];h.needsUpdate!==!1&&l.setValue(t,h.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function up(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ty=37297,Ay=0;function Ry(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var dp=new ye;function Cy(i){De._getMatrix(dp,De.workingColorSpace,i);let t=`mat3( ${dp.elements.map(e=>e.toFixed(4))} )`;switch(De.getTransfer(i)){case Ka:return[t,"LinearTransferOETF"];case He:return[t,"sRGBTransferOETF"];default:return ce("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function fp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ry(i.getShaderSource(t),l)}else return r}function Py(i,t){let e=Cy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Iy={[cu]:"Linear",[hu]:"Reinhard",[uu]:"Cineon",[xo]:"ACESFilmic",[fu]:"AgX",[pu]:"Neutral",[du]:"Custom"};function Ly(i,t){let e=Iy[t];return e===void 0?(ce("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Wc=new W;function Ny(){De.getLuminanceCoefficients(Wc);let i=Wc.x.toFixed(4),t=Wc.y.toFixed(4),e=Wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(To).join(`
`)}function Uy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Oy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function To(i){return i!==""}function pp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function mp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Fy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hu(i){return i.replace(Fy,By)}function By(i,t){let e=Ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Hu(e)}var ky=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gp(i){return i.replace(ky,zy)}function zy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Hy={[ur]:"SHADOWMAP_TYPE_PCF",[ha]:"SHADOWMAP_TYPE_VSM"};function Gy(i){return Hy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Vy={[da]:"ENVMAP_MODE_REFRACTION"};function Wy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Vy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Xy={[lu]:"ENVMAP_BLENDING_MULTIPLY",[Nf]:"ENVMAP_BLENDING_MIX",[Df]:"ENVMAP_BLENDING_ADD"};function qy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Xy[i.combine]||"ENVMAP_BLENDING_NONE"}function Yy(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,h=Gy(e),u=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Wy(e),p=qy(e),m=Dy(e),d=Uy(r),y=s.createProgram(),T,_,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(T=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(To).join(`
`),T.length>0&&(T+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(To).join(`
`),_.length>0&&(_+=`
`)):(T=[xp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(To).join(`
`),_=[xp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vi?"#define TONE_MAPPING":"",e.toneMapping!==Vi?Ae.tonemapping_pars_fragment:"",e.toneMapping!==Vi?Ly("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,Py("linearToOutputTexel",e.outputColorSpace),Ny(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(To).join(`
`)),a=Hu(a),a=pp(a,e),a=mp(a,e),l=Hu(l),l=pp(l,e),l=mp(l,e),a=gp(a),l=gp(l),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,T=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,_=["#define varying in",e.glslVersion===wu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let R=x+T+a,O=x+_+l,C=up(s,s.VERTEX_SHADER,R),z=up(s,s.FRAGMENT_SHADER,O);s.attachShader(y,C),s.attachShader(y,z),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function N(X){if(i.debug.checkShaderErrors){let $=s.getProgramInfoLog(y)||"",tt=s.getShaderInfoLog(C)||"",ct=s.getShaderInfoLog(z)||"",q=$.trim(),ht=tt.trim(),ft=ct.trim(),at=!0,St=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(at=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,C,z);else{let dt=fp(s,C,"vertex"),vt=fp(s,z,"fragment");ge("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+X.name+`
Material Type: `+X.type+`

Program Info Log: `+q+`
`+dt+`
`+vt)}else q!==""?ce("WebGLProgram: Program Info Log:",q):(ht===""||ft==="")&&(St=!1);St&&(X.diagnostics={runnable:at,programLog:q,vertexShader:{log:ht,prefix:T},fragmentShader:{log:ft,prefix:_}})}s.deleteShader(C),s.deleteShader(z),v=new ma(s,y),A=Oy(s,y)}let v;this.getUniforms=function(){return v===void 0&&N(this),v};let A;this.getAttributes=function(){return A===void 0&&N(this),A};let Q=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Q===!1&&(Q=s.getProgramParameter(y,Ty)),Q},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ay++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=C,this.fragmentShader=z,this}var Zy=0,Gu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Vu(t),e.set(t,n)),n}},Vu=class{constructor(t){this.id=Zy++,this.code=t,this.usedTimes=0}};function Jy(i){return i===Ys||i===bo||i===Eo}function $y(i,t,e,n,s,r){let a=new ea,l=new Gu,h=new Set,u=[],f=new Map,p=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return h.add(v),v===0?"uv":`uv${v}`}function y(v,A,Q,X,$,tt){let ct=X.fog,q=$.geometry,ht=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?X.environment:null,ft=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,at=t.get(v.envMap||ht,ft),St=m[v.type],dt=n.precision;v.precision!==null&&(dt=n.getMaxPrecision(v.precision),dt!==v.precision&&ce("WebGLProgram.getParameters:",v.precision,"not supported, using",dt,"instead."));let vt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Mt=vt!==void 0?vt.length:0,ne=0;q.morphAttributes.position!==void 0&&(ne=1),q.morphAttributes.normal!==void 0&&(ne=2),q.morphAttributes.color!==void 0&&(ne=3);let xe,xt,Vt,Kt;if(St){let It=Xi[St];xe=It.vertexShader,xt=It.fragmentShader}else{xe=v.vertexShader,xt=v.fragmentShader;let It=l.getVertexShaderStage(v),Fe=l.getFragmentShaderStage(v);l.update(v,It,Fe),Vt=It.id,Kt=Fe.id}let Ot=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),fe=$.isInstancedMesh===!0,ln=$.isBatchedMesh===!0,Zt=!!v.map,he=!!v.matcap,Le=!!at,pe=Le&&at.isPMREMTexture===!0,Ft=!!v.aoMap,ue=!!v.lightMap,sn=!!v.bumpMap&&v.wireframe===!1,Ye=!!v.normalMap,Gn=!!v.displacementMap,Ze=!!v.emissiveMap,hn=!!v.metalnessMap,Rn=!!v.roughnessMap,Un=v.anisotropy>0,H=v.clearcoat>0,On=v.diffuseRoughness>0,ie=v.dispersion>0,de=v.retroreflectivity>0,Ct=v.iridescence>0,We=v.sheen>0,se=v.transmission>0,le=Un&&!!v.anisotropyMap,P=H&&!!v.clearcoatMap,S=H&&!!v.clearcoatNormalMap,st=H&&!!v.clearcoatRoughnessMap,bt=On&&!!v.diffuseRoughnessMap,yt=Ct&&!!v.iridescenceMap,Pt=Ct&&!!v.iridescenceThicknessMap,Bt=We&&!!v.sheenColorMap,pt=We&&!!v.sheenRoughnessMap,gt=!!v.specularMap,Nt=!!v.specularColorMap,B=!!v.specularIntensityMap,et=se&&!!v.transmissionMap,j=se&&!!v.thicknessMap,_t=!!v.gradientMap,wt=!!v.alphaMap,Lt=v.alphaTest>0,ee=!!v.alphaHash,Me=!!v.extensions,Tt=Vi;v.toneMapped&&(Ot===null||Ot.isXRRenderTarget===!0)&&(Tt=i.toneMapping);let Rt=pe?at.isCompressedCubeTexture?at.image[0].mipmaps:at.mipmaps:null,Gt={shaderID:St,shaderType:v.type,shaderName:v.name,vertexShader:xe,fragmentShader:xt,defines:v.defines,customVertexShaderID:Vt,customFragmentShaderID:Kt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:dt,batching:ln,batchingColor:ln&&$._colorsTexture!==null,instancing:fe,instancingColor:fe&&$.instanceColor!==null,instancingMorph:fe&&$.morphTexture!==null,outputColorSpace:Ot===null?i.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:De.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Zt,matcap:he,envMap:Le,envMapMode:Le&&at.mapping,envMapPMREM:pe,envMapMaxLod:pe?Rt.length-1:null,envMapSize:pe?Rt[0].width:null,aoMap:Ft,lightMap:ue,bumpMap:sn,normalMap:Ye,displacementMap:Gn,emissiveMap:Ze,normalMapObjectSpace:Ye&&v.normalMapType===Ff,normalMapTangentSpace:Ye&&v.normalMapType===Gc,packedNormalMap:Ye&&v.normalMapType===Gc&&Jy(v.normalMap.format),metalnessMap:hn,roughnessMap:Rn,anisotropy:Un,anisotropyMap:le,clearcoat:H,clearcoatMap:P,clearcoatNormalMap:S,clearcoatRoughnessMap:st,diffuseRoughness:On,diffuseRoughnessMap:bt,dispersion:ie,retroreflection:de,iridescence:Ct,iridescenceMap:yt,iridescenceThicknessMap:Pt,sheen:We,sheenColorMap:Bt,sheenRoughnessMap:pt,specularMap:gt,specularColorMap:Nt,specularIntensityMap:B,transmission:se,transmissionMap:et,thicknessMap:j,gradientMap:_t,opaque:v.transparent===!1&&v.blending===ua&&v.alphaToCoverage===!1,alphaMap:wt,alphaTest:Lt,alphaHash:ee,combine:v.combine,mapUv:Zt&&d(v.map.channel),aoMapUv:Ft&&d(v.aoMap.channel),lightMapUv:ue&&d(v.lightMap.channel),bumpMapUv:sn&&d(v.bumpMap.channel),normalMapUv:Ye&&d(v.normalMap.channel),displacementMapUv:Gn&&d(v.displacementMap.channel),emissiveMapUv:Ze&&d(v.emissiveMap.channel),metalnessMapUv:hn&&d(v.metalnessMap.channel),roughnessMapUv:Rn&&d(v.roughnessMap.channel),anisotropyMapUv:le&&d(v.anisotropyMap.channel),clearcoatMapUv:P&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:bt&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:yt&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:pt&&d(v.sheenRoughnessMap.channel),specularMapUv:gt&&d(v.specularMap.channel),specularColorMapUv:Nt&&d(v.specularColorMap.channel),specularIntensityMapUv:B&&d(v.specularIntensityMap.channel),transmissionMapUv:et&&d(v.transmissionMap.channel),thicknessMapUv:j&&d(v.thicknessMap.channel),alphaMapUv:wt&&d(v.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Ye||Un),vertexNormals:!!q.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!q.attributes.uv&&(Zt||wt),fog:!!ct,useFog:v.fog===!0,fogExp2:!!ct&&ct.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||q.attributes.normal===void 0&&Ye===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:At,skinning:$.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:ne,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:tt.filter(It=>It.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&Q.length>0,shadowMapType:i.shadowMap.type,toneMapping:Tt,decodeVideoTexture:Zt&&v.map.isVideoTexture===!0&&De.getTransfer(v.map.colorSpace)===He,decodeVideoTextureEmissive:Ze&&v.emissiveMap.isVideoTexture===!0&&De.getTransfer(v.emissiveMap.colorSpace)===He,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Hn,flipSided:v.side===An,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Me&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&v.extensions.multiDraw===!0||ln)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Gt.vertexUv1s=h.has(1),Gt.vertexUv2s=h.has(2),Gt.vertexUv3s=h.has(3),h.clear(),Gt}function T(v){let A=[];if(v.shaderID?A.push(v.shaderID):(A.push(v.customVertexShaderID),A.push(v.customFragmentShaderID)),v.defines!==void 0)for(let Q in v.defines)A.push(Q),A.push(v.defines[Q]);return v.isRawShaderMaterial===!1&&(_(A,v),x(A,v),A.push(i.outputColorSpace)),A.push(v.customProgramCacheKey),A.join()}function _(v,A){v.push(A.precision),v.push(A.outputColorSpace),v.push(A.envMapMode),v.push(A.envMapPMREM),v.push(A.envMapMaxLod),v.push(A.envMapSize),v.push(A.mapUv),v.push(A.alphaMapUv),v.push(A.lightMapUv),v.push(A.aoMapUv),v.push(A.bumpMapUv),v.push(A.normalMapUv),v.push(A.displacementMapUv),v.push(A.emissiveMapUv),v.push(A.metalnessMapUv),v.push(A.roughnessMapUv),v.push(A.anisotropyMapUv),v.push(A.clearcoatMapUv),v.push(A.clearcoatNormalMapUv),v.push(A.clearcoatRoughnessMapUv),v.push(A.diffuseRoughnessMapUv),v.push(A.iridescenceMapUv),v.push(A.iridescenceThicknessMapUv),v.push(A.sheenColorMapUv),v.push(A.sheenRoughnessMapUv),v.push(A.specularMapUv),v.push(A.specularColorMapUv),v.push(A.specularIntensityMapUv),v.push(A.transmissionMapUv),v.push(A.thicknessMapUv),v.push(A.combine),v.push(A.fogExp2),v.push(A.sizeAttenuation),v.push(A.morphTargetsCount),v.push(A.numSunLights),v.push(A.numDirLights),v.push(A.numPointLights),v.push(A.numSpotLights),v.push(A.numSpotLightMaps),v.push(A.numHemiLights),v.push(A.numRectAreaLights),v.push(A.numSunLightShadows),v.push(A.numDirLightShadows),v.push(A.numPointLightShadows),v.push(A.numSpotLightShadows),v.push(A.numSpotLightShadowsWithMaps),v.push(A.numLightProbes),v.push(A.numLightProbeGrids),v.push(A.shadowMapType),v.push(A.toneMapping),v.push(A.numClippingPlanes),v.push(A.numClipIntersection),v.push(A.depthPacking)}function x(v,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function R(v){let A=m[v.type],Q;if(A){let X=Xi[A];Q=jf.clone(X.uniforms)}else Q=v.uniforms;return Q}function O(v,A){let Q=f.get(A);return Q!==void 0?++Q.usedTimes:(Q=new Yy(i,A,v,s),u.push(Q),f.set(A,Q)),Q}function C(v){if(--v.usedTimes===0){let A=u.indexOf(v);u[A]=u[u.length-1],u.pop(),f.delete(v.cacheKey),v.destroy()}}function z(v){l.remove(v)}function N(){l.dispose()}return{getParameters:y,getProgramCacheKey:T,getUniforms:R,acquireProgram:O,releaseProgram:C,releaseShaderCache:z,programs:u,dispose:N}}function Ky(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,h){i.get(a)[l]=h}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function jy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function _p(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function yp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(m){let d=0;return m.isInstancedMesh&&(d+=2),m.isSkinnedMesh&&(d+=1),d}function l(m,d,y,T,_,x){let R=i[t];return R===void 0?(R={id:m.id,object:m,geometry:d,material:y,materialVariant:a(m),groupOrder:T,renderOrder:m.renderOrder,z:_,group:x},i[t]=R):(R.id=m.id,R.object=m,R.geometry=d,R.material=y,R.materialVariant=a(m),R.groupOrder=T,R.renderOrder=m.renderOrder,R.z=_,R.group=x),t++,R}function h(m,d,y,T,_,x,R){R.reversedDepth===!0&&(_=-_);let O=l(m,d,y,T,_,x);y.transmission>0?n.push(O):y.transparent===!0?s.push(O):e.push(O)}function u(m,d,y,T,_,x){let R=l(m,d,y,T,_,x);y.transmission>0?n.unshift(R):y.transparent===!0?s.unshift(R):e.unshift(R)}function f(m,d){e.length>1&&e.sort(m||jy),n.length>1&&n.sort(d||_p),s.length>1&&s.sort(d||_p)}function p(){for(let m=t,d=i.length;m<d;m++){let y=i[m];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:h,unshift:u,finish:p,sort:f}}function Qy(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new yp,i.set(n,[a])):s>=r.length?(a=new yp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function tv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new _e};break;case"SpotLight":e={position:new W,direction:new W,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new _e,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":e={color:new _e,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function ev(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var nv=0;function iv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function sv(i){let t=new tv,e=ev(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new W);let s=new W,r=new Be,a=new Be;function l(u){let f=0,p=0,m=0;for(let tt=0;tt<9;tt++)n.probe[tt].set(0,0,0);let d=0,y=0,T=0,_=0,x=0,R=0,O=0,C=0,z=0,N=0,v=0,A=0,Q=0,X=0;u.sort(iv);for(let tt=0,ct=u.length;tt<ct;tt++){let q=u[tt],ht=q.color,ft=q.intensity,at=q.distance,St=null;if(q.shadow&&q.shadow.map&&(q.shadow.map.texture.format===Ys?St=q.shadow.map.texture:St=q.shadow.map.depthTexture||q.shadow.map.texture),q.isAmbientLight)f+=ht.r*ft,p+=ht.g*ft,m+=ht.b*ft;else if(q.isLightProbe){for(let dt=0;dt<9;dt++)n.probe[dt].addScaledVector(q.sh.coefficients[dt],ft);X++}else if(q.isSunLight){let dt=t.get(q);if(dt.color.copy(q.color).multiplyScalar(q.intensity),q.castShadow){let vt=q.shadow,Mt=e.get(q);Mt.shadowIntensity=vt.intensity,Mt.shadowBias=vt.bias,Mt.shadowNormalBias=vt.normalBias,Mt.shadowRadius=vt.radius,Mt.shadowMapSize.copy(vt.mapSize).multiply(vt.getFrameExtents()),n.sunShadow[y]=Mt,n.sunShadowMap[y]=St;let ne=vt.getViewportCount();for(let xe=0;xe<ne;xe++)n.sunShadowMatrix[T+xe]=vt.getMatrix(xe),n.sunShadowCascade[T+xe]=vt._cascadeData[xe];T+=ne,y++}n.sun[d]=dt,d++}else if(q.isDirectionalLight){let dt=t.get(q);if(dt.color.copy(q.color).multiplyScalar(q.intensity),q.castShadow){let vt=q.shadow,Mt=e.get(q);Mt.shadowIntensity=vt.intensity,Mt.shadowBias=vt.bias,Mt.shadowNormalBias=vt.normalBias,Mt.shadowRadius=vt.radius,Mt.shadowMapSize=vt.mapSize,n.directionalShadow[_]=Mt,n.directionalShadowMap[_]=St,n.directionalShadowMatrix[_]=q.shadow.matrix,z++}n.directional[_]=dt,_++}else if(q.isSpotLight){let dt=t.get(q);dt.position.setFromMatrixPosition(q.matrixWorld),dt.color.copy(ht).multiplyScalar(ft),dt.distance=at,dt.coneCos=Math.cos(q.angle),dt.penumbraCos=Math.cos(q.angle*(1-q.penumbra)),dt.decay=q.decay,n.spot[R]=dt;let vt=q.shadow;if(q.map&&(n.spotLightMap[A]=q.map,A++,vt.updateMatrices(q),q.castShadow&&Q++),n.spotLightMatrix[R]=vt.matrix,q.castShadow){let Mt=e.get(q);Mt.shadowIntensity=vt.intensity,Mt.shadowBias=vt.bias,Mt.shadowNormalBias=vt.normalBias,Mt.shadowRadius=vt.radius,Mt.shadowMapSize=vt.mapSize,n.spotShadow[R]=Mt,n.spotShadowMap[R]=St,v++}R++}else if(q.isRectAreaLight){let dt=t.get(q);dt.color.copy(ht).multiplyScalar(ft),dt.halfWidth.set(q.width*.5,0,0),dt.halfHeight.set(0,q.height*.5,0),n.rectArea[O]=dt,O++}else if(q.isPointLight){let dt=t.get(q);if(dt.color.copy(q.color).multiplyScalar(q.intensity),dt.distance=q.distance,dt.decay=q.decay,q.castShadow){let vt=q.shadow,Mt=e.get(q);Mt.shadowIntensity=vt.intensity,Mt.shadowBias=vt.bias,Mt.shadowNormalBias=vt.normalBias,Mt.shadowRadius=vt.radius,Mt.shadowMapSize=vt.mapSize,Mt.shadowCameraNear=vt.camera.near,Mt.shadowCameraFar=vt.camera.far,n.pointShadow[x]=Mt,n.pointShadowMap[x]=St,n.pointShadowMatrix[x]=q.shadow.matrix,N++}n.point[x]=dt,x++}else if(q.isHemisphereLight){let dt=t.get(q);dt.skyColor.copy(q.color).multiplyScalar(ft),dt.groundColor.copy(q.groundColor).multiplyScalar(ft),n.hemi[C]=dt,C++}}O>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Xt.LTC_FLOAT_1,n.rectAreaLTC2=Xt.LTC_FLOAT_2):(n.rectAreaLTC1=Xt.LTC_HALF_1,n.rectAreaLTC2=Xt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=p,n.ambient[2]=m;let $=n.hash;($.sunLength!==d||$.directionalLength!==_||$.pointLength!==x||$.spotLength!==R||$.rectAreaLength!==O||$.hemiLength!==C||$.numSunShadows!==y||$.numDirectionalShadows!==z||$.numPointShadows!==N||$.numSpotShadows!==v||$.numSpotMaps!==A||$.numLightProbes!==X)&&(n.sun.length=d,n.directional.length=_,n.spot.length=R,n.rectArea.length=O,n.point.length=x,n.hemi.length=C,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=z,n.directionalShadowMap.length=z,n.directionalShadowMatrix.length=z,n.pointShadow.length=N,n.pointShadowMap.length=N,n.pointShadowMatrix.length=N,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+A-Q,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=Q,n.numLightProbes=X,$.sunLength=d,$.directionalLength=_,$.pointLength=x,$.spotLength=R,$.rectAreaLength=O,$.hemiLength=C,$.numSunShadows=y,$.numDirectionalShadows=z,$.numPointShadows=N,$.numSpotShadows=v,$.numSpotMaps=A,$.numLightProbes=X,n.version=nv++)}function h(u,f){let p=0,m=0,d=0,y=0,T=0,_=0,x=f.matrixWorldInverse;for(let R=0,O=u.length;R<O;R++){let C=u[R];if(C.isSunLight){let z=n.sun[p];z.direction.setFromMatrixPosition(C.matrixWorld),z.direction.transformDirection(x),p++}else if(C.isDirectionalLight){let z=n.directional[m];z.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),z.direction.sub(s),z.direction.transformDirection(x),m++}else if(C.isSpotLight){let z=n.spot[y];z.position.setFromMatrixPosition(C.matrixWorld),z.position.applyMatrix4(x),z.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),z.direction.sub(s),z.direction.transformDirection(x),y++}else if(C.isRectAreaLight){let z=n.rectArea[T];z.position.setFromMatrixPosition(C.matrixWorld),z.position.applyMatrix4(x),a.identity(),r.copy(C.matrixWorld),r.premultiply(x),a.extractRotation(r),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),z.halfWidth.applyMatrix4(a),z.halfHeight.applyMatrix4(a),T++}else if(C.isPointLight){let z=n.point[d];z.position.setFromMatrixPosition(C.matrixWorld),z.position.applyMatrix4(x),d++}else if(C.isHemisphereLight){let z=n.hemi[_];z.direction.setFromMatrixPosition(C.matrixWorld),z.direction.transformDirection(x),_++}}}return{setup:l,setupView:h,state:n}}function vp(i){let t=new sv(i),e=[],n=[],s=[];function r(p){f.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function l(p){n.push(p)}function h(){t.setup(e),s.sort((p,m)=>p.priority-m.priority||p.id-m.id)}function u(p){t.setupView(e,p)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:h,setupLightsView:u,pushLight:a,pushShadow:l}}function rv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new vp(i),t.set(s,[l])):r>=a.length?(l=new vp(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var av=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ov=`uniform sampler2D shadow_pass;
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
}`,lv=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],cv=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Mp=new Be,wo=new W,Fu=new W;function hv(i,t,e){let n=new zs,s=new $t,r=new $t,a=new nn,l=new zl,h=new Hl,u={},f=e.maxTextureSize,p={[qs]:An,[An]:qs,[Hn]:Hn},m=new _i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:av,fragmentShader:ov}),d=m.clone();d.defines.HORIZONTAL_PASS=1;let y=new Tn;y.setAttribute("position",new wi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new ae(y,m),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ur;let x=this.type;this.render=function(N,v,A){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||N.length===0)return;this.type===ec&&(ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ur);let Q=i.getRenderTarget(),X=i.getActiveCubeFace(),$=i.getActiveMipmapLevel(),tt=i.state;tt.setBlending(dr),tt.buffers.depth.getReversed()===!0?tt.buffers.color.setClear(0,0,0,0):tt.buffers.color.setClear(1,1,1,1),tt.buffers.depth.setTest(!0),tt.setScissorTest(!1);let ct=x!==this.type;ct&&v.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(ht=>ht.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,ht=N.length;q<ht;q++){let ft=N[q],at=ft.shadow;if(at===void 0){ce("WebGLShadowMap:",ft,"has no shadow.");continue}if(at.autoUpdate===!1&&at.needsUpdate===!1)continue;s.copy(at.mapSize);let St=at.getFrameExtents();s.multiply(St),r.copy(at.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/St.x),s.x=r.x*St.x,at.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/St.y),s.y=r.y*St.y,at.mapSize.y=r.y));let dt=i.state.buffers.depth.getReversed();if(at.camera._reversedDepth=dt,at.map===null||ct===!0){if(at.map!==null&&(at.map.depthTexture!==null&&(at.map.depthTexture.dispose(),at.map.depthTexture=null),at.map.dispose()),this.type===ha){if(ft.isPointLight){ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}at.map=new si(s.x,s.y,{format:Ys,type:Ci,minFilter:kn,magFilter:kn,generateMipmaps:!1}),at.map.texture.name=ft.name+".shadowMap",at.map.depthTexture=new cs(s.x,s.y,yi),at.map.depthTexture.name=ft.name+".shadowMapDepth",at.map.depthTexture.format=rs,at.map.depthTexture.compareFunction=null,at.map.depthTexture.minFilter=gn,at.map.depthTexture.magFilter=gn}else ft.isPointLight?(at.map=new Ao(s.x),at.map.depthTexture=new ao(s.x,Ri)):(at.map=new si(s.x,s.y),at.map.depthTexture=new cs(s.x,s.y,Ri)),at.map.depthTexture.name=ft.name+".shadowMap",at.map.depthTexture.format=rs,this.type===ur?(at.map.depthTexture.compareFunction=dt?bu:Su,at.map.depthTexture.minFilter=kn,at.map.depthTexture.magFilter=kn):(at.map.depthTexture.compareFunction=null,at.map.depthTexture.minFilter=gn,at.map.depthTexture.magFilter=gn);at.camera.updateProjectionMatrix()}at.map.isWebGLCubeRenderTarget!==!0&&(at.map.width!==s.x||at.map.height!==s.y)&&at.map.setSize(s.x,s.y);let vt=at.map.isWebGLCubeRenderTarget?6:at.getViewportCount();ft.isPointLight!==!0&&at.updateMatrices(ft,A);let Mt=at.camera.layers.mask&4294967294?at.camera.layers:A.layers;for(let ne=0;ne<vt;ne++){let xe=at.getCamera(ne);if(ft.isPointLight){let xt=at.camera,Vt=at.matrix,Kt=ft.distance||xt.far;Kt!==xt.far&&(xt.far=Kt,xt.updateProjectionMatrix()),wo.setFromMatrixPosition(ft.matrixWorld),xt.position.copy(wo),Fu.copy(xt.position),Fu.add(lv[ne]),xt.up.copy(cv[ne]),xt.lookAt(Fu),xt.updateMatrixWorld(),Vt.makeTranslation(-wo.x,-wo.y,-wo.z),Mp.multiplyMatrices(xt.projectionMatrix,xt.matrixWorldInverse),at._frustum.setFromProjectionMatrix(Mp,xt.coordinateSystem,xt.reversedDepth)}if(at.map.isWebGLCubeRenderTarget)i.setRenderTarget(at.map,ne),i.clear();else{ne===0&&(i.setRenderTarget(at.map),i.clear());let xt=at.getViewport(ne);a.set(r.x*xt.x,r.y*xt.y,r.x*xt.z,r.y*xt.w),tt.viewport(a)}n=at.getFrustum(ne),C(v,A,xe,ft,Mt,this.type)}at.isPointLightShadow!==!0&&this.type===ha&&R(at,A),at.needsUpdate=!1}x=this.type,_.needsUpdate=!1,i.setRenderTarget(Q,X,$)};function R(N,v){let A=t.update(T);m.defines.VSM_SAMPLES!==N.blurSamples&&(m.defines.VSM_SAMPLES=N.blurSamples,d.defines.VSM_SAMPLES=N.blurSamples,m.needsUpdate=!0,d.needsUpdate=!0),N.mapPass===null?N.mapPass=new si(s.x,s.y,{format:Ys,type:Ci}):(N.mapPass.width!==N.map.width||N.mapPass.height!==N.map.height)&&N.mapPass.setSize(N.map.width,N.map.height),m.uniforms.shadow_pass.value=N.map.depthTexture,m.uniforms.resolution.value.set(N.map.width,N.map.height),m.uniforms.radius.value=N.radius,i.setRenderTarget(N.mapPass),i.clear(),i.renderBufferDirect(v,null,A,m,T,null),d.uniforms.shadow_pass.value=N.mapPass.texture,d.uniforms.resolution.value.set(N.map.width,N.map.height),d.uniforms.radius.value=N.radius,i.setRenderTarget(N.map),i.clear(),i.renderBufferDirect(v,null,A,d,T,null)}function O(N,v,A,Q){let X=null,$=A.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if($!==void 0)X=$;else if(X=A.isPointLight===!0?h:l,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let tt=X.uuid,ct=v.uuid,q=u[tt];q===void 0&&(q={},u[tt]=q);let ht=q[ct];ht===void 0&&(ht=X.clone(),q[ct]=ht,v.addEventListener("dispose",z)),X=ht}if(X.visible=v.visible,X.wireframe=v.wireframe,Q===ha?X.side=v.shadowSide!==null?v.shadowSide:v.side:X.side=v.shadowSide!==null?v.shadowSide:p[v.side],X.alphaMap=v.alphaMap,X.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,X.map=v.map,X.clipShadows=v.clipShadows,X.clippingPlanes=v.clippingPlanes,X.clipIntersection=v.clipIntersection,X.displacementMap=v.displacementMap,X.displacementScale=v.displacementScale,X.displacementBias=v.displacementBias,X.wireframeLinewidth=v.wireframeLinewidth,X.linewidth=v.linewidth,A.isPointLight===!0&&X.isMeshDistanceMaterial===!0){let tt=i.properties.get(X);tt.light=A}return X}function C(N,v,A,Q,X,$){if(N.visible===!1)return;if(N.layers.test(X)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&$===ha)&&(!N.frustumCulled||N.intersectsFrustum(n))){N.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,N.matrixWorld);let q=t.update(N),ht=N.material;if(Array.isArray(ht)){let ft=q.groups;for(let at=0,St=ft.length;at<St;at++){let dt=ft[at],vt=ht[dt.materialIndex];if(vt&&vt.visible){let Mt=O(N,vt,Q,$);N.onBeforeShadow(i,N,v,A,q,Mt,dt),i.renderBufferDirect(A,null,q,Mt,N,dt),N.onAfterShadow(i,N,v,A,q,Mt,dt)}}}else if(ht.visible){let ft=O(N,ht,Q,$);N.onBeforeShadow(i,N,v,A,q,ft,null),i.renderBufferDirect(A,null,q,ft,N,null),N.onAfterShadow(i,N,v,A,q,ft,null)}}let ct=N.children;for(let q=0,ht=ct.length;q<ht;q++)C(ct[q],v,A,Q,X,$)}function z(N){N.target.removeEventListener("dispose",z);for(let A in u){let Q=u[A],X=N.target.uuid;X in Q&&(Q[X].dispose(),delete Q[X])}}}function uv(i,t){function e(){let B=!1,et=new nn,j=null,_t=new nn(0,0,0,0);return{setMask:function(wt){j!==wt&&!B&&(i.colorMask(wt,wt,wt,wt),j=wt)},setLocked:function(wt){B=wt},setClear:function(wt,Lt,ee,Me,Tt){Tt===!0&&(wt*=Me,Lt*=Me,ee*=Me),et.set(wt,Lt,ee,Me),_t.equals(et)===!1&&(i.clearColor(wt,Lt,ee,Me),_t.copy(et))},reset:function(){B=!1,j=null,_t.set(-1,0,0,0)}}}function n(){let B=!1,et=!1,j=null,_t=null,wt=null;return{setReversed:function(Lt){if(et!==Lt){let ee=t.get("EXT_clip_control");Lt?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT),et=Lt;let Me=wt;wt=null,this.setClear(Me)}},getReversed:function(){return et},setTest:function(Lt){Lt?At(i.DEPTH_TEST):fe(i.DEPTH_TEST)},setMask:function(Lt){j!==Lt&&!B&&(i.depthMask(Lt),j=Lt)},setFunc:function(Lt){if(et&&(Lt=Zf[Lt]),_t!==Lt){switch(Lt){case gl:i.depthFunc(i.NEVER);break;case xl:i.depthFunc(i.ALWAYS);break;case _l:i.depthFunc(i.LESS);break;case $r:i.depthFunc(i.LEQUAL);break;case yl:i.depthFunc(i.EQUAL);break;case vl:i.depthFunc(i.GEQUAL);break;case Ml:i.depthFunc(i.GREATER);break;case Sl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=Lt}},setLocked:function(Lt){B=Lt},setClear:function(Lt){wt!==Lt&&(wt=Lt,et&&(Lt=1-Lt),i.clearDepth(Lt))},reset:function(){B=!1,j=null,_t=null,wt=null,et=!1}}}function s(){let B=!1,et=null,j=null,_t=null,wt=null,Lt=null,ee=null,Me=null,Tt=null;return{setTest:function(Rt){B||(Rt?At(i.STENCIL_TEST):fe(i.STENCIL_TEST))},setMask:function(Rt){et!==Rt&&!B&&(i.stencilMask(Rt),et=Rt)},setFunc:function(Rt,Gt,It){(j!==Rt||_t!==Gt||wt!==It)&&(i.stencilFunc(Rt,Gt,It),j=Rt,_t=Gt,wt=It)},setOp:function(Rt,Gt,It){(Lt!==Rt||ee!==Gt||Me!==It)&&(i.stencilOp(Rt,Gt,It),Lt=Rt,ee=Gt,Me=It)},setLocked:function(Rt){B=Rt},setClear:function(Rt){Tt!==Rt&&(i.clearStencil(Rt),Tt=Rt)},reset:function(){B=!1,et=null,j=null,_t=null,wt=null,Lt=null,ee=null,Me=null,Tt=null}}}let r=new e,a=new n,l=new s,h={},u=new WeakMap,f={},p={},m={},d=new WeakMap,y=[],T=null,_=!1,x=null,R=null,O=null,C=null,z=null,N=null,v=null,A=new _e(0,0,0),Q=0,X=!1,$=null,tt=null,ct=null,q=null,ht=null,ft=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),at=!1,St=0,dt=i.getParameter(i.VERSION);dt.indexOf("WebGL")!==-1?(St=parseFloat(/^WebGL (\d)/.exec(dt)[1]),at=St>=1):dt.indexOf("OpenGL ES")!==-1&&(St=parseFloat(/^OpenGL ES (\d)/.exec(dt)[1]),at=St>=2);let vt=null,Mt={},ne=i.getParameter(i.SCISSOR_BOX),xe=i.getParameter(i.VIEWPORT),xt=new nn().fromArray(ne),Vt=new nn().fromArray(xe);function Kt(B,et,j,_t){let wt=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(B,Lt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ee=0;ee<j;ee++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(et,0,i.RGBA,1,1,_t,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(et+ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return Lt}let Ot={};Ot[i.TEXTURE_2D]=Kt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ot[i.TEXTURE_CUBE_MAP]=Kt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ot[i.TEXTURE_2D_ARRAY]=Kt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ot[i.TEXTURE_3D]=Kt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),At(i.DEPTH_TEST),a.setFunc($r),sn(!1),Ye(nu),At(i.CULL_FACE),Ft(dr);function At(B){f[B]!==!0&&(i.enable(B),f[B]=!0)}function fe(B){f[B]!==!1&&(i.disable(B),f[B]=!1)}function ln(B,et){return m[B]!==et?(i.bindFramebuffer(B,et),m[B]=et,B===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=et),B===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=et),!0):!1}function Zt(B,et){let j=y,_t=!1;if(B){j=d.get(et),j===void 0&&(j=[],d.set(et,j));let wt=B.textures;if(j.length!==wt.length||j[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,ee=wt.length;Lt<ee;Lt++)j[Lt]=i.COLOR_ATTACHMENT0+Lt;j.length=wt.length,_t=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,_t=!0);_t&&i.drawBuffers(j)}function he(B){return T!==B?(i.useProgram(B),T=B,!0):!1}let Le={[fr]:i.FUNC_ADD,[gf]:i.FUNC_SUBTRACT,[xf]:i.FUNC_REVERSE_SUBTRACT};Le[_f]=i.MIN,Le[yf]=i.MAX;let pe={[vf]:i.ZERO,[Mf]:i.ONE,[Sf]:i.SRC_COLOR,[au]:i.SRC_ALPHA,[Rf]:i.SRC_ALPHA_SATURATE,[Tf]:i.DST_COLOR,[Ef]:i.DST_ALPHA,[bf]:i.ONE_MINUS_SRC_COLOR,[ou]:i.ONE_MINUS_SRC_ALPHA,[Af]:i.ONE_MINUS_DST_COLOR,[wf]:i.ONE_MINUS_DST_ALPHA,[Cf]:i.CONSTANT_COLOR,[Pf]:i.ONE_MINUS_CONSTANT_COLOR,[If]:i.CONSTANT_ALPHA,[Lf]:i.ONE_MINUS_CONSTANT_ALPHA};function Ft(B,et,j,_t,wt,Lt,ee,Me,Tt,Rt){if(B===dr){_===!0&&(fe(i.BLEND),_=!1);return}if(_===!1&&(At(i.BLEND),_=!0),B!==mf){if(B!==x||Rt!==X){if((R!==fr||z!==fr)&&(i.blendEquation(i.FUNC_ADD),R=fr,z=fr),Rt)switch(B){case ua:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case iu:i.blendFunc(i.ONE,i.ONE);break;case su:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ru:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ge("WebGLState: Invalid blending: ",B);break}else switch(B){case ua:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case iu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case su:ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ru:ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ge("WebGLState: Invalid blending: ",B);break}O=null,C=null,N=null,v=null,A.set(0,0,0),Q=0,x=B,X=Rt}return}wt=wt||et,Lt=Lt||j,ee=ee||_t,(et!==R||wt!==z)&&(i.blendEquationSeparate(Le[et],Le[wt]),R=et,z=wt),(j!==O||_t!==C||Lt!==N||ee!==v)&&(i.blendFuncSeparate(pe[j],pe[_t],pe[Lt],pe[ee]),O=j,C=_t,N=Lt,v=ee),(Me.equals(A)===!1||Tt!==Q)&&(i.blendColor(Me.r,Me.g,Me.b,Tt),A.copy(Me),Q=Tt),x=B,X=!1}function ue(B,et){B.side===Hn?fe(i.CULL_FACE):At(i.CULL_FACE);let j=B.side===An;et&&(j=!j),sn(j),B.blending===ua&&B.transparent===!1?Ft(dr):Ft(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let _t=B.stencilWrite;l.setTest(_t),_t&&(l.setMask(B.stencilWriteMask),l.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),l.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ze(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?At(i.SAMPLE_ALPHA_TO_COVERAGE):fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function sn(B){$!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),$=B)}function Ye(B){B!==ff?(At(i.CULL_FACE),B!==tt&&(B===nu?i.cullFace(i.BACK):B===pf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):fe(i.CULL_FACE),tt=B}function Gn(B){B!==ct&&(at&&i.lineWidth(B),ct=B)}function Ze(B,et,j){B?(At(i.POLYGON_OFFSET_FILL),(q!==et||ht!==j)&&(q=et,ht=j,a.getReversed()&&(et=-et,j=-j),i.polygonOffset(et,j))):fe(i.POLYGON_OFFSET_FILL)}function hn(B){B?At(i.SCISSOR_TEST):fe(i.SCISSOR_TEST)}function Rn(B){B===void 0&&(B=i.TEXTURE0+ft-1),vt!==B&&(i.activeTexture(B),vt=B)}function Un(B,et,j){j===void 0&&(vt===null?j=i.TEXTURE0+ft-1:j=vt);let _t=Mt[j];_t===void 0&&(_t={type:void 0,texture:void 0},Mt[j]=_t),(_t.type!==B||_t.texture!==et)&&(vt!==j&&(i.activeTexture(j),vt=j),i.bindTexture(B,et||Ot[B]),_t.type=B,_t.texture=et)}function H(){let B=Mt[vt];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function On(){try{i.compressedTexImage2D(...arguments)}catch(B){ge("WebGLState:",B)}}function ie(){try{i.compressedTexImage3D(...arguments)}catch(B){ge("WebGLState:",B)}}function de(){try{i.texSubImage2D(...arguments)}catch(B){ge("WebGLState:",B)}}function Ct(){try{i.texSubImage3D(...arguments)}catch(B){ge("WebGLState:",B)}}function We(){try{i.compressedTexSubImage2D(...arguments)}catch(B){ge("WebGLState:",B)}}function se(){try{i.compressedTexSubImage3D(...arguments)}catch(B){ge("WebGLState:",B)}}function le(){try{i.texStorage2D(...arguments)}catch(B){ge("WebGLState:",B)}}function P(){try{i.texStorage3D(...arguments)}catch(B){ge("WebGLState:",B)}}function S(){try{i.texImage2D(...arguments)}catch(B){ge("WebGLState:",B)}}function st(){try{i.texImage3D(...arguments)}catch(B){ge("WebGLState:",B)}}function bt(B){return p[B]!==void 0?p[B]:i.getParameter(B)}function yt(B,et){p[B]!==et&&(i.pixelStorei(B,et),p[B]=et)}function Pt(B){xt.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),xt.copy(B))}function Bt(B){Vt.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),Vt.copy(B))}function pt(B,et){let j=u.get(et);j===void 0&&(j=new WeakMap,u.set(et,j));let _t=j.get(B);_t===void 0&&(_t=i.getUniformBlockIndex(et,B.name),i.uniformBlockBinding(et,_t,_t),j.set(B,_t))}function gt(B,et,j){let wt=u.get(et).get(B);h[wt]!==j&&(i.bindBufferBase(i.UNIFORM_BUFFER,wt,j),h[wt]=j)}function Nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},p={},vt=null,Mt={},m={},h={},d=new WeakMap,y=[],T=null,_=!1,x=null,R=null,O=null,C=null,z=null,N=null,v=null,A=new _e(0,0,0),Q=0,X=!1,$=null,tt=null,ct=null,q=null,ht=null,xt.set(0,0,i.canvas.width,i.canvas.height),Vt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:At,disable:fe,bindFramebuffer:ln,drawBuffers:Zt,useProgram:he,setBlending:Ft,setMaterial:ue,setFlipSided:sn,setCullFace:Ye,setLineWidth:Gn,setPolygonOffset:Ze,setScissorTest:hn,activeTexture:Rn,bindTexture:Un,unbindTexture:H,compressedTexImage2D:On,compressedTexImage3D:ie,texImage2D:S,texImage3D:st,pixelStorei:yt,getParameter:bt,updateUBOMapping:pt,uniformBlockBinding:gt,texStorage2D:le,texStorage3D:P,texSubImage2D:de,texSubImage3D:Ct,compressedTexSubImage2D:We,compressedTexSubImage3D:se,scissor:Pt,viewport:Bt,reset:Nt}}function dv(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new $t,f=new WeakMap,p=new Set,m,d=new WeakMap,y=new Set,T=new FinalizationRegistry(P=>y.delete(P)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,S){return _?new OffscreenCanvas(P,S):ja("canvas")}function R(P,S,st){let bt=1,yt=le(P);if((yt.width>st||yt.height>st)&&(bt=st/Math.max(yt.width,yt.height)),bt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Pt=Math.floor(bt*yt.width),Bt=Math.floor(bt*yt.height);m===void 0&&(m=x(Pt,Bt));let pt=S?x(Pt,Bt):m;return pt.width=Pt,pt.height=Bt,pt.getContext("2d").drawImage(P,0,0,Pt,Bt),ce("WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+Pt+"x"+Bt+")."),pt}else return"data"in P&&ce("WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),P;return P}function O(P){return P.generateMipmaps}function C(P){i.generateMipmap(P)}function z(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function N(P,S,st,bt,yt,Pt=!1){if(P!==null){if(i[P]!==void 0)return i[P];ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Bt;bt&&(Bt=t.get("EXT_texture_norm16"),Bt||ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pt=S;if(S===i.RED&&(st===i.FLOAT&&(pt=i.R32F),st===i.HALF_FLOAT&&(pt=i.R16F),st===i.UNSIGNED_BYTE&&(pt=i.R8),st===i.UNSIGNED_SHORT&&Bt&&(pt=Bt.R16_EXT),st===i.SHORT&&Bt&&(pt=Bt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(st===i.UNSIGNED_BYTE&&(pt=i.R8UI),st===i.UNSIGNED_SHORT&&(pt=i.R16UI),st===i.UNSIGNED_INT&&(pt=i.R32UI),st===i.BYTE&&(pt=i.R8I),st===i.SHORT&&(pt=i.R16I),st===i.INT&&(pt=i.R32I)),S===i.RG&&(st===i.FLOAT&&(pt=i.RG32F),st===i.HALF_FLOAT&&(pt=i.RG16F),st===i.UNSIGNED_BYTE&&(pt=i.RG8),st===i.UNSIGNED_SHORT&&Bt&&(pt=Bt.RG16_EXT),st===i.SHORT&&Bt&&(pt=Bt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(st===i.UNSIGNED_BYTE&&(pt=i.RG8UI),st===i.UNSIGNED_SHORT&&(pt=i.RG16UI),st===i.UNSIGNED_INT&&(pt=i.RG32UI),st===i.BYTE&&(pt=i.RG8I),st===i.SHORT&&(pt=i.RG16I),st===i.INT&&(pt=i.RG32I)),S===i.RGB_INTEGER&&(st===i.UNSIGNED_BYTE&&(pt=i.RGB8UI),st===i.UNSIGNED_SHORT&&(pt=i.RGB16UI),st===i.UNSIGNED_INT&&(pt=i.RGB32UI),st===i.BYTE&&(pt=i.RGB8I),st===i.SHORT&&(pt=i.RGB16I),st===i.INT&&(pt=i.RGB32I)),S===i.RGBA_INTEGER&&(st===i.UNSIGNED_BYTE&&(pt=i.RGBA8UI),st===i.UNSIGNED_SHORT&&(pt=i.RGBA16UI),st===i.UNSIGNED_INT&&(pt=i.RGBA32UI),st===i.BYTE&&(pt=i.RGBA8I),st===i.SHORT&&(pt=i.RGBA16I),st===i.INT&&(pt=i.RGBA32I)),S===i.RGB&&(st===i.UNSIGNED_SHORT&&Bt&&(pt=Bt.RGB16_EXT),st===i.SHORT&&Bt&&(pt=Bt.RGB16_SNORM_EXT),st===i.UNSIGNED_INT_5_9_9_9_REV&&(pt=i.RGB9_E5),st===i.UNSIGNED_INT_10F_11F_11F_REV&&(pt=i.R11F_G11F_B10F)),S===i.RGBA){let gt=Pt?Ka:De.getTransfer(yt);st===i.FLOAT&&(pt=i.RGBA32F),st===i.HALF_FLOAT&&(pt=i.RGBA16F),st===i.UNSIGNED_BYTE&&(pt=gt===He?i.SRGB8_ALPHA8:i.RGBA8),st===i.UNSIGNED_SHORT&&Bt&&(pt=Bt.RGBA16_EXT),st===i.SHORT&&Bt&&(pt=Bt.RGBA16_SNORM_EXT),st===i.UNSIGNED_SHORT_4_4_4_4&&(pt=i.RGBA4),st===i.UNSIGNED_SHORT_5_5_5_1&&(pt=i.RGB5_A1)}return(pt===i.R16F||pt===i.R32F||pt===i.RG16F||pt===i.RG32F||pt===i.RGBA16F||pt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function v(P,S){let st;return P?S===null||S===Ri||S===mr?st=i.DEPTH24_STENCIL8:S===yi?st=i.DEPTH32F_STENCIL8:S===fa&&(st=i.DEPTH24_STENCIL8,ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ri||S===mr?st=i.DEPTH_COMPONENT24:S===yi?st=i.DEPTH_COMPONENT32F:S===fa&&(st=i.DEPTH_COMPONENT16),st}function A(P,S){return O(P)===!0||P.isFramebufferTexture&&P.minFilter!==gn&&P.minFilter!==kn?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function Q(P){let S=new WeakRef(P);n.get(P).__ref=S,y.add(S),T.register(P,S,S)}function X(P){let S=n.get(P).__ref;S!==void 0&&(y.delete(S),T.unregister(S))}function $(P){ct(P.target)}function tt(P){q(P.target)}function ct(P){P.removeEventListener("dispose",$),X(P),ft(P),P.isVideoTexture&&f.delete(P),P.isHTMLTexture&&p.delete(P)}function q(P){P.removeEventListener("dispose",tt),X(P),St(P)}function ht(){for(let P of y){let S=P.deref();S!==void 0&&(S.isRenderTarget===!0?q(S):ct(S))}y.clear(),p.clear()}function ft(P){let S=n.get(P);if(S.__webglInit===void 0)return;let st=P.source,bt=d.get(st);if(bt){let yt=bt[S.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&at(P),Object.keys(bt).length===0&&d.delete(st)}n.remove(P)}function at(P){let S=n.get(P);i.deleteTexture(S.__webglTexture);let st=P.source,bt=d.get(st);delete bt[S.__cacheKey],a.memory.textures--}function St(P){let S=n.get(P);S.__depthDisposeCallback&&S.__depthDisposeCallback();let st=P.depthTexture;if(st&&st.renderTarget===P&&ct(st),P.isWebGLCubeRenderTarget)for(let yt=0;yt<6;yt++){if(Array.isArray(S.__webglFramebuffer[yt]))for(let Pt=0;Pt<S.__webglFramebuffer[yt].length;Pt++)i.deleteFramebuffer(S.__webglFramebuffer[yt][Pt]);else i.deleteFramebuffer(S.__webglFramebuffer[yt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[yt])}else{if(Array.isArray(S.__webglFramebuffer))for(let yt=0;yt<S.__webglFramebuffer.length;yt++)i.deleteFramebuffer(S.__webglFramebuffer[yt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let yt=0;yt<S.__webglColorRenderbuffer.length;yt++)S.__webglColorRenderbuffer[yt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[yt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let bt=P.textures;for(let yt=0,Pt=bt.length;yt<Pt;yt++){let Bt=n.get(bt[yt]);Bt.__webglTexture&&(i.deleteTexture(Bt.__webglTexture),a.memory.textures--),n.remove(bt[yt])}n.remove(P)}let dt=0;function vt(){dt=0}function Mt(){return dt}function ne(P){dt=P}function xe(){let P=dt;return P>=s.maxTextures&&ce("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),dt+=1,P}function xt(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.mipmapsAutoUpdate),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function Vt(P,S){let st=n.get(P);if(P.isVideoTexture&&We(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&st.__version!==P.version){let bt=P.image;if(bt===null)ce("WebGLRenderer: Texture marked for update but no image data found.");else if(bt.complete===!1)ce("WebGLRenderer: Texture marked for update but image is incomplete");else{ue(st,P,S);return}}else P.isExternalTexture&&(st.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,st.__webglTexture,i.TEXTURE0+S)}function Kt(P,S){let st=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&st.__version!==P.version){ue(st,P,S);return}else P.isExternalTexture&&(st.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,st.__webglTexture,i.TEXTURE0+S)}function Ot(P,S){let st=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&st.__version!==P.version){ue(st,P,S);return}e.bindTexture(i.TEXTURE_3D,st.__webglTexture,i.TEXTURE0+S)}function At(P,S){let st=n.get(P);if(P.version>0&&st.__version!==P.version){sn(st,P,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture,i.TEXTURE0+S)}let fe={[bl]:i.REPEAT,[zi]:i.CLAMP_TO_EDGE,[El]:i.MIRRORED_REPEAT},ln={[gn]:i.NEAREST,[Uf]:i.NEAREST_MIPMAP_NEAREST,[_o]:i.NEAREST_MIPMAP_LINEAR,[kn]:i.LINEAR,[sc]:i.LINEAR_MIPMAP_NEAREST,[ds]:i.LINEAR_MIPMAP_LINEAR},Zt={[kf]:i.NEVER,[Eu]:i.ALWAYS,[zf]:i.LESS,[Su]:i.LEQUAL,[Hf]:i.EQUAL,[bu]:i.GEQUAL,[Gf]:i.GREATER,[Vf]:i.NOTEQUAL};function he(P,S){if(S.type===yi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===kn||S.magFilter===sc||S.magFilter===_o||S.magFilter===ds||S.minFilter===kn||S.minFilter===sc||S.minFilter===_o||S.minFilter===ds)&&ce("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,fe[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,fe[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,fe[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ln[S.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ln[S.minFilter]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Zt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===gn||S.minFilter!==_o&&S.minFilter!==ds||S.type===yi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Le(P,S){let st=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",$),Q(S));let bt=S.source,yt=d.get(bt);yt===void 0&&(yt={},d.set(bt,yt));let Pt=xt(S);if(Pt!==P.__cacheKey){yt[Pt]===void 0&&(yt[Pt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,st=!0),yt[Pt].usedTimes++;let Bt=yt[P.__cacheKey];Bt!==void 0&&(yt[P.__cacheKey].usedTimes--,Bt.usedTimes===0&&at(S)),P.__cacheKey=Pt,P.__webglTexture=yt[Pt].texture}return st}function pe(P,S,st){return Math.floor(Math.floor(P/st)/S)}function Ft(P,S,st,bt){let Pt=P.updateRanges;if(Pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,st,bt,S.data);else{Pt.sort((B,et)=>B.start-et.start);let Bt=0;for(let B=1;B<Pt.length;B++){let et=Pt[Bt],j=Pt[B],_t=et.start+et.count,wt=pe(j.start,S.width,4),Lt=pe(et.start,S.width,4);j.start<=_t+1&&wt===Lt&&pe(j.start+j.count-1,S.width,4)===wt?et.count=Math.max(et.count,j.start+j.count-et.start):(++Bt,Pt[Bt]=j)}Pt.length=Bt+1;let pt=e.getParameter(i.UNPACK_ROW_LENGTH),gt=e.getParameter(i.UNPACK_SKIP_PIXELS),Nt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let B=0,et=Pt.length;B<et;B++){let j=Pt[B],_t=Math.floor(j.start/4),wt=Math.ceil(j.count/4),Lt=_t%S.width,ee=Math.floor(_t/S.width),Me=wt,Tt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,ee),e.texSubImage2D(i.TEXTURE_2D,0,Lt,ee,Me,Tt,st,bt,S.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,pt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Nt)}}function ue(P,S,st){let bt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(bt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(bt=i.TEXTURE_3D);let yt=Le(P,S),Pt=S.source;e.bindTexture(bt,P.__webglTexture,i.TEXTURE0+st);let Bt=n.get(Pt);if(Pt.version!==Bt.__version||yt===!0){if(e.activeTexture(i.TEXTURE0+st),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let Tt=De.getPrimaries(De.workingColorSpace),Rt=S.colorSpace===ps?null:De.getPrimaries(S.colorSpace),Gt=S.colorSpace===ps||Tt===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let gt=R(S.image,!1,s.maxTextureSize);gt=se(S,gt);let Nt=r.convert(S.format,S.colorSpace),B=r.convert(S.type),et=N(S.internalFormat,Nt,B,S.normalized,S.colorSpace,S.isVideoTexture);he(bt,S);let j,_t=S.mipmaps,wt=S.isVideoTexture!==!0,Lt=Bt.__version===void 0||yt===!0,ee=Pt.dataReady,Me=A(S,gt);if(S.isDepthTexture)et=v(S.format===fs,S.type),Lt&&(wt?e.texStorage2D(i.TEXTURE_2D,1,et,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,et,gt.width,gt.height,0,Nt,B,null));else if(S.isDataTexture)if(_t.length>0){wt&&Lt&&e.texStorage2D(i.TEXTURE_2D,Me,et,_t[0].width,_t[0].height);for(let Tt=0,Rt=_t.length;Tt<Rt;Tt++)j=_t[Tt],wt?ee&&e.texSubImage2D(i.TEXTURE_2D,Tt,0,0,j.width,j.height,Nt,B,j.data):e.texImage2D(i.TEXTURE_2D,Tt,et,j.width,j.height,0,Nt,B,j.data);S.generateMipmaps=!1}else wt?(Lt&&e.texStorage2D(i.TEXTURE_2D,Me,et,gt.width,gt.height),ee&&Ft(S,gt,Nt,B)):e.texImage2D(i.TEXTURE_2D,0,et,gt.width,gt.height,0,Nt,B,gt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){wt&&Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Me,et,_t[0].width,_t[0].height,gt.depth);for(let Tt=0,Rt=_t.length;Tt<Rt;Tt++)if(j=_t[Tt],S.format!==Pi)if(Nt!==null)if(wt){if(ee)if(S.layerUpdates.size>0){let Gt=Uu(j.width,j.height,S.format,S.type);for(let It of S.layerUpdates){let Fe=j.data.subarray(It*Gt/j.data.BYTES_PER_ELEMENT,(It+1)*Gt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Tt,0,0,It,j.width,j.height,1,Nt,Fe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Tt,0,0,0,j.width,j.height,gt.depth,Nt,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Tt,et,j.width,j.height,gt.depth,0,j.data,0,0);else ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?ee&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Tt,0,0,0,j.width,j.height,gt.depth,Nt,B,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Tt,et,j.width,j.height,gt.depth,0,Nt,B,j.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{wt&&Lt&&e.texStorage2D(i.TEXTURE_2D,Me,et,_t[0].width,_t[0].height);for(let Tt=0,Rt=_t.length;Tt<Rt;Tt++)j=_t[Tt],S.format!==Pi?Nt!==null?wt?ee&&e.compressedTexSubImage2D(i.TEXTURE_2D,Tt,0,0,j.width,j.height,Nt,j.data):e.compressedTexImage2D(i.TEXTURE_2D,Tt,et,j.width,j.height,0,j.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?ee&&e.texSubImage2D(i.TEXTURE_2D,Tt,0,0,j.width,j.height,Nt,B,j.data):e.texImage2D(i.TEXTURE_2D,Tt,et,j.width,j.height,0,Nt,B,j.data)}else if(S.isDataArrayTexture)if(wt){if(Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Me,et,gt.width,gt.height,gt.depth),ee)if(S.layerUpdates.size>0){let Tt=Uu(gt.width,gt.height,S.format,S.type);for(let Rt of S.layerUpdates){let Gt=gt.data.subarray(Rt*Tt/gt.data.BYTES_PER_ELEMENT,(Rt+1)*Tt/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Rt,gt.width,gt.height,1,Nt,B,Gt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Nt,B,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,et,gt.width,gt.height,gt.depth,0,Nt,B,gt.data);else if(S.isData3DTexture)wt?(Lt&&e.texStorage3D(i.TEXTURE_3D,Me,et,gt.width,gt.height,gt.depth),ee&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Nt,B,gt.data)):e.texImage3D(i.TEXTURE_3D,0,et,gt.width,gt.height,gt.depth,0,Nt,B,gt.data);else if(S.isFramebufferTexture){if(Lt)if(wt)e.texStorage2D(i.TEXTURE_2D,Me,et,gt.width,gt.height);else{let Tt=gt.width,Rt=gt.height;for(let Gt=0;Gt<Me;Gt++)e.texImage2D(i.TEXTURE_2D,Gt,et,Tt,Rt,0,Nt,B,null),Tt>>=1,Rt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let Tt=i.canvas;if(Tt.hasAttribute("layoutsubtree")||Tt.setAttribute("layoutsubtree","true"),gt.parentNode!==Tt){Tt.appendChild(gt),p.add(S),Tt.onpaint=Rt=>{let Gt=Rt.changedElements;for(let It of p)Gt.includes(It.image)&&(It.needsUpdate=!0)},Tt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,gt);else{let Gt=i.RGBA,It=i.RGBA,Fe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Gt,It,Fe,gt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_t.length>0){if(wt&&Lt){let Tt=le(_t[0]);e.texStorage2D(i.TEXTURE_2D,Me,et,Tt.width,Tt.height)}for(let Tt=0,Rt=_t.length;Tt<Rt;Tt++)j=_t[Tt],wt?ee&&e.texSubImage2D(i.TEXTURE_2D,Tt,0,0,Nt,B,j):e.texImage2D(i.TEXTURE_2D,Tt,et,Nt,B,j);S.generateMipmaps=!1}else if(wt){if(Lt){let Tt=le(gt);e.texStorage2D(i.TEXTURE_2D,Me,et,Tt.width,Tt.height)}ee&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Nt,B,gt)}else e.texImage2D(i.TEXTURE_2D,0,et,Nt,B,gt);O(S)&&S.mipmapsAutoUpdate===!0&&C(bt),Bt.__version=Pt.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function sn(P,S,st){if(S.image.length!==6)return;let bt=Le(P,S),yt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+st);let Pt=n.get(yt);if(yt.version!==Pt.__version||bt===!0){e.activeTexture(i.TEXTURE0+st);let Bt=De.getPrimaries(De.workingColorSpace),pt=S.colorSpace===ps?null:De.getPrimaries(S.colorSpace),gt=S.colorSpace===ps||Bt===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Nt=S.isCompressedTexture||S.image[0].isCompressedTexture,B=S.image[0]&&S.image[0].isDataTexture,et=[];for(let It=0;It<6;It++)!Nt&&!B?et[It]=R(S.image[It],!0,s.maxCubemapSize):et[It]=B?S.image[It].image:S.image[It],et[It]=se(S,et[It]);let j=et[0],_t=r.convert(S.format,S.colorSpace),wt=r.convert(S.type),Lt=N(S.internalFormat,_t,wt,S.normalized,S.colorSpace),ee=S.isVideoTexture!==!0,Me=Pt.__version===void 0||bt===!0,Tt=yt.dataReady,Rt=A(S,j);he(i.TEXTURE_CUBE_MAP,S);let Gt;if(S.isDepthTexture){if(Lt=v(S.format===fs,S.type),Me)if(ee)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Lt,j.width,j.height);else for(let It=0;It<6;It++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Lt,j.width,j.height,0,_t,wt,null)}else if(Nt){ee&&Me&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,Lt,j.width,j.height);for(let It=0;It<6;It++){Gt=et[It].mipmaps;for(let Fe=0;Fe<Gt.length;Fe++){let Je=Gt[Fe];S.format!==Pi?_t!==null?ee?Tt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Fe,0,0,Je.width,Je.height,_t,Je.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Fe,Lt,Je.width,Je.height,0,Je.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ee?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Fe,0,0,Je.width,Je.height,_t,wt,Je.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Fe,Lt,Je.width,Je.height,0,_t,wt,Je.data)}}}else{if(Gt=S.mipmaps,ee&&Me){Gt.length>0&&Rt++;let It=le(et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,Lt,It.width,It.height)}for(let It=0;It<6;It++)if(B){ee?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,et[It].width,et[It].height,_t,wt,et[It].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Lt,et[It].width,et[It].height,0,_t,wt,et[It].data);for(let Fe=0;Fe<Gt.length;Fe++){let Qe=Gt[Fe].image[It].image;ee?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Fe+1,0,0,Qe.width,Qe.height,_t,wt,Qe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Fe+1,Lt,Qe.width,Qe.height,0,_t,wt,Qe.data)}}else{ee?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,_t,wt,et[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Lt,_t,wt,et[It]);for(let Fe=0;Fe<Gt.length;Fe++){let Je=Gt[Fe];ee?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Fe+1,0,0,_t,wt,Je.image[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Fe+1,Lt,_t,wt,Je.image[It])}}}O(S)&&S.mipmapsAutoUpdate===!0&&C(i.TEXTURE_CUBE_MAP),Pt.__version=yt.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function Ye(P,S,st,bt,yt,Pt){let Bt=r.convert(st.format,st.colorSpace),pt=r.convert(st.type),gt=N(st.internalFormat,Bt,pt,st.normalized,st.colorSpace),Nt=n.get(S),B=n.get(st);if(B.__renderTarget=S,!Nt.__hasExternalTextures){let et=Math.max(1,S.width>>Pt),j=Math.max(1,S.height>>Pt);yt===i.TEXTURE_3D||yt===i.TEXTURE_2D_ARRAY?e.texImage3D(yt,Pt,gt,et,j,S.depth,0,Bt,pt,null):e.texImage2D(yt,Pt,gt,et,j,0,Bt,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Ct(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,yt,B.__webglTexture,0,de(S)):(yt===i.TEXTURE_2D||yt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,bt,yt,B.__webglTexture,Pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gn(P,S,st){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){let bt=S.depthTexture,yt=bt&&bt.isDepthTexture?bt.type:null,Pt=v(S.stencilBuffer,yt),Bt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ct(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(S),Pt,S.width,S.height):st?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(S),Pt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Pt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Bt,i.RENDERBUFFER,P)}else{let bt=S.textures;for(let yt=0;yt<bt.length;yt++){let Pt=bt[yt],Bt=r.convert(Pt.format,Pt.colorSpace),pt=r.convert(Pt.type),gt=N(Pt.internalFormat,Bt,pt,Pt.normalized,Pt.colorSpace);Ct(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(S),gt,S.width,S.height):st?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(S),gt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,gt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ze(P,S,st){let bt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let yt=n.get(S.depthTexture);yt.__renderTarget=S;let Pt=bt?S.depthTexture.image[0]:S.depthTexture.image;(!yt.__webglTexture||Pt.width!==S.width||Pt.height!==S.height)&&(Pt.width=S.width,Pt.height=S.height,S.depthTexture.needsUpdate=!0),bt?At(S.depthTexture,0):Vt(S.depthTexture,0);let Bt=yt.__webglTexture,pt=de(S),gt=bt?i.TEXTURE_CUBE_MAP_POSITIVE_X+st:i.TEXTURE_2D,Nt=S.depthTexture.format===fs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===rs)Ct(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Nt,gt,Bt,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,Nt,gt,Bt,0);else if(S.depthTexture.format===fs)Ct(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Nt,gt,Bt,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,Nt,gt,Bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function hn(P){let S=n.get(P),st=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let bt=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),bt){let yt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,bt.removeEventListener("dispose",yt)};bt.addEventListener("dispose",yt),S.__depthDisposeCallback=yt}S.__boundDepthTexture=bt}if(P.depthTexture&&!S.__autoAllocateDepthBuffer)if(st)for(let bt=0;bt<6;bt++)Ze(S.__webglFramebuffer[bt],P,bt);else P.texture.mipmaps.length>0?Ze(S.__webglFramebuffer[0],P,0):Ze(S.__webglFramebuffer,P,0);else if(st){S.__webglDepthbuffer=[];for(let bt=0;bt<6;bt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[bt]),S.__webglDepthbuffer[bt]===void 0)S.__webglDepthbuffer[bt]=i.createRenderbuffer(),Gn(S.__webglDepthbuffer[bt],P,!1);else{let yt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=S.__webglDepthbuffer[bt];i.bindRenderbuffer(i.RENDERBUFFER,Pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,Pt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Gn(S.__webglDepthbuffer,P,!1);else{let yt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,Pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rn(P,S,st){let bt=n.get(P);S!==void 0&&Ye(bt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),st!==void 0&&hn(P)}function Un(P){let S=P.texture,st=n.get(P),bt=n.get(S);P.addEventListener("dispose",tt),Q(P);let yt=P.textures,Pt=P.isWebGLCubeRenderTarget===!0,Bt=yt.length>1;if(Bt||(bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture()),bt.__version=S.version,a.memory.textures++),Pt){st.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(S.mipmaps.length>0){st.__webglFramebuffer[pt]=[];for(let gt=0;gt<S.mipmaps.length;gt++)st.__webglFramebuffer[pt][gt]=i.createFramebuffer()}else st.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(S.mipmaps.length>0){st.__webglFramebuffer=[];for(let pt=0;pt<S.mipmaps.length;pt++)st.__webglFramebuffer[pt]=i.createFramebuffer()}else st.__webglFramebuffer=i.createFramebuffer();if(Bt)for(let pt=0,gt=yt.length;pt<gt;pt++){let Nt=n.get(yt[pt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Ct(P)===!1){st.__webglMultisampledFramebuffer=i.createFramebuffer(),st.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let pt=0;pt<yt.length;pt++){let gt=yt[pt];st.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,st.__webglColorRenderbuffer[pt]);let Nt=r.convert(gt.format,gt.colorSpace),B=r.convert(gt.type),et=N(gt.internalFormat,Nt,B,gt.normalized,gt.colorSpace,P.isXRRenderTarget===!0),j=de(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,et,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,st.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(st.__webglDepthRenderbuffer=i.createRenderbuffer(),Gn(st.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Pt){e.bindTexture(i.TEXTURE_CUBE_MAP,bt.__webglTexture),he(i.TEXTURE_CUBE_MAP,S);for(let pt=0;pt<6;pt++)if(S.mipmaps.length>0)for(let gt=0;gt<S.mipmaps.length;gt++)Ye(st.__webglFramebuffer[pt][gt],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,gt);else Ye(st.__webglFramebuffer[pt],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);O(S)?C(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(Bt){for(let pt=0,gt=yt.length;pt<gt;pt++){let Nt=yt[pt],B=n.get(Nt),et=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(et=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,B.__webglTexture),he(et,Nt),Ye(st.__webglFramebuffer,P,Nt,i.COLOR_ATTACHMENT0+pt,et,0),O(Nt)&&C(et)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(pt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,bt.__webglTexture),he(pt,S),S.mipmaps.length>0)for(let gt=0;gt<S.mipmaps.length;gt++)Ye(st.__webglFramebuffer[gt],P,S,i.COLOR_ATTACHMENT0,pt,gt);else Ye(st.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,pt,0);O(S)?C(pt):S.mipmaps.length>0&&i.texParameteri(pt,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&hn(P)}function H(P){let S=P.textures;for(let st=0,bt=S.length;st<bt;st++){let yt=S[st];if(O(yt)&&yt.mipmapsAutoUpdate===!0){let Pt=z(P),Bt=n.get(yt).__webglTexture;e.bindTexture(Pt,Bt),C(Pt),e.unbindTexture()}}}let On=[];function ie(P){if(P.samples>0){if(Ct(P)===!1){let S=P.textures,st=P.width,bt=P.height,yt=i.COLOR_BUFFER_BIT,Pt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=n.get(P),pt=S.length>1;if(pt)for(let Nt=0;Nt<S.length;Nt++)e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let Nt=0;Nt<S.length;Nt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(yt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(yt|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Bt.__webglColorRenderbuffer[Nt]);let B=n.get(S[Nt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,B,0)}i.blitFramebuffer(0,0,st,bt,0,0,st,bt,yt,i.NEAREST),h===!0&&(On.length=0,On.push(i.COLOR_ATTACHMENT0+Nt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&On.push(Pt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,On))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let Nt=0;Nt<S.length;Nt++){e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,Bt.__webglColorRenderbuffer[Nt]);let B=n.get(S[Nt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,B,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&h){let S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function de(P){return Math.min(s.maxSamples,P.samples)}function Ct(P){let S=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function We(P){let S=a.render.frame;f.get(P)!==S&&(f.set(P,S),P.update())}function se(P,S){let st=P.colorSpace,bt=P.format,yt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||st!==$a&&st!==ps&&(De.getTransfer(st)===He?(bt!==Pi||yt!==qn)&&ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ge("WebGLTextures: Unsupported texture color space:",st)),S}function le(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(u.width=P.naturalWidth||P.width,u.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(u.width=P.displayWidth,u.height=P.displayHeight):(u.width=P.width,u.height=P.height),u}this.allocateTextureUnit=xe,this.resetTextureUnits=vt,this.getTextureUnits=Mt,this.setTextureUnits=ne,this.setTexture2D=Vt,this.setTexture2DArray=Kt,this.setTexture3D=Ot,this.setTextureCube=At,this.rebindTextures=Rn,this.setupRenderTarget=Un,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=hn,this.setupFrameBufferTexture=Ye,this.useMultisampledRTT=Ct,this.dispose=ht}function fv(i,t){function e(n,s=ps){let r,a=De.getTransfer(s);if(n===qn)return i.UNSIGNED_BYTE;if(n===ac)return i.UNSIGNED_SHORT_4_4_4_4;if(n===oc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_u)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gu)return i.BYTE;if(n===xu)return i.SHORT;if(n===fa)return i.UNSIGNED_SHORT;if(n===rc)return i.INT;if(n===Ri)return i.UNSIGNED_INT;if(n===yi)return i.FLOAT;if(n===Ci)return i.HALF_FLOAT;if(n===vu)return i.ALPHA;if(n===Mu)return i.RGB;if(n===Pi)return i.RGBA;if(n===rs)return i.DEPTH_COMPONENT;if(n===fs)return i.DEPTH_STENCIL;if(n===lc)return i.RED;if(n===cc)return i.RED_INTEGER;if(n===Ys)return i.RG;if(n===hc)return i.RG_INTEGER;if(n===uc)return i.RGBA_INTEGER;if(n===yo||n===vo||n===Mo||n===So)if(a===He)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===yo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===yo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dc||n===fc||n===pc||n===mc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===dc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gc||n===xc||n===_c||n===yc||n===vc||n===bo||n===Mc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===gc||n===xc)return a===He?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_c)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===yc)return r.COMPRESSED_R11_EAC;if(n===vc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===bo)return r.COMPRESSED_RG11_EAC;if(n===Mc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Sc||n===bc||n===Ec||n===wc||n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Ic||n===Lc||n===Nc||n===Dc||n===Uc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ec)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ac)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ic)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Lc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oc||n===Fc||n===Bc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Oc)return a===He?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kc||n===zc||n===Eo||n===Hc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===kc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Eo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===mr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var pv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mv=`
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

}`,Wu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new oo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new _i({vertexShader:pv,fragmentShader:mv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new hs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xu=class extends Ti{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",h=1,u=null,f=null,p=null,m=null,d=null,y=null,T=typeof XRWebGLBinding<"u",_=new Wu,x={},R=e.getContextAttributes(),O=null,C=null,z=[],N=[],v=new $t,A=null,Q=null,X=new Bn;X.viewport=new nn;let $=new Bn;$.viewport=new nn;let tt=[X,$],ct=new Ql,q=null,ht=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(xt){let Vt=z[xt];return Vt===void 0&&(Vt=new na,z[xt]=Vt),Vt.getTargetRaySpace()},this.getControllerGrip=function(xt){let Vt=z[xt];return Vt===void 0&&(Vt=new na,z[xt]=Vt),Vt.getGripSpace()},this.getHand=function(xt){let Vt=z[xt];return Vt===void 0&&(Vt=new na,z[xt]=Vt),Vt.getHandSpace()};function ft(xt){let Vt=N.indexOf(xt.inputSource);if(Vt===-1)return;let Kt=z[Vt];Kt!==void 0&&(Kt.update(xt.inputSource,xt.frame,u||a),Kt.dispatchEvent({type:xt.type,data:xt.inputSource}))}function at(){s.removeEventListener("select",ft),s.removeEventListener("selectstart",ft),s.removeEventListener("selectend",ft),s.removeEventListener("squeeze",ft),s.removeEventListener("squeezestart",ft),s.removeEventListener("squeezeend",ft),s.removeEventListener("end",at),s.removeEventListener("inputsourceschange",St);for(let xt=0;xt<z.length;xt++){let Vt=N[xt];Vt!==null&&(N[xt]=null,z[xt].disconnect(Vt))}q=null,ht=null,_.reset();for(let xt in x)delete x[xt];if(t.setRenderTarget(O),d=null,m=null,p=null,s=null,C=null,xe.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(v.width,v.height,!1),Q!==null){let xt=Q.camera;xt.fov=Q.fov,xt.zoom=Q.zoom,xt.updateProjectionMatrix(),Q=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(xt){r=xt,n.isPresenting===!0&&ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(xt){l=xt,n.isPresenting===!0&&ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(xt){u=xt},this.getBaseLayer=function(){return m!==null?m:d},this.getBinding=function(){return p===null&&T&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(xt){if(s=xt,s!==null){if(O=t.getRenderTarget(),s.addEventListener("select",ft),s.addEventListener("selectstart",ft),s.addEventListener("selectend",ft),s.addEventListener("squeeze",ft),s.addEventListener("squeezestart",ft),s.addEventListener("squeezeend",ft),s.addEventListener("end",at),s.addEventListener("inputsourceschange",St),R.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(v),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let Kt=null,Ot=null,At=null;R.depth&&(At=R.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Kt=R.stencil?fs:rs,Ot=R.stencil?mr:Ri);let fe={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};p=this.getBinding(),m=p.createProjectionLayer(fe),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),C=new si(m.textureWidth,m.textureHeight,{format:Pi,type:qn,depthTexture:new cs(m.textureWidth,m.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,Kt),stencilBuffer:R.stencil,colorSpace:t.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let Kt={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Kt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),C=new si(d.framebufferWidth,d.framebufferHeight,{format:Pi,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(h),u=null,a=await s.requestReferenceSpace(l),xe.setContext(s),xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function St(xt){for(let Vt=0;Vt<xt.removed.length;Vt++){let Kt=xt.removed[Vt],Ot=N.indexOf(Kt);Ot>=0&&(N[Ot]=null,z[Ot].disconnect(Kt))}for(let Vt=0;Vt<xt.added.length;Vt++){let Kt=xt.added[Vt],Ot=N.indexOf(Kt);if(Ot===-1){for(let fe=0;fe<z.length;fe++)if(fe>=N.length){N.push(Kt),Ot=fe;break}else if(N[fe]===null){N[fe]=Kt,Ot=fe;break}if(Ot===-1)break}let At=z[Ot];At&&At.connect(Kt)}}function dt(xt,Vt){Vt===null?xt.matrixWorld.copy(xt.matrix):xt.matrixWorld.multiplyMatrices(Vt.matrixWorld,xt.matrix),xt.matrixWorldInverse.copy(xt.matrixWorld).invert()}this.updateCamera=function(xt){if(s===null)return;let Vt=xt.near,Kt=xt.far;_.texture!==null&&(_.depthNear>0&&(Vt=_.depthNear),_.depthFar>0&&(Kt=_.depthFar)),ct.near=$.near=X.near=Vt,ct.far=$.far=X.far=Kt,(q!==ct.near||ht!==ct.far)&&(s.updateRenderState({depthNear:ct.near,depthFar:ct.far}),q=ct.near,ht=ct.far),ct.layers.mask=xt.layers.mask|6,X.layers.mask=ct.layers.mask&-5,$.layers.mask=ct.layers.mask&-3;let Ot=xt.parent,At=ct.cameras;dt(ct,Ot);for(let fe=0;fe<At.length;fe++)dt(At[fe],Ot);ct.projectionMatrix.copy(X.projectionMatrix),ct.projectionMatrixInverse.copy(X.projectionMatrixInverse),Q===null&&xt.isPerspectiveCamera&&(Q={camera:xt,fov:xt.fov,zoom:xt.zoom}),vt(xt,ct,Ot)};function vt(xt,Vt,Kt){Kt===null?xt.matrix.copy(Vt.matrixWorld):(xt.matrix.copy(Kt.matrixWorld),xt.matrix.invert(),xt.matrix.multiply(Vt.matrixWorld)),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.updateMatrixWorld(!0),xt.projectionMatrix.copy(Vt.projectionMatrix),xt.projectionMatrixInverse.copy(Vt.projectionMatrixInverse),xt.isPerspectiveCamera&&(xt.fov=Qr*2*Math.atan(1/xt.projectionMatrix.elements[5]),xt.zoom=1)}this.getCamera=function(){return ct},this.getFoveation=function(){if(!(m===null&&d===null))return h},this.setFoveation=function(xt){h=xt,m!==null&&(m.fixedFoveation=xt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=xt)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(ct)},this.getCameraTexture=function(xt){return x[xt]};let Mt=null;function ne(xt,Vt){if(f=Vt.getViewerPose(u||a),y=Vt,f!==null){let Kt=f.views;d!==null&&(t.setRenderTargetFramebuffer(C,d.framebuffer),t.setRenderTarget(C));let Ot=!1;Kt.length!==ct.cameras.length&&(ct.cameras.length=0,Ot=!0);for(let Zt=0;Zt<Kt.length;Zt++){let he=Kt[Zt],Le=null;if(d!==null)Le=d.getViewport(he);else{let Ft=p.getViewSubImage(m,he);Le=Ft.viewport,Zt===0&&(t.setRenderTargetTextures(C,Ft.colorTexture,Ft.depthStencilTexture),t.setRenderTarget(C))}let pe=tt[Zt];pe===void 0&&(pe=new Bn,pe.layers.enable(Zt),pe.viewport=new nn,tt[Zt]=pe),pe.matrix.fromArray(he.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(he.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(Le.x,Le.y,Le.width,Le.height),Zt===0&&(ct.matrix.copy(pe.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale)),Ot===!0&&ct.cameras.push(pe)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&T){p=n.getBinding();let Zt=p.getDepthInformation(Kt[0]);Zt&&Zt.isValid&&Zt.texture&&_.init(Zt,s.renderState)}if(At&&At.includes("camera-access")&&T){t.state.unbindTexture(),p=n.getBinding();for(let Zt=0;Zt<Kt.length;Zt++){let he=Kt[Zt].camera;if(he){let Le=x[he];Le||(Le=new oo,x[he]=Le);let pe=p.getCameraImage(he);Le.sourceTexture=pe}}}}for(let Kt=0;Kt<z.length;Kt++){let Ot=N[Kt],At=z[Kt];Ot!==null&&At!==void 0&&At.update(Ot,Vt,u||a)}Mt&&Mt(xt,Vt),Vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Vt}),y=null}let xe=new Sp;xe.setAnimationLoop(ne),this.setAnimationLoop=function(xt){Mt=xt},this.dispose=function(){}}},gv=new Be,Lp=new ye;Lp.set(-1,0,0,0,1,0,0,0,1);function xv(i,t){function e(_,x){_.matrixAutoUpdate===!0&&_.updateMatrix(),x.value.copy(_.matrix)}function n(_,x){x.color.getRGB(_.fogColor.value,Lu(i)),x.isFog?(_.fogNear.value=x.near,_.fogFar.value=x.far):x.isFogExp2&&(_.fogDensity.value=x.density)}function s(_,x,R,O,C){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(_,x):x.isMeshLambertMaterial?(r(_,x),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(_,x),p(_,x)):x.isMeshPhongMaterial?(r(_,x),f(_,x),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(_,x),m(_,x),x.isMeshPhysicalMaterial&&d(_,x,C)):x.isMeshMatcapMaterial?(r(_,x),y(_,x)):x.isMeshDepthMaterial?r(_,x):x.isMeshDistanceMaterial?(r(_,x),T(_,x)):x.isMeshNormalMaterial?r(_,x):x.isLineBasicMaterial?(a(_,x),x.isLineDashedMaterial&&l(_,x)):x.isPointsMaterial?h(_,x,R,O):x.isSpriteMaterial?u(_,x):x.isShadowMaterial?(_.color.value.copy(x.color),_.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(_,x){_.opacity.value=x.opacity,x.color&&_.diffuse.value.copy(x.color),x.emissive&&_.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(_.map.value=x.map,e(x.map,_.mapTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,e(x.alphaMap,_.alphaMapTransform)),x.bumpMap&&(_.bumpMap.value=x.bumpMap,e(x.bumpMap,_.bumpMapTransform),_.bumpScale.value=x.bumpScale,x.side===An&&(_.bumpScale.value*=-1)),x.normalMap&&(_.normalMap.value=x.normalMap,e(x.normalMap,_.normalMapTransform),_.normalScale.value.copy(x.normalScale),x.side===An&&_.normalScale.value.negate()),x.displacementMap&&(_.displacementMap.value=x.displacementMap,e(x.displacementMap,_.displacementMapTransform),_.displacementScale.value=x.displacementScale,_.displacementBias.value=x.displacementBias),x.emissiveMap&&(_.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,_.emissiveMapTransform)),x.specularMap&&(_.specularMap.value=x.specularMap,e(x.specularMap,_.specularMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest);let R=t.get(x),O=R.envMap,C=R.envMapRotation;O&&(_.envMap.value=O,_.envMapRotation.value.setFromMatrix4(gv.makeRotationFromEuler(C)).transpose(),O.isCubeTexture&&O.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(Lp),_.reflectivity.value=x.reflectivity,_.ior.value=x.ior,_.refractionRatio.value=x.refractionRatio),x.lightMap&&(_.lightMap.value=x.lightMap,_.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,_.lightMapTransform)),x.aoMap&&(_.aoMap.value=x.aoMap,_.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,_.aoMapTransform))}function a(_,x){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,x.map&&(_.map.value=x.map,e(x.map,_.mapTransform))}function l(_,x){_.dashSize.value=x.dashSize,_.totalSize.value=x.dashSize+x.gapSize,_.scale.value=x.scale}function h(_,x,R,O){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,_.size.value=x.size*R,_.scale.value=O*.5,x.map&&(_.map.value=x.map,e(x.map,_.uvTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,e(x.alphaMap,_.alphaMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest)}function u(_,x){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,_.rotation.value=x.rotation,x.map&&(_.map.value=x.map,e(x.map,_.mapTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,e(x.alphaMap,_.alphaMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest)}function f(_,x){_.specular.value.copy(x.specular),_.shininess.value=Math.max(x.shininess,1e-4)}function p(_,x){x.gradientMap&&(_.gradientMap.value=x.gradientMap)}function m(_,x){_.metalness.value=x.metalness,x.metalnessMap&&(_.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,_.metalnessMapTransform)),_.roughness.value=x.roughness,x.roughnessMap&&(_.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,_.roughnessMapTransform)),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)}function d(_,x,R){_.ior.value=x.ior,x.diffuseRoughness>0&&(_.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),x.sheen>0&&(_.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),_.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(_.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,_.sheenColorMapTransform)),x.sheenRoughnessMap&&(_.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,_.sheenRoughnessMapTransform))),x.clearcoat>0&&(_.clearcoat.value=x.clearcoat,_.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(_.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,_.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(_.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===An&&_.clearcoatNormalScale.value.negate())),x.dispersion>0&&(_.dispersion.value=x.dispersion),x.retroreflectivity>0&&(_.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(_.iridescence.value=x.iridescence,_.iridescenceIOR.value=x.iridescenceIOR,_.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(_.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,_.iridescenceMapTransform)),x.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),x.transmission>0&&(_.transmission.value=x.transmission,_.transmissionSamplerMap.value=R.texture,_.transmissionSamplerSize.value.set(R.width,R.height),x.transmissionMap&&(_.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,_.transmissionMapTransform)),_.thickness.value=x.thickness,x.thicknessMap&&(_.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=x.attenuationDistance,_.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(_.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(_.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=x.specularIntensity,_.specularColor.value.copy(x.specularColor),x.specularColorMap&&(_.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,_.specularColorMapTransform)),x.specularIntensityMap&&(_.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,_.specularIntensityMapTransform))}function y(_,x){x.matcap&&(_.matcap.value=x.matcap)}function T(_,x){let R=t.get(x).light;_.referencePosition.value.setFromMatrixPosition(R.matrixWorld),_.nearDistance.value=R.shadow.camera.near,_.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function _v(i,t,e,n){let s={},r={};function a(R,O){let C=O.program;n.uniformBlockBinding(R,C,s[R.id])}function l(R,O){let C=s[R.id];C===void 0&&(y(R),C=h(R),s[R.id]=C,R.addEventListener("dispose",_));let z=O.program;n.updateUBOMapping(R,z);let N=t.render.frame;r[R.id]!==N&&(u(R),r[R.id]=N)}function h(R){let O=i.createBuffer(),C=R.__size,z=R.usage;return i.bindBuffer(i.UNIFORM_BUFFER,O),i.bufferData(i.UNIFORM_BUFFER,C,z),i.bindBuffer(i.UNIFORM_BUFFER,null),O}function u(R){let O=s[R.id],C=R.uniforms,z=R.__cache;i.bindBuffer(i.UNIFORM_BUFFER,O);for(let N=0,v=C.length;N<v;N++){let A=C[N];if(Array.isArray(A))for(let Q=0,X=A.length;Q<X;Q++)f(A[Q],N,Q,z);else f(A,N,0,z)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(R,O,C,z){if(m(R,O,C,z)===!0){let N=R.__offset,v=R.value;if(Array.isArray(v)){let A=0;for(let Q=0;Q<v.length;Q++){let X=v[Q],$=T(X,!0);p(X,R.__data,A),A+=$.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,R.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,N,R.__data)}}function p(R,O,C){typeof R=="number"||typeof R=="boolean"?O[C]=R:R.isMatrix3?(O[C]=R.elements[0],O[C+1]=R.elements[1],O[C+2]=R.elements[2],O[C+3]=0,O[C+4]=R.elements[3],O[C+5]=R.elements[4],O[C+6]=R.elements[5],O[C+7]=0,O[C+8]=R.elements[6],O[C+9]=R.elements[7],O[C+10]=R.elements[8],O[C+11]=0):ArrayBuffer.isView(R)?O.set(R.subarray(0,O.length-C),C):R.toArray(O,C)}function m(R,O,C,z){let N=R.value,v=O+"_"+C;if(Array.isArray(N)){z[v]===void 0&&(z[v]=[]);let A=z[v],Q=!1;for(let X=0;X<N.length;X++)d(N[X],A,X)===!0&&(Q=!0);return Q}return d(N,z,v)}function d(R,O,C){if(O[C]===void 0)return typeof R=="number"||typeof R=="boolean"?O[C]=R:ArrayBuffer.isView(R)?O[C]=R.slice():O[C]=R.clone(),!0;{let z=O[C];if(typeof R=="number"||typeof R=="boolean"){if(z!==R)return O[C]=R,!0}else{if(ArrayBuffer.isView(R))return!0;if(z.equals(R)===!1)return z.copy(R),!0}}return!1}function y(R){let O=R.uniforms,C=0,z=16;for(let v=0,A=O.length;v<A;v++){let Q=Array.isArray(O[v])?O[v]:[O[v]];for(let X=0,$=Q.length;X<$;X++){let tt=Q[X],ct=Array.isArray(tt.value)?tt.value:[tt.value],q=Array.isArray(O[v])||Array.isArray(tt.value),ht=C;for(let at=0,St=ct.length;at<St;at++){let dt=ct[at],vt=T(dt,q),Mt=C%z,ne=Mt%vt.boundary,xe=Mt+ne;C+=ne,xe!==0&&z-xe<vt.storage&&(C+=z-xe),at===0&&(ht=C),C+=vt.storage}let ft=tt.type==="int"?Int32Array:tt.type==="uint"?Uint32Array:Float32Array;tt.__data=new ft((C-ht)/Float32Array.BYTES_PER_ELEMENT),tt.__offset=ht}}let N=C%z;return N>0&&(C+=z-N),R.__size=C,R.__cache={},this}function T(R,O){let C={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(C.boundary=4,C.storage=4):R.isVector2?(C.boundary=8,C.storage=8):R.isVector3||R.isColor?(C.boundary=16,C.storage=12):R.isVector4?(C.boundary=16,C.storage=16):R.isMatrix3?(C.boundary=16,C.storage=48):R.isMatrix4?(C.boundary=16,C.storage=64):R.isTexture?ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(R)?(C.boundary=16,C.storage=R.byteLength):ce("WebGLRenderer: Unsupported uniform value type.",R),O===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function _(R){let O=R.target;O.removeEventListener("dispose",_),i.deleteBuffer(s[O.id]),delete s[O.id],delete r[O.id]}function x(){for(let R in s)i.deleteBuffer(s[R]);s={},r={}}return{bind:a,update:l,dispose:x}}var yv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wi=null;function vv(){return Wi===null&&(Wi=new no(yv,16,16,Ys,Ci),Wi.name="DFG_LUT",Wi.minFilter=kn,Wi.magFilter=kn,Wi.wrapS=zi,Wi.wrapT=zi,Wi.generateMipmaps=!1,Wi.needsUpdate=!0),Wi}var Xc=class{constructor(t={}){let{canvas:e=Xf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:m=!1,outputBufferType:d=qn}=t;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=a;let T=d,_=new Set([uc,hc,cc]),x=new Set([qn,Ri,fa,mr,ac,oc]),R=new Uint32Array(4),O=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[]},z=null,N=null,v=[],A=[],Q=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let X=this,$=!1,tt=null,ct=null,q=null,ht=null;this._outputColorSpace=on;let ft=0,at=0,St=null,dt=-1,vt=null,Mt=new nn,ne=new nn,xe=null,xt=new _e(0),Vt=0,Kt=e.width,Ot=e.height,At=1,fe=null,ln=null,Zt=new nn(0,0,Kt,Ot),he=new nn(0,0,Kt,Ot),Le=!1,pe=new zs,Ft=new Cl,ue=!1,sn=!1,Ye=new Be,Gn=new W,Ze=new nn,hn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Rn=!1;function Un(){return St===null?At:1}let H=n;function On(E,J){return e.getContext(E,J)}let ie,de,Ct,We,se,le,P,S,st,bt,yt,Pt,Bt,pt,gt,Nt,B,et,j,_t,wt,Lt,ee;try{let E={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${tc}`),e.addEventListener("webglcontextlost",Rt,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",It,!1),H===null){let J="webgl2";if(H=On(J,E),H===null)throw On(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Me()}catch(E){throw e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),ge("WebGLRenderer: "+E.message),E}function Me(){ie=new I_(H),ie.init(),wt=new fv(H,ie),de=new v_(H,ie,t,wt),Ct=new uv(H,ie),de.reversedDepthBuffer&&m&&Ct.buffers.depth.setReversed(!0),ct=H.createFramebuffer(),q=H.createFramebuffer(),ht=H.createFramebuffer(),We=new D_(H),se=new Ky,le=new dv(H,ie,Ct,se,de,wt,We),P=new P_(X),S=new Og(H),Lt=new __(H,S),st=new L_(H,S,We,Lt),bt=new O_(H,st,S,Lt,We),et=new U_(H,de,le),gt=new M_(se),yt=new $y(X,P,ie,de,Lt,gt),Pt=new xv(X,se),Bt=new Qy,pt=new rv(ie),B=new x_(X,P,Ct,bt,y,h),Nt=new hv(X,bt,de),ee=new _v(H,We,de,Ct),j=new y_(H,ie,We),_t=new N_(H,ie,We),We.programs=yt.programs,X.capabilities=de,X.extensions=ie,X.properties=se,X.renderLists=Bt,X.shadowMap=Nt,X.state=Ct,X.info=We}T!==qn&&(Q=new B_(T,e.width,e.height,l,s,r));let Tt=new Xu(X,H);this.xr=Tt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let E=ie.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ie.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return At},this.setPixelRatio=function(E){E!==void 0&&(At=E,this.setSize(Kt,Ot,!1))},this.getSize=function(E){return E.set(Kt,Ot)},this.setSize=function(E,J,ot=!0){if(Tt.isPresenting){ce("WebGLRenderer: Can't change size while VR device is presenting.");return}Kt=E,Ot=J,e.width=Math.floor(E*At),e.height=Math.floor(J*At),ot===!0&&(e.style.width=E+"px",e.style.height=J+"px"),Q!==null&&Q.setSize(e.width,e.height),this.setViewport(0,0,E,J)},this.getDrawingBufferSize=function(E){return E.set(Kt*At,Ot*At).floor()},this.setDrawingBufferSize=function(E,J,ot){Kt=E,Ot=J,At=ot,e.width=Math.floor(E*ot),e.height=Math.floor(J*ot),this.setViewport(0,0,E,J)},this.setEffects=function(E){if(T===qn){ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let J=0;J<E.length;J++)if(E[J].isOutputPass===!0){ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Q.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Mt)},this.getViewport=function(E){return E.copy(Zt)},this.setViewport=function(E,J,ot,it){E.isVector4?Zt.set(E.x,E.y,E.z,E.w):Zt.set(E,J,ot,it),Ct.viewport(Mt.copy(Zt).multiplyScalar(Un()).round())},this.getScissor=function(E){return E.copy(he)},this.setScissor=function(E,J,ot,it){E.isVector4?he.set(E.x,E.y,E.z,E.w):he.set(E,J,ot,it),Ct.scissor(ne.copy(he).multiplyScalar(Un()).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(E){Ct.setScissorTest(Le=E)},this.setOpaqueSort=function(E){fe=E},this.setTransparentSort=function(E){ln=E},this.getClearColor=function(E){return E.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(E=!0,J=!0,ot=!0){let it=0;if(E){let rt=!1;if(St!==null){let Dt=St.texture.format;rt=_.has(Dt)}if(rt){let Dt=St.texture.type,jt=x.has(Dt),Ut=B.getClearColor(),Ht=B.getClearAlpha(),Wt=Ut.r,Qt=Ut.g,Se=Ut.b;jt?(R[0]=Wt,R[1]=Qt,R[2]=Se,R[3]=Ht,H.clearBufferuiv(H.COLOR,0,R)):(O[0]=Wt,O[1]=Qt,O[2]=Se,O[3]=Ht,H.clearBufferiv(H.COLOR,0,O))}else it|=H.COLOR_BUFFER_BIT}J&&(it|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(it|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),it!==0&&H.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),tt=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),B.dispose(),Bt.dispose(),pt.dispose(),le.dispose(),se.dispose(),P.dispose(),bt.dispose(),st.dispose(),Lt.dispose(),ee.dispose(),yt.dispose(),Tt.dispose(),Tt.removeEventListener("sessionstart",_a),Tt.removeEventListener("sessionend",Co),Ii.stop()};function Rt(E){E.preventDefault(),Tu("WebGLRenderer: Context Lost."),$=!0}function Gt(){Tu("WebGLRenderer: Context Restored."),$=!1;let E=We.autoReset,J=Nt.enabled,ot=Nt.autoUpdate,it=Nt.needsUpdate,rt=Nt.type;Me(),We.autoReset=E,Nt.enabled=J,Nt.autoUpdate=ot,Nt.needsUpdate=it,Nt.type=rt}function It(E){ge("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Fe(E){let J=E.target;J.removeEventListener("dispose",Fe),Je(J)}function Je(E){Qe(E),se.remove(E)}function Qe(E){let J=se.get(E).programs;J!==void 0&&(J.forEach(function(ot){yt.releaseProgram(ot)}),E.isShaderMaterial&&yt.releaseShaderCache(E))}this.renderBufferDirect=function(E,J,ot,it,rt,Dt){J===null&&(J=hn);let jt=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,Ut=_r(E,J,ot,it,rt);Ct.setMaterial(it,jt);let Ht=ot.index,Wt=1;if(it.wireframe===!0){if(Ht=st.getWireframeAttribute(ot),Ht===void 0)return;Wt=2}let Qt=ot.drawRange,Se=ot.attributes.position,qt=Qt.start*Wt,Re=(Qt.start+Qt.count)*Wt;Dt!==null&&(qt=Math.max(qt,Dt.start*Wt),Re=Math.min(Re,(Dt.start+Dt.count)*Wt)),Ht!==null?(qt=Math.max(qt,0),Re=Math.min(Re,Ht.count)):Se!=null&&(qt=Math.max(qt,0),Re=Math.min(Re,Se.count));let rn=Re-qt;if(rn<0||rn===1/0)return;Lt.setup(rt,it,Ut,ot,Ht);let ke,Oe=j;if(Ht!==null&&(ke=S.get(Ht),Oe=_t,Oe.setIndex(ke)),rt.isMesh)it.wireframe===!0?(Ct.setLineWidth(it.wireframeLinewidth*Un()),Oe.setMode(H.LINES)):Oe.setMode(H.TRIANGLES);else if(rt.isLine){let $e=it.linewidth;$e===void 0&&($e=1),Ct.setLineWidth($e*Un()),rt.isLineSegments?Oe.setMode(H.LINES):rt.isLineLoop?Oe.setMode(H.LINE_LOOP):Oe.setMode(H.LINE_STRIP)}else rt.isPoints?Oe.setMode(H.POINTS):rt.isSprite&&Oe.setMode(H.TRIANGLES);if(rt.isBatchedMesh)if(ie.get("WEBGL_multi_draw"))Oe.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{let $e=rt._multiDrawStarts,te=rt._multiDrawCounts,Xe=rt._multiDrawCount,Ee=Ht?S.get(Ht).bytesPerElement:1,Ni=se.get(it).currentProgram.getUniforms();for(let En=0;En<Xe;En++)Ni.setValue(H,"_gl_DrawID",En),Oe.render($e[En]/Ee,te[En])}else if(rt.isInstancedMesh)Oe.renderInstances(qt,rn,rt.count);else if(ot.isInstancedBufferGeometry){let $e=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,te=Math.min(ot.instanceCount,$e);Oe.renderInstances(qt,rn,te)}else Oe.render(qt,rn)};function ms(E,J,ot,it){tt!==null&&E.isNodeMaterial&&tt.setObject(it,E),ue===!0&&gt.setState(E,ot,!1),E.transparent===!0&&E.side===Hn&&E.forceSinglePass===!1?(E.side=An,E.needsUpdate=!0,Vn(E,J,it),E.side=qs,E.needsUpdate=!0,Vn(E,J,it),E.side=Hn):Vn(E,J,it)}this.compile=function(E,J,ot=null){ot===null&&(ot=E),tt!==null&&tt.renderStart(E,J,ot),N=pt.get(ot),N.init(J),A.push(N),ot.traverseVisible(function(rt){rt.isLight&&rt.layers.test(J.layers)&&(N.pushLight(rt),rt.castShadow&&N.pushShadow(rt))}),E!==ot&&E.traverseVisible(function(rt){rt.isLight&&rt.layers.test(J.layers)&&(N.pushLight(rt),rt.castShadow&&N.pushShadow(rt))}),N.setupLights(),tt!==null&&tt.updateLights(N.state.lightsArray),sn=this.localClippingEnabled,ue=gt.init(this.clippingPlanes,sn),ue===!0&&gt.setGlobalState(this.clippingPlanes,J),tt!==null&&Nt.render(N.state.shadowsArray,ot,J);let it=new Set;return E.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;let Dt=rt.material;if(Dt)if(Array.isArray(Dt))for(let jt=0;jt<Dt.length;jt++){let Ut=Dt[jt];ms(Ut,ot,J,rt),it.add(Ut)}else ms(Dt,ot,J,rt),it.add(Dt)}),N=A.pop(),tt!==null&&tt.renderEnd(),it},this.compileAsync=function(E,J,ot=null){let it=this.compile(E,J,ot);return new Promise(rt=>{function Dt(){if(it.forEach(function(jt){let Ht=se.get(jt).currentProgram;(Ht===void 0||Ht.isReady())&&it.delete(jt)}),it.size===0){rt(E);return}setTimeout(Dt,10)}ie.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let Jn=null;function Zs(E){Jn&&Jn(E)}function _a(){Ii.stop()}function Co(){Ii.start()}let Ii=new Sp;Ii.setAnimationLoop(Zs),typeof self<"u"&&Ii.setContext(self),this.setAnimationLoop=function(E){Jn=E,Tt.setAnimationLoop(E),E===null?Ii.stop():Ii.start()},Tt.addEventListener("sessionstart",_a),Tt.addEventListener("sessionend",Co),this.render=function(E,J){if(J!==void 0&&J.isCamera!==!0){ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if($===!0)return;tt!==null&&tt.renderStart(E,J);let ot=Tt.enabled===!0&&Tt.isPresenting===!0,it=Q!==null&&(St===null||ot)&&Q.begin(X,St);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&(Q===null||Q.isCompositing()===!1)&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera(J),J=Tt.getCamera()),E.isScene===!0&&E.onBeforeRender(X,E,J,St),N=pt.get(E,A.length),N.init(J),N.state.textureUnits=le.getTextureUnits(),A.push(N),Ye.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?Ft.setFromArrayCamera(J):pe.setFromProjectionMatrix(Ye,mi,J.reversedDepth),sn=this.localClippingEnabled,ue=gt.init(this.clippingPlanes,sn),z=Bt.get(E,v.length),z.init(),v.push(z),this.info.render.frame++,Tt.enabled===!0&&Tt.isPresenting===!0){let jt=X.xr.getDepthSensingMesh();jt!==null&&Li(jt,J,-1/0,X.sortObjects)}Li(E,J,0,X.sortObjects),z.finish(),tt!==null&&tt.updateLights(N.state.lightsArray),X.sortObjects===!0&&z.sort(fe,ln),Rn=Tt.enabled===!1||Tt.isPresenting===!1||Tt.hasDepthSensing()===!1,Rn&&B.addToRenderList(z,E),this.info.autoReset===!0&&this.info.reset(),ue===!0&&gt.beginShadows();let rt=N.state.shadowsArray;if(Nt.render(rt,E,J),ue===!0&&gt.endShadows(),(it&&Q.hasRenderPass())===!1){let jt=z.opaque,Ut=z.transmissive;if(N.setupLights(),J.isArrayCamera){let Ht=J.cameras;if(Ut.length>0)for(let Wt=0,Qt=Ht.length;Wt<Qt;Wt++){let Se=Ht[Wt];ya(jt,Ut,E,Se)}Rn&&B.render(E);for(let Wt=0,Qt=Ht.length;Wt<Qt;Wt++){let Se=Ht[Wt];gs(z,E,Se,Se.viewport)}}else Ut.length>0&&ya(jt,Ut,E,J),Rn&&B.render(E),gs(z,E,J)}St!==null&&at===0&&(le.updateMultisampleRenderTarget(St),le.updateRenderTargetMipmap(St)),it&&Q.end(X),E.isScene===!0&&E.onAfterRender(X,E,J),Lt.resetDefaultState(),dt=-1,vt=null,A.pop(),A.length>0?(N=A[A.length-1],le.setTextureUnits(N.state.textureUnits),ue===!0&&gt.setGlobalState(X.clippingPlanes,N.state.camera)):N=null,v.pop(),v.length>0?z=v[v.length-1]:z=null,tt!==null&&tt.renderEnd()};function Li(E,J,ot,it){if(E.visible===!1)return;if(E.layers.test(J.layers)){if(E.isGroup)ot=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(J);else if(E.isLight)N.pushLight(E),E.castShadow&&N.pushShadow(E);else if(E.isSprite){let jt=J.isArrayCamera?Ft:pe;if(!E.frustumCulled||E.intersectsFrustum(jt)){it&&Ze.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ye);let Ut=bt.update(E),Ht=E.material;Ht.visible&&z.push(E,Ut,Ht,ot,Ze.z,null,J)}}else if(E.isMesh||E.isLine||E.isPoints){let jt=J.isArrayCamera?Ft:pe;if(!E.frustumCulled||E.intersectsFrustum(jt)){let Ut=bt.update(E),Ht=E.material;if(it&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ze.copy(E.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),Ze.copy(Ut.boundingSphere.center)),Ze.applyMatrix4(E.matrixWorld).applyMatrix4(Ye)),Array.isArray(Ht)){let Wt=Ut.groups;for(let Qt=0,Se=Wt.length;Qt<Se;Qt++){let qt=Wt[Qt],Re=Ht[qt.materialIndex];Re&&Re.visible&&z.push(E,Ut,Re,ot,Ze.z,qt,J)}}else Ht.visible&&z.push(E,Ut,Ht,ot,Ze.z,null,J)}}}let Dt=E.children;for(let jt=0,Ut=Dt.length;jt<Ut;jt++)Li(Dt[jt],J,ot,it)}function gs(E,J,ot,it){let{opaque:rt,transmissive:Dt,transparent:jt}=E;N.setupLightsView(ot),ue===!0&&gt.setGlobalState(X.clippingPlanes,ot),it&&Ct.viewport(Mt.copy(it)),rt.length>0&&xr(rt,J,ot),Dt.length>0&&xr(Dt,J,ot),jt.length>0&&xr(jt,J,ot),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function ya(E,J,ot,it){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[it.id]===void 0){let qt=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");N.state.transmissionRenderTarget[it.id]=new si(1,1,{generateMipmaps:!0,type:qt?Ci:qn,minFilter:ds,samples:Math.max(4,de.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:De.workingColorSpace})}let Dt=N.state.transmissionRenderTarget[it.id],jt=it.viewport||Mt;Dt.setSize(jt.z*X.transmissionResolutionScale,jt.w*X.transmissionResolutionScale);let Ut=X.getRenderTarget(),Ht=X.getActiveCubeFace(),Wt=X.getActiveMipmapLevel();X.setRenderTarget(Dt),X.getClearColor(xt),Vt=X.getClearAlpha(),Vt<1&&X.setClearColor(16777215,.5),X.clear(),Rn&&B.render(ot);let Qt=X.toneMapping;X.toneMapping=Vi;let Se=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),N.setupLightsView(it),ue===!0&&gt.setGlobalState(X.clippingPlanes,it),xr(E,ot,it),le.updateMultisampleRenderTarget(Dt),le.updateRenderTargetMipmap(Dt),ie.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let Re=0,rn=J.length;Re<rn;Re++){let ke=J[Re],{object:Oe,geometry:$e,material:te,group:Xe}=ke;if(te.side===Hn&&Oe.layers.test(it.layers)){let Ee=te.side;te.side=An,te.needsUpdate=!0,va(Oe,ot,it,$e,te,Xe),te.side=Ee,te.needsUpdate=!0,qt=!0}}qt===!0&&(le.updateMultisampleRenderTarget(Dt),le.updateRenderTargetMipmap(Dt))}X.setRenderTarget(Ut,Ht,Wt),X.setClearColor(xt,Vt),Se!==void 0&&(it.viewport=Se),X.toneMapping=Qt}function xr(E,J,ot){let it=J.isScene===!0?J.overrideMaterial:null;for(let rt=0,Dt=E.length;rt<Dt;rt++){let jt=E[rt],{object:Ut,geometry:Ht,group:Wt}=jt,Qt=jt.material;Qt.allowOverride===!0&&it!==null&&(Qt=it),Ut.layers.test(ot.layers)&&va(Ut,J,ot,Ht,Qt,Wt)}}function va(E,J,ot,it,rt,Dt){tt!==null&&rt.isNodeMaterial&&tt.setObject(E,rt),E.onBeforeRender(X,J,ot,it,rt,Dt),E.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),rt.onBeforeRender(X,J,ot,it,E,Dt),rt.transparent===!0&&rt.side===Hn&&rt.forceSinglePass===!1?(rt.side=An,rt.needsUpdate=!0,X.renderBufferDirect(ot,J,it,rt,E,Dt),rt.side=qs,rt.needsUpdate=!0,X.renderBufferDirect(ot,J,it,rt,E,Dt),rt.side=Hn):X.renderBufferDirect(ot,J,it,rt,E,Dt),E.onAfterRender(X,J,ot,it,rt,Dt)}function Ma(E){let J=0;for(let ot of E)ot.texture!==null&&J++;return J}function Vn(E,J,ot){J.isScene!==!0&&(J=hn);let it=se.get(E),rt=N.state.lights,Dt=N.state.shadowsArray,jt=rt.state.version,Ut=yt.getParameters(E,rt.state,Dt,J,ot,N.state.lightProbeGridArray),Ht=yt.getProgramCacheKey(Ut),Wt=it.programs;it.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?J.environment:null,it.fog=J.fog;let Qt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;it.envMap=P.get(E.envMap||it.environment,Qt),it.envMapRotation=it.environment!==null&&E.envMap===null?J.environmentRotation:E.envMapRotation,Wt===void 0&&(E.addEventListener("dispose",Fe),Wt=new Map,it.programs=Wt,it.programVariants=new Map);let Se=Wt.get(Ht);if(Se!==void 0){if(it.currentProgram===Se&&it.lightsStateVersion===jt)return bn(E,Ut),Se}else Ut.uniforms=yt.getUniforms(E),tt!==null&&E.isNodeMaterial&&tt.build(E,ot,Ut),E.onBeforeCompile(Ut,X),Se=yt.acquireProgram(Ut,Ht),Wt.set(Ht,Se),it.uniforms=Ut.uniforms;let qt=it.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(qt.clippingPlanes=gt.uniform),bn(E,Ut),it.needsLights=$n(E),it.lightsStateVersion=jt,it.needsLights&&(qt.ambientLightColor.value=rt.state.ambient,qt.lightProbe.value=rt.state.probe,qt.sunLights.value=rt.state.sun,qt.sunLightShadows.value=rt.state.sunShadow,qt.directionalLights.value=rt.state.directional,qt.directionalLightShadows.value=rt.state.directionalShadow,qt.spotLights.value=rt.state.spot,qt.spotLightShadows.value=rt.state.spotShadow,qt.rectAreaLights.value=rt.state.rectArea,qt.ltc_1.value=rt.state.rectAreaLTC1,qt.ltc_2.value=rt.state.rectAreaLTC2,qt.pointLights.value=rt.state.point,qt.pointLightShadows.value=rt.state.pointShadow,qt.hemisphereLights.value=rt.state.hemi,qt.sunShadowMatrix.value=rt.state.sunShadowMatrix,qt.sunShadowCascade.value=rt.state.sunShadowCascade,qt.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,qt.spotLightMatrix.value=rt.state.spotLightMatrix,qt.spotLightMap.value=rt.state.spotLightMap,qt.pointShadowMatrix.value=rt.state.pointShadowMatrix),it.numLightProbeGrids=Ma(N.state.lightProbeGridArray),it.currentProgram=Se,it.uniformsList=null,Se}function qi(E,J,ot,it,rt){let Dt=se.get(E),jt=Dt.currentProgram.id+","+it+","+rt,Ut=Dt.programVariants.get(jt);return Ut===void 0?(Ut=Vn(E,J,ot),Dt.programVariants.set(jt,Ut)):(Dt.currentProgram=Ut,Dt.uniformsList=null,Dt.outputColorSpace=it,Dt.toneMapping=rt),Ut}function ci(E){if(E.uniformsList===null){let J=E.currentProgram.getUniforms();E.uniformsList=ma.seqWithValue(J.seq,E.uniforms)}return E.uniformsList}function bn(E,J){let ot=se.get(E);ot.outputColorSpace=J.outputColorSpace,ot.batching=J.batching,ot.batchingColor=J.batchingColor,ot.instancing=J.instancing,ot.instancingColor=J.instancingColor,ot.instancingMorph=J.instancingMorph,ot.skinning=J.skinning,ot.morphTargets=J.morphTargets,ot.morphNormals=J.morphNormals,ot.morphColors=J.morphColors,ot.morphTargetsCount=J.morphTargetsCount,ot.numClippingPlanes=J.numClippingPlanes,ot.numIntersection=J.numClipIntersection,ot.vertexAlphas=J.vertexAlphas,ot.vertexTangents=J.vertexTangents,ot.toneMapping=J.toneMapping}function _r(E,J,ot,it,rt){J.isScene!==!0&&(J=hn),le.resetTextureUnits();let Dt=J.fog,jt=it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial?J.environment:null,Ut=St===null?X.outputColorSpace:St.isXRRenderTarget===!0?St.texture.colorSpace:De.workingColorSpace,Ht=it.isMeshStandardMaterial||it.isMeshLambertMaterial&&!it.envMap||it.isMeshPhongMaterial&&!it.envMap,Wt=P.get(it.envMap||jt,Ht),Qt=it.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,Se=!!ot.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),qt=!!ot.morphAttributes.position,Re=!!ot.morphAttributes.normal,rn=!!ot.morphAttributes.color,ke=Vi;it.toneMapped&&(St===null||St.isXRRenderTarget===!0)&&(ke=X.toneMapping);let Oe=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,$e=Oe!==void 0?Oe.length:0,te=se.get(it),Xe=N.state.lights;if(ue===!0&&(sn===!0||E!==vt)){let Ke=E===vt&&it.id===dt;gt.setState(it,E,Ke)}let Ee=!1,Ni=!1;it.version===te.__version?te.needsLights&&te.lightsStateVersion!==Xe.state.version||rt.isBatchedMesh&&te.batching===!1||!rt.isBatchedMesh&&te.batching===!0||rt.isBatchedMesh&&te.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&te.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&te.instancing===!1||!rt.isInstancedMesh&&te.instancing===!0||rt.isSkinnedMesh&&te.skinning===!1||!rt.isSkinnedMesh&&te.skinning===!0||rt.isInstancedMesh&&te.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&te.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&te.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&te.instancingMorph===!1&&rt.morphTexture!==null||te.envMap!==Wt||it.fog===!0&&te.fog!==Dt||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==gt.numPlanes||te.numIntersection!==gt.numIntersection)||te.vertexAlphas!==Qt||te.vertexTangents!==Se||te.morphTargets!==qt||te.morphNormals!==Re||te.morphColors!==rn||te.morphTargetsCount!==$e||te.numLightProbeGrids!==Ma(N.state.lightProbeGridArray)?Ee=!0:(te.outputColorSpace!==Ut||te.toneMapping!==ke)&&(Ni=!0):(Ee=!0,te.__version=it.version);let En=te.currentProgram;(Ee===!0||Ni===!0)&&(En=Ni===!0?qi(it,J,rt,Ut,ke):Vn(it,J,rt),tt&&it.isNodeMaterial&&tt.onUpdateProgram(it,En,te));let vr=!1,vi=!1,Di=!1,Ce=En.getUniforms(),dn=te.uniforms;if(Ct.useProgram(En.program)&&(vr=!0,vi=!0,Di=!0),it.id!==dt&&(dt=it.id,vi=!0),vr||vt!==E){Ct.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ce.setValue(H,"projectionMatrix",E.projectionMatrix),Ce.setValue(H,"viewMatrix",E.matrixWorldInverse);let fn=Ce.map.cameraPosition;fn!==void 0&&fn.setValue(H,Gn.setFromMatrixPosition(E.matrixWorld)),de.logarithmicDepthBuffer&&Ce.setValue(H,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&Ce.setValue(H,"isOrthographic",E.isOrthographicCamera===!0),vt!==E&&(vt=E,vi=!0,Di=!0)}if(te.needsLights&&(Xe.state.sunShadowMap.length>0&&Ce.setValue(H,"sunShadowMap",Xe.state.sunShadowMap,le),Xe.state.directionalShadowMap.length>0&&Ce.setValue(H,"directionalShadowMap",Xe.state.directionalShadowMap,le),Xe.state.spotShadowMap.length>0&&Ce.setValue(H,"spotShadowMap",Xe.state.spotShadowMap,le),Xe.state.pointShadowMap.length>0&&Ce.setValue(H,"pointShadowMap",Xe.state.pointShadowMap,le)),rt.isSkinnedMesh){Ce.setOptional(H,rt,"bindMatrix"),Ce.setOptional(H,rt,"bindMatrixInverse");let Ke=rt.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),Ce.setValue(H,"boneTexture",Ke.boneTexture,le))}rt.isBatchedMesh&&(Ce.setOptional(H,rt,"batchingTexture"),Ce.setValue(H,"batchingTexture",rt._matricesTexture,le),Ce.setOptional(H,rt,"batchingIdTexture"),Ce.setValue(H,"batchingIdTexture",rt._indirectTexture,le),Ce.setOptional(H,rt,"batchingColorTexture"),rt._colorsTexture!==null&&Ce.setValue(H,"batchingColorTexture",rt._colorsTexture,le));let Kn=ot.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&et.update(rt,ot,En),(vi||te.receiveShadow!==rt.receiveShadow)&&(te.receiveShadow=rt.receiveShadow,Ce.setValue(H,"receiveShadow",rt.receiveShadow)),(it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial)&&it.envMap===null&&J.environment!==null&&(dn.envMapIntensity.value=J.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=vv()),vi){if(Ce.setValue(H,"toneMappingExposure",X.toneMappingExposure),te.needsLights&&jc(dn,Di),Dt&&it.fog===!0&&Pt.refreshFogUniforms(dn,Dt),Pt.refreshMaterialUniforms(dn,it,At,Ot,N.state.transmissionRenderTarget[E.id]),te.needsLights&&te.numLightProbeGrids>0){let Ke=C,fn=0;for(let Wn of N.state.lightProbeGridArray)Wn.texture!==null&&(Ke.textures[fn]=Wn.texture,Ke.min[fn]=Wn.boundingBox.min,Ke.max[fn]=Wn.boundingBox.max,Ke.resolution[fn]=Wn.resolution,fn++);for(let Wn in Ke)Ke[Wn].length=fn;dn.probesSH.value=Ke.textures,dn.probesMin.value=Ke.min,dn.probesMax.value=Ke.max,dn.probesResolution.value=Ke.resolution}ma.upload(H,ci(te),dn,le)}if(it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(ma.upload(H,ci(te),dn,le),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&Ce.setValue(H,"center",rt.center),Ce.setValue(H,"modelViewMatrix",rt.modelViewMatrix),Ce.setValue(H,"normalMatrix",rt.normalMatrix),Ce.setValue(H,"modelMatrix",rt.matrixWorld),it.uniformsGroups!==void 0){let Ke=it.uniformsGroups;for(let fn=0,Wn=Ke.length;fn<Wn;fn++){let Mr=Ke[fn];ee.update(Mr,En),ee.bind(Mr,En)}}return En}function jc(E,J){E.ambientLightColor.needsUpdate=J,E.lightProbe.needsUpdate=J,E.sunLights.needsUpdate=J,E.sunLightShadows.needsUpdate=J,E.directionalLights.needsUpdate=J,E.directionalLightShadows.needsUpdate=J,E.pointLights.needsUpdate=J,E.pointLightShadows.needsUpdate=J,E.spotLights.needsUpdate=J,E.spotLightShadows.needsUpdate=J,E.rectAreaLights.needsUpdate=J,E.hemisphereLights.needsUpdate=J}function $n(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return ft},this.getActiveMipmapLevel=function(){return at},this.getRenderTarget=function(){return St},this.setRenderTargetTextures=function(E,J,ot){let it=se.get(E);it.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),se.get(E.texture).__webglTexture=J,se.get(E.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:ot,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,J){let ot=se.get(E);ot.__webglFramebuffer=J,ot.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(E,J=0,ot=0){St=E,ft=J,at=ot;let it=null,rt=!1,Dt=!1;if(E){let Ut=se.get(E);if(Ut.__useDefaultFramebuffer!==void 0){Ct.bindFramebuffer(H.FRAMEBUFFER,Ut.__webglFramebuffer),Mt.copy(E.viewport),ne.copy(E.scissor),xe=E.scissorTest,Ct.viewport(Mt),Ct.scissor(ne),Ct.setScissorTest(xe),dt=-1;return}else if(Ut.__webglFramebuffer===void 0)le.setupRenderTarget(E);else if(Ut.__hasExternalTextures)le.rebindTextures(E,se.get(E.texture).__webglTexture,se.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Qt=E.depthTexture;if(Ut.__boundDepthTexture!==Qt){if(Qt!==null&&se.has(Qt)&&(E.width!==Qt.image.width||E.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(E)}}let Ht=E.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Dt=!0);let Wt=se.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Wt[J])?it=Wt[J][ot]:it=Wt[J],rt=!0):E.samples>0&&le.useMultisampledRTT(E)===!1?it=se.get(E).__webglMultisampledFramebuffer:Array.isArray(Wt)?it=Wt[ot]:it=Wt,Mt.copy(E.viewport),ne.copy(E.scissor),xe=E.scissorTest}else Mt.copy(Zt).multiplyScalar(At).floor(),ne.copy(he).multiplyScalar(At).floor(),xe=Le;if(ot!==0&&(it=ct),Ct.bindFramebuffer(H.FRAMEBUFFER,it)&&Ct.drawBuffers(E,it),Ct.viewport(Mt),Ct.scissor(ne),Ct.setScissorTest(xe),rt){let Ut=se.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ut.__webglTexture,ot)}else if(Dt){let Ut=J;for(let Ht=0;Ht<E.textures.length;Ht++){let Wt=se.get(E.textures[Ht]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ht,Wt.__webglTexture,ot,Ut)}}else if(E!==null&&ot!==0){let Ut=se.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ut.__webglTexture,ot)}dt=-1};function yr(E){let J=se.get(E);return(J.__readFormat!==E.format||J.__readType!==E.type)&&(J.__readFormat=E.format,J.__readType=E.type,J.__formatReadable=de.textureFormatReadable(E.format),J.__typeReadable=de.textureTypeReadable(E.type)),J}this.readRenderTargetPixels=function(E,J,ot,it,rt,Dt,jt,Ut=0){if(!(E&&E.isWebGLRenderTarget)){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=se.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&jt!==void 0&&(Ht=Ht[jt],Array.isArray(Ht)&&(Ht=Ht[0])),Ht){Ct.bindFramebuffer(H.FRAMEBUFFER,Ht);try{let Wt=E.textures[Ut],Qt=Wt.format,Se=Wt.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ut);let qt=yr(Wt);if(qt.__formatReadable===!1){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qt.__typeReadable===!1){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=E.width-it&&ot>=0&&ot<=E.height-rt&&H.readPixels(J,ot,it,rt,wt.convert(Qt),wt.convert(Se),Dt)}finally{let Wt=St!==null?se.get(St).__webglFramebuffer:null;Ct.bindFramebuffer(H.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(E,J,ot,it,rt,Dt,jt,Ut=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=se.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&jt!==void 0&&(Ht=Ht[jt],Array.isArray(Ht)&&(Ht=Ht[0])),Ht)if(J>=0&&J<=E.width-it&&ot>=0&&ot<=E.height-rt){Ct.bindFramebuffer(H.FRAMEBUFFER,Ht);let Wt=E.textures[Ut],Qt=Wt.format,Se=Wt.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ut);let qt=yr(Wt);if(qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Re=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Re),H.bufferData(H.PIXEL_PACK_BUFFER,Dt.byteLength,H.STREAM_READ),H.readPixels(J,ot,it,rt,wt.convert(Qt),wt.convert(Se),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let rn=St!==null?se.get(St).__webglFramebuffer:null;Ct.bindFramebuffer(H.FRAMEBUFFER,rn);let ke=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Yf(H,ke,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Re),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Dt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Re),H.deleteSync(ke),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,J=null,ot=0){let it=Math.pow(2,-ot),rt=Math.floor(E.image.width*it),Dt=Math.floor(E.image.height*it),jt=J!==null?J.x:0,Ut=J!==null?J.y:0;le.setTexture2D(E,0),H.copyTexSubImage2D(H.TEXTURE_2D,ot,0,0,jt,Ut,rt,Dt),Ct.unbindTexture()},this.copyTextureToTexture=function(E,J,ot=null,it=null,rt=0,Dt=0){let jt,Ut,Ht,Wt,Qt,Se,qt,Re,rn,ke=E.isCompressedTexture?E.mipmaps[Dt]:E.image;if(ot!==null)jt=ot.max.x-ot.min.x,Ut=ot.max.y-ot.min.y,Ht=ot.isBox3?ot.max.z-ot.min.z:1,Wt=ot.min.x,Qt=ot.min.y,Se=ot.isBox3?ot.min.z:0;else{let Ce=Math.pow(2,-rt);jt=Math.floor(ke.width*Ce),Ut=Math.floor(ke.height*Ce),E.isDataArrayTexture?Ht=ke.depth:E.isData3DTexture?Ht=Math.floor(ke.depth*Ce):Ht=1,Wt=0,Qt=0,Se=0}it!==null?(qt=it.x,Re=it.y,rn=it.z):(qt=0,Re=0,rn=0);let Oe=wt.convert(J.format),$e=wt.convert(J.type),te;J.isData3DTexture?(le.setTexture3D(J,0),te=H.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(le.setTexture2DArray(J,0),te=H.TEXTURE_2D_ARRAY):(le.setTexture2D(J,0),te=H.TEXTURE_2D),Ct.activeTexture(H.TEXTURE0),Ct.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,J.flipY),Ct.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),Ct.pixelStorei(H.UNPACK_ALIGNMENT,J.unpackAlignment);let Xe=Ct.getParameter(H.UNPACK_ROW_LENGTH),Ee=Ct.getParameter(H.UNPACK_IMAGE_HEIGHT),Ni=Ct.getParameter(H.UNPACK_SKIP_PIXELS),En=Ct.getParameter(H.UNPACK_SKIP_ROWS),vr=Ct.getParameter(H.UNPACK_SKIP_IMAGES);Ct.pixelStorei(H.UNPACK_ROW_LENGTH,ke.width),Ct.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ke.height),Ct.pixelStorei(H.UNPACK_SKIP_PIXELS,Wt),Ct.pixelStorei(H.UNPACK_SKIP_ROWS,Qt),Ct.pixelStorei(H.UNPACK_SKIP_IMAGES,Se);let vi=E.isDataArrayTexture||E.isData3DTexture,Di=J.isDataArrayTexture||J.isData3DTexture;if(E.isDepthTexture){let Ce=se.get(E),dn=se.get(J),Kn=se.get(Ce.__renderTarget),Ke=se.get(dn.__renderTarget);Ct.bindFramebuffer(H.READ_FRAMEBUFFER,Kn.__webglFramebuffer),Ct.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let fn=0;fn<Ht;fn++)vi&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,se.get(E).__webglTexture,rt,Se+fn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,se.get(J).__webglTexture,Dt,rn+fn)),H.blitFramebuffer(Wt,Qt,Wt+jt,Qt+Ut,qt,Re,qt+jt,Re+Ut,H.DEPTH_BUFFER_BIT,H.NEAREST);Ct.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(rt!==0||E.isRenderTargetTexture||se.has(E)){let Ce=se.get(E),dn=se.get(J);Ct.bindFramebuffer(H.READ_FRAMEBUFFER,q),Ct.bindFramebuffer(H.DRAW_FRAMEBUFFER,ht);for(let Kn=0;Kn<Ht;Kn++)vi?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ce.__webglTexture,rt,Se+Kn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ce.__webglTexture,rt),Di?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,dn.__webglTexture,Dt,rn+Kn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,dn.__webglTexture,Dt),rt!==0?H.blitFramebuffer(Wt,Qt,Wt+jt,Qt+Ut,qt,Re,qt+jt,Re+Ut,H.COLOR_BUFFER_BIT,H.NEAREST):Di?H.copyTexSubImage3D(te,Dt,qt,Re,rn+Kn,Wt,Qt,jt,Ut):H.copyTexSubImage2D(te,Dt,qt,Re,Wt,Qt,jt,Ut);Ct.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Di?E.isDataTexture||E.isData3DTexture?H.texSubImage3D(te,Dt,qt,Re,rn,jt,Ut,Ht,Oe,$e,ke.data):J.isCompressedArrayTexture?H.compressedTexSubImage3D(te,Dt,qt,Re,rn,jt,Ut,Ht,Oe,ke.data):H.texSubImage3D(te,Dt,qt,Re,rn,jt,Ut,Ht,Oe,$e,ke):E.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Dt,qt,Re,jt,Ut,Oe,$e,ke.data):E.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Dt,qt,Re,ke.width,ke.height,Oe,ke.data):H.texSubImage2D(H.TEXTURE_2D,Dt,qt,Re,jt,Ut,Oe,$e,ke);Ct.pixelStorei(H.UNPACK_ROW_LENGTH,Xe),Ct.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ee),Ct.pixelStorei(H.UNPACK_SKIP_PIXELS,Ni),Ct.pixelStorei(H.UNPACK_SKIP_ROWS,En),Ct.pixelStorei(H.UNPACK_SKIP_IMAGES,vr),Dt===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&H.generateMipmap(te),Ct.unbindTexture()},this.initRenderTarget=function(E){se.get(E).__webglFramebuffer===void 0&&le.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?le.setTextureCube(E,0):E.isData3DTexture?le.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?le.setTexture2DArray(E,0):le.setTexture2D(E,0),Ct.unbindTexture()},this.resetState=function(){ft=0,at=0,St=null,Ct.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=De._getDrawingBufferColorSpace(t),e.unpackColorSpace=De._getUnpackColorSpace()}};var Np={type:"change"},Yu={type:"start"},Up={type:"end"},Zc=new Bs,Dp=new ei,Sv=Math.cos(70*Pu.DEG2RAD),Sn=new W,Yn=2*Math.PI,ze={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},qu=1e-6,Jc=class extends go{constructor(t,e=null){super(t,e),this.state=ze.NONE,this.target=new W,this.cursor=new W,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ws.ROTATE,MIDDLE:Ws.DOLLY,RIGHT:Ws.PAN},this.touches={ONE:Xs.ROTATE,TWO:Xs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new W,this._lastQuaternion=new ii,this._lastTargetPosition=new W,this._quat=new ii().setFromUnitVectors(t.up,new W(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ca,this._sphericalDelta=new ca,this._scale=1,this._panOffset=new W,this._rotateStart=new $t,this._rotateEnd=new $t,this._rotateDelta=new $t,this._panStart=new $t,this._panEnd=new $t,this._panDelta=new $t,this._dollyStart=new $t,this._dollyEnd=new $t,this._dollyDelta=new $t,this._dollyDirection=new W,this._mouse=new $t,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ev.bind(this),this._onPointerDown=bv.bind(this),this._onPointerUp=wv.bind(this),this._onContextMenu=Lv.bind(this),this._onMouseWheel=Rv.bind(this),this._onKeyDown=Cv.bind(this),this._onTouchStart=Pv.bind(this),this._onTouchMove=Iv.bind(this),this._onMouseDown=Tv.bind(this),this._onMouseMove=Av.bind(this),this._interceptControlDown=Nv.bind(this),this._interceptControlUp=Dv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ze.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Np),this.update(),this.state=ze.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Sn.copy(e).sub(this.target),Sn.applyQuaternion(this._quat),this._spherical.setFromVector3(Sn),this.autoRotate&&this.state===ze.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Yn:n>Math.PI&&(n-=Yn),s<-Math.PI?s+=Yn:s>Math.PI&&(s-=Yn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Sn.setFromSpherical(this._spherical),Sn.applyQuaternion(this._quatInverse),e.copy(this.target).add(Sn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let l=Sn.length();a=this._clampDistance(l*this._scale);let h=l-a;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),r=!!h}else if(this.object.isOrthographicCamera){let l=new W(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=h!==this.object.zoom;let u=new W(this._mouse.x,this._mouse.y,0);u.unproject(this.object),this.object.position.sub(u).add(l),this.object.updateMatrixWorld(),a=Sn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Zc.origin.copy(this.object.position),Zc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Zc.direction))<Sv?this.object.lookAt(this.target):(Dp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Zc.intersectPlane(Dp,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>qu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>qu||this._lastTargetPosition.distanceToSquared(this.target)>qu?(this.dispatchEvent(Np),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Yn/60*this.autoRotateSpeed*t:Yn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Sn.setFromMatrixColumn(e,0),Sn.multiplyScalar(-t),this._panOffset.add(Sn)}_panUp(t,e){this.screenSpacePanning===!0?Sn.setFromMatrixColumn(e,1):(Sn.setFromMatrixColumn(e,0),Sn.crossVectors(this.object.up,Sn)),Sn.multiplyScalar(t),this._panOffset.add(Sn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Sn.copy(s).sub(this.target);let r=Sn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,l=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Yn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Yn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Yn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Yn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,l=(t.pageY+e.y)*.5;this._updateZoomParameters(a,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new $t,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function bv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Ev(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function wv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Up),this.state=ze.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Tv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ws.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ze.DOLLY;break;case Ws.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ze.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ze.ROTATE}break;case Ws.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ze.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ze.PAN}break;default:this.state=ze.NONE}this.state!==ze.NONE&&this.dispatchEvent(Yu)}function Av(i){switch(this.state){case ze.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ze.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ze.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Rv(i){this.enabled===!1||this.enableZoom===!1||this.state!==ze.NONE||(i.preventDefault(),this.dispatchEvent(Yu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Up))}function Cv(i){this.enabled!==!1&&this._handleKeyDown(i)}function Pv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Xs.ROTATE:if(this.enableRotate===!1){this.state=ze.NONE;break}this._handleTouchStartRotate(i),this.state=ze.TOUCH_ROTATE;break;case Xs.PAN:if(this.enablePan===!1){this.state=ze.NONE;break}this._handleTouchStartPan(i),this.state=ze.TOUCH_PAN;break;default:this.state=ze.NONE}break;case 2:switch(this.touches.TWO){case Xs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ze.TOUCH_DOLLY_PAN;break;case Xs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ze.TOUCH_DOLLY_ROTATE;break;default:this.state=ze.NONE}break;default:this.state=ze.NONE}this.state!==ze.NONE&&this.dispatchEvent(Yu)}function Iv(i){switch(this._trackPointer(i),this.state){case ze.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ze.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ze.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ze.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ze.NONE}}function Lv(i){this.enabled!==!1&&i.preventDefault()}function Nv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Dv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Uv=`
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
.grleg .grlf>summary{cursor:pointer;font-size:12.5px;color:#666;text-decoration:underline;margin:2px 0}`;function qe(i,t){let e=i*374761393+t*668265263;return e=(e^e>>>13)*1274126177,((e^e>>>16)>>>0)/4294967295}function Zn(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),l=r*r*(3-2*r),h=qe(e,n),u=qe(e+1,n),f=qe(e,n+1),p=qe(e+1,n+1);return h+(u-h)*a+(f-h)*l+(h-u-f+p)*a*l}function li(i,t,e=5){let n=0,s=.5,r=1;for(let a=0;a<e;a++)n+=s*Zn(i*r,t*r),r*=2.03,s*=.5;return n}function Ov(i,t,e=4){let n=0,s=.5,r=1;for(let a=0;a<e;a++){let l=1-Math.abs(Zn(i*r,t*r)*2-1);n+=s*l*l,r*=2.1,s*=.5}return n}var be=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},xn=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e];function Fv(i,t){let[e,n,s]=i.map(y=>y/255),r=Math.max(e,n,s),a=Math.min(e,n,s),l=(r+a)/2,h=0,u=0,f=r-a;f>1e-6&&(h=l>.5?f/(2-r-a):f/(r+a),u=r===e?(n-s)/f+(n<s?6:0):r===n?(s-e)/f+2:(e-n)/f+4,u/=6),h=Math.min(1,h*1.5+.08),l=t?Math.min(.36,Math.max(.24,l)):Math.min(.62,Math.max(.42,l));let p=l<.5?l*(1+h):l+h-l*h,m=2*l-p,d=y=>(y=(y+1)%1,y<1/6?m+(p-m)*6*y:y<.5?p:y<2/3?m+(p-m)*(2/3-y)*6:m);return[d(u+1/3)*255,d(u)*255,d(u-1/3)*255]}var $c=new Map;function Bv(i){let t=0;for(let e=0;e<i.hn.length;e+=97)t+=i.hn[e]*(e+1);return(i.dataView&&i.place?"dv|":i.plain&&i.place?"pl|":"")+i.VX+","+i.VY+","+i.notes.length+","+t.toFixed(4)+","+i.notes.map(e=>e.k+":"+e.e+":"+Math.round(e.x)+":"+Math.round(e.y)).join(";")}function Kc(i,t){if(!document.getElementById("gsm-relcss")){let o=document.createElement("style");o.id="gsm-relcss",o.textContent=Uv,document.head.appendChild(o)}let e=t.VX,n=t.VY,s=t.CX,r=t.CY,a=(e-1)*s,l=(n-1)*r,h=58,u=.45,f=t.place||null,p=f&&!t.dataView?f:null,m=!!(f&&!p),d=document.createElement("div");d.className="grel pnet",i.appendChild(d);let y=document.createElement("div");y.className="lbs",d.appendChild(y);let T=document.createElement("div");T.className="attr",T.style.display="none",T.textContent="Imagery \xA9 Esri, Maxar, Earthstar Geographics, and the GIS User Community \xB7 Powered by Esri",d.appendChild(T);let _=document.createElement("div");_.className="busy",_.textContent="Building the landscape\u2026",d.appendChild(_);let x=document.createElement("div");x.className="grbrand",x.innerHTML="<b>THE BEAR CANYON METHOD</b> \xB7 BY OPERATIONAL COHERENCE",i.appendChild(x);let R=document.createElement("div");R.className="grleg",i.appendChild(R);function O(o,c,g){let M=Math.max(0,Math.min(e-1.001,c/s)),b=Math.max(0,Math.min(n-1.001,g/r)),w=M|0,I=b|0,F=M-w,k=b-I,D=(U,Z)=>o[Z*e+U];return D(w,I)*(1-F)*(1-k)+D(w+1,I)*F*(1-k)+D(w,I+1)*(1-F)*k+D(w+1,I+1)*F*k}let C=12,z=28,N=24,v=65,A=(t.notes||[]).filter(o=>o.e!=null),Q=(o,c)=>{let g=1e9;for(let M of A){let b=(M.x-o)**2+(M.y-c)**2;b<g&&(g=b)}return Math.sqrt(g)},X=220,$=Math.max(2,Math.round(X*l/a)),tt=new Float32Array(X*$);if(!p&&A.length)for(let o=0;o<$;o++)for(let c=0;c<X;c++)tt[o*X+c]=Q(c/(X-1)*a,o/($-1)*l);let ct=(o,c)=>{let g=Math.max(0,Math.min(X-1.001,o/a*(X-1))),M=Math.max(0,Math.min($-1.001,c/l*($-1))),b=g|0,w=M|0,I=g-b,F=M-w,k=(D,U)=>tt[U*X+D];return k(b,w)*(1-I)*(1-F)+k(b+1,w)*I*(1-F)+k(b,w+1)*(1-I)*F+k(b+1,w+1)*I*F},q=(o,c)=>p||!A.length?1:1-be(C,z,ct(o,c)),ht=(o,c)=>p||!A.length?1:1-be(N,v,ct(o,c)),ft=0;if(!p)if(t.__hneu!=null)ft=t.__hneu;else{let o=Array.from(t.hn).sort((c,g)=>c-g);ft=o[o.length>>1]}let at=(o,c)=>{let g=O(t.hn,o,c)*h;if(p)return g;let M=ht(o,c);return M>.999?g:g*M+(ft*h+(li(o*.02+40,c*.02-9,3)-.5)*9)*(1-M)},St=p?156543.03392*Math.cos(Math.atan(Math.sinh(Math.PI*(1-2*(p.Y0+l/2/p.k)/256))))/p.k:1,dt=p&&p.elev&&p.elev.hi>p.elev.lo?(p.elev.hi-p.elev.lo)/St:0,vt=dt?Math.max(1,Math.min(2.5,140/dt)):2.5,Mt=vt>1.05?"with heights exaggerated "+Math.round(vt*10)/10+"\xD7 so its slopes and benches show":"true to scale";function ne(o,c){let g=Math.floor(o),M=Math.floor(c),b=9,w=9,I=0;for(let F=-1;F<=1;F++)for(let k=-1;k<=1;k++){let D=g+F,U=M+k,Z=D+qe(D,U)-o,V=U+qe(U+71,D+13)-c,Y=Z*Z+V*V;Y<b?(w=b,b=Y,I=qe(D+5,U+3)):Y<w&&(w=Y)}return[Math.sqrt(b),Math.sqrt(w),I]}let xe=6,xt=(o,c,g)=>{let M=g/xe+o*.025-c*.012+(li(o*.05+11,c*.05,3)-.5)*1.8;return M+.3*Math.sin(M*2.1+1.3)+.12*Math.sin(M*4.7)};function Vt(o,c){if(p)return p.elev?p.elev(o,c)/St*vt:0;let g=.6,M=(at(o+g,c)-at(o-g,c))/(2*g),b=(at(o,c+g)-at(o,c-g))/(2*g),w=Math.hypot(M,b),I=be(.25,1.1,w),F=w>1e-4?-b/w:1,k=w>1e-4?M/w:0,D=o*F+c*k,U=(o*M+c*b)/(w||1),Z=(Ov(D*.18+Zn(o*.04,c*.04)*2,U*.025,3)-.4)*1.6*I,V=at(o,c),Y=xt(o,c,V),K=Math.floor(Y),G=Y-K,L=.2+.8*be(.55,.7,qe(K+77,31)*.6+Zn(o*.035+K*1.7,c*.035-K*.9)*.7),nt=be(.5,1.25,w)*be(.2,.45,li(D*.07+K*3.7,U*.05+5,3)),ut=(be(.68,.9,G)-G+.29)*xe*.95*nt*L;return V+Z*(1-.5*nt)+ut+(li(o*.08+3,c*.08+7,4)-.5)*1.1*(1-.8*nt)+(li(o*.35,c*.35,3)-.5)*.3*(1-.6*nt)}let Kt=p?2:3,Ot=Kt*(e-1)+1,At=Kt*(n-1)+1,fe=Bv(t),ln=$c.has(fe),Zt=$c.get(fe)||{},he=Zt.hGrid||new Float32Array(Ot*At),Le=1e9;if(!Zt.hGrid)for(let o=0;o<At;o++)for(let c=0;c<Ot;c++){let g=Vt(c/(Ot-1)*a,o/(At-1)*l);he[o*Ot+c]=g}for(let o=0;o<he.length;o++)he[o]<Le&&(Le=he[o]);Zt.hGrid=he,$c.set(fe,Zt);let pe=Le-7;function Ft(o,c){let g=Math.max(0,Math.min(Ot-1.001,o/a*(Ot-1))),M=Math.max(0,Math.min(At-1.001,c/l*(At-1))),b=g|0,w=M|0,I=g-b,F=M-w,k=(D,U)=>he[U*Ot+D];return k(b,w)*(1-I)*(1-F)+k(b+1,w)*I*(1-F)+k(b,w+1)*(1-I)*F+k(b+1,w+1)*I*F}let ue=t.emo.length,sn=t.emo.map(o=>/accept/i.test(o[0])?0:/indiff/i.test(o[0])?1:/distrust/i.test(o[0])?2:/aggress/i.test(o[0])?3:4),Ye=sn.indexOf(4),Gn=t.notes.filter(o=>o.e!=null),Ze=t.emo.map((o,c)=>Fv(o[1],c===Ye)),hn=sn.indexOf(1),Rn=[];if(hn>=0&&!p){let o=Gn.filter(b=>b.e===hn),c=o.map((b,w)=>w),g=b=>c[b]===b?b:c[b]=g(c[b]),M=[];for(let b=0;b<o.length;b++)for(let w=b+1;w<o.length;w++)M.push([Math.hypot(o[b].x-o[w].x,o[b].y-o[w].y),b,w]);M.sort((b,w)=>b[0]-w[0]).forEach(([b,w,I])=>{b>95||g(w)===g(I)||(c[g(w)]=g(I),Rn.push([o[w].x,o[w].y,o[I].x,o[I].y]))})}let Un=(o,c)=>{let g=0;return Rn.forEach(([M,b,w,I])=>{let F=w-M,k=I-b,D=Math.max(0,Math.min(1,((o-M)*F+(c-b)*k)/(F*F+k*k||1))),U=(M+D*F-o)**2+(b+D*k-c)**2;g+=2.4*Math.exp(-U/(2*8*8))}),g},H={w:150};H.h=Math.round(H.w*l/a),H.a=new Float32Array(H.w*H.h*(ue+3));for(let o=0;o<H.h;o++)for(let c=0;c<H.w;c++){let g=c/(H.w-1)*a,M=o/(H.h-1)*l,b=new Float32Array(ue),w=(o*H.w+c)*(ue+3);Gn.forEach(G=>{b[G.e]+=Math.exp(-((G.x-g)**2+(G.y-M)**2)/(2*26*26))}),Rn.length&&(b[hn]+=Un(g,M));let I=0,F=0;for(let G=0;G<ue;G++){let L=(b[G]*(G===Ye?1.6:1))**2.2;H.a[w+G]=L,F+=L,I+=b[G]}for(let G=0;G<ue;G++)H.a[w+G]/=F||1;H.a[w+ue]=be(.04,.5,I),H.a[w+ue+2]=Rn.length?be(.9,2,Un(g,M)):0;let k=[...b.keys()].sort((G,L)=>b[L]-b[G]),D=k[0],U=k[1],Z=b[D],V=b[U];H.a[w+ue+1]=Math.abs(sn[D]-sn[U])<2||sn[D]===1||sn[U]===1||V<.03?0:be(.22,.42,V/(Z+V));let Y=-1,K=0;if(Gn.forEach(G=>{let L=Math.exp(-((G.x-g)**2+(G.y-M)**2)/128);L>K&&(K=L,Y=G.e)}),Y>=0){let G=be(.25,.7,K)*(1-H.a[w+Y]);if(G>.001){for(let L=0;L<ue;L++)H.a[w+L]=H.a[w+L]*(1-G)+(L===Y?G:0);H.a[w+ue+1]*=1-G,Y!==hn&&(H.a[w+ue+2]*=1-G),H.a[w+ue]=Math.max(H.a[w+ue],G)}}{let G=q(g,M);H.a[w+ue]*=G,H.a[w+ue+1]*=G}}function On(o,c){let g=Math.min(H.w-1.001,o/a*(H.w-1)),M=Math.min(H.h-1.001,c/l*(H.h-1)),b=g|0,w=M|0,I=g-b,F=M-w,k=(Z,V,Y)=>H.a[(V*H.w+Z)*(ue+3)+Y],D=Z=>k(b,w,Z)*(1-I)*(1-F)+k(b+1,w,Z)*I*(1-F)+k(b,w+1,Z)*(1-I)*F+k(b+1,w+1,Z)*I*F,U=[0,0,0];for(let Z=0;Z<ue;Z++){let V=D(Z);U=[U[0]+Ze[Z][0]*V,U[1]+Ze[Z][1]*V,U[2]+Ze[Z][2]*V]}return[U,D(ue),D(ue+1),D(ue+2)]}let ie=p?2560:1600,de=Math.round(ie*l/a),Ct=t.__into||null,We=Ct?Ct.tcv:Zt.tcv||document.createElement("canvas");!Ct&&!Zt.tcv&&(We.width=ie,We.height=de);let se=p?null:Ct?Ct.ncv:Zt.ncv||document.createElement("canvas");se&&!Ct&&!Zt.ncv&&(se.width=ie,se.height=de);let le=p?null:Ct?Ct.mcv:Zt.mcv||document.createElement("canvas");le&&!Ct&&!Zt.mcv&&(le.width=ie,le.height=de);let P=Kt,S=Math.floor((Ot-1)/P)+1,st=Math.floor((At-1)/P)+1,bt=Zt.hao||new Float32Array(S*st);if(!p&&!Zt.hao)for(let o=0;o<st;o++)for(let c=0;c<S;c++){let g=Math.min(a,c*P/(Ot-1)*a),M=Math.min(l,o*P/(At-1)*l),b=Ft(g,M),w=0;for(let I=0;I<8;I++){let F=I*Math.PI/4+.3,k=Math.cos(F),D=Math.sin(F),U=0;for(let Z of[1.5,3,5,8,12,17,24]){let V=g+k*Z,Y=M+D*Z;if(V<0||Y<0||V>a||Y>l)break;U=Math.max(U,(Ft(V,Y)-b)/Z)}w+=U/Math.sqrt(1+U*U)}bt[o*S+c]=w/8}p||(Zt.hao=bt);let yt=(o,c)=>{let g=Math.max(0,Math.min(S-1.001,o/a*(Ot-1)/P)),M=Math.max(0,Math.min(st-1.001,c/l*(At-1)/P)),b=g|0,w=M|0,I=g-b,F=M-w,k=(D,U)=>bt[U*S+D];return k(b,w)*(1-I)*(1-F)+k(b+1,w)*I*(1-F)+k(b,w+1)*(1-I)*F+k(b+1,w+1)*I*F};function Pt(o,c,g){c=c||[[0,0,ie,de]],g=g||{};let M=We.getContext("2d"),b=g.img||(g.img=M.createImageData(ie,de)),w=b.data,I=o&&o.data,F=se?g.DT||(g.DT=new Float32Array(ie*de)):null,k=se?g.RW||(g.RW=new Uint8Array(ie*de)):null,D=[98,108,62],U=[140,134,86],Z=[124,96,66],V=[86,68,50],Y=[122,118,112],K=[168,160,148],G=Yt=>.3*Yt[0]+.59*Yt[1]+.11*Yt[2],L=[184,170,150],nt=[176,144,126],ut=[150,146,140],mt=[158,156,108],lt=[104,96,88],kt=[150,138,94],Et=[100,112,64],zt=[66,80,50],re=[142,98,70],we=[100,74,56],ve=[170,156,138];for(let Yt of c)for(let Pe=Yt[1];Pe<Yt[3];Pe++)for(let Ie=Yt[0];Ie<Yt[2];Ie++){let oe=Ie/(ie-1)*a,me=Pe/(de-1)*l,an=a/ie*1.5,Ki=Ft(oe,me),Rs=(Ft(oe+an,me)-Ft(oe-an,me))/(2*an),Ne=(Ft(oe,me+an)-Ft(oe,me-an))/(2*an),pn=Math.hypot(Rs,Ne),jn=Ft(oe+3*an,me)+Ft(oe-3*an,me)+Ft(oe,me+3*an)+Ft(oe,me-3*an)-4*Ki,Bi=li(oe*.08,me*.08,4),vh=Zn(oe*1.7,me*1.7),Ho=qe(Ie,Pe),Na=li(oe*.05+9,me*.05,4),Da=be(.55,1.15,pn+(Bi-.5)*.5),Ua=p?1:q(oe,me),ui=Da*Ua,sr=Math.min(1,be(.25,.55,pn+(Bi-.5)*.6)*(1-ui)+Da*(1-Ua)*.85),[Mh,Mm,Ir,wd]=On(oe,me);p&&(Ir=0);let Cs,Go,Oa,Td=0,Vo=0;if(p)Cs=xn(D,U,be(.35,.75,Na)),Go=xn(Z,V,be(-.2,-.9,Ki/h)*.8),Oa=xn(Y,K,vh*.7).map(cn=>cn*(.92+.08*Zn(oe*.6,me*.6)));else{let cn=Math.max(ui,Ir),Ps=Math.min(1,sr+be(-.4,-1,Ki/h)*.5*(1-ui));if(Oa=Go=Cs=[0,0,0],cn>.003){let Is=pn>1e-4?-Ne/pn:1,ji=pn>1e-4?Rs/pn:0,di=oe*Is+me*ji,Nr=(oe*Rs+me*Ne)/(pn||1),Dr=xt(oe,me,at(oe,me)),rr=Dr*3,fi=Math.floor(Dr),Ad=rr-Math.floor(rr),Rd=qe(fi+300,17),wm=be(.45,.6,Dr-fi)*(1-be(.9,.97,Dr-fi)),Tm=Rd<.42?xn(L,ut,qe(fi+9,4)*.5):Rd<.75?xn(nt,L,qe(fi+2,8)*.6):xn(ut,nt,qe(fi+5,1)*.4),Cd=be(.78,.98,Ad),Pd=1-be(0,.07,Ad),[Am,Rm]=ne(di*.42+rr*.35,rr*.9+di*.05),bh=1-be(.015,.09,Rm-Am),Id=(1-be(0,.06,Math.abs(Math.sin(di*.55+(Zn(oe*.2,me*.2)-.5)*4))))*be(.55,.75,qe(fi+40,2)),Cm=be(.62,.72,li(oe*.22+40,me*.22,3))*(1-bh)*.4,Pm=be(.62,.82,Zn(di*1.1,Nr*.07+fi*.3))*.3,Ld=li(oe*2.2,me*2.2,3)-.5;Oa=xn(xn(Tm,mt,Cm),lt,Math.max(Pm,bh*.2,Id*.15,Cd*.2,wm*.22)).map(Im=>Im*(1+Ld*.1)*(1+Pd*.04)),Td=(-.32*Cd+.08*Pd-.45*bh-.25*Id+.36*Ld)*.3}if(Ps>.003&&ui<.997){let[Is,,ji]=ne(oe*1.6,me*1.6),di=be(.3,.16,Is)*be(.62,.75,ji);Go=xn(xn(re,we,be(-.2,-.9,Ki/h)*.8+(Zn(oe*.3,me*.3)-.5)*.5),ve.map(Nr=>Nr*(.8+.25*ji)),di*.55),Vo+=.1*di*Ps}if(Ps<.997&&ui<.997){let Is=Zn(oe*6.5,me*6.5)*.65+Zn(oe*13.1,me*13.1)*.35,ji=li(oe*.6+7,me*.6-3,2);Cs=xn(xn(Et,kt,be(.3,.7,Na)),zt,be(.55,.85,ji)*.3).map(fi=>fi*(.94+.12*Is)),Vo+=(.06*(Is-.5)+.08*(ji-.5))*(1-Ps);let di=Zn(oe*22+Zn(oe*3,me*3)*2,me*5.5)-.5,Nr=be(.62,.74,li(oe*.18-13,me*.18+5,3))*(1-be(.4,.75,Na)),Dr=be(.5,.72,li(oe*.035+21,me*.035-4,3)),rr=be(.55,.8,qe(Ie*3+1,Pe*7+2));Cs=xn(Cs.map(fi=>fi*(1+di*.14)),xn(re,ve,.35+rr*.35),Nr*.7),Cs=xn(Cs,[92,78,58],Dr*.35*(.6+.4*Zn(oe*2.5,me*2.5))),Vo+=(di*.05+rr*Nr*.08)*(1-Ps)}}let Sh=(Pe*ie+Ie)*4,Pn=I?[I[Sh],I[Sh+1],I[Sh+2]]:xn(xn(Cs,Go,sr+be(-.4,-1,Ki/h)*.5*(1-ui)),Oa,ui),Sm=I?1:p?.93+.14*Ho:.96+.08*Ho;Pn=Pn.map(cn=>cn*Sm);let Lr=Math.max(-.28,Math.min(.18,-jn*(p?.5:.11)));if(!p){Lr=Math.max(-.42,Lr*.7-yt(oe,me)*.5);let cn=Ft(oe+an,me)+Ft(oe-an,me)+Ft(oe,me+an)+Ft(oe,me-an)-4*Ki;Lr+=Math.min(.1,Math.max(0,-cn-.02)*.6)*be(.15,.5,pn)}if(Pn=Pn.map(cn=>cn*(1+Lr)),p){let cn=(Ft(oe+an,me)-Ft(oe-an,me))/(2*an),Ps=(Ft(oe,me+an)-Ft(oe,me-an))/(2*an),Is=Math.hypot(cn,Ps,1),ji=((cn+Ps)*.7071+1)*.7071/Is/.7071-1;Pn=Pn.map(di=>Math.min(255,di*(1+Math.max(-.45,Math.min(.3,ji*.9)))))}Ir>.01&&(Pn=xn(Pn,Oa.map(cn=>cn*(1+Lr)),Ir*.85));let bm=G(Pn),Em=G(Mh)||1;Pn=xn(Pn,p?Mh:Mh.map(cn=>Math.min(255,cn*bm/Em*1.05)),(p?t.plain?0:.42:u)*Mm*(1-Ir)),wd>.01&&!(p&&t.plain)&&(Pn=xn(Pn,Ze[hn].map(cn=>cn*(.9+.1*(1+Lr))),.8*wd));let Wo=(Pe*ie+Ie)*4;if(w[Wo]=Pn[0],w[Wo+1]=Pn[1],w[Wo+2]=Pn[2],w[Wo+3]=255,F){let cn=Math.max(ui,Ir);F[Pe*ie+Ie]=Vo*(1-cn)+Td*cn,k[Pe*ie+Ie]=cn*255}}if(c.forEach(Yt=>M.putImageData(b,0,0,Yt[0],Yt[1],Yt[2]-Yt[0],Yt[3]-Yt[1])),F){let Yt=se.getContext("2d"),Pe=g.ni||(g.ni=Yt.createImageData(ie,de)),Ie=Pe.data,oe=.5/(a/ie),me=c.map(Ne=>[Ne[0]?Ne[0]+1:0,Ne[1]?Ne[1]+1:0,Ne[2]<ie?Ne[2]-1:ie,Ne[3]<de?Ne[3]-1:de]);for(let Ne of me)for(let pn=Ne[1];pn<Ne[3];pn++)for(let jn=Ne[0];jn<Ne[2];jn++){let Bi=F[pn*ie+Math.max(0,jn-1)],vh=F[pn*ie+Math.min(ie-1,jn+1)],Ho=F[Math.max(0,pn-1)*ie+jn],Na=F[Math.min(de-1,pn+1)*ie+jn],Da=-(vh-Bi)/2*oe,Ua=(Na-Ho)/2*oe,ui=Math.hypot(Da,Ua,1),sr=(pn*ie+jn)*4;Ie[sr]=(Da/ui*.5+.5)*255,Ie[sr+1]=(Ua/ui*.5+.5)*255,Ie[sr+2]=(1/ui*.5+.5)*255,Ie[sr+3]=255}me.forEach(Ne=>Yt.putImageData(Pe,0,0,Ne[0],Ne[1],Ne[2]-Ne[0],Ne[3]-Ne[1]));let an=le.getContext("2d"),Ki=g.mi||(g.mi=an.createImageData(ie,de)),Rs=Ki.data;for(let Ne of c)for(let pn=Ne[1];pn<Ne[3];pn++)for(let jn=Ne[0];jn<Ne[2];jn++){let Bi=pn*ie+jn;Rs[4*Bi]=Rs[4*Bi+1]=Rs[4*Bi+2]=k[Bi],Rs[4*Bi+3]=255}c.forEach(Ne=>an.putImageData(Ki,0,0,Ne[0],Ne[1],Ne[2]-Ne[0],Ne[3]-Ne[1]))}}function Bt(o){let c=!o||!o.hGrid||o.hGrid.length!==he.length||!o.EF,g=new Float32Array((Ot+1)*(At+1)),M=ue+3,b=H.w,w=H.h,I=!c&&o.EF.a&&o.EF.a.length===H.a.length;if(!c)for(let Y=0;Y<At;Y++)for(let K=0;K<Ot;K++){let G=Y*Ot+K,L=Math.abs(he[G]-o.hGrid[G])>.12?1:0;if(!L)if(!I)L=1;else{let nt=(Math.round(Y/(At-1)*(w-1))*b+Math.round(K/(Ot-1)*(b-1)))*M;for(let ut=0;ut<M;ut++)if(Math.abs(H.a[nt+ut]-o.EF.a[nt+ut])>.02){L=1;break}}g[(Y+1)*(Ot+1)+K+1]=L+g[Y*(Ot+1)+K+1]+g[(Y+1)*(Ot+1)+K]-g[Y*(Ot+1)+K]}let F=(Y,K,G,L)=>g[(L+1)*(Ot+1)+G+1]-g[K*(Ot+1)+G+1]-g[(L+1)*(Ot+1)+Y]+g[K*(Ot+1)+Y],k=48,D=26,U=[],Z=Y=>Math.max(0,Math.min(Ot-1,Math.floor(Y/a*(Ot-1)))),V=Y=>Math.max(0,Math.min(At-1,Math.floor(Y/l*(At-1))));for(let Y=0;Y<de;Y+=k)for(let K=0;K<ie;K+=k){let G=K/(ie-1)*a-D,L=Math.min(ie,K+k)/(ie-1)*a+D,nt=Y/(de-1)*l-D,ut=Math.min(de,Y+k)/(de-1)*l+D;if(!c&&F(Z(G),V(nt),Math.min(Ot-1,Z(L)+1),Math.min(At-1,V(ut)+1))<=0)continue;let mt=[Math.max(0,K-2),Math.max(0,Y-2),Math.min(ie,K+k+2),Math.min(de,Y+k+2)];mt.k=K+","+Y,mt.x=(K+k/2)/(ie-1)*a,mt.y=(Y+k/2)/(de-1)*l,U.push(mt)}return U}let pt=null,gt={};if(Ct?pt=Bt(t.__prev):Zt.tcv||Pt(null),Ct||(Zt.tcv=We,se&&(Zt.ncv=se,Zt.mcv=le)),t.__ground)return ln||$c.delete(fe),{hGrid:he,tcv:We,ncv:se,mcv:le,EF:H,tiles:pt||[],paintTiles:o=>Pt(null,o,gt)};function Nt(){if(!p)return;if(Zt.placed){T.style.display="";return}let o=a/p.k,c=Math.max(1,Math.min(18,Math.round(Math.log2(ie*1.3/o)))),g,M,b,w,I=()=>{let V=2**c;g=Math.floor(p.X0*V/256),M=Math.floor((p.X0+o)*V/256),b=Math.floor(p.Y0*V/256),w=Math.floor((p.Y0+l/p.k)*V/256)};for(I();(M-g+1)*(w-b+1)>64&&c>1;)c--,I();let F=2**c,k=ie/(o*F),D=de/(l/p.k*F),U=(V,Y)=>new Promise(K=>{let G=document.createElement("canvas");G.width=ie,G.height=de;let L=G.getContext("2d");Y&&(L.fillStyle="#c9c4b8",L.fillRect(0,0,ie,de));let nt=(M-g+1)*(w-b+1),ut=0,mt=()=>{--nt===0&&K(ut?G:null)};setTimeout(()=>{nt=1,mt()},2e4);for(let lt=g;lt<=M;lt++)for(let kt=b;kt<=w;kt++){let Et=new Image;Et.crossOrigin="anonymous",Et.onload=()=>{try{L.drawImage(Et,(lt*256-p.X0*F)*k,(kt*256-p.Y0*F)*D,256*k+1,256*D+1),ut++}catch{}mt()},Et.onerror=mt,Et.src=V.replace("{z}",c).replace("{y}",kt).replace("{x}",lt)}}),Z="https://server.arcgisonline.com/ArcGIS/rest/services/";Promise.all([U(Z+"World_Imagery/MapServer/tile/{z}/{y}/{x}",1),U(Z+"Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}"),U(Z+"Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}")]).then(([V,Y,K])=>{if(!Rr)return;let G=null;try{G=V&&V.getContext("2d").getImageData(0,0,ie,de)}catch{G=null}G&&Pt(G);let L=We.getContext("2d");(t.plain?[]:[Y,K]).forEach(nt=>{if(nt)try{L.drawImage(nt,0,0)}catch{}}),(t.plain?[]:p.areas||[]).forEach(nt=>{if(!nt.pts||nt.pts.length<3)return;L.beginPath(),nt.pts.forEach((mt,lt)=>L[lt?"lineTo":"moveTo"](mt[0]/a*ie,mt[1]/l*de)),L.closePath();let ut=nt.e==null?[255,255,255]:Ze[nt.e];L.fillStyle=`rgba(${ut.map(mt=>mt|0).join(",")},0.5)`,L.fill(),L.lineJoin="round",L.lineWidth=10,L.strokeStyle="rgba(255,255,255,0.9)",L.stroke(),L.lineWidth=5,L.strokeStyle=`rgb(${ut.map(mt=>mt*.7|0).join(",")})`,L.stroke()}),G&&(Zt.placed=1,T.style.display=""),Je.needsUpdate=!0,Ue=!0})}let B=new Xc({antialias:!0,preserveDrawingBuffer:!0});B.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),B.shadowMap.enabled=!0,B.shadowMap.type=p?ur:ec,B.outputColorSpace=on,B.toneMapping=xo,B.toneMappingExposure=1.3,d.insertBefore(B.domElement,y),_.remove();let et=new ia;et.background=new _e("#ffffff");let j=new Bn(30,1.6,1,5e3),_t=new Jc(j,B.domElement);_t.enableDamping=!0,_t.maxPolarAngle=Math.PI*.47,_t.minDistance=120,_t.maxDistance=1400,et.add(p?new aa(16777215,10130308,1):new aa(14871541,9403494,.85));let wt=new oa(p?16774890:16773340,3.3);p?wt.position.set(-260,260,-160):wt.position.set(-290,215,-175),wt.castShadow=!0,wt.shadow.mapSize.set(p?2048:4096,p?2048:4096),wt.shadow.bias=-6e-4,wt.shadow.normalBias=.6,Object.assign(wt.shadow.camera,{left:-260,right:260,top:200,bottom:-200,near:10,far:900}),et.add(wt);let Lt=new oa(16777215,.9);if(Lt.position.set(120,90,400),et.add(Lt),!p){let o=new ia,c=new us(10,32,16),g=new _i({side:An,vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec3 d; void main(){ float y = normalize(d).y; vec3 c = y > 0.0 ? mix(vec3(0.95, 0.93, 0.88), vec3(0.55, 0.68, 0.88), pow(y, 0.6)) : mix(vec3(0.62, 0.52, 0.42), vec3(0.32, 0.27, 0.22), -y); gl_FragColor = vec4(c * 1.4, 1.0); }"});o.add(new ae(c,g));let M=new ga(B);et.environment=M.fromScene(o,.02).texture,et.environmentIntensity=.3,M.dispose()}let ee={n:{value:1e5},f:{value:2e5}},Me=!1,Tt=()=>{if(!p&&Me)ee.n.value=1e5,ee.f.value=2e5;else if(!p){let o=j.position.distanceTo(_t.target);ee.n.value=o*.9,ee.f.value=o*1.5}B.render(et,j)},Rt=o=>o-a/2,Gt=o=>o-l/2,It=new hs(a,l,Ot-1,At-1);It.rotateX(-Math.PI/2);let Fe=It.attributes.position;for(let o=0;o<Ot*At;o++)Fe.setY(o,he[o]);It.computeVertexNormals();let Je=new ri(We);Je.colorSpace=on,Je.anisotropy=8;let Qe=new Ge({map:Je,roughness:.95});if(se){let o=new ri(se);o.anisotropy=8,Qe.normalMap=o,Qe.normalScale.set(1,1)}if(le){let o=new ri(le);Qe.userData.mt=o,Qe.onBeforeCompile=c=>{c.uniforms.rockMask={value:o},c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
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
{ float hz = clamp((length(vViewPosition) - hazeN) / max(1.0, hazeF - hazeN), 0.0, 1.0); gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.86, 0.89, 0.93), hz * 0.2); }`).replace("uniform sampler2D rockMask;","uniform sampler2D rockMask; uniform float hazeN; uniform float hazeF;"),c.uniforms.hazeN=ee.n,c.uniforms.hazeF=ee.f}}let ms=new ae(It,Qe);ms.castShadow=ms.receiveShadow=!0,ms.userData.fix=1,et.add(ms);let Jn=null;if(m){let o=f.ref,c=document.createElement("canvas");c.width=o?o.width:1600,c.height=o?o.height:Math.round(1600*l/a);let g=c.getContext("2d");if(o)try{g.drawImage(o,0,0)}catch{}try{let w=g.getImageData(0,0,c.width,c.height).data,I=new Uint8Array(c.width*c.height),F=0;for(let k=0;k<I.length;k++)I[k]=w[4*k+3],I[k]>60&&(F=1);F&&(Jn={A:I,w:c.width,h:c.height})}catch{}(f.areas||[]).forEach(w=>{if(!w.pts||w.pts.length<3)return;let I=c.width/a,F=c.height/l;g.beginPath(),w.pts.forEach((D,U)=>g[U?"lineTo":"moveTo"](D[0]*I,D[1]*F)),g.closePath();let k=w.e==null?[255,255,255]:Ze[w.e];g.lineJoin="round",g.lineWidth=6,g.strokeStyle="rgba(255,255,255,0.9)",g.stroke(),g.lineWidth=3,g.strokeStyle=`rgb(${k.map(D=>D*.7|0).join(",")})`,g.setLineDash([10,6]),g.stroke(),g.setLineDash([])});let M=new ri(c);M.colorSpace=on,M.anisotropy=8;let b=new ae(It,new Ge({map:M,transparent:!0,roughness:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));b.renderOrder=1,b.receiveShadow=!0,et.add(b),T.textContent="Roads and place names \xA9 Esri, HERE, Garmin, \xA9 OpenStreetMap contributors, and the GIS User Community \xB7 Powered by Esri",o&&(T.style.display="")}let Zs=(o,c)=>{if(!Jn)return 0;let g=Math.max(0,Math.min(Jn.w-1,Math.round(o/a*(Jn.w-1)))),M=Math.max(0,Math.min(Jn.h-1,Math.round(c/l*(Jn.h-1))));return Jn.A[M*Jn.w+g]/255};if(!p){let o=[],c=[],M=[];(t.routes||[]).forEach(I=>I.pts.forEach((F,k)=>{k%3===0&&M.push(F)}));for(let I=3;I<l-3;I+=2)for(let F=3;F<a-3;F+=2){let k=F+(qe(F*7|0,I*13|0)-.5)*2,D=I+(qe(I*11|0,F*5|0)-.5)*2,[,U,Z,V]=On(k,D);if(Z>.03||V>.03||Jn&&Math.max(Zs(k,D),Zs(k+1.5,D),Zs(k-1.5,D),Zs(k,D+1.5),Zs(k,D-1.5))>.2)continue;let Y=1e9;for(let lt of t.notes||[]){let kt=Math.hypot(lt.x-k,lt.y-D);kt<Y&&(Y=kt)}let K=0;if(U>.34||Math.hypot(k-t.GOAL.x,D-t.GOAL.y)<24||Math.hypot(k-t.START.x,D-t.START.y)<12||M.some(lt=>Math.hypot(lt[0]-k,lt[1]-D)<7))continue;let G=.8;if(Math.hypot(Ft(k+G,D)-Ft(k-G,D),Ft(k,D+G)-Ft(k,D-G))/(2*G)>.55)continue;let nt=li(k*.035+21,D*.035-4,3),ut=qe(k*31|0,D*17|0),mt=Math.max(1-be(.04,.34,U),K);ut<Math.min(.95,be(.28,.58,nt)*1.05+.12)*mt?o.push([k,D,.75+.5*qe(D*3|0,k*9|0),qe(k|0,D*29|0)]):ut>1-(.08+be(.3,.6,nt)*.16)*mt?o.push([k,D,.4+.25*qe(k*5|0,D*3|0),qe(D*7|0,k|0)]):ut>1-.85*mt*(1-.6*be(.55,.75,nt))&&c.push([k,D,1.5+.9*qe(k*3|0,D*19|0),qe(D*23|0,k*3|0)])}let b=new yn,w=(I,F,k)=>{F.forEach((D,U)=>{k(D),b.updateMatrix(),I.setMatrixAt(U,b.matrix)}),I.instanceMatrix.needsUpdate=!0,I.castShadow=!0,I.receiveShadow=!0,et.add(I)};if(o.length){let I=new ra(1.35,4.6,7);I.translate(0,3.9,0);let F=new ra(1.05,3.2,6);F.rotateY(.5),F.translate(.12,5.8,-.08);let k=new gi(.16,.24,2.2,5);k.translate(0,1.1,0);let D=new Ge({color:16777215,roughness:.85,flatShading:!0,emissive:1054475,emissiveIntensity:.35}),U=new Ge({color:5916214,roughness:.95}),Z=new ks(I,D,o.length),V=new ks(F,D,o.length),Y=new ks(k,U,o.length),K=new _e,G=L=>{b.position.set(Rt(L[0]),Ft(L[0],L[1])-.2,Gt(L[1])),b.rotation.set((L[3]-.5)*.08,L[3]*6.28,(L[2]-1)*.1),b.scale.set(L[2]*(.9+.2*L[3]),L[2],L[2]*(.9+.2*L[3]))};w(Z,o,G),w(V,o,G),w(Y,o,G),o.forEach((L,nt)=>{K.setRGB(.2+.05*L[3],.28+.06*L[3],.17+.04*L[3],on),Z.setColorAt(nt,K),K.setRGB(.24+.05*L[3],.33+.06*L[3],.2+.04*L[3],on),V.setColorAt(nt,K)})}if(c.length){let I=[];for(let Z=0;Z<14;Z++){let V=Z/14*6.28+qe(Z,3)*.6,Y=.25+.35*qe(Z,7),K=1.1+.9*qe(Z,11),G=.09,L=Math.cos(V)*.18,nt=Math.sin(V)*.18,ut=L+Math.cos(V)*Y,mt=nt+Math.sin(V)*Y,lt=-Math.sin(V)*G,kt=Math.cos(V)*G;I.push(L-lt,0,nt-kt,L+lt,0,nt+kt,ut,K,mt)}let k=new Tn;k.setAttribute("position",new Ve(I,3)),k.computeVertexNormals();let D=new ks(k,new Ge({color:16777215,roughness:1,side:Hn}),c.length),U=new _e;w(D,c,Z=>{b.position.set(Rt(Z[0]),Ft(Z[0],Z[1])-.05,Gt(Z[1])),b.rotation.set(0,Z[3]*6.28,0),b.scale.set(Z[2],Z[2]*(.9+.4*Z[3]),Z[2])}),c.forEach((Z,V)=>{let Y=Z[3];U.setRGB(.6-.2*Y,.55-.08*Y,.3-.06*Y,on),D.setColorAt(V,U)}),D.castShadow=!1}}function _a(o){let c=new Tn,g=[],M=[];o.forEach(b=>{g.push(Rt(b[0]),Ft(b[0],b[1]),Gt(b[1]),Rt(b[0]),pe,Gt(b[1]))});for(let b=0;b<o.length-1;b++){let w=2*b;M.push(w,w+1,w+2,w+2,w+1,w+3)}return c.setAttribute("position",new Ve(g,3)),c.setIndex(M),c.computeVertexNormals(),c}let Co=new Ge({color:1907738,roughness:1,side:Hn}),Ii=200,Li={s:[],n:[],w:[],e:[]};for(let o=0;o<=Ii;o++){let c=o/Ii;Li.s.push([c*a,l]),Li.n.push([a-c*a,0]),Li.w.push([0,c*l]),Li.e.push([a,l-c*l])}Object.values(Li).forEach(o=>{let c=new ae(_a(o),Co);c.receiveShadow=!0,c.userData.wall=o,et.add(c)});{let o=1e9;Li.s.forEach(g=>{o=Math.min(o,Ft(g[0],g[1]))});let c=o-pe;if(c>1.5){let g=document.createElement("canvas");g.width=2048,g.height=96;let M=g.getContext("2d");M.fillStyle="#d8d4cc",M.textAlign="center",M.textBaseline="middle",M.font="600 52px Helvetica, Arial, sans-serif";let b="The Bear Canyon Method by Operational Coherence";"letterSpacing"in M&&(M.letterSpacing="4px"),M.fillText(b,1024,50);let w=Math.min(2040,M.measureText(b).width+40),I=Math.min(c*.42,9),F=I*g.width/g.height*.98,k=new ri(g);k.colorSpace=on,k.anisotropy=8;let D=new ae(new hs(Math.min(F,a*.9),I),new Nn({map:k,transparent:!0,opacity:.85,depthWrite:!1}));F>a*.9&&(D.scale.y=a*.9/F),D.userData.fix=1,D.position.set(0,pe+c*.5,l/2+.25),I>=4&&et.add(D)}if(!(c>1.5)||Math.min(c*.42,9)<4){let g=document.createElement("canvas");g.width=2048,g.height=96;let M=g.getContext("2d");M.fillStyle="#55524c",M.textAlign="center",M.textBaseline="middle",M.font="600 52px Helvetica, Arial, sans-serif","letterSpacing"in M&&(M.letterSpacing="4px"),M.fillText("The Bear Canyon Method by Operational Coherence",1024,50);let b=new ri(g);b.colorSpace=on,b.anisotropy=8;let w=7,I=Math.min(w*g.width/g.height*.98,a*.9),F=new Nn({map:b,transparent:!0,opacity:.85,depthWrite:!1}),k=new ae(new hs(I,w*I/(w*g.width/g.height*.98)),F);k.rotation.x=-Math.PI/2,k.userData.fix=1,k.position.set(0,pe+.05,l/2+8),et.add(k)}}let gs=new ae(new Ai(a+30,4,l+30),new Ge({color:15658732,roughness:.9}));gs.position.y=pe-2,gs.receiveShadow=!0,gs.userData.fix=1,et.add(gs);let ya=t.notes.map(o=>[o.x,o.y]).concat([[t.GOAL.x,t.GOAL.y],[t.START.x,t.START.y]]),xr=[0,Math.PI,.35,Math.PI-.35,-.35,Math.PI+.35,.8,Math.PI-.8,-.8,Math.PI+.8,Math.PI/2,-Math.PI/2];function va(o,c){let M=(w,I)=>w>=3&&w<=a-3&&I>=3&&I<=l-3&&ya.every(F=>Math.hypot(F[0]-w,F[1]-I)>=15),b=[o,c];if(!M(o,c))t:for(let w=4;w<=40;w+=4)for(let I of xr){let F=o+Math.cos(I)*w,k=c+Math.sin(I)*w;if(M(F,k)){b=[F,k];break t}}return ya.push(b),b}let Ma=(t.qpos||[]).map(o=>{if(!o)return o;let c=va(o.x,o.y);return Object.assign({},o,{x:c[0],y:c[1]})}),Vn=(t.read||[]).map(o=>o.at?va(o.at[0],o.at[1]):o.at),qi=[],ci=new Ge({color:1118481,roughness:.6});function bn(o,c,g,M,b,w,I,F,k){let D=document.createElement("div");D.className="lb "+c+(k?" hit":""),D.textContent=o,y.appendChild(D);let U={el:D,v:new W(Rt(g),Ft(g,M)+b,Gt(M)),pri:w,ax:I||0,ay:F||0,info:k};return qi.push(U),k&&(D.addEventListener("mouseenter",Z=>{Qt||Se(U,Z)}),D.addEventListener("mouseleave",()=>{Qt||qt()}),D.addEventListener("click",Z=>{Z.stopPropagation(),Qt=Qt===U?null:U,Qt?Se(U,Z):qt()})),U}let _r=[],jc=new sa({color:2236962,transparent:!0,opacity:.55}),$n=t.clusters||null,yr={},E=[];$n&&$n.list.forEach((o,c)=>o.ks.forEach(g=>{yr[g]=c}));let J={},ot=[];$n&&(t.read||[]).forEach((o,c)=>((o.text||"")+" "+(o.title||"")+" "+(o.cap||"")).replace(new RegExp("\\b"+(t.np||"N")+"(\\d+)\\b","g"),(g,M)=>((J[+M]=J[+M]||{})[c]=1,g)));function it(o){ot.forEach(c=>{c.hid=!(o!=null&&c.rds[o]),c.hid&&(c.el.style.display="none")}),Ue=!0}let rt=!!t.card;t.notes.forEach(o=>{if(rt)return;let c=Ft(o.x,o.y);if($n){let F=yr[o.k],k=F!=null,D=o.e==null?16777215:new _e(`rgb(${t.emo[o.e][1].join(",")})`),U=new Ge({color:D,roughness:.5,transparent:!0,opacity:k?1:.5}),Z=new ae(new us(k?2.4:1.5,14,10),U);Z.position.set(Rt(o.x),c+(k?7:4.5),Gt(o.y)),k&&(Z.castShadow=!0),et.add(Z);let V=new Nn({color:16777215,side:An,transparent:!0,opacity:k?1:.5}),Y=new ae(new us(k?3.1:1.9,14,10),V);Y.position.copy(Z.position),et.add(Y);let K=null;k&&(K=new ae(new gi(.3,.3,7,6),ci),K.position.set(Rt(o.x),c+3.5,Gt(o.y)),et.add(K)),E.push({ci:k?F:-1,m:U,rm:V,st:K,base:k?1:.5});let G={el:document.createElement("div")};J[o.k]&&(G=bn((t.np||"N")+o.k,"nl",o.x,o.y,k?7:4.5,1,6,-8,{head:(t.np||"N")+o.k+" \xB7 "+(o.e==null?"no emotion marked":t.emo[o.e][0].toUpperCase())+(o.q?" \xB7 Q."+o.q:""),body:o.t||""}),G.head=Z.position,G.isN=1,G.rds=J[o.k],G.hid=!0,G.el.style.display="none",ot.push(G)),_r.push({q:o.q,st:Y,hd:Z,lo:G,sp:null}),K&&_r.push({q:o.q,st:K,hd:Z,lo:{el:document.createElement("div")},sp:null});return}let g=new ae(new gi(.4,.4,10,6),ci);g.position.set(Rt(o.x),c+5,Gt(o.y)),g.castShadow=!0,et.add(g);let M=!String(o.t||"").trim(),b=new ae(new us(M?2.2:2.8,18,12),new Ge({color:o.e==null?16777215:new _e(`rgb(${t.emo[o.e][1].join(",")})`),roughness:.5}));b.position.set(Rt(o.x),c+11,Gt(o.y)),b.castShadow=!0,et.add(b);let w=M?bn("","nl nw",o.x,o.y,11,0,6,-8,{head:(t.np||"N")+o.k+" \xB7 "+(o.e==null?"no emotion marked":t.emo[o.e][0].toUpperCase())+(o.q?" \xB7 Q."+o.q:""),body:"No words on this note."}):bn((t.np||"N")+o.k,"nl",o.x,o.y,11,1,6,-8,{head:(t.np||"N")+o.k+" \xB7 "+(o.e==null?"no emotion marked":t.emo[o.e][0].toUpperCase())+(o.q?" \xB7 Q."+o.q:""),body:o.t||""});M&&(w.hid=!0);let I=null;if(t.spokes&&o.q){let F=Ma.find(k=>k&&k.q===o.q);if(F){let k=[];for(let D=0;D<=24;D++){let U=D/24,Z=F.x+(o.x-F.x)*U,V=F.y+(o.y-F.y)*U;k.push(new W(Rt(Z),Ft(Z,V)+1.4,Gt(V)))}I=new so(new Tn().setFromPoints(k),jc),et.add(I)}}w.head=b.position,w.isN=1,_r.push({q:o.q,st:g,hd:b,lo:w,sp:I})});let Dt=[];Ma.forEach(o=>{if(!o||rt)return;let c=Ft(o.x,o.y),g=new ae(new gi(.55,.55,18,6),ci);g.position.set(Rt(o.x),c+9,Gt(o.y)),g.castShadow=!0,et.add(g);let M=new ae(new Ai(7,4.2,.6),ci);M.position.set(Rt(o.x)+3.2,c+16.4,Gt(o.y)),M.castShadow=!0,et.add(M),Dt.push(g,M),bn("Q."+o.q,"ql",o.x,o.y,16.4,2,-4,-10,{head:"Q."+o.q+(o.title?" \xB7 "+o.title:""),body:o.ans||"No answer written yet.",sm:o.n?"Placed at the middle of its "+o.n+" note"+(o.n>1?"s":"")+".":"No notes yet; placed on the line between present and goal."})});{let o=t.START,c=Ft(o.x,o.y),g=new ae(new gi(.6,.6,22,6),ci);g.position.set(Rt(o.x),c+11,Gt(o.y)),g.castShadow=!0,et.add(g);let M=new ae(new Ai(.5,7,11),new Ge({color:3054405,roughness:.55}));M.position.set(Rt(o.x),c+18.5,Gt(o.y)+5.5),M.castShadow=!0,et.add(M),bn("START","pl",o.x,o.y,24,3,-30,-24,f?{head:"START",body:"The note farthest from the goal. The ways run from here to the goal."}:{head:"START",body:"Where things stand now. The landscape runs from here toward the goal."})}let jt=(o,c,g)=>{let M=[];for(let b=0;b<=64;b++){let w=b/64*Math.PI*2,I=o+Math.cos(w)*g,F=c+Math.sin(w)*g;M.push(new W(Rt(I),Ft(I,F)+.5,Gt(F)))}return M},Ut=[];[22,14,6].forEach(o=>{let c=jt(t.GOAL.x,t.GOAL.y,o);for(let g=0;g<64;g+=o>10?2:4)Ut.push(c[g])}),[22,14,6].forEach(o=>{let c=new ai(jt(t.GOAL.x,t.GOAL.y,o),!0);et.add(new ae(new Gi(c,80,1,6,!0),new Ge({color:16777215}))),et.add(new ae(new Gi(c,80,.5,6,!0),ci))});{let o=t.GOAL,c=Ft(o.x,o.y),g=new ae(new gi(.6,.6,16,6),ci);g.position.set(Rt(o.x),c+8,Gt(o.y)),et.add(g),g.scale.y=1.5,g.position.y=c+12;let M=document.createElement("canvas");M.width=96,M.height=64;{let I=M.getContext("2d");for(let F=0;F<6;F++)for(let k=0;k<4;k++)I.fillStyle=(F+k)%2?"#111111":"#ffffff",I.fillRect(F*16,k*16,16,16)}let b=new ri(M);b.colorSpace=on,b.magFilter=gn;let w=new ae(new Ai(.5,8,12),new Ge({map:b,roughness:.6}));w.position.set(Rt(o.x),c+20,Gt(o.y)+6),w.castShadow=!0,et.add(w),bn("GOAL","pl",o.x,o.y,25,3,-22,-22,{head:"GOAL",body:t.goalText||"No goal written yet."})}if(!f){let o=-1e9;for(let w=0;w<=60;w++)o=Math.max(o,Ft(0,w/60*20));let c=bn("\u2191 HELP","side",0,2,0,4,-104,-10);c.rt=1,c.v.set(Rt(-6),o+4,Gt(2));let g=bn("\u2193 HINDER","side hd",0,l-2,0,4,-128,-10);g.rt=1,g.v.set(Rt(-6),(Ft(0,l-2)+pe)/2,Gt(l)),bn("\u2190 PRESENT","side ax",0,l,0,4,0,10).v.set(Rt(0),pe,Gt(l)+4);let b=bn("FUTURE \u2192","side ax",a,l,0,4,-120,10);b.rt=1,b.v.set(Rt(a),pe,Gt(l)+4)}let Ht=(t.read||[]).map((o,c)=>{let g=bn(String(c+1),"rdm",Vn[c][0],Vn[c][1],21,5,-11,-11,{head:c+1+" \xB7 "+(o.title||""),body:o.text||"",rd:c}),M=Ft(Vn[c][0],Vn[c][1]),b=new ae(new gi(.35,.35,20,6),ci);b.position.set(Rt(Vn[c][0]),M+10,Gt(Vn[c][1])),b.castShadow=!0,et.add(b);let w=new ae(new us(2.6,16,12),ci);w.position.set(Rt(Vn[c][0]),M+21,Gt(Vn[c][1])),w.castShadow=!0,et.add(w);let I=new ae(new hr(2.7,.35,6,24),new Ge({color:16777215}));return I.position.copy(w.position),et.add(I),Dt.push(b,w,I),g.rim=I,g.head=w.position,g}),Wt=document.createElement("div");Wt.className="tip",d.appendChild(Wt);let Qt=null;function Se(o,c){if(un&&un.paused==null)return;Wt.innerHTML="";let g=document.createElement("b");g.textContent=o.info.head,Wt.appendChild(g);let M=String(o.info.body||"");if(Wt.appendChild(document.createTextNode(M.length>(o.info.long?900:420)?M.slice(0,400).replace(/\s+\S*$/,"")+"\u2026":M)),o.info.sm){let F=document.createElement("div");F.className="sm",F.textContent=o.info.sm,Wt.appendChild(F)}Ue=!0,Wt.style.display="block";let b=d.getBoundingClientRect(),w=(c?c.clientX:b.left)-b.left,I=(c?c.clientY:b.top)-b.top;Wt.style.left=Math.max(4+(parseFloat(y.style.left)||0),Math.min(b.width-Wt.offsetWidth-4,w+12))+"px",Wt.style.top=Math.max(4,I-10-Wt.offsetHeight)+"px",Ht.forEach((F,k)=>F.el.classList.toggle("on",k===o.info.rd)),ot.length&&it(o.info.rd),t.onHL&&t.onHL(o.info.rd==null?null:o.info.rd),o.info.way&&Yi(o.info.way)}function qt(){Ue=!0,Qt||Yi(null),Wt.style.display="none",Ht.forEach(o=>o.el.classList.remove("on")),ot.length&&it(null),t.onHL&&t.onHL(null)}function Re(o){let c=B.domElement.getBoundingClientRect(),g=o.clientX-c.left,M=o.clientY-c.top,b=null,w=20;return qi.forEach(I=>{if(!I.info||I.sx==null||I.off)return;let F=Math.hypot(I.sx-g,I.sy-M);F<w&&(w=F,b=I)}),b}let rn=o=>{Qt&&!d.contains(o.target)&&(Qt=null,Yi(null),qt())};document.addEventListener("click",rn,!0);let ke=null;B.domElement.addEventListener("pointermove",o=>{if(o.buttons||Qt)return;let c=Re(o);if(c){Se(c,o);return}let g=$u(o);if(Yi(g),g){let M=t.routes.find(b=>b.key===g);Se({info:{head:g+" \xB7 "+M.name,body:M.text||""}},o)}else Wt.style.display!=="none"&&qt()}),B.domElement.addEventListener("pointerdown",o=>{ke=[o.clientX,o.clientY]}),B.domElement.addEventListener("pointerup",o=>{if(!ke||Math.hypot(o.clientX-ke[0],o.clientY-ke[1])>5)return;let c=Re(o);if(c){Qt=c,Se(c,o);return}let g=$u(o);if(g){let M=t.routes.find(b=>b.key===g);Qt={info:{head:g+" \xB7 "+M.name,body:M.text||""}},Yi(g),Se(Qt,o)}else{let M=t.onGround&&zp(o),b=M&&t.onGround(M[0],M[1]);b?(Qt={info:b},Yi(null),Se(Qt,o)):(Qt=null,Yi(null),qt())}}),B.domElement.addEventListener("pointerleave",()=>{Qt||(Yi(null),Wt.style.display!=="none"&&qt())});let Oe={A:"#111111",B:"#f4f4f4",C:"#e0007a"},$e={},te=[];function Xe(o,c,g,M,b,w,I){b=b||0,w=w??1,M=M||Math.max(60,Math.min(1400,Math.ceil(o.getLength()*(w-b)/.7)));let F=[],k=[],D=[];for(let V=0;V<=M;V++)F.push(o.getPointAt(b+(w-b)*V/M));let U=(V,Y)=>Ft(V+a/2,Y+l/2);for(let V=0;V<=M;V++){let Y=F[Math.max(0,V-1)],K=F[Math.min(M,V+1)],G=K.x-Y.x,L=K.z-Y.z,nt=Math.hypot(G,L)||1,ut=-L/nt,mt=G/nt,lt=I?c*(1-V/M):c,kt=U(F[V].x,F[V].z);for(let Et of[-1,1]){let zt=F[V].x+ut*lt/2*Et,re=F[V].z+mt*lt/2*Et;k.push(zt,Math.max(U(zt,re),kt,U((zt+F[V].x)/2,(re+F[V].z)/2))+g,re)}}for(let V=0;V<M;V++){let Y=2*V;D.push(Y,Y+1,Y+2,Y+1,Y+3,Y+2)}let Z=new Tn;return Z.setAttribute("position",new Ve(k,3)),Z.setIndex(D),Z.computeVertexNormals(),Z}let Ee=(o,c)=>(o.side=Hn,o.transparent=!0,o.depthWrite=!1,o.polygonOffset=!0,o.polygonOffsetFactor=-c,o.polygonOffsetUnits=-c*2,o),Ni=[];$n&&$n.list.forEach((o,c)=>{let g=t.notes.filter(L=>yr[L.k]===c);if(!g.length)return;let M=g.reduce((L,nt)=>L+nt.x,0)/g.length,b=g.reduce((L,nt)=>L+nt.y,0)/g.length,w=Math.max(8,Math.min(60,Math.max(...g.map(L=>Math.abs(L.x-M)))+6)),I=Math.max(8,Math.min(45,Math.max(...g.map(L=>Math.abs(L.y-b)))+6)),F=[];for(let L=0;L<72;L++){let nt=L/72*Math.PI*2,ut=Math.max(1,Math.min(a-1,M+Math.cos(nt)*w)),mt=Math.max(1,Math.min(l-1,b+Math.sin(nt)*I));F.push(new W(Rt(ut),Ft(ut,mt),Gt(mt)))}let k=new ai(F,!0),D=new _e(`rgb(${t.emo[o.e][1].join(",")})`),U=Ee(new Ge({color:D,roughness:.8,opacity:1}),5),Z=Ee(new Ge({color:16777215,roughness:.9,opacity:.85}),4),V=Math.max(14,Math.round(k.getLength()/7));for(let L=0;L<V;L++){let nt=L/V,ut=(L+.55)/V,mt=new ae(Xe(k,3.4,3.2,12,nt,ut),Z);mt.renderOrder=4,et.add(mt);let lt=new ae(Xe(k,2,3.4,12,nt,ut),U);lt.renderOrder=5,et.add(lt)}let Y=Math.max(2,b-I),K=bn("","clt",M,Y,3,4,0,-30,{head:o.head,body:o.body,long:1});K.cen=1,K.el.textContent="";let G=document.createElement("i");G.textContent=String(o.k),G.style.background=`rgb(${t.emo[o.e][1].join(",")})`,G.style.color=o.ink||"#fff",K.el.appendChild(G),K.el.appendChild(document.createTextNode(o.tag)),K.el.addEventListener("click",()=>{t.onCluster&&t.onCluster(o.k)}),Ni.push({k:o.k,mat:U,wm:Z,tg:K})});function En(o){let c=$n?$n.list.findIndex(g=>g.k===o):-1;Ni.forEach((g,M)=>{let b=c<0||$n.list[c]&&$n.list[c].k===g.k;g.mat.opacity=b?1:.25,g.wm.opacity=b?.85:.2,g.tg.el.style.opacity=b?"":"0.3"}),E.forEach(g=>{let M=c<0?g.base:g.ci===c?1:g.ci<0?.15:.22;g.m.opacity=M,g.rm.opacity=M,g.st&&(g.st.visible=c<0||g.ci===c)}),Ue=!0}let vr=(t.routes||[]).length,vi=[],Di=(o,c,g)=>{let M=1e9;return(t.routes||[]).forEach((b,w)=>{if(w!==g)for(let I=0;I<b.pts.length;I+=2)M=Math.min(M,Math.hypot(b.pts[I][0]-o,b.pts[I][1]-c))}),M};(t.routes||[]).forEach((o,c)=>{let g=(c-(vr-1)/2)*2.6,M=o.pts.map((Et,zt,re)=>{let we=re[Math.max(0,zt-2)],ve=re[Math.min(re.length-1,zt+2)],Yt=ve[0]-we[0],Pe=ve[1]-we[1],Ie=Math.hypot(Yt,Pe)||1;return Di(Et[0],Et[1],c)<4?[Et[0]-Pe/Ie*g,Et[1]+Yt/Ie*g]:Et}),b=M.filter((Et,zt)=>zt%2===0||zt===M.length-1).map(Et=>new W(Rt(Et[0]),Ft(Et[0],Et[1])+1.6+c*.4,Gt(Et[1])));if(b.length<2)return;let w=new ai(b),I=new Ge({color:Oe[o.key]||"#111",roughness:.45,emissive:o.key==="B"?"#ffffff":"#000000",emissiveIntensity:o.key==="B"?.35:0,transparent:!0});I.roughness=.8,Ee(I,4+c);let F=new ae(Xe(w,3.4,1.1+c*.2),I);F.receiveShadow=!0,F.renderOrder=3+c*2,et.add(F);let k=new ae(Xe(w,4.6,.9+c*.2),Ee(new Ge({color:o.key==="B"?"#222":"#f3efe6",roughness:.9,transparent:!0,opacity:.8}),3+c));k.receiveShadow=!0,k.renderOrder=2+c*2,et.add(k);let D=new ae(new Gi(w,200,5,6),new Nn({transparent:!0,opacity:0,depthWrite:!1}));D.userData.key=o.key,et.add(D),te.push(D);let U={head:o.key+" \xB7 "+o.name,body:o.text||"",way:o.key},Z=Math.floor(M.length/2),V=-1;for(let Et=.2;Et<=.8;Et+=.04){let zt=Math.floor(M.length*Et),re=M[zt],we=Math.min(Di(re[0],re[1],c),40)+Math.min(40,...vi.map(ve=>Math.hypot(ve[0]-re[0],ve[1]-re[1])),40)-Math.abs(Et-.5)*10;we>V&&(V=we,Z=zt)}vi.push(M[Z]);let Y=[M[Z]].map(Et=>{let zt=bn(o.key,"wl",Et[0],Et[1],5,6,-13,-13,U);return zt.el.style.background=Oe[o.key],zt.el.style.color=o.key==="B"?"#111":"#fff",zt.el.style.borderColor=o.key==="B"?"#111":"#fff",zt}),K=Ee(new Nn({color:o.key==="B"?"#222222":"#ffffff",transparent:!0,opacity:.95}),3+c),G=[],L=w.getLength(),nt=Math.max(2,Math.min(14,Math.round(L/42))),ut=new W(0,1,0),mt=new W(Rt(M[Z][0]),0,Gt(M[Z][1]));for(let Et=0;Et<nt;Et++){let zt=(Et+.5)/nt,re=w.getPointAt(zt),we=w.getTangentAt(zt).normalize();if(Math.hypot(re.x-mt.x,re.z-mt.z)<9)continue;let ve=11/L,Yt=Math.max(0,zt-ve*.4),Pe=Math.min(1,zt+ve*.6),Ie=new ae(Xe(w,9,1.5+c*.2,16,Yt,Pe,!0),I);Ie.renderOrder=4+c*2,et.add(Ie),G.push(Ie);let oe=new ae(Xe(w,12.5,1.5+c*.2,16,Math.max(0,Yt-ve*.12),Math.min(1,Pe+ve*.12),!0),K);oe.renderOrder=3+c*2,et.add(oe),G.push(oe)}let lt=[],kt=null;(rt&&(o.stops||[]).length>14?[]:(o.stops||[]).slice(1,-1)).forEach(Et=>{if(kt&&Math.hypot(Et[0]-kt[0],Et[1]-kt[1])<3)return;kt=Et;let zt=0,re=1e9;M.forEach((ve,Yt)=>{let Pe=Math.hypot(ve[0]-Et[0],ve[1]-Et[1]);Pe<re&&(re=Pe,zt=Yt)});let we=bn(String(lt.length+1),"wn",M[zt][0],M[zt][1],4,7,-9,-9,null);we.el.style.background=Oe[o.key],we.el.style.color=o.key==="B"?"#111":"#fff",we.el.style.borderColor=o.key==="B"?"#111":"#fff",we.hid=o.key!=="A",lt.push(we)}),$e[o.key]={tube:F,edge:k,badges:Y,mat:I,arrows:G,shell:K,nums:lt,rp:M,ri:c,stops:o.stops||null,name:o.name}});let Ce=new ni;et.add(Ce);let dn="",Kn=new Ge({color:3809036,roughness:.5,emissive:2757125,emissiveIntensity:.4}),Ke=new Ge({color:16777215,roughness:.8});function fn(o){let c=(o||[]).map(g=>g.w).join("|");if(c!==dn){for(dn=c;Ce.children.length;)Ce.children.pop().geometry.dispose();(o||[]).forEach(g=>(g.lines||[]).forEach(M=>{if(!M||M.length<2)return;let b=M.map(F=>new W(Rt(F[0]),Ft(F[0],F[1])+1.2,Gt(F[1]))),w=new ai(b),I=Math.max(24,b.length*3);Ce.add(new ae(new Gi(w,I,1.05,6),Ke)),Ce.add(new ae(new Gi(w,I,.9,6),Kn))})),Ue=!0}}let Wn=new ni;et.add(Wn);let Mr=0;function kp(o){for(;Wn.children.length;){let c=Wn.children.pop();c.geometry.dispose(),c.material.dispose()}if(Mr=0,o&&o.pts&&o.pts.length>1){let c=o.pts,g=!!o.ask;for(let M=1;M<c.length;M++){let b=c[M-1],w=c[M],I=Math.max(8,Math.ceil(Math.hypot(w[0]-b[0],w[1]-b[1])/3)),F=[];for(let U=0;U<=I;U++){let Z=U/I,V=b[0]+(w[0]-b[0])*Z,Y=b[1]+(w[1]-b[1])*Z;F.push(new W(Rt(V),Ft(V,Y)+2+Math.sin(Math.PI*Z)*4,Gt(Y)))}let k=new ai(F),D=g?Math.max(4,Math.round(k.getLength()/6)):1;for(let U=0;U<D;U+=g?2:1){let Z=[];for(let V=0;V<=8;V++)Z.push(k.getPoint((U+V/8)/D));Wn.add(new ae(new Gi(new ai(Z),g?8:I*4,.85,6),new Ge({color:g?"#b3261e":"#111111",roughness:.5,emissive:g?"#5a0d08":"#000000",emissiveIntensity:g?.35:0})))}Mr++}}Ue=!0}let Sa=null,Qc=null;function th(){if(typeof tn<"u"&&tn)return;let o=Qc||Sa;Object.keys($e).forEach(c=>{let g=$e[c],M=!o||c===o;g.mat.opacity=M?1:.15,g.edge&&(g.edge.material.opacity=M?.9:.1),g.shell&&(g.shell.opacity=M?.95:.12),(g.nums||[]).forEach(b=>{b.hid=!(o?c===o:c==="A")}),g.badges.forEach(b=>{b.el.style.opacity=M?1:.25})}),Ue=!0}let Po=new mo,Io=new $t;function $u(o){if(!te.length)return null;let c=B.domElement.getBoundingClientRect();Io.set((o.clientX-c.left)/c.width*2-1,-(o.clientY-c.top)/c.height*2+1),Po.setFromCamera(Io,j);let g=Po.intersectObjects(te,!1)[0];return g?g.object.userData.key:null}function zp(o){let c=B.domElement.getBoundingClientRect();Io.set((o.clientX-c.left)/c.width*2-1,-(o.clientY-c.top)/c.height*2+1),Po.setFromCamera(Io,j);let g=Po.intersectObject(ms,!1)[0];return g?[g.point.x+a/2,g.point.z+l/2]:null}function Yi(o){o!==Qc&&(Qc=o,th(),t.onWay&&t.onWay(o))}let Hp=o=>`rgb(${o.map(c=>c|0).join(",")})`,Gp=[[0,"the highest ground"],[1,"a ridge"],[2,"low ground"],[3,"lower ground"],[4,"the lowest ground"]];R.innerHTML="<b>LEGEND</b>"+Gp.map(([o,c])=>{let g=sn.indexOf(o);return g<0?"":`<div class="r"><i style="background:${Hp(Ze[g])}"></i><span>${t.emo[g][0]}${p?"":": "+c}</span></div>`}).join("")+(p?'<div class="r"><i style="background:linear-gradient(#cfc8b8,#7d7566)"></i><span>The ground is the real terrain, '+Mt+". Emotion shows only as color.</span></div>":m?'<div class="r"><i style="background:linear-gradient(90deg,rgb(42,157,143),rgb(233,196,106),rgb(178,34,34))"></i><span>Your landscape: the land is built from your notes\u2019 emotions, not from the real land. Each note stays where you pinned it. Roads and place names are kept so you can find your way. Choose Real land to see the ground as it is.</span></div>':"")+(p?'<div class="r"><i style="background:rgba(120,160,120,.45);border:2px solid #2a9d8f"></i><span>Shaded patches: areas you drew on the place map, in their emotion\u2019s color.</span></div><div class="r"><i style="background:#8a8577"></i><span>The hinterlands: satellite image without color. No notes are near, so there is no information here.</span></div>':'<div class="r"><i style="background:rgb(140,135,127)"></i><span>Bare rock face: two distant emotions meet with no ridge of indifference between them, so getting across is a climb. A big move takes energy either way; most moves go through indifference.</span></div><div class="r"><i style="background:linear-gradient(90deg,rgb(42,157,143),rgb(27,42,143))"></i><span>How high or deep a note\u2019s ground goes follows its own words: strong ones (\u201Cnever\u201D, \u201Cfurious\u201D, \u201Ceveryone\u201D) go further, soft ones (\u201Ca little\u201D, \u201Csome\u201D, \u201Cfor now\u201D) less. Each emotion keeps its place in the order above.</span></div><div class="r"><i style="background:rgb(116,122,74)"></i><span>The hinterlands: trees, tall grass, and soil with no color. Your questions and notes are the data set that drives this landscape; no notes are near here, so the data set says nothing about this land.</span></div>')+(t.routes&&t.routes.length?t.routes.map(o=>`<div class="r"><i style="background:${Oe[o.key]};border-color:#111;height:6px;margin-top:5px"></i><span><b style="display:inline;letter-spacing:0;font-size:12.5px">${o.key}</b> \xB7 ${o.name.replace(/[<>&]/g,"")}</span></div>`).join(""):"")+(t.spokes?'<div class="r"><i style="background:#222;height:2px;margin-top:7px"></i><span>Thin lines: from each question\u2019s flag to its notes.</span></div>':"")+((t.read||[]).length?'<div class="r"><i style="background:#111;border-radius:50%"></i><span>Numbered: what the landscape says'+(t.spokes?" (from Pattern Synthesis). Hover or tap a number to read it.":", read above the map.")+'</span></div><div class="r"><i style="background:#3a1f0c;height:6px;margin-top:5px;border:1px solid #fff;box-shadow:0 0 0 1px #bbb"></i><span>A brown line: a pattern you ticked under PATTERNS THAT RUN THROUGH IT.</span></div>':"")+(rt?'<div class="r"><span>Notes and questions are left off this map: the landscape and the ways only. The green flag is '+(f?"the start":"the present")+"; the checkered flag is the goal. Walk a pathway stop by stop to see what may change along it.</span></div>":f?'<div class="r"><i style="background:#111;border-radius:50%"></i><span>Pins are notes in their emotion\u2019s color, where you placed them; black flags are questions.'+((t.notes||[]).some(o=>!String(o.t||"").trim())?" A pin with no number is a note with an emotion and no words; hover or tap it to see its number and emotion.":"")+" The green flag (START) is the note farthest from the goal; the checkered flag is the goal, at "+(f.name?f.name.replace(/[<>&]/g,""):"your location")+". North is at the back.</span></div>":'<div class="r"><i style="background:#111;border-radius:50%"></i><span>Pins are notes in their emotion\u2019s color; black flags are questions.'+((t.notes||[]).some(o=>!String(o.t||"").trim())?" A pin with no number is a note with an emotion and no words; hover or tap it to see which.":"")+" The green flag is the present; the checkered flag is the goal. \u2190 PRESENT and FUTURE \u2192 run along the front; \u2191 HELP and \u2193 HINDER run back to front.</span></div>")+($n?'<div class="r"><i style="background:#fff;border:2px dashed #111;border-radius:50%"></i><span>A dashed ring: a cluster, notes from three or more people with the same emotion about the same thing. A faint dot: a note in no cluster. Tap a tag to read it; the list is under the map.</span></div>':"")+'<div class="r"><span style="color:#666">Drag to turn, scroll or pinch to zoom. '+(rt?"Hover or tap the goal or a way to read it.":"Hover or tap a note, question, the goal, a number, or a way to read it.")+"</span></div>",(t.card||t.bare)&&(R.innerHTML='<details class="grlf"><summary>Legend</summary>'+R.innerHTML.replace("<b>LEGEND</b>","")+"</details>");let Fn=document.createElement("div");Fn.className="grfs fsleg";let Ui=document.createElement("button");Ui.type="button",Ui.className="grfs fslb",Ui.textContent="Hide legend";let eh=document.createElement("div");eh.className="grfs brand",eh.innerHTML="<b>THE BEAR CANYON METHOD</b> \xB7 BY OPERATIONAL COHERENCE",Ui.onclick=o=>{o.stopPropagation();let c=!Fn.classList.contains("shut");Fn.classList.toggle("shut",c),Ui.textContent=c?"Legend":"Hide legend",hi=!1,_n()},[Fn,Ui,eh].forEach(o=>d.appendChild(o));let nh=()=>{Fn.innerHTML="";let o=R.cloneNode(!0);o.style.display="",o.querySelectorAll("details").forEach(c=>{c.open=!0}),Fn.appendChild(o)},Lo=document.createElement("button"),Xn=document.createElement("button");Lo.className=Xn.className="bt",Lo.textContent="Reset view",Xn.textContent="Full screen";let Cn=document.createElement("button");Cn.className="bt tpb",Cn.textContent="Play the tour",Cn.dataset.st="play";let Sr=document.createElement("button");Sr.className="bt tpe",Sr.textContent="End tour";let Js=document.createElement("button"),$s=document.createElement("button");Js.className=$s.className="bt tpn",Js.textContent="\u2039 Back",$s.textContent="Next \u203A",Js.title="The stop before",$s.title="The next stop";let Oi=document.createElement("div");Oi.className="tourbar",Oi.appendChild(Js),Oi.appendChild(Cn),Oi.appendChild($s),Oi.appendChild(Sr),d.appendChild(Oi);let xs=(t.intro||[]).concat(t.read||[]),ba=(t.intro||[]).length,Zi=document.createElement("div");Zi.style.cssText="position:absolute;top:8px;right:8px;display:flex;gap:6px;z-index:3",[Lo,Xn].forEach(o=>{o.style.position="static",Zi.appendChild(o)});let Gv=Zi;if(Zi.classList.add("rbar"),t.__tog){let o=document.createElement("div");o.className="bt rtog",o.style.position="static",o.setAttribute("role","group"),o.setAttribute("aria-label","Which land to show"),[["Real land",!1],["Your landscape",!0]].forEach(([c,g])=>{let M=document.createElement("button");M.type="button",M.textContent=c;let b=g===m;M.className=b?"on":"",M.setAttribute("aria-pressed",b?"true":"false"),M.title=g?"The land your notes build: their emotions shape it, as on a problem map. Your pins stay where you put them.":"The real ground at this place, with your notes pinned on it.",M.onclick=w=>{w.stopPropagation(),b||t.__tog(g)},o.appendChild(M)}),Zi.insertBefore(o,Zi.firstChild)}(t.card||xs.length<2)&&(Oi.style.display="none"),t.card&&(Xn.style.display="none"),d.appendChild(Zi);let br=document.createElement("button");br.type="button",br.className="bt",br.textContent="Download",br.style.position="static",Zi.insertBefore(br,Zi.firstChild);let Vp=!t.card&&xs.length>=2&&!!window.MediaRecorder&&!!HTMLCanvasElement.prototype.captureStream,Ji=document.createElement("div");Ji.className="dlm",Ji.style.display="none",Ji.innerHTML='<div class="dlh">DOWNLOAD, WITH THE LEGEND</div><button type="button" data-k="png">Picture of this view (PNG)</button>'+(Vp?'<button type="button" data-k="vid">Video of the tour</button>':""),d.appendChild(Ji);let ih=document.createElement("div");ih.className="recb",ih.textContent="\u25CF RECORDING \xB7 the video downloads when the tour ends",d.appendChild(ih),br.onclick=o=>{o.stopPropagation(),Ji.style.display=Ji.style.display==="none"?"flex":"none"},d.addEventListener("pointerdown",o=>{o.target.closest&&o.target.closest(".dlm,.bt")||(Ji.style.display="none")}),Ji.onclick=o=>{let c=o.target.closest("button");c&&(o.stopPropagation(),Ji.style.display="none",c.dataset.k==="png"?Xp():qp())};let sh=()=>{if(t.title)return t.title;let o=I=>{let F=I.cloneNode(!0);return F.querySelectorAll("span,button,i,a,.psum,.chev").forEach(k=>k.remove()),F.textContent.replace(/[+\u2212\u25BE\u25B8]\s*$/,"").replace(/\s+/g," ").trim()},c=i.closest&&i.closest(".secb"),g=c&&c.previousElementSibling;if(g&&/plab/.test(g.className)&&o(g))return o(g);let M=i.closest&&i.closest(".coa"),b=M&&M.querySelector(".hd b");if(b&&b.textContent.trim())return b.textContent.trim();let w=i;for(let I=0;I<30&&w;I++){let F=w.previousElementSibling;for(;F;){let k=F.matches&&F.matches(".plab,.gsec,h2,h3")?[F]:F.querySelectorAll?[].slice.call(F.querySelectorAll(".plab,h2,h3")):[],D=Z=>!(Z.style&&Z.style.display==="none")&&getComputedStyle(Z).display!=="none",U=k.filter(D)[k.filter(D).length-1];if(U){let Z=U.cloneNode(!0);Z.querySelectorAll(".psum,.chev,button").forEach(Y=>Y.remove());let V=Z.textContent.replace(/[+\u2212\u25BE\u25B8]\s*$/,"").replace(/\s+/g," ").trim();if(V)return V}F=F.previousElementSibling}w=w.parentElement}return"The landscape"},Wp=()=>[].slice.call(R.querySelectorAll(".r")).map(o=>{let c=o.querySelector("i"),g=o.textContent.replace(/\s+/g," ").trim();if(!g||/^Drag to turn/.test(g))return null;let M=null;if(c){let b=getComputedStyle(c);M={bg:b.backgroundColor,img:b.backgroundImage,br:b.borderTopColor,bw:parseFloat(b.borderTopWidth)||0,round:parseFloat(b.borderTopLeftRadius)>4,h:Math.min(12,c.offsetHeight||12)}}return{c:M,t:g}}).filter(Boolean);function No(o,c,g){let M=String(c).split(/\s+/),b=[],w="";return M.forEach(I=>{let F=w?w+" "+I:I;o.measureText(F).width>g&&w?(b.push(w),w=I):w=F}),w&&b.push(w),b}function Do(o,c,g,M){let b=18*c,w=g>760*c?2:1,I=(g-b*2-(w-1)*24*c)/w,F=Wp(),k=0;o.font=`${12.5*c}px Helvetica,Arial,sans-serif`;let D=F.map(G=>({r:G,L:No(o,G.t,I-36*c)})),U=16*c,Z=Math.ceil(D.length/w),V=[0,0];D.forEach((G,L)=>{let nt=w===2&&L>=Z?1:0,ut=b+nt*(I+24*c),mt=V[nt]+30*c;if(M){if(G.r.c){let lt=G.r.c;o.save();let kt=ut,Et=mt+2*c,zt=26*c,re=lt.h*c;if(/gradient/.test(lt.img)){let we=o.createLinearGradient(0,Et,0,Et+re);we.addColorStop(0,"#cfc8b8"),we.addColorStop(1,"#7d7566"),o.fillStyle=we}else o.fillStyle=lt.bg&&!/rgba\(0, 0, 0, 0\)/.test(lt.bg)?lt.bg:"#ccc";o.beginPath(),lt.round?o.arc(kt+re/2,Et+re/2,re/2,0,7):o.rect(kt,Et,zt,re),o.fill(),lt.bw&&(o.lineWidth=lt.bw*c,o.strokeStyle=lt.br,o.stroke()),o.restore()}o.fillStyle="#333",o.textBaseline="top",o.font=`${12.5*c}px Helvetica,Arial,sans-serif`,G.L.forEach((lt,kt)=>o.fillText(lt,ut+(G.r.c?36*c:0),mt+kt*U))}V[nt]+=G.L.length*U+6*c}),k=Math.max(V[0],V[1])+30*c;let Y=[(f?T.textContent+". ":"")+"Landscape after Vigneaux (2026) and Juarrero (2023).","The Bear Canyon Method is free to use; attribution to Operational Coherence is required. operationalcoherence.com/bcm \xB7 "+new Date().toISOString().slice(0,10)];o.font=`${11*c}px Helvetica,Arial,sans-serif`;let K=[];return Y.forEach(G=>No(o,G,g-b*2).forEach(L=>K.push(L))),M&&(o.fillStyle="#222",o.font=`bold ${11*c}px Helvetica,Arial,sans-serif`,o.textBaseline="top",o.fillText("LEGEND",b,10*c),o.fillStyle="#666",o.font=`${11*c}px Helvetica,Arial,sans-serif`,K.forEach((G,L)=>o.fillText(G,b,k+L*15*c))),k+K.length*15*c+14*c}function Ku(o,c,g,M,b,w,I,F){let k=B.domElement;o.drawImage(k,g,M,b*c,w*c);let D=y.getBoundingClientRect();if(o.save(),o.beginPath(),o.rect(g,M,b*c,w*c),o.clip(),[].slice.call(y.children).forEach(U=>{let Z=getComputedStyle(U);if(Z.display==="none"||Z.visibility==="hidden"||+Z.opacity<.05)return;if(U.classList.contains("ldr")){let zt=/translate\(([-\d.]+)px,\s*([-\d.]+)px\)\s*rotate\(([-\d.]+)rad\)/.exec(U.style.transform||"");if(!zt)return;let re=+zt[1],we=+zt[2],ve=+zt[3],Yt=parseFloat(U.style.width)||0;o.strokeStyle="rgba(255,255,255,.7)",o.lineWidth=3*c,o.beginPath(),o.moveTo(g+re*c,M+we*c),o.lineTo(g+(re+Math.cos(ve)*Yt)*c,M+(we+Math.sin(ve)*Yt)*c),o.stroke(),o.strokeStyle="rgba(20,20,20,.8)",o.lineWidth=1*c,o.stroke();return}let V=U.getBoundingClientRect();if(!V.width)return;let Y=g+(V.left-D.left)*c,K=M+(V.top-D.top)*c,G=V.width*c,L=V.height*c,nt=U.textContent.trim();if(!nt)return;let ut=/opacity\(([\d.]+)\)/.exec(U.style.filter||"");o.globalAlpha=(+Z.opacity||1)*(ut?+ut[1]:1);let mt=Z.backgroundColor,lt=mt&&!/rgba\(0, 0, 0, 0\)|transparent/.test(mt),kt=Math.min(L/2,(parseFloat(Z.borderTopLeftRadius)||0)*c);if(lt){o.fillStyle=mt,o.beginPath(),o.roundRect?o.roundRect(Y,K,G,L,kt):o.rect(Y,K,G,L),o.fill();let zt=parseFloat(Z.borderTopWidth)||0;zt&&(o.lineWidth=zt*c,o.strokeStyle=Z.borderTopColor,o.stroke())}o.font=`${Z.fontWeight} ${parseFloat(Z.fontSize)*c}px ${Z.fontFamily}`,o.textBaseline="middle",o.textAlign="center";let Et=parseFloat(Z.letterSpacing)||0;try{o.letterSpacing=Et*c+"px"}catch{}lt||(o.strokeStyle="rgba(255,255,255,.95)",o.lineWidth=3.5*c,o.lineJoin="round",o.strokeText(nt,Y+G/2,K+L/2+.5*c)),o.fillStyle=Z.color,o.fillText(nt,Y+G/2,K+L/2+.5*c);try{o.letterSpacing="0px"}catch{}o.textAlign="left",o.globalAlpha=1}),I&&Jt.style.display==="block"){let U=(Jt.querySelector(".tt")||{}).textContent||"",Z=(Jt.querySelector(".tx")||{}).textContent||"",V=Math.min(620,b*.62)*c,Y=14*c;o.font=`bold ${17*c}px Helvetica,Arial,sans-serif`;let K=U?No(o,U,V-Y*2):[];o.font=`${15*c}px Helvetica,Arial,sans-serif`;let G=Z?No(o,Z,V-Y*2):[],L=Y*2+K.length*22*c+G.length*20*c+(K.length&&G.length?6*c:0),nt=g+12*c,ut=M+14*c;o.fillStyle="rgba(255,255,255,.96)",o.fillRect(nt,ut,V,L),o.strokeStyle="#222",o.lineWidth=c,o.strokeRect(nt,ut,V,L),o.fillStyle="#111",o.textBaseline="top";let mt=ut+Y;o.font=`bold ${17*c}px Helvetica,Arial,sans-serif`,K.forEach(lt=>{o.fillText(lt,nt+Y,mt),mt+=22*c}),K.length&&(mt+=6*c),o.font=`${15*c}px Helvetica,Arial,sans-serif`,o.fillStyle="#333",G.forEach(lt=>{o.fillText(lt,nt+Y,mt),mt+=20*c})}F||rh(o,c,g,M,b,w),o.restore()}function ju(o,c,g){o.save(),o.font=`bold ${12*c}px Helvetica,Arial,sans-serif`;try{o.letterSpacing="0px"}catch{}let M=o.measureText("THE BEAR CANYON METHOD \xB7 BY OPERATIONAL COHERENCE").width+48*1.4*c;return o.restore(),M<=g*c-36*c}function rh(o,c,g,M,b,w){o.save();let I="THE BEAR CANYON METHOD \xB7 BY OPERATIONAL COHERENCE";o.font=`bold ${12*c}px Helvetica,Arial,sans-serif`;try{o.letterSpacing=1.4*c+"px"}catch{}let F=o.measureText(I).width;if(ju(o,c,b))o.fillStyle="rgba(255,255,255,.78)",o.fillRect(g+b*c-F-26*c,M+8*c,F+16*c,22*c),o.fillStyle="#222",o.textBaseline="middle",o.fillText(I,g+b*c-F-18*c,M+19*c);else{let k=["THE BEAR CANYON METHOD","BY OPERATIONAL COHERENCE"],D=Math.max.apply(null,k.map(Z=>o.measureText(Z).width)),U=g+b*c/2;o.fillStyle="rgba(255,255,255,.78)",o.fillRect(U-D/2-8*c,M+8*c,D+16*c,38*c),o.fillStyle="#222",o.textBaseline="middle",o.textAlign="center",k.forEach((Z,V)=>o.fillText(Z,U+.7*c,M+(19+16*V)*c)),o.textAlign="left"}try{o.letterSpacing="0px"}catch{}if(!w){o.restore();return}o.globalAlpha=.09,o.translate(g+b*c/2,M+w*c/2),o.rotate(-.32),o.font=`bold ${Math.max(28,b/17)*c}px Helvetica,Arial,sans-serif`,o.textAlign="center",o.fillStyle="#fff",o.fillText("THE BEAR CANYON METHOD",0,0),o.restore()}function Qu(o,c,g,M){o.fillStyle="#111";let b=15,w=M.toUpperCase();for(;b>9;b-=.5){o.font=`bold ${b*c}px Helvetica,Arial,sans-serif`;try{o.letterSpacing="0px"}catch{}if(o.measureText(w).width+w.length*1.6*c*b/15<=g-36*c)break}try{o.letterSpacing=1.6*c*b/15+"px"}catch{}o.textBaseline="middle",o.fillText(M.toUpperCase(),18*c,24*c);try{o.letterSpacing="0px"}catch{}o.strokeStyle="#222",o.lineWidth=c,o.beginPath(),o.moveTo(18*c,44*c),o.lineTo(g-18*c,44*c),o.stroke()}let td=o=>"bcm-"+sh().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,48)+"-"+new Date().toISOString().slice(0,10)+"."+o;function ed(o,c){let g=document.createElement("a");g.href=URL.createObjectURL(o),g.download=c,document.body.appendChild(g),g.click(),setTimeout(()=>{URL.revokeObjectURL(g.href),g.remove()},4e3)}function Xp(){let o=B.getPixelRatio(),c=Math.max(2,o);B.setPixelRatio(c),_n(),Tt(),Md();let g=B.domElement,M=g.clientWidth,b=g.clientHeight,w=g.width/M,I=sh(),F=document.createElement("canvas").getContext("2d"),k=Do(F,w,M*w,!1),D=52*w,U=document.createElement("canvas");U.width=Math.round(M*w),U.height=Math.round(b*w);let Z=U.getContext("2d");Z.fillStyle="#fff",Z.fillRect(0,0,U.width,U.height),Ku(Z,w,0,0,M,b,!0,!0);let V=0,Y=U.height;try{let kt=Z.getImageData(0,0,U.width,U.height).data,Et=U.width*4,zt=re=>{for(let we=re*Et;we<re*Et+Et;we+=4)if(kt[we]<238||kt[we+1]<238||kt[we+2]<238)return!0;return!1};for(;V<U.height&&!zt(V);)V++;for(;Y>V&&!zt(Y-1);)Y--;Y<=V&&(V=0,Y=U.height)}catch{}let K=ju(F,w,M),G=K?0:44*w,L=14*w;V=Math.max(0,V-L-(K?34*w:0)),Y=Math.min(U.height,Y+L);let nt=Y-V,ut=nt/w,mt=document.createElement("canvas");mt.width=Math.round(M*w),mt.height=Math.round(D+G+nt+k);let lt=mt.getContext("2d");lt.fillStyle="#fff",lt.fillRect(0,0,mt.width,mt.height),Qu(lt,w,mt.width,I),lt.drawImage(U,0,V,U.width,nt,0,D+G,U.width,nt),K?rh(lt,w,0,D,M,ut):(rh(lt,w,0,D-4*w,M,0),lt.save(),lt.globalAlpha=.09,lt.translate(M*w/2,D+G+nt/2),lt.rotate(-.32),lt.font=`bold ${Math.max(28,M/17)*w}px Helvetica,Arial,sans-serif`,lt.textAlign="center",lt.fillStyle="#fff",lt.fillText("THE BEAR CANYON METHOD",0,0),lt.restore()),lt.save(),lt.translate(0,D+G+nt),Do(lt,w,mt.width,!0),lt.restore(),B.setPixelRatio(o),_n(),Ue=!0;try{mt.toBlob(kt=>{kt&&ed(kt,td("png"))},"image/png")}catch{alert("This picture could not be saved: the map imagery would not allow it.")}}var Ea=null;function qp(){if(Ea)return;un&&js(),oh();let o=!Fn.classList.contains("shut");o&&Ui.onclick({stopPropagation(){}});let c=B.domElement,g=c.clientWidth,M=c.clientHeight,b=c.width/g,w=sh(),I=document.createElement("canvas").getContext("2d"),F=Do(I,b,g*b,!1),k=52*b,D=document.createElement("canvas");D.width=Math.round(g*b)&-2,D.height=Math.round(k+M*b+F)&-2;let U=document.createElement("canvas");U.width=D.width,U.height=Math.ceil(F),Do(U.getContext("2d"),b,D.width,!0);let Z=["video/mp4;codecs=avc1","video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"],V=Z.find(L=>MediaRecorder.isTypeSupported(L))||"",Y=D.captureStream(30),K=new MediaRecorder(Y,V?{mimeType:V,videoBitsPerSecond:8e6}:void 0),G=[];K.ondataavailable=L=>{L.data&&L.data.size&&G.push(L.data)},K.onstop=()=>{let L=K.mimeType||V||"video/webm";ed(new Blob(G,{type:L}),td(/mp4/.test(L)?"mp4":"webm"))},Ea={cv:D,c:D.getContext("2d"),s:b,vw:g,h:M,TOP:k,bandCv:U,title:w,mr:K,legOpen:o,t0:performance.now()},d.classList.add("recording"),K.start(500)}function Yp(){let o=Ea;if(!un){Ea=null,d.classList.remove("recording");try{o.mr.stop()}catch{}o.legOpen&&Fn.classList.contains("shut")&&Ui.onclick({stopPropagation(){}});return}let c=B.domElement;if(c.clientWidth!==o.vw||c.clientHeight!==o.h)return;let g=o.c;g.fillStyle="#fff",g.fillRect(0,0,o.cv.width,o.cv.height),Qu(g,o.s,o.cv.width,o.title),Ku(g,o.s,0,o.TOP,o.vw,o.h,!0),g.drawImage(o.bandCv,0,o.TOP+o.h*o.s)}let _s=-1e9;for(let o=0;o<he.length;o++)he[o]>_s&&(_s=he[o]);let Uo=[];[-a/2-16,a/2].forEach(o=>[pe-30,_s+14].forEach(c=>[-l/2,l/2].forEach(g=>Uo.push(new W(o,c,g)))));function Ks(){let o=new W(0,(pe+_s)/2-6,8),c=new W(0,290,330).normalize(),g=440;for(let Z=0;Z<6;Z++){j.position.copy(o).addScaledVector(c,g),j.lookAt(o),j.updateMatrixWorld();let V=0;Uo.forEach(Y=>{let K=Y.clone().project(j);V=Math.max(V,Math.abs(K.x),Math.abs(K.y))}),g*=V/.99}j.position.copy(o).addScaledVector(c,g),j.lookAt(o),j.updateMatrixWorld();let M=1,b=-1,w=1,I=-1;Uo.forEach(Z=>{let V=Z.clone().project(j);M=Math.min(M,V.y),b=Math.max(b,V.y),w=Math.min(w,V.x),I=Math.max(I,V.x)});let F=new W(0,1,0).applyQuaternion(j.quaternion),k=new W(1,0,0).applyQuaternion(j.quaternion),D=Math.tan(j.fov*Math.PI/360)*g,U=F.multiplyScalar((M+b)/2*D).add(k.multiplyScalar((w+I)/2*D*j.aspect));o.add(U),j.position.copy(o).addScaledVector(c,g),_t.target.copy(o),_t.update(),Ue=!0}let Jt=document.createElement("div");Jt.className="tourcap",Jt.setAttribute("aria-live","polite"),d.appendChild(Jt);let un=null,Zp=new Nn({color:"#ffffff",transparent:!0,opacity:.95,depthTest:!1,depthWrite:!1}),nd=new Nn({color:"#ffffff",transparent:!0,opacity:.3,depthTest:!1,depthWrite:!1}),ys=new ni,Jp=new ae(new hr(16,.9,8,72),Zp),$p=new ae(new hr(16,3.4,8,72),nd);[Jp,$p].forEach(o=>{o.rotation.x=-Math.PI/2,o.renderOrder=999,ys.add(o)}),ys.visible=!1,et.add(ys);function wa(o){if(qi.forEach(g=>g.el.classList.remove("tfoc")),!o||!o.at){ys.visible=!1,Ue=!0;return}ys.position.set(Rt(o.at[0]),Ft(o.at[0],o.at[1])+2,Gt(o.at[1])),ys.visible=!0;let c={};(((o.title||"")+" "+(o.cap||o.text||"")).match(/\b[NP]\d+\b/g)||[]).forEach(g=>{c[g]=1}),qi.forEach(g=>{/\bnl\b/.test(g.el.className)&&c[g.el.textContent.trim()]&&g.el.classList.add("tfoc")}),Ue=!0}function Kp(o){if(!ys.visible)return;let c=Math.sin(o/280);ys.scale.setScalar(1+.07*c),nd.opacity=.26+.14*c}let id=o=>o<.5?2*o*o:1-Math.pow(-2*o+2,2)/2;function jp(){let o=j.position.clone(),c=_t.target.clone();Ks();let g=j.position.clone(),M=_t.target.clone();return j.position.copy(o),_t.target.copy(c),j.lookAt(c),[g,M]}function sd(o){let c=xs[o];if(o<ba||!c||c.grp==null||!t.actMean)return"";let g=xs[o-1];return(o===ba||!g||g.grp!==c.grp)&&t.actMean[c.grp]||""}function Qp(o){let c=xs[o],g=t.groups||[];Jt.innerHTML='<div class="ta"></div><div class="tm"></div><div class="tt"></div><div class="tx"></div><div class="tp"><i></i></div>';let M=sd(o);Jt.querySelector(".tm").textContent=M,Jt.querySelector(".tm").style.display=M?"":"none",Jt.querySelector(".ta").textContent=c.act||g[c.grp]||"",Jt.querySelector(".tt").textContent=(o<ba?"":o-ba+1+" \xB7 ")+(c.title||""),Jt.querySelector(".tx").textContent=String(c.cap||c.text||"").replace(/\s*\(\s*(?:after\s+)?Vigneaux,?\s*2026\s*\)/g,"").replace(/\s+in Vigneaux \(2026\)/g,"")}let ah=!1;function js(){un&&(un=null,wa(null),d.classList.remove("touring"),_t.enabled=!0,Jt.style.display="none",Cn.textContent="Play the tour",Cn.dataset.st="play",Cn.title="",Sr.style.display=Js.style.display=$s.style.display="none",ah&&(ah=!1,d.classList.contains("fs")&&Xn.onclick()),Ht.forEach(o=>o.el.classList.remove("on")),t.onHL&&t.onHL(null),hi=!1,Ks(),Ue=!0)}function rd(){let o=un;!o||o.paused!=null||(o.paused=(performance.now()-o.start)/1e3,_t.enabled=!0,Cn.textContent="Play",Cn.dataset.st="play",Ue=!0)}function tm(){let o=un;if(!o||o.paused==null)return;let c=o.legs[0];for(let g of o.legs)o.paused>=g.t0&&(c=g);c.a=[j.position.clone(),_t.target.clone()],o.start=performance.now()-c.t0*1e3,o.paused=null,_t.enabled=!1,Cn.textContent="Pause",Cn.dataset.st="pause",Qt=null,qt(),Ue=!0}function oh(){if(un)return un.paused!=null?tm():rd();!t.card&&!d.classList.contains("fs")&&(ah=!0,Xn.onclick());let[o,c]=jp(),g=o.distanceTo(c),M=xs.length,b=+window.gsmTourSlow||1,w=1.2*b,I=[],F=(U,Z)=>(Math.max(2.4,Math.min(6,((U.title||"")+" "+(U.cap||U.text||"")).split(/\s+/).length/3.3))+Math.min(5,sd(Z).split(/\s+/).filter(Boolean).length/3.6))*b,k=[j.position.clone(),_t.target.clone()];xs.forEach((U,Z)=>{if(!U.at){I.push({i:Z,a:k,b:[o.clone(),c.clone()],fly:w,hold:F(U,Z)}),k=[o.clone(),c.clone()];return}let V=new W(Rt(U.at[0]),Ft(U.at[0],U.at[1]),Gt(U.at[1])),Y=-.55+1.1*(M>1?Z/(M-1):.5),K=.74,G=Math.max(_t.minDistance+10,g*.55),L=V.clone().add(new W(Math.sin(K)*Math.sin(Y),Math.cos(K),Math.sin(K)*Math.cos(Y)).multiplyScalar(G)),nt=V.clone().add(new W(0,G*.08,0));I.push({i:Z,a:k,b:[L,nt],fly:w,hold:F(U,Z)}),k=[L,nt]}),I.push({i:-1,a:k,b:[o,c],fly:1.4*b,hold:0});let D=0;I.forEach(U=>{U.t0=D,D+=U.fly+U.hold}),d.classList.add("touring"),un={legs:I,start:performance.now(),total:D,cur:-2,paused:null},_t.enabled=!1,Jt.style.display="block",Cn.textContent="Pause",Cn.dataset.st="pause",Cn.title="Escape also ends the tour",Sr.style.display=Js.style.display=$s.style.display="inline-block",Qt=null,qt(),Ue=!0}function ad(o){let c=un;if(!c)return;let g=c.legs.findIndex(w=>w.i===c.cur);g<0&&(g=0);let M=Math.max(0,Math.min(c.legs.length-1,g+o));if(M===c.legs.length-1&&o>0&&g===c.legs.length-2){js();return}let b=c.legs[M];b.a=[j.position.clone(),_t.target.clone()],c.start=performance.now()-b.t0*1e3,c.paused=null,c.cur=-2,_t.enabled=!1,Cn.textContent="Pause",Cn.dataset.st="pause",Qt=null,qt(),Ue=!0}Js.onclick=o=>{o.stopPropagation(),ad(-1)},$s.onclick=o=>{o.stopPropagation(),ad(1)};function em(o){let c=un;if(c.paused!=null){_t.update();return}let g=(o-c.start)/1e3;if(g>=c.total){js();return}let M=c.legs[0];for(let I of c.legs)g>=I.t0&&(M=I);if(Kp(o),M.i!==c.cur)if(c.cur=M.i,wa(M.i>=0?xs[M.i]:null),M.i>=0){Qp(M.i);let I=M.i-ba;Ht.forEach((F,k)=>F.el.classList.toggle("on",k===I)),t.onHL&&t.onHL(I>=0?I:null)}else Jt.style.display="none",Ht.forEach(I=>I.el.classList.remove("on")),t.onHL&&t.onHL(null);let b=id(Math.min(1,(g-M.t0)/M.fly));j.position.lerpVectors(M.a[0],M.b[0],b),_t.target.lerpVectors(M.a[1],M.b[1],b),j.lookAt(_t.target);let w=Jt.querySelector(".tp i");w&&(w.style.width=(100*g/c.total).toFixed(1)+"%"),Ue=!0}var tn=null;let Mi=new ni;et.add(Mi);let Ta=new Ge({color:"#f2b400",roughness:.4,emissive:"#5a3c00",emissiveIntensity:.35}),Aa=new Nn({color:"#111111"});Ee(Ta,9),Ee(Aa,8);let lh=new Nn({color:"#f2b400",transparent:!0,opacity:.5,depthTest:!1,depthWrite:!1,side:Hn}),od=(o,c,g)=>{if(c===0)return"START";if(c===g-1)return"GOAL";let M=null,b=4.5;return t.notes.forEach(w=>{let I=Math.hypot(w.x-o[0],w.y-o[1]);I<b&&(b=I,M=w)}),M?{k:(t.np||"N")+M.k,n:M}:{k:"a turn",n:null}};function ld(o){let c=$e[o];if(!c||!c.stops||c.stops.length<3)return null;let g=c.rp,M=[],b=[],w=0,I={};c.stops.forEach((D,U)=>{if(U&&Math.hypot(D[0]-c.stops[U-1][0],D[1]-c.stops[U-1][1])<3&&U<c.stops.length-1){(I[M.length-1]=I[M.length-1]||[]).push(D);return}let Z=-1,V=1e9;for(let Y=w;Y<g.length;Y++){let K=Math.hypot(g[Y][0]-D[0],g[Y][1]-D[1]);if(K<4.5){Z=Y;break}K<V&&(V=K,Z=Y)}U===c.stops.length-1&&(Z=g.length-1),U===0&&(Z=0),w=Z,M.push(D),b.push(Z)});let F=M.map((D,U)=>{let Z=od(D,U,M.length);if(typeof Z=="string"||!I[U])return Z;let V=[Z.k];return I[U].forEach(Y=>{let K=od(Y,1,3);typeof K!="string"&&K.n&&V.indexOf(K.k)<0&&V.push(K.k)}),{k:V.join(" + "),n:Z.n,all:V}}),k=M.length-2;if(k>9){let D=Math.min(7,Math.max(3,Math.round(k/7))),U=ut=>typeof F[ut]=="string"||!F[ut].n?null:F[ut].n.e,Z=[];for(let ut=1;ut<k;ut++)Z.push({at:ut,s:Math.hypot(M[ut+1][0]-M[ut][0],M[ut+1][1]-M[ut][1])+(U(ut)!==U(ut+1)?14:0)});let V=Z.sort((ut,mt)=>mt.s-ut.s).slice(0,D-1).map(ut=>ut.at).sort((ut,mt)=>ut-mt),Y=[],K=1;V.concat([k]).forEach(ut=>{let mt=[];for(let lt=K;lt<=ut;lt++)mt.push(lt);mt.length&&Y.push(mt),K=ut+1});let G=[M[0]],L=[0],nt=[F[0]];return Y.forEach((ut,mt)=>{let lt=ut.reduce((ve,Yt)=>ve+M[Yt][0],0)/ut.length,kt=ut.reduce((ve,Yt)=>ve+M[Yt][1],0)/ut.length,Et=[],zt={},re=null,we=1e9;ut.forEach(ve=>{let Yt=F[ve];if(typeof Yt=="string"||!Yt.n)return;(Yt.all||[Yt.k]).forEach(Ie=>{Et.indexOf(Ie)<0&&Et.push(Ie)}),Yt.n.e!=null&&(zt[Yt.n.e]=(zt[Yt.n.e]||0)+(Yt.all?Yt.all.length:1));let Pe=Math.hypot(Yt.n.x-lt,Yt.n.y-kt);Pe<we&&(we=Pe,re=Yt.n)}),G.push([lt,kt]),L.push(b[ut[ut.length-1]]),nt.push({k:"Cluster "+(mt+1),n:re,cl:{i:mt+1,ids:Et,E:zt,pts:ut.map(ve=>M[ve]),cx:lt,cy:kt}})}),G.push(M[M.length-1]),L.push(b[b.length-1]),nt.push(F[F.length-1]),{k:o,w:c,st:G,idx:L,names:nt,ncl:Y.length,nstops:k}}return{k:o,w:c,st:M,idx:b,names:F}}let vs=new ni;et.add(vs);let Er=[];function nm(o){for(;vs.children.length;)vs.children.pop().geometry.dispose();Er.forEach(c=>{c.hid=!0,c.el.style.display="none"}),Er=[],o.names.forEach(c=>{if(typeof c=="string"||!c.cl)return;let g=c.cl,M=Object.keys(g.E).sort((Y,K)=>g.E[K]-g.E[Y])[0],b=M!=null?`rgb(${t.emo[M][1].join(",")})`:"#555",w=Math.max(7,Math.min(60,Math.max(...g.pts.map(Y=>Math.abs(Y[0]-g.cx)))+6)),I=Math.max(7,Math.min(45,Math.max(...g.pts.map(Y=>Math.abs(Y[1]-g.cy)))+6)),F=[];for(let Y=0;Y<72;Y++){let K=Y/72*Math.PI*2,G=Math.max(1,Math.min(a-1,g.cx+Math.cos(K)*w)),L=Math.max(1,Math.min(l-1,g.cy+Math.sin(K)*I));F.push(new W(Rt(G),Ft(G,L),Gt(L)))}let k=new ai(F,!0),D=Ee(new Ge({color:new _e(b),roughness:.8,opacity:1}),10),U=Ee(new Ge({color:16777215,roughness:.9,opacity:.9}),9),Z=Math.max(14,Math.round(k.getLength()/7));for(let Y=0;Y<Z;Y++){let K=Y/Z,G=(Y+.55)/Z,L=new ae(Xe(k,3.6,3.4,12,K,G),U);L.renderOrder=23,L.userData.cl=g.i,vs.add(L);let nt=new ae(Xe(k,2.2,3.6,12,K,G),D);nt.renderOrder=24,nt.userData.cl=g.i,vs.add(nt)}let V=bn(String(g.i),"wl",g.cx,Math.max(2,g.cy-I),4,7,-13,-13);V.el.style.background=b,V.el.style.color="#fff",V.el.style.borderColor="#fff",V.cl=g.i,Er.push(V)})}function cd(o){vs.children.forEach(c=>{let g=c.userData.cl===o;c.material=c.material,c.visible=!0,c.material.opacity=g?1:.35}),Er.forEach(c=>{c.el.style.opacity=c.cl===o?"1":"0.45"})}let Oo=(o,c,g)=>{let M=o.filter((w,I)=>I%2===0||I===o.length-1).map(w=>new W(Rt(w[0]),Ft(w[0],w[1])+2+c*.4,Gt(w[1])));if(M.length<2)return null;M.length===2&&M.splice(1,0,M[0].clone().lerp(M[1],.5));let b=new ai(M);return{c:b,g:Xe(b,g*2.4,g>2.5?1.6:g>1.5?1.8:1.6)}};function ch(){for(;Mi.children.length;){let o=Mi.children.pop();o.geometry.dispose(),o.material!==Ta&&o.material!==Aa&&o.material!==lh&&o.material.dispose()}}let hd=0;function ud(o){let c=window.gsmNav;if(!c)return;let g=hd;hd=o,!(c.busy()||o===g)&&(!g&&o?c.push("walk",()=>$i(),{h:i}):o?o>g?c.push("walkstep",()=>Ms(g-1),{h:i,f:g}):c.dropWhile(M=>M.k==="walkstep"&&M.x&&M.x.h===i&&M.x.f>=o):c.dropLast(M=>M.k==="walk"&&M.x&&M.x.h===i))}let im=o=>{let c=String(o).slice((t.np||"N").length);return t.notes.find(g=>String(g.k)===c)||null};function hh(o,c){let g=o.names[c],M=o.st.length-1,b={i:c,n:M,k:o.k,goal:c===M,x:o.st[c]?o.st[c][0]:null,y:o.st[c]?o.st[c][1]:null,name:typeof g=="string"?g:g.k,ks:[],E:{},cl:!1};if(typeof g!="string"){let w=g.cl?g.cl.ids:g.n?g.all||[g.k]:[];b.cl=!!g.cl,b.nt=[],w.forEach(I=>{let F=im(I);F&&(b.ks.push(+F.k),b.nt.push({id:(t.np||"N")+F.k,t:String(F.t||""),e:F.e,emo:F.e!=null&&t.emo[F.e]?t.emo[F.e][0].toLowerCase():null,rgb:F.e!=null&&t.emo[F.e]?"rgb("+t.emo[F.e][1].join(",")+")":null}),F.e!=null&&(b.E[F.e]=(b.E[F.e]||0)+1))})}return b}let Qs=document.createElement("div");Qs.className="wnp",d.appendChild(Qs);let uh=o=>String(o??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");function sm(o){Qs.innerHTML='<div class="wnph">THE NOTES HERE</div>'+o.ks.map(c=>{let g=t.notes.find(M=>String(M.k)===String(c));return g?'<div class="wnr"><b>'+uh((t.np||"N")+g.k)+"</b>"+(g.e!=null?' <span class="wne" style="background:rgb('+t.emo[g.e][1].join(",")+')"></span>'+t.emo[g.e][0].toLowerCase():"")+" \xB7 "+uh(String(g.t||"").replace(/\s+/g," "))+"</div>":""}).join("")}function dd(o,c,g,M){let b=Jt.querySelector(".wk"),w=o.names,I=F=>typeof F=="string"?F:F.k;if(w.forEach((F,k)=>{if(k){let U=document.createElement("i");U.textContent="\u203A",b.appendChild(U)}let D=document.createElement("span");D.textContent=I(F),D.className=g?"dn":k===c?"at":k===c-1?"fr":k<c?"dn":"",D.title=k?"Go to stop "+k:"The start",D.onclick=U=>{U.stopPropagation(),Ms(k)},b.appendChild(D)}),t.onAhead){let F=document.createElement("i");F.textContent="\u203A",b.appendChild(F);let k=document.createElement("span");k.textContent="LOOKING AHEAD",k.className=g?M&&M.names&&M.names.length>1?"dn":"at":"",k.title="What the landscape may be disposed to do, if this pathway is followed to the end",k.onclick=D=>{D.stopPropagation(),wr(0)},b.appendChild(k),g&&M&&M.names&&M.names.length>1&&M.names.forEach((D,U)=>{let Z=document.createElement("i");Z.textContent="\u203A",b.appendChild(Z);let V=document.createElement("span");V.textContent=D,V.className=U===M.step?"at":U<M.step?"dn":"",V.onclick=Y=>{Y.stopPropagation(),wr(U)},b.appendChild(V)})}}function Ms(o){let c=tn;if(!c)return;let g=c.st.length;o=Math.max(0,Math.min(g-1,o)),c.i=o,c.ah=null,ud(o+1),ch();let M=c.w.ri,b=c.idx[Math.max(0,o-1)],w=c.idx[o];if(o&&b>0){let V=Oo(c.w.rp.slice(0,b+1),M,.9);V&&Mi.add(new ae(V.g,Ee(new Ge({color:c.k==="B"?"#666666":Oe[c.k]||"#111",roughness:.8}),7)))}let I=o?Oo(c.w.rp.slice(b,Math.max(b+2,w+1)),M,2.1):null;if(I){Mi.add(new ae(I.g,Ta)),Mi.add(new ae(I.g.clone(),lh));let V=Oo(c.w.rp.slice(b,Math.max(b+2,w+1)),M,3.6);V&&Mi.add(new ae(V.g,Aa));let Y=I.c.getLength(),K=Math.max(0,1-13/Y);Mi.add(new ae(Xe(I.c,11,1.9,16,K,1,!0),Ta)),Mi.add(new ae(Xe(I.c,14.5,1.8,16,Math.max(0,K-1.5/Y),1,!0),Aa))}Mi.children.forEach(V=>{V.renderOrder=V.material===Ta?22:V.material===Aa?21:V.material===lh?19:20});let F=c.names,k=F[o],D=F[Math.max(0,o-1)];wa({at:c.st[o],title:(o?[D,k]:[k]).map(V=>typeof V=="string"?"":V.k).join(" ")}),c.ncl&&cd(k&&k.cl?k.cl.i:-1);let U=hh(c,o),Z=null;if(t.onStop)try{Z=t.onStop(U)}catch{Z=null}else if(t.onWalk)try{t.onWalk(o,g-1)}catch{}fd(c,o,U,Z),Jt.scrollTop=0,Ss.disabled=o<=0,bs.textContent=o>=g-1?t.onAhead?"Look ahead \u203A":"Done":"Next \u203A",gd(o),fh(),Ue=!0}function fd(o,c,g,M){let b=o.st.length,w=o.names[c];if(xd(!1),dd(o,c,!1),Jt.querySelector(".ta").textContent="PATHWAY "+o.k+(c?" \xB7 STOP "+c+" OF "+(b-1)+" \xB7 "+(g.goal?"THE GOAL":String(g.name).toUpperCase()):" \xB7 START \xB7 THE LANDSCAPE AS IT IS NOW"),M)Jt.querySelector(".tx").innerHTML=M.story||"",Jt.querySelector(".wbk").innerHTML=(M.blocks||[]).map(I=>'<div class="wb1"><span class="wbl">'+uh(I.lab)+"</span> "+I.html+"</div>").join("");else{let I=typeof w=="string"?null:w.n;Jt.querySelector(".tx").textContent=w==="GOAL"?t.goalText||"The goal.":I?String(I.t||"").slice(0,220):""}Qs.classList.remove("on"),Es.classList.toggle("off",!g.ks.length||!!(M&&M.said)),Es.textContent="The notes here",sm(g)}function wr(o){let c=tn;if(!c||!t.onAhead)return;let g=null;try{g=t.onAhead(o)}catch{g=null}if(!g){$i();return}c.ah=g,ch(),wa(null),c.ncl&&cd(-1);let M=Oo(c.w.rp,c.w.ri,1.2);if(M){let b=new ae(M.g,Ee(new Ge({color:c.k==="B"?"#666666":Oe[c.k]||"#111",roughness:.8}),7));b.renderOrder=20,Mi.add(b)}pd(c,g),Jt.scrollTop=0,Ss.disabled=!1,bs.textContent=g.max&&g.step<g.max?"Next \u203A":"Done",gd(c.st.length+(g.step||0)),fh(),Ue=!0}function pd(o,c){xd(!0),dd(o,-1,!0,c),Jt.querySelector(".ta").textContent="PATHWAY "+o.k+" \xB7 LOOKING AHEAD, IF THIS PATHWAY IS FOLLOWED TO THE END"+(c.label?" \xB7 "+c.label:c.max?" \xB7 STEP "+c.step+" OF "+c.max:""),Jt.querySelector(".tx").innerHTML=c.story||"",Jt.querySelector(".wbk").innerHTML=c.side||"",Qs.classList.remove("on"),Es.classList.add("off")}function rm(o){if(!t.card)return;Jt.style.removeProperty("height"),Jt.style.removeProperty("overflow-y");let c=0,g=()=>{c=Math.max(c,Jt.offsetHeight)};for(let b=0;b<o.st.length;b++){let w=hh(o,b),I=null;if(t.onStop)try{I=t.onStop(w)}catch{I=null}fd(o,b,w,I),g()}for(let b=0;b<(o.na||0);b++){let w=null;try{w=t.onAhead(b,"text")}catch{w=null}w&&(pd(o,w),g())}let M=Math.max(160,Math.round(window.innerHeight*.45));c=Math.min(M,c||M),o.capH=c,Jt.style.setProperty("height",c+"px","important"),Jt.style.setProperty("overflow-y","auto","important")}function am(){Jt.style.removeProperty("height"),Jt.style.removeProperty("overflow-y")}let dh=new W;function fh(){let o=tn;if(!o)return;if(d.classList.contains("capdock")){Jt.style.top="",(d.classList.contains("fs")||d.classList.contains("cfs"))&&Math.abs(Jt.offsetHeight+16-(d._capH||0))>2&&_n();return}let c=B.domElement.clientWidth,g=B.domElement.clientHeight,M=parseFloat(B.domElement.style.marginLeft)||0,b=o.idx[Math.max(0,o.i-1)],w=o.idx[o.i],I=[];for(let L=b;L<=w;L+=Math.max(1,Math.floor((w-b)/12)))I.push(o.w.rp[L]);I.push(o.w.rp[w]);let F=I.map(L=>(dh.set(Rt(L[0]),Ft(L[0],L[1])+2,Gt(L[1])).project(j),[M+(dh.x*.5+.5)*c,(-dh.y*.5+.5)*g])),k=Jt.offsetWidth,D=Jt.offsetHeight,U=d.clientWidth,Z=d.clientHeight,V=18,Y=[[M+12,44],[M+12,Z-D-12],[U-k-12,Z-D-12],[U-k-12,44]],K=Y[0],G=1e9;Y.forEach(([L,nt])=>{let ut=F.filter(([mt,lt])=>mt>L-V&&mt<L+k+V&&lt>nt-V&&lt<nt+D+V).length;ut<G&&(G=ut,K=[L,nt])}),Jt.style.left=Math.max(M+4,K[0])+"px",Jt.style.right="auto",Jt.style.top=Math.max(4,K[1])+"px"}let Tr=null;function om(){!t.card||Tr||(Tr={fs:!d.classList.contains("fs"),leg:!Fn.classList.contains("shut"),z:_t.enableZoom,p:_t.enablePan},Tr.fs&&(nh(),d.classList.add("fs"),document.documentElement.style.overflow="hidden"),d.classList.add("console"),Fn.classList.add("shut"),Ui.textContent="Legend",_t.enableZoom=!1,_t.enablePan=!1,hi=!1,_n())}function lm(){if(!Tr)return;let o=Tr;Tr=null,d.classList.remove("console"),_t.enableZoom=o.z,_t.enablePan=o.p,Qs.classList.remove("on"),o.leg&&(Fn.classList.remove("shut"),Ui.textContent="Hide legend"),o.fs&&(d.classList.remove("fs"),document.documentElement.style.overflow="",Xn.textContent="Full screen"),hi=!1,_n()}function md(o){un&&js(),o=o||Sa||"A";let c=ld(o);if(!c)return;if(t.onWalkStart)try{t.onWalkStart(o,c.names.map((b,w)=>w?hh(c,w):null))}catch{}let g=ld(o)||c;tn=g,d.classList.add("walking"),Qt=null,qt(),om(),Object.keys($e).forEach(b=>{let w=$e[b];w.mat.opacity=b===g.k?.22:.06,w.edge&&(w.edge.material.opacity=b===g.k?.15:.05),w.shell&&(w.shell.opacity=.05),(w.nums||[]).forEach(I=>{I.hid=!0}),w.badges.forEach(I=>{I.el.style.opacity=.2})}),g.ncl&&nm(g);let M=0;if(t.onAhead)try{let b=t.onAhead(0,!0);M=b?b.names&&b.names.length?b.names.length:1:0}catch{M=0}g.na=M,en.min=0,en.max=String(g.st.length-1+M),rm(g),_n(),Ms(0)}_t.addEventListener("end",()=>{tn&&fh()});function $i(){if(tn){for(Fo(!1),tn=null,ud(0),ch();vs.children.length;)vs.children.pop().geometry.dispose();if(Er.forEach(o=>{o.hid=!0,o.el.style.display="none"}),Er=[],wa(null),d.classList.remove("walking"),Jt.style.display="none",am(),Jt.innerHTML="",Jt.style.top="",Jt.style.right="",th(),gh(),t.onWalk)try{t.onWalk(null)}catch{}lm(),Ue=!0}}let Ra=document.createElement("div");Ra.className="walkbar";let Ca=document.createElement("button"),Ss=document.createElement("button"),bs=document.createElement("button"),Ar=document.createElement("button"),Es=document.createElement("button");Ca.className="bt wpl",Ss.className="bt",Ar.className="bt wend",bs.className="bt wnx",Es.className="bt wnts",Ss.textContent="\u2039 Back",bs.textContent="Next \u203A",Ar.textContent="\u2715",Ar.title="End the walk (Esc)",Ar.setAttribute("aria-label","End the walk"),Es.textContent="The notes here",[Ss,bs,Ar,Es].forEach(o=>{o.type="button",Ra.appendChild(o)}),Ca.type="button";let en=document.createElement("input");en.type="range",en.className="wsld",en.step="1",en.min="0",en.max="2",en.value="0",en.setAttribute("aria-label","Move along the pathway"),Ra.insertBefore(en,Ss);let ph=0,mh=!1;function gd(o){mh=!0,en.value=String(o);let c=(o-+en.min)/Math.max(1,+en.max-+en.min);en.style.setProperty("--p",(100*c).toFixed(1)+"%"),mh=!1}function cm(){ph=0;let o=tn;if(!o)return;let c=+en.value,g=o.st.length;if(c<=g-1)(o.ah||o.i!==c)&&Ms(c);else{let M=c-g;(!o.ah||o.ah.step!==M)&&wr(M)}}en.addEventListener("input",o=>{o.stopPropagation(),!mh&&(en.style.setProperty("--p",(100*(+en.value-+en.min)/Math.max(1,+en.max-+en.min)).toFixed(1)+"%"),ph||(ph=requestAnimationFrame(cm)))}),["pointerdown","click","keydown"].forEach(o=>en.addEventListener(o,c=>c.stopPropagation()));function xd(o){(Ra.parentNode!==Jt||!Jt.querySelector(":scope > .wrow"))&&(Jt.innerHTML='<div class="wk"></div><div class="ta"></div><div class="wrow"><div class="tx"></div><div class="wbk"></div></div>',Jt.appendChild(Ra)),Jt.querySelector(".wk").innerHTML="",Jt.querySelector(".ta").textContent="",Jt.querySelector(".tx").innerHTML="",Jt.querySelector(".wbk").innerHTML="",Jt.querySelectorAll(".tx, .wbk").forEach(c=>c.classList.toggle("wah",o))}let ws=!1,Pa=null,tr=document.createElement("div");tr.className="wplb",tr.innerHTML="<i></i>";function _d(o){let c=tr.firstChild;if(c.style.transition="none",c.style.width="0%",!o){tr.style.display="none";return}tr.parentNode!==Jt&&Jt.appendChild(tr),tr.style.display="block",c.offsetWidth,c.style.transition="width "+o+"ms linear",c.style.width="100%"}function Fo(o){ws=!!o,clearTimeout(Pa),Pa=null,_d(0),Ca.textContent=ws?"\u275A\u275A Pause":"\u25B6 Play",Ca.title=ws?"Pause the walk":"Play the walk on its own",d.classList.toggle("wplaying",ws)}function hm(){if(clearTimeout(Pa),Pa=null,!ws||!tn)return;let o=tn;if(o.ah&&!(o.ah.max&&o.ah.step<o.ah.max)){Fo(!1);return}let c=Jt.querySelector(".tx"),g=c?c.textContent.length:300,M=Math.min(14e3,5e3+g*12);_d(M),Pa=setTimeout(()=>{ws&&tn===o&&bs.onclick({stopPropagation(){}})},M)}Ca.onclick=o=>{o.stopPropagation(),tn&&(Fo(!ws),ws&&hm())},Fo(!1),Ss.onclick=o=>{o.stopPropagation();let c=tn;c&&(c.ah?c.ah.max&&c.ah.step>c.ah.min?wr(c.ah.step-1):Ms(c.st.length-1):Ms(c.i-1))},bs.onclick=o=>{o.stopPropagation();let c=tn;c&&(c.ah?c.ah.max&&c.ah.step<c.ah.max?wr(c.ah.step+1):$i():c.i>=c.st.length-1?t.onAhead?wr(0):$i():Ms(c.i+1))},Ar.onclick=o=>{o.stopPropagation(),$i()},Es.onclick=o=>{o.stopPropagation();let c=Qs.classList.toggle("on");Es.textContent=c?"Hide the notes":"The notes here"};let Ia=document.createElement("div");Ia.className="wad",Ia.innerHTML='<span class="wadt">See the dynamics of change in action</span>',d.appendChild(Ia);let er=document.createElement("button");er.type="button",er.className="bt wgo",er.style.position="static",er.textContent="Walk through it and look ahead",Ia.appendChild(er);function gh(){let o=Sa||"A",c=$e[o]&&$e[o].stops&&$e[o].stops.length>=3;Ia.style.display=t.card&&c?"":"none",er.title="Pathway "+o+", stop by stop, then what the landscape may be disposed to do if it is followed to the end"}er.onclick=o=>{o.stopPropagation(),tn?$i():md()},document.addEventListener("keydown",o=>{!tn||!i.isConnected||o.target!==en&&(o.key==="ArrowRight"?(o.preventDefault(),bs.onclick(o)):o.key==="ArrowLeft"?(o.preventDefault(),Ss.onclick(o)):o.key==="Escape"&&$i())}),gh(),Cn.onclick=o=>{o.stopPropagation(),oh()},Sr.onclick=o=>{o.stopPropagation(),js()},d.addEventListener("pointerdown",o=>{un&&!(o.target.closest&&o.target.closest(".bt,.grfs"))&&rd()}),Lo.onclick=()=>{un&&js(),hi=!1,Ks()},Xn.onclick=()=>{let o=!d.classList.contains("fs");o&&nh(),hi=!1,d.classList.toggle("fs",o),t.onFs&&t.onFs(o,d),Xn.textContent=o?"Close full screen":"Full screen",document.documentElement.style.overflow=o?"hidden":"",_n()};let yd=o=>{if(o.key!=="Escape")return;un?js():d.classList.contains("fs")&&Xn.onclick();let c=d.classList.contains("fs");Xn.textContent==="Close full screen"!==c&&(Xn.textContent=c?"Close full screen":"Full screen",c||(document.documentElement.style.overflow=""),hi=!1,_n())};document.addEventListener("keydown",yd);let Ue=!0,Rr=!0,vd=0,xh=!1;function _n(){let o=d.classList.contains("fs"),c=o?window.innerWidth:d.clientWidth;if(!c)return;let g=t.card&&i.closest(".gtfs-on"),M=(o||g)&&d.classList.contains("capdock"),b=o?window.innerHeight:Math.round(g?Math.max(M?520:420,window.innerHeight*(M?1:.78)-(M?72:0)):Math.max(c<480&&!t.card?240:300,Math.min(t.card?520:620,c*(t.card?.62:.56))));d.classList.toggle("cfs",!!g),g&&nh(),R.style.display=x.style.display=g?"none":"";let w=(o||g)&&!Fn.classList.contains("shut")?Math.min(340,Math.round(c*.86)):0,I=Math.max(200,c-w);typeof Jt<"u"&&(Jt.style.right=M?"12px":Jt.style.right);let F=M&&typeof Jt<"u"?Jt.offsetHeight+16:0,k=Math.max(240,b-F-(F&&B.domElement.offsetTop||0));d._capH=F,d.style.height=o?"":b+"px",B.setSize(I,k),B.domElement.style.marginLeft=w+"px",y.style.left=w+"px",T.style.left=w+6+"px",typeof Jt<"u"&&(Jt.style.left=w+12+"px"),typeof Oi<"u"&&(Oi.style.left=w+I/2+"px",Oi.style.bottom=F?F+14+"px":"");let D=d.querySelector(".fslay");D&&(D.style.left=w+12+"px",D.style.maxWidth=Math.max(220,I*.62)+"px"),j.aspect=I/k,j.fov=30,j.updateProjectionMatrix(),vd=c,typeof Ks=="function"&&!hi&&Ks(),Ue=!0}let Bo=window.ResizeObserver?new ResizeObserver(_n):null;Bo&&Bo.observe(d),window.addEventListener("resize",_n);let hi=!1;_t.addEventListener("start",()=>{hi=!0}),_t.addEventListener("change",()=>{Ue=!0,Qt||(Wt.style.display="none")});let ko=new W,Fi=new W,_h=new W;function Md(){let o=B.domElement.clientWidth,c=B.domElement.clientHeight,g=[],M=[],b=new W(0,1,0).applyQuaternion(j.quaternion);qi.forEach(D=>{if(!D.head||D.hid||D.off||(Fi.copy(D.head).project(j),Fi.z>1))return;_h.copy(D.head).addScaledVector(b,2.8).project(j);let U=1.5*Math.max(3,Math.hypot((_h.x-Fi.x)*.5*o,(_h.y-Fi.y)*.5*c));M.push({o:D,x:(Fi.x*.5+.5)*o,y:(-Fi.y*.5+.5)*c,r:U})});let w=[];Ut.forEach(D=>{Fi.copy(D).project(j),Fi.z<=1&&w.push([(Fi.x*.5+.5)*o,(-Fi.y*.5+.5)*c])});let I=(D,U,Z,V,Y)=>{if(D.el.textContent==="GOAL")return 0;let K=0;for(let G of w)G[0]>U-3&&G[0]<U+V+3&&G[1]>Z-3&&G[1]<Z+Y+3&&(K+=30);return K},F=(D,U,Z,V)=>{let Y=0;for(let K of g)D<K[0]+K[2]&&D+Z>K[0]&&U<K[1]+K[3]&&U+V>K[1]&&(Y+=Math.min(D+Z,K[0]+K[2])-Math.max(D,K[0])+1);return Y},k=(D,U,Z,V,Y)=>{let K=0;if(!D.isN)return 0;for(let G of M){if(G.o===D)continue;let L=Math.max(U,Math.min(G.x,U+V)),nt=Math.max(Z,Math.min(G.y,Z+Y));(L-G.x)**2+(nt-G.y)**2<(G.r+1)**2&&(K+=40+G.r)}return K};qi.map(D=>(ko.copy(D.v).project(j),D.sx=(ko.x*.5+.5)*o,D.sy=(-ko.y*.5+.5)*c,{o:D,x:D.sx+(D.rt&&o<560?-(D.el.offsetWidth||0)-6:D.ax)-(D.cen?(D.el.offsetWidth||0)/2:0),y:D.sy+D.ay,off:ko.z>1})).sort((D,U)=>U.o.pri-D.o.pri||D.o.sy-U.o.sy).forEach(D=>{let U=D.o,Z=/\bside\b/.test(U.el.className);if(U.hid||D.off||!Z&&(D.x<-24||D.x>o+24||D.y<-24||D.y>c+24)){U.el.style.display="none",U.ld&&(U.ld.style.display="none");return}U.el.style.display="";let V=U.el.offsetWidth||30,Y=U.el.offsetHeight||16,K=D.x,G=D.y;if(!/\bside\b/.test(U.el.className)&&(F(K,G,V,Y)||k(U,K,G,V,Y)||I(U,K,G,V,Y))){let lt=U.sx,kt=U.sy,Et=4,zt=[];[0,1,2,3].forEach(ve=>{let Yt=ve*(Y+2);zt.push([D.x,D.y-Yt-0],[lt+Et+Yt,kt-Y/2],[lt-Et-V-Yt,kt-Y/2],[lt-V/2,kt-Et-Y-Yt],[lt-V/2,kt+Et+Yt],[lt+Et+Yt*.7,kt-Et-Y-Yt*.7],[lt-Et-V-Yt*.7,kt-Et-Y-Yt*.7],[lt+Et+Yt*.7,kt+Et+Yt*.7],[lt-Et-V-Yt*.7,kt+Et+Yt*.7])});let re=null,we=1e9;for(let ve=0;ve<zt.length;ve++){let[Yt,Pe]=zt[ve];if(Yt<2||Yt+V>o-2||Pe<2||Pe+Y>c-2)continue;let Ie=F(Yt,Pe,V,Y)*20+k(U,Yt,Pe,V,Y)*20+I(U,Yt,Pe,V,Y)*20+ve;if(Ie<we&&(we=Ie,re=zt[ve]),Ie===ve)break}re&&(K=re[0],G=re[1])}if(U.isN){let lt=j.position.distanceTo(U.v),kt=j.position.distanceTo(_t.target),Et=Math.max(0,Math.min(1,(lt-kt*.95)/(kt*.4))),zt=(1-.35*Et).toFixed(2);U.el.style.filter=zt==="1.00"?"":"opacity("+zt+")"}K=Math.max(2,Math.min(o-V-2,K)),Z&&(G=Math.max(2,Math.min(c-Y-2-0,G))),Z&&o<560?g.push([K-8,G-6,V+16,Y+12]):g.push([K,G,V,Y]),U.el.style.transform=`translate(${K.toFixed(1)}px,${G.toFixed(1)}px)`;let L=Math.max(K,Math.min(U.sx,K+V)),nt=Math.max(G,Math.min(U.sy,G+Y)),ut=Math.hypot(L-U.sx,nt-U.sy);if(Math.hypot(K-D.x,G-D.y)>3&&ut>7&&!Z){U.ld||(U.ld=document.createElement("div"),U.ld.className="ldr",y.insertBefore(U.ld,y.firstChild));let lt=3.5,kt=ut-lt;U.ld.style.display="block",U.ld.style.width=kt.toFixed(1)+"px";let Et=Math.atan2(nt-U.sy,L-U.sx);U.ld.style.transform=`translate(${(U.sx+Math.cos(Et)*lt).toFixed(1)}px,${(U.sy+Math.sin(Et)*lt).toFixed(1)}px) rotate(${Et.toFixed(3)}rad)`,U.ld.style.opacity=U.el.style.opacity||""}else U.ld&&(U.ld.style.display="none")})}let Ts=null,Cr=null,nr=null,yh={};t.notes.forEach(o=>{yh[o.k]=o.e});let ir=[];function Sd(){if(Rr){if(!i.isConnected){bd();return}un?em(performance.now()):_t.update(),Cr&&Ed(performance.now()),nr&&pm(performance.now()),ir.fade&&ir.fade(performance.now()),!!(t.card&&i.closest(".gtfs-on"))!==xh&&(Ue=!0);{let o=Jt.style.display==="block"||d.classList.contains("walking");if(o!==d.classList.contains("capdock")&&(d.classList.toggle("capdock",o),Jt.style.top=Jt.style.right="",_n(),o&&_n(),Ue=!0),o&&(d.classList.contains("fs")||d.classList.contains("cfs"))&&Math.abs(Jt.offsetHeight+16-(d._capH||0))>2&&(_n(),Ue=!0),o){let c=Jt.querySelector(".wk .at"),g=Jt.querySelector(".wk");c&&g&&g._at!==c&&(g._at=c,g.scrollLeft=Math.max(0,c.offsetLeft-g.clientWidth/2))}}Ue&&d.clientWidth&&(Ht.forEach(o=>o.rim&&o.rim.quaternion.copy(j.quaternion)),(d.clientWidth!==vd||!!(t.card&&i.closest(".gtfs-on"))!==xh)&&!d.classList.contains("fs")&&(xh=!!(t.card&&i.closest(".gtfs-on")),_n()),Tt(),Md(),Ue=!1),Ea&&Yp(),requestAnimationFrame(Sd)}}function bd(){if(Rr){Rr=!1,Bo&&Bo.disconnect(),window.removeEventListener("resize",_n),document.removeEventListener("keydown",yd),document.removeEventListener("click",rn,!0),B.dispose();try{B.forceContextLoss()}catch{}}}_n(),Ks(),Sd(),Nt();let As=null;function um(o){if(As&&(et.remove(As),As.material.alphaMap.dispose(),As.material.dispose(),As=null),Ue=!0,o==null||o<0||o>=ue)return;let c=document.createElement("canvas");c.width=H.w,c.height=H.h;let g=c.getContext("2d"),M=g.createImageData(H.w,H.h);for(let I=0;I<H.h;I++)for(let F=0;F<H.w;F++){let k=(I*H.w+F)*(ue+3),D=be(.2,.5,H.a[k+o])*be(.1,.4,H.a[k+ue])+(o===hn?H.a[k+ue+2]:0),U=(I*H.w+F)*4;M.data[U]=M.data[U+1]=M.data[U+2]=Math.round(255*(1-Math.min(1,D))),M.data[U+3]=255}g.putImageData(M,0,0);let b=new ri(c),w=new Nn({color:855309,transparent:!0,opacity:.62,alphaMap:b,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});As=new ae(It,w),As.renderOrder=1,et.add(As)}let zo=(o,c,g)=>{let M=Math.max(0,Math.min(Ot-1.001,c/a*(Ot-1))),b=Math.max(0,Math.min(At-1.001,g/l*(At-1))),w=M|0,I=b|0,F=M-w,k=b-I,D=(U,Z)=>o[Z*Ot+U];return D(w,I)*(1-F)*(1-k)+D(w+1,I)*F*(1-k)+D(w,I+1)*(1-F)*k+D(w+1,I+1)*F*k};function Ed(o){let c=Cr;if(!c)return;let g=c.dur?id(Math.min(1,(o-c.t0)/c.dur)):1,M=g-c.f;c.f=g;for(let b=0;b<Ot*At;b++)Fe.setY(b,c.old[b]+(he[b]-c.old[b])*g);Fe.needsUpdate=!0,It.computeVertexNormals(),c.ops.forEach(b=>b(M)),Ue=!0,g>=1&&(Cr=null,It.computeBoundingSphere(),It.computeBoundingBox(),c.walls.forEach(b=>{b.geometry.dispose(),b.geometry=_a(b.userData.wall)}),c.done())}function dm(o){if(ir.splice(0).forEach(Y=>{et.remove(Y),Y.material.alphaMap.dispose(),Y.material.dispose()}),!o)return;let c=240,g=Math.max(2,Math.round(c*l/a)),M=new Float32Array(c*g);for(let Y=0;Y<g;Y++)for(let K=0;K<c;K++)M[Y*c+K]=o(K/(c-1)*a,Y/(g-1)*l);let b=new Float32Array(M.length);for(let Y=0;Y<g;Y++)for(let K=0;K<c;K++){let G=0,L=0;for(let nt=-2;nt<=2;nt++)for(let ut=-2;ut<=2;ut++){let mt=K+ut,lt=Y+nt;mt>=0&&lt>=0&&mt<c&&lt<g&&(G+=M[lt*c+mt],L++)}b[Y*c+K]=G/L}let w=!1,I=Y=>{let K=document.createElement("canvas");K.width=c,K.height=g;let G=K.getContext("2d"),L=G.createImageData(c,g);for(let nt=0;nt<b.length;nt++){let ut=Math.round(255*Math.max(0,Math.min(1,Y(b[nt]))));L.data[4*nt]=L.data[4*nt+1]=L.data[4*nt+2]=ut,L.data[4*nt+3]=255,b[nt]>.5&&(w=!0)}return G.putImageData(L,0,0),new ri(K)},F=I(Y=>1-be(.3,.55,Y)),k=I(Y=>1-Math.min(1,Math.abs(Y-.45)/.07));if(!w){F.dispose(),k.dispose();return}let D=(Y,K,G)=>new Nn({color:Y,transparent:!0,opacity:0,alphaMap:K,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-G,polygonOffsetUnits:-G*2}),U=new ae(It,D(855309,F,3)),Z=new ae(It,D(16777215,k,4));U.renderOrder=2,Z.renderOrder=3,et.add(U),et.add(Z),ir.push(U,Z);let V=performance.now();ir.fade=Y=>{let K=(Y-V)/1e3,G=K<.35?K/.35:K<2.2?1:Math.max(0,1-(K-2.2)/1.2);U.material.opacity=.5*G,Z.material.opacity=.95*G,Ue=!0,G<=0&&K>1&&(ir.fade=null,ir.splice(0).forEach(L=>{et.remove(L),L.material.alphaMap.dispose(),L.material.dispose()}))}}function fm(o,c,g){Cr&&(Cr.dur=0,Ed(performance.now()));let M=he,b=he,w=H.a;he=o.hGrid,o.EF&&o.EF.a.length===H.a.length&&(H.a=o.EF.a);let I=(L,nt)=>zo(he,L+a/2,nt+l/2)-zo(b,L+a/2,nt+l/2),F=new Set,k=new Be,D=[],U=[];et.traverse(L=>{if(!(L.isMesh||L.isLine||L.isPoints)||L.userData.fix||L.geometry===It)return;if(L.userData.wall){U.push(L);return}if(L.isInstancedMesh){let lt=[];for(let kt=0;kt<L.count;kt++)L.getMatrixAt(kt,k),lt.push(I(k.elements[12],k.elements[14]));D.push(kt=>{for(let Et=0;Et<L.count;Et++)L.getMatrixAt(Et,k),k.elements[13]+=lt[Et]*kt,L.setMatrixAt(Et,k);L.instanceMatrix.needsUpdate=!0});return}let nt=L.position;if(L.geometry&&L.geometry.attributes.position&&nt.lengthSq()<1e-9&&L.parent&&L.parent.position.lengthSq()<1e-9){if(F.has(L.geometry))return;F.add(L.geometry);let lt=L.geometry.attributes.position,kt=new Float32Array(lt.count),Et=!1;for(let zt=0;zt<lt.count;zt++)kt[zt]=I(lt.getX(zt),lt.getZ(zt)),Math.abs(kt[zt])>1e-4&&(Et=!0);Et&&D.push(zt=>{for(let re=0;re<lt.count;re++)lt.setY(re,lt.getY(re)+kt[re]*zt);lt.needsUpdate=!0,L.geometry.computeBoundingSphere()});return}let mt=I(nt.x,nt.z);Math.abs(mt)>1e-4&&D.push(lt=>{nt.y+=mt*lt})}),qi.forEach(L=>{if(L.el.classList.contains("side"))return;let nt=I(L.v.x,L.v.z);Math.abs(nt)>1e-4&&D.push(ut=>{L.v.y+=nt*ut})});let Z=[];(c.notes||[]).forEach(L=>{L.e!=null&&yh[L.k]!==L.e&&Z.push(L),yh[L.k]=L.e}),Cr={t0:performance.now(),dur:700,f:0,old:M,ops:D,walls:U,done:()=>dm(g||!Z.length?null:(L,nt)=>{let ut=ue+3,mt=(Math.round(nt/l*(H.h-1))*H.w+Math.round(L/a*(H.w-1)))*ut,lt=0;if(w!==H.a)for(let kt=0;kt<ue;kt++)lt=Math.max(lt,Math.abs(H.a[mt+kt]-w[mt+kt]));return Math.min(1,Math.abs(zo(he,L,nt)-zo(b,L,nt))/1.5+lt*4)})},Ue=!0;let V={},Y=[];(o.tiles||[]).concat(nr?nr.list.slice(nr.i):[]).forEach(L=>{V[L.k]||(V[L.k]=1,Y.push(L))});let K=Z.length?Z:c.notes.filter(L=>L.e!=null),G=L=>{let nt=1e9;return K.forEach(ut=>{nt=Math.min(nt,Math.hypot(ut.x-L.x,ut.y-L.y))}),nt};Y.forEach(L=>{L.d=G(L)}),Y.sort((L,nt)=>L.d-nt.d),nr=Y.length?{G:o,list:Y,i:0,up:0}:null}function pm(o){let c=nr;if(!c)return;let g=performance.now(),M=Math.min(400,Math.max(14,c.last?(o-c.last)*.6:14));for(c.last=o;c.i<c.list.length&&performance.now()-g<M;){try{c.G.paintTiles([c.list[c.i]])}catch{}c.i++}let b=c.i>=c.list.length;(b||o-c.up>140)&&(c.up=o,Je.needsUpdate=!0,Qe.normalMap&&(Qe.normalMap.needsUpdate=!0),Qe.userData.mt&&(Qe.userData.mt.needsUpdate=!0),Ue=!0),b&&(nr=null)}function mm(o){return p||!Rr||!o?Promise.resolve(!1):new Promise(c=>{setTimeout(()=>{if(!Rr)return c(!1);let M=null;if(!Ts){let b=w=>{if(!w)return null;let I=document.createElement("canvas");return I.width=w.width,I.height=w.height,I.getContext("2d").drawImage(w,0,0),I};Ts={tcv:b(Je.image),ncv:Qe.normalMap?b(Qe.normalMap.image):null,mcv:Qe.userData.mt?b(Qe.userData.mt.image):null},Je.image=Ts.tcv,Ts.ncv&&(Qe.normalMap.image=Ts.ncv),Ts.mcv&&(Qe.userData.mt.image=Ts.mcv)}try{M=Kc(document.createElement("div"),Object.assign({},o,{dataView:t.dataView,__ground:1,__into:Ts,__prev:{hGrid:he,EF:H},__hneu:ft}))}catch{M=null}if(!M||!M.hGrid||M.hGrid.length!==he.length)return c(!1);fm(M,o,o.__quick),c(!0)},30)})}function gm(o){_r.forEach(c=>{let g=!o||c.q===o;c.st.visible=c.hd.visible=g,c.sp&&(c.sp.visible=g),c.lo.off=!g,c.lo.el.style.opacity=g?"":"0",c.lo.el.style.pointerEvents=g?"":"none"}),Ue=!0}let Pr=null,La=null;function xm(o){if(o&&o.print&&La==null?(La=Fn.classList.contains("shut")?1:0,Fn.classList.add("shut"),hi=!0,_n()):!o&&La!=null&&(La||Fn.classList.remove("shut"),La=null,_n()),Dt.forEach(I=>{I.visible=!(o&&o.print)}),gs.visible=!(o&&o.bg),!o){Pr&&(et.background=Pr,Pr=null),Me=!1,Ks(),hi=!1;return}hi=!0,Me=!!o.bg,Pr=Pr||et.background,et.background=o.bg?new _e(o.bg):Pr;let c=(o.az||0)*Math.PI/180,g=(o.el||41.3)*Math.PI/180,M=new W(Math.sin(c)*Math.cos(g),Math.sin(g),Math.cos(c)*Math.cos(g)),b=Math.tan(j.fov*Math.PI/360),w=(I,F)=>{j.position.copy(I).addScaledVector(M,F),_t.target.copy(I),j.lookAt(I),j.updateMatrixWorld()};if(o.at){let I=o.at[0],F=o.at[1];w(new W(Rt(I),Ft(I,F),Gt(F)),Math.max(_t.minDistance,(o.span||190)/2/(b*j.aspect)))}else{let I=new W(0,(pe+_s)/2,0),F=440,k=o.bg?[]:Uo.slice();if(o.bg)for(let D=0;D<=12;D++)[[D/12*a,0],[D/12*a,l/2],[D/12*a,l],[0,D/12*l],[a,D/12*l]].forEach(U=>k.push(new W(Rt(U[0]),Ft(U[0],U[1])+(U[1]?0:10),Gt(U[1]))));for(let D=1;D<16;D++)for(let U=1;U<12;U++){let Z=D/16*a,V=U/12*l;k.push(new W(Rt(Z),Ft(Z,V),Gt(V)))}for(let D=0;D<8;D++){w(I,F);let U=9,Z=-9,V=9,Y=-9;k.forEach(L=>{let nt=L.clone().project(j);U=Math.min(U,nt.x),Z=Math.max(Z,nt.x),V=Math.min(V,nt.y),Y=Math.max(Y,nt.y)});let K=new W(0,1,0).applyQuaternion(j.quaternion),G=new W(1,0,0).applyQuaternion(j.quaternion);I.add(K.multiplyScalar((V+Y)/2*b*F)).add(G.multiplyScalar((U+Z)/2*b*F*j.aspect)),F*=Math.max(Z-U,(Y-V)/(o.band||1))/2/.96}w(I,F)}_t.update(),Ue=!0}function _m(){let o=t.notes.map(w=>[w.x,w.y,1]).concat([[t.GOAL.x,t.GOAL.y,Math.max(4,t.notes.length/5)]]),c=null,g=46*Math.PI/180,M=Math.tan(g),b=Math.max(1,_s-Le);for(let w=0;w<360;w+=15){if(Math.abs(Math.sin(w*Math.PI/180))>.51)continue;let I=w*Math.PI/180,F=Math.sin(I),k=Math.cos(I),D=0,U=0,Z=0,V=0;o.forEach(K=>{U+=K[2];let G=Ft(K[0],K[1])+5;for(let L=4;L<420;L+=4){let nt=K[0]+F*L,ut=K[1]+k*L;if(nt<0||ut<0||nt>a||ut>l)break;if(Ft(nt,ut)>G+L*M)return}D+=K[2]});for(let K=-1;K<=1;K+=.05){let G=a/2+k*K*a/2,L=l/2-F*K*l/2;for(;G>=0&&L>=0&&G<=a&&L<=l;G+=F*3,L+=k*3);Z+=Ft(Math.max(0,Math.min(a,G)),Math.max(0,Math.min(l,L)))-Le,V++}let Y=D/U-.75*Z/V/b-.4*Math.abs(F)-4e-4*Math.min(w,360-w);(!c||Y>c.sc)&&(c={sc:Y,az:w,seen:D/U})}return c}function ym(){if(p)return[];let o=4,c=j.position.x+a/2,g=j.position.z+l/2,M=j.position.y,b=(G,L)=>{let nt=Math.max(0,Math.min(H.w-1,Math.round(G/a*(H.w-1)))),ut=Math.max(0,Math.min(H.h-1,Math.round(L/l*(H.h-1)))),mt=(ut*H.w+nt)*(ue+3);return{p:lt=>H.a[mt+lt],st:H.a[mt+ue],gap:H.a[mt+ue+1],rb:H.a[mt+ue+2]}},w=(G,L)=>Math.hypot(Ft(G+2,L)-Ft(G-2,L),Ft(G,L+2)-Ft(G,L-2))/4,I=(G,L)=>{let nt=0,ut=0;for(let mt=-1;mt<=1;mt++)for(let lt=-1;lt<=1;lt++)nt+=Ft(G+mt*5,L+lt*5),ut++;return nt/ut},F=(G,L)=>{let nt=Ft(G,L)+1.2,ut=c-G,mt=g-L,lt=Math.hypot(ut,mt),kt=ut/lt,Et=mt/lt,zt=(M-nt)/lt;if((Ft(G+kt*3,L+Et*3)-Ft(G,L))/3>zt*.8)return 0;for(let re=3;re<lt;re+=3){let we=G+kt*re,ve=L+Et*re;if(we<0||ve<0||we>a||ve>l)return 1;if(Ft(we,ve)>nt+re*zt)return 0}return 1},k=(G,L,nt,ut)=>{let mt=0,lt=0;for(let kt=-2;kt<=2;kt++)for(let Et=-2;Et<=2;Et++){let zt=G+kt*nt/2,re=L+Et*nt/2;if(zt<0||re<0||zt>a||re>l){lt++;continue}mt+=ut(zt,re),lt++}return mt/lt},D=Math.max(1,_s-Le),U=[],Z=[[t.GOAL.x,t.GOAL.y,34],[t.START.x,t.START.y,20]],V=(G,L,nt)=>{let ut=null;for(let mt=14;mt<=l-12;mt+=o)for(let lt=14;lt<=a-14;lt+=o){if(Z.some(zt=>Math.hypot(zt[0]-lt,zt[1]-mt)<zt[2]))continue;let kt=L(lt,mt);if(!(kt>nt))continue;let Et=kt*(.3+.7*be(8,40,Math.min(lt,mt,a-lt,l-mt)));ut&&Et<=ut.v||F(lt,mt)&&k(lt,mt,8,F)>.6&&(ut={v:Et,x:lt,y:mt})}ut&&(U.push({k:G,at:[ut.x,ut.y],v:ut.v}),Z.push([ut.x,ut.y,24]))},Y=G=>sn.indexOf(G),K=(G,L,nt)=>{let ut=Y(G);return ut<0?()=>0:(mt,lt)=>k(mt,lt,9,(kt,Et)=>{let zt=b(kt,Et);return zt.p(ut)>.6&&zt.st>.35?1:0})>=.55?(L?(_s-I(mt,lt))/D:(I(mt,lt)-Le)/D)+.2:0};V("rock",(G,L)=>k(G,L,6,(nt,ut)=>b(nt,ut).gap>.5?1:0),.3),hn>=0&&V("ridge",(G,L)=>{let nt=k(G,L,6,(ut,mt)=>b(ut,mt).rb>.6?1:0);return nt>=.6?nt+(I(G,L)-Le)/D*.2:0},.5),hn>=0&&!U.some(G=>G.k==="ridge")&&V("ridge",K(1,0),.2),V("hole",K(4,1),.2),V("raised",K(0,0),.2);{let G=K(2,1),L=K(3,1);V("hollow",(nt,ut)=>Math.max(G(nt,ut),L(nt,ut)),.2)}return V("canyon",(G,L)=>{let nt=I(G,L),ut=0;for(let mt=0;mt<8;mt++){let lt=mt*Math.PI/8,kt=Math.cos(lt),Et=Math.sin(lt),zt=Yt=>{let Pe=-1e9;for(let Ie=8;Ie<=24;Ie+=4){let oe=G+kt*Ie*Yt,me=L+Et*Ie*Yt;if(oe<0||me<0||oe>a||me>l)break;Pe=Math.max(Pe,Ft(oe,me))}return Pe-nt},re=Math.min(zt(1),zt(-1));if(re<5)continue;let we=0,ve=0;for(let Yt of[-28,-21,-14,-7,7,14,21,28]){let Pe=G-Et*Yt,Ie=L+kt*Yt,oe=Pe<0||Ie<0||Pe>a||Ie>l?12:Ft(Pe,Ie)-nt;we=Math.max(we,oe),ve=Math.max(ve,-oe)}ut=Math.max(ut,re-we*1.2-Math.max(0,ve-16)*.8)}return ut},7),V("scree",(G,L)=>k(G,L,8,(nt,ut)=>{let mt=b(nt,ut),lt=w(nt,ut);return mt.st<.22&&mt.gap<.1&&mt.rb<.1&&lt>.55?1:0}),.5),V("hinter",(G,L)=>{let nt=k(G,L,14,(ut,mt)=>b(ut,mt).st<.04&&ct(ut,mt)>z&&w(ut,mt)<.5?1:0);return nt>=.7?nt+Math.min(1,ct(G,L)/80)*.5:0},.6),U.forEach(G=>{let L=/hole|hollow|canyon/.test(G.k),nt=(ut,mt,lt)=>Math.max(mt,Math.min(lt,ut));G.el=L?46:36,G.aim=[nt(G.at[0],48,a-48),nt(G.at[1],L?40:44,l-(L?44:50))]}),U}function vm(o){return j.updateMatrixWorld(),o.map(c=>{let g=new W(Rt(c[0]),Ft(c[0],c[1])+(c[2]||0),Gt(c[1])).project(j);return[(g.x+1)/2,(1-g.y)/2]})}return{emo:um,cluster:En,loops:fn,hoses:kp,_pose:xm,_best:_m,_marks:ym,_see:vm,_spots(){return{n:t.notes.map(o=>[o.x,o.y,o.e]),start:[t.START.x,t.START.y],goal:[t.GOAL.x,t.GOAL.y]}},hoseCount(){return Mr},focusQ:gm,tour:oh,touring(){return!!un},paused(){return!!un&&un.paused!=null},hl(o){Qt||(Ht.forEach((c,g)=>c.el.classList.toggle("on",g===o)),ot.length&&it(o))},setWay(o){o!==Sa&&(Sa=o,tn&&$i(),th(),gh())},walk(o){md(o)},walking(){return tn?{k:tn.k,i:tn.i,n:tn.st.length-1,names:tn.names.map(o=>typeof o=="string"?o:o.k)}:null},walkStep(o){Ms(o)},walkEnd(){$i()},hoverWay(o){Yi(o)},_isFs(){return d.classList.contains("fs")},_fsClose(){d.classList.contains("fs")&&Xn.onclick()},_fsOpen(){d.classList.contains("fs")||Xn.click()},repaint:mm,snap(){return Tt(),B.domElement.toDataURL("image/jpeg",.85)},height(){return d.offsetHeight},dispose:bd}}var Zu=new Map;function Bp(i){if(!i||i.elev!==void 0)return Promise.resolve();let t=[i.X0,i.Y0,i.k].map(e=>(+e).toFixed(7)).join("|");return Zu.has(t)||Zu.set(t,zv(i)),Ju.has(t)||Ju.set(t,kv(i)),Promise.all([Zu.get(t).then(e=>{i.elev=e},()=>{i.elev=null}),Ju.get(t).then(e=>{i.ref=e},()=>{i.ref=null})])}var Ju=new Map;function kv(i){let s=Math.round(1082.3529411764705),r=340/i.k,a=Math.max(1,Math.min(18,Math.round(Math.log2(1600*1.3/r)))),l,h,u,f,p=()=>{let x=2**a;l=Math.floor(i.X0*x/256),h=Math.floor((i.X0+r)*x/256),u=Math.floor(i.Y0*x/256),f=Math.floor((i.Y0+230/i.k)*x/256)};for(p();(h-l+1)*(f-u+1)>64&&a>1;)a--,p();let m=2**a,d=1600/(r*m),y=s/(230/i.k*m),T="https://server.arcgisonline.com/ArcGIS/rest/services/Reference/",_=x=>new Promise(R=>{let O=document.createElement("canvas");O.width=1600,O.height=s;let C=O.getContext("2d"),z=(h-l+1)*(f-u+1),N=0,v=!1,A=()=>{!v&&--z<=0&&(v=!0,R(N?O:null))};setTimeout(()=>{v||(v=!0,R(N?O:null))},12e3);for(let Q=l;Q<=h;Q++)for(let X=u;X<=f;X++){let $=new Image;$.crossOrigin="anonymous",$.onload=()=>{try{C.drawImage($,(Q*256-i.X0*m)*d,(X*256-i.Y0*m)*y,256*d+1,256*y+1),N++}catch{}A()},$.onerror=A,$.src=T+x+"/MapServer/tile/"+a+"/"+X+"/"+Q}});return Promise.all([_("World_Transportation"),_("World_Boundaries_and_Places")]).then(([x,R])=>{if(!x&&!R)return null;let O=document.createElement("canvas");O.width=1600,O.height=s;let C=O.getContext("2d");return[x,R].forEach(z=>{z&&C.drawImage(z,0,0)}),O})}function zv(i){let n=340/i.k,s=Math.max(1,Math.min(15,Math.round(Math.log2(640/n)))),r,a,l,h,u=()=>{let _=2**s;r=Math.floor(i.X0*_/256),a=Math.floor((i.X0+n)*_/256),l=Math.floor(i.Y0*_/256),h=Math.floor((i.Y0+230/i.k)*_/256)};for(u();(a-r+1)*(h-l+1)>36&&s>1;)s--,u();let f=2**s,p=(a-r+1)*256,m=(h-l+1)*256,d=document.createElement("canvas");d.width=p,d.height=m;let y=d.getContext("2d",{willReadFrequently:!0}),T=(a-r+1)*(h-l+1);return new Promise(_=>{let x=T,R=0,O=!1,C=()=>{if(O)return;if(O=!0,R<T)return _(null);let z;try{z=y.getImageData(0,0,p,m).data}catch{return _(null)}let N=new Float32Array(p*m);for(let $=0,tt=0;$<N.length;$++,tt+=4)N[$]=z[tt]*256+z[tt+1]+z[tt+2]/256-32768;let v=($,tt)=>{let ct=Math.max(0,Math.min(p-1.001,(i.X0+$/i.k)*f-r*256)),q=Math.max(0,Math.min(m-1.001,(i.Y0+tt/i.k)*f-l*256)),ht=ct|0,ft=q|0,at=ct-ht,St=q-ft,dt=(vt,Mt)=>N[Mt*p+vt];return dt(ht,ft)*(1-at)*(1-St)+dt(ht+1,ft)*at*(1-St)+dt(ht,ft+1)*(1-at)*St+dt(ht+1,ft+1)*at*St},A=1e9,Q=-1e9;for(let $=0;$<=40;$++)for(let tt=0;tt<=60;tt++){let ct=v(tt/60*340,$/40*230);A=Math.min(A,ct),Q=Math.max(Q,ct)}if(!isFinite(A)||Q-A>9e3)return _(null);let X=($,tt)=>v($,tt)-A;X.lo=A,X.hi=Q,_(X)};setTimeout(C,12e3);for(let z=r;z<=a;z++)for(let N=l;N<=h;N++){let v=new Image;v.crossOrigin="anonymous",v.onload=()=>{try{y.drawImage(v,(z-r)*256,(N-l)*256),R++}catch{}--x===0&&C()},v.onerror=()=>{--x===0&&C()},v.src="https://s3.amazonaws.com/elevation-tiles-prod/terrarium/"+s+"/"+z+"/"+N+".png"}})}var Op=!1,Fp=["setWay","focusQ","cluster","loops","hoses"];function Hv(i,t){if(!t||!t.place||t.__ground)return Kc(i,t);let e=document.createElement("div");i.appendChild(e);let n={},s=null,r=!1,a=l=>{if(r||!s||!!l==!!t.dataView)return;Op=!!l;let h=s._isFs();h&&s._fsClose(),s.dispose(),e.innerHTML="",t.dataView=!!l,Promise.resolve(l?Bp(t.place):null).then(()=>{if(!r){if(s=Kc(e,t),t.__after)try{t.__after(e)}catch{}Fp.forEach(u=>{if(n[u]&&s[u])try{s[u](...n[u])}catch{}}),h&&s._fsOpen()}})};return t.__tog=a,t.dataView=Op,s=Kc(e,t),new Proxy({},{get(l,h){if(h==="dispose")return()=>{r=!0,s&&s.dispose()};if(Fp.includes(h))return(...f)=>(n[h]=f,s[h](...f));let u=s[h];return typeof u=="function"?u.bind(s):u},has(l,h){return h in s}})}window.gsmRelief={mount:Hv,prep:Bp,version:"r4"};})();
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
