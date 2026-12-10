(()=>{var Jl="187",zs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Hs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},sf=0,Zh=1,rf=2;var cr=1,$l=2,ca=3,Gs=0,wn=1,Hn=2,hr=0,ha=1,Jh=2,$h=3,Kh=4,af=5;var ur=100,of=101,lf=102,cf=103,hf=104,uf=200,df=201,ff=202,pf=203,jh=204,Qh=205,mf=206,gf=207,xf=208,_f=209,yf=210,vf=211,Mf=212,Sf=213,bf=214,ul=0,dl=1,fl=2,Jr=3,pl=4,ml=5,gl=6,xl=7,tu=0,Ef=1,wf=2,Gi=0,eu=1,nu=2,iu=3,po=4,su=5,ru=6,au=7;var ou=300,dr=301,ua=302,Kl=303,jl=304,_l=1e3,ki=1001,yl=1002,dn=1003,Tf=1004;var mo=1005;var kn=1006,Ql=1007;var hs=1008;var Wn=1009,lu=1010,cu=1011,da=1012,tc=1013,wi=1014,gi=1015,Ti=1016,ec=1017,nc=1018,fr=1020,hu=35902,uu=35899,du=1021,fu=1022,Ai=1023,is=1026,us=1027,ic=1028,sc=1029,Vs=1030,rc=1031;var ac=1033,go=33776,xo=33777,_o=33778,yo=33779,oc=35840,lc=35841,cc=35842,hc=35843,uc=36196,dc=37492,fc=37496,pc=37488,mc=37489,vo=37490,gc=37491,xc=37808,_c=37809,yc=37810,vc=37811,Mc=37812,Sc=37813,bc=37814,Ec=37815,wc=37816,Tc=37817,Ac=37818,Rc=37819,Cc=37820,Pc=37821,Ic=36492,Lc=36494,Nc=36495,Dc=36283,Uc=36284,Mo=36285,Oc=36286;var qa=2300,vl=2301,cl=2302,zh=2303,Hh=2400,Gh=2401,Vh=2402;var Af=3200;var Fc=0,Rf=1,ds="",on="srgb",Ya="srgb-linear",Za="linear",He="srgb";var hl=7680;var Cf=519,Pf=512,If=513,Lf=514,pu=515,Nf=516,Df=517,mu=518,gu=519,Uf=35044;var xu="300 es",ui=2e3,$r=2001;function gm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function xm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ja(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Of(){let i=Ja("canvas");return i.style.display="block",i}var Ed={},Kr=null;function _u(...i){let t="THREE."+i.shift();Kr?Kr("log",t,...i):console.log(t,...i)}function Ff(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function oe(...i){i=Ff(i);let t="THREE."+i.shift();if(Kr)Kr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function fe(...i){i=Ff(i);let t="THREE."+i.shift();if(Kr)Kr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ha(...i){let t=i.join(" ");t in Ed||(Ed[t]=!0,oe(...i))}function Bf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var kf={[ul]:ul,[fl]:gl,[pl]:pl,[Jr]:ml,[dl]:dl,[gl]:fl,[xl]:xl,[ml]:Jr},bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wd=1234567,Ga=Math.PI/180,jr=180/Math.PI;function fa(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]+"-"+Ln[t&255]+Ln[t>>8&255]+"-"+Ln[t>>16&15|64]+Ln[t>>24&255]+"-"+Ln[e&63|128]+Ln[e>>8&255]+"-"+Ln[e>>16&255]+Ln[e>>24&255]+Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]).toLowerCase()}function be(i,t,e){return Math.max(t,Math.min(e,i))}function yu(i,t){return(i%t+t)%t}function _m(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function ym(i,t,e){return i!==t?(e-i)/(t-i):0}function Va(i,t,e){return(1-e)*i+e*t}function vm(i,t,e,n){return Va(i,t,1-Math.exp(-e*n))}function Mm(i,t=1){return t-Math.abs(yu(i,t*2)-t)}function Sm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function bm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Em(i,t){return i+Math.floor(Math.random()*(t-i+1))}function wm(i,t){return i+Math.random()*(t-i)}function Tm(i){return i*(.5-Math.random())}function Am(i){i!==void 0&&(wd=i);let t=wd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Rm(i){return i*Ga}function Cm(i){return i*jr}function Pm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Im(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function vu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Lm(i,t,e,n,s){let r=Math.cos,a=Math.sin,l=r(e/2),h=a(e/2),u=r((t+n)/2),d=a((t+n)/2),f=r((t-n)/2),p=a((t-n)/2),m=r((n-t)/2),v=a((n-t)/2);switch(s){case"XYX":i.set(l*d,h*f,h*p,l*u);break;case"YZY":i.set(h*p,l*d,h*f,l*u);break;case"ZXZ":i.set(h*f,h*p,l*d,l*u);break;case"XZX":i.set(l*d,h*v,h*m,l*u);break;case"YXY":i.set(h*m,l*d,h*v,l*u);break;case"ZYZ":i.set(h*v,h*m,l*d,l*u);break;default:oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Mu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zf(i,t){if(t.constructor===Float32Array)return i;let e=Mu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Hf(i,t){if(t.constructor===Float32Array)return i;let e=Mu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Su={DEG2RAD:Ga,RAD2DEG:jr,generateUUID:fa,clamp:be,euclideanModulo:yu,mapLinear:_m,inverseLerp:ym,lerp:Va,damp:vm,pingpong:Mm,smoothstep:Sm,smootherstep:bm,randInt:Em,randFloat:wm,randFloatSpread:Tm,seededRandom:Am,degToRad:Rm,radToDeg:Cm,isPowerOfTwo:Pm,ceilPowerOfTwo:Im,floorPowerOfTwo:vu,setQuaternionFromProperEuler:Lm,normalize:Hf,denormalize:zf},Yt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let h=n[s+0],u=n[s+1],d=n[s+2],f=n[s+3],p=r[a+0],m=r[a+1],v=r[a+2],w=r[a+3];if(f!==w||h!==p||u!==m||d!==v){let g=h*p+u*m+d*v+f*w;g<0&&(p=-p,m=-m,v=-v,w=-w,g=-g);let x=1-l;if(g<.9995){let R=Math.acos(g),D=Math.sin(R);x=Math.sin(x*R)/D,l=Math.sin(l*R)/D,h=h*x+p*l,u=u*x+m*l,d=d*x+v*l,f=f*x+w*l}else{h=h*x+p*l,u=u*x+m*l,d=d*x+v*l,f=f*x+w*l;let R=1/Math.sqrt(h*h+u*u+d*d+f*f);h*=R,u*=R,d*=R,f*=R}}t[e]=h,t[e+1]=u,t[e+2]=d,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],h=n[s+1],u=n[s+2],d=n[s+3],f=r[a],p=r[a+1],m=r[a+2],v=r[a+3];return t[e]=l*v+d*f+h*m-u*p,t[e+1]=h*v+d*p+u*f-l*m,t[e+2]=u*v+d*m+l*p-h*f,t[e+3]=d*v-l*f-h*p-u*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,h=Math.sin,u=l(n/2),d=l(s/2),f=l(r/2),p=h(n/2),m=h(s/2),v=h(r/2);switch(a){case"XYZ":this._x=p*d*f+u*m*v,this._y=u*m*f-p*d*v,this._z=u*d*v+p*m*f,this._w=u*d*f-p*m*v;break;case"YXZ":this._x=p*d*f+u*m*v,this._y=u*m*f-p*d*v,this._z=u*d*v-p*m*f,this._w=u*d*f+p*m*v;break;case"ZXY":this._x=p*d*f-u*m*v,this._y=u*m*f+p*d*v,this._z=u*d*v+p*m*f,this._w=u*d*f-p*m*v;break;case"ZYX":this._x=p*d*f-u*m*v,this._y=u*m*f+p*d*v,this._z=u*d*v-p*m*f,this._w=u*d*f+p*m*v;break;case"YZX":this._x=p*d*f+u*m*v,this._y=u*m*f+p*d*v,this._z=u*d*v-p*m*f,this._w=u*d*f-p*m*v;break;case"XZY":this._x=p*d*f-u*m*v,this._y=u*m*f-p*d*v,this._z=u*d*v+p*m*f,this._w=u*d*f+p*m*v;break;default:oe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],h=e[9],u=e[2],d=e[6],f=e[10],p=n+l+f;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(d-h)*m,this._y=(r-u)*m,this._z=(a-s)*m}else if(n>l&&n>f){let m=2*Math.sqrt(1+n-l-f);this._w=(d-h)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+u)/m}else if(l>f){let m=2*Math.sqrt(1+l-n-f);this._w=(r-u)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(h+d)/m}else{let m=2*Math.sqrt(1+f-n-l);this._w=(a-s)/m,this._x=(r+u)/m,this._y=(h+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(be(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,h=e._y,u=e._z,d=e._w;return this._x=n*d+a*l+s*u-r*h,this._y=s*d+a*h+r*l-n*u,this._z=r*d+a*u+n*h-s*l,this._w=a*d-n*l-s*h-r*u,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let h=1-e;if(l<.9995){let u=Math.acos(l),d=Math.sin(u);h=Math.sin(h*u)/d,e=Math.sin(e*u)/d,this._x=this._x*h+n*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+a*e,this._onChangeCallback()}else this._x=this._x*h+n*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Td.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Td.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,h=t.w,u=2*(a*s-l*n),d=2*(l*e-r*s),f=2*(r*n-a*e);return this.x=e+h*u+a*f-l*d,this.y=n+h*d+l*u-r*f,this.z=s+h*f+r*d-a*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,h=e.z;return this.x=s*h-r*l,this.y=r*a-n*h,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return gh.copy(this).projectOnVector(t),this.sub(gh)}reflect(t){return this.sub(gh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gh=new V,Td=new Qn,xe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,l,h,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,h,u)}set(t,e,n,s,r,a,l,h,u){let d=this.elements;return d[0]=t,d[1]=s,d[2]=l,d[3]=e,d[4]=r,d[5]=h,d[6]=n,d[7]=a,d[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],h=n[6],u=n[1],d=n[4],f=n[7],p=n[2],m=n[5],v=n[8],w=s[0],g=s[3],x=s[6],R=s[1],D=s[4],C=s[7],U=s[2],I=s[5],y=s[8];return r[0]=a*w+l*R+h*U,r[3]=a*g+l*D+h*I,r[6]=a*x+l*C+h*y,r[1]=u*w+d*R+f*U,r[4]=u*g+d*D+f*I,r[7]=u*x+d*C+f*y,r[2]=p*w+m*R+v*U,r[5]=p*g+m*D+v*I,r[8]=p*x+m*C+v*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],h=t[6],u=t[7],d=t[8];return e*a*d-e*l*u-n*r*d+n*l*h+s*r*u-s*a*h}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],h=t[6],u=t[7],d=t[8],f=d*a-l*u,p=l*h-d*r,m=u*r-a*h,v=e*f+n*p+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/v;return t[0]=f*w,t[1]=(s*u-d*n)*w,t[2]=(l*n-s*a)*w,t[3]=p*w,t[4]=(d*e-s*h)*w,t[5]=(s*r-l*e)*w,t[6]=m*w,t[7]=(n*h-u*e)*w,t[8]=(a*e-n*r)*w,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let h=Math.cos(r),u=Math.sin(r);return this.set(n*h,n*u,-n*(h*a+u*l)+a+t,-s*u,s*h,-s*(-u*a+h*l)+l+e,0,0,1),this}scale(t,e){return Ha("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xh.makeScale(t,e)),this}rotate(t){return Ha("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xh.makeRotation(-t)),this}translate(t,e){return Ha("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},xh=new xe,Ad=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rd=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nm(){let i={enabled:!0,workingColorSpace:Ya,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===He&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===He&&(s.r=Zr(s.r),s.g=Zr(s.g),s.b=Zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ds?Za:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ya]:{primaries:t,whitePoint:n,transfer:Za,toXYZ:Ad,fromXYZ:Rd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:t,whitePoint:n,transfer:He,toXYZ:Ad,fromXYZ:Rd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}var Ie=Nm();function ns(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Dr,Ml=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Dr===void 0&&(Dr=Ja("canvas")),Dr.width=t.width,Dr.height=t.height;let s=Dr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Dr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ja("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ns(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ns(e[n]/255)*255):e[n]=ns(e[n]);return{data:e,width:t.width,height:t.height}}else return oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Dm=0,Qr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=fa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(_h(s[a].image)):r.push(_h(s[a]))}else r=_h(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function _h(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ml.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(oe("Texture: Unable to serialize Texture."),{})}var Um=0,yh=new V,zn=class i extends bi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ki,s=ki,r=kn,a=hs,l=Ai,h=Wn,u=i.DEFAULT_ANISOTROPY,d=ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=fa(),this.name="",this.source=new Qr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=h,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yh).x}get height(){return this.source.getSize(yh).y}get depth(){return this.source.getSize(yh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){oe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){oe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ou)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _l:t.x=t.x-Math.floor(t.x);break;case ki:t.x=t.x<0?0:1;break;case yl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _l:t.y=t.y-Math.floor(t.y);break;case ki:t.y=t.y<0?0:1;break;case yl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=ou;zn.DEFAULT_ANISOTROPY=1;var tn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,h=t.elements,u=h[0],d=h[4],f=h[8],p=h[1],m=h[5],v=h[9],w=h[2],g=h[6],x=h[10];if(Math.abs(d-p)<.01&&Math.abs(f-w)<.01&&Math.abs(v-g)<.01){if(Math.abs(d+p)<.1&&Math.abs(f+w)<.1&&Math.abs(v+g)<.1&&Math.abs(u+m+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let D=(u+1)/2,C=(m+1)/2,U=(x+1)/2,I=(d+p)/4,y=(f+w)/4,T=(v+g)/4;return D>C&&D>U?D<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(D),s=I/n,r=y/n):C>U?C<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),n=I/s,r=T/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=y/r,s=T/r),this.set(n,s,r,e),this}let R=Math.sqrt((g-v)*(g-v)+(f-w)*(f-w)+(p-d)*(p-d));return Math.abs(R)<.001&&(R=1),this.x=(g-v)/R,this.y=(f-w)/R,this.z=(p-d)/R,this.w=Math.acos((u+m+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this.w=be(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this.w=be(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sl=class extends bi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new tn(0,0,t,e),this.scissorTest=!1,this.viewport=new tn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new zn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:kn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Qr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ti=class extends Sl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},$a=class extends zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var bl=class extends zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Fe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,l,h,u,d,f,p,m,v,w,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,h,u,d,f,p,m,v,w,g)}set(t,e,n,s,r,a,l,h,u,d,f,p,m,v,w,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=l,x[13]=h,x[2]=u,x[6]=d,x[10]=f,x[14]=p,x[3]=m,x[7]=v,x[11]=w,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ur.setFromMatrixColumn(t,0).length(),r=1/Ur.setFromMatrixColumn(t,1).length(),a=1/Ur.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),h=Math.cos(s),u=Math.sin(s),d=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=a*d,m=a*f,v=l*d,w=l*f;e[0]=h*d,e[4]=-h*f,e[8]=u,e[1]=m+v*u,e[5]=p-w*u,e[9]=-l*h,e[2]=w-p*u,e[6]=v+m*u,e[10]=a*h}else if(t.order==="YXZ"){let p=h*d,m=h*f,v=u*d,w=u*f;e[0]=p+w*l,e[4]=v*l-m,e[8]=a*u,e[1]=a*f,e[5]=a*d,e[9]=-l,e[2]=m*l-v,e[6]=w+p*l,e[10]=a*h}else if(t.order==="ZXY"){let p=h*d,m=h*f,v=u*d,w=u*f;e[0]=p-w*l,e[4]=-a*f,e[8]=v+m*l,e[1]=m+v*l,e[5]=a*d,e[9]=w-p*l,e[2]=-a*u,e[6]=l,e[10]=a*h}else if(t.order==="ZYX"){let p=a*d,m=a*f,v=l*d,w=l*f;e[0]=h*d,e[4]=v*u-m,e[8]=p*u+w,e[1]=h*f,e[5]=w*u+p,e[9]=m*u-v,e[2]=-u,e[6]=l*h,e[10]=a*h}else if(t.order==="YZX"){let p=a*h,m=a*u,v=l*h,w=l*u;e[0]=h*d,e[4]=w-p*f,e[8]=v*f+m,e[1]=f,e[5]=a*d,e[9]=-l*d,e[2]=-u*d,e[6]=m*f+v,e[10]=p-w*f}else if(t.order==="XZY"){let p=a*h,m=a*u,v=l*h,w=l*u;e[0]=h*d,e[4]=-f,e[8]=u*d,e[1]=p*f+w,e[5]=a*d,e[9]=m*f-v,e[2]=v*f-m,e[6]=l*d,e[10]=w*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Om,t,Fm)}lookAt(t,e,n){let s=this.elements;return Jn.subVectors(t,e),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),Rs.crossVectors(n,Jn),Rs.lengthSq()===0&&(Math.abs(n.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),Rs.crossVectors(n,Jn)),Rs.normalize(),zo.crossVectors(Jn,Rs),s[0]=Rs.x,s[4]=zo.x,s[8]=Jn.x,s[1]=Rs.y,s[5]=zo.y,s[9]=Jn.y,s[2]=Rs.z,s[6]=zo.z,s[10]=Jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],h=n[8],u=n[12],d=n[1],f=n[5],p=n[9],m=n[13],v=n[2],w=n[6],g=n[10],x=n[14],R=n[3],D=n[7],C=n[11],U=n[15],I=s[0],y=s[4],T=s[8],$=s[12],q=s[1],J=s[5],tt=s[9],lt=s[13],G=s[2],at=s[6],ut=s[10],ot=s[14],St=s[3],ht=s[7],xt=s[11],vt=s[15];return r[0]=a*I+l*q+h*G+u*St,r[4]=a*y+l*J+h*at+u*ht,r[8]=a*T+l*tt+h*ut+u*xt,r[12]=a*$+l*lt+h*ot+u*vt,r[1]=d*I+f*q+p*G+m*St,r[5]=d*y+f*J+p*at+m*ht,r[9]=d*T+f*tt+p*ut+m*xt,r[13]=d*$+f*lt+p*ot+m*vt,r[2]=v*I+w*q+g*G+x*St,r[6]=v*y+w*J+g*at+x*ht,r[10]=v*T+w*tt+g*ut+x*xt,r[14]=v*$+w*lt+g*ot+x*vt,r[3]=R*I+D*q+C*G+U*St,r[7]=R*y+D*J+C*at+U*ht,r[11]=R*T+D*tt+C*ut+U*xt,r[15]=R*$+D*lt+C*ot+U*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],h=t[9],u=t[13],d=t[2],f=t[6],p=t[10],m=t[14],v=t[3],w=t[7],g=t[11],x=t[15],R=h*m-u*p,D=l*m-u*f,C=l*p-h*f,U=a*m-u*d,I=a*p-h*d,y=a*f-l*d;return e*(w*R-g*D+x*C)-n*(v*R-g*U+x*I)+s*(v*D-w*U+x*y)-r*(v*C-w*I+g*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],h=t[2],u=t[6],d=t[10];return e*(a*d-l*u)-n*(r*d-l*h)+s*(r*u-a*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],h=t[6],u=t[7],d=t[8],f=t[9],p=t[10],m=t[11],v=t[12],w=t[13],g=t[14],x=t[15],R=e*l-n*a,D=e*h-s*a,C=e*u-r*a,U=n*h-s*l,I=n*u-r*l,y=s*u-r*h,T=d*w-f*v,$=d*g-p*v,q=d*x-m*v,J=f*g-p*w,tt=f*x-m*w,lt=p*x-m*g,G=R*lt-D*tt+C*J+U*q-I*$+y*T;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let at=1/G;return t[0]=(l*lt-h*tt+u*J)*at,t[1]=(s*tt-n*lt-r*J)*at,t[2]=(w*y-g*I+x*U)*at,t[3]=(p*I-f*y-m*U)*at,t[4]=(h*q-a*lt-u*$)*at,t[5]=(e*lt-s*q+r*$)*at,t[6]=(g*C-v*y-x*D)*at,t[7]=(d*y-p*C+m*D)*at,t[8]=(a*tt-l*q+u*T)*at,t[9]=(n*q-e*tt-r*T)*at,t[10]=(v*I-w*C+x*R)*at,t[11]=(f*C-d*I-m*R)*at,t[12]=(l*$-a*J-h*T)*at,t[13]=(e*J-n*$+s*T)*at,t[14]=(w*D-v*U-g*R)*at,t[15]=(d*U-f*D+p*R)*at,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,h=t.z,u=r*a,d=r*l;return this.set(u*a+n,u*l-s*h,u*h+s*l,0,u*l+s*h,d*l+n,d*h-s*a,0,u*h-s*l,d*h+s*a,r*h*h+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,h=e._w,u=r+r,d=a+a,f=l+l,p=r*u,m=r*d,v=r*f,w=a*d,g=a*f,x=l*f,R=h*u,D=h*d,C=h*f,U=n.x,I=n.y,y=n.z;return s[0]=(1-(w+x))*U,s[1]=(m+C)*U,s[2]=(v-D)*U,s[3]=0,s[4]=(m-C)*I,s[5]=(1-(p+x))*I,s[6]=(g+R)*I,s[7]=0,s[8]=(v+D)*y,s[9]=(g-R)*y,s[10]=(1-(p+w))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ur.set(s[0],s[1],s[2]).length(),l=Ur.set(s[4],s[5],s[6]).length(),h=Ur.set(s[8],s[9],s[10]).length();r<0&&(a=-a),yi.copy(this);let u=1/a,d=1/l,f=1/h;return yi.elements[0]*=u,yi.elements[1]*=u,yi.elements[2]*=u,yi.elements[4]*=d,yi.elements[5]*=d,yi.elements[6]*=d,yi.elements[8]*=f,yi.elements[9]*=f,yi.elements[10]*=f,e.setFromRotationMatrix(yi),n.x=a,n.y=l,n.z=h,this}makePerspective(t,e,n,s,r,a,l=ui,h=!1){let u=this.elements,d=2*r/(e-t),f=2*r/(n-s),p=(e+t)/(e-t),m=(n+s)/(n-s),v,w;if(h)v=r/(a-r),w=a*r/(a-r);else if(l===ui)v=-(a+r)/(a-r),w=-2*a*r/(a-r);else if(l===$r)v=-a/(a-r),w=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=d,u[4]=0,u[8]=p,u[12]=0,u[1]=0,u[5]=f,u[9]=m,u[13]=0,u[2]=0,u[6]=0,u[10]=v,u[14]=w,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=ui,h=!1){let u=this.elements,d=2/(e-t),f=2/(n-s),p=-(e+t)/(e-t),m=-(n+s)/(n-s),v,w;if(h)v=1/(a-r),w=a/(a-r);else if(l===ui)v=-2/(a-r),w=-(a+r)/(a-r);else if(l===$r)v=-1/(a-r),w=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=d,u[4]=0,u[8]=0,u[12]=p,u[1]=0,u[5]=f,u[9]=0,u[13]=m,u[2]=0,u[6]=0,u[10]=v,u[14]=w,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ur=new V,yi=new Fe,Om=new V(0,0,0),Fm=new V(1,1,1),Rs=new V,zo=new V,Jn=new V,Cd=new Fe,Pd=new Qn,ss=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],h=s[1],u=s[5],d=s[9],f=s[2],p=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,u),this._z=0);break;case"YXZ":this._x=Math.asin(-be(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,m),this._z=Math.atan2(h,u)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(be(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-be(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(be(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-d,u),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,m));break;case"XZY":this._z=Math.asin(-be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,u),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-d,m),this._y=0);break;default:oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Cd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pd.setFromEuler(this),this.setFromQuaternion(Pd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ss.DEFAULT_ORDER="XYZ";var ta=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Bm=0,Id=new V,Or=new Qn,Ki=new Fe,Ho=new V,Da=new V,km=new V,zm=new Qn,Ld=new V(1,0,0),Nd=new V(0,1,0),Dd=new V(0,0,1),Ud={type:"added"},Hm={type:"removed"},Fr={type:"childadded",child:null},vh={type:"childremoved",child:null},mn=class i extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=fa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new ss,n=new Qn,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new xe}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Or.setFromAxisAngle(t,e),this.quaternion.multiply(Or),this}rotateOnWorldAxis(t,e){return Or.setFromAxisAngle(t,e),this.quaternion.premultiply(Or),this}rotateX(t){return this.rotateOnAxis(Ld,t)}rotateY(t){return this.rotateOnAxis(Nd,t)}rotateZ(t){return this.rotateOnAxis(Dd,t)}translateOnAxis(t,e){return Id.copy(t).applyQuaternion(this.quaternion),this.position.add(Id.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ld,t)}translateY(t){return this.translateOnAxis(Nd,t)}translateZ(t){return this.translateOnAxis(Dd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ho.copy(t):Ho.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(Da,Ho,this.up):Ki.lookAt(Ho,Da,this.up),this.quaternion.setFromRotationMatrix(Ki),s&&(Ki.extractRotation(s.matrixWorld),Or.setFromRotationMatrix(Ki),this.quaternion.premultiply(Or.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(fe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ud),Fr.child=t,this.dispatchEvent(Fr),Fr.child=null):fe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hm),vh.child=t,this.dispatchEvent(vh),vh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ud),Fr.child=t,this.dispatchEvent(Fr),Fr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,t,km),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,zm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,h){return l[h.uuid]===void 0&&(l[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let h=l.shapes;if(Array.isArray(h))for(let u=0,d=h.length;u<d;u++){let f=h[u];r(t.shapes,f)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let h=0,u=this.material.length;h<u;h++)l.push(r(t.materials,this.material[h]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let h=this.animations[l];s.animations.push(r(t.animations,h))}}if(e){let l=a(t.geometries),h=a(t.materials),u=a(t.textures),d=a(t.images),f=a(t.shapes),p=a(t.skeletons),m=a(t.animations),v=a(t.nodes);l.length>0&&(n.geometries=l),h.length>0&&(n.materials=h),u.length>0&&(n.textures=u),d.length>0&&(n.images=d),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(l){let h=[];for(let u in l){let d=l[u];delete d.metadata,h.push(d)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};mn.DEFAULT_UP=new V(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jn=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gm={type:"move"},ea=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,h=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){a=!0;for(let w of t.hand.values()){let g=e.getJointPose(w,n),x=this._getHandJoint(u,w);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let d=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],p=d.position.distanceTo(f.position),m=.02,v=.005;u.inputState.pinching&&p>m+v?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&p<=m-v&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Gm)))}return l!==null&&(l.visible=s!==null),h!==null&&(h.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new jn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cs={h:0,s:0,l:0},Go={h:0,s:0,l:0};function Mh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var _e=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ie.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ie.workingColorSpace){if(t=yu(t,1),e=be(e,0,1),n=be(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Mh(a,r,t+1/3),this.g=Mh(a,r,t),this.b=Mh(a,r,t-1/3)}return Ie.colorSpaceToWorking(this,s),this}setStyle(t,e=on){function n(r){r!==void 0&&parseFloat(r)<1&&oe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:oe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);oe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){let n=Gf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):oe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}copyLinearToSRGB(t){return this.r=Zr(t.r),this.g=Zr(t.g),this.b=Zr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return Ie.workingToColorSpace(Nn.copy(this),t),Math.round(be(Nn.r*255,0,255))*65536+Math.round(be(Nn.g*255,0,255))*256+Math.round(be(Nn.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ie.workingColorSpace){Ie.workingToColorSpace(Nn.copy(this),e);let n=Nn.r,s=Nn.g,r=Nn.b,a=Math.max(n,s,r),l=Math.min(n,s,r),h,u,d=(l+a)/2;if(l===a)h=0,u=0;else{let f=a-l;switch(u=d<=.5?f/(a+l):f/(2-a-l),a){case n:h=(s-r)/f+(s<r?6:0);break;case s:h=(r-n)/f+2;break;case r:h=(n-s)/f+4;break}h/=6}return t.h=h,t.s=u,t.l=d,t}getRGB(t,e=Ie.workingColorSpace){return Ie.workingToColorSpace(Nn.copy(this),e),t.r=Nn.r,t.g=Nn.g,t.b=Nn.b,t}getStyle(t=on){Ie.workingToColorSpace(Nn.copy(this),t);let e=Nn.r,n=Nn.g,s=Nn.b;return t!==on?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Cs),this.setHSL(Cs.h+t,Cs.s+e,Cs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Cs),t.getHSL(Go);let n=Va(Cs.h,Go.h,e),s=Va(Cs.s,Go.s,e),r=Va(Cs.l,Go.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new _e;_e.NAMES=Gf;var na=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ss,this.environmentIntensity=1,this.environmentRotation=new ss,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},vi=new V,ji=new V,Sh=new V,Qi=new V,Br=new V,kr=new V,Od=new V,bh=new V,Eh=new V,wh=new V,Th=new tn,Ah=new tn,Rh=new tn,Ns=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),vi.subVectors(t,e),s.cross(vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){vi.subVectors(s,e),ji.subVectors(n,e),Sh.subVectors(t,e);let a=vi.dot(vi),l=vi.dot(ji),h=vi.dot(Sh),u=ji.dot(ji),d=ji.dot(Sh),f=a*u-l*l;if(f===0)return r.set(0,0,0),null;let p=1/f,m=(u*h-l*d)*p,v=(a*d-l*h)*p;return r.set(1-m-v,v,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(t,e,n,s,r,a,l,h){return this.getBarycoord(t,e,n,s,Qi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Qi.x),h.addScaledVector(a,Qi.y),h.addScaledVector(l,Qi.z),h)}static getInterpolatedAttribute(t,e,n,s,r,a){return Th.setScalar(0),Ah.setScalar(0),Rh.setScalar(0),Th.fromBufferAttribute(t,e),Ah.fromBufferAttribute(t,n),Rh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Th,r.x),a.addScaledVector(Ah,r.y),a.addScaledVector(Rh,r.z),a}static isFrontFacing(t,e,n,s){return vi.subVectors(n,e),ji.subVectors(t,e),vi.cross(ji).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),vi.cross(ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;Br.subVectors(s,n),kr.subVectors(r,n),bh.subVectors(t,n);let h=Br.dot(bh),u=kr.dot(bh);if(h<=0&&u<=0)return e.copy(n);Eh.subVectors(t,s);let d=Br.dot(Eh),f=kr.dot(Eh);if(d>=0&&f<=d)return e.copy(s);let p=h*f-d*u;if(p<=0&&h>=0&&d<=0&&h-d>0)return a=h/(h-d),e.copy(n).addScaledVector(Br,a);wh.subVectors(t,r);let m=Br.dot(wh),v=kr.dot(wh);if(v>=0&&m<=v)return e.copy(r);let w=m*u-h*v;if(w<=0&&u>=0&&v<=0)return l=u/(u-v),e.copy(n).addScaledVector(kr,l);let g=d*v-m*f;if(g<=0&&f-d>=0&&m-v>=0)return Od.subVectors(r,s),l=(f-d)/(f-d+(m-v)),e.copy(s).addScaledVector(Od,l);let x=1/(g+w+p);return a=w*x,l=p*x,e.copy(n).addScaledVector(Br,a).addScaledVector(kr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zi=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,Mi):Mi.fromBufferAttribute(r,a),Mi.applyMatrix4(t.matrixWorld),this.expandByPoint(Mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vo.copy(n.boundingBox)),Vo.applyMatrix4(t.matrixWorld),this.union(Vo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mi),Mi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ua),Wo.subVectors(this.max,Ua),zr.subVectors(t.a,Ua),Hr.subVectors(t.b,Ua),Gr.subVectors(t.c,Ua),Ps.subVectors(Hr,zr),Is.subVectors(Gr,Hr),sr.subVectors(zr,Gr);let e=[0,-Ps.z,Ps.y,0,-Is.z,Is.y,0,-sr.z,sr.y,Ps.z,0,-Ps.x,Is.z,0,-Is.x,sr.z,0,-sr.x,-Ps.y,Ps.x,0,-Is.y,Is.x,0,-sr.y,sr.x,0];return!Ch(e,zr,Hr,Gr,Wo)||(e=[1,0,0,0,1,0,0,0,1],!Ch(e,zr,Hr,Gr,Wo))?!1:(Xo.crossVectors(Ps,Is),e=[Xo.x,Xo.y,Xo.z],Ch(e,zr,Hr,Gr,Wo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ts),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ts=[new V,new V,new V,new V,new V,new V,new V,new V],Mi=new V,Vo=new zi,zr=new V,Hr=new V,Gr=new V,Ps=new V,Is=new V,sr=new V,Ua=new V,Wo=new V,Xo=new V,rr=new V;function Ch(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){rr.fromArray(i,r);let l=s.x*Math.abs(rr.x)+s.y*Math.abs(rr.y)+s.z*Math.abs(rr.z),h=t.dot(rr),u=e.dot(rr),d=n.dot(rr);if(Math.max(-Math.max(h,u,d),Math.min(h,u,d))>l)return!1}return!0}var un=new V,qo=new Yt,Vm=0,Si=class extends bi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Uf,this.updateRanges=[],this.gpuType=gi,this.version=0,this._normalizationScale=t!==void 0?Mu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qo.fromBufferAttribute(this,e),qo.applyMatrix3(t),this.setXY(e,qo.x,qo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix3(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):zf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Hf(t,this.array)}};var Ka=class extends Si{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ja=class extends Si{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var We=class extends Si{constructor(t,e,n){super(new Float32Array(t),e,n)}},Wm=new zi,Oa=new V,Ph=new V,rs=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Wm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Oa.subVectors(t,this.center);let e=Oa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Oa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ph.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Oa.copy(t.center).add(Ph)),this.expandByPoint(Oa.copy(t.center).sub(Ph))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Xm=0,hi=new Fe,Ih=new mn,Vr=new V,$n=new zi,Fa=new zi,bn=new V,En=class i extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=fa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gm(t)?ja:Ka)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new xe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return hi.makeRotationFromQuaternion(t),this.applyMatrix4(hi),this}rotateX(t){return hi.makeRotationX(t),this.applyMatrix4(hi),this}rotateY(t){return hi.makeRotationY(t),this.applyMatrix4(hi),this}rotateZ(t){return hi.makeRotationZ(t),this.applyMatrix4(hi),this}translate(t,e,n){return hi.makeTranslation(t,e,n),this.applyMatrix4(hi),this}scale(t,e,n){return hi.makeScale(t,e,n),this.applyMatrix4(hi),this}lookAt(t){return Ih.lookAt(t),Ih.updateMatrix(),this.applyMatrix4(Ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vr).negate(),this.translate(Vr.x,Vr.y,Vr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new We(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if($n.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];Fa.setFromBufferAttribute(l),this.morphTargetsRelative?(bn.addVectors($n.min,Fa.min),$n.expandByPoint(bn),bn.addVectors($n.max,Fa.max),$n.expandByPoint(bn)):($n.expandByPoint(Fa.min),$n.expandByPoint(Fa.max))}$n.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)bn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(bn));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],h=this.morphTargetsRelative;for(let u=0,d=l.count;u<d;u++)bn.fromBufferAttribute(l,u),h&&(Vr.fromBufferAttribute(t,u),bn.add(Vr)),s=Math.max(s,n.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Si(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],h=[],u=new Uint8Array(n.count);for(let $=0;$<n.count;$++)l[$]=new V,h[$]=new V;let d=new V,f=new V,p=new V,m=new Yt,v=new Yt,w=new Yt,g=new V,x=new V;function R($,q,J){u[$]=u[q]=u[J]=1,d.fromBufferAttribute(n,$),f.fromBufferAttribute(n,q),p.fromBufferAttribute(n,J),m.fromBufferAttribute(r,$),v.fromBufferAttribute(r,q),w.fromBufferAttribute(r,J),f.sub(d),p.sub(d),v.sub(m),w.sub(m);let tt=1/(v.x*w.y-w.x*v.y);isFinite(tt)&&(g.copy(f).multiplyScalar(w.y).addScaledVector(p,-v.y).multiplyScalar(tt),x.copy(p).multiplyScalar(v.x).addScaledVector(f,-w.x).multiplyScalar(tt),l[$].add(g),l[q].add(g),l[J].add(g),h[$].add(x),h[q].add(x),h[J].add(x))}let D=this.groups;D.length===0&&(D=[{start:0,count:t.count}]);for(let $=0,q=D.length;$<q;++$){let J=D[$],tt=J.start,lt=J.count;for(let G=tt,at=tt+lt;G<at;G+=3)R(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let C=new V,U=new V,I=new V,y=new V;function T($){I.fromBufferAttribute(s,$),y.copy(I);let q=l[$];C.copy(q),C.sub(I.multiplyScalar(I.dot(q))).normalize(),U.crossVectors(y,q);let tt=U.dot(h[$])<0?-1:1;a.setXYZW($,C.x,C.y,C.z,tt)}for(let $=0,q=n.count;$<q;++$)u[$]&&T($);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Si(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let s=new V,r=new V,a=new V,l=new V,h=new V,u=new V,d=new V,f=new V;if(t)for(let p=0,m=t.count;p<m;p+=3){let v=t.getX(p+0),w=t.getX(p+1),g=t.getX(p+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,w),a.fromBufferAttribute(e,g),d.subVectors(a,r),f.subVectors(s,r),d.cross(f),l.fromBufferAttribute(n,v),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,g),l.add(d),h.add(d),u.add(d),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(w,h.x,h.y,h.z),n.setXYZ(g,u.x,u.y,u.z)}else for(let p=0,m=e.count;p<m;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),d.subVectors(a,r),f.subVectors(s,r),d.cross(f),n.setXYZ(p+0,d.x,d.y,d.z),n.setXYZ(p+1,d.x,d.y,d.z),n.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)bn.fromBufferAttribute(t,e),bn.normalize(),t.setXYZ(e,bn.x,bn.y,bn.z)}toNonIndexed(){function t(l,h){let u=l.array,d=l.itemSize,f=l.normalized,p=new u.constructor(h.length*d),m=0,v=0;for(let w=0,g=h.length;w<g;w++){l.isInterleavedBufferAttribute?m=h[w]*l.data.stride+l.offset:m=h[w]*d;for(let x=0;x<d;x++)p[v++]=u[m++]}return new Si(p,d,f)}if(this.index===null)return oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let h=s[l],u=t(h,n);e.setAttribute(l,u)}let r=this.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++){let p=u[d],m=t(p,n);h.push(m)}e.morphAttributes[l]=h}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let u in h)h[u]!==void 0&&(t[u]=h[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let h in n){let u=n[h];t.data.attributes[h]=u.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let u=this.morphAttributes[h],d=[];for(let f=0,p=u.length;f<p;f++){let m=u[f];d.push(m.toJSON(t.data))}d.length>0&&(s[h]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let u in s){let d=s[u];this.setAttribute(u,d.clone(e))}let r=t.morphAttributes;for(let u in r){let d=[],f=r[u];for(let p=0,m=f.length;p<m;p++)d.push(f[p].clone(e));this.morphAttributes[u]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let u=0,d=a.length;u<d;u++){let f=a[u];this.addGroup(f.start,f.count,f.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Lh=new V,qm=new V,Ym=new xe,Kn=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Lh.subVectors(n,e).cross(qm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Lh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ym.getNormalMatrix(t),s=this.coplanarPoint(Lh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Zm=0,as=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=fa(),this.name="",this.type="Material",this.blending=ha,this.side=Gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jh,this.blendDst=Qh,this.blendEquation=ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=Jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hl,this.stencilZFail=hl,this.stencilZPass=hl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){oe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){oe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let h=r[l];delete h.metadata,a.push(h)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new _e().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Kn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Yt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Yt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var es=new V,Nh=new V,Yo=new V,Zo=new V,Ds=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,es)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=es.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(es.copy(this.origin).addScaledVector(this.direction,e),es.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Nh.copy(t).add(e).multiplyScalar(.5),Yo.copy(e).sub(t).normalize(),Zo.copy(this.origin).sub(Nh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Yo),l=Zo.dot(this.direction),h=-Zo.dot(Yo),u=Zo.lengthSq(),d=Math.abs(1-a*a),f,p,m,v;if(d>0)if(f=a*h-l,p=a*l-h,v=r*d,f>=0)if(p>=-v)if(p<=v){let w=1/d;f*=w,p*=w,m=f*(f+a*p+2*l)+p*(a*f+p+2*h)+u}else p=r,f=Math.max(0,-(a*p+l)),m=-f*f+p*(p+2*h)+u;else p=-r,f=Math.max(0,-(a*p+l)),m=-f*f+p*(p+2*h)+u;else p<=-v?(f=Math.max(0,-(-a*r+l)),p=f>0?-r:Math.min(Math.max(-r,-h),r),m=-f*f+p*(p+2*h)+u):p<=v?(f=0,p=Math.min(Math.max(-r,-h),r),m=p*(p+2*h)+u):(f=Math.max(0,-(a*r+l)),p=f>0?r:Math.min(Math.max(-r,-h),r),m=-f*f+p*(p+2*h)+u);else p=a>0?-r:r,f=Math.max(0,-(a*p+l)),m=-f*f+p*(p+2*h)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Nh).addScaledVector(Yo,p),m}intersectSphere(t,e){if(t.radius<0)return null;es.subVectors(t.center,this.origin);let n=es.dot(this.direction),s=es.dot(es)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,h=n+a;return h<0?null:l<0?this.at(h,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,h,u=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,p=this.origin;return u>=0?(n=(t.min.x-p.x)*u,s=(t.max.x-p.x)*u):(n=(t.max.x-p.x)*u,s=(t.min.x-p.x)*u),d>=0?(r=(t.min.y-p.y)*d,a=(t.max.y-p.y)*d):(r=(t.max.y-p.y)*d,a=(t.min.y-p.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(l=(t.min.z-p.z)*f,h=(t.max.z-p.z)*f):(l=(t.max.z-p.z)*f,h=(t.min.z-p.z)*f),n>h||l>s)||((l>n||n!==n)&&(n=l),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,es)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,h=l.x,u=l.y,d=l.z,f=t.x-a.x,p=t.y-a.y,m=t.z-a.z,v=e.x-a.x,w=e.y-a.y,g=e.z-a.z,x=n.x-a.x,R=n.y-a.y,D=n.z-a.z,C=Math.abs(h),U=Math.abs(u),I=Math.abs(d),y,T,$,q,J,tt,lt,G,at,ut,ot,St;if(C>=U&&C>=I?($=h,tt=f,at=v,St=x,h>=0?(y=u,T=d,q=p,J=m,lt=w,G=g,ut=R,ot=D):(y=d,T=u,q=m,J=p,lt=g,G=w,ut=D,ot=R)):U>=I?($=u,tt=p,at=w,St=R,u>=0?(y=d,T=h,q=m,J=f,lt=g,G=v,ut=D,ot=x):(y=h,T=d,q=f,J=m,lt=v,G=g,ut=x,ot=D)):($=d,tt=m,at=g,St=D,d>=0?(y=h,T=u,q=f,J=p,lt=v,G=w,ut=x,ot=R):(y=u,T=h,q=p,J=f,lt=w,G=v,ut=R,ot=x)),$===0)return null;let ht=y/$,xt=T/$,vt=1/$,te=q-ht*tt,me=J-xt*tt,pt=lt-ht*at,yt=G-xt*at,Dt=ut-ht*St,re=ot-xt*St,kt=Dt*yt-re*pt,ee=te*re-me*Dt,Me=pt*me-yt*te;if(s){if(kt<0||ee<0||Me<0)return null}else if((kt<0||ee<0||Me<0)&&(kt>0||ee>0||Me>0))return null;let ae=kt+ee+Me;if(ae===0)return null;let Se=vt*(kt*tt+ee*at+Me*St);return(ae>0?Se<0:Se>0)?null:this.at(Se/ae,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dn=class extends as{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.combine=tu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Fd=new Fe,ar=new Ds,Jo=new rs,Bd=new V,$o=new V,Ko=new V,jo=new V,Dh=new V,Qo=new V,kd=new V,tl=new V,ne=class extends mn{constructor(t=new En,e=new Dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(r&&l){Qo.set(0,0,0);for(let h=0,u=r.length;h<u;h++){let d=l[h],f=r[h];d!==0&&(Dh.fromBufferAttribute(f,t),a?Qo.addScaledVector(Dh,d):Qo.addScaledVector(Dh.sub(e),d))}e.add(Qo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(r),ar.copy(t.ray).recast(t.near),!(Jo.containsPoint(ar.origin)===!1&&(ar.intersectSphere(Jo,Bd)===null||ar.origin.distanceToSquared(Bd)>(t.far-t.near)**2))&&(Fd.copy(r).invert(),ar.copy(t.ray).applyMatrix4(Fd),!(n.boundingBox!==null&&ar.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ar)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,h=r.attributes.position,u=r.attributes.uv,d=r.attributes.uv1,f=r.attributes.normal,p=r.groups,m=r.drawRange;if(l!==null)if(Array.isArray(a))for(let v=0,w=p.length;v<w;v++){let g=p[v],x=a[g.materialIndex],R=Math.max(g.start,m.start),D=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let C=R,U=D;C<U;C+=3){let I=l.getX(C),y=l.getX(C+1),T=l.getX(C+2);s=el(this,x,t,n,u,d,f,I,y,T),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let v=Math.max(0,m.start),w=Math.min(l.count,m.start+m.count);for(let g=v,x=w;g<x;g+=3){let R=l.getX(g),D=l.getX(g+1),C=l.getX(g+2);s=el(this,a,t,n,u,d,f,R,D,C),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let v=0,w=p.length;v<w;v++){let g=p[v],x=a[g.materialIndex],R=Math.max(g.start,m.start),D=Math.min(h.count,Math.min(g.start+g.count,m.start+m.count));for(let C=R,U=D;C<U;C+=3){let I=C,y=C+1,T=C+2;s=el(this,x,t,n,u,d,f,I,y,T),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let v=Math.max(0,m.start),w=Math.min(h.count,m.start+m.count);for(let g=v,x=w;g<x;g+=3){let R=g,D=g+1,C=g+2;s=el(this,a,t,n,u,d,f,R,D,C),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Jm(i,t,e,n,s,r,a,l){let h;if(t.side===wn?h=n.intersectTriangle(a,r,s,!0,l):h=n.intersectTriangle(s,r,a,t.side===Gs,l),h===null)return null;tl.copy(l),tl.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(tl);return u<e.near||u>e.far?null:{distance:u,point:tl.clone(),object:i}}function el(i,t,e,n,s,r,a,l,h,u){i.getVertexPosition(l,$o),i.getVertexPosition(h,Ko),i.getVertexPosition(u,jo);let d=Jm(i,t,e,n,$o,Ko,jo,kd);if(d){let f=new V;Ns.getBarycoord(kd,$o,Ko,jo,f),s&&(d.uv=Ns.getInterpolatedAttribute(s,l,h,u,f,new Yt)),r&&(d.uv1=Ns.getInterpolatedAttribute(r,l,h,u,f,new Yt)),a&&(d.normal=Ns.getInterpolatedAttribute(a,l,h,u,f,new V),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let p={a:l,b:h,c:u,normal:new V,materialIndex:0};Ns.getNormal($o,Ko,jo,p.normal),d.face=p,d.barycoord=f}return d}var Qa=class extends zn{constructor(t=null,e=1,n=1,s,r,a,l,h,u=dn,d=dn,f,p){super(null,a,l,h,u,d,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var to=class extends Si{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Wr=new Fe,zd=new Fe,nl=[],Hd=new zi,$m=new Fe,Ba=new ne,ka=new rs,Us=class extends ne{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new to(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$m)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new zi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wr),Hd.copy(t.boundingBox).applyMatrix4(Wr),this.boundingBox.union(Hd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new rs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wr),ka.copy(t.boundingSphere).applyMatrix4(Wr),this.boundingSphere.union(ka)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ba.geometry=this.geometry,Ba.material=this.material,Ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ka.copy(this.boundingSphere),ka.applyMatrix4(n),t.ray.intersectsSphere(ka)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Wr),zd.multiplyMatrices(n,Wr),Ba.matrixWorld=zd,Ba.raycast(t,nl);for(let a=0,l=nl.length;a<l;a++){let h=nl[a];h.instanceId=r,h.object=this,e.push(h)}nl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new to(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qa(new Float32Array(s*this.count),s,this.count,ic,gi));let r=this.morphTexture.source.data.data,a=0;for(let u=0;u<n.length;u++)a+=n[u];let l=this.geometry.morphTargetsRelative?1:1-a,h=s*t;return r[h]=l,r.set(n,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},or=new rs,Km=new Yt(.5,.5),il=new V,Os=class{constructor(t=new Kn,e=new Kn,n=new Kn,s=new Kn,r=new Kn,a=new Kn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ui,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],h=r[2],u=r[3],d=r[4],f=r[5],p=r[6],m=r[7],v=r[8],w=r[9],g=r[10],x=r[11],R=r[12],D=r[13],C=r[14],U=r[15];if(s[0].setComponents(u-a,m-d,x-v,U-R).normalize(),s[1].setComponents(u+a,m+d,x+v,U+R).normalize(),s[2].setComponents(u+l,m+f,x+w,U+D).normalize(),s[3].setComponents(u-l,m-f,x-w,U-D).normalize(),n)s[4].setComponents(h,p,g,C).normalize(),s[5].setComponents(u-h,m-p,x-g,U-C).normalize();else if(s[4].setComponents(u-h,m-p,x-g,U-C).normalize(),e===ui)s[5].setComponents(u+h,m+p,x+g,U+C).normalize();else if(e===$r)s[5].setComponents(h,p,g,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),or.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),or.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(or)}intersectsSprite(t){or.center.set(0,0,0);let e=Km.distanceTo(t.center);return or.radius=.7071067811865476+e,or.applyMatrix4(t.matrixWorld),this.intersectsSphere(or)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(il.x=s.normal.x>0?t.max.x:t.min.x,il.y=s.normal.y>0?t.max.y:t.min.y,il.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(il)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gd=new Fe,El=class i{constructor(){this.coordinateSystem=ui,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Gd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Os),n[s].setFromProjectionMatrix(Gd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Os),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ia=class extends as{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},wl=new V,Tl=new V,Vd=new Fe,za=new Ds,sl=new rs,Uh=new V,Wd=new V,eo=class extends mn{constructor(t=new En,e=new ia){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)wl.fromBufferAttribute(e,s-1),Tl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=wl.distanceTo(Tl);t.setAttribute("lineDistance",new We(n,1))}else oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sl.copy(n.boundingSphere),sl.applyMatrix4(s),sl.radius+=r,t.ray.intersectsSphere(sl)===!1)return;Vd.copy(s).invert(),za.copy(t.ray).applyMatrix4(Vd);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=l*l,u=this.isLineSegments?2:1,d=n.index,p=n.attributes.position;if(d!==null){let m=Math.max(0,a.start),v=Math.min(d.count,a.start+a.count);for(let w=m,g=v-1;w<g;w+=u){let x=d.getX(w),R=d.getX(w+1),D=rl(this,t,za,h,x,R,w);D&&e.push(D)}if(this.isLineLoop){let w=d.getX(v-1),g=d.getX(m),x=rl(this,t,za,h,w,g,v-1);x&&e.push(x)}}else{let m=Math.max(0,a.start),v=Math.min(p.count,a.start+a.count);for(let w=m,g=v-1;w<g;w+=u){let x=rl(this,t,za,h,w,w+1,w);x&&e.push(x)}if(this.isLineLoop){let w=rl(this,t,za,h,v-1,m,v-1);w&&e.push(w)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function rl(i,t,e,n,s,r,a){let l=i.geometry.attributes.position;if(wl.fromBufferAttribute(l,s),Tl.fromBufferAttribute(l,r),e.distanceSqToSegment(wl,Tl,Uh,Wd)>n)return;Uh.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo(Uh);if(!(u<t.near||u>t.far))return{distance:u,point:Wd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var no=class extends zn{constructor(t=[],e=dr,n,s,r,a,l,h,u,d){super(t,e,n,s,r,a,l,h,u,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},di=class extends zn{constructor(t,e,n,s,r,a,l,h,u){super(t,e,n,s,r,a,l,h,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var os=class extends zn{constructor(t,e,n=wi,s,r,a,l=dn,h=dn,u,d=is,f=1){if(d!==is&&d!==us)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:f};super(p,s,r,a,l,h,d,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Qr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},io=class extends os{constructor(t,e=wi,n=dr,s,r,a=dn,l=dn,h,u=is){let d={width:t,height:t,depth:1},f=[d,d,d,d,d,d];super(t,t,e,n,s,r,a,l,h,u),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},so=class extends zn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ei=class i extends En{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let h=[],u=[],d=[],f=[],p=0,m=0;v("z","y","x",-1,-1,n,e,t,a,r,0),v("z","y","x",1,-1,n,e,-t,a,r,1),v("x","z","y",1,1,t,n,e,s,a,2),v("x","z","y",1,-1,t,n,-e,s,a,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(d,3)),this.setAttribute("uv",new We(f,2));function v(w,g,x,R,D,C,U,I,y,T,$){let q=C/y,J=U/T,tt=C/2,lt=U/2,G=I/2,at=y+1,ut=T+1,ot=0,St=0,ht=new V;for(let xt=0;xt<ut;xt++){let vt=xt*J-lt;for(let te=0;te<at;te++){let me=te*q-tt;ht[w]=me*R,ht[g]=vt*D,ht[x]=G,u.push(ht.x,ht.y,ht.z),ht[w]=0,ht[g]=0,ht[x]=I>0?1:-1,d.push(ht.x,ht.y,ht.z),f.push(te/y),f.push(1-xt/T),ot+=1}}for(let xt=0;xt<T;xt++)for(let vt=0;vt<y;vt++){let te=p+vt+at*xt,me=p+vt+at*(xt+1),pt=p+(vt+1)+at*(xt+1),yt=p+(vt+1)+at*xt;h.push(te,me,yt),h.push(me,pt,yt),St+=6}l.addGroup(m,St,$),m+=St,p+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var fi=class i extends En{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,l=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:h};let u=this;s=Math.floor(s),r=Math.floor(r);let d=[],f=[],p=[],m=[],v=0,w=[],g=n/2,x=0;R(),a===!1&&(t>0&&D(!0),e>0&&D(!1)),this.setIndex(d),this.setAttribute("position",new We(f,3)),this.setAttribute("normal",new We(p,3)),this.setAttribute("uv",new We(m,2));function R(){let C=new V,U=new V,I=0,y=(e-t)/n;for(let T=0;T<=r;T++){let $=[],q=T/r,J=q*(e-t)+t;for(let tt=0;tt<=s;tt++){let lt=tt/s,G=lt*h+l,at=Math.sin(G),ut=Math.cos(G);U.x=J*at,U.y=-q*n+g,U.z=J*ut,f.push(U.x,U.y,U.z),C.set(at,y,ut).normalize(),p.push(C.x,C.y,C.z),m.push(lt,1-q),$.push(v++)}w.push($)}for(let T=0;T<s;T++)for(let $=0;$<r;$++){let q=w[$][T],J=w[$+1][T],tt=w[$+1][T+1],lt=w[$][T+1];(t>0||$!==0)&&(d.push(q,J,lt),I+=3),(e>0||$!==r-1)&&(d.push(J,tt,lt),I+=3)}u.addGroup(x,I,0),x+=I}function D(C){let U=v,I=new Yt,y=new V,T=0,$=C===!0?t:e,q=C===!0?1:-1;for(let tt=1;tt<=s;tt++)f.push(0,g*q,0),p.push(0,q,0),m.push(.5,.5),v++;let J=v;for(let tt=0;tt<=s;tt++){let G=tt/s*h+l,at=Math.cos(G),ut=Math.sin(G);y.x=$*ut,y.y=g*q,y.z=$*at,f.push(y.x,y.y,y.z),p.push(0,q,0),I.x=at*.5+.5,I.y=ut*.5*q+.5,m.push(I.x,I.y),v++}for(let tt=0;tt<s;tt++){let lt=U+tt,G=J+tt;C===!0?d.push(G,G+1,lt):d.push(G+1,G,lt),T+=3}u.addGroup(x,T,C===!0?1:2),x+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},sa=class i extends fi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,t,e,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){oe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let l=0,h=r-1,u;for(;l<=h;)if(s=Math.floor(l+(h-l)/2),u=n[s]-a,u<0)l=s+1;else if(u>0)h=s-1;else{h=s;break}if(s=h,n[s]===a)return s/(r-1);let d=n[s],p=n[s+1]-d,m=(a-d)/p;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),h=e||(a.isVector2?new Yt:new V);return h.copy(l).sub(a).normalize(),h}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new V,s=[],r=[],a=[],l=new V,h=new Fe;for(let m=0;m<=t;m++){let v=m/t;s[m]=this.getTangentAt(v,new V)}r[0]=new V,a[0]=new V;let u=Number.MAX_VALUE,d=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);d<=u&&(u=d,n.set(1,0,0)),f<=u&&(u=f,n.set(0,1,0)),p<=u&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),l.crossVectors(s[m-1],s[m]),l.length()>Number.EPSILON){l.normalize();let v=Math.acos(be(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(h.makeRotationAxis(l,v))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(be(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(m=-m);for(let v=1;v<=t;v++)r[v].applyMatrix4(h.makeRotationAxis(s[v],m*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ro=class extends pi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=h}getPoint(t,e=new Yt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,h=this.aX+this.xRadius*Math.cos(l),u=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let d=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=h-this.aX,m=u-this.aY;h=p*d-m*f+this.aX,u=p*f+m*d+this.aY}return n.set(h,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Al=class extends ro{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function bu(){let i=0,t=0,e=0,n=0;function s(r,a,l,h){i=r,t=l,e=-3*r+3*a-2*l-h,n=2*r-2*a+l+h}return{initCatmullRom:function(r,a,l,h,u){s(a,l,u*(l-r),u*(h-a))},initNonuniformCatmullRom:function(r,a,l,h,u,d,f){let p=(a-r)/u-(l-r)/(u+d)+(l-a)/d,m=(l-a)/d-(h-a)/(d+f)+(h-l)/f;p*=d,m*=d,s(a,l,p,m)},calc:function(r){let a=r*r,l=a*r;return i+t*r+e*a+n*l}}}var Xd=new V,qd=new V,Oh=new bu,Fh=new bu,Bh=new bu,ei=class extends pi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new V){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,l=Math.floor(a),h=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:h===0&&l===r-1&&(l=r-2,h=1);let u,d;this.closed||l>0?u=s[(l-1)%r]:(qd.subVectors(s[0],s[1]).add(s[0]),u=qd);let f=s[l%r],p=s[(l+1)%r];if(this.closed||l+2<r?d=s[(l+2)%r]:(Xd.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Xd),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,v=Math.pow(u.distanceToSquared(f),m),w=Math.pow(f.distanceToSquared(p),m),g=Math.pow(p.distanceToSquared(d),m);w<1e-4&&(w=1),v<1e-4&&(v=w),g<1e-4&&(g=w),Oh.initNonuniformCatmullRom(u.x,f.x,p.x,d.x,v,w,g),Fh.initNonuniformCatmullRom(u.y,f.y,p.y,d.y,v,w,g),Bh.initNonuniformCatmullRom(u.z,f.z,p.z,d.z,v,w,g)}else this.curveType==="catmullrom"&&(Oh.initCatmullRom(u.x,f.x,p.x,d.x,this.tension),Fh.initCatmullRom(u.y,f.y,p.y,d.y,this.tension),Bh.initCatmullRom(u.z,f.z,p.z,d.z,this.tension));return n.set(Oh.calc(h),Fh.calc(h),Bh.calc(h)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Yd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,l=i*i,h=i*l;return(2*e-2*n+r+a)*h+(-3*e+3*n-2*r-a)*l+r*i+e}function jm(i,t){let e=1-i;return e*e*t}function Qm(i,t){return 2*(1-i)*i*t}function tg(i,t){return i*i*t}function Wa(i,t,e,n){return jm(i,t)+Qm(i,e)+tg(i,n)}function eg(i,t){let e=1-i;return e*e*e*t}function ng(i,t){let e=1-i;return 3*e*e*i*t}function ig(i,t){return 3*(1-i)*i*i*t}function sg(i,t){return i*i*i*t}function Xa(i,t,e,n,s){return eg(i,t)+ng(i,e)+ig(i,n)+sg(i,s)}var Rl=class extends pi{constructor(t=new Yt,e=new Yt,n=new Yt,s=new Yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Yt){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Xa(t,s.x,r.x,a.x,l.x),Xa(t,s.y,r.y,a.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Cl=class extends pi{constructor(t=new V,e=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Xa(t,s.x,r.x,a.x,l.x),Xa(t,s.y,r.y,a.y,l.y),Xa(t,s.z,r.z,a.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Pl=class extends pi{constructor(t=new Yt,e=new Yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Yt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Il=class extends pi{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ll=class extends pi{constructor(t=new Yt,e=new Yt,n=new Yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Yt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Wa(t,s.x,r.x,a.x),Wa(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ao=class extends pi{constructor(t=new V,e=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Wa(t,s.x,r.x,a.x),Wa(t,s.y,r.y,a.y),Wa(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nl=class extends pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Yt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),l=r-a,h=s[a===0?a:a-1],u=s[a],d=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Yd(l,h.x,u.x,d.x,f.x),Yd(l,h.y,u.y,d.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Yt().fromArray(s))}return this}},rg=Object.freeze({__proto__:null,ArcCurve:Al,CatmullRomCurve3:ei,CubicBezierCurve:Rl,CubicBezierCurve3:Cl,EllipseCurve:ro,LineCurve:Pl,LineCurve3:Il,QuadraticBezierCurve:Ll,QuadraticBezierCurve3:ao,SplineCurve:Nl});var ls=class i extends En{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),h=Math.floor(s),u=l+1,d=h+1,f=t/l,p=e/h,m=[],v=[],w=[],g=[];for(let x=0;x<d;x++){let R=x*p-a;for(let D=0;D<u;D++){let C=D*f-r;v.push(C,-R,0),w.push(0,0,1),g.push(D/l),g.push(1-x/h)}}for(let x=0;x<h;x++)for(let R=0;R<l;R++){let D=R+u*x,C=R+u*(x+1),U=R+1+u*(x+1),I=R+1+u*x;m.push(D,C,I),m.push(C,U,I)}this.setIndex(m),this.setAttribute("position",new We(v,3)),this.setAttribute("normal",new We(w,3)),this.setAttribute("uv",new We(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var cs=class i extends En{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let h=Math.min(a+l,Math.PI),u=0,d=[],f=new V,p=new V,m=[],v=[],w=[],g=[];for(let x=0;x<=n;x++){let R=[],D=x/n,C=a+D*l,U=t*Math.cos(C),I=Math.sqrt(t*t-U*U),y=0;x===0&&a===0?y=.5/e:x===n&&h===Math.PI&&(y=-.5/e);for(let T=0;T<=e;T++){let $=T/e,q=s+$*r;f.x=-I*Math.cos(q),f.y=U,f.z=I*Math.sin(q),v.push(f.x,f.y,f.z),p.copy(f).normalize(),w.push(p.x,p.y,p.z),g.push($+y,1-D),R.push(u++)}d.push(R)}for(let x=0;x<n;x++)for(let R=0;R<e;R++){let D=d[x][R+1],C=d[x][R],U=d[x+1][R],I=d[x+1][R+1];(x!==0||a>0)&&m.push(D,C,I),(x!==n-1||h<Math.PI)&&m.push(C,U,I)}this.setIndex(m),this.setAttribute("position",new We(v,3)),this.setAttribute("normal",new We(w,3)),this.setAttribute("uv",new We(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var lr=class i extends En{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let h=[],u=[],d=[],f=[],p=new V,m=new V,v=new V;for(let w=0;w<=n;w++){let g=a+w/n*l;for(let x=0;x<=s;x++){let R=x/s*r;m.x=(t+e*Math.cos(g))*Math.cos(R),m.y=(t+e*Math.cos(g))*Math.sin(R),m.z=e*Math.sin(g),u.push(m.x,m.y,m.z),p.x=t*Math.cos(R),p.y=t*Math.sin(R),v.subVectors(m,p).normalize(),d.push(v.x,v.y,v.z),f.push(x/s),f.push(w/n)}}for(let w=1;w<=n;w++)for(let g=1;g<=s;g++){let x=(s+1)*w+g-1,R=(s+1)*(w-1)+g-1,D=(s+1)*(w-1)+g,C=(s+1)*w+g;h.push(x,R,C),h.push(R,D,C)}this.setIndex(h),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(d,3)),this.setAttribute("uv",new We(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Hi=class i extends En{constructor(t=new ao(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new V,h=new V,u=new Yt,d=new V,f=[],p=[],m=[],v=[];w(),this.setIndex(v),this.setAttribute("position",new We(f,3)),this.setAttribute("normal",new We(p,3)),this.setAttribute("uv",new We(m,2));function w(){for(let D=0;D<e;D++)g(D);g(r===!1?e:0),R(),x()}function g(D){d=t.getPointAt(D/e,d);let C=a.normals[D],U=a.binormals[D];for(let I=0;I<=s;I++){let y=I/s*Math.PI*2,T=Math.sin(y),$=-Math.cos(y);h.x=$*C.x+T*U.x,h.y=$*C.y+T*U.y,h.z=$*C.z+T*U.z,h.normalize(),p.push(h.x,h.y,h.z),l.x=d.x+n*h.x,l.y=d.y+n*h.y,l.z=d.z+n*h.z,f.push(l.x,l.y,l.z)}}function x(){for(let D=1;D<=e;D++)for(let C=1;C<=s;C++){let U=(s+1)*(D-1)+(C-1),I=(s+1)*D+(C-1),y=(s+1)*D+C,T=(s+1)*(D-1)+C;v.push(U,I,T),v.push(I,y,T)}}function R(){for(let D=0;D<=e;D++)for(let C=0;C<=s;C++)u.x=D/e,u.y=C/s,m.push(u.x,u.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new rg[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function pr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Zd(s))s.isRenderTargetTexture?(oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Zd(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Un(i){let t={};for(let e=0;e<i.length;e++){let n=pr(i[e]);for(let s in n)t[s]=n[s]}return t}function Zd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ag(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Eu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ie.workingColorSpace}var Vf={clone:pr,merge:Un},og=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mi=class extends as{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=og,this.fragmentShader=lg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=pr(t.uniforms),this.uniformsGroups=ag(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new _e().setHex(s.value);break;case"v2":this.uniforms[n].value=new Yt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new tn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new xe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Fe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Dl=class extends mi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Xe=class extends as{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fc,this.normalScale=new Yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ul=class extends as{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ol=class extends as{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Xr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function al(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Fs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break e}a=e.length;break n}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fl=class extends Fs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hh,endingEnd:Hh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],h=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Gh:r=t,l=2*e-n;break;case Vh:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Gh:a=t,h=2*n-e;break;case Vh:a=1,h=n+s[1]-s[0];break;default:a=t-1,h=e}let u=(n-e)*.5,d=this.valueSize;this._weightPrev=u/(e-l),this._weightNext=u/(h-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=t*l,u=h-l,d=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,m=this._weightNext,v=(n-e)/(s-e),w=v*v,g=w*v,x=-p*g+2*p*w-p*v,R=(1+p)*g+(-1.5-2*p)*w+(-.5+p)*v+1,D=(-1-m)*g+(1.5+m)*w+.5*v,C=m*g-m*w;for(let U=0;U!==l;++U)r[U]=x*a[d+U]+R*a[u+U]+D*a[h+U]+C*a[f+U];return r}},Bl=class extends Fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=t*l,u=h-l,d=(n-e)/(s-e),f=1-d;for(let p=0;p!==l;++p)r[p]=a[u+p]*f+a[h+p]*d;return r}},kl=class extends Fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},zl=class extends Fs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=t*l,u=h-l,d=this.inTangents,f=this.outTangents;if(!d||!f){let v=(n-e)/(s-e),w=1-v;for(let g=0;g!==l;++g)r[g]=a[u+g]*w+a[h+g]*v;return r}let p=l*2,m=t-1;for(let v=0;v!==l;++v){let w=a[u+v],g=a[h+v],x=m*p+v*2,R=f[x],D=f[x+1],C=t*p+v*2,U=d[C],I=d[C+1],y=hg(n,e,R,U,s);r[v]=Wf(y,w,D,I,g)}return r}};function Wf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function cg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function hg(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=Wf(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let h=cg(r,t,e,n,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-l/h))}return r}var ni=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xr(e,this.TimeBufferType),this.values=Xr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Xr(t.times,Array),values:Xr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),al(t.settings)&&(n.settings={inTangents:Xr(t.settings.inTangents,Array),outTangents:Xr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new zl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case qa:e=this.InterpolantFactoryMethodDiscrete;break;case vl:e=this.InterpolantFactoryMethodLinear;break;case cl:e=this.InterpolantFactoryMethodSmooth;break;case zh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return oe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qa;case this.InterpolantFactoryMethodLinear:return vl;case this.InterpolantFactoryMethodSmooth:return cl;case this.InterpolantFactoryMethodBezier:return zh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;al(this.settings)&&(Jd(this.settings.inTangents,t),Jd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;al(this.settings)&&($d(this.settings.inTangents,t),$d(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(fe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(fe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let h=n[l];if(typeof h=="number"&&isNaN(h)){fe("KeyframeTrack: Time is not a valid number.",this,l,h),t=!1;break}if(a!==null&&a>h){fe("KeyframeTrack: Out of order keys.",this,l,h,a),t=!1;break}a=h}if(s!==void 0&&xm(s))for(let l=0,h=s.length;l!==h;++l){let u=s[l];if(isNaN(u)){fe("KeyframeTrack: Value is not a valid number.",this,l,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===cl,r=t.length-1,a=1;for(let l=1;l<r;++l){let h=!1,u=t[l],d=t[l+1];if(u!==d&&(l!==1||u!==t[0]))if(s)h=!0;else{let f=l*n,p=f-n,m=f+n;for(let v=0;v!==n;++v){let w=e[f+v];if(w!==e[p+v]||w!==e[m+v]){h=!0;break}}}if(h){if(l!==a){t[a]=t[l];let f=l*n,p=a*n;for(let m=0;m!==n;++m)e[p+m]=e[f+m]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,h=a*n,u=0;u!==n;++u)e[h+u]=e[l+u];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,al(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Jd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function $d(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ni.prototype.ValueTypeName="";ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=vl;var Bs=class extends ni{constructor(t,e,n){super(t,e,n)}};Bs.prototype.ValueTypeName="bool";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=qa;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Hl=class extends ni{constructor(t,e,n,s){super(t,e,n,s)}};Hl.prototype.ValueTypeName="color";var Gl=class extends ni{constructor(t,e,n,s){super(t,e,n,s)}};Gl.prototype.ValueTypeName="number";var Vl=class extends Fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=(n-e)/(s-e),u=t*l;for(let d=u+l;u!==d;u+=4)Qn.slerpFlat(r,0,a,u-l,a,u,h);return r}},oo=class extends ni{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Vl(this.times,this.values,this.getValueSize(),t)}};oo.prototype.ValueTypeName="quaternion";oo.prototype.InterpolantFactoryMethodSmooth=void 0;var ks=class extends ni{constructor(t,e,n){super(t,e,n)}};ks.prototype.ValueTypeName="string";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=qa;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Wl=class extends ni{constructor(t,e,n,s){super(t,e,n,s)}};Wl.prototype.ValueTypeName="vector";var Xl=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,h,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(d){l++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,l),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),h?h(d):d},this.setURLModifier=function(d){return h=d,this},this.addHandler=function(d,f){return u.push(d,f),this},this.removeHandler=function(d){let f=u.indexOf(d);return f!==-1&&u.splice(f,2),this},this.getHandler=function(d){for(let f=0,p=u.length;f<p;f+=2){let m=u[f],v=u[f+1];if(m.global&&(m.lastIndex=0),m.test(d))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xf=new Xl,ql=class{constructor(t){this.manager=t!==void 0?t:Xf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ql.DEFAULT_MATERIAL_NAME="__DEFAULT";var lo=class extends mn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ra=class extends lo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},kh=new Fe,Kd=new V,jd=new V,Yl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Yt(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Os,this._frameExtents=new Yt(1,1),this._viewportCount=1,this._viewports=[new tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Kd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Kd),jd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(jd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){kh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(kh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,h=s?s.x/r.x:0,u=s?s.y/r.y:0;t.coordinateSystem===$r||t.reversedDepth?e.set(.5*a,0,0,.5*a+h,0,.5*l,0,.5*l+u,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+h,0,.5*l,0,.5*l+u,0,0,.5,.5,0,0,0,1),e.multiply(kh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ol=new V,ll=new Qn,Bi=new V,co=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ol,ll,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ol,ll,Bi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ol,ll,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ol,ll,Bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ls=new V,Qd=new Yt,tf=new Yt,Bn=class extends co{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=jr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ga*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return jr*2*Math.atan(Math.tan(Ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ls.x,Ls.y).multiplyScalar(-t/Ls.z),Ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ls.x,Ls.y).multiplyScalar(-t/Ls.z)}getViewSize(t,e){return this.getViewBounds(t,Qd,tf),e.subVectors(tf,Qd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ga*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/h,e-=a.offsetY*n/u,s*=a.width/h,n*=a.height/u}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ho=class extends co{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,l-=d*this.view.offsetY,h=l-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Wh=class extends Yl{constructor(){super(new ho(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},aa=class extends lo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new Wh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var qr=-90,Yr=1,oa=class extends mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Bn(qr,Yr,t,e);s.layers=this.layers,this.add(s);let r=new Bn(qr,Yr,t,e);r.layers=this.layers,this.add(r);let a=new Bn(qr,Yr,t,e);a.layers=this.layers,this.add(a);let l=new Bn(qr,Yr,t,e);l.layers=this.layers,this.add(l);let h=new Bn(qr,Yr,t,e);h.layers=this.layers,this.add(h);let u=new Bn(qr,Yr,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,h]=e;for(let u of e)this.remove(u);if(t===ui)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===$r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,h,u,d]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let w=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),n.texture.mipmapsAutoUpdate=w,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(f,p,m),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Zl=class extends Bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var wu="\\[\\]\\.:\\/",ug=new RegExp("["+wu+"]","g"),Tu="[^"+wu+"]",dg="[^"+wu.replace("\\.","")+"]",fg=/((?:WC+[\/:])*)/.source.replace("WC",Tu),pg=/(WCOD+)?/.source.replace("WCOD",dg),mg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tu),gg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tu),xg=new RegExp("^"+fg+pg+mg+gg+"$"),_g=["material","materials","bones","map"],Xh=class{constructor(t,e,n){let s=n||Ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ug,"")}static parseTrackName(t){let e=xg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_g.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let h=n(l.children);if(h)return h}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===u){u=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[s];if(a===void 0){let u=e.nodeName;fe("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ke.Composite=Xh;Ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ke.prototype.GetterByBindingType=[Ke.prototype._getValue_direct,Ke.prototype._getValue_array,Ke.prototype._getValue_arrayElement,Ke.prototype._getValue_toArray];Ke.prototype.SetterByBindingTypeAndVersioning=[[Ke.prototype._setValue_direct,Ke.prototype._setValue_direct_setNeedsUpdate,Ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_array,Ke.prototype._setValue_array_setNeedsUpdate,Ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_arrayElement,Ke.prototype._setValue_arrayElement_setNeedsUpdate,Ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_fromArray,Ke.prototype._setValue_fromArray_setNeedsUpdate,Ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tv=new Float32Array(1);var ef=new Fe,uo=class{constructor(t,e,n=0,s=1/0){this.ray=new Ds(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ta,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):fe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ef.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ef),this}intersectObject(t,e=!0,n=[]){return qh(t,this,n,e),n.sort(nf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)qh(t[s],this,n,e);return n.sort(nf),n}};function nf(i,t){return i.distance-t.distance}function qh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)qh(r[a],t,e,!0)}}var la=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=be(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(be(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Yh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var fo=class extends bi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Au(i,t,e,n){let s=yg(n);switch(e){case du:return i*t;case ic:return i*t/s.components*s.byteLength;case sc:return i*t/s.components*s.byteLength;case Vs:return i*t*2/s.components*s.byteLength;case rc:return i*t*2/s.components*s.byteLength;case fu:return i*t*3/s.components*s.byteLength;case Ai:return i*t*4/s.components*s.byteLength;case ac:return i*t*4/s.components*s.byteLength;case go:case xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _o:case yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lc:case hc:return Math.max(i,16)*Math.max(t,8)/4;case oc:case cc:return Math.max(i,8)*Math.max(t,8)/2;case uc:case dc:case pc:case mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fc:case vo:case gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _c:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case yc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case vc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case bc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case wc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Cc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Pc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ic:case Lc:case Nc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Dc:case Uc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Mo:case Oc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yg(i){switch(i){case Wn:case lu:return{byteLength:1,components:1};case da:case cu:case Ti:return{byteLength:2,components:1};case ec:case nc:return{byteLength:2,components:4};case wi:case tc:case gi:return{byteLength:4,components:1};case hu:case uu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jl}}));typeof window<"u"&&(window.__THREE__?oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jl);function fp(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function vg(i){let t=new WeakMap;function e(l,h){let u=l.array,d=l.usage,f=u.byteLength,p=i.createBuffer();i.bindBuffer(h,p),i.bufferData(h,u,d),l.onUploadCallback();let m;if(u instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=i.HALF_FLOAT;else if(u instanceof Uint16Array)l.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=i.SHORT;else if(u instanceof Uint32Array)m=i.UNSIGNED_INT;else if(u instanceof Int32Array)m=i.INT;else if(u instanceof Int8Array)m=i.BYTE;else if(u instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,h,u){let d=h.array,f=h.updateRanges;if(i.bindBuffer(u,l),f.length===0)i.bufferSubData(u,0,d);else{f.sort((m,v)=>m.start-v.start);let p=0;for(let m=1;m<f.length;m++){let v=f[p],w=f[m];w.start<=v.start+v.count+1?v.count=Math.max(v.count,w.start+w.count-v.start):(++p,f[p]=w)}f.length=p+1;for(let m=0,v=f.length;m<v;m++){let w=f[m];i.bufferSubData(u,w.start*d.BYTES_PER_ELEMENT,d,w.start,w.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(i.deleteBuffer(h.buffer),t.delete(l))}function a(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,h),u.version=l.version}}return{get:s,remove:r,update:a}}var Mg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sg=`#ifdef USE_ALPHAHASH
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
#endif`,bg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Eg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ag=`#ifdef USE_AOMAP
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
#endif`,Rg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cg=`#ifdef USE_BATCHING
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
#endif`,Pg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ig=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ng=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dg=`#ifdef USE_IRIDESCENCE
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
#endif`,Ug=`#ifdef USE_BUMPMAP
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
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Wg=`#define PI 3.141592653589793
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
} // validated`,Xg=`vec3 transformedNormal = objectNormal;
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
#endif`,qg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$g="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jg=`#ifdef USE_ENVMAP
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
#endif`,Qg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,t0=`#ifdef USE_ENVMAP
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
#endif`,e0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,s0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,r0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,a0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,o0=`#ifdef USE_GRADIENTMAP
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
}`,l0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,c0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,u0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,d0=`#ifdef USE_ENVMAP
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
#endif`,f0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,m0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,g0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,x0=`PhysicalMaterial material;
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
#endif`,_0=`uniform sampler2D dfgLUT;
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
}`,y0=`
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
#endif`,v0=`#if defined( RE_IndirectDiffuse )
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
#endif`,M0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,S0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,b0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,E0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,A0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,R0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,C0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,P0=`#if defined( USE_POINTS_UV )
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
#endif`,I0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,L0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,N0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,D0=`#if defined( USE_MORPHCOLORS )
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
#endif`,U0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O0=`#ifdef USE_MORPHTARGETS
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
#endif`,F0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,k0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,V0=`#ifdef USE_NORMALMAP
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
#endif`,W0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,X0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,q0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Y0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,K0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,j0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Q0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ex=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rx=`float getShadowMask() {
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
}`,ax=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ox=`#ifdef USE_SKINNING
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
#endif`,lx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cx=`#ifdef USE_SKINNING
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
#endif`,hx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ux=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,px=`#ifdef USE_TRANSMISSION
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
#endif`,mx=`#ifdef USE_TRANSMISSION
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
#endif`,gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mx=`uniform sampler2D t2D;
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
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bx=`uniform float backgroundBlurriness;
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
}`,Ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tx=`#include <common>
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
}`,Ax=`#if DEPTH_PACKING == 3200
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
}`,Rx=`#define DISTANCE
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
}`,Cx=`#define DISTANCE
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
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ix=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lx=`uniform float scale;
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
}`,Nx=`uniform vec3 diffuse;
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
}`,Dx=`#include <common>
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
}`,Ux=`uniform vec3 diffuse;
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
}`,Ox=`#define LAMBERT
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
}`,Fx=`#define LAMBERT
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
}`,Bx=`#define MATCAP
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
}`,kx=`#define MATCAP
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
}`,zx=`#define NORMAL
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
}`,Hx=`#define NORMAL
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
}`,Gx=`#define PHONG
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
}`,Vx=`#define PHONG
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
}`,Wx=`#define STANDARD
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
}`,Xx=`#define STANDARD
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
}`,qx=`#define TOON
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
}`,Yx=`#define TOON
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
}`,Zx=`uniform float size;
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
}`,Jx=`uniform vec3 diffuse;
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
}`,$x=`#include <common>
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
}`,Kx=`uniform vec3 color;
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
}`,jx=`uniform float rotation;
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
}`,Qx=`uniform vec3 diffuse;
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
}`,Ee={alphahash_fragment:Mg,alphahash_pars_fragment:Sg,alphamap_fragment:bg,alphamap_pars_fragment:Eg,alphatest_fragment:wg,alphatest_pars_fragment:Tg,aomap_fragment:Ag,aomap_pars_fragment:Rg,batching_pars_vertex:Cg,batching_vertex:Pg,begin_vertex:Ig,beginnormal_vertex:Lg,bsdfs:Ng,iridescence_fragment:Dg,bumpmap_pars_fragment:Ug,clipping_planes_fragment:Og,clipping_planes_pars_fragment:Fg,clipping_planes_pars_vertex:Bg,clipping_planes_vertex:kg,color_fragment:zg,color_pars_fragment:Hg,color_pars_vertex:Gg,color_vertex:Vg,common:Wg,defaultnormal_vertex:Xg,displacementmap_pars_vertex:qg,displacementmap_vertex:Yg,emissivemap_fragment:Zg,emissivemap_pars_fragment:Jg,colorspace_fragment:$g,colorspace_pars_fragment:Kg,envmap_fragment:jg,envmap_common_pars_fragment:Qg,envmap_pars_fragment:t0,envmap_pars_vertex:e0,envmap_physical_pars_fragment:d0,envmap_vertex:n0,fog_vertex:i0,fog_pars_vertex:s0,fog_fragment:r0,fog_pars_fragment:a0,gradientmap_pars_fragment:o0,lightmap_pars_fragment:l0,lights_lambert_fragment:c0,lights_lambert_pars_fragment:h0,lights_pars_begin:u0,lights_toon_fragment:f0,lights_toon_pars_fragment:p0,lights_phong_fragment:m0,lights_phong_pars_fragment:g0,lights_physical_fragment:x0,lights_physical_pars_fragment:_0,lights_fragment_begin:y0,lights_fragment_maps:v0,lights_fragment_end:M0,lightprobes_pars_fragment:S0,logdepthbuf_fragment:b0,logdepthbuf_pars_fragment:E0,logdepthbuf_pars_vertex:w0,logdepthbuf_vertex:T0,map_fragment:A0,map_pars_fragment:R0,map_particle_fragment:C0,map_particle_pars_fragment:P0,metalnessmap_fragment:I0,metalnessmap_pars_fragment:L0,morphinstance_vertex:N0,morphcolor_vertex:D0,morphnormal_vertex:U0,morphtarget_pars_vertex:O0,morphtarget_vertex:F0,normal_fragment_begin:B0,normal_fragment_maps:k0,normal_pars_fragment:z0,normal_pars_vertex:H0,normal_vertex:G0,normalmap_pars_fragment:V0,clearcoat_normal_fragment_begin:W0,clearcoat_normal_fragment_maps:X0,clearcoat_pars_fragment:q0,iridescence_pars_fragment:Y0,opaque_fragment:Z0,packing:J0,premultiplied_alpha_fragment:$0,project_vertex:K0,dithering_fragment:j0,dithering_pars_fragment:Q0,roughnessmap_fragment:tx,roughnessmap_pars_fragment:ex,shadowmap_pars_fragment:nx,shadowmap_pars_vertex:ix,shadowmap_vertex:sx,shadowmask_pars_fragment:rx,skinbase_vertex:ax,skinning_pars_vertex:ox,skinning_vertex:lx,skinnormal_vertex:cx,specularmap_fragment:hx,specularmap_pars_fragment:ux,tonemapping_fragment:dx,tonemapping_pars_fragment:fx,transmission_fragment:px,transmission_pars_fragment:mx,uv_pars_fragment:gx,uv_pars_vertex:xx,uv_vertex:_x,worldpos_vertex:yx,background_vert:vx,background_frag:Mx,backgroundCube_vert:Sx,backgroundCube_frag:bx,cube_vert:Ex,cube_frag:wx,depth_vert:Tx,depth_frag:Ax,distance_vert:Rx,distance_frag:Cx,equirect_vert:Px,equirect_frag:Ix,linedashed_vert:Lx,linedashed_frag:Nx,meshbasic_vert:Dx,meshbasic_frag:Ux,meshlambert_vert:Ox,meshlambert_frag:Fx,meshmatcap_vert:Bx,meshmatcap_frag:kx,meshnormal_vert:zx,meshnormal_frag:Hx,meshphong_vert:Gx,meshphong_frag:Vx,meshphysical_vert:Wx,meshphysical_frag:Xx,meshtoon_vert:qx,meshtoon_frag:Yx,points_vert:Zx,points_frag:Jx,shadow_vert:$x,shadow_frag:Kx,sprite_vert:jx,sprite_frag:Qx},Gt={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},Wi={basic:{uniforms:Un([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:Ee.meshbasic_vert,fragmentShader:Ee.meshbasic_frag},lambert:{uniforms:Un([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new _e(0)},envMapIntensity:{value:1}}]),vertexShader:Ee.meshlambert_vert,fragmentShader:Ee.meshlambert_frag},phong:{uniforms:Un([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphong_vert,fragmentShader:Ee.meshphong_frag},standard:{uniforms:Un([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag},toon:{uniforms:Un([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new _e(0)}}]),vertexShader:Ee.meshtoon_vert,fragmentShader:Ee.meshtoon_frag},matcap:{uniforms:Un([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:Ee.meshmatcap_vert,fragmentShader:Ee.meshmatcap_frag},points:{uniforms:Un([Gt.points,Gt.fog]),vertexShader:Ee.points_vert,fragmentShader:Ee.points_frag},dashed:{uniforms:Un([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ee.linedashed_vert,fragmentShader:Ee.linedashed_frag},depth:{uniforms:Un([Gt.common,Gt.displacementmap]),vertexShader:Ee.depth_vert,fragmentShader:Ee.depth_frag},normal:{uniforms:Un([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:Ee.meshnormal_vert,fragmentShader:Ee.meshnormal_frag},sprite:{uniforms:Un([Gt.sprite,Gt.fog]),vertexShader:Ee.sprite_vert,fragmentShader:Ee.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ee.background_vert,fragmentShader:Ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:Ee.backgroundCube_vert,fragmentShader:Ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ee.cube_vert,fragmentShader:Ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ee.equirect_vert,fragmentShader:Ee.equirect_frag},distance:{uniforms:Un([Gt.common,Gt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ee.distance_vert,fragmentShader:Ee.distance_frag},shadow:{uniforms:Un([Gt.lights,Gt.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:Ee.shadow_vert,fragmentShader:Ee.shadow_frag}};Wi.physical={uniforms:Un([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag};var Bc={r:0,b:0,g:0},t_=new Fe,pp=new xe;pp.set(-1,0,0,0,1,0,0,0,1);function e_(i,t,e,n,s,r){let a=new _e(0),l=s===!0?0:1,h,u,d=null,f=0,p=null;function m(R){let D=R.isScene===!0?R.background:null;if(D&&D.isTexture){let C=R.backgroundBlurriness>0;D=t.get(D,C)}return D}function v(R){let D=!1,C=m(R);C===null?g(a,l):C&&C.isColor&&(g(C,1),D=!0);let U=i.xr.getEnvironmentBlendMode();U==="additive"?e.buffers.color.setClear(0,0,0,1,r):U==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||D)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(R,D){let C=m(D);C&&C.isCubeTexture?(u===void 0&&(u=new ne(new Ei(1,1,1),new mi({name:"BackgroundCubeMaterial",uniforms:pr(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(U,I,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=C,u.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(t_.makeRotationFromEuler(D.backgroundRotation)).transpose(),C.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(pp),u.material.toneMapped=Ie.getTransfer(C.colorSpace)!==He,(d!==C||f!==C.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,d=C,f=C.version,p=i.toneMapping),u.layers.enableAll(),R.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(h===void 0&&(h=new ne(new ls(2,2),new mi({name:"BackgroundMaterial",uniforms:pr(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:Gs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=C,h.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,h.material.toneMapped=Ie.getTransfer(C.colorSpace)!==He,C.matrixAutoUpdate===!0&&C.updateMatrix(),h.material.uniforms.uvTransform.value.copy(C.matrix),(d!==C||f!==C.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=C,f=C.version,p=i.toneMapping),h.layers.enableAll(),R.unshift(h,h.geometry,h.material,0,0,null))}function g(R,D){R.getRGB(Bc,Eu(i)),e.buffers.color.setClear(Bc.r,Bc.g,Bc.b,D,r)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(R,D=1){a.set(R),l=D,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(R){l=R,g(a,l)},render:v,addToRenderList:w,dispose:x}}function n_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function l(J,tt,lt,G,at){let ut=!1,ot=f(J,G,lt,tt);r!==ot&&(r=ot,u(r.object)),ut=m(J,G,lt,at),ut&&v(J,G,lt,at),at!==null&&t.update(at,i.ELEMENT_ARRAY_BUFFER),(ut||a)&&(a=!1,C(J,tt,lt,G),at!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(at).buffer))}function h(){return i.createVertexArray()}function u(J){return i.bindVertexArray(J)}function d(J){return i.deleteVertexArray(J)}function f(J,tt,lt,G){let at=G.wireframe===!0,ut=n[tt.id];ut===void 0&&(ut={},n[tt.id]=ut);let ot=J.isInstancedMesh===!0?J.id:0,St=ut[ot];St===void 0&&(St={},ut[ot]=St);let ht=St[lt.id];ht===void 0&&(ht={},St[lt.id]=ht);let xt=ht[at];return xt===void 0&&(xt=p(h()),ht[at]=xt),xt}function p(J){let tt=[],lt=[],G=[];for(let at=0;at<e;at++)tt[at]=0,lt[at]=0,G[at]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:tt,enabledAttributes:lt,attributeDivisors:G,object:J,attributes:{},index:null}}function m(J,tt,lt,G){let at=r.attributes,ut=tt.attributes,ot=0,St=lt.getAttributes();for(let ht in St)if(St[ht].location>=0){let vt=at[ht],te=ut[ht];if(te===void 0&&(ht==="instanceMatrix"&&J.instanceMatrix&&(te=J.instanceMatrix),ht==="instanceColor"&&J.instanceColor&&(te=J.instanceColor)),vt===void 0||vt.attribute!==te||te&&vt.data!==te.data)return!0;ot++}return r.attributesNum!==ot||r.index!==G}function v(J,tt,lt,G){let at={},ut=tt.attributes,ot=0,St=lt.getAttributes();for(let ht in St)if(St[ht].location>=0){let vt=ut[ht];vt===void 0&&(ht==="instanceMatrix"&&J.instanceMatrix&&(vt=J.instanceMatrix),ht==="instanceColor"&&J.instanceColor&&(vt=J.instanceColor));let te={};te.attribute=vt,vt&&vt.data&&(te.data=vt.data),at[ht]=te,ot++}r.attributes=at,r.attributesNum=ot,r.index=G}function w(){let J=r.newAttributes;for(let tt=0,lt=J.length;tt<lt;tt++)J[tt]=0}function g(J){x(J,0)}function x(J,tt){let lt=r.newAttributes,G=r.enabledAttributes,at=r.attributeDivisors;lt[J]=1,G[J]===0&&(i.enableVertexAttribArray(J),G[J]=1),at[J]!==tt&&(i.vertexAttribDivisor(J,tt),at[J]=tt)}function R(){let J=r.newAttributes,tt=r.enabledAttributes;for(let lt=0,G=tt.length;lt<G;lt++)tt[lt]!==J[lt]&&(i.disableVertexAttribArray(lt),tt[lt]=0)}function D(J,tt,lt,G,at,ut,ot){ot===!0?i.vertexAttribIPointer(J,tt,lt,at,ut):i.vertexAttribPointer(J,tt,lt,G,at,ut)}function C(J,tt,lt,G){w();let at=G.attributes,ut=lt.getAttributes(),ot=tt.defaultAttributeValues;for(let St in ut){let ht=ut[St];if(ht.location>=0){let xt=at[St];if(xt===void 0&&(St==="instanceMatrix"&&J.instanceMatrix&&(xt=J.instanceMatrix),St==="instanceColor"&&J.instanceColor&&(xt=J.instanceColor)),xt!==void 0){let vt=xt.normalized,te=xt.itemSize,me=t.get(xt);if(me===void 0)continue;let pt=me.buffer,yt=me.type,Dt=me.bytesPerElement,re=yt===i.INT||yt===i.UNSIGNED_INT||xt.gpuType===tc;if(xt.isInterleavedBufferAttribute){let kt=xt.data,ee=kt.isInterleavedBuffer===!0?kt.stride:kt.itemSize,Me=xt.offset;if(kt.isInstancedInterleavedBuffer||kt.isInstancedBufferAttribute){for(let ae=0;ae<ht.locationSize;ae++)x(ht.location+ae,kt.meshPerAttribute);J.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=kt.meshPerAttribute*kt.count)}else for(let ae=0;ae<ht.locationSize;ae++)g(ht.location+ae);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let ae=0;ae<ht.locationSize;ae++)D(ht.location+ae,te/ht.locationSize,yt,vt,ee*Dt,(Me+te/ht.locationSize*ae)*Dt,re)}else{if(xt.isInstancedBufferAttribute){for(let kt=0;kt<ht.locationSize;kt++)x(ht.location+kt,xt.meshPerAttribute);J.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let kt=0;kt<ht.locationSize;kt++)g(ht.location+kt);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let kt=0;kt<ht.locationSize;kt++)D(ht.location+kt,te/ht.locationSize,yt,vt,te*Dt,te/ht.locationSize*kt*Dt,re)}}else if(ot!==void 0){let vt=ot[St];if(vt!==void 0)switch(vt.length){case 2:i.vertexAttrib2fv(ht.location,vt);break;case 3:i.vertexAttrib3fv(ht.location,vt);break;case 4:i.vertexAttrib4fv(ht.location,vt);break;default:i.vertexAttrib1fv(ht.location,vt)}}}}R()}function U(){$();for(let J in n){let tt=n[J];for(let lt in tt){let G=tt[lt];for(let at in G){let ut=G[at];for(let ot in ut)d(ut[ot].object),delete ut[ot];delete G[at]}}delete n[J]}}function I(J){if(n[J.id]===void 0)return;let tt=n[J.id];for(let lt in tt){let G=tt[lt];for(let at in G){let ut=G[at];for(let ot in ut)d(ut[ot].object),delete ut[ot];delete G[at]}}delete n[J.id]}function y(J){for(let tt in n){let lt=n[tt];for(let G in lt){let at=lt[G];if(at[J.id]===void 0)continue;let ut=at[J.id];for(let ot in ut)d(ut[ot].object),delete ut[ot];delete at[J.id]}}}function T(J){for(let tt in n){let lt=n[tt],G=J.isInstancedMesh===!0?J.id:0,at=lt[G];if(at!==void 0){for(let ut in at){let ot=at[ut];for(let St in ot)d(ot[St].object),delete ot[St];delete at[ut]}delete lt[G],Object.keys(lt).length===0&&delete n[tt]}}}function $(){q(),a=!0,r!==s&&(r=s,u(r.object))}function q(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:$,resetDefaultState:q,dispose:U,releaseStatesOfGeometry:I,releaseStatesOfObject:T,releaseStatesOfProgram:y,initAttributes:w,enableAttribute:g,disableUnusedAttributes:R}}function i_(i,t,e){let n;function s(h){n=h}function r(h,u){i.drawArrays(n,h,u),e.update(u,n,1)}function a(h,u,d){d!==0&&(i.drawArraysInstanced(n,h,u,d),e.update(u,n,d))}function l(h,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,u,0,d);let p=0;for(let m=0;m<d;m++)p+=u[m];e.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function s_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Ai&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(y){let T=y===Ti&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Wn&&y!==gi&&!T&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",d=h(u);d!==u&&(oe("WebGLRenderer:",u,"not supported, using",d,"instead."),u=d);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),R=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),D=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=i.getParameter(i.MAX_SAMPLES),I=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:v,maxTextureSize:w,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:R,maxVaryings:D,maxFragmentUniforms:C,maxSamples:U,samples:I}}function r_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Kn,l=new xe,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let m=f.length!==0||p||n!==0||s;return s=p,n=f.length,m},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=d(f,p,0)},this.setState=function(f,p,m){let v=f.clippingPlanes,w=f.clipIntersection,g=f.clipShadows,x=i.get(f);if(!s||v===null||v.length===0||r&&!g)r?d(null):u();else{let R=r?0:n,D=R*4,C=x.clippingState||null;h.value=C,C=d(v,p,D,m);for(let U=0;U!==D;++U)C[U]=e[U];x.clippingState=C,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=R}};function u(){h.value!==e&&(h.value=e,h.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(f,p,m,v){let w=f!==null?f.length:0,g=null;if(w!==0){if(g=h.value,v!==!0||g===null){let x=m+w*4,R=p.matrixWorldInverse;l.getNormalMatrix(R),(g===null||g.length<x)&&(g=new Float32Array(x));for(let D=0,C=m;D!==w;++D,C+=4)a.copy(f[D]).applyMatrix4(R,l),a.normal.toArray(g,C),g[C+3]=a.constant}h.value=g,h.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,g}}var Eo=class extends ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new no(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ei(5,5,5),r=new mi({name:"CubemapFromEquirect",uniforms:pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:hr});r.uniforms.tEquirect.value=e;let a=new ne(s,r),l=e.minFilter;return e.minFilter===hs&&(e.minFilter=kn),new oa(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},qf=256,a_=3,o_=20,mp=256,gp=16,l_=3,c_=new V,h_=new _e,ma=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new oa(1,10,null),this._boxMesh=new ne(new Ei(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=c_}=r,h=this._renderer;this._setSize(a);let u=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let f=h.autoClear,p=h.autoClearColor,m=h.autoClearDepth,v=h.autoClearStencil,w=t.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,w===null&&(t.background=h.getClearColor(h_));let g=new oa(n,s,d);return g.position.copy(l),g.update(h,t),h.autoClear=f,h.autoClearColor=p,h.autoClearDepth=m,h.autoClearStencil=v,t.background=w,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(u,e)),this._applyPMREM(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(qf,vu(t))}_fromTexture(t,e){t.mapping===dr||t.mapping===ua?this._setSize(t.image.length===0?qf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Yf(t,!1,!1),n=Math.log2(t)-a_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Yf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===dr||t.mapping===ua?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=u_(),this._integrationMaterial=d_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/gp);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-l_)r.roughness.value=l,this._renderCube(t,a,this._integrationMaterial);else{let h=l>0?Math.log2(e)+.5*Math.log2(6/(mp*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=h,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=f_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Yf(i,t,e){return new Eo(i,{minFilter:hs,generateMipmaps:t,type:Ti,colorSpace:Ya,depthBuffer:e})}function wo(i,t,e){return new mi({name:i,uniforms:t,vertexShader:Ee.cube_vert,fragmentShader:e,side:wn,blending:hr,depthTest:!1,depthWrite:!1})}function u_(){return wo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mp}u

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
	`)}function d_(){return wo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gp}},`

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
	`)}function f_(){return wo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${o_}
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
	`)}function Zf(){return wo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Jf(){return wo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function p_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(p,m=!1){return p==null?null:m?a(p):r(p)}function r(p){if(p&&p.isTexture){let m=p.mapping;if(m===Kl||m===jl)if(t.has(p)){let v=t.get(p).texture;return l(v,p.mapping)}else{let v=p.image;if(v&&v.height>0){let w=new Eo(v.height);return w.fromEquirectangularTexture(i,p),t.set(p,w),p.addEventListener("dispose",u),l(w.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let m=p.mapping,v=m===Kl||m===jl,w=m===dr||m===ua;if(v||w){let g=e.get(p),x=g!==void 0?g.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==x)return n===null&&(n=new ma(i)),g=v?n.fromEquirectangular(p,g):n.fromCubemap(p,g),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),g.texture;if(g!==void 0)return g.texture;{let R=p.image;return v&&R&&R.height>0||w&&R&&h(R)?(n===null&&(n=new ma(i)),g=v?n.fromEquirectangular(p):n.fromCubemap(p),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),p.addEventListener("dispose",d),g.texture):null}}}return p}function l(p,m){return m===Kl?p.mapping=dr:m===jl&&(p.mapping=ua),p}function h(p){let m=0,v=6;for(let w=0;w<v;w++)p[w]!==void 0&&m++;return m===v}function u(p){let m=p.target;m.removeEventListener("dispose",u);let v=t.get(m);v!==void 0&&(t.delete(m),v.dispose())}function d(p){let m=p.target;m.removeEventListener("dispose",d);let v=e.get(m);v!==void 0&&(e.delete(m),v.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function m_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ha("WebGLRenderer: "+n+" extension not supported."),s}}}function g_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function l(v){h(v.target)}function h(v){v.index!==null&&t.remove(v.index);for(let g in v.attributes)t.remove(v.attributes[g]);v.removeEventListener("dispose",l),delete s[v.id],a.unregister(v);let w=r.get(v);w&&(t.remove(w),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,e.memory.geometries--}function u(v,w){return s[w.id]!==void 0||(w.addEventListener("dispose",l),s[w.id]=new WeakRef(w),a.register(w,w.id,w),e.memory.geometries++),w}function d(v){let w=v.attributes;for(let g in w)t.update(w[g],i.ARRAY_BUFFER)}function f(v){let w=v.index,g=v.attributes.position,x=0;if(g===void 0)return;let R=w!==null?w.array.length:g.array.length/3-1,D=g.count>=65535?ja:Ka,C=new D(Math.ceil(R/3)*6,1),U=C.array;if(w!==null){let y=w.array;x=w.version;for(let T=0,$=0;T<R;T+=3){let q=y[T+0],J=y[T+1],tt=y[T+2];U[$++]=q,U[$++]=J,U[$++]=J,U[$++]=tt,U[$++]=tt,U[$++]=q}}else{x=g.version;for(let y=0,T=0;y<R;y+=3){let $=y+0,q=y+1,J=y+2;U[T++]=$,U[T++]=q,U[T++]=q,U[T++]=J,U[T++]=J,U[T++]=$}}C.version=x;let I=r.get(v);I&&t.remove(I),r.set(v,C)}function p(v){let w=r.get(v);if(w){let g=v.index;g!==null&&w.version<g.version&&f(v)}else f(v);return r.get(v)}function m(){for(let v in s){let w=s[v].deref();w!==void 0&&h(w)}}return{get:u,update:d,getWireframeAttribute:p,dispose:m}}function x_(i,t,e){let n;function s(f){n=f}let r,a;function l(f){r=f.type,a=f.bytesPerElement}function h(f,p){i.drawElements(n,p,r,f*a),e.update(p,n,1)}function u(f,p,m){m!==0&&(i.drawElementsInstanced(n,p,r,f*a,m),e.update(p,n,m))}function d(f,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,m);let w=0;for(let g=0;g<m;g++)w+=p[g];e.update(w,n,1)}this.setMode=s,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function __(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:fe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function y_(i,t,e){let n=new WeakMap,s=new tn;function r(a,l,h){let u=a.morphTargetInfluences,d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=d!==void 0?d.length:0,p=n.get(l);if(p===void 0||p.count!==f){let $=function(){y.dispose(),n.delete(l),l.removeEventListener("dispose",$)};p!==void 0&&p.texture.dispose();let m=l.morphAttributes.position!==void 0,v=l.morphAttributes.normal!==void 0,w=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],x=l.morphAttributes.normal||[],R=l.morphAttributes.color||[],D=0;m===!0&&(D=1),v===!0&&(D=2),w===!0&&(D=3);let C=l.attributes.position.count*D,U=1;C>t.maxTextureSize&&(U=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);let I=new Float32Array(C*U*4*f),y=new $a(I,C,U,f);y.type=gi,y.needsUpdate=!0;let T=D*4;for(let q=0;q<f;q++){let J=g[q],tt=x[q],lt=R[q],G=C*U*4*q;for(let at=0;at<J.count;at++){let ut=at*T;m===!0&&(s.fromBufferAttribute(J,at),I[G+ut+0]=s.x,I[G+ut+1]=s.y,I[G+ut+2]=s.z,I[G+ut+3]=0),v===!0&&(s.fromBufferAttribute(tt,at),I[G+ut+4]=s.x,I[G+ut+5]=s.y,I[G+ut+6]=s.z,I[G+ut+7]=0),w===!0&&(s.fromBufferAttribute(lt,at),I[G+ut+8]=s.x,I[G+ut+9]=s.y,I[G+ut+10]=s.z,I[G+ut+11]=lt.itemSize===4?s.w:1)}}p={count:f,texture:y,size:new Yt(C,U)},n.set(l,p),l.addEventListener("dispose",$)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let w=0;w<u.length;w++)m+=u[w];let v=l.morphTargetsRelative?1:1-m;h.getUniforms().setValue(i,"morphTargetBaseInfluence",v),h.getUniforms().setValue(i,"morphTargetInfluences",u)}h.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),h.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function v_(i,t,e,n,s){let r=new WeakMap;function a(u){let d=s.render.frame,f=u.geometry,p=t.get(u,f);if(r.get(p)!==d&&(t.update(p),r.set(p,d)),u.isInstancedMesh&&(u.hasEventListener("dispose",h)===!1&&u.addEventListener("dispose",h),r.get(u)!==d&&(e.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,i.ARRAY_BUFFER),r.set(u,d))),u.isSkinnedMesh){let m=u.skeleton;r.get(m)!==d&&(m.update(),r.set(m,d))}return p}function l(){r=new WeakMap}function h(u){let d=u.target;d.removeEventListener("dispose",h),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:l}}var M_={[eu]:"LINEAR_TONE_MAPPING",[nu]:"REINHARD_TONE_MAPPING",[iu]:"CINEON_TONE_MAPPING",[po]:"ACES_FILMIC_TONE_MAPPING",[ru]:"AGX_TONE_MAPPING",[au]:"NEUTRAL_TONE_MAPPING",[su]:"CUSTOM_TONE_MAPPING"};function S_(i,t,e,n,s,r){let a=new ti(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,h=null,u=null,d=new En;d.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new We([0,2,0,0,2,0],2));let f=new Dl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new ne(d,f),m=new ho(-1,1,1,-1,0,1),v=null,w=null,g=!1,x,R=null,D=[],C=!1;this.setSize=function(U,I){a.setSize(U,I),l!==null&&l.setSize(U,I),h!==null&&h.setSize(U,I);for(let y=0;y<D.length;y++){let T=D[y];T.setSize&&T.setSize(U,I)}},this.setEffects=function(U){D=U,C=D.length>0&&D[0].isRenderPass===!0;let I=a.width,y=a.height;D.length>0&&l===null&&(l=new ti(I,y,{type:Ti,depthBuffer:!1,stencilBuffer:!1}),h=new ti(I,y,{type:Ti,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&D.some($=>$.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&u===null&&(u=new os(I,y),r===!0&&(u.format=us,u.type=fr)),a.dispose(),a.depthTexture=T?u:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let $=0;$<D.length;$++){let q=D[$];q.setSize&&q.setSize(I,y),T&&q.needsDepthTexture===!0&&q.setDepthTexture&&q.setDepthTexture(u)}},this.begin=function(U,I){if(g||U.toneMapping===Gi&&D.length===0)return!1;if(R=I,I!==null){let y=I.width,T=I.height;(a.width!==y||a.height!==T)&&this.setSize(y,T)}return C===!1&&U.setRenderTarget(a),x=U.toneMapping,U.toneMapping=Gi,!0},this.hasRenderPass=function(){return C},this.end=function(U,I){U.toneMapping=x,g=!0;let y=a,T=l;for(let $=0;$<D.length;$++){let q=D[$];q.enabled!==!1&&(q.render(U,T,y,I),q.needsSwap!==!1&&(y=T,T=T===l?h:l))}if(v!==U.outputColorSpace||w!==U.toneMapping){v=U.outputColorSpace,w=U.toneMapping,f.defines={},Ie.getTransfer(v)===He&&(f.defines.SRGB_TRANSFER="");let $=M_[w];$&&(f.defines[$]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=y.texture,U.setRenderTarget(R),U.render(p,m),R=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),d.dispose(),f.dispose()}}var xp=new zn,_p=new os(1,1),yp=new io(1),vp=new $a,Mp=new bl,Sp=new no,$f=[],Kf=[],jf=new Float32Array(16),Qf=new Float32Array(9),tp=new Float32Array(4);function ga(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=$f[s];if(r===void 0&&(r=new Float32Array(s),$f[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function gn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function xn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Hc(i,t){let e=Kf[t];e===void 0&&(e=new Int32Array(t),Kf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function b_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function E_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2fv(this.addr,t),xn(e,t)}}function w_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gn(e,t))return;i.uniform3fv(this.addr,t),xn(e,t)}}function T_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4fv(this.addr,t),xn(e,t)}}function A_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;tp.set(n),i.uniformMatrix2fv(this.addr,!1,tp),xn(e,n)}}function R_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;Qf.set(n),i.uniformMatrix3fv(this.addr,!1,Qf),xn(e,n)}}function C_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;jf.set(n),i.uniformMatrix4fv(this.addr,!1,jf),xn(e,n)}}function P_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function I_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2iv(this.addr,t),xn(e,t)}}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;i.uniform3iv(this.addr,t),xn(e,t)}}function N_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4iv(this.addr,t),xn(e,t)}}function D_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function U_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2uiv(this.addr,t),xn(e,t)}}function O_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;i.uniform3uiv(this.addr,t),xn(e,t)}}function F_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4uiv(this.addr,t),xn(e,t)}}function Gc(i){return i.version===0&&(i.compareFunction=gu,i.needsUpdate=!0),i}function B_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Gc(_p):r=xp,e.setTexture2D(t||r,s)}function k_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Mp,s)}function z_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Gc(yp):r=Sp,e.setTextureCube(t||r,s)}function H_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||vp,s)}function G_(i){switch(i){case 5126:return b_;case 35664:return E_;case 35665:return w_;case 35666:return T_;case 35674:return A_;case 35675:return R_;case 35676:return C_;case 5124:case 35670:return P_;case 35667:case 35671:return I_;case 35668:case 35672:return L_;case 35669:case 35673:return N_;case 5125:return D_;case 36294:return U_;case 36295:return O_;case 36296:return F_;case 35678:case 36198:case 36298:case 36306:case 35682:return B_;case 35679:case 36299:case 36307:return k_;case 35680:case 36300:case 36308:case 36293:return z_;case 36289:case 36303:case 36311:case 36292:return H_}}function V_(i,t){i.uniform1fv(this.addr,t)}function W_(i,t){let e=ga(t,this.size,2);i.uniform2fv(this.addr,e)}function X_(i,t){let e=ga(t,this.size,3);i.uniform3fv(this.addr,e)}function q_(i,t){let e=ga(t,this.size,4);i.uniform4fv(this.addr,e)}function Y_(i,t){let e=ga(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Z_(i,t){let e=ga(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function J_(i,t){let e=ga(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function $_(i,t){i.uniform1iv(this.addr,t)}function K_(i,t){i.uniform2iv(this.addr,t)}function j_(i,t){i.uniform3iv(this.addr,t)}function Q_(i,t){i.uniform4iv(this.addr,t)}function ty(i,t){i.uniform1uiv(this.addr,t)}function ey(i,t){i.uniform2uiv(this.addr,t)}function ny(i,t){i.uniform3uiv(this.addr,t)}function iy(i,t){i.uniform4uiv(this.addr,t)}function sy(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Gc(_p):a=xp;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function ry(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Mp,r[a])}function ay(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Gc(yp):a=Sp;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function oy(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||vp,r[a])}function ly(i){switch(i){case 5126:return V_;case 35664:return W_;case 35665:return X_;case 35666:return q_;case 35674:return Y_;case 35675:return Z_;case 35676:return J_;case 5124:case 35670:return $_;case 35667:case 35671:return K_;case 35668:case 35672:return j_;case 35669:case 35673:return Q_;case 5125:return ty;case 36294:return ey;case 36295:return ny;case 36296:return iy;case 35678:case 36198:case 36298:case 36306:case 35682:return sy;case 35679:case 36299:case 36307:return ry;case 35680:case 36300:case 36308:case 36293:return ay;case 36289:case 36303:case 36311:case 36292:return oy}}var Pu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=G_(e.type)}},Iu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ly(e.type)}},Lu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Ru=/(\w+)(\])?(\[|\.)?/g;function ep(i,t){i.seq.push(t),i.map[t.id]=t}function cy(i,t,e){let n=i.name,s=n.length;for(Ru.lastIndex=0;;){let r=Ru.exec(n),a=Ru.lastIndex,l=r[1],h=r[2]==="]",u=r[3];if(h&&(l=l|0),u===void 0||u==="["&&a+2===s){ep(e,u===void 0?new Pu(l,i,t):new Iu(l,i,t));break}else{let f=e.map[l];f===void 0&&(f=new Lu(l),ep(e,f)),e=f}}}var pa=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),h=t.getUniformLocation(e,l.name);cy(l,h,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],h=n[l.id];h.needsUpdate!==!1&&l.setValue(t,h.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function np(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var hy=37297,uy=0;function dy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var ip=new xe;function fy(i){Ie._getMatrix(ip,Ie.workingColorSpace,i);let t=`mat3( ${ip.elements.map(e=>e.toFixed(4))} )`;switch(Ie.getTransfer(i)){case Za:return[t,"LinearTransferOETF"];case He:return[t,"sRGBTransferOETF"];default:return oe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function sp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+dy(i.getShaderSource(t),l)}else return r}function py(i,t){let e=fy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var my={[eu]:"Linear",[nu]:"Reinhard",[iu]:"Cineon",[po]:"ACESFilmic",[ru]:"AgX",[au]:"Neutral",[su]:"Custom"};function gy(i,t){let e=my[t];return e===void 0?(oe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var kc=new V;function xy(){Ie.getLuminanceCoefficients(kc);let i=kc.x.toFixed(4),t=kc.y.toFixed(4),e=kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _y(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bo).join(`
`)}function yy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function bo(i){return i!==""}function rp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ap(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var My=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nu(i){return i.replace(My,Sy)}function Sy(i,t){let e=Ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Nu(e)}var by=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function op(i){return i.replace(by,Ey)}function Ey(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var wy={[cr]:"SHADOWMAP_TYPE_PCF",[ca]:"SHADOWMAP_TYPE_VSM"};function Ty(i){return wy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ay={[ua]:"ENVMAP_MODE_REFRACTION"};function Ry(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ay[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Cy={[tu]:"ENVMAP_BLENDING_MULTIPLY",[Ef]:"ENVMAP_BLENDING_MIX",[wf]:"ENVMAP_BLENDING_ADD"};function Py(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Cy[i.combine]||"ENVMAP_BLENDING_NONE"}function Iy(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,h=Ty(e),u=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Ry(e),f=Py(e),p=_y(e),m=yy(r),v=s.createProgram(),w,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(w=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(bo).join(`
`),w.length>0&&(w+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(bo).join(`
`),g.length>0&&(g+=`
`)):(w=[lp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bo).join(`
`),g=[lp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Gi?"#define TONE_MAPPING":"",e.toneMapping!==Gi?Ee.tonemapping_pars_fragment:"",e.toneMapping!==Gi?gy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ee.colorspace_pars_fragment,py("linearToOutputTexel",e.outputColorSpace),xy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(bo).join(`
`)),a=Nu(a),a=rp(a,e),a=ap(a,e),l=Nu(l),l=rp(l,e),l=ap(l,e),a=op(a),l=op(l),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,w=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,g=["#define varying in",e.glslVersion===xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let R=x+w+a,D=x+g+l,C=np(s,s.VERTEX_SHADER,R),U=np(s,s.FRAGMENT_SHADER,D);s.attachShader(v,C),s.attachShader(v,U),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function I(q){if(i.debug.checkShaderErrors){let J=s.getProgramInfoLog(v)||"",tt=s.getShaderInfoLog(C)||"",lt=s.getShaderInfoLog(U)||"",G=J.trim(),at=tt.trim(),ut=lt.trim(),ot=!0,St=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(ot=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,C,U);else{let ht=sp(s,C,"vertex"),xt=sp(s,U,"fragment");fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+q.name+`
Material Type: `+q.type+`

Program Info Log: `+G+`
`+ht+`
`+xt)}else G!==""?oe("WebGLProgram: Program Info Log:",G):(at===""||ut==="")&&(St=!1);St&&(q.diagnostics={runnable:ot,programLog:G,vertexShader:{log:at,prefix:w},fragmentShader:{log:ut,prefix:g}})}s.deleteShader(C),s.deleteShader(U),y=new pa(s,v),T=vy(s,v)}let y;this.getUniforms=function(){return y===void 0&&I(this),y};let T;this.getAttributes=function(){return T===void 0&&I(this),T};let $=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return $===!1&&($=s.getProgramParameter(v,hy)),$},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=uy++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=U,this}var Ly=0,Du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Uu(t),e.set(t,n)),n}},Uu=class{constructor(t){this.id=Ly++,this.code=t,this.usedTimes=0}};function Ny(i){return i===Vs||i===vo||i===Mo}function Dy(i,t,e,n,s,r){let a=new ta,l=new Du,h=new Set,u=[],d=new Map,f=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return h.add(y),y===0?"uv":`uv${y}`}function v(y,T,$,q,J,tt){let lt=q.fog,G=J.geometry,at=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?q.environment:null,ut=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,ot=t.get(y.envMap||at,ut),St=p[y.type],ht=n.precision;y.precision!==null&&(ht=n.getMaxPrecision(y.precision),ht!==y.precision&&oe("WebGLProgram.getParameters:",y.precision,"not supported, using",ht,"instead."));let xt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,vt=xt!==void 0?xt.length:0,te=0;G.morphAttributes.position!==void 0&&(te=1),G.morphAttributes.normal!==void 0&&(te=2),G.morphAttributes.color!==void 0&&(te=3);let me,pt,yt,Dt;if(St){let At=Wi[St];me=At.vertexShader,pt=At.fragmentShader}else{me=y.vertexShader,pt=y.fragmentShader;let At=l.getVertexShaderStage(y),Le=l.getFragmentShaderStage(y);l.update(y,At,Le),yt=At.id,Dt=Le.id}let re=i.getRenderTarget(),kt=i.state.buffers.depth.getReversed(),ee=J.isInstancedMesh===!0,Me=J.isBatchedMesh===!0,ae=!!y.map,Se=!!y.matcap,zt=!!ot,Qt=zt&&ot.isPMREMTexture===!0,$e=!!y.aoMap,sn=!!y.lightMap,yn=!!y.bumpMap&&y.wireframe===!1,ke=!!y.normalMap,Tn=!!y.displacementMap,en=!!y.emissiveMap,On=!!y.metalnessMap,Xt=!!y.roughnessMap,Fn=y.anisotropy>0,k=y.clearcoat>0,we=y.diffuseRoughness>0,Ce=y.dispersion>0,Ue=y.retroreflectivity>0,Rt=y.iridescence>0,qe=y.sheen>0,ie=y.transmission>0,le=Fn&&!!y.anisotropyMap,P=k&&!!y.clearcoatMap,S=k&&!!y.clearcoatNormalMap,nt=k&&!!y.clearcoatRoughnessMap,bt=we&&!!y.diffuseRoughnessMap,gt=Rt&&!!y.iridescenceMap,It=Rt&&!!y.iridescenceThicknessMap,Ut=qe&&!!y.sheenColorMap,ft=qe&&!!y.sheenRoughnessMap,it=!!y.specularMap,dt=!!y.specularColorMap,L=!!y.specularIntensityMap,st=ie&&!!y.transmissionMap,ct=ie&&!!y.thicknessMap,Lt=!!y.gradientMap,wt=!!y.alphaMap,Pt=y.alphaTest>0,Tt=!!y.alphaHash,Vt=!!y.extensions,Mt=Gi;y.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Mt=i.toneMapping);let se=Qt?ot.isCompressedCubeTexture?ot.image[0].mipmaps:ot.mipmaps:null,he={shaderID:St,shaderType:y.type,shaderName:y.name,vertexShader:me,fragmentShader:pt,defines:y.defines,customVertexShaderID:yt,customFragmentShaderID:Dt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:ht,batching:Me,batchingColor:Me&&J._colorsTexture!==null,instancing:ee,instancingColor:ee&&J.instanceColor!==null,instancingMorph:ee&&J.morphTexture!==null,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Ie.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:ae,matcap:Se,envMap:zt,envMapMode:zt&&ot.mapping,envMapPMREM:Qt,envMapMaxLod:Qt?se.length-1:null,envMapSize:Qt?se[0].width:null,aoMap:$e,lightMap:sn,bumpMap:yn,normalMap:ke,displacementMap:Tn,emissiveMap:en,normalMapObjectSpace:ke&&y.normalMapType===Rf,normalMapTangentSpace:ke&&y.normalMapType===Fc,packedNormalMap:ke&&y.normalMapType===Fc&&Ny(y.normalMap.format),metalnessMap:On,roughnessMap:Xt,anisotropy:Fn,anisotropyMap:le,clearcoat:k,clearcoatMap:P,clearcoatNormalMap:S,clearcoatRoughnessMap:nt,diffuseRoughness:we,diffuseRoughnessMap:bt,dispersion:Ce,retroreflection:Ue,iridescence:Rt,iridescenceMap:gt,iridescenceThicknessMap:It,sheen:qe,sheenColorMap:Ut,sheenRoughnessMap:ft,specularMap:it,specularColorMap:dt,specularIntensityMap:L,transmission:ie,transmissionMap:st,thicknessMap:ct,gradientMap:Lt,opaque:y.transparent===!1&&y.blending===ha&&y.alphaToCoverage===!1,alphaMap:wt,alphaTest:Pt,alphaHash:Tt,combine:y.combine,mapUv:ae&&m(y.map.channel),aoMapUv:$e&&m(y.aoMap.channel),lightMapUv:sn&&m(y.lightMap.channel),bumpMapUv:yn&&m(y.bumpMap.channel),normalMapUv:ke&&m(y.normalMap.channel),displacementMapUv:Tn&&m(y.displacementMap.channel),emissiveMapUv:en&&m(y.emissiveMap.channel),metalnessMapUv:On&&m(y.metalnessMap.channel),roughnessMapUv:Xt&&m(y.roughnessMap.channel),anisotropyMapUv:le&&m(y.anisotropyMap.channel),clearcoatMapUv:P&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:S&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&m(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:bt&&m(y.diffuseRoughnessMap.channel),iridescenceMapUv:gt&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:It&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:ft&&m(y.sheenRoughnessMap.channel),specularMapUv:it&&m(y.specularMap.channel),specularColorMapUv:dt&&m(y.specularColorMap.channel),specularIntensityMapUv:L&&m(y.specularIntensityMap.channel),transmissionMapUv:st&&m(y.transmissionMap.channel),thicknessMapUv:ct&&m(y.thicknessMap.channel),alphaMapUv:wt&&m(y.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ke||Fn),vertexNormals:!!G.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!G.attributes.uv&&(ae||wt),fog:!!lt,useFog:y.fog===!0,fogExp2:!!lt&&lt.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||G.attributes.normal===void 0&&ke===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:kt,skinning:J.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:te,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:tt.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&$.length>0,shadowMapType:i.shadowMap.type,toneMapping:Mt,decodeVideoTexture:ae&&y.map.isVideoTexture===!0&&Ie.getTransfer(y.map.colorSpace)===He,decodeVideoTextureEmissive:en&&y.emissiveMap.isVideoTexture===!0&&Ie.getTransfer(y.emissiveMap.colorSpace)===He,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Hn,flipSided:y.side===wn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Vt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&y.extensions.multiDraw===!0||Me)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return he.vertexUv1s=h.has(1),he.vertexUv2s=h.has(2),he.vertexUv3s=h.has(3),h.clear(),he}function w(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let $ in y.defines)T.push($),T.push(y.defines[$]);return y.isRawShaderMaterial===!1&&(g(T,y),x(T,y),T.push(i.outputColorSpace)),T.push(y.customProgramCacheKey),T.join()}function g(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapPMREM),y.push(T.envMapMaxLod),y.push(T.envMapSize),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.diffuseRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.numSunLights),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numSunLightShadows),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbes),y.push(T.numLightProbeGrids),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function x(y,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function R(y){let T=p[y.type],$;if(T){let q=Wi[T];$=Vf.clone(q.uniforms)}else $=y.uniforms;return $}function D(y,T){let $=d.get(T);return $!==void 0?++$.usedTimes:($=new Iy(i,T,y,s),u.push($),d.set(T,$)),$}function C(y){if(--y.usedTimes===0){let T=u.indexOf(y);u[T]=u[u.length-1],u.pop(),d.delete(y.cacheKey),y.destroy()}}function U(y){l.remove(y)}function I(){l.dispose()}return{getParameters:v,getProgramCacheKey:w,getUniforms:R,acquireProgram:D,releaseProgram:C,releaseShaderCache:U,programs:u,dispose:I}}function Uy(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,h){i.get(a)[l]=h}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Oy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function cp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function hp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(p){let m=0;return p.isInstancedMesh&&(m+=2),p.isSkinnedMesh&&(m+=1),m}function l(p,m,v,w,g,x){let R=i[t];return R===void 0?(R={id:p.id,object:p,geometry:m,material:v,materialVariant:a(p),groupOrder:w,renderOrder:p.renderOrder,z:g,group:x},i[t]=R):(R.id=p.id,R.object=p,R.geometry=m,R.material=v,R.materialVariant=a(p),R.groupOrder=w,R.renderOrder=p.renderOrder,R.z=g,R.group=x),t++,R}function h(p,m,v,w,g,x,R){R.reversedDepth===!0&&(g=-g);let D=l(p,m,v,w,g,x);v.transmission>0?n.push(D):v.transparent===!0?s.push(D):e.push(D)}function u(p,m,v,w,g,x){let R=l(p,m,v,w,g,x);v.transmission>0?n.unshift(R):v.transparent===!0?s.unshift(R):e.unshift(R)}function d(p,m){e.length>1&&e.sort(p||Oy),n.length>1&&n.sort(m||cp),s.length>1&&s.sort(m||cp)}function f(){for(let p=t,m=i.length;p<m;p++){let v=i[p];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:h,unshift:u,finish:f,sort:d}}function Fy(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new hp,i.set(n,[a])):s>=r.length?(a=new hp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function By(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new _e};break;case"SpotLight":e={position:new V,direction:new V,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new _e,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":e={color:new _e,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function ky(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var zy=0;function Hy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Gy(i){let t=new By,e=ky(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new V);let s=new V,r=new Fe,a=new Fe;function l(u){let d=0,f=0,p=0;for(let tt=0;tt<9;tt++)n.probe[tt].set(0,0,0);let m=0,v=0,w=0,g=0,x=0,R=0,D=0,C=0,U=0,I=0,y=0,T=0,$=0,q=0;u.sort(Hy);for(let tt=0,lt=u.length;tt<lt;tt++){let G=u[tt],at=G.color,ut=G.intensity,ot=G.distance,St=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===Vs?St=G.shadow.map.texture:St=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)d+=at.r*ut,f+=at.g*ut,p+=at.b*ut;else if(G.isLightProbe){for(let ht=0;ht<9;ht++)n.probe[ht].addScaledVector(G.sh.coefficients[ht],ut);q++}else if(G.isSunLight){let ht=t.get(G);if(ht.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let xt=G.shadow,vt=e.get(G);vt.shadowIntensity=xt.intensity,vt.shadowBias=xt.bias,vt.shadowNormalBias=xt.normalBias,vt.shadowRadius=xt.radius,vt.shadowMapSize.copy(xt.mapSize).multiply(xt.getFrameExtents()),n.sunShadow[v]=vt,n.sunShadowMap[v]=St;let te=xt.getViewportCount();for(let me=0;me<te;me++)n.sunShadowMatrix[w+me]=xt.getMatrix(me),n.sunShadowCascade[w+me]=xt._cascadeData[me];w+=te,v++}n.sun[m]=ht,m++}else if(G.isDirectionalLight){let ht=t.get(G);if(ht.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let xt=G.shadow,vt=e.get(G);vt.shadowIntensity=xt.intensity,vt.shadowBias=xt.bias,vt.shadowNormalBias=xt.normalBias,vt.shadowRadius=xt.radius,vt.shadowMapSize=xt.mapSize,n.directionalShadow[g]=vt,n.directionalShadowMap[g]=St,n.directionalShadowMatrix[g]=G.shadow.matrix,U++}n.directional[g]=ht,g++}else if(G.isSpotLight){let ht=t.get(G);ht.position.setFromMatrixPosition(G.matrixWorld),ht.color.copy(at).multiplyScalar(ut),ht.distance=ot,ht.coneCos=Math.cos(G.angle),ht.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),ht.decay=G.decay,n.spot[R]=ht;let xt=G.shadow;if(G.map&&(n.spotLightMap[T]=G.map,T++,xt.updateMatrices(G),G.castShadow&&$++),n.spotLightMatrix[R]=xt.matrix,G.castShadow){let vt=e.get(G);vt.shadowIntensity=xt.intensity,vt.shadowBias=xt.bias,vt.shadowNormalBias=xt.normalBias,vt.shadowRadius=xt.radius,vt.shadowMapSize=xt.mapSize,n.spotShadow[R]=vt,n.spotShadowMap[R]=St,y++}R++}else if(G.isRectAreaLight){let ht=t.get(G);ht.color.copy(at).multiplyScalar(ut),ht.halfWidth.set(G.width*.5,0,0),ht.halfHeight.set(0,G.height*.5,0),n.rectArea[D]=ht,D++}else if(G.isPointLight){let ht=t.get(G);if(ht.color.copy(G.color).multiplyScalar(G.intensity),ht.distance=G.distance,ht.decay=G.decay,G.castShadow){let xt=G.shadow,vt=e.get(G);vt.shadowIntensity=xt.intensity,vt.shadowBias=xt.bias,vt.shadowNormalBias=xt.normalBias,vt.shadowRadius=xt.radius,vt.shadowMapSize=xt.mapSize,vt.shadowCameraNear=xt.camera.near,vt.shadowCameraFar=xt.camera.far,n.pointShadow[x]=vt,n.pointShadowMap[x]=St,n.pointShadowMatrix[x]=G.shadow.matrix,I++}n.point[x]=ht,x++}else if(G.isHemisphereLight){let ht=t.get(G);ht.skyColor.copy(G.color).multiplyScalar(ut),ht.groundColor.copy(G.groundColor).multiplyScalar(ut),n.hemi[C]=ht,C++}}D>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Gt.LTC_FLOAT_1,n.rectAreaLTC2=Gt.LTC_FLOAT_2):(n.rectAreaLTC1=Gt.LTC_HALF_1,n.rectAreaLTC2=Gt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=f,n.ambient[2]=p;let J=n.hash;(J.sunLength!==m||J.directionalLength!==g||J.pointLength!==x||J.spotLength!==R||J.rectAreaLength!==D||J.hemiLength!==C||J.numSunShadows!==v||J.numDirectionalShadows!==U||J.numPointShadows!==I||J.numSpotShadows!==y||J.numSpotMaps!==T||J.numLightProbes!==q)&&(n.sun.length=m,n.directional.length=g,n.spot.length=R,n.rectArea.length=D,n.point.length=x,n.hemi.length=C,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=w,n.sunShadowCascade.length=w,n.directionalShadow.length=U,n.directionalShadowMap.length=U,n.directionalShadowMatrix.length=U,n.pointShadow.length=I,n.pointShadowMap.length=I,n.pointShadowMatrix.length=I,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+T-$,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=$,n.numLightProbes=q,J.sunLength=m,J.directionalLength=g,J.pointLength=x,J.spotLength=R,J.rectAreaLength=D,J.hemiLength=C,J.numSunShadows=v,J.numDirectionalShadows=U,J.numPointShadows=I,J.numSpotShadows=y,J.numSpotMaps=T,J.numLightProbes=q,n.version=zy++)}function h(u,d){let f=0,p=0,m=0,v=0,w=0,g=0,x=d.matrixWorldInverse;for(let R=0,D=u.length;R<D;R++){let C=u[R];if(C.isSunLight){let U=n.sun[f];U.direction.setFromMatrixPosition(C.matrixWorld),U.direction.transformDirection(x),f++}else if(C.isDirectionalLight){let U=n.directional[p];U.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),U.direction.sub(s),U.direction.transformDirection(x),p++}else if(C.isSpotLight){let U=n.spot[v];U.position.setFromMatrixPosition(C.matrixWorld),U.position.applyMatrix4(x),U.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),U.direction.sub(s),U.direction.transformDirection(x),v++}else if(C.isRectAreaLight){let U=n.rectArea[w];U.position.setFromMatrixPosition(C.matrixWorld),U.position.applyMatrix4(x),a.identity(),r.copy(C.matrixWorld),r.premultiply(x),a.extractRotation(r),U.halfWidth.set(C.width*.5,0,0),U.halfHeight.set(0,C.height*.5,0),U.halfWidth.applyMatrix4(a),U.halfHeight.applyMatrix4(a),w++}else if(C.isPointLight){let U=n.point[m];U.position.setFromMatrixPosition(C.matrixWorld),U.position.applyMatrix4(x),m++}else if(C.isHemisphereLight){let U=n.hemi[g];U.direction.setFromMatrixPosition(C.matrixWorld),U.direction.transformDirection(x),g++}}}return{setup:l,setupView:h,state:n}}function up(i){let t=new Gy(i),e=[],n=[],s=[];function r(f){d.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function l(f){n.push(f)}function h(){t.setup(e),s.sort((f,p)=>f.priority-p.priority||f.id-p.id)}function u(f){t.setupView(e,f)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:h,setupLightsView:u,pushLight:a,pushShadow:l}}function Vy(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new up(i),t.set(s,[l])):r>=a.length?(l=new up(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var Wy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xy=`uniform sampler2D shadow_pass;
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
}`,qy=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Yy=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],dp=new Fe,So=new V,Cu=new V;function Zy(i,t,e){let n=new Os,s=new Yt,r=new Yt,a=new tn,l=new Ul,h=new Ol,u={},d=e.maxTextureSize,f={[Gs]:wn,[wn]:Gs,[Hn]:Hn},p=new mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:Wy,fragmentShader:Xy}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let v=new En;v.setAttribute("position",new Si(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new ne(v,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cr;let x=this.type;this.render=function(I,y,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||I.length===0)return;this.type===$l&&(oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cr);let $=i.getRenderTarget(),q=i.getActiveCubeFace(),J=i.getActiveMipmapLevel(),tt=i.state;tt.setBlending(hr),tt.buffers.depth.getReversed()===!0?tt.buffers.color.setClear(0,0,0,0):tt.buffers.color.setClear(1,1,1,1),tt.buffers.depth.setTest(!0),tt.setScissorTest(!1);let lt=x!==this.type;lt&&y.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(at=>at.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,at=I.length;G<at;G++){let ut=I[G],ot=ut.shadow;if(ot===void 0){oe("WebGLShadowMap:",ut,"has no shadow.");continue}if(ot.autoUpdate===!1&&ot.needsUpdate===!1)continue;s.copy(ot.mapSize);let St=ot.getFrameExtents();s.multiply(St),r.copy(ot.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/St.x),s.x=r.x*St.x,ot.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/St.y),s.y=r.y*St.y,ot.mapSize.y=r.y));let ht=i.state.buffers.depth.getReversed();if(ot.camera._reversedDepth=ht,ot.map===null||lt===!0){if(ot.map!==null&&(ot.map.depthTexture!==null&&(ot.map.depthTexture.dispose(),ot.map.depthTexture=null),ot.map.dispose()),this.type===ca){if(ut.isPointLight){oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}ot.map=new ti(s.x,s.y,{format:Vs,type:Ti,minFilter:kn,magFilter:kn,generateMipmaps:!1}),ot.map.texture.name=ut.name+".shadowMap",ot.map.depthTexture=new os(s.x,s.y,gi),ot.map.depthTexture.name=ut.name+".shadowMapDepth",ot.map.depthTexture.format=is,ot.map.depthTexture.compareFunction=null,ot.map.depthTexture.minFilter=dn,ot.map.depthTexture.magFilter=dn}else ut.isPointLight?(ot.map=new Eo(s.x),ot.map.depthTexture=new io(s.x,wi)):(ot.map=new ti(s.x,s.y),ot.map.depthTexture=new os(s.x,s.y,wi)),ot.map.depthTexture.name=ut.name+".shadowMap",ot.map.depthTexture.format=is,this.type===cr?(ot.map.depthTexture.compareFunction=ht?mu:pu,ot.map.depthTexture.minFilter=kn,ot.map.depthTexture.magFilter=kn):(ot.map.depthTexture.compareFunction=null,ot.map.depthTexture.minFilter=dn,ot.map.depthTexture.magFilter=dn);ot.camera.updateProjectionMatrix()}ot.map.isWebGLCubeRenderTarget!==!0&&(ot.map.width!==s.x||ot.map.height!==s.y)&&ot.map.setSize(s.x,s.y);let xt=ot.map.isWebGLCubeRenderTarget?6:ot.getViewportCount();ut.isPointLight!==!0&&ot.updateMatrices(ut,T);let vt=ot.camera.layers.mask&4294967294?ot.camera.layers:T.layers;for(let te=0;te<xt;te++){let me=ot.getCamera(te);if(ut.isPointLight){let pt=ot.camera,yt=ot.matrix,Dt=ut.distance||pt.far;Dt!==pt.far&&(pt.far=Dt,pt.updateProjectionMatrix()),So.setFromMatrixPosition(ut.matrixWorld),pt.position.copy(So),Cu.copy(pt.position),Cu.add(qy[te]),pt.up.copy(Yy[te]),pt.lookAt(Cu),pt.updateMatrixWorld(),yt.makeTranslation(-So.x,-So.y,-So.z),dp.multiplyMatrices(pt.projectionMatrix,pt.matrixWorldInverse),ot._frustum.setFromProjectionMatrix(dp,pt.coordinateSystem,pt.reversedDepth)}if(ot.map.isWebGLCubeRenderTarget)i.setRenderTarget(ot.map,te),i.clear();else{te===0&&(i.setRenderTarget(ot.map),i.clear());let pt=ot.getViewport(te);a.set(r.x*pt.x,r.y*pt.y,r.x*pt.z,r.y*pt.w),tt.viewport(a)}n=ot.getFrustum(te),C(y,T,me,ut,vt,this.type)}ot.isPointLightShadow!==!0&&this.type===ca&&R(ot,T),ot.needsUpdate=!1}x=this.type,g.needsUpdate=!1,i.setRenderTarget($,q,J)};function R(I,y){let T=t.update(w);p.defines.VSM_SAMPLES!==I.blurSamples&&(p.defines.VSM_SAMPLES=I.blurSamples,m.defines.VSM_SAMPLES=I.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),I.mapPass===null?I.mapPass=new ti(s.x,s.y,{format:Vs,type:Ti}):(I.mapPass.width!==I.map.width||I.mapPass.height!==I.map.height)&&I.mapPass.setSize(I.map.width,I.map.height),p.uniforms.shadow_pass.value=I.map.depthTexture,p.uniforms.resolution.value.set(I.map.width,I.map.height),p.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(y,null,T,p,w,null),m.uniforms.shadow_pass.value=I.mapPass.texture,m.uniforms.resolution.value.set(I.map.width,I.map.height),m.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(y,null,T,m,w,null)}function D(I,y,T,$){let q=null,J=T.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(J!==void 0)q=J;else if(q=T.isPointLight===!0?h:l,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let tt=q.uuid,lt=y.uuid,G=u[tt];G===void 0&&(G={},u[tt]=G);let at=G[lt];at===void 0&&(at=q.clone(),G[lt]=at,y.addEventListener("dispose",U)),q=at}if(q.visible=y.visible,q.wireframe=y.wireframe,$===ca?q.side=y.shadowSide!==null?y.shadowSide:y.side:q.side=y.shadowSide!==null?y.shadowSide:f[y.side],q.alphaMap=y.alphaMap,q.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,q.map=y.map,q.clipShadows=y.clipShadows,q.clippingPlanes=y.clippingPlanes,q.clipIntersection=y.clipIntersection,q.displacementMap=y.displacementMap,q.displacementScale=y.displacementScale,q.displacementBias=y.displacementBias,q.wireframeLinewidth=y.wireframeLinewidth,q.linewidth=y.linewidth,T.isPointLight===!0&&q.isMeshDistanceMaterial===!0){let tt=i.properties.get(q);tt.light=T}return q}function C(I,y,T,$,q,J){if(I.visible===!1)return;if(I.layers.test(q)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&J===ca)&&(!I.frustumCulled||I.intersectsFrustum(n))){I.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,I.matrixWorld);let G=t.update(I),at=I.material;if(Array.isArray(at)){let ut=G.groups;for(let ot=0,St=ut.length;ot<St;ot++){let ht=ut[ot],xt=at[ht.materialIndex];if(xt&&xt.visible){let vt=D(I,xt,$,J);I.onBeforeShadow(i,I,y,T,G,vt,ht),i.renderBufferDirect(T,null,G,vt,I,ht),I.onAfterShadow(i,I,y,T,G,vt,ht)}}}else if(at.visible){let ut=D(I,at,$,J);I.onBeforeShadow(i,I,y,T,G,ut,null),i.renderBufferDirect(T,null,G,ut,I,null),I.onAfterShadow(i,I,y,T,G,ut,null)}}let lt=I.children;for(let G=0,at=lt.length;G<at;G++)C(lt[G],y,T,$,q,J)}function U(I){I.target.removeEventListener("dispose",U);for(let T in u){let $=u[T],q=I.target.uuid;q in $&&($[q].dispose(),delete $[q])}}}function Jy(i,t){function e(){let L=!1,st=new tn,ct=null,Lt=new tn(0,0,0,0);return{setMask:function(wt){ct!==wt&&!L&&(i.colorMask(wt,wt,wt,wt),ct=wt)},setLocked:function(wt){L=wt},setClear:function(wt,Pt,Tt,Vt,Mt){Mt===!0&&(wt*=Vt,Pt*=Vt,Tt*=Vt),st.set(wt,Pt,Tt,Vt),Lt.equals(st)===!1&&(i.clearColor(wt,Pt,Tt,Vt),Lt.copy(st))},reset:function(){L=!1,ct=null,Lt.set(-1,0,0,0)}}}function n(){let L=!1,st=!1,ct=null,Lt=null,wt=null;return{setReversed:function(Pt){if(st!==Pt){let Tt=t.get("EXT_clip_control");Pt?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT),st=Pt;let Vt=wt;wt=null,this.setClear(Vt)}},getReversed:function(){return st},setTest:function(Pt){Pt?kt(i.DEPTH_TEST):ee(i.DEPTH_TEST)},setMask:function(Pt){ct!==Pt&&!L&&(i.depthMask(Pt),ct=Pt)},setFunc:function(Pt){if(st&&(Pt=kf[Pt]),Lt!==Pt){switch(Pt){case ul:i.depthFunc(i.NEVER);break;case dl:i.depthFunc(i.ALWAYS);break;case fl:i.depthFunc(i.LESS);break;case Jr:i.depthFunc(i.LEQUAL);break;case pl:i.depthFunc(i.EQUAL);break;case ml:i.depthFunc(i.GEQUAL);break;case gl:i.depthFunc(i.GREATER);break;case xl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Lt=Pt}},setLocked:function(Pt){L=Pt},setClear:function(Pt){wt!==Pt&&(wt=Pt,st&&(Pt=1-Pt),i.clearDepth(Pt))},reset:function(){L=!1,ct=null,Lt=null,wt=null,st=!1}}}function s(){let L=!1,st=null,ct=null,Lt=null,wt=null,Pt=null,Tt=null,Vt=null,Mt=null;return{setTest:function(se){L||(se?kt(i.STENCIL_TEST):ee(i.STENCIL_TEST))},setMask:function(se){st!==se&&!L&&(i.stencilMask(se),st=se)},setFunc:function(se,he,At){(ct!==se||Lt!==he||wt!==At)&&(i.stencilFunc(se,he,At),ct=se,Lt=he,wt=At)},setOp:function(se,he,At){(Pt!==se||Tt!==he||Vt!==At)&&(i.stencilOp(se,he,At),Pt=se,Tt=he,Vt=At)},setLocked:function(se){L=se},setClear:function(se){Mt!==se&&(i.clearStencil(se),Mt=se)},reset:function(){L=!1,st=null,ct=null,Lt=null,wt=null,Pt=null,Tt=null,Vt=null,Mt=null}}}let r=new e,a=new n,l=new s,h={},u=new WeakMap,d={},f={},p={},m=new WeakMap,v=[],w=null,g=!1,x=null,R=null,D=null,C=null,U=null,I=null,y=null,T=new _e(0,0,0),$=0,q=!1,J=null,tt=null,lt=null,G=null,at=null,ut=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ot=!1,St=0,ht=i.getParameter(i.VERSION);ht.indexOf("WebGL")!==-1?(St=parseFloat(/^WebGL (\d)/.exec(ht)[1]),ot=St>=1):ht.indexOf("OpenGL ES")!==-1&&(St=parseFloat(/^OpenGL ES (\d)/.exec(ht)[1]),ot=St>=2);let xt=null,vt={},te=i.getParameter(i.SCISSOR_BOX),me=i.getParameter(i.VIEWPORT),pt=new tn().fromArray(te),yt=new tn().fromArray(me);function Dt(L,st,ct,Lt){let wt=new Uint8Array(4),Pt=i.createTexture();i.bindTexture(L,Pt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Tt=0;Tt<ct;Tt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,Lt,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(st+Tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return Pt}let re={};re[i.TEXTURE_2D]=Dt(i.TEXTURE_2D,i.TEXTURE_2D,1),re[i.TEXTURE_CUBE_MAP]=Dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[i.TEXTURE_2D_ARRAY]=Dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),re[i.TEXTURE_3D]=Dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),kt(i.DEPTH_TEST),a.setFunc(Jr),yn(!1),ke(Zh),kt(i.CULL_FACE),$e(hr);function kt(L){d[L]!==!0&&(i.enable(L),d[L]=!0)}function ee(L){d[L]!==!1&&(i.disable(L),d[L]=!1)}function Me(L,st){return p[L]!==st?(i.bindFramebuffer(L,st),p[L]=st,L===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=st),L===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=st),!0):!1}function ae(L,st){let ct=v,Lt=!1;if(L){ct=m.get(st),ct===void 0&&(ct=[],m.set(st,ct));let wt=L.textures;if(ct.length!==wt.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let Pt=0,Tt=wt.length;Pt<Tt;Pt++)ct[Pt]=i.COLOR_ATTACHMENT0+Pt;ct.length=wt.length,Lt=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,Lt=!0);Lt&&i.drawBuffers(ct)}function Se(L){return w!==L?(i.useProgram(L),w=L,!0):!1}let zt={[ur]:i.FUNC_ADD,[of]:i.FUNC_SUBTRACT,[lf]:i.FUNC_REVERSE_SUBTRACT};zt[cf]=i.MIN,zt[hf]=i.MAX;let Qt={[uf]:i.ZERO,[df]:i.ONE,[ff]:i.SRC_COLOR,[jh]:i.SRC_ALPHA,[yf]:i.SRC_ALPHA_SATURATE,[xf]:i.DST_COLOR,[mf]:i.DST_ALPHA,[pf]:i.ONE_MINUS_SRC_COLOR,[Qh]:i.ONE_MINUS_SRC_ALPHA,[_f]:i.ONE_MINUS_DST_COLOR,[gf]:i.ONE_MINUS_DST_ALPHA,[vf]:i.CONSTANT_COLOR,[Mf]:i.ONE_MINUS_CONSTANT_COLOR,[Sf]:i.CONSTANT_ALPHA,[bf]:i.ONE_MINUS_CONSTANT_ALPHA};function $e(L,st,ct,Lt,wt,Pt,Tt,Vt,Mt,se){if(L===hr){g===!0&&(ee(i.BLEND),g=!1);return}if(g===!1&&(kt(i.BLEND),g=!0),L!==af){if(L!==x||se!==q){if((R!==ur||U!==ur)&&(i.blendEquation(i.FUNC_ADD),R=ur,U=ur),se)switch(L){case ha:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jh:i.blendFunc(i.ONE,i.ONE);break;case $h:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:fe("WebGLState: Invalid blending: ",L);break}else switch(L){case ha:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case $h:fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kh:fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:fe("WebGLState: Invalid blending: ",L);break}D=null,C=null,I=null,y=null,T.set(0,0,0),$=0,x=L,q=se}return}wt=wt||st,Pt=Pt||ct,Tt=Tt||Lt,(st!==R||wt!==U)&&(i.blendEquationSeparate(zt[st],zt[wt]),R=st,U=wt),(ct!==D||Lt!==C||Pt!==I||Tt!==y)&&(i.blendFuncSeparate(Qt[ct],Qt[Lt],Qt[Pt],Qt[Tt]),D=ct,C=Lt,I=Pt,y=Tt),(Vt.equals(T)===!1||Mt!==$)&&(i.blendColor(Vt.r,Vt.g,Vt.b,Mt),T.copy(Vt),$=Mt),x=L,q=!1}function sn(L,st){L.side===Hn?ee(i.CULL_FACE):kt(i.CULL_FACE);let ct=L.side===wn;st&&(ct=!ct),yn(ct),L.blending===ha&&L.transparent===!1?$e(hr):$e(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let Lt=L.stencilWrite;l.setTest(Lt),Lt&&(l.setMask(L.stencilWriteMask),l.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),l.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),en(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?kt(i.SAMPLE_ALPHA_TO_COVERAGE):ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function yn(L){J!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),J=L)}function ke(L){L!==sf?(kt(i.CULL_FACE),L!==tt&&(L===Zh?i.cullFace(i.BACK):L===rf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ee(i.CULL_FACE),tt=L}function Tn(L){L!==lt&&(ot&&i.lineWidth(L),lt=L)}function en(L,st,ct){L?(kt(i.POLYGON_OFFSET_FILL),(G!==st||at!==ct)&&(G=st,at=ct,a.getReversed()&&(st=-st,ct=-ct),i.polygonOffset(st,ct))):ee(i.POLYGON_OFFSET_FILL)}function On(L){L?kt(i.SCISSOR_TEST):ee(i.SCISSOR_TEST)}function Xt(L){L===void 0&&(L=i.TEXTURE0+ut-1),xt!==L&&(i.activeTexture(L),xt=L)}function Fn(L,st,ct){ct===void 0&&(xt===null?ct=i.TEXTURE0+ut-1:ct=xt);let Lt=vt[ct];Lt===void 0&&(Lt={type:void 0,texture:void 0},vt[ct]=Lt),(Lt.type!==L||Lt.texture!==st)&&(xt!==ct&&(i.activeTexture(ct),xt=ct),i.bindTexture(L,st||re[L]),Lt.type=L,Lt.texture=st)}function k(){let L=vt[xt];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function we(){try{i.compressedTexImage2D(...arguments)}catch(L){fe("WebGLState:",L)}}function Ce(){try{i.compressedTexImage3D(...arguments)}catch(L){fe("WebGLState:",L)}}function Ue(){try{i.texSubImage2D(...arguments)}catch(L){fe("WebGLState:",L)}}function Rt(){try{i.texSubImage3D(...arguments)}catch(L){fe("WebGLState:",L)}}function qe(){try{i.compressedTexSubImage2D(...arguments)}catch(L){fe("WebGLState:",L)}}function ie(){try{i.compressedTexSubImage3D(...arguments)}catch(L){fe("WebGLState:",L)}}function le(){try{i.texStorage2D(...arguments)}catch(L){fe("WebGLState:",L)}}function P(){try{i.texStorage3D(...arguments)}catch(L){fe("WebGLState:",L)}}function S(){try{i.texImage2D(...arguments)}catch(L){fe("WebGLState:",L)}}function nt(){try{i.texImage3D(...arguments)}catch(L){fe("WebGLState:",L)}}function bt(L){return f[L]!==void 0?f[L]:i.getParameter(L)}function gt(L,st){f[L]!==st&&(i.pixelStorei(L,st),f[L]=st)}function It(L){pt.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),pt.copy(L))}function Ut(L){yt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),yt.copy(L))}function ft(L,st){let ct=u.get(st);ct===void 0&&(ct=new WeakMap,u.set(st,ct));let Lt=ct.get(L);Lt===void 0&&(Lt=i.getUniformBlockIndex(st,L.name),i.uniformBlockBinding(st,Lt,Lt),ct.set(L,Lt))}function it(L,st,ct){let wt=u.get(st).get(L);h[wt]!==ct&&(i.bindBufferBase(i.UNIFORM_BUFFER,wt,ct),h[wt]=ct)}function dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},f={},xt=null,vt={},p={},h={},m=new WeakMap,v=[],w=null,g=!1,x=null,R=null,D=null,C=null,U=null,I=null,y=null,T=new _e(0,0,0),$=0,q=!1,J=null,tt=null,lt=null,G=null,at=null,pt.set(0,0,i.canvas.width,i.canvas.height),yt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:kt,disable:ee,bindFramebuffer:Me,drawBuffers:ae,useProgram:Se,setBlending:$e,setMaterial:sn,setFlipSided:yn,setCullFace:ke,setLineWidth:Tn,setPolygonOffset:en,setScissorTest:On,activeTexture:Xt,bindTexture:Fn,unbindTexture:k,compressedTexImage2D:we,compressedTexImage3D:Ce,texImage2D:S,texImage3D:nt,pixelStorei:gt,getParameter:bt,updateUBOMapping:ft,uniformBlockBinding:it,texStorage2D:le,texStorage3D:P,texSubImage2D:Ue,texSubImage3D:Rt,compressedTexSubImage2D:qe,compressedTexSubImage3D:ie,scissor:It,viewport:Ut,reset:dt}}function $y(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Yt,d=new WeakMap,f=new Set,p,m=new WeakMap,v=new Set,w=new FinalizationRegistry(P=>v.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,S){return g?new OffscreenCanvas(P,S):Ja("canvas")}function R(P,S,nt){let bt=1,gt=le(P);if((gt.width>nt||gt.height>nt)&&(bt=nt/Math.max(gt.width,gt.height)),bt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let It=Math.floor(bt*gt.width),Ut=Math.floor(bt*gt.height);p===void 0&&(p=x(It,Ut));let ft=S?x(It,Ut):p;return ft.width=It,ft.height=Ut,ft.getContext("2d").drawImage(P,0,0,It,Ut),oe("WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+It+"x"+Ut+")."),ft}else return"data"in P&&oe("WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),P;return P}function D(P){return P.generateMipmaps}function C(P){i.generateMipmap(P)}function U(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function I(P,S,nt,bt,gt,It=!1){if(P!==null){if(i[P]!==void 0)return i[P];oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ut;bt&&(Ut=t.get("EXT_texture_norm16"),Ut||oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ft=S;if(S===i.RED&&(nt===i.FLOAT&&(ft=i.R32F),nt===i.HALF_FLOAT&&(ft=i.R16F),nt===i.UNSIGNED_BYTE&&(ft=i.R8),nt===i.UNSIGNED_SHORT&&Ut&&(ft=Ut.R16_EXT),nt===i.SHORT&&Ut&&(ft=Ut.R16_SNORM_EXT)),S===i.RED_INTEGER&&(nt===i.UNSIGNED_BYTE&&(ft=i.R8UI),nt===i.UNSIGNED_SHORT&&(ft=i.R16UI),nt===i.UNSIGNED_INT&&(ft=i.R32UI),nt===i.BYTE&&(ft=i.R8I),nt===i.SHORT&&(ft=i.R16I),nt===i.INT&&(ft=i.R32I)),S===i.RG&&(nt===i.FLOAT&&(ft=i.RG32F),nt===i.HALF_FLOAT&&(ft=i.RG16F),nt===i.UNSIGNED_BYTE&&(ft=i.RG8),nt===i.UNSIGNED_SHORT&&Ut&&(ft=Ut.RG16_EXT),nt===i.SHORT&&Ut&&(ft=Ut.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(nt===i.UNSIGNED_BYTE&&(ft=i.RG8UI),nt===i.UNSIGNED_SHORT&&(ft=i.RG16UI),nt===i.UNSIGNED_INT&&(ft=i.RG32UI),nt===i.BYTE&&(ft=i.RG8I),nt===i.SHORT&&(ft=i.RG16I),nt===i.INT&&(ft=i.RG32I)),S===i.RGB_INTEGER&&(nt===i.UNSIGNED_BYTE&&(ft=i.RGB8UI),nt===i.UNSIGNED_SHORT&&(ft=i.RGB16UI),nt===i.UNSIGNED_INT&&(ft=i.RGB32UI),nt===i.BYTE&&(ft=i.RGB8I),nt===i.SHORT&&(ft=i.RGB16I),nt===i.INT&&(ft=i.RGB32I)),S===i.RGBA_INTEGER&&(nt===i.UNSIGNED_BYTE&&(ft=i.RGBA8UI),nt===i.UNSIGNED_SHORT&&(ft=i.RGBA16UI),nt===i.UNSIGNED_INT&&(ft=i.RGBA32UI),nt===i.BYTE&&(ft=i.RGBA8I),nt===i.SHORT&&(ft=i.RGBA16I),nt===i.INT&&(ft=i.RGBA32I)),S===i.RGB&&(nt===i.UNSIGNED_SHORT&&Ut&&(ft=Ut.RGB16_EXT),nt===i.SHORT&&Ut&&(ft=Ut.RGB16_SNORM_EXT),nt===i.UNSIGNED_INT_5_9_9_9_REV&&(ft=i.RGB9_E5),nt===i.UNSIGNED_INT_10F_11F_11F_REV&&(ft=i.R11F_G11F_B10F)),S===i.RGBA){let it=It?Za:Ie.getTransfer(gt);nt===i.FLOAT&&(ft=i.RGBA32F),nt===i.HALF_FLOAT&&(ft=i.RGBA16F),nt===i.UNSIGNED_BYTE&&(ft=it===He?i.SRGB8_ALPHA8:i.RGBA8),nt===i.UNSIGNED_SHORT&&Ut&&(ft=Ut.RGBA16_EXT),nt===i.SHORT&&Ut&&(ft=Ut.RGBA16_SNORM_EXT),nt===i.UNSIGNED_SHORT_4_4_4_4&&(ft=i.RGBA4),nt===i.UNSIGNED_SHORT_5_5_5_1&&(ft=i.RGB5_A1)}return(ft===i.R16F||ft===i.R32F||ft===i.RG16F||ft===i.RG32F||ft===i.RGBA16F||ft===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function y(P,S){let nt;return P?S===null||S===wi||S===fr?nt=i.DEPTH24_STENCIL8:S===gi?nt=i.DEPTH32F_STENCIL8:S===da&&(nt=i.DEPTH24_STENCIL8,oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===wi||S===fr?nt=i.DEPTH_COMPONENT24:S===gi?nt=i.DEPTH_COMPONENT32F:S===da&&(nt=i.DEPTH_COMPONENT16),nt}function T(P,S){return D(P)===!0||P.isFramebufferTexture&&P.minFilter!==dn&&P.minFilter!==kn?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function $(P){let S=new WeakRef(P);n.get(P).__ref=S,v.add(S),w.register(P,S,S)}function q(P){let S=n.get(P).__ref;S!==void 0&&(v.delete(S),w.unregister(S))}function J(P){lt(P.target)}function tt(P){G(P.target)}function lt(P){P.removeEventListener("dispose",J),q(P),ut(P),P.isVideoTexture&&d.delete(P),P.isHTMLTexture&&f.delete(P)}function G(P){P.removeEventListener("dispose",tt),q(P),St(P)}function at(){for(let P of v){let S=P.deref();S!==void 0&&(S.isRenderTarget===!0?G(S):lt(S))}v.clear(),f.clear()}function ut(P){let S=n.get(P);if(S.__webglInit===void 0)return;let nt=P.source,bt=m.get(nt);if(bt){let gt=bt[S.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&ot(P),Object.keys(bt).length===0&&m.delete(nt)}n.remove(P)}function ot(P){let S=n.get(P);i.deleteTexture(S.__webglTexture);let nt=P.source,bt=m.get(nt);delete bt[S.__cacheKey],a.memory.textures--}function St(P){let S=n.get(P);S.__depthDisposeCallback&&S.__depthDisposeCallback();let nt=P.depthTexture;if(nt&&nt.renderTarget===P&&lt(nt),P.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(S.__webglFramebuffer[gt]))for(let It=0;It<S.__webglFramebuffer[gt].length;It++)i.deleteFramebuffer(S.__webglFramebuffer[gt][It]);else i.deleteFramebuffer(S.__webglFramebuffer[gt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[gt])}else{if(Array.isArray(S.__webglFramebuffer))for(let gt=0;gt<S.__webglFramebuffer.length;gt++)i.deleteFramebuffer(S.__webglFramebuffer[gt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let gt=0;gt<S.__webglColorRenderbuffer.length;gt++)S.__webglColorRenderbuffer[gt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[gt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let bt=P.textures;for(let gt=0,It=bt.length;gt<It;gt++){let Ut=n.get(bt[gt]);Ut.__webglTexture&&(i.deleteTexture(Ut.__webglTexture),a.memory.textures--),n.remove(bt[gt])}n.remove(P)}let ht=0;function xt(){ht=0}function vt(){return ht}function te(P){ht=P}function me(){let P=ht;return P>=s.maxTextures&&oe("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),ht+=1,P}function pt(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.mipmapsAutoUpdate),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function yt(P,S){let nt=n.get(P);if(P.isVideoTexture&&qe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&nt.__version!==P.version){let bt=P.image;if(bt===null)oe("WebGLRenderer: Texture marked for update but no image data found.");else if(bt.complete===!1)oe("WebGLRenderer: Texture marked for update but image is incomplete");else{sn(nt,P,S);return}}else P.isExternalTexture&&(nt.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture,i.TEXTURE0+S)}function Dt(P,S){let nt=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&nt.__version!==P.version){sn(nt,P,S);return}else P.isExternalTexture&&(nt.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,nt.__webglTexture,i.TEXTURE0+S)}function re(P,S){let nt=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&nt.__version!==P.version){sn(nt,P,S);return}e.bindTexture(i.TEXTURE_3D,nt.__webglTexture,i.TEXTURE0+S)}function kt(P,S){let nt=n.get(P);if(P.version>0&&nt.__version!==P.version){yn(nt,P,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture,i.TEXTURE0+S)}let ee={[_l]:i.REPEAT,[ki]:i.CLAMP_TO_EDGE,[yl]:i.MIRRORED_REPEAT},Me={[dn]:i.NEAREST,[Tf]:i.NEAREST_MIPMAP_NEAREST,[mo]:i.NEAREST_MIPMAP_LINEAR,[kn]:i.LINEAR,[Ql]:i.LINEAR_MIPMAP_NEAREST,[hs]:i.LINEAR_MIPMAP_LINEAR},ae={[Pf]:i.NEVER,[gu]:i.ALWAYS,[If]:i.LESS,[pu]:i.LEQUAL,[Lf]:i.EQUAL,[mu]:i.GEQUAL,[Nf]:i.GREATER,[Df]:i.NOTEQUAL};function Se(P,S){if(S.type===gi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===kn||S.magFilter===Ql||S.magFilter===mo||S.magFilter===hs||S.minFilter===kn||S.minFilter===Ql||S.minFilter===mo||S.minFilter===hs)&&oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,ee[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ee[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ee[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Me[S.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Me[S.minFilter]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ae[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===dn||S.minFilter!==mo&&S.minFilter!==hs||S.type===gi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function zt(P,S){let nt=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",J),$(S));let bt=S.source,gt=m.get(bt);gt===void 0&&(gt={},m.set(bt,gt));let It=pt(S);if(It!==P.__cacheKey){gt[It]===void 0&&(gt[It]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,nt=!0),gt[It].usedTimes++;let Ut=gt[P.__cacheKey];Ut!==void 0&&(gt[P.__cacheKey].usedTimes--,Ut.usedTimes===0&&ot(S)),P.__cacheKey=It,P.__webglTexture=gt[It].texture}return nt}function Qt(P,S,nt){return Math.floor(Math.floor(P/nt)/S)}function $e(P,S,nt,bt){let It=P.updateRanges;if(It.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,nt,bt,S.data);else{It.sort((L,st)=>L.start-st.start);let Ut=0;for(let L=1;L<It.length;L++){let st=It[Ut],ct=It[L],Lt=st.start+st.count,wt=Qt(ct.start,S.width,4),Pt=Qt(st.start,S.width,4);ct.start<=Lt+1&&wt===Pt&&Qt(ct.start+ct.count-1,S.width,4)===wt?st.count=Math.max(st.count,ct.start+ct.count-st.start):(++Ut,It[Ut]=ct)}It.length=Ut+1;let ft=e.getParameter(i.UNPACK_ROW_LENGTH),it=e.getParameter(i.UNPACK_SKIP_PIXELS),dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let L=0,st=It.length;L<st;L++){let ct=It[L],Lt=Math.floor(ct.start/4),wt=Math.ceil(ct.count/4),Pt=Lt%S.width,Tt=Math.floor(Lt/S.width),Vt=wt,Mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt),e.texSubImage2D(i.TEXTURE_2D,0,Pt,Tt,Vt,Mt,nt,bt,S.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ft),e.pixelStorei(i.UNPACK_SKIP_PIXELS,it),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt)}}function sn(P,S,nt){let bt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(bt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(bt=i.TEXTURE_3D);let gt=zt(P,S),It=S.source;e.bindTexture(bt,P.__webglTexture,i.TEXTURE0+nt);let Ut=n.get(It);if(It.version!==Ut.__version||gt===!0){if(e.activeTexture(i.TEXTURE0+nt),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let Mt=Ie.getPrimaries(Ie.workingColorSpace),se=S.colorSpace===ds?null:Ie.getPrimaries(S.colorSpace),he=S.colorSpace===ds||Mt===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let it=R(S.image,!1,s.maxTextureSize);it=ie(S,it);let dt=r.convert(S.format,S.colorSpace),L=r.convert(S.type),st=I(S.internalFormat,dt,L,S.normalized,S.colorSpace,S.isVideoTexture);Se(bt,S);let ct,Lt=S.mipmaps,wt=S.isVideoTexture!==!0,Pt=Ut.__version===void 0||gt===!0,Tt=It.dataReady,Vt=T(S,it);if(S.isDepthTexture)st=y(S.format===us,S.type),Pt&&(wt?e.texStorage2D(i.TEXTURE_2D,1,st,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,st,it.width,it.height,0,dt,L,null));else if(S.isDataTexture)if(Lt.length>0){wt&&Pt&&e.texStorage2D(i.TEXTURE_2D,Vt,st,Lt[0].width,Lt[0].height);for(let Mt=0,se=Lt.length;Mt<se;Mt++)ct=Lt[Mt],wt?Tt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,ct.width,ct.height,dt,L,ct.data):e.texImage2D(i.TEXTURE_2D,Mt,st,ct.width,ct.height,0,dt,L,ct.data);S.generateMipmaps=!1}else wt?(Pt&&e.texStorage2D(i.TEXTURE_2D,Vt,st,it.width,it.height),Tt&&$e(S,it,dt,L)):e.texImage2D(i.TEXTURE_2D,0,st,it.width,it.height,0,dt,L,it.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){wt&&Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,st,Lt[0].width,Lt[0].height,it.depth);for(let Mt=0,se=Lt.length;Mt<se;Mt++)if(ct=Lt[Mt],S.format!==Ai)if(dt!==null)if(wt){if(Tt)if(S.layerUpdates.size>0){let he=Au(ct.width,ct.height,S.format,S.type);for(let At of S.layerUpdates){let Le=ct.data.subarray(At*he/ct.data.BYTES_PER_ELEMENT,(At+1)*he/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,At,ct.width,ct.height,1,dt,Le)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,ct.width,ct.height,it.depth,dt,ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Mt,st,ct.width,ct.height,it.depth,0,ct.data,0,0);else oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?Tt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,ct.width,ct.height,it.depth,dt,L,ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Mt,st,ct.width,ct.height,it.depth,0,dt,L,ct.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{wt&&Pt&&e.texStorage2D(i.TEXTURE_2D,Vt,st,Lt[0].width,Lt[0].height);for(let Mt=0,se=Lt.length;Mt<se;Mt++)ct=Lt[Mt],S.format!==Ai?dt!==null?wt?Tt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Mt,0,0,ct.width,ct.height,dt,ct.data):e.compressedTexImage2D(i.TEXTURE_2D,Mt,st,ct.width,ct.height,0,ct.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?Tt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,ct.width,ct.height,dt,L,ct.data):e.texImage2D(i.TEXTURE_2D,Mt,st,ct.width,ct.height,0,dt,L,ct.data)}else if(S.isDataArrayTexture)if(wt){if(Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,st,it.width,it.height,it.depth),Tt)if(S.layerUpdates.size>0){let Mt=Au(it.width,it.height,S.format,S.type);for(let se of S.layerUpdates){let he=it.data.subarray(se*Mt/it.data.BYTES_PER_ELEMENT,(se+1)*Mt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,se,it.width,it.height,1,dt,L,he)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,dt,L,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,st,it.width,it.height,it.depth,0,dt,L,it.data);else if(S.isData3DTexture)wt?(Pt&&e.texStorage3D(i.TEXTURE_3D,Vt,st,it.width,it.height,it.depth),Tt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,dt,L,it.data)):e.texImage3D(i.TEXTURE_3D,0,st,it.width,it.height,it.depth,0,dt,L,it.data);else if(S.isFramebufferTexture){if(Pt)if(wt)e.texStorage2D(i.TEXTURE_2D,Vt,st,it.width,it.height);else{let Mt=it.width,se=it.height;for(let he=0;he<Vt;he++)e.texImage2D(i.TEXTURE_2D,he,st,Mt,se,0,dt,L,null),Mt>>=1,se>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let Mt=i.canvas;if(Mt.hasAttribute("layoutsubtree")||Mt.setAttribute("layoutsubtree","true"),it.parentNode!==Mt){Mt.appendChild(it),f.add(S),Mt.onpaint=se=>{let he=se.changedElements;for(let At of f)he.includes(At.image)&&(At.needsUpdate=!0)},Mt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,it);else{let he=i.RGBA,At=i.RGBA,Le=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,he,At,Le,it)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Lt.length>0){if(wt&&Pt){let Mt=le(Lt[0]);e.texStorage2D(i.TEXTURE_2D,Vt,st,Mt.width,Mt.height)}for(let Mt=0,se=Lt.length;Mt<se;Mt++)ct=Lt[Mt],wt?Tt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,dt,L,ct):e.texImage2D(i.TEXTURE_2D,Mt,st,dt,L,ct);S.generateMipmaps=!1}else if(wt){if(Pt){let Mt=le(it);e.texStorage2D(i.TEXTURE_2D,Vt,st,Mt.width,Mt.height)}Tt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,L,it)}else e.texImage2D(i.TEXTURE_2D,0,st,dt,L,it);D(S)&&S.mipmapsAutoUpdate===!0&&C(bt),Ut.__version=It.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function yn(P,S,nt){if(S.image.length!==6)return;let bt=zt(P,S),gt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+nt);let It=n.get(gt);if(gt.version!==It.__version||bt===!0){e.activeTexture(i.TEXTURE0+nt);let Ut=Ie.getPrimaries(Ie.workingColorSpace),ft=S.colorSpace===ds?null:Ie.getPrimaries(S.colorSpace),it=S.colorSpace===ds||Ut===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let dt=S.isCompressedTexture||S.image[0].isCompressedTexture,L=S.image[0]&&S.image[0].isDataTexture,st=[];for(let At=0;At<6;At++)!dt&&!L?st[At]=R(S.image[At],!0,s.maxCubemapSize):st[At]=L?S.image[At].image:S.image[At],st[At]=ie(S,st[At]);let ct=st[0],Lt=r.convert(S.format,S.colorSpace),wt=r.convert(S.type),Pt=I(S.internalFormat,Lt,wt,S.normalized,S.colorSpace),Tt=S.isVideoTexture!==!0,Vt=It.__version===void 0||bt===!0,Mt=gt.dataReady,se=T(S,ct);Se(i.TEXTURE_CUBE_MAP,S);let he;if(S.isDepthTexture){if(Pt=y(S.format===us,S.type),Vt)if(Tt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Pt,ct.width,ct.height);else for(let At=0;At<6;At++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Pt,ct.width,ct.height,0,Lt,wt,null)}else if(dt){Tt&&Vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,se,Pt,ct.width,ct.height);for(let At=0;At<6;At++){he=st[At].mipmaps;for(let Le=0;Le<he.length;Le++){let ln=he[Le];S.format!==Ai?Lt!==null?Tt?Mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Le,0,0,ln.width,ln.height,Lt,ln.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Le,Pt,ln.width,ln.height,0,ln.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Le,0,0,ln.width,ln.height,Lt,wt,ln.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Le,Pt,ln.width,ln.height,0,Lt,wt,ln.data)}}}else{if(he=S.mipmaps,Tt&&Vt){he.length>0&&se++;let At=le(st[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,se,Pt,At.width,At.height)}for(let At=0;At<6;At++)if(L){Tt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,st[At].width,st[At].height,Lt,wt,st[At].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Pt,st[At].width,st[At].height,0,Lt,wt,st[At].data);for(let Le=0;Le<he.length;Le++){let Ri=he[Le].image[At].image;Tt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Le+1,0,0,Ri.width,Ri.height,Lt,wt,Ri.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Le+1,Pt,Ri.width,Ri.height,0,Lt,wt,Ri.data)}}else{Tt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,Lt,wt,st[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Pt,Lt,wt,st[At]);for(let Le=0;Le<he.length;Le++){let ln=he[Le];Tt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Le+1,0,0,Lt,wt,ln.image[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Le+1,Pt,Lt,wt,ln.image[At])}}}D(S)&&S.mipmapsAutoUpdate===!0&&C(i.TEXTURE_CUBE_MAP),It.__version=gt.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function ke(P,S,nt,bt,gt,It){let Ut=r.convert(nt.format,nt.colorSpace),ft=r.convert(nt.type),it=I(nt.internalFormat,Ut,ft,nt.normalized,nt.colorSpace),dt=n.get(S),L=n.get(nt);if(L.__renderTarget=S,!dt.__hasExternalTextures){let st=Math.max(1,S.width>>It),ct=Math.max(1,S.height>>It);gt===i.TEXTURE_3D||gt===i.TEXTURE_2D_ARRAY?e.texImage3D(gt,It,it,st,ct,S.depth,0,Ut,ft,null):e.texImage2D(gt,It,it,st,ct,0,Ut,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Rt(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,gt,L.__webglTexture,0,Ue(S)):(gt===i.TEXTURE_2D||gt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,bt,gt,L.__webglTexture,It),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tn(P,S,nt){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){let bt=S.depthTexture,gt=bt&&bt.isDepthTexture?bt.type:null,It=y(S.stencilBuffer,gt),Ut=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Rt(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue(S),It,S.width,S.height):nt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue(S),It,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,It,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,P)}else{let bt=S.textures;for(let gt=0;gt<bt.length;gt++){let It=bt[gt],Ut=r.convert(It.format,It.colorSpace),ft=r.convert(It.type),it=I(It.internalFormat,Ut,ft,It.normalized,It.colorSpace);Rt(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue(S),it,S.width,S.height):nt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue(S),it,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,it,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function en(P,S,nt){let bt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let gt=n.get(S.depthTexture);gt.__renderTarget=S;let It=bt?S.depthTexture.image[0]:S.depthTexture.image;(!gt.__webglTexture||It.width!==S.width||It.height!==S.height)&&(It.width=S.width,It.height=S.height,S.depthTexture.needsUpdate=!0),bt?kt(S.depthTexture,0):yt(S.depthTexture,0);let Ut=gt.__webglTexture,ft=Ue(S),it=bt?i.TEXTURE_CUBE_MAP_POSITIVE_X+nt:i.TEXTURE_2D,dt=S.depthTexture.format===us?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===is)Rt(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,it,Ut,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,dt,it,Ut,0);else if(S.depthTexture.format===us)Rt(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,it,Ut,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,dt,it,Ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function On(P){let S=n.get(P),nt=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let bt=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),bt){let gt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,bt.removeEventListener("dispose",gt)};bt.addEventListener("dispose",gt),S.__depthDisposeCallback=gt}S.__boundDepthTexture=bt}if(P.depthTexture&&!S.__autoAllocateDepthBuffer)if(nt)for(let bt=0;bt<6;bt++)en(S.__webglFramebuffer[bt],P,bt);else P.texture.mipmaps.length>0?en(S.__webglFramebuffer[0],P,0):en(S.__webglFramebuffer,P,0);else if(nt){S.__webglDepthbuffer=[];for(let bt=0;bt<6;bt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[bt]),S.__webglDepthbuffer[bt]===void 0)S.__webglDepthbuffer[bt]=i.createRenderbuffer(),Tn(S.__webglDepthbuffer[bt],P,!1);else{let gt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=S.__webglDepthbuffer[bt];i.bindRenderbuffer(i.RENDERBUFFER,It),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,It)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Tn(S.__webglDepthbuffer,P,!1);else{let gt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,It),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,It)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(P,S,nt){let bt=n.get(P);S!==void 0&&ke(bt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),nt!==void 0&&On(P)}function Fn(P){let S=P.texture,nt=n.get(P),bt=n.get(S);P.addEventListener("dispose",tt),$(P);let gt=P.textures,It=P.isWebGLCubeRenderTarget===!0,Ut=gt.length>1;if(Ut||(bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture()),bt.__version=S.version,a.memory.textures++),It){nt.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(S.mipmaps.length>0){nt.__webglFramebuffer[ft]=[];for(let it=0;it<S.mipmaps.length;it++)nt.__webglFramebuffer[ft][it]=i.createFramebuffer()}else nt.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(S.mipmaps.length>0){nt.__webglFramebuffer=[];for(let ft=0;ft<S.mipmaps.length;ft++)nt.__webglFramebuffer[ft]=i.createFramebuffer()}else nt.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let ft=0,it=gt.length;ft<it;ft++){let dt=n.get(gt[ft]);dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Rt(P)===!1){nt.__webglMultisampledFramebuffer=i.createFramebuffer(),nt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let ft=0;ft<gt.length;ft++){let it=gt[ft];nt.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,nt.__webglColorRenderbuffer[ft]);let dt=r.convert(it.format,it.colorSpace),L=r.convert(it.type),st=I(it.internalFormat,dt,L,it.normalized,it.colorSpace,P.isXRRenderTarget===!0),ct=Ue(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,st,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,nt.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(nt.__webglDepthRenderbuffer=i.createRenderbuffer(),Tn(nt.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(It){e.bindTexture(i.TEXTURE_CUBE_MAP,bt.__webglTexture),Se(i.TEXTURE_CUBE_MAP,S);for(let ft=0;ft<6;ft++)if(S.mipmaps.length>0)for(let it=0;it<S.mipmaps.length;it++)ke(nt.__webglFramebuffer[ft][it],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,it);else ke(nt.__webglFramebuffer[ft],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);D(S)?C(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(Ut){for(let ft=0,it=gt.length;ft<it;ft++){let dt=gt[ft],L=n.get(dt),st=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(st=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,L.__webglTexture),Se(st,dt),ke(nt.__webglFramebuffer,P,dt,i.COLOR_ATTACHMENT0+ft,st,0),D(dt)&&C(st)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ft=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,bt.__webglTexture),Se(ft,S),S.mipmaps.length>0)for(let it=0;it<S.mipmaps.length;it++)ke(nt.__webglFramebuffer[it],P,S,i.COLOR_ATTACHMENT0,ft,it);else ke(nt.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,ft,0);D(S)?C(ft):S.mipmaps.length>0&&i.texParameteri(ft,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&On(P)}function k(P){let S=P.textures;for(let nt=0,bt=S.length;nt<bt;nt++){let gt=S[nt];if(D(gt)&&gt.mipmapsAutoUpdate===!0){let It=U(P),Ut=n.get(gt).__webglTexture;e.bindTexture(It,Ut),C(It),e.unbindTexture()}}}let we=[];function Ce(P){if(P.samples>0){if(Rt(P)===!1){let S=P.textures,nt=P.width,bt=P.height,gt=i.COLOR_BUFFER_BIT,It=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(P),ft=S.length>1;if(ft)for(let dt=0;dt<S.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let dt=0;dt<S.length;dt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(gt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(gt|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[dt]);let L=n.get(S[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,nt,bt,0,0,nt,bt,gt,i.NEAREST),h===!0&&(we.length=0,we.push(i.COLOR_ATTACHMENT0+dt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&we.push(It),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,we))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let dt=0;dt<S.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[dt]);let L=n.get(S[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,L,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&h){let S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Ue(P){return Math.min(s.maxSamples,P.samples)}function Rt(P){let S=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function qe(P){let S=a.render.frame;d.get(P)!==S&&(d.set(P,S),P.update())}function ie(P,S){let nt=P.colorSpace,bt=P.format,gt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||nt!==Ya&&nt!==ds&&(Ie.getTransfer(nt)===He?(bt!==Ai||gt!==Wn)&&oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):fe("WebGLTextures: Unsupported texture color space:",nt)),S}function le(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(u.width=P.naturalWidth||P.width,u.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(u.width=P.displayWidth,u.height=P.displayHeight):(u.width=P.width,u.height=P.height),u}this.allocateTextureUnit=me,this.resetTextureUnits=xt,this.getTextureUnits=vt,this.setTextureUnits=te,this.setTexture2D=yt,this.setTexture2DArray=Dt,this.setTexture3D=re,this.setTextureCube=kt,this.rebindTextures=Xt,this.setupRenderTarget=Fn,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=On,this.setupFrameBufferTexture=ke,this.useMultisampledRTT=Rt,this.dispose=at}function Ky(i,t){function e(n,s=ds){let r,a=Ie.getTransfer(s);if(n===Wn)return i.UNSIGNED_BYTE;if(n===ec)return i.UNSIGNED_SHORT_4_4_4_4;if(n===nc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===uu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===lu)return i.BYTE;if(n===cu)return i.SHORT;if(n===da)return i.UNSIGNED_SHORT;if(n===tc)return i.INT;if(n===wi)return i.UNSIGNED_INT;if(n===gi)return i.FLOAT;if(n===Ti)return i.HALF_FLOAT;if(n===du)return i.ALPHA;if(n===fu)return i.RGB;if(n===Ai)return i.RGBA;if(n===is)return i.DEPTH_COMPONENT;if(n===us)return i.DEPTH_STENCIL;if(n===ic)return i.RED;if(n===sc)return i.RED_INTEGER;if(n===Vs)return i.RG;if(n===rc)return i.RG_INTEGER;if(n===ac)return i.RGBA_INTEGER;if(n===go||n===xo||n===_o||n===yo)if(a===He)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===go)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===go)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oc||n===lc||n===cc||n===hc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===oc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===lc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===uc||n===dc||n===fc||n===pc||n===mc||n===vo||n===gc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===uc||n===dc)return a===He?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===pc)return r.COMPRESSED_R11_EAC;if(n===mc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===vo)return r.COMPRESSED_RG11_EAC;if(n===gc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===xc||n===_c||n===yc||n===vc||n===Mc||n===Sc||n===bc||n===Ec||n===wc||n===Tc||n===Ac||n===Rc||n===Cc||n===Pc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_c)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Mc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ec)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Tc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ac)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ic||n===Lc||n===Nc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ic)return a===He?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dc||n===Uc||n===Mo||n===Oc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Uc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var jy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qy=`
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

}`,Ou=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new so(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new mi({vertexShader:jy,fragmentShader:Qy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ne(new ls(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fu=class extends bi{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",h=1,u=null,d=null,f=null,p=null,m=null,v=null,w=typeof XRWebGLBinding<"u",g=new Ou,x={},R=e.getContextAttributes(),D=null,C=null,U=[],I=[],y=new Yt,T=null,$=null,q=new Bn;q.viewport=new tn;let J=new Bn;J.viewport=new tn;let tt=[q,J],lt=new Zl,G=null,at=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(pt){let yt=U[pt];return yt===void 0&&(yt=new ea,U[pt]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(pt){let yt=U[pt];return yt===void 0&&(yt=new ea,U[pt]=yt),yt.getGripSpace()},this.getHand=function(pt){let yt=U[pt];return yt===void 0&&(yt=new ea,U[pt]=yt),yt.getHandSpace()};function ut(pt){let yt=I.indexOf(pt.inputSource);if(yt===-1)return;let Dt=U[yt];Dt!==void 0&&(Dt.update(pt.inputSource,pt.frame,u||a),Dt.dispatchEvent({type:pt.type,data:pt.inputSource}))}function ot(){s.removeEventListener("select",ut),s.removeEventListener("selectstart",ut),s.removeEventListener("selectend",ut),s.removeEventListener("squeeze",ut),s.removeEventListener("squeezestart",ut),s.removeEventListener("squeezeend",ut),s.removeEventListener("end",ot),s.removeEventListener("inputsourceschange",St);for(let pt=0;pt<U.length;pt++){let yt=I[pt];yt!==null&&(I[pt]=null,U[pt].disconnect(yt))}G=null,at=null,g.reset();for(let pt in x)delete x[pt];if(t.setRenderTarget(D),m=null,p=null,f=null,s=null,C=null,me.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(y.width,y.height,!1),$!==null){let pt=$.camera;pt.fov=$.fov,pt.zoom=$.zoom,pt.updateProjectionMatrix(),$=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(pt){r=pt,n.isPresenting===!0&&oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(pt){l=pt,n.isPresenting===!0&&oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(pt){u=pt},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return f===null&&w&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(pt){if(s=pt,s!==null){if(D=t.getRenderTarget(),s.addEventListener("select",ut),s.addEventListener("selectstart",ut),s.addEventListener("selectend",ut),s.addEventListener("squeeze",ut),s.addEventListener("squeezestart",ut),s.addEventListener("squeezeend",ut),s.addEventListener("end",ot),s.addEventListener("inputsourceschange",St),R.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(y),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let Dt=null,re=null,kt=null;R.depth&&(kt=R.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Dt=R.stencil?us:is,re=R.stencil?fr:wi);let ee={colorFormat:e.RGBA8,depthFormat:kt,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(ee),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),C=new ti(p.textureWidth,p.textureHeight,{format:Ai,type:Wn,depthTexture:new os(p.textureWidth,p.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,Dt),stencilBuffer:R.stencil,colorSpace:t.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Dt={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Dt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),C=new ti(m.framebufferWidth,m.framebufferHeight,{format:Ai,type:Wn,colorSpace:t.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(h),u=null,a=await s.requestReferenceSpace(l),me.setContext(s),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function St(pt){for(let yt=0;yt<pt.removed.length;yt++){let Dt=pt.removed[yt],re=I.indexOf(Dt);re>=0&&(I[re]=null,U[re].disconnect(Dt))}for(let yt=0;yt<pt.added.length;yt++){let Dt=pt.added[yt],re=I.indexOf(Dt);if(re===-1){for(let ee=0;ee<U.length;ee++)if(ee>=I.length){I.push(Dt),re=ee;break}else if(I[ee]===null){I[ee]=Dt,re=ee;break}if(re===-1)break}let kt=U[re];kt&&kt.connect(Dt)}}function ht(pt,yt){yt===null?pt.matrixWorld.copy(pt.matrix):pt.matrixWorld.multiplyMatrices(yt.matrixWorld,pt.matrix),pt.matrixWorldInverse.copy(pt.matrixWorld).invert()}this.updateCamera=function(pt){if(s===null)return;let yt=pt.near,Dt=pt.far;g.texture!==null&&(g.depthNear>0&&(yt=g.depthNear),g.depthFar>0&&(Dt=g.depthFar)),lt.near=J.near=q.near=yt,lt.far=J.far=q.far=Dt,(G!==lt.near||at!==lt.far)&&(s.updateRenderState({depthNear:lt.near,depthFar:lt.far}),G=lt.near,at=lt.far),lt.layers.mask=pt.layers.mask|6,q.layers.mask=lt.layers.mask&-5,J.layers.mask=lt.layers.mask&-3;let re=pt.parent,kt=lt.cameras;ht(lt,re);for(let ee=0;ee<kt.length;ee++)ht(kt[ee],re);lt.projectionMatrix.copy(q.projectionMatrix),lt.projectionMatrixInverse.copy(q.projectionMatrixInverse),$===null&&pt.isPerspectiveCamera&&($={camera:pt,fov:pt.fov,zoom:pt.zoom}),xt(pt,lt,re)};function xt(pt,yt,Dt){Dt===null?pt.matrix.copy(yt.matrixWorld):(pt.matrix.copy(Dt.matrixWorld),pt.matrix.invert(),pt.matrix.multiply(yt.matrixWorld)),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.updateMatrixWorld(!0),pt.projectionMatrix.copy(yt.projectionMatrix),pt.projectionMatrixInverse.copy(yt.projectionMatrixInverse),pt.isPerspectiveCamera&&(pt.fov=jr*2*Math.atan(1/pt.projectionMatrix.elements[5]),pt.zoom=1)}this.getCamera=function(){return lt},this.getFoveation=function(){if(!(p===null&&m===null))return h},this.setFoveation=function(pt){h=pt,p!==null&&(p.fixedFoveation=pt),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=pt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(lt)},this.getCameraTexture=function(pt){return x[pt]};let vt=null;function te(pt,yt){if(d=yt.getViewerPose(u||a),v=yt,d!==null){let Dt=d.views;m!==null&&(t.setRenderTargetFramebuffer(C,m.framebuffer),t.setRenderTarget(C));let re=!1;Dt.length!==lt.cameras.length&&(lt.cameras.length=0,re=!0);for(let ae=0;ae<Dt.length;ae++){let Se=Dt[ae],zt=null;if(m!==null)zt=m.getViewport(Se);else{let $e=f.getViewSubImage(p,Se);zt=$e.viewport,ae===0&&(t.setRenderTargetTextures(C,$e.colorTexture,$e.depthStencilTexture),t.setRenderTarget(C))}let Qt=tt[ae];Qt===void 0&&(Qt=new Bn,Qt.layers.enable(ae),Qt.viewport=new tn,tt[ae]=Qt),Qt.matrix.fromArray(Se.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(Se.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(zt.x,zt.y,zt.width,zt.height),ae===0&&(lt.matrix.copy(Qt.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale)),re===!0&&lt.cameras.push(Qt)}let kt=s.enabledFeatures;if(kt&&kt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&w){f=n.getBinding();let ae=f.getDepthInformation(Dt[0]);ae&&ae.isValid&&ae.texture&&g.init(ae,s.renderState)}if(kt&&kt.includes("camera-access")&&w){t.state.unbindTexture(),f=n.getBinding();for(let ae=0;ae<Dt.length;ae++){let Se=Dt[ae].camera;if(Se){let zt=x[Se];zt||(zt=new so,x[Se]=zt);let Qt=f.getCameraImage(Se);zt.sourceTexture=Qt}}}}for(let Dt=0;Dt<U.length;Dt++){let re=I[Dt],kt=U[Dt];re!==null&&kt!==void 0&&kt.update(re,yt,u||a)}vt&&vt(pt,yt),yt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:yt}),v=null}let me=new fp;me.setAnimationLoop(te),this.setAnimationLoop=function(pt){vt=pt},this.dispose=function(){}}},tv=new Fe,bp=new xe;bp.set(-1,0,0,0,1,0,0,0,1);function ev(i,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,Eu(i)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,R,D,C){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),f(g,x)):x.isMeshPhongMaterial?(r(g,x),d(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),p(g,x),x.isMeshPhysicalMaterial&&m(g,x,C)):x.isMeshMatcapMaterial?(r(g,x),v(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),w(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&l(g,x)):x.isPointsMaterial?h(g,x,R,D):x.isSpriteMaterial?u(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===wn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===wn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let R=t.get(x),D=R.envMap,C=R.envMapRotation;D&&(g.envMap.value=D,g.envMapRotation.value.setFromMatrix4(tv.makeRotationFromEuler(C)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(bp),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function l(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function h(g,x,R,D){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*R,g.scale.value=D*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function u(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function d(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function f(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function p(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function m(g,x,R){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===wn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=R.texture,g.transmissionSamplerSize.value.set(R.width,R.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,x){x.matcap&&(g.matcap.value=x.matcap)}function w(g,x){let R=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(R.matrixWorld),g.nearDistance.value=R.shadow.camera.near,g.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function nv(i,t,e,n){let s={},r={};function a(R,D){let C=D.program;n.uniformBlockBinding(R,C,s[R.id])}function l(R,D){let C=s[R.id];C===void 0&&(v(R),C=h(R),s[R.id]=C,R.addEventListener("dispose",g));let U=D.program;n.updateUBOMapping(R,U);let I=t.render.frame;r[R.id]!==I&&(u(R),r[R.id]=I)}function h(R){let D=i.createBuffer(),C=R.__size,U=R.usage;return i.bindBuffer(i.UNIFORM_BUFFER,D),i.bufferData(i.UNIFORM_BUFFER,C,U),i.bindBuffer(i.UNIFORM_BUFFER,null),D}function u(R){let D=s[R.id],C=R.uniforms,U=R.__cache;i.bindBuffer(i.UNIFORM_BUFFER,D);for(let I=0,y=C.length;I<y;I++){let T=C[I];if(Array.isArray(T))for(let $=0,q=T.length;$<q;$++)d(T[$],I,$,U);else d(T,I,0,U)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(R,D,C,U){if(p(R,D,C,U)===!0){let I=R.__offset,y=R.value;if(Array.isArray(y)){let T=0;for(let $=0;$<y.length;$++){let q=y[$],J=w(q,!0);f(q,R.__data,T),T+=J.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,R.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,I,R.__data)}}function f(R,D,C){typeof R=="number"||typeof R=="boolean"?D[C]=R:R.isMatrix3?(D[C]=R.elements[0],D[C+1]=R.elements[1],D[C+2]=R.elements[2],D[C+3]=0,D[C+4]=R.elements[3],D[C+5]=R.elements[4],D[C+6]=R.elements[5],D[C+7]=0,D[C+8]=R.elements[6],D[C+9]=R.elements[7],D[C+10]=R.elements[8],D[C+11]=0):ArrayBuffer.isView(R)?D.set(R.subarray(0,D.length-C),C):R.toArray(D,C)}function p(R,D,C,U){let I=R.value,y=D+"_"+C;if(Array.isArray(I)){U[y]===void 0&&(U[y]=[]);let T=U[y],$=!1;for(let q=0;q<I.length;q++)m(I[q],T,q)===!0&&($=!0);return $}return m(I,U,y)}function m(R,D,C){if(D[C]===void 0)return typeof R=="number"||typeof R=="boolean"?D[C]=R:ArrayBuffer.isView(R)?D[C]=R.slice():D[C]=R.clone(),!0;{let U=D[C];if(typeof R=="number"||typeof R=="boolean"){if(U!==R)return D[C]=R,!0}else{if(ArrayBuffer.isView(R))return!0;if(U.equals(R)===!1)return U.copy(R),!0}}return!1}function v(R){let D=R.uniforms,C=0,U=16;for(let y=0,T=D.length;y<T;y++){let $=Array.isArray(D[y])?D[y]:[D[y]];for(let q=0,J=$.length;q<J;q++){let tt=$[q],lt=Array.isArray(tt.value)?tt.value:[tt.value],G=Array.isArray(D[y])||Array.isArray(tt.value),at=C;for(let ot=0,St=lt.length;ot<St;ot++){let ht=lt[ot],xt=w(ht,G),vt=C%U,te=vt%xt.boundary,me=vt+te;C+=te,me!==0&&U-me<xt.storage&&(C+=U-me),ot===0&&(at=C),C+=xt.storage}let ut=tt.type==="int"?Int32Array:tt.type==="uint"?Uint32Array:Float32Array;tt.__data=new ut((C-at)/Float32Array.BYTES_PER_ELEMENT),tt.__offset=at}}let I=C%U;return I>0&&(C+=U-I),R.__size=C,R.__cache={},this}function w(R,D){let C={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(C.boundary=4,C.storage=4):R.isVector2?(C.boundary=8,C.storage=8):R.isVector3||R.isColor?(C.boundary=16,C.storage=12):R.isVector4?(C.boundary=16,C.storage=16):R.isMatrix3?(C.boundary=16,C.storage=48):R.isMatrix4?(C.boundary=16,C.storage=64):R.isTexture?oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(R)?(C.boundary=16,C.storage=R.byteLength):oe("WebGLRenderer: Unsupported uniform value type.",R),D===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function g(R){let D=R.target;D.removeEventListener("dispose",g),i.deleteBuffer(s[D.id]),delete s[D.id],delete r[D.id]}function x(){for(let R in s)i.deleteBuffer(s[R]);s={},r={}}return{bind:a,update:l,dispose:x}}var iv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vi=null;function sv(){return Vi===null&&(Vi=new Qa(iv,16,16,Vs,Ti),Vi.name="DFG_LUT",Vi.minFilter=kn,Vi.magFilter=kn,Vi.wrapS=ki,Vi.wrapT=ki,Vi.generateMipmaps=!1,Vi.needsUpdate=!0),Vi}var zc=class{constructor(t={}){let{canvas:e=Of(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:m=Wn}=t;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let w=m,g=new Set([ac,rc,sc]),x=new Set([Wn,wi,da,fr,ec,nc]),R=new Uint32Array(4),D=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[]},U=null,I=null,y=[],T=[],$=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let q=this,J=!1,tt=null,lt=null,G=null,at=null;this._outputColorSpace=on;let ut=0,ot=0,St=null,ht=-1,xt=null,vt=new tn,te=new tn,me=null,pt=new _e(0),yt=0,Dt=e.width,re=e.height,kt=1,ee=null,Me=null,ae=new tn(0,0,Dt,re),Se=new tn(0,0,Dt,re),zt=!1,Qt=new Os,$e=new El,sn=!1,yn=!1,ke=new Fe,Tn=new V,en=new tn,On={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xt=!1;function Fn(){return St===null?kt:1}let k=n;function we(b,X){return e.getContext(b,X)}let Ce,Ue,Rt,qe,ie,le,P,S,nt,bt,gt,It,Ut,ft,it,dt,L,st,ct,Lt,wt,Pt,Tt;try{let b={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Jl}`),e.addEventListener("webglcontextlost",se,!1),e.addEventListener("webglcontextrestored",he,!1),e.addEventListener("webglcontextcreationerror",At,!1),k===null){let X="webgl2";if(k=we(X,b),k===null)throw we(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(b){throw e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",he,!1),e.removeEventListener("webglcontextcreationerror",At,!1),fe("WebGLRenderer: "+b.message),b}function Vt(){Ce=new m_(k),Ce.init(),wt=new Ky(k,Ce),Ue=new s_(k,Ce,t,wt),Rt=new Jy(k,Ce),Ue.reversedDepthBuffer&&p&&Rt.buffers.depth.setReversed(!0),lt=k.createFramebuffer(),G=k.createFramebuffer(),at=k.createFramebuffer(),qe=new __(k),ie=new Uy,le=new $y(k,Ce,Rt,ie,Ue,wt,qe),P=new p_(q),S=new vg(k),Pt=new n_(k,S),nt=new g_(k,S,qe,Pt),bt=new v_(k,nt,S,Pt,qe),st=new y_(k,Ue,le),it=new r_(ie),gt=new Dy(q,P,Ce,Ue,Pt,it),It=new ev(q,ie),Ut=new Fy,ft=new Vy(Ce),L=new e_(q,P,Rt,bt,v,h),dt=new Zy(q,bt,Ue),Tt=new nv(k,qe,Ue,Rt),ct=new i_(k,Ce,qe),Lt=new x_(k,Ce,qe),qe.programs=gt.programs,q.capabilities=Ue,q.extensions=Ce,q.properties=ie,q.renderLists=Ut,q.shadowMap=dt,q.state=Rt,q.info=qe}w!==Wn&&($=new S_(w,e.width,e.height,l,s,r));let Mt=new Fu(q,k);this.xr=Mt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let b=Ce.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Ce.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return kt},this.setPixelRatio=function(b){b!==void 0&&(kt=b,this.setSize(Dt,re,!1))},this.getSize=function(b){return b.set(Dt,re)},this.setSize=function(b,X,rt=!0){if(Mt.isPresenting){oe("WebGLRenderer: Can't change size while VR device is presenting.");return}Dt=b,re=X,e.width=Math.floor(b*kt),e.height=Math.floor(X*kt),rt===!0&&(e.style.width=b+"px",e.style.height=X+"px"),$!==null&&$.setSize(e.width,e.height),this.setViewport(0,0,b,X)},this.getDrawingBufferSize=function(b){return b.set(Dt*kt,re*kt).floor()},this.setDrawingBufferSize=function(b,X,rt){Dt=b,re=X,kt=rt,e.width=Math.floor(b*rt),e.height=Math.floor(X*rt),this.setViewport(0,0,b,X)},this.setEffects=function(b){if(w===Wn){fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let X=0;X<b.length;X++)if(b[X].isOutputPass===!0){oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}$.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(vt)},this.getViewport=function(b){return b.copy(ae)},this.setViewport=function(b,X,rt,j){b.isVector4?ae.set(b.x,b.y,b.z,b.w):ae.set(b,X,rt,j),Rt.viewport(vt.copy(ae).multiplyScalar(Fn()).round())},this.getScissor=function(b){return b.copy(Se)},this.setScissor=function(b,X,rt,j){b.isVector4?Se.set(b.x,b.y,b.z,b.w):Se.set(b,X,rt,j),Rt.scissor(te.copy(Se).multiplyScalar(Fn()).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(b){Rt.setScissorTest(zt=b)},this.setOpaqueSort=function(b){ee=b},this.setTransparentSort=function(b){Me=b},this.getClearColor=function(b){return b.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(b=!0,X=!0,rt=!0){let j=0;if(b){let K=!1;if(St!==null){let Ct=St.texture.format;K=g.has(Ct)}if(K){let Ct=St.texture.type,Ht=x.has(Ct),Nt=L.getClearColor(),Bt=L.getClearAlpha(),Kt=Nt.r,ce=Nt.g,ge=Nt.b;Ht?(R[0]=Kt,R[1]=ce,R[2]=ge,R[3]=Bt,k.clearBufferuiv(k.COLOR,0,R)):(D[0]=Kt,D[1]=ce,D[2]=ge,D[3]=Bt,k.clearBufferiv(k.COLOR,0,D))}else j|=k.COLOR_BUFFER_BIT}X&&(j|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(j|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&k.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),tt=b},this.dispose=function(){e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",he,!1),e.removeEventListener("webglcontextcreationerror",At,!1),L.dispose(),Ut.dispose(),ft.dispose(),le.dispose(),ie.dispose(),P.dispose(),bt.dispose(),nt.dispose(),Pt.dispose(),Tt.dispose(),gt.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",_a),Mt.removeEventListener("sessionend",To),Pi.stop()};function se(b){b.preventDefault(),_u("WebGLRenderer: Context Lost."),J=!0}function he(){_u("WebGLRenderer: Context Restored."),J=!1;let b=qe.autoReset,X=dt.enabled,rt=dt.autoUpdate,j=dt.needsUpdate,K=dt.type;Vt(),qe.autoReset=b,dt.enabled=X,dt.autoUpdate=rt,dt.needsUpdate=j,dt.type=K}function At(b){fe("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Le(b){let X=b.target;X.removeEventListener("dispose",Le),ln(X)}function ln(b){Ri(b),ie.remove(b)}function Ri(b){let X=ie.get(b).programs;X!==void 0&&(X.forEach(function(rt){gt.releaseProgram(rt)}),b.isShaderMaterial&&gt.releaseShaderCache(b))}this.renderBufferDirect=function(b,X,rt,j,K,Ct){X===null&&(X=On);let Ht=K.isMesh&&K.matrixWorld.determinantAffine()<0,Nt=_r(b,X,rt,j,K);Rt.setMaterial(j,Ht);let Bt=rt.index,Kt=1;if(j.wireframe===!0){if(Bt=nt.getWireframeAttribute(rt),Bt===void 0)return;Kt=2}let ce=rt.drawRange,ge=rt.attributes.position,Zt=ce.start*Kt,ue=(ce.start+ce.count)*Kt;Ct!==null&&(Zt=Math.max(Zt,Ct.start*Kt),ue=Math.min(ue,(Ct.start+Ct.count)*Kt)),Bt!==null?(Zt=Math.max(Zt,0),ue=Math.min(ue,Bt.count)):ge!=null&&(Zt=Math.max(Zt,0),ue=Math.min(ue,ge.count));let Oe=ue-Zt;if(Oe<0||Oe===1/0)return;Pt.setup(K,j,Nt,rt,Bt);let Ge,Ve=ct;if(Bt!==null&&(Ge=S.get(Bt),Ve=Lt,Ve.setIndex(Ge)),K.isMesh)j.wireframe===!0?(Rt.setLineWidth(j.wireframeLinewidth*Fn()),Ve.setMode(k.LINES)):Ve.setMode(k.TRIANGLES);else if(K.isLine){let vn=j.linewidth;vn===void 0&&(vn=1),Rt.setLineWidth(vn*Fn()),K.isLineSegments?Ve.setMode(k.LINES):K.isLineLoop?Ve.setMode(k.LINE_LOOP):Ve.setMode(k.LINE_STRIP)}else K.isPoints?Ve.setMode(k.POINTS):K.isSprite&&Ve.setMode(k.TRIANGLES);if(K.isBatchedMesh)if(Ce.get("WEBGL_multi_draw"))Ve.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let vn=K._multiDrawStarts,Jt=K._multiDrawCounts,Mn=K._multiDrawCount,Te=Bt?S.get(Bt).bytesPerElement:1,Li=ie.get(j).currentProgram.getUniforms();for(let Sn=0;Sn<Mn;Sn++)Li.setValue(k,"_gl_DrawID",Sn),Ve.render(vn[Sn]/Te,Jt[Sn])}else if(K.isInstancedMesh)Ve.renderInstances(Zt,Oe,K.count);else if(rt.isInstancedBufferGeometry){let vn=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Jt=Math.min(rt.instanceCount,vn);Ve.renderInstances(Zt,Oe,Jt)}else Ve.render(Zt,Oe)};function xa(b,X,rt,j){tt!==null&&b.isNodeMaterial&&tt.setObject(j,b),sn===!0&&it.setState(b,rt,!1),b.transparent===!0&&b.side===Hn&&b.forceSinglePass===!1?(b.side=wn,b.needsUpdate=!0,Xs(b,X,j),b.side=Gs,b.needsUpdate=!0,Xs(b,X,j),b.side=Hn):Xs(b,X,j)}this.compile=function(b,X,rt=null){rt===null&&(rt=b),tt!==null&&tt.renderStart(b,X,rt),I=ft.get(rt),I.init(X),T.push(I),rt.traverseVisible(function(K){K.isLight&&K.layers.test(X.layers)&&(I.pushLight(K),K.castShadow&&I.pushShadow(K))}),b!==rt&&b.traverseVisible(function(K){K.isLight&&K.layers.test(X.layers)&&(I.pushLight(K),K.castShadow&&I.pushShadow(K))}),I.setupLights(),tt!==null&&tt.updateLights(I.state.lightsArray),yn=this.localClippingEnabled,sn=it.init(this.clippingPlanes,yn),sn===!0&&it.setGlobalState(this.clippingPlanes,X),tt!==null&&dt.render(I.state.shadowsArray,rt,X);let j=new Set;return b.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Ct=K.material;if(Ct)if(Array.isArray(Ct))for(let Ht=0;Ht<Ct.length;Ht++){let Nt=Ct[Ht];xa(Nt,rt,X,K),j.add(Nt)}else xa(Ct,rt,X,K),j.add(Ct)}),I=T.pop(),tt!==null&&tt.renderEnd(),j},this.compileAsync=function(b,X,rt=null){let j=this.compile(b,X,rt);return new Promise(K=>{function Ct(){if(j.forEach(function(Ht){let Bt=ie.get(Ht).currentProgram;(Bt===void 0||Bt.isReady())&&j.delete(Ht)}),j.size===0){K(b);return}setTimeout(Ct,10)}Ce.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let Ci=null;function mr(b){Ci&&Ci(b)}function _a(){Pi.stop()}function To(){Pi.start()}let Pi=new fp;Pi.setAnimationLoop(mr),typeof self<"u"&&Pi.setContext(self),this.setAnimationLoop=function(b){Ci=b,Mt.setAnimationLoop(b),b===null?Pi.stop():Pi.start()},Mt.addEventListener("sessionstart",_a),Mt.addEventListener("sessionend",To),this.render=function(b,X){if(X!==void 0&&X.isCamera!==!0){fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(J===!0)return;tt!==null&&tt.renderStart(b,X);let rt=Mt.enabled===!0&&Mt.isPresenting===!0,j=$!==null&&(St===null||rt)&&$.begin(q,St);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&($===null||$.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(X),X=Mt.getCamera()),b.isScene===!0&&b.onBeforeRender(q,b,X,St),I=ft.get(b,T.length),I.init(X),I.state.textureUnits=le.getTextureUnits(),T.push(I),ke.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?$e.setFromArrayCamera(X):Qt.setFromProjectionMatrix(ke,ui,X.reversedDepth),yn=this.localClippingEnabled,sn=it.init(this.clippingPlanes,yn),U=Ut.get(b,y.length),U.init(),y.push(U),this.info.render.frame++,Mt.enabled===!0&&Mt.isPresenting===!0){let Ht=q.xr.getDepthSensingMesh();Ht!==null&&gr(Ht,X,-1/0,q.sortObjects)}gr(b,X,0,q.sortObjects),U.finish(),tt!==null&&tt.updateLights(I.state.lightsArray),q.sortObjects===!0&&U.sort(ee,Me),Xt=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,Xt&&L.addToRenderList(U,b),this.info.autoReset===!0&&this.info.reset(),sn===!0&&it.beginShadows();let K=I.state.shadowsArray;if(dt.render(K,b,X),sn===!0&&it.endShadows(),(j&&$.hasRenderPass())===!1){let Ht=U.opaque,Nt=U.transmissive;if(I.setupLights(),X.isArrayCamera){let Bt=X.cameras;if(Nt.length>0)for(let Kt=0,ce=Bt.length;Kt<ce;Kt++){let ge=Bt[Kt];Ii(Ht,Nt,b,ge)}Xt&&L.render(b);for(let Kt=0,ce=Bt.length;Kt<ce;Kt++){let ge=Bt[Kt];xi(U,b,ge,ge.viewport)}}else Nt.length>0&&Ii(Ht,Nt,b,X),Xt&&L.render(b),xi(U,b,X)}St!==null&&ot===0&&(le.updateMultisampleRenderTarget(St),le.updateRenderTargetMipmap(St)),j&&$.end(q),b.isScene===!0&&b.onAfterRender(q,b,X),Pt.resetDefaultState(),ht=-1,xt=null,T.pop(),T.length>0?(I=T[T.length-1],le.setTextureUnits(I.state.textureUnits),sn===!0&&it.setGlobalState(q.clippingPlanes,I.state.camera)):I=null,y.pop(),y.length>0?U=y[y.length-1]:U=null,tt!==null&&tt.renderEnd()};function gr(b,X,rt,j){if(b.visible===!1)return;if(b.layers.test(X.layers)){if(b.isGroup)rt=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(X);else if(b.isLight)I.pushLight(b),b.castShadow&&I.pushShadow(b);else if(b.isSprite){let Ht=X.isArrayCamera?$e:Qt;if(!b.frustumCulled||b.intersectsFrustum(Ht)){j&&en.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ke);let Nt=bt.update(b),Bt=b.material;Bt.visible&&U.push(b,Nt,Bt,rt,en.z,null,X)}}else if(b.isMesh||b.isLine||b.isPoints){let Ht=X.isArrayCamera?$e:Qt;if(!b.frustumCulled||b.intersectsFrustum(Ht)){let Nt=bt.update(b),Bt=b.material;if(j&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),en.copy(b.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),en.copy(Nt.boundingSphere.center)),en.applyMatrix4(b.matrixWorld).applyMatrix4(ke)),Array.isArray(Bt)){let Kt=Nt.groups;for(let ce=0,ge=Kt.length;ce<ge;ce++){let Zt=Kt[ce],ue=Bt[Zt.materialIndex];ue&&ue.visible&&U.push(b,Nt,ue,rt,en.z,Zt,X)}}else Bt.visible&&U.push(b,Nt,Bt,rt,en.z,null,X)}}}let Ct=b.children;for(let Ht=0,Nt=Ct.length;Ht<Nt;Ht++)gr(Ct[Ht],X,rt,j)}function xi(b,X,rt,j){let{opaque:K,transmissive:Ct,transparent:Ht}=b;I.setupLightsView(rt),sn===!0&&it.setGlobalState(q.clippingPlanes,rt),j&&Rt.viewport(vt.copy(j)),K.length>0&&Gn(K,X,rt),Ct.length>0&&Gn(Ct,X,rt),Ht.length>0&&Gn(Ht,X,rt),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function Ii(b,X,rt,j){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[j.id]===void 0){let Zt=Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[j.id]=new ti(1,1,{generateMipmaps:!0,type:Zt?Ti:Wn,minFilter:hs,samples:Math.max(4,Ue.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ie.workingColorSpace})}let Ct=I.state.transmissionRenderTarget[j.id],Ht=j.viewport||vt;Ct.setSize(Ht.z*q.transmissionResolutionScale,Ht.w*q.transmissionResolutionScale);let Nt=q.getRenderTarget(),Bt=q.getActiveCubeFace(),Kt=q.getActiveMipmapLevel();q.setRenderTarget(Ct),q.getClearColor(pt),yt=q.getClearAlpha(),yt<1&&q.setClearColor(16777215,.5),q.clear(),Xt&&L.render(rt);let ce=q.toneMapping;q.toneMapping=Gi;let ge=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),I.setupLightsView(j),sn===!0&&it.setGlobalState(q.clippingPlanes,j),Gn(b,rt,j),le.updateMultisampleRenderTarget(Ct),le.updateRenderTargetMipmap(Ct),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let ue=0,Oe=X.length;ue<Oe;ue++){let Ge=X[ue],{object:Ve,geometry:vn,material:Jt,group:Mn}=Ge;if(Jt.side===Hn&&Ve.layers.test(j.layers)){let Te=Jt.side;Jt.side=wn,Jt.needsUpdate=!0,An(Ve,rt,j,vn,Jt,Mn),Jt.side=Te,Jt.needsUpdate=!0,Zt=!0}}Zt===!0&&(le.updateMultisampleRenderTarget(Ct),le.updateRenderTargetMipmap(Ct))}q.setRenderTarget(Nt,Bt,Kt),q.setClearColor(pt,yt),ge!==void 0&&(j.viewport=ge),q.toneMapping=ce}function Gn(b,X,rt){let j=X.isScene===!0?X.overrideMaterial:null;for(let K=0,Ct=b.length;K<Ct;K++){let Ht=b[K],{object:Nt,geometry:Bt,group:Kt}=Ht,ce=Ht.material;ce.allowOverride===!0&&j!==null&&(ce=j),Nt.layers.test(rt.layers)&&An(Nt,X,rt,Bt,ce,Kt)}}function An(b,X,rt,j,K,Ct){tt!==null&&K.isNodeMaterial&&tt.setObject(b,K),b.onBeforeRender(q,X,rt,j,K,Ct),b.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),K.onBeforeRender(q,X,rt,j,b,Ct),K.transparent===!0&&K.side===Hn&&K.forceSinglePass===!1?(K.side=wn,K.needsUpdate=!0,q.renderBufferDirect(rt,X,j,K,b,Ct),K.side=Gs,K.needsUpdate=!0,q.renderBufferDirect(rt,X,j,K,b,Ct),K.side=Hn):q.renderBufferDirect(rt,X,j,K,b,Ct),b.onAfterRender(q,X,rt,j,K,Ct)}function Ws(b){let X=0;for(let rt of b)rt.texture!==null&&X++;return X}function Xs(b,X,rt){X.isScene!==!0&&(X=On);let j=ie.get(b),K=I.state.lights,Ct=I.state.shadowsArray,Ht=K.state.version,Nt=gt.getParameters(b,K.state,Ct,X,rt,I.state.lightProbeGridArray),Bt=gt.getProgramCacheKey(Nt),Kt=j.programs;j.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?X.environment:null,j.fog=X.fog;let ce=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;j.envMap=P.get(b.envMap||j.environment,ce),j.envMapRotation=j.environment!==null&&b.envMap===null?X.environmentRotation:b.envMapRotation,Kt===void 0&&(b.addEventListener("dispose",Le),Kt=new Map,j.programs=Kt,j.programVariants=new Map);let ge=Kt.get(Bt);if(ge!==void 0){if(j.currentProgram===ge&&j.lightsStateVersion===Ht)return ya(b,Nt),ge}else Nt.uniforms=gt.getUniforms(b),tt!==null&&b.isNodeMaterial&&tt.build(b,rt,Nt),b.onBeforeCompile(Nt,q),ge=gt.acquireProgram(Nt,Bt),Kt.set(Bt,ge),j.uniforms=Nt.uniforms;let Zt=j.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Zt.clippingPlanes=it.uniform),ya(b,Nt),j.needsLights=va(b),j.lightsStateVersion=Ht,j.needsLights&&(Zt.ambientLightColor.value=K.state.ambient,Zt.lightProbe.value=K.state.probe,Zt.sunLights.value=K.state.sun,Zt.sunLightShadows.value=K.state.sunShadow,Zt.directionalLights.value=K.state.directional,Zt.directionalLightShadows.value=K.state.directionalShadow,Zt.spotLights.value=K.state.spot,Zt.spotLightShadows.value=K.state.spotShadow,Zt.rectAreaLights.value=K.state.rectArea,Zt.ltc_1.value=K.state.rectAreaLTC1,Zt.ltc_2.value=K.state.rectAreaLTC2,Zt.pointLights.value=K.state.point,Zt.pointLightShadows.value=K.state.pointShadow,Zt.hemisphereLights.value=K.state.hemi,Zt.sunShadowMatrix.value=K.state.sunShadowMatrix,Zt.sunShadowCascade.value=K.state.sunShadowCascade,Zt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Zt.spotLightMatrix.value=K.state.spotLightMatrix,Zt.spotLightMap.value=K.state.spotLightMap,Zt.pointShadowMatrix.value=K.state.pointShadowMatrix),j.numLightProbeGrids=Ws(I.state.lightProbeGridArray),j.currentProgram=ge,j.uniformsList=null,ge}function Yn(b,X,rt,j,K){let Ct=ie.get(b),Ht=Ct.currentProgram.id+","+j+","+K,Nt=Ct.programVariants.get(Ht);return Nt===void 0?(Nt=Xs(b,X,rt),Ct.programVariants.set(Ht,Nt)):(Ct.currentProgram=Nt,Ct.uniformsList=null,Ct.outputColorSpace=j,Ct.toneMapping=K),Nt}function xr(b){if(b.uniformsList===null){let X=b.currentProgram.getUniforms();b.uniformsList=pa.seqWithValue(X.seq,b.uniforms)}return b.uniformsList}function ya(b,X){let rt=ie.get(b);rt.outputColorSpace=X.outputColorSpace,rt.batching=X.batching,rt.batchingColor=X.batchingColor,rt.instancing=X.instancing,rt.instancingColor=X.instancingColor,rt.instancingMorph=X.instancingMorph,rt.skinning=X.skinning,rt.morphTargets=X.morphTargets,rt.morphNormals=X.morphNormals,rt.morphColors=X.morphColors,rt.morphTargetsCount=X.morphTargetsCount,rt.numClippingPlanes=X.numClippingPlanes,rt.numIntersection=X.numClipIntersection,rt.vertexAlphas=X.vertexAlphas,rt.vertexTangents=X.vertexTangents,rt.toneMapping=X.toneMapping}function _r(b,X,rt,j,K){X.isScene!==!0&&(X=On),le.resetTextureUnits();let Ct=X.fog,Ht=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?X.environment:null,Nt=St===null?q.outputColorSpace:St.isXRRenderTarget===!0?St.texture.colorSpace:Ie.workingColorSpace,Bt=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Kt=P.get(j.envMap||Ht,Bt),ce=j.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,ge=!!rt.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Zt=!!rt.morphAttributes.position,ue=!!rt.morphAttributes.normal,Oe=!!rt.morphAttributes.color,Ge=Gi;j.toneMapped&&(St===null||St.isXRRenderTarget===!0)&&(Ge=q.toneMapping);let Ve=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,vn=Ve!==void 0?Ve.length:0,Jt=ie.get(j),Mn=I.state.lights;if(sn===!0&&(yn===!0||b!==xt)){let Ze=b===xt&&j.id===ht;it.setState(j,b,Ze)}let Te=!1,Li=!1;j.version===Jt.__version?Jt.needsLights&&Jt.lightsStateVersion!==Mn.state.version||K.isBatchedMesh&&Jt.batching===!1||!K.isBatchedMesh&&Jt.batching===!0||K.isBatchedMesh&&Jt.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Jt.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Jt.instancing===!1||!K.isInstancedMesh&&Jt.instancing===!0||K.isSkinnedMesh&&Jt.skinning===!1||!K.isSkinnedMesh&&Jt.skinning===!0||K.isInstancedMesh&&Jt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Jt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Jt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Jt.instancingMorph===!1&&K.morphTexture!==null||Jt.envMap!==Kt||j.fog===!0&&Jt.fog!==Ct||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==it.numPlanes||Jt.numIntersection!==it.numIntersection)||Jt.vertexAlphas!==ce||Jt.vertexTangents!==ge||Jt.morphTargets!==Zt||Jt.morphNormals!==ue||Jt.morphColors!==Oe||Jt.morphTargetsCount!==vn||Jt.numLightProbeGrids!==Ws(I.state.lightProbeGridArray)?Te=!0:(Jt.outputColorSpace!==Nt||Jt.toneMapping!==Ge)&&(Li=!0):(Te=!0,Jt.__version=j.version);let Sn=Jt.currentProgram;(Te===!0||Li===!0)&&(Sn=Li===!0?Yn(j,X,K,Nt,Ge):Xs(j,X,K),tt&&j.isNodeMaterial&&tt.onUpdateProgram(j,Sn,Jt));let yr=!1,Ni=!1,si=!1,Ae=Sn.getUniforms(),pn=Jt.uniforms;if(Rt.useProgram(Sn.program)&&(yr=!0,Ni=!0,si=!0),j.id!==ht&&(ht=j.id,Ni=!0),yr||xt!==b){Rt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Ae.setValue(k,"projectionMatrix",b.projectionMatrix),Ae.setValue(k,"viewMatrix",b.matrixWorldInverse);let rn=Ae.map.cameraPosition;rn!==void 0&&rn.setValue(k,Tn.setFromMatrixPosition(b.matrixWorld)),Ue.logarithmicDepthBuffer&&Ae.setValue(k,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ae.setValue(k,"isOrthographic",b.isOrthographicCamera===!0),xt!==b&&(xt=b,Ni=!0,si=!0)}if(Jt.needsLights&&(Mn.state.sunShadowMap.length>0&&Ae.setValue(k,"sunShadowMap",Mn.state.sunShadowMap,le),Mn.state.directionalShadowMap.length>0&&Ae.setValue(k,"directionalShadowMap",Mn.state.directionalShadowMap,le),Mn.state.spotShadowMap.length>0&&Ae.setValue(k,"spotShadowMap",Mn.state.spotShadowMap,le),Mn.state.pointShadowMap.length>0&&Ae.setValue(k,"pointShadowMap",Mn.state.pointShadowMap,le)),K.isSkinnedMesh){Ae.setOptional(k,K,"bindMatrix"),Ae.setOptional(k,K,"bindMatrixInverse");let Ze=K.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),Ae.setValue(k,"boneTexture",Ze.boneTexture,le))}K.isBatchedMesh&&(Ae.setOptional(k,K,"batchingTexture"),Ae.setValue(k,"batchingTexture",K._matricesTexture,le),Ae.setOptional(k,K,"batchingIdTexture"),Ae.setValue(k,"batchingIdTexture",K._indirectTexture,le),Ae.setOptional(k,K,"batchingColorTexture"),K._colorsTexture!==null&&Ae.setValue(k,"batchingColorTexture",K._colorsTexture,le));let Rn=rt.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&st.update(K,rt,Sn),(Ni||Jt.receiveShadow!==K.receiveShadow)&&(Jt.receiveShadow=K.receiveShadow,Ae.setValue(k,"receiveShadow",K.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&X.environment!==null&&(pn.envMapIntensity.value=X.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=sv()),Ni){if(Ae.setValue(k,"toneMappingExposure",q.toneMappingExposure),Jt.needsLights&&qs(pn,si),Ct&&j.fog===!0&&It.refreshFogUniforms(pn,Ct),It.refreshMaterialUniforms(pn,j,kt,re,I.state.transmissionRenderTarget[b.id]),Jt.needsLights&&Jt.numLightProbeGrids>0){let Ze=C,rn=0;for(let Vn of I.state.lightProbeGridArray)Vn.texture!==null&&(Ze.textures[rn]=Vn.texture,Ze.min[rn]=Vn.boundingBox.min,Ze.max[rn]=Vn.boundingBox.max,Ze.resolution[rn]=Vn.resolution,rn++);for(let Vn in Ze)Ze[Vn].length=rn;pn.probesSH.value=Ze.textures,pn.probesMin.value=Ze.min,pn.probesMax.value=Ze.max,pn.probesResolution.value=Ze.resolution}pa.upload(k,xr(Jt),pn,le)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(pa.upload(k,xr(Jt),pn,le),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ae.setValue(k,"center",K.center),Ae.setValue(k,"modelViewMatrix",K.modelViewMatrix),Ae.setValue(k,"normalMatrix",K.normalMatrix),Ae.setValue(k,"modelMatrix",K.matrixWorld),j.uniformsGroups!==void 0){let Ze=j.uniformsGroups;for(let rn=0,Vn=Ze.length;rn<Vn;rn++){let Ys=Ze[rn];Tt.update(Ys,Sn),Tt.bind(Ys,Sn)}}return Sn}function qs(b,X){b.ambientLightColor.needsUpdate=X,b.lightProbe.needsUpdate=X,b.sunLights.needsUpdate=X,b.sunLightShadows.needsUpdate=X,b.directionalLights.needsUpdate=X,b.directionalLightShadows.needsUpdate=X,b.pointLights.needsUpdate=X,b.pointLightShadows.needsUpdate=X,b.spotLights.needsUpdate=X,b.spotLightShadows.needsUpdate=X,b.rectAreaLights.needsUpdate=X,b.hemisphereLights.needsUpdate=X}function va(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return ut},this.getActiveMipmapLevel=function(){return ot},this.getRenderTarget=function(){return St},this.setRenderTargetTextures=function(b,X,rt){let j=ie.get(b);j.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),ie.get(b.texture).__webglTexture=X,ie.get(b.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:rt,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,X){let rt=ie.get(b);rt.__webglFramebuffer=X,rt.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(b,X=0,rt=0){St=b,ut=X,ot=rt;let j=null,K=!1,Ct=!1;if(b){let Nt=ie.get(b);if(Nt.__useDefaultFramebuffer!==void 0){Rt.bindFramebuffer(k.FRAMEBUFFER,Nt.__webglFramebuffer),vt.copy(b.viewport),te.copy(b.scissor),me=b.scissorTest,Rt.viewport(vt),Rt.scissor(te),Rt.setScissorTest(me),ht=-1;return}else if(Nt.__webglFramebuffer===void 0)le.setupRenderTarget(b);else if(Nt.__hasExternalTextures)le.rebindTextures(b,ie.get(b.texture).__webglTexture,ie.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let ce=b.depthTexture;if(Nt.__boundDepthTexture!==ce){if(ce!==null&&ie.has(ce)&&(b.width!==ce.image.width||b.height!==ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(b)}}let Bt=b.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(Ct=!0);let Kt=ie.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Kt[X])?j=Kt[X][rt]:j=Kt[X],K=!0):b.samples>0&&le.useMultisampledRTT(b)===!1?j=ie.get(b).__webglMultisampledFramebuffer:Array.isArray(Kt)?j=Kt[rt]:j=Kt,vt.copy(b.viewport),te.copy(b.scissor),me=b.scissorTest}else vt.copy(ae).multiplyScalar(kt).floor(),te.copy(Se).multiplyScalar(kt).floor(),me=zt;if(rt!==0&&(j=lt),Rt.bindFramebuffer(k.FRAMEBUFFER,j)&&Rt.drawBuffers(b,j),Rt.viewport(vt),Rt.scissor(te),Rt.setScissorTest(me),K){let Nt=ie.get(b.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+X,Nt.__webglTexture,rt)}else if(Ct){let Nt=X;for(let Bt=0;Bt<b.textures.length;Bt++){let Kt=ie.get(b.textures[Bt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Bt,Kt.__webglTexture,rt,Nt)}}else if(b!==null&&rt!==0){let Nt=ie.get(b.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Nt.__webglTexture,rt)}ht=-1};function fs(b){let X=ie.get(b);return(X.__readFormat!==b.format||X.__readType!==b.type)&&(X.__readFormat=b.format,X.__readType=b.type,X.__formatReadable=Ue.textureFormatReadable(b.format),X.__typeReadable=Ue.textureTypeReadable(b.type)),X}this.readRenderTargetPixels=function(b,X,rt,j,K,Ct,Ht,Nt=0){if(!(b&&b.isWebGLRenderTarget)){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=ie.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ht!==void 0&&(Bt=Bt[Ht],Array.isArray(Bt)&&(Bt=Bt[0])),Bt){Rt.bindFramebuffer(k.FRAMEBUFFER,Bt);try{let Kt=b.textures[Nt],ce=Kt.format,ge=Kt.type;b.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Nt);let Zt=fs(Kt);if(Zt.__formatReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Zt.__typeReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=b.width-j&&rt>=0&&rt<=b.height-K&&k.readPixels(X,rt,j,K,wt.convert(ce),wt.convert(ge),Ct)}finally{let Kt=St!==null?ie.get(St).__webglFramebuffer:null;Rt.bindFramebuffer(k.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(b,X,rt,j,K,Ct,Ht,Nt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=ie.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ht!==void 0&&(Bt=Bt[Ht],Array.isArray(Bt)&&(Bt=Bt[0])),Bt)if(X>=0&&X<=b.width-j&&rt>=0&&rt<=b.height-K){Rt.bindFramebuffer(k.FRAMEBUFFER,Bt);let Kt=b.textures[Nt],ce=Kt.format,ge=Kt.type;b.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Nt);let Zt=fs(Kt);if(Zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ue=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ue),k.bufferData(k.PIXEL_PACK_BUFFER,Ct.byteLength,k.STREAM_READ),k.readPixels(X,rt,j,K,wt.convert(ce),wt.convert(ge),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let Oe=St!==null?ie.get(St).__webglFramebuffer:null;Rt.bindFramebuffer(k.FRAMEBUFFER,Oe);let Ge=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Bf(k,Ge,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ue),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ct),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(ue),k.deleteSync(Ge),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,X=null,rt=0){let j=Math.pow(2,-rt),K=Math.floor(b.image.width*j),Ct=Math.floor(b.image.height*j),Ht=X!==null?X.x:0,Nt=X!==null?X.y:0;le.setTexture2D(b,0),k.copyTexSubImage2D(k.TEXTURE_2D,rt,0,0,Ht,Nt,K,Ct),Rt.unbindTexture()},this.copyTextureToTexture=function(b,X,rt=null,j=null,K=0,Ct=0){let Ht,Nt,Bt,Kt,ce,ge,Zt,ue,Oe,Ge=b.isCompressedTexture?b.mipmaps[Ct]:b.image;if(rt!==null)Ht=rt.max.x-rt.min.x,Nt=rt.max.y-rt.min.y,Bt=rt.isBox3?rt.max.z-rt.min.z:1,Kt=rt.min.x,ce=rt.min.y,ge=rt.isBox3?rt.min.z:0;else{let Ae=Math.pow(2,-K);Ht=Math.floor(Ge.width*Ae),Nt=Math.floor(Ge.height*Ae),b.isDataArrayTexture?Bt=Ge.depth:b.isData3DTexture?Bt=Math.floor(Ge.depth*Ae):Bt=1,Kt=0,ce=0,ge=0}j!==null?(Zt=j.x,ue=j.y,Oe=j.z):(Zt=0,ue=0,Oe=0);let Ve=wt.convert(X.format),vn=wt.convert(X.type),Jt;X.isData3DTexture?(le.setTexture3D(X,0),Jt=k.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(le.setTexture2DArray(X,0),Jt=k.TEXTURE_2D_ARRAY):(le.setTexture2D(X,0),Jt=k.TEXTURE_2D),Rt.activeTexture(k.TEXTURE0),Rt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,X.flipY),Rt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),Rt.pixelStorei(k.UNPACK_ALIGNMENT,X.unpackAlignment);let Mn=Rt.getParameter(k.UNPACK_ROW_LENGTH),Te=Rt.getParameter(k.UNPACK_IMAGE_HEIGHT),Li=Rt.getParameter(k.UNPACK_SKIP_PIXELS),Sn=Rt.getParameter(k.UNPACK_SKIP_ROWS),yr=Rt.getParameter(k.UNPACK_SKIP_IMAGES);Rt.pixelStorei(k.UNPACK_ROW_LENGTH,Ge.width),Rt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ge.height),Rt.pixelStorei(k.UNPACK_SKIP_PIXELS,Kt),Rt.pixelStorei(k.UNPACK_SKIP_ROWS,ce),Rt.pixelStorei(k.UNPACK_SKIP_IMAGES,ge);let Ni=b.isDataArrayTexture||b.isData3DTexture,si=X.isDataArrayTexture||X.isData3DTexture;if(b.isDepthTexture){let Ae=ie.get(b),pn=ie.get(X),Rn=ie.get(Ae.__renderTarget),Ze=ie.get(pn.__renderTarget);Rt.bindFramebuffer(k.READ_FRAMEBUFFER,Rn.__webglFramebuffer),Rt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let rn=0;rn<Bt;rn++)Ni&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ie.get(b).__webglTexture,K,ge+rn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ie.get(X).__webglTexture,Ct,Oe+rn)),k.blitFramebuffer(Kt,ce,Kt+Ht,ce+Nt,Zt,ue,Zt+Ht,ue+Nt,k.DEPTH_BUFFER_BIT,k.NEAREST);Rt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(K!==0||b.isRenderTargetTexture||ie.has(b)){let Ae=ie.get(b),pn=ie.get(X);Rt.bindFramebuffer(k.READ_FRAMEBUFFER,G),Rt.bindFramebuffer(k.DRAW_FRAMEBUFFER,at);for(let Rn=0;Rn<Bt;Rn++)Ni?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ae.__webglTexture,K,ge+Rn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ae.__webglTexture,K),si?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,pn.__webglTexture,Ct,Oe+Rn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,pn.__webglTexture,Ct),K!==0?k.blitFramebuffer(Kt,ce,Kt+Ht,ce+Nt,Zt,ue,Zt+Ht,ue+Nt,k.COLOR_BUFFER_BIT,k.NEAREST):si?k.copyTexSubImage3D(Jt,Ct,Zt,ue,Oe+Rn,Kt,ce,Ht,Nt):k.copyTexSubImage2D(Jt,Ct,Zt,ue,Kt,ce,Ht,Nt);Rt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else si?b.isDataTexture||b.isData3DTexture?k.texSubImage3D(Jt,Ct,Zt,ue,Oe,Ht,Nt,Bt,Ve,vn,Ge.data):X.isCompressedArrayTexture?k.compressedTexSubImage3D(Jt,Ct,Zt,ue,Oe,Ht,Nt,Bt,Ve,Ge.data):k.texSubImage3D(Jt,Ct,Zt,ue,Oe,Ht,Nt,Bt,Ve,vn,Ge):b.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Ct,Zt,ue,Ht,Nt,Ve,vn,Ge.data):b.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Ct,Zt,ue,Ge.width,Ge.height,Ve,Ge.data):k.texSubImage2D(k.TEXTURE_2D,Ct,Zt,ue,Ht,Nt,Ve,vn,Ge);Rt.pixelStorei(k.UNPACK_ROW_LENGTH,Mn),Rt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Te),Rt.pixelStorei(k.UNPACK_SKIP_PIXELS,Li),Rt.pixelStorei(k.UNPACK_SKIP_ROWS,Sn),Rt.pixelStorei(k.UNPACK_SKIP_IMAGES,yr),Ct===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&k.generateMipmap(Jt),Rt.unbindTexture()},this.initRenderTarget=function(b){ie.get(b).__webglFramebuffer===void 0&&le.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?le.setTextureCube(b,0):b.isData3DTexture?le.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?le.setTexture2DArray(b,0):le.setTexture2D(b,0),Rt.unbindTexture()},this.resetState=function(){ut=0,ot=0,St=null,Rt.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ie._getUnpackColorSpace()}};var Ep={type:"change"},ku={type:"start"},Tp={type:"end"},Vc=new Ds,wp=new Kn,av=Math.cos(70*Su.DEG2RAD),_n=new V,Xn=2*Math.PI,Be={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Bu=1e-6,Wc=class extends fo{constructor(t,e=null){super(t,e),this.state=Be.NONE,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:zs.ROTATE,MIDDLE:zs.DOLLY,RIGHT:zs.PAN},this.touches={ONE:Hs.ROTATE,TWO:Hs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new V,this._lastQuaternion=new Qn,this._lastTargetPosition=new V,this._quat=new Qn().setFromUnitVectors(t.up,new V(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new la,this._sphericalDelta=new la,this._scale=1,this._panOffset=new V,this._rotateStart=new Yt,this._rotateEnd=new Yt,this._rotateDelta=new Yt,this._panStart=new Yt,this._panEnd=new Yt,this._panDelta=new Yt,this._dollyStart=new Yt,this._dollyEnd=new Yt,this._dollyDelta=new Yt,this._dollyDirection=new V,this._mouse=new Yt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=lv.bind(this),this._onPointerDown=ov.bind(this),this._onPointerUp=cv.bind(this),this._onContextMenu=gv.bind(this),this._onMouseWheel=dv.bind(this),this._onKeyDown=fv.bind(this),this._onTouchStart=pv.bind(this),this._onTouchMove=mv.bind(this),this._onMouseDown=hv.bind(this),this._onMouseMove=uv.bind(this),this._interceptControlDown=xv.bind(this),this._interceptControlUp=_v.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Be.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ep),this.update(),this.state=Be.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;_n.copy(e).sub(this.target),_n.applyQuaternion(this._quat),this._spherical.setFromVector3(_n),this.autoRotate&&this.state===Be.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Xn:n>Math.PI&&(n-=Xn),s<-Math.PI?s+=Xn:s>Math.PI&&(s-=Xn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(_n.setFromSpherical(this._spherical),_n.applyQuaternion(this._quatInverse),e.copy(this.target).add(_n),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let l=_n.length();a=this._clampDistance(l*this._scale);let h=l-a;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),r=!!h}else if(this.object.isOrthographicCamera){let l=new V(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=h!==this.object.zoom;let u=new V(this._mouse.x,this._mouse.y,0);u.unproject(this.object),this.object.position.sub(u).add(l),this.object.updateMatrixWorld(),a=_n.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Vc.origin.copy(this.object.position),Vc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Vc.direction))<av?this.object.lookAt(this.target):(wp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Vc.intersectPlane(wp,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Bu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Bu||this._lastTargetPosition.distanceToSquared(this.target)>Bu?(this.dispatchEvent(Ep),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Xn/60*this.autoRotateSpeed*t:Xn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){_n.setFromMatrixColumn(e,0),_n.multiplyScalar(-t),this._panOffset.add(_n)}_panUp(t,e){this.screenSpacePanning===!0?_n.setFromMatrixColumn(e,1):(_n.setFromMatrixColumn(e,0),_n.crossVectors(this.object.up,_n)),_n.multiplyScalar(t),this._panOffset.add(_n)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;_n.copy(s).sub(this.target);let r=_n.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,l=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Xn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Xn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Xn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Xn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,l=(t.pageY+e.y)*.5;this._updateZoomParameters(a,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Yt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function ov(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function lv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function cv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Tp),this.state=Be.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function hv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case zs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Be.DOLLY;break;case zs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Be.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Be.ROTATE}break;case zs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Be.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Be.PAN}break;default:this.state=Be.NONE}this.state!==Be.NONE&&this.dispatchEvent(ku)}function uv(i){switch(this.state){case Be.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Be.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Be.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function dv(i){this.enabled===!1||this.enableZoom===!1||this.state!==Be.NONE||(i.preventDefault(),this.dispatchEvent(ku),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Tp))}function fv(i){this.enabled!==!1&&this._handleKeyDown(i)}function pv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Hs.ROTATE:if(this.enableRotate===!1){this.state=Be.NONE;break}this._handleTouchStartRotate(i),this.state=Be.TOUCH_ROTATE;break;case Hs.PAN:if(this.enablePan===!1){this.state=Be.NONE;break}this._handleTouchStartPan(i),this.state=Be.TOUCH_PAN;break;default:this.state=Be.NONE}break;case 2:switch(this.touches.TWO){case Hs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Be.TOUCH_DOLLY_PAN;break;case Hs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Be.TOUCH_DOLLY_ROTATE;break;default:this.state=Be.NONE}break;default:this.state=Be.NONE}this.state!==Be.NONE&&this.dispatchEvent(ku)}function mv(i){switch(this._trackPointer(i),this.state){case Be.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Be.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Be.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Be.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Be.NONE}}function gv(i){this.enabled!==!1&&i.preventDefault()}function xv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function _v(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var yv=`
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
.grleg{margin:8px 0 2px;font-size:12.5px;line-height:1.45;color:#333}
.grleg .r{display:flex;gap:8px;align-items:flex-start;margin:3px 0}
.grleg i{flex:0 0 26px;height:12px;border-radius:2px;margin-top:2px;border:1px solid #ccc}
.grleg b{letter-spacing:.12em;font-size:11px;display:block;margin:6px 0 2px}
.grleg .grlf>summary{cursor:pointer;font-size:12.5px;color:#666;text-decoration:underline;margin:2px 0}`;function Je(i,t){let e=i*374761393+t*668265263;return e=(e^e>>>13)*1274126177,((e^e>>>16)>>>0)/4294967295}function qn(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),l=r*r*(3-2*r),h=Je(e,n),u=Je(e+1,n),d=Je(e,n+1),f=Je(e+1,n+1);return h+(u-h)*a+(d-h)*l+(h-u-d+f)*a*l}function ii(i,t,e=5){let n=0,s=.5,r=1;for(let a=0;a<e;a++)n+=s*qn(i*r,t*r),r*=2.03,s*=.5;return n}function vv(i,t,e=4){let n=0,s=.5,r=1;for(let a=0;a<e;a++){let l=1-Math.abs(qn(i*r,t*r)*2-1);n+=s*l*l,r*=2.1,s*=.5}return n}var ve=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},fn=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e];function Mv(i,t){let[e,n,s]=i.map(v=>v/255),r=Math.max(e,n,s),a=Math.min(e,n,s),l=(r+a)/2,h=0,u=0,d=r-a;d>1e-6&&(h=l>.5?d/(2-r-a):d/(r+a),u=r===e?(n-s)/d+(n<s?6:0):r===n?(s-e)/d+2:(e-n)/d+4,u/=6),h=Math.min(1,h*1.5+.08),l=t?Math.min(.36,Math.max(.24,l)):Math.min(.62,Math.max(.42,l));let f=l<.5?l*(1+h):l+h-l*h,p=2*l-f,m=v=>(v=(v+1)%1,v<1/6?p+(f-p)*6*v:v<.5?f:v<2/3?p+(f-p)*(2/3-v)*6:p);return[m(u+1/3)*255,m(u)*255,m(u-1/3)*255]}var Xc=new Map;function Sv(i){let t=0;for(let e=0;e<i.hn.length;e+=97)t+=i.hn[e]*(e+1);return i.VX+","+i.VY+","+i.notes.length+","+t.toFixed(4)+","+i.notes.map(e=>e.k+":"+e.e+":"+Math.round(e.x)+":"+Math.round(e.y)).join(";")}function Ap(i,t){if(!document.getElementById("gsm-relcss")){let o=document.createElement("style");o.id="gsm-relcss",o.textContent=yv,document.head.appendChild(o)}let e=t.VX,n=t.VY,s=t.CX,r=t.CY,a=(e-1)*s,l=(n-1)*r,h=58,u=.45,d=t.place||null,f=document.createElement("div");f.className="grel pnet",i.appendChild(f);let p=document.createElement("div");p.className="lbs",f.appendChild(p);let m=document.createElement("div");m.className="attr",m.style.display="none",m.textContent="Imagery \xA9 Esri, Maxar, Earthstar Geographics, and the GIS User Community \xB7 Powered by Esri",f.appendChild(m);let v=document.createElement("div");v.className="busy",v.textContent="Building the landscape\u2026",f.appendChild(v);let w=document.createElement("div");w.className="grbrand",w.innerHTML="<b>THE BEAR CANYON METHOD</b> \xB7 BY OPERATIONAL COHERENCE",i.appendChild(w);let g=document.createElement("div");g.className="grleg",i.appendChild(g);function x(o,c,_){let M=Math.max(0,Math.min(e-1.001,c/s)),E=Math.max(0,Math.min(n-1.001,_/r)),A=M|0,N=E|0,O=M-A,H=E-N,B=(F,Z)=>o[Z*e+F];return B(A,N)*(1-O)*(1-H)+B(A+1,N)*O*(1-H)+B(A,N+1)*(1-O)*H+B(A+1,N+1)*O*H}let R=12,D=28,C=24,U=65,I=(t.notes||[]).filter(o=>o.e!=null),y=(o,c)=>{let _=1e9;for(let M of I){let E=(M.x-o)**2+(M.y-c)**2;E<_&&(_=E)}return Math.sqrt(_)},T=220,$=Math.max(2,Math.round(T*l/a)),q=new Float32Array(T*$);if(!d&&I.length)for(let o=0;o<$;o++)for(let c=0;c<T;c++)q[o*T+c]=y(c/(T-1)*a,o/($-1)*l);let J=(o,c)=>{let _=Math.max(0,Math.min(T-1.001,o/a*(T-1))),M=Math.max(0,Math.min($-1.001,c/l*($-1))),E=_|0,A=M|0,N=_-E,O=M-A,H=(B,F)=>q[F*T+B];return H(E,A)*(1-N)*(1-O)+H(E+1,A)*N*(1-O)+H(E,A+1)*(1-N)*O+H(E+1,A+1)*N*O},tt=(o,c)=>d||!I.length?1:1-ve(R,D,J(o,c)),lt=(o,c)=>d||!I.length?1:1-ve(C,U,J(o,c)),G=0;if(!d)if(t.__hneu!=null)G=t.__hneu;else{let o=Array.from(t.hn).sort((c,_)=>c-_);G=o[o.length>>1]}let at=(o,c)=>{let _=x(t.hn,o,c)*h;if(d)return _;let M=lt(o,c);return M>.999?_:_*M+(G*h+(ii(o*.02+40,c*.02-9,3)-.5)*9)*(1-M)},ut=d?156543.03392*Math.cos(Math.atan(Math.sinh(Math.PI*(1-2*(d.Y0+l/2/d.k)/256))))/d.k:1,ot=d&&d.elev&&d.elev.hi>d.elev.lo?(d.elev.hi-d.elev.lo)/ut:0,St=ot?Math.max(1,Math.min(2.5,140/ot)):2.5,ht=St>1.05?"with heights exaggerated "+Math.round(St*10)/10+"\xD7 so its slopes and benches show":"true to scale";function xt(o,c){let _=Math.floor(o),M=Math.floor(c),E=9,A=9,N=0;for(let O=-1;O<=1;O++)for(let H=-1;H<=1;H++){let B=_+O,F=M+H,Z=B+Je(B,F)-o,Y=F+Je(F+71,B+13)-c,W=Z*Z+Y*Y;W<E?(A=E,E=W,N=Je(B+5,F+3)):W<A&&(A=W)}return[Math.sqrt(E),Math.sqrt(A),N]}let vt=6,te=(o,c,_)=>{let M=_/vt+o*.025-c*.012+(ii(o*.05+11,c*.05,3)-.5)*1.8;return M+.3*Math.sin(M*2.1+1.3)+.12*Math.sin(M*4.7)};function me(o,c){if(d)return d.elev?d.elev(o,c)/ut*St:0;let _=.6,M=(at(o+_,c)-at(o-_,c))/(2*_),E=(at(o,c+_)-at(o,c-_))/(2*_),A=Math.hypot(M,E),N=ve(.25,1.1,A),O=A>1e-4?-E/A:1,H=A>1e-4?M/A:0,B=o*O+c*H,F=(o*M+c*E)/(A||1),Z=(vv(B*.18+qn(o*.04,c*.04)*2,F*.025,3)-.4)*1.6*N,Y=at(o,c),W=te(o,c,Y),Q=Math.floor(W),et=W-Q,z=.2+.8*ve(.55,.7,Je(Q+77,31)*.6+qn(o*.035+Q*1.7,c*.035-Q*.9)*.7),mt=ve(.5,1.25,A)*ve(.2,.45,ii(B*.07+Q*3.7,F*.05+5,3)),Et=(ve(.68,.9,et)-et+.29)*vt*.95*mt*z;return Y+Z*(1-.5*mt)+Et+(ii(o*.08+3,c*.08+7,4)-.5)*1.1*(1-.8*mt)+(ii(o*.35,c*.35,3)-.5)*.3*(1-.6*mt)}let pt=d?2:3,yt=pt*(e-1)+1,Dt=pt*(n-1)+1,re=Sv(t),kt=Xc.has(re),ee=Xc.get(re)||{},Me=ee.hGrid||new Float32Array(yt*Dt),ae=1e9;if(!ee.hGrid)for(let o=0;o<Dt;o++)for(let c=0;c<yt;c++){let _=me(c/(yt-1)*a,o/(Dt-1)*l);Me[o*yt+c]=_}for(let o=0;o<Me.length;o++)Me[o]<ae&&(ae=Me[o]);ee.hGrid=Me,Xc.set(re,ee);let Se=ae-7;function zt(o,c){let _=Math.max(0,Math.min(yt-1.001,o/a*(yt-1))),M=Math.max(0,Math.min(Dt-1.001,c/l*(Dt-1))),E=_|0,A=M|0,N=_-E,O=M-A,H=(B,F)=>Me[F*yt+B];return H(E,A)*(1-N)*(1-O)+H(E+1,A)*N*(1-O)+H(E,A+1)*(1-N)*O+H(E+1,A+1)*N*O}let Qt=t.emo.length,$e=t.emo.map(o=>/accept/i.test(o[0])?0:/indiff/i.test(o[0])?1:/distrust/i.test(o[0])?2:/aggress/i.test(o[0])?3:4),sn=$e.indexOf(4),yn=t.notes.filter(o=>o.e!=null),ke=t.emo.map((o,c)=>Mv(o[1],c===sn)),Tn=$e.indexOf(1),en=[];if(Tn>=0&&!d){let o=yn.filter(E=>E.e===Tn),c=o.map((E,A)=>A),_=E=>c[E]===E?E:c[E]=_(c[E]),M=[];for(let E=0;E<o.length;E++)for(let A=E+1;A<o.length;A++)M.push([Math.hypot(o[E].x-o[A].x,o[E].y-o[A].y),E,A]);M.sort((E,A)=>E[0]-A[0]).forEach(([E,A,N])=>{E>95||_(A)===_(N)||(c[_(A)]=_(N),en.push([o[A].x,o[A].y,o[N].x,o[N].y]))})}let On=(o,c)=>{let _=0;return en.forEach(([M,E,A,N])=>{let O=A-M,H=N-E,B=Math.max(0,Math.min(1,((o-M)*O+(c-E)*H)/(O*O+H*H||1))),F=(M+B*O-o)**2+(E+B*H-c)**2;_+=2.4*Math.exp(-F/(2*8*8))}),_},Xt={w:150};Xt.h=Math.round(Xt.w*l/a),Xt.a=new Float32Array(Xt.w*Xt.h*(Qt+3));for(let o=0;o<Xt.h;o++)for(let c=0;c<Xt.w;c++){let _=c/(Xt.w-1)*a,M=o/(Xt.h-1)*l,E=new Float32Array(Qt),A=(o*Xt.w+c)*(Qt+3);yn.forEach(et=>{E[et.e]+=Math.exp(-((et.x-_)**2+(et.y-M)**2)/(2*26*26))}),en.length&&(E[Tn]+=On(_,M));let N=0,O=0;for(let et=0;et<Qt;et++){let z=(E[et]*(et===sn?1.6:1))**2.2;Xt.a[A+et]=z,O+=z,N+=E[et]}for(let et=0;et<Qt;et++)Xt.a[A+et]/=O||1;Xt.a[A+Qt]=ve(.04,.5,N),Xt.a[A+Qt+2]=en.length?ve(.9,2,On(_,M)):0;let H=[...E.keys()].sort((et,z)=>E[z]-E[et]),B=H[0],F=H[1],Z=E[B],Y=E[F];Xt.a[A+Qt+1]=Math.abs($e[B]-$e[F])<2||$e[B]===1||$e[F]===1||Y<.03?0:ve(.22,.42,Y/(Z+Y));let W=-1,Q=0;if(yn.forEach(et=>{let z=Math.exp(-((et.x-_)**2+(et.y-M)**2)/128);z>Q&&(Q=z,W=et.e)}),W>=0){let et=ve(.25,.7,Q)*(1-Xt.a[A+W]);if(et>.001){for(let z=0;z<Qt;z++)Xt.a[A+z]=Xt.a[A+z]*(1-et)+(z===W?et:0);Xt.a[A+Qt+1]*=1-et,W!==Tn&&(Xt.a[A+Qt+2]*=1-et),Xt.a[A+Qt]=Math.max(Xt.a[A+Qt],et)}}{let et=tt(_,M);Xt.a[A+Qt]*=et,Xt.a[A+Qt+1]*=et}}function Fn(o,c){let _=Math.min(Xt.w-1.001,o/a*(Xt.w-1)),M=Math.min(Xt.h-1.001,c/l*(Xt.h-1)),E=_|0,A=M|0,N=_-E,O=M-A,H=(Z,Y,W)=>Xt.a[(Y*Xt.w+Z)*(Qt+3)+W],B=Z=>H(E,A,Z)*(1-N)*(1-O)+H(E+1,A,Z)*N*(1-O)+H(E,A+1,Z)*(1-N)*O+H(E+1,A+1,Z)*N*O,F=[0,0,0];for(let Z=0;Z<Qt;Z++){let Y=B(Z);F=[F[0]+ke[Z][0]*Y,F[1]+ke[Z][1]*Y,F[2]+ke[Z][2]*Y]}return[F,B(Qt),B(Qt+1),B(Qt+2)]}let k=d?2560:1600,we=Math.round(k*l/a),Ce=t.__into||null,Ue=Ce?Ce.tcv:ee.tcv||document.createElement("canvas");!Ce&&!ee.tcv&&(Ue.width=k,Ue.height=we);let Rt=d?null:Ce?Ce.ncv:ee.ncv||document.createElement("canvas");Rt&&!Ce&&!ee.ncv&&(Rt.width=k,Rt.height=we);let qe=d?null:Ce?Ce.mcv:ee.mcv||document.createElement("canvas");qe&&!Ce&&!ee.mcv&&(qe.width=k,qe.height=we);let ie=pt,le=Math.floor((yt-1)/ie)+1,P=Math.floor((Dt-1)/ie)+1,S=ee.hao||new Float32Array(le*P);if(!d&&!ee.hao)for(let o=0;o<P;o++)for(let c=0;c<le;c++){let _=Math.min(a,c*ie/(yt-1)*a),M=Math.min(l,o*ie/(Dt-1)*l),E=zt(_,M),A=0;for(let N=0;N<8;N++){let O=N*Math.PI/4+.3,H=Math.cos(O),B=Math.sin(O),F=0;for(let Z of[1.5,3,5,8,12,17,24]){let Y=_+H*Z,W=M+B*Z;if(Y<0||W<0||Y>a||W>l)break;F=Math.max(F,(zt(Y,W)-E)/Z)}A+=F/Math.sqrt(1+F*F)}S[o*le+c]=A/8}d||(ee.hao=S);let nt=(o,c)=>{let _=Math.max(0,Math.min(le-1.001,o/a*(yt-1)/ie)),M=Math.max(0,Math.min(P-1.001,c/l*(Dt-1)/ie)),E=_|0,A=M|0,N=_-E,O=M-A,H=(B,F)=>S[F*le+B];return H(E,A)*(1-N)*(1-O)+H(E+1,A)*N*(1-O)+H(E,A+1)*(1-N)*O+H(E+1,A+1)*N*O};function bt(o,c,_){c=c||[[0,0,k,we]],_=_||{};let M=Ue.getContext("2d"),E=_.img||(_.img=M.createImageData(k,we)),A=E.data,N=o&&o.data,O=Rt?_.DT||(_.DT=new Float32Array(k*we)):null,H=Rt?_.RW||(_.RW=new Uint8Array(k*we)):null,B=[98,108,62],F=[140,134,86],Z=[124,96,66],Y=[86,68,50],W=[122,118,112],Q=[168,160,148],et=$t=>.3*$t[0]+.59*$t[1]+.11*$t[2],z=[184,170,150],mt=[176,144,126],Et=[150,146,140],Ft=[158,156,108],_t=[104,96,88],qt=[150,138,94],Ot=[100,112,64],jt=[66,80,50],pe=[142,98,70],De=[100,74,56],Re=[170,156,138];for(let $t of c)for(let ze=$t[1];ze<$t[3];ze++)for(let Ye=$t[0];Ye<$t[2];Ye++){let de=Ye/(k-1)*a,ye=ze/(we-1)*l,nn=a/k*1.5,Ji=zt(de,ye),Es=(zt(de+nn,ye)-zt(de-nn,ye))/(2*nn),Pe=(zt(de,ye+nn)-zt(de,ye-nn))/(2*nn),hn=Math.hypot(Es,Pe),Zn=zt(de+3*nn,ye)+zt(de-3*nn,ye)+zt(de,ye+3*nn)+zt(de,ye-3*nn)-4*Ji,Fi=ii(de*.08,ye*.08,4),dh=qn(de*1.7,ye*1.7),Oo=Je(Ye,ze),Pa=ii(de*.05+9,ye*.05,4),Ia=ve(.55,1.15,hn+(Fi-.5)*.5),La=d?1:tt(de,ye),oi=Ia*La,nr=Math.min(1,ve(.25,.55,hn+(Fi-.5)*.6)*(1-oi)+Ia*(1-La)*.85),[fh,rm,Pr,gd]=Fn(de,ye);d&&(Pr=0);let ws,Fo,Na,xd=0,Bo=0;if(d)ws=fn(B,F,ve(.35,.75,Pa)),Fo=fn(Z,Y,ve(-.2,-.9,Ji/h)*.8),Na=fn(W,Q,dh*.7).map(an=>an*(.92+.08*qn(de*.6,ye*.6)));else{let an=Math.max(oi,Pr),Ts=Math.min(1,nr+ve(-.4,-1,Ji/h)*.5*(1-oi));if(Na=Fo=ws=[0,0,0],an>.003){let As=hn>1e-4?-Pe/hn:1,$i=hn>1e-4?Es/hn:0,li=de*As+ye*$i,Lr=(de*Es+ye*Pe)/(hn||1),Nr=te(de,ye,at(de,ye)),ir=Nr*3,ci=Math.floor(Nr),_d=ir-Math.floor(ir),yd=Je(ci+300,17),cm=ve(.45,.6,Nr-ci)*(1-ve(.9,.97,Nr-ci)),hm=yd<.42?fn(z,Et,Je(ci+9,4)*.5):yd<.75?fn(mt,z,Je(ci+2,8)*.6):fn(Et,mt,Je(ci+5,1)*.4),vd=ve(.78,.98,_d),Md=1-ve(0,.07,_d),[um,dm]=xt(li*.42+ir*.35,ir*.9+li*.05),mh=1-ve(.015,.09,dm-um),Sd=(1-ve(0,.06,Math.abs(Math.sin(li*.55+(qn(de*.2,ye*.2)-.5)*4))))*ve(.55,.75,Je(ci+40,2)),fm=ve(.62,.72,ii(de*.22+40,ye*.22,3))*(1-mh)*.4,pm=ve(.62,.82,qn(li*1.1,Lr*.07+ci*.3))*.3,bd=ii(de*2.2,ye*2.2,3)-.5;Na=fn(fn(hm,Ft,fm),_t,Math.max(pm,mh*.2,Sd*.15,vd*.2,cm*.22)).map(mm=>mm*(1+bd*.1)*(1+Md*.04)),xd=(-.32*vd+.08*Md-.45*mh-.25*Sd+.36*bd)*.3}if(Ts>.003&&oi<.997){let[As,,$i]=xt(de*1.6,ye*1.6),li=ve(.3,.16,As)*ve(.62,.75,$i);Fo=fn(fn(pe,De,ve(-.2,-.9,Ji/h)*.8+(qn(de*.3,ye*.3)-.5)*.5),Re.map(Lr=>Lr*(.8+.25*$i)),li*.55),Bo+=.1*li*Ts}if(Ts<.997&&oi<.997){let As=qn(de*6.5,ye*6.5)*.65+qn(de*13.1,ye*13.1)*.35,$i=ii(de*.6+7,ye*.6-3,2);ws=fn(fn(Ot,qt,ve(.3,.7,Pa)),jt,ve(.55,.85,$i)*.3).map(ci=>ci*(.94+.12*As)),Bo+=(.06*(As-.5)+.08*($i-.5))*(1-Ts);let li=qn(de*22+qn(de*3,ye*3)*2,ye*5.5)-.5,Lr=ve(.62,.74,ii(de*.18-13,ye*.18+5,3))*(1-ve(.4,.75,Pa)),Nr=ve(.5,.72,ii(de*.035+21,ye*.035-4,3)),ir=ve(.55,.8,Je(Ye*3+1,ze*7+2));ws=fn(ws.map(ci=>ci*(1+li*.14)),fn(pe,Re,.35+ir*.35),Lr*.7),ws=fn(ws,[92,78,58],Nr*.35*(.6+.4*qn(de*2.5,ye*2.5))),Bo+=(li*.05+ir*Lr*.08)*(1-Ts)}}let ph=(ze*k+Ye)*4,In=N?[N[ph],N[ph+1],N[ph+2]]:fn(fn(ws,Fo,nr+ve(-.4,-1,Ji/h)*.5*(1-oi)),Na,oi),am=N?1:d?.93+.14*Oo:.96+.08*Oo;In=In.map(an=>an*am);let Ir=Math.max(-.28,Math.min(.18,-Zn*(d?.5:.11)));if(!d){Ir=Math.max(-.42,Ir*.7-nt(de,ye)*.5);let an=zt(de+nn,ye)+zt(de-nn,ye)+zt(de,ye+nn)+zt(de,ye-nn)-4*Ji;Ir+=Math.min(.1,Math.max(0,-an-.02)*.6)*ve(.15,.5,hn)}if(In=In.map(an=>an*(1+Ir)),d){let an=(zt(de+nn,ye)-zt(de-nn,ye))/(2*nn),Ts=(zt(de,ye+nn)-zt(de,ye-nn))/(2*nn),As=Math.hypot(an,Ts,1),$i=((an+Ts)*.7071+1)*.7071/As/.7071-1;In=In.map(li=>Math.min(255,li*(1+Math.max(-.45,Math.min(.3,$i*.9)))))}Pr>.01&&(In=fn(In,Na.map(an=>an*(1+Ir)),Pr*.85));let om=et(In),lm=et(fh)||1;In=fn(In,d?fh:fh.map(an=>Math.min(255,an*om/lm*1.05)),(d?.42:u)*rm*(1-Pr)),gd>.01&&(In=fn(In,ke[Tn].map(an=>an*(.9+.1*(1+Ir))),.8*gd));let ko=(ze*k+Ye)*4;if(A[ko]=In[0],A[ko+1]=In[1],A[ko+2]=In[2],A[ko+3]=255,O){let an=Math.max(oi,Pr);O[ze*k+Ye]=Bo*(1-an)+xd*an,H[ze*k+Ye]=an*255}}if(c.forEach($t=>M.putImageData(E,0,0,$t[0],$t[1],$t[2]-$t[0],$t[3]-$t[1])),O){let $t=Rt.getContext("2d"),ze=_.ni||(_.ni=$t.createImageData(k,we)),Ye=ze.data,de=.5/(a/k),ye=c.map(Pe=>[Pe[0]?Pe[0]+1:0,Pe[1]?Pe[1]+1:0,Pe[2]<k?Pe[2]-1:k,Pe[3]<we?Pe[3]-1:we]);for(let Pe of ye)for(let hn=Pe[1];hn<Pe[3];hn++)for(let Zn=Pe[0];Zn<Pe[2];Zn++){let Fi=O[hn*k+Math.max(0,Zn-1)],dh=O[hn*k+Math.min(k-1,Zn+1)],Oo=O[Math.max(0,hn-1)*k+Zn],Pa=O[Math.min(we-1,hn+1)*k+Zn],Ia=-(dh-Fi)/2*de,La=(Pa-Oo)/2*de,oi=Math.hypot(Ia,La,1),nr=(hn*k+Zn)*4;Ye[nr]=(Ia/oi*.5+.5)*255,Ye[nr+1]=(La/oi*.5+.5)*255,Ye[nr+2]=(1/oi*.5+.5)*255,Ye[nr+3]=255}ye.forEach(Pe=>$t.putImageData(ze,0,0,Pe[0],Pe[1],Pe[2]-Pe[0],Pe[3]-Pe[1]));let nn=qe.getContext("2d"),Ji=_.mi||(_.mi=nn.createImageData(k,we)),Es=Ji.data;for(let Pe of c)for(let hn=Pe[1];hn<Pe[3];hn++)for(let Zn=Pe[0];Zn<Pe[2];Zn++){let Fi=hn*k+Zn;Es[4*Fi]=Es[4*Fi+1]=Es[4*Fi+2]=H[Fi],Es[4*Fi+3]=255}c.forEach(Pe=>nn.putImageData(Ji,0,0,Pe[0],Pe[1],Pe[2]-Pe[0],Pe[3]-Pe[1]))}}function gt(o){let c=!o||!o.hGrid||o.hGrid.length!==Me.length||!o.EF,_=new Float32Array((yt+1)*(Dt+1)),M=Qt+3,E=Xt.w,A=Xt.h,N=!c&&o.EF.a&&o.EF.a.length===Xt.a.length;if(!c)for(let W=0;W<Dt;W++)for(let Q=0;Q<yt;Q++){let et=W*yt+Q,z=Math.abs(Me[et]-o.hGrid[et])>.12?1:0;if(!z)if(!N)z=1;else{let mt=(Math.round(W/(Dt-1)*(A-1))*E+Math.round(Q/(yt-1)*(E-1)))*M;for(let Et=0;Et<M;Et++)if(Math.abs(Xt.a[mt+Et]-o.EF.a[mt+Et])>.02){z=1;break}}_[(W+1)*(yt+1)+Q+1]=z+_[W*(yt+1)+Q+1]+_[(W+1)*(yt+1)+Q]-_[W*(yt+1)+Q]}let O=(W,Q,et,z)=>_[(z+1)*(yt+1)+et+1]-_[Q*(yt+1)+et+1]-_[(z+1)*(yt+1)+W]+_[Q*(yt+1)+W],H=48,B=26,F=[],Z=W=>Math.max(0,Math.min(yt-1,Math.floor(W/a*(yt-1)))),Y=W=>Math.max(0,Math.min(Dt-1,Math.floor(W/l*(Dt-1))));for(let W=0;W<we;W+=H)for(let Q=0;Q<k;Q+=H){let et=Q/(k-1)*a-B,z=Math.min(k,Q+H)/(k-1)*a+B,mt=W/(we-1)*l-B,Et=Math.min(we,W+H)/(we-1)*l+B;if(!c&&O(Z(et),Y(mt),Math.min(yt-1,Z(z)+1),Math.min(Dt-1,Y(Et)+1))<=0)continue;let Ft=[Math.max(0,Q-2),Math.max(0,W-2),Math.min(k,Q+H+2),Math.min(we,W+H+2)];Ft.k=Q+","+W,Ft.x=(Q+H/2)/(k-1)*a,Ft.y=(W+H/2)/(we-1)*l,F.push(Ft)}return F}let It=null,Ut={};if(Ce?It=gt(t.__prev):ee.tcv||bt(null),Ce||(ee.tcv=Ue,Rt&&(ee.ncv=Rt,ee.mcv=qe)),t.__ground)return kt||Xc.delete(re),{hGrid:Me,tcv:Ue,ncv:Rt,mcv:qe,EF:Xt,tiles:It||[],paintTiles:o=>bt(null,o,Ut)};function ft(){if(!d)return;if(ee.placed){m.style.display="";return}let o=a/d.k,c=Math.max(1,Math.min(18,Math.round(Math.log2(k*1.3/o)))),_,M,E,A,N=()=>{let Y=2**c;_=Math.floor(d.X0*Y/256),M=Math.floor((d.X0+o)*Y/256),E=Math.floor(d.Y0*Y/256),A=Math.floor((d.Y0+l/d.k)*Y/256)};for(N();(M-_+1)*(A-E+1)>64&&c>1;)c--,N();let O=2**c,H=k/(o*O),B=we/(l/d.k*O),F=(Y,W)=>new Promise(Q=>{let et=document.createElement("canvas");et.width=k,et.height=we;let z=et.getContext("2d");W&&(z.fillStyle="#c9c4b8",z.fillRect(0,0,k,we));let mt=(M-_+1)*(A-E+1),Et=0,Ft=()=>{--mt===0&&Q(Et?et:null)};setTimeout(()=>{mt=1,Ft()},2e4);for(let _t=_;_t<=M;_t++)for(let qt=E;qt<=A;qt++){let Ot=new Image;Ot.crossOrigin="anonymous",Ot.onload=()=>{try{z.drawImage(Ot,(_t*256-d.X0*O)*H,(qt*256-d.Y0*O)*B,256*H+1,256*B+1),Et++}catch{}Ft()},Ot.onerror=Ft,Ot.src=Y.replace("{z}",c).replace("{y}",qt).replace("{x}",_t)}}),Z="https://server.arcgisonline.com/ArcGIS/rest/services/";Promise.all([F(Z+"World_Imagery/MapServer/tile/{z}/{y}/{x}",1),F(Z+"Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}"),F(Z+"Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}")]).then(([Y,W,Q])=>{if(!Rr)return;let et=null;try{et=Y&&Y.getContext("2d").getImageData(0,0,k,we)}catch{et=null}et&&bt(et);let z=Ue.getContext("2d");[W,Q].forEach(mt=>{if(mt)try{z.drawImage(mt,0,0)}catch{}}),(d.areas||[]).forEach(mt=>{if(!mt.pts||mt.pts.length<3)return;z.beginPath(),mt.pts.forEach((Ft,_t)=>z[_t?"lineTo":"moveTo"](Ft[0]/a*k,Ft[1]/l*we)),z.closePath();let Et=mt.e==null?[255,255,255]:ke[mt.e];z.fillStyle=`rgba(${Et.map(Ft=>Ft|0).join(",")},0.5)`,z.fill(),z.lineJoin="round",z.lineWidth=10,z.strokeStyle="rgba(255,255,255,0.9)",z.stroke(),z.lineWidth=5,z.strokeStyle=`rgb(${Et.map(Ft=>Ft*.7|0).join(",")})`,z.stroke()}),et&&(ee.placed=1,m.style.display=""),he.needsUpdate=!0,Ne=!0})}let it=new zc({antialias:!0,preserveDrawingBuffer:!0});it.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),it.shadowMap.enabled=!0,it.shadowMap.type=d?cr:$l,it.outputColorSpace=on,it.toneMapping=po,it.toneMappingExposure=1.3,f.insertBefore(it.domElement,p),v.remove();let dt=new na;dt.background=new _e("#ffffff");let L=new Bn(30,1.6,1,5e3),st=new Wc(L,it.domElement);st.enableDamping=!0,st.maxPolarAngle=Math.PI*.47,st.minDistance=120,st.maxDistance=1400,dt.add(d?new ra(16777215,10130308,1):new ra(14871541,9403494,.85));let ct=new aa(d?16774890:16773340,3.3);d?ct.position.set(-260,260,-160):ct.position.set(-290,215,-175),ct.castShadow=!0,ct.shadow.mapSize.set(d?2048:4096,d?2048:4096),ct.shadow.bias=-6e-4,ct.shadow.normalBias=.6,Object.assign(ct.shadow.camera,{left:-260,right:260,top:200,bottom:-200,near:10,far:900}),dt.add(ct);let Lt=new aa(16777215,.9);if(Lt.position.set(120,90,400),dt.add(Lt),!d){let o=new na,c=new cs(10,32,16),_=new mi({side:wn,vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec3 d; void main(){ float y = normalize(d).y; vec3 c = y > 0.0 ? mix(vec3(0.95, 0.93, 0.88), vec3(0.55, 0.68, 0.88), pow(y, 0.6)) : mix(vec3(0.62, 0.52, 0.42), vec3(0.32, 0.27, 0.22), -y); gl_FragColor = vec4(c * 1.4, 1.0); }"});o.add(new ne(c,_));let M=new ma(it);dt.environment=M.fromScene(o,.02).texture,dt.environmentIntensity=.3,M.dispose()}let wt={n:{value:1e5},f:{value:2e5}},Pt=()=>{if(!d){let o=L.position.distanceTo(st.target);wt.n.value=o*.9,wt.f.value=o*1.5}it.render(dt,L)},Tt=o=>o-a/2,Vt=o=>o-l/2,Mt=new ls(a,l,yt-1,Dt-1);Mt.rotateX(-Math.PI/2);let se=Mt.attributes.position;for(let o=0;o<yt*Dt;o++)se.setY(o,Me[o]);Mt.computeVertexNormals();let he=new di(Ue);he.colorSpace=on,he.anisotropy=8;let At=new Xe({map:he,roughness:.95});if(Rt){let o=new di(Rt);o.anisotropy=8,At.normalMap=o,At.normalScale.set(1,1)}if(qe){let o=new di(qe);At.userData.mt=o,At.onBeforeCompile=c=>{c.uniforms.rockMask={value:o},c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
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
{ float hz = clamp((length(vViewPosition) - hazeN) / max(1.0, hazeF - hazeN), 0.0, 1.0); gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.86, 0.89, 0.93), hz * 0.2); }`).replace("uniform sampler2D rockMask;","uniform sampler2D rockMask; uniform float hazeN; uniform float hazeF;"),c.uniforms.hazeN=wt.n,c.uniforms.hazeF=wt.f}}let Le=new ne(Mt,At);if(Le.castShadow=Le.receiveShadow=!0,Le.userData.fix=1,dt.add(Le),!d){let o=[],c=[],M=[];(t.routes||[]).forEach(N=>N.pts.forEach((O,H)=>{H%3===0&&M.push(O)}));for(let N=3;N<l-3;N+=2)for(let O=3;O<a-3;O+=2){let H=O+(Je(O*7|0,N*13|0)-.5)*2,B=N+(Je(N*11|0,O*5|0)-.5)*2,[,F,Z,Y]=Fn(H,B);if(Z>.03||Y>.03)continue;let W=1e9;for(let _t of t.notes||[]){let qt=Math.hypot(_t.x-H,_t.y-B);qt<W&&(W=qt)}let Q=0;if(F>.34||Math.hypot(H-t.GOAL.x,B-t.GOAL.y)<24||Math.hypot(H-t.START.x,B-t.START.y)<12||M.some(_t=>Math.hypot(_t[0]-H,_t[1]-B)<7))continue;let et=.8;if(Math.hypot(zt(H+et,B)-zt(H-et,B),zt(H,B+et)-zt(H,B-et))/(2*et)>.55)continue;let mt=ii(H*.035+21,B*.035-4,3),Et=Je(H*31|0,B*17|0),Ft=Math.max(1-ve(.04,.34,F),Q);Et<Math.min(.95,ve(.28,.58,mt)*1.05+.12)*Ft?o.push([H,B,.75+.5*Je(B*3|0,H*9|0),Je(H|0,B*29|0)]):Et>1-(.08+ve(.3,.6,mt)*.16)*Ft?o.push([H,B,.4+.25*Je(H*5|0,B*3|0),Je(B*7|0,H|0)]):Et>1-.85*Ft*(1-.6*ve(.55,.75,mt))&&c.push([H,B,1.5+.9*Je(H*3|0,B*19|0),Je(B*23|0,H*3|0)])}let E=new mn,A=(N,O,H)=>{O.forEach((B,F)=>{H(B),E.updateMatrix(),N.setMatrixAt(F,E.matrix)}),N.instanceMatrix.needsUpdate=!0,N.castShadow=!0,N.receiveShadow=!0,dt.add(N)};if(o.length){let N=new sa(1.35,4.6,7);N.translate(0,3.9,0);let O=new sa(1.05,3.2,6);O.rotateY(.5),O.translate(.12,5.8,-.08);let H=new fi(.16,.24,2.2,5);H.translate(0,1.1,0);let B=new Xe({color:16777215,roughness:.85,flatShading:!0,emissive:1054475,emissiveIntensity:.35}),F=new Xe({color:5916214,roughness:.95}),Z=new Us(N,B,o.length),Y=new Us(O,B,o.length),W=new Us(H,F,o.length),Q=new _e,et=z=>{E.position.set(Tt(z[0]),zt(z[0],z[1])-.2,Vt(z[1])),E.rotation.set((z[3]-.5)*.08,z[3]*6.28,(z[2]-1)*.1),E.scale.set(z[2]*(.9+.2*z[3]),z[2],z[2]*(.9+.2*z[3]))};A(Z,o,et),A(Y,o,et),A(W,o,et),o.forEach((z,mt)=>{Q.setRGB(.2+.05*z[3],.28+.06*z[3],.17+.04*z[3],on),Z.setColorAt(mt,Q),Q.setRGB(.24+.05*z[3],.33+.06*z[3],.2+.04*z[3],on),Y.setColorAt(mt,Q)})}if(c.length){let N=[];for(let Z=0;Z<14;Z++){let Y=Z/14*6.28+Je(Z,3)*.6,W=.25+.35*Je(Z,7),Q=1.1+.9*Je(Z,11),et=.09,z=Math.cos(Y)*.18,mt=Math.sin(Y)*.18,Et=z+Math.cos(Y)*W,Ft=mt+Math.sin(Y)*W,_t=-Math.sin(Y)*et,qt=Math.cos(Y)*et;N.push(z-_t,0,mt-qt,z+_t,0,mt+qt,Et,Q,Ft)}let H=new En;H.setAttribute("position",new We(N,3)),H.computeVertexNormals();let B=new Us(H,new Xe({color:16777215,roughness:1,side:Hn}),c.length),F=new _e;A(B,c,Z=>{E.position.set(Tt(Z[0]),zt(Z[0],Z[1])-.05,Vt(Z[1])),E.rotation.set(0,Z[3]*6.28,0),E.scale.set(Z[2],Z[2]*(.9+.4*Z[3]),Z[2])}),c.forEach((Z,Y)=>{let W=Z[3];F.setRGB(.6-.2*W,.55-.08*W,.3-.06*W,on),B.setColorAt(Y,F)}),B.castShadow=!1}}function ln(o){let c=new En,_=[],M=[];o.forEach(E=>{_.push(Tt(E[0]),zt(E[0],E[1]),Vt(E[1]),Tt(E[0]),Se,Vt(E[1]))});for(let E=0;E<o.length-1;E++){let A=2*E;M.push(A,A+1,A+2,A+2,A+1,A+3)}return c.setAttribute("position",new We(_,3)),c.setIndex(M),c.computeVertexNormals(),c}let Ri=new Xe({color:1907738,roughness:1,side:Hn}),xa=200,Ci={s:[],n:[],w:[],e:[]};for(let o=0;o<=xa;o++){let c=o/xa;Ci.s.push([c*a,l]),Ci.n.push([a-c*a,0]),Ci.w.push([0,c*l]),Ci.e.push([a,l-c*l])}Object.values(Ci).forEach(o=>{let c=new ne(ln(o),Ri);c.receiveShadow=!0,c.userData.wall=o,dt.add(c)});{let o=1e9;Ci.s.forEach(_=>{o=Math.min(o,zt(_[0],_[1]))});let c=o-Se;if(c>1.5){let _=document.createElement("canvas");_.width=2048,_.height=96;let M=_.getContext("2d");M.fillStyle="#d8d4cc",M.textAlign="center",M.textBaseline="middle",M.font="600 52px Helvetica, Arial, sans-serif";let E="The Bear Canyon Method by Operational Coherence";"letterSpacing"in M&&(M.letterSpacing="4px"),M.fillText(E,1024,50);let A=Math.min(2040,M.measureText(E).width+40),N=Math.min(c*.42,9),O=N*_.width/_.height*.98,H=new di(_);H.colorSpace=on,H.anisotropy=8;let B=new ne(new ls(Math.min(O,a*.9),N),new Dn({map:H,transparent:!0,opacity:.85,depthWrite:!1}));O>a*.9&&(B.scale.y=a*.9/O),B.userData.fix=1,B.position.set(0,Se+c*.5,l/2+.25),N>=4&&dt.add(B)}if(!(c>1.5)||Math.min(c*.42,9)<4){let _=document.createElement("canvas");_.width=2048,_.height=96;let M=_.getContext("2d");M.fillStyle="#55524c",M.textAlign="center",M.textBaseline="middle",M.font="600 52px Helvetica, Arial, sans-serif","letterSpacing"in M&&(M.letterSpacing="4px"),M.fillText("The Bear Canyon Method by Operational Coherence",1024,50);let E=new di(_);E.colorSpace=on,E.anisotropy=8;let A=7,N=Math.min(A*_.width/_.height*.98,a*.9),O=new Dn({map:E,transparent:!0,opacity:.85,depthWrite:!1}),H=new ne(new ls(N,A*N/(A*_.width/_.height*.98)),O);H.rotation.x=-Math.PI/2,H.userData.fix=1,H.position.set(0,Se+.05,l/2+8),dt.add(H)}}let mr=new ne(new Ei(a+30,4,l+30),new Xe({color:15658732,roughness:.9}));mr.position.y=Se-2,mr.receiveShadow=!0,mr.userData.fix=1,dt.add(mr);let _a=t.notes.map(o=>[o.x,o.y]).concat([[t.GOAL.x,t.GOAL.y],[t.START.x,t.START.y]]),To=[0,Math.PI,.35,Math.PI-.35,-.35,Math.PI+.35,.8,Math.PI-.8,-.8,Math.PI+.8,Math.PI/2,-Math.PI/2];function Pi(o,c){let M=(A,N)=>A>=3&&A<=a-3&&N>=3&&N<=l-3&&_a.every(O=>Math.hypot(O[0]-A,O[1]-N)>=15),E=[o,c];if(!M(o,c))t:for(let A=4;A<=40;A+=4)for(let N of To){let O=o+Math.cos(N)*A,H=c+Math.sin(N)*A;if(M(O,H)){E=[O,H];break t}}return _a.push(E),E}let gr=(t.qpos||[]).map(o=>{if(!o)return o;let c=Pi(o.x,o.y);return Object.assign({},o,{x:c[0],y:c[1]})}),xi=(t.read||[]).map(o=>o.at?Pi(o.at[0],o.at[1]):o.at),Ii=[],Gn=new Xe({color:1118481,roughness:.6});function An(o,c,_,M,E,A,N,O,H){let B=document.createElement("div");B.className="lb "+c+(H?" hit":""),B.textContent=o,p.appendChild(B);let F={el:B,v:new V(Tt(_),zt(_,M)+E,Vt(M)),pri:A,ax:N||0,ay:O||0,info:H};return Ii.push(F),H&&(B.addEventListener("mouseenter",Z=>{K||Ct(F,Z)}),B.addEventListener("mouseleave",()=>{K||Ht()}),B.addEventListener("click",Z=>{Z.stopPropagation(),K=K===F?null:F,K?Ct(F,Z):Ht()})),F}let Ws=[],Xs=new ia({color:2236962,transparent:!0,opacity:.55}),Yn=t.clusters||null,xr={},ya=[];Yn&&Yn.list.forEach((o,c)=>o.ks.forEach(_=>{xr[_]=c}));let _r={},qs=[];Yn&&(t.read||[]).forEach((o,c)=>((o.text||"")+" "+(o.title||"")+" "+(o.cap||"")).replace(new RegExp("\\b"+(t.np||"N")+"(\\d+)\\b","g"),(_,M)=>((_r[+M]=_r[+M]||{})[c]=1,_)));function va(o){qs.forEach(c=>{c.hid=!(o!=null&&c.rds[o]),c.hid&&(c.el.style.display="none")}),Ne=!0}let fs=!!t.card;t.notes.forEach(o=>{if(fs)return;let c=zt(o.x,o.y);if(Yn){let N=xr[o.k],O=N!=null,H=o.e==null?16777215:new _e(`rgb(${t.emo[o.e][1].join(",")})`),B=new Xe({color:H,roughness:.5,transparent:!0,opacity:O?1:.5}),F=new ne(new cs(O?2.4:1.5,14,10),B);F.position.set(Tt(o.x),c+(O?7:4.5),Vt(o.y)),O&&(F.castShadow=!0),dt.add(F);let Z=new Dn({color:16777215,side:wn,transparent:!0,opacity:O?1:.5}),Y=new ne(new cs(O?3.1:1.9,14,10),Z);Y.position.copy(F.position),dt.add(Y);let W=null;O&&(W=new ne(new fi(.3,.3,7,6),Gn),W.position.set(Tt(o.x),c+3.5,Vt(o.y)),dt.add(W)),ya.push({ci:O?N:-1,m:B,rm:Z,st:W,base:O?1:.5});let Q={el:document.createElement("div")};_r[o.k]&&(Q=An((t.np||"N")+o.k,"nl",o.x,o.y,O?7:4.5,1,6,-8,{head:(t.np||"N")+o.k+" \xB7 "+(o.e==null?"no emotion marked":t.emo[o.e][0].toUpperCase())+(o.q?" \xB7 Q."+o.q:""),body:o.t||""}),Q.head=F.position,Q.isN=1,Q.rds=_r[o.k],Q.hid=!0,Q.el.style.display="none",qs.push(Q)),Ws.push({q:o.q,st:Y,hd:F,lo:Q,sp:null}),W&&Ws.push({q:o.q,st:W,hd:F,lo:{el:document.createElement("div")},sp:null});return}let _=new ne(new fi(.4,.4,10,6),Gn);_.position.set(Tt(o.x),c+5,Vt(o.y)),_.castShadow=!0,dt.add(_);let M=new ne(new cs(2.8,18,12),new Xe({color:o.e==null?16777215:new _e(`rgb(${t.emo[o.e][1].join(",")})`),roughness:.5}));M.position.set(Tt(o.x),c+11,Vt(o.y)),M.castShadow=!0,dt.add(M);let E=An((t.np||"N")+o.k,"nl",o.x,o.y,11,1,6,-8,{head:(t.np||"N")+o.k+" \xB7 "+(o.e==null?"no emotion marked":t.emo[o.e][0].toUpperCase())+(o.q?" \xB7 Q."+o.q:""),body:o.t||""}),A=null;if(t.spokes&&o.q){let N=gr.find(O=>O&&O.q===o.q);if(N){let O=[];for(let H=0;H<=24;H++){let B=H/24,F=N.x+(o.x-N.x)*B,Z=N.y+(o.y-N.y)*B;O.push(new V(Tt(F),zt(F,Z)+1.4,Vt(Z)))}A=new eo(new En().setFromPoints(O),Xs),dt.add(A)}}E.head=M.position,E.isN=1,Ws.push({q:o.q,st:_,hd:M,lo:E,sp:A})}),gr.forEach(o=>{if(!o||fs)return;let c=zt(o.x,o.y),_=new ne(new fi(.55,.55,18,6),Gn);_.position.set(Tt(o.x),c+9,Vt(o.y)),_.castShadow=!0,dt.add(_);let M=new ne(new Ei(7,4.2,.6),Gn);M.position.set(Tt(o.x)+3.2,c+16.4,Vt(o.y)),M.castShadow=!0,dt.add(M),An("Q."+o.q,"ql",o.x,o.y,16.4,2,-4,-10,{head:"Q."+o.q+(o.title?" \xB7 "+o.title:""),body:o.ans||"No answer written yet.",sm:o.n?"Placed at the middle of its "+o.n+" note"+(o.n>1?"s":"")+".":"No notes yet; placed on the line between present and goal."})});{let o=t.START,c=zt(o.x,o.y),_=new ne(new fi(.6,.6,22,6),Gn);_.position.set(Tt(o.x),c+11,Vt(o.y)),_.castShadow=!0,dt.add(_);let M=new ne(new Ei(.5,7,11),new Xe({color:3054405,roughness:.55}));M.position.set(Tt(o.x),c+18.5,Vt(o.y)+5.5),M.castShadow=!0,dt.add(M),An("START","pl",o.x,o.y,24,3,-30,-24,d?{head:"START",body:"The note farthest from the goal. The ways run from here to the goal."}:{head:"START",body:"Where things stand now. The landscape runs from here toward the goal."})}let b=(o,c,_)=>{let M=[];for(let E=0;E<=64;E++){let A=E/64*Math.PI*2,N=o+Math.cos(A)*_,O=c+Math.sin(A)*_;M.push(new V(Tt(N),zt(N,O)+.5,Vt(O)))}return M},X=[];[22,14,6].forEach(o=>{let c=b(t.GOAL.x,t.GOAL.y,o);for(let _=0;_<64;_+=o>10?2:4)X.push(c[_])}),[22,14,6].forEach(o=>{let c=new ei(b(t.GOAL.x,t.GOAL.y,o),!0);dt.add(new ne(new Hi(c,80,1,6,!0),new Xe({color:16777215}))),dt.add(new ne(new Hi(c,80,.5,6,!0),Gn))});{let o=t.GOAL,c=zt(o.x,o.y),_=new ne(new fi(.6,.6,16,6),Gn);_.position.set(Tt(o.x),c+8,Vt(o.y)),dt.add(_),_.scale.y=1.5,_.position.y=c+12;let M=document.createElement("canvas");M.width=96,M.height=64;{let N=M.getContext("2d");for(let O=0;O<6;O++)for(let H=0;H<4;H++)N.fillStyle=(O+H)%2?"#111111":"#ffffff",N.fillRect(O*16,H*16,16,16)}let E=new di(M);E.colorSpace=on,E.magFilter=dn;let A=new ne(new Ei(.5,8,12),new Xe({map:E,roughness:.6}));A.position.set(Tt(o.x),c+20,Vt(o.y)+6),A.castShadow=!0,dt.add(A),An("GOAL","pl",o.x,o.y,25,3,-22,-22,{head:"GOAL",body:t.goalText||"No goal written yet."})}if(!d){let o=-1e9;for(let A=0;A<=60;A++)o=Math.max(o,zt(0,A/60*20));let c=An("\u2191 HELP","side",0,2,0,4,-104,-10);c.rt=1,c.v.set(Tt(-6),o+4,Vt(2));let _=An("\u2193 HINDER","side hd",0,l-2,0,4,-128,-10);_.rt=1,_.v.set(Tt(-6),(zt(0,l-2)+Se)/2,Vt(l)),An("\u2190 PRESENT","side ax",0,l,0,4,0,10).v.set(Tt(0),Se,Vt(l)+4);let E=An("FUTURE \u2192","side ax",a,l,0,4,-120,10);E.rt=1,E.v.set(Tt(a),Se,Vt(l)+4)}let rt=(t.read||[]).map((o,c)=>{let _=An(String(c+1),"rdm",xi[c][0],xi[c][1],21,5,-11,-11,{head:c+1+" \xB7 "+(o.title||""),body:o.text||"",rd:c}),M=zt(xi[c][0],xi[c][1]),E=new ne(new fi(.35,.35,20,6),Gn);E.position.set(Tt(xi[c][0]),M+10,Vt(xi[c][1])),E.castShadow=!0,dt.add(E);let A=new ne(new cs(2.6,16,12),Gn);A.position.set(Tt(xi[c][0]),M+21,Vt(xi[c][1])),A.castShadow=!0,dt.add(A);let N=new ne(new lr(2.7,.35,6,24),new Xe({color:16777215}));return N.position.copy(A.position),dt.add(N),_.rim=N,_.head=A.position,_}),j=document.createElement("div");j.className="tip",f.appendChild(j);let K=null;function Ct(o,c){if(cn&&cn.paused==null)return;j.innerHTML="";let _=document.createElement("b");_.textContent=o.info.head,j.appendChild(_);let M=String(o.info.body||"");if(j.appendChild(document.createTextNode(M.length>(o.info.long?900:420)?M.slice(0,400).replace(/\s+\S*$/,"")+"\u2026":M)),o.info.sm){let O=document.createElement("div");O.className="sm",O.textContent=o.info.sm,j.appendChild(O)}Ne=!0,j.style.display="block";let E=f.getBoundingClientRect(),A=(c?c.clientX:E.left)-E.left,N=(c?c.clientY:E.top)-E.top;j.style.left=Math.max(4+(parseFloat(p.style.left)||0),Math.min(E.width-j.offsetWidth-4,A+12))+"px",j.style.top=Math.max(4,N-10-j.offsetHeight)+"px",rt.forEach((O,H)=>O.el.classList.toggle("on",H===o.info.rd)),qs.length&&va(o.info.rd),t.onHL&&t.onHL(o.info.rd==null?null:o.info.rd),o.info.way&&Xi(o.info.way)}function Ht(){Ne=!0,K||Xi(null),j.style.display="none",rt.forEach(o=>o.el.classList.remove("on")),qs.length&&va(null),t.onHL&&t.onHL(null)}function Nt(o){let c=it.domElement.getBoundingClientRect(),_=o.clientX-c.left,M=o.clientY-c.top,E=null,A=20;return Ii.forEach(N=>{if(!N.info||N.sx==null||N.off)return;let O=Math.hypot(N.sx-_,N.sy-M);O<A&&(A=O,E=N)}),E}let Bt=o=>{K&&!f.contains(o.target)&&(K=null,Xi(null),Ht())};document.addEventListener("click",Bt,!0);let Kt=null;it.domElement.addEventListener("pointermove",o=>{if(o.buttons||K)return;let c=Nt(o);if(c){Ct(c,o);return}let _=Hu(o);if(Xi(_),_){let M=t.routes.find(E=>E.key===_);Ct({info:{head:_+" \xB7 "+M.name,body:M.text||""}},o)}else j.style.display!=="none"&&Ht()}),it.domElement.addEventListener("pointerdown",o=>{Kt=[o.clientX,o.clientY]}),it.domElement.addEventListener("pointerup",o=>{if(!Kt||Math.hypot(o.clientX-Kt[0],o.clientY-Kt[1])>5)return;let c=Nt(o);if(c){K=c,Ct(c,o);return}let _=Hu(o);if(_){let M=t.routes.find(E=>E.key===_);K={info:{head:_+" \xB7 "+M.name,body:M.text||""}},Xi(_),Ct(K,o)}else{let M=t.onGround&&Rp(o),E=M&&t.onGround(M[0],M[1]);E?(K={info:E},Xi(null),Ct(K,o)):(K=null,Xi(null),Ht())}}),it.domElement.addEventListener("pointerleave",()=>{K||(Xi(null),j.style.display!=="none"&&Ht())});let ce={A:"#111111",B:"#f4f4f4",C:"#e0007a"},ge={},Zt=[];function ue(o,c,_,M,E,A,N){E=E||0,A=A??1,M=M||Math.max(60,Math.min(1400,Math.ceil(o.getLength()*(A-E)/.7)));let O=[],H=[],B=[];for(let Y=0;Y<=M;Y++)O.push(o.getPointAt(E+(A-E)*Y/M));let F=(Y,W)=>zt(Y+a/2,W+l/2);for(let Y=0;Y<=M;Y++){let W=O[Math.max(0,Y-1)],Q=O[Math.min(M,Y+1)],et=Q.x-W.x,z=Q.z-W.z,mt=Math.hypot(et,z)||1,Et=-z/mt,Ft=et/mt,_t=N?c*(1-Y/M):c,qt=F(O[Y].x,O[Y].z);for(let Ot of[-1,1]){let jt=O[Y].x+Et*_t/2*Ot,pe=O[Y].z+Ft*_t/2*Ot;H.push(jt,Math.max(F(jt,pe),qt,F((jt+O[Y].x)/2,(pe+O[Y].z)/2))+_,pe)}}for(let Y=0;Y<M;Y++){let W=2*Y;B.push(W,W+1,W+2,W+1,W+3,W+2)}let Z=new En;return Z.setAttribute("position",new We(H,3)),Z.setIndex(B),Z.computeVertexNormals(),Z}let Oe=(o,c)=>(o.side=Hn,o.transparent=!0,o.depthWrite=!1,o.polygonOffset=!0,o.polygonOffsetFactor=-c,o.polygonOffsetUnits=-c*2,o),Ge=[];Yn&&Yn.list.forEach((o,c)=>{let _=t.notes.filter(z=>xr[z.k]===c);if(!_.length)return;let M=_.reduce((z,mt)=>z+mt.x,0)/_.length,E=_.reduce((z,mt)=>z+mt.y,0)/_.length,A=Math.max(8,Math.min(60,Math.max(..._.map(z=>Math.abs(z.x-M)))+6)),N=Math.max(8,Math.min(45,Math.max(..._.map(z=>Math.abs(z.y-E)))+6)),O=[];for(let z=0;z<72;z++){let mt=z/72*Math.PI*2,Et=Math.max(1,Math.min(a-1,M+Math.cos(mt)*A)),Ft=Math.max(1,Math.min(l-1,E+Math.sin(mt)*N));O.push(new V(Tt(Et),zt(Et,Ft),Vt(Ft)))}let H=new ei(O,!0),B=new _e(`rgb(${t.emo[o.e][1].join(",")})`),F=Oe(new Xe({color:B,roughness:.8,opacity:1}),5),Z=Oe(new Xe({color:16777215,roughness:.9,opacity:.85}),4),Y=Math.max(14,Math.round(H.getLength()/7));for(let z=0;z<Y;z++){let mt=z/Y,Et=(z+.55)/Y,Ft=new ne(ue(H,3.4,3.2,12,mt,Et),Z);Ft.renderOrder=4,dt.add(Ft);let _t=new ne(ue(H,2,3.4,12,mt,Et),F);_t.renderOrder=5,dt.add(_t)}let W=Math.max(2,E-N),Q=An("","clt",M,W,3,4,0,-30,{head:o.head,body:o.body,long:1});Q.cen=1,Q.el.textContent="";let et=document.createElement("i");et.textContent=String(o.k),et.style.background=`rgb(${t.emo[o.e][1].join(",")})`,et.style.color=o.ink||"#fff",Q.el.appendChild(et),Q.el.appendChild(document.createTextNode(o.tag)),Q.el.addEventListener("click",()=>{t.onCluster&&t.onCluster(o.k)}),Ge.push({k:o.k,mat:F,wm:Z,tg:Q})});function Ve(o){let c=Yn?Yn.list.findIndex(_=>_.k===o):-1;Ge.forEach((_,M)=>{let E=c<0||Yn.list[c]&&Yn.list[c].k===_.k;_.mat.opacity=E?1:.25,_.wm.opacity=E?.85:.2,_.tg.el.style.opacity=E?"":"0.3"}),ya.forEach(_=>{let M=c<0?_.base:_.ci===c?1:_.ci<0?.15:.22;_.m.opacity=M,_.rm.opacity=M,_.st&&(_.st.visible=c<0||_.ci===c)}),Ne=!0}let vn=(t.routes||[]).length,Jt=[],Mn=(o,c,_)=>{let M=1e9;return(t.routes||[]).forEach((E,A)=>{if(A!==_)for(let N=0;N<E.pts.length;N+=2)M=Math.min(M,Math.hypot(E.pts[N][0]-o,E.pts[N][1]-c))}),M};(t.routes||[]).forEach((o,c)=>{let _=(c-(vn-1)/2)*2.6,M=o.pts.map((Ot,jt,pe)=>{let De=pe[Math.max(0,jt-2)],Re=pe[Math.min(pe.length-1,jt+2)],$t=Re[0]-De[0],ze=Re[1]-De[1],Ye=Math.hypot($t,ze)||1;return Mn(Ot[0],Ot[1],c)<4?[Ot[0]-ze/Ye*_,Ot[1]+$t/Ye*_]:Ot}),E=M.filter((Ot,jt)=>jt%2===0||jt===M.length-1).map(Ot=>new V(Tt(Ot[0]),zt(Ot[0],Ot[1])+1.6+c*.4,Vt(Ot[1])));if(E.length<2)return;let A=new ei(E),N=new Xe({color:ce[o.key]||"#111",roughness:.45,emissive:o.key==="B"?"#ffffff":"#000000",emissiveIntensity:o.key==="B"?.35:0,transparent:!0});N.roughness=.8,Oe(N,4+c);let O=new ne(ue(A,3.4,1.1+c*.2),N);O.receiveShadow=!0,O.renderOrder=3+c*2,dt.add(O);let H=new ne(ue(A,4.6,.9+c*.2),Oe(new Xe({color:o.key==="B"?"#222":"#f3efe6",roughness:.9,transparent:!0,opacity:.8}),3+c));H.receiveShadow=!0,H.renderOrder=2+c*2,dt.add(H);let B=new ne(new Hi(A,200,5,6),new Dn({transparent:!0,opacity:0,depthWrite:!1}));B.userData.key=o.key,dt.add(B),Zt.push(B);let F={head:o.key+" \xB7 "+o.name,body:o.text||"",way:o.key},Z=Math.floor(M.length/2),Y=-1;for(let Ot=.2;Ot<=.8;Ot+=.04){let jt=Math.floor(M.length*Ot),pe=M[jt],De=Math.min(Mn(pe[0],pe[1],c),40)+Math.min(40,...Jt.map(Re=>Math.hypot(Re[0]-pe[0],Re[1]-pe[1])),40)-Math.abs(Ot-.5)*10;De>Y&&(Y=De,Z=jt)}Jt.push(M[Z]);let W=[M[Z]].map(Ot=>{let jt=An(o.key,"wl",Ot[0],Ot[1],5,6,-13,-13,F);return jt.el.style.background=ce[o.key],jt.el.style.color=o.key==="B"?"#111":"#fff",jt.el.style.borderColor=o.key==="B"?"#111":"#fff",jt}),Q=Oe(new Dn({color:o.key==="B"?"#222222":"#ffffff",transparent:!0,opacity:.95}),3+c),et=[],z=A.getLength(),mt=Math.max(2,Math.min(14,Math.round(z/42))),Et=new V(0,1,0),Ft=new V(Tt(M[Z][0]),0,Vt(M[Z][1]));for(let Ot=0;Ot<mt;Ot++){let jt=(Ot+.5)/mt,pe=A.getPointAt(jt),De=A.getTangentAt(jt).normalize();if(Math.hypot(pe.x-Ft.x,pe.z-Ft.z)<9)continue;let Re=11/z,$t=Math.max(0,jt-Re*.4),ze=Math.min(1,jt+Re*.6),Ye=new ne(ue(A,9,1.5+c*.2,16,$t,ze,!0),N);Ye.renderOrder=4+c*2,dt.add(Ye),et.push(Ye);let de=new ne(ue(A,12.5,1.5+c*.2,16,Math.max(0,$t-Re*.12),Math.min(1,ze+Re*.12),!0),Q);de.renderOrder=3+c*2,dt.add(de),et.push(de)}let _t=[],qt=null;(fs&&(o.stops||[]).length>14?[]:(o.stops||[]).slice(1,-1)).forEach(Ot=>{if(qt&&Math.hypot(Ot[0]-qt[0],Ot[1]-qt[1])<3)return;qt=Ot;let jt=0,pe=1e9;M.forEach((Re,$t)=>{let ze=Math.hypot(Re[0]-Ot[0],Re[1]-Ot[1]);ze<pe&&(pe=ze,jt=$t)});let De=An(String(_t.length+1),"wn",M[jt][0],M[jt][1],4,7,-9,-9,null);De.el.style.background=ce[o.key],De.el.style.color=o.key==="B"?"#111":"#fff",De.el.style.borderColor=o.key==="B"?"#111":"#fff",De.hid=o.key!=="A",_t.push(De)}),ge[o.key]={tube:O,edge:H,badges:W,mat:N,arrows:et,shell:Q,nums:_t,rp:M,ri:c,stops:o.stops||null,name:o.name}});let Te=new jn;dt.add(Te);let Li="",Sn=new Xe({color:3809036,roughness:.5,emissive:2757125,emissiveIntensity:.4}),yr=new Xe({color:16777215,roughness:.8});function Ni(o){let c=(o||[]).map(_=>_.w).join("|");if(c!==Li){for(Li=c;Te.children.length;)Te.children.pop().geometry.dispose();(o||[]).forEach(_=>(_.lines||[]).forEach(M=>{if(!M||M.length<2)return;let E=M.map(O=>new V(Tt(O[0]),zt(O[0],O[1])+1.2,Vt(O[1]))),A=new ei(E),N=Math.max(24,E.length*3);Te.add(new ne(new Hi(A,N,1.05,6),yr)),Te.add(new ne(new Hi(A,N,.9,6),Sn))})),Ne=!0}}let si=new jn;dt.add(si);let Ae=0;function pn(o){for(;si.children.length;){let c=si.children.pop();c.geometry.dispose(),c.material.dispose()}if(Ae=0,o&&o.pts&&o.pts.length>1){let c=o.pts,_=!!o.ask;for(let M=1;M<c.length;M++){let E=c[M-1],A=c[M],N=Math.max(8,Math.ceil(Math.hypot(A[0]-E[0],A[1]-E[1])/3)),O=[];for(let F=0;F<=N;F++){let Z=F/N,Y=E[0]+(A[0]-E[0])*Z,W=E[1]+(A[1]-E[1])*Z;O.push(new V(Tt(Y),zt(Y,W)+2+Math.sin(Math.PI*Z)*4,Vt(W)))}let H=new ei(O),B=_?Math.max(4,Math.round(H.getLength()/6)):1;for(let F=0;F<B;F+=_?2:1){let Z=[];for(let Y=0;Y<=8;Y++)Z.push(H.getPoint((F+Y/8)/B));si.add(new ne(new Hi(new ei(Z),_?8:N*4,.85,6),new Xe({color:_?"#b3261e":"#111111",roughness:.5,emissive:_?"#5a0d08":"#000000",emissiveIntensity:_?.35:0})))}Ae++}}Ne=!0}let Rn=null,Ze=null;function rn(){if(typeof je<"u"&&je)return;let o=Ze||Rn;Object.keys(ge).forEach(c=>{let _=ge[c],M=!o||c===o;_.mat.opacity=M?1:.15,_.edge&&(_.edge.material.opacity=M?.9:.1),_.shell&&(_.shell.opacity=M?.95:.12),(_.nums||[]).forEach(E=>{E.hid=!(o?c===o:c==="A")}),_.badges.forEach(E=>{E.el.style.opacity=M?1:.25})}),Ne=!0}let Vn=new uo,Ys=new Yt;function Hu(o){if(!Zt.length)return null;let c=it.domElement.getBoundingClientRect();Ys.set((o.clientX-c.left)/c.width*2-1,-(o.clientY-c.top)/c.height*2+1),Vn.setFromCamera(Ys,L);let _=Vn.intersectObjects(Zt,!1)[0];return _?_.object.userData.key:null}function Rp(o){let c=it.domElement.getBoundingClientRect();Ys.set((o.clientX-c.left)/c.width*2-1,-(o.clientY-c.top)/c.height*2+1),Vn.setFromCamera(Ys,L);let _=Vn.intersectObject(Le,!1)[0];return _?[_.point.x+a/2,_.point.z+l/2]:null}function Xi(o){o!==Ze&&(Ze=o,rn(),t.onWay&&t.onWay(o))}let Cp=o=>`rgb(${o.map(c=>c|0).join(",")})`,Pp=[[0,"the highest ground"],[1,"a ridge"],[2,"low ground"],[3,"lower ground"],[4,"the lowest ground"]];g.innerHTML="<b>LEGEND</b>"+Pp.map(([o,c])=>{let _=$e.indexOf(o);return _<0?"":`<div class="r"><i style="background:${Cp(ke[_])}"></i><span>${t.emo[_][0]}${d?"":": "+c}</span></div>`}).join("")+(d?'<div class="r"><i style="background:linear-gradient(#cfc8b8,#7d7566)"></i><span>The ground is the real terrain, '+ht+". Emotion shows only as color.</span></div>":"")+(d?'<div class="r"><i style="background:rgba(120,160,120,.45);border:2px solid #2a9d8f"></i><span>Shaded patches: areas you drew on the place map, in their emotion\u2019s color.</span></div><div class="r"><i style="background:#8a8577"></i><span>The hinterlands: satellite image without color. No notes are near, so there is no information here.</span></div>':'<div class="r"><i style="background:rgb(140,135,127)"></i><span>Bare rock face: two distant emotions meet with no ridge of indifference between them, so getting across is a climb. A big move takes energy either way; most moves go through indifference.</span></div><div class="r"><i style="background:linear-gradient(90deg,rgb(42,157,143),rgb(27,42,143))"></i><span>How high or deep a note\u2019s ground goes follows its own words: strong ones (\u201Cnever\u201D, \u201Cfurious\u201D, \u201Ceveryone\u201D) go further, soft ones (\u201Ca little\u201D, \u201Csome\u201D, \u201Cfor now\u201D) less. Each emotion keeps its place in the order above.</span></div><div class="r"><i style="background:rgb(116,122,74)"></i><span>The hinterlands: trees, tall grass, and soil with no color. Your questions and notes are the data set that drives this landscape; no notes are near here, so the data set says nothing about this land.</span></div>')+(t.routes&&t.routes.length?t.routes.map(o=>`<div class="r"><i style="background:${ce[o.key]};border-color:#111;height:6px;margin-top:5px"></i><span><b style="display:inline;letter-spacing:0;font-size:12.5px">${o.key}</b> \xB7 ${o.name.replace(/[<>&]/g,"")}</span></div>`).join(""):"")+(t.spokes?'<div class="r"><i style="background:#222;height:2px;margin-top:7px"></i><span>Thin lines: from each question\u2019s flag to its notes.</span></div>':"")+((t.read||[]).length?'<div class="r"><i style="background:#111;border-radius:50%"></i><span>Numbered: what the landscape says'+(t.spokes?" (from Pattern Synthesis). Hover or tap a number to read it.":", read above the map.")+'</span></div><div class="r"><i style="background:#3a1f0c;height:6px;margin-top:5px;border:1px solid #fff;box-shadow:0 0 0 1px #bbb"></i><span>A brown line: a pattern you ticked under PATTERNS THAT RUN THROUGH IT.</span></div>':"")+(fs?'<div class="r"><span>Notes and questions are left off this map: the landscape and the ways only. The green flag is '+(d?"the start":"the present")+"; the checkered flag is the goal. Walk a pathway stop by stop to see what may change along it.</span></div>":d?'<div class="r"><i style="background:#111;border-radius:50%"></i><span>Pins are notes in their emotion\u2019s color, where you placed them; black flags are questions. The green flag (START) is the note farthest from the goal; the checkered flag is the goal, at '+(d.name?d.name.replace(/[<>&]/g,""):"your location")+". North is at the back.</span></div>":'<div class="r"><i style="background:#111;border-radius:50%"></i><span>Pins are notes in their emotion\u2019s color; black flags are questions. The green flag is the present; the checkered flag is the goal. \u2190 PRESENT and FUTURE \u2192 run along the front; \u2191 HELP and \u2193 HINDER run back to front.</span></div>')+(Yn?'<div class="r"><i style="background:#fff;border:2px dashed #111;border-radius:50%"></i><span>A dashed ring: a cluster, notes from three or more people with the same emotion about the same thing. A faint dot: a note in no cluster. Tap a tag to read it; the list is under the map.</span></div>':"")+'<div class="r"><span style="color:#666">Drag to turn, scroll or pinch to zoom. '+(fs?"Hover or tap the goal or a way to read it.":"Hover or tap a note, question, the goal, a number, or a way to read it.")+"</span></div>",(t.card||t.bare)&&(g.innerHTML='<details class="grlf"><summary>Legend</summary>'+g.innerHTML.replace("<b>LEGEND</b>","")+"</details>");let ri=document.createElement("div");ri.className="grfs fsleg";let Di=document.createElement("button");Di.type="button",Di.className="grfs fslb",Di.textContent="Hide legend";let qc=document.createElement("div");qc.className="grfs brand",qc.innerHTML="<b>THE BEAR CANYON METHOD</b> \xB7 BY OPERATIONAL COHERENCE",Di.onclick=o=>{o.stopPropagation();let c=!ri.classList.contains("shut");ri.classList.toggle("shut",c),Di.textContent=c?"Legend":"Hide legend",Zi=!1,Pn()},[ri,Di,qc].forEach(o=>f.appendChild(o));let Yc=()=>{ri.innerHTML="";let o=g.cloneNode(!0);o.style.display="",o.querySelectorAll("details").forEach(c=>{c.open=!0}),ri.appendChild(o)},Ao=document.createElement("button"),ai=document.createElement("button");Ao.className=ai.className="bt",Ao.textContent="Reset view",ai.textContent="Full screen";let Cn=document.createElement("button");Cn.className="bt tpb",Cn.textContent="Play the tour",Cn.dataset.st="play";let vr=document.createElement("button");vr.className="bt tpe",vr.textContent="End tour";let Zs=document.createElement("button"),Js=document.createElement("button");Zs.className=Js.className="bt tpn",Zs.textContent="\u2039 Back",Js.textContent="Next \u203A",Zs.title="The stop before",Js.title="The next stop";let Ui=document.createElement("div");Ui.className="tourbar",Ui.appendChild(Zs),Ui.appendChild(Cn),Ui.appendChild(Js),Ui.appendChild(vr),f.appendChild(Ui);let ps=(t.intro||[]).concat(t.read||[]),Ma=(t.intro||[]).length,Mr=document.createElement("div");Mr.style.cssText="position:absolute;top:8px;right:8px;display:flex;gap:6px;z-index:3",[Ao,ai].forEach(o=>{o.style.position="static",Mr.appendChild(o)});let wv=Mr;(t.card||ps.length<2)&&(Ui.style.display="none"),t.card&&(ai.style.display="none"),f.appendChild(Mr);let Sr=document.createElement("button");Sr.type="button",Sr.className="bt",Sr.textContent="Download",Sr.style.position="static",Mr.insertBefore(Sr,Mr.firstChild);let Ip=!t.card&&ps.length>=2&&!!window.MediaRecorder&&!!HTMLCanvasElement.prototype.captureStream,qi=document.createElement("div");qi.className="dlm",qi.style.display="none",qi.innerHTML='<div class="dlh">DOWNLOAD, WITH THE LEGEND</div><button type="button" data-k="png">Picture of this view (PNG)</button>'+(Ip?'<button type="button" data-k="vid">Video of the tour</button>':""),f.appendChild(qi);let Zc=document.createElement("div");Zc.className="recb",Zc.textContent="\u25CF RECORDING \xB7 the video downloads when the tour ends",f.appendChild(Zc),Sr.onclick=o=>{o.stopPropagation(),qi.style.display=qi.style.display==="none"?"flex":"none"},f.addEventListener("pointerdown",o=>{o.target.closest&&o.target.closest(".dlm,.bt")||(qi.style.display="none")}),qi.onclick=o=>{let c=o.target.closest("button");c&&(o.stopPropagation(),qi.style.display="none",c.dataset.k==="png"?Np():Dp())};let Jc=()=>{if(t.title)return t.title;let o=N=>{let O=N.cloneNode(!0);return O.querySelectorAll("span,button,i,a,.psum,.chev").forEach(H=>H.remove()),O.textContent.replace(/[+\u2212\u25BE\u25B8]\s*$/,"").replace(/\s+/g," ").trim()},c=i.closest&&i.closest(".secb"),_=c&&c.previousElementSibling;if(_&&/plab/.test(_.className)&&o(_))return o(_);let M=i.closest&&i.closest(".coa"),E=M&&M.querySelector(".hd b");if(E&&E.textContent.trim())return E.textContent.trim();let A=i;for(let N=0;N<30&&A;N++){let O=A.previousElementSibling;for(;O;){let H=O.matches&&O.matches(".plab,.gsec,h2,h3")?[O]:O.querySelectorAll?[].slice.call(O.querySelectorAll(".plab,h2,h3")):[],B=Z=>!(Z.style&&Z.style.display==="none")&&getComputedStyle(Z).display!=="none",F=H.filter(B)[H.filter(B).length-1];if(F){let Z=F.cloneNode(!0);Z.querySelectorAll(".psum,.chev,button").forEach(W=>W.remove());let Y=Z.textContent.replace(/[+\u2212\u25BE\u25B8]\s*$/,"").replace(/\s+/g," ").trim();if(Y)return Y}O=O.previousElementSibling}A=A.parentElement}return"The landscape"},Lp=()=>[].slice.call(g.querySelectorAll(".r")).map(o=>{let c=o.querySelector("i"),_=o.textContent.replace(/\s+/g," ").trim();if(!_||/^Drag to turn/.test(_))return null;let M=null;if(c){let E=getComputedStyle(c);M={bg:E.backgroundColor,img:E.backgroundImage,br:E.borderTopColor,bw:parseFloat(E.borderTopWidth)||0,round:parseFloat(E.borderTopLeftRadius)>4,h:Math.min(12,c.offsetHeight||12)}}return{c:M,t:_}}).filter(Boolean);function Ro(o,c,_){let M=String(c).split(/\s+/),E=[],A="";return M.forEach(N=>{let O=A?A+" "+N:N;o.measureText(O).width>_&&A?(E.push(A),A=N):A=O}),A&&E.push(A),E}function Co(o,c,_,M){let E=18*c,A=_>760*c?2:1,N=(_-E*2-(A-1)*24*c)/A,O=Lp(),H=0;o.font=`${12.5*c}px Helvetica,Arial,sans-serif`;let B=O.map(et=>({r:et,L:Ro(o,et.t,N-36*c)})),F=16*c,Z=Math.ceil(B.length/A),Y=[0,0];B.forEach((et,z)=>{let mt=A===2&&z>=Z?1:0,Et=E+mt*(N+24*c),Ft=Y[mt]+30*c;if(M){if(et.r.c){let _t=et.r.c;o.save();let qt=Et,Ot=Ft+2*c,jt=26*c,pe=_t.h*c;if(/gradient/.test(_t.img)){let De=o.createLinearGradient(0,Ot,0,Ot+pe);De.addColorStop(0,"#cfc8b8"),De.addColorStop(1,"#7d7566"),o.fillStyle=De}else o.fillStyle=_t.bg&&!/rgba\(0, 0, 0, 0\)/.test(_t.bg)?_t.bg:"#ccc";o.beginPath(),_t.round?o.arc(qt+pe/2,Ot+pe/2,pe/2,0,7):o.rect(qt,Ot,jt,pe),o.fill(),_t.bw&&(o.lineWidth=_t.bw*c,o.strokeStyle=_t.br,o.stroke()),o.restore()}o.fillStyle="#333",o.textBaseline="top",o.font=`${12.5*c}px Helvetica,Arial,sans-serif`,et.L.forEach((_t,qt)=>o.fillText(_t,Et+(et.r.c?36*c:0),Ft+qt*F))}Y[mt]+=et.L.length*F+6*c}),H=Math.max(Y[0],Y[1])+30*c;let W=[(d?m.textContent+". ":"")+"Landscape after Vigneaux (2026) and Juarrero (2023).","The Bear Canyon Method is free to use; attribution to Operational Coherence is required. operationalcoherence.com/bcm \xB7 "+new Date().toISOString().slice(0,10)];o.font=`${11*c}px Helvetica,Arial,sans-serif`;let Q=[];return W.forEach(et=>Ro(o,et,_-E*2).forEach(z=>Q.push(z))),M&&(o.fillStyle="#222",o.font=`bold ${11*c}px Helvetica,Arial,sans-serif`,o.textBaseline="top",o.fillText("LEGEND",E,10*c),o.fillStyle="#666",o.font=`${11*c}px Helvetica,Arial,sans-serif`,Q.forEach((et,z)=>o.fillText(et,E,H+z*15*c))),H+Q.length*15*c+14*c}function Gu(o,c,_,M,E,A,N,O){let H=it.domElement;o.drawImage(H,_,M,E*c,A*c);let B=p.getBoundingClientRect();if(o.save(),o.beginPath(),o.rect(_,M,E*c,A*c),o.clip(),[].slice.call(p.children).forEach(F=>{let Z=getComputedStyle(F);if(Z.display==="none"||Z.visibility==="hidden"||+Z.opacity<.05)return;if(F.classList.contains("ldr")){let jt=/translate\(([-\d.]+)px,\s*([-\d.]+)px\)\s*rotate\(([-\d.]+)rad\)/.exec(F.style.transform||"");if(!jt)return;let pe=+jt[1],De=+jt[2],Re=+jt[3],$t=parseFloat(F.style.width)||0;o.strokeStyle="rgba(255,255,255,.7)",o.lineWidth=3*c,o.beginPath(),o.moveTo(_+pe*c,M+De*c),o.lineTo(_+(pe+Math.cos(Re)*$t)*c,M+(De+Math.sin(Re)*$t)*c),o.stroke(),o.strokeStyle="rgba(20,20,20,.8)",o.lineWidth=1*c,o.stroke();return}let Y=F.getBoundingClientRect();if(!Y.width)return;let W=_+(Y.left-B.left)*c,Q=M+(Y.top-B.top)*c,et=Y.width*c,z=Y.height*c,mt=F.textContent.trim();if(!mt)return;let Et=/opacity\(([\d.]+)\)/.exec(F.style.filter||"");o.globalAlpha=(+Z.opacity||1)*(Et?+Et[1]:1);let Ft=Z.backgroundColor,_t=Ft&&!/rgba\(0, 0, 0, 0\)|transparent/.test(Ft),qt=Math.min(z/2,(parseFloat(Z.borderTopLeftRadius)||0)*c);if(_t){o.fillStyle=Ft,o.beginPath(),o.roundRect?o.roundRect(W,Q,et,z,qt):o.rect(W,Q,et,z),o.fill();let jt=parseFloat(Z.borderTopWidth)||0;jt&&(o.lineWidth=jt*c,o.strokeStyle=Z.borderTopColor,o.stroke())}o.font=`${Z.fontWeight} ${parseFloat(Z.fontSize)*c}px ${Z.fontFamily}`,o.textBaseline="middle",o.textAlign="center";let Ot=parseFloat(Z.letterSpacing)||0;try{o.letterSpacing=Ot*c+"px"}catch{}_t||(o.strokeStyle="rgba(255,255,255,.95)",o.lineWidth=3.5*c,o.lineJoin="round",o.strokeText(mt,W+et/2,Q+z/2+.5*c)),o.fillStyle=Z.color,o.fillText(mt,W+et/2,Q+z/2+.5*c);try{o.letterSpacing="0px"}catch{}o.textAlign="left",o.globalAlpha=1}),N&&Wt.style.display==="block"){let F=(Wt.querySelector(".tt")||{}).textContent||"",Z=(Wt.querySelector(".tx")||{}).textContent||"",Y=Math.min(620,E*.62)*c,W=14*c;o.font=`bold ${17*c}px Helvetica,Arial,sans-serif`;let Q=F?Ro(o,F,Y-W*2):[];o.font=`${15*c}px Helvetica,Arial,sans-serif`;let et=Z?Ro(o,Z,Y-W*2):[],z=W*2+Q.length*22*c+et.length*20*c+(Q.length&&et.length?6*c:0),mt=_+12*c,Et=M+14*c;o.fillStyle="rgba(255,255,255,.96)",o.fillRect(mt,Et,Y,z),o.strokeStyle="#222",o.lineWidth=c,o.strokeRect(mt,Et,Y,z),o.fillStyle="#111",o.textBaseline="top";let Ft=Et+W;o.font=`bold ${17*c}px Helvetica,Arial,sans-serif`,Q.forEach(_t=>{o.fillText(_t,mt+W,Ft),Ft+=22*c}),Q.length&&(Ft+=6*c),o.font=`${15*c}px Helvetica,Arial,sans-serif`,o.fillStyle="#333",et.forEach(_t=>{o.fillText(_t,mt+W,Ft),Ft+=20*c})}O||$c(o,c,_,M,E,A),o.restore()}function Vu(o,c,_){o.save(),o.font=`bold ${12*c}px Helvetica,Arial,sans-serif`;try{o.letterSpacing="0px"}catch{}let M=o.measureText("THE BEAR CANYON METHOD \xB7 BY OPERATIONAL COHERENCE").width+48*1.4*c;return o.restore(),M<=_*c-36*c}function $c(o,c,_,M,E,A){o.save();let N="THE BEAR CANYON METHOD \xB7 BY OPERATIONAL COHERENCE";o.font=`bold ${12*c}px Helvetica,Arial,sans-serif`;try{o.letterSpacing=1.4*c+"px"}catch{}let O=o.measureText(N).width;if(Vu(o,c,E))o.fillStyle="rgba(255,255,255,.78)",o.fillRect(_+E*c-O-26*c,M+8*c,O+16*c,22*c),o.fillStyle="#222",o.textBaseline="middle",o.fillText(N,_+E*c-O-18*c,M+19*c);else{let H=["THE BEAR CANYON METHOD","BY OPERATIONAL COHERENCE"],B=Math.max.apply(null,H.map(Z=>o.measureText(Z).width)),F=_+E*c/2;o.fillStyle="rgba(255,255,255,.78)",o.fillRect(F-B/2-8*c,M+8*c,B+16*c,38*c),o.fillStyle="#222",o.textBaseline="middle",o.textAlign="center",H.forEach((Z,Y)=>o.fillText(Z,F+.7*c,M+(19+16*Y)*c)),o.textAlign="left"}try{o.letterSpacing="0px"}catch{}if(!A){o.restore();return}o.globalAlpha=.09,o.translate(_+E*c/2,M+A*c/2),o.rotate(-.32),o.font=`bold ${Math.max(28,E/17)*c}px Helvetica,Arial,sans-serif`,o.textAlign="center",o.fillStyle="#fff",o.fillText("THE BEAR CANYON METHOD",0,0),o.restore()}function Wu(o,c,_,M){o.fillStyle="#111";let E=15,A=M.toUpperCase();for(;E>9;E-=.5){o.font=`bold ${E*c}px Helvetica,Arial,sans-serif`;try{o.letterSpacing="0px"}catch{}if(o.measureText(A).width+A.length*1.6*c*E/15<=_-36*c)break}try{o.letterSpacing=1.6*c*E/15+"px"}catch{}o.textBaseline="middle",o.fillText(M.toUpperCase(),18*c,24*c);try{o.letterSpacing="0px"}catch{}o.strokeStyle="#222",o.lineWidth=c,o.beginPath(),o.moveTo(18*c,44*c),o.lineTo(_-18*c,44*c),o.stroke()}let Xu=o=>"bcm-"+Jc().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,48)+"-"+new Date().toISOString().slice(0,10)+"."+o;function qu(o,c){let _=document.createElement("a");_.href=URL.createObjectURL(o),_.download=c,document.body.appendChild(_),_.click(),setTimeout(()=>{URL.revokeObjectURL(_.href),_.remove()},4e3)}function Np(){let o=it.getPixelRatio(),c=Math.max(2,o);it.setPixelRatio(c),Pn(),Pt(),dd();let _=it.domElement,M=_.clientWidth,E=_.clientHeight,A=_.width/M,N=Jc(),O=document.createElement("canvas").getContext("2d"),H=Co(O,A,M*A,!1),B=52*A,F=document.createElement("canvas");F.width=Math.round(M*A),F.height=Math.round(E*A);let Z=F.getContext("2d");Z.fillStyle="#fff",Z.fillRect(0,0,F.width,F.height),Gu(Z,A,0,0,M,E,!0,!0);let Y=0,W=F.height;try{let qt=Z.getImageData(0,0,F.width,F.height).data,Ot=F.width*4,jt=pe=>{for(let De=pe*Ot;De<pe*Ot+Ot;De+=4)if(qt[De]<238||qt[De+1]<238||qt[De+2]<238)return!0;return!1};for(;Y<F.height&&!jt(Y);)Y++;for(;W>Y&&!jt(W-1);)W--;W<=Y&&(Y=0,W=F.height)}catch{}let Q=Vu(O,A,M),et=Q?0:44*A,z=14*A;Y=Math.max(0,Y-z-(Q?34*A:0)),W=Math.min(F.height,W+z);let mt=W-Y,Et=mt/A,Ft=document.createElement("canvas");Ft.width=Math.round(M*A),Ft.height=Math.round(B+et+mt+H);let _t=Ft.getContext("2d");_t.fillStyle="#fff",_t.fillRect(0,0,Ft.width,Ft.height),Wu(_t,A,Ft.width,N),_t.drawImage(F,0,Y,F.width,mt,0,B+et,F.width,mt),Q?$c(_t,A,0,B,M,Et):($c(_t,A,0,B-4*A,M,0),_t.save(),_t.globalAlpha=.09,_t.translate(M*A/2,B+et+mt/2),_t.rotate(-.32),_t.font=`bold ${Math.max(28,M/17)*A}px Helvetica,Arial,sans-serif`,_t.textAlign="center",_t.fillStyle="#fff",_t.fillText("THE BEAR CANYON METHOD",0,0),_t.restore()),_t.save(),_t.translate(0,B+et+mt),Co(_t,A,Ft.width,!0),_t.restore(),it.setPixelRatio(o),Pn(),Ne=!0;try{Ft.toBlob(qt=>{qt&&qu(qt,Xu("png"))},"image/png")}catch{alert("This picture could not be saved: the map imagery would not allow it.")}}var Sa=null;function Dp(){if(Sa)return;cn&&$s(),Qc();let o=!ri.classList.contains("shut");o&&Di.onclick({stopPropagation(){}});let c=it.domElement,_=c.clientWidth,M=c.clientHeight,E=c.width/_,A=Jc(),N=document.createElement("canvas").getContext("2d"),O=Co(N,E,_*E,!1),H=52*E,B=document.createElement("canvas");B.width=Math.round(_*E)&-2,B.height=Math.round(H+M*E+O)&-2;let F=document.createElement("canvas");F.width=B.width,F.height=Math.ceil(O),Co(F.getContext("2d"),E,B.width,!0);let Z=["video/mp4;codecs=avc1","video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"],Y=Z.find(z=>MediaRecorder.isTypeSupported(z))||"",W=B.captureStream(30),Q=new MediaRecorder(W,Y?{mimeType:Y,videoBitsPerSecond:8e6}:void 0),et=[];Q.ondataavailable=z=>{z.data&&z.data.size&&et.push(z.data)},Q.onstop=()=>{let z=Q.mimeType||Y||"video/webm";qu(new Blob(et,{type:z}),Xu(/mp4/.test(z)?"mp4":"webm"))},Sa={cv:B,c:B.getContext("2d"),s:E,vw:_,h:M,TOP:H,bandCv:F,title:A,mr:Q,legOpen:o,t0:performance.now()},f.classList.add("recording"),Q.start(500)}function Up(){let o=Sa;if(!cn){Sa=null,f.classList.remove("recording");try{o.mr.stop()}catch{}o.legOpen&&ri.classList.contains("shut")&&Di.onclick({stopPropagation(){}});return}let c=it.domElement;if(c.clientWidth!==o.vw||c.clientHeight!==o.h)return;let _=o.c;_.fillStyle="#fff",_.fillRect(0,0,o.cv.width,o.cv.height),Wu(_,o.s,o.cv.width,o.title),Gu(_,o.s,0,o.TOP,o.vw,o.h,!0),_.drawImage(o.bandCv,0,o.TOP+o.h*o.s)}let Po=-1e9;for(let o=0;o<Me.length;o++)Me[o]>Po&&(Po=Me[o]);let Kc=[];[-a/2-16,a/2].forEach(o=>[Se-30,Po+14].forEach(c=>[-l/2,l/2].forEach(_=>Kc.push(new V(o,c,_)))));function br(){let o=new V(0,(Se+Po)/2-6,8),c=new V(0,290,330).normalize(),_=440;for(let Z=0;Z<6;Z++){L.position.copy(o).addScaledVector(c,_),L.lookAt(o),L.updateMatrixWorld();let Y=0;Kc.forEach(W=>{let Q=W.clone().project(L);Y=Math.max(Y,Math.abs(Q.x),Math.abs(Q.y))}),_*=Y/.99}L.position.copy(o).addScaledVector(c,_),L.lookAt(o),L.updateMatrixWorld();let M=1,E=-1,A=1,N=-1;Kc.forEach(Z=>{let Y=Z.clone().project(L);M=Math.min(M,Y.y),E=Math.max(E,Y.y),A=Math.min(A,Y.x),N=Math.max(N,Y.x)});let O=new V(0,1,0).applyQuaternion(L.quaternion),H=new V(1,0,0).applyQuaternion(L.quaternion),B=Math.tan(L.fov*Math.PI/360)*_,F=O.multiplyScalar((M+E)/2*B).add(H.multiplyScalar((A+N)/2*B*L.aspect));o.add(F),L.position.copy(o).addScaledVector(c,_),st.target.copy(o),st.update(),Ne=!0}let Wt=document.createElement("div");Wt.className="tourcap",Wt.setAttribute("aria-live","polite"),f.appendChild(Wt);let cn=null,Op=new Dn({color:"#ffffff",transparent:!0,opacity:.95,depthTest:!1,depthWrite:!1}),Yu=new Dn({color:"#ffffff",transparent:!0,opacity:.3,depthTest:!1,depthWrite:!1}),ms=new jn,Fp=new ne(new lr(16,.9,8,72),Op),Bp=new ne(new lr(16,3.4,8,72),Yu);[Fp,Bp].forEach(o=>{o.rotation.x=-Math.PI/2,o.renderOrder=999,ms.add(o)}),ms.visible=!1,dt.add(ms);function ba(o){if(Ii.forEach(_=>_.el.classList.remove("tfoc")),!o||!o.at){ms.visible=!1,Ne=!0;return}ms.position.set(Tt(o.at[0]),zt(o.at[0],o.at[1])+2,Vt(o.at[1])),ms.visible=!0;let c={};(((o.title||"")+" "+(o.cap||o.text||"")).match(/\b[NP]\d+\b/g)||[]).forEach(_=>{c[_]=1}),Ii.forEach(_=>{/\bnl\b/.test(_.el.className)&&c[_.el.textContent.trim()]&&_.el.classList.add("tfoc")}),Ne=!0}function kp(o){if(!ms.visible)return;let c=Math.sin(o/280);ms.scale.setScalar(1+.07*c),Yu.opacity=.26+.14*c}let Zu=o=>o<.5?2*o*o:1-Math.pow(-2*o+2,2)/2;function zp(){let o=L.position.clone(),c=st.target.clone();br();let _=L.position.clone(),M=st.target.clone();return L.position.copy(o),st.target.copy(c),L.lookAt(c),[_,M]}function Ju(o){let c=ps[o];if(o<Ma||!c||c.grp==null||!t.actMean)return"";let _=ps[o-1];return(o===Ma||!_||_.grp!==c.grp)&&t.actMean[c.grp]||""}function Hp(o){let c=ps[o],_=t.groups||[];Wt.innerHTML='<div class="ta"></div><div class="tm"></div><div class="tt"></div><div class="tx"></div><div class="tp"><i></i></div>';let M=Ju(o);Wt.querySelector(".tm").textContent=M,Wt.querySelector(".tm").style.display=M?"":"none",Wt.querySelector(".ta").textContent=c.act||_[c.grp]||"",Wt.querySelector(".tt").textContent=(o<Ma?"":o-Ma+1+" \xB7 ")+(c.title||""),Wt.querySelector(".tx").textContent=String(c.cap||c.text||"").replace(/\s*\(\s*(?:after\s+)?Vigneaux,?\s*2026\s*\)/g,"").replace(/\s+in Vigneaux \(2026\)/g,"")}let jc=!1;function $s(){cn&&(cn=null,ba(null),f.classList.remove("touring"),st.enabled=!0,Wt.style.display="none",Cn.textContent="Play the tour",Cn.dataset.st="play",Cn.title="",vr.style.display=Zs.style.display=Js.style.display="none",jc&&(jc=!1,f.classList.contains("fs")&&ai.onclick()),rt.forEach(o=>o.el.classList.remove("on")),t.onHL&&t.onHL(null),Zi=!1,br(),Ne=!0)}function $u(){let o=cn;!o||o.paused!=null||(o.paused=(performance.now()-o.start)/1e3,st.enabled=!0,Cn.textContent="Play",Cn.dataset.st="play",Ne=!0)}function Gp(){let o=cn;if(!o||o.paused==null)return;let c=o.legs[0];for(let _ of o.legs)o.paused>=_.t0&&(c=_);c.a=[L.position.clone(),st.target.clone()],o.start=performance.now()-c.t0*1e3,o.paused=null,st.enabled=!1,Cn.textContent="Pause",Cn.dataset.st="pause",K=null,Ht(),Ne=!0}function Qc(){if(cn)return cn.paused!=null?Gp():$u();!t.card&&!f.classList.contains("fs")&&(jc=!0,ai.onclick());let[o,c]=zp(),_=o.distanceTo(c),M=ps.length,E=+window.gsmTourSlow||1,A=1.2*E,N=[],O=(F,Z)=>(Math.max(2.4,Math.min(6,((F.title||"")+" "+(F.cap||F.text||"")).split(/\s+/).length/3.3))+Math.min(5,Ju(Z).split(/\s+/).filter(Boolean).length/3.6))*E,H=[L.position.clone(),st.target.clone()];ps.forEach((F,Z)=>{if(!F.at){N.push({i:Z,a:H,b:[o.clone(),c.clone()],fly:A,hold:O(F,Z)}),H=[o.clone(),c.clone()];return}let Y=new V(Tt(F.at[0]),zt(F.at[0],F.at[1]),Vt(F.at[1])),W=-.55+1.1*(M>1?Z/(M-1):.5),Q=.74,et=Math.max(st.minDistance+10,_*.55),z=Y.clone().add(new V(Math.sin(Q)*Math.sin(W),Math.cos(Q),Math.sin(Q)*Math.cos(W)).multiplyScalar(et)),mt=Y.clone().add(new V(0,et*.08,0));N.push({i:Z,a:H,b:[z,mt],fly:A,hold:O(F,Z)}),H=[z,mt]}),N.push({i:-1,a:H,b:[o,c],fly:1.4*E,hold:0});let B=0;N.forEach(F=>{F.t0=B,B+=F.fly+F.hold}),f.classList.add("touring"),cn={legs:N,start:performance.now(),total:B,cur:-2,paused:null},st.enabled=!1,Wt.style.display="block",Cn.textContent="Pause",Cn.dataset.st="pause",Cn.title="Escape also ends the tour",vr.style.display=Zs.style.display=Js.style.display="inline-block",K=null,Ht(),Ne=!0}function Ku(o){let c=cn;if(!c)return;let _=c.legs.findIndex(A=>A.i===c.cur);_<0&&(_=0);let M=Math.max(0,Math.min(c.legs.length-1,_+o));if(M===c.legs.length-1&&o>0&&_===c.legs.length-2){$s();return}let E=c.legs[M];E.a=[L.position.clone(),st.target.clone()],c.start=performance.now()-E.t0*1e3,c.paused=null,c.cur=-2,st.enabled=!1,Cn.textContent="Pause",Cn.dataset.st="pause",K=null,Ht(),Ne=!0}Zs.onclick=o=>{o.stopPropagation(),Ku(-1)},Js.onclick=o=>{o.stopPropagation(),Ku(1)};function Vp(o){let c=cn;if(c.paused!=null){st.update();return}let _=(o-c.start)/1e3;if(_>=c.total){$s();return}let M=c.legs[0];for(let N of c.legs)_>=N.t0&&(M=N);if(kp(o),M.i!==c.cur)if(c.cur=M.i,ba(M.i>=0?ps[M.i]:null),M.i>=0){Hp(M.i);let N=M.i-Ma;rt.forEach((O,H)=>O.el.classList.toggle("on",H===N)),t.onHL&&t.onHL(N>=0?N:null)}else Wt.style.display="none",rt.forEach(N=>N.el.classList.remove("on")),t.onHL&&t.onHL(null);let E=Zu(Math.min(1,(_-M.t0)/M.fly));L.position.lerpVectors(M.a[0],M.b[0],E),st.target.lerpVectors(M.a[1],M.b[1],E),L.lookAt(st.target);let A=Wt.querySelector(".tp i");A&&(A.style.width=(100*_/c.total).toFixed(1)+"%"),Ne=!0}var je=null;let _i=new jn;dt.add(_i);let Ea=new Xe({color:"#f2b400",roughness:.4,emissive:"#5a3c00",emissiveIntensity:.35}),wa=new Dn({color:"#111111"});Oe(Ea,9),Oe(wa,8);let th=new Dn({color:"#f2b400",transparent:!0,opacity:.5,depthTest:!1,depthWrite:!1,side:Hn}),ju=(o,c,_)=>{if(c===0)return"START";if(c===_-1)return"GOAL";let M=null,E=4.5;return t.notes.forEach(A=>{let N=Math.hypot(A.x-o[0],A.y-o[1]);N<E&&(E=N,M=A)}),M?{k:(t.np||"N")+M.k,n:M}:{k:"a turn",n:null}};function Qu(o){let c=ge[o];if(!c||!c.stops||c.stops.length<3)return null;let _=c.rp,M=[],E=[],A=0,N={};c.stops.forEach((B,F)=>{if(F&&Math.hypot(B[0]-c.stops[F-1][0],B[1]-c.stops[F-1][1])<3&&F<c.stops.length-1){(N[M.length-1]=N[M.length-1]||[]).push(B);return}let Z=-1,Y=1e9;for(let W=A;W<_.length;W++){let Q=Math.hypot(_[W][0]-B[0],_[W][1]-B[1]);if(Q<4.5){Z=W;break}Q<Y&&(Y=Q,Z=W)}F===c.stops.length-1&&(Z=_.length-1),F===0&&(Z=0),A=Z,M.push(B),E.push(Z)});let O=M.map((B,F)=>{let Z=ju(B,F,M.length);if(typeof Z=="string"||!N[F])return Z;let Y=[Z.k];return N[F].forEach(W=>{let Q=ju(W,1,3);typeof Q!="string"&&Q.n&&Y.indexOf(Q.k)<0&&Y.push(Q.k)}),{k:Y.join(" + "),n:Z.n,all:Y}}),H=M.length-2;if(H>9){let B=Math.min(7,Math.max(3,Math.round(H/7))),F=Et=>typeof O[Et]=="string"||!O[Et].n?null:O[Et].n.e,Z=[];for(let Et=1;Et<H;Et++)Z.push({at:Et,s:Math.hypot(M[Et+1][0]-M[Et][0],M[Et+1][1]-M[Et][1])+(F(Et)!==F(Et+1)?14:0)});let Y=Z.sort((Et,Ft)=>Ft.s-Et.s).slice(0,B-1).map(Et=>Et.at).sort((Et,Ft)=>Et-Ft),W=[],Q=1;Y.concat([H]).forEach(Et=>{let Ft=[];for(let _t=Q;_t<=Et;_t++)Ft.push(_t);Ft.length&&W.push(Ft),Q=Et+1});let et=[M[0]],z=[0],mt=[O[0]];return W.forEach((Et,Ft)=>{let _t=Et.reduce((Re,$t)=>Re+M[$t][0],0)/Et.length,qt=Et.reduce((Re,$t)=>Re+M[$t][1],0)/Et.length,Ot=[],jt={},pe=null,De=1e9;Et.forEach(Re=>{let $t=O[Re];if(typeof $t=="string"||!$t.n)return;($t.all||[$t.k]).forEach(Ye=>{Ot.indexOf(Ye)<0&&Ot.push(Ye)}),$t.n.e!=null&&(jt[$t.n.e]=(jt[$t.n.e]||0)+($t.all?$t.all.length:1));let ze=Math.hypot($t.n.x-_t,$t.n.y-qt);ze<De&&(De=ze,pe=$t.n)}),et.push([_t,qt]),z.push(E[Et[Et.length-1]]),mt.push({k:"Cluster "+(Ft+1),n:pe,cl:{i:Ft+1,ids:Ot,E:jt,pts:Et.map(Re=>M[Re]),cx:_t,cy:qt}})}),et.push(M[M.length-1]),z.push(E[E.length-1]),mt.push(O[O.length-1]),{k:o,w:c,st:et,idx:z,names:mt,ncl:W.length,nstops:H}}return{k:o,w:c,st:M,idx:E,names:O}}let gs=new jn;dt.add(gs);let Er=[];function Wp(o){for(;gs.children.length;)gs.children.pop().geometry.dispose();Er.forEach(c=>{c.hid=!0,c.el.style.display="none"}),Er=[],o.names.forEach(c=>{if(typeof c=="string"||!c.cl)return;let _=c.cl,M=Object.keys(_.E).sort((W,Q)=>_.E[Q]-_.E[W])[0],E=M!=null?`rgb(${t.emo[M][1].join(",")})`:"#555",A=Math.max(7,Math.min(60,Math.max(..._.pts.map(W=>Math.abs(W[0]-_.cx)))+6)),N=Math.max(7,Math.min(45,Math.max(..._.pts.map(W=>Math.abs(W[1]-_.cy)))+6)),O=[];for(let W=0;W<72;W++){let Q=W/72*Math.PI*2,et=Math.max(1,Math.min(a-1,_.cx+Math.cos(Q)*A)),z=Math.max(1,Math.min(l-1,_.cy+Math.sin(Q)*N));O.push(new V(Tt(et),zt(et,z),Vt(z)))}let H=new ei(O,!0),B=Oe(new Xe({color:new _e(E),roughness:.8,opacity:1}),10),F=Oe(new Xe({color:16777215,roughness:.9,opacity:.9}),9),Z=Math.max(14,Math.round(H.getLength()/7));for(let W=0;W<Z;W++){let Q=W/Z,et=(W+.55)/Z,z=new ne(ue(H,3.6,3.4,12,Q,et),F);z.renderOrder=23,z.userData.cl=_.i,gs.add(z);let mt=new ne(ue(H,2.2,3.6,12,Q,et),B);mt.renderOrder=24,mt.userData.cl=_.i,gs.add(mt)}let Y=An(String(_.i),"wl",_.cx,Math.max(2,_.cy-N),4,7,-13,-13);Y.el.style.background=E,Y.el.style.color="#fff",Y.el.style.borderColor="#fff",Y.cl=_.i,Er.push(Y)})}function td(o){gs.children.forEach(c=>{let _=c.userData.cl===o;c.material=c.material,c.visible=!0,c.material.opacity=_?1:.35}),Er.forEach(c=>{c.el.style.opacity=c.cl===o?"1":"0.45"})}let Io=(o,c,_)=>{let M=o.filter((A,N)=>N%2===0||N===o.length-1).map(A=>new V(Tt(A[0]),zt(A[0],A[1])+2+c*.4,Vt(A[1])));if(M.length<2)return null;M.length===2&&M.splice(1,0,M[0].clone().lerp(M[1],.5));let E=new ei(M);return{c:E,g:ue(E,_*2.4,_>2.5?1.6:_>1.5?1.8:1.6)}};function eh(){for(;_i.children.length;){let o=_i.children.pop();o.geometry.dispose(),o.material!==Ea&&o.material!==wa&&o.material!==th&&o.material.dispose()}}let ed=0;function nd(o){let c=window.gsmNav;if(!c)return;let _=ed;ed=o,!(c.busy()||o===_)&&(!_&&o?c.push("walk",()=>Yi(),{h:i}):o?o>_?c.push("walkstep",()=>xs(_-1),{h:i,f:_}):c.dropWhile(M=>M.k==="walkstep"&&M.x&&M.x.h===i&&M.x.f>=o):c.dropLast(M=>M.k==="walk"&&M.x&&M.x.h===i))}let Xp=o=>{let c=String(o).slice((t.np||"N").length);return t.notes.find(_=>String(_.k)===c)||null};function nh(o,c){let _=o.names[c],M=o.st.length-1,E={i:c,n:M,k:o.k,goal:c===M,x:o.st[c]?o.st[c][0]:null,y:o.st[c]?o.st[c][1]:null,name:typeof _=="string"?_:_.k,ks:[],E:{},cl:!1};if(typeof _!="string"){let A=_.cl?_.cl.ids:_.n?_.all||[_.k]:[];E.cl=!!_.cl,E.nt=[],A.forEach(N=>{let O=Xp(N);O&&(E.ks.push(+O.k),E.nt.push({id:(t.np||"N")+O.k,t:String(O.t||""),e:O.e,emo:O.e!=null&&t.emo[O.e]?t.emo[O.e][0].toLowerCase():null,rgb:O.e!=null&&t.emo[O.e]?"rgb("+t.emo[O.e][1].join(",")+")":null}),O.e!=null&&(E.E[O.e]=(E.E[O.e]||0)+1))})}return E}let Ks=document.createElement("div");Ks.className="wnp",f.appendChild(Ks);let ih=o=>String(o??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");function qp(o){Ks.innerHTML='<div class="wnph">THE NOTES HERE</div>'+o.ks.map(c=>{let _=t.notes.find(M=>String(M.k)===String(c));return _?'<div class="wnr"><b>'+ih((t.np||"N")+_.k)+"</b>"+(_.e!=null?' <span class="wne" style="background:rgb('+t.emo[_.e][1].join(",")+')"></span>'+t.emo[_.e][0].toLowerCase():"")+" \xB7 "+ih(String(_.t||"").replace(/\s+/g," "))+"</div>":""}).join("")}function id(o,c,_,M){let E=Wt.querySelector(".wk"),A=o.names,N=O=>typeof O=="string"?O:O.k;if(A.forEach((O,H)=>{if(H){let F=document.createElement("i");F.textContent="\u203A",E.appendChild(F)}let B=document.createElement("span");B.textContent=N(O),B.className=_?"dn":H===c?"at":H===c-1?"fr":H<c?"dn":"",B.title=H?"Go to stop "+H:"The start",B.onclick=F=>{F.stopPropagation(),xs(H)},E.appendChild(B)}),t.onAhead){let O=document.createElement("i");O.textContent="\u203A",E.appendChild(O);let H=document.createElement("span");H.textContent="LOOKING AHEAD",H.className=_?M&&M.names&&M.names.length>1?"dn":"at":"",H.title="What the landscape may be disposed to do, if this pathway is followed to the end",H.onclick=B=>{B.stopPropagation(),wr(0)},E.appendChild(H),_&&M&&M.names&&M.names.length>1&&M.names.forEach((B,F)=>{let Z=document.createElement("i");Z.textContent="\u203A",E.appendChild(Z);let Y=document.createElement("span");Y.textContent=B,Y.className=F===M.step?"at":F<M.step?"dn":"",Y.onclick=W=>{W.stopPropagation(),wr(F)},E.appendChild(Y)})}}function xs(o){let c=je;if(!c)return;let _=c.st.length;o=Math.max(0,Math.min(_-1,o)),c.i=o,c.ah=null,nd(o+1),eh();let M=c.w.ri,E=c.idx[Math.max(0,o-1)],A=c.idx[o];if(o&&E>0){let Y=Io(c.w.rp.slice(0,E+1),M,.9);Y&&_i.add(new ne(Y.g,Oe(new Xe({color:c.k==="B"?"#666666":ce[c.k]||"#111",roughness:.8}),7)))}let N=o?Io(c.w.rp.slice(E,Math.max(E+2,A+1)),M,2.1):null;if(N){_i.add(new ne(N.g,Ea)),_i.add(new ne(N.g.clone(),th));let Y=Io(c.w.rp.slice(E,Math.max(E+2,A+1)),M,3.6);Y&&_i.add(new ne(Y.g,wa));let W=N.c.getLength(),Q=Math.max(0,1-13/W);_i.add(new ne(ue(N.c,11,1.9,16,Q,1,!0),Ea)),_i.add(new ne(ue(N.c,14.5,1.8,16,Math.max(0,Q-1.5/W),1,!0),wa))}_i.children.forEach(Y=>{Y.renderOrder=Y.material===Ea?22:Y.material===wa?21:Y.material===th?19:20});let O=c.names,H=O[o],B=O[Math.max(0,o-1)];ba({at:c.st[o],title:(o?[B,H]:[H]).map(Y=>typeof Y=="string"?"":Y.k).join(" ")}),c.ncl&&td(H&&H.cl?H.cl.i:-1);let F=nh(c,o),Z=null;if(t.onStop)try{Z=t.onStop(F)}catch{Z=null}else if(t.onWalk)try{t.onWalk(o,_-1)}catch{}sd(c,o,F,Z),Wt.scrollTop=0,_s.disabled=o<=0,ys.textContent=o>=_-1?t.onAhead?"Look ahead \u203A":"Done":"Next \u203A",od(o),rh(),Ne=!0}function sd(o,c,_,M){let E=o.st.length,A=o.names[c];if(ld(!1),id(o,c,!1),Wt.querySelector(".ta").textContent="PATHWAY "+o.k+(c?" \xB7 STOP "+c+" OF "+(E-1)+" \xB7 "+(_.goal?"THE GOAL":String(_.name).toUpperCase()):" \xB7 START \xB7 THE LANDSCAPE AS IT IS NOW"),M)Wt.querySelector(".tx").innerHTML=M.story||"",Wt.querySelector(".wbk").innerHTML=(M.blocks||[]).map(N=>'<div class="wb1"><span class="wbl">'+ih(N.lab)+"</span> "+N.html+"</div>").join("");else{let N=typeof A=="string"?null:A.n;Wt.querySelector(".tx").textContent=A==="GOAL"?t.goalText||"The goal.":N?String(N.t||"").slice(0,220):""}Ks.classList.remove("on"),vs.classList.toggle("off",!_.ks.length||!!(M&&M.said)),vs.textContent="The notes here",qp(_)}function wr(o){let c=je;if(!c||!t.onAhead)return;let _=null;try{_=t.onAhead(o)}catch{_=null}if(!_){Yi();return}c.ah=_,eh(),ba(null),c.ncl&&td(-1);let M=Io(c.w.rp,c.w.ri,1.2);if(M){let E=new ne(M.g,Oe(new Xe({color:c.k==="B"?"#666666":ce[c.k]||"#111",roughness:.8}),7));E.renderOrder=20,_i.add(E)}rd(c,_),Wt.scrollTop=0,_s.disabled=!1,ys.textContent=_.max&&_.step<_.max?"Next \u203A":"Done",od(c.st.length+(_.step||0)),rh(),Ne=!0}function rd(o,c){ld(!0),id(o,-1,!0,c),Wt.querySelector(".ta").textContent="PATHWAY "+o.k+" \xB7 LOOKING AHEAD, IF THIS PATHWAY IS FOLLOWED TO THE END"+(c.label?" \xB7 "+c.label:c.max?" \xB7 STEP "+c.step+" OF "+c.max:""),Wt.querySelector(".tx").innerHTML=c.story||"",Wt.querySelector(".wbk").innerHTML=c.side||"",Ks.classList.remove("on"),vs.classList.add("off")}function Yp(o){if(!t.card)return;Wt.style.removeProperty("height"),Wt.style.removeProperty("overflow-y");let c=0,_=()=>{c=Math.max(c,Wt.offsetHeight)};for(let E=0;E<o.st.length;E++){let A=nh(o,E),N=null;if(t.onStop)try{N=t.onStop(A)}catch{N=null}sd(o,E,A,N),_()}for(let E=0;E<(o.na||0);E++){let A=null;try{A=t.onAhead(E,"text")}catch{A=null}A&&(rd(o,A),_())}let M=Math.max(160,Math.round(window.innerHeight*.45));c=Math.min(M,c||M),o.capH=c,Wt.style.setProperty("height",c+"px","important"),Wt.style.setProperty("overflow-y","auto","important")}function Zp(){Wt.style.removeProperty("height"),Wt.style.removeProperty("overflow-y")}let sh=new V;function rh(){let o=je;if(!o)return;if(f.classList.contains("capdock")){Wt.style.top="",(f.classList.contains("fs")||f.classList.contains("cfs"))&&Math.abs(Wt.offsetHeight+16-(f._capH||0))>2&&Pn();return}let c=it.domElement.clientWidth,_=it.domElement.clientHeight,M=parseFloat(it.domElement.style.marginLeft)||0,E=o.idx[Math.max(0,o.i-1)],A=o.idx[o.i],N=[];for(let z=E;z<=A;z+=Math.max(1,Math.floor((A-E)/12)))N.push(o.w.rp[z]);N.push(o.w.rp[A]);let O=N.map(z=>(sh.set(Tt(z[0]),zt(z[0],z[1])+2,Vt(z[1])).project(L),[M+(sh.x*.5+.5)*c,(-sh.y*.5+.5)*_])),H=Wt.offsetWidth,B=Wt.offsetHeight,F=f.clientWidth,Z=f.clientHeight,Y=18,W=[[M+12,44],[M+12,Z-B-12],[F-H-12,Z-B-12],[F-H-12,44]],Q=W[0],et=1e9;W.forEach(([z,mt])=>{let Et=O.filter(([Ft,_t])=>Ft>z-Y&&Ft<z+H+Y&&_t>mt-Y&&_t<mt+B+Y).length;Et<et&&(et=Et,Q=[z,mt])}),Wt.style.left=Math.max(M+4,Q[0])+"px",Wt.style.right="auto",Wt.style.top=Math.max(4,Q[1])+"px"}let Tr=null;function Jp(){!t.card||Tr||(Tr={fs:!f.classList.contains("fs"),leg:!ri.classList.contains("shut"),z:st.enableZoom,p:st.enablePan},Tr.fs&&(Yc(),f.classList.add("fs"),document.documentElement.style.overflow="hidden"),f.classList.add("console"),ri.classList.add("shut"),Di.textContent="Legend",st.enableZoom=!1,st.enablePan=!1,Zi=!1,Pn())}function $p(){if(!Tr)return;let o=Tr;Tr=null,f.classList.remove("console"),st.enableZoom=o.z,st.enablePan=o.p,Ks.classList.remove("on"),o.leg&&(ri.classList.remove("shut"),Di.textContent="Hide legend"),o.fs&&(f.classList.remove("fs"),document.documentElement.style.overflow="",ai.textContent="Full screen"),Zi=!1,Pn()}function ad(o){cn&&$s(),o=o||Rn||"A";let c=Qu(o);if(!c)return;if(t.onWalkStart)try{t.onWalkStart(o,c.names.map((E,A)=>A?nh(c,A):null))}catch{}let _=Qu(o)||c;je=_,f.classList.add("walking"),K=null,Ht(),Jp(),Object.keys(ge).forEach(E=>{let A=ge[E];A.mat.opacity=E===_.k?.22:.06,A.edge&&(A.edge.material.opacity=E===_.k?.15:.05),A.shell&&(A.shell.opacity=.05),(A.nums||[]).forEach(N=>{N.hid=!0}),A.badges.forEach(N=>{N.el.style.opacity=.2})}),_.ncl&&Wp(_);let M=0;if(t.onAhead)try{let E=t.onAhead(0,!0);M=E?E.names&&E.names.length?E.names.length:1:0}catch{M=0}_.na=M,Qe.min=0,Qe.max=String(_.st.length-1+M),Yp(_),Pn(),xs(0)}st.addEventListener("end",()=>{je&&rh()});function Yi(){if(je){for(Lo(!1),je=null,nd(0),eh();gs.children.length;)gs.children.pop().geometry.dispose();if(Er.forEach(o=>{o.hid=!0,o.el.style.display="none"}),Er=[],ba(null),f.classList.remove("walking"),Wt.style.display="none",Zp(),Wt.innerHTML="",Wt.style.top="",Wt.style.right="",rn(),lh(),t.onWalk)try{t.onWalk(null)}catch{}$p(),Ne=!0}}let Ta=document.createElement("div");Ta.className="walkbar";let Aa=document.createElement("button"),_s=document.createElement("button"),ys=document.createElement("button"),Ar=document.createElement("button"),vs=document.createElement("button");Aa.className="bt wpl",_s.className="bt",Ar.className="bt wend",ys.className="bt wnx",vs.className="bt wnts",_s.textContent="\u2039 Back",ys.textContent="Next \u203A",Ar.textContent="\u2715",Ar.title="End the walk (Esc)",Ar.setAttribute("aria-label","End the walk"),vs.textContent="The notes here",[_s,ys,Ar,vs].forEach(o=>{o.type="button",Ta.appendChild(o)}),Aa.type="button";let Qe=document.createElement("input");Qe.type="range",Qe.className="wsld",Qe.step="1",Qe.min="0",Qe.max="2",Qe.value="0",Qe.setAttribute("aria-label","Move along the pathway"),Ta.insertBefore(Qe,_s);let ah=0,oh=!1;function od(o){oh=!0,Qe.value=String(o);let c=(o-+Qe.min)/Math.max(1,+Qe.max-+Qe.min);Qe.style.setProperty("--p",(100*c).toFixed(1)+"%"),oh=!1}function Kp(){ah=0;let o=je;if(!o)return;let c=+Qe.value,_=o.st.length;if(c<=_-1)(o.ah||o.i!==c)&&xs(c);else{let M=c-_;(!o.ah||o.ah.step!==M)&&wr(M)}}Qe.addEventListener("input",o=>{o.stopPropagation(),!oh&&(Qe.style.setProperty("--p",(100*(+Qe.value-+Qe.min)/Math.max(1,+Qe.max-+Qe.min)).toFixed(1)+"%"),ah||(ah=requestAnimationFrame(Kp)))}),["pointerdown","click","keydown"].forEach(o=>Qe.addEventListener(o,c=>c.stopPropagation()));function ld(o){(Ta.parentNode!==Wt||!Wt.querySelector(":scope > .wrow"))&&(Wt.innerHTML='<div class="wk"></div><div class="ta"></div><div class="wrow"><div class="tx"></div><div class="wbk"></div></div>',Wt.appendChild(Ta)),Wt.querySelector(".wk").innerHTML="",Wt.querySelector(".ta").textContent="",Wt.querySelector(".tx").innerHTML="",Wt.querySelector(".wbk").innerHTML="",Wt.querySelectorAll(".tx, .wbk").forEach(c=>c.classList.toggle("wah",o))}let Ms=!1,Ra=null,js=document.createElement("div");js.className="wplb",js.innerHTML="<i></i>";function cd(o){let c=js.firstChild;if(c.style.transition="none",c.style.width="0%",!o){js.style.display="none";return}js.parentNode!==Wt&&Wt.appendChild(js),js.style.display="block",c.offsetWidth,c.style.transition="width "+o+"ms linear",c.style.width="100%"}function Lo(o){Ms=!!o,clearTimeout(Ra),Ra=null,cd(0),Aa.textContent=Ms?"\u275A\u275A Pause":"\u25B6 Play",Aa.title=Ms?"Pause the walk":"Play the walk on its own",f.classList.toggle("wplaying",Ms)}function jp(){if(clearTimeout(Ra),Ra=null,!Ms||!je)return;let o=je;if(o.ah&&!(o.ah.max&&o.ah.step<o.ah.max)){Lo(!1);return}let c=Wt.querySelector(".tx"),_=c?c.textContent.length:300,M=Math.min(14e3,5e3+_*12);cd(M),Ra=setTimeout(()=>{Ms&&je===o&&ys.onclick({stopPropagation(){}})},M)}Aa.onclick=o=>{o.stopPropagation(),je&&(Lo(!Ms),Ms&&jp())},Lo(!1),_s.onclick=o=>{o.stopPropagation();let c=je;c&&(c.ah?c.ah.max&&c.ah.step>c.ah.min?wr(c.ah.step-1):xs(c.st.length-1):xs(c.i-1))},ys.onclick=o=>{o.stopPropagation();let c=je;c&&(c.ah?c.ah.max&&c.ah.step<c.ah.max?wr(c.ah.step+1):Yi():c.i>=c.st.length-1?t.onAhead?wr(0):Yi():xs(c.i+1))},Ar.onclick=o=>{o.stopPropagation(),Yi()},vs.onclick=o=>{o.stopPropagation();let c=Ks.classList.toggle("on");vs.textContent=c?"Hide the notes":"The notes here"};let Ca=document.createElement("div");Ca.className="wad",Ca.innerHTML='<span class="wadt">See the dynamics of change in action</span>',f.appendChild(Ca);let Qs=document.createElement("button");Qs.type="button",Qs.className="bt wgo",Qs.style.position="static",Qs.textContent="Walk through it and look ahead",Ca.appendChild(Qs);function lh(){let o=Rn||"A",c=ge[o]&&ge[o].stops&&ge[o].stops.length>=3;Ca.style.display=t.card&&c?"":"none",Qs.title="Pathway "+o+", stop by stop, then what the landscape may be disposed to do if it is followed to the end"}Qs.onclick=o=>{o.stopPropagation(),je?Yi():ad()},document.addEventListener("keydown",o=>{!je||!i.isConnected||o.target!==Qe&&(o.key==="ArrowRight"?(o.preventDefault(),ys.onclick(o)):o.key==="ArrowLeft"?(o.preventDefault(),_s.onclick(o)):o.key==="Escape"&&Yi())}),lh(),Cn.onclick=o=>{o.stopPropagation(),Qc()},vr.onclick=o=>{o.stopPropagation(),$s()},f.addEventListener("pointerdown",o=>{cn&&!(o.target.closest&&o.target.closest(".bt,.grfs"))&&$u()}),Ao.onclick=()=>{cn&&$s(),Zi=!1,br()},ai.onclick=()=>{let o=!f.classList.contains("fs");o&&Yc(),Zi=!1,f.classList.toggle("fs",o),t.onFs&&t.onFs(o,f),ai.textContent=o?"Close full screen":"Full screen",document.documentElement.style.overflow=o?"hidden":"",Pn()};let hd=o=>{if(o.key!=="Escape")return;cn?$s():f.classList.contains("fs")&&ai.onclick();let c=f.classList.contains("fs");ai.textContent==="Close full screen"!==c&&(ai.textContent=c?"Close full screen":"Full screen",c||(document.documentElement.style.overflow=""),Zi=!1,Pn())};document.addEventListener("keydown",hd);let Ne=!0,Rr=!0,ud=0,ch=!1;function Pn(){let o=f.classList.contains("fs"),c=o?window.innerWidth:f.clientWidth;if(!c)return;let _=t.card&&i.closest(".gtfs-on"),M=(o||_)&&f.classList.contains("capdock"),E=o?window.innerHeight:Math.round(_?Math.max(M?520:420,window.innerHeight*(M?1:.78)-(M?72:0)):Math.max(c<480&&!t.card?240:300,Math.min(t.card?520:620,c*(t.card?.62:.56))));f.classList.toggle("cfs",!!_),_&&Yc(),g.style.display=w.style.display=_?"none":"";let A=(o||_)&&!ri.classList.contains("shut")?Math.min(340,Math.round(c*.86)):0,N=Math.max(200,c-A);typeof Wt<"u"&&(Wt.style.right=M?"12px":Wt.style.right);let O=M&&typeof Wt<"u"?Wt.offsetHeight+16:0,H=Math.max(240,E-O-(O&&it.domElement.offsetTop||0));f._capH=O,f.style.height=o?"":E+"px",it.setSize(N,H),it.domElement.style.marginLeft=A+"px",p.style.left=A+"px",m.style.left=A+6+"px",typeof Wt<"u"&&(Wt.style.left=A+12+"px"),typeof Ui<"u"&&(Ui.style.left=A+N/2+"px",Ui.style.bottom=O?O+14+"px":"");let B=f.querySelector(".fslay");B&&(B.style.left=A+12+"px",B.style.maxWidth=Math.max(220,N*.62)+"px"),L.aspect=N/H,L.fov=30,L.updateProjectionMatrix(),ud=c,typeof br=="function"&&!Zi&&br(),Ne=!0}let No=window.ResizeObserver?new ResizeObserver(Pn):null;No&&No.observe(f),window.addEventListener("resize",Pn);let Zi=!1;st.addEventListener("start",()=>{Zi=!0}),st.addEventListener("change",()=>{Ne=!0,K||(j.style.display="none")});let Do=new V,Oi=new V,hh=new V;function dd(){let o=it.domElement.clientWidth,c=it.domElement.clientHeight,_=[],M=[],E=new V(0,1,0).applyQuaternion(L.quaternion);Ii.forEach(B=>{if(!B.head||B.hid||B.off||(Oi.copy(B.head).project(L),Oi.z>1))return;hh.copy(B.head).addScaledVector(E,2.8).project(L);let F=1.5*Math.max(3,Math.hypot((hh.x-Oi.x)*.5*o,(hh.y-Oi.y)*.5*c));M.push({o:B,x:(Oi.x*.5+.5)*o,y:(-Oi.y*.5+.5)*c,r:F})});let A=[];X.forEach(B=>{Oi.copy(B).project(L),Oi.z<=1&&A.push([(Oi.x*.5+.5)*o,(-Oi.y*.5+.5)*c])});let N=(B,F,Z,Y,W)=>{if(B.el.textContent==="GOAL")return 0;let Q=0;for(let et of A)et[0]>F-3&&et[0]<F+Y+3&&et[1]>Z-3&&et[1]<Z+W+3&&(Q+=30);return Q},O=(B,F,Z,Y)=>{let W=0;for(let Q of _)B<Q[0]+Q[2]&&B+Z>Q[0]&&F<Q[1]+Q[3]&&F+Y>Q[1]&&(W+=Math.min(B+Z,Q[0]+Q[2])-Math.max(B,Q[0])+1);return W},H=(B,F,Z,Y,W)=>{let Q=0;if(!B.isN)return 0;for(let et of M){if(et.o===B)continue;let z=Math.max(F,Math.min(et.x,F+Y)),mt=Math.max(Z,Math.min(et.y,Z+W));(z-et.x)**2+(mt-et.y)**2<(et.r+1)**2&&(Q+=40+et.r)}return Q};Ii.map(B=>(Do.copy(B.v).project(L),B.sx=(Do.x*.5+.5)*o,B.sy=(-Do.y*.5+.5)*c,{o:B,x:B.sx+(B.rt&&o<560?-(B.el.offsetWidth||0)-6:B.ax)-(B.cen?(B.el.offsetWidth||0)/2:0),y:B.sy+B.ay,off:Do.z>1})).sort((B,F)=>F.o.pri-B.o.pri||B.o.sy-F.o.sy).forEach(B=>{let F=B.o,Z=/\bside\b/.test(F.el.className);if(F.hid||B.off||!Z&&(B.x<-24||B.x>o+24||B.y<-24||B.y>c+24)){F.el.style.display="none",F.ld&&(F.ld.style.display="none");return}F.el.style.display="";let Y=F.el.offsetWidth||30,W=F.el.offsetHeight||16,Q=B.x,et=B.y;if(!/\bside\b/.test(F.el.className)&&(O(Q,et,Y,W)||H(F,Q,et,Y,W)||N(F,Q,et,Y,W))){let _t=F.sx,qt=F.sy,Ot=4,jt=[];[0,1,2,3].forEach(Re=>{let $t=Re*(W+2);jt.push([B.x,B.y-$t-0],[_t+Ot+$t,qt-W/2],[_t-Ot-Y-$t,qt-W/2],[_t-Y/2,qt-Ot-W-$t],[_t-Y/2,qt+Ot+$t],[_t+Ot+$t*.7,qt-Ot-W-$t*.7],[_t-Ot-Y-$t*.7,qt-Ot-W-$t*.7],[_t+Ot+$t*.7,qt+Ot+$t*.7],[_t-Ot-Y-$t*.7,qt+Ot+$t*.7])});let pe=null,De=1e9;for(let Re=0;Re<jt.length;Re++){let[$t,ze]=jt[Re];if($t<2||$t+Y>o-2||ze<2||ze+W>c-2)continue;let Ye=O($t,ze,Y,W)*20+H(F,$t,ze,Y,W)*20+N(F,$t,ze,Y,W)*20+Re;if(Ye<De&&(De=Ye,pe=jt[Re]),Ye===Re)break}pe&&(Q=pe[0],et=pe[1])}if(F.isN){let _t=L.position.distanceTo(F.v),qt=L.position.distanceTo(st.target),Ot=Math.max(0,Math.min(1,(_t-qt*.95)/(qt*.4))),jt=(1-.35*Ot).toFixed(2);F.el.style.filter=jt==="1.00"?"":"opacity("+jt+")"}Q=Math.max(2,Math.min(o-Y-2,Q)),Z&&(et=Math.max(2,Math.min(c-W-2-0,et))),Z&&o<560?_.push([Q-8,et-6,Y+16,W+12]):_.push([Q,et,Y,W]),F.el.style.transform=`translate(${Q.toFixed(1)}px,${et.toFixed(1)}px)`;let z=Math.max(Q,Math.min(F.sx,Q+Y)),mt=Math.max(et,Math.min(F.sy,et+W)),Et=Math.hypot(z-F.sx,mt-F.sy);if(Math.hypot(Q-B.x,et-B.y)>3&&Et>7&&!Z){F.ld||(F.ld=document.createElement("div"),F.ld.className="ldr",p.insertBefore(F.ld,p.firstChild));let _t=3.5,qt=Et-_t;F.ld.style.display="block",F.ld.style.width=qt.toFixed(1)+"px";let Ot=Math.atan2(mt-F.sy,z-F.sx);F.ld.style.transform=`translate(${(F.sx+Math.cos(Ot)*_t).toFixed(1)}px,${(F.sy+Math.sin(Ot)*_t).toFixed(1)}px) rotate(${Ot.toFixed(3)}rad)`,F.ld.style.opacity=F.el.style.opacity||""}else F.ld&&(F.ld.style.display="none")})}let Ss=null,Cr=null,tr=null,uh={};t.notes.forEach(o=>{uh[o.k]=o.e});let er=[];function fd(){if(Rr){if(!i.isConnected){pd();return}cn?Vp(performance.now()):st.update(),Cr&&md(performance.now()),tr&&nm(performance.now()),er.fade&&er.fade(performance.now()),!!(t.card&&i.closest(".gtfs-on"))!==ch&&(Ne=!0);{let o=Wt.style.display==="block"||f.classList.contains("walking");if(o!==f.classList.contains("capdock")&&(f.classList.toggle("capdock",o),Wt.style.top=Wt.style.right="",Pn(),o&&Pn(),Ne=!0),o&&(f.classList.contains("fs")||f.classList.contains("cfs"))&&Math.abs(Wt.offsetHeight+16-(f._capH||0))>2&&(Pn(),Ne=!0),o){let c=Wt.querySelector(".wk .at"),_=Wt.querySelector(".wk");c&&_&&_._at!==c&&(_._at=c,_.scrollLeft=Math.max(0,c.offsetLeft-_.clientWidth/2))}}Ne&&f.clientWidth&&(rt.forEach(o=>o.rim&&o.rim.quaternion.copy(L.quaternion)),(f.clientWidth!==ud||!!(t.card&&i.closest(".gtfs-on"))!==ch)&&!f.classList.contains("fs")&&(ch=!!(t.card&&i.closest(".gtfs-on")),Pn()),Pt(),dd(),Ne=!1),Sa&&Up(),requestAnimationFrame(fd)}}function pd(){if(Rr){Rr=!1,No&&No.disconnect(),window.removeEventListener("resize",Pn),document.removeEventListener("keydown",hd),document.removeEventListener("click",Bt,!0),it.dispose();try{it.forceContextLoss()}catch{}}}Pn(),br(),fd(),ft();let bs=null;function Qp(o){if(bs&&(dt.remove(bs),bs.material.alphaMap.dispose(),bs.material.dispose(),bs=null),Ne=!0,o==null||o<0||o>=Qt)return;let c=document.createElement("canvas");c.width=Xt.w,c.height=Xt.h;let _=c.getContext("2d"),M=_.createImageData(Xt.w,Xt.h);for(let N=0;N<Xt.h;N++)for(let O=0;O<Xt.w;O++){let H=(N*Xt.w+O)*(Qt+3),B=ve(.2,.5,Xt.a[H+o])*ve(.1,.4,Xt.a[H+Qt])+(o===Tn?Xt.a[H+Qt+2]:0),F=(N*Xt.w+O)*4;M.data[F]=M.data[F+1]=M.data[F+2]=Math.round(255*(1-Math.min(1,B))),M.data[F+3]=255}_.putImageData(M,0,0);let E=new di(c),A=new Dn({color:855309,transparent:!0,opacity:.62,alphaMap:E,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});bs=new ne(Mt,A),bs.renderOrder=1,dt.add(bs)}let Uo=(o,c,_)=>{let M=Math.max(0,Math.min(yt-1.001,c/a*(yt-1))),E=Math.max(0,Math.min(Dt-1.001,_/l*(Dt-1))),A=M|0,N=E|0,O=M-A,H=E-N,B=(F,Z)=>o[Z*yt+F];return B(A,N)*(1-O)*(1-H)+B(A+1,N)*O*(1-H)+B(A,N+1)*(1-O)*H+B(A+1,N+1)*O*H};function md(o){let c=Cr;if(!c)return;let _=c.dur?Zu(Math.min(1,(o-c.t0)/c.dur)):1,M=_-c.f;c.f=_;for(let E=0;E<yt*Dt;E++)se.setY(E,c.old[E]+(Me[E]-c.old[E])*_);se.needsUpdate=!0,Mt.computeVertexNormals(),c.ops.forEach(E=>E(M)),Ne=!0,_>=1&&(Cr=null,Mt.computeBoundingSphere(),Mt.computeBoundingBox(),c.walls.forEach(E=>{E.geometry.dispose(),E.geometry=ln(E.userData.wall)}),c.done())}function tm(o){if(er.splice(0).forEach(W=>{dt.remove(W),W.material.alphaMap.dispose(),W.material.dispose()}),!o)return;let c=240,_=Math.max(2,Math.round(c*l/a)),M=new Float32Array(c*_);for(let W=0;W<_;W++)for(let Q=0;Q<c;Q++)M[W*c+Q]=o(Q/(c-1)*a,W/(_-1)*l);let E=new Float32Array(M.length);for(let W=0;W<_;W++)for(let Q=0;Q<c;Q++){let et=0,z=0;for(let mt=-2;mt<=2;mt++)for(let Et=-2;Et<=2;Et++){let Ft=Q+Et,_t=W+mt;Ft>=0&&_t>=0&&Ft<c&&_t<_&&(et+=M[_t*c+Ft],z++)}E[W*c+Q]=et/z}let A=!1,N=W=>{let Q=document.createElement("canvas");Q.width=c,Q.height=_;let et=Q.getContext("2d"),z=et.createImageData(c,_);for(let mt=0;mt<E.length;mt++){let Et=Math.round(255*Math.max(0,Math.min(1,W(E[mt]))));z.data[4*mt]=z.data[4*mt+1]=z.data[4*mt+2]=Et,z.data[4*mt+3]=255,E[mt]>.5&&(A=!0)}return et.putImageData(z,0,0),new di(Q)},O=N(W=>1-ve(.3,.55,W)),H=N(W=>1-Math.min(1,Math.abs(W-.45)/.07));if(!A){O.dispose(),H.dispose();return}let B=(W,Q,et)=>new Dn({color:W,transparent:!0,opacity:0,alphaMap:Q,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-et,polygonOffsetUnits:-et*2}),F=new ne(Mt,B(855309,O,3)),Z=new ne(Mt,B(16777215,H,4));F.renderOrder=2,Z.renderOrder=3,dt.add(F),dt.add(Z),er.push(F,Z);let Y=performance.now();er.fade=W=>{let Q=(W-Y)/1e3,et=Q<.35?Q/.35:Q<2.2?1:Math.max(0,1-(Q-2.2)/1.2);F.material.opacity=.5*et,Z.material.opacity=.95*et,Ne=!0,et<=0&&Q>1&&(er.fade=null,er.splice(0).forEach(z=>{dt.remove(z),z.material.alphaMap.dispose(),z.material.dispose()}))}}function em(o,c,_){Cr&&(Cr.dur=0,md(performance.now()));let M=Me,E=Me,A=Xt.a;Me=o.hGrid,o.EF&&o.EF.a.length===Xt.a.length&&(Xt.a=o.EF.a);let N=(z,mt)=>Uo(Me,z+a/2,mt+l/2)-Uo(E,z+a/2,mt+l/2),O=new Set,H=new Fe,B=[],F=[];dt.traverse(z=>{if(!(z.isMesh||z.isLine||z.isPoints)||z.userData.fix||z.geometry===Mt)return;if(z.userData.wall){F.push(z);return}if(z.isInstancedMesh){let _t=[];for(let qt=0;qt<z.count;qt++)z.getMatrixAt(qt,H),_t.push(N(H.elements[12],H.elements[14]));B.push(qt=>{for(let Ot=0;Ot<z.count;Ot++)z.getMatrixAt(Ot,H),H.elements[13]+=_t[Ot]*qt,z.setMatrixAt(Ot,H);z.instanceMatrix.needsUpdate=!0});return}let mt=z.position;if(z.geometry&&z.geometry.attributes.position&&mt.lengthSq()<1e-9&&z.parent&&z.parent.position.lengthSq()<1e-9){if(O.has(z.geometry))return;O.add(z.geometry);let _t=z.geometry.attributes.position,qt=new Float32Array(_t.count),Ot=!1;for(let jt=0;jt<_t.count;jt++)qt[jt]=N(_t.getX(jt),_t.getZ(jt)),Math.abs(qt[jt])>1e-4&&(Ot=!0);Ot&&B.push(jt=>{for(let pe=0;pe<_t.count;pe++)_t.setY(pe,_t.getY(pe)+qt[pe]*jt);_t.needsUpdate=!0,z.geometry.computeBoundingSphere()});return}let Ft=N(mt.x,mt.z);Math.abs(Ft)>1e-4&&B.push(_t=>{mt.y+=Ft*_t})}),Ii.forEach(z=>{if(z.el.classList.contains("side"))return;let mt=N(z.v.x,z.v.z);Math.abs(mt)>1e-4&&B.push(Et=>{z.v.y+=mt*Et})});let Z=[];(c.notes||[]).forEach(z=>{z.e!=null&&uh[z.k]!==z.e&&Z.push(z),uh[z.k]=z.e}),Cr={t0:performance.now(),dur:700,f:0,old:M,ops:B,walls:F,done:()=>tm(_||!Z.length?null:(z,mt)=>{let Et=Qt+3,Ft=(Math.round(mt/l*(Xt.h-1))*Xt.w+Math.round(z/a*(Xt.w-1)))*Et,_t=0;if(A!==Xt.a)for(let qt=0;qt<Qt;qt++)_t=Math.max(_t,Math.abs(Xt.a[Ft+qt]-A[Ft+qt]));return Math.min(1,Math.abs(Uo(Me,z,mt)-Uo(E,z,mt))/1.5+_t*4)})},Ne=!0;let Y={},W=[];(o.tiles||[]).concat(tr?tr.list.slice(tr.i):[]).forEach(z=>{Y[z.k]||(Y[z.k]=1,W.push(z))});let Q=Z.length?Z:c.notes.filter(z=>z.e!=null),et=z=>{let mt=1e9;return Q.forEach(Et=>{mt=Math.min(mt,Math.hypot(Et.x-z.x,Et.y-z.y))}),mt};W.forEach(z=>{z.d=et(z)}),W.sort((z,mt)=>z.d-mt.d),tr=W.length?{G:o,list:W,i:0,up:0}:null}function nm(o){let c=tr;if(!c)return;let _=performance.now(),M=Math.min(400,Math.max(14,c.last?(o-c.last)*.6:14));for(c.last=o;c.i<c.list.length&&performance.now()-_<M;){try{c.G.paintTiles([c.list[c.i]])}catch{}c.i++}let E=c.i>=c.list.length;(E||o-c.up>140)&&(c.up=o,he.needsUpdate=!0,At.normalMap&&(At.normalMap.needsUpdate=!0),At.userData.mt&&(At.userData.mt.needsUpdate=!0),Ne=!0),E&&(tr=null)}function im(o){return d||!Rr||!o?Promise.resolve(!1):new Promise(c=>{setTimeout(()=>{if(!Rr)return c(!1);let M=null;if(!Ss){let E=A=>{if(!A)return null;let N=document.createElement("canvas");return N.width=A.width,N.height=A.height,N.getContext("2d").drawImage(A,0,0),N};Ss={tcv:E(he.image),ncv:At.normalMap?E(At.normalMap.image):null,mcv:At.userData.mt?E(At.userData.mt.image):null},he.image=Ss.tcv,Ss.ncv&&(At.normalMap.image=Ss.ncv),Ss.mcv&&(At.userData.mt.image=Ss.mcv)}try{M=Ap(document.createElement("div"),Object.assign({},o,{__ground:1,__into:Ss,__prev:{hGrid:Me,EF:Xt},__hneu:G}))}catch{M=null}if(!M||!M.hGrid||M.hGrid.length!==Me.length)return c(!1);em(M,o,o.__quick),c(!0)},30)})}function sm(o){Ws.forEach(c=>{let _=!o||c.q===o;c.st.visible=c.hd.visible=_,c.sp&&(c.sp.visible=_),c.lo.off=!_,c.lo.el.style.opacity=_?"":"0",c.lo.el.style.pointerEvents=_?"":"none"}),Ne=!0}return{emo:Qp,cluster:Ve,loops:Ni,hoses:pn,hoseCount(){return Ae},focusQ:sm,tour:Qc,touring(){return!!cn},paused(){return!!cn&&cn.paused!=null},hl(o){K||(rt.forEach((c,_)=>c.el.classList.toggle("on",_===o)),qs.length&&va(o))},setWay(o){o!==Rn&&(Rn=o,je&&Yi(),rn(),lh())},walk(o){ad(o)},walking(){return je?{k:je.k,i:je.i,n:je.st.length-1,names:je.names.map(o=>typeof o=="string"?o:o.k)}:null},walkStep(o){xs(o)},walkEnd(){Yi()},hoverWay(o){Xi(o)},repaint:im,snap(){return Pt(),it.domElement.toDataURL("image/jpeg",.85)},height(){return f.offsetHeight},dispose:pd}}var zu=new Map;function bv(i){if(!i||i.elev!==void 0)return Promise.resolve();let t=[i.X0,i.Y0,i.k].map(e=>(+e).toFixed(7)).join("|");return zu.has(t)||zu.set(t,Ev(i)),zu.get(t).then(e=>{i.elev=e},()=>{i.elev=null})}function Ev(i){let n=340/i.k,s=Math.max(1,Math.min(15,Math.round(Math.log2(640/n)))),r,a,l,h,u=()=>{let g=2**s;r=Math.floor(i.X0*g/256),a=Math.floor((i.X0+n)*g/256),l=Math.floor(i.Y0*g/256),h=Math.floor((i.Y0+230/i.k)*g/256)};for(u();(a-r+1)*(h-l+1)>36&&s>1;)s--,u();let d=2**s,f=(a-r+1)*256,p=(h-l+1)*256,m=document.createElement("canvas");m.width=f,m.height=p;let v=m.getContext("2d",{willReadFrequently:!0}),w=(a-r+1)*(h-l+1);return new Promise(g=>{let x=w,R=0,D=!1,C=()=>{if(D)return;if(D=!0,R<w)return g(null);let U;try{U=v.getImageData(0,0,f,p).data}catch{return g(null)}let I=new Float32Array(f*p);for(let J=0,tt=0;J<I.length;J++,tt+=4)I[J]=U[tt]*256+U[tt+1]+U[tt+2]/256-32768;let y=(J,tt)=>{let lt=Math.max(0,Math.min(f-1.001,(i.X0+J/i.k)*d-r*256)),G=Math.max(0,Math.min(p-1.001,(i.Y0+tt/i.k)*d-l*256)),at=lt|0,ut=G|0,ot=lt-at,St=G-ut,ht=(xt,vt)=>I[vt*f+xt];return ht(at,ut)*(1-ot)*(1-St)+ht(at+1,ut)*ot*(1-St)+ht(at,ut+1)*(1-ot)*St+ht(at+1,ut+1)*ot*St},T=1e9,$=-1e9;for(let J=0;J<=40;J++)for(let tt=0;tt<=60;tt++){let lt=y(tt/60*340,J/40*230);T=Math.min(T,lt),$=Math.max($,lt)}if(!isFinite(T)||$-T>9e3)return g(null);let q=(J,tt)=>y(J,tt)-T;q.lo=T,q.hi=$,g(q)};setTimeout(C,12e3);for(let U=r;U<=a;U++)for(let I=l;I<=h;I++){let y=new Image;y.crossOrigin="anonymous",y.onload=()=>{try{v.drawImage(y,(U-r)*256,(I-l)*256),R++}catch{}--x===0&&C()},y.onerror=()=>{--x===0&&C()},y.src="https://s3.amazonaws.com/elevation-tiles-prod/terrarium/"+s+"/"+U+"/"+I+".png"}})}window.gsmRelief={mount:Ap,prep:bv,version:"r2"};})();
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
