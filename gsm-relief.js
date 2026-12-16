(()=>{var $l="187",Vs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ws={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},hf=0,Qh=1,uf=2;var ur=1,Kl=2,ra=3,Xs=0,wn=1,kn=2,dr=0,aa=1,tu=2,eu=3,nu=4,df=5;var fr=100,ff=101,pf=102,mf=103,gf=104,xf=200,_f=201,yf=202,vf=203,iu=204,su=205,Mf=206,Sf=207,bf=208,Ef=209,wf=210,Tf=211,Af=212,Rf=213,Cf=214,dl=0,fl=1,pl=2,Xr=3,ml=4,gl=5,xl=6,_l=7,ru=0,Pf=1,If=2,Hi=0,au=1,ou=2,lu=3,ho=4,cu=5,hu=6,uu=7;var du=300,pr=301,oa=302,jl=303,Ql=304,yl=1e3,Bi=1001,vl=1002,dn=1003,Lf=1004;var uo=1005;var On=1006,tc=1007;var ds=1008;var Xn=1009,fu=1010,pu=1011,la=1012,ec=1013,Ci=1014,_i=1015,Pi=1016,nc=1017,ic=1018,mr=1020,mu=35902,gu=35899,xu=1021,_u=1022,Ii=1023,rs=1026,fs=1027,sc=1028,rc=1029,qs=1030,ac=1031;var oc=1033,fo=33776,po=33777,mo=33778,go=33779,lc=35840,cc=35841,hc=35842,uc=35843,dc=36196,fc=37492,pc=37496,mc=37488,gc=37489,xo=37490,xc=37491,_c=37808,yc=37809,vc=37810,Mc=37811,Sc=37812,bc=37813,Ec=37814,wc=37815,Tc=37816,Ac=37817,Rc=37818,Cc=37819,Pc=37820,Ic=37821,Lc=36492,Nc=36494,Dc=36495,Uc=36283,Fc=36284,_o=36285,Oc=36286;var Va=2300,Ml=2301,hl=2302,Xh=2303,qh=2400,Yh=2401,Zh=2402;var Nf=3200;var Bc=0,Df=1,ps="",sn="srgb",Wa="srgb-linear",Xa="linear",He="srgb";var ul=7680;var Uf=519,Ff=512,Of=513,Bf=514,yu=515,kf=516,zf=517,vu=518,Mu=519,Hf=35044;var Su="300 es",pi=2e3,qr=2001;function Em(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function wm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function qa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gf(){let i=qa("canvas");return i.style.display="block",i}var Pd={},Yr=null;function bu(...i){let t="THREE."+i.shift();Yr?Yr("log",t,...i):console.log(t,...i)}function Vf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function oe(...i){i=Vf(i);let t="THREE."+i.shift();if(Yr)Yr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function de(...i){i=Vf(i);let t="THREE."+i.shift();if(Yr)Yr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ba(...i){let t=i.join(" ");t in Pd||(Pd[t]=!0,oe(...i))}function Wf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Xf={[dl]:dl,[pl]:xl,[ml]:ml,[Xr]:gl,[fl]:fl,[xl]:pl,[_l]:_l,[gl]:Xr},Ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Id=1234567,ka=Math.PI/180,Zr=180/Math.PI;function ca(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]+"-"+Pn[t&255]+Pn[t>>8&255]+"-"+Pn[t>>16&15|64]+Pn[t>>24&255]+"-"+Pn[e&63|128]+Pn[e>>8&255]+"-"+Pn[e>>16&255]+Pn[e>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function be(i,t,e){return Math.max(t,Math.min(e,i))}function Eu(i,t){return(i%t+t)%t}function Tm(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Am(i,t,e){return i!==t?(e-i)/(t-i):0}function za(i,t,e){return(1-e)*i+e*t}function Rm(i,t,e,n){return za(i,t,1-Math.exp(-e*n))}function Cm(i,t=1){return t-Math.abs(Eu(i,t*2)-t)}function Pm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Im(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Lm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Nm(i,t){return i+Math.random()*(t-i)}function Dm(i){return i*(.5-Math.random())}function Um(i){i!==void 0&&(Id=i);let t=Id+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Fm(i){return i*ka}function Om(i){return i*Zr}function Bm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function km(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function wu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function zm(i,t,e,n,s){let r=Math.cos,a=Math.sin,l=r(e/2),h=a(e/2),u=r((t+n)/2),f=a((t+n)/2),p=r((t-n)/2),m=a((t-n)/2),d=r((n-t)/2),y=a((n-t)/2);switch(s){case"XYX":i.set(l*f,h*p,h*m,l*u);break;case"YZY":i.set(h*m,l*f,h*p,l*u);break;case"ZXZ":i.set(h*p,h*m,l*f,l*u);break;case"XZX":i.set(l*f,h*y,h*d,l*u);break;case"YXY":i.set(h*d,l*f,h*y,l*u);break;case"ZYZ":i.set(h*y,h*d,l*f,l*u);break;default:oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Tu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qf(i,t){if(t.constructor===Float32Array)return i;let e=Tu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Yf(i,t){if(t.constructor===Float32Array)return i;let e=Tu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Au={DEG2RAD:ka,RAD2DEG:Zr,generateUUID:ca,clamp:be,euclideanModulo:Eu,mapLinear:Tm,inverseLerp:Am,lerp:za,damp:Rm,pingpong:Cm,smoothstep:Pm,smootherstep:Im,randInt:Lm,randFloat:Nm,randFloatSpread:Dm,seededRandom:Um,degToRad:Fm,radToDeg:Om,isPowerOfTwo:Bm,ceilPowerOfTwo:km,floorPowerOfTwo:wu,setQuaternionFromProperEuler:zm,normalize:Yf,denormalize:qf},Yt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ni=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let h=n[s+0],u=n[s+1],f=n[s+2],p=n[s+3],m=r[a+0],d=r[a+1],y=r[a+2],w=r[a+3];if(p!==w||h!==m||u!==d||f!==y){let _=h*m+u*d+f*y+p*w;_<0&&(m=-m,d=-d,y=-y,w=-w,_=-_);let x=1-l;if(_<.9995){let R=Math.acos(_),L=Math.sin(R);x=Math.sin(x*R)/L,l=Math.sin(l*R)/L,h=h*x+m*l,u=u*x+d*l,f=f*x+y*l,p=p*x+w*l}else{h=h*x+m*l,u=u*x+d*l,f=f*x+y*l,p=p*x+w*l;let R=1/Math.sqrt(h*h+u*u+f*f+p*p);h*=R,u*=R,f*=R,p*=R}}t[e]=h,t[e+1]=u,t[e+2]=f,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],h=n[s+1],u=n[s+2],f=n[s+3],p=r[a],m=r[a+1],d=r[a+2],y=r[a+3];return t[e]=l*y+f*p+h*d-u*m,t[e+1]=h*y+f*m+u*p-l*d,t[e+2]=u*y+f*d+l*m-h*p,t[e+3]=f*y-l*p-h*m-u*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,h=Math.sin,u=l(n/2),f=l(s/2),p=l(r/2),m=h(n/2),d=h(s/2),y=h(r/2);switch(a){case"XYZ":this._x=m*f*p+u*d*y,this._y=u*d*p-m*f*y,this._z=u*f*y+m*d*p,this._w=u*f*p-m*d*y;break;case"YXZ":this._x=m*f*p+u*d*y,this._y=u*d*p-m*f*y,this._z=u*f*y-m*d*p,this._w=u*f*p+m*d*y;break;case"ZXY":this._x=m*f*p-u*d*y,this._y=u*d*p+m*f*y,this._z=u*f*y+m*d*p,this._w=u*f*p-m*d*y;break;case"ZYX":this._x=m*f*p-u*d*y,this._y=u*d*p+m*f*y,this._z=u*f*y-m*d*p,this._w=u*f*p+m*d*y;break;case"YZX":this._x=m*f*p+u*d*y,this._y=u*d*p+m*f*y,this._z=u*f*y-m*d*p,this._w=u*f*p-m*d*y;break;case"XZY":this._x=m*f*p-u*d*y,this._y=u*d*p-m*f*y,this._z=u*f*y+m*d*p,this._w=u*f*p+m*d*y;break;default:oe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],h=e[9],u=e[2],f=e[6],p=e[10],m=n+l+p;if(m>0){let d=.5/Math.sqrt(m+1);this._w=.25/d,this._x=(f-h)*d,this._y=(r-u)*d,this._z=(a-s)*d}else if(n>l&&n>p){let d=2*Math.sqrt(1+n-l-p);this._w=(f-h)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+u)/d}else if(l>p){let d=2*Math.sqrt(1+l-n-p);this._w=(r-u)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(h+f)/d}else{let d=2*Math.sqrt(1+p-n-l);this._w=(a-s)/d,this._x=(r+u)/d,this._y=(h+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(be(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,h=e._y,u=e._z,f=e._w;return this._x=n*f+a*l+s*u-r*h,this._y=s*f+a*h+r*l-n*u,this._z=r*f+a*u+n*h-s*l,this._w=a*f-n*l-s*h-r*u,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let h=1-e;if(l<.9995){let u=Math.acos(l),f=Math.sin(u);h=Math.sin(h*u)/f,e=Math.sin(e*u)/f,this._x=this._x*h+n*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+a*e,this._onChangeCallback()}else this._x=this._x*h+n*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ld.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ld.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,h=t.w,u=2*(a*s-l*n),f=2*(l*e-r*s),p=2*(r*n-a*e);return this.x=e+h*u+a*p-l*f,this.y=n+h*f+l*u-r*p,this.z=s+h*p+r*f-a*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,h=e.z;return this.x=s*h-r*l,this.y=r*a-n*h,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Mh.copy(this).projectOnVector(t),this.sub(Mh)}reflect(t){return this.sub(Mh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Mh=new V,Ld=new ni,xe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,l,h,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,h,u)}set(t,e,n,s,r,a,l,h,u){let f=this.elements;return f[0]=t,f[1]=s,f[2]=l,f[3]=e,f[4]=r,f[5]=h,f[6]=n,f[7]=a,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],h=n[6],u=n[1],f=n[4],p=n[7],m=n[2],d=n[5],y=n[8],w=s[0],_=s[3],x=s[6],R=s[1],L=s[4],C=s[7],U=s[2],I=s[5],v=s[8];return r[0]=a*w+l*R+h*U,r[3]=a*_+l*L+h*I,r[6]=a*x+l*C+h*v,r[1]=u*w+f*R+p*U,r[4]=u*_+f*L+p*I,r[7]=u*x+f*C+p*v,r[2]=m*w+d*R+y*U,r[5]=m*_+d*L+y*I,r[8]=m*x+d*C+y*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],h=t[6],u=t[7],f=t[8];return e*a*f-e*l*u-n*r*f+n*l*h+s*r*u-s*a*h}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],h=t[6],u=t[7],f=t[8],p=f*a-l*u,m=l*h-f*r,d=u*r-a*h,y=e*p+n*m+s*d;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/y;return t[0]=p*w,t[1]=(s*u-f*n)*w,t[2]=(l*n-s*a)*w,t[3]=m*w,t[4]=(f*e-s*h)*w,t[5]=(s*r-l*e)*w,t[6]=d*w,t[7]=(n*h-u*e)*w,t[8]=(a*e-n*r)*w,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let h=Math.cos(r),u=Math.sin(r);return this.set(n*h,n*u,-n*(h*a+u*l)+a+t,-s*u,s*h,-s*(-u*a+h*l)+l+e,0,0,1),this}scale(t,e){return Ba("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sh.makeScale(t,e)),this}rotate(t){return Ba("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sh.makeRotation(-t)),this}translate(t,e){return Ba("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Sh=new xe,Nd=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dd=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hm(){let i={enabled:!0,workingColorSpace:Wa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===He&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===He&&(s.r=Wr(s.r),s.g=Wr(s.g),s.b=Wr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ps?Xa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Wa]:{primaries:t,whitePoint:n,transfer:Xa,toXYZ:Nd,fromXYZ:Dd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:t,whitePoint:n,transfer:He,toXYZ:Nd,fromXYZ:Dd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),i}var Pe=Hm();function ss(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Wr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Pr,Sl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Pr===void 0&&(Pr=qa("canvas")),Pr.width=t.width,Pr.height=t.height;let s=Pr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Pr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ss(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ss(e[n]/255)*255):e[n]=ss(e[n]);return{data:e,width:t.width,height:t.height}}else return oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Gm=0,Jr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=ca(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(bh(s[a].image)):r.push(bh(s[a]))}else r=bh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function bh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Sl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(oe("Texture: Unable to serialize Texture."),{})}var Vm=0,Eh=new V,Bn=class i extends Ai{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Bi,s=Bi,r=On,a=ds,l=Ii,h=Xn,u=i.DEFAULT_ANISOTROPY,f=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=ca(),this.name="",this.source=new Jr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=h,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Eh).x}get height(){return this.source.getSize(Eh).y}get depth(){return this.source.getSize(Eh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){oe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){oe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==du)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yl:t.x=t.x-Math.floor(t.x);break;case Bi:t.x=t.x<0?0:1;break;case vl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yl:t.y=t.y-Math.floor(t.y);break;case Bi:t.y=t.y<0?0:1;break;case vl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=du;Bn.DEFAULT_ANISOTROPY=1;var en=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,h=t.elements,u=h[0],f=h[4],p=h[8],m=h[1],d=h[5],y=h[9],w=h[2],_=h[6],x=h[10];if(Math.abs(f-m)<.01&&Math.abs(p-w)<.01&&Math.abs(y-_)<.01){if(Math.abs(f+m)<.1&&Math.abs(p+w)<.1&&Math.abs(y+_)<.1&&Math.abs(u+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let L=(u+1)/2,C=(d+1)/2,U=(x+1)/2,I=(f+m)/4,v=(p+w)/4,A=(y+_)/4;return L>C&&L>U?L<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(L),s=I/n,r=v/n):C>U?C<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),n=I/s,r=A/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=v/r,s=A/r),this.set(n,s,r,e),this}let R=Math.sqrt((_-y)*(_-y)+(p-w)*(p-w)+(m-f)*(m-f));return Math.abs(R)<.001&&(R=1),this.x=(_-y)/R,this.y=(p-w)/R,this.z=(m-f)/R,this.w=Math.acos((u+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this.w=be(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this.w=be(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bl=class extends Ai{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new en(0,0,t,e),this.scissorTest=!1,this.viewport=new en(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Bn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:On,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Jr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ii=class extends bl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ya=class extends Bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var El=class extends Bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Fe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,l,h,u,f,p,m,d,y,w,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,h,u,f,p,m,d,y,w,_)}set(t,e,n,s,r,a,l,h,u,f,p,m,d,y,w,_){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=l,x[13]=h,x[2]=u,x[6]=f,x[10]=p,x[14]=m,x[3]=d,x[7]=y,x[11]=w,x[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ir.setFromMatrixColumn(t,0).length(),r=1/Ir.setFromMatrixColumn(t,1).length(),a=1/Ir.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),h=Math.cos(s),u=Math.sin(s),f=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let m=a*f,d=a*p,y=l*f,w=l*p;e[0]=h*f,e[4]=-h*p,e[8]=u,e[1]=d+y*u,e[5]=m-w*u,e[9]=-l*h,e[2]=w-m*u,e[6]=y+d*u,e[10]=a*h}else if(t.order==="YXZ"){let m=h*f,d=h*p,y=u*f,w=u*p;e[0]=m+w*l,e[4]=y*l-d,e[8]=a*u,e[1]=a*p,e[5]=a*f,e[9]=-l,e[2]=d*l-y,e[6]=w+m*l,e[10]=a*h}else if(t.order==="ZXY"){let m=h*f,d=h*p,y=u*f,w=u*p;e[0]=m-w*l,e[4]=-a*p,e[8]=y+d*l,e[1]=d+y*l,e[5]=a*f,e[9]=w-m*l,e[2]=-a*u,e[6]=l,e[10]=a*h}else if(t.order==="ZYX"){let m=a*f,d=a*p,y=l*f,w=l*p;e[0]=h*f,e[4]=y*u-d,e[8]=m*u+w,e[1]=h*p,e[5]=w*u+m,e[9]=d*u-y,e[2]=-u,e[6]=l*h,e[10]=a*h}else if(t.order==="YZX"){let m=a*h,d=a*u,y=l*h,w=l*u;e[0]=h*f,e[4]=w-m*p,e[8]=y*p+d,e[1]=p,e[5]=a*f,e[9]=-l*f,e[2]=-u*f,e[6]=d*p+y,e[10]=m-w*p}else if(t.order==="XZY"){let m=a*h,d=a*u,y=l*h,w=l*u;e[0]=h*f,e[4]=-p,e[8]=u*f,e[1]=m*p+w,e[5]=a*f,e[9]=d*p-y,e[2]=y*p-d,e[6]=l*f,e[10]=w*p+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wm,t,Xm)}lookAt(t,e,n){let s=this.elements;return jn.subVectors(t,e),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),Is.crossVectors(n,jn),Is.lengthSq()===0&&(Math.abs(n.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),Is.crossVectors(n,jn)),Is.normalize(),Ho.crossVectors(jn,Is),s[0]=Is.x,s[4]=Ho.x,s[8]=jn.x,s[1]=Is.y,s[5]=Ho.y,s[9]=jn.y,s[2]=Is.z,s[6]=Ho.z,s[10]=jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],h=n[8],u=n[12],f=n[1],p=n[5],m=n[9],d=n[13],y=n[2],w=n[6],_=n[10],x=n[14],R=n[3],L=n[7],C=n[11],U=n[15],I=s[0],v=s[4],A=s[8],$=s[12],G=s[1],Z=s[5],K=s[9],lt=s[13],W=s[2],ot=s[6],ht=s[10],rt=s[14],Mt=s[3],ct=s[7],_t=s[11],vt=s[15];return r[0]=a*I+l*G+h*W+u*Mt,r[4]=a*v+l*Z+h*ot+u*ct,r[8]=a*A+l*K+h*ht+u*_t,r[12]=a*$+l*lt+h*rt+u*vt,r[1]=f*I+p*G+m*W+d*Mt,r[5]=f*v+p*Z+m*ot+d*ct,r[9]=f*A+p*K+m*ht+d*_t,r[13]=f*$+p*lt+m*rt+d*vt,r[2]=y*I+w*G+_*W+x*Mt,r[6]=y*v+w*Z+_*ot+x*ct,r[10]=y*A+w*K+_*ht+x*_t,r[14]=y*$+w*lt+_*rt+x*vt,r[3]=R*I+L*G+C*W+U*Mt,r[7]=R*v+L*Z+C*ot+U*ct,r[11]=R*A+L*K+C*ht+U*_t,r[15]=R*$+L*lt+C*rt+U*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],h=t[9],u=t[13],f=t[2],p=t[6],m=t[10],d=t[14],y=t[3],w=t[7],_=t[11],x=t[15],R=h*d-u*m,L=l*d-u*p,C=l*m-h*p,U=a*d-u*f,I=a*m-h*f,v=a*p-l*f;return e*(w*R-_*L+x*C)-n*(y*R-_*U+x*I)+s*(y*L-w*U+x*v)-r*(y*C-w*I+_*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],h=t[2],u=t[6],f=t[10];return e*(a*f-l*u)-n*(r*f-l*h)+s*(r*u-a*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],h=t[6],u=t[7],f=t[8],p=t[9],m=t[10],d=t[11],y=t[12],w=t[13],_=t[14],x=t[15],R=e*l-n*a,L=e*h-s*a,C=e*u-r*a,U=n*h-s*l,I=n*u-r*l,v=s*u-r*h,A=f*w-p*y,$=f*_-m*y,G=f*x-d*y,Z=p*_-m*w,K=p*x-d*w,lt=m*x-d*_,W=R*lt-L*K+C*Z+U*G-I*$+v*A;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ot=1/W;return t[0]=(l*lt-h*K+u*Z)*ot,t[1]=(s*K-n*lt-r*Z)*ot,t[2]=(w*v-_*I+x*U)*ot,t[3]=(m*I-p*v-d*U)*ot,t[4]=(h*G-a*lt-u*$)*ot,t[5]=(e*lt-s*G+r*$)*ot,t[6]=(_*C-y*v-x*L)*ot,t[7]=(f*v-m*C+d*L)*ot,t[8]=(a*K-l*G+u*A)*ot,t[9]=(n*G-e*K-r*A)*ot,t[10]=(y*I-w*C+x*R)*ot,t[11]=(p*C-f*I-d*R)*ot,t[12]=(l*$-a*Z-h*A)*ot,t[13]=(e*Z-n*$+s*A)*ot,t[14]=(w*L-y*U-_*R)*ot,t[15]=(f*U-p*L+m*R)*ot,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,h=t.z,u=r*a,f=r*l;return this.set(u*a+n,u*l-s*h,u*h+s*l,0,u*l+s*h,f*l+n,f*h-s*a,0,u*h-s*l,f*h+s*a,r*h*h+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,h=e._w,u=r+r,f=a+a,p=l+l,m=r*u,d=r*f,y=r*p,w=a*f,_=a*p,x=l*p,R=h*u,L=h*f,C=h*p,U=n.x,I=n.y,v=n.z;return s[0]=(1-(w+x))*U,s[1]=(d+C)*U,s[2]=(y-L)*U,s[3]=0,s[4]=(d-C)*I,s[5]=(1-(m+x))*I,s[6]=(_+R)*I,s[7]=0,s[8]=(y+L)*v,s[9]=(_-R)*v,s[10]=(1-(m+w))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ir.set(s[0],s[1],s[2]).length(),l=Ir.set(s[4],s[5],s[6]).length(),h=Ir.set(s[8],s[9],s[10]).length();r<0&&(a=-a),bi.copy(this);let u=1/a,f=1/l,p=1/h;return bi.elements[0]*=u,bi.elements[1]*=u,bi.elements[2]*=u,bi.elements[4]*=f,bi.elements[5]*=f,bi.elements[6]*=f,bi.elements[8]*=p,bi.elements[9]*=p,bi.elements[10]*=p,e.setFromRotationMatrix(bi),n.x=a,n.y=l,n.z=h,this}makePerspective(t,e,n,s,r,a,l=pi,h=!1){let u=this.elements,f=2*r/(e-t),p=2*r/(n-s),m=(e+t)/(e-t),d=(n+s)/(n-s),y,w;if(h)y=r/(a-r),w=a*r/(a-r);else if(l===pi)y=-(a+r)/(a-r),w=-2*a*r/(a-r);else if(l===qr)y=-a/(a-r),w=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=f,u[4]=0,u[8]=m,u[12]=0,u[1]=0,u[5]=p,u[9]=d,u[13]=0,u[2]=0,u[6]=0,u[10]=y,u[14]=w,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=pi,h=!1){let u=this.elements,f=2/(e-t),p=2/(n-s),m=-(e+t)/(e-t),d=-(n+s)/(n-s),y,w;if(h)y=1/(a-r),w=a/(a-r);else if(l===pi)y=-2/(a-r),w=-(a+r)/(a-r);else if(l===qr)y=-1/(a-r),w=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=f,u[4]=0,u[8]=0,u[12]=m,u[1]=0,u[5]=p,u[9]=0,u[13]=d,u[2]=0,u[6]=0,u[10]=y,u[14]=w,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ir=new V,bi=new Fe,Wm=new V(0,0,0),Xm=new V(1,1,1),Is=new V,Ho=new V,jn=new V,Ud=new Fe,Fd=new ni,as=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],h=s[1],u=s[5],f=s[9],p=s[2],m=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,u),this._z=0);break;case"YXZ":this._x=Math.asin(-be(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(h,u)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(be(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-be(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(m,d),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(be(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,u),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ud.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ud,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fd.setFromEuler(this),this.setFromQuaternion(Fd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};as.DEFAULT_ORDER="XYZ";var $r=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},qm=0,Od=new V,Lr=new ni,Qi=new Fe,Go=new V,Ia=new V,Ym=new V,Zm=new ni,Bd=new V(1,0,0),kd=new V(0,1,0),zd=new V(0,0,1),Hd={type:"added"},Jm={type:"removed"},Nr={type:"childadded",child:null},wh={type:"childremoved",child:null},xn=class i extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=ca(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new as,n=new ni,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new xe}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Lr.setFromAxisAngle(t,e),this.quaternion.multiply(Lr),this}rotateOnWorldAxis(t,e){return Lr.setFromAxisAngle(t,e),this.quaternion.premultiply(Lr),this}rotateX(t){return this.rotateOnAxis(Bd,t)}rotateY(t){return this.rotateOnAxis(kd,t)}rotateZ(t){return this.rotateOnAxis(zd,t)}translateOnAxis(t,e){return Od.copy(t).applyQuaternion(this.quaternion),this.position.add(Od.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bd,t)}translateY(t){return this.translateOnAxis(kd,t)}translateZ(t){return this.translateOnAxis(zd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Go.copy(t):Go.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(Ia,Go,this.up):Qi.lookAt(Go,Ia,this.up),this.quaternion.setFromRotationMatrix(Qi),s&&(Qi.extractRotation(s.matrixWorld),Lr.setFromRotationMatrix(Qi),this.quaternion.premultiply(Lr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(de("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hd),Nr.child=t,this.dispatchEvent(Nr),Nr.child=null):de("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jm),wh.child=t,this.dispatchEvent(wh),wh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hd),Nr.child=t,this.dispatchEvent(Nr),Nr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,t,Ym),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,Zm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,h){return l[h.uuid]===void 0&&(l[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let h=l.shapes;if(Array.isArray(h))for(let u=0,f=h.length;u<f;u++){let p=h[u];r(t.shapes,p)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let h=0,u=this.material.length;h<u;h++)l.push(r(t.materials,this.material[h]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let h=this.animations[l];s.animations.push(r(t.animations,h))}}if(e){let l=a(t.geometries),h=a(t.materials),u=a(t.textures),f=a(t.images),p=a(t.shapes),m=a(t.skeletons),d=a(t.animations),y=a(t.nodes);l.length>0&&(n.geometries=l),h.length>0&&(n.materials=h),u.length>0&&(n.textures=u),f.length>0&&(n.images=f),p.length>0&&(n.shapes=p),m.length>0&&(n.skeletons=m),d.length>0&&(n.animations=d),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(l){let h=[];for(let u in l){let f=l[u];delete f.metadata,h.push(f)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};xn.DEFAULT_UP=new V(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=class extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},$m={type:"move"},Kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,h=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){a=!0;for(let w of t.hand.values()){let _=e.getJointPose(w,n),x=this._getHandJoint(u,w);_!==null&&(x.matrix.fromArray(_.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=_.radius),x.visible=_!==null}let f=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],m=f.position.distanceTo(p.position),d=.02,y=.005;u.inputState.pinching&&m>d+y?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&m<=d-y&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent($m)))}return l!==null&&(l.visible=s!==null),h!==null&&(h.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ei;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Zf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ls={h:0,s:0,l:0},Vo={h:0,s:0,l:0};function Th(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var _e=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Pe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Pe.workingColorSpace){if(t=Eu(t,1),e=be(e,0,1),n=be(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Th(a,r,t+1/3),this.g=Th(a,r,t),this.b=Th(a,r,t-1/3)}return Pe.colorSpaceToWorking(this,s),this}setStyle(t,e=sn){function n(r){r!==void 0&&parseFloat(r)<1&&oe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:oe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);oe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){let n=Zf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):oe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}copyLinearToSRGB(t){return this.r=Wr(t.r),this.g=Wr(t.g),this.b=Wr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return Pe.workingToColorSpace(In.copy(this),t),Math.round(be(In.r*255,0,255))*65536+Math.round(be(In.g*255,0,255))*256+Math.round(be(In.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Pe.workingColorSpace){Pe.workingToColorSpace(In.copy(this),e);let n=In.r,s=In.g,r=In.b,a=Math.max(n,s,r),l=Math.min(n,s,r),h,u,f=(l+a)/2;if(l===a)h=0,u=0;else{let p=a-l;switch(u=f<=.5?p/(a+l):p/(2-a-l),a){case n:h=(s-r)/p+(s<r?6:0);break;case s:h=(r-n)/p+2;break;case r:h=(n-s)/p+4;break}h/=6}return t.h=h,t.s=u,t.l=f,t}getRGB(t,e=Pe.workingColorSpace){return Pe.workingToColorSpace(In.copy(this),e),t.r=In.r,t.g=In.g,t.b=In.b,t}getStyle(t=sn){Pe.workingToColorSpace(In.copy(this),t);let e=In.r,n=In.g,s=In.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ls),this.setHSL(Ls.h+t,Ls.s+e,Ls.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ls),t.getHSL(Vo);let n=za(Ls.h,Vo.h,e),s=za(Ls.s,Vo.s,e),r=za(Ls.l,Vo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new _e;_e.NAMES=Zf;var jr=class extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new as,this.environmentIntensity=1,this.environmentRotation=new as,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ei=new V,ts=new V,Ah=new V,es=new V,Dr=new V,Ur=new V,Gd=new V,Rh=new V,Ch=new V,Ph=new V,Ih=new en,Lh=new en,Nh=new en,Fs=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ei.subVectors(t,e),s.cross(Ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ei.subVectors(s,e),ts.subVectors(n,e),Ah.subVectors(t,e);let a=Ei.dot(Ei),l=Ei.dot(ts),h=Ei.dot(Ah),u=ts.dot(ts),f=ts.dot(Ah),p=a*u-l*l;if(p===0)return r.set(0,0,0),null;let m=1/p,d=(u*h-l*f)*m,y=(a*f-l*h)*m;return r.set(1-d-y,y,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,es)===null?!1:es.x>=0&&es.y>=0&&es.x+es.y<=1}static getInterpolation(t,e,n,s,r,a,l,h){return this.getBarycoord(t,e,n,s,es)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,es.x),h.addScaledVector(a,es.y),h.addScaledVector(l,es.z),h)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ih.setScalar(0),Lh.setScalar(0),Nh.setScalar(0),Ih.fromBufferAttribute(t,e),Lh.fromBufferAttribute(t,n),Nh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ih,r.x),a.addScaledVector(Lh,r.y),a.addScaledVector(Nh,r.z),a}static isFrontFacing(t,e,n,s){return Ei.subVectors(n,e),ts.subVectors(t,e),Ei.cross(ts).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ei.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),Ei.cross(ts).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;Dr.subVectors(s,n),Ur.subVectors(r,n),Rh.subVectors(t,n);let h=Dr.dot(Rh),u=Ur.dot(Rh);if(h<=0&&u<=0)return e.copy(n);Ch.subVectors(t,s);let f=Dr.dot(Ch),p=Ur.dot(Ch);if(f>=0&&p<=f)return e.copy(s);let m=h*p-f*u;if(m<=0&&h>=0&&f<=0&&h-f>0)return a=h/(h-f),e.copy(n).addScaledVector(Dr,a);Ph.subVectors(t,r);let d=Dr.dot(Ph),y=Ur.dot(Ph);if(y>=0&&d<=y)return e.copy(r);let w=d*u-h*y;if(w<=0&&u>=0&&y<=0)return l=u/(u-y),e.copy(n).addScaledVector(Ur,l);let _=f*y-d*p;if(_<=0&&p-f>=0&&d-y>=0)return Gd.subVectors(r,s),l=(p-f)/(p-f+(d-y)),e.copy(s).addScaledVector(Gd,l);let x=1/(_+w+m);return a=w*x,l=m*x,e.copy(n).addScaledVector(Dr,a).addScaledVector(Ur,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ki=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=wi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,wi):wi.fromBufferAttribute(r,a),wi.applyMatrix4(t.matrixWorld),this.expandByPoint(wi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wo.copy(n.boundingBox)),Wo.applyMatrix4(t.matrixWorld),this.union(Wo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,wi),wi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(La),Xo.subVectors(this.max,La),Fr.subVectors(t.a,La),Or.subVectors(t.b,La),Br.subVectors(t.c,La),Ns.subVectors(Or,Fr),Ds.subVectors(Br,Or),ar.subVectors(Fr,Br);let e=[0,-Ns.z,Ns.y,0,-Ds.z,Ds.y,0,-ar.z,ar.y,Ns.z,0,-Ns.x,Ds.z,0,-Ds.x,ar.z,0,-ar.x,-Ns.y,Ns.x,0,-Ds.y,Ds.x,0,-ar.y,ar.x,0];return!Dh(e,Fr,Or,Br,Xo)||(e=[1,0,0,0,1,0,0,0,1],!Dh(e,Fr,Or,Br,Xo))?!1:(qo.crossVectors(Ns,Ds),e=[qo.x,qo.y,qo.z],Dh(e,Fr,Or,Br,Xo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ns),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ns=[new V,new V,new V,new V,new V,new V,new V,new V],wi=new V,Wo=new ki,Fr=new V,Or=new V,Br=new V,Ns=new V,Ds=new V,ar=new V,La=new V,Xo=new V,qo=new V,or=new V;function Dh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){or.fromArray(i,r);let l=s.x*Math.abs(or.x)+s.y*Math.abs(or.y)+s.z*Math.abs(or.z),h=t.dot(or),u=e.dot(or),f=n.dot(or);if(Math.max(-Math.max(h,u,f),Math.min(h,u,f))>l)return!1}return!0}var un=new V,Yo=new Yt,Km=0,Ti=class extends Ai{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Km++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Hf,this.updateRanges=[],this.gpuType=_i,this.version=0,this._normalizationScale=t!==void 0?Tu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Yo.fromBufferAttribute(this,e),Yo.applyMatrix3(t),this.setXY(e,Yo.x,Yo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix3(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):qf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Yf(t,this.array)}};var Za=class extends Ti{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ja=class extends Ti{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ve=class extends Ti{constructor(t,e,n){super(new Float32Array(t),e,n)}},jm=new ki,Na=new V,Uh=new V,os=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):jm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Na.subVectors(t,this.center);let e=Na.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Na,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Uh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Na.copy(t.center).add(Uh)),this.expandByPoint(Na.copy(t.center).sub(Uh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Qm=0,fi=new Fe,Fh=new xn,kr=new V,Qn=new ki,Da=new ki,bn=new V,En=class i extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=ca(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Em(t)?Ja:Za)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new xe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return fi.makeRotationFromQuaternion(t),this.applyMatrix4(fi),this}rotateX(t){return fi.makeRotationX(t),this.applyMatrix4(fi),this}rotateY(t){return fi.makeRotationY(t),this.applyMatrix4(fi),this}rotateZ(t){return fi.makeRotationZ(t),this.applyMatrix4(fi),this}translate(t,e,n){return fi.makeTranslation(t,e,n),this.applyMatrix4(fi),this}scale(t,e,n){return fi.makeScale(t,e,n),this.applyMatrix4(fi),this}lookAt(t){return Fh.lookAt(t),Fh.updateMatrix(),this.applyMatrix4(Fh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(kr).negate(),this.translate(kr.x,kr.y,kr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ve(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&de('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new os);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];Da.setFromBufferAttribute(l),this.morphTargetsRelative?(bn.addVectors(Qn.min,Da.min),Qn.expandByPoint(bn),bn.addVectors(Qn.max,Da.max),Qn.expandByPoint(bn)):(Qn.expandByPoint(Da.min),Qn.expandByPoint(Da.max))}Qn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)bn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(bn));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],h=this.morphTargetsRelative;for(let u=0,f=l.count;u<f;u++)bn.fromBufferAttribute(l,u),h&&(kr.fromBufferAttribute(t,u),bn.add(kr)),s=Math.max(s,n.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&de('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){de("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ti(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],h=[],u=new Uint8Array(n.count);for(let $=0;$<n.count;$++)l[$]=new V,h[$]=new V;let f=new V,p=new V,m=new V,d=new Yt,y=new Yt,w=new Yt,_=new V,x=new V;function R($,G,Z){u[$]=u[G]=u[Z]=1,f.fromBufferAttribute(n,$),p.fromBufferAttribute(n,G),m.fromBufferAttribute(n,Z),d.fromBufferAttribute(r,$),y.fromBufferAttribute(r,G),w.fromBufferAttribute(r,Z),p.sub(f),m.sub(f),y.sub(d),w.sub(d);let K=1/(y.x*w.y-w.x*y.y);isFinite(K)&&(_.copy(p).multiplyScalar(w.y).addScaledVector(m,-y.y).multiplyScalar(K),x.copy(m).multiplyScalar(y.x).addScaledVector(p,-w.x).multiplyScalar(K),l[$].add(_),l[G].add(_),l[Z].add(_),h[$].add(x),h[G].add(x),h[Z].add(x))}let L=this.groups;L.length===0&&(L=[{start:0,count:t.count}]);for(let $=0,G=L.length;$<G;++$){let Z=L[$],K=Z.start,lt=Z.count;for(let W=K,ot=K+lt;W<ot;W+=3)R(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let C=new V,U=new V,I=new V,v=new V;function A($){I.fromBufferAttribute(s,$),v.copy(I);let G=l[$];C.copy(G),C.sub(I.multiplyScalar(I.dot(G))).normalize(),U.crossVectors(v,G);let K=U.dot(h[$])<0?-1:1;a.setXYZW($,C.x,C.y,C.z,K)}for(let $=0,G=n.count;$<G;++$)u[$]&&A($);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ti(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,d=n.count;m<d;m++)n.setXYZ(m,0,0,0);let s=new V,r=new V,a=new V,l=new V,h=new V,u=new V,f=new V,p=new V;if(t)for(let m=0,d=t.count;m<d;m+=3){let y=t.getX(m+0),w=t.getX(m+1),_=t.getX(m+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,w),a.fromBufferAttribute(e,_),f.subVectors(a,r),p.subVectors(s,r),f.cross(p),l.fromBufferAttribute(n,y),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,_),l.add(f),h.add(f),u.add(f),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(w,h.x,h.y,h.z),n.setXYZ(_,u.x,u.y,u.z)}else for(let m=0,d=e.count;m<d;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),a.fromBufferAttribute(e,m+2),f.subVectors(a,r),p.subVectors(s,r),f.cross(p),n.setXYZ(m+0,f.x,f.y,f.z),n.setXYZ(m+1,f.x,f.y,f.z),n.setXYZ(m+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)bn.fromBufferAttribute(t,e),bn.normalize(),t.setXYZ(e,bn.x,bn.y,bn.z)}toNonIndexed(){function t(l,h){let u=l.array,f=l.itemSize,p=l.normalized,m=new u.constructor(h.length*f),d=0,y=0;for(let w=0,_=h.length;w<_;w++){l.isInterleavedBufferAttribute?d=h[w]*l.data.stride+l.offset:d=h[w]*f;for(let x=0;x<f;x++)m[y++]=u[d++]}return new Ti(m,f,p)}if(this.index===null)return oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let h=s[l],u=t(h,n);e.setAttribute(l,u)}let r=this.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,p=u.length;f<p;f++){let m=u[f],d=t(m,n);h.push(d)}e.morphAttributes[l]=h}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let u in h)h[u]!==void 0&&(t[u]=h[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let h in n){let u=n[h];t.data.attributes[h]=u.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let u=this.morphAttributes[h],f=[];for(let p=0,m=u.length;p<m;p++){let d=u[p];f.push(d.toJSON(t.data))}f.length>0&&(s[h]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let u in s){let f=s[u];this.setAttribute(u,f.clone(e))}let r=t.morphAttributes;for(let u in r){let f=[],p=r[u];for(let m=0,d=p.length;m<d;m++)f.push(p[m].clone(e));this.morphAttributes[u]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let u=0,f=a.length;u<f;u++){let p=a[u];this.addGroup(p.start,p.count,p.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Oh=new V,tg=new V,eg=new xe,ti=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Oh.subVectors(n,e).cross(tg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Oh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||eg.getNormalMatrix(t),s=this.coplanarPoint(Oh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ng=0,ls=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=ca(),this.name="",this.type="Material",this.blending=aa,this.side=Xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=iu,this.blendDst=su,this.blendEquation=fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=Xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ul,this.stencilZFail=ul,this.stencilZPass=ul,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){oe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){oe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let h=r[l];delete h.metadata,a.push(h)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new _e().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ti().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Yt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Yt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var is=new V,Bh=new V,Zo=new V,Jo=new V,Os=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,is)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=is.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(is.copy(this.origin).addScaledVector(this.direction,e),is.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Bh.copy(t).add(e).multiplyScalar(.5),Zo.copy(e).sub(t).normalize(),Jo.copy(this.origin).sub(Bh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Zo),l=Jo.dot(this.direction),h=-Jo.dot(Zo),u=Jo.lengthSq(),f=Math.abs(1-a*a),p,m,d,y;if(f>0)if(p=a*h-l,m=a*l-h,y=r*f,p>=0)if(m>=-y)if(m<=y){let w=1/f;p*=w,m*=w,d=p*(p+a*m+2*l)+m*(a*p+m+2*h)+u}else m=r,p=Math.max(0,-(a*m+l)),d=-p*p+m*(m+2*h)+u;else m=-r,p=Math.max(0,-(a*m+l)),d=-p*p+m*(m+2*h)+u;else m<=-y?(p=Math.max(0,-(-a*r+l)),m=p>0?-r:Math.min(Math.max(-r,-h),r),d=-p*p+m*(m+2*h)+u):m<=y?(p=0,m=Math.min(Math.max(-r,-h),r),d=m*(m+2*h)+u):(p=Math.max(0,-(a*r+l)),m=p>0?r:Math.min(Math.max(-r,-h),r),d=-p*p+m*(m+2*h)+u);else m=a>0?-r:r,p=Math.max(0,-(a*m+l)),d=-p*p+m*(m+2*h)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Bh).addScaledVector(Zo,m),d}intersectSphere(t,e){if(t.radius<0)return null;is.subVectors(t.center,this.origin);let n=is.dot(this.direction),s=is.dot(is)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,h=n+a;return h<0?null:l<0?this.at(h,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,h,u=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,m=this.origin;return u>=0?(n=(t.min.x-m.x)*u,s=(t.max.x-m.x)*u):(n=(t.max.x-m.x)*u,s=(t.min.x-m.x)*u),f>=0?(r=(t.min.y-m.y)*f,a=(t.max.y-m.y)*f):(r=(t.max.y-m.y)*f,a=(t.min.y-m.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(l=(t.min.z-m.z)*p,h=(t.max.z-m.z)*p):(l=(t.max.z-m.z)*p,h=(t.min.z-m.z)*p),n>h||l>s)||((l>n||n!==n)&&(n=l),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,is)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,h=l.x,u=l.y,f=l.z,p=t.x-a.x,m=t.y-a.y,d=t.z-a.z,y=e.x-a.x,w=e.y-a.y,_=e.z-a.z,x=n.x-a.x,R=n.y-a.y,L=n.z-a.z,C=Math.abs(h),U=Math.abs(u),I=Math.abs(f),v,A,$,G,Z,K,lt,W,ot,ht,rt,Mt;if(C>=U&&C>=I?($=h,K=p,ot=y,Mt=x,h>=0?(v=u,A=f,G=m,Z=d,lt=w,W=_,ht=R,rt=L):(v=f,A=u,G=d,Z=m,lt=_,W=w,ht=L,rt=R)):U>=I?($=u,K=m,ot=w,Mt=R,u>=0?(v=f,A=h,G=d,Z=p,lt=_,W=y,ht=L,rt=x):(v=h,A=f,G=p,Z=d,lt=y,W=_,ht=x,rt=L)):($=f,K=d,ot=_,Mt=L,f>=0?(v=h,A=u,G=p,Z=m,lt=y,W=w,ht=x,rt=R):(v=u,A=h,G=m,Z=p,lt=w,W=y,ht=R,rt=x)),$===0)return null;let ct=v/$,_t=A/$,vt=1/$,Qt=G-ct*K,fe=Z-_t*K,mt=lt-ct*ot,kt=W-_t*ot,Zt=ht-ct*Mt,Dt=rt-_t*Mt,At=Zt*kt-Dt*mt,he=Qt*Dt-fe*Zt,rn=mt*fe-kt*Qt;if(s){if(At<0||he<0||rn<0)return null}else if((At<0||he<0||rn<0)&&(At>0||he>0||rn>0))return null;let Vt=At+he+rn;if(Vt===0)return null;let le=vt*(At*K+he*ot+rn*Mt);return(Vt>0?le<0:le>0)?null:this.at(le/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ln=class extends ls{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new as,this.combine=ru,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Vd=new Fe,lr=new Os,$o=new os,Wd=new V,Ko=new V,jo=new V,Qo=new V,kh=new V,tl=new V,Xd=new V,el=new V,ie=class extends xn{constructor(t=new En,e=new Ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(r&&l){tl.set(0,0,0);for(let h=0,u=r.length;h<u;h++){let f=l[h],p=r[h];f!==0&&(kh.fromBufferAttribute(p,t),a?tl.addScaledVector(kh,f):tl.addScaledVector(kh.sub(e),f))}e.add(tl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$o.copy(n.boundingSphere),$o.applyMatrix4(r),lr.copy(t.ray).recast(t.near),!($o.containsPoint(lr.origin)===!1&&(lr.intersectSphere($o,Wd)===null||lr.origin.distanceToSquared(Wd)>(t.far-t.near)**2))&&(Vd.copy(r).invert(),lr.copy(t.ray).applyMatrix4(Vd),!(n.boundingBox!==null&&lr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,lr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,h=r.attributes.position,u=r.attributes.uv,f=r.attributes.uv1,p=r.attributes.normal,m=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(a))for(let y=0,w=m.length;y<w;y++){let _=m[y],x=a[_.materialIndex],R=Math.max(_.start,d.start),L=Math.min(l.count,Math.min(_.start+_.count,d.start+d.count));for(let C=R,U=L;C<U;C+=3){let I=l.getX(C),v=l.getX(C+1),A=l.getX(C+2);s=nl(this,x,t,n,u,f,p,I,v,A),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let y=Math.max(0,d.start),w=Math.min(l.count,d.start+d.count);for(let _=y,x=w;_<x;_+=3){let R=l.getX(_),L=l.getX(_+1),C=l.getX(_+2);s=nl(this,a,t,n,u,f,p,R,L,C),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let y=0,w=m.length;y<w;y++){let _=m[y],x=a[_.materialIndex],R=Math.max(_.start,d.start),L=Math.min(h.count,Math.min(_.start+_.count,d.start+d.count));for(let C=R,U=L;C<U;C+=3){let I=C,v=C+1,A=C+2;s=nl(this,x,t,n,u,f,p,I,v,A),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let y=Math.max(0,d.start),w=Math.min(h.count,d.start+d.count);for(let _=y,x=w;_<x;_+=3){let R=_,L=_+1,C=_+2;s=nl(this,a,t,n,u,f,p,R,L,C),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}};function ig(i,t,e,n,s,r,a,l){let h;if(t.side===wn?h=n.intersectTriangle(a,r,s,!0,l):h=n.intersectTriangle(s,r,a,t.side===Xs,l),h===null)return null;el.copy(l),el.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(el);return u<e.near||u>e.far?null:{distance:u,point:el.clone(),object:i}}function nl(i,t,e,n,s,r,a,l,h,u){i.getVertexPosition(l,Ko),i.getVertexPosition(h,jo),i.getVertexPosition(u,Qo);let f=ig(i,t,e,n,Ko,jo,Qo,Xd);if(f){let p=new V;Fs.getBarycoord(Xd,Ko,jo,Qo,p),s&&(f.uv=Fs.getInterpolatedAttribute(s,l,h,u,p,new Yt)),r&&(f.uv1=Fs.getInterpolatedAttribute(r,l,h,u,p,new Yt)),a&&(f.normal=Fs.getInterpolatedAttribute(a,l,h,u,p,new V),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let m={a:l,b:h,c:u,normal:new V,materialIndex:0};Fs.getNormal(Ko,jo,Qo,m.normal),f.face=m,f.barycoord=p}return f}var $a=class extends Bn{constructor(t=null,e=1,n=1,s,r,a,l,h,u=dn,f=dn,p,m){super(null,a,l,h,u,f,s,r,p,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ka=class extends Ti{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},zr=new Fe,qd=new Fe,il=[],Yd=new ki,sg=new Fe,Ua=new ie,Fa=new os,Bs=class extends ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ka(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,sg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ki),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zr),Yd.copy(t.boundingBox).applyMatrix4(zr),this.boundingBox.union(Yd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new os),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zr),Fa.copy(t.boundingSphere).applyMatrix4(zr),this.boundingSphere.union(Fa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ua.geometry=this.geometry,Ua.material=this.material,Ua.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fa.copy(this.boundingSphere),Fa.applyMatrix4(n),t.ray.intersectsSphere(Fa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zr),qd.multiplyMatrices(n,zr),Ua.matrixWorld=qd,Ua.raycast(t,il);for(let a=0,l=il.length;a<l;a++){let h=il[a];h.instanceId=r,h.object=this,e.push(h)}il.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ka(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new $a(new Float32Array(s*this.count),s,this.count,sc,_i));let r=this.morphTexture.source.data.data,a=0;for(let u=0;u<n.length;u++)a+=n[u];let l=this.geometry.morphTargetsRelative?1:1-a,h=s*t;return r[h]=l,r.set(n,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},cr=new os,rg=new Yt(.5,.5),sl=new V,ks=class{constructor(t=new ti,e=new ti,n=new ti,s=new ti,r=new ti,a=new ti){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=pi,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],h=r[2],u=r[3],f=r[4],p=r[5],m=r[6],d=r[7],y=r[8],w=r[9],_=r[10],x=r[11],R=r[12],L=r[13],C=r[14],U=r[15];if(s[0].setComponents(u-a,d-f,x-y,U-R).normalize(),s[1].setComponents(u+a,d+f,x+y,U+R).normalize(),s[2].setComponents(u+l,d+p,x+w,U+L).normalize(),s[3].setComponents(u-l,d-p,x-w,U-L).normalize(),n)s[4].setComponents(h,m,_,C).normalize(),s[5].setComponents(u-h,d-m,x-_,U-C).normalize();else if(s[4].setComponents(u-h,d-m,x-_,U-C).normalize(),e===pi)s[5].setComponents(u+h,d+m,x+_,U+C).normalize();else if(e===qr)s[5].setComponents(h,m,_,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cr)}intersectsSprite(t){cr.center.set(0,0,0);let e=rg.distanceTo(t.center);return cr.radius=.7071067811865476+e,cr.applyMatrix4(t.matrixWorld),this.intersectsSphere(cr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(sl.x=s.normal.x>0?t.max.x:t.min.x,sl.y=s.normal.y>0?t.max.y:t.min.y,sl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(sl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zd=new Fe,wl=class i{constructor(){this.coordinateSystem=pi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Zd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ks),n[s].setFromProjectionMatrix(Zd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ks),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Qr=class extends ls{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Tl=new V,Al=new V,Jd=new Fe,Oa=new Os,rl=new os,zh=new V,$d=new V,ja=class extends xn{constructor(t=new En,e=new Qr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Tl.fromBufferAttribute(e,s-1),Al.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Tl.distanceTo(Al);t.setAttribute("lineDistance",new Ve(n,1))}else oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rl.copy(n.boundingSphere),rl.applyMatrix4(s),rl.radius+=r,t.ray.intersectsSphere(rl)===!1)return;Jd.copy(s).invert(),Oa.copy(t.ray).applyMatrix4(Jd);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=l*l,u=this.isLineSegments?2:1,f=n.index,m=n.attributes.position;if(f!==null){let d=Math.max(0,a.start),y=Math.min(f.count,a.start+a.count);for(let w=d,_=y-1;w<_;w+=u){let x=f.getX(w),R=f.getX(w+1),L=al(this,t,Oa,h,x,R,w);L&&e.push(L)}if(this.isLineLoop){let w=f.getX(y-1),_=f.getX(d),x=al(this,t,Oa,h,w,_,y-1);x&&e.push(x)}}else{let d=Math.max(0,a.start),y=Math.min(m.count,a.start+a.count);for(let w=d,_=y-1;w<_;w+=u){let x=al(this,t,Oa,h,w,w+1,w);x&&e.push(x)}if(this.isLineLoop){let w=al(this,t,Oa,h,y-1,d,y-1);w&&e.push(w)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function al(i,t,e,n,s,r,a){let l=i.geometry.attributes.position;if(Tl.fromBufferAttribute(l,s),Al.fromBufferAttribute(l,r),e.distanceSqToSegment(Tl,Al,zh,$d)>n)return;zh.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo(zh);if(!(u<t.near||u>t.far))return{distance:u,point:$d.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Qa=class extends Bn{constructor(t=[],e=pr,n,s,r,a,l,h,u,f){super(t,e,n,s,r,a,l,h,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},si=class extends Bn{constructor(t,e,n,s,r,a,l,h,u){super(t,e,n,s,r,a,l,h,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var cs=class extends Bn{constructor(t,e,n=Ci,s,r,a,l=dn,h=dn,u,f=rs,p=1){if(f!==rs&&f!==fs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:p};super(m,s,r,a,l,h,f,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Jr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},to=class extends cs{constructor(t,e=Ci,n=pr,s,r,a=dn,l=dn,h,u=rs){let f={width:t,height:t,depth:1},p=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,l,h,u),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},eo=class extends Bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ri=class i extends En{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let h=[],u=[],f=[],p=[],m=0,d=0;y("z","y","x",-1,-1,n,e,t,a,r,0),y("z","y","x",1,-1,n,e,-t,a,r,1),y("x","z","y",1,1,t,n,e,s,a,2),y("x","z","y",1,-1,t,n,-e,s,a,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new Ve(u,3)),this.setAttribute("normal",new Ve(f,3)),this.setAttribute("uv",new Ve(p,2));function y(w,_,x,R,L,C,U,I,v,A,$){let G=C/v,Z=U/A,K=C/2,lt=U/2,W=I/2,ot=v+1,ht=A+1,rt=0,Mt=0,ct=new V;for(let _t=0;_t<ht;_t++){let vt=_t*Z-lt;for(let Qt=0;Qt<ot;Qt++){let fe=Qt*G-K;ct[w]=fe*R,ct[_]=vt*L,ct[x]=W,u.push(ct.x,ct.y,ct.z),ct[w]=0,ct[_]=0,ct[x]=I>0?1:-1,f.push(ct.x,ct.y,ct.z),p.push(Qt/v),p.push(1-_t/A),rt+=1}}for(let _t=0;_t<A;_t++)for(let vt=0;vt<v;vt++){let Qt=m+vt+ot*_t,fe=m+vt+ot*(_t+1),mt=m+(vt+1)+ot*(_t+1),kt=m+(vt+1)+ot*_t;h.push(Qt,fe,kt),h.push(fe,mt,kt),Mt+=6}l.addGroup(d,Mt,$),d+=Mt,m+=rt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var mi=class i extends En{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,l=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:h};let u=this;s=Math.floor(s),r=Math.floor(r);let f=[],p=[],m=[],d=[],y=0,w=[],_=n/2,x=0;R(),a===!1&&(t>0&&L(!0),e>0&&L(!1)),this.setIndex(f),this.setAttribute("position",new Ve(p,3)),this.setAttribute("normal",new Ve(m,3)),this.setAttribute("uv",new Ve(d,2));function R(){let C=new V,U=new V,I=0,v=(e-t)/n;for(let A=0;A<=r;A++){let $=[],G=A/r,Z=G*(e-t)+t;for(let K=0;K<=s;K++){let lt=K/s,W=lt*h+l,ot=Math.sin(W),ht=Math.cos(W);U.x=Z*ot,U.y=-G*n+_,U.z=Z*ht,p.push(U.x,U.y,U.z),C.set(ot,v,ht).normalize(),m.push(C.x,C.y,C.z),d.push(lt,1-G),$.push(y++)}w.push($)}for(let A=0;A<s;A++)for(let $=0;$<r;$++){let G=w[$][A],Z=w[$+1][A],K=w[$+1][A+1],lt=w[$][A+1];(t>0||$!==0)&&(f.push(G,Z,lt),I+=3),(e>0||$!==r-1)&&(f.push(Z,K,lt),I+=3)}u.addGroup(x,I,0),x+=I}function L(C){let U=y,I=new Yt,v=new V,A=0,$=C===!0?t:e,G=C===!0?1:-1;for(let K=1;K<=s;K++)p.push(0,_*G,0),m.push(0,G,0),d.push(.5,.5),y++;let Z=y;for(let K=0;K<=s;K++){let W=K/s*h+l,ot=Math.cos(W),ht=Math.sin(W);v.x=$*ht,v.y=_*G,v.z=$*ot,p.push(v.x,v.y,v.z),m.push(0,G,0),I.x=ot*.5+.5,I.y=ht*.5*G+.5,d.push(I.x,I.y),y++}for(let K=0;K<s;K++){let lt=U+K,W=Z+K;C===!0?f.push(W,W+1,lt):f.push(W+1,W,lt),A+=3}u.addGroup(x,A,C===!0?1:2),x+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ta=class i extends mi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,t,e,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var gi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){oe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let l=0,h=r-1,u;for(;l<=h;)if(s=Math.floor(l+(h-l)/2),u=n[s]-a,u<0)l=s+1;else if(u>0)h=s-1;else{h=s;break}if(s=h,n[s]===a)return s/(r-1);let f=n[s],m=n[s+1]-f,d=(a-f)/m;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),h=e||(a.isVector2?new Yt:new V);return h.copy(l).sub(a).normalize(),h}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new V,s=[],r=[],a=[],l=new V,h=new Fe;for(let d=0;d<=t;d++){let y=d/t;s[d]=this.getTangentAt(y,new V)}r[0]=new V,a[0]=new V;let u=Number.MAX_VALUE,f=Math.abs(s[0].x),p=Math.abs(s[0].y),m=Math.abs(s[0].z);f<=u&&(u=f,n.set(1,0,0)),p<=u&&(u=p,n.set(0,1,0)),m<=u&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),l.crossVectors(s[d-1],s[d]),l.length()>Number.EPSILON){l.normalize();let y=Math.acos(be(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(h.makeRotationAxis(l,y))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(be(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(d=-d);for(let y=1;y<=t;y++)r[y].applyMatrix4(h.makeRotationAxis(s[y],d*y)),a[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},no=class extends gi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=h}getPoint(t,e=new Yt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,h=this.aX+this.xRadius*Math.cos(l),u=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let f=Math.cos(this.aRotation),p=Math.sin(this.aRotation),m=h-this.aX,d=u-this.aY;h=m*f-d*p+this.aX,u=m*p+d*f+this.aY}return n.set(h,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Rl=class extends no{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ru(){let i=0,t=0,e=0,n=0;function s(r,a,l,h){i=r,t=l,e=-3*r+3*a-2*l-h,n=2*r-2*a+l+h}return{initCatmullRom:function(r,a,l,h,u){s(a,l,u*(l-r),u*(h-a))},initNonuniformCatmullRom:function(r,a,l,h,u,f,p){let m=(a-r)/u-(l-r)/(u+f)+(l-a)/f,d=(l-a)/f-(h-a)/(f+p)+(h-l)/p;m*=f,d*=f,s(a,l,m,d)},calc:function(r){let a=r*r,l=a*r;return i+t*r+e*a+n*l}}}var Kd=new V,jd=new V,Hh=new Ru,Gh=new Ru,Vh=new Ru,ri=class extends gi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new V){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,l=Math.floor(a),h=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:h===0&&l===r-1&&(l=r-2,h=1);let u,f;this.closed||l>0?u=s[(l-1)%r]:(jd.subVectors(s[0],s[1]).add(s[0]),u=jd);let p=s[l%r],m=s[(l+1)%r];if(this.closed||l+2<r?f=s[(l+2)%r]:(Kd.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Kd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,y=Math.pow(u.distanceToSquared(p),d),w=Math.pow(p.distanceToSquared(m),d),_=Math.pow(m.distanceToSquared(f),d);w<1e-4&&(w=1),y<1e-4&&(y=w),_<1e-4&&(_=w),Hh.initNonuniformCatmullRom(u.x,p.x,m.x,f.x,y,w,_),Gh.initNonuniformCatmullRom(u.y,p.y,m.y,f.y,y,w,_),Vh.initNonuniformCatmullRom(u.z,p.z,m.z,f.z,y,w,_)}else this.curveType==="catmullrom"&&(Hh.initCatmullRom(u.x,p.x,m.x,f.x,this.tension),Gh.initCatmullRom(u.y,p.y,m.y,f.y,this.tension),Vh.initCatmullRom(u.z,p.z,m.z,f.z,this.tension));return n.set(Hh.calc(h),Gh.calc(h),Vh.calc(h)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Qd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,l=i*i,h=i*l;return(2*e-2*n+r+a)*h+(-3*e+3*n-2*r-a)*l+r*i+e}function ag(i,t){let e=1-i;return e*e*t}function og(i,t){return 2*(1-i)*i*t}function lg(i,t){return i*i*t}function Ha(i,t,e,n){return ag(i,t)+og(i,e)+lg(i,n)}function cg(i,t){let e=1-i;return e*e*e*t}function hg(i,t){let e=1-i;return 3*e*e*i*t}function ug(i,t){return 3*(1-i)*i*i*t}function dg(i,t){return i*i*i*t}function Ga(i,t,e,n,s){return cg(i,t)+hg(i,e)+ug(i,n)+dg(i,s)}var Cl=class extends gi{constructor(t=new Yt,e=new Yt,n=new Yt,s=new Yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Yt){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Ga(t,s.x,r.x,a.x,l.x),Ga(t,s.y,r.y,a.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Pl=class extends gi{constructor(t=new V,e=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Ga(t,s.x,r.x,a.x,l.x),Ga(t,s.y,r.y,a.y,l.y),Ga(t,s.z,r.z,a.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Il=class extends gi{constructor(t=new Yt,e=new Yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Yt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ll=class extends gi{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nl=class extends gi{constructor(t=new Yt,e=new Yt,n=new Yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Yt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ha(t,s.x,r.x,a.x),Ha(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},io=class extends gi{constructor(t=new V,e=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ha(t,s.x,r.x,a.x),Ha(t,s.y,r.y,a.y),Ha(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dl=class extends gi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Yt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),l=r-a,h=s[a===0?a:a-1],u=s[a],f=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(Qd(l,h.x,u.x,f.x,p.x),Qd(l,h.y,u.y,f.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Yt().fromArray(s))}return this}},fg=Object.freeze({__proto__:null,ArcCurve:Rl,CatmullRomCurve3:ri,CubicBezierCurve:Cl,CubicBezierCurve3:Pl,EllipseCurve:no,LineCurve:Il,LineCurve3:Ll,QuadraticBezierCurve:Nl,QuadraticBezierCurve3:io,SplineCurve:Dl});var hs=class i extends En{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),h=Math.floor(s),u=l+1,f=h+1,p=t/l,m=e/h,d=[],y=[],w=[],_=[];for(let x=0;x<f;x++){let R=x*m-a;for(let L=0;L<u;L++){let C=L*p-r;y.push(C,-R,0),w.push(0,0,1),_.push(L/l),_.push(1-x/h)}}for(let x=0;x<h;x++)for(let R=0;R<l;R++){let L=R+u*x,C=R+u*(x+1),U=R+1+u*(x+1),I=R+1+u*x;d.push(L,C,I),d.push(C,U,I)}this.setIndex(d),this.setAttribute("position",new Ve(y,3)),this.setAttribute("normal",new Ve(w,3)),this.setAttribute("uv",new Ve(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var us=class i extends En{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let h=Math.min(a+l,Math.PI),u=0,f=[],p=new V,m=new V,d=[],y=[],w=[],_=[];for(let x=0;x<=n;x++){let R=[],L=x/n,C=a+L*l,U=t*Math.cos(C),I=Math.sqrt(t*t-U*U),v=0;x===0&&a===0?v=.5/e:x===n&&h===Math.PI&&(v=-.5/e);for(let A=0;A<=e;A++){let $=A/e,G=s+$*r;p.x=-I*Math.cos(G),p.y=U,p.z=I*Math.sin(G),y.push(p.x,p.y,p.z),m.copy(p).normalize(),w.push(m.x,m.y,m.z),_.push($+v,1-L),R.push(u++)}f.push(R)}for(let x=0;x<n;x++)for(let R=0;R<e;R++){let L=f[x][R+1],C=f[x][R],U=f[x+1][R],I=f[x+1][R+1];(x!==0||a>0)&&d.push(L,C,I),(x!==n-1||h<Math.PI)&&d.push(C,U,I)}this.setIndex(d),this.setAttribute("position",new Ve(y,3)),this.setAttribute("normal",new Ve(w,3)),this.setAttribute("uv",new Ve(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var hr=class i extends En{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let h=[],u=[],f=[],p=[],m=new V,d=new V,y=new V;for(let w=0;w<=n;w++){let _=a+w/n*l;for(let x=0;x<=s;x++){let R=x/s*r;d.x=(t+e*Math.cos(_))*Math.cos(R),d.y=(t+e*Math.cos(_))*Math.sin(R),d.z=e*Math.sin(_),u.push(d.x,d.y,d.z),m.x=t*Math.cos(R),m.y=t*Math.sin(R),y.subVectors(d,m).normalize(),f.push(y.x,y.y,y.z),p.push(x/s),p.push(w/n)}}for(let w=1;w<=n;w++)for(let _=1;_<=s;_++){let x=(s+1)*w+_-1,R=(s+1)*(w-1)+_-1,L=(s+1)*(w-1)+_,C=(s+1)*w+_;h.push(x,R,C),h.push(R,L,C)}this.setIndex(h),this.setAttribute("position",new Ve(u,3)),this.setAttribute("normal",new Ve(f,3)),this.setAttribute("uv",new Ve(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var zi=class i extends En{constructor(t=new io(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new V,h=new V,u=new Yt,f=new V,p=[],m=[],d=[],y=[];w(),this.setIndex(y),this.setAttribute("position",new Ve(p,3)),this.setAttribute("normal",new Ve(m,3)),this.setAttribute("uv",new Ve(d,2));function w(){for(let L=0;L<e;L++)_(L);_(r===!1?e:0),R(),x()}function _(L){f=t.getPointAt(L/e,f);let C=a.normals[L],U=a.binormals[L];for(let I=0;I<=s;I++){let v=I/s*Math.PI*2,A=Math.sin(v),$=-Math.cos(v);h.x=$*C.x+A*U.x,h.y=$*C.y+A*U.y,h.z=$*C.z+A*U.z,h.normalize(),m.push(h.x,h.y,h.z),l.x=f.x+n*h.x,l.y=f.y+n*h.y,l.z=f.z+n*h.z,p.push(l.x,l.y,l.z)}}function x(){for(let L=1;L<=e;L++)for(let C=1;C<=s;C++){let U=(s+1)*(L-1)+(C-1),I=(s+1)*L+(C-1),v=(s+1)*L+C,A=(s+1)*(L-1)+C;y.push(U,I,A),y.push(I,v,A)}}function R(){for(let L=0;L<=e;L++)for(let C=0;C<=s;C++)u.x=L/e,u.y=C/s,d.push(u.x,u.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new fg[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function gr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(tf(s))s.isRenderTargetTexture?(oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(tf(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Nn(i){let t={};for(let e=0;e<i.length;e++){let n=gr(i[e]);for(let s in n)t[s]=n[s]}return t}function tf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function pg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Cu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Pe.workingColorSpace}var Jf={clone:gr,merge:Nn},mg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xi=class extends ls{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mg,this.fragmentShader=gg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gr(t.uniforms),this.uniformsGroups=pg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new _e().setHex(s.value);break;case"v2":this.uniforms[n].value=new Yt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new en().fromArray(s.value);break;case"m3":this.uniforms[n].value=new xe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Fe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ul=class extends xi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ge=class extends ls{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bc,this.normalScale=new Yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new as,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Fl=class extends ls{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ol=class extends ls{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Hr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ol(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var zs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break e}a=e.length;break n}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Bl=class extends zs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qh,endingEnd:qh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],h=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Yh:r=t,l=2*e-n;break;case Zh:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Yh:a=t,h=2*n-e;break;case Zh:a=1,h=n+s[1]-s[0];break;default:a=t-1,h=e}let u=(n-e)*.5,f=this.valueSize;this._weightPrev=u/(e-l),this._weightNext=u/(h-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=t*l,u=h-l,f=this._offsetPrev,p=this._offsetNext,m=this._weightPrev,d=this._weightNext,y=(n-e)/(s-e),w=y*y,_=w*y,x=-m*_+2*m*w-m*y,R=(1+m)*_+(-1.5-2*m)*w+(-.5+m)*y+1,L=(-1-d)*_+(1.5+d)*w+.5*y,C=d*_-d*w;for(let U=0;U!==l;++U)r[U]=x*a[f+U]+R*a[u+U]+L*a[h+U]+C*a[p+U];return r}},kl=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=t*l,u=h-l,f=(n-e)/(s-e),p=1-f;for(let m=0;m!==l;++m)r[m]=a[u+m]*p+a[h+m]*f;return r}},zl=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Hl=class extends zs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=t*l,u=h-l,f=this.inTangents,p=this.outTangents;if(!f||!p){let y=(n-e)/(s-e),w=1-y;for(let _=0;_!==l;++_)r[_]=a[u+_]*w+a[h+_]*y;return r}let m=l*2,d=t-1;for(let y=0;y!==l;++y){let w=a[u+y],_=a[h+y],x=d*m+y*2,R=p[x],L=p[x+1],C=t*m+y*2,U=f[C],I=f[C+1],v=_g(n,e,R,U,s);r[y]=$f(v,w,L,I,_)}return r}};function $f(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function xg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function _g(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=$f(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let h=xg(r,t,e,n,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-l/h))}return r}var ai=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Hr(e,this.TimeBufferType),this.values=Hr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Hr(t.times,Array),values:Hr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ol(t.settings)&&(n.settings={inTangents:Hr(t.settings.inTangents,Array),outTangents:Hr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Hl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Va:e=this.InterpolantFactoryMethodDiscrete;break;case Ml:e=this.InterpolantFactoryMethodLinear;break;case hl:e=this.InterpolantFactoryMethodSmooth;break;case Xh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return oe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Va;case this.InterpolantFactoryMethodLinear:return Ml;case this.InterpolantFactoryMethodSmooth:return hl;case this.InterpolantFactoryMethodBezier:return Xh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ol(this.settings)&&(ef(this.settings.inTangents,t),ef(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ol(this.settings)&&(nf(this.settings.inTangents,t),nf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(de("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(de("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let h=n[l];if(typeof h=="number"&&isNaN(h)){de("KeyframeTrack: Time is not a valid number.",this,l,h),t=!1;break}if(a!==null&&a>h){de("KeyframeTrack: Out of order keys.",this,l,h,a),t=!1;break}a=h}if(s!==void 0&&wm(s))for(let l=0,h=s.length;l!==h;++l){let u=s[l];if(isNaN(u)){de("KeyframeTrack: Value is not a valid number.",this,l,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===hl,r=t.length-1,a=1;for(let l=1;l<r;++l){let h=!1,u=t[l],f=t[l+1];if(u!==f&&(l!==1||u!==t[0]))if(s)h=!0;else{let p=l*n,m=p-n,d=p+n;for(let y=0;y!==n;++y){let w=e[p+y];if(w!==e[m+y]||w!==e[d+y]){h=!0;break}}}if(h){if(l!==a){t[a]=t[l];let p=l*n,m=a*n;for(let d=0;d!==n;++d)e[m+d]=e[p+d]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,h=a*n,u=0;u!==n;++u)e[h+u]=e[l+u];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ol(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ef(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function nf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=Ml;var Hs=class extends ai{constructor(t,e,n){super(t,e,n)}};Hs.prototype.ValueTypeName="bool";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=Va;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Gl=class extends ai{constructor(t,e,n,s){super(t,e,n,s)}};Gl.prototype.ValueTypeName="color";var Vl=class extends ai{constructor(t,e,n,s){super(t,e,n,s)}};Vl.prototype.ValueTypeName="number";var Wl=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=(n-e)/(s-e),u=t*l;for(let f=u+l;u!==f;u+=4)ni.slerpFlat(r,0,a,u-l,a,u,h);return r}},so=class extends ai{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Wl(this.times,this.values,this.getValueSize(),t)}};so.prototype.ValueTypeName="quaternion";so.prototype.InterpolantFactoryMethodSmooth=void 0;var Gs=class extends ai{constructor(t,e,n){super(t,e,n)}};Gs.prototype.ValueTypeName="string";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=Va;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Xl=class extends ai{constructor(t,e,n,s){super(t,e,n,s)}};Xl.prototype.ValueTypeName="vector";var ql=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,h,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){l++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,l),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),h?h(f):f},this.setURLModifier=function(f){return h=f,this},this.addHandler=function(f,p){return u.push(f,p),this},this.removeHandler=function(f){let p=u.indexOf(f);return p!==-1&&u.splice(p,2),this},this.getHandler=function(f){for(let p=0,m=u.length;p<m;p+=2){let d=u[p],y=u[p+1];if(d.global&&(d.lastIndex=0),d.test(f))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Kf=new ql,Yl=class{constructor(t){this.manager=t!==void 0?t:Kf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Yl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ro=class extends xn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ea=class extends ro{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Wh=new Fe,sf=new V,rf=new V,Zl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Yt(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ks,this._frameExtents=new Yt(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;sf.setFromMatrixPosition(t.matrixWorld),e.position.copy(sf),rf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Wh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Wh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,h=s?s.x/r.x:0,u=s?s.y/r.y:0;t.coordinateSystem===qr||t.reversedDepth?e.set(.5*a,0,0,.5*a+h,0,.5*l,0,.5*l+u,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+h,0,.5*l,0,.5*l+u,0,0,.5,.5,0,0,0,1),e.multiply(Wh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ll=new V,cl=new ni,Oi=new V,ao=class extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ll,cl,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ll,cl,Oi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ll,cl,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ll,cl,Oi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Us=new V,af=new Yt,of=new Yt,Fn=class extends ao{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Zr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ka*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zr*2*Math.atan(Math.tan(ka*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Us.x,Us.y).multiplyScalar(-t/Us.z),Us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Us.x,Us.y).multiplyScalar(-t/Us.z)}getViewSize(t,e){return this.getViewBounds(t,af,of),e.subVectors(of,af)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ka*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/h,e-=a.offsetY*n/u,s*=a.width/h,n*=a.height/u}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var oo=class extends ao{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,l-=f*this.view.offsetY,h=l-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Jh=class extends Zl{constructor(){super(new oo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},na=class extends ro{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new Jh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Gr=-90,Vr=1,ia=class extends xn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Fn(Gr,Vr,t,e);s.layers=this.layers,this.add(s);let r=new Fn(Gr,Vr,t,e);r.layers=this.layers,this.add(r);let a=new Fn(Gr,Vr,t,e);a.layers=this.layers,this.add(a);let l=new Fn(Gr,Vr,t,e);l.layers=this.layers,this.add(l);let h=new Fn(Gr,Vr,t,e);h.layers=this.layers,this.add(h);let u=new Fn(Gr,Vr,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,h]=e;for(let u of e)this.remove(u);if(t===pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,h,u,f]=this.children,p=t.getRenderTarget(),m=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let w=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(n,4,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),n.texture.mipmapsAutoUpdate=w,t.setRenderTarget(n,5,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(p,m,d),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},Jl=class extends Fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Pu="\\[\\]\\.:\\/",yg=new RegExp("["+Pu+"]","g"),Iu="[^"+Pu+"]",vg="[^"+Pu.replace("\\.","")+"]",Mg=/((?:WC+[\/:])*)/.source.replace("WC",Iu),Sg=/(WCOD+)?/.source.replace("WCOD",vg),bg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Iu),Eg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Iu),wg=new RegExp("^"+Mg+Sg+bg+Eg+"$"),Tg=["material","materials","bones","map"],$h=class{constructor(t,e,n){let s=n||je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},je=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(yg,"")}static parseTrackName(t){let e=wg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Tg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let h=n(l.children);if(h)return h}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){de("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){de("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){de("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===u){u=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){de("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){de("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){de("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){de("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[s];if(a===void 0){let u=e.nodeName;de("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){de("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){de("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};je.Composite=$h;je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};je.prototype.GetterByBindingType=[je.prototype._getValue_direct,je.prototype._getValue_array,je.prototype._getValue_arrayElement,je.prototype._getValue_toArray];je.prototype.SetterByBindingTypeAndVersioning=[[je.prototype._setValue_direct,je.prototype._setValue_direct_setNeedsUpdate,je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[je.prototype._setValue_array,je.prototype._setValue_array_setNeedsUpdate,je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[je.prototype._setValue_arrayElement,je.prototype._setValue_arrayElement_setNeedsUpdate,je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[je.prototype._setValue_fromArray,je.prototype._setValue_fromArray_setNeedsUpdate,je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Uv=new Float32Array(1);var lf=new Fe,lo=class{constructor(t,e,n=0,s=1/0){this.ray=new Os(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new $r,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):de("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return lf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lf),this}intersectObject(t,e=!0,n=[]){return Kh(t,this,n,e),n.sort(cf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Kh(t[s],this,n,e);return n.sort(cf),n}};function cf(i,t){return i.distance-t.distance}function Kh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)Kh(r[a],t,e,!0)}}var sa=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=be(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(be(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var jh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var co=class extends Ai{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Lu(i,t,e,n){let s=Ag(n);switch(e){case xu:return i*t;case sc:return i*t/s.components*s.byteLength;case rc:return i*t/s.components*s.byteLength;case qs:return i*t*2/s.components*s.byteLength;case ac:return i*t*2/s.components*s.byteLength;case _u:return i*t*3/s.components*s.byteLength;case Ii:return i*t*4/s.components*s.byteLength;case oc:return i*t*4/s.components*s.byteLength;case fo:case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case mo:case go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cc:case uc:return Math.max(i,16)*Math.max(t,8)/4;case lc:case hc:return Math.max(i,8)*Math.max(t,8)/2;case dc:case fc:case mc:case gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case pc:case xo:case xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case vc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case bc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case wc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Pc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ic:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Lc:case Nc:case Dc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Uc:case Fc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case _o:case Oc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ag(i){switch(i){case Xn:case fu:return{byteLength:1,components:1};case la:case pu:case Pi:return{byteLength:2,components:1};case nc:case ic:return{byteLength:2,components:4};case Ci:case ec:case _i:return{byteLength:4,components:1};case mu:case gu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$l}}));typeof window<"u"&&(window.__THREE__?oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$l);function yp(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Rg(i){let t=new WeakMap;function e(l,h){let u=l.array,f=l.usage,p=u.byteLength,m=i.createBuffer();i.bindBuffer(h,m),i.bufferData(h,u,f),l.onUploadCallback();let d;if(u instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)d=i.HALF_FLOAT;else if(u instanceof Uint16Array)l.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=i.SHORT;else if(u instanceof Uint32Array)d=i.UNSIGNED_INT;else if(u instanceof Int32Array)d=i.INT;else if(u instanceof Int8Array)d=i.BYTE;else if(u instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,h,u){let f=h.array,p=h.updateRanges;if(i.bindBuffer(u,l),p.length===0)i.bufferSubData(u,0,f);else{p.sort((d,y)=>d.start-y.start);let m=0;for(let d=1;d<p.length;d++){let y=p[m],w=p[d];w.start<=y.start+y.count+1?y.count=Math.max(y.count,w.start+w.count-y.start):(++m,p[m]=w)}p.length=m+1;for(let d=0,y=p.length;d<y;d++){let w=p[d];i.bufferSubData(u,w.start*f.BYTES_PER_ELEMENT,f,w.start,w.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(i.deleteBuffer(h.buffer),t.delete(l))}function a(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,h),u.version=l.version}}return{get:s,remove:r,update:a}}var Cg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pg=`#ifdef USE_ALPHAHASH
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
#endif`,Ig=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ng=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ug=`#ifdef USE_AOMAP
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
#endif`,Fg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Og=`#ifdef USE_BATCHING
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
#endif`,Bg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gg=`#ifdef USE_IRIDESCENCE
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
#endif`,Vg=`#ifdef USE_BUMPMAP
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
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jg=`#define PI 3.141592653589793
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
} // validated`,Qg=`vec3 transformedNormal = objectNormal;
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
#endif`,t0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,e0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,n0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,i0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,s0="gl_FragColor = linearToOutputTexel( gl_FragColor );",r0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,a0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,l0=`#ifdef USE_ENVMAP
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
#endif`,c0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,h0=`#ifdef USE_ENVMAP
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
#endif`,u0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,d0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,f0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,p0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,m0=`#ifdef USE_GRADIENTMAP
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
}`,g0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,x0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,v0=`#ifdef USE_ENVMAP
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
#endif`,M0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,S0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,b0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,E0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,w0=`PhysicalMaterial material;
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
#endif`,T0=`uniform sampler2D dfgLUT;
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
}`,A0=`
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
#endif`,R0=`#if defined( RE_IndirectDiffuse )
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
#endif`,C0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,P0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,I0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,L0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,U0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,F0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,O0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,B0=`#if defined( USE_POINTS_UV )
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
#endif`,k0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,z0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,H0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,G0=`#if defined( USE_MORPHCOLORS )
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
#endif`,V0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W0=`#ifdef USE_MORPHTARGETS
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
#endif`,X0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Y0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,K0=`#ifdef USE_NORMALMAP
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
#endif`,j0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Q0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ex=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ix=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ax=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ox=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ux=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fx=`float getShadowMask() {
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
}`,px=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mx=`#ifdef USE_SKINNING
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
#endif`,gx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xx=`#ifdef USE_SKINNING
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
#endif`,_x=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sx=`#ifdef USE_TRANSMISSION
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
#endif`,bx=`#ifdef USE_TRANSMISSION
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
#endif`,Ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ax=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cx=`uniform sampler2D t2D;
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
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ix=`uniform float backgroundBlurriness;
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
}`,Lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dx=`#include <common>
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
}`,Ux=`#if DEPTH_PACKING == 3200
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
}`,Fx=`#define DISTANCE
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
}`,Ox=`#define DISTANCE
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
}`,Bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zx=`uniform float scale;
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
}`,Hx=`uniform vec3 diffuse;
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
}`,Gx=`#include <common>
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
}`,Vx=`uniform vec3 diffuse;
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
}`,Wx=`#define LAMBERT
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
}`,Xx=`#define LAMBERT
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
}`,qx=`#define MATCAP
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
}`,Yx=`#define MATCAP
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
}`,Zx=`#define NORMAL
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
}`,Jx=`#define NORMAL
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
}`,$x=`#define PHONG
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
}`,Kx=`#define PHONG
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
}`,jx=`#define STANDARD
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
}`,Qx=`#define STANDARD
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
}`,t_=`#define TOON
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
}`,e_=`#define TOON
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
}`,n_=`uniform float size;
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
}`,i_=`uniform vec3 diffuse;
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
}`,s_=`#include <common>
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
}`,r_=`uniform vec3 color;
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
}`,a_=`uniform float rotation;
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
}`,o_=`uniform vec3 diffuse;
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
}`,Ee={alphahash_fragment:Cg,alphahash_pars_fragment:Pg,alphamap_fragment:Ig,alphamap_pars_fragment:Lg,alphatest_fragment:Ng,alphatest_pars_fragment:Dg,aomap_fragment:Ug,aomap_pars_fragment:Fg,batching_pars_vertex:Og,batching_vertex:Bg,begin_vertex:kg,beginnormal_vertex:zg,bsdfs:Hg,iridescence_fragment:Gg,bumpmap_pars_fragment:Vg,clipping_planes_fragment:Wg,clipping_planes_pars_fragment:Xg,clipping_planes_pars_vertex:qg,clipping_planes_vertex:Yg,color_fragment:Zg,color_pars_fragment:Jg,color_pars_vertex:$g,color_vertex:Kg,common:jg,defaultnormal_vertex:Qg,displacementmap_pars_vertex:t0,displacementmap_vertex:e0,emissivemap_fragment:n0,emissivemap_pars_fragment:i0,colorspace_fragment:s0,colorspace_pars_fragment:r0,envmap_fragment:a0,envmap_common_pars_fragment:o0,envmap_pars_fragment:l0,envmap_pars_vertex:c0,envmap_physical_pars_fragment:v0,envmap_vertex:h0,fog_vertex:u0,fog_pars_vertex:d0,fog_fragment:f0,fog_pars_fragment:p0,gradientmap_pars_fragment:m0,lightmap_pars_fragment:g0,lights_lambert_fragment:x0,lights_lambert_pars_fragment:_0,lights_pars_begin:y0,lights_toon_fragment:M0,lights_toon_pars_fragment:S0,lights_phong_fragment:b0,lights_phong_pars_fragment:E0,lights_physical_fragment:w0,lights_physical_pars_fragment:T0,lights_fragment_begin:A0,lights_fragment_maps:R0,lights_fragment_end:C0,lightprobes_pars_fragment:P0,logdepthbuf_fragment:I0,logdepthbuf_pars_fragment:L0,logdepthbuf_pars_vertex:N0,logdepthbuf_vertex:D0,map_fragment:U0,map_pars_fragment:F0,map_particle_fragment:O0,map_particle_pars_fragment:B0,metalnessmap_fragment:k0,metalnessmap_pars_fragment:z0,morphinstance_vertex:H0,morphcolor_vertex:G0,morphnormal_vertex:V0,morphtarget_pars_vertex:W0,morphtarget_vertex:X0,normal_fragment_begin:q0,normal_fragment_maps:Y0,normal_pars_fragment:Z0,normal_pars_vertex:J0,normal_vertex:$0,normalmap_pars_fragment:K0,clearcoat_normal_fragment_begin:j0,clearcoat_normal_fragment_maps:Q0,clearcoat_pars_fragment:tx,iridescence_pars_fragment:ex,opaque_fragment:nx,packing:ix,premultiplied_alpha_fragment:sx,project_vertex:rx,dithering_fragment:ax,dithering_pars_fragment:ox,roughnessmap_fragment:lx,roughnessmap_pars_fragment:cx,shadowmap_pars_fragment:hx,shadowmap_pars_vertex:ux,shadowmap_vertex:dx,shadowmask_pars_fragment:fx,skinbase_vertex:px,skinning_pars_vertex:mx,skinning_vertex:gx,skinnormal_vertex:xx,specularmap_fragment:_x,specularmap_pars_fragment:yx,tonemapping_fragment:vx,tonemapping_pars_fragment:Mx,transmission_fragment:Sx,transmission_pars_fragment:bx,uv_pars_fragment:Ex,uv_pars_vertex:wx,uv_vertex:Tx,worldpos_vertex:Ax,background_vert:Rx,background_frag:Cx,backgroundCube_vert:Px,backgroundCube_frag:Ix,cube_vert:Lx,cube_frag:Nx,depth_vert:Dx,depth_frag:Ux,distance_vert:Fx,distance_frag:Ox,equirect_vert:Bx,equirect_frag:kx,linedashed_vert:zx,linedashed_frag:Hx,meshbasic_vert:Gx,meshbasic_frag:Vx,meshlambert_vert:Wx,meshlambert_frag:Xx,meshmatcap_vert:qx,meshmatcap_frag:Yx,meshnormal_vert:Zx,meshnormal_frag:Jx,meshphong_vert:$x,meshphong_frag:Kx,meshphysical_vert:jx,meshphysical_frag:Qx,meshtoon_vert:t_,meshtoon_frag:e_,points_vert:n_,points_frag:i_,shadow_vert:s_,shadow_frag:r_,sprite_vert:a_,sprite_frag:o_},Ht={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},Vi={basic:{uniforms:Nn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:Ee.meshbasic_vert,fragmentShader:Ee.meshbasic_frag},lambert:{uniforms:Nn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new _e(0)},envMapIntensity:{value:1}}]),vertexShader:Ee.meshlambert_vert,fragmentShader:Ee.meshlambert_frag},phong:{uniforms:Nn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphong_vert,fragmentShader:Ee.meshphong_frag},standard:{uniforms:Nn([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag},toon:{uniforms:Nn([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new _e(0)}}]),vertexShader:Ee.meshtoon_vert,fragmentShader:Ee.meshtoon_frag},matcap:{uniforms:Nn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:Ee.meshmatcap_vert,fragmentShader:Ee.meshmatcap_frag},points:{uniforms:Nn([Ht.points,Ht.fog]),vertexShader:Ee.points_vert,fragmentShader:Ee.points_frag},dashed:{uniforms:Nn([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ee.linedashed_vert,fragmentShader:Ee.linedashed_frag},depth:{uniforms:Nn([Ht.common,Ht.displacementmap]),vertexShader:Ee.depth_vert,fragmentShader:Ee.depth_frag},normal:{uniforms:Nn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:Ee.meshnormal_vert,fragmentShader:Ee.meshnormal_frag},sprite:{uniforms:Nn([Ht.sprite,Ht.fog]),vertexShader:Ee.sprite_vert,fragmentShader:Ee.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ee.background_vert,fragmentShader:Ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:Ee.backgroundCube_vert,fragmentShader:Ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ee.cube_vert,fragmentShader:Ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ee.equirect_vert,fragmentShader:Ee.equirect_frag},distance:{uniforms:Nn([Ht.common,Ht.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ee.distance_vert,fragmentShader:Ee.distance_frag},shadow:{uniforms:Nn([Ht.lights,Ht.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:Ee.shadow_vert,fragmentShader:Ee.shadow_frag}};Vi.physical={uniforms:Nn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag};var kc={r:0,b:0,g:0},l_=new Fe,vp=new xe;vp.set(-1,0,0,0,1,0,0,0,1);function c_(i,t,e,n,s,r){let a=new _e(0),l=s===!0?0:1,h,u,f=null,p=0,m=null;function d(R){let L=R.isScene===!0?R.background:null;if(L&&L.isTexture){let C=R.backgroundBlurriness>0;L=t.get(L,C)}return L}function y(R){let L=!1,C=d(R);C===null?_(a,l):C&&C.isColor&&(_(C,1),L=!0);let U=i.xr.getEnvironmentBlendMode();U==="additive"?e.buffers.color.setClear(0,0,0,1,r):U==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||L)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(R,L){let C=d(L);C&&C.isCubeTexture?(u===void 0&&(u=new ie(new Ri(1,1,1),new xi({name:"BackgroundCubeMaterial",uniforms:gr(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(U,I,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=C,u.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(l_.makeRotationFromEuler(L.backgroundRotation)).transpose(),C.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(vp),u.material.toneMapped=Pe.getTransfer(C.colorSpace)!==He,(f!==C||p!==C.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,f=C,p=C.version,m=i.toneMapping),u.layers.enableAll(),R.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(h===void 0&&(h=new ie(new hs(2,2),new xi({name:"BackgroundMaterial",uniforms:gr(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:Xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=C,h.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,h.material.toneMapped=Pe.getTransfer(C.colorSpace)!==He,C.matrixAutoUpdate===!0&&C.updateMatrix(),h.material.uniforms.uvTransform.value.copy(C.matrix),(f!==C||p!==C.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,f=C,p=C.version,m=i.toneMapping),h.layers.enableAll(),R.unshift(h,h.geometry,h.material,0,0,null))}function _(R,L){R.getRGB(kc,Cu(i)),e.buffers.color.setClear(kc.r,kc.g,kc.b,L,r)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(R,L=1){a.set(R),l=L,_(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(R){l=R,_(a,l)},render:y,addToRenderList:w,dispose:x}}function h_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,a=!1;function l(Z,K,lt,W,ot){let ht=!1,rt=p(Z,W,lt,K);r!==rt&&(r=rt,u(r.object)),ht=d(Z,W,lt,ot),ht&&y(Z,W,lt,ot),ot!==null&&t.update(ot,i.ELEMENT_ARRAY_BUFFER),(ht||a)&&(a=!1,C(Z,K,lt,W),ot!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(ot).buffer))}function h(){return i.createVertexArray()}function u(Z){return i.bindVertexArray(Z)}function f(Z){return i.deleteVertexArray(Z)}function p(Z,K,lt,W){let ot=W.wireframe===!0,ht=n[K.id];ht===void 0&&(ht={},n[K.id]=ht);let rt=Z.isInstancedMesh===!0?Z.id:0,Mt=ht[rt];Mt===void 0&&(Mt={},ht[rt]=Mt);let ct=Mt[lt.id];ct===void 0&&(ct={},Mt[lt.id]=ct);let _t=ct[ot];return _t===void 0&&(_t=m(h()),ct[ot]=_t),_t}function m(Z){let K=[],lt=[],W=[];for(let ot=0;ot<e;ot++)K[ot]=0,lt[ot]=0,W[ot]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:lt,attributeDivisors:W,object:Z,attributes:{},index:null}}function d(Z,K,lt,W){let ot=r.attributes,ht=K.attributes,rt=0,Mt=lt.getAttributes();for(let ct in Mt)if(Mt[ct].location>=0){let vt=ot[ct],Qt=ht[ct];if(Qt===void 0&&(ct==="instanceMatrix"&&Z.instanceMatrix&&(Qt=Z.instanceMatrix),ct==="instanceColor"&&Z.instanceColor&&(Qt=Z.instanceColor)),vt===void 0||vt.attribute!==Qt||Qt&&vt.data!==Qt.data)return!0;rt++}return r.attributesNum!==rt||r.index!==W}function y(Z,K,lt,W){let ot={},ht=K.attributes,rt=0,Mt=lt.getAttributes();for(let ct in Mt)if(Mt[ct].location>=0){let vt=ht[ct];vt===void 0&&(ct==="instanceMatrix"&&Z.instanceMatrix&&(vt=Z.instanceMatrix),ct==="instanceColor"&&Z.instanceColor&&(vt=Z.instanceColor));let Qt={};Qt.attribute=vt,vt&&vt.data&&(Qt.data=vt.data),ot[ct]=Qt,rt++}r.attributes=ot,r.attributesNum=rt,r.index=W}function w(){let Z=r.newAttributes;for(let K=0,lt=Z.length;K<lt;K++)Z[K]=0}function _(Z){x(Z,0)}function x(Z,K){let lt=r.newAttributes,W=r.enabledAttributes,ot=r.attributeDivisors;lt[Z]=1,W[Z]===0&&(i.enableVertexAttribArray(Z),W[Z]=1),ot[Z]!==K&&(i.vertexAttribDivisor(Z,K),ot[Z]=K)}function R(){let Z=r.newAttributes,K=r.enabledAttributes;for(let lt=0,W=K.length;lt<W;lt++)K[lt]!==Z[lt]&&(i.disableVertexAttribArray(lt),K[lt]=0)}function L(Z,K,lt,W,ot,ht,rt){rt===!0?i.vertexAttribIPointer(Z,K,lt,ot,ht):i.vertexAttribPointer(Z,K,lt,W,ot,ht)}function C(Z,K,lt,W){w();let ot=W.attributes,ht=lt.getAttributes(),rt=K.defaultAttributeValues;for(let Mt in ht){let ct=ht[Mt];if(ct.location>=0){let _t=ot[Mt];if(_t===void 0&&(Mt==="instanceMatrix"&&Z.instanceMatrix&&(_t=Z.instanceMatrix),Mt==="instanceColor"&&Z.instanceColor&&(_t=Z.instanceColor)),_t!==void 0){let vt=_t.normalized,Qt=_t.itemSize,fe=t.get(_t);if(fe===void 0)continue;let mt=fe.buffer,kt=fe.type,Zt=fe.bytesPerElement,Dt=kt===i.INT||kt===i.UNSIGNED_INT||_t.gpuType===ec;if(_t.isInterleavedBufferAttribute){let At=_t.data,he=At.isInterleavedBuffer===!0?At.stride:At.itemSize,rn=_t.offset;if(At.isInstancedInterleavedBuffer||At.isInstancedBufferAttribute){for(let Vt=0;Vt<ct.locationSize;Vt++)x(ct.location+Vt,At.meshPerAttribute);Z.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let Vt=0;Vt<ct.locationSize;Vt++)_(ct.location+Vt);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let Vt=0;Vt<ct.locationSize;Vt++)L(ct.location+Vt,Qt/ct.locationSize,kt,vt,he*Zt,(rn+Qt/ct.locationSize*Vt)*Zt,Dt)}else{if(_t.isInstancedBufferAttribute){for(let At=0;At<ct.locationSize;At++)x(ct.location+At,_t.meshPerAttribute);Z.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let At=0;At<ct.locationSize;At++)_(ct.location+At);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let At=0;At<ct.locationSize;At++)L(ct.location+At,Qt/ct.locationSize,kt,vt,Qt*Zt,Qt/ct.locationSize*At*Zt,Dt)}}else if(rt!==void 0){let vt=rt[Mt];if(vt!==void 0)switch(vt.length){case 2:i.vertexAttrib2fv(ct.location,vt);break;case 3:i.vertexAttrib3fv(ct.location,vt);break;case 4:i.vertexAttrib4fv(ct.location,vt);break;default:i.vertexAttrib1fv(ct.location,vt)}}}}R()}function U(){$();for(let Z in n){let K=n[Z];for(let lt in K){let W=K[lt];for(let ot in W){let ht=W[ot];for(let rt in ht)f(ht[rt].object),delete ht[rt];delete W[ot]}}delete n[Z]}}function I(Z){if(n[Z.id]===void 0)return;let K=n[Z.id];for(let lt in K){let W=K[lt];for(let ot in W){let ht=W[ot];for(let rt in ht)f(ht[rt].object),delete ht[rt];delete W[ot]}}delete n[Z.id]}function v(Z){for(let K in n){let lt=n[K];for(let W in lt){let ot=lt[W];if(ot[Z.id]===void 0)continue;let ht=ot[Z.id];for(let rt in ht)f(ht[rt].object),delete ht[rt];delete ot[Z.id]}}}function A(Z){for(let K in n){let lt=n[K],W=Z.isInstancedMesh===!0?Z.id:0,ot=lt[W];if(ot!==void 0){for(let ht in ot){let rt=ot[ht];for(let Mt in rt)f(rt[Mt].object),delete rt[Mt];delete ot[ht]}delete lt[W],Object.keys(lt).length===0&&delete n[K]}}}function $(){G(),a=!0,r!==s&&(r=s,u(r.object))}function G(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:$,resetDefaultState:G,dispose:U,releaseStatesOfGeometry:I,releaseStatesOfObject:A,releaseStatesOfProgram:v,initAttributes:w,enableAttribute:_,disableUnusedAttributes:R}}function u_(i,t,e){let n;function s(h){n=h}function r(h,u){i.drawArrays(n,h,u),e.update(u,n,1)}function a(h,u,f){f!==0&&(i.drawArraysInstanced(n,h,u,f),e.update(u,n,f))}function l(h,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,u,0,f);let m=0;for(let d=0;d<f;d++)m+=u[d];e.update(m,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function d_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Ii&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(v){let A=v===Pi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Xn&&v!==_i&&!A&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",f=h(u);f!==u&&(oe("WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),R=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),L=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=i.getParameter(i.MAX_SAMPLES),I=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:m,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:y,maxTextureSize:w,maxCubemapSize:_,maxAttributes:x,maxVertexUniforms:R,maxVaryings:L,maxFragmentUniforms:C,maxSamples:U,samples:I}}function f_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ti,l=new xe,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(p,m){let d=p.length!==0||m||n!==0||s;return s=m,n=p.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,m){e=f(p,m,0)},this.setState=function(p,m,d){let y=p.clippingPlanes,w=p.clipIntersection,_=p.clipShadows,x=i.get(p);if(!s||y===null||y.length===0||r&&!_)r?f(null):u();else{let R=r?0:n,L=R*4,C=x.clippingState||null;h.value=C,C=f(y,m,L,d);for(let U=0;U!==L;++U)C[U]=e[U];x.clippingState=C,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=R}};function u(){h.value!==e&&(h.value=e,h.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(p,m,d,y){let w=p!==null?p.length:0,_=null;if(w!==0){if(_=h.value,y!==!0||_===null){let x=d+w*4,R=m.matrixWorldInverse;l.getNormalMatrix(R),(_===null||_.length<x)&&(_=new Float32Array(x));for(let L=0,C=d;L!==w;++L,C+=4)a.copy(p[L]).applyMatrix4(R,l),a.normal.toArray(_,C),_[C+3]=a.constant}h.value=_,h.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,_}}var Mo=class extends ii{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Qa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ri(5,5,5),r=new xi({name:"CubemapFromEquirect",uniforms:gr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:dr});r.uniforms.tEquirect.value=e;let a=new ie(s,r),l=e.minFilter;return e.minFilter===ds&&(e.minFilter=On),new ia(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},jf=256,p_=3,m_=20,Mp=256,Sp=16,g_=3,x_=new V,__=new _e,ua=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ia(1,10,null),this._boxMesh=new ie(new Ri(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=x_}=r,h=this._renderer;this._setSize(a);let u=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let p=h.autoClear,m=h.autoClearColor,d=h.autoClearDepth,y=h.autoClearStencil,w=t.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,w===null&&(t.background=h.getClearColor(__));let _=new ia(n,s,f);return _.position.copy(l),_.update(h,t),h.autoClear=p,h.autoClearColor=m,h.autoClearDepth=d,h.autoClearStencil=y,t.background=w,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(u,e)),this._applyPMREM(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ep(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(jf,wu(t))}_fromTexture(t,e){t.mapping===pr||t.mapping===oa?this._setSize(t.image.length===0?jf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Qf(t,!1,!1),n=Math.log2(t)-p_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Qf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===pr||t.mapping===oa?(this._cubemapMaterial===null&&(this._cubemapMaterial=ep()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=y_(),this._integrationMaterial=v_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Sp);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-g_)r.roughness.value=l,this._renderCube(t,a,this._integrationMaterial);else{let h=l>0?Math.log2(e)+.5*Math.log2(6/(Mp*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=h,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=M_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Qf(i,t,e){return new Mo(i,{minFilter:ds,generateMipmaps:t,type:Pi,colorSpace:Wa,depthBuffer:e})}function So(i,t,e){return new xi({name:i,uniforms:t,vertexShader:Ee.cube_vert,fragmentShader:e,side:wn,blending:dr,depthTest:!1,depthWrite:!1})}function y_(){return So("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Mp}u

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
	`)}function v_(){return So("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sp}},`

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
	`)}function M_(){return So("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${m_}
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
	`)}function tp(){return So("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ep(){return So("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function S_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(m,d=!1){return m==null?null:d?a(m):r(m)}function r(m){if(m&&m.isTexture){let d=m.mapping;if(d===jl||d===Ql)if(t.has(m)){let y=t.get(m).texture;return l(y,m.mapping)}else{let y=m.image;if(y&&y.height>0){let w=new Mo(y.height);return w.fromEquirectangularTexture(i,m),t.set(m,w),m.addEventListener("dispose",u),l(w.texture,m.mapping)}else return null}}return m}function a(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let d=m.mapping,y=d===jl||d===Ql,w=d===pr||d===oa;if(y||w){let _=e.get(m),x=_!==void 0?_.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==x)return n===null&&(n=new ua(i)),_=y?n.fromEquirectangular(m,_):n.fromCubemap(m,_),_.texture.pmremVersion=m.pmremVersion,e.set(m,_),_.texture;if(_!==void 0)return _.texture;{let R=m.image;return y&&R&&R.height>0||w&&R&&h(R)?(n===null&&(n=new ua(i)),_=y?n.fromEquirectangular(m):n.fromCubemap(m),_.texture.pmremVersion=m.pmremVersion,e.set(m,_),m.addEventListener("dispose",f),_.texture):null}}}return m}function l(m,d){return d===jl?m.mapping=pr:d===Ql&&(m.mapping=oa),m}function h(m){let d=0,y=6;for(let w=0;w<y;w++)m[w]!==void 0&&d++;return d===y}function u(m){let d=m.target;d.removeEventListener("dispose",u);let y=t.get(d);y!==void 0&&(t.delete(d),y.dispose())}function f(m){let d=m.target;d.removeEventListener("dispose",f);let y=e.get(d);y!==void 0&&(e.delete(d),y.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function b_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ba("WebGLRenderer: "+n+" extension not supported."),s}}}function E_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(y=>delete s[y]);function l(y){h(y.target)}function h(y){y.index!==null&&t.remove(y.index);for(let _ in y.attributes)t.remove(y.attributes[_]);y.removeEventListener("dispose",l),delete s[y.id],a.unregister(y);let w=r.get(y);w&&(t.remove(w),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,e.memory.geometries--}function u(y,w){return s[w.id]!==void 0||(w.addEventListener("dispose",l),s[w.id]=new WeakRef(w),a.register(w,w.id,w),e.memory.geometries++),w}function f(y){let w=y.attributes;for(let _ in w)t.update(w[_],i.ARRAY_BUFFER)}function p(y){let w=y.index,_=y.attributes.position,x=0;if(_===void 0)return;let R=w!==null?w.array.length:_.array.length/3-1,L=_.count>=65535?Ja:Za,C=new L(Math.ceil(R/3)*6,1),U=C.array;if(w!==null){let v=w.array;x=w.version;for(let A=0,$=0;A<R;A+=3){let G=v[A+0],Z=v[A+1],K=v[A+2];U[$++]=G,U[$++]=Z,U[$++]=Z,U[$++]=K,U[$++]=K,U[$++]=G}}else{x=_.version;for(let v=0,A=0;v<R;v+=3){let $=v+0,G=v+1,Z=v+2;U[A++]=$,U[A++]=G,U[A++]=G,U[A++]=Z,U[A++]=Z,U[A++]=$}}C.version=x;let I=r.get(y);I&&t.remove(I),r.set(y,C)}function m(y){let w=r.get(y);if(w){let _=y.index;_!==null&&w.version<_.version&&p(y)}else p(y);return r.get(y)}function d(){for(let y in s){let w=s[y].deref();w!==void 0&&h(w)}}return{get:u,update:f,getWireframeAttribute:m,dispose:d}}function w_(i,t,e){let n;function s(p){n=p}let r,a;function l(p){r=p.type,a=p.bytesPerElement}function h(p,m){i.drawElements(n,m,r,p*a),e.update(m,n,1)}function u(p,m,d){d!==0&&(i.drawElementsInstanced(n,m,r,p*a,d),e.update(m,n,d))}function f(p,m,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,p,0,d);let w=0;for(let _=0;_<d;_++)w+=m[_];e.update(w,n,1)}this.setMode=s,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function T_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:de("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function A_(i,t,e){let n=new WeakMap,s=new en;function r(a,l,h){let u=a.morphTargetInfluences,f=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,p=f!==void 0?f.length:0,m=n.get(l);if(m===void 0||m.count!==p){let $=function(){v.dispose(),n.delete(l),l.removeEventListener("dispose",$)};m!==void 0&&m.texture.dispose();let d=l.morphAttributes.position!==void 0,y=l.morphAttributes.normal!==void 0,w=l.morphAttributes.color!==void 0,_=l.morphAttributes.position||[],x=l.morphAttributes.normal||[],R=l.morphAttributes.color||[],L=0;d===!0&&(L=1),y===!0&&(L=2),w===!0&&(L=3);let C=l.attributes.position.count*L,U=1;C>t.maxTextureSize&&(U=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);let I=new Float32Array(C*U*4*p),v=new Ya(I,C,U,p);v.type=_i,v.needsUpdate=!0;let A=L*4;for(let G=0;G<p;G++){let Z=_[G],K=x[G],lt=R[G],W=C*U*4*G;for(let ot=0;ot<Z.count;ot++){let ht=ot*A;d===!0&&(s.fromBufferAttribute(Z,ot),I[W+ht+0]=s.x,I[W+ht+1]=s.y,I[W+ht+2]=s.z,I[W+ht+3]=0),y===!0&&(s.fromBufferAttribute(K,ot),I[W+ht+4]=s.x,I[W+ht+5]=s.y,I[W+ht+6]=s.z,I[W+ht+7]=0),w===!0&&(s.fromBufferAttribute(lt,ot),I[W+ht+8]=s.x,I[W+ht+9]=s.y,I[W+ht+10]=s.z,I[W+ht+11]=lt.itemSize===4?s.w:1)}}m={count:p,texture:v,size:new Yt(C,U)},n.set(l,m),l.addEventListener("dispose",$)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let w=0;w<u.length;w++)d+=u[w];let y=l.morphTargetsRelative?1:1-d;h.getUniforms().setValue(i,"morphTargetBaseInfluence",y),h.getUniforms().setValue(i,"morphTargetInfluences",u)}h.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),h.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function R_(i,t,e,n,s){let r=new WeakMap;function a(u){let f=s.render.frame,p=u.geometry,m=t.get(u,p);if(r.get(m)!==f&&(t.update(m),r.set(m,f)),u.isInstancedMesh&&(u.hasEventListener("dispose",h)===!1&&u.addEventListener("dispose",h),r.get(u)!==f&&(e.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,i.ARRAY_BUFFER),r.set(u,f))),u.isSkinnedMesh){let d=u.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return m}function l(){r=new WeakMap}function h(u){let f=u.target;f.removeEventListener("dispose",h),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:l}}var C_={[au]:"LINEAR_TONE_MAPPING",[ou]:"REINHARD_TONE_MAPPING",[lu]:"CINEON_TONE_MAPPING",[ho]:"ACES_FILMIC_TONE_MAPPING",[hu]:"AGX_TONE_MAPPING",[uu]:"NEUTRAL_TONE_MAPPING",[cu]:"CUSTOM_TONE_MAPPING"};function P_(i,t,e,n,s,r){let a=new ii(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,h=null,u=null,f=new En;f.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Ve([0,2,0,0,2,0],2));let p=new Ul({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new ie(f,p),d=new oo(-1,1,1,-1,0,1),y=null,w=null,_=!1,x,R=null,L=[],C=!1;this.setSize=function(U,I){a.setSize(U,I),l!==null&&l.setSize(U,I),h!==null&&h.setSize(U,I);for(let v=0;v<L.length;v++){let A=L[v];A.setSize&&A.setSize(U,I)}},this.setEffects=function(U){L=U,C=L.length>0&&L[0].isRenderPass===!0;let I=a.width,v=a.height;L.length>0&&l===null&&(l=new ii(I,v,{type:Pi,depthBuffer:!1,stencilBuffer:!1}),h=new ii(I,v,{type:Pi,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&L.some($=>$.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&u===null&&(u=new cs(I,v),r===!0&&(u.format=fs,u.type=mr)),a.dispose(),a.depthTexture=A?u:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let $=0;$<L.length;$++){let G=L[$];G.setSize&&G.setSize(I,v),A&&G.needsDepthTexture===!0&&G.setDepthTexture&&G.setDepthTexture(u)}},this.begin=function(U,I){if(_||U.toneMapping===Hi&&L.length===0)return!1;if(R=I,I!==null){let v=I.width,A=I.height;(a.width!==v||a.height!==A)&&this.setSize(v,A)}return C===!1&&U.setRenderTarget(a),x=U.toneMapping,U.toneMapping=Hi,!0},this.hasRenderPass=function(){return C},this.end=function(U,I){U.toneMapping=x,_=!0;let v=a,A=l;for(let $=0;$<L.length;$++){let G=L[$];G.enabled!==!1&&(G.render(U,A,v,I),G.needsSwap!==!1&&(v=A,A=A===l?h:l))}if(y!==U.outputColorSpace||w!==U.toneMapping){y=U.outputColorSpace,w=U.toneMapping,p.defines={},Pe.getTransfer(y)===He&&(p.defines.SRGB_TRANSFER="");let $=C_[w];$&&(p.defines[$]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=v.texture,U.setRenderTarget(R),U.render(m,d),R=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),f.dispose(),p.dispose()}}var bp=new Bn,Ep=new cs(1,1),wp=new to(1),Tp=new Ya,Ap=new El,Rp=new Qa,np=[],ip=[],sp=new Float32Array(16),rp=new Float32Array(9),ap=new Float32Array(4);function da(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=np[s];if(r===void 0&&(r=new Float32Array(s),np[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function _n(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function yn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Gc(i,t){let e=ip[t];e===void 0&&(e=new Int32Array(t),ip[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function I_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;i.uniform2fv(this.addr,t),yn(e,t)}}function N_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_n(e,t))return;i.uniform3fv(this.addr,t),yn(e,t)}}function D_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;i.uniform4fv(this.addr,t),yn(e,t)}}function U_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),yn(e,t)}else{if(_n(e,n))return;ap.set(n),i.uniformMatrix2fv(this.addr,!1,ap),yn(e,n)}}function F_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),yn(e,t)}else{if(_n(e,n))return;rp.set(n),i.uniformMatrix3fv(this.addr,!1,rp),yn(e,n)}}function O_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),yn(e,t)}else{if(_n(e,n))return;sp.set(n),i.uniformMatrix4fv(this.addr,!1,sp),yn(e,n)}}function B_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function k_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;i.uniform2iv(this.addr,t),yn(e,t)}}function z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;i.uniform3iv(this.addr,t),yn(e,t)}}function H_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;i.uniform4iv(this.addr,t),yn(e,t)}}function G_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function V_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;i.uniform2uiv(this.addr,t),yn(e,t)}}function W_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;i.uniform3uiv(this.addr,t),yn(e,t)}}function X_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;i.uniform4uiv(this.addr,t),yn(e,t)}}function Vc(i){return i.version===0&&(i.compareFunction=Mu,i.needsUpdate=!0),i}function q_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Vc(Ep):r=bp,e.setTexture2D(t||r,s)}function Y_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ap,s)}function Z_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Vc(wp):r=Rp,e.setTextureCube(t||r,s)}function J_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Tp,s)}function $_(i){switch(i){case 5126:return I_;case 35664:return L_;case 35665:return N_;case 35666:return D_;case 35674:return U_;case 35675:return F_;case 35676:return O_;case 5124:case 35670:return B_;case 35667:case 35671:return k_;case 35668:case 35672:return z_;case 35669:case 35673:return H_;case 5125:return G_;case 36294:return V_;case 36295:return W_;case 36296:return X_;case 35678:case 36198:case 36298:case 36306:case 35682:return q_;case 35679:case 36299:case 36307:return Y_;case 35680:case 36300:case 36308:case 36293:return Z_;case 36289:case 36303:case 36311:case 36292:return J_}}function K_(i,t){i.uniform1fv(this.addr,t)}function j_(i,t){let e=da(t,this.size,2);i.uniform2fv(this.addr,e)}function Q_(i,t){let e=da(t,this.size,3);i.uniform3fv(this.addr,e)}function ty(i,t){let e=da(t,this.size,4);i.uniform4fv(this.addr,e)}function ey(i,t){let e=da(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ny(i,t){let e=da(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function iy(i,t){let e=da(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function sy(i,t){i.uniform1iv(this.addr,t)}function ry(i,t){i.uniform2iv(this.addr,t)}function ay(i,t){i.uniform3iv(this.addr,t)}function oy(i,t){i.uniform4iv(this.addr,t)}function ly(i,t){i.uniform1uiv(this.addr,t)}function cy(i,t){i.uniform2uiv(this.addr,t)}function hy(i,t){i.uniform3uiv(this.addr,t)}function uy(i,t){i.uniform4uiv(this.addr,t)}function dy(i,t,e){let n=this.cache,s=t.length,r=Gc(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Vc(Ep):a=bp;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function fy(i,t,e){let n=this.cache,s=t.length,r=Gc(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ap,r[a])}function py(i,t,e){let n=this.cache,s=t.length,r=Gc(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Vc(wp):a=Rp;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function my(i,t,e){let n=this.cache,s=t.length,r=Gc(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Tp,r[a])}function gy(i){switch(i){case 5126:return K_;case 35664:return j_;case 35665:return Q_;case 35666:return ty;case 35674:return ey;case 35675:return ny;case 35676:return iy;case 5124:case 35670:return sy;case 35667:case 35671:return ry;case 35668:case 35672:return ay;case 35669:case 35673:return oy;case 5125:return ly;case 36294:return cy;case 36295:return hy;case 36296:return uy;case 35678:case 36198:case 36298:case 36306:case 35682:return dy;case 35679:case 36299:case 36307:return fy;case 35680:case 36300:case 36308:case 36293:return py;case 36289:case 36303:case 36311:case 36292:return my}}var Uu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$_(e.type)}},Fu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gy(e.type)}},Ou=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Nu=/(\w+)(\])?(\[|\.)?/g;function op(i,t){i.seq.push(t),i.map[t.id]=t}function xy(i,t,e){let n=i.name,s=n.length;for(Nu.lastIndex=0;;){let r=Nu.exec(n),a=Nu.lastIndex,l=r[1],h=r[2]==="]",u=r[3];if(h&&(l=l|0),u===void 0||u==="["&&a+2===s){op(e,u===void 0?new Uu(l,i,t):new Fu(l,i,t));break}else{let p=e.map[l];p===void 0&&(p=new Ou(l),op(e,p)),e=p}}}var ha=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),h=t.getUniformLocation(e,l.name);xy(l,h,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],h=n[l.id];h.needsUpdate!==!1&&l.setValue(t,h.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function lp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var _y=37297,yy=0;function vy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var cp=new xe;function My(i){Pe._getMatrix(cp,Pe.workingColorSpace,i);let t=`mat3( ${cp.elements.map(e=>e.toFixed(4))} )`;switch(Pe.getTransfer(i)){case Xa:return[t,"LinearTransferOETF"];case He:return[t,"sRGBTransferOETF"];default:return oe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function hp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+vy(i.getShaderSource(t),l)}else return r}function Sy(i,t){let e=My(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var by={[au]:"Linear",[ou]:"Reinhard",[lu]:"Cineon",[ho]:"ACESFilmic",[hu]:"AgX",[uu]:"Neutral",[cu]:"Custom"};function Ey(i,t){let e=by[t];return e===void 0?(oe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var zc=new V;function wy(){Pe.getLuminanceCoefficients(zc);let i=zc.x.toFixed(4),t=zc.y.toFixed(4),e=zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ty(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vo).join(`
`)}function Ay(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ry(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function vo(i){return i!==""}function up(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function dp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Cy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bu(i){return i.replace(Cy,Py)}function Py(i,t){let e=Ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Bu(e)}var Iy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fp(i){return i.replace(Iy,Ly)}function Ly(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Ny={[ur]:"SHADOWMAP_TYPE_PCF",[ra]:"SHADOWMAP_TYPE_VSM"};function Dy(i){return Ny[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Uy={[oa]:"ENVMAP_MODE_REFRACTION"};function Fy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Uy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Oy={[ru]:"ENVMAP_BLENDING_MULTIPLY",[Pf]:"ENVMAP_BLENDING_MIX",[If]:"ENVMAP_BLENDING_ADD"};function By(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Oy[i.combine]||"ENVMAP_BLENDING_NONE"}function ky(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,h=Dy(e),u=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Fy(e),p=By(e),m=Ty(e),d=Ay(r),y=s.createProgram(),w,_,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(w=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(vo).join(`
`),w.length>0&&(w+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(vo).join(`
`),_.length>0&&(_+=`
`)):(w=[pp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vo).join(`
`),_=[pp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hi?"#define TONE_MAPPING":"",e.toneMapping!==Hi?Ee.tonemapping_pars_fragment:"",e.toneMapping!==Hi?Ey("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ee.colorspace_pars_fragment,Sy("linearToOutputTexel",e.outputColorSpace),wy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vo).join(`
`)),a=Bu(a),a=up(a,e),a=dp(a,e),l=Bu(l),l=up(l,e),l=dp(l,e),a=fp(a),l=fp(l),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,w=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,_=["#define varying in",e.glslVersion===Su?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let R=x+w+a,L=x+_+l,C=lp(s,s.VERTEX_SHADER,R),U=lp(s,s.FRAGMENT_SHADER,L);s.attachShader(y,C),s.attachShader(y,U),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function I(G){if(i.debug.checkShaderErrors){let Z=s.getProgramInfoLog(y)||"",K=s.getShaderInfoLog(C)||"",lt=s.getShaderInfoLog(U)||"",W=Z.trim(),ot=K.trim(),ht=lt.trim(),rt=!0,Mt=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(rt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,C,U);else{let ct=hp(s,C,"vertex"),_t=hp(s,U,"fragment");de("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+W+`
`+ct+`
`+_t)}else W!==""?oe("WebGLProgram: Program Info Log:",W):(ot===""||ht==="")&&(Mt=!1);Mt&&(G.diagnostics={runnable:rt,programLog:W,vertexShader:{log:ot,prefix:w},fragmentShader:{log:ht,prefix:_}})}s.deleteShader(C),s.deleteShader(U),v=new ha(s,y),A=Ry(s,y)}let v;this.getUniforms=function(){return v===void 0&&I(this),v};let A;this.getAttributes=function(){return A===void 0&&I(this),A};let $=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return $===!1&&($=s.getProgramParameter(y,_y)),$},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=yy++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=C,this.fragmentShader=U,this}var zy=0,ku=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new zu(t),e.set(t,n)),n}},zu=class{constructor(t){this.id=zy++,this.code=t,this.usedTimes=0}};function Hy(i){return i===qs||i===xo||i===_o}function Gy(i,t,e,n,s,r){let a=new $r,l=new ku,h=new Set,u=[],f=new Map,p=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return h.add(v),v===0?"uv":`uv${v}`}function y(v,A,$,G,Z,K){let lt=G.fog,W=Z.geometry,ot=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?G.environment:null,ht=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,rt=t.get(v.envMap||ot,ht),Mt=m[v.type],ct=n.precision;v.precision!==null&&(ct=n.getMaxPrecision(v.precision),ct!==v.precision&&oe("WebGLProgram.getParameters:",v.precision,"not supported, using",ct,"instead."));let _t=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,vt=_t!==void 0?_t.length:0,Qt=0;W.morphAttributes.position!==void 0&&(Qt=1),W.morphAttributes.normal!==void 0&&(Qt=2),W.morphAttributes.color!==void 0&&(Qt=3);let fe,mt,kt,Zt;if(Mt){let Bt=Vi[Mt];fe=Bt.vertexShader,mt=Bt.fragmentShader}else{fe=v.vertexShader,mt=v.fragmentShader;let Bt=l.getVertexShaderStage(v),Te=l.getFragmentShaderStage(v);l.update(v,Bt,Te),kt=Bt.id,Zt=Te.id}let Dt=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),he=Z.isInstancedMesh===!0,rn=Z.isBatchedMesh===!0,Vt=!!v.map,le=!!v.matcap,Oe=!!rt,pe=Oe&&rt.isPMREMTexture===!0,Kt=!!v.aoMap,me=!!v.lightMap,an=!!v.bumpMap&&v.wireframe===!1,$e=!!v.normalMap,zn=!!v.displacementMap,Ke=!!v.emissiveMap,pn=!!v.metalnessMap,Tn=!!v.roughnessMap,Dn=v.anisotropy>0,k=v.clearcoat>0,Un=v.diffuseRoughness>0,te=v.dispersion>0,ce=v.retroreflectivity>0,Rt=v.iridescence>0,Ye=v.sheen>0,ee=v.transmission>0,re=Dn&&!!v.anisotropyMap,P=k&&!!v.clearcoatMap,S=k&&!!v.clearcoatNormalMap,it=k&&!!v.clearcoatRoughnessMap,St=Un&&!!v.diffuseRoughnessMap,gt=Rt&&!!v.iridescenceMap,Ct=Rt&&!!v.iridescenceThicknessMap,Ut=Ye&&!!v.sheenColorMap,ut=Ye&&!!v.sheenRoughnessMap,dt=!!v.specularMap,Lt=!!v.specularColorMap,D=!!v.specularIntensityMap,tt=ee&&!!v.transmissionMap,et=ee&&!!v.thicknessMap,xt=!!v.gradientMap,Et=!!v.alphaMap,It=v.alphaTest>0,ne=!!v.alphaHash,ye=!!v.extensions,ft=Hi;v.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(ft=i.toneMapping);let Pt=pe?rt.isCompressedCubeTexture?rt.image[0].mipmaps:rt.mipmaps:null,ae={shaderID:Mt,shaderType:v.type,shaderName:v.name,vertexShader:fe,fragmentShader:mt,defines:v.defines,customVertexShaderID:kt,customFragmentShaderID:Zt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:ct,batching:rn,batchingColor:rn&&Z._colorsTexture!==null,instancing:he,instancingColor:he&&Z.instanceColor!==null,instancingMorph:he&&Z.morphTexture!==null,outputColorSpace:Dt===null?i.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:Pe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Vt,matcap:le,envMap:Oe,envMapMode:Oe&&rt.mapping,envMapPMREM:pe,envMapMaxLod:pe?Pt.length-1:null,envMapSize:pe?Pt[0].width:null,aoMap:Kt,lightMap:me,bumpMap:an,normalMap:$e,displacementMap:zn,emissiveMap:Ke,normalMapObjectSpace:$e&&v.normalMapType===Df,normalMapTangentSpace:$e&&v.normalMapType===Bc,packedNormalMap:$e&&v.normalMapType===Bc&&Hy(v.normalMap.format),metalnessMap:pn,roughnessMap:Tn,anisotropy:Dn,anisotropyMap:re,clearcoat:k,clearcoatMap:P,clearcoatNormalMap:S,clearcoatRoughnessMap:it,diffuseRoughness:Un,diffuseRoughnessMap:St,dispersion:te,retroreflection:ce,iridescence:Rt,iridescenceMap:gt,iridescenceThicknessMap:Ct,sheen:Ye,sheenColorMap:Ut,sheenRoughnessMap:ut,specularMap:dt,specularColorMap:Lt,specularIntensityMap:D,transmission:ee,transmissionMap:tt,thicknessMap:et,gradientMap:xt,opaque:v.transparent===!1&&v.blending===aa&&v.alphaToCoverage===!1,alphaMap:Et,alphaTest:It,alphaHash:ne,combine:v.combine,mapUv:Vt&&d(v.map.channel),aoMapUv:Kt&&d(v.aoMap.channel),lightMapUv:me&&d(v.lightMap.channel),bumpMapUv:an&&d(v.bumpMap.channel),normalMapUv:$e&&d(v.normalMap.channel),displacementMapUv:zn&&d(v.displacementMap.channel),emissiveMapUv:Ke&&d(v.emissiveMap.channel),metalnessMapUv:pn&&d(v.metalnessMap.channel),roughnessMapUv:Tn&&d(v.roughnessMap.channel),anisotropyMapUv:re&&d(v.anisotropyMap.channel),clearcoatMapUv:P&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:St&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:gt&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:ut&&d(v.sheenRoughnessMap.channel),specularMapUv:dt&&d(v.specularMap.channel),specularColorMapUv:Lt&&d(v.specularColorMap.channel),specularIntensityMapUv:D&&d(v.specularIntensityMap.channel),transmissionMapUv:tt&&d(v.transmissionMap.channel),thicknessMapUv:et&&d(v.thicknessMap.channel),alphaMapUv:Et&&d(v.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&($e||Dn),vertexNormals:!!W.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!W.attributes.uv&&(Vt||Et),fog:!!lt,useFog:v.fog===!0,fogExp2:!!lt&&lt.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||W.attributes.normal===void 0&&$e===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:At,skinning:Z.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Qt,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:K.filter(Bt=>Bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&$.length>0,shadowMapType:i.shadowMap.type,toneMapping:ft,decodeVideoTexture:Vt&&v.map.isVideoTexture===!0&&Pe.getTransfer(v.map.colorSpace)===He,decodeVideoTextureEmissive:Ke&&v.emissiveMap.isVideoTexture===!0&&Pe.getTransfer(v.emissiveMap.colorSpace)===He,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===kn,flipSided:v.side===wn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ye&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&v.extensions.multiDraw===!0||rn)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ae.vertexUv1s=h.has(1),ae.vertexUv2s=h.has(2),ae.vertexUv3s=h.has(3),h.clear(),ae}function w(v){let A=[];if(v.shaderID?A.push(v.shaderID):(A.push(v.customVertexShaderID),A.push(v.customFragmentShaderID)),v.defines!==void 0)for(let $ in v.defines)A.push($),A.push(v.defines[$]);return v.isRawShaderMaterial===!1&&(_(A,v),x(A,v),A.push(i.outputColorSpace)),A.push(v.customProgramCacheKey),A.join()}function _(v,A){v.push(A.precision),v.push(A.outputColorSpace),v.push(A.envMapMode),v.push(A.envMapPMREM),v.push(A.envMapMaxLod),v.push(A.envMapSize),v.push(A.mapUv),v.push(A.alphaMapUv),v.push(A.lightMapUv),v.push(A.aoMapUv),v.push(A.bumpMapUv),v.push(A.normalMapUv),v.push(A.displacementMapUv),v.push(A.emissiveMapUv),v.push(A.metalnessMapUv),v.push(A.roughnessMapUv),v.push(A.anisotropyMapUv),v.push(A.clearcoatMapUv),v.push(A.clearcoatNormalMapUv),v.push(A.clearcoatRoughnessMapUv),v.push(A.diffuseRoughnessMapUv),v.push(A.iridescenceMapUv),v.push(A.iridescenceThicknessMapUv),v.push(A.sheenColorMapUv),v.push(A.sheenRoughnessMapUv),v.push(A.specularMapUv),v.push(A.specularColorMapUv),v.push(A.specularIntensityMapUv),v.push(A.transmissionMapUv),v.push(A.thicknessMapUv),v.push(A.combine),v.push(A.fogExp2),v.push(A.sizeAttenuation),v.push(A.morphTargetsCount),v.push(A.numSunLights),v.push(A.numDirLights),v.push(A.numPointLights),v.push(A.numSpotLights),v.push(A.numSpotLightMaps),v.push(A.numHemiLights),v.push(A.numRectAreaLights),v.push(A.numSunLightShadows),v.push(A.numDirLightShadows),v.push(A.numPointLightShadows),v.push(A.numSpotLightShadows),v.push(A.numSpotLightShadowsWithMaps),v.push(A.numLightProbes),v.push(A.numLightProbeGrids),v.push(A.shadowMapType),v.push(A.toneMapping),v.push(A.numClippingPlanes),v.push(A.numClipIntersection),v.push(A.depthPacking)}function x(v,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function R(v){let A=m[v.type],$;if(A){let G=Vi[A];$=Jf.clone(G.uniforms)}else $=v.uniforms;return $}function L(v,A){let $=f.get(A);return $!==void 0?++$.usedTimes:($=new ky(i,A,v,s),u.push($),f.set(A,$)),$}function C(v){if(--v.usedTimes===0){let A=u.indexOf(v);u[A]=u[u.length-1],u.pop(),f.delete(v.cacheKey),v.destroy()}}function U(v){l.remove(v)}function I(){l.dispose()}return{getParameters:y,getProgramCacheKey:w,getUniforms:R,acquireProgram:L,releaseProgram:C,releaseShaderCache:U,programs:u,dispose:I}}function Vy(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,h){i.get(a)[l]=h}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Wy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function mp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function gp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(m){let d=0;return m.isInstancedMesh&&(d+=2),m.isSkinnedMesh&&(d+=1),d}function l(m,d,y,w,_,x){let R=i[t];return R===void 0?(R={id:m.id,object:m,geometry:d,material:y,materialVariant:a(m),groupOrder:w,renderOrder:m.renderOrder,z:_,group:x},i[t]=R):(R.id=m.id,R.object=m,R.geometry=d,R.material=y,R.materialVariant=a(m),R.groupOrder=w,R.renderOrder=m.renderOrder,R.z=_,R.group=x),t++,R}function h(m,d,y,w,_,x,R){R.reversedDepth===!0&&(_=-_);let L=l(m,d,y,w,_,x);y.transmission>0?n.push(L):y.transparent===!0?s.push(L):e.push(L)}function u(m,d,y,w,_,x){let R=l(m,d,y,w,_,x);y.transmission>0?n.unshift(R):y.transparent===!0?s.unshift(R):e.unshift(R)}function f(m,d){e.length>1&&e.sort(m||Wy),n.length>1&&n.sort(d||mp),s.length>1&&s.sort(d||mp)}function p(){for(let m=t,d=i.length;m<d;m++){let y=i[m];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:h,unshift:u,finish:p,sort:f}}function Xy(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new gp,i.set(n,[a])):s>=r.length?(a=new gp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function qy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new _e};break;case"SpotLight":e={position:new V,direction:new V,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new _e,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":e={color:new _e,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function Yy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Zy=0;function Jy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function $y(i){let t=new qy,e=Yy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new V);let s=new V,r=new Fe,a=new Fe;function l(u){let f=0,p=0,m=0;for(let K=0;K<9;K++)n.probe[K].set(0,0,0);let d=0,y=0,w=0,_=0,x=0,R=0,L=0,C=0,U=0,I=0,v=0,A=0,$=0,G=0;u.sort(Jy);for(let K=0,lt=u.length;K<lt;K++){let W=u[K],ot=W.color,ht=W.intensity,rt=W.distance,Mt=null;if(W.shadow&&W.shadow.map&&(W.shadow.map.texture.format===qs?Mt=W.shadow.map.texture:Mt=W.shadow.map.depthTexture||W.shadow.map.texture),W.isAmbientLight)f+=ot.r*ht,p+=ot.g*ht,m+=ot.b*ht;else if(W.isLightProbe){for(let ct=0;ct<9;ct++)n.probe[ct].addScaledVector(W.sh.coefficients[ct],ht);G++}else if(W.isSunLight){let ct=t.get(W);if(ct.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){let _t=W.shadow,vt=e.get(W);vt.shadowIntensity=_t.intensity,vt.shadowBias=_t.bias,vt.shadowNormalBias=_t.normalBias,vt.shadowRadius=_t.radius,vt.shadowMapSize.copy(_t.mapSize).multiply(_t.getFrameExtents()),n.sunShadow[y]=vt,n.sunShadowMap[y]=Mt;let Qt=_t.getViewportCount();for(let fe=0;fe<Qt;fe++)n.sunShadowMatrix[w+fe]=_t.getMatrix(fe),n.sunShadowCascade[w+fe]=_t._cascadeData[fe];w+=Qt,y++}n.sun[d]=ct,d++}else if(W.isDirectionalLight){let ct=t.get(W);if(ct.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){let _t=W.shadow,vt=e.get(W);vt.shadowIntensity=_t.intensity,vt.shadowBias=_t.bias,vt.shadowNormalBias=_t.normalBias,vt.shadowRadius=_t.radius,vt.shadowMapSize=_t.mapSize,n.directionalShadow[_]=vt,n.directionalShadowMap[_]=Mt,n.directionalShadowMatrix[_]=W.shadow.matrix,U++}n.directional[_]=ct,_++}else if(W.isSpotLight){let ct=t.get(W);ct.position.setFromMatrixPosition(W.matrixWorld),ct.color.copy(ot).multiplyScalar(ht),ct.distance=rt,ct.coneCos=Math.cos(W.angle),ct.penumbraCos=Math.cos(W.angle*(1-W.penumbra)),ct.decay=W.decay,n.spot[R]=ct;let _t=W.shadow;if(W.map&&(n.spotLightMap[A]=W.map,A++,_t.updateMatrices(W),W.castShadow&&$++),n.spotLightMatrix[R]=_t.matrix,W.castShadow){let vt=e.get(W);vt.shadowIntensity=_t.intensity,vt.shadowBias=_t.bias,vt.shadowNormalBias=_t.normalBias,vt.shadowRadius=_t.radius,vt.shadowMapSize=_t.mapSize,n.spotShadow[R]=vt,n.spotShadowMap[R]=Mt,v++}R++}else if(W.isRectAreaLight){let ct=t.get(W);ct.color.copy(ot).multiplyScalar(ht),ct.halfWidth.set(W.width*.5,0,0),ct.halfHeight.set(0,W.height*.5,0),n.rectArea[L]=ct,L++}else if(W.isPointLight){let ct=t.get(W);if(ct.color.copy(W.color).multiplyScalar(W.intensity),ct.distance=W.distance,ct.decay=W.decay,W.castShadow){let _t=W.shadow,vt=e.get(W);vt.shadowIntensity=_t.intensity,vt.shadowBias=_t.bias,vt.shadowNormalBias=_t.normalBias,vt.shadowRadius=_t.radius,vt.shadowMapSize=_t.mapSize,vt.shadowCameraNear=_t.camera.near,vt.shadowCameraFar=_t.camera.far,n.pointShadow[x]=vt,n.pointShadowMap[x]=Mt,n.pointShadowMatrix[x]=W.shadow.matrix,I++}n.point[x]=ct,x++}else if(W.isHemisphereLight){let ct=t.get(W);ct.skyColor.copy(W.color).multiplyScalar(ht),ct.groundColor.copy(W.groundColor).multiplyScalar(ht),n.hemi[C]=ct,C++}}L>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ht.LTC_FLOAT_1,n.rectAreaLTC2=Ht.LTC_FLOAT_2):(n.rectAreaLTC1=Ht.LTC_HALF_1,n.rectAreaLTC2=Ht.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=p,n.ambient[2]=m;let Z=n.hash;(Z.sunLength!==d||Z.directionalLength!==_||Z.pointLength!==x||Z.spotLength!==R||Z.rectAreaLength!==L||Z.hemiLength!==C||Z.numSunShadows!==y||Z.numDirectionalShadows!==U||Z.numPointShadows!==I||Z.numSpotShadows!==v||Z.numSpotMaps!==A||Z.numLightProbes!==G)&&(n.sun.length=d,n.directional.length=_,n.spot.length=R,n.rectArea.length=L,n.point.length=x,n.hemi.length=C,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=w,n.sunShadowCascade.length=w,n.directionalShadow.length=U,n.directionalShadowMap.length=U,n.directionalShadowMatrix.length=U,n.pointShadow.length=I,n.pointShadowMap.length=I,n.pointShadowMatrix.length=I,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+A-$,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=$,n.numLightProbes=G,Z.sunLength=d,Z.directionalLength=_,Z.pointLength=x,Z.spotLength=R,Z.rectAreaLength=L,Z.hemiLength=C,Z.numSunShadows=y,Z.numDirectionalShadows=U,Z.numPointShadows=I,Z.numSpotShadows=v,Z.numSpotMaps=A,Z.numLightProbes=G,n.version=Zy++)}function h(u,f){let p=0,m=0,d=0,y=0,w=0,_=0,x=f.matrixWorldInverse;for(let R=0,L=u.length;R<L;R++){let C=u[R];if(C.isSunLight){let U=n.sun[p];U.direction.setFromMatrixPosition(C.matrixWorld),U.direction.transformDirection(x),p++}else if(C.isDirectionalLight){let U=n.directional[m];U.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),U.direction.sub(s),U.direction.transformDirection(x),m++}else if(C.isSpotLight){let U=n.spot[y];U.position.setFromMatrixPosition(C.matrixWorld),U.position.applyMatrix4(x),U.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),U.direction.sub(s),U.direction.transformDirection(x),y++}else if(C.isRectAreaLight){let U=n.rectArea[w];U.position.setFromMatrixPosition(C.matrixWorld),U.position.applyMatrix4(x),a.identity(),r.copy(C.matrixWorld),r.premultiply(x),a.extractRotation(r),U.halfWidth.set(C.width*.5,0,0),U.halfHeight.set(0,C.height*.5,0),U.halfWidth.applyMatrix4(a),U.halfHeight.applyMatrix4(a),w++}else if(C.isPointLight){let U=n.point[d];U.position.setFromMatrixPosition(C.matrixWorld),U.position.applyMatrix4(x),d++}else if(C.isHemisphereLight){let U=n.hemi[_];U.direction.setFromMatrixPosition(C.matrixWorld),U.direction.transformDirection(x),_++}}}return{setup:l,setupView:h,state:n}}function xp(i){let t=new $y(i),e=[],n=[],s=[];function r(p){f.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function l(p){n.push(p)}function h(){t.setup(e),s.sort((p,m)=>p.priority-m.priority||p.id-m.id)}function u(p){t.setupView(e,p)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:h,setupLightsView:u,pushLight:a,pushShadow:l}}function Ky(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new xp(i),t.set(s,[l])):r>=a.length?(l=new xp(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var jy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qy=`uniform sampler2D shadow_pass;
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
}`,tv=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],ev=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],_p=new Fe,yo=new V,Du=new V;function nv(i,t,e){let n=new ks,s=new Yt,r=new Yt,a=new en,l=new Fl,h=new Ol,u={},f=e.maxTextureSize,p={[Xs]:wn,[wn]:Xs,[kn]:kn},m=new xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:jy,fragmentShader:Qy}),d=m.clone();d.defines.HORIZONTAL_PASS=1;let y=new En;y.setAttribute("position",new Ti(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new ie(y,m),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ur;let x=this.type;this.render=function(I,v,A){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||I.length===0)return;this.type===Kl&&(oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ur);let $=i.getRenderTarget(),G=i.getActiveCubeFace(),Z=i.getActiveMipmapLevel(),K=i.state;K.setBlending(dr),K.buffers.depth.getReversed()===!0?K.buffers.color.setClear(0,0,0,0):K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let lt=x!==this.type;lt&&v.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(ot=>ot.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,ot=I.length;W<ot;W++){let ht=I[W],rt=ht.shadow;if(rt===void 0){oe("WebGLShadowMap:",ht,"has no shadow.");continue}if(rt.autoUpdate===!1&&rt.needsUpdate===!1)continue;s.copy(rt.mapSize);let Mt=rt.getFrameExtents();s.multiply(Mt),r.copy(rt.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/Mt.x),s.x=r.x*Mt.x,rt.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/Mt.y),s.y=r.y*Mt.y,rt.mapSize.y=r.y));let ct=i.state.buffers.depth.getReversed();if(rt.camera._reversedDepth=ct,rt.map===null||lt===!0){if(rt.map!==null&&(rt.map.depthTexture!==null&&(rt.map.depthTexture.dispose(),rt.map.depthTexture=null),rt.map.dispose()),this.type===ra){if(ht.isPointLight){oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}rt.map=new ii(s.x,s.y,{format:qs,type:Pi,minFilter:On,magFilter:On,generateMipmaps:!1}),rt.map.texture.name=ht.name+".shadowMap",rt.map.depthTexture=new cs(s.x,s.y,_i),rt.map.depthTexture.name=ht.name+".shadowMapDepth",rt.map.depthTexture.format=rs,rt.map.depthTexture.compareFunction=null,rt.map.depthTexture.minFilter=dn,rt.map.depthTexture.magFilter=dn}else ht.isPointLight?(rt.map=new Mo(s.x),rt.map.depthTexture=new to(s.x,Ci)):(rt.map=new ii(s.x,s.y),rt.map.depthTexture=new cs(s.x,s.y,Ci)),rt.map.depthTexture.name=ht.name+".shadowMap",rt.map.depthTexture.format=rs,this.type===ur?(rt.map.depthTexture.compareFunction=ct?vu:yu,rt.map.depthTexture.minFilter=On,rt.map.depthTexture.magFilter=On):(rt.map.depthTexture.compareFunction=null,rt.map.depthTexture.minFilter=dn,rt.map.depthTexture.magFilter=dn);rt.camera.updateProjectionMatrix()}rt.map.isWebGLCubeRenderTarget!==!0&&(rt.map.width!==s.x||rt.map.height!==s.y)&&rt.map.setSize(s.x,s.y);let _t=rt.map.isWebGLCubeRenderTarget?6:rt.getViewportCount();ht.isPointLight!==!0&&rt.updateMatrices(ht,A);let vt=rt.camera.layers.mask&4294967294?rt.camera.layers:A.layers;for(let Qt=0;Qt<_t;Qt++){let fe=rt.getCamera(Qt);if(ht.isPointLight){let mt=rt.camera,kt=rt.matrix,Zt=ht.distance||mt.far;Zt!==mt.far&&(mt.far=Zt,mt.updateProjectionMatrix()),yo.setFromMatrixPosition(ht.matrixWorld),mt.position.copy(yo),Du.copy(mt.position),Du.add(tv[Qt]),mt.up.copy(ev[Qt]),mt.lookAt(Du),mt.updateMatrixWorld(),kt.makeTranslation(-yo.x,-yo.y,-yo.z),_p.multiplyMatrices(mt.projectionMatrix,mt.matrixWorldInverse),rt._frustum.setFromProjectionMatrix(_p,mt.coordinateSystem,mt.reversedDepth)}if(rt.map.isWebGLCubeRenderTarget)i.setRenderTarget(rt.map,Qt),i.clear();else{Qt===0&&(i.setRenderTarget(rt.map),i.clear());let mt=rt.getViewport(Qt);a.set(r.x*mt.x,r.y*mt.y,r.x*mt.z,r.y*mt.w),K.viewport(a)}n=rt.getFrustum(Qt),C(v,A,fe,ht,vt,this.type)}rt.isPointLightShadow!==!0&&this.type===ra&&R(rt,A),rt.needsUpdate=!1}x=this.type,_.needsUpdate=!1,i.setRenderTarget($,G,Z)};function R(I,v){let A=t.update(w);m.defines.VSM_SAMPLES!==I.blurSamples&&(m.defines.VSM_SAMPLES=I.blurSamples,d.defines.VSM_SAMPLES=I.blurSamples,m.needsUpdate=!0,d.needsUpdate=!0),I.mapPass===null?I.mapPass=new ii(s.x,s.y,{format:qs,type:Pi}):(I.mapPass.width!==I.map.width||I.mapPass.height!==I.map.height)&&I.mapPass.setSize(I.map.width,I.map.height),m.uniforms.shadow_pass.value=I.map.depthTexture,m.uniforms.resolution.value.set(I.map.width,I.map.height),m.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(v,null,A,m,w,null),d.uniforms.shadow_pass.value=I.mapPass.texture,d.uniforms.resolution.value.set(I.map.width,I.map.height),d.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(v,null,A,d,w,null)}function L(I,v,A,$){let G=null,Z=A.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(Z!==void 0)G=Z;else if(G=A.isPointLight===!0?h:l,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let K=G.uuid,lt=v.uuid,W=u[K];W===void 0&&(W={},u[K]=W);let ot=W[lt];ot===void 0&&(ot=G.clone(),W[lt]=ot,v.addEventListener("dispose",U)),G=ot}if(G.visible=v.visible,G.wireframe=v.wireframe,$===ra?G.side=v.shadowSide!==null?v.shadowSide:v.side:G.side=v.shadowSide!==null?v.shadowSide:p[v.side],G.alphaMap=v.alphaMap,G.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,G.map=v.map,G.clipShadows=v.clipShadows,G.clippingPlanes=v.clippingPlanes,G.clipIntersection=v.clipIntersection,G.displacementMap=v.displacementMap,G.displacementScale=v.displacementScale,G.displacementBias=v.displacementBias,G.wireframeLinewidth=v.wireframeLinewidth,G.linewidth=v.linewidth,A.isPointLight===!0&&G.isMeshDistanceMaterial===!0){let K=i.properties.get(G);K.light=A}return G}function C(I,v,A,$,G,Z){if(I.visible===!1)return;if(I.layers.test(G)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&Z===ra)&&(!I.frustumCulled||I.intersectsFrustum(n))){I.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,I.matrixWorld);let W=t.update(I),ot=I.material;if(Array.isArray(ot)){let ht=W.groups;for(let rt=0,Mt=ht.length;rt<Mt;rt++){let ct=ht[rt],_t=ot[ct.materialIndex];if(_t&&_t.visible){let vt=L(I,_t,$,Z);I.onBeforeShadow(i,I,v,A,W,vt,ct),i.renderBufferDirect(A,null,W,vt,I,ct),I.onAfterShadow(i,I,v,A,W,vt,ct)}}}else if(ot.visible){let ht=L(I,ot,$,Z);I.onBeforeShadow(i,I,v,A,W,ht,null),i.renderBufferDirect(A,null,W,ht,I,null),I.onAfterShadow(i,I,v,A,W,ht,null)}}let lt=I.children;for(let W=0,ot=lt.length;W<ot;W++)C(lt[W],v,A,$,G,Z)}function U(I){I.target.removeEventListener("dispose",U);for(let A in u){let $=u[A],G=I.target.uuid;G in $&&($[G].dispose(),delete $[G])}}}function iv(i,t){function e(){let D=!1,tt=new en,et=null,xt=new en(0,0,0,0);return{setMask:function(Et){et!==Et&&!D&&(i.colorMask(Et,Et,Et,Et),et=Et)},setLocked:function(Et){D=Et},setClear:function(Et,It,ne,ye,ft){ft===!0&&(Et*=ye,It*=ye,ne*=ye),tt.set(Et,It,ne,ye),xt.equals(tt)===!1&&(i.clearColor(Et,It,ne,ye),xt.copy(tt))},reset:function(){D=!1,et=null,xt.set(-1,0,0,0)}}}function n(){let D=!1,tt=!1,et=null,xt=null,Et=null;return{setReversed:function(It){if(tt!==It){let ne=t.get("EXT_clip_control");It?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),tt=It;let ye=Et;Et=null,this.setClear(ye)}},getReversed:function(){return tt},setTest:function(It){It?At(i.DEPTH_TEST):he(i.DEPTH_TEST)},setMask:function(It){et!==It&&!D&&(i.depthMask(It),et=It)},setFunc:function(It){if(tt&&(It=Xf[It]),xt!==It){switch(It){case dl:i.depthFunc(i.NEVER);break;case fl:i.depthFunc(i.ALWAYS);break;case pl:i.depthFunc(i.LESS);break;case Xr:i.depthFunc(i.LEQUAL);break;case ml:i.depthFunc(i.EQUAL);break;case gl:i.depthFunc(i.GEQUAL);break;case xl:i.depthFunc(i.GREATER);break;case _l:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=It}},setLocked:function(It){D=It},setClear:function(It){Et!==It&&(Et=It,tt&&(It=1-It),i.clearDepth(It))},reset:function(){D=!1,et=null,xt=null,Et=null,tt=!1}}}function s(){let D=!1,tt=null,et=null,xt=null,Et=null,It=null,ne=null,ye=null,ft=null;return{setTest:function(Pt){D||(Pt?At(i.STENCIL_TEST):he(i.STENCIL_TEST))},setMask:function(Pt){tt!==Pt&&!D&&(i.stencilMask(Pt),tt=Pt)},setFunc:function(Pt,ae,Bt){(et!==Pt||xt!==ae||Et!==Bt)&&(i.stencilFunc(Pt,ae,Bt),et=Pt,xt=ae,Et=Bt)},setOp:function(Pt,ae,Bt){(It!==Pt||ne!==ae||ye!==Bt)&&(i.stencilOp(Pt,ae,Bt),It=Pt,ne=ae,ye=Bt)},setLocked:function(Pt){D=Pt},setClear:function(Pt){ft!==Pt&&(i.clearStencil(Pt),ft=Pt)},reset:function(){D=!1,tt=null,et=null,xt=null,Et=null,It=null,ne=null,ye=null,ft=null}}}let r=new e,a=new n,l=new s,h={},u=new WeakMap,f={},p={},m={},d=new WeakMap,y=[],w=null,_=!1,x=null,R=null,L=null,C=null,U=null,I=null,v=null,A=new _e(0,0,0),$=0,G=!1,Z=null,K=null,lt=null,W=null,ot=null,ht=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),rt=!1,Mt=0,ct=i.getParameter(i.VERSION);ct.indexOf("WebGL")!==-1?(Mt=parseFloat(/^WebGL (\d)/.exec(ct)[1]),rt=Mt>=1):ct.indexOf("OpenGL ES")!==-1&&(Mt=parseFloat(/^OpenGL ES (\d)/.exec(ct)[1]),rt=Mt>=2);let _t=null,vt={},Qt=i.getParameter(i.SCISSOR_BOX),fe=i.getParameter(i.VIEWPORT),mt=new en().fromArray(Qt),kt=new en().fromArray(fe);function Zt(D,tt,et,xt){let Et=new Uint8Array(4),It=i.createTexture();i.bindTexture(D,It),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ne=0;ne<et;ne++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(tt+ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return It}let Dt={};Dt[i.TEXTURE_2D]=Zt(i.TEXTURE_2D,i.TEXTURE_2D,1),Dt[i.TEXTURE_CUBE_MAP]=Zt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[i.TEXTURE_2D_ARRAY]=Zt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Dt[i.TEXTURE_3D]=Zt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),At(i.DEPTH_TEST),a.setFunc(Xr),an(!1),$e(Qh),At(i.CULL_FACE),Kt(dr);function At(D){f[D]!==!0&&(i.enable(D),f[D]=!0)}function he(D){f[D]!==!1&&(i.disable(D),f[D]=!1)}function rn(D,tt){return m[D]!==tt?(i.bindFramebuffer(D,tt),m[D]=tt,D===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=tt),D===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=tt),!0):!1}function Vt(D,tt){let et=y,xt=!1;if(D){et=d.get(tt),et===void 0&&(et=[],d.set(tt,et));let Et=D.textures;if(et.length!==Et.length||et[0]!==i.COLOR_ATTACHMENT0){for(let It=0,ne=Et.length;It<ne;It++)et[It]=i.COLOR_ATTACHMENT0+It;et.length=Et.length,xt=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,xt=!0);xt&&i.drawBuffers(et)}function le(D){return w!==D?(i.useProgram(D),w=D,!0):!1}let Oe={[fr]:i.FUNC_ADD,[ff]:i.FUNC_SUBTRACT,[pf]:i.FUNC_REVERSE_SUBTRACT};Oe[mf]=i.MIN,Oe[gf]=i.MAX;let pe={[xf]:i.ZERO,[_f]:i.ONE,[yf]:i.SRC_COLOR,[iu]:i.SRC_ALPHA,[wf]:i.SRC_ALPHA_SATURATE,[bf]:i.DST_COLOR,[Mf]:i.DST_ALPHA,[vf]:i.ONE_MINUS_SRC_COLOR,[su]:i.ONE_MINUS_SRC_ALPHA,[Ef]:i.ONE_MINUS_DST_COLOR,[Sf]:i.ONE_MINUS_DST_ALPHA,[Tf]:i.CONSTANT_COLOR,[Af]:i.ONE_MINUS_CONSTANT_COLOR,[Rf]:i.CONSTANT_ALPHA,[Cf]:i.ONE_MINUS_CONSTANT_ALPHA};function Kt(D,tt,et,xt,Et,It,ne,ye,ft,Pt){if(D===dr){_===!0&&(he(i.BLEND),_=!1);return}if(_===!1&&(At(i.BLEND),_=!0),D!==df){if(D!==x||Pt!==G){if((R!==fr||U!==fr)&&(i.blendEquation(i.FUNC_ADD),R=fr,U=fr),Pt)switch(D){case aa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tu:i.blendFunc(i.ONE,i.ONE);break;case eu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:de("WebGLState: Invalid blending: ",D);break}else switch(D){case aa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case eu:de("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nu:de("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:de("WebGLState: Invalid blending: ",D);break}L=null,C=null,I=null,v=null,A.set(0,0,0),$=0,x=D,G=Pt}return}Et=Et||tt,It=It||et,ne=ne||xt,(tt!==R||Et!==U)&&(i.blendEquationSeparate(Oe[tt],Oe[Et]),R=tt,U=Et),(et!==L||xt!==C||It!==I||ne!==v)&&(i.blendFuncSeparate(pe[et],pe[xt],pe[It],pe[ne]),L=et,C=xt,I=It,v=ne),(ye.equals(A)===!1||ft!==$)&&(i.blendColor(ye.r,ye.g,ye.b,ft),A.copy(ye),$=ft),x=D,G=!1}function me(D,tt){D.side===kn?he(i.CULL_FACE):At(i.CULL_FACE);let et=D.side===wn;tt&&(et=!et),an(et),D.blending===aa&&D.transparent===!1?Kt(dr):Kt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let xt=D.stencilWrite;l.setTest(xt),xt&&(l.setMask(D.stencilWriteMask),l.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),l.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ke(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?At(i.SAMPLE_ALPHA_TO_COVERAGE):he(i.SAMPLE_ALPHA_TO_COVERAGE)}function an(D){Z!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),Z=D)}function $e(D){D!==hf?(At(i.CULL_FACE),D!==K&&(D===Qh?i.cullFace(i.BACK):D===uf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):he(i.CULL_FACE),K=D}function zn(D){D!==lt&&(rt&&i.lineWidth(D),lt=D)}function Ke(D,tt,et){D?(At(i.POLYGON_OFFSET_FILL),(W!==tt||ot!==et)&&(W=tt,ot=et,a.getReversed()&&(tt=-tt,et=-et),i.polygonOffset(tt,et))):he(i.POLYGON_OFFSET_FILL)}function pn(D){D?At(i.SCISSOR_TEST):he(i.SCISSOR_TEST)}function Tn(D){D===void 0&&(D=i.TEXTURE0+ht-1),_t!==D&&(i.activeTexture(D),_t=D)}function Dn(D,tt,et){et===void 0&&(_t===null?et=i.TEXTURE0+ht-1:et=_t);let xt=vt[et];xt===void 0&&(xt={type:void 0,texture:void 0},vt[et]=xt),(xt.type!==D||xt.texture!==tt)&&(_t!==et&&(i.activeTexture(et),_t=et),i.bindTexture(D,tt||Dt[D]),xt.type=D,xt.texture=tt)}function k(){let D=vt[_t];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Un(){try{i.compressedTexImage2D(...arguments)}catch(D){de("WebGLState:",D)}}function te(){try{i.compressedTexImage3D(...arguments)}catch(D){de("WebGLState:",D)}}function ce(){try{i.texSubImage2D(...arguments)}catch(D){de("WebGLState:",D)}}function Rt(){try{i.texSubImage3D(...arguments)}catch(D){de("WebGLState:",D)}}function Ye(){try{i.compressedTexSubImage2D(...arguments)}catch(D){de("WebGLState:",D)}}function ee(){try{i.compressedTexSubImage3D(...arguments)}catch(D){de("WebGLState:",D)}}function re(){try{i.texStorage2D(...arguments)}catch(D){de("WebGLState:",D)}}function P(){try{i.texStorage3D(...arguments)}catch(D){de("WebGLState:",D)}}function S(){try{i.texImage2D(...arguments)}catch(D){de("WebGLState:",D)}}function it(){try{i.texImage3D(...arguments)}catch(D){de("WebGLState:",D)}}function St(D){return p[D]!==void 0?p[D]:i.getParameter(D)}function gt(D,tt){p[D]!==tt&&(i.pixelStorei(D,tt),p[D]=tt)}function Ct(D){mt.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),mt.copy(D))}function Ut(D){kt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),kt.copy(D))}function ut(D,tt){let et=u.get(tt);et===void 0&&(et=new WeakMap,u.set(tt,et));let xt=et.get(D);xt===void 0&&(xt=i.getUniformBlockIndex(tt,D.name),i.uniformBlockBinding(tt,xt,xt),et.set(D,xt))}function dt(D,tt,et){let Et=u.get(tt).get(D);h[Et]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,Et,et),h[Et]=et)}function Lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},p={},_t=null,vt={},m={},h={},d=new WeakMap,y=[],w=null,_=!1,x=null,R=null,L=null,C=null,U=null,I=null,v=null,A=new _e(0,0,0),$=0,G=!1,Z=null,K=null,lt=null,W=null,ot=null,mt.set(0,0,i.canvas.width,i.canvas.height),kt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:At,disable:he,bindFramebuffer:rn,drawBuffers:Vt,useProgram:le,setBlending:Kt,setMaterial:me,setFlipSided:an,setCullFace:$e,setLineWidth:zn,setPolygonOffset:Ke,setScissorTest:pn,activeTexture:Tn,bindTexture:Dn,unbindTexture:k,compressedTexImage2D:Un,compressedTexImage3D:te,texImage2D:S,texImage3D:it,pixelStorei:gt,getParameter:St,updateUBOMapping:ut,uniformBlockBinding:dt,texStorage2D:re,texStorage3D:P,texSubImage2D:ce,texSubImage3D:Rt,compressedTexSubImage2D:Ye,compressedTexSubImage3D:ee,scissor:Ct,viewport:Ut,reset:Lt}}function sv(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Yt,f=new WeakMap,p=new Set,m,d=new WeakMap,y=new Set,w=new FinalizationRegistry(P=>y.delete(P)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,S){return _?new OffscreenCanvas(P,S):qa("canvas")}function R(P,S,it){let St=1,gt=re(P);if((gt.width>it||gt.height>it)&&(St=it/Math.max(gt.width,gt.height)),St<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Ct=Math.floor(St*gt.width),Ut=Math.floor(St*gt.height);m===void 0&&(m=x(Ct,Ut));let ut=S?x(Ct,Ut):m;return ut.width=Ct,ut.height=Ut,ut.getContext("2d").drawImage(P,0,0,Ct,Ut),oe("WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+Ct+"x"+Ut+")."),ut}else return"data"in P&&oe("WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),P;return P}function L(P){return P.generateMipmaps}function C(P){i.generateMipmap(P)}function U(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function I(P,S,it,St,gt,Ct=!1){if(P!==null){if(i[P]!==void 0)return i[P];oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ut;St&&(Ut=t.get("EXT_texture_norm16"),Ut||oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ut=S;if(S===i.RED&&(it===i.FLOAT&&(ut=i.R32F),it===i.HALF_FLOAT&&(ut=i.R16F),it===i.UNSIGNED_BYTE&&(ut=i.R8),it===i.UNSIGNED_SHORT&&Ut&&(ut=Ut.R16_EXT),it===i.SHORT&&Ut&&(ut=Ut.R16_SNORM_EXT)),S===i.RED_INTEGER&&(it===i.UNSIGNED_BYTE&&(ut=i.R8UI),it===i.UNSIGNED_SHORT&&(ut=i.R16UI),it===i.UNSIGNED_INT&&(ut=i.R32UI),it===i.BYTE&&(ut=i.R8I),it===i.SHORT&&(ut=i.R16I),it===i.INT&&(ut=i.R32I)),S===i.RG&&(it===i.FLOAT&&(ut=i.RG32F),it===i.HALF_FLOAT&&(ut=i.RG16F),it===i.UNSIGNED_BYTE&&(ut=i.RG8),it===i.UNSIGNED_SHORT&&Ut&&(ut=Ut.RG16_EXT),it===i.SHORT&&Ut&&(ut=Ut.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(it===i.UNSIGNED_BYTE&&(ut=i.RG8UI),it===i.UNSIGNED_SHORT&&(ut=i.RG16UI),it===i.UNSIGNED_INT&&(ut=i.RG32UI),it===i.BYTE&&(ut=i.RG8I),it===i.SHORT&&(ut=i.RG16I),it===i.INT&&(ut=i.RG32I)),S===i.RGB_INTEGER&&(it===i.UNSIGNED_BYTE&&(ut=i.RGB8UI),it===i.UNSIGNED_SHORT&&(ut=i.RGB16UI),it===i.UNSIGNED_INT&&(ut=i.RGB32UI),it===i.BYTE&&(ut=i.RGB8I),it===i.SHORT&&(ut=i.RGB16I),it===i.INT&&(ut=i.RGB32I)),S===i.RGBA_INTEGER&&(it===i.UNSIGNED_BYTE&&(ut=i.RGBA8UI),it===i.UNSIGNED_SHORT&&(ut=i.RGBA16UI),it===i.UNSIGNED_INT&&(ut=i.RGBA32UI),it===i.BYTE&&(ut=i.RGBA8I),it===i.SHORT&&(ut=i.RGBA16I),it===i.INT&&(ut=i.RGBA32I)),S===i.RGB&&(it===i.UNSIGNED_SHORT&&Ut&&(ut=Ut.RGB16_EXT),it===i.SHORT&&Ut&&(ut=Ut.RGB16_SNORM_EXT),it===i.UNSIGNED_INT_5_9_9_9_REV&&(ut=i.RGB9_E5),it===i.UNSIGNED_INT_10F_11F_11F_REV&&(ut=i.R11F_G11F_B10F)),S===i.RGBA){let dt=Ct?Xa:Pe.getTransfer(gt);it===i.FLOAT&&(ut=i.RGBA32F),it===i.HALF_FLOAT&&(ut=i.RGBA16F),it===i.UNSIGNED_BYTE&&(ut=dt===He?i.SRGB8_ALPHA8:i.RGBA8),it===i.UNSIGNED_SHORT&&Ut&&(ut=Ut.RGBA16_EXT),it===i.SHORT&&Ut&&(ut=Ut.RGBA16_SNORM_EXT),it===i.UNSIGNED_SHORT_4_4_4_4&&(ut=i.RGBA4),it===i.UNSIGNED_SHORT_5_5_5_1&&(ut=i.RGB5_A1)}return(ut===i.R16F||ut===i.R32F||ut===i.RG16F||ut===i.RG32F||ut===i.RGBA16F||ut===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function v(P,S){let it;return P?S===null||S===Ci||S===mr?it=i.DEPTH24_STENCIL8:S===_i?it=i.DEPTH32F_STENCIL8:S===la&&(it=i.DEPTH24_STENCIL8,oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ci||S===mr?it=i.DEPTH_COMPONENT24:S===_i?it=i.DEPTH_COMPONENT32F:S===la&&(it=i.DEPTH_COMPONENT16),it}function A(P,S){return L(P)===!0||P.isFramebufferTexture&&P.minFilter!==dn&&P.minFilter!==On?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function $(P){let S=new WeakRef(P);n.get(P).__ref=S,y.add(S),w.register(P,S,S)}function G(P){let S=n.get(P).__ref;S!==void 0&&(y.delete(S),w.unregister(S))}function Z(P){lt(P.target)}function K(P){W(P.target)}function lt(P){P.removeEventListener("dispose",Z),G(P),ht(P),P.isVideoTexture&&f.delete(P),P.isHTMLTexture&&p.delete(P)}function W(P){P.removeEventListener("dispose",K),G(P),Mt(P)}function ot(){for(let P of y){let S=P.deref();S!==void 0&&(S.isRenderTarget===!0?W(S):lt(S))}y.clear(),p.clear()}function ht(P){let S=n.get(P);if(S.__webglInit===void 0)return;let it=P.source,St=d.get(it);if(St){let gt=St[S.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&rt(P),Object.keys(St).length===0&&d.delete(it)}n.remove(P)}function rt(P){let S=n.get(P);i.deleteTexture(S.__webglTexture);let it=P.source,St=d.get(it);delete St[S.__cacheKey],a.memory.textures--}function Mt(P){let S=n.get(P);S.__depthDisposeCallback&&S.__depthDisposeCallback();let it=P.depthTexture;if(it&&it.renderTarget===P&&lt(it),P.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(S.__webglFramebuffer[gt]))for(let Ct=0;Ct<S.__webglFramebuffer[gt].length;Ct++)i.deleteFramebuffer(S.__webglFramebuffer[gt][Ct]);else i.deleteFramebuffer(S.__webglFramebuffer[gt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[gt])}else{if(Array.isArray(S.__webglFramebuffer))for(let gt=0;gt<S.__webglFramebuffer.length;gt++)i.deleteFramebuffer(S.__webglFramebuffer[gt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let gt=0;gt<S.__webglColorRenderbuffer.length;gt++)S.__webglColorRenderbuffer[gt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[gt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let St=P.textures;for(let gt=0,Ct=St.length;gt<Ct;gt++){let Ut=n.get(St[gt]);Ut.__webglTexture&&(i.deleteTexture(Ut.__webglTexture),a.memory.textures--),n.remove(St[gt])}n.remove(P)}let ct=0;function _t(){ct=0}function vt(){return ct}function Qt(P){ct=P}function fe(){let P=ct;return P>=s.maxTextures&&oe("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),ct+=1,P}function mt(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.mipmapsAutoUpdate),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function kt(P,S){let it=n.get(P);if(P.isVideoTexture&&Ye(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&it.__version!==P.version){let St=P.image;if(St===null)oe("WebGLRenderer: Texture marked for update but no image data found.");else if(St.complete===!1)oe("WebGLRenderer: Texture marked for update but image is incomplete");else{me(it,P,S);return}}else P.isExternalTexture&&(it.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,it.__webglTexture,i.TEXTURE0+S)}function Zt(P,S){let it=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&it.__version!==P.version){me(it,P,S);return}else P.isExternalTexture&&(it.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,it.__webglTexture,i.TEXTURE0+S)}function Dt(P,S){let it=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&it.__version!==P.version){me(it,P,S);return}e.bindTexture(i.TEXTURE_3D,it.__webglTexture,i.TEXTURE0+S)}function At(P,S){let it=n.get(P);if(P.version>0&&it.__version!==P.version){an(it,P,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture,i.TEXTURE0+S)}let he={[yl]:i.REPEAT,[Bi]:i.CLAMP_TO_EDGE,[vl]:i.MIRRORED_REPEAT},rn={[dn]:i.NEAREST,[Lf]:i.NEAREST_MIPMAP_NEAREST,[uo]:i.NEAREST_MIPMAP_LINEAR,[On]:i.LINEAR,[tc]:i.LINEAR_MIPMAP_NEAREST,[ds]:i.LINEAR_MIPMAP_LINEAR},Vt={[Ff]:i.NEVER,[Mu]:i.ALWAYS,[Of]:i.LESS,[yu]:i.LEQUAL,[Bf]:i.EQUAL,[vu]:i.GEQUAL,[kf]:i.GREATER,[zf]:i.NOTEQUAL};function le(P,S){if(S.type===_i&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===On||S.magFilter===tc||S.magFilter===uo||S.magFilter===ds||S.minFilter===On||S.minFilter===tc||S.minFilter===uo||S.minFilter===ds)&&oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,he[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,he[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,he[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,rn[S.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,rn[S.minFilter]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Vt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===dn||S.minFilter!==uo&&S.minFilter!==ds||S.type===_i&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Oe(P,S){let it=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",Z),$(S));let St=S.source,gt=d.get(St);gt===void 0&&(gt={},d.set(St,gt));let Ct=mt(S);if(Ct!==P.__cacheKey){gt[Ct]===void 0&&(gt[Ct]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,it=!0),gt[Ct].usedTimes++;let Ut=gt[P.__cacheKey];Ut!==void 0&&(gt[P.__cacheKey].usedTimes--,Ut.usedTimes===0&&rt(S)),P.__cacheKey=Ct,P.__webglTexture=gt[Ct].texture}return it}function pe(P,S,it){return Math.floor(Math.floor(P/it)/S)}function Kt(P,S,it,St){let Ct=P.updateRanges;if(Ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,it,St,S.data);else{Ct.sort((D,tt)=>D.start-tt.start);let Ut=0;for(let D=1;D<Ct.length;D++){let tt=Ct[Ut],et=Ct[D],xt=tt.start+tt.count,Et=pe(et.start,S.width,4),It=pe(tt.start,S.width,4);et.start<=xt+1&&Et===It&&pe(et.start+et.count-1,S.width,4)===Et?tt.count=Math.max(tt.count,et.start+et.count-tt.start):(++Ut,Ct[Ut]=et)}Ct.length=Ut+1;let ut=e.getParameter(i.UNPACK_ROW_LENGTH),dt=e.getParameter(i.UNPACK_SKIP_PIXELS),Lt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let D=0,tt=Ct.length;D<tt;D++){let et=Ct[D],xt=Math.floor(et.start/4),Et=Math.ceil(et.count/4),It=xt%S.width,ne=Math.floor(xt/S.width),ye=Et,ft=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,It),e.pixelStorei(i.UNPACK_SKIP_ROWS,ne),e.texSubImage2D(i.TEXTURE_2D,0,It,ne,ye,ft,it,St,S.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ut),e.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Lt)}}function me(P,S,it){let St=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(St=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(St=i.TEXTURE_3D);let gt=Oe(P,S),Ct=S.source;e.bindTexture(St,P.__webglTexture,i.TEXTURE0+it);let Ut=n.get(Ct);if(Ct.version!==Ut.__version||gt===!0){if(e.activeTexture(i.TEXTURE0+it),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ft=Pe.getPrimaries(Pe.workingColorSpace),Pt=S.colorSpace===ps?null:Pe.getPrimaries(S.colorSpace),ae=S.colorSpace===ps||ft===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let dt=R(S.image,!1,s.maxTextureSize);dt=ee(S,dt);let Lt=r.convert(S.format,S.colorSpace),D=r.convert(S.type),tt=I(S.internalFormat,Lt,D,S.normalized,S.colorSpace,S.isVideoTexture);le(St,S);let et,xt=S.mipmaps,Et=S.isVideoTexture!==!0,It=Ut.__version===void 0||gt===!0,ne=Ct.dataReady,ye=A(S,dt);if(S.isDepthTexture)tt=v(S.format===fs,S.type),It&&(Et?e.texStorage2D(i.TEXTURE_2D,1,tt,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,tt,dt.width,dt.height,0,Lt,D,null));else if(S.isDataTexture)if(xt.length>0){Et&&It&&e.texStorage2D(i.TEXTURE_2D,ye,tt,xt[0].width,xt[0].height);for(let ft=0,Pt=xt.length;ft<Pt;ft++)et=xt[ft],Et?ne&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,et.width,et.height,Lt,D,et.data):e.texImage2D(i.TEXTURE_2D,ft,tt,et.width,et.height,0,Lt,D,et.data);S.generateMipmaps=!1}else Et?(It&&e.texStorage2D(i.TEXTURE_2D,ye,tt,dt.width,dt.height),ne&&Kt(S,dt,Lt,D)):e.texImage2D(i.TEXTURE_2D,0,tt,dt.width,dt.height,0,Lt,D,dt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Et&&It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ye,tt,xt[0].width,xt[0].height,dt.depth);for(let ft=0,Pt=xt.length;ft<Pt;ft++)if(et=xt[ft],S.format!==Ii)if(Lt!==null)if(Et){if(ne)if(S.layerUpdates.size>0){let ae=Lu(et.width,et.height,S.format,S.type);for(let Bt of S.layerUpdates){let Te=et.data.subarray(Bt*ae/et.data.BYTES_PER_ELEMENT,(Bt+1)*ae/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,Bt,et.width,et.height,1,Lt,Te)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,et.width,et.height,dt.depth,Lt,et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,tt,et.width,et.height,dt.depth,0,et.data,0,0);else oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Et?ne&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,et.width,et.height,dt.depth,Lt,D,et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,tt,et.width,et.height,dt.depth,0,Lt,D,et.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Et&&It&&e.texStorage2D(i.TEXTURE_2D,ye,tt,xt[0].width,xt[0].height);for(let ft=0,Pt=xt.length;ft<Pt;ft++)et=xt[ft],S.format!==Ii?Lt!==null?Et?ne&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,et.width,et.height,Lt,et.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,tt,et.width,et.height,0,et.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Et?ne&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,et.width,et.height,Lt,D,et.data):e.texImage2D(i.TEXTURE_2D,ft,tt,et.width,et.height,0,Lt,D,et.data)}else if(S.isDataArrayTexture)if(Et){if(It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ye,tt,dt.width,dt.height,dt.depth),ne)if(S.layerUpdates.size>0){let ft=Lu(dt.width,dt.height,S.format,S.type);for(let Pt of S.layerUpdates){let ae=dt.data.subarray(Pt*ft/dt.data.BYTES_PER_ELEMENT,(Pt+1)*ft/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Pt,dt.width,dt.height,1,Lt,D,ae)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Lt,D,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,tt,dt.width,dt.height,dt.depth,0,Lt,D,dt.data);else if(S.isData3DTexture)Et?(It&&e.texStorage3D(i.TEXTURE_3D,ye,tt,dt.width,dt.height,dt.depth),ne&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Lt,D,dt.data)):e.texImage3D(i.TEXTURE_3D,0,tt,dt.width,dt.height,dt.depth,0,Lt,D,dt.data);else if(S.isFramebufferTexture){if(It)if(Et)e.texStorage2D(i.TEXTURE_2D,ye,tt,dt.width,dt.height);else{let ft=dt.width,Pt=dt.height;for(let ae=0;ae<ye;ae++)e.texImage2D(i.TEXTURE_2D,ae,tt,ft,Pt,0,Lt,D,null),ft>>=1,Pt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let ft=i.canvas;if(ft.hasAttribute("layoutsubtree")||ft.setAttribute("layoutsubtree","true"),dt.parentNode!==ft){ft.appendChild(dt),p.add(S),ft.onpaint=Pt=>{let ae=Pt.changedElements;for(let Bt of p)ae.includes(Bt.image)&&(Bt.needsUpdate=!0)},ft.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,dt);else{let ae=i.RGBA,Bt=i.RGBA,Te=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ae,Bt,Te,dt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xt.length>0){if(Et&&It){let ft=re(xt[0]);e.texStorage2D(i.TEXTURE_2D,ye,tt,ft.width,ft.height)}for(let ft=0,Pt=xt.length;ft<Pt;ft++)et=xt[ft],Et?ne&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,Lt,D,et):e.texImage2D(i.TEXTURE_2D,ft,tt,Lt,D,et);S.generateMipmaps=!1}else if(Et){if(It){let ft=re(dt);e.texStorage2D(i.TEXTURE_2D,ye,tt,ft.width,ft.height)}ne&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Lt,D,dt)}else e.texImage2D(i.TEXTURE_2D,0,tt,Lt,D,dt);L(S)&&S.mipmapsAutoUpdate===!0&&C(St),Ut.__version=Ct.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function an(P,S,it){if(S.image.length!==6)return;let St=Oe(P,S),gt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+it);let Ct=n.get(gt);if(gt.version!==Ct.__version||St===!0){e.activeTexture(i.TEXTURE0+it);let Ut=Pe.getPrimaries(Pe.workingColorSpace),ut=S.colorSpace===ps?null:Pe.getPrimaries(S.colorSpace),dt=S.colorSpace===ps||Ut===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let Lt=S.isCompressedTexture||S.image[0].isCompressedTexture,D=S.image[0]&&S.image[0].isDataTexture,tt=[];for(let Bt=0;Bt<6;Bt++)!Lt&&!D?tt[Bt]=R(S.image[Bt],!0,s.maxCubemapSize):tt[Bt]=D?S.image[Bt].image:S.image[Bt],tt[Bt]=ee(S,tt[Bt]);let et=tt[0],xt=r.convert(S.format,S.colorSpace),Et=r.convert(S.type),It=I(S.internalFormat,xt,Et,S.normalized,S.colorSpace),ne=S.isVideoTexture!==!0,ye=Ct.__version===void 0||St===!0,ft=gt.dataReady,Pt=A(S,et);le(i.TEXTURE_CUBE_MAP,S);let ae;if(S.isDepthTexture){if(It=v(S.format===fs,S.type),ye)if(ne)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,It,et.width,et.height);else for(let Bt=0;Bt<6;Bt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,It,et.width,et.height,0,xt,Et,null)}else if(Lt){ne&&ye&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,It,et.width,et.height);for(let Bt=0;Bt<6;Bt++){ae=tt[Bt].mipmaps;for(let Te=0;Te<ae.length;Te++){let Le=ae[Te];S.format!==Ii?xt!==null?ne?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Te,0,0,Le.width,Le.height,xt,Le.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Te,It,Le.width,Le.height,0,Le.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ne?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Te,0,0,Le.width,Le.height,xt,Et,Le.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Te,It,Le.width,Le.height,0,xt,Et,Le.data)}}}else{if(ae=S.mipmaps,ne&&ye){ae.length>0&&Pt++;let Bt=re(tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,It,Bt.width,Bt.height)}for(let Bt=0;Bt<6;Bt++)if(D){ne?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,tt[Bt].width,tt[Bt].height,xt,Et,tt[Bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,It,tt[Bt].width,tt[Bt].height,0,xt,Et,tt[Bt].data);for(let Te=0;Te<ae.length;Te++){let Hn=ae[Te].image[Bt].image;ne?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Te+1,0,0,Hn.width,Hn.height,xt,Et,Hn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Te+1,It,Hn.width,Hn.height,0,xt,Et,Hn.data)}}else{ne?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,xt,Et,tt[Bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,It,xt,Et,tt[Bt]);for(let Te=0;Te<ae.length;Te++){let Le=ae[Te];ne?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Te+1,0,0,xt,Et,Le.image[Bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Te+1,It,xt,Et,Le.image[Bt])}}}L(S)&&S.mipmapsAutoUpdate===!0&&C(i.TEXTURE_CUBE_MAP),Ct.__version=gt.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function $e(P,S,it,St,gt,Ct){let Ut=r.convert(it.format,it.colorSpace),ut=r.convert(it.type),dt=I(it.internalFormat,Ut,ut,it.normalized,it.colorSpace),Lt=n.get(S),D=n.get(it);if(D.__renderTarget=S,!Lt.__hasExternalTextures){let tt=Math.max(1,S.width>>Ct),et=Math.max(1,S.height>>Ct);gt===i.TEXTURE_3D||gt===i.TEXTURE_2D_ARRAY?e.texImage3D(gt,Ct,dt,tt,et,S.depth,0,Ut,ut,null):e.texImage2D(gt,Ct,dt,tt,et,0,Ut,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Rt(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,gt,D.__webglTexture,0,ce(S)):(gt===i.TEXTURE_2D||gt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,St,gt,D.__webglTexture,Ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function zn(P,S,it){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){let St=S.depthTexture,gt=St&&St.isDepthTexture?St.type:null,Ct=v(S.stencilBuffer,gt),Ut=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Rt(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce(S),Ct,S.width,S.height):it?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce(S),Ct,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,P)}else{let St=S.textures;for(let gt=0;gt<St.length;gt++){let Ct=St[gt],Ut=r.convert(Ct.format,Ct.colorSpace),ut=r.convert(Ct.type),dt=I(Ct.internalFormat,Ut,ut,Ct.normalized,Ct.colorSpace);Rt(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce(S),dt,S.width,S.height):it?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce(S),dt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,dt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ke(P,S,it){let St=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let gt=n.get(S.depthTexture);gt.__renderTarget=S;let Ct=St?S.depthTexture.image[0]:S.depthTexture.image;(!gt.__webglTexture||Ct.width!==S.width||Ct.height!==S.height)&&(Ct.width=S.width,Ct.height=S.height,S.depthTexture.needsUpdate=!0),St?At(S.depthTexture,0):kt(S.depthTexture,0);let Ut=gt.__webglTexture,ut=ce(S),dt=St?i.TEXTURE_CUBE_MAP_POSITIVE_X+it:i.TEXTURE_2D,Lt=S.depthTexture.format===fs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===rs)Rt(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Lt,dt,Ut,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,Lt,dt,Ut,0);else if(S.depthTexture.format===fs)Rt(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Lt,dt,Ut,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,Lt,dt,Ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pn(P){let S=n.get(P),it=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let St=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),St){let gt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,St.removeEventListener("dispose",gt)};St.addEventListener("dispose",gt),S.__depthDisposeCallback=gt}S.__boundDepthTexture=St}if(P.depthTexture&&!S.__autoAllocateDepthBuffer)if(it)for(let St=0;St<6;St++)Ke(S.__webglFramebuffer[St],P,St);else P.texture.mipmaps.length>0?Ke(S.__webglFramebuffer[0],P,0):Ke(S.__webglFramebuffer,P,0);else if(it){S.__webglDepthbuffer=[];for(let St=0;St<6;St++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[St]),S.__webglDepthbuffer[St]===void 0)S.__webglDepthbuffer[St]=i.createRenderbuffer(),zn(S.__webglDepthbuffer[St],P,!1);else{let gt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=S.__webglDepthbuffer[St];i.bindRenderbuffer(i.RENDERBUFFER,Ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,Ct)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),zn(S.__webglDepthbuffer,P,!1);else{let gt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,Ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tn(P,S,it){let St=n.get(P);S!==void 0&&$e(St.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),it!==void 0&&pn(P)}function Dn(P){let S=P.texture,it=n.get(P),St=n.get(S);P.addEventListener("dispose",K),$(P);let gt=P.textures,Ct=P.isWebGLCubeRenderTarget===!0,Ut=gt.length>1;if(Ut||(St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture()),St.__version=S.version,a.memory.textures++),Ct){it.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(S.mipmaps.length>0){it.__webglFramebuffer[ut]=[];for(let dt=0;dt<S.mipmaps.length;dt++)it.__webglFramebuffer[ut][dt]=i.createFramebuffer()}else it.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(S.mipmaps.length>0){it.__webglFramebuffer=[];for(let ut=0;ut<S.mipmaps.length;ut++)it.__webglFramebuffer[ut]=i.createFramebuffer()}else it.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let ut=0,dt=gt.length;ut<dt;ut++){let Lt=n.get(gt[ut]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Rt(P)===!1){it.__webglMultisampledFramebuffer=i.createFramebuffer(),it.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let ut=0;ut<gt.length;ut++){let dt=gt[ut];it.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,it.__webglColorRenderbuffer[ut]);let Lt=r.convert(dt.format,dt.colorSpace),D=r.convert(dt.type),tt=I(dt.internalFormat,Lt,D,dt.normalized,dt.colorSpace,P.isXRRenderTarget===!0),et=ce(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,et,tt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,it.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(it.__webglDepthRenderbuffer=i.createRenderbuffer(),zn(it.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ct){e.bindTexture(i.TEXTURE_CUBE_MAP,St.__webglTexture),le(i.TEXTURE_CUBE_MAP,S);for(let ut=0;ut<6;ut++)if(S.mipmaps.length>0)for(let dt=0;dt<S.mipmaps.length;dt++)$e(it.__webglFramebuffer[ut][dt],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,dt);else $e(it.__webglFramebuffer[ut],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);L(S)?C(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(Ut){for(let ut=0,dt=gt.length;ut<dt;ut++){let Lt=gt[ut],D=n.get(Lt),tt=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(tt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,D.__webglTexture),le(tt,Lt),$e(it.__webglFramebuffer,P,Lt,i.COLOR_ATTACHMENT0+ut,tt,0),L(Lt)&&C(tt)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ut=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,St.__webglTexture),le(ut,S),S.mipmaps.length>0)for(let dt=0;dt<S.mipmaps.length;dt++)$e(it.__webglFramebuffer[dt],P,S,i.COLOR_ATTACHMENT0,ut,dt);else $e(it.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,ut,0);L(S)?C(ut):S.mipmaps.length>0&&i.texParameteri(ut,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&pn(P)}function k(P){let S=P.textures;for(let it=0,St=S.length;it<St;it++){let gt=S[it];if(L(gt)&&gt.mipmapsAutoUpdate===!0){let Ct=U(P),Ut=n.get(gt).__webglTexture;e.bindTexture(Ct,Ut),C(Ct),e.unbindTexture()}}}let Un=[];function te(P){if(P.samples>0){if(Rt(P)===!1){let S=P.textures,it=P.width,St=P.height,gt=i.COLOR_BUFFER_BIT,Ct=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(P),ut=S.length>1;if(ut)for(let Lt=0;Lt<S.length;Lt++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Lt=0;Lt<S.length;Lt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(gt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(gt|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Lt]);let D=n.get(S[Lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,D,0)}i.blitFramebuffer(0,0,it,St,0,0,it,St,gt,i.NEAREST),h===!0&&(Un.length=0,Un.push(i.COLOR_ATTACHMENT0+Lt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Un.push(Ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Un))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let Lt=0;Lt<S.length;Lt++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Lt]);let D=n.get(S[Lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,D,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&h){let S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ce(P){return Math.min(s.maxSamples,P.samples)}function Rt(P){let S=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ye(P){let S=a.render.frame;f.get(P)!==S&&(f.set(P,S),P.update())}function ee(P,S){let it=P.colorSpace,St=P.format,gt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||it!==Wa&&it!==ps&&(Pe.getTransfer(it)===He?(St!==Ii||gt!==Xn)&&oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):de("WebGLTextures: Unsupported texture color space:",it)),S}function re(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(u.width=P.naturalWidth||P.width,u.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(u.width=P.displayWidth,u.height=P.displayHeight):(u.width=P.width,u.height=P.height),u}this.allocateTextureUnit=fe,this.resetTextureUnits=_t,this.getTextureUnits=vt,this.setTextureUnits=Qt,this.setTexture2D=kt,this.setTexture2DArray=Zt,this.setTexture3D=Dt,this.setTextureCube=At,this.rebindTextures=Tn,this.setupRenderTarget=Dn,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=pn,this.setupFrameBufferTexture=$e,this.useMultisampledRTT=Rt,this.dispose=ot}function rv(i,t){function e(n,s=ps){let r,a=Pe.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===nc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ic)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===fu)return i.BYTE;if(n===pu)return i.SHORT;if(n===la)return i.UNSIGNED_SHORT;if(n===ec)return i.INT;if(n===Ci)return i.UNSIGNED_INT;if(n===_i)return i.FLOAT;if(n===Pi)return i.HALF_FLOAT;if(n===xu)return i.ALPHA;if(n===_u)return i.RGB;if(n===Ii)return i.RGBA;if(n===rs)return i.DEPTH_COMPONENT;if(n===fs)return i.DEPTH_STENCIL;if(n===sc)return i.RED;if(n===rc)return i.RED_INTEGER;if(n===qs)return i.RG;if(n===ac)return i.RG_INTEGER;if(n===oc)return i.RGBA_INTEGER;if(n===fo||n===po||n===mo||n===go)if(a===He)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lc||n===cc||n===hc||n===uc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dc||n===fc||n===pc||n===mc||n===gc||n===xo||n===xc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dc||n===fc)return a===He?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===pc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===mc)return r.COMPRESSED_R11_EAC;if(n===gc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===xo)return r.COMPRESSED_RG11_EAC;if(n===xc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_c||n===yc||n===vc||n===Mc||n===Sc||n===bc||n===Ec||n===wc||n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Ic)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_c)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Mc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ec)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ac)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ic)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Lc||n===Nc||n===Dc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Lc)return a===He?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Dc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Uc||n===Fc||n===_o||n===Oc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Uc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_o)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===mr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var av=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ov=`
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

}`,Hu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new eo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new xi({vertexShader:av,fragmentShader:ov,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new hs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gu=class extends Ai{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",h=1,u=null,f=null,p=null,m=null,d=null,y=null,w=typeof XRWebGLBinding<"u",_=new Hu,x={},R=e.getContextAttributes(),L=null,C=null,U=[],I=[],v=new Yt,A=null,$=null,G=new Fn;G.viewport=new en;let Z=new Fn;Z.viewport=new en;let K=[G,Z],lt=new Jl,W=null,ot=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(mt){let kt=U[mt];return kt===void 0&&(kt=new Kr,U[mt]=kt),kt.getTargetRaySpace()},this.getControllerGrip=function(mt){let kt=U[mt];return kt===void 0&&(kt=new Kr,U[mt]=kt),kt.getGripSpace()},this.getHand=function(mt){let kt=U[mt];return kt===void 0&&(kt=new Kr,U[mt]=kt),kt.getHandSpace()};function ht(mt){let kt=I.indexOf(mt.inputSource);if(kt===-1)return;let Zt=U[kt];Zt!==void 0&&(Zt.update(mt.inputSource,mt.frame,u||a),Zt.dispatchEvent({type:mt.type,data:mt.inputSource}))}function rt(){s.removeEventListener("select",ht),s.removeEventListener("selectstart",ht),s.removeEventListener("selectend",ht),s.removeEventListener("squeeze",ht),s.removeEventListener("squeezestart",ht),s.removeEventListener("squeezeend",ht),s.removeEventListener("end",rt),s.removeEventListener("inputsourceschange",Mt);for(let mt=0;mt<U.length;mt++){let kt=I[mt];kt!==null&&(I[mt]=null,U[mt].disconnect(kt))}W=null,ot=null,_.reset();for(let mt in x)delete x[mt];if(t.setRenderTarget(L),d=null,m=null,p=null,s=null,C=null,fe.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(v.width,v.height,!1),$!==null){let mt=$.camera;mt.fov=$.fov,mt.zoom=$.zoom,mt.updateProjectionMatrix(),$=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(mt){r=mt,n.isPresenting===!0&&oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(mt){l=mt,n.isPresenting===!0&&oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(mt){u=mt},this.getBaseLayer=function(){return m!==null?m:d},this.getBinding=function(){return p===null&&w&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(mt){if(s=mt,s!==null){if(L=t.getRenderTarget(),s.addEventListener("select",ht),s.addEventListener("selectstart",ht),s.addEventListener("selectend",ht),s.addEventListener("squeeze",ht),s.addEventListener("squeezestart",ht),s.addEventListener("squeezeend",ht),s.addEventListener("end",rt),s.addEventListener("inputsourceschange",Mt),R.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(v),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let Zt=null,Dt=null,At=null;R.depth&&(At=R.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Zt=R.stencil?fs:rs,Dt=R.stencil?mr:Ci);let he={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};p=this.getBinding(),m=p.createProjectionLayer(he),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),C=new ii(m.textureWidth,m.textureHeight,{format:Ii,type:Xn,depthTexture:new cs(m.textureWidth,m.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,Zt),stencilBuffer:R.stencil,colorSpace:t.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let Zt={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Zt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),C=new ii(d.framebufferWidth,d.framebufferHeight,{format:Ii,type:Xn,colorSpace:t.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(h),u=null,a=await s.requestReferenceSpace(l),fe.setContext(s),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Mt(mt){for(let kt=0;kt<mt.removed.length;kt++){let Zt=mt.removed[kt],Dt=I.indexOf(Zt);Dt>=0&&(I[Dt]=null,U[Dt].disconnect(Zt))}for(let kt=0;kt<mt.added.length;kt++){let Zt=mt.added[kt],Dt=I.indexOf(Zt);if(Dt===-1){for(let he=0;he<U.length;he++)if(he>=I.length){I.push(Zt),Dt=he;break}else if(I[he]===null){I[he]=Zt,Dt=he;break}if(Dt===-1)break}let At=U[Dt];At&&At.connect(Zt)}}function ct(mt,kt){kt===null?mt.matrixWorld.copy(mt.matrix):mt.matrixWorld.multiplyMatrices(kt.matrixWorld,mt.matrix),mt.matrixWorldInverse.copy(mt.matrixWorld).invert()}this.updateCamera=function(mt){if(s===null)return;let kt=mt.near,Zt=mt.far;_.texture!==null&&(_.depthNear>0&&(kt=_.depthNear),_.depthFar>0&&(Zt=_.depthFar)),lt.near=Z.near=G.near=kt,lt.far=Z.far=G.far=Zt,(W!==lt.near||ot!==lt.far)&&(s.updateRenderState({depthNear:lt.near,depthFar:lt.far}),W=lt.near,ot=lt.far),lt.layers.mask=mt.layers.mask|6,G.layers.mask=lt.layers.mask&-5,Z.layers.mask=lt.layers.mask&-3;let Dt=mt.parent,At=lt.cameras;ct(lt,Dt);for(let he=0;he<At.length;he++)ct(At[he],Dt);lt.projectionMatrix.copy(G.projectionMatrix),lt.projectionMatrixInverse.copy(G.projectionMatrixInverse),$===null&&mt.isPerspectiveCamera&&($={camera:mt,fov:mt.fov,zoom:mt.zoom}),_t(mt,lt,Dt)};function _t(mt,kt,Zt){Zt===null?mt.matrix.copy(kt.matrixWorld):(mt.matrix.copy(Zt.matrixWorld),mt.matrix.invert(),mt.matrix.multiply(kt.matrixWorld)),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.updateMatrixWorld(!0),mt.projectionMatrix.copy(kt.projectionMatrix),mt.projectionMatrixInverse.copy(kt.projectionMatrixInverse),mt.isPerspectiveCamera&&(mt.fov=Zr*2*Math.atan(1/mt.projectionMatrix.elements[5]),mt.zoom=1)}this.getCamera=function(){return lt},this.getFoveation=function(){if(!(m===null&&d===null))return h},this.setFoveation=function(mt){h=mt,m!==null&&(m.fixedFoveation=mt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=mt)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(lt)},this.getCameraTexture=function(mt){return x[mt]};let vt=null;function Qt(mt,kt){if(f=kt.getViewerPose(u||a),y=kt,f!==null){let Zt=f.views;d!==null&&(t.setRenderTargetFramebuffer(C,d.framebuffer),t.setRenderTarget(C));let Dt=!1;Zt.length!==lt.cameras.length&&(lt.cameras.length=0,Dt=!0);for(let Vt=0;Vt<Zt.length;Vt++){let le=Zt[Vt],Oe=null;if(d!==null)Oe=d.getViewport(le);else{let Kt=p.getViewSubImage(m,le);Oe=Kt.viewport,Vt===0&&(t.setRenderTargetTextures(C,Kt.colorTexture,Kt.depthStencilTexture),t.setRenderTarget(C))}let pe=K[Vt];pe===void 0&&(pe=new Fn,pe.layers.enable(Vt),pe.viewport=new en,K[Vt]=pe),pe.matrix.fromArray(le.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(le.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),Vt===0&&(lt.matrix.copy(pe.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale)),Dt===!0&&lt.cameras.push(pe)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&w){p=n.getBinding();let Vt=p.getDepthInformation(Zt[0]);Vt&&Vt.isValid&&Vt.texture&&_.init(Vt,s.renderState)}if(At&&At.includes("camera-access")&&w){t.state.unbindTexture(),p=n.getBinding();for(let Vt=0;Vt<Zt.length;Vt++){let le=Zt[Vt].camera;if(le){let Oe=x[le];Oe||(Oe=new eo,x[le]=Oe);let pe=p.getCameraImage(le);Oe.sourceTexture=pe}}}}for(let Zt=0;Zt<U.length;Zt++){let Dt=I[Zt],At=U[Zt];Dt!==null&&At!==void 0&&At.update(Dt,kt,u||a)}vt&&vt(mt,kt),kt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:kt}),y=null}let fe=new yp;fe.setAnimationLoop(Qt),this.setAnimationLoop=function(mt){vt=mt},this.dispose=function(){}}},lv=new Fe,Cp=new xe;Cp.set(-1,0,0,0,1,0,0,0,1);function cv(i,t){function e(_,x){_.matrixAutoUpdate===!0&&_.updateMatrix(),x.value.copy(_.matrix)}function n(_,x){x.color.getRGB(_.fogColor.value,Cu(i)),x.isFog?(_.fogNear.value=x.near,_.fogFar.value=x.far):x.isFogExp2&&(_.fogDensity.value=x.density)}function s(_,x,R,L,C){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(_,x):x.isMeshLambertMaterial?(r(_,x),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(_,x),p(_,x)):x.isMeshPhongMaterial?(r(_,x),f(_,x),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(_,x),m(_,x),x.isMeshPhysicalMaterial&&d(_,x,C)):x.isMeshMatcapMaterial?(r(_,x),y(_,x)):x.isMeshDepthMaterial?r(_,x):x.isMeshDistanceMaterial?(r(_,x),w(_,x)):x.isMeshNormalMaterial?r(_,x):x.isLineBasicMaterial?(a(_,x),x.isLineDashedMaterial&&l(_,x)):x.isPointsMaterial?h(_,x,R,L):x.isSpriteMaterial?u(_,x):x.isShadowMaterial?(_.color.value.copy(x.color),_.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(_,x){_.opacity.value=x.opacity,x.color&&_.diffuse.value.copy(x.color),x.emissive&&_.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(_.map.value=x.map,e(x.map,_.mapTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,e(x.alphaMap,_.alphaMapTransform)),x.bumpMap&&(_.bumpMap.value=x.bumpMap,e(x.bumpMap,_.bumpMapTransform),_.bumpScale.value=x.bumpScale,x.side===wn&&(_.bumpScale.value*=-1)),x.normalMap&&(_.normalMap.value=x.normalMap,e(x.normalMap,_.normalMapTransform),_.normalScale.value.copy(x.normalScale),x.side===wn&&_.normalScale.value.negate()),x.displacementMap&&(_.displacementMap.value=x.displacementMap,e(x.displacementMap,_.displacementMapTransform),_.displacementScale.value=x.displacementScale,_.displacementBias.value=x.displacementBias),x.emissiveMap&&(_.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,_.emissiveMapTransform)),x.specularMap&&(_.specularMap.value=x.specularMap,e(x.specularMap,_.specularMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest);let R=t.get(x),L=R.envMap,C=R.envMapRotation;L&&(_.envMap.value=L,_.envMapRotation.value.setFromMatrix4(lv.makeRotationFromEuler(C)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(Cp),_.reflectivity.value=x.reflectivity,_.ior.value=x.ior,_.refractionRatio.value=x.refractionRatio),x.lightMap&&(_.lightMap.value=x.lightMap,_.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,_.lightMapTransform)),x.aoMap&&(_.aoMap.value=x.aoMap,_.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,_.aoMapTransform))}function a(_,x){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,x.map&&(_.map.value=x.map,e(x.map,_.mapTransform))}function l(_,x){_.dashSize.value=x.dashSize,_.totalSize.value=x.dashSize+x.gapSize,_.scale.value=x.scale}function h(_,x,R,L){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,_.size.value=x.size*R,_.scale.value=L*.5,x.map&&(_.map.value=x.map,e(x.map,_.uvTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,e(x.alphaMap,_.alphaMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest)}function u(_,x){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,_.rotation.value=x.rotation,x.map&&(_.map.value=x.map,e(x.map,_.mapTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,e(x.alphaMap,_.alphaMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest)}function f(_,x){_.specular.value.copy(x.specular),_.shininess.value=Math.max(x.shininess,1e-4)}function p(_,x){x.gradientMap&&(_.gradientMap.value=x.gradientMap)}function m(_,x){_.metalness.value=x.metalness,x.metalnessMap&&(_.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,_.metalnessMapTransform)),_.roughness.value=x.roughness,x.roughnessMap&&(_.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,_.roughnessMapTransform)),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)}function d(_,x,R){_.ior.value=x.ior,x.diffuseRoughness>0&&(_.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),x.sheen>0&&(_.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),_.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(_.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,_.sheenColorMapTransform)),x.sheenRoughnessMap&&(_.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,_.sheenRoughnessMapTransform))),x.clearcoat>0&&(_.clearcoat.value=x.clearcoat,_.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(_.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,_.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(_.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===wn&&_.clearcoatNormalScale.value.negate())),x.dispersion>0&&(_.dispersion.value=x.dispersion),x.retroreflectivity>0&&(_.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(_.iridescence.value=x.iridescence,_.iridescenceIOR.value=x.iridescenceIOR,_.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(_.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,_.iridescenceMapTransform)),x.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),x.transmission>0&&(_.transmission.value=x.transmission,_.transmissionSamplerMap.value=R.texture,_.transmissionSamplerSize.value.set(R.width,R.height),x.transmissionMap&&(_.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,_.transmissionMapTransform)),_.thickness.value=x.thickness,x.thicknessMap&&(_.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=x.attenuationDistance,_.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(_.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(_.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=x.specularIntensity,_.specularColor.value.copy(x.specularColor),x.specularColorMap&&(_.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,_.specularColorMapTransform)),x.specularIntensityMap&&(_.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,_.specularIntensityMapTransform))}function y(_,x){x.matcap&&(_.matcap.value=x.matcap)}function w(_,x){let R=t.get(x).light;_.referencePosition.value.setFromMatrixPosition(R.matrixWorld),_.nearDistance.value=R.shadow.camera.near,_.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function hv(i,t,e,n){let s={},r={};function a(R,L){let C=L.program;n.uniformBlockBinding(R,C,s[R.id])}function l(R,L){let C=s[R.id];C===void 0&&(y(R),C=h(R),s[R.id]=C,R.addEventListener("dispose",_));let U=L.program;n.updateUBOMapping(R,U);let I=t.render.frame;r[R.id]!==I&&(u(R),r[R.id]=I)}function h(R){let L=i.createBuffer(),C=R.__size,U=R.usage;return i.bindBuffer(i.UNIFORM_BUFFER,L),i.bufferData(i.UNIFORM_BUFFER,C,U),i.bindBuffer(i.UNIFORM_BUFFER,null),L}function u(R){let L=s[R.id],C=R.uniforms,U=R.__cache;i.bindBuffer(i.UNIFORM_BUFFER,L);for(let I=0,v=C.length;I<v;I++){let A=C[I];if(Array.isArray(A))for(let $=0,G=A.length;$<G;$++)f(A[$],I,$,U);else f(A,I,0,U)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(R,L,C,U){if(m(R,L,C,U)===!0){let I=R.__offset,v=R.value;if(Array.isArray(v)){let A=0;for(let $=0;$<v.length;$++){let G=v[$],Z=w(G,!0);p(G,R.__data,A),A+=Z.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,R.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,I,R.__data)}}function p(R,L,C){typeof R=="number"||typeof R=="boolean"?L[C]=R:R.isMatrix3?(L[C]=R.elements[0],L[C+1]=R.elements[1],L[C+2]=R.elements[2],L[C+3]=0,L[C+4]=R.elements[3],L[C+5]=R.elements[4],L[C+6]=R.elements[5],L[C+7]=0,L[C+8]=R.elements[6],L[C+9]=R.elements[7],L[C+10]=R.elements[8],L[C+11]=0):ArrayBuffer.isView(R)?L.set(R.subarray(0,L.length-C),C):R.toArray(L,C)}function m(R,L,C,U){let I=R.value,v=L+"_"+C;if(Array.isArray(I)){U[v]===void 0&&(U[v]=[]);let A=U[v],$=!1;for(let G=0;G<I.length;G++)d(I[G],A,G)===!0&&($=!0);return $}return d(I,U,v)}function d(R,L,C){if(L[C]===void 0)return typeof R=="number"||typeof R=="boolean"?L[C]=R:ArrayBuffer.isView(R)?L[C]=R.slice():L[C]=R.clone(),!0;{let U=L[C];if(typeof R=="number"||typeof R=="boolean"){if(U!==R)return L[C]=R,!0}else{if(ArrayBuffer.isView(R))return!0;if(U.equals(R)===!1)return U.copy(R),!0}}return!1}function y(R){let L=R.uniforms,C=0,U=16;for(let v=0,A=L.length;v<A;v++){let $=Array.isArray(L[v])?L[v]:[L[v]];for(let G=0,Z=$.length;G<Z;G++){let K=$[G],lt=Array.isArray(K.value)?K.value:[K.value],W=Array.isArray(L[v])||Array.isArray(K.value),ot=C;for(let rt=0,Mt=lt.length;rt<Mt;rt++){let ct=lt[rt],_t=w(ct,W),vt=C%U,Qt=vt%_t.boundary,fe=vt+Qt;C+=Qt,fe!==0&&U-fe<_t.storage&&(C+=U-fe),rt===0&&(ot=C),C+=_t.storage}let ht=K.type==="int"?Int32Array:K.type==="uint"?Uint32Array:Float32Array;K.__data=new ht((C-ot)/Float32Array.BYTES_PER_ELEMENT),K.__offset=ot}}let I=C%U;return I>0&&(C+=U-I),R.__size=C,R.__cache={},this}function w(R,L){let C={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(C.boundary=4,C.storage=4):R.isVector2?(C.boundary=8,C.storage=8):R.isVector3||R.isColor?(C.boundary=16,C.storage=12):R.isVector4?(C.boundary=16,C.storage=16):R.isMatrix3?(C.boundary=16,C.storage=48):R.isMatrix4?(C.boundary=16,C.storage=64):R.isTexture?oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(R)?(C.boundary=16,C.storage=R.byteLength):oe("WebGLRenderer: Unsupported uniform value type.",R),L===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function _(R){let L=R.target;L.removeEventListener("dispose",_),i.deleteBuffer(s[L.id]),delete s[L.id],delete r[L.id]}function x(){for(let R in s)i.deleteBuffer(s[R]);s={},r={}}return{bind:a,update:l,dispose:x}}var uv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gi=null;function dv(){return Gi===null&&(Gi=new $a(uv,16,16,qs,Pi),Gi.name="DFG_LUT",Gi.minFilter=On,Gi.magFilter=On,Gi.wrapS=Bi,Gi.wrapT=Bi,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}var Hc=class{constructor(t={}){let{canvas:e=Gf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:m=!1,outputBufferType:d=Xn}=t;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=a;let w=d,_=new Set([oc,ac,rc]),x=new Set([Xn,Ci,la,mr,nc,ic]),R=new Uint32Array(4),L=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[]},U=null,I=null,v=[],A=[],$=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let G=this,Z=!1,K=null,lt=null,W=null,ot=null;this._outputColorSpace=sn;let ht=0,rt=0,Mt=null,ct=-1,_t=null,vt=new en,Qt=new en,fe=null,mt=new _e(0),kt=0,Zt=e.width,Dt=e.height,At=1,he=null,rn=null,Vt=new en(0,0,Zt,Dt),le=new en(0,0,Zt,Dt),Oe=!1,pe=new ks,Kt=new wl,me=!1,an=!1,$e=new Fe,zn=new V,Ke=new en,pn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Tn=!1;function Dn(){return Mt===null?At:1}let k=n;function Un(E,X){return e.getContext(E,X)}let te,ce,Rt,Ye,ee,re,P,S,it,St,gt,Ct,Ut,ut,dt,Lt,D,tt,et,xt,Et,It,ne;try{let E={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${$l}`),e.addEventListener("webglcontextlost",Pt,!1),e.addEventListener("webglcontextrestored",ae,!1),e.addEventListener("webglcontextcreationerror",Bt,!1),k===null){let X="webgl2";if(k=Un(X,E),k===null)throw Un(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ye()}catch(E){throw e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),de("WebGLRenderer: "+E.message),E}function ye(){te=new b_(k),te.init(),Et=new rv(k,te),ce=new d_(k,te,t,Et),Rt=new iv(k,te),ce.reversedDepthBuffer&&m&&Rt.buffers.depth.setReversed(!0),lt=k.createFramebuffer(),W=k.createFramebuffer(),ot=k.createFramebuffer(),Ye=new T_(k),ee=new Vy,re=new sv(k,te,Rt,ee,ce,Et,Ye),P=new S_(G),S=new Rg(k),It=new h_(k,S),it=new E_(k,S,Ye,It),St=new R_(k,it,S,It,Ye),tt=new A_(k,ce,re),dt=new f_(ee),gt=new Gy(G,P,te,ce,It,dt),Ct=new cv(G,ee),Ut=new Xy,ut=new Ky(te),D=new c_(G,P,Rt,St,y,h),Lt=new nv(G,St,ce),ne=new hv(k,Ye,ce,Rt),et=new u_(k,te,Ye),xt=new w_(k,te,Ye),Ye.programs=gt.programs,G.capabilities=ce,G.extensions=te,G.properties=ee,G.renderLists=Ut,G.shadowMap=Lt,G.state=Rt,G.info=Ye}w!==Xn&&($=new P_(w,e.width,e.height,l,s,r));let ft=new Gu(G,k);this.xr=ft,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let E=te.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=te.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return At},this.setPixelRatio=function(E){E!==void 0&&(At=E,this.setSize(Zt,Dt,!1))},this.getSize=function(E){return E.set(Zt,Dt)},this.setSize=function(E,X,at=!0){if(ft.isPresenting){oe("WebGLRenderer: Can't change size while VR device is presenting.");return}Zt=E,Dt=X,e.width=Math.floor(E*At),e.height=Math.floor(X*At),at===!0&&(e.style.width=E+"px",e.style.height=X+"px"),$!==null&&$.setSize(e.width,e.height),this.setViewport(0,0,E,X)},this.getDrawingBufferSize=function(E){return E.set(Zt*At,Dt*At).floor()},this.setDrawingBufferSize=function(E,X,at){Zt=E,Dt=X,At=at,e.width=Math.floor(E*at),e.height=Math.floor(X*at),this.setViewport(0,0,E,X)},this.setEffects=function(E){if(w===Xn){de("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let X=0;X<E.length;X++)if(E[X].isOutputPass===!0){oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}$.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(vt)},this.getViewport=function(E){return E.copy(Vt)},this.setViewport=function(E,X,at,nt){E.isVector4?Vt.set(E.x,E.y,E.z,E.w):Vt.set(E,X,at,nt),Rt.viewport(vt.copy(Vt).multiplyScalar(Dn()).round())},this.getScissor=function(E){return E.copy(le)},this.setScissor=function(E,X,at,nt){E.isVector4?le.set(E.x,E.y,E.z,E.w):le.set(E,X,at,nt),Rt.scissor(Qt.copy(le).multiplyScalar(Dn()).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(E){Rt.setScissorTest(Oe=E)},this.setOpaqueSort=function(E){he=E},this.setTransparentSort=function(E){rn=E},this.getClearColor=function(E){return E.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(E=!0,X=!0,at=!0){let nt=0;if(E){let st=!1;if(Mt!==null){let Nt=Mt.texture.format;st=_.has(Nt)}if(st){let Nt=Mt.texture.type,Gt=x.has(Nt),bt=D.getClearColor(),Tt=D.getClearAlpha(),Xt=bt.r,se=bt.g,we=bt.b;Gt?(R[0]=Xt,R[1]=se,R[2]=we,R[3]=Tt,k.clearBufferuiv(k.COLOR,0,R)):(L[0]=Xt,L[1]=se,L[2]=we,L[3]=Tt,k.clearBufferiv(k.COLOR,0,L))}else nt|=k.COLOR_BUFFER_BIT}X&&(nt|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),at&&(nt|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),nt!==0&&k.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),K=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),D.dispose(),Ut.dispose(),ut.dispose(),re.dispose(),ee.dispose(),P.dispose(),St.dispose(),it.dispose(),It.dispose(),ne.dispose(),gt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Eo),ft.removeEventListener("sessionend",fa),Gn.stop()};function Pt(E){E.preventDefault(),bu("WebGLRenderer: Context Lost."),Z=!0}function ae(){bu("WebGLRenderer: Context Restored."),Z=!1;let E=Ye.autoReset,X=Lt.enabled,at=Lt.autoUpdate,nt=Lt.needsUpdate,st=Lt.type;ye(),Ye.autoReset=E,Lt.enabled=X,Lt.autoUpdate=at,Lt.needsUpdate=nt,Lt.type=st}function Bt(E){de("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Te(E){let X=E.target;X.removeEventListener("dispose",Te),Le(X)}function Le(E){Hn(E),ee.remove(E)}function Hn(E){let X=ee.get(E).programs;X!==void 0&&(X.forEach(function(at){gt.releaseProgram(at)}),E.isShaderMaterial&&gt.releaseShaderCache(E))}this.renderBufferDirect=function(E,X,at,nt,st,Nt){X===null&&(X=pn);let Gt=st.isMesh&&st.matrixWorld.determinantAffine()<0,bt=Zc(E,X,at,nt,st);Rt.setMaterial(nt,Gt);let Tt=at.index,Xt=1;if(nt.wireframe===!0){if(Tt=it.getWireframeAttribute(at),Tt===void 0)return;Xt=2}let se=at.drawRange,we=at.attributes.position,Jt=se.start*Xt,Se=(se.start+se.count)*Xt;Nt!==null&&(Jt=Math.max(Jt,Nt.start*Xt),Se=Math.min(Se,(Nt.start+Nt.count)*Xt)),Tt!==null?(Jt=Math.max(Jt,0),Se=Math.min(Se,Tt.count)):we!=null&&(Jt=Math.max(Jt,0),Se=Math.min(Se,we.count));let Ze=Se-Jt;if(Ze<0||Ze===1/0)return;It.setup(st,nt,bt,at,Tt);let Re,Be=et;if(Tt!==null&&(Re=S.get(Tt),Be=xt,Be.setIndex(Re)),st.isMesh)nt.wireframe===!0?(Rt.setLineWidth(nt.wireframeLinewidth*Dn()),Be.setMode(k.LINES)):Be.setMode(k.TRIANGLES);else if(st.isLine){let We=nt.linewidth;We===void 0&&(We=1),Rt.setLineWidth(We*Dn()),st.isLineSegments?Be.setMode(k.LINES):st.isLineLoop?Be.setMode(k.LINE_LOOP):Be.setMode(k.LINE_STRIP)}else st.isPoints?Be.setMode(k.POINTS):st.isSprite&&Be.setMode(k.TRIANGLES);if(st.isBatchedMesh)if(te.get("WEBGL_multi_draw"))Be.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else{let We=st._multiDrawStarts,zt=st._multiDrawCounts,Sn=st._multiDrawCount,De=Tt?S.get(Tt).bytesPerElement:1,Xi=ee.get(nt).currentProgram.getUniforms();for(let mn=0;mn<Sn;mn++)Xi.setValue(k,"_gl_DrawID",mn),Be.render(We[mn]/De,zt[mn])}else if(st.isInstancedMesh)Be.renderInstances(Jt,Ze,st.count);else if(at.isInstancedBufferGeometry){let We=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,zt=Math.min(at.instanceCount,We);Be.renderInstances(Jt,Ze,zt)}else Be.render(Jt,Ze)};function li(E,X,at,nt){K!==null&&E.isNodeMaterial&&K.setObject(nt,E),me===!0&&dt.setState(E,at,!1),E.transparent===!0&&E.side===kn&&E.forceSinglePass===!1?(E.side=wn,E.needsUpdate=!0,Zn(E,X,nt),E.side=Xs,E.needsUpdate=!0,Zn(E,X,nt),E.side=kn):Zn(E,X,nt)}this.compile=function(E,X,at=null){at===null&&(at=E),K!==null&&K.renderStart(E,X,at),I=ut.get(at),I.init(X),A.push(I),at.traverseVisible(function(st){st.isLight&&st.layers.test(X.layers)&&(I.pushLight(st),st.castShadow&&I.pushShadow(st))}),E!==at&&E.traverseVisible(function(st){st.isLight&&st.layers.test(X.layers)&&(I.pushLight(st),st.castShadow&&I.pushShadow(st))}),I.setupLights(),K!==null&&K.updateLights(I.state.lightsArray),an=this.localClippingEnabled,me=dt.init(this.clippingPlanes,an),me===!0&&dt.setGlobalState(this.clippingPlanes,X),K!==null&&Lt.render(I.state.shadowsArray,at,X);let nt=new Set;return E.traverse(function(st){if(!(st.isMesh||st.isPoints||st.isLine||st.isSprite))return;let Nt=st.material;if(Nt)if(Array.isArray(Nt))for(let Gt=0;Gt<Nt.length;Gt++){let bt=Nt[Gt];li(bt,at,X,st),nt.add(bt)}else li(Nt,at,X,st),nt.add(Nt)}),I=A.pop(),K!==null&&K.renderEnd(),nt},this.compileAsync=function(E,X,at=null){let nt=this.compile(E,X,at);return new Promise(st=>{function Nt(){if(nt.forEach(function(Gt){let Tt=ee.get(Gt).currentProgram;(Tt===void 0||Tt.isReady())&&nt.delete(Gt)}),nt.size===0){st(E);return}setTimeout(Nt,10)}te.get("KHR_parallel_shader_compile")!==null?Nt():setTimeout(Nt,10)})};let Wi=null;function bo(E){Wi&&Wi(E)}function Eo(){Gn.stop()}function fa(){Gn.start()}let Gn=new yp;Gn.setAnimationLoop(bo),typeof self<"u"&&Gn.setContext(self),this.setAnimationLoop=function(E){Wi=E,ft.setAnimationLoop(E),E===null?Gn.stop():Gn.start()},ft.addEventListener("sessionstart",Eo),ft.addEventListener("sessionend",fa),this.render=function(E,X){if(X!==void 0&&X.isCamera!==!0){de("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Z===!0)return;K!==null&&K.renderStart(E,X);let at=ft.enabled===!0&&ft.isPresenting===!0,nt=$!==null&&(Mt===null||at)&&$.begin(G,Mt);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&($===null||$.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(X),X=ft.getCamera()),E.isScene===!0&&E.onBeforeRender(G,E,X,Mt),I=ut.get(E,A.length),I.init(X),I.state.textureUnits=re.getTextureUnits(),A.push(I),$e.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?Kt.setFromArrayCamera(X):pe.setFromProjectionMatrix($e,pi,X.reversedDepth),an=this.localClippingEnabled,me=dt.init(this.clippingPlanes,an),U=Ut.get(E,v.length),U.init(),v.push(U),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let Gt=G.xr.getDepthSensingMesh();Gt!==null&&ms(Gt,X,-1/0,G.sortObjects)}ms(E,X,0,G.sortObjects),U.finish(),K!==null&&K.updateLights(I.state.lightsArray),G.sortObjects===!0&&U.sort(he,rn),Tn=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,Tn&&D.addToRenderList(U,E),this.info.autoReset===!0&&this.info.reset(),me===!0&&dt.beginShadows();let st=I.state.shadowsArray;if(Lt.render(st,E,X),me===!0&&dt.endShadows(),(nt&&$.hasRenderPass())===!1){let Gt=U.opaque,bt=U.transmissive;if(I.setupLights(),X.isArrayCamera){let Tt=X.cameras;if(bt.length>0)for(let Xt=0,se=Tt.length;Xt<se;Xt++){let we=Tt[Xt];wo(Gt,bt,E,we)}Tn&&D.render(E);for(let Xt=0,se=Tt.length;Xt<se;Xt++){let we=Tt[Xt];pa(U,E,we,we.viewport)}}else bt.length>0&&wo(Gt,bt,E,X),Tn&&D.render(E),pa(U,E,X)}Mt!==null&&rt===0&&(re.updateMultisampleRenderTarget(Mt),re.updateRenderTargetMipmap(Mt)),nt&&$.end(G),E.isScene===!0&&E.onAfterRender(G,E,X),It.resetDefaultState(),ct=-1,_t=null,A.pop(),A.length>0?(I=A[A.length-1],re.setTextureUnits(I.state.textureUnits),me===!0&&dt.setGlobalState(G.clippingPlanes,I.state.camera)):I=null,v.pop(),v.length>0?U=v[v.length-1]:U=null,K!==null&&K.renderEnd()};function ms(E,X,at,nt){if(E.visible===!1)return;if(E.layers.test(X.layers)){if(E.isGroup)at=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(X);else if(E.isLight)I.pushLight(E),E.castShadow&&I.pushShadow(E);else if(E.isSprite){let Gt=X.isArrayCamera?Kt:pe;if(!E.frustumCulled||E.intersectsFrustum(Gt)){nt&&Ke.setFromMatrixPosition(E.matrixWorld).applyMatrix4($e);let bt=St.update(E),Tt=E.material;Tt.visible&&U.push(E,bt,Tt,at,Ke.z,null,X)}}else if(E.isMesh||E.isLine||E.isPoints){let Gt=X.isArrayCamera?Kt:pe;if(!E.frustumCulled||E.intersectsFrustum(Gt)){let bt=St.update(E),Tt=E.material;if(nt&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ke.copy(E.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Ke.copy(bt.boundingSphere.center)),Ke.applyMatrix4(E.matrixWorld).applyMatrix4($e)),Array.isArray(Tt)){let Xt=bt.groups;for(let se=0,we=Xt.length;se<we;se++){let Jt=Xt[se],Se=Tt[Jt.materialIndex];Se&&Se.visible&&U.push(E,bt,Se,at,Ke.z,Jt,X)}}else Tt.visible&&U.push(E,bt,Tt,at,Ke.z,null,X)}}}let Nt=E.children;for(let Gt=0,bt=Nt.length;Gt<bt;Gt++)ms(Nt[Gt],X,at,nt)}function pa(E,X,at,nt){let{opaque:st,transmissive:Nt,transparent:Gt}=E;I.setupLightsView(at),me===!0&&dt.setGlobalState(G.clippingPlanes,at),nt&&Rt.viewport(vt.copy(nt)),st.length>0&&Ys(st,X,at),Nt.length>0&&Ys(Nt,X,at),Gt.length>0&&Ys(Gt,X,at),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function wo(E,X,at,nt){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[nt.id]===void 0){let Jt=te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[nt.id]=new ii(1,1,{generateMipmaps:!0,type:Jt?Pi:Xn,minFilter:ds,samples:Math.max(4,ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Pe.workingColorSpace})}let Nt=I.state.transmissionRenderTarget[nt.id],Gt=nt.viewport||vt;Nt.setSize(Gt.z*G.transmissionResolutionScale,Gt.w*G.transmissionResolutionScale);let bt=G.getRenderTarget(),Tt=G.getActiveCubeFace(),Xt=G.getActiveMipmapLevel();G.setRenderTarget(Nt),G.getClearColor(mt),kt=G.getClearAlpha(),kt<1&&G.setClearColor(16777215,.5),G.clear(),Tn&&D.render(at);let se=G.toneMapping;G.toneMapping=Hi;let we=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),I.setupLightsView(nt),me===!0&&dt.setGlobalState(G.clippingPlanes,nt),Ys(E,at,nt),re.updateMultisampleRenderTarget(Nt),re.updateRenderTargetMipmap(Nt),te.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Se=0,Ze=X.length;Se<Ze;Se++){let Re=X[Se],{object:Be,geometry:We,material:zt,group:Sn}=Re;if(zt.side===kn&&Be.layers.test(nt.layers)){let De=zt.side;zt.side=wn,zt.needsUpdate=!0,ma(Be,at,nt,We,zt,Sn),zt.side=De,zt.needsUpdate=!0,Jt=!0}}Jt===!0&&(re.updateMultisampleRenderTarget(Nt),re.updateRenderTargetMipmap(Nt))}G.setRenderTarget(bt,Tt,Xt),G.setClearColor(mt,kt),we!==void 0&&(nt.viewport=we),G.toneMapping=se}function Ys(E,X,at){let nt=X.isScene===!0?X.overrideMaterial:null;for(let st=0,Nt=E.length;st<Nt;st++){let Gt=E[st],{object:bt,geometry:Tt,group:Xt}=Gt,se=Gt.material;se.allowOverride===!0&&nt!==null&&(se=nt),bt.layers.test(at.layers)&&ma(bt,X,at,Tt,se,Xt)}}function ma(E,X,at,nt,st,Nt){K!==null&&st.isNodeMaterial&&K.setObject(E,st),E.onBeforeRender(G,X,at,nt,st,Nt),E.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),st.onBeforeRender(G,X,at,nt,E,Nt),st.transparent===!0&&st.side===kn&&st.forceSinglePass===!1?(st.side=wn,st.needsUpdate=!0,G.renderBufferDirect(at,X,nt,st,E,Nt),st.side=Xs,st.needsUpdate=!0,G.renderBufferDirect(at,X,nt,st,E,Nt),st.side=kn):G.renderBufferDirect(at,X,nt,st,E,Nt),E.onAfterRender(G,X,at,nt,st,Nt)}function yi(E){let X=0;for(let at of E)at.texture!==null&&X++;return X}function Zn(E,X,at){X.isScene!==!0&&(X=pn);let nt=ee.get(E),st=I.state.lights,Nt=I.state.shadowsArray,Gt=st.state.version,bt=gt.getParameters(E,st.state,Nt,X,at,I.state.lightProbeGridArray),Tt=gt.getProgramCacheKey(bt),Xt=nt.programs;nt.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?X.environment:null,nt.fog=X.fog;let se=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;nt.envMap=P.get(E.envMap||nt.environment,se),nt.envMapRotation=nt.environment!==null&&E.envMap===null?X.environmentRotation:E.envMapRotation,Xt===void 0&&(E.addEventListener("dispose",Te),Xt=new Map,nt.programs=Xt,nt.programVariants=new Map);let we=Xt.get(Tt);if(we!==void 0){if(nt.currentProgram===we&&nt.lightsStateVersion===Gt)return Zs(E,bt),we}else bt.uniforms=gt.getUniforms(E),K!==null&&E.isNodeMaterial&&K.build(E,at,bt),E.onBeforeCompile(bt,G),we=gt.acquireProgram(bt,Tt),Xt.set(Tt,we),nt.uniforms=bt.uniforms;let Jt=nt.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Jt.clippingPlanes=dt.uniform),Zs(E,bt),nt.needsLights=ga(E),nt.lightsStateVersion=Gt,nt.needsLights&&(Jt.ambientLightColor.value=st.state.ambient,Jt.lightProbe.value=st.state.probe,Jt.sunLights.value=st.state.sun,Jt.sunLightShadows.value=st.state.sunShadow,Jt.directionalLights.value=st.state.directional,Jt.directionalLightShadows.value=st.state.directionalShadow,Jt.spotLights.value=st.state.spot,Jt.spotLightShadows.value=st.state.spotShadow,Jt.rectAreaLights.value=st.state.rectArea,Jt.ltc_1.value=st.state.rectAreaLTC1,Jt.ltc_2.value=st.state.rectAreaLTC2,Jt.pointLights.value=st.state.point,Jt.pointLightShadows.value=st.state.pointShadow,Jt.hemisphereLights.value=st.state.hemi,Jt.sunShadowMatrix.value=st.state.sunShadowMatrix,Jt.sunShadowCascade.value=st.state.sunShadowCascade,Jt.directionalShadowMatrix.value=st.state.directionalShadowMatrix,Jt.spotLightMatrix.value=st.state.spotLightMatrix,Jt.spotLightMap.value=st.state.spotLightMap,Jt.pointShadowMatrix.value=st.state.pointShadowMatrix),nt.numLightProbeGrids=yi(I.state.lightProbeGridArray),nt.currentProgram=we,nt.uniformsList=null,we}function vi(E,X,at,nt,st){let Nt=ee.get(E),Gt=Nt.currentProgram.id+","+nt+","+st,bt=Nt.programVariants.get(Gt);return bt===void 0?(bt=Zn(E,X,at),Nt.programVariants.set(Gt,bt)):(Nt.currentProgram=bt,Nt.uniformsList=null,Nt.outputColorSpace=nt,Nt.toneMapping=st),bt}function Mn(E){if(E.uniformsList===null){let X=E.currentProgram.getUniforms();E.uniformsList=ha.seqWithValue(X.seq,E.uniforms)}return E.uniformsList}function Zs(E,X){let at=ee.get(E);at.outputColorSpace=X.outputColorSpace,at.batching=X.batching,at.batchingColor=X.batchingColor,at.instancing=X.instancing,at.instancingColor=X.instancingColor,at.instancingMorph=X.instancingMorph,at.skinning=X.skinning,at.morphTargets=X.morphTargets,at.morphNormals=X.morphNormals,at.morphColors=X.morphColors,at.morphTargetsCount=X.morphTargetsCount,at.numClippingPlanes=X.numClippingPlanes,at.numIntersection=X.numClipIntersection,at.vertexAlphas=X.vertexAlphas,at.vertexTangents=X.vertexTangents,at.toneMapping=X.toneMapping}function Zc(E,X,at,nt,st){X.isScene!==!0&&(X=pn),re.resetTextureUnits();let Nt=X.fog,Gt=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial?X.environment:null,bt=Mt===null?G.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:Pe.workingColorSpace,Tt=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial&&!nt.envMap||nt.isMeshPhongMaterial&&!nt.envMap,Xt=P.get(nt.envMap||Gt,Tt),se=nt.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,we=!!at.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Jt=!!at.morphAttributes.position,Se=!!at.morphAttributes.normal,Ze=!!at.morphAttributes.color,Re=Hi;nt.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(Re=G.toneMapping);let Be=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,We=Be!==void 0?Be.length:0,zt=ee.get(nt),Sn=I.state.lights;if(me===!0&&(an===!0||E!==_t)){let Xe=E===_t&&nt.id===ct;dt.setState(nt,E,Xe)}let De=!1,Xi=!1;nt.version===zt.__version?zt.needsLights&&zt.lightsStateVersion!==Sn.state.version||st.isBatchedMesh&&zt.batching===!1||!st.isBatchedMesh&&zt.batching===!0||st.isBatchedMesh&&zt.batchingColor===!0&&st._colorsTexture===null||st.isBatchedMesh&&zt.batchingColor===!1&&st._colorsTexture!==null||st.isInstancedMesh&&zt.instancing===!1||!st.isInstancedMesh&&zt.instancing===!0||st.isSkinnedMesh&&zt.skinning===!1||!st.isSkinnedMesh&&zt.skinning===!0||st.isInstancedMesh&&zt.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&zt.instancingColor===!1&&st.instanceColor!==null||st.isInstancedMesh&&zt.instancingMorph===!0&&st.morphTexture===null||st.isInstancedMesh&&zt.instancingMorph===!1&&st.morphTexture!==null||zt.envMap!==Xt||nt.fog===!0&&zt.fog!==Nt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==dt.numPlanes||zt.numIntersection!==dt.numIntersection)||zt.vertexAlphas!==se||zt.vertexTangents!==we||zt.morphTargets!==Jt||zt.morphNormals!==Se||zt.morphColors!==Ze||zt.morphTargetsCount!==We||zt.numLightProbeGrids!==yi(I.state.lightProbeGridArray)?De=!0:(zt.outputColorSpace!==bt||zt.toneMapping!==Re)&&(Xi=!0):(De=!0,zt.__version=nt.version);let mn=zt.currentProgram;(De===!0||Xi===!0)&&(mn=Xi===!0?vi(nt,X,st,bt,Re):Zn(nt,X,st),K&&nt.isNodeMaterial&&K.onUpdateProgram(nt,mn,zt));let Js=!1,Vn=!1,Li=!1,Ie=mn.getUniforms(),gn=zt.uniforms;if(Rt.useProgram(mn.program)&&(Js=!0,Vn=!0,Li=!0),nt.id!==ct&&(ct=nt.id,Vn=!0),Js||_t!==E){Rt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ie.setValue(k,"projectionMatrix",E.projectionMatrix),Ie.setValue(k,"viewMatrix",E.matrixWorldInverse);let on=Ie.map.cameraPosition;on!==void 0&&on.setValue(k,zn.setFromMatrixPosition(E.matrixWorld)),ce.logarithmicDepthBuffer&&Ie.setValue(k,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&Ie.setValue(k,"isOrthographic",E.isOrthographicCamera===!0),_t!==E&&(_t=E,Vn=!0,Li=!0)}if(zt.needsLights&&(Sn.state.sunShadowMap.length>0&&Ie.setValue(k,"sunShadowMap",Sn.state.sunShadowMap,re),Sn.state.directionalShadowMap.length>0&&Ie.setValue(k,"directionalShadowMap",Sn.state.directionalShadowMap,re),Sn.state.spotShadowMap.length>0&&Ie.setValue(k,"spotShadowMap",Sn.state.spotShadowMap,re),Sn.state.pointShadowMap.length>0&&Ie.setValue(k,"pointShadowMap",Sn.state.pointShadowMap,re)),st.isSkinnedMesh){Ie.setOptional(k,st,"bindMatrix"),Ie.setOptional(k,st,"bindMatrixInverse");let Xe=st.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),Ie.setValue(k,"boneTexture",Xe.boneTexture,re))}st.isBatchedMesh&&(Ie.setOptional(k,st,"batchingTexture"),Ie.setValue(k,"batchingTexture",st._matricesTexture,re),Ie.setOptional(k,st,"batchingIdTexture"),Ie.setValue(k,"batchingIdTexture",st._indirectTexture,re),Ie.setOptional(k,st,"batchingColorTexture"),st._colorsTexture!==null&&Ie.setValue(k,"batchingColorTexture",st._colorsTexture,re));let $n=at.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&tt.update(st,at,mn),(Vn||zt.receiveShadow!==st.receiveShadow)&&(zt.receiveShadow=st.receiveShadow,Ie.setValue(k,"receiveShadow",st.receiveShadow)),(nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial)&&nt.envMap===null&&X.environment!==null&&(gn.envMapIntensity.value=X.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=dv()),Vn){if(Ie.setValue(k,"toneMappingExposure",G.toneMappingExposure),zt.needsLights&&Jn(gn,Li),Nt&&nt.fog===!0&&Ct.refreshFogUniforms(gn,Nt),Ct.refreshMaterialUniforms(gn,nt,At,Dt,I.state.transmissionRenderTarget[E.id]),zt.needsLights&&zt.numLightProbeGrids>0){let Xe=C,on=0;for(let Mi of I.state.lightProbeGridArray)Mi.texture!==null&&(Xe.textures[on]=Mi.texture,Xe.min[on]=Mi.boundingBox.min,Xe.max[on]=Mi.boundingBox.max,Xe.resolution[on]=Mi.resolution,on++);for(let Mi in Xe)Xe[Mi].length=on;gn.probesSH.value=Xe.textures,gn.probesMin.value=Xe.min,gn.probesMax.value=Xe.max,gn.probesResolution.value=Xe.resolution}ha.upload(k,Mn(zt),gn,re)}if(nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(ha.upload(k,Mn(zt),gn,re),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&Ie.setValue(k,"center",st.center),Ie.setValue(k,"modelViewMatrix",st.modelViewMatrix),Ie.setValue(k,"normalMatrix",st.normalMatrix),Ie.setValue(k,"modelMatrix",st.matrixWorld),nt.uniformsGroups!==void 0){let Xe=nt.uniformsGroups;for(let on=0,Mi=Xe.length;on<Mi;on++){let gs=Xe[on];ne.update(gs,mn),ne.bind(gs,mn)}}return mn}function Jn(E,X){E.ambientLightColor.needsUpdate=X,E.lightProbe.needsUpdate=X,E.sunLights.needsUpdate=X,E.sunLightShadows.needsUpdate=X,E.directionalLights.needsUpdate=X,E.directionalLightShadows.needsUpdate=X,E.pointLights.needsUpdate=X,E.pointLightShadows.needsUpdate=X,E.spotLights.needsUpdate=X,E.spotLightShadows.needsUpdate=X,E.rectAreaLights.needsUpdate=X,E.hemisphereLights.needsUpdate=X}function ga(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return ht},this.getActiveMipmapLevel=function(){return rt},this.getRenderTarget=function(){return Mt},this.setRenderTargetTextures=function(E,X,at){let nt=ee.get(E);nt.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,nt.__autoAllocateDepthBuffer===!1&&(nt.__useRenderToTexture=!1),ee.get(E.texture).__webglTexture=X,ee.get(E.depthTexture).__webglTexture=nt.__autoAllocateDepthBuffer?void 0:at,nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,X){let at=ee.get(E);at.__webglFramebuffer=X,at.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(E,X=0,at=0){Mt=E,ht=X,rt=at;let nt=null,st=!1,Nt=!1;if(E){let bt=ee.get(E);if(bt.__useDefaultFramebuffer!==void 0){Rt.bindFramebuffer(k.FRAMEBUFFER,bt.__webglFramebuffer),vt.copy(E.viewport),Qt.copy(E.scissor),fe=E.scissorTest,Rt.viewport(vt),Rt.scissor(Qt),Rt.setScissorTest(fe),ct=-1;return}else if(bt.__webglFramebuffer===void 0)re.setupRenderTarget(E);else if(bt.__hasExternalTextures)re.rebindTextures(E,ee.get(E.texture).__webglTexture,ee.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let se=E.depthTexture;if(bt.__boundDepthTexture!==se){if(se!==null&&ee.has(se)&&(E.width!==se.image.width||E.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(E)}}let Tt=E.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(Nt=!0);let Xt=ee.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Xt[X])?nt=Xt[X][at]:nt=Xt[X],st=!0):E.samples>0&&re.useMultisampledRTT(E)===!1?nt=ee.get(E).__webglMultisampledFramebuffer:Array.isArray(Xt)?nt=Xt[at]:nt=Xt,vt.copy(E.viewport),Qt.copy(E.scissor),fe=E.scissorTest}else vt.copy(Vt).multiplyScalar(At).floor(),Qt.copy(le).multiplyScalar(At).floor(),fe=Oe;if(at!==0&&(nt=lt),Rt.bindFramebuffer(k.FRAMEBUFFER,nt)&&Rt.drawBuffers(E,nt),Rt.viewport(vt),Rt.scissor(Qt),Rt.setScissorTest(fe),st){let bt=ee.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+X,bt.__webglTexture,at)}else if(Nt){let bt=X;for(let Tt=0;Tt<E.textures.length;Tt++){let Xt=ee.get(E.textures[Tt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Tt,Xt.__webglTexture,at,bt)}}else if(E!==null&&at!==0){let bt=ee.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,bt.__webglTexture,at)}ct=-1};function xa(E){let X=ee.get(E);return(X.__readFormat!==E.format||X.__readType!==E.type)&&(X.__readFormat=E.format,X.__readType=E.type,X.__formatReadable=ce.textureFormatReadable(E.format),X.__typeReadable=ce.textureTypeReadable(E.type)),X}this.readRenderTargetPixels=function(E,X,at,nt,st,Nt,Gt,bt=0){if(!(E&&E.isWebGLRenderTarget)){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=ee.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Gt!==void 0&&(Tt=Tt[Gt],Array.isArray(Tt)&&(Tt=Tt[0])),Tt){Rt.bindFramebuffer(k.FRAMEBUFFER,Tt);try{let Xt=E.textures[bt],se=Xt.format,we=Xt.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+bt);let Jt=xa(Xt);if(Jt.__formatReadable===!1){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Jt.__typeReadable===!1){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=E.width-nt&&at>=0&&at<=E.height-st&&k.readPixels(X,at,nt,st,Et.convert(se),Et.convert(we),Nt)}finally{let Xt=Mt!==null?ee.get(Mt).__webglFramebuffer:null;Rt.bindFramebuffer(k.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(E,X,at,nt,st,Nt,Gt,bt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=ee.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Gt!==void 0&&(Tt=Tt[Gt],Array.isArray(Tt)&&(Tt=Tt[0])),Tt)if(X>=0&&X<=E.width-nt&&at>=0&&at<=E.height-st){Rt.bindFramebuffer(k.FRAMEBUFFER,Tt);let Xt=E.textures[bt],se=Xt.format,we=Xt.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+bt);let Jt=xa(Xt);if(Jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Se=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Se),k.bufferData(k.PIXEL_PACK_BUFFER,Nt.byteLength,k.STREAM_READ),k.readPixels(X,at,nt,st,Et.convert(se),Et.convert(we),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let Ze=Mt!==null?ee.get(Mt).__webglFramebuffer:null;Rt.bindFramebuffer(k.FRAMEBUFFER,Ze);let Re=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Wf(k,Re,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Se),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Nt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Se),k.deleteSync(Re),Nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,X=null,at=0){let nt=Math.pow(2,-at),st=Math.floor(E.image.width*nt),Nt=Math.floor(E.image.height*nt),Gt=X!==null?X.x:0,bt=X!==null?X.y:0;re.setTexture2D(E,0),k.copyTexSubImage2D(k.TEXTURE_2D,at,0,0,Gt,bt,st,Nt),Rt.unbindTexture()},this.copyTextureToTexture=function(E,X,at=null,nt=null,st=0,Nt=0){let Gt,bt,Tt,Xt,se,we,Jt,Se,Ze,Re=E.isCompressedTexture?E.mipmaps[Nt]:E.image;if(at!==null)Gt=at.max.x-at.min.x,bt=at.max.y-at.min.y,Tt=at.isBox3?at.max.z-at.min.z:1,Xt=at.min.x,se=at.min.y,we=at.isBox3?at.min.z:0;else{let Ie=Math.pow(2,-st);Gt=Math.floor(Re.width*Ie),bt=Math.floor(Re.height*Ie),E.isDataArrayTexture?Tt=Re.depth:E.isData3DTexture?Tt=Math.floor(Re.depth*Ie):Tt=1,Xt=0,se=0,we=0}nt!==null?(Jt=nt.x,Se=nt.y,Ze=nt.z):(Jt=0,Se=0,Ze=0);let Be=Et.convert(X.format),We=Et.convert(X.type),zt;X.isData3DTexture?(re.setTexture3D(X,0),zt=k.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(re.setTexture2DArray(X,0),zt=k.TEXTURE_2D_ARRAY):(re.setTexture2D(X,0),zt=k.TEXTURE_2D),Rt.activeTexture(k.TEXTURE0),Rt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,X.flipY),Rt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),Rt.pixelStorei(k.UNPACK_ALIGNMENT,X.unpackAlignment);let Sn=Rt.getParameter(k.UNPACK_ROW_LENGTH),De=Rt.getParameter(k.UNPACK_IMAGE_HEIGHT),Xi=Rt.getParameter(k.UNPACK_SKIP_PIXELS),mn=Rt.getParameter(k.UNPACK_SKIP_ROWS),Js=Rt.getParameter(k.UNPACK_SKIP_IMAGES);Rt.pixelStorei(k.UNPACK_ROW_LENGTH,Re.width),Rt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Re.height),Rt.pixelStorei(k.UNPACK_SKIP_PIXELS,Xt),Rt.pixelStorei(k.UNPACK_SKIP_ROWS,se),Rt.pixelStorei(k.UNPACK_SKIP_IMAGES,we);let Vn=E.isDataArrayTexture||E.isData3DTexture,Li=X.isDataArrayTexture||X.isData3DTexture;if(E.isDepthTexture){let Ie=ee.get(E),gn=ee.get(X),$n=ee.get(Ie.__renderTarget),Xe=ee.get(gn.__renderTarget);Rt.bindFramebuffer(k.READ_FRAMEBUFFER,$n.__webglFramebuffer),Rt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer);for(let on=0;on<Tt;on++)Vn&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ee.get(E).__webglTexture,st,we+on),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ee.get(X).__webglTexture,Nt,Ze+on)),k.blitFramebuffer(Xt,se,Xt+Gt,se+bt,Jt,Se,Jt+Gt,Se+bt,k.DEPTH_BUFFER_BIT,k.NEAREST);Rt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(st!==0||E.isRenderTargetTexture||ee.has(E)){let Ie=ee.get(E),gn=ee.get(X);Rt.bindFramebuffer(k.READ_FRAMEBUFFER,W),Rt.bindFramebuffer(k.DRAW_FRAMEBUFFER,ot);for(let $n=0;$n<Tt;$n++)Vn?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ie.__webglTexture,st,we+$n):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ie.__webglTexture,st),Li?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,gn.__webglTexture,Nt,Ze+$n):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,gn.__webglTexture,Nt),st!==0?k.blitFramebuffer(Xt,se,Xt+Gt,se+bt,Jt,Se,Jt+Gt,Se+bt,k.COLOR_BUFFER_BIT,k.NEAREST):Li?k.copyTexSubImage3D(zt,Nt,Jt,Se,Ze+$n,Xt,se,Gt,bt):k.copyTexSubImage2D(zt,Nt,Jt,Se,Xt,se,Gt,bt);Rt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Li?E.isDataTexture||E.isData3DTexture?k.texSubImage3D(zt,Nt,Jt,Se,Ze,Gt,bt,Tt,Be,We,Re.data):X.isCompressedArrayTexture?k.compressedTexSubImage3D(zt,Nt,Jt,Se,Ze,Gt,bt,Tt,Be,Re.data):k.texSubImage3D(zt,Nt,Jt,Se,Ze,Gt,bt,Tt,Be,We,Re):E.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Nt,Jt,Se,Gt,bt,Be,We,Re.data):E.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Nt,Jt,Se,Re.width,Re.height,Be,Re.data):k.texSubImage2D(k.TEXTURE_2D,Nt,Jt,Se,Gt,bt,Be,We,Re);Rt.pixelStorei(k.UNPACK_ROW_LENGTH,Sn),Rt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,De),Rt.pixelStorei(k.UNPACK_SKIP_PIXELS,Xi),Rt.pixelStorei(k.UNPACK_SKIP_ROWS,mn),Rt.pixelStorei(k.UNPACK_SKIP_IMAGES,Js),Nt===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&k.generateMipmap(zt),Rt.unbindTexture()},this.initRenderTarget=function(E){ee.get(E).__webglFramebuffer===void 0&&re.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?re.setTextureCube(E,0):E.isData3DTexture?re.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?re.setTexture2DArray(E,0):re.setTexture2D(E,0),Rt.unbindTexture()},this.resetState=function(){ht=0,rt=0,Mt=null,Rt.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Pe._getUnpackColorSpace()}};var Pp={type:"change"},Wu={type:"start"},Lp={type:"end"},Wc=new Os,Ip=new ti,pv=Math.cos(70*Au.DEG2RAD),vn=new V,qn=2*Math.PI,ke={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Vu=1e-6,Xc=class extends co{constructor(t,e=null){super(t,e),this.state=ke.NONE,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Vs.ROTATE,MIDDLE:Vs.DOLLY,RIGHT:Vs.PAN},this.touches={ONE:Ws.ROTATE,TWO:Ws.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new V,this._lastQuaternion=new ni,this._lastTargetPosition=new V,this._quat=new ni().setFromUnitVectors(t.up,new V(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new sa,this._sphericalDelta=new sa,this._scale=1,this._panOffset=new V,this._rotateStart=new Yt,this._rotateEnd=new Yt,this._rotateDelta=new Yt,this._panStart=new Yt,this._panEnd=new Yt,this._panDelta=new Yt,this._dollyStart=new Yt,this._dollyEnd=new Yt,this._dollyDelta=new Yt,this._dollyDirection=new V,this._mouse=new Yt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=gv.bind(this),this._onPointerDown=mv.bind(this),this._onPointerUp=xv.bind(this),this._onContextMenu=Ev.bind(this),this._onMouseWheel=vv.bind(this),this._onKeyDown=Mv.bind(this),this._onTouchStart=Sv.bind(this),this._onTouchMove=bv.bind(this),this._onMouseDown=_v.bind(this),this._onMouseMove=yv.bind(this),this._interceptControlDown=wv.bind(this),this._interceptControlUp=Tv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ke.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Pp),this.update(),this.state=ke.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;vn.copy(e).sub(this.target),vn.applyQuaternion(this._quat),this._spherical.setFromVector3(vn),this.autoRotate&&this.state===ke.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=qn:n>Math.PI&&(n-=qn),s<-Math.PI?s+=qn:s>Math.PI&&(s-=qn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(vn.setFromSpherical(this._spherical),vn.applyQuaternion(this._quatInverse),e.copy(this.target).add(vn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let l=vn.length();a=this._clampDistance(l*this._scale);let h=l-a;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),r=!!h}else if(this.object.isOrthographicCamera){let l=new V(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=h!==this.object.zoom;let u=new V(this._mouse.x,this._mouse.y,0);u.unproject(this.object),this.object.position.sub(u).add(l),this.object.updateMatrixWorld(),a=vn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Wc.origin.copy(this.object.position),Wc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Wc.direction))<pv?this.object.lookAt(this.target):(Ip.setFromNormalAndCoplanarPoint(this.object.up,this.target),Wc.intersectPlane(Ip,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Vu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Vu||this._lastTargetPosition.distanceToSquared(this.target)>Vu?(this.dispatchEvent(Pp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?qn/60*this.autoRotateSpeed*t:qn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){vn.setFromMatrixColumn(e,0),vn.multiplyScalar(-t),this._panOffset.add(vn)}_panUp(t,e){this.screenSpacePanning===!0?vn.setFromMatrixColumn(e,1):(vn.setFromMatrixColumn(e,0),vn.crossVectors(this.object.up,vn)),vn.multiplyScalar(t),this._panOffset.add(vn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;vn.copy(s).sub(this.target);let r=vn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,l=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(qn*this._rotateDelta.x/e.clientHeight),this._rotateUp(qn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(qn*this._rotateDelta.x/e.clientHeight),this._rotateUp(qn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,l=(t.pageY+e.y)*.5;this._updateZoomParameters(a,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Yt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function mv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function gv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function xv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Lp),this.state=ke.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function _v(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Vs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ke.DOLLY;break;case Vs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ke.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ke.ROTATE}break;case Vs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ke.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ke.PAN}break;default:this.state=ke.NONE}this.state!==ke.NONE&&this.dispatchEvent(Wu)}function yv(i){switch(this.state){case ke.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ke.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ke.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function vv(i){this.enabled===!1||this.enableZoom===!1||this.state!==ke.NONE||(i.preventDefault(),this.dispatchEvent(Wu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Lp))}function Mv(i){this.enabled!==!1&&this._handleKeyDown(i)}function Sv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ws.ROTATE:if(this.enableRotate===!1){this.state=ke.NONE;break}this._handleTouchStartRotate(i),this.state=ke.TOUCH_ROTATE;break;case Ws.PAN:if(this.enablePan===!1){this.state=ke.NONE;break}this._handleTouchStartPan(i),this.state=ke.TOUCH_PAN;break;default:this.state=ke.NONE}break;case 2:switch(this.touches.TWO){case Ws.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ke.TOUCH_DOLLY_PAN;break;case Ws.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ke.TOUCH_DOLLY_ROTATE;break;default:this.state=ke.NONE}break;default:this.state=ke.NONE}this.state!==ke.NONE&&this.dispatchEvent(Wu)}function bv(i){switch(this._trackPointer(i),this.state){case ke.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ke.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ke.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ke.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ke.NONE}}function Ev(i){this.enabled!==!1&&i.preventDefault()}function wv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Tv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Av=`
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
.grleg .grlf>summary{cursor:pointer;font-size:12.5px;color:#666;text-decoration:underline;margin:2px 0}`;function Je(i,t){let e=i*374761393+t*668265263;return e=(e^e>>>13)*1274126177,((e^e>>>16)>>>0)/4294967295}function Yn(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),l=r*r*(3-2*r),h=Je(e,n),u=Je(e+1,n),f=Je(e,n+1),p=Je(e+1,n+1);return h+(u-h)*a+(f-h)*l+(h-u-f+p)*a*l}function oi(i,t,e=5){let n=0,s=.5,r=1;for(let a=0;a<e;a++)n+=s*Yn(i*r,t*r),r*=2.03,s*=.5;return n}function Rv(i,t,e=4){let n=0,s=.5,r=1;for(let a=0;a<e;a++){let l=1-Math.abs(Yn(i*r,t*r)*2-1);n+=s*l*l,r*=2.1,s*=.5}return n}var Me=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},fn=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e];function Cv(i,t){let[e,n,s]=i.map(y=>y/255),r=Math.max(e,n,s),a=Math.min(e,n,s),l=(r+a)/2,h=0,u=0,f=r-a;f>1e-6&&(h=l>.5?f/(2-r-a):f/(r+a),u=r===e?(n-s)/f+(n<s?6:0):r===n?(s-e)/f+2:(e-n)/f+4,u/=6),h=Math.min(1,h*1.5+.08),l=t?Math.min(.36,Math.max(.24,l)):Math.min(.62,Math.max(.42,l));let p=l<.5?l*(1+h):l+h-l*h,m=2*l-p,d=y=>(y=(y+1)%1,y<1/6?m+(p-m)*6*y:y<.5?p:y<2/3?m+(p-m)*(2/3-y)*6:m);return[d(u+1/3)*255,d(u)*255,d(u-1/3)*255]}var qc=new Map;function Pv(i){let t=0;for(let e=0;e<i.hn.length;e+=97)t+=i.hn[e]*(e+1);return(i.dataView&&i.place?"dv|":i.plain&&i.place?"pl|":"")+i.VX+","+i.VY+","+i.notes.length+","+t.toFixed(4)+","+i.notes.map(e=>e.k+":"+e.e+":"+Math.round(e.x)+":"+Math.round(e.y)).join(";")}function Yc(i,t){if(!document.getElementById("gsm-relcss")){let o=document.createElement("style");o.id="gsm-relcss",o.textContent=Av,document.head.appendChild(o)}let e=t.VX,n=t.VY,s=t.CX,r=t.CY,a=(e-1)*s,l=(n-1)*r,h=58,u=.45,f=t.place||null,p=f&&!t.dataView?f:null,m=!!(f&&!p),d=document.createElement("div");d.className="grel pnet",i.appendChild(d);let y=document.createElement("div");y.className="lbs",d.appendChild(y);let w=document.createElement("div");w.className="attr",w.style.display="none",w.textContent="Imagery \xA9 Esri, Maxar, Earthstar Geographics, and the GIS User Community \xB7 Powered by Esri",d.appendChild(w);let _=document.createElement("div");_.className="busy",_.textContent="Building the landscape\u2026",d.appendChild(_);let x=document.createElement("div");x.className="grbrand",x.innerHTML="<b>THE BEAR CANYON METHOD</b> \xB7 BY OPERATIONAL COHERENCE",i.appendChild(x);let R=document.createElement("div");R.className="grleg",i.appendChild(R);function L(o,c,g){let M=Math.max(0,Math.min(e-1.001,c/s)),b=Math.max(0,Math.min(n-1.001,g/r)),T=M|0,N=b|0,F=M-T,O=b-N,B=(z,J)=>o[J*e+z];return B(T,N)*(1-F)*(1-O)+B(T+1,N)*F*(1-O)+B(T,N+1)*(1-F)*O+B(T+1,N+1)*F*O}let C=12,U=28,I=24,v=65,A=(t.notes||[]).filter(o=>o.e!=null),$=(o,c)=>{let g=1e9;for(let M of A){let b=(M.x-o)**2+(M.y-c)**2;b<g&&(g=b)}return Math.sqrt(g)},G=220,Z=Math.max(2,Math.round(G*l/a)),K=new Float32Array(G*Z);if(!p&&A.length)for(let o=0;o<Z;o++)for(let c=0;c<G;c++)K[o*G+c]=$(c/(G-1)*a,o/(Z-1)*l);let lt=(o,c)=>{let g=Math.max(0,Math.min(G-1.001,o/a*(G-1))),M=Math.max(0,Math.min(Z-1.001,c/l*(Z-1))),b=g|0,T=M|0,N=g-b,F=M-T,O=(B,z)=>K[z*G+B];return O(b,T)*(1-N)*(1-F)+O(b+1,T)*N*(1-F)+O(b,T+1)*(1-N)*F+O(b+1,T+1)*N*F},W=(o,c)=>p||!A.length?1:1-Me(C,U,lt(o,c)),ot=(o,c)=>p||!A.length?1:1-Me(I,v,lt(o,c)),ht=0;if(!p)if(t.__hneu!=null)ht=t.__hneu;else{let o=Array.from(t.hn).sort((c,g)=>c-g);ht=o[o.length>>1]}let rt=(o,c)=>{let g=L(t.hn,o,c)*h;if(p)return g;let M=ot(o,c);return M>.999?g:g*M+(ht*h+(oi(o*.02+40,c*.02-9,3)-.5)*9)*(1-M)},Mt=p?156543.03392*Math.cos(Math.atan(Math.sinh(Math.PI*(1-2*(p.Y0+l/2/p.k)/256))))/p.k:1,ct=p&&p.elev&&p.elev.hi>p.elev.lo?(p.elev.hi-p.elev.lo)/Mt:0,_t=ct?Math.max(1,Math.min(2.5,140/ct)):2.5,vt=_t>1.05?"with heights exaggerated "+Math.round(_t*10)/10+"\xD7 so its slopes and benches show":"true to scale";function Qt(o,c){let g=Math.floor(o),M=Math.floor(c),b=9,T=9,N=0;for(let F=-1;F<=1;F++)for(let O=-1;O<=1;O++){let B=g+F,z=M+O,J=B+Je(B,z)-o,q=z+Je(z+71,B+13)-c,Y=J*J+q*q;Y<b?(T=b,b=Y,N=Je(B+5,z+3)):Y<T&&(T=Y)}return[Math.sqrt(b),Math.sqrt(T),N]}let fe=6,mt=(o,c,g)=>{let M=g/fe+o*.025-c*.012+(oi(o*.05+11,c*.05,3)-.5)*1.8;return M+.3*Math.sin(M*2.1+1.3)+.12*Math.sin(M*4.7)};function kt(o,c){if(p)return p.elev?p.elev(o,c)/Mt*_t:0;let g=.6,M=(rt(o+g,c)-rt(o-g,c))/(2*g),b=(rt(o,c+g)-rt(o,c-g))/(2*g),T=Math.hypot(M,b),N=Me(.25,1.1,T),F=T>1e-4?-b/T:1,O=T>1e-4?M/T:0,B=o*F+c*O,z=(o*M+c*b)/(T||1),J=(Rv(B*.18+Yn(o*.04,c*.04)*2,z*.025,3)-.4)*1.6*N,q=rt(o,c),Y=mt(o,c,q),j=Math.floor(Y),Q=Y-j,H=.2+.8*Me(.55,.7,Je(j+77,31)*.6+Yn(o*.035+j*1.7,c*.035-j*.9)*.7),pt=Me(.5,1.25,T)*Me(.2,.45,oi(B*.07+j*3.7,z*.05+5,3)),wt=(Me(.68,.9,Q)-Q+.29)*fe*.95*pt*H;return q+J*(1-.5*pt)+wt+(oi(o*.08+3,c*.08+7,4)-.5)*1.1*(1-.8*pt)+(oi(o*.35,c*.35,3)-.5)*.3*(1-.6*pt)}let Zt=p?2:3,Dt=Zt*(e-1)+1,At=Zt*(n-1)+1,he=Pv(t),rn=qc.has(he),Vt=qc.get(he)||{},le=Vt.hGrid||new Float32Array(Dt*At),Oe=1e9;if(!Vt.hGrid)for(let o=0;o<At;o++)for(let c=0;c<Dt;c++){let g=kt(c/(Dt-1)*a,o/(At-1)*l);le[o*Dt+c]=g}for(let o=0;o<le.length;o++)le[o]<Oe&&(Oe=le[o]);Vt.hGrid=le,qc.set(he,Vt);let pe=Oe-7;function Kt(o,c){let g=Math.max(0,Math.min(Dt-1.001,o/a*(Dt-1))),M=Math.max(0,Math.min(At-1.001,c/l*(At-1))),b=g|0,T=M|0,N=g-b,F=M-T,O=(B,z)=>le[z*Dt+B];return O(b,T)*(1-N)*(1-F)+O(b+1,T)*N*(1-F)+O(b,T+1)*(1-N)*F+O(b+1,T+1)*N*F}let me=t.emo.length,an=t.emo.map(o=>/accept/i.test(o[0])?0:/indiff/i.test(o[0])?1:/distrust/i.test(o[0])?2:/aggress/i.test(o[0])?3:4),$e=an.indexOf(4),zn=t.notes.filter(o=>o.e!=null),Ke=t.emo.map((o,c)=>Cv(o[1],c===$e)),pn=an.indexOf(1),Tn=[];if(pn>=0&&!p){let o=zn.filter(b=>b.e===pn),c=o.map((b,T)=>T),g=b=>c[b]===b?b:c[b]=g(c[b]),M=[];for(let b=0;b<o.length;b++)for(let T=b+1;T<o.length;T++)M.push([Math.hypot(o[b].x-o[T].x,o[b].y-o[T].y),b,T]);M.sort((b,T)=>b[0]-T[0]).forEach(([b,T,N])=>{b>95||g(T)===g(N)||(c[g(T)]=g(N),Tn.push([o[T].x,o[T].y,o[N].x,o[N].y]))})}let Dn=(o,c)=>{let g=0;return Tn.forEach(([M,b,T,N])=>{let F=T-M,O=N-b,B=Math.max(0,Math.min(1,((o-M)*F+(c-b)*O)/(F*F+O*O||1))),z=(M+B*F-o)**2+(b+B*O-c)**2;g+=2.4*Math.exp(-z/(2*8*8))}),g},k={w:150};k.h=Math.round(k.w*l/a),k.a=new Float32Array(k.w*k.h*(me+3));for(let o=0;o<k.h;o++)for(let c=0;c<k.w;c++){let g=c/(k.w-1)*a,M=o/(k.h-1)*l,b=new Float32Array(me),T=(o*k.w+c)*(me+3);zn.forEach(Q=>{b[Q.e]+=Math.exp(-((Q.x-g)**2+(Q.y-M)**2)/(2*26*26))}),Tn.length&&(b[pn]+=Dn(g,M));let N=0,F=0;for(let Q=0;Q<me;Q++){let H=(b[Q]*(Q===$e?1.6:1))**2.2;k.a[T+Q]=H,F+=H,N+=b[Q]}for(let Q=0;Q<me;Q++)k.a[T+Q]/=F||1;k.a[T+me]=Me(.04,.5,N),k.a[T+me+2]=Tn.length?Me(.9,2,Dn(g,M)):0;let O=[...b.keys()].sort((Q,H)=>b[H]-b[Q]),B=O[0],z=O[1],J=b[B],q=b[z];k.a[T+me+1]=Math.abs(an[B]-an[z])<2||an[B]===1||an[z]===1||q<.03?0:Me(.22,.42,q/(J+q));let Y=-1,j=0;if(zn.forEach(Q=>{let H=Math.exp(-((Q.x-g)**2+(Q.y-M)**2)/128);H>j&&(j=H,Y=Q.e)}),Y>=0){let Q=Me(.25,.7,j)*(1-k.a[T+Y]);if(Q>.001){for(let H=0;H<me;H++)k.a[T+H]=k.a[T+H]*(1-Q)+(H===Y?Q:0);k.a[T+me+1]*=1-Q,Y!==pn&&(k.a[T+me+2]*=1-Q),k.a[T+me]=Math.max(k.a[T+me],Q)}}{let Q=W(g,M);k.a[T+me]*=Q,k.a[T+me+1]*=Q}}function Un(o,c){let g=Math.min(k.w-1.001,o/a*(k.w-1)),M=Math.min(k.h-1.001,c/l*(k.h-1)),b=g|0,T=M|0,N=g-b,F=M-T,O=(J,q,Y)=>k.a[(q*k.w+J)*(me+3)+Y],B=J=>O(b,T,J)*(1-N)*(1-F)+O(b+1,T,J)*N*(1-F)+O(b,T+1,J)*(1-N)*F+O(b+1,T+1,J)*N*F,z=[0,0,0];for(let J=0;J<me;J++){let q=B(J);z=[z[0]+Ke[J][0]*q,z[1]+Ke[J][1]*q,z[2]+Ke[J][2]*q]}return[z,B(me),B(me+1),B(me+2)]}let te=p?2560:1600,ce=Math.round(te*l/a),Rt=t.__into||null,Ye=Rt?Rt.tcv:Vt.tcv||document.createElement("canvas");!Rt&&!Vt.tcv&&(Ye.width=te,Ye.height=ce);let ee=p?null:Rt?Rt.ncv:Vt.ncv||document.createElement("canvas");ee&&!Rt&&!Vt.ncv&&(ee.width=te,ee.height=ce);let re=p?null:Rt?Rt.mcv:Vt.mcv||document.createElement("canvas");re&&!Rt&&!Vt.mcv&&(re.width=te,re.height=ce);let P=Zt,S=Math.floor((Dt-1)/P)+1,it=Math.floor((At-1)/P)+1,St=Vt.hao||new Float32Array(S*it);if(!p&&!Vt.hao)for(let o=0;o<it;o++)for(let c=0;c<S;c++){let g=Math.min(a,c*P/(Dt-1)*a),M=Math.min(l,o*P/(At-1)*l),b=Kt(g,M),T=0;for(let N=0;N<8;N++){let F=N*Math.PI/4+.3,O=Math.cos(F),B=Math.sin(F),z=0;for(let J of[1.5,3,5,8,12,17,24]){let q=g+O*J,Y=M+B*J;if(q<0||Y<0||q>a||Y>l)break;z=Math.max(z,(Kt(q,Y)-b)/J)}T+=z/Math.sqrt(1+z*z)}St[o*S+c]=T/8}p||(Vt.hao=St);let gt=(o,c)=>{let g=Math.max(0,Math.min(S-1.001,o/a*(Dt-1)/P)),M=Math.max(0,Math.min(it-1.001,c/l*(At-1)/P)),b=g|0,T=M|0,N=g-b,F=M-T,O=(B,z)=>St[z*S+B];return O(b,T)*(1-N)*(1-F)+O(b+1,T)*N*(1-F)+O(b,T+1)*(1-N)*F+O(b+1,T+1)*N*F};function Ct(o,c,g){c=c||[[0,0,te,ce]],g=g||{};let M=Ye.getContext("2d"),b=g.img||(g.img=M.createImageData(te,ce)),T=b.data,N=o&&o.data,F=ee?g.DT||(g.DT=new Float32Array(te*ce)):null,O=ee?g.RW||(g.RW=new Uint8Array(te*ce)):null,B=[98,108,62],z=[140,134,86],J=[124,96,66],q=[86,68,50],Y=[122,118,112],j=[168,160,148],Q=$t=>.3*$t[0]+.59*$t[1]+.11*$t[2],H=[184,170,150],pt=[176,144,126],wt=[150,146,140],Ot=[158,156,108],yt=[104,96,88],qt=[150,138,94],Ft=[100,112,64],jt=[66,80,50],ge=[142,98,70],Ue=[100,74,56],Ae=[170,156,138];for(let $t of c)for(let ze=$t[1];ze<$t[3];ze++)for(let qe=$t[0];qe<$t[2];qe++){let ue=qe/(te-1)*a,ve=ze/(ce-1)*l,nn=a/te*1.5,Ki=Kt(ue,ve),As=(Kt(ue+nn,ve)-Kt(ue-nn,ve))/(2*nn),Ce=(Kt(ue,ve+nn)-Kt(ue,ve-nn))/(2*nn),hn=Math.hypot(As,Ce),Kn=Kt(ue+3*nn,ve)+Kt(ue-3*nn,ve)+Kt(ue,ve+3*nn)+Kt(ue,ve-3*nn)-4*Ki,Fi=oi(ue*.08,ve*.08,4),xh=Yn(ue*1.7,ve*1.7),Oo=Je(qe,ze),Aa=oi(ue*.05+9,ve*.05,4),Ra=Me(.55,1.15,hn+(Fi-.5)*.5),Ca=p?1:W(ue,ve),hi=Ra*Ca,sr=Math.min(1,Me(.25,.55,hn+(Fi-.5)*.6)*(1-hi)+Ra*(1-Ca)*.85),[_h,fm,Tr,Sd]=Un(ue,ve);p&&(Tr=0);let Rs,Bo,Pa,bd=0,ko=0;if(p)Rs=fn(B,z,Me(.35,.75,Aa)),Bo=fn(J,q,Me(-.2,-.9,Ki/h)*.8),Pa=fn(Y,j,xh*.7).map(ln=>ln*(.92+.08*Yn(ue*.6,ve*.6)));else{let ln=Math.max(hi,Tr),Cs=Math.min(1,sr+Me(-.4,-1,Ki/h)*.5*(1-hi));if(Pa=Bo=Rs=[0,0,0],ln>.003){let Ps=hn>1e-4?-Ce/hn:1,ji=hn>1e-4?As/hn:0,ui=ue*Ps+ve*ji,Rr=(ue*As+ve*Ce)/(hn||1),Cr=mt(ue,ve,rt(ue,ve)),rr=Cr*3,di=Math.floor(Cr),Ed=rr-Math.floor(rr),wd=Je(di+300,17),xm=Me(.45,.6,Cr-di)*(1-Me(.9,.97,Cr-di)),_m=wd<.42?fn(H,wt,Je(di+9,4)*.5):wd<.75?fn(pt,H,Je(di+2,8)*.6):fn(wt,pt,Je(di+5,1)*.4),Td=Me(.78,.98,Ed),Ad=1-Me(0,.07,Ed),[ym,vm]=Qt(ui*.42+rr*.35,rr*.9+ui*.05),vh=1-Me(.015,.09,vm-ym),Rd=(1-Me(0,.06,Math.abs(Math.sin(ui*.55+(Yn(ue*.2,ve*.2)-.5)*4))))*Me(.55,.75,Je(di+40,2)),Mm=Me(.62,.72,oi(ue*.22+40,ve*.22,3))*(1-vh)*.4,Sm=Me(.62,.82,Yn(ui*1.1,Rr*.07+di*.3))*.3,Cd=oi(ue*2.2,ve*2.2,3)-.5;Pa=fn(fn(_m,Ot,Mm),yt,Math.max(Sm,vh*.2,Rd*.15,Td*.2,xm*.22)).map(bm=>bm*(1+Cd*.1)*(1+Ad*.04)),bd=(-.32*Td+.08*Ad-.45*vh-.25*Rd+.36*Cd)*.3}if(Cs>.003&&hi<.997){let[Ps,,ji]=Qt(ue*1.6,ve*1.6),ui=Me(.3,.16,Ps)*Me(.62,.75,ji);Bo=fn(fn(ge,Ue,Me(-.2,-.9,Ki/h)*.8+(Yn(ue*.3,ve*.3)-.5)*.5),Ae.map(Rr=>Rr*(.8+.25*ji)),ui*.55),ko+=.1*ui*Cs}if(Cs<.997&&hi<.997){let Ps=Yn(ue*6.5,ve*6.5)*.65+Yn(ue*13.1,ve*13.1)*.35,ji=oi(ue*.6+7,ve*.6-3,2);Rs=fn(fn(Ft,qt,Me(.3,.7,Aa)),jt,Me(.55,.85,ji)*.3).map(di=>di*(.94+.12*Ps)),ko+=(.06*(Ps-.5)+.08*(ji-.5))*(1-Cs);let ui=Yn(ue*22+Yn(ue*3,ve*3)*2,ve*5.5)-.5,Rr=Me(.62,.74,oi(ue*.18-13,ve*.18+5,3))*(1-Me(.4,.75,Aa)),Cr=Me(.5,.72,oi(ue*.035+21,ve*.035-4,3)),rr=Me(.55,.8,Je(qe*3+1,ze*7+2));Rs=fn(Rs.map(di=>di*(1+ui*.14)),fn(ge,Ae,.35+rr*.35),Rr*.7),Rs=fn(Rs,[92,78,58],Cr*.35*(.6+.4*Yn(ue*2.5,ve*2.5))),ko+=(ui*.05+rr*Rr*.08)*(1-Cs)}}let yh=(ze*te+qe)*4,Cn=N?[N[yh],N[yh+1],N[yh+2]]:fn(fn(Rs,Bo,sr+Me(-.4,-1,Ki/h)*.5*(1-hi)),Pa,hi),pm=N?1:p?.93+.14*Oo:.96+.08*Oo;Cn=Cn.map(ln=>ln*pm);let Ar=Math.max(-.28,Math.min(.18,-Kn*(p?.5:.11)));if(!p){Ar=Math.max(-.42,Ar*.7-gt(ue,ve)*.5);let ln=Kt(ue+nn,ve)+Kt(ue-nn,ve)+Kt(ue,ve+nn)+Kt(ue,ve-nn)-4*Ki;Ar+=Math.min(.1,Math.max(0,-ln-.02)*.6)*Me(.15,.5,hn)}if(Cn=Cn.map(ln=>ln*(1+Ar)),p){let ln=(Kt(ue+nn,ve)-Kt(ue-nn,ve))/(2*nn),Cs=(Kt(ue,ve+nn)-Kt(ue,ve-nn))/(2*nn),Ps=Math.hypot(ln,Cs,1),ji=((ln+Cs)*.7071+1)*.7071/Ps/.7071-1;Cn=Cn.map(ui=>Math.min(255,ui*(1+Math.max(-.45,Math.min(.3,ji*.9)))))}Tr>.01&&(Cn=fn(Cn,Pa.map(ln=>ln*(1+Ar)),Tr*.85));let mm=Q(Cn),gm=Q(_h)||1;Cn=fn(Cn,p?_h:_h.map(ln=>Math.min(255,ln*mm/gm*1.05)),(p?t.plain?0:.42:u)*fm*(1-Tr)),Sd>.01&&!(p&&t.plain)&&(Cn=fn(Cn,Ke[pn].map(ln=>ln*(.9+.1*(1+Ar))),.8*Sd));let zo=(ze*te+qe)*4;if(T[zo]=Cn[0],T[zo+1]=Cn[1],T[zo+2]=Cn[2],T[zo+3]=255,F){let ln=Math.max(hi,Tr);F[ze*te+qe]=ko*(1-ln)+bd*ln,O[ze*te+qe]=ln*255}}if(c.forEach($t=>M.putImageData(b,0,0,$t[0],$t[1],$t[2]-$t[0],$t[3]-$t[1])),F){let $t=ee.getContext("2d"),ze=g.ni||(g.ni=$t.createImageData(te,ce)),qe=ze.data,ue=.5/(a/te),ve=c.map(Ce=>[Ce[0]?Ce[0]+1:0,Ce[1]?Ce[1]+1:0,Ce[2]<te?Ce[2]-1:te,Ce[3]<ce?Ce[3]-1:ce]);for(let Ce of ve)for(let hn=Ce[1];hn<Ce[3];hn++)for(let Kn=Ce[0];Kn<Ce[2];Kn++){let Fi=F[hn*te+Math.max(0,Kn-1)],xh=F[hn*te+Math.min(te-1,Kn+1)],Oo=F[Math.max(0,hn-1)*te+Kn],Aa=F[Math.min(ce-1,hn+1)*te+Kn],Ra=-(xh-Fi)/2*ue,Ca=(Aa-Oo)/2*ue,hi=Math.hypot(Ra,Ca,1),sr=(hn*te+Kn)*4;qe[sr]=(Ra/hi*.5+.5)*255,qe[sr+1]=(Ca/hi*.5+.5)*255,qe[sr+2]=(1/hi*.5+.5)*255,qe[sr+3]=255}ve.forEach(Ce=>$t.putImageData(ze,0,0,Ce[0],Ce[1],Ce[2]-Ce[0],Ce[3]-Ce[1]));let nn=re.getContext("2d"),Ki=g.mi||(g.mi=nn.createImageData(te,ce)),As=Ki.data;for(let Ce of c)for(let hn=Ce[1];hn<Ce[3];hn++)for(let Kn=Ce[0];Kn<Ce[2];Kn++){let Fi=hn*te+Kn;As[4*Fi]=As[4*Fi+1]=As[4*Fi+2]=O[Fi],As[4*Fi+3]=255}c.forEach(Ce=>nn.putImageData(Ki,0,0,Ce[0],Ce[1],Ce[2]-Ce[0],Ce[3]-Ce[1]))}}function Ut(o){let c=!o||!o.hGrid||o.hGrid.length!==le.length||!o.EF,g=new Float32Array((Dt+1)*(At+1)),M=me+3,b=k.w,T=k.h,N=!c&&o.EF.a&&o.EF.a.length===k.a.length;if(!c)for(let Y=0;Y<At;Y++)for(let j=0;j<Dt;j++){let Q=Y*Dt+j,H=Math.abs(le[Q]-o.hGrid[Q])>.12?1:0;if(!H)if(!N)H=1;else{let pt=(Math.round(Y/(At-1)*(T-1))*b+Math.round(j/(Dt-1)*(b-1)))*M;for(let wt=0;wt<M;wt++)if(Math.abs(k.a[pt+wt]-o.EF.a[pt+wt])>.02){H=1;break}}g[(Y+1)*(Dt+1)+j+1]=H+g[Y*(Dt+1)+j+1]+g[(Y+1)*(Dt+1)+j]-g[Y*(Dt+1)+j]}let F=(Y,j,Q,H)=>g[(H+1)*(Dt+1)+Q+1]-g[j*(Dt+1)+Q+1]-g[(H+1)*(Dt+1)+Y]+g[j*(Dt+1)+Y],O=48,B=26,z=[],J=Y=>Math.max(0,Math.min(Dt-1,Math.floor(Y/a*(Dt-1)))),q=Y=>Math.max(0,Math.min(At-1,Math.floor(Y/l*(At-1))));for(let Y=0;Y<ce;Y+=O)for(let j=0;j<te;j+=O){let Q=j/(te-1)*a-B,H=Math.min(te,j+O)/(te-1)*a+B,pt=Y/(ce-1)*l-B,wt=Math.min(ce,Y+O)/(ce-1)*l+B;if(!c&&F(J(Q),q(pt),Math.min(Dt-1,J(H)+1),Math.min(At-1,q(wt)+1))<=0)continue;let Ot=[Math.max(0,j-2),Math.max(0,Y-2),Math.min(te,j+O+2),Math.min(ce,Y+O+2)];Ot.k=j+","+Y,Ot.x=(j+O/2)/(te-1)*a,Ot.y=(Y+O/2)/(ce-1)*l,z.push(Ot)}return z}let ut=null,dt={};if(Rt?ut=Ut(t.__prev):Vt.tcv||Ct(null),Rt||(Vt.tcv=Ye,ee&&(Vt.ncv=ee,Vt.mcv=re)),t.__ground)return rn||qc.delete(he),{hGrid:le,tcv:Ye,ncv:ee,mcv:re,EF:k,tiles:ut||[],paintTiles:o=>Ct(null,o,dt)};function Lt(){if(!p)return;if(Vt.placed){w.style.display="";return}let o=a/p.k,c=Math.max(1,Math.min(18,Math.round(Math.log2(te*1.3/o)))),g,M,b,T,N=()=>{let q=2**c;g=Math.floor(p.X0*q/256),M=Math.floor((p.X0+o)*q/256),b=Math.floor(p.Y0*q/256),T=Math.floor((p.Y0+l/p.k)*q/256)};for(N();(M-g+1)*(T-b+1)>64&&c>1;)c--,N();let F=2**c,O=te/(o*F),B=ce/(l/p.k*F),z=(q,Y)=>new Promise(j=>{let Q=document.createElement("canvas");Q.width=te,Q.height=ce;let H=Q.getContext("2d");Y&&(H.fillStyle="#c9c4b8",H.fillRect(0,0,te,ce));let pt=(M-g+1)*(T-b+1),wt=0,Ot=()=>{--pt===0&&j(wt?Q:null)};setTimeout(()=>{pt=1,Ot()},2e4);for(let yt=g;yt<=M;yt++)for(let qt=b;qt<=T;qt++){let Ft=new Image;Ft.crossOrigin="anonymous",Ft.onload=()=>{try{H.drawImage(Ft,(yt*256-p.X0*F)*O,(qt*256-p.Y0*F)*B,256*O+1,256*B+1),wt++}catch{}Ot()},Ft.onerror=Ot,Ft.src=q.replace("{z}",c).replace("{y}",qt).replace("{x}",yt)}}),J="https://server.arcgisonline.com/ArcGIS/rest/services/";Promise.all([z(J+"World_Imagery/MapServer/tile/{z}/{y}/{x}",1),z(J+"Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}"),z(J+"Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}")]).then(([q,Y,j])=>{if(!Er)return;let Q=null;try{Q=q&&q.getContext("2d").getImageData(0,0,te,ce)}catch{Q=null}Q&&Ct(Q);let H=Ye.getContext("2d");[Y,j].forEach(pt=>{if(pt)try{H.drawImage(pt,0,0)}catch{}}),(t.plain?[]:p.areas||[]).forEach(pt=>{if(!pt.pts||pt.pts.length<3)return;H.beginPath(),pt.pts.forEach((Ot,yt)=>H[yt?"lineTo":"moveTo"](Ot[0]/a*te,Ot[1]/l*ce)),H.closePath();let wt=pt.e==null?[255,255,255]:Ke[pt.e];H.fillStyle=`rgba(${wt.map(Ot=>Ot|0).join(",")},0.5)`,H.fill(),H.lineJoin="round",H.lineWidth=10,H.strokeStyle="rgba(255,255,255,0.9)",H.stroke(),H.lineWidth=5,H.strokeStyle=`rgb(${wt.map(Ot=>Ot*.7|0).join(",")})`,H.stroke()}),Q&&(Vt.placed=1,w.style.display=""),Te.needsUpdate=!0,Ne=!0})}let D=new Hc({antialias:!0,preserveDrawingBuffer:!0});D.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),D.shadowMap.enabled=!0,D.shadowMap.type=p?ur:Kl,D.outputColorSpace=sn,D.toneMapping=ho,D.toneMappingExposure=1.3,d.insertBefore(D.domElement,y),_.remove();let tt=new jr;tt.background=new _e("#ffffff");let et=new Fn(30,1.6,1,5e3),xt=new Xc(et,D.domElement);xt.enableDamping=!0,xt.maxPolarAngle=Math.PI*.47,xt.minDistance=120,xt.maxDistance=1400,tt.add(p?new ea(16777215,10130308,1):new ea(14871541,9403494,.85));let Et=new na(p?16774890:16773340,3.3);p?Et.position.set(-260,260,-160):Et.position.set(-290,215,-175),Et.castShadow=!0,Et.shadow.mapSize.set(p?2048:4096,p?2048:4096),Et.shadow.bias=-6e-4,Et.shadow.normalBias=.6,Object.assign(Et.shadow.camera,{left:-260,right:260,top:200,bottom:-200,near:10,far:900}),tt.add(Et);let It=new na(16777215,.9);if(It.position.set(120,90,400),tt.add(It),!p){let o=new jr,c=new us(10,32,16),g=new xi({side:wn,vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec3 d; void main(){ float y = normalize(d).y; vec3 c = y > 0.0 ? mix(vec3(0.95, 0.93, 0.88), vec3(0.55, 0.68, 0.88), pow(y, 0.6)) : mix(vec3(0.62, 0.52, 0.42), vec3(0.32, 0.27, 0.22), -y); gl_FragColor = vec4(c * 1.4, 1.0); }"});o.add(new ie(c,g));let M=new ua(D);tt.environment=M.fromScene(o,.02).texture,tt.environmentIntensity=.3,M.dispose()}let ne={n:{value:1e5},f:{value:2e5}},ye=()=>{if(!p){let o=et.position.distanceTo(xt.target);ne.n.value=o*.9,ne.f.value=o*1.5}D.render(tt,et)},ft=o=>o-a/2,Pt=o=>o-l/2,ae=new hs(a,l,Dt-1,At-1);ae.rotateX(-Math.PI/2);let Bt=ae.attributes.position;for(let o=0;o<Dt*At;o++)Bt.setY(o,le[o]);ae.computeVertexNormals();let Te=new si(Ye);Te.colorSpace=sn,Te.anisotropy=8;let Le=new Ge({map:Te,roughness:.95});if(ee){let o=new si(ee);o.anisotropy=8,Le.normalMap=o,Le.normalScale.set(1,1)}if(re){let o=new si(re);Le.userData.mt=o,Le.onBeforeCompile=c=>{c.uniforms.rockMask={value:o},c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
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
{ float hz = clamp((length(vViewPosition) - hazeN) / max(1.0, hazeF - hazeN), 0.0, 1.0); gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.86, 0.89, 0.93), hz * 0.2); }`).replace("uniform sampler2D rockMask;","uniform sampler2D rockMask; uniform float hazeN; uniform float hazeF;"),c.uniforms.hazeN=ne.n,c.uniforms.hazeF=ne.f}}let Hn=new ie(ae,Le);Hn.castShadow=Hn.receiveShadow=!0,Hn.userData.fix=1,tt.add(Hn);let li=null;if(m){let o=f.ref,c=document.createElement("canvas");c.width=o?o.width:1600,c.height=o?o.height:Math.round(1600*l/a);let g=c.getContext("2d");if(o)try{g.drawImage(o,0,0)}catch{}try{let T=g.getImageData(0,0,c.width,c.height).data,N=new Uint8Array(c.width*c.height),F=0;for(let O=0;O<N.length;O++)N[O]=T[4*O+3],N[O]>60&&(F=1);F&&(li={A:N,w:c.width,h:c.height})}catch{}(f.areas||[]).forEach(T=>{if(!T.pts||T.pts.length<3)return;let N=c.width/a,F=c.height/l;g.beginPath(),T.pts.forEach((B,z)=>g[z?"lineTo":"moveTo"](B[0]*N,B[1]*F)),g.closePath();let O=T.e==null?[255,255,255]:Ke[T.e];g.lineJoin="round",g.lineWidth=6,g.strokeStyle="rgba(255,255,255,0.9)",g.stroke(),g.lineWidth=3,g.strokeStyle=`rgb(${O.map(B=>B*.7|0).join(",")})`,g.setLineDash([10,6]),g.stroke(),g.setLineDash([])});let M=new si(c);M.colorSpace=sn,M.anisotropy=8;let b=new ie(ae,new Ge({map:M,transparent:!0,roughness:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));b.renderOrder=1,b.receiveShadow=!0,tt.add(b),w.textContent="Roads and place names \xA9 Esri, HERE, Garmin, \xA9 OpenStreetMap contributors, and the GIS User Community \xB7 Powered by Esri",o&&(w.style.display="")}let Wi=(o,c)=>{if(!li)return 0;let g=Math.max(0,Math.min(li.w-1,Math.round(o/a*(li.w-1)))),M=Math.max(0,Math.min(li.h-1,Math.round(c/l*(li.h-1))));return li.A[M*li.w+g]/255};if(!p){let o=[],c=[],M=[];(t.routes||[]).forEach(N=>N.pts.forEach((F,O)=>{O%3===0&&M.push(F)}));for(let N=3;N<l-3;N+=2)for(let F=3;F<a-3;F+=2){let O=F+(Je(F*7|0,N*13|0)-.5)*2,B=N+(Je(N*11|0,F*5|0)-.5)*2,[,z,J,q]=Un(O,B);if(J>.03||q>.03||li&&Math.max(Wi(O,B),Wi(O+1.5,B),Wi(O-1.5,B),Wi(O,B+1.5),Wi(O,B-1.5))>.2)continue;let Y=1e9;for(let yt of t.notes||[]){let qt=Math.hypot(yt.x-O,yt.y-B);qt<Y&&(Y=qt)}let j=0;if(z>.34||Math.hypot(O-t.GOAL.x,B-t.GOAL.y)<24||Math.hypot(O-t.START.x,B-t.START.y)<12||M.some(yt=>Math.hypot(yt[0]-O,yt[1]-B)<7))continue;let Q=.8;if(Math.hypot(Kt(O+Q,B)-Kt(O-Q,B),Kt(O,B+Q)-Kt(O,B-Q))/(2*Q)>.55)continue;let pt=oi(O*.035+21,B*.035-4,3),wt=Je(O*31|0,B*17|0),Ot=Math.max(1-Me(.04,.34,z),j);wt<Math.min(.95,Me(.28,.58,pt)*1.05+.12)*Ot?o.push([O,B,.75+.5*Je(B*3|0,O*9|0),Je(O|0,B*29|0)]):wt>1-(.08+Me(.3,.6,pt)*.16)*Ot?o.push([O,B,.4+.25*Je(O*5|0,B*3|0),Je(B*7|0,O|0)]):wt>1-.85*Ot*(1-.6*Me(.55,.75,pt))&&c.push([O,B,1.5+.9*Je(O*3|0,B*19|0),Je(B*23|0,O*3|0)])}let b=new xn,T=(N,F,O)=>{F.forEach((B,z)=>{O(B),b.updateMatrix(),N.setMatrixAt(z,b.matrix)}),N.instanceMatrix.needsUpdate=!0,N.castShadow=!0,N.receiveShadow=!0,tt.add(N)};if(o.length){let N=new ta(1.35,4.6,7);N.translate(0,3.9,0);let F=new ta(1.05,3.2,6);F.rotateY(.5),F.translate(.12,5.8,-.08);let O=new mi(.16,.24,2.2,5);O.translate(0,1.1,0);let B=new Ge({color:16777215,roughness:.85,flatShading:!0,emissive:1054475,emissiveIntensity:.35}),z=new Ge({color:5916214,roughness:.95}),J=new Bs(N,B,o.length),q=new Bs(F,B,o.length),Y=new Bs(O,z,o.length),j=new _e,Q=H=>{b.position.set(ft(H[0]),Kt(H[0],H[1])-.2,Pt(H[1])),b.rotation.set((H[3]-.5)*.08,H[3]*6.28,(H[2]-1)*.1),b.scale.set(H[2]*(.9+.2*H[3]),H[2],H[2]*(.9+.2*H[3]))};T(J,o,Q),T(q,o,Q),T(Y,o,Q),o.forEach((H,pt)=>{j.setRGB(.2+.05*H[3],.28+.06*H[3],.17+.04*H[3],sn),J.setColorAt(pt,j),j.setRGB(.24+.05*H[3],.33+.06*H[3],.2+.04*H[3],sn),q.setColorAt(pt,j)})}if(c.length){let N=[];for(let J=0;J<14;J++){let q=J/14*6.28+Je(J,3)*.6,Y=.25+.35*Je(J,7),j=1.1+.9*Je(J,11),Q=.09,H=Math.cos(q)*.18,pt=Math.sin(q)*.18,wt=H+Math.cos(q)*Y,Ot=pt+Math.sin(q)*Y,yt=-Math.sin(q)*Q,qt=Math.cos(q)*Q;N.push(H-yt,0,pt-qt,H+yt,0,pt+qt,wt,j,Ot)}let O=new En;O.setAttribute("position",new Ve(N,3)),O.computeVertexNormals();let B=new Bs(O,new Ge({color:16777215,roughness:1,side:kn}),c.length),z=new _e;T(B,c,J=>{b.position.set(ft(J[0]),Kt(J[0],J[1])-.05,Pt(J[1])),b.rotation.set(0,J[3]*6.28,0),b.scale.set(J[2],J[2]*(.9+.4*J[3]),J[2])}),c.forEach((J,q)=>{let Y=J[3];z.setRGB(.6-.2*Y,.55-.08*Y,.3-.06*Y,sn),B.setColorAt(q,z)}),B.castShadow=!1}}function bo(o){let c=new En,g=[],M=[];o.forEach(b=>{g.push(ft(b[0]),Kt(b[0],b[1]),Pt(b[1]),ft(b[0]),pe,Pt(b[1]))});for(let b=0;b<o.length-1;b++){let T=2*b;M.push(T,T+1,T+2,T+2,T+1,T+3)}return c.setAttribute("position",new Ve(g,3)),c.setIndex(M),c.computeVertexNormals(),c}let Eo=new Ge({color:1907738,roughness:1,side:kn}),fa=200,Gn={s:[],n:[],w:[],e:[]};for(let o=0;o<=fa;o++){let c=o/fa;Gn.s.push([c*a,l]),Gn.n.push([a-c*a,0]),Gn.w.push([0,c*l]),Gn.e.push([a,l-c*l])}Object.values(Gn).forEach(o=>{let c=new ie(bo(o),Eo);c.receiveShadow=!0,c.userData.wall=o,tt.add(c)});{let o=1e9;Gn.s.forEach(g=>{o=Math.min(o,Kt(g[0],g[1]))});let c=o-pe;if(c>1.5){let g=document.createElement("canvas");g.width=2048,g.height=96;let M=g.getContext("2d");M.fillStyle="#d8d4cc",M.textAlign="center",M.textBaseline="middle",M.font="600 52px Helvetica, Arial, sans-serif";let b="The Bear Canyon Method by Operational Coherence";"letterSpacing"in M&&(M.letterSpacing="4px"),M.fillText(b,1024,50);let T=Math.min(2040,M.measureText(b).width+40),N=Math.min(c*.42,9),F=N*g.width/g.height*.98,O=new si(g);O.colorSpace=sn,O.anisotropy=8;let B=new ie(new hs(Math.min(F,a*.9),N),new Ln({map:O,transparent:!0,opacity:.85,depthWrite:!1}));F>a*.9&&(B.scale.y=a*.9/F),B.userData.fix=1,B.position.set(0,pe+c*.5,l/2+.25),N>=4&&tt.add(B)}if(!(c>1.5)||Math.min(c*.42,9)<4){let g=document.createElement("canvas");g.width=2048,g.height=96;let M=g.getContext("2d");M.fillStyle="#55524c",M.textAlign="center",M.textBaseline="middle",M.font="600 52px Helvetica, Arial, sans-serif","letterSpacing"in M&&(M.letterSpacing="4px"),M.fillText("The Bear Canyon Method by Operational Coherence",1024,50);let b=new si(g);b.colorSpace=sn,b.anisotropy=8;let T=7,N=Math.min(T*g.width/g.height*.98,a*.9),F=new Ln({map:b,transparent:!0,opacity:.85,depthWrite:!1}),O=new ie(new hs(N,T*N/(T*g.width/g.height*.98)),F);O.rotation.x=-Math.PI/2,O.userData.fix=1,O.position.set(0,pe+.05,l/2+8),tt.add(O)}}let ms=new ie(new Ri(a+30,4,l+30),new Ge({color:15658732,roughness:.9}));ms.position.y=pe-2,ms.receiveShadow=!0,ms.userData.fix=1,tt.add(ms);let pa=t.notes.map(o=>[o.x,o.y]).concat([[t.GOAL.x,t.GOAL.y],[t.START.x,t.START.y]]),wo=[0,Math.PI,.35,Math.PI-.35,-.35,Math.PI+.35,.8,Math.PI-.8,-.8,Math.PI+.8,Math.PI/2,-Math.PI/2];function Ys(o,c){let M=(T,N)=>T>=3&&T<=a-3&&N>=3&&N<=l-3&&pa.every(F=>Math.hypot(F[0]-T,F[1]-N)>=15),b=[o,c];if(!M(o,c))t:for(let T=4;T<=40;T+=4)for(let N of wo){let F=o+Math.cos(N)*T,O=c+Math.sin(N)*T;if(M(F,O)){b=[F,O];break t}}return pa.push(b),b}let ma=(t.qpos||[]).map(o=>{if(!o)return o;let c=Ys(o.x,o.y);return Object.assign({},o,{x:c[0],y:c[1]})}),yi=(t.read||[]).map(o=>o.at?Ys(o.at[0],o.at[1]):o.at),Zn=[],vi=new Ge({color:1118481,roughness:.6});function Mn(o,c,g,M,b,T,N,F,O){let B=document.createElement("div");B.className="lb "+c+(O?" hit":""),B.textContent=o,y.appendChild(B);let z={el:B,v:new V(ft(g),Kt(g,M)+b,Pt(M)),pri:T,ax:N||0,ay:F||0,info:O};return Zn.push(z),O&&(B.addEventListener("mouseenter",J=>{Tt||Xt(z,J)}),B.addEventListener("mouseleave",()=>{Tt||se()}),B.addEventListener("click",J=>{J.stopPropagation(),Tt=Tt===z?null:z,Tt?Xt(z,J):se()})),z}let Zs=[],Zc=new Qr({color:2236962,transparent:!0,opacity:.55}),Jn=t.clusters||null,ga={},xa=[];Jn&&Jn.list.forEach((o,c)=>o.ks.forEach(g=>{ga[g]=c}));let E={},X=[];Jn&&(t.read||[]).forEach((o,c)=>((o.text||"")+" "+(o.title||"")+" "+(o.cap||"")).replace(new RegExp("\\b"+(t.np||"N")+"(\\d+)\\b","g"),(g,M)=>((E[+M]=E[+M]||{})[c]=1,g)));function at(o){X.forEach(c=>{c.hid=!(o!=null&&c.rds[o]),c.hid&&(c.el.style.display="none")}),Ne=!0}let nt=!!t.card;t.notes.forEach(o=>{if(nt)return;let c=Kt(o.x,o.y);if(Jn){let F=ga[o.k],O=F!=null,B=o.e==null?16777215:new _e(`rgb(${t.emo[o.e][1].join(",")})`),z=new Ge({color:B,roughness:.5,transparent:!0,opacity:O?1:.5}),J=new ie(new us(O?2.4:1.5,14,10),z);J.position.set(ft(o.x),c+(O?7:4.5),Pt(o.y)),O&&(J.castShadow=!0),tt.add(J);let q=new Ln({color:16777215,side:wn,transparent:!0,opacity:O?1:.5}),Y=new ie(new us(O?3.1:1.9,14,10),q);Y.position.copy(J.position),tt.add(Y);let j=null;O&&(j=new ie(new mi(.3,.3,7,6),vi),j.position.set(ft(o.x),c+3.5,Pt(o.y)),tt.add(j)),xa.push({ci:O?F:-1,m:z,rm:q,st:j,base:O?1:.5});let Q={el:document.createElement("div")};E[o.k]&&(Q=Mn((t.np||"N")+o.k,"nl",o.x,o.y,O?7:4.5,1,6,-8,{head:(t.np||"N")+o.k+" \xB7 "+(o.e==null?"no emotion marked":t.emo[o.e][0].toUpperCase())+(o.q?" \xB7 Q."+o.q:""),body:o.t||""}),Q.head=J.position,Q.isN=1,Q.rds=E[o.k],Q.hid=!0,Q.el.style.display="none",X.push(Q)),Zs.push({q:o.q,st:Y,hd:J,lo:Q,sp:null}),j&&Zs.push({q:o.q,st:j,hd:J,lo:{el:document.createElement("div")},sp:null});return}let g=new ie(new mi(.4,.4,10,6),vi);g.position.set(ft(o.x),c+5,Pt(o.y)),g.castShadow=!0,tt.add(g);let M=!String(o.t||"").trim(),b=new ie(new us(M?2.2:2.8,18,12),new Ge({color:o.e==null?16777215:new _e(`rgb(${t.emo[o.e][1].join(",")})`),roughness:.5}));b.position.set(ft(o.x),c+11,Pt(o.y)),b.castShadow=!0,tt.add(b);let T=M?Mn("","nl nw",o.x,o.y,11,0,6,-8,{head:(t.np||"N")+o.k+" \xB7 "+(o.e==null?"no emotion marked":t.emo[o.e][0].toUpperCase())+(o.q?" \xB7 Q."+o.q:""),body:"No words on this note."}):Mn((t.np||"N")+o.k,"nl",o.x,o.y,11,1,6,-8,{head:(t.np||"N")+o.k+" \xB7 "+(o.e==null?"no emotion marked":t.emo[o.e][0].toUpperCase())+(o.q?" \xB7 Q."+o.q:""),body:o.t||""});M&&(T.hid=!0);let N=null;if(t.spokes&&o.q){let F=ma.find(O=>O&&O.q===o.q);if(F){let O=[];for(let B=0;B<=24;B++){let z=B/24,J=F.x+(o.x-F.x)*z,q=F.y+(o.y-F.y)*z;O.push(new V(ft(J),Kt(J,q)+1.4,Pt(q)))}N=new ja(new En().setFromPoints(O),Zc),tt.add(N)}}T.head=b.position,T.isN=1,Zs.push({q:o.q,st:g,hd:b,lo:T,sp:N})}),ma.forEach(o=>{if(!o||nt)return;let c=Kt(o.x,o.y),g=new ie(new mi(.55,.55,18,6),vi);g.position.set(ft(o.x),c+9,Pt(o.y)),g.castShadow=!0,tt.add(g);let M=new ie(new Ri(7,4.2,.6),vi);M.position.set(ft(o.x)+3.2,c+16.4,Pt(o.y)),M.castShadow=!0,tt.add(M),Mn("Q."+o.q,"ql",o.x,o.y,16.4,2,-4,-10,{head:"Q."+o.q+(o.title?" \xB7 "+o.title:""),body:o.ans||"No answer written yet.",sm:o.n?"Placed at the middle of its "+o.n+" note"+(o.n>1?"s":"")+".":"No notes yet; placed on the line between present and goal."})});{let o=t.START,c=Kt(o.x,o.y),g=new ie(new mi(.6,.6,22,6),vi);g.position.set(ft(o.x),c+11,Pt(o.y)),g.castShadow=!0,tt.add(g);let M=new ie(new Ri(.5,7,11),new Ge({color:3054405,roughness:.55}));M.position.set(ft(o.x),c+18.5,Pt(o.y)+5.5),M.castShadow=!0,tt.add(M),Mn("START","pl",o.x,o.y,24,3,-30,-24,f?{head:"START",body:"The note farthest from the goal. The ways run from here to the goal."}:{head:"START",body:"Where things stand now. The landscape runs from here toward the goal."})}let st=(o,c,g)=>{let M=[];for(let b=0;b<=64;b++){let T=b/64*Math.PI*2,N=o+Math.cos(T)*g,F=c+Math.sin(T)*g;M.push(new V(ft(N),Kt(N,F)+.5,Pt(F)))}return M},Nt=[];[22,14,6].forEach(o=>{let c=st(t.GOAL.x,t.GOAL.y,o);for(let g=0;g<64;g+=o>10?2:4)Nt.push(c[g])}),[22,14,6].forEach(o=>{let c=new ri(st(t.GOAL.x,t.GOAL.y,o),!0);tt.add(new ie(new zi(c,80,1,6,!0),new Ge({color:16777215}))),tt.add(new ie(new zi(c,80,.5,6,!0),vi))});{let o=t.GOAL,c=Kt(o.x,o.y),g=new ie(new mi(.6,.6,16,6),vi);g.position.set(ft(o.x),c+8,Pt(o.y)),tt.add(g),g.scale.y=1.5,g.position.y=c+12;let M=document.createElement("canvas");M.width=96,M.height=64;{let N=M.getContext("2d");for(let F=0;F<6;F++)for(let O=0;O<4;O++)N.fillStyle=(F+O)%2?"#111111":"#ffffff",N.fillRect(F*16,O*16,16,16)}let b=new si(M);b.colorSpace=sn,b.magFilter=dn;let T=new ie(new Ri(.5,8,12),new Ge({map:b,roughness:.6}));T.position.set(ft(o.x),c+20,Pt(o.y)+6),T.castShadow=!0,tt.add(T),Mn("GOAL","pl",o.x,o.y,25,3,-22,-22,{head:"GOAL",body:t.goalText||"No goal written yet."})}if(!f){let o=-1e9;for(let T=0;T<=60;T++)o=Math.max(o,Kt(0,T/60*20));let c=Mn("\u2191 HELP","side",0,2,0,4,-104,-10);c.rt=1,c.v.set(ft(-6),o+4,Pt(2));let g=Mn("\u2193 HINDER","side hd",0,l-2,0,4,-128,-10);g.rt=1,g.v.set(ft(-6),(Kt(0,l-2)+pe)/2,Pt(l)),Mn("\u2190 PRESENT","side ax",0,l,0,4,0,10).v.set(ft(0),pe,Pt(l)+4);let b=Mn("FUTURE \u2192","side ax",a,l,0,4,-120,10);b.rt=1,b.v.set(ft(a),pe,Pt(l)+4)}let Gt=(t.read||[]).map((o,c)=>{let g=Mn(String(c+1),"rdm",yi[c][0],yi[c][1],21,5,-11,-11,{head:c+1+" \xB7 "+(o.title||""),body:o.text||"",rd:c}),M=Kt(yi[c][0],yi[c][1]),b=new ie(new mi(.35,.35,20,6),vi);b.position.set(ft(yi[c][0]),M+10,Pt(yi[c][1])),b.castShadow=!0,tt.add(b);let T=new ie(new us(2.6,16,12),vi);T.position.set(ft(yi[c][0]),M+21,Pt(yi[c][1])),T.castShadow=!0,tt.add(T);let N=new ie(new hr(2.7,.35,6,24),new Ge({color:16777215}));return N.position.copy(T.position),tt.add(N),g.rim=N,g.head=T.position,g}),bt=document.createElement("div");bt.className="tip",d.appendChild(bt);let Tt=null;function Xt(o,c){if(cn&&cn.paused==null)return;bt.innerHTML="";let g=document.createElement("b");g.textContent=o.info.head,bt.appendChild(g);let M=String(o.info.body||"");if(bt.appendChild(document.createTextNode(M.length>(o.info.long?900:420)?M.slice(0,400).replace(/\s+\S*$/,"")+"\u2026":M)),o.info.sm){let F=document.createElement("div");F.className="sm",F.textContent=o.info.sm,bt.appendChild(F)}Ne=!0,bt.style.display="block";let b=d.getBoundingClientRect(),T=(c?c.clientX:b.left)-b.left,N=(c?c.clientY:b.top)-b.top;bt.style.left=Math.max(4+(parseFloat(y.style.left)||0),Math.min(b.width-bt.offsetWidth-4,T+12))+"px",bt.style.top=Math.max(4,N-10-bt.offsetHeight)+"px",Gt.forEach((F,O)=>F.el.classList.toggle("on",O===o.info.rd)),X.length&&at(o.info.rd),t.onHL&&t.onHL(o.info.rd==null?null:o.info.rd),o.info.way&&qi(o.info.way)}function se(){Ne=!0,Tt||qi(null),bt.style.display="none",Gt.forEach(o=>o.el.classList.remove("on")),X.length&&at(null),t.onHL&&t.onHL(null)}function we(o){let c=D.domElement.getBoundingClientRect(),g=o.clientX-c.left,M=o.clientY-c.top,b=null,T=20;return Zn.forEach(N=>{if(!N.info||N.sx==null||N.off)return;let F=Math.hypot(N.sx-g,N.sy-M);F<T&&(T=F,b=N)}),b}let Jt=o=>{Tt&&!d.contains(o.target)&&(Tt=null,qi(null),se())};document.addEventListener("click",Jt,!0);let Se=null;D.domElement.addEventListener("pointermove",o=>{if(o.buttons||Tt)return;let c=we(o);if(c){Xt(c,o);return}let g=Yu(o);if(qi(g),g){let M=t.routes.find(b=>b.key===g);Xt({info:{head:g+" \xB7 "+M.name,body:M.text||""}},o)}else bt.style.display!=="none"&&se()}),D.domElement.addEventListener("pointerdown",o=>{Se=[o.clientX,o.clientY]}),D.domElement.addEventListener("pointerup",o=>{if(!Se||Math.hypot(o.clientX-Se[0],o.clientY-Se[1])>5)return;let c=we(o);if(c){Tt=c,Xt(c,o);return}let g=Yu(o);if(g){let M=t.routes.find(b=>b.key===g);Tt={info:{head:g+" \xB7 "+M.name,body:M.text||""}},qi(g),Xt(Tt,o)}else{let M=t.onGround&&Fp(o),b=M&&t.onGround(M[0],M[1]);b?(Tt={info:b},qi(null),Xt(Tt,o)):(Tt=null,qi(null),se())}}),D.domElement.addEventListener("pointerleave",()=>{Tt||(qi(null),bt.style.display!=="none"&&se())});let Ze={A:"#111111",B:"#f4f4f4",C:"#e0007a"},Re={},Be=[];function We(o,c,g,M,b,T,N){b=b||0,T=T??1,M=M||Math.max(60,Math.min(1400,Math.ceil(o.getLength()*(T-b)/.7)));let F=[],O=[],B=[];for(let q=0;q<=M;q++)F.push(o.getPointAt(b+(T-b)*q/M));let z=(q,Y)=>Kt(q+a/2,Y+l/2);for(let q=0;q<=M;q++){let Y=F[Math.max(0,q-1)],j=F[Math.min(M,q+1)],Q=j.x-Y.x,H=j.z-Y.z,pt=Math.hypot(Q,H)||1,wt=-H/pt,Ot=Q/pt,yt=N?c*(1-q/M):c,qt=z(F[q].x,F[q].z);for(let Ft of[-1,1]){let jt=F[q].x+wt*yt/2*Ft,ge=F[q].z+Ot*yt/2*Ft;O.push(jt,Math.max(z(jt,ge),qt,z((jt+F[q].x)/2,(ge+F[q].z)/2))+g,ge)}}for(let q=0;q<M;q++){let Y=2*q;B.push(Y,Y+1,Y+2,Y+1,Y+3,Y+2)}let J=new En;return J.setAttribute("position",new Ve(O,3)),J.setIndex(B),J.computeVertexNormals(),J}let zt=(o,c)=>(o.side=kn,o.transparent=!0,o.depthWrite=!1,o.polygonOffset=!0,o.polygonOffsetFactor=-c,o.polygonOffsetUnits=-c*2,o),Sn=[];Jn&&Jn.list.forEach((o,c)=>{let g=t.notes.filter(H=>ga[H.k]===c);if(!g.length)return;let M=g.reduce((H,pt)=>H+pt.x,0)/g.length,b=g.reduce((H,pt)=>H+pt.y,0)/g.length,T=Math.max(8,Math.min(60,Math.max(...g.map(H=>Math.abs(H.x-M)))+6)),N=Math.max(8,Math.min(45,Math.max(...g.map(H=>Math.abs(H.y-b)))+6)),F=[];for(let H=0;H<72;H++){let pt=H/72*Math.PI*2,wt=Math.max(1,Math.min(a-1,M+Math.cos(pt)*T)),Ot=Math.max(1,Math.min(l-1,b+Math.sin(pt)*N));F.push(new V(ft(wt),Kt(wt,Ot),Pt(Ot)))}let O=new ri(F,!0),B=new _e(`rgb(${t.emo[o.e][1].join(",")})`),z=zt(new Ge({color:B,roughness:.8,opacity:1}),5),J=zt(new Ge({color:16777215,roughness:.9,opacity:.85}),4),q=Math.max(14,Math.round(O.getLength()/7));for(let H=0;H<q;H++){let pt=H/q,wt=(H+.55)/q,Ot=new ie(We(O,3.4,3.2,12,pt,wt),J);Ot.renderOrder=4,tt.add(Ot);let yt=new ie(We(O,2,3.4,12,pt,wt),z);yt.renderOrder=5,tt.add(yt)}let Y=Math.max(2,b-N),j=Mn("","clt",M,Y,3,4,0,-30,{head:o.head,body:o.body,long:1});j.cen=1,j.el.textContent="";let Q=document.createElement("i");Q.textContent=String(o.k),Q.style.background=`rgb(${t.emo[o.e][1].join(",")})`,Q.style.color=o.ink||"#fff",j.el.appendChild(Q),j.el.appendChild(document.createTextNode(o.tag)),j.el.addEventListener("click",()=>{t.onCluster&&t.onCluster(o.k)}),Sn.push({k:o.k,mat:z,wm:J,tg:j})});function De(o){let c=Jn?Jn.list.findIndex(g=>g.k===o):-1;Sn.forEach((g,M)=>{let b=c<0||Jn.list[c]&&Jn.list[c].k===g.k;g.mat.opacity=b?1:.25,g.wm.opacity=b?.85:.2,g.tg.el.style.opacity=b?"":"0.3"}),xa.forEach(g=>{let M=c<0?g.base:g.ci===c?1:g.ci<0?.15:.22;g.m.opacity=M,g.rm.opacity=M,g.st&&(g.st.visible=c<0||g.ci===c)}),Ne=!0}let Xi=(t.routes||[]).length,mn=[],Js=(o,c,g)=>{let M=1e9;return(t.routes||[]).forEach((b,T)=>{if(T!==g)for(let N=0;N<b.pts.length;N+=2)M=Math.min(M,Math.hypot(b.pts[N][0]-o,b.pts[N][1]-c))}),M};(t.routes||[]).forEach((o,c)=>{let g=(c-(Xi-1)/2)*2.6,M=o.pts.map((Ft,jt,ge)=>{let Ue=ge[Math.max(0,jt-2)],Ae=ge[Math.min(ge.length-1,jt+2)],$t=Ae[0]-Ue[0],ze=Ae[1]-Ue[1],qe=Math.hypot($t,ze)||1;return Js(Ft[0],Ft[1],c)<4?[Ft[0]-ze/qe*g,Ft[1]+$t/qe*g]:Ft}),b=M.filter((Ft,jt)=>jt%2===0||jt===M.length-1).map(Ft=>new V(ft(Ft[0]),Kt(Ft[0],Ft[1])+1.6+c*.4,Pt(Ft[1])));if(b.length<2)return;let T=new ri(b),N=new Ge({color:Ze[o.key]||"#111",roughness:.45,emissive:o.key==="B"?"#ffffff":"#000000",emissiveIntensity:o.key==="B"?.35:0,transparent:!0});N.roughness=.8,zt(N,4+c);let F=new ie(We(T,3.4,1.1+c*.2),N);F.receiveShadow=!0,F.renderOrder=3+c*2,tt.add(F);let O=new ie(We(T,4.6,.9+c*.2),zt(new Ge({color:o.key==="B"?"#222":"#f3efe6",roughness:.9,transparent:!0,opacity:.8}),3+c));O.receiveShadow=!0,O.renderOrder=2+c*2,tt.add(O);let B=new ie(new zi(T,200,5,6),new Ln({transparent:!0,opacity:0,depthWrite:!1}));B.userData.key=o.key,tt.add(B),Be.push(B);let z={head:o.key+" \xB7 "+o.name,body:o.text||"",way:o.key},J=Math.floor(M.length/2),q=-1;for(let Ft=.2;Ft<=.8;Ft+=.04){let jt=Math.floor(M.length*Ft),ge=M[jt],Ue=Math.min(Js(ge[0],ge[1],c),40)+Math.min(40,...mn.map(Ae=>Math.hypot(Ae[0]-ge[0],Ae[1]-ge[1])),40)-Math.abs(Ft-.5)*10;Ue>q&&(q=Ue,J=jt)}mn.push(M[J]);let Y=[M[J]].map(Ft=>{let jt=Mn(o.key,"wl",Ft[0],Ft[1],5,6,-13,-13,z);return jt.el.style.background=Ze[o.key],jt.el.style.color=o.key==="B"?"#111":"#fff",jt.el.style.borderColor=o.key==="B"?"#111":"#fff",jt}),j=zt(new Ln({color:o.key==="B"?"#222222":"#ffffff",transparent:!0,opacity:.95}),3+c),Q=[],H=T.getLength(),pt=Math.max(2,Math.min(14,Math.round(H/42))),wt=new V(0,1,0),Ot=new V(ft(M[J][0]),0,Pt(M[J][1]));for(let Ft=0;Ft<pt;Ft++){let jt=(Ft+.5)/pt,ge=T.getPointAt(jt),Ue=T.getTangentAt(jt).normalize();if(Math.hypot(ge.x-Ot.x,ge.z-Ot.z)<9)continue;let Ae=11/H,$t=Math.max(0,jt-Ae*.4),ze=Math.min(1,jt+Ae*.6),qe=new ie(We(T,9,1.5+c*.2,16,$t,ze,!0),N);qe.renderOrder=4+c*2,tt.add(qe),Q.push(qe);let ue=new ie(We(T,12.5,1.5+c*.2,16,Math.max(0,$t-Ae*.12),Math.min(1,ze+Ae*.12),!0),j);ue.renderOrder=3+c*2,tt.add(ue),Q.push(ue)}let yt=[],qt=null;(nt&&(o.stops||[]).length>14?[]:(o.stops||[]).slice(1,-1)).forEach(Ft=>{if(qt&&Math.hypot(Ft[0]-qt[0],Ft[1]-qt[1])<3)return;qt=Ft;let jt=0,ge=1e9;M.forEach((Ae,$t)=>{let ze=Math.hypot(Ae[0]-Ft[0],Ae[1]-Ft[1]);ze<ge&&(ge=ze,jt=$t)});let Ue=Mn(String(yt.length+1),"wn",M[jt][0],M[jt][1],4,7,-9,-9,null);Ue.el.style.background=Ze[o.key],Ue.el.style.color=o.key==="B"?"#111":"#fff",Ue.el.style.borderColor=o.key==="B"?"#111":"#fff",Ue.hid=o.key!=="A",yt.push(Ue)}),Re[o.key]={tube:F,edge:O,badges:Y,mat:N,arrows:Q,shell:j,nums:yt,rp:M,ri:c,stops:o.stops||null,name:o.name}});let Vn=new ei;tt.add(Vn);let Li="",Ie=new Ge({color:3809036,roughness:.5,emissive:2757125,emissiveIntensity:.4}),gn=new Ge({color:16777215,roughness:.8});function $n(o){let c=(o||[]).map(g=>g.w).join("|");if(c!==Li){for(Li=c;Vn.children.length;)Vn.children.pop().geometry.dispose();(o||[]).forEach(g=>(g.lines||[]).forEach(M=>{if(!M||M.length<2)return;let b=M.map(F=>new V(ft(F[0]),Kt(F[0],F[1])+1.2,Pt(F[1]))),T=new ri(b),N=Math.max(24,b.length*3);Vn.add(new ie(new zi(T,N,1.05,6),gn)),Vn.add(new ie(new zi(T,N,.9,6),Ie))})),Ne=!0}}let Xe=new ei;tt.add(Xe);let on=0;function Mi(o){for(;Xe.children.length;){let c=Xe.children.pop();c.geometry.dispose(),c.material.dispose()}if(on=0,o&&o.pts&&o.pts.length>1){let c=o.pts,g=!!o.ask;for(let M=1;M<c.length;M++){let b=c[M-1],T=c[M],N=Math.max(8,Math.ceil(Math.hypot(T[0]-b[0],T[1]-b[1])/3)),F=[];for(let z=0;z<=N;z++){let J=z/N,q=b[0]+(T[0]-b[0])*J,Y=b[1]+(T[1]-b[1])*J;F.push(new V(ft(q),Kt(q,Y)+2+Math.sin(Math.PI*J)*4,Pt(Y)))}let O=new ri(F),B=g?Math.max(4,Math.round(O.getLength()/6)):1;for(let z=0;z<B;z+=g?2:1){let J=[];for(let q=0;q<=8;q++)J.push(O.getPoint((z+q/8)/B));Xe.add(new ie(new zi(new ri(J),g?8:N*4,.85,6),new Ge({color:g?"#b3261e":"#111111",roughness:.5,emissive:g?"#5a0d08":"#000000",emissiveIntensity:g?.35:0})))}on++}}Ne=!0}let gs=null,Jc=null;function $c(){if(typeof Qe<"u"&&Qe)return;let o=Jc||gs;Object.keys(Re).forEach(c=>{let g=Re[c],M=!o||c===o;g.mat.opacity=M?1:.15,g.edge&&(g.edge.material.opacity=M?.9:.1),g.shell&&(g.shell.opacity=M?.95:.12),(g.nums||[]).forEach(b=>{b.hid=!(o?c===o:c==="A")}),g.badges.forEach(b=>{b.el.style.opacity=M?1:.25})}),Ne=!0}let To=new lo,Ao=new Yt;function Yu(o){if(!Be.length)return null;let c=D.domElement.getBoundingClientRect();Ao.set((o.clientX-c.left)/c.width*2-1,-(o.clientY-c.top)/c.height*2+1),To.setFromCamera(Ao,et);let g=To.intersectObjects(Be,!1)[0];return g?g.object.userData.key:null}function Fp(o){let c=D.domElement.getBoundingClientRect();Ao.set((o.clientX-c.left)/c.width*2-1,-(o.clientY-c.top)/c.height*2+1),To.setFromCamera(Ao,et);let g=To.intersectObject(Hn,!1)[0];return g?[g.point.x+a/2,g.point.z+l/2]:null}function qi(o){o!==Jc&&(Jc=o,$c(),t.onWay&&t.onWay(o))}let Op=o=>`rgb(${o.map(c=>c|0).join(",")})`,Bp=[[0,"the highest ground"],[1,"a ridge"],[2,"low ground"],[3,"lower ground"],[4,"the lowest ground"]];R.innerHTML="<b>LEGEND</b>"+Bp.map(([o,c])=>{let g=an.indexOf(o);return g<0?"":`<div class="r"><i style="background:${Op(Ke[g])}"></i><span>${t.emo[g][0]}${p?"":": "+c}</span></div>`}).join("")+(p?'<div class="r"><i style="background:linear-gradient(#cfc8b8,#7d7566)"></i><span>The ground is the real terrain, '+vt+". Emotion shows only as color.</span></div>":m?'<div class="r"><i style="background:linear-gradient(90deg,rgb(42,157,143),rgb(233,196,106),rgb(178,34,34))"></i><span>Your landscape: the land is built from your notes\u2019 emotions, not from the real land. Each note stays where you pinned it. Roads and place names are kept so you can find your way. Choose Real land to see the ground as it is.</span></div>':"")+(p?'<div class="r"><i style="background:rgba(120,160,120,.45);border:2px solid #2a9d8f"></i><span>Shaded patches: areas you drew on the place map, in their emotion\u2019s color.</span></div><div class="r"><i style="background:#8a8577"></i><span>The hinterlands: satellite image without color. No notes are near, so there is no information here.</span></div>':'<div class="r"><i style="background:rgb(140,135,127)"></i><span>Bare rock face: two distant emotions meet with no ridge of indifference between them, so getting across is a climb. A big move takes energy either way; most moves go through indifference.</span></div><div class="r"><i style="background:linear-gradient(90deg,rgb(42,157,143),rgb(27,42,143))"></i><span>How high or deep a note\u2019s ground goes follows its own words: strong ones (\u201Cnever\u201D, \u201Cfurious\u201D, \u201Ceveryone\u201D) go further, soft ones (\u201Ca little\u201D, \u201Csome\u201D, \u201Cfor now\u201D) less. Each emotion keeps its place in the order above.</span></div><div class="r"><i style="background:rgb(116,122,74)"></i><span>The hinterlands: trees, tall grass, and soil with no color. Your questions and notes are the data set that drives this landscape; no notes are near here, so the data set says nothing about this land.</span></div>')+(t.routes&&t.routes.length?t.routes.map(o=>`<div class="r"><i style="background:${Ze[o.key]};border-color:#111;height:6px;margin-top:5px"></i><span><b style="display:inline;letter-spacing:0;font-size:12.5px">${o.key}</b> \xB7 ${o.name.replace(/[<>&]/g,"")}</span></div>`).join(""):"")+(t.spokes?'<div class="r"><i style="background:#222;height:2px;margin-top:7px"></i><span>Thin lines: from each question\u2019s flag to its notes.</span></div>':"")+((t.read||[]).length?'<div class="r"><i style="background:#111;border-radius:50%"></i><span>Numbered: what the landscape says'+(t.spokes?" (from Pattern Synthesis). Hover or tap a number to read it.":", read above the map.")+'</span></div><div class="r"><i style="background:#3a1f0c;height:6px;margin-top:5px;border:1px solid #fff;box-shadow:0 0 0 1px #bbb"></i><span>A brown line: a pattern you ticked under PATTERNS THAT RUN THROUGH IT.</span></div>':"")+(nt?'<div class="r"><span>Notes and questions are left off this map: the landscape and the ways only. The green flag is '+(f?"the start":"the present")+"; the checkered flag is the goal. Walk a pathway stop by stop to see what may change along it.</span></div>":f?'<div class="r"><i style="background:#111;border-radius:50%"></i><span>Pins are notes in their emotion\u2019s color, where you placed them; black flags are questions.'+((t.notes||[]).some(o=>!String(o.t||"").trim())?" A pin with no number is a note with an emotion and no words; hover or tap it to see its number and emotion.":"")+" The green flag (START) is the note farthest from the goal; the checkered flag is the goal, at "+(f.name?f.name.replace(/[<>&]/g,""):"your location")+". North is at the back.</span></div>":'<div class="r"><i style="background:#111;border-radius:50%"></i><span>Pins are notes in their emotion\u2019s color; black flags are questions.'+((t.notes||[]).some(o=>!String(o.t||"").trim())?" A pin with no number is a note with an emotion and no words; hover or tap it to see which.":"")+" The green flag is the present; the checkered flag is the goal. \u2190 PRESENT and FUTURE \u2192 run along the front; \u2191 HELP and \u2193 HINDER run back to front.</span></div>")+(Jn?'<div class="r"><i style="background:#fff;border:2px dashed #111;border-radius:50%"></i><span>A dashed ring: a cluster, notes from three or more people with the same emotion about the same thing. A faint dot: a note in no cluster. Tap a tag to read it; the list is under the map.</span></div>':"")+'<div class="r"><span style="color:#666">Drag to turn, scroll or pinch to zoom. '+(nt?"Hover or tap the goal or a way to read it.":"Hover or tap a note, question, the goal, a number, or a way to read it.")+"</span></div>",(t.card||t.bare)&&(R.innerHTML='<details class="grlf"><summary>Legend</summary>'+R.innerHTML.replace("<b>LEGEND</b>","")+"</details>");let ci=document.createElement("div");ci.className="grfs fsleg";let Ni=document.createElement("button");Ni.type="button",Ni.className="grfs fslb",Ni.textContent="Hide legend";let Kc=document.createElement("div");Kc.className="grfs brand",Kc.innerHTML="<b>THE BEAR CANYON METHOD</b> \xB7 BY OPERATIONAL COHERENCE",Ni.onclick=o=>{o.stopPropagation();let c=!ci.classList.contains("shut");ci.classList.toggle("shut",c),Ni.textContent=c?"Legend":"Hide legend",$i=!1,Rn()},[ci,Ni,Kc].forEach(o=>d.appendChild(o));let jc=()=>{ci.innerHTML="";let o=R.cloneNode(!0);o.style.display="",o.querySelectorAll("details").forEach(c=>{c.open=!0}),ci.appendChild(o)},Ro=document.createElement("button"),Wn=document.createElement("button");Ro.className=Wn.className="bt",Ro.textContent="Reset view",Wn.textContent="Full screen";let An=document.createElement("button");An.className="bt tpb",An.textContent="Play the tour",An.dataset.st="play";let xr=document.createElement("button");xr.className="bt tpe",xr.textContent="End tour";let $s=document.createElement("button"),Ks=document.createElement("button");$s.className=Ks.className="bt tpn",$s.textContent="\u2039 Back",Ks.textContent="Next \u203A",$s.title="The stop before",Ks.title="The next stop";let Di=document.createElement("div");Di.className="tourbar",Di.appendChild($s),Di.appendChild(An),Di.appendChild(Ks),Di.appendChild(xr),d.appendChild(Di);let xs=(t.intro||[]).concat(t.read||[]),_a=(t.intro||[]).length,Yi=document.createElement("div");Yi.style.cssText="position:absolute;top:8px;right:8px;display:flex;gap:6px;z-index:3",[Ro,Wn].forEach(o=>{o.style.position="static",Yi.appendChild(o)});let Dv=Yi;if(Yi.classList.add("rbar"),t.__tog){let o=document.createElement("div");o.className="bt rtog",o.style.position="static",o.setAttribute("role","group"),o.setAttribute("aria-label","Which land to show"),[["Real land",!1],["Your landscape",!0]].forEach(([c,g])=>{let M=document.createElement("button");M.type="button",M.textContent=c;let b=g===m;M.className=b?"on":"",M.setAttribute("aria-pressed",b?"true":"false"),M.title=g?"The land your notes build: their emotions shape it, as on a line map. Your pins stay where you put them.":"The real ground at this place, with your notes pinned on it.",M.onclick=T=>{T.stopPropagation(),b||t.__tog(g)},o.appendChild(M)}),Yi.insertBefore(o,Yi.firstChild)}(t.card||xs.length<2)&&(Di.style.display="none"),t.card&&(Wn.style.display="none"),d.appendChild(Yi);let _r=document.createElement("button");_r.type="button",_r.className="bt",_r.textContent="Download",_r.style.position="static",Yi.insertBefore(_r,Yi.firstChild);let kp=!t.card&&xs.length>=2&&!!window.MediaRecorder&&!!HTMLCanvasElement.prototype.captureStream,Zi=document.createElement("div");Zi.className="dlm",Zi.style.display="none",Zi.innerHTML='<div class="dlh">DOWNLOAD, WITH THE LEGEND</div><button type="button" data-k="png">Picture of this view (PNG)</button>'+(kp?'<button type="button" data-k="vid">Video of the tour</button>':""),d.appendChild(Zi);let Qc=document.createElement("div");Qc.className="recb",Qc.textContent="\u25CF RECORDING \xB7 the video downloads when the tour ends",d.appendChild(Qc),_r.onclick=o=>{o.stopPropagation(),Zi.style.display=Zi.style.display==="none"?"flex":"none"},d.addEventListener("pointerdown",o=>{o.target.closest&&o.target.closest(".dlm,.bt")||(Zi.style.display="none")}),Zi.onclick=o=>{let c=o.target.closest("button");c&&(o.stopPropagation(),Zi.style.display="none",c.dataset.k==="png"?Hp():Gp())};let th=()=>{if(t.title)return t.title;let o=N=>{let F=N.cloneNode(!0);return F.querySelectorAll("span,button,i,a,.psum,.chev").forEach(O=>O.remove()),F.textContent.replace(/[+\u2212\u25BE\u25B8]\s*$/,"").replace(/\s+/g," ").trim()},c=i.closest&&i.closest(".secb"),g=c&&c.previousElementSibling;if(g&&/plab/.test(g.className)&&o(g))return o(g);let M=i.closest&&i.closest(".coa"),b=M&&M.querySelector(".hd b");if(b&&b.textContent.trim())return b.textContent.trim();let T=i;for(let N=0;N<30&&T;N++){let F=T.previousElementSibling;for(;F;){let O=F.matches&&F.matches(".plab,.gsec,h2,h3")?[F]:F.querySelectorAll?[].slice.call(F.querySelectorAll(".plab,h2,h3")):[],B=J=>!(J.style&&J.style.display==="none")&&getComputedStyle(J).display!=="none",z=O.filter(B)[O.filter(B).length-1];if(z){let J=z.cloneNode(!0);J.querySelectorAll(".psum,.chev,button").forEach(Y=>Y.remove());let q=J.textContent.replace(/[+\u2212\u25BE\u25B8]\s*$/,"").replace(/\s+/g," ").trim();if(q)return q}F=F.previousElementSibling}T=T.parentElement}return"The landscape"},zp=()=>[].slice.call(R.querySelectorAll(".r")).map(o=>{let c=o.querySelector("i"),g=o.textContent.replace(/\s+/g," ").trim();if(!g||/^Drag to turn/.test(g))return null;let M=null;if(c){let b=getComputedStyle(c);M={bg:b.backgroundColor,img:b.backgroundImage,br:b.borderTopColor,bw:parseFloat(b.borderTopWidth)||0,round:parseFloat(b.borderTopLeftRadius)>4,h:Math.min(12,c.offsetHeight||12)}}return{c:M,t:g}}).filter(Boolean);function Co(o,c,g){let M=String(c).split(/\s+/),b=[],T="";return M.forEach(N=>{let F=T?T+" "+N:N;o.measureText(F).width>g&&T?(b.push(T),T=N):T=F}),T&&b.push(T),b}function Po(o,c,g,M){let b=18*c,T=g>760*c?2:1,N=(g-b*2-(T-1)*24*c)/T,F=zp(),O=0;o.font=`${12.5*c}px Helvetica,Arial,sans-serif`;let B=F.map(Q=>({r:Q,L:Co(o,Q.t,N-36*c)})),z=16*c,J=Math.ceil(B.length/T),q=[0,0];B.forEach((Q,H)=>{let pt=T===2&&H>=J?1:0,wt=b+pt*(N+24*c),Ot=q[pt]+30*c;if(M){if(Q.r.c){let yt=Q.r.c;o.save();let qt=wt,Ft=Ot+2*c,jt=26*c,ge=yt.h*c;if(/gradient/.test(yt.img)){let Ue=o.createLinearGradient(0,Ft,0,Ft+ge);Ue.addColorStop(0,"#cfc8b8"),Ue.addColorStop(1,"#7d7566"),o.fillStyle=Ue}else o.fillStyle=yt.bg&&!/rgba\(0, 0, 0, 0\)/.test(yt.bg)?yt.bg:"#ccc";o.beginPath(),yt.round?o.arc(qt+ge/2,Ft+ge/2,ge/2,0,7):o.rect(qt,Ft,jt,ge),o.fill(),yt.bw&&(o.lineWidth=yt.bw*c,o.strokeStyle=yt.br,o.stroke()),o.restore()}o.fillStyle="#333",o.textBaseline="top",o.font=`${12.5*c}px Helvetica,Arial,sans-serif`,Q.L.forEach((yt,qt)=>o.fillText(yt,wt+(Q.r.c?36*c:0),Ot+qt*z))}q[pt]+=Q.L.length*z+6*c}),O=Math.max(q[0],q[1])+30*c;let Y=[(f?w.textContent+". ":"")+"Landscape after Vigneaux (2026) and Juarrero (2023).","The Bear Canyon Method is free to use; attribution to Operational Coherence is required. operationalcoherence.com/bcm \xB7 "+new Date().toISOString().slice(0,10)];o.font=`${11*c}px Helvetica,Arial,sans-serif`;let j=[];return Y.forEach(Q=>Co(o,Q,g-b*2).forEach(H=>j.push(H))),M&&(o.fillStyle="#222",o.font=`bold ${11*c}px Helvetica,Arial,sans-serif`,o.textBaseline="top",o.fillText("LEGEND",b,10*c),o.fillStyle="#666",o.font=`${11*c}px Helvetica,Arial,sans-serif`,j.forEach((Q,H)=>o.fillText(Q,b,O+H*15*c))),O+j.length*15*c+14*c}function Zu(o,c,g,M,b,T,N,F){let O=D.domElement;o.drawImage(O,g,M,b*c,T*c);let B=y.getBoundingClientRect();if(o.save(),o.beginPath(),o.rect(g,M,b*c,T*c),o.clip(),[].slice.call(y.children).forEach(z=>{let J=getComputedStyle(z);if(J.display==="none"||J.visibility==="hidden"||+J.opacity<.05)return;if(z.classList.contains("ldr")){let jt=/translate\(([-\d.]+)px,\s*([-\d.]+)px\)\s*rotate\(([-\d.]+)rad\)/.exec(z.style.transform||"");if(!jt)return;let ge=+jt[1],Ue=+jt[2],Ae=+jt[3],$t=parseFloat(z.style.width)||0;o.strokeStyle="rgba(255,255,255,.7)",o.lineWidth=3*c,o.beginPath(),o.moveTo(g+ge*c,M+Ue*c),o.lineTo(g+(ge+Math.cos(Ae)*$t)*c,M+(Ue+Math.sin(Ae)*$t)*c),o.stroke(),o.strokeStyle="rgba(20,20,20,.8)",o.lineWidth=1*c,o.stroke();return}let q=z.getBoundingClientRect();if(!q.width)return;let Y=g+(q.left-B.left)*c,j=M+(q.top-B.top)*c,Q=q.width*c,H=q.height*c,pt=z.textContent.trim();if(!pt)return;let wt=/opacity\(([\d.]+)\)/.exec(z.style.filter||"");o.globalAlpha=(+J.opacity||1)*(wt?+wt[1]:1);let Ot=J.backgroundColor,yt=Ot&&!/rgba\(0, 0, 0, 0\)|transparent/.test(Ot),qt=Math.min(H/2,(parseFloat(J.borderTopLeftRadius)||0)*c);if(yt){o.fillStyle=Ot,o.beginPath(),o.roundRect?o.roundRect(Y,j,Q,H,qt):o.rect(Y,j,Q,H),o.fill();let jt=parseFloat(J.borderTopWidth)||0;jt&&(o.lineWidth=jt*c,o.strokeStyle=J.borderTopColor,o.stroke())}o.font=`${J.fontWeight} ${parseFloat(J.fontSize)*c}px ${J.fontFamily}`,o.textBaseline="middle",o.textAlign="center";let Ft=parseFloat(J.letterSpacing)||0;try{o.letterSpacing=Ft*c+"px"}catch{}yt||(o.strokeStyle="rgba(255,255,255,.95)",o.lineWidth=3.5*c,o.lineJoin="round",o.strokeText(pt,Y+Q/2,j+H/2+.5*c)),o.fillStyle=J.color,o.fillText(pt,Y+Q/2,j+H/2+.5*c);try{o.letterSpacing="0px"}catch{}o.textAlign="left",o.globalAlpha=1}),N&&Wt.style.display==="block"){let z=(Wt.querySelector(".tt")||{}).textContent||"",J=(Wt.querySelector(".tx")||{}).textContent||"",q=Math.min(620,b*.62)*c,Y=14*c;o.font=`bold ${17*c}px Helvetica,Arial,sans-serif`;let j=z?Co(o,z,q-Y*2):[];o.font=`${15*c}px Helvetica,Arial,sans-serif`;let Q=J?Co(o,J,q-Y*2):[],H=Y*2+j.length*22*c+Q.length*20*c+(j.length&&Q.length?6*c:0),pt=g+12*c,wt=M+14*c;o.fillStyle="rgba(255,255,255,.96)",o.fillRect(pt,wt,q,H),o.strokeStyle="#222",o.lineWidth=c,o.strokeRect(pt,wt,q,H),o.fillStyle="#111",o.textBaseline="top";let Ot=wt+Y;o.font=`bold ${17*c}px Helvetica,Arial,sans-serif`,j.forEach(yt=>{o.fillText(yt,pt+Y,Ot),Ot+=22*c}),j.length&&(Ot+=6*c),o.font=`${15*c}px Helvetica,Arial,sans-serif`,o.fillStyle="#333",Q.forEach(yt=>{o.fillText(yt,pt+Y,Ot),Ot+=20*c})}F||eh(o,c,g,M,b,T),o.restore()}function Ju(o,c,g){o.save(),o.font=`bold ${12*c}px Helvetica,Arial,sans-serif`;try{o.letterSpacing="0px"}catch{}let M=o.measureText("THE BEAR CANYON METHOD \xB7 BY OPERATIONAL COHERENCE").width+48*1.4*c;return o.restore(),M<=g*c-36*c}function eh(o,c,g,M,b,T){o.save();let N="THE BEAR CANYON METHOD \xB7 BY OPERATIONAL COHERENCE";o.font=`bold ${12*c}px Helvetica,Arial,sans-serif`;try{o.letterSpacing=1.4*c+"px"}catch{}let F=o.measureText(N).width;if(Ju(o,c,b))o.fillStyle="rgba(255,255,255,.78)",o.fillRect(g+b*c-F-26*c,M+8*c,F+16*c,22*c),o.fillStyle="#222",o.textBaseline="middle",o.fillText(N,g+b*c-F-18*c,M+19*c);else{let O=["THE BEAR CANYON METHOD","BY OPERATIONAL COHERENCE"],B=Math.max.apply(null,O.map(J=>o.measureText(J).width)),z=g+b*c/2;o.fillStyle="rgba(255,255,255,.78)",o.fillRect(z-B/2-8*c,M+8*c,B+16*c,38*c),o.fillStyle="#222",o.textBaseline="middle",o.textAlign="center",O.forEach((J,q)=>o.fillText(J,z+.7*c,M+(19+16*q)*c)),o.textAlign="left"}try{o.letterSpacing="0px"}catch{}if(!T){o.restore();return}o.globalAlpha=.09,o.translate(g+b*c/2,M+T*c/2),o.rotate(-.32),o.font=`bold ${Math.max(28,b/17)*c}px Helvetica,Arial,sans-serif`,o.textAlign="center",o.fillStyle="#fff",o.fillText("THE BEAR CANYON METHOD",0,0),o.restore()}function $u(o,c,g,M){o.fillStyle="#111";let b=15,T=M.toUpperCase();for(;b>9;b-=.5){o.font=`bold ${b*c}px Helvetica,Arial,sans-serif`;try{o.letterSpacing="0px"}catch{}if(o.measureText(T).width+T.length*1.6*c*b/15<=g-36*c)break}try{o.letterSpacing=1.6*c*b/15+"px"}catch{}o.textBaseline="middle",o.fillText(M.toUpperCase(),18*c,24*c);try{o.letterSpacing="0px"}catch{}o.strokeStyle="#222",o.lineWidth=c,o.beginPath(),o.moveTo(18*c,44*c),o.lineTo(g-18*c,44*c),o.stroke()}let Ku=o=>"bcm-"+th().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,48)+"-"+new Date().toISOString().slice(0,10)+"."+o;function ju(o,c){let g=document.createElement("a");g.href=URL.createObjectURL(o),g.download=c,document.body.appendChild(g),g.click(),setTimeout(()=>{URL.revokeObjectURL(g.href),g.remove()},4e3)}function Hp(){let o=D.getPixelRatio(),c=Math.max(2,o);D.setPixelRatio(c),Rn(),ye(),_d();let g=D.domElement,M=g.clientWidth,b=g.clientHeight,T=g.width/M,N=th(),F=document.createElement("canvas").getContext("2d"),O=Po(F,T,M*T,!1),B=52*T,z=document.createElement("canvas");z.width=Math.round(M*T),z.height=Math.round(b*T);let J=z.getContext("2d");J.fillStyle="#fff",J.fillRect(0,0,z.width,z.height),Zu(J,T,0,0,M,b,!0,!0);let q=0,Y=z.height;try{let qt=J.getImageData(0,0,z.width,z.height).data,Ft=z.width*4,jt=ge=>{for(let Ue=ge*Ft;Ue<ge*Ft+Ft;Ue+=4)if(qt[Ue]<238||qt[Ue+1]<238||qt[Ue+2]<238)return!0;return!1};for(;q<z.height&&!jt(q);)q++;for(;Y>q&&!jt(Y-1);)Y--;Y<=q&&(q=0,Y=z.height)}catch{}let j=Ju(F,T,M),Q=j?0:44*T,H=14*T;q=Math.max(0,q-H-(j?34*T:0)),Y=Math.min(z.height,Y+H);let pt=Y-q,wt=pt/T,Ot=document.createElement("canvas");Ot.width=Math.round(M*T),Ot.height=Math.round(B+Q+pt+O);let yt=Ot.getContext("2d");yt.fillStyle="#fff",yt.fillRect(0,0,Ot.width,Ot.height),$u(yt,T,Ot.width,N),yt.drawImage(z,0,q,z.width,pt,0,B+Q,z.width,pt),j?eh(yt,T,0,B,M,wt):(eh(yt,T,0,B-4*T,M,0),yt.save(),yt.globalAlpha=.09,yt.translate(M*T/2,B+Q+pt/2),yt.rotate(-.32),yt.font=`bold ${Math.max(28,M/17)*T}px Helvetica,Arial,sans-serif`,yt.textAlign="center",yt.fillStyle="#fff",yt.fillText("THE BEAR CANYON METHOD",0,0),yt.restore()),yt.save(),yt.translate(0,B+Q+pt),Po(yt,T,Ot.width,!0),yt.restore(),D.setPixelRatio(o),Rn(),Ne=!0;try{Ot.toBlob(qt=>{qt&&ju(qt,Ku("png"))},"image/png")}catch{alert("This picture could not be saved: the map imagery would not allow it.")}}var ya=null;function Gp(){if(ya)return;cn&&js(),sh();let o=!ci.classList.contains("shut");o&&Ni.onclick({stopPropagation(){}});let c=D.domElement,g=c.clientWidth,M=c.clientHeight,b=c.width/g,T=th(),N=document.createElement("canvas").getContext("2d"),F=Po(N,b,g*b,!1),O=52*b,B=document.createElement("canvas");B.width=Math.round(g*b)&-2,B.height=Math.round(O+M*b+F)&-2;let z=document.createElement("canvas");z.width=B.width,z.height=Math.ceil(F),Po(z.getContext("2d"),b,B.width,!0);let J=["video/mp4;codecs=avc1","video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"],q=J.find(H=>MediaRecorder.isTypeSupported(H))||"",Y=B.captureStream(30),j=new MediaRecorder(Y,q?{mimeType:q,videoBitsPerSecond:8e6}:void 0),Q=[];j.ondataavailable=H=>{H.data&&H.data.size&&Q.push(H.data)},j.onstop=()=>{let H=j.mimeType||q||"video/webm";ju(new Blob(Q,{type:H}),Ku(/mp4/.test(H)?"mp4":"webm"))},ya={cv:B,c:B.getContext("2d"),s:b,vw:g,h:M,TOP:O,bandCv:z,title:T,mr:j,legOpen:o,t0:performance.now()},d.classList.add("recording"),j.start(500)}function Vp(){let o=ya;if(!cn){ya=null,d.classList.remove("recording");try{o.mr.stop()}catch{}o.legOpen&&ci.classList.contains("shut")&&Ni.onclick({stopPropagation(){}});return}let c=D.domElement;if(c.clientWidth!==o.vw||c.clientHeight!==o.h)return;let g=o.c;g.fillStyle="#fff",g.fillRect(0,0,o.cv.width,o.cv.height),$u(g,o.s,o.cv.width,o.title),Zu(g,o.s,0,o.TOP,o.vw,o.h,!0),g.drawImage(o.bandCv,0,o.TOP+o.h*o.s)}let Io=-1e9;for(let o=0;o<le.length;o++)le[o]>Io&&(Io=le[o]);let nh=[];[-a/2-16,a/2].forEach(o=>[pe-30,Io+14].forEach(c=>[-l/2,l/2].forEach(g=>nh.push(new V(o,c,g)))));function yr(){let o=new V(0,(pe+Io)/2-6,8),c=new V(0,290,330).normalize(),g=440;for(let J=0;J<6;J++){et.position.copy(o).addScaledVector(c,g),et.lookAt(o),et.updateMatrixWorld();let q=0;nh.forEach(Y=>{let j=Y.clone().project(et);q=Math.max(q,Math.abs(j.x),Math.abs(j.y))}),g*=q/.99}et.position.copy(o).addScaledVector(c,g),et.lookAt(o),et.updateMatrixWorld();let M=1,b=-1,T=1,N=-1;nh.forEach(J=>{let q=J.clone().project(et);M=Math.min(M,q.y),b=Math.max(b,q.y),T=Math.min(T,q.x),N=Math.max(N,q.x)});let F=new V(0,1,0).applyQuaternion(et.quaternion),O=new V(1,0,0).applyQuaternion(et.quaternion),B=Math.tan(et.fov*Math.PI/360)*g,z=F.multiplyScalar((M+b)/2*B).add(O.multiplyScalar((T+N)/2*B*et.aspect));o.add(z),et.position.copy(o).addScaledVector(c,g),xt.target.copy(o),xt.update(),Ne=!0}let Wt=document.createElement("div");Wt.className="tourcap",Wt.setAttribute("aria-live","polite"),d.appendChild(Wt);let cn=null,Wp=new Ln({color:"#ffffff",transparent:!0,opacity:.95,depthTest:!1,depthWrite:!1}),Qu=new Ln({color:"#ffffff",transparent:!0,opacity:.3,depthTest:!1,depthWrite:!1}),_s=new ei,Xp=new ie(new hr(16,.9,8,72),Wp),qp=new ie(new hr(16,3.4,8,72),Qu);[Xp,qp].forEach(o=>{o.rotation.x=-Math.PI/2,o.renderOrder=999,_s.add(o)}),_s.visible=!1,tt.add(_s);function va(o){if(Zn.forEach(g=>g.el.classList.remove("tfoc")),!o||!o.at){_s.visible=!1,Ne=!0;return}_s.position.set(ft(o.at[0]),Kt(o.at[0],o.at[1])+2,Pt(o.at[1])),_s.visible=!0;let c={};(((o.title||"")+" "+(o.cap||o.text||"")).match(/\b[NP]\d+\b/g)||[]).forEach(g=>{c[g]=1}),Zn.forEach(g=>{/\bnl\b/.test(g.el.className)&&c[g.el.textContent.trim()]&&g.el.classList.add("tfoc")}),Ne=!0}function Yp(o){if(!_s.visible)return;let c=Math.sin(o/280);_s.scale.setScalar(1+.07*c),Qu.opacity=.26+.14*c}let td=o=>o<.5?2*o*o:1-Math.pow(-2*o+2,2)/2;function Zp(){let o=et.position.clone(),c=xt.target.clone();yr();let g=et.position.clone(),M=xt.target.clone();return et.position.copy(o),xt.target.copy(c),et.lookAt(c),[g,M]}function ed(o){let c=xs[o];if(o<_a||!c||c.grp==null||!t.actMean)return"";let g=xs[o-1];return(o===_a||!g||g.grp!==c.grp)&&t.actMean[c.grp]||""}function Jp(o){let c=xs[o],g=t.groups||[];Wt.innerHTML='<div class="ta"></div><div class="tm"></div><div class="tt"></div><div class="tx"></div><div class="tp"><i></i></div>';let M=ed(o);Wt.querySelector(".tm").textContent=M,Wt.querySelector(".tm").style.display=M?"":"none",Wt.querySelector(".ta").textContent=c.act||g[c.grp]||"",Wt.querySelector(".tt").textContent=(o<_a?"":o-_a+1+" \xB7 ")+(c.title||""),Wt.querySelector(".tx").textContent=String(c.cap||c.text||"").replace(/\s*\(\s*(?:after\s+)?Vigneaux,?\s*2026\s*\)/g,"").replace(/\s+in Vigneaux \(2026\)/g,"")}let ih=!1;function js(){cn&&(cn=null,va(null),d.classList.remove("touring"),xt.enabled=!0,Wt.style.display="none",An.textContent="Play the tour",An.dataset.st="play",An.title="",xr.style.display=$s.style.display=Ks.style.display="none",ih&&(ih=!1,d.classList.contains("fs")&&Wn.onclick()),Gt.forEach(o=>o.el.classList.remove("on")),t.onHL&&t.onHL(null),$i=!1,yr(),Ne=!0)}function nd(){let o=cn;!o||o.paused!=null||(o.paused=(performance.now()-o.start)/1e3,xt.enabled=!0,An.textContent="Play",An.dataset.st="play",Ne=!0)}function $p(){let o=cn;if(!o||o.paused==null)return;let c=o.legs[0];for(let g of o.legs)o.paused>=g.t0&&(c=g);c.a=[et.position.clone(),xt.target.clone()],o.start=performance.now()-c.t0*1e3,o.paused=null,xt.enabled=!1,An.textContent="Pause",An.dataset.st="pause",Tt=null,se(),Ne=!0}function sh(){if(cn)return cn.paused!=null?$p():nd();!t.card&&!d.classList.contains("fs")&&(ih=!0,Wn.onclick());let[o,c]=Zp(),g=o.distanceTo(c),M=xs.length,b=+window.gsmTourSlow||1,T=1.2*b,N=[],F=(z,J)=>(Math.max(2.4,Math.min(6,((z.title||"")+" "+(z.cap||z.text||"")).split(/\s+/).length/3.3))+Math.min(5,ed(J).split(/\s+/).filter(Boolean).length/3.6))*b,O=[et.position.clone(),xt.target.clone()];xs.forEach((z,J)=>{if(!z.at){N.push({i:J,a:O,b:[o.clone(),c.clone()],fly:T,hold:F(z,J)}),O=[o.clone(),c.clone()];return}let q=new V(ft(z.at[0]),Kt(z.at[0],z.at[1]),Pt(z.at[1])),Y=-.55+1.1*(M>1?J/(M-1):.5),j=.74,Q=Math.max(xt.minDistance+10,g*.55),H=q.clone().add(new V(Math.sin(j)*Math.sin(Y),Math.cos(j),Math.sin(j)*Math.cos(Y)).multiplyScalar(Q)),pt=q.clone().add(new V(0,Q*.08,0));N.push({i:J,a:O,b:[H,pt],fly:T,hold:F(z,J)}),O=[H,pt]}),N.push({i:-1,a:O,b:[o,c],fly:1.4*b,hold:0});let B=0;N.forEach(z=>{z.t0=B,B+=z.fly+z.hold}),d.classList.add("touring"),cn={legs:N,start:performance.now(),total:B,cur:-2,paused:null},xt.enabled=!1,Wt.style.display="block",An.textContent="Pause",An.dataset.st="pause",An.title="Escape also ends the tour",xr.style.display=$s.style.display=Ks.style.display="inline-block",Tt=null,se(),Ne=!0}function id(o){let c=cn;if(!c)return;let g=c.legs.findIndex(T=>T.i===c.cur);g<0&&(g=0);let M=Math.max(0,Math.min(c.legs.length-1,g+o));if(M===c.legs.length-1&&o>0&&g===c.legs.length-2){js();return}let b=c.legs[M];b.a=[et.position.clone(),xt.target.clone()],c.start=performance.now()-b.t0*1e3,c.paused=null,c.cur=-2,xt.enabled=!1,An.textContent="Pause",An.dataset.st="pause",Tt=null,se(),Ne=!0}$s.onclick=o=>{o.stopPropagation(),id(-1)},Ks.onclick=o=>{o.stopPropagation(),id(1)};function Kp(o){let c=cn;if(c.paused!=null){xt.update();return}let g=(o-c.start)/1e3;if(g>=c.total){js();return}let M=c.legs[0];for(let N of c.legs)g>=N.t0&&(M=N);if(Yp(o),M.i!==c.cur)if(c.cur=M.i,va(M.i>=0?xs[M.i]:null),M.i>=0){Jp(M.i);let N=M.i-_a;Gt.forEach((F,O)=>F.el.classList.toggle("on",O===N)),t.onHL&&t.onHL(N>=0?N:null)}else Wt.style.display="none",Gt.forEach(N=>N.el.classList.remove("on")),t.onHL&&t.onHL(null);let b=td(Math.min(1,(g-M.t0)/M.fly));et.position.lerpVectors(M.a[0],M.b[0],b),xt.target.lerpVectors(M.a[1],M.b[1],b),et.lookAt(xt.target);let T=Wt.querySelector(".tp i");T&&(T.style.width=(100*g/c.total).toFixed(1)+"%"),Ne=!0}var Qe=null;let Si=new ei;tt.add(Si);let Ma=new Ge({color:"#f2b400",roughness:.4,emissive:"#5a3c00",emissiveIntensity:.35}),Sa=new Ln({color:"#111111"});zt(Ma,9),zt(Sa,8);let rh=new Ln({color:"#f2b400",transparent:!0,opacity:.5,depthTest:!1,depthWrite:!1,side:kn}),sd=(o,c,g)=>{if(c===0)return"START";if(c===g-1)return"GOAL";let M=null,b=4.5;return t.notes.forEach(T=>{let N=Math.hypot(T.x-o[0],T.y-o[1]);N<b&&(b=N,M=T)}),M?{k:(t.np||"N")+M.k,n:M}:{k:"a turn",n:null}};function rd(o){let c=Re[o];if(!c||!c.stops||c.stops.length<3)return null;let g=c.rp,M=[],b=[],T=0,N={};c.stops.forEach((B,z)=>{if(z&&Math.hypot(B[0]-c.stops[z-1][0],B[1]-c.stops[z-1][1])<3&&z<c.stops.length-1){(N[M.length-1]=N[M.length-1]||[]).push(B);return}let J=-1,q=1e9;for(let Y=T;Y<g.length;Y++){let j=Math.hypot(g[Y][0]-B[0],g[Y][1]-B[1]);if(j<4.5){J=Y;break}j<q&&(q=j,J=Y)}z===c.stops.length-1&&(J=g.length-1),z===0&&(J=0),T=J,M.push(B),b.push(J)});let F=M.map((B,z)=>{let J=sd(B,z,M.length);if(typeof J=="string"||!N[z])return J;let q=[J.k];return N[z].forEach(Y=>{let j=sd(Y,1,3);typeof j!="string"&&j.n&&q.indexOf(j.k)<0&&q.push(j.k)}),{k:q.join(" + "),n:J.n,all:q}}),O=M.length-2;if(O>9){let B=Math.min(7,Math.max(3,Math.round(O/7))),z=wt=>typeof F[wt]=="string"||!F[wt].n?null:F[wt].n.e,J=[];for(let wt=1;wt<O;wt++)J.push({at:wt,s:Math.hypot(M[wt+1][0]-M[wt][0],M[wt+1][1]-M[wt][1])+(z(wt)!==z(wt+1)?14:0)});let q=J.sort((wt,Ot)=>Ot.s-wt.s).slice(0,B-1).map(wt=>wt.at).sort((wt,Ot)=>wt-Ot),Y=[],j=1;q.concat([O]).forEach(wt=>{let Ot=[];for(let yt=j;yt<=wt;yt++)Ot.push(yt);Ot.length&&Y.push(Ot),j=wt+1});let Q=[M[0]],H=[0],pt=[F[0]];return Y.forEach((wt,Ot)=>{let yt=wt.reduce((Ae,$t)=>Ae+M[$t][0],0)/wt.length,qt=wt.reduce((Ae,$t)=>Ae+M[$t][1],0)/wt.length,Ft=[],jt={},ge=null,Ue=1e9;wt.forEach(Ae=>{let $t=F[Ae];if(typeof $t=="string"||!$t.n)return;($t.all||[$t.k]).forEach(qe=>{Ft.indexOf(qe)<0&&Ft.push(qe)}),$t.n.e!=null&&(jt[$t.n.e]=(jt[$t.n.e]||0)+($t.all?$t.all.length:1));let ze=Math.hypot($t.n.x-yt,$t.n.y-qt);ze<Ue&&(Ue=ze,ge=$t.n)}),Q.push([yt,qt]),H.push(b[wt[wt.length-1]]),pt.push({k:"Cluster "+(Ot+1),n:ge,cl:{i:Ot+1,ids:Ft,E:jt,pts:wt.map(Ae=>M[Ae]),cx:yt,cy:qt}})}),Q.push(M[M.length-1]),H.push(b[b.length-1]),pt.push(F[F.length-1]),{k:o,w:c,st:Q,idx:H,names:pt,ncl:Y.length,nstops:O}}return{k:o,w:c,st:M,idx:b,names:F}}let ys=new ei;tt.add(ys);let vr=[];function jp(o){for(;ys.children.length;)ys.children.pop().geometry.dispose();vr.forEach(c=>{c.hid=!0,c.el.style.display="none"}),vr=[],o.names.forEach(c=>{if(typeof c=="string"||!c.cl)return;let g=c.cl,M=Object.keys(g.E).sort((Y,j)=>g.E[j]-g.E[Y])[0],b=M!=null?`rgb(${t.emo[M][1].join(",")})`:"#555",T=Math.max(7,Math.min(60,Math.max(...g.pts.map(Y=>Math.abs(Y[0]-g.cx)))+6)),N=Math.max(7,Math.min(45,Math.max(...g.pts.map(Y=>Math.abs(Y[1]-g.cy)))+6)),F=[];for(let Y=0;Y<72;Y++){let j=Y/72*Math.PI*2,Q=Math.max(1,Math.min(a-1,g.cx+Math.cos(j)*T)),H=Math.max(1,Math.min(l-1,g.cy+Math.sin(j)*N));F.push(new V(ft(Q),Kt(Q,H),Pt(H)))}let O=new ri(F,!0),B=zt(new Ge({color:new _e(b),roughness:.8,opacity:1}),10),z=zt(new Ge({color:16777215,roughness:.9,opacity:.9}),9),J=Math.max(14,Math.round(O.getLength()/7));for(let Y=0;Y<J;Y++){let j=Y/J,Q=(Y+.55)/J,H=new ie(We(O,3.6,3.4,12,j,Q),z);H.renderOrder=23,H.userData.cl=g.i,ys.add(H);let pt=new ie(We(O,2.2,3.6,12,j,Q),B);pt.renderOrder=24,pt.userData.cl=g.i,ys.add(pt)}let q=Mn(String(g.i),"wl",g.cx,Math.max(2,g.cy-N),4,7,-13,-13);q.el.style.background=b,q.el.style.color="#fff",q.el.style.borderColor="#fff",q.cl=g.i,vr.push(q)})}function ad(o){ys.children.forEach(c=>{let g=c.userData.cl===o;c.material=c.material,c.visible=!0,c.material.opacity=g?1:.35}),vr.forEach(c=>{c.el.style.opacity=c.cl===o?"1":"0.45"})}let Lo=(o,c,g)=>{let M=o.filter((T,N)=>N%2===0||N===o.length-1).map(T=>new V(ft(T[0]),Kt(T[0],T[1])+2+c*.4,Pt(T[1])));if(M.length<2)return null;M.length===2&&M.splice(1,0,M[0].clone().lerp(M[1],.5));let b=new ri(M);return{c:b,g:We(b,g*2.4,g>2.5?1.6:g>1.5?1.8:1.6)}};function ah(){for(;Si.children.length;){let o=Si.children.pop();o.geometry.dispose(),o.material!==Ma&&o.material!==Sa&&o.material!==rh&&o.material.dispose()}}let od=0;function ld(o){let c=window.gsmNav;if(!c)return;let g=od;od=o,!(c.busy()||o===g)&&(!g&&o?c.push("walk",()=>Ji(),{h:i}):o?o>g?c.push("walkstep",()=>vs(g-1),{h:i,f:g}):c.dropWhile(M=>M.k==="walkstep"&&M.x&&M.x.h===i&&M.x.f>=o):c.dropLast(M=>M.k==="walk"&&M.x&&M.x.h===i))}let Qp=o=>{let c=String(o).slice((t.np||"N").length);return t.notes.find(g=>String(g.k)===c)||null};function oh(o,c){let g=o.names[c],M=o.st.length-1,b={i:c,n:M,k:o.k,goal:c===M,x:o.st[c]?o.st[c][0]:null,y:o.st[c]?o.st[c][1]:null,name:typeof g=="string"?g:g.k,ks:[],E:{},cl:!1};if(typeof g!="string"){let T=g.cl?g.cl.ids:g.n?g.all||[g.k]:[];b.cl=!!g.cl,b.nt=[],T.forEach(N=>{let F=Qp(N);F&&(b.ks.push(+F.k),b.nt.push({id:(t.np||"N")+F.k,t:String(F.t||""),e:F.e,emo:F.e!=null&&t.emo[F.e]?t.emo[F.e][0].toLowerCase():null,rgb:F.e!=null&&t.emo[F.e]?"rgb("+t.emo[F.e][1].join(",")+")":null}),F.e!=null&&(b.E[F.e]=(b.E[F.e]||0)+1))})}return b}let Qs=document.createElement("div");Qs.className="wnp",d.appendChild(Qs);let lh=o=>String(o??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");function tm(o){Qs.innerHTML='<div class="wnph">THE NOTES HERE</div>'+o.ks.map(c=>{let g=t.notes.find(M=>String(M.k)===String(c));return g?'<div class="wnr"><b>'+lh((t.np||"N")+g.k)+"</b>"+(g.e!=null?' <span class="wne" style="background:rgb('+t.emo[g.e][1].join(",")+')"></span>'+t.emo[g.e][0].toLowerCase():"")+" \xB7 "+lh(String(g.t||"").replace(/\s+/g," "))+"</div>":""}).join("")}function cd(o,c,g,M){let b=Wt.querySelector(".wk"),T=o.names,N=F=>typeof F=="string"?F:F.k;if(T.forEach((F,O)=>{if(O){let z=document.createElement("i");z.textContent="\u203A",b.appendChild(z)}let B=document.createElement("span");B.textContent=N(F),B.className=g?"dn":O===c?"at":O===c-1?"fr":O<c?"dn":"",B.title=O?"Go to stop "+O:"The start",B.onclick=z=>{z.stopPropagation(),vs(O)},b.appendChild(B)}),t.onAhead){let F=document.createElement("i");F.textContent="\u203A",b.appendChild(F);let O=document.createElement("span");O.textContent="LOOKING AHEAD",O.className=g?M&&M.names&&M.names.length>1?"dn":"at":"",O.title="What the landscape may be disposed to do, if this pathway is followed to the end",O.onclick=B=>{B.stopPropagation(),Mr(0)},b.appendChild(O),g&&M&&M.names&&M.names.length>1&&M.names.forEach((B,z)=>{let J=document.createElement("i");J.textContent="\u203A",b.appendChild(J);let q=document.createElement("span");q.textContent=B,q.className=z===M.step?"at":z<M.step?"dn":"",q.onclick=Y=>{Y.stopPropagation(),Mr(z)},b.appendChild(q)})}}function vs(o){let c=Qe;if(!c)return;let g=c.st.length;o=Math.max(0,Math.min(g-1,o)),c.i=o,c.ah=null,ld(o+1),ah();let M=c.w.ri,b=c.idx[Math.max(0,o-1)],T=c.idx[o];if(o&&b>0){let q=Lo(c.w.rp.slice(0,b+1),M,.9);q&&Si.add(new ie(q.g,zt(new Ge({color:c.k==="B"?"#666666":Ze[c.k]||"#111",roughness:.8}),7)))}let N=o?Lo(c.w.rp.slice(b,Math.max(b+2,T+1)),M,2.1):null;if(N){Si.add(new ie(N.g,Ma)),Si.add(new ie(N.g.clone(),rh));let q=Lo(c.w.rp.slice(b,Math.max(b+2,T+1)),M,3.6);q&&Si.add(new ie(q.g,Sa));let Y=N.c.getLength(),j=Math.max(0,1-13/Y);Si.add(new ie(We(N.c,11,1.9,16,j,1,!0),Ma)),Si.add(new ie(We(N.c,14.5,1.8,16,Math.max(0,j-1.5/Y),1,!0),Sa))}Si.children.forEach(q=>{q.renderOrder=q.material===Ma?22:q.material===Sa?21:q.material===rh?19:20});let F=c.names,O=F[o],B=F[Math.max(0,o-1)];va({at:c.st[o],title:(o?[B,O]:[O]).map(q=>typeof q=="string"?"":q.k).join(" ")}),c.ncl&&ad(O&&O.cl?O.cl.i:-1);let z=oh(c,o),J=null;if(t.onStop)try{J=t.onStop(z)}catch{J=null}else if(t.onWalk)try{t.onWalk(o,g-1)}catch{}hd(c,o,z,J),Wt.scrollTop=0,Ms.disabled=o<=0,Ss.textContent=o>=g-1?t.onAhead?"Look ahead \u203A":"Done":"Next \u203A",fd(o),hh(),Ne=!0}function hd(o,c,g,M){let b=o.st.length,T=o.names[c];if(pd(!1),cd(o,c,!1),Wt.querySelector(".ta").textContent="PATHWAY "+o.k+(c?" \xB7 STOP "+c+" OF "+(b-1)+" \xB7 "+(g.goal?"THE GOAL":String(g.name).toUpperCase()):" \xB7 START \xB7 THE LANDSCAPE AS IT IS NOW"),M)Wt.querySelector(".tx").innerHTML=M.story||"",Wt.querySelector(".wbk").innerHTML=(M.blocks||[]).map(N=>'<div class="wb1"><span class="wbl">'+lh(N.lab)+"</span> "+N.html+"</div>").join("");else{let N=typeof T=="string"?null:T.n;Wt.querySelector(".tx").textContent=T==="GOAL"?t.goalText||"The goal.":N?String(N.t||"").slice(0,220):""}Qs.classList.remove("on"),bs.classList.toggle("off",!g.ks.length||!!(M&&M.said)),bs.textContent="The notes here",tm(g)}function Mr(o){let c=Qe;if(!c||!t.onAhead)return;let g=null;try{g=t.onAhead(o)}catch{g=null}if(!g){Ji();return}c.ah=g,ah(),va(null),c.ncl&&ad(-1);let M=Lo(c.w.rp,c.w.ri,1.2);if(M){let b=new ie(M.g,zt(new Ge({color:c.k==="B"?"#666666":Ze[c.k]||"#111",roughness:.8}),7));b.renderOrder=20,Si.add(b)}ud(c,g),Wt.scrollTop=0,Ms.disabled=!1,Ss.textContent=g.max&&g.step<g.max?"Next \u203A":"Done",fd(c.st.length+(g.step||0)),hh(),Ne=!0}function ud(o,c){pd(!0),cd(o,-1,!0,c),Wt.querySelector(".ta").textContent="PATHWAY "+o.k+" \xB7 LOOKING AHEAD, IF THIS PATHWAY IS FOLLOWED TO THE END"+(c.label?" \xB7 "+c.label:c.max?" \xB7 STEP "+c.step+" OF "+c.max:""),Wt.querySelector(".tx").innerHTML=c.story||"",Wt.querySelector(".wbk").innerHTML=c.side||"",Qs.classList.remove("on"),bs.classList.add("off")}function em(o){if(!t.card)return;Wt.style.removeProperty("height"),Wt.style.removeProperty("overflow-y");let c=0,g=()=>{c=Math.max(c,Wt.offsetHeight)};for(let b=0;b<o.st.length;b++){let T=oh(o,b),N=null;if(t.onStop)try{N=t.onStop(T)}catch{N=null}hd(o,b,T,N),g()}for(let b=0;b<(o.na||0);b++){let T=null;try{T=t.onAhead(b,"text")}catch{T=null}T&&(ud(o,T),g())}let M=Math.max(160,Math.round(window.innerHeight*.45));c=Math.min(M,c||M),o.capH=c,Wt.style.setProperty("height",c+"px","important"),Wt.style.setProperty("overflow-y","auto","important")}function nm(){Wt.style.removeProperty("height"),Wt.style.removeProperty("overflow-y")}let ch=new V;function hh(){let o=Qe;if(!o)return;if(d.classList.contains("capdock")){Wt.style.top="",(d.classList.contains("fs")||d.classList.contains("cfs"))&&Math.abs(Wt.offsetHeight+16-(d._capH||0))>2&&Rn();return}let c=D.domElement.clientWidth,g=D.domElement.clientHeight,M=parseFloat(D.domElement.style.marginLeft)||0,b=o.idx[Math.max(0,o.i-1)],T=o.idx[o.i],N=[];for(let H=b;H<=T;H+=Math.max(1,Math.floor((T-b)/12)))N.push(o.w.rp[H]);N.push(o.w.rp[T]);let F=N.map(H=>(ch.set(ft(H[0]),Kt(H[0],H[1])+2,Pt(H[1])).project(et),[M+(ch.x*.5+.5)*c,(-ch.y*.5+.5)*g])),O=Wt.offsetWidth,B=Wt.offsetHeight,z=d.clientWidth,J=d.clientHeight,q=18,Y=[[M+12,44],[M+12,J-B-12],[z-O-12,J-B-12],[z-O-12,44]],j=Y[0],Q=1e9;Y.forEach(([H,pt])=>{let wt=F.filter(([Ot,yt])=>Ot>H-q&&Ot<H+O+q&&yt>pt-q&&yt<pt+B+q).length;wt<Q&&(Q=wt,j=[H,pt])}),Wt.style.left=Math.max(M+4,j[0])+"px",Wt.style.right="auto",Wt.style.top=Math.max(4,j[1])+"px"}let Sr=null;function im(){!t.card||Sr||(Sr={fs:!d.classList.contains("fs"),leg:!ci.classList.contains("shut"),z:xt.enableZoom,p:xt.enablePan},Sr.fs&&(jc(),d.classList.add("fs"),document.documentElement.style.overflow="hidden"),d.classList.add("console"),ci.classList.add("shut"),Ni.textContent="Legend",xt.enableZoom=!1,xt.enablePan=!1,$i=!1,Rn())}function sm(){if(!Sr)return;let o=Sr;Sr=null,d.classList.remove("console"),xt.enableZoom=o.z,xt.enablePan=o.p,Qs.classList.remove("on"),o.leg&&(ci.classList.remove("shut"),Ni.textContent="Hide legend"),o.fs&&(d.classList.remove("fs"),document.documentElement.style.overflow="",Wn.textContent="Full screen"),$i=!1,Rn()}function dd(o){cn&&js(),o=o||gs||"A";let c=rd(o);if(!c)return;if(t.onWalkStart)try{t.onWalkStart(o,c.names.map((b,T)=>T?oh(c,T):null))}catch{}let g=rd(o)||c;Qe=g,d.classList.add("walking"),Tt=null,se(),im(),Object.keys(Re).forEach(b=>{let T=Re[b];T.mat.opacity=b===g.k?.22:.06,T.edge&&(T.edge.material.opacity=b===g.k?.15:.05),T.shell&&(T.shell.opacity=.05),(T.nums||[]).forEach(N=>{N.hid=!0}),T.badges.forEach(N=>{N.el.style.opacity=.2})}),g.ncl&&jp(g);let M=0;if(t.onAhead)try{let b=t.onAhead(0,!0);M=b?b.names&&b.names.length?b.names.length:1:0}catch{M=0}g.na=M,tn.min=0,tn.max=String(g.st.length-1+M),em(g),Rn(),vs(0)}xt.addEventListener("end",()=>{Qe&&hh()});function Ji(){if(Qe){for(No(!1),Qe=null,ld(0),ah();ys.children.length;)ys.children.pop().geometry.dispose();if(vr.forEach(o=>{o.hid=!0,o.el.style.display="none"}),vr=[],va(null),d.classList.remove("walking"),Wt.style.display="none",nm(),Wt.innerHTML="",Wt.style.top="",Wt.style.right="",$c(),fh(),t.onWalk)try{t.onWalk(null)}catch{}sm(),Ne=!0}}let ba=document.createElement("div");ba.className="walkbar";let Ea=document.createElement("button"),Ms=document.createElement("button"),Ss=document.createElement("button"),br=document.createElement("button"),bs=document.createElement("button");Ea.className="bt wpl",Ms.className="bt",br.className="bt wend",Ss.className="bt wnx",bs.className="bt wnts",Ms.textContent="\u2039 Back",Ss.textContent="Next \u203A",br.textContent="\u2715",br.title="End the walk (Esc)",br.setAttribute("aria-label","End the walk"),bs.textContent="The notes here",[Ms,Ss,br,bs].forEach(o=>{o.type="button",ba.appendChild(o)}),Ea.type="button";let tn=document.createElement("input");tn.type="range",tn.className="wsld",tn.step="1",tn.min="0",tn.max="2",tn.value="0",tn.setAttribute("aria-label","Move along the pathway"),ba.insertBefore(tn,Ms);let uh=0,dh=!1;function fd(o){dh=!0,tn.value=String(o);let c=(o-+tn.min)/Math.max(1,+tn.max-+tn.min);tn.style.setProperty("--p",(100*c).toFixed(1)+"%"),dh=!1}function rm(){uh=0;let o=Qe;if(!o)return;let c=+tn.value,g=o.st.length;if(c<=g-1)(o.ah||o.i!==c)&&vs(c);else{let M=c-g;(!o.ah||o.ah.step!==M)&&Mr(M)}}tn.addEventListener("input",o=>{o.stopPropagation(),!dh&&(tn.style.setProperty("--p",(100*(+tn.value-+tn.min)/Math.max(1,+tn.max-+tn.min)).toFixed(1)+"%"),uh||(uh=requestAnimationFrame(rm)))}),["pointerdown","click","keydown"].forEach(o=>tn.addEventListener(o,c=>c.stopPropagation()));function pd(o){(ba.parentNode!==Wt||!Wt.querySelector(":scope > .wrow"))&&(Wt.innerHTML='<div class="wk"></div><div class="ta"></div><div class="wrow"><div class="tx"></div><div class="wbk"></div></div>',Wt.appendChild(ba)),Wt.querySelector(".wk").innerHTML="",Wt.querySelector(".ta").textContent="",Wt.querySelector(".tx").innerHTML="",Wt.querySelector(".wbk").innerHTML="",Wt.querySelectorAll(".tx, .wbk").forEach(c=>c.classList.toggle("wah",o))}let Es=!1,wa=null,tr=document.createElement("div");tr.className="wplb",tr.innerHTML="<i></i>";function md(o){let c=tr.firstChild;if(c.style.transition="none",c.style.width="0%",!o){tr.style.display="none";return}tr.parentNode!==Wt&&Wt.appendChild(tr),tr.style.display="block",c.offsetWidth,c.style.transition="width "+o+"ms linear",c.style.width="100%"}function No(o){Es=!!o,clearTimeout(wa),wa=null,md(0),Ea.textContent=Es?"\u275A\u275A Pause":"\u25B6 Play",Ea.title=Es?"Pause the walk":"Play the walk on its own",d.classList.toggle("wplaying",Es)}function am(){if(clearTimeout(wa),wa=null,!Es||!Qe)return;let o=Qe;if(o.ah&&!(o.ah.max&&o.ah.step<o.ah.max)){No(!1);return}let c=Wt.querySelector(".tx"),g=c?c.textContent.length:300,M=Math.min(14e3,5e3+g*12);md(M),wa=setTimeout(()=>{Es&&Qe===o&&Ss.onclick({stopPropagation(){}})},M)}Ea.onclick=o=>{o.stopPropagation(),Qe&&(No(!Es),Es&&am())},No(!1),Ms.onclick=o=>{o.stopPropagation();let c=Qe;c&&(c.ah?c.ah.max&&c.ah.step>c.ah.min?Mr(c.ah.step-1):vs(c.st.length-1):vs(c.i-1))},Ss.onclick=o=>{o.stopPropagation();let c=Qe;c&&(c.ah?c.ah.max&&c.ah.step<c.ah.max?Mr(c.ah.step+1):Ji():c.i>=c.st.length-1?t.onAhead?Mr(0):Ji():vs(c.i+1))},br.onclick=o=>{o.stopPropagation(),Ji()},bs.onclick=o=>{o.stopPropagation();let c=Qs.classList.toggle("on");bs.textContent=c?"Hide the notes":"The notes here"};let Ta=document.createElement("div");Ta.className="wad",Ta.innerHTML='<span class="wadt">See the dynamics of change in action</span>',d.appendChild(Ta);let er=document.createElement("button");er.type="button",er.className="bt wgo",er.style.position="static",er.textContent="Walk through it and look ahead",Ta.appendChild(er);function fh(){let o=gs||"A",c=Re[o]&&Re[o].stops&&Re[o].stops.length>=3;Ta.style.display=t.card&&c?"":"none",er.title="Pathway "+o+", stop by stop, then what the landscape may be disposed to do if it is followed to the end"}er.onclick=o=>{o.stopPropagation(),Qe?Ji():dd()},document.addEventListener("keydown",o=>{!Qe||!i.isConnected||o.target!==tn&&(o.key==="ArrowRight"?(o.preventDefault(),Ss.onclick(o)):o.key==="ArrowLeft"?(o.preventDefault(),Ms.onclick(o)):o.key==="Escape"&&Ji())}),fh(),An.onclick=o=>{o.stopPropagation(),sh()},xr.onclick=o=>{o.stopPropagation(),js()},d.addEventListener("pointerdown",o=>{cn&&!(o.target.closest&&o.target.closest(".bt,.grfs"))&&nd()}),Ro.onclick=()=>{cn&&js(),$i=!1,yr()},Wn.onclick=()=>{let o=!d.classList.contains("fs");o&&jc(),$i=!1,d.classList.toggle("fs",o),t.onFs&&t.onFs(o,d),Wn.textContent=o?"Close full screen":"Full screen",document.documentElement.style.overflow=o?"hidden":"",Rn()};let gd=o=>{if(o.key!=="Escape")return;cn?js():d.classList.contains("fs")&&Wn.onclick();let c=d.classList.contains("fs");Wn.textContent==="Close full screen"!==c&&(Wn.textContent=c?"Close full screen":"Full screen",c||(document.documentElement.style.overflow=""),$i=!1,Rn())};document.addEventListener("keydown",gd);let Ne=!0,Er=!0,xd=0,ph=!1;function Rn(){let o=d.classList.contains("fs"),c=o?window.innerWidth:d.clientWidth;if(!c)return;let g=t.card&&i.closest(".gtfs-on"),M=(o||g)&&d.classList.contains("capdock"),b=o?window.innerHeight:Math.round(g?Math.max(M?520:420,window.innerHeight*(M?1:.78)-(M?72:0)):Math.max(c<480&&!t.card?240:300,Math.min(t.card?520:620,c*(t.card?.62:.56))));d.classList.toggle("cfs",!!g),g&&jc(),R.style.display=x.style.display=g?"none":"";let T=(o||g)&&!ci.classList.contains("shut")?Math.min(340,Math.round(c*.86)):0,N=Math.max(200,c-T);typeof Wt<"u"&&(Wt.style.right=M?"12px":Wt.style.right);let F=M&&typeof Wt<"u"?Wt.offsetHeight+16:0,O=Math.max(240,b-F-(F&&D.domElement.offsetTop||0));d._capH=F,d.style.height=o?"":b+"px",D.setSize(N,O),D.domElement.style.marginLeft=T+"px",y.style.left=T+"px",w.style.left=T+6+"px",typeof Wt<"u"&&(Wt.style.left=T+12+"px"),typeof Di<"u"&&(Di.style.left=T+N/2+"px",Di.style.bottom=F?F+14+"px":"");let B=d.querySelector(".fslay");B&&(B.style.left=T+12+"px",B.style.maxWidth=Math.max(220,N*.62)+"px"),et.aspect=N/O,et.fov=30,et.updateProjectionMatrix(),xd=c,typeof yr=="function"&&!$i&&yr(),Ne=!0}let Do=window.ResizeObserver?new ResizeObserver(Rn):null;Do&&Do.observe(d),window.addEventListener("resize",Rn);let $i=!1;xt.addEventListener("start",()=>{$i=!0}),xt.addEventListener("change",()=>{Ne=!0,Tt||(bt.style.display="none")});let Uo=new V,Ui=new V,mh=new V;function _d(){let o=D.domElement.clientWidth,c=D.domElement.clientHeight,g=[],M=[],b=new V(0,1,0).applyQuaternion(et.quaternion);Zn.forEach(B=>{if(!B.head||B.hid||B.off||(Ui.copy(B.head).project(et),Ui.z>1))return;mh.copy(B.head).addScaledVector(b,2.8).project(et);let z=1.5*Math.max(3,Math.hypot((mh.x-Ui.x)*.5*o,(mh.y-Ui.y)*.5*c));M.push({o:B,x:(Ui.x*.5+.5)*o,y:(-Ui.y*.5+.5)*c,r:z})});let T=[];Nt.forEach(B=>{Ui.copy(B).project(et),Ui.z<=1&&T.push([(Ui.x*.5+.5)*o,(-Ui.y*.5+.5)*c])});let N=(B,z,J,q,Y)=>{if(B.el.textContent==="GOAL")return 0;let j=0;for(let Q of T)Q[0]>z-3&&Q[0]<z+q+3&&Q[1]>J-3&&Q[1]<J+Y+3&&(j+=30);return j},F=(B,z,J,q)=>{let Y=0;for(let j of g)B<j[0]+j[2]&&B+J>j[0]&&z<j[1]+j[3]&&z+q>j[1]&&(Y+=Math.min(B+J,j[0]+j[2])-Math.max(B,j[0])+1);return Y},O=(B,z,J,q,Y)=>{let j=0;if(!B.isN)return 0;for(let Q of M){if(Q.o===B)continue;let H=Math.max(z,Math.min(Q.x,z+q)),pt=Math.max(J,Math.min(Q.y,J+Y));(H-Q.x)**2+(pt-Q.y)**2<(Q.r+1)**2&&(j+=40+Q.r)}return j};Zn.map(B=>(Uo.copy(B.v).project(et),B.sx=(Uo.x*.5+.5)*o,B.sy=(-Uo.y*.5+.5)*c,{o:B,x:B.sx+(B.rt&&o<560?-(B.el.offsetWidth||0)-6:B.ax)-(B.cen?(B.el.offsetWidth||0)/2:0),y:B.sy+B.ay,off:Uo.z>1})).sort((B,z)=>z.o.pri-B.o.pri||B.o.sy-z.o.sy).forEach(B=>{let z=B.o,J=/\bside\b/.test(z.el.className);if(z.hid||B.off||!J&&(B.x<-24||B.x>o+24||B.y<-24||B.y>c+24)){z.el.style.display="none",z.ld&&(z.ld.style.display="none");return}z.el.style.display="";let q=z.el.offsetWidth||30,Y=z.el.offsetHeight||16,j=B.x,Q=B.y;if(!/\bside\b/.test(z.el.className)&&(F(j,Q,q,Y)||O(z,j,Q,q,Y)||N(z,j,Q,q,Y))){let yt=z.sx,qt=z.sy,Ft=4,jt=[];[0,1,2,3].forEach(Ae=>{let $t=Ae*(Y+2);jt.push([B.x,B.y-$t-0],[yt+Ft+$t,qt-Y/2],[yt-Ft-q-$t,qt-Y/2],[yt-q/2,qt-Ft-Y-$t],[yt-q/2,qt+Ft+$t],[yt+Ft+$t*.7,qt-Ft-Y-$t*.7],[yt-Ft-q-$t*.7,qt-Ft-Y-$t*.7],[yt+Ft+$t*.7,qt+Ft+$t*.7],[yt-Ft-q-$t*.7,qt+Ft+$t*.7])});let ge=null,Ue=1e9;for(let Ae=0;Ae<jt.length;Ae++){let[$t,ze]=jt[Ae];if($t<2||$t+q>o-2||ze<2||ze+Y>c-2)continue;let qe=F($t,ze,q,Y)*20+O(z,$t,ze,q,Y)*20+N(z,$t,ze,q,Y)*20+Ae;if(qe<Ue&&(Ue=qe,ge=jt[Ae]),qe===Ae)break}ge&&(j=ge[0],Q=ge[1])}if(z.isN){let yt=et.position.distanceTo(z.v),qt=et.position.distanceTo(xt.target),Ft=Math.max(0,Math.min(1,(yt-qt*.95)/(qt*.4))),jt=(1-.35*Ft).toFixed(2);z.el.style.filter=jt==="1.00"?"":"opacity("+jt+")"}j=Math.max(2,Math.min(o-q-2,j)),J&&(Q=Math.max(2,Math.min(c-Y-2-0,Q))),J&&o<560?g.push([j-8,Q-6,q+16,Y+12]):g.push([j,Q,q,Y]),z.el.style.transform=`translate(${j.toFixed(1)}px,${Q.toFixed(1)}px)`;let H=Math.max(j,Math.min(z.sx,j+q)),pt=Math.max(Q,Math.min(z.sy,Q+Y)),wt=Math.hypot(H-z.sx,pt-z.sy);if(Math.hypot(j-B.x,Q-B.y)>3&&wt>7&&!J){z.ld||(z.ld=document.createElement("div"),z.ld.className="ldr",y.insertBefore(z.ld,y.firstChild));let yt=3.5,qt=wt-yt;z.ld.style.display="block",z.ld.style.width=qt.toFixed(1)+"px";let Ft=Math.atan2(pt-z.sy,H-z.sx);z.ld.style.transform=`translate(${(z.sx+Math.cos(Ft)*yt).toFixed(1)}px,${(z.sy+Math.sin(Ft)*yt).toFixed(1)}px) rotate(${Ft.toFixed(3)}rad)`,z.ld.style.opacity=z.el.style.opacity||""}else z.ld&&(z.ld.style.display="none")})}let ws=null,wr=null,nr=null,gh={};t.notes.forEach(o=>{gh[o.k]=o.e});let ir=[];function yd(){if(Er){if(!i.isConnected){vd();return}cn?Kp(performance.now()):xt.update(),wr&&Md(performance.now()),nr&&hm(performance.now()),ir.fade&&ir.fade(performance.now()),!!(t.card&&i.closest(".gtfs-on"))!==ph&&(Ne=!0);{let o=Wt.style.display==="block"||d.classList.contains("walking");if(o!==d.classList.contains("capdock")&&(d.classList.toggle("capdock",o),Wt.style.top=Wt.style.right="",Rn(),o&&Rn(),Ne=!0),o&&(d.classList.contains("fs")||d.classList.contains("cfs"))&&Math.abs(Wt.offsetHeight+16-(d._capH||0))>2&&(Rn(),Ne=!0),o){let c=Wt.querySelector(".wk .at"),g=Wt.querySelector(".wk");c&&g&&g._at!==c&&(g._at=c,g.scrollLeft=Math.max(0,c.offsetLeft-g.clientWidth/2))}}Ne&&d.clientWidth&&(Gt.forEach(o=>o.rim&&o.rim.quaternion.copy(et.quaternion)),(d.clientWidth!==xd||!!(t.card&&i.closest(".gtfs-on"))!==ph)&&!d.classList.contains("fs")&&(ph=!!(t.card&&i.closest(".gtfs-on")),Rn()),ye(),_d(),Ne=!1),ya&&Vp(),requestAnimationFrame(yd)}}function vd(){if(Er){Er=!1,Do&&Do.disconnect(),window.removeEventListener("resize",Rn),document.removeEventListener("keydown",gd),document.removeEventListener("click",Jt,!0),D.dispose();try{D.forceContextLoss()}catch{}}}Rn(),yr(),yd(),Lt();let Ts=null;function om(o){if(Ts&&(tt.remove(Ts),Ts.material.alphaMap.dispose(),Ts.material.dispose(),Ts=null),Ne=!0,o==null||o<0||o>=me)return;let c=document.createElement("canvas");c.width=k.w,c.height=k.h;let g=c.getContext("2d"),M=g.createImageData(k.w,k.h);for(let N=0;N<k.h;N++)for(let F=0;F<k.w;F++){let O=(N*k.w+F)*(me+3),B=Me(.2,.5,k.a[O+o])*Me(.1,.4,k.a[O+me])+(o===pn?k.a[O+me+2]:0),z=(N*k.w+F)*4;M.data[z]=M.data[z+1]=M.data[z+2]=Math.round(255*(1-Math.min(1,B))),M.data[z+3]=255}g.putImageData(M,0,0);let b=new si(c),T=new Ln({color:855309,transparent:!0,opacity:.62,alphaMap:b,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});Ts=new ie(ae,T),Ts.renderOrder=1,tt.add(Ts)}let Fo=(o,c,g)=>{let M=Math.max(0,Math.min(Dt-1.001,c/a*(Dt-1))),b=Math.max(0,Math.min(At-1.001,g/l*(At-1))),T=M|0,N=b|0,F=M-T,O=b-N,B=(z,J)=>o[J*Dt+z];return B(T,N)*(1-F)*(1-O)+B(T+1,N)*F*(1-O)+B(T,N+1)*(1-F)*O+B(T+1,N+1)*F*O};function Md(o){let c=wr;if(!c)return;let g=c.dur?td(Math.min(1,(o-c.t0)/c.dur)):1,M=g-c.f;c.f=g;for(let b=0;b<Dt*At;b++)Bt.setY(b,c.old[b]+(le[b]-c.old[b])*g);Bt.needsUpdate=!0,ae.computeVertexNormals(),c.ops.forEach(b=>b(M)),Ne=!0,g>=1&&(wr=null,ae.computeBoundingSphere(),ae.computeBoundingBox(),c.walls.forEach(b=>{b.geometry.dispose(),b.geometry=bo(b.userData.wall)}),c.done())}function lm(o){if(ir.splice(0).forEach(Y=>{tt.remove(Y),Y.material.alphaMap.dispose(),Y.material.dispose()}),!o)return;let c=240,g=Math.max(2,Math.round(c*l/a)),M=new Float32Array(c*g);for(let Y=0;Y<g;Y++)for(let j=0;j<c;j++)M[Y*c+j]=o(j/(c-1)*a,Y/(g-1)*l);let b=new Float32Array(M.length);for(let Y=0;Y<g;Y++)for(let j=0;j<c;j++){let Q=0,H=0;for(let pt=-2;pt<=2;pt++)for(let wt=-2;wt<=2;wt++){let Ot=j+wt,yt=Y+pt;Ot>=0&&yt>=0&&Ot<c&&yt<g&&(Q+=M[yt*c+Ot],H++)}b[Y*c+j]=Q/H}let T=!1,N=Y=>{let j=document.createElement("canvas");j.width=c,j.height=g;let Q=j.getContext("2d"),H=Q.createImageData(c,g);for(let pt=0;pt<b.length;pt++){let wt=Math.round(255*Math.max(0,Math.min(1,Y(b[pt]))));H.data[4*pt]=H.data[4*pt+1]=H.data[4*pt+2]=wt,H.data[4*pt+3]=255,b[pt]>.5&&(T=!0)}return Q.putImageData(H,0,0),new si(j)},F=N(Y=>1-Me(.3,.55,Y)),O=N(Y=>1-Math.min(1,Math.abs(Y-.45)/.07));if(!T){F.dispose(),O.dispose();return}let B=(Y,j,Q)=>new Ln({color:Y,transparent:!0,opacity:0,alphaMap:j,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-Q,polygonOffsetUnits:-Q*2}),z=new ie(ae,B(855309,F,3)),J=new ie(ae,B(16777215,O,4));z.renderOrder=2,J.renderOrder=3,tt.add(z),tt.add(J),ir.push(z,J);let q=performance.now();ir.fade=Y=>{let j=(Y-q)/1e3,Q=j<.35?j/.35:j<2.2?1:Math.max(0,1-(j-2.2)/1.2);z.material.opacity=.5*Q,J.material.opacity=.95*Q,Ne=!0,Q<=0&&j>1&&(ir.fade=null,ir.splice(0).forEach(H=>{tt.remove(H),H.material.alphaMap.dispose(),H.material.dispose()}))}}function cm(o,c,g){wr&&(wr.dur=0,Md(performance.now()));let M=le,b=le,T=k.a;le=o.hGrid,o.EF&&o.EF.a.length===k.a.length&&(k.a=o.EF.a);let N=(H,pt)=>Fo(le,H+a/2,pt+l/2)-Fo(b,H+a/2,pt+l/2),F=new Set,O=new Fe,B=[],z=[];tt.traverse(H=>{if(!(H.isMesh||H.isLine||H.isPoints)||H.userData.fix||H.geometry===ae)return;if(H.userData.wall){z.push(H);return}if(H.isInstancedMesh){let yt=[];for(let qt=0;qt<H.count;qt++)H.getMatrixAt(qt,O),yt.push(N(O.elements[12],O.elements[14]));B.push(qt=>{for(let Ft=0;Ft<H.count;Ft++)H.getMatrixAt(Ft,O),O.elements[13]+=yt[Ft]*qt,H.setMatrixAt(Ft,O);H.instanceMatrix.needsUpdate=!0});return}let pt=H.position;if(H.geometry&&H.geometry.attributes.position&&pt.lengthSq()<1e-9&&H.parent&&H.parent.position.lengthSq()<1e-9){if(F.has(H.geometry))return;F.add(H.geometry);let yt=H.geometry.attributes.position,qt=new Float32Array(yt.count),Ft=!1;for(let jt=0;jt<yt.count;jt++)qt[jt]=N(yt.getX(jt),yt.getZ(jt)),Math.abs(qt[jt])>1e-4&&(Ft=!0);Ft&&B.push(jt=>{for(let ge=0;ge<yt.count;ge++)yt.setY(ge,yt.getY(ge)+qt[ge]*jt);yt.needsUpdate=!0,H.geometry.computeBoundingSphere()});return}let Ot=N(pt.x,pt.z);Math.abs(Ot)>1e-4&&B.push(yt=>{pt.y+=Ot*yt})}),Zn.forEach(H=>{if(H.el.classList.contains("side"))return;let pt=N(H.v.x,H.v.z);Math.abs(pt)>1e-4&&B.push(wt=>{H.v.y+=pt*wt})});let J=[];(c.notes||[]).forEach(H=>{H.e!=null&&gh[H.k]!==H.e&&J.push(H),gh[H.k]=H.e}),wr={t0:performance.now(),dur:700,f:0,old:M,ops:B,walls:z,done:()=>lm(g||!J.length?null:(H,pt)=>{let wt=me+3,Ot=(Math.round(pt/l*(k.h-1))*k.w+Math.round(H/a*(k.w-1)))*wt,yt=0;if(T!==k.a)for(let qt=0;qt<me;qt++)yt=Math.max(yt,Math.abs(k.a[Ot+qt]-T[Ot+qt]));return Math.min(1,Math.abs(Fo(le,H,pt)-Fo(b,H,pt))/1.5+yt*4)})},Ne=!0;let q={},Y=[];(o.tiles||[]).concat(nr?nr.list.slice(nr.i):[]).forEach(H=>{q[H.k]||(q[H.k]=1,Y.push(H))});let j=J.length?J:c.notes.filter(H=>H.e!=null),Q=H=>{let pt=1e9;return j.forEach(wt=>{pt=Math.min(pt,Math.hypot(wt.x-H.x,wt.y-H.y))}),pt};Y.forEach(H=>{H.d=Q(H)}),Y.sort((H,pt)=>H.d-pt.d),nr=Y.length?{G:o,list:Y,i:0,up:0}:null}function hm(o){let c=nr;if(!c)return;let g=performance.now(),M=Math.min(400,Math.max(14,c.last?(o-c.last)*.6:14));for(c.last=o;c.i<c.list.length&&performance.now()-g<M;){try{c.G.paintTiles([c.list[c.i]])}catch{}c.i++}let b=c.i>=c.list.length;(b||o-c.up>140)&&(c.up=o,Te.needsUpdate=!0,Le.normalMap&&(Le.normalMap.needsUpdate=!0),Le.userData.mt&&(Le.userData.mt.needsUpdate=!0),Ne=!0),b&&(nr=null)}function um(o){return p||!Er||!o?Promise.resolve(!1):new Promise(c=>{setTimeout(()=>{if(!Er)return c(!1);let M=null;if(!ws){let b=T=>{if(!T)return null;let N=document.createElement("canvas");return N.width=T.width,N.height=T.height,N.getContext("2d").drawImage(T,0,0),N};ws={tcv:b(Te.image),ncv:Le.normalMap?b(Le.normalMap.image):null,mcv:Le.userData.mt?b(Le.userData.mt.image):null},Te.image=ws.tcv,ws.ncv&&(Le.normalMap.image=ws.ncv),ws.mcv&&(Le.userData.mt.image=ws.mcv)}try{M=Yc(document.createElement("div"),Object.assign({},o,{dataView:t.dataView,__ground:1,__into:ws,__prev:{hGrid:le,EF:k},__hneu:ht}))}catch{M=null}if(!M||!M.hGrid||M.hGrid.length!==le.length)return c(!1);cm(M,o,o.__quick),c(!0)},30)})}function dm(o){Zs.forEach(c=>{let g=!o||c.q===o;c.st.visible=c.hd.visible=g,c.sp&&(c.sp.visible=g),c.lo.off=!g,c.lo.el.style.opacity=g?"":"0",c.lo.el.style.pointerEvents=g?"":"none"}),Ne=!0}return{emo:om,cluster:De,loops:$n,hoses:Mi,hoseCount(){return on},focusQ:dm,tour:sh,touring(){return!!cn},paused(){return!!cn&&cn.paused!=null},hl(o){Tt||(Gt.forEach((c,g)=>c.el.classList.toggle("on",g===o)),X.length&&at(o))},setWay(o){o!==gs&&(gs=o,Qe&&Ji(),$c(),fh())},walk(o){dd(o)},walking(){return Qe?{k:Qe.k,i:Qe.i,n:Qe.st.length-1,names:Qe.names.map(o=>typeof o=="string"?o:o.k)}:null},walkStep(o){vs(o)},walkEnd(){Ji()},hoverWay(o){qi(o)},_isFs(){return d.classList.contains("fs")},_fsClose(){d.classList.contains("fs")&&Wn.onclick()},_fsOpen(){d.classList.contains("fs")||Wn.click()},repaint:um,snap(){return ye(),D.domElement.toDataURL("image/jpeg",.85)},height(){return d.offsetHeight},dispose:vd}}var Xu=new Map;function Up(i){if(!i||i.elev!==void 0)return Promise.resolve();let t=[i.X0,i.Y0,i.k].map(e=>(+e).toFixed(7)).join("|");return Xu.has(t)||Xu.set(t,Lv(i)),qu.has(t)||qu.set(t,Iv(i)),Promise.all([Xu.get(t).then(e=>{i.elev=e},()=>{i.elev=null}),qu.get(t).then(e=>{i.ref=e},()=>{i.ref=null})])}var qu=new Map;function Iv(i){let s=Math.round(1082.3529411764705),r=340/i.k,a=Math.max(1,Math.min(18,Math.round(Math.log2(1600*1.3/r)))),l,h,u,f,p=()=>{let x=2**a;l=Math.floor(i.X0*x/256),h=Math.floor((i.X0+r)*x/256),u=Math.floor(i.Y0*x/256),f=Math.floor((i.Y0+230/i.k)*x/256)};for(p();(h-l+1)*(f-u+1)>64&&a>1;)a--,p();let m=2**a,d=1600/(r*m),y=s/(230/i.k*m),w="https://server.arcgisonline.com/ArcGIS/rest/services/Reference/",_=x=>new Promise(R=>{let L=document.createElement("canvas");L.width=1600,L.height=s;let C=L.getContext("2d"),U=(h-l+1)*(f-u+1),I=0,v=!1,A=()=>{!v&&--U<=0&&(v=!0,R(I?L:null))};setTimeout(()=>{v||(v=!0,R(I?L:null))},12e3);for(let $=l;$<=h;$++)for(let G=u;G<=f;G++){let Z=new Image;Z.crossOrigin="anonymous",Z.onload=()=>{try{C.drawImage(Z,($*256-i.X0*m)*d,(G*256-i.Y0*m)*y,256*d+1,256*y+1),I++}catch{}A()},Z.onerror=A,Z.src=w+x+"/MapServer/tile/"+a+"/"+G+"/"+$}});return Promise.all([_("World_Transportation"),_("World_Boundaries_and_Places")]).then(([x,R])=>{if(!x&&!R)return null;let L=document.createElement("canvas");L.width=1600,L.height=s;let C=L.getContext("2d");return[x,R].forEach(U=>{U&&C.drawImage(U,0,0)}),L})}function Lv(i){let n=340/i.k,s=Math.max(1,Math.min(15,Math.round(Math.log2(640/n)))),r,a,l,h,u=()=>{let _=2**s;r=Math.floor(i.X0*_/256),a=Math.floor((i.X0+n)*_/256),l=Math.floor(i.Y0*_/256),h=Math.floor((i.Y0+230/i.k)*_/256)};for(u();(a-r+1)*(h-l+1)>36&&s>1;)s--,u();let f=2**s,p=(a-r+1)*256,m=(h-l+1)*256,d=document.createElement("canvas");d.width=p,d.height=m;let y=d.getContext("2d",{willReadFrequently:!0}),w=(a-r+1)*(h-l+1);return new Promise(_=>{let x=w,R=0,L=!1,C=()=>{if(L)return;if(L=!0,R<w)return _(null);let U;try{U=y.getImageData(0,0,p,m).data}catch{return _(null)}let I=new Float32Array(p*m);for(let Z=0,K=0;Z<I.length;Z++,K+=4)I[Z]=U[K]*256+U[K+1]+U[K+2]/256-32768;let v=(Z,K)=>{let lt=Math.max(0,Math.min(p-1.001,(i.X0+Z/i.k)*f-r*256)),W=Math.max(0,Math.min(m-1.001,(i.Y0+K/i.k)*f-l*256)),ot=lt|0,ht=W|0,rt=lt-ot,Mt=W-ht,ct=(_t,vt)=>I[vt*p+_t];return ct(ot,ht)*(1-rt)*(1-Mt)+ct(ot+1,ht)*rt*(1-Mt)+ct(ot,ht+1)*(1-rt)*Mt+ct(ot+1,ht+1)*rt*Mt},A=1e9,$=-1e9;for(let Z=0;Z<=40;Z++)for(let K=0;K<=60;K++){let lt=v(K/60*340,Z/40*230);A=Math.min(A,lt),$=Math.max($,lt)}if(!isFinite(A)||$-A>9e3)return _(null);let G=(Z,K)=>v(Z,K)-A;G.lo=A,G.hi=$,_(G)};setTimeout(C,12e3);for(let U=r;U<=a;U++)for(let I=l;I<=h;I++){let v=new Image;v.crossOrigin="anonymous",v.onload=()=>{try{y.drawImage(v,(U-r)*256,(I-l)*256),R++}catch{}--x===0&&C()},v.onerror=()=>{--x===0&&C()},v.src="https://s3.amazonaws.com/elevation-tiles-prod/terrarium/"+s+"/"+U+"/"+I+".png"}})}var Np=!1,Dp=["setWay","focusQ","cluster","loops","hoses"];function Nv(i,t){if(!t||!t.place||t.__ground)return Yc(i,t);let e=document.createElement("div");i.appendChild(e);let n={},s=null,r=!1,a=l=>{if(r||!s||!!l==!!t.dataView)return;Np=!!l;let h=s._isFs();h&&s._fsClose(),s.dispose(),e.innerHTML="",t.dataView=!!l,Promise.resolve(l?Up(t.place):null).then(()=>{if(!r){if(s=Yc(e,t),t.__after)try{t.__after(e)}catch{}Dp.forEach(u=>{if(n[u]&&s[u])try{s[u](...n[u])}catch{}}),h&&s._fsOpen()}})};return t.__tog=a,t.dataView=Np,s=Yc(e,t),new Proxy({},{get(l,h){if(h==="dispose")return()=>{r=!0,s&&s.dispose()};if(Dp.includes(h))return(...f)=>(n[h]=f,s[h](...f));let u=s[h];return typeof u=="function"?u.bind(s):u},has(l,h){return h in s}})}window.gsmRelief={mount:Nv,prep:Up,version:"r4"};})();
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
