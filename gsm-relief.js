(()=>{var Vl="187",Us={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Os={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Wd=0,kh=1,Xd=2;var ar=1,Wl=2,sa=3,Fs=0,En=1,zn=2,or=0,ra=1,zh=2,Hh=3,Gh=4,qd=5;var lr=100,Yd=101,Zd=102,Jd=103,$d=104,Kd=200,jd=201,Qd=202,tf=203,Vh=204,Wh=205,ef=206,nf=207,sf=208,rf=209,af=210,of=211,lf=212,cf=213,hf=214,rl=0,al=1,ol=2,Wr=3,ll=4,cl=5,hl=6,ul=7,Xh=0,uf=1,df=2,Hi=0,qh=1,Yh=2,Zh=3,ro=4,Jh=5,$h=6,Kh=7;var jh=300,cr=301,aa=302,Xl=303,ql=304,dl=1e3,Bi=1001,fl=1002,hn=1003,ff=1004;var ao=1005;var Bn=1006,Yl=1007;var cs=1008;var Vn=1009,Qh=1010,tu=1011,oa=1012,Zl=1013,Ei=1014,mi=1015,wi=1016,Jl=1017,$l=1018,hr=1020,eu=35902,nu=35899,iu=1021,su=1022,Ti=1023,ns=1026,hs=1027,Kl=1028,jl=1029,Bs=1030,Ql=1031;var tc=1033,oo=33776,lo=33777,co=33778,ho=33779,ec=35840,nc=35841,ic=35842,sc=35843,rc=36196,ac=37492,oc=37496,lc=37488,cc=37489,uo=37490,hc=37491,uc=37808,dc=37809,fc=37810,pc=37811,mc=37812,gc=37813,xc=37814,_c=37815,yc=37816,vc=37817,Mc=37818,Sc=37819,bc=37820,Ec=37821,wc=36492,Tc=36494,Ac=36495,Rc=36283,Cc=36284,fo=36285,Pc=36286;var Ba=2300,pl=2301,il=2302,Ih=2303,Lh=2400,Nh=2401,Dh=2402;var pf=3200;var Ic=0,mf=1,us="",rn="srgb",ka="srgb-linear",za="linear",He="srgb";var sl=7680;var gf=519,xf=512,_f=513,yf=514,ru=515,vf=516,Mf=517,au=518,ou=519,Sf=35044;var lu="300 es",hi=2e3,Xr=2001;function Qp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function tm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ha(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bf(){let i=Ha("canvas");return i.style.display="block",i}var ud={},qr=null;function cu(...i){let t="THREE."+i.shift();qr?qr("log",t,...i):console.log(t,...i)}function Ef(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function oe(...i){i=Ef(i);let t="THREE."+i.shift();if(qr)qr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function fe(...i){i=Ef(i);let t="THREE."+i.shift();if(qr)qr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Na(...i){let t=i.join(" ");t in ud||(ud[t]=!0,oe(...i))}function wf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Tf={[rl]:rl,[ol]:hl,[ll]:ll,[Wr]:cl,[al]:al,[hl]:ol,[ul]:ul,[cl]:Wr},Si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dd=1234567,Da=Math.PI/180,Yr=180/Math.PI;function la(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]+"-"+In[t&255]+In[t>>8&255]+"-"+In[t>>16&15|64]+In[t>>24&255]+"-"+In[e&63|128]+In[e>>8&255]+"-"+In[e>>16&255]+In[e>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function be(i,t,e){return Math.max(t,Math.min(e,i))}function hu(i,t){return(i%t+t)%t}function em(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function nm(i,t,e){return i!==t?(e-i)/(t-i):0}function Ua(i,t,e){return(1-e)*i+e*t}function im(i,t,e,n){return Ua(i,t,1-Math.exp(-e*n))}function sm(i,t=1){return t-Math.abs(hu(i,t*2)-t)}function rm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function am(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function om(i,t){return i+Math.floor(Math.random()*(t-i+1))}function lm(i,t){return i+Math.random()*(t-i)}function cm(i){return i*(.5-Math.random())}function hm(i){i!==void 0&&(dd=i);let t=dd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function um(i){return i*Da}function dm(i){return i*Yr}function fm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function pm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function uu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function mm(i,t,e,n,s){let r=Math.cos,a=Math.sin,l=r(e/2),c=a(e/2),u=r((t+n)/2),d=a((t+n)/2),f=r((t-n)/2),p=a((t-n)/2),m=r((n-t)/2),v=a((n-t)/2);switch(s){case"XYX":i.set(l*d,c*f,c*p,l*u);break;case"YZY":i.set(c*p,l*d,c*f,l*u);break;case"ZXZ":i.set(c*f,c*p,l*d,l*u);break;case"XZX":i.set(l*d,c*v,c*m,l*u);break;case"YXY":i.set(c*m,l*d,c*v,l*u);break;case"ZYZ":i.set(c*v,c*m,l*d,l*u);break;default:oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function du(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Af(i,t){if(t.constructor===Float32Array)return i;let e=du(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Rf(i,t){if(t.constructor===Float32Array)return i;let e=du(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var fu={DEG2RAD:Da,RAD2DEG:Yr,generateUUID:la,clamp:be,euclideanModulo:hu,mapLinear:em,inverseLerp:nm,lerp:Ua,damp:im,pingpong:sm,smoothstep:rm,smootherstep:am,randInt:om,randFloat:lm,randFloatSpread:cm,seededRandom:hm,degToRad:um,radToDeg:dm,isPowerOfTwo:fm,ceilPowerOfTwo:pm,floorPowerOfTwo:uu,setQuaternionFromProperEuler:mm,normalize:Rf,denormalize:Af},qt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let c=n[s+0],u=n[s+1],d=n[s+2],f=n[s+3],p=r[a+0],m=r[a+1],v=r[a+2],w=r[a+3];if(f!==w||c!==p||u!==m||d!==v){let g=c*p+u*m+d*v+f*w;g<0&&(p=-p,m=-m,v=-v,w=-w,g=-g);let x=1-l;if(g<.9995){let A=Math.acos(g),N=Math.sin(A);x=Math.sin(x*A)/N,l=Math.sin(l*A)/N,c=c*x+p*l,u=u*x+m*l,d=d*x+v*l,f=f*x+w*l}else{c=c*x+p*l,u=u*x+m*l,d=d*x+v*l,f=f*x+w*l;let A=1/Math.sqrt(c*c+u*u+d*d+f*f);c*=A,u*=A,d*=A,f*=A}}t[e]=c,t[e+1]=u,t[e+2]=d,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],c=n[s+1],u=n[s+2],d=n[s+3],f=r[a],p=r[a+1],m=r[a+2],v=r[a+3];return t[e]=l*v+d*f+c*m-u*p,t[e+1]=c*v+d*p+u*f-l*m,t[e+2]=u*v+d*m+l*p-c*f,t[e+3]=d*v-l*f-c*p-u*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,c=Math.sin,u=l(n/2),d=l(s/2),f=l(r/2),p=c(n/2),m=c(s/2),v=c(r/2);switch(a){case"XYZ":this._x=p*d*f+u*m*v,this._y=u*m*f-p*d*v,this._z=u*d*v+p*m*f,this._w=u*d*f-p*m*v;break;case"YXZ":this._x=p*d*f+u*m*v,this._y=u*m*f-p*d*v,this._z=u*d*v-p*m*f,this._w=u*d*f+p*m*v;break;case"ZXY":this._x=p*d*f-u*m*v,this._y=u*m*f+p*d*v,this._z=u*d*v+p*m*f,this._w=u*d*f-p*m*v;break;case"ZYX":this._x=p*d*f-u*m*v,this._y=u*m*f+p*d*v,this._z=u*d*v-p*m*f,this._w=u*d*f+p*m*v;break;case"YZX":this._x=p*d*f+u*m*v,this._y=u*m*f+p*d*v,this._z=u*d*v-p*m*f,this._w=u*d*f-p*m*v;break;case"XZY":this._x=p*d*f-u*m*v,this._y=u*m*f-p*d*v,this._z=u*d*v+p*m*f,this._w=u*d*f+p*m*v;break;default:oe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],c=e[9],u=e[2],d=e[6],f=e[10],p=n+l+f;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(d-c)*m,this._y=(r-u)*m,this._z=(a-s)*m}else if(n>l&&n>f){let m=2*Math.sqrt(1+n-l-f);this._w=(d-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+u)/m}else if(l>f){let m=2*Math.sqrt(1+l-n-f);this._w=(r-u)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+d)/m}else{let m=2*Math.sqrt(1+f-n-l);this._w=(a-s)/m,this._x=(r+u)/m,this._y=(c+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(be(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,c=e._y,u=e._z,d=e._w;return this._x=n*d+a*l+s*u-r*c,this._y=s*d+a*c+r*l-n*u,this._z=r*d+a*u+n*c-s*l,this._w=a*d-n*l-s*c-r*u,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let c=1-e;if(l<.9995){let u=Math.acos(l),d=Math.sin(u);c=Math.sin(c*u)/d,e=Math.sin(e*u)/d,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,c=t.w,u=2*(a*s-l*n),d=2*(l*e-r*s),f=2*(r*n-a*e);return this.x=e+c*u+a*f-l*d,this.y=n+c*d+l*u-r*f,this.z=s+c*f+r*d-a*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,c=e.z;return this.x=s*c-r*l,this.y=r*a-n*c,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return oh.copy(this).projectOnVector(t),this.sub(oh)}reflect(t){return this.sub(oh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oh=new G,fd=new jn,xe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,l,c,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,c,u)}set(t,e,n,s,r,a,l,c,u){let d=this.elements;return d[0]=t,d[1]=s,d[2]=l,d[3]=e,d[4]=r,d[5]=c,d[6]=n,d[7]=a,d[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],c=n[6],u=n[1],d=n[4],f=n[7],p=n[2],m=n[5],v=n[8],w=s[0],g=s[3],x=s[6],A=s[1],N=s[4],R=s[7],D=s[2],I=s[5],y=s[8];return r[0]=a*w+l*A+c*D,r[3]=a*g+l*N+c*I,r[6]=a*x+l*R+c*y,r[1]=u*w+d*A+f*D,r[4]=u*g+d*N+f*I,r[7]=u*x+d*R+f*y,r[2]=p*w+m*A+v*D,r[5]=p*g+m*N+v*I,r[8]=p*x+m*R+v*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],u=t[7],d=t[8];return e*a*d-e*l*u-n*r*d+n*l*c+s*r*u-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],u=t[7],d=t[8],f=d*a-l*u,p=l*c-d*r,m=u*r-a*c,v=e*f+n*p+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/v;return t[0]=f*w,t[1]=(s*u-d*n)*w,t[2]=(l*n-s*a)*w,t[3]=p*w,t[4]=(d*e-s*c)*w,t[5]=(s*r-l*e)*w,t[6]=m*w,t[7]=(n*c-u*e)*w,t[8]=(a*e-n*r)*w,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let c=Math.cos(r),u=Math.sin(r);return this.set(n*c,n*u,-n*(c*a+u*l)+a+t,-s*u,s*c,-s*(-u*a+c*l)+l+e,0,0,1),this}scale(t,e){return Na("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lh.makeScale(t,e)),this}rotate(t){return Na("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lh.makeRotation(-t)),this}translate(t,e){return Na("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},lh=new xe,pd=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),md=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gm(){let i={enabled:!0,workingColorSpace:ka,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===He&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===He&&(s.r=Vr(s.r),s.g=Vr(s.g),s.b=Vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===us?za:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ka]:{primaries:t,whitePoint:n,transfer:za,toXYZ:pd,fromXYZ:md,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:n,transfer:He,toXYZ:pd,fromXYZ:md,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var Ie=gm();function es(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Cr,ml=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Cr===void 0&&(Cr=Ha("canvas")),Cr.width=t.width,Cr.height=t.height;let s=Cr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Cr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ha("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=es(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(es(e[n]/255)*255):e[n]=es(e[n]);return{data:e,width:t.width,height:t.height}}else return oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},xm=0,Zr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=la(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(ch(s[a].image)):r.push(ch(s[a]))}else r=ch(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ch(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ml.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(oe("Texture: Unable to serialize Texture."),{})}var _m=0,hh=new G,kn=class i extends Si{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Bi,s=Bi,r=Bn,a=cs,l=Ti,c=Vn,u=i.DEFAULT_ANISOTROPY,d=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=la(),this.name="",this.source=new Zr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=c,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hh).x}get height(){return this.source.getSize(hh).y}get depth(){return this.source.getSize(hh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){oe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){oe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case dl:t.x=t.x-Math.floor(t.x);break;case Bi:t.x=t.x<0?0:1;break;case fl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case dl:t.y=t.y-Math.floor(t.y);break;case Bi:t.y=t.y<0?0:1;break;case fl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=jh;kn.DEFAULT_ANISOTROPY=1;var je=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,u=c[0],d=c[4],f=c[8],p=c[1],m=c[5],v=c[9],w=c[2],g=c[6],x=c[10];if(Math.abs(d-p)<.01&&Math.abs(f-w)<.01&&Math.abs(v-g)<.01){if(Math.abs(d+p)<.1&&Math.abs(f+w)<.1&&Math.abs(v+g)<.1&&Math.abs(u+m+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let N=(u+1)/2,R=(m+1)/2,D=(x+1)/2,I=(d+p)/4,y=(f+w)/4,T=(v+g)/4;return N>R&&N>D?N<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(N),s=I/n,r=y/n):R>D?R<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(R),n=I/s,r=T/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=y/r,s=T/r),this.set(n,s,r,e),this}let A=Math.sqrt((g-v)*(g-v)+(f-w)*(f-w)+(p-d)*(p-d));return Math.abs(A)<.001&&(A=1),this.x=(g-v)/A,this.y=(f-w)/A,this.z=(p-d)/A,this.w=Math.acos((u+m+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this.w=be(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this.w=be(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gl=class extends Si{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new je(0,0,t,e),this.scissorTest=!1,this.viewport=new je(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new kn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Zr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qn=class extends gl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ga=class extends kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var xl=class extends kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Fe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,l,c,u,d,f,p,m,v,w,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,c,u,d,f,p,m,v,w,g)}set(t,e,n,s,r,a,l,c,u,d,f,p,m,v,w,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=l,x[13]=c,x[2]=u,x[6]=d,x[10]=f,x[14]=p,x[3]=m,x[7]=v,x[11]=w,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Pr.setFromMatrixColumn(t,0).length(),r=1/Pr.setFromMatrixColumn(t,1).length(),a=1/Pr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),c=Math.cos(s),u=Math.sin(s),d=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=a*d,m=a*f,v=l*d,w=l*f;e[0]=c*d,e[4]=-c*f,e[8]=u,e[1]=m+v*u,e[5]=p-w*u,e[9]=-l*c,e[2]=w-p*u,e[6]=v+m*u,e[10]=a*c}else if(t.order==="YXZ"){let p=c*d,m=c*f,v=u*d,w=u*f;e[0]=p+w*l,e[4]=v*l-m,e[8]=a*u,e[1]=a*f,e[5]=a*d,e[9]=-l,e[2]=m*l-v,e[6]=w+p*l,e[10]=a*c}else if(t.order==="ZXY"){let p=c*d,m=c*f,v=u*d,w=u*f;e[0]=p-w*l,e[4]=-a*f,e[8]=v+m*l,e[1]=m+v*l,e[5]=a*d,e[9]=w-p*l,e[2]=-a*u,e[6]=l,e[10]=a*c}else if(t.order==="ZYX"){let p=a*d,m=a*f,v=l*d,w=l*f;e[0]=c*d,e[4]=v*u-m,e[8]=p*u+w,e[1]=c*f,e[5]=w*u+p,e[9]=m*u-v,e[2]=-u,e[6]=l*c,e[10]=a*c}else if(t.order==="YZX"){let p=a*c,m=a*u,v=l*c,w=l*u;e[0]=c*d,e[4]=w-p*f,e[8]=v*f+m,e[1]=f,e[5]=a*d,e[9]=-l*d,e[2]=-u*d,e[6]=m*f+v,e[10]=p-w*f}else if(t.order==="XZY"){let p=a*c,m=a*u,v=l*c,w=l*u;e[0]=c*d,e[4]=-f,e[8]=u*d,e[1]=p*f+w,e[5]=a*d,e[9]=m*f-v,e[2]=v*f-m,e[6]=l*d,e[10]=w*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ym,t,vm)}lookAt(t,e,n){let s=this.elements;return Zn.subVectors(t,e),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),bs.crossVectors(n,Zn),bs.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),bs.crossVectors(n,Zn)),bs.normalize(),Do.crossVectors(Zn,bs),s[0]=bs.x,s[4]=Do.x,s[8]=Zn.x,s[1]=bs.y,s[5]=Do.y,s[9]=Zn.y,s[2]=bs.z,s[6]=Do.z,s[10]=Zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],c=n[8],u=n[12],d=n[1],f=n[5],p=n[9],m=n[13],v=n[2],w=n[6],g=n[10],x=n[14],A=n[3],N=n[7],R=n[11],D=n[15],I=s[0],y=s[4],T=s[8],$=s[12],X=s[1],J=s[5],tt=s[9],lt=s[13],H=s[2],at=s[6],ut=s[10],ot=s[14],St=s[3],ht=s[7],xt=s[11],vt=s[15];return r[0]=a*I+l*X+c*H+u*St,r[4]=a*y+l*J+c*at+u*ht,r[8]=a*T+l*tt+c*ut+u*xt,r[12]=a*$+l*lt+c*ot+u*vt,r[1]=d*I+f*X+p*H+m*St,r[5]=d*y+f*J+p*at+m*ht,r[9]=d*T+f*tt+p*ut+m*xt,r[13]=d*$+f*lt+p*ot+m*vt,r[2]=v*I+w*X+g*H+x*St,r[6]=v*y+w*J+g*at+x*ht,r[10]=v*T+w*tt+g*ut+x*xt,r[14]=v*$+w*lt+g*ot+x*vt,r[3]=A*I+N*X+R*H+D*St,r[7]=A*y+N*J+R*at+D*ht,r[11]=A*T+N*tt+R*ut+D*xt,r[15]=A*$+N*lt+R*ot+D*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],c=t[9],u=t[13],d=t[2],f=t[6],p=t[10],m=t[14],v=t[3],w=t[7],g=t[11],x=t[15],A=c*m-u*p,N=l*m-u*f,R=l*p-c*f,D=a*m-u*d,I=a*p-c*d,y=a*f-l*d;return e*(w*A-g*N+x*R)-n*(v*A-g*D+x*I)+s*(v*N-w*D+x*y)-r*(v*R-w*I+g*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10];return e*(a*d-l*u)-n*(r*d-l*c)+s*(r*u-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],u=t[7],d=t[8],f=t[9],p=t[10],m=t[11],v=t[12],w=t[13],g=t[14],x=t[15],A=e*l-n*a,N=e*c-s*a,R=e*u-r*a,D=n*c-s*l,I=n*u-r*l,y=s*u-r*c,T=d*w-f*v,$=d*g-p*v,X=d*x-m*v,J=f*g-p*w,tt=f*x-m*w,lt=p*x-m*g,H=A*lt-N*tt+R*J+D*X-I*$+y*T;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let at=1/H;return t[0]=(l*lt-c*tt+u*J)*at,t[1]=(s*tt-n*lt-r*J)*at,t[2]=(w*y-g*I+x*D)*at,t[3]=(p*I-f*y-m*D)*at,t[4]=(c*X-a*lt-u*$)*at,t[5]=(e*lt-s*X+r*$)*at,t[6]=(g*R-v*y-x*N)*at,t[7]=(d*y-p*R+m*N)*at,t[8]=(a*tt-l*X+u*T)*at,t[9]=(n*X-e*tt-r*T)*at,t[10]=(v*I-w*R+x*A)*at,t[11]=(f*R-d*I-m*A)*at,t[12]=(l*$-a*J-c*T)*at,t[13]=(e*J-n*$+s*T)*at,t[14]=(w*N-v*D-g*A)*at,t[15]=(d*D-f*N+p*A)*at,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,c=t.z,u=r*a,d=r*l;return this.set(u*a+n,u*l-s*c,u*c+s*l,0,u*l+s*c,d*l+n,d*c-s*a,0,u*c-s*l,d*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,c=e._w,u=r+r,d=a+a,f=l+l,p=r*u,m=r*d,v=r*f,w=a*d,g=a*f,x=l*f,A=c*u,N=c*d,R=c*f,D=n.x,I=n.y,y=n.z;return s[0]=(1-(w+x))*D,s[1]=(m+R)*D,s[2]=(v-N)*D,s[3]=0,s[4]=(m-R)*I,s[5]=(1-(p+x))*I,s[6]=(g+A)*I,s[7]=0,s[8]=(v+N)*y,s[9]=(g-A)*y,s[10]=(1-(p+w))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Pr.set(s[0],s[1],s[2]).length(),l=Pr.set(s[4],s[5],s[6]).length(),c=Pr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),_i.copy(this);let u=1/a,d=1/l,f=1/c;return _i.elements[0]*=u,_i.elements[1]*=u,_i.elements[2]*=u,_i.elements[4]*=d,_i.elements[5]*=d,_i.elements[6]*=d,_i.elements[8]*=f,_i.elements[9]*=f,_i.elements[10]*=f,e.setFromRotationMatrix(_i),n.x=a,n.y=l,n.z=c,this}makePerspective(t,e,n,s,r,a,l=hi,c=!1){let u=this.elements,d=2*r/(e-t),f=2*r/(n-s),p=(e+t)/(e-t),m=(n+s)/(n-s),v,w;if(c)v=r/(a-r),w=a*r/(a-r);else if(l===hi)v=-(a+r)/(a-r),w=-2*a*r/(a-r);else if(l===Xr)v=-a/(a-r),w=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=d,u[4]=0,u[8]=p,u[12]=0,u[1]=0,u[5]=f,u[9]=m,u[13]=0,u[2]=0,u[6]=0,u[10]=v,u[14]=w,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=hi,c=!1){let u=this.elements,d=2/(e-t),f=2/(n-s),p=-(e+t)/(e-t),m=-(n+s)/(n-s),v,w;if(c)v=1/(a-r),w=a/(a-r);else if(l===hi)v=-2/(a-r),w=-(a+r)/(a-r);else if(l===Xr)v=-1/(a-r),w=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=d,u[4]=0,u[8]=0,u[12]=p,u[1]=0,u[5]=f,u[9]=0,u[13]=m,u[2]=0,u[6]=0,u[10]=v,u[14]=w,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Pr=new G,_i=new Fe,ym=new G(0,0,0),vm=new G(1,1,1),bs=new G,Do=new G,Zn=new G,gd=new Fe,xd=new jn,is=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],c=s[1],u=s[5],d=s[9],f=s[2],p=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,u),this._z=0);break;case"YXZ":this._x=Math.asin(-be(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,m),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(be(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-be(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(be(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,u),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,m));break;case"XZY":this._z=Math.asin(-be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,u),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-d,m),this._y=0);break;default:oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xd.setFromEuler(this),this.setFromQuaternion(xd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};is.DEFAULT_ORDER="XYZ";var Jr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Mm=0,_d=new G,Ir=new jn,$i=new Fe,Uo=new G,Ta=new G,Sm=new G,bm=new jn,yd=new G(1,0,0),vd=new G(0,1,0),Md=new G(0,0,1),Sd={type:"added"},Em={type:"removed"},Lr={type:"childadded",child:null},uh={type:"childremoved",child:null},pn=class i extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=la(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new is,n=new jn,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new xe}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ir.setFromAxisAngle(t,e),this.quaternion.multiply(Ir),this}rotateOnWorldAxis(t,e){return Ir.setFromAxisAngle(t,e),this.quaternion.premultiply(Ir),this}rotateX(t){return this.rotateOnAxis(yd,t)}rotateY(t){return this.rotateOnAxis(vd,t)}rotateZ(t){return this.rotateOnAxis(Md,t)}translateOnAxis(t,e){return _d.copy(t).applyQuaternion(this.quaternion),this.position.add(_d.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yd,t)}translateY(t){return this.translateOnAxis(vd,t)}translateZ(t){return this.translateOnAxis(Md,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Uo.copy(t):Uo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(Ta,Uo,this.up):$i.lookAt(Uo,Ta,this.up),this.quaternion.setFromRotationMatrix($i),s&&($i.extractRotation(s.matrixWorld),Ir.setFromRotationMatrix($i),this.quaternion.premultiply(Ir.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(fe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sd),Lr.child=t,this.dispatchEvent(Lr),Lr.child=null):fe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Em),uh.child=t,this.dispatchEvent(uh),uh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$i.multiply(t.parent.matrixWorld)),t.applyMatrix4($i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sd),Lr.child=t,this.dispatchEvent(Lr),Lr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,t,Sm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,bm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let u=0,d=c.length;u<d;u++){let f=c[u];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,u=this.material.length;c<u;c++)l.push(r(t.materials,this.material[c]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(r(t.animations,c))}}if(e){let l=a(t.geometries),c=a(t.materials),u=a(t.textures),d=a(t.images),f=a(t.shapes),p=a(t.skeletons),m=a(t.animations),v=a(t.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),u.length>0&&(n.textures=u),d.length>0&&(n.images=d),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(l){let c=[];for(let u in l){let d=l[u];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};pn.DEFAULT_UP=new G(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},wm={type:"move"},$r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,c=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){a=!0;for(let w of t.hand.values()){let g=e.getJointPose(w,n),x=this._getHandJoint(u,w);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let d=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],p=d.position.distanceTo(f.position),m=.02,v=.005;u.inputState.pinching&&p>m+v?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&p<=m-v&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(wm)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Kn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Es={h:0,s:0,l:0},Oo={h:0,s:0,l:0};function dh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var _e=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ie.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ie.workingColorSpace){if(t=hu(t,1),e=be(e,0,1),n=be(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=dh(a,r,t+1/3),this.g=dh(a,r,t),this.b=dh(a,r,t-1/3)}return Ie.colorSpaceToWorking(this,s),this}setStyle(t,e=rn){function n(r){r!==void 0&&parseFloat(r)<1&&oe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:oe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);oe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let n=Cf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):oe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}copyLinearToSRGB(t){return this.r=Vr(t.r),this.g=Vr(t.g),this.b=Vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return Ie.workingToColorSpace(Ln.copy(this),t),Math.round(be(Ln.r*255,0,255))*65536+Math.round(be(Ln.g*255,0,255))*256+Math.round(be(Ln.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ie.workingColorSpace){Ie.workingToColorSpace(Ln.copy(this),e);let n=Ln.r,s=Ln.g,r=Ln.b,a=Math.max(n,s,r),l=Math.min(n,s,r),c,u,d=(l+a)/2;if(l===a)c=0,u=0;else{let f=a-l;switch(u=d<=.5?f/(a+l):f/(2-a-l),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=u,t.l=d,t}getRGB(t,e=Ie.workingColorSpace){return Ie.workingToColorSpace(Ln.copy(this),e),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t=rn){Ie.workingToColorSpace(Ln.copy(this),t);let e=Ln.r,n=Ln.g,s=Ln.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Es),this.setHSL(Es.h+t,Es.s+e,Es.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Es),t.getHSL(Oo);let n=Ua(Es.h,Oo.h,e),s=Ua(Es.s,Oo.s,e),r=Ua(Es.l,Oo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new _e;_e.NAMES=Cf;var Kr=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new is,this.environmentIntensity=1,this.environmentRotation=new is,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},yi=new G,Ki=new G,fh=new G,ji=new G,Nr=new G,Dr=new G,bd=new G,ph=new G,mh=new G,gh=new G,xh=new je,_h=new je,yh=new je,Rs=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),yi.subVectors(t,e),s.cross(yi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){yi.subVectors(s,e),Ki.subVectors(n,e),fh.subVectors(t,e);let a=yi.dot(yi),l=yi.dot(Ki),c=yi.dot(fh),u=Ki.dot(Ki),d=Ki.dot(fh),f=a*u-l*l;if(f===0)return r.set(0,0,0),null;let p=1/f,m=(u*c-l*d)*p,v=(a*d-l*c)*p;return r.set(1-m-v,v,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(t,e,n,s,r,a,l,c){return this.getBarycoord(t,e,n,s,ji)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ji.x),c.addScaledVector(a,ji.y),c.addScaledVector(l,ji.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return xh.setScalar(0),_h.setScalar(0),yh.setScalar(0),xh.fromBufferAttribute(t,e),_h.fromBufferAttribute(t,n),yh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(xh,r.x),a.addScaledVector(_h,r.y),a.addScaledVector(yh,r.z),a}static isFrontFacing(t,e,n,s){return yi.subVectors(n,e),Ki.subVectors(t,e),yi.cross(Ki).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yi.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),yi.cross(Ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;Nr.subVectors(s,n),Dr.subVectors(r,n),ph.subVectors(t,n);let c=Nr.dot(ph),u=Dr.dot(ph);if(c<=0&&u<=0)return e.copy(n);mh.subVectors(t,s);let d=Nr.dot(mh),f=Dr.dot(mh);if(d>=0&&f<=d)return e.copy(s);let p=c*f-d*u;if(p<=0&&c>=0&&d<=0&&c-d>0)return a=c/(c-d),e.copy(n).addScaledVector(Nr,a);gh.subVectors(t,r);let m=Nr.dot(gh),v=Dr.dot(gh);if(v>=0&&m<=v)return e.copy(r);let w=m*u-c*v;if(w<=0&&u>=0&&v<=0)return l=u/(u-v),e.copy(n).addScaledVector(Dr,l);let g=d*v-m*f;if(g<=0&&f-d>=0&&m-v>=0)return bd.subVectors(r,s),l=(f-d)/(f-d+(m-v)),e.copy(s).addScaledVector(bd,l);let x=1/(g+w+p);return a=w*x,l=p*x,e.copy(n).addScaledVector(Nr,a).addScaledVector(Dr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ki=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,vi):vi.fromBufferAttribute(r,a),vi.applyMatrix4(t.matrixWorld),this.expandByPoint(vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fo.copy(n.boundingBox)),Fo.applyMatrix4(t.matrixWorld),this.union(Fo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vi),vi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Aa),Bo.subVectors(this.max,Aa),Ur.subVectors(t.a,Aa),Or.subVectors(t.b,Aa),Fr.subVectors(t.c,Aa),ws.subVectors(Or,Ur),Ts.subVectors(Fr,Or),er.subVectors(Ur,Fr);let e=[0,-ws.z,ws.y,0,-Ts.z,Ts.y,0,-er.z,er.y,ws.z,0,-ws.x,Ts.z,0,-Ts.x,er.z,0,-er.x,-ws.y,ws.x,0,-Ts.y,Ts.x,0,-er.y,er.x,0];return!vh(e,Ur,Or,Fr,Bo)||(e=[1,0,0,0,1,0,0,0,1],!vh(e,Ur,Or,Fr,Bo))?!1:(ko.crossVectors(ws,Ts),e=[ko.x,ko.y,ko.z],vh(e,Ur,Or,Fr,Bo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Qi=[new G,new G,new G,new G,new G,new G,new G,new G],vi=new G,Fo=new ki,Ur=new G,Or=new G,Fr=new G,ws=new G,Ts=new G,er=new G,Aa=new G,Bo=new G,ko=new G,nr=new G;function vh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){nr.fromArray(i,r);let l=s.x*Math.abs(nr.x)+s.y*Math.abs(nr.y)+s.z*Math.abs(nr.z),c=t.dot(nr),u=e.dot(nr),d=n.dot(nr);if(Math.max(-Math.max(c,u,d),Math.min(c,u,d))>l)return!1}return!0}var cn=new G,zo=new qt,Tm=0,Mi=class extends Si{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sf,this.updateRanges=[],this.gpuType=mi,this.version=0,this._normalizationScale=t!==void 0?du(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)zo.fromBufferAttribute(this,e),zo.applyMatrix3(t),this.setXY(e,zo.x,zo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix3(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Af(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rf(t,this.array)}};var Va=class extends Mi{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Wa=class extends Mi{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var We=class extends Mi{constructor(t,e,n){super(new Float32Array(t),e,n)}},Am=new ki,Ra=new G,Mh=new G,ss=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Am.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ra.subVectors(t,this.center);let e=Ra.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ra,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ra.copy(t.center).add(Mh)),this.expandByPoint(Ra.copy(t.center).sub(Mh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Rm=0,ci=new Fe,Sh=new pn,Br=new G,Jn=new ki,Ca=new ki,Sn=new G,bn=class i extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=la(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qp(t)?Wa:Va)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new xe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ci.makeRotationFromQuaternion(t),this.applyMatrix4(ci),this}rotateX(t){return ci.makeRotationX(t),this.applyMatrix4(ci),this}rotateY(t){return ci.makeRotationY(t),this.applyMatrix4(ci),this}rotateZ(t){return ci.makeRotationZ(t),this.applyMatrix4(ci),this}translate(t,e,n){return ci.makeTranslation(t,e,n),this.applyMatrix4(ci),this}scale(t,e,n){return ci.makeScale(t,e,n),this.applyMatrix4(ci),this}lookAt(t){return Sh.lookAt(t),Sh.updateMatrix(),this.applyMatrix4(Sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Br).negate(),this.translate(Br.x,Br.y,Br.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new We(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Jn.setFromBufferAttribute(r),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(Jn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];Ca.setFromBufferAttribute(l),this.morphTargetsRelative?(Sn.addVectors(Jn.min,Ca.min),Jn.expandByPoint(Sn),Sn.addVectors(Jn.max,Ca.max),Jn.expandByPoint(Sn)):(Jn.expandByPoint(Ca.min),Jn.expandByPoint(Ca.max))}Jn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Sn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Sn));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],c=this.morphTargetsRelative;for(let u=0,d=l.count;u<d;u++)Sn.fromBufferAttribute(l,u),c&&(Br.fromBufferAttribute(t,u),Sn.add(Br)),s=Math.max(s,n.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Mi(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],c=[],u=new Uint8Array(n.count);for(let $=0;$<n.count;$++)l[$]=new G,c[$]=new G;let d=new G,f=new G,p=new G,m=new qt,v=new qt,w=new qt,g=new G,x=new G;function A($,X,J){u[$]=u[X]=u[J]=1,d.fromBufferAttribute(n,$),f.fromBufferAttribute(n,X),p.fromBufferAttribute(n,J),m.fromBufferAttribute(r,$),v.fromBufferAttribute(r,X),w.fromBufferAttribute(r,J),f.sub(d),p.sub(d),v.sub(m),w.sub(m);let tt=1/(v.x*w.y-w.x*v.y);isFinite(tt)&&(g.copy(f).multiplyScalar(w.y).addScaledVector(p,-v.y).multiplyScalar(tt),x.copy(p).multiplyScalar(v.x).addScaledVector(f,-w.x).multiplyScalar(tt),l[$].add(g),l[X].add(g),l[J].add(g),c[$].add(x),c[X].add(x),c[J].add(x))}let N=this.groups;N.length===0&&(N=[{start:0,count:t.count}]);for(let $=0,X=N.length;$<X;++$){let J=N[$],tt=J.start,lt=J.count;for(let H=tt,at=tt+lt;H<at;H+=3)A(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let R=new G,D=new G,I=new G,y=new G;function T($){I.fromBufferAttribute(s,$),y.copy(I);let X=l[$];R.copy(X),R.sub(I.multiplyScalar(I.dot(X))).normalize(),D.crossVectors(y,X);let tt=D.dot(c[$])<0?-1:1;a.setXYZW($,R.x,R.y,R.z,tt)}for(let $=0,X=n.count;$<X;++$)u[$]&&T($);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Mi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let s=new G,r=new G,a=new G,l=new G,c=new G,u=new G,d=new G,f=new G;if(t)for(let p=0,m=t.count;p<m;p+=3){let v=t.getX(p+0),w=t.getX(p+1),g=t.getX(p+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,w),a.fromBufferAttribute(e,g),d.subVectors(a,r),f.subVectors(s,r),d.cross(f),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,w),u.fromBufferAttribute(n,g),l.add(d),c.add(d),u.add(d),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(w,c.x,c.y,c.z),n.setXYZ(g,u.x,u.y,u.z)}else for(let p=0,m=e.count;p<m;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),d.subVectors(a,r),f.subVectors(s,r),d.cross(f),n.setXYZ(p+0,d.x,d.y,d.z),n.setXYZ(p+1,d.x,d.y,d.z),n.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Sn.fromBufferAttribute(t,e),Sn.normalize(),t.setXYZ(e,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function t(l,c){let u=l.array,d=l.itemSize,f=l.normalized,p=new u.constructor(c.length*d),m=0,v=0;for(let w=0,g=c.length;w<g;w++){l.isInterleavedBufferAttribute?m=c[w]*l.data.stride+l.offset:m=c[w]*d;for(let x=0;x<d;x++)p[v++]=u[m++]}return new Mi(p,d,f)}if(this.index===null)return oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let c=s[l],u=t(c,n);e.setAttribute(l,u)}let r=this.morphAttributes;for(let l in r){let c=[],u=r[l];for(let d=0,f=u.length;d<f;d++){let p=u[d],m=t(p,n);c.push(m)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let u=a[l];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let u in c)c[u]!==void 0&&(t[u]=c[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let u=n[c];t.data.attributes[c]=u.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let u=this.morphAttributes[c],d=[];for(let f=0,p=u.length;f<p;f++){let m=u[f];d.push(m.toJSON(t.data))}d.length>0&&(s[c]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let u in s){let d=s[u];this.setAttribute(u,d.clone(e))}let r=t.morphAttributes;for(let u in r){let d=[],f=r[u];for(let p=0,m=f.length;p<m;p++)d.push(f[p].clone(e));this.morphAttributes[u]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let u=0,d=a.length;u<d;u++){let f=a[u];this.addGroup(f.start,f.count,f.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var bh=new G,Cm=new G,Pm=new xe,$n=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=bh.subVectors(n,e).cross(Cm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(bh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Pm.getNormalMatrix(t),s=this.coplanarPoint(bh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Im=0,rs=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=la(),this.name="",this.type="Material",this.blending=ra,this.side=Fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vh,this.blendDst=Wh,this.blendEquation=lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=Wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sl,this.stencilZFail=sl,this.stencilZPass=sl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){oe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){oe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let c=r[l];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new _e().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new $n().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new qt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ts=new G,Eh=new G,Ho=new G,Go=new G,Cs=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ts)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ts.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ts.copy(this.origin).addScaledVector(this.direction,e),ts.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Eh.copy(t).add(e).multiplyScalar(.5),Ho.copy(e).sub(t).normalize(),Go.copy(this.origin).sub(Eh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ho),l=Go.dot(this.direction),c=-Go.dot(Ho),u=Go.lengthSq(),d=Math.abs(1-a*a),f,p,m,v;if(d>0)if(f=a*c-l,p=a*l-c,v=r*d,f>=0)if(p>=-v)if(p<=v){let w=1/d;f*=w,p*=w,m=f*(f+a*p+2*l)+p*(a*f+p+2*c)+u}else p=r,f=Math.max(0,-(a*p+l)),m=-f*f+p*(p+2*c)+u;else p=-r,f=Math.max(0,-(a*p+l)),m=-f*f+p*(p+2*c)+u;else p<=-v?(f=Math.max(0,-(-a*r+l)),p=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+p*(p+2*c)+u):p<=v?(f=0,p=Math.min(Math.max(-r,-c),r),m=p*(p+2*c)+u):(f=Math.max(0,-(a*r+l)),p=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+p*(p+2*c)+u);else p=a>0?-r:r,f=Math.max(0,-(a*p+l)),m=-f*f+p*(p+2*c)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Eh).addScaledVector(Ho,p),m}intersectSphere(t,e){if(t.radius<0)return null;ts.subVectors(t.center,this.origin);let n=ts.dot(this.direction),s=ts.dot(ts)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,c=n+a;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,c,u=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,p=this.origin;return u>=0?(n=(t.min.x-p.x)*u,s=(t.max.x-p.x)*u):(n=(t.max.x-p.x)*u,s=(t.min.x-p.x)*u),d>=0?(r=(t.min.y-p.y)*d,a=(t.max.y-p.y)*d):(r=(t.max.y-p.y)*d,a=(t.min.y-p.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(l=(t.min.z-p.z)*f,c=(t.max.z-p.z)*f):(l=(t.max.z-p.z)*f,c=(t.min.z-p.z)*f),n>c||l>s)||((l>n||n!==n)&&(n=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ts)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,c=l.x,u=l.y,d=l.z,f=t.x-a.x,p=t.y-a.y,m=t.z-a.z,v=e.x-a.x,w=e.y-a.y,g=e.z-a.z,x=n.x-a.x,A=n.y-a.y,N=n.z-a.z,R=Math.abs(c),D=Math.abs(u),I=Math.abs(d),y,T,$,X,J,tt,lt,H,at,ut,ot,St;if(R>=D&&R>=I?($=c,tt=f,at=v,St=x,c>=0?(y=u,T=d,X=p,J=m,lt=w,H=g,ut=A,ot=N):(y=d,T=u,X=m,J=p,lt=g,H=w,ut=N,ot=A)):D>=I?($=u,tt=p,at=w,St=A,u>=0?(y=d,T=c,X=m,J=f,lt=g,H=v,ut=N,ot=x):(y=c,T=d,X=f,J=m,lt=v,H=g,ut=x,ot=N)):($=d,tt=m,at=g,St=N,d>=0?(y=c,T=u,X=f,J=p,lt=v,H=w,ut=x,ot=A):(y=u,T=c,X=p,J=f,lt=w,H=v,ut=A,ot=x)),$===0)return null;let ht=y/$,xt=T/$,vt=1/$,Qt=X-ht*tt,me=J-xt*tt,pt=lt-ht*at,yt=H-xt*at,Dt=ut-ht*St,se=ot-xt*St,kt=Dt*yt-se*pt,te=Qt*se-me*Dt,Me=pt*me-yt*Qt;if(s){if(kt<0||te<0||Me<0)return null}else if((kt<0||te<0||Me<0)&&(kt>0||te>0||Me>0))return null;let re=kt+te+Me;if(re===0)return null;let Se=vt*(kt*tt+te*at+Me*St);return(re>0?Se<0:Se>0)?null:this.at(Se/re,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nn=class extends rs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.combine=Xh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ed=new Fe,ir=new Cs,Vo=new ss,wd=new G,Wo=new G,Xo=new G,qo=new G,wh=new G,Yo=new G,Td=new G,Zo=new G,ee=class extends pn{constructor(t=new bn,e=new Nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(r&&l){Yo.set(0,0,0);for(let c=0,u=r.length;c<u;c++){let d=l[c],f=r[c];d!==0&&(wh.fromBufferAttribute(f,t),a?Yo.addScaledVector(wh,d):Yo.addScaledVector(wh.sub(e),d))}e.add(Yo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(r),ir.copy(t.ray).recast(t.near),!(Vo.containsPoint(ir.origin)===!1&&(ir.intersectSphere(Vo,wd)===null||ir.origin.distanceToSquared(wd)>(t.far-t.near)**2))&&(Ed.copy(r).invert(),ir.copy(t.ray).applyMatrix4(Ed),!(n.boundingBox!==null&&ir.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ir)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,c=r.attributes.position,u=r.attributes.uv,d=r.attributes.uv1,f=r.attributes.normal,p=r.groups,m=r.drawRange;if(l!==null)if(Array.isArray(a))for(let v=0,w=p.length;v<w;v++){let g=p[v],x=a[g.materialIndex],A=Math.max(g.start,m.start),N=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let R=A,D=N;R<D;R+=3){let I=l.getX(R),y=l.getX(R+1),T=l.getX(R+2);s=Jo(this,x,t,n,u,d,f,I,y,T),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let v=Math.max(0,m.start),w=Math.min(l.count,m.start+m.count);for(let g=v,x=w;g<x;g+=3){let A=l.getX(g),N=l.getX(g+1),R=l.getX(g+2);s=Jo(this,a,t,n,u,d,f,A,N,R),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,w=p.length;v<w;v++){let g=p[v],x=a[g.materialIndex],A=Math.max(g.start,m.start),N=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let R=A,D=N;R<D;R+=3){let I=R,y=R+1,T=R+2;s=Jo(this,x,t,n,u,d,f,I,y,T),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let v=Math.max(0,m.start),w=Math.min(c.count,m.start+m.count);for(let g=v,x=w;g<x;g+=3){let A=g,N=g+1,R=g+2;s=Jo(this,a,t,n,u,d,f,A,N,R),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Lm(i,t,e,n,s,r,a,l){let c;if(t.side===En?c=n.intersectTriangle(a,r,s,!0,l):c=n.intersectTriangle(s,r,a,t.side===Fs,l),c===null)return null;Zo.copy(l),Zo.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(Zo);return u<e.near||u>e.far?null:{distance:u,point:Zo.clone(),object:i}}function Jo(i,t,e,n,s,r,a,l,c,u){i.getVertexPosition(l,Wo),i.getVertexPosition(c,Xo),i.getVertexPosition(u,qo);let d=Lm(i,t,e,n,Wo,Xo,qo,Td);if(d){let f=new G;Rs.getBarycoord(Td,Wo,Xo,qo,f),s&&(d.uv=Rs.getInterpolatedAttribute(s,l,c,u,f,new qt)),r&&(d.uv1=Rs.getInterpolatedAttribute(r,l,c,u,f,new qt)),a&&(d.normal=Rs.getInterpolatedAttribute(a,l,c,u,f,new G),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let p={a:l,b:c,c:u,normal:new G,materialIndex:0};Rs.getNormal(Wo,Xo,qo,p.normal),d.face=p,d.barycoord=f}return d}var Xa=class extends kn{constructor(t=null,e=1,n=1,s,r,a,l,c,u=hn,d=hn,f,p){super(null,a,l,c,u,d,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qa=class extends Mi{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},kr=new Fe,Ad=new Fe,$o=[],Rd=new ki,Nm=new Fe,Pa=new ee,Ia=new ss,Ps=class extends ee{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Nm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ki),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,kr),Rd.copy(t.boundingBox).applyMatrix4(kr),this.boundingBox.union(Rd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ss),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,kr),Ia.copy(t.boundingSphere).applyMatrix4(kr),this.boundingSphere.union(Ia)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Pa.geometry=this.geometry,Pa.material=this.material,Pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ia.copy(this.boundingSphere),Ia.applyMatrix4(n),t.ray.intersectsSphere(Ia)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,kr),Ad.multiplyMatrices(n,kr),Pa.matrixWorld=Ad,Pa.raycast(t,$o);for(let a=0,l=$o.length;a<l;a++){let c=$o[a];c.instanceId=r,c.object=this,e.push(c)}$o.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new qa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xa(new Float32Array(s*this.count),s,this.count,Kl,mi));let r=this.morphTexture.source.data.data,a=0;for(let u=0;u<n.length;u++)a+=n[u];let l=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=l,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},sr=new ss,Dm=new qt(.5,.5),Ko=new G,Is=class{constructor(t=new $n,e=new $n,n=new $n,s=new $n,r=new $n,a=new $n){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hi,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],c=r[2],u=r[3],d=r[4],f=r[5],p=r[6],m=r[7],v=r[8],w=r[9],g=r[10],x=r[11],A=r[12],N=r[13],R=r[14],D=r[15];if(s[0].setComponents(u-a,m-d,x-v,D-A).normalize(),s[1].setComponents(u+a,m+d,x+v,D+A).normalize(),s[2].setComponents(u+l,m+f,x+w,D+N).normalize(),s[3].setComponents(u-l,m-f,x-w,D-N).normalize(),n)s[4].setComponents(c,p,g,R).normalize(),s[5].setComponents(u-c,m-p,x-g,D-R).normalize();else if(s[4].setComponents(u-c,m-p,x-g,D-R).normalize(),e===hi)s[5].setComponents(u+c,m+p,x+g,D+R).normalize();else if(e===Xr)s[5].setComponents(c,p,g,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),sr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(t){sr.center.set(0,0,0);let e=Dm.distanceTo(t.center);return sr.radius=.7071067811865476+e,sr.applyMatrix4(t.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ko.x=s.normal.x>0?t.max.x:t.min.x,Ko.y=s.normal.y>0?t.max.y:t.min.y,Ko.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ko)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cd=new Fe,_l=class i{constructor(){this.coordinateSystem=hi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Cd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Is),n[s].setFromProjectionMatrix(Cd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Is),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var jr=class extends rs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},yl=new G,vl=new G,Pd=new Fe,La=new Cs,jo=new ss,Th=new G,Id=new G,Ya=class extends pn{constructor(t=new bn,e=new jr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)yl.fromBufferAttribute(e,s-1),vl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=yl.distanceTo(vl);t.setAttribute("lineDistance",new We(n,1))}else oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jo.copy(n.boundingSphere),jo.applyMatrix4(s),jo.radius+=r,t.ray.intersectsSphere(jo)===!1)return;Pd.copy(s).invert(),La.copy(t.ray).applyMatrix4(Pd);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,u=this.isLineSegments?2:1,d=n.index,p=n.attributes.position;if(d!==null){let m=Math.max(0,a.start),v=Math.min(d.count,a.start+a.count);for(let w=m,g=v-1;w<g;w+=u){let x=d.getX(w),A=d.getX(w+1),N=Qo(this,t,La,c,x,A,w);N&&e.push(N)}if(this.isLineLoop){let w=d.getX(v-1),g=d.getX(m),x=Qo(this,t,La,c,w,g,v-1);x&&e.push(x)}}else{let m=Math.max(0,a.start),v=Math.min(p.count,a.start+a.count);for(let w=m,g=v-1;w<g;w+=u){let x=Qo(this,t,La,c,w,w+1,w);x&&e.push(x)}if(this.isLineLoop){let w=Qo(this,t,La,c,v-1,m,v-1);w&&e.push(w)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Qo(i,t,e,n,s,r,a){let l=i.geometry.attributes.position;if(yl.fromBufferAttribute(l,s),vl.fromBufferAttribute(l,r),e.distanceSqToSegment(yl,vl,Th,Id)>n)return;Th.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo(Th);if(!(u<t.near||u>t.far))return{distance:u,point:Id.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Za=class extends kn{constructor(t=[],e=cr,n,s,r,a,l,c,u,d){super(t,e,n,s,r,a,l,c,u,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ui=class extends kn{constructor(t,e,n,s,r,a,l,c,u){super(t,e,n,s,r,a,l,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var as=class extends kn{constructor(t,e,n=Ei,s,r,a,l=hn,c=hn,u,d=ns,f=1){if(d!==ns&&d!==hs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:f};super(p,s,r,a,l,c,d,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ja=class extends as{constructor(t,e=Ei,n=cr,s,r,a=hn,l=hn,c,u=ns){let d={width:t,height:t,depth:1},f=[d,d,d,d,d,d];super(t,t,e,n,s,r,a,l,c,u),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},$a=class extends kn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},bi=class i extends bn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],u=[],d=[],f=[],p=0,m=0;v("z","y","x",-1,-1,n,e,t,a,r,0),v("z","y","x",1,-1,n,e,-t,a,r,1),v("x","z","y",1,1,t,n,e,s,a,2),v("x","z","y",1,-1,t,n,-e,s,a,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(d,3)),this.setAttribute("uv",new We(f,2));function v(w,g,x,A,N,R,D,I,y,T,$){let X=R/y,J=D/T,tt=R/2,lt=D/2,H=I/2,at=y+1,ut=T+1,ot=0,St=0,ht=new G;for(let xt=0;xt<ut;xt++){let vt=xt*J-lt;for(let Qt=0;Qt<at;Qt++){let me=Qt*X-tt;ht[w]=me*A,ht[g]=vt*N,ht[x]=H,u.push(ht.x,ht.y,ht.z),ht[w]=0,ht[g]=0,ht[x]=I>0?1:-1,d.push(ht.x,ht.y,ht.z),f.push(Qt/y),f.push(1-xt/T),ot+=1}}for(let xt=0;xt<T;xt++)for(let vt=0;vt<y;vt++){let Qt=p+vt+at*xt,me=p+vt+at*(xt+1),pt=p+(vt+1)+at*(xt+1),yt=p+(vt+1)+at*xt;c.push(Qt,me,yt),c.push(me,pt,yt),St+=6}l.addGroup(m,St,$),m+=St,p+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var di=class i extends bn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:c};let u=this;s=Math.floor(s),r=Math.floor(r);let d=[],f=[],p=[],m=[],v=0,w=[],g=n/2,x=0;A(),a===!1&&(t>0&&N(!0),e>0&&N(!1)),this.setIndex(d),this.setAttribute("position",new We(f,3)),this.setAttribute("normal",new We(p,3)),this.setAttribute("uv",new We(m,2));function A(){let R=new G,D=new G,I=0,y=(e-t)/n;for(let T=0;T<=r;T++){let $=[],X=T/r,J=X*(e-t)+t;for(let tt=0;tt<=s;tt++){let lt=tt/s,H=lt*c+l,at=Math.sin(H),ut=Math.cos(H);D.x=J*at,D.y=-X*n+g,D.z=J*ut,f.push(D.x,D.y,D.z),R.set(at,y,ut).normalize(),p.push(R.x,R.y,R.z),m.push(lt,1-X),$.push(v++)}w.push($)}for(let T=0;T<s;T++)for(let $=0;$<r;$++){let X=w[$][T],J=w[$+1][T],tt=w[$+1][T+1],lt=w[$][T+1];(t>0||$!==0)&&(d.push(X,J,lt),I+=3),(e>0||$!==r-1)&&(d.push(J,tt,lt),I+=3)}u.addGroup(x,I,0),x+=I}function N(R){let D=v,I=new qt,y=new G,T=0,$=R===!0?t:e,X=R===!0?1:-1;for(let tt=1;tt<=s;tt++)f.push(0,g*X,0),p.push(0,X,0),m.push(.5,.5),v++;let J=v;for(let tt=0;tt<=s;tt++){let H=tt/s*c+l,at=Math.cos(H),ut=Math.sin(H);y.x=$*ut,y.y=g*X,y.z=$*at,f.push(y.x,y.y,y.z),p.push(0,X,0),I.x=at*.5+.5,I.y=ut*.5*X+.5,m.push(I.x,I.y),v++}for(let tt=0;tt<s;tt++){let lt=D+tt,H=J+tt;R===!0?d.push(H,H+1,lt):d.push(H+1,H,lt),T+=3}u.addGroup(x,T,R===!0?1:2),x+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qr=class i extends di{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,t,e,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var fi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){oe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let l=0,c=r-1,u;for(;l<=c;)if(s=Math.floor(l+(c-l)/2),u=n[s]-a,u<0)l=s+1;else if(u>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let d=n[s],p=n[s+1]-d,m=(a-d)/p;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),c=e||(a.isVector2?new qt:new G);return c.copy(l).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new G,s=[],r=[],a=[],l=new G,c=new Fe;for(let m=0;m<=t;m++){let v=m/t;s[m]=this.getTangentAt(v,new G)}r[0]=new G,a[0]=new G;let u=Number.MAX_VALUE,d=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);d<=u&&(u=d,n.set(1,0,0)),f<=u&&(u=f,n.set(0,1,0)),p<=u&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),l.crossVectors(s[m-1],s[m]),l.length()>Number.EPSILON){l.normalize();let v=Math.acos(be(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(l,v))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(be(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(m=-m);for(let v=1;v<=t;v++)r[v].applyMatrix4(c.makeRotationAxis(s[v],m*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ka=class extends fi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=c}getPoint(t,e=new qt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(l),u=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let d=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=c-this.aX,m=u-this.aY;c=p*d-m*f+this.aX,u=p*f+m*d+this.aY}return n.set(c,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ml=class extends Ka{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function pu(){let i=0,t=0,e=0,n=0;function s(r,a,l,c){i=r,t=l,e=-3*r+3*a-2*l-c,n=2*r-2*a+l+c}return{initCatmullRom:function(r,a,l,c,u){s(a,l,u*(l-r),u*(c-a))},initNonuniformCatmullRom:function(r,a,l,c,u,d,f){let p=(a-r)/u-(l-r)/(u+d)+(l-a)/d,m=(l-a)/d-(c-a)/(d+f)+(c-l)/f;p*=d,m*=d,s(a,l,p,m)},calc:function(r){let a=r*r,l=a*r;return i+t*r+e*a+n*l}}}var Ld=new G,Nd=new G,Ah=new pu,Rh=new pu,Ch=new pu,ti=class extends fi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new G){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,l=Math.floor(a),c=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:c===0&&l===r-1&&(l=r-2,c=1);let u,d;this.closed||l>0?u=s[(l-1)%r]:(Nd.subVectors(s[0],s[1]).add(s[0]),u=Nd);let f=s[l%r],p=s[(l+1)%r];if(this.closed||l+2<r?d=s[(l+2)%r]:(Ld.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Ld),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,v=Math.pow(u.distanceToSquared(f),m),w=Math.pow(f.distanceToSquared(p),m),g=Math.pow(p.distanceToSquared(d),m);w<1e-4&&(w=1),v<1e-4&&(v=w),g<1e-4&&(g=w),Ah.initNonuniformCatmullRom(u.x,f.x,p.x,d.x,v,w,g),Rh.initNonuniformCatmullRom(u.y,f.y,p.y,d.y,v,w,g),Ch.initNonuniformCatmullRom(u.z,f.z,p.z,d.z,v,w,g)}else this.curveType==="catmullrom"&&(Ah.initCatmullRom(u.x,f.x,p.x,d.x,this.tension),Rh.initCatmullRom(u.y,f.y,p.y,d.y,this.tension),Ch.initCatmullRom(u.z,f.z,p.z,d.z,this.tension));return n.set(Ah.calc(c),Rh.calc(c),Ch.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new G().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Dd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,l=i*i,c=i*l;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*l+r*i+e}function Um(i,t){let e=1-i;return e*e*t}function Om(i,t){return 2*(1-i)*i*t}function Fm(i,t){return i*i*t}function Oa(i,t,e,n){return Um(i,t)+Om(i,e)+Fm(i,n)}function Bm(i,t){let e=1-i;return e*e*e*t}function km(i,t){let e=1-i;return 3*e*e*i*t}function zm(i,t){return 3*(1-i)*i*i*t}function Hm(i,t){return i*i*i*t}function Fa(i,t,e,n,s){return Bm(i,t)+km(i,e)+zm(i,n)+Hm(i,s)}var Sl=class extends fi{constructor(t=new qt,e=new qt,n=new qt,s=new qt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new qt){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Fa(t,s.x,r.x,a.x,l.x),Fa(t,s.y,r.y,a.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},bl=class extends fi{constructor(t=new G,e=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Fa(t,s.x,r.x,a.x,l.x),Fa(t,s.y,r.y,a.y,l.y),Fa(t,s.z,r.z,a.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},El=class extends fi{constructor(t=new qt,e=new qt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new qt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new qt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wl=class extends fi{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Tl=class extends fi{constructor(t=new qt,e=new qt,n=new qt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new qt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Oa(t,s.x,r.x,a.x),Oa(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ja=class extends fi{constructor(t=new G,e=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Oa(t,s.x,r.x,a.x),Oa(t,s.y,r.y,a.y),Oa(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Al=class extends fi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new qt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),l=r-a,c=s[a===0?a:a-1],u=s[a],d=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Dd(l,c.x,u.x,d.x,f.x),Dd(l,c.y,u.y,d.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new qt().fromArray(s))}return this}},Gm=Object.freeze({__proto__:null,ArcCurve:Ml,CatmullRomCurve3:ti,CubicBezierCurve:Sl,CubicBezierCurve3:bl,EllipseCurve:Ka,LineCurve:El,LineCurve3:wl,QuadraticBezierCurve:Tl,QuadraticBezierCurve3:ja,SplineCurve:Al});var os=class i extends bn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),c=Math.floor(s),u=l+1,d=c+1,f=t/l,p=e/c,m=[],v=[],w=[],g=[];for(let x=0;x<d;x++){let A=x*p-a;for(let N=0;N<u;N++){let R=N*f-r;v.push(R,-A,0),w.push(0,0,1),g.push(N/l),g.push(1-x/c)}}for(let x=0;x<c;x++)for(let A=0;A<l;A++){let N=A+u*x,R=A+u*(x+1),D=A+1+u*(x+1),I=A+1+u*x;m.push(N,R,I),m.push(R,D,I)}this.setIndex(m),this.setAttribute("position",new We(v,3)),this.setAttribute("normal",new We(w,3)),this.setAttribute("uv",new We(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ls=class i extends bn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+l,Math.PI),u=0,d=[],f=new G,p=new G,m=[],v=[],w=[],g=[];for(let x=0;x<=n;x++){let A=[],N=x/n,R=a+N*l,D=t*Math.cos(R),I=Math.sqrt(t*t-D*D),y=0;x===0&&a===0?y=.5/e:x===n&&c===Math.PI&&(y=-.5/e);for(let T=0;T<=e;T++){let $=T/e,X=s+$*r;f.x=-I*Math.cos(X),f.y=D,f.z=I*Math.sin(X),v.push(f.x,f.y,f.z),p.copy(f).normalize(),w.push(p.x,p.y,p.z),g.push($+y,1-N),A.push(u++)}d.push(A)}for(let x=0;x<n;x++)for(let A=0;A<e;A++){let N=d[x][A+1],R=d[x][A],D=d[x+1][A],I=d[x+1][A+1];(x!==0||a>0)&&m.push(N,R,I),(x!==n-1||c<Math.PI)&&m.push(R,D,I)}this.setIndex(m),this.setAttribute("position",new We(v,3)),this.setAttribute("normal",new We(w,3)),this.setAttribute("uv",new We(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var rr=class i extends bn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let c=[],u=[],d=[],f=[],p=new G,m=new G,v=new G;for(let w=0;w<=n;w++){let g=a+w/n*l;for(let x=0;x<=s;x++){let A=x/s*r;m.x=(t+e*Math.cos(g))*Math.cos(A),m.y=(t+e*Math.cos(g))*Math.sin(A),m.z=e*Math.sin(g),u.push(m.x,m.y,m.z),p.x=t*Math.cos(A),p.y=t*Math.sin(A),v.subVectors(m,p).normalize(),d.push(v.x,v.y,v.z),f.push(x/s),f.push(w/n)}}for(let w=1;w<=n;w++)for(let g=1;g<=s;g++){let x=(s+1)*w+g-1,A=(s+1)*(w-1)+g-1,N=(s+1)*(w-1)+g,R=(s+1)*w+g;c.push(x,A,R),c.push(A,N,R)}this.setIndex(c),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(d,3)),this.setAttribute("uv",new We(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var zi=class i extends bn{constructor(t=new ja(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new G,c=new G,u=new qt,d=new G,f=[],p=[],m=[],v=[];w(),this.setIndex(v),this.setAttribute("position",new We(f,3)),this.setAttribute("normal",new We(p,3)),this.setAttribute("uv",new We(m,2));function w(){for(let N=0;N<e;N++)g(N);g(r===!1?e:0),A(),x()}function g(N){d=t.getPointAt(N/e,d);let R=a.normals[N],D=a.binormals[N];for(let I=0;I<=s;I++){let y=I/s*Math.PI*2,T=Math.sin(y),$=-Math.cos(y);c.x=$*R.x+T*D.x,c.y=$*R.y+T*D.y,c.z=$*R.z+T*D.z,c.normalize(),p.push(c.x,c.y,c.z),l.x=d.x+n*c.x,l.y=d.y+n*c.y,l.z=d.z+n*c.z,f.push(l.x,l.y,l.z)}}function x(){for(let N=1;N<=e;N++)for(let R=1;R<=s;R++){let D=(s+1)*(N-1)+(R-1),I=(s+1)*N+(R-1),y=(s+1)*N+R,T=(s+1)*(N-1)+R;v.push(D,I,T),v.push(I,y,T)}}function A(){for(let N=0;N<=e;N++)for(let R=0;R<=s;R++)u.x=N/e,u.y=R/s,m.push(u.x,u.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Gm[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ur(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ud(s))s.isRenderTargetTexture?(oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ud(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Dn(i){let t={};for(let e=0;e<i.length;e++){let n=ur(i[e]);for(let s in n)t[s]=n[s]}return t}function Ud(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Vm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function mu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ie.workingColorSpace}var Pf={clone:ur,merge:Dn},Wm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pi=class extends rs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wm,this.fragmentShader=Xm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ur(t.uniforms),this.uniformsGroups=Vm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new _e().setHex(s.value);break;case"v2":this.uniforms[n].value=new qt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new je().fromArray(s.value);break;case"m3":this.uniforms[n].value=new xe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Fe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Rl=class extends pi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Xe=class extends rs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ic,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Cl=class extends rs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Pl=class extends rs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function zr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function tl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ls=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break e}a=e.length;break n}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Il=class extends Ls{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lh,endingEnd:Lh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],c=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Nh:r=t,l=2*e-n;break;case Dh:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Nh:a=t,c=2*n-e;break;case Dh:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let u=(n-e)*.5,d=this.valueSize;this._weightPrev=u/(e-l),this._weightNext=u/(c-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,d=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,m=this._weightNext,v=(n-e)/(s-e),w=v*v,g=w*v,x=-p*g+2*p*w-p*v,A=(1+p)*g+(-1.5-2*p)*w+(-.5+p)*v+1,N=(-1-m)*g+(1.5+m)*w+.5*v,R=m*g-m*w;for(let D=0;D!==l;++D)r[D]=x*a[d+D]+A*a[u+D]+N*a[c+D]+R*a[f+D];return r}},Ll=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,d=(n-e)/(s-e),f=1-d;for(let p=0;p!==l;++p)r[p]=a[u+p]*f+a[c+p]*d;return r}},Nl=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Dl=class extends Ls{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,d=this.inTangents,f=this.outTangents;if(!d||!f){let v=(n-e)/(s-e),w=1-v;for(let g=0;g!==l;++g)r[g]=a[u+g]*w+a[c+g]*v;return r}let p=l*2,m=t-1;for(let v=0;v!==l;++v){let w=a[u+v],g=a[c+v],x=m*p+v*2,A=f[x],N=f[x+1],R=t*p+v*2,D=d[R],I=d[R+1],y=Ym(n,e,A,D,s);r[v]=If(y,w,N,I,g)}return r}};function If(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function qm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Ym(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=If(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let c=qm(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-l/c))}return r}var ei=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=zr(e,this.TimeBufferType),this.values=zr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:zr(t.times,Array),values:zr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),tl(t.settings)&&(n.settings={inTangents:zr(t.settings.inTangents,Array),outTangents:zr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Dl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ba:e=this.InterpolantFactoryMethodDiscrete;break;case pl:e=this.InterpolantFactoryMethodLinear;break;case il:e=this.InterpolantFactoryMethodSmooth;break;case Ih:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return oe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ba;case this.InterpolantFactoryMethodLinear:return pl;case this.InterpolantFactoryMethodSmooth:return il;case this.InterpolantFactoryMethodBezier:return Ih}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;tl(this.settings)&&(Od(this.settings.inTangents,t),Od(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;tl(this.settings)&&(Fd(this.settings.inTangents,t),Fd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(fe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(fe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){fe("KeyframeTrack: Time is not a valid number.",this,l,c),t=!1;break}if(a!==null&&a>c){fe("KeyframeTrack: Out of order keys.",this,l,c,a),t=!1;break}a=c}if(s!==void 0&&tm(s))for(let l=0,c=s.length;l!==c;++l){let u=s[l];if(isNaN(u)){fe("KeyframeTrack: Value is not a valid number.",this,l,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===il,r=t.length-1,a=1;for(let l=1;l<r;++l){let c=!1,u=t[l],d=t[l+1];if(u!==d&&(l!==1||u!==t[0]))if(s)c=!0;else{let f=l*n,p=f-n,m=f+n;for(let v=0;v!==n;++v){let w=e[f+v];if(w!==e[p+v]||w!==e[m+v]){c=!0;break}}}if(c){if(l!==a){t[a]=t[l];let f=l*n,p=a*n;for(let m=0;m!==n;++m)e[p+m]=e[f+m]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,c=a*n,u=0;u!==n;++u)e[c+u]=e[l+u];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,tl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Od(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Fd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=pl;var Ns=class extends ei{constructor(t,e,n){super(t,e,n)}};Ns.prototype.ValueTypeName="bool";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=Ba;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};Ul.prototype.ValueTypeName="color";var Ol=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};Ol.prototype.ValueTypeName="number";var Fl=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(n-e)/(s-e),u=t*l;for(let d=u+l;u!==d;u+=4)jn.slerpFlat(r,0,a,u-l,a,u,c);return r}},Qa=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Fl(this.times,this.values,this.getValueSize(),t)}};Qa.prototype.ValueTypeName="quaternion";Qa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ds=class extends ei{constructor(t,e,n){super(t,e,n)}};Ds.prototype.ValueTypeName="string";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=Ba;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Bl=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};Bl.prototype.ValueTypeName="vector";var kl=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,c,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(d){l++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,l),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,f){return u.push(d,f),this},this.removeHandler=function(d){let f=u.indexOf(d);return f!==-1&&u.splice(f,2),this},this.getHandler=function(d){for(let f=0,p=u.length;f<p;f+=2){let m=u[f],v=u[f+1];if(m.global&&(m.lastIndex=0),m.test(d))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Lf=new kl,zl=class{constructor(t){this.manager=t!==void 0?t:Lf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};zl.DEFAULT_MATERIAL_NAME="__DEFAULT";var to=class extends pn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ta=class extends to{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ph=new Fe,Bd=new G,kd=new G,Hl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Is,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Bd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Bd),kd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(kd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ph.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ph,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,c=s?s.x/r.x:0,u=s?s.y/r.y:0;t.coordinateSystem===Xr||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+u,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+u,0,0,.5,.5,0,0,0,1),e.multiply(Ph)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},el=new G,nl=new jn,Fi=new G,eo=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(el,nl,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(el,nl,Fi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(el,nl,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(el,nl,Fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},As=new G,zd=new qt,Hd=new qt,Fn=class extends eo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Yr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Da*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Yr*2*Math.atan(Math.tan(Da*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){As.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(As.x,As.y).multiplyScalar(-t/As.z),As.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(As.x,As.y).multiplyScalar(-t/As.z)}getViewSize(t,e){return this.getViewBounds(t,zd,Hd),e.subVectors(Hd,zd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Da*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/u,s*=a.width/c,n*=a.height/u}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var no=class extends eo{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,l-=d*this.view.offsetY,c=l-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Uh=class extends Hl{constructor(){super(new no(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ea=class extends to{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new Uh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Hr=-90,Gr=1,na=class extends pn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Fn(Hr,Gr,t,e);s.layers=this.layers,this.add(s);let r=new Fn(Hr,Gr,t,e);r.layers=this.layers,this.add(r);let a=new Fn(Hr,Gr,t,e);a.layers=this.layers,this.add(a);let l=new Fn(Hr,Gr,t,e);l.layers=this.layers,this.add(l);let c=new Fn(Hr,Gr,t,e);c.layers=this.layers,this.add(c);let u=new Fn(Hr,Gr,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,c]=e;for(let u of e)this.remove(u);if(t===hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,c,u,d]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let w=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),n.texture.mipmapsAutoUpdate=w,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(f,p,m),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Gl=class extends Fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var gu="\\[\\]\\.:\\/",Zm=new RegExp("["+gu+"]","g"),xu="[^"+gu+"]",Jm="[^"+gu.replace("\\.","")+"]",$m=/((?:WC+[\/:])*)/.source.replace("WC",xu),Km=/(WCOD+)?/.source.replace("WCOD",Jm),jm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xu),Qm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xu),tg=new RegExp("^"+$m+Km+jm+Qm+"$"),eg=["material","materials","bones","map"],Oh=class{constructor(t,e,n){let s=n||Ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Zm,"")}static parseTrackName(t){let e=tg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);eg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let c=n(l.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===u){u=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[s];if(a===void 0){let u=e.nodeName;fe("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ke.Composite=Oh;Ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ke.prototype.GetterByBindingType=[Ke.prototype._getValue_direct,Ke.prototype._getValue_array,Ke.prototype._getValue_arrayElement,Ke.prototype._getValue_toArray];Ke.prototype.SetterByBindingTypeAndVersioning=[[Ke.prototype._setValue_direct,Ke.prototype._setValue_direct_setNeedsUpdate,Ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_array,Ke.prototype._setValue_array_setNeedsUpdate,Ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_arrayElement,Ke.prototype._setValue_arrayElement_setNeedsUpdate,Ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_fromArray,Ke.prototype._setValue_fromArray_setNeedsUpdate,Ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cv=new Float32Array(1);var Gd=new Fe,io=class{constructor(t,e,n=0,s=1/0){this.ray=new Cs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Jr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):fe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Gd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Gd),this}intersectObject(t,e=!0,n=[]){return Fh(t,this,n,e),n.sort(Vd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Fh(t[s],this,n,e);return n.sort(Vd),n}};function Vd(i,t){return i.distance-t.distance}function Fh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)Fh(r[a],t,e,!0)}}var ia=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=be(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(be(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Bh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var so=class extends Si{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function _u(i,t,e,n){let s=ng(n);switch(e){case iu:return i*t;case Kl:return i*t/s.components*s.byteLength;case jl:return i*t/s.components*s.byteLength;case Bs:return i*t*2/s.components*s.byteLength;case Ql:return i*t*2/s.components*s.byteLength;case su:return i*t*3/s.components*s.byteLength;case Ti:return i*t*4/s.components*s.byteLength;case tc:return i*t*4/s.components*s.byteLength;case oo:case lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case co:case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nc:case sc:return Math.max(i,16)*Math.max(t,8)/4;case ec:case ic:return Math.max(i,8)*Math.max(t,8)/2;case rc:case ac:case lc:case cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case oc:case uo:case hc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case fc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case pc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case mc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case gc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case xc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case _c:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case yc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case vc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case bc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ec:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case wc:case Tc:case Ac:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Rc:case Cc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case fo:case Pc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ng(i){switch(i){case Vn:case Qh:return{byteLength:1,components:1};case oa:case tu:case wi:return{byteLength:2,components:1};case Jl:case $l:return{byteLength:2,components:4};case Ei:case Zl:case mi:return{byteLength:4,components:1};case eu:case nu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vl}}));typeof window<"u"&&(window.__THREE__?oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vl);function tp(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ig(i){let t=new WeakMap;function e(l,c){let u=l.array,d=l.usage,f=u.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,u,d),l.onUploadCallback();let m;if(u instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=i.HALF_FLOAT;else if(u instanceof Uint16Array)l.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=i.SHORT;else if(u instanceof Uint32Array)m=i.UNSIGNED_INT;else if(u instanceof Int32Array)m=i.INT;else if(u instanceof Int8Array)m=i.BYTE;else if(u instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,u){let d=c.array,f=c.updateRanges;if(i.bindBuffer(u,l),f.length===0)i.bufferSubData(u,0,d);else{f.sort((m,v)=>m.start-v.start);let p=0;for(let m=1;m<f.length;m++){let v=f[p],w=f[m];w.start<=v.start+v.count+1?v.count=Math.max(v.count,w.start+w.count-v.start):(++p,f[p]=w)}f.length=p+1;for(let m=0,v=f.length;m<v;m++){let w=f[m];i.bufferSubData(u,w.start*d.BYTES_PER_ELEMENT,d,w.start,w.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:s,remove:r,update:a}}var sg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rg=`#ifdef USE_ALPHAHASH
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
#endif`,ag=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,og=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hg=`#ifdef USE_AOMAP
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
#endif`,ug=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dg=`#ifdef USE_BATCHING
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
#endif`,fg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xg=`#ifdef USE_IRIDESCENCE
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
#endif`,_g=`#ifdef USE_BUMPMAP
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
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ag=`#define PI 3.141592653589793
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
} // validated`,Rg=`vec3 transformedNormal = objectNormal;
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
#endif`,Cg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ig=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ng="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ug=`#ifdef USE_ENVMAP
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
#endif`,Og=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Fg=`#ifdef USE_ENVMAP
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
#endif`,Bg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kg=`#ifdef USE_ENVMAP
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
#endif`,zg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wg=`#ifdef USE_GRADIENTMAP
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
}`,Xg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Jg=`#ifdef USE_ENVMAP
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
#endif`,$g=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,t0=`PhysicalMaterial material;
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
#endif`,e0=`uniform sampler2D dfgLUT;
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
}`,n0=`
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
#endif`,i0=`#if defined( RE_IndirectDiffuse )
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
#endif`,s0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,a0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,h0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,u0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,d0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,f0=`#if defined( USE_POINTS_UV )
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
#endif`,p0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,m0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,g0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,x0=`#if defined( USE_MORPHCOLORS )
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
#endif`,_0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y0=`#ifdef USE_MORPHTARGETS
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
#endif`,v0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,S0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,b0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,T0=`#ifdef USE_NORMALMAP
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
#endif`,A0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,R0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,C0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,P0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,I0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,L0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,N0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,U0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,O0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,F0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,B0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,G0=`float getShadowMask() {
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
}`,V0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,W0=`#ifdef USE_SKINNING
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
#endif`,X0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,q0=`#ifdef USE_SKINNING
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
#endif`,Y0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Z0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,J0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,K0=`#ifdef USE_TRANSMISSION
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
#endif`,j0=`#ifdef USE_TRANSMISSION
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ix=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sx=`uniform sampler2D t2D;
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
}`,rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ax=`uniform float backgroundBlurriness;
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
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cx=`#include <common>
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
}`,hx=`#if DEPTH_PACKING == 3200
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
}`,ux=`#define DISTANCE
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
}`,dx=`#define DISTANCE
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
}`,fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,px=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mx=`uniform float scale;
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
}`,gx=`uniform vec3 diffuse;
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
}`,xx=`#include <common>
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
}`,_x=`uniform vec3 diffuse;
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
}`,yx=`#define LAMBERT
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
}`,vx=`#define LAMBERT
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
}`,Mx=`#define MATCAP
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
}`,Sx=`#define MATCAP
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
}`,bx=`#define NORMAL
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
}`,Ex=`#define NORMAL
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
}`,wx=`#define PHONG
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
}`,Tx=`#define PHONG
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
}`,Ax=`#define STANDARD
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
}`,Rx=`#define STANDARD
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
}`,Cx=`#define TOON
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
}`,Px=`#define TOON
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
}`,Ix=`uniform float size;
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
}`,Lx=`uniform vec3 diffuse;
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
}`,Nx=`#include <common>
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
}`,Dx=`uniform vec3 color;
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
}`,Ux=`uniform float rotation;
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
}`,Ox=`uniform vec3 diffuse;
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
}`,Ee={alphahash_fragment:sg,alphahash_pars_fragment:rg,alphamap_fragment:ag,alphamap_pars_fragment:og,alphatest_fragment:lg,alphatest_pars_fragment:cg,aomap_fragment:hg,aomap_pars_fragment:ug,batching_pars_vertex:dg,batching_vertex:fg,begin_vertex:pg,beginnormal_vertex:mg,bsdfs:gg,iridescence_fragment:xg,bumpmap_pars_fragment:_g,clipping_planes_fragment:yg,clipping_planes_pars_fragment:vg,clipping_planes_pars_vertex:Mg,clipping_planes_vertex:Sg,color_fragment:bg,color_pars_fragment:Eg,color_pars_vertex:wg,color_vertex:Tg,common:Ag,defaultnormal_vertex:Rg,displacementmap_pars_vertex:Cg,displacementmap_vertex:Pg,emissivemap_fragment:Ig,emissivemap_pars_fragment:Lg,colorspace_fragment:Ng,colorspace_pars_fragment:Dg,envmap_fragment:Ug,envmap_common_pars_fragment:Og,envmap_pars_fragment:Fg,envmap_pars_vertex:Bg,envmap_physical_pars_fragment:Jg,envmap_vertex:kg,fog_vertex:zg,fog_pars_vertex:Hg,fog_fragment:Gg,fog_pars_fragment:Vg,gradientmap_pars_fragment:Wg,lightmap_pars_fragment:Xg,lights_lambert_fragment:qg,lights_lambert_pars_fragment:Yg,lights_pars_begin:Zg,lights_toon_fragment:$g,lights_toon_pars_fragment:Kg,lights_phong_fragment:jg,lights_phong_pars_fragment:Qg,lights_physical_fragment:t0,lights_physical_pars_fragment:e0,lights_fragment_begin:n0,lights_fragment_maps:i0,lights_fragment_end:s0,lightprobes_pars_fragment:r0,logdepthbuf_fragment:a0,logdepthbuf_pars_fragment:o0,logdepthbuf_pars_vertex:l0,logdepthbuf_vertex:c0,map_fragment:h0,map_pars_fragment:u0,map_particle_fragment:d0,map_particle_pars_fragment:f0,metalnessmap_fragment:p0,metalnessmap_pars_fragment:m0,morphinstance_vertex:g0,morphcolor_vertex:x0,morphnormal_vertex:_0,morphtarget_pars_vertex:y0,morphtarget_vertex:v0,normal_fragment_begin:M0,normal_fragment_maps:S0,normal_pars_fragment:b0,normal_pars_vertex:E0,normal_vertex:w0,normalmap_pars_fragment:T0,clearcoat_normal_fragment_begin:A0,clearcoat_normal_fragment_maps:R0,clearcoat_pars_fragment:C0,iridescence_pars_fragment:P0,opaque_fragment:I0,packing:L0,premultiplied_alpha_fragment:N0,project_vertex:D0,dithering_fragment:U0,dithering_pars_fragment:O0,roughnessmap_fragment:F0,roughnessmap_pars_fragment:B0,shadowmap_pars_fragment:k0,shadowmap_pars_vertex:z0,shadowmap_vertex:H0,shadowmask_pars_fragment:G0,skinbase_vertex:V0,skinning_pars_vertex:W0,skinning_vertex:X0,skinnormal_vertex:q0,specularmap_fragment:Y0,specularmap_pars_fragment:Z0,tonemapping_fragment:J0,tonemapping_pars_fragment:$0,transmission_fragment:K0,transmission_pars_fragment:j0,uv_pars_fragment:Q0,uv_pars_vertex:tx,uv_vertex:ex,worldpos_vertex:nx,background_vert:ix,background_frag:sx,backgroundCube_vert:rx,backgroundCube_frag:ax,cube_vert:ox,cube_frag:lx,depth_vert:cx,depth_frag:hx,distance_vert:ux,distance_frag:dx,equirect_vert:fx,equirect_frag:px,linedashed_vert:mx,linedashed_frag:gx,meshbasic_vert:xx,meshbasic_frag:_x,meshlambert_vert:yx,meshlambert_frag:vx,meshmatcap_vert:Mx,meshmatcap_frag:Sx,meshnormal_vert:bx,meshnormal_frag:Ex,meshphong_vert:wx,meshphong_frag:Tx,meshphysical_vert:Ax,meshphysical_frag:Rx,meshtoon_vert:Cx,meshtoon_frag:Px,points_vert:Ix,points_frag:Lx,shadow_vert:Nx,shadow_frag:Dx,sprite_vert:Ux,sprite_frag:Ox},Gt={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},Vi={basic:{uniforms:Dn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:Ee.meshbasic_vert,fragmentShader:Ee.meshbasic_frag},lambert:{uniforms:Dn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new _e(0)},envMapIntensity:{value:1}}]),vertexShader:Ee.meshlambert_vert,fragmentShader:Ee.meshlambert_frag},phong:{uniforms:Dn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphong_vert,fragmentShader:Ee.meshphong_frag},standard:{uniforms:Dn([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag},toon:{uniforms:Dn([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new _e(0)}}]),vertexShader:Ee.meshtoon_vert,fragmentShader:Ee.meshtoon_frag},matcap:{uniforms:Dn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:Ee.meshmatcap_vert,fragmentShader:Ee.meshmatcap_frag},points:{uniforms:Dn([Gt.points,Gt.fog]),vertexShader:Ee.points_vert,fragmentShader:Ee.points_frag},dashed:{uniforms:Dn([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ee.linedashed_vert,fragmentShader:Ee.linedashed_frag},depth:{uniforms:Dn([Gt.common,Gt.displacementmap]),vertexShader:Ee.depth_vert,fragmentShader:Ee.depth_frag},normal:{uniforms:Dn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:Ee.meshnormal_vert,fragmentShader:Ee.meshnormal_frag},sprite:{uniforms:Dn([Gt.sprite,Gt.fog]),vertexShader:Ee.sprite_vert,fragmentShader:Ee.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ee.background_vert,fragmentShader:Ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:Ee.backgroundCube_vert,fragmentShader:Ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ee.cube_vert,fragmentShader:Ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ee.equirect_vert,fragmentShader:Ee.equirect_frag},distance:{uniforms:Dn([Gt.common,Gt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ee.distance_vert,fragmentShader:Ee.distance_frag},shadow:{uniforms:Dn([Gt.lights,Gt.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:Ee.shadow_vert,fragmentShader:Ee.shadow_frag}};Vi.physical={uniforms:Dn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag};var Lc={r:0,b:0,g:0},Fx=new Fe,ep=new xe;ep.set(-1,0,0,0,1,0,0,0,1);function Bx(i,t,e,n,s,r){let a=new _e(0),l=s===!0?0:1,c,u,d=null,f=0,p=null;function m(A){let N=A.isScene===!0?A.background:null;if(N&&N.isTexture){let R=A.backgroundBlurriness>0;N=t.get(N,R)}return N}function v(A){let N=!1,R=m(A);R===null?g(a,l):R&&R.isColor&&(g(R,1),N=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?e.buffers.color.setClear(0,0,0,1,r):D==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||N)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(A,N){let R=m(N);R&&R.isCubeTexture?(u===void 0&&(u=new ee(new bi(1,1,1),new pi({name:"BackgroundCubeMaterial",uniforms:ur(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(D,I,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=R,u.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Fx.makeRotationFromEuler(N.backgroundRotation)).transpose(),R.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(ep),u.material.toneMapped=Ie.getTransfer(R.colorSpace)!==He,(d!==R||f!==R.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,d=R,f=R.version,p=i.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new ee(new os(2,2),new pi({name:"BackgroundMaterial",uniforms:ur(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:Fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,c.material.toneMapped=Ie.getTransfer(R.colorSpace)!==He,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(d!==R||f!==R.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=R,f=R.version,p=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function g(A,N){A.getRGB(Lc,mu(i)),e.buffers.color.setClear(Lc.r,Lc.g,Lc.b,N,r)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(A,N=1){a.set(A),l=N,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,g(a,l)},render:v,addToRenderList:w,dispose:x}}function kx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function l(J,tt,lt,H,at){let ut=!1,ot=f(J,H,lt,tt);r!==ot&&(r=ot,u(r.object)),ut=m(J,H,lt,at),ut&&v(J,H,lt,at),at!==null&&t.update(at,i.ELEMENT_ARRAY_BUFFER),(ut||a)&&(a=!1,R(J,tt,lt,H),at!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(at).buffer))}function c(){return i.createVertexArray()}function u(J){return i.bindVertexArray(J)}function d(J){return i.deleteVertexArray(J)}function f(J,tt,lt,H){let at=H.wireframe===!0,ut=n[tt.id];ut===void 0&&(ut={},n[tt.id]=ut);let ot=J.isInstancedMesh===!0?J.id:0,St=ut[ot];St===void 0&&(St={},ut[ot]=St);let ht=St[lt.id];ht===void 0&&(ht={},St[lt.id]=ht);let xt=ht[at];return xt===void 0&&(xt=p(c()),ht[at]=xt),xt}function p(J){let tt=[],lt=[],H=[];for(let at=0;at<e;at++)tt[at]=0,lt[at]=0,H[at]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:tt,enabledAttributes:lt,attributeDivisors:H,object:J,attributes:{},index:null}}function m(J,tt,lt,H){let at=r.attributes,ut=tt.attributes,ot=0,St=lt.getAttributes();for(let ht in St)if(St[ht].location>=0){let vt=at[ht],Qt=ut[ht];if(Qt===void 0&&(ht==="instanceMatrix"&&J.instanceMatrix&&(Qt=J.instanceMatrix),ht==="instanceColor"&&J.instanceColor&&(Qt=J.instanceColor)),vt===void 0||vt.attribute!==Qt||Qt&&vt.data!==Qt.data)return!0;ot++}return r.attributesNum!==ot||r.index!==H}function v(J,tt,lt,H){let at={},ut=tt.attributes,ot=0,St=lt.getAttributes();for(let ht in St)if(St[ht].location>=0){let vt=ut[ht];vt===void 0&&(ht==="instanceMatrix"&&J.instanceMatrix&&(vt=J.instanceMatrix),ht==="instanceColor"&&J.instanceColor&&(vt=J.instanceColor));let Qt={};Qt.attribute=vt,vt&&vt.data&&(Qt.data=vt.data),at[ht]=Qt,ot++}r.attributes=at,r.attributesNum=ot,r.index=H}function w(){let J=r.newAttributes;for(let tt=0,lt=J.length;tt<lt;tt++)J[tt]=0}function g(J){x(J,0)}function x(J,tt){let lt=r.newAttributes,H=r.enabledAttributes,at=r.attributeDivisors;lt[J]=1,H[J]===0&&(i.enableVertexAttribArray(J),H[J]=1),at[J]!==tt&&(i.vertexAttribDivisor(J,tt),at[J]=tt)}function A(){let J=r.newAttributes,tt=r.enabledAttributes;for(let lt=0,H=tt.length;lt<H;lt++)tt[lt]!==J[lt]&&(i.disableVertexAttribArray(lt),tt[lt]=0)}function N(J,tt,lt,H,at,ut,ot){ot===!0?i.vertexAttribIPointer(J,tt,lt,at,ut):i.vertexAttribPointer(J,tt,lt,H,at,ut)}function R(J,tt,lt,H){w();let at=H.attributes,ut=lt.getAttributes(),ot=tt.defaultAttributeValues;for(let St in ut){let ht=ut[St];if(ht.location>=0){let xt=at[St];if(xt===void 0&&(St==="instanceMatrix"&&J.instanceMatrix&&(xt=J.instanceMatrix),St==="instanceColor"&&J.instanceColor&&(xt=J.instanceColor)),xt!==void 0){let vt=xt.normalized,Qt=xt.itemSize,me=t.get(xt);if(me===void 0)continue;let pt=me.buffer,yt=me.type,Dt=me.bytesPerElement,se=yt===i.INT||yt===i.UNSIGNED_INT||xt.gpuType===Zl;if(xt.isInterleavedBufferAttribute){let kt=xt.data,te=kt.isInterleavedBuffer===!0?kt.stride:kt.itemSize,Me=xt.offset;if(kt.isInstancedInterleavedBuffer||kt.isInstancedBufferAttribute){for(let re=0;re<ht.locationSize;re++)x(ht.location+re,kt.meshPerAttribute);J.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=kt.meshPerAttribute*kt.count)}else for(let re=0;re<ht.locationSize;re++)g(ht.location+re);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let re=0;re<ht.locationSize;re++)N(ht.location+re,Qt/ht.locationSize,yt,vt,te*Dt,(Me+Qt/ht.locationSize*re)*Dt,se)}else{if(xt.isInstancedBufferAttribute){for(let kt=0;kt<ht.locationSize;kt++)x(ht.location+kt,xt.meshPerAttribute);J.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let kt=0;kt<ht.locationSize;kt++)g(ht.location+kt);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let kt=0;kt<ht.locationSize;kt++)N(ht.location+kt,Qt/ht.locationSize,yt,vt,Qt*Dt,Qt/ht.locationSize*kt*Dt,se)}}else if(ot!==void 0){let vt=ot[St];if(vt!==void 0)switch(vt.length){case 2:i.vertexAttrib2fv(ht.location,vt);break;case 3:i.vertexAttrib3fv(ht.location,vt);break;case 4:i.vertexAttrib4fv(ht.location,vt);break;default:i.vertexAttrib1fv(ht.location,vt)}}}}A()}function D(){$();for(let J in n){let tt=n[J];for(let lt in tt){let H=tt[lt];for(let at in H){let ut=H[at];for(let ot in ut)d(ut[ot].object),delete ut[ot];delete H[at]}}delete n[J]}}function I(J){if(n[J.id]===void 0)return;let tt=n[J.id];for(let lt in tt){let H=tt[lt];for(let at in H){let ut=H[at];for(let ot in ut)d(ut[ot].object),delete ut[ot];delete H[at]}}delete n[J.id]}function y(J){for(let tt in n){let lt=n[tt];for(let H in lt){let at=lt[H];if(at[J.id]===void 0)continue;let ut=at[J.id];for(let ot in ut)d(ut[ot].object),delete ut[ot];delete at[J.id]}}}function T(J){for(let tt in n){let lt=n[tt],H=J.isInstancedMesh===!0?J.id:0,at=lt[H];if(at!==void 0){for(let ut in at){let ot=at[ut];for(let St in ot)d(ot[St].object),delete ot[St];delete at[ut]}delete lt[H],Object.keys(lt).length===0&&delete n[tt]}}}function $(){X(),a=!0,r!==s&&(r=s,u(r.object))}function X(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:$,resetDefaultState:X,dispose:D,releaseStatesOfGeometry:I,releaseStatesOfObject:T,releaseStatesOfProgram:y,initAttributes:w,enableAttribute:g,disableUnusedAttributes:A}}function zx(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,d){d!==0&&(i.drawArraysInstanced(n,c,u,d),e.update(u,n,d))}function l(c,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let p=0;for(let m=0;m<d;m++)p+=u[m];e.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function Hx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Ti&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(y){let T=y===wi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Vn&&y!==mi&&!T&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",d=c(u);d!==u&&(oe("WebGLRenderer:",u,"not supported, using",d,"instead."),u=d);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),N=i.getParameter(i.MAX_VARYING_VECTORS),R=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=i.getParameter(i.MAX_SAMPLES),I=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:v,maxTextureSize:w,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:A,maxVaryings:N,maxFragmentUniforms:R,maxSamples:D,samples:I}}function Gx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new $n,l=new xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let m=f.length!==0||p||n!==0||s;return s=p,n=f.length,m},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=d(f,p,0)},this.setState=function(f,p,m){let v=f.clippingPlanes,w=f.clipIntersection,g=f.clipShadows,x=i.get(f);if(!s||v===null||v.length===0||r&&!g)r?d(null):u();else{let A=r?0:n,N=A*4,R=x.clippingState||null;c.value=R,R=d(v,p,N,m);for(let D=0;D!==N;++D)R[D]=e[D];x.clippingState=R,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=A}};function u(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(f,p,m,v){let w=f!==null?f.length:0,g=null;if(w!==0){if(g=c.value,v!==!0||g===null){let x=m+w*4,A=p.matrixWorldInverse;l.getNormalMatrix(A),(g===null||g.length<x)&&(g=new Float32Array(x));for(let N=0,R=m;N!==w;++N,R+=4)a.copy(f[N]).applyMatrix4(A,l),a.normal.toArray(g,R),g[R+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,g}}var go=class extends Qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Za(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bi(5,5,5),r=new pi({name:"CubemapFromEquirect",uniforms:ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:or});r.uniforms.tEquirect.value=e;let a=new ee(s,r),l=e.minFilter;return e.minFilter===cs&&(e.minFilter=Bn),new na(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Nf=256,Vx=3,Wx=20,np=256,ip=16,Xx=3,qx=new G,Yx=new _e,ha=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new na(1,10,null),this._boxMesh=new ee(new bi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=qx}=r,c=this._renderer;this._setSize(a);let u=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,p=c.autoClearColor,m=c.autoClearDepth,v=c.autoClearStencil,w=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,w===null&&(t.background=c.getClearColor(Yx));let g=new na(n,s,d);return g.position.copy(l),g.update(c,t),c.autoClear=f,c.autoClearColor=p,c.autoClearDepth=m,c.autoClearStencil=v,t.background=w,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(u,e)),this._applyPMREM(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Of(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Nf,uu(t))}_fromTexture(t,e){t.mapping===cr||t.mapping===aa?this._setSize(t.image.length===0?Nf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Df(t,!1,!1),n=Math.log2(t)-Vx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Df(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===cr||t.mapping===aa?(this._cubemapMaterial===null&&(this._cubemapMaterial=Of()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Uf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Zx(),this._integrationMaterial=Jx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ip);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-Xx)r.roughness.value=l,this._renderCube(t,a,this._integrationMaterial);else{let c=l>0?Math.log2(e)+.5*Math.log2(6/(np*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=$x());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Df(i,t,e){return new go(i,{minFilter:cs,generateMipmaps:t,type:wi,colorSpace:ka,depthBuffer:e})}function xo(i,t,e){return new pi({name:i,uniforms:t,vertexShader:Ee.cube_vert,fragmentShader:e,side:En,blending:or,depthTest:!1,depthWrite:!1})}function Zx(){return xo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${np}u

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
	`)}function Jx(){return xo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ip}},`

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
	`)}function $x(){return xo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Wx}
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
	`)}function Uf(){return xo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Of(){return xo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Kx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(p,m=!1){return p==null?null:m?a(p):r(p)}function r(p){if(p&&p.isTexture){let m=p.mapping;if(m===Xl||m===ql)if(t.has(p)){let v=t.get(p).texture;return l(v,p.mapping)}else{let v=p.image;if(v&&v.height>0){let w=new go(v.height);return w.fromEquirectangularTexture(i,p),t.set(p,w),p.addEventListener("dispose",u),l(w.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let m=p.mapping,v=m===Xl||m===ql,w=m===cr||m===aa;if(v||w){let g=e.get(p),x=g!==void 0?g.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==x)return n===null&&(n=new ha(i)),g=v?n.fromEquirectangular(p,g):n.fromCubemap(p,g),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),g.texture;if(g!==void 0)return g.texture;{let A=p.image;return v&&A&&A.height>0||w&&A&&c(A)?(n===null&&(n=new ha(i)),g=v?n.fromEquirectangular(p):n.fromCubemap(p),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),p.addEventListener("dispose",d),g.texture):null}}}return p}function l(p,m){return m===Xl?p.mapping=cr:m===ql&&(p.mapping=aa),p}function c(p){let m=0,v=6;for(let w=0;w<v;w++)p[w]!==void 0&&m++;return m===v}function u(p){let m=p.target;m.removeEventListener("dispose",u);let v=t.get(m);v!==void 0&&(t.delete(m),v.dispose())}function d(p){let m=p.target;m.removeEventListener("dispose",d);let v=e.get(m);v!==void 0&&(e.delete(m),v.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function jx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Na("WebGLRenderer: "+n+" extension not supported."),s}}}function Qx(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function l(v){c(v.target)}function c(v){v.index!==null&&t.remove(v.index);for(let g in v.attributes)t.remove(v.attributes[g]);v.removeEventListener("dispose",l),delete s[v.id],a.unregister(v);let w=r.get(v);w&&(t.remove(w),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,e.memory.geometries--}function u(v,w){return s[w.id]!==void 0||(w.addEventListener("dispose",l),s[w.id]=new WeakRef(w),a.register(w,w.id,w),e.memory.geometries++),w}function d(v){let w=v.attributes;for(let g in w)t.update(w[g],i.ARRAY_BUFFER)}function f(v){let w=v.index,g=v.attributes.position,x=0;if(g===void 0)return;let A=w!==null?w.array.length:g.array.length/3-1,N=g.count>=65535?Wa:Va,R=new N(Math.ceil(A/3)*6,1),D=R.array;if(w!==null){let y=w.array;x=w.version;for(let T=0,$=0;T<A;T+=3){let X=y[T+0],J=y[T+1],tt=y[T+2];D[$++]=X,D[$++]=J,D[$++]=J,D[$++]=tt,D[$++]=tt,D[$++]=X}}else{x=g.version;for(let y=0,T=0;y<A;y+=3){let $=y+0,X=y+1,J=y+2;D[T++]=$,D[T++]=X,D[T++]=X,D[T++]=J,D[T++]=J,D[T++]=$}}R.version=x;let I=r.get(v);I&&t.remove(I),r.set(v,R)}function p(v){let w=r.get(v);if(w){let g=v.index;g!==null&&w.version<g.version&&f(v)}else f(v);return r.get(v)}function m(){for(let v in s){let w=s[v].deref();w!==void 0&&c(w)}}return{get:u,update:d,getWireframeAttribute:p,dispose:m}}function t_(i,t,e){let n;function s(f){n=f}let r,a;function l(f){r=f.type,a=f.bytesPerElement}function c(f,p){i.drawElements(n,p,r,f*a),e.update(p,n,1)}function u(f,p,m){m!==0&&(i.drawElementsInstanced(n,p,r,f*a,m),e.update(p,n,m))}function d(f,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,m);let w=0;for(let g=0;g<m;g++)w+=p[g];e.update(w,n,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=u,this.renderMultiDraw=d}function e_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:fe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function n_(i,t,e){let n=new WeakMap,s=new je;function r(a,l,c){let u=a.morphTargetInfluences,d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=d!==void 0?d.length:0,p=n.get(l);if(p===void 0||p.count!==f){let $=function(){y.dispose(),n.delete(l),l.removeEventListener("dispose",$)};p!==void 0&&p.texture.dispose();let m=l.morphAttributes.position!==void 0,v=l.morphAttributes.normal!==void 0,w=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],x=l.morphAttributes.normal||[],A=l.morphAttributes.color||[],N=0;m===!0&&(N=1),v===!0&&(N=2),w===!0&&(N=3);let R=l.attributes.position.count*N,D=1;R>t.maxTextureSize&&(D=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);let I=new Float32Array(R*D*4*f),y=new Ga(I,R,D,f);y.type=mi,y.needsUpdate=!0;let T=N*4;for(let X=0;X<f;X++){let J=g[X],tt=x[X],lt=A[X],H=R*D*4*X;for(let at=0;at<J.count;at++){let ut=at*T;m===!0&&(s.fromBufferAttribute(J,at),I[H+ut+0]=s.x,I[H+ut+1]=s.y,I[H+ut+2]=s.z,I[H+ut+3]=0),v===!0&&(s.fromBufferAttribute(tt,at),I[H+ut+4]=s.x,I[H+ut+5]=s.y,I[H+ut+6]=s.z,I[H+ut+7]=0),w===!0&&(s.fromBufferAttribute(lt,at),I[H+ut+8]=s.x,I[H+ut+9]=s.y,I[H+ut+10]=s.z,I[H+ut+11]=lt.itemSize===4?s.w:1)}}p={count:f,texture:y,size:new qt(R,D)},n.set(l,p),l.addEventListener("dispose",$)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let w=0;w<u.length;w++)m+=u[w];let v=l.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",u)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function i_(i,t,e,n,s){let r=new WeakMap;function a(u){let d=s.render.frame,f=u.geometry,p=t.get(u,f);if(r.get(p)!==d&&(t.update(p),r.set(p,d)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),r.get(u)!==d&&(e.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,i.ARRAY_BUFFER),r.set(u,d))),u.isSkinnedMesh){let m=u.skeleton;r.get(m)!==d&&(m.update(),r.set(m,d))}return p}function l(){r=new WeakMap}function c(u){let d=u.target;d.removeEventListener("dispose",c),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:l}}var s_={[qh]:"LINEAR_TONE_MAPPING",[Yh]:"REINHARD_TONE_MAPPING",[Zh]:"CINEON_TONE_MAPPING",[ro]:"ACES_FILMIC_TONE_MAPPING",[$h]:"AGX_TONE_MAPPING",[Kh]:"NEUTRAL_TONE_MAPPING",[Jh]:"CUSTOM_TONE_MAPPING"};function r_(i,t,e,n,s,r){let a=new Qn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,u=null,d=new bn;d.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new We([0,2,0,0,2,0],2));let f=new Rl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new ee(d,f),m=new no(-1,1,1,-1,0,1),v=null,w=null,g=!1,x,A=null,N=[],R=!1;this.setSize=function(D,I){a.setSize(D,I),l!==null&&l.setSize(D,I),c!==null&&c.setSize(D,I);for(let y=0;y<N.length;y++){let T=N[y];T.setSize&&T.setSize(D,I)}},this.setEffects=function(D){N=D,R=N.length>0&&N[0].isRenderPass===!0;let I=a.width,y=a.height;N.length>0&&l===null&&(l=new Qn(I,y,{type:wi,depthBuffer:!1,stencilBuffer:!1}),c=new Qn(I,y,{type:wi,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&N.some($=>$.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&u===null&&(u=new as(I,y),r===!0&&(u.format=hs,u.type=hr)),a.dispose(),a.depthTexture=T?u:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let $=0;$<N.length;$++){let X=N[$];X.setSize&&X.setSize(I,y),T&&X.needsDepthTexture===!0&&X.setDepthTexture&&X.setDepthTexture(u)}},this.begin=function(D,I){if(g||D.toneMapping===Hi&&N.length===0)return!1;if(A=I,I!==null){let y=I.width,T=I.height;(a.width!==y||a.height!==T)&&this.setSize(y,T)}return R===!1&&D.setRenderTarget(a),x=D.toneMapping,D.toneMapping=Hi,!0},this.hasRenderPass=function(){return R},this.end=function(D,I){D.toneMapping=x,g=!0;let y=a,T=l;for(let $=0;$<N.length;$++){let X=N[$];X.enabled!==!1&&(X.render(D,T,y,I),X.needsSwap!==!1&&(y=T,T=T===l?c:l))}if(v!==D.outputColorSpace||w!==D.toneMapping){v=D.outputColorSpace,w=D.toneMapping,f.defines={},Ie.getTransfer(v)===He&&(f.defines.SRGB_TRANSFER="");let $=s_[w];$&&(f.defines[$]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=y.texture,D.setRenderTarget(A),D.render(p,m),A=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),f.dispose()}}var sp=new kn,rp=new as(1,1),ap=new Ja(1),op=new Ga,lp=new xl,cp=new Za,Ff=[],Bf=[],kf=new Float32Array(16),zf=new Float32Array(9),Hf=new Float32Array(4);function ua(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ff[s];if(r===void 0&&(r=new Float32Array(s),Ff[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function mn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function gn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Uc(i,t){let e=Bf[t];e===void 0&&(e=new Int32Array(t),Bf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function a_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function o_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2fv(this.addr,t),gn(e,t)}}function l_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(mn(e,t))return;i.uniform3fv(this.addr,t),gn(e,t)}}function c_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4fv(this.addr,t),gn(e,t)}}function h_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;Hf.set(n),i.uniformMatrix2fv(this.addr,!1,Hf),gn(e,n)}}function u_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;zf.set(n),i.uniformMatrix3fv(this.addr,!1,zf),gn(e,n)}}function d_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;kf.set(n),i.uniformMatrix4fv(this.addr,!1,kf),gn(e,n)}}function f_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function p_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2iv(this.addr,t),gn(e,t)}}function m_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;i.uniform3iv(this.addr,t),gn(e,t)}}function g_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4iv(this.addr,t),gn(e,t)}}function x_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function __(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2uiv(this.addr,t),gn(e,t)}}function y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;i.uniform3uiv(this.addr,t),gn(e,t)}}function v_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4uiv(this.addr,t),gn(e,t)}}function Oc(i){return i.version===0&&(i.compareFunction=ou,i.needsUpdate=!0),i}function M_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Oc(rp):r=sp,e.setTexture2D(t||r,s)}function S_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||lp,s)}function b_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Oc(ap):r=cp,e.setTextureCube(t||r,s)}function E_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||op,s)}function w_(i){switch(i){case 5126:return a_;case 35664:return o_;case 35665:return l_;case 35666:return c_;case 35674:return h_;case 35675:return u_;case 35676:return d_;case 5124:case 35670:return f_;case 35667:case 35671:return p_;case 35668:case 35672:return m_;case 35669:case 35673:return g_;case 5125:return x_;case 36294:return __;case 36295:return y_;case 36296:return v_;case 35678:case 36198:case 36298:case 36306:case 35682:return M_;case 35679:case 36299:case 36307:return S_;case 35680:case 36300:case 36308:case 36293:return b_;case 36289:case 36303:case 36311:case 36292:return E_}}function T_(i,t){i.uniform1fv(this.addr,t)}function A_(i,t){let e=ua(t,this.size,2);i.uniform2fv(this.addr,e)}function R_(i,t){let e=ua(t,this.size,3);i.uniform3fv(this.addr,e)}function C_(i,t){let e=ua(t,this.size,4);i.uniform4fv(this.addr,e)}function P_(i,t){let e=ua(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function I_(i,t){let e=ua(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function L_(i,t){let e=ua(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function N_(i,t){i.uniform1iv(this.addr,t)}function D_(i,t){i.uniform2iv(this.addr,t)}function U_(i,t){i.uniform3iv(this.addr,t)}function O_(i,t){i.uniform4iv(this.addr,t)}function F_(i,t){i.uniform1uiv(this.addr,t)}function B_(i,t){i.uniform2uiv(this.addr,t)}function k_(i,t){i.uniform3uiv(this.addr,t)}function z_(i,t){i.uniform4uiv(this.addr,t)}function H_(i,t,e){let n=this.cache,s=t.length,r=Uc(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Oc(rp):a=sp;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function G_(i,t,e){let n=this.cache,s=t.length,r=Uc(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||lp,r[a])}function V_(i,t,e){let n=this.cache,s=t.length,r=Uc(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Oc(ap):a=cp;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function W_(i,t,e){let n=this.cache,s=t.length,r=Uc(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||op,r[a])}function X_(i){switch(i){case 5126:return T_;case 35664:return A_;case 35665:return R_;case 35666:return C_;case 35674:return P_;case 35675:return I_;case 35676:return L_;case 5124:case 35670:return N_;case 35667:case 35671:return D_;case 35668:case 35672:return U_;case 35669:case 35673:return O_;case 5125:return F_;case 36294:return B_;case 36295:return k_;case 36296:return z_;case 35678:case 36198:case 36298:case 36306:case 35682:return H_;case 35679:case 36299:case 36307:return G_;case 35680:case 36300:case 36308:case 36293:return V_;case 36289:case 36303:case 36311:case 36292:return W_}}var Mu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=w_(e.type)}},Su=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=X_(e.type)}},bu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},yu=/(\w+)(\])?(\[|\.)?/g;function Gf(i,t){i.seq.push(t),i.map[t.id]=t}function q_(i,t,e){let n=i.name,s=n.length;for(yu.lastIndex=0;;){let r=yu.exec(n),a=yu.lastIndex,l=r[1],c=r[2]==="]",u=r[3];if(c&&(l=l|0),u===void 0||u==="["&&a+2===s){Gf(e,u===void 0?new Mu(l,i,t):new Su(l,i,t));break}else{let f=e.map[l];f===void 0&&(f=new bu(l),Gf(e,f)),e=f}}}var ca=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),c=t.getUniformLocation(e,l.name);q_(l,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],c=n[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Vf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Y_=37297,Z_=0;function J_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var Wf=new xe;function $_(i){Ie._getMatrix(Wf,Ie.workingColorSpace,i);let t=`mat3( ${Wf.elements.map(e=>e.toFixed(4))} )`;switch(Ie.getTransfer(i)){case za:return[t,"LinearTransferOETF"];case He:return[t,"sRGBTransferOETF"];default:return oe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Xf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+J_(i.getShaderSource(t),l)}else return r}function K_(i,t){let e=$_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var j_={[qh]:"Linear",[Yh]:"Reinhard",[Zh]:"Cineon",[ro]:"ACESFilmic",[$h]:"AgX",[Kh]:"Neutral",[Jh]:"Custom"};function Q_(i,t){let e=j_[t];return e===void 0?(oe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Nc=new G;function ty(){Ie.getLuminanceCoefficients(Nc);let i=Nc.x.toFixed(4),t=Nc.y.toFixed(4),e=Nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ey(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mo).join(`
`)}function ny(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function iy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function mo(i){return i!==""}function qf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Yf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var sy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eu(i){return i.replace(sy,ry)}function ry(i,t){let e=Ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Eu(e)}var ay=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zf(i){return i.replace(ay,oy)}function oy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var ly={[ar]:"SHADOWMAP_TYPE_PCF",[sa]:"SHADOWMAP_TYPE_VSM"};function cy(i){return ly[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var hy={[aa]:"ENVMAP_MODE_REFRACTION"};function uy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":hy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var dy={[Xh]:"ENVMAP_BLENDING_MULTIPLY",[uf]:"ENVMAP_BLENDING_MIX",[df]:"ENVMAP_BLENDING_ADD"};function fy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":dy[i.combine]||"ENVMAP_BLENDING_NONE"}function py(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,c=cy(e),u=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=uy(e),f=fy(e),p=ey(e),m=ny(r),v=s.createProgram(),w,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(w=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(mo).join(`
`),w.length>0&&(w+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(mo).join(`
`),g.length>0&&(g+=`
`)):(w=[Jf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mo).join(`
`),g=[Jf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hi?"#define TONE_MAPPING":"",e.toneMapping!==Hi?Ee.tonemapping_pars_fragment:"",e.toneMapping!==Hi?Q_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ee.colorspace_pars_fragment,K_("linearToOutputTexel",e.outputColorSpace),ty(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(mo).join(`
`)),a=Eu(a),a=qf(a,e),a=Yf(a,e),l=Eu(l),l=qf(l,e),l=Yf(l,e),a=Zf(a),l=Zf(l),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,w=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,g=["#define varying in",e.glslVersion===lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let A=x+w+a,N=x+g+l,R=Vf(s,s.VERTEX_SHADER,A),D=Vf(s,s.FRAGMENT_SHADER,N);s.attachShader(v,R),s.attachShader(v,D),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function I(X){if(i.debug.checkShaderErrors){let J=s.getProgramInfoLog(v)||"",tt=s.getShaderInfoLog(R)||"",lt=s.getShaderInfoLog(D)||"",H=J.trim(),at=tt.trim(),ut=lt.trim(),ot=!0,St=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(ot=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,R,D);else{let ht=Xf(s,R,"vertex"),xt=Xf(s,D,"fragment");fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+X.name+`
Material Type: `+X.type+`

Program Info Log: `+H+`
`+ht+`
`+xt)}else H!==""?oe("WebGLProgram: Program Info Log:",H):(at===""||ut==="")&&(St=!1);St&&(X.diagnostics={runnable:ot,programLog:H,vertexShader:{log:at,prefix:w},fragmentShader:{log:ut,prefix:g}})}s.deleteShader(R),s.deleteShader(D),y=new ca(s,v),T=iy(s,v)}let y;this.getUniforms=function(){return y===void 0&&I(this),y};let T;this.getAttributes=function(){return T===void 0&&I(this),T};let $=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return $===!1&&($=s.getProgramParameter(v,Y_)),$},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Z_++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=D,this}var my=0,wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Tu(t),e.set(t,n)),n}},Tu=class{constructor(t){this.id=my++,this.code=t,this.usedTimes=0}};function gy(i){return i===Bs||i===uo||i===fo}function xy(i,t,e,n,s,r){let a=new Jr,l=new wu,c=new Set,u=[],d=new Map,f=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return c.add(y),y===0?"uv":`uv${y}`}function v(y,T,$,X,J,tt){let lt=X.fog,H=J.geometry,at=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?X.environment:null,ut=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,ot=t.get(y.envMap||at,ut),St=p[y.type],ht=n.precision;y.precision!==null&&(ht=n.getMaxPrecision(y.precision),ht!==y.precision&&oe("WebGLProgram.getParameters:",y.precision,"not supported, using",ht,"instead."));let xt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,vt=xt!==void 0?xt.length:0,Qt=0;H.morphAttributes.position!==void 0&&(Qt=1),H.morphAttributes.normal!==void 0&&(Qt=2),H.morphAttributes.color!==void 0&&(Qt=3);let me,pt,yt,Dt;if(St){let At=Vi[St];me=At.vertexShader,pt=At.fragmentShader}else{me=y.vertexShader,pt=y.fragmentShader;let At=l.getVertexShaderStage(y),Le=l.getFragmentShaderStage(y);l.update(y,At,Le),yt=At.id,Dt=Le.id}let se=i.getRenderTarget(),kt=i.state.buffers.depth.getReversed(),te=J.isInstancedMesh===!0,Me=J.isBatchedMesh===!0,re=!!y.map,Se=!!y.matcap,zt=!!ot,jt=zt&&ot.isPMREMTexture===!0,$e=!!y.aoMap,en=!!y.lightMap,_n=!!y.bumpMap&&y.wireframe===!1,ke=!!y.normalMap,wn=!!y.displacementMap,Qe=!!y.emissiveMap,Un=!!y.metalnessMap,Wt=!!y.roughnessMap,On=y.anisotropy>0,k=y.clearcoat>0,we=y.diffuseRoughness>0,Ce=y.dispersion>0,Ue=y.retroreflectivity>0,Rt=y.iridescence>0,qe=y.sheen>0,ne=y.transmission>0,le=On&&!!y.anisotropyMap,P=k&&!!y.clearcoatMap,M=k&&!!y.clearcoatNormalMap,nt=k&&!!y.clearcoatRoughnessMap,bt=we&&!!y.diffuseRoughnessMap,gt=Rt&&!!y.iridescenceMap,It=Rt&&!!y.iridescenceThicknessMap,Ut=qe&&!!y.sheenColorMap,ft=qe&&!!y.sheenRoughnessMap,it=!!y.specularMap,dt=!!y.specularColorMap,L=!!y.specularIntensityMap,st=ne&&!!y.transmissionMap,ct=ne&&!!y.thicknessMap,Lt=!!y.gradientMap,wt=!!y.alphaMap,Pt=y.alphaTest>0,Tt=!!y.alphaHash,Vt=!!y.extensions,Mt=Hi;y.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Mt=i.toneMapping);let ie=jt?ot.isCompressedCubeTexture?ot.image[0].mipmaps:ot.mipmaps:null,he={shaderID:St,shaderType:y.type,shaderName:y.name,vertexShader:me,fragmentShader:pt,defines:y.defines,customVertexShaderID:yt,customFragmentShaderID:Dt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:ht,batching:Me,batchingColor:Me&&J._colorsTexture!==null,instancing:te,instancingColor:te&&J.instanceColor!==null,instancingMorph:te&&J.morphTexture!==null,outputColorSpace:se===null?i.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Ie.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:re,matcap:Se,envMap:zt,envMapMode:zt&&ot.mapping,envMapPMREM:jt,envMapMaxLod:jt?ie.length-1:null,envMapSize:jt?ie[0].width:null,aoMap:$e,lightMap:en,bumpMap:_n,normalMap:ke,displacementMap:wn,emissiveMap:Qe,normalMapObjectSpace:ke&&y.normalMapType===mf,normalMapTangentSpace:ke&&y.normalMapType===Ic,packedNormalMap:ke&&y.normalMapType===Ic&&gy(y.normalMap.format),metalnessMap:Un,roughnessMap:Wt,anisotropy:On,anisotropyMap:le,clearcoat:k,clearcoatMap:P,clearcoatNormalMap:M,clearcoatRoughnessMap:nt,diffuseRoughness:we,diffuseRoughnessMap:bt,dispersion:Ce,retroreflection:Ue,iridescence:Rt,iridescenceMap:gt,iridescenceThicknessMap:It,sheen:qe,sheenColorMap:Ut,sheenRoughnessMap:ft,specularMap:it,specularColorMap:dt,specularIntensityMap:L,transmission:ne,transmissionMap:st,thicknessMap:ct,gradientMap:Lt,opaque:y.transparent===!1&&y.blending===ra&&y.alphaToCoverage===!1,alphaMap:wt,alphaTest:Pt,alphaHash:Tt,combine:y.combine,mapUv:re&&m(y.map.channel),aoMapUv:$e&&m(y.aoMap.channel),lightMapUv:en&&m(y.lightMap.channel),bumpMapUv:_n&&m(y.bumpMap.channel),normalMapUv:ke&&m(y.normalMap.channel),displacementMapUv:wn&&m(y.displacementMap.channel),emissiveMapUv:Qe&&m(y.emissiveMap.channel),metalnessMapUv:Un&&m(y.metalnessMap.channel),roughnessMapUv:Wt&&m(y.roughnessMap.channel),anisotropyMapUv:le&&m(y.anisotropyMap.channel),clearcoatMapUv:P&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:M&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&m(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:bt&&m(y.diffuseRoughnessMap.channel),iridescenceMapUv:gt&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:It&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:ft&&m(y.sheenRoughnessMap.channel),specularMapUv:it&&m(y.specularMap.channel),specularColorMapUv:dt&&m(y.specularColorMap.channel),specularIntensityMapUv:L&&m(y.specularIntensityMap.channel),transmissionMapUv:st&&m(y.transmissionMap.channel),thicknessMapUv:ct&&m(y.thicknessMap.channel),alphaMapUv:wt&&m(y.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ke||On),vertexNormals:!!H.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!H.attributes.uv&&(re||wt),fog:!!lt,useFog:y.fog===!0,fogExp2:!!lt&&lt.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||H.attributes.normal===void 0&&ke===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:kt,skinning:J.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Qt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:tt.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&$.length>0,shadowMapType:i.shadowMap.type,toneMapping:Mt,decodeVideoTexture:re&&y.map.isVideoTexture===!0&&Ie.getTransfer(y.map.colorSpace)===He,decodeVideoTextureEmissive:Qe&&y.emissiveMap.isVideoTexture===!0&&Ie.getTransfer(y.emissiveMap.colorSpace)===He,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===zn,flipSided:y.side===En,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Vt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&y.extensions.multiDraw===!0||Me)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return he.vertexUv1s=c.has(1),he.vertexUv2s=c.has(2),he.vertexUv3s=c.has(3),c.clear(),he}function w(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let $ in y.defines)T.push($),T.push(y.defines[$]);return y.isRawShaderMaterial===!1&&(g(T,y),x(T,y),T.push(i.outputColorSpace)),T.push(y.customProgramCacheKey),T.join()}function g(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapPMREM),y.push(T.envMapMaxLod),y.push(T.envMapSize),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.diffuseRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.numSunLights),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numSunLightShadows),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbes),y.push(T.numLightProbeGrids),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function x(y,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function A(y){let T=p[y.type],$;if(T){let X=Vi[T];$=Pf.clone(X.uniforms)}else $=y.uniforms;return $}function N(y,T){let $=d.get(T);return $!==void 0?++$.usedTimes:($=new py(i,T,y,s),u.push($),d.set(T,$)),$}function R(y){if(--y.usedTimes===0){let T=u.indexOf(y);u[T]=u[u.length-1],u.pop(),d.delete(y.cacheKey),y.destroy()}}function D(y){l.remove(y)}function I(){l.dispose()}return{getParameters:v,getProgramCacheKey:w,getUniforms:A,acquireProgram:N,releaseProgram:R,releaseShaderCache:D,programs:u,dispose:I}}function _y(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,c){i.get(a)[l]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function yy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function $f(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Kf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(p){let m=0;return p.isInstancedMesh&&(m+=2),p.isSkinnedMesh&&(m+=1),m}function l(p,m,v,w,g,x){let A=i[t];return A===void 0?(A={id:p.id,object:p,geometry:m,material:v,materialVariant:a(p),groupOrder:w,renderOrder:p.renderOrder,z:g,group:x},i[t]=A):(A.id=p.id,A.object=p,A.geometry=m,A.material=v,A.materialVariant=a(p),A.groupOrder=w,A.renderOrder=p.renderOrder,A.z=g,A.group=x),t++,A}function c(p,m,v,w,g,x,A){A.reversedDepth===!0&&(g=-g);let N=l(p,m,v,w,g,x);v.transmission>0?n.push(N):v.transparent===!0?s.push(N):e.push(N)}function u(p,m,v,w,g,x){let A=l(p,m,v,w,g,x);v.transmission>0?n.unshift(A):v.transparent===!0?s.unshift(A):e.unshift(A)}function d(p,m){e.length>1&&e.sort(p||yy),n.length>1&&n.sort(m||$f),s.length>1&&s.sort(m||$f)}function f(){for(let p=t,m=i.length;p<m;p++){let v=i[p];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:u,finish:f,sort:d}}function vy(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Kf,i.set(n,[a])):s>=r.length?(a=new Kf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function My(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new _e};break;case"SpotLight":e={position:new G,direction:new G,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new _e,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":e={color:new _e,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function Sy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var by=0;function Ey(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function wy(i){let t=new My,e=Sy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new G);let s=new G,r=new Fe,a=new Fe;function l(u){let d=0,f=0,p=0;for(let tt=0;tt<9;tt++)n.probe[tt].set(0,0,0);let m=0,v=0,w=0,g=0,x=0,A=0,N=0,R=0,D=0,I=0,y=0,T=0,$=0,X=0;u.sort(Ey);for(let tt=0,lt=u.length;tt<lt;tt++){let H=u[tt],at=H.color,ut=H.intensity,ot=H.distance,St=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===Bs?St=H.shadow.map.texture:St=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)d+=at.r*ut,f+=at.g*ut,p+=at.b*ut;else if(H.isLightProbe){for(let ht=0;ht<9;ht++)n.probe[ht].addScaledVector(H.sh.coefficients[ht],ut);X++}else if(H.isSunLight){let ht=t.get(H);if(ht.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let xt=H.shadow,vt=e.get(H);vt.shadowIntensity=xt.intensity,vt.shadowBias=xt.bias,vt.shadowNormalBias=xt.normalBias,vt.shadowRadius=xt.radius,vt.shadowMapSize.copy(xt.mapSize).multiply(xt.getFrameExtents()),n.sunShadow[v]=vt,n.sunShadowMap[v]=St;let Qt=xt.getViewportCount();for(let me=0;me<Qt;me++)n.sunShadowMatrix[w+me]=xt.getMatrix(me),n.sunShadowCascade[w+me]=xt._cascadeData[me];w+=Qt,v++}n.sun[m]=ht,m++}else if(H.isDirectionalLight){let ht=t.get(H);if(ht.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let xt=H.shadow,vt=e.get(H);vt.shadowIntensity=xt.intensity,vt.shadowBias=xt.bias,vt.shadowNormalBias=xt.normalBias,vt.shadowRadius=xt.radius,vt.shadowMapSize=xt.mapSize,n.directionalShadow[g]=vt,n.directionalShadowMap[g]=St,n.directionalShadowMatrix[g]=H.shadow.matrix,D++}n.directional[g]=ht,g++}else if(H.isSpotLight){let ht=t.get(H);ht.position.setFromMatrixPosition(H.matrixWorld),ht.color.copy(at).multiplyScalar(ut),ht.distance=ot,ht.coneCos=Math.cos(H.angle),ht.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),ht.decay=H.decay,n.spot[A]=ht;let xt=H.shadow;if(H.map&&(n.spotLightMap[T]=H.map,T++,xt.updateMatrices(H),H.castShadow&&$++),n.spotLightMatrix[A]=xt.matrix,H.castShadow){let vt=e.get(H);vt.shadowIntensity=xt.intensity,vt.shadowBias=xt.bias,vt.shadowNormalBias=xt.normalBias,vt.shadowRadius=xt.radius,vt.shadowMapSize=xt.mapSize,n.spotShadow[A]=vt,n.spotShadowMap[A]=St,y++}A++}else if(H.isRectAreaLight){let ht=t.get(H);ht.color.copy(at).multiplyScalar(ut),ht.halfWidth.set(H.width*.5,0,0),ht.halfHeight.set(0,H.height*.5,0),n.rectArea[N]=ht,N++}else if(H.isPointLight){let ht=t.get(H);if(ht.color.copy(H.color).multiplyScalar(H.intensity),ht.distance=H.distance,ht.decay=H.decay,H.castShadow){let xt=H.shadow,vt=e.get(H);vt.shadowIntensity=xt.intensity,vt.shadowBias=xt.bias,vt.shadowNormalBias=xt.normalBias,vt.shadowRadius=xt.radius,vt.shadowMapSize=xt.mapSize,vt.shadowCameraNear=xt.camera.near,vt.shadowCameraFar=xt.camera.far,n.pointShadow[x]=vt,n.pointShadowMap[x]=St,n.pointShadowMatrix[x]=H.shadow.matrix,I++}n.point[x]=ht,x++}else if(H.isHemisphereLight){let ht=t.get(H);ht.skyColor.copy(H.color).multiplyScalar(ut),ht.groundColor.copy(H.groundColor).multiplyScalar(ut),n.hemi[R]=ht,R++}}N>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Gt.LTC_FLOAT_1,n.rectAreaLTC2=Gt.LTC_FLOAT_2):(n.rectAreaLTC1=Gt.LTC_HALF_1,n.rectAreaLTC2=Gt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=f,n.ambient[2]=p;let J=n.hash;(J.sunLength!==m||J.directionalLength!==g||J.pointLength!==x||J.spotLength!==A||J.rectAreaLength!==N||J.hemiLength!==R||J.numSunShadows!==v||J.numDirectionalShadows!==D||J.numPointShadows!==I||J.numSpotShadows!==y||J.numSpotMaps!==T||J.numLightProbes!==X)&&(n.sun.length=m,n.directional.length=g,n.spot.length=A,n.rectArea.length=N,n.point.length=x,n.hemi.length=R,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=w,n.sunShadowCascade.length=w,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.directionalShadowMatrix.length=D,n.pointShadow.length=I,n.pointShadowMap.length=I,n.pointShadowMatrix.length=I,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+T-$,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=$,n.numLightProbes=X,J.sunLength=m,J.directionalLength=g,J.pointLength=x,J.spotLength=A,J.rectAreaLength=N,J.hemiLength=R,J.numSunShadows=v,J.numDirectionalShadows=D,J.numPointShadows=I,J.numSpotShadows=y,J.numSpotMaps=T,J.numLightProbes=X,n.version=by++)}function c(u,d){let f=0,p=0,m=0,v=0,w=0,g=0,x=d.matrixWorldInverse;for(let A=0,N=u.length;A<N;A++){let R=u[A];if(R.isSunLight){let D=n.sun[f];D.direction.setFromMatrixPosition(R.matrixWorld),D.direction.transformDirection(x),f++}else if(R.isDirectionalLight){let D=n.directional[p];D.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(x),p++}else if(R.isSpotLight){let D=n.spot[v];D.position.setFromMatrixPosition(R.matrixWorld),D.position.applyMatrix4(x),D.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(x),v++}else if(R.isRectAreaLight){let D=n.rectArea[w];D.position.setFromMatrixPosition(R.matrixWorld),D.position.applyMatrix4(x),a.identity(),r.copy(R.matrixWorld),r.premultiply(x),a.extractRotation(r),D.halfWidth.set(R.width*.5,0,0),D.halfHeight.set(0,R.height*.5,0),D.halfWidth.applyMatrix4(a),D.halfHeight.applyMatrix4(a),w++}else if(R.isPointLight){let D=n.point[m];D.position.setFromMatrixPosition(R.matrixWorld),D.position.applyMatrix4(x),m++}else if(R.isHemisphereLight){let D=n.hemi[g];D.direction.setFromMatrixPosition(R.matrixWorld),D.direction.transformDirection(x),g++}}}return{setup:l,setupView:c,state:n}}function jf(i){let t=new wy(i),e=[],n=[],s=[];function r(f){d.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function l(f){n.push(f)}function c(){t.setup(e),s.sort((f,p)=>f.priority-p.priority||f.id-p.id)}function u(f){t.setupView(e,f)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:l}}function Ty(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new jf(i),t.set(s,[l])):r>=a.length?(l=new jf(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ay=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ry=`uniform sampler2D shadow_pass;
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
}`,Cy=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Py=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Qf=new Fe,po=new G,vu=new G;function Iy(i,t,e){let n=new Is,s=new qt,r=new qt,a=new je,l=new Cl,c=new Pl,u={},d=e.maxTextureSize,f={[Fs]:En,[En]:Fs,[zn]:zn},p=new pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:Ay,fragmentShader:Ry}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let v=new bn;v.setAttribute("position",new Mi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new ee(v,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ar;let x=this.type;this.render=function(I,y,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||I.length===0)return;this.type===Wl&&(oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ar);let $=i.getRenderTarget(),X=i.getActiveCubeFace(),J=i.getActiveMipmapLevel(),tt=i.state;tt.setBlending(or),tt.buffers.depth.getReversed()===!0?tt.buffers.color.setClear(0,0,0,0):tt.buffers.color.setClear(1,1,1,1),tt.buffers.depth.setTest(!0),tt.setScissorTest(!1);let lt=x!==this.type;lt&&y.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(at=>at.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,at=I.length;H<at;H++){let ut=I[H],ot=ut.shadow;if(ot===void 0){oe("WebGLShadowMap:",ut,"has no shadow.");continue}if(ot.autoUpdate===!1&&ot.needsUpdate===!1)continue;s.copy(ot.mapSize);let St=ot.getFrameExtents();s.multiply(St),r.copy(ot.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/St.x),s.x=r.x*St.x,ot.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/St.y),s.y=r.y*St.y,ot.mapSize.y=r.y));let ht=i.state.buffers.depth.getReversed();if(ot.camera._reversedDepth=ht,ot.map===null||lt===!0){if(ot.map!==null&&(ot.map.depthTexture!==null&&(ot.map.depthTexture.dispose(),ot.map.depthTexture=null),ot.map.dispose()),this.type===sa){if(ut.isPointLight){oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}ot.map=new Qn(s.x,s.y,{format:Bs,type:wi,minFilter:Bn,magFilter:Bn,generateMipmaps:!1}),ot.map.texture.name=ut.name+".shadowMap",ot.map.depthTexture=new as(s.x,s.y,mi),ot.map.depthTexture.name=ut.name+".shadowMapDepth",ot.map.depthTexture.format=ns,ot.map.depthTexture.compareFunction=null,ot.map.depthTexture.minFilter=hn,ot.map.depthTexture.magFilter=hn}else ut.isPointLight?(ot.map=new go(s.x),ot.map.depthTexture=new Ja(s.x,Ei)):(ot.map=new Qn(s.x,s.y),ot.map.depthTexture=new as(s.x,s.y,Ei)),ot.map.depthTexture.name=ut.name+".shadowMap",ot.map.depthTexture.format=ns,this.type===ar?(ot.map.depthTexture.compareFunction=ht?au:ru,ot.map.depthTexture.minFilter=Bn,ot.map.depthTexture.magFilter=Bn):(ot.map.depthTexture.compareFunction=null,ot.map.depthTexture.minFilter=hn,ot.map.depthTexture.magFilter=hn);ot.camera.updateProjectionMatrix()}ot.map.isWebGLCubeRenderTarget!==!0&&(ot.map.width!==s.x||ot.map.height!==s.y)&&ot.map.setSize(s.x,s.y);let xt=ot.map.isWebGLCubeRenderTarget?6:ot.getViewportCount();ut.isPointLight!==!0&&ot.updateMatrices(ut,T);let vt=ot.camera.layers.mask&4294967294?ot.camera.layers:T.layers;for(let Qt=0;Qt<xt;Qt++){let me=ot.getCamera(Qt);if(ut.isPointLight){let pt=ot.camera,yt=ot.matrix,Dt=ut.distance||pt.far;Dt!==pt.far&&(pt.far=Dt,pt.updateProjectionMatrix()),po.setFromMatrixPosition(ut.matrixWorld),pt.position.copy(po),vu.copy(pt.position),vu.add(Cy[Qt]),pt.up.copy(Py[Qt]),pt.lookAt(vu),pt.updateMatrixWorld(),yt.makeTranslation(-po.x,-po.y,-po.z),Qf.multiplyMatrices(pt.projectionMatrix,pt.matrixWorldInverse),ot._frustum.setFromProjectionMatrix(Qf,pt.coordinateSystem,pt.reversedDepth)}if(ot.map.isWebGLCubeRenderTarget)i.setRenderTarget(ot.map,Qt),i.clear();else{Qt===0&&(i.setRenderTarget(ot.map),i.clear());let pt=ot.getViewport(Qt);a.set(r.x*pt.x,r.y*pt.y,r.x*pt.z,r.y*pt.w),tt.viewport(a)}n=ot.getFrustum(Qt),R(y,T,me,ut,vt,this.type)}ot.isPointLightShadow!==!0&&this.type===sa&&A(ot,T),ot.needsUpdate=!1}x=this.type,g.needsUpdate=!1,i.setRenderTarget($,X,J)};function A(I,y){let T=t.update(w);p.defines.VSM_SAMPLES!==I.blurSamples&&(p.defines.VSM_SAMPLES=I.blurSamples,m.defines.VSM_SAMPLES=I.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),I.mapPass===null?I.mapPass=new Qn(s.x,s.y,{format:Bs,type:wi}):(I.mapPass.width!==I.map.width||I.mapPass.height!==I.map.height)&&I.mapPass.setSize(I.map.width,I.map.height),p.uniforms.shadow_pass.value=I.map.depthTexture,p.uniforms.resolution.value.set(I.map.width,I.map.height),p.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(y,null,T,p,w,null),m.uniforms.shadow_pass.value=I.mapPass.texture,m.uniforms.resolution.value.set(I.map.width,I.map.height),m.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(y,null,T,m,w,null)}function N(I,y,T,$){let X=null,J=T.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(J!==void 0)X=J;else if(X=T.isPointLight===!0?c:l,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let tt=X.uuid,lt=y.uuid,H=u[tt];H===void 0&&(H={},u[tt]=H);let at=H[lt];at===void 0&&(at=X.clone(),H[lt]=at,y.addEventListener("dispose",D)),X=at}if(X.visible=y.visible,X.wireframe=y.wireframe,$===sa?X.side=y.shadowSide!==null?y.shadowSide:y.side:X.side=y.shadowSide!==null?y.shadowSide:f[y.side],X.alphaMap=y.alphaMap,X.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,X.map=y.map,X.clipShadows=y.clipShadows,X.clippingPlanes=y.clippingPlanes,X.clipIntersection=y.clipIntersection,X.displacementMap=y.displacementMap,X.displacementScale=y.displacementScale,X.displacementBias=y.displacementBias,X.wireframeLinewidth=y.wireframeLinewidth,X.linewidth=y.linewidth,T.isPointLight===!0&&X.isMeshDistanceMaterial===!0){let tt=i.properties.get(X);tt.light=T}return X}function R(I,y,T,$,X,J){if(I.visible===!1)return;if(I.layers.test(X)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&J===sa)&&(!I.frustumCulled||I.intersectsFrustum(n))){I.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,I.matrixWorld);let H=t.update(I),at=I.material;if(Array.isArray(at)){let ut=H.groups;for(let ot=0,St=ut.length;ot<St;ot++){let ht=ut[ot],xt=at[ht.materialIndex];if(xt&&xt.visible){let vt=N(I,xt,$,J);I.onBeforeShadow(i,I,y,T,H,vt,ht),i.renderBufferDirect(T,null,H,vt,I,ht),I.onAfterShadow(i,I,y,T,H,vt,ht)}}}else if(at.visible){let ut=N(I,at,$,J);I.onBeforeShadow(i,I,y,T,H,ut,null),i.renderBufferDirect(T,null,H,ut,I,null),I.onAfterShadow(i,I,y,T,H,ut,null)}}let lt=I.children;for(let H=0,at=lt.length;H<at;H++)R(lt[H],y,T,$,X,J)}function D(I){I.target.removeEventListener("dispose",D);for(let T in u){let $=u[T],X=I.target.uuid;X in $&&($[X].dispose(),delete $[X])}}}function Ly(i,t){function e(){let L=!1,st=new je,ct=null,Lt=new je(0,0,0,0);return{setMask:function(wt){ct!==wt&&!L&&(i.colorMask(wt,wt,wt,wt),ct=wt)},setLocked:function(wt){L=wt},setClear:function(wt,Pt,Tt,Vt,Mt){Mt===!0&&(wt*=Vt,Pt*=Vt,Tt*=Vt),st.set(wt,Pt,Tt,Vt),Lt.equals(st)===!1&&(i.clearColor(wt,Pt,Tt,Vt),Lt.copy(st))},reset:function(){L=!1,ct=null,Lt.set(-1,0,0,0)}}}function n(){let L=!1,st=!1,ct=null,Lt=null,wt=null;return{setReversed:function(Pt){if(st!==Pt){let Tt=t.get("EXT_clip_control");Pt?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT),st=Pt;let Vt=wt;wt=null,this.setClear(Vt)}},getReversed:function(){return st},setTest:function(Pt){Pt?kt(i.DEPTH_TEST):te(i.DEPTH_TEST)},setMask:function(Pt){ct!==Pt&&!L&&(i.depthMask(Pt),ct=Pt)},setFunc:function(Pt){if(st&&(Pt=Tf[Pt]),Lt!==Pt){switch(Pt){case rl:i.depthFunc(i.NEVER);break;case al:i.depthFunc(i.ALWAYS);break;case ol:i.depthFunc(i.LESS);break;case Wr:i.depthFunc(i.LEQUAL);break;case ll:i.depthFunc(i.EQUAL);break;case cl:i.depthFunc(i.GEQUAL);break;case hl:i.depthFunc(i.GREATER);break;case ul:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Lt=Pt}},setLocked:function(Pt){L=Pt},setClear:function(Pt){wt!==Pt&&(wt=Pt,st&&(Pt=1-Pt),i.clearDepth(Pt))},reset:function(){L=!1,ct=null,Lt=null,wt=null,st=!1}}}function s(){let L=!1,st=null,ct=null,Lt=null,wt=null,Pt=null,Tt=null,Vt=null,Mt=null;return{setTest:function(ie){L||(ie?kt(i.STENCIL_TEST):te(i.STENCIL_TEST))},setMask:function(ie){st!==ie&&!L&&(i.stencilMask(ie),st=ie)},setFunc:function(ie,he,At){(ct!==ie||Lt!==he||wt!==At)&&(i.stencilFunc(ie,he,At),ct=ie,Lt=he,wt=At)},setOp:function(ie,he,At){(Pt!==ie||Tt!==he||Vt!==At)&&(i.stencilOp(ie,he,At),Pt=ie,Tt=he,Vt=At)},setLocked:function(ie){L=ie},setClear:function(ie){Mt!==ie&&(i.clearStencil(ie),Mt=ie)},reset:function(){L=!1,st=null,ct=null,Lt=null,wt=null,Pt=null,Tt=null,Vt=null,Mt=null}}}let r=new e,a=new n,l=new s,c={},u=new WeakMap,d={},f={},p={},m=new WeakMap,v=[],w=null,g=!1,x=null,A=null,N=null,R=null,D=null,I=null,y=null,T=new _e(0,0,0),$=0,X=!1,J=null,tt=null,lt=null,H=null,at=null,ut=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ot=!1,St=0,ht=i.getParameter(i.VERSION);ht.indexOf("WebGL")!==-1?(St=parseFloat(/^WebGL (\d)/.exec(ht)[1]),ot=St>=1):ht.indexOf("OpenGL ES")!==-1&&(St=parseFloat(/^OpenGL ES (\d)/.exec(ht)[1]),ot=St>=2);let xt=null,vt={},Qt=i.getParameter(i.SCISSOR_BOX),me=i.getParameter(i.VIEWPORT),pt=new je().fromArray(Qt),yt=new je().fromArray(me);function Dt(L,st,ct,Lt){let wt=new Uint8Array(4),Pt=i.createTexture();i.bindTexture(L,Pt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Tt=0;Tt<ct;Tt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,Lt,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(st+Tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return Pt}let se={};se[i.TEXTURE_2D]=Dt(i.TEXTURE_2D,i.TEXTURE_2D,1),se[i.TEXTURE_CUBE_MAP]=Dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[i.TEXTURE_2D_ARRAY]=Dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),se[i.TEXTURE_3D]=Dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),kt(i.DEPTH_TEST),a.setFunc(Wr),_n(!1),ke(kh),kt(i.CULL_FACE),$e(or);function kt(L){d[L]!==!0&&(i.enable(L),d[L]=!0)}function te(L){d[L]!==!1&&(i.disable(L),d[L]=!1)}function Me(L,st){return p[L]!==st?(i.bindFramebuffer(L,st),p[L]=st,L===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=st),L===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=st),!0):!1}function re(L,st){let ct=v,Lt=!1;if(L){ct=m.get(st),ct===void 0&&(ct=[],m.set(st,ct));let wt=L.textures;if(ct.length!==wt.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let Pt=0,Tt=wt.length;Pt<Tt;Pt++)ct[Pt]=i.COLOR_ATTACHMENT0+Pt;ct.length=wt.length,Lt=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,Lt=!0);Lt&&i.drawBuffers(ct)}function Se(L){return w!==L?(i.useProgram(L),w=L,!0):!1}let zt={[lr]:i.FUNC_ADD,[Yd]:i.FUNC_SUBTRACT,[Zd]:i.FUNC_REVERSE_SUBTRACT};zt[Jd]=i.MIN,zt[$d]=i.MAX;let jt={[Kd]:i.ZERO,[jd]:i.ONE,[Qd]:i.SRC_COLOR,[Vh]:i.SRC_ALPHA,[af]:i.SRC_ALPHA_SATURATE,[sf]:i.DST_COLOR,[ef]:i.DST_ALPHA,[tf]:i.ONE_MINUS_SRC_COLOR,[Wh]:i.ONE_MINUS_SRC_ALPHA,[rf]:i.ONE_MINUS_DST_COLOR,[nf]:i.ONE_MINUS_DST_ALPHA,[of]:i.CONSTANT_COLOR,[lf]:i.ONE_MINUS_CONSTANT_COLOR,[cf]:i.CONSTANT_ALPHA,[hf]:i.ONE_MINUS_CONSTANT_ALPHA};function $e(L,st,ct,Lt,wt,Pt,Tt,Vt,Mt,ie){if(L===or){g===!0&&(te(i.BLEND),g=!1);return}if(g===!1&&(kt(i.BLEND),g=!0),L!==qd){if(L!==x||ie!==X){if((A!==lr||D!==lr)&&(i.blendEquation(i.FUNC_ADD),A=lr,D=lr),ie)switch(L){case ra:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zh:i.blendFunc(i.ONE,i.ONE);break;case Hh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:fe("WebGLState: Invalid blending: ",L);break}else switch(L){case ra:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Hh:fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gh:fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:fe("WebGLState: Invalid blending: ",L);break}N=null,R=null,I=null,y=null,T.set(0,0,0),$=0,x=L,X=ie}return}wt=wt||st,Pt=Pt||ct,Tt=Tt||Lt,(st!==A||wt!==D)&&(i.blendEquationSeparate(zt[st],zt[wt]),A=st,D=wt),(ct!==N||Lt!==R||Pt!==I||Tt!==y)&&(i.blendFuncSeparate(jt[ct],jt[Lt],jt[Pt],jt[Tt]),N=ct,R=Lt,I=Pt,y=Tt),(Vt.equals(T)===!1||Mt!==$)&&(i.blendColor(Vt.r,Vt.g,Vt.b,Mt),T.copy(Vt),$=Mt),x=L,X=!1}function en(L,st){L.side===zn?te(i.CULL_FACE):kt(i.CULL_FACE);let ct=L.side===En;st&&(ct=!ct),_n(ct),L.blending===ra&&L.transparent===!1?$e(or):$e(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let Lt=L.stencilWrite;l.setTest(Lt),Lt&&(l.setMask(L.stencilWriteMask),l.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),l.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Qe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?kt(i.SAMPLE_ALPHA_TO_COVERAGE):te(i.SAMPLE_ALPHA_TO_COVERAGE)}function _n(L){J!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),J=L)}function ke(L){L!==Wd?(kt(i.CULL_FACE),L!==tt&&(L===kh?i.cullFace(i.BACK):L===Xd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):te(i.CULL_FACE),tt=L}function wn(L){L!==lt&&(ot&&i.lineWidth(L),lt=L)}function Qe(L,st,ct){L?(kt(i.POLYGON_OFFSET_FILL),(H!==st||at!==ct)&&(H=st,at=ct,a.getReversed()&&(st=-st,ct=-ct),i.polygonOffset(st,ct))):te(i.POLYGON_OFFSET_FILL)}function Un(L){L?kt(i.SCISSOR_TEST):te(i.SCISSOR_TEST)}function Wt(L){L===void 0&&(L=i.TEXTURE0+ut-1),xt!==L&&(i.activeTexture(L),xt=L)}function On(L,st,ct){ct===void 0&&(xt===null?ct=i.TEXTURE0+ut-1:ct=xt);let Lt=vt[ct];Lt===void 0&&(Lt={type:void 0,texture:void 0},vt[ct]=Lt),(Lt.type!==L||Lt.texture!==st)&&(xt!==ct&&(i.activeTexture(ct),xt=ct),i.bindTexture(L,st||se[L]),Lt.type=L,Lt.texture=st)}function k(){let L=vt[xt];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function we(){try{i.compressedTexImage2D(...arguments)}catch(L){fe("WebGLState:",L)}}function Ce(){try{i.compressedTexImage3D(...arguments)}catch(L){fe("WebGLState:",L)}}function Ue(){try{i.texSubImage2D(...arguments)}catch(L){fe("WebGLState:",L)}}function Rt(){try{i.texSubImage3D(...arguments)}catch(L){fe("WebGLState:",L)}}function qe(){try{i.compressedTexSubImage2D(...arguments)}catch(L){fe("WebGLState:",L)}}function ne(){try{i.compressedTexSubImage3D(...arguments)}catch(L){fe("WebGLState:",L)}}function le(){try{i.texStorage2D(...arguments)}catch(L){fe("WebGLState:",L)}}function P(){try{i.texStorage3D(...arguments)}catch(L){fe("WebGLState:",L)}}function M(){try{i.texImage2D(...arguments)}catch(L){fe("WebGLState:",L)}}function nt(){try{i.texImage3D(...arguments)}catch(L){fe("WebGLState:",L)}}function bt(L){return f[L]!==void 0?f[L]:i.getParameter(L)}function gt(L,st){f[L]!==st&&(i.pixelStorei(L,st),f[L]=st)}function It(L){pt.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),pt.copy(L))}function Ut(L){yt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),yt.copy(L))}function ft(L,st){let ct=u.get(st);ct===void 0&&(ct=new WeakMap,u.set(st,ct));let Lt=ct.get(L);Lt===void 0&&(Lt=i.getUniformBlockIndex(st,L.name),i.uniformBlockBinding(st,Lt,Lt),ct.set(L,Lt))}function it(L,st,ct){let wt=u.get(st).get(L);c[wt]!==ct&&(i.bindBufferBase(i.UNIFORM_BUFFER,wt,ct),c[wt]=ct)}function dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},f={},xt=null,vt={},p={},c={},m=new WeakMap,v=[],w=null,g=!1,x=null,A=null,N=null,R=null,D=null,I=null,y=null,T=new _e(0,0,0),$=0,X=!1,J=null,tt=null,lt=null,H=null,at=null,pt.set(0,0,i.canvas.width,i.canvas.height),yt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:kt,disable:te,bindFramebuffer:Me,drawBuffers:re,useProgram:Se,setBlending:$e,setMaterial:en,setFlipSided:_n,setCullFace:ke,setLineWidth:wn,setPolygonOffset:Qe,setScissorTest:Un,activeTexture:Wt,bindTexture:On,unbindTexture:k,compressedTexImage2D:we,compressedTexImage3D:Ce,texImage2D:M,texImage3D:nt,pixelStorei:gt,getParameter:bt,updateUBOMapping:ft,uniformBlockBinding:it,texStorage2D:le,texStorage3D:P,texSubImage2D:Ue,texSubImage3D:Rt,compressedTexSubImage2D:qe,compressedTexSubImage3D:ne,scissor:It,viewport:Ut,reset:dt}}function Ny(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new qt,d=new WeakMap,f=new Set,p,m=new WeakMap,v=new Set,w=new FinalizationRegistry(P=>v.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,M){return g?new OffscreenCanvas(P,M):Ha("canvas")}function A(P,M,nt){let bt=1,gt=le(P);if((gt.width>nt||gt.height>nt)&&(bt=nt/Math.max(gt.width,gt.height)),bt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let It=Math.floor(bt*gt.width),Ut=Math.floor(bt*gt.height);p===void 0&&(p=x(It,Ut));let ft=M?x(It,Ut):p;return ft.width=It,ft.height=Ut,ft.getContext("2d").drawImage(P,0,0,It,Ut),oe("WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+It+"x"+Ut+")."),ft}else return"data"in P&&oe("WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),P;return P}function N(P){return P.generateMipmaps}function R(P){i.generateMipmap(P)}function D(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function I(P,M,nt,bt,gt,It=!1){if(P!==null){if(i[P]!==void 0)return i[P];oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ut;bt&&(Ut=t.get("EXT_texture_norm16"),Ut||oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ft=M;if(M===i.RED&&(nt===i.FLOAT&&(ft=i.R32F),nt===i.HALF_FLOAT&&(ft=i.R16F),nt===i.UNSIGNED_BYTE&&(ft=i.R8),nt===i.UNSIGNED_SHORT&&Ut&&(ft=Ut.R16_EXT),nt===i.SHORT&&Ut&&(ft=Ut.R16_SNORM_EXT)),M===i.RED_INTEGER&&(nt===i.UNSIGNED_BYTE&&(ft=i.R8UI),nt===i.UNSIGNED_SHORT&&(ft=i.R16UI),nt===i.UNSIGNED_INT&&(ft=i.R32UI),nt===i.BYTE&&(ft=i.R8I),nt===i.SHORT&&(ft=i.R16I),nt===i.INT&&(ft=i.R32I)),M===i.RG&&(nt===i.FLOAT&&(ft=i.RG32F),nt===i.HALF_FLOAT&&(ft=i.RG16F),nt===i.UNSIGNED_BYTE&&(ft=i.RG8),nt===i.UNSIGNED_SHORT&&Ut&&(ft=Ut.RG16_EXT),nt===i.SHORT&&Ut&&(ft=Ut.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(nt===i.UNSIGNED_BYTE&&(ft=i.RG8UI),nt===i.UNSIGNED_SHORT&&(ft=i.RG16UI),nt===i.UNSIGNED_INT&&(ft=i.RG32UI),nt===i.BYTE&&(ft=i.RG8I),nt===i.SHORT&&(ft=i.RG16I),nt===i.INT&&(ft=i.RG32I)),M===i.RGB_INTEGER&&(nt===i.UNSIGNED_BYTE&&(ft=i.RGB8UI),nt===i.UNSIGNED_SHORT&&(ft=i.RGB16UI),nt===i.UNSIGNED_INT&&(ft=i.RGB32UI),nt===i.BYTE&&(ft=i.RGB8I),nt===i.SHORT&&(ft=i.RGB16I),nt===i.INT&&(ft=i.RGB32I)),M===i.RGBA_INTEGER&&(nt===i.UNSIGNED_BYTE&&(ft=i.RGBA8UI),nt===i.UNSIGNED_SHORT&&(ft=i.RGBA16UI),nt===i.UNSIGNED_INT&&(ft=i.RGBA32UI),nt===i.BYTE&&(ft=i.RGBA8I),nt===i.SHORT&&(ft=i.RGBA16I),nt===i.INT&&(ft=i.RGBA32I)),M===i.RGB&&(nt===i.UNSIGNED_SHORT&&Ut&&(ft=Ut.RGB16_EXT),nt===i.SHORT&&Ut&&(ft=Ut.RGB16_SNORM_EXT),nt===i.UNSIGNED_INT_5_9_9_9_REV&&(ft=i.RGB9_E5),nt===i.UNSIGNED_INT_10F_11F_11F_REV&&(ft=i.R11F_G11F_B10F)),M===i.RGBA){let it=It?za:Ie.getTransfer(gt);nt===i.FLOAT&&(ft=i.RGBA32F),nt===i.HALF_FLOAT&&(ft=i.RGBA16F),nt===i.UNSIGNED_BYTE&&(ft=it===He?i.SRGB8_ALPHA8:i.RGBA8),nt===i.UNSIGNED_SHORT&&Ut&&(ft=Ut.RGBA16_EXT),nt===i.SHORT&&Ut&&(ft=Ut.RGBA16_SNORM_EXT),nt===i.UNSIGNED_SHORT_4_4_4_4&&(ft=i.RGBA4),nt===i.UNSIGNED_SHORT_5_5_5_1&&(ft=i.RGB5_A1)}return(ft===i.R16F||ft===i.R32F||ft===i.RG16F||ft===i.RG32F||ft===i.RGBA16F||ft===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function y(P,M){let nt;return P?M===null||M===Ei||M===hr?nt=i.DEPTH24_STENCIL8:M===mi?nt=i.DEPTH32F_STENCIL8:M===oa&&(nt=i.DEPTH24_STENCIL8,oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ei||M===hr?nt=i.DEPTH_COMPONENT24:M===mi?nt=i.DEPTH_COMPONENT32F:M===oa&&(nt=i.DEPTH_COMPONENT16),nt}function T(P,M){return N(P)===!0||P.isFramebufferTexture&&P.minFilter!==hn&&P.minFilter!==Bn?Math.log2(Math.max(M.width,M.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?M.mipmaps.length:1}function $(P){let M=new WeakRef(P);n.get(P).__ref=M,v.add(M),w.register(P,M,M)}function X(P){let M=n.get(P).__ref;M!==void 0&&(v.delete(M),w.unregister(M))}function J(P){lt(P.target)}function tt(P){H(P.target)}function lt(P){P.removeEventListener("dispose",J),X(P),ut(P),P.isVideoTexture&&d.delete(P),P.isHTMLTexture&&f.delete(P)}function H(P){P.removeEventListener("dispose",tt),X(P),St(P)}function at(){for(let P of v){let M=P.deref();M!==void 0&&(M.isRenderTarget===!0?H(M):lt(M))}v.clear(),f.clear()}function ut(P){let M=n.get(P);if(M.__webglInit===void 0)return;let nt=P.source,bt=m.get(nt);if(bt){let gt=bt[M.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&ot(P),Object.keys(bt).length===0&&m.delete(nt)}n.remove(P)}function ot(P){let M=n.get(P);i.deleteTexture(M.__webglTexture);let nt=P.source,bt=m.get(nt);delete bt[M.__cacheKey],a.memory.textures--}function St(P){let M=n.get(P);M.__depthDisposeCallback&&M.__depthDisposeCallback();let nt=P.depthTexture;if(nt&&nt.renderTarget===P&&lt(nt),P.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(M.__webglFramebuffer[gt]))for(let It=0;It<M.__webglFramebuffer[gt].length;It++)i.deleteFramebuffer(M.__webglFramebuffer[gt][It]);else i.deleteFramebuffer(M.__webglFramebuffer[gt]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[gt])}else{if(Array.isArray(M.__webglFramebuffer))for(let gt=0;gt<M.__webglFramebuffer.length;gt++)i.deleteFramebuffer(M.__webglFramebuffer[gt]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let gt=0;gt<M.__webglColorRenderbuffer.length;gt++)M.__webglColorRenderbuffer[gt]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[gt]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let bt=P.textures;for(let gt=0,It=bt.length;gt<It;gt++){let Ut=n.get(bt[gt]);Ut.__webglTexture&&(i.deleteTexture(Ut.__webglTexture),a.memory.textures--),n.remove(bt[gt])}n.remove(P)}let ht=0;function xt(){ht=0}function vt(){return ht}function Qt(P){ht=P}function me(){let P=ht;return P>=s.maxTextures&&oe("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),ht+=1,P}function pt(P){let M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.mipmapsAutoUpdate),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function yt(P,M){let nt=n.get(P);if(P.isVideoTexture&&qe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&nt.__version!==P.version){let bt=P.image;if(bt===null)oe("WebGLRenderer: Texture marked for update but no image data found.");else if(bt.complete===!1)oe("WebGLRenderer: Texture marked for update but image is incomplete");else{en(nt,P,M);return}}else P.isExternalTexture&&(nt.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture,i.TEXTURE0+M)}function Dt(P,M){let nt=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&nt.__version!==P.version){en(nt,P,M);return}else P.isExternalTexture&&(nt.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,nt.__webglTexture,i.TEXTURE0+M)}function se(P,M){let nt=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&nt.__version!==P.version){en(nt,P,M);return}e.bindTexture(i.TEXTURE_3D,nt.__webglTexture,i.TEXTURE0+M)}function kt(P,M){let nt=n.get(P);if(P.version>0&&nt.__version!==P.version){_n(nt,P,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture,i.TEXTURE0+M)}let te={[dl]:i.REPEAT,[Bi]:i.CLAMP_TO_EDGE,[fl]:i.MIRRORED_REPEAT},Me={[hn]:i.NEAREST,[ff]:i.NEAREST_MIPMAP_NEAREST,[ao]:i.NEAREST_MIPMAP_LINEAR,[Bn]:i.LINEAR,[Yl]:i.LINEAR_MIPMAP_NEAREST,[cs]:i.LINEAR_MIPMAP_LINEAR},re={[xf]:i.NEVER,[ou]:i.ALWAYS,[_f]:i.LESS,[ru]:i.LEQUAL,[yf]:i.EQUAL,[au]:i.GEQUAL,[vf]:i.GREATER,[Mf]:i.NOTEQUAL};function Se(P,M){if(M.type===mi&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Bn||M.magFilter===Yl||M.magFilter===ao||M.magFilter===cs||M.minFilter===Bn||M.minFilter===Yl||M.minFilter===ao||M.minFilter===cs)&&oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,te[M.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,te[M.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,te[M.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Me[M.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Me[M.minFilter]),M.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,re[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===hn||M.minFilter!==ao&&M.minFilter!==cs||M.type===mi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function zt(P,M){let nt=!1;P.__webglInit===void 0&&(P.__webglInit=!0,M.addEventListener("dispose",J),$(M));let bt=M.source,gt=m.get(bt);gt===void 0&&(gt={},m.set(bt,gt));let It=pt(M);if(It!==P.__cacheKey){gt[It]===void 0&&(gt[It]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,nt=!0),gt[It].usedTimes++;let Ut=gt[P.__cacheKey];Ut!==void 0&&(gt[P.__cacheKey].usedTimes--,Ut.usedTimes===0&&ot(M)),P.__cacheKey=It,P.__webglTexture=gt[It].texture}return nt}function jt(P,M,nt){return Math.floor(Math.floor(P/nt)/M)}function $e(P,M,nt,bt){let It=P.updateRanges;if(It.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,nt,bt,M.data);else{It.sort((L,st)=>L.start-st.start);let Ut=0;for(let L=1;L<It.length;L++){let st=It[Ut],ct=It[L],Lt=st.start+st.count,wt=jt(ct.start,M.width,4),Pt=jt(st.start,M.width,4);ct.start<=Lt+1&&wt===Pt&&jt(ct.start+ct.count-1,M.width,4)===wt?st.count=Math.max(st.count,ct.start+ct.count-st.start):(++Ut,It[Ut]=ct)}It.length=Ut+1;let ft=e.getParameter(i.UNPACK_ROW_LENGTH),it=e.getParameter(i.UNPACK_SKIP_PIXELS),dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let L=0,st=It.length;L<st;L++){let ct=It[L],Lt=Math.floor(ct.start/4),wt=Math.ceil(ct.count/4),Pt=Lt%M.width,Tt=Math.floor(Lt/M.width),Vt=wt,Mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt),e.texSubImage2D(i.TEXTURE_2D,0,Pt,Tt,Vt,Mt,nt,bt,M.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ft),e.pixelStorei(i.UNPACK_SKIP_PIXELS,it),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt)}}function en(P,M,nt){let bt=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(bt=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(bt=i.TEXTURE_3D);let gt=zt(P,M),It=M.source;e.bindTexture(bt,P.__webglTexture,i.TEXTURE0+nt);let Ut=n.get(It);if(It.version!==Ut.__version||gt===!0){if(e.activeTexture(i.TEXTURE0+nt),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let Mt=Ie.getPrimaries(Ie.workingColorSpace),ie=M.colorSpace===us?null:Ie.getPrimaries(M.colorSpace),he=M.colorSpace===us||Mt===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let it=A(M.image,!1,s.maxTextureSize);it=ne(M,it);let dt=r.convert(M.format,M.colorSpace),L=r.convert(M.type),st=I(M.internalFormat,dt,L,M.normalized,M.colorSpace,M.isVideoTexture);Se(bt,M);let ct,Lt=M.mipmaps,wt=M.isVideoTexture!==!0,Pt=Ut.__version===void 0||gt===!0,Tt=It.dataReady,Vt=T(M,it);if(M.isDepthTexture)st=y(M.format===hs,M.type),Pt&&(wt?e.texStorage2D(i.TEXTURE_2D,1,st,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,st,it.width,it.height,0,dt,L,null));else if(M.isDataTexture)if(Lt.length>0){wt&&Pt&&e.texStorage2D(i.TEXTURE_2D,Vt,st,Lt[0].width,Lt[0].height);for(let Mt=0,ie=Lt.length;Mt<ie;Mt++)ct=Lt[Mt],wt?Tt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,ct.width,ct.height,dt,L,ct.data):e.texImage2D(i.TEXTURE_2D,Mt,st,ct.width,ct.height,0,dt,L,ct.data);M.generateMipmaps=!1}else wt?(Pt&&e.texStorage2D(i.TEXTURE_2D,Vt,st,it.width,it.height),Tt&&$e(M,it,dt,L)):e.texImage2D(i.TEXTURE_2D,0,st,it.width,it.height,0,dt,L,it.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){wt&&Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,st,Lt[0].width,Lt[0].height,it.depth);for(let Mt=0,ie=Lt.length;Mt<ie;Mt++)if(ct=Lt[Mt],M.format!==Ti)if(dt!==null)if(wt){if(Tt)if(M.layerUpdates.size>0){let he=_u(ct.width,ct.height,M.format,M.type);for(let At of M.layerUpdates){let Le=ct.data.subarray(At*he/ct.data.BYTES_PER_ELEMENT,(At+1)*he/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,At,ct.width,ct.height,1,dt,Le)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,ct.width,ct.height,it.depth,dt,ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Mt,st,ct.width,ct.height,it.depth,0,ct.data,0,0);else oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?Tt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,ct.width,ct.height,it.depth,dt,L,ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Mt,st,ct.width,ct.height,it.depth,0,dt,L,ct.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{wt&&Pt&&e.texStorage2D(i.TEXTURE_2D,Vt,st,Lt[0].width,Lt[0].height);for(let Mt=0,ie=Lt.length;Mt<ie;Mt++)ct=Lt[Mt],M.format!==Ti?dt!==null?wt?Tt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Mt,0,0,ct.width,ct.height,dt,ct.data):e.compressedTexImage2D(i.TEXTURE_2D,Mt,st,ct.width,ct.height,0,ct.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?Tt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,ct.width,ct.height,dt,L,ct.data):e.texImage2D(i.TEXTURE_2D,Mt,st,ct.width,ct.height,0,dt,L,ct.data)}else if(M.isDataArrayTexture)if(wt){if(Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,st,it.width,it.height,it.depth),Tt)if(M.layerUpdates.size>0){let Mt=_u(it.width,it.height,M.format,M.type);for(let ie of M.layerUpdates){let he=it.data.subarray(ie*Mt/it.data.BYTES_PER_ELEMENT,(ie+1)*Mt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,it.width,it.height,1,dt,L,he)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,dt,L,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,st,it.width,it.height,it.depth,0,dt,L,it.data);else if(M.isData3DTexture)wt?(Pt&&e.texStorage3D(i.TEXTURE_3D,Vt,st,it.width,it.height,it.depth),Tt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,dt,L,it.data)):e.texImage3D(i.TEXTURE_3D,0,st,it.width,it.height,it.depth,0,dt,L,it.data);else if(M.isFramebufferTexture){if(Pt)if(wt)e.texStorage2D(i.TEXTURE_2D,Vt,st,it.width,it.height);else{let Mt=it.width,ie=it.height;for(let he=0;he<Vt;he++)e.texImage2D(i.TEXTURE_2D,he,st,Mt,ie,0,dt,L,null),Mt>>=1,ie>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let Mt=i.canvas;if(Mt.hasAttribute("layoutsubtree")||Mt.setAttribute("layoutsubtree","true"),it.parentNode!==Mt){Mt.appendChild(it),f.add(M),Mt.onpaint=ie=>{let he=ie.changedElements;for(let At of f)he.includes(At.image)&&(At.needsUpdate=!0)},Mt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,it);else{let he=i.RGBA,At=i.RGBA,Le=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,he,At,Le,it)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Lt.length>0){if(wt&&Pt){let Mt=le(Lt[0]);e.texStorage2D(i.TEXTURE_2D,Vt,st,Mt.width,Mt.height)}for(let Mt=0,ie=Lt.length;Mt<ie;Mt++)ct=Lt[Mt],wt?Tt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,dt,L,ct):e.texImage2D(i.TEXTURE_2D,Mt,st,dt,L,ct);M.generateMipmaps=!1}else if(wt){if(Pt){let Mt=le(it);e.texStorage2D(i.TEXTURE_2D,Vt,st,Mt.width,Mt.height)}Tt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,L,it)}else e.texImage2D(i.TEXTURE_2D,0,st,dt,L,it);N(M)&&M.mipmapsAutoUpdate===!0&&R(bt),Ut.__version=It.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function _n(P,M,nt){if(M.image.length!==6)return;let bt=zt(P,M),gt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+nt);let It=n.get(gt);if(gt.version!==It.__version||bt===!0){e.activeTexture(i.TEXTURE0+nt);let Ut=Ie.getPrimaries(Ie.workingColorSpace),ft=M.colorSpace===us?null:Ie.getPrimaries(M.colorSpace),it=M.colorSpace===us||Ut===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let dt=M.isCompressedTexture||M.image[0].isCompressedTexture,L=M.image[0]&&M.image[0].isDataTexture,st=[];for(let At=0;At<6;At++)!dt&&!L?st[At]=A(M.image[At],!0,s.maxCubemapSize):st[At]=L?M.image[At].image:M.image[At],st[At]=ne(M,st[At]);let ct=st[0],Lt=r.convert(M.format,M.colorSpace),wt=r.convert(M.type),Pt=I(M.internalFormat,Lt,wt,M.normalized,M.colorSpace),Tt=M.isVideoTexture!==!0,Vt=It.__version===void 0||bt===!0,Mt=gt.dataReady,ie=T(M,ct);Se(i.TEXTURE_CUBE_MAP,M);let he;if(M.isDepthTexture){if(Pt=y(M.format===hs,M.type),Vt)if(Tt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Pt,ct.width,ct.height);else for(let At=0;At<6;At++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Pt,ct.width,ct.height,0,Lt,wt,null)}else if(dt){Tt&&Vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,Pt,ct.width,ct.height);for(let At=0;At<6;At++){he=st[At].mipmaps;for(let Le=0;Le<he.length;Le++){let an=he[Le];M.format!==Ti?Lt!==null?Tt?Mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Le,0,0,an.width,an.height,Lt,an.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Le,Pt,an.width,an.height,0,an.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Le,0,0,an.width,an.height,Lt,wt,an.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Le,Pt,an.width,an.height,0,Lt,wt,an.data)}}}else{if(he=M.mipmaps,Tt&&Vt){he.length>0&&ie++;let At=le(st[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,Pt,At.width,At.height)}for(let At=0;At<6;At++)if(L){Tt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,st[At].width,st[At].height,Lt,wt,st[At].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Pt,st[At].width,st[At].height,0,Lt,wt,st[At].data);for(let Le=0;Le<he.length;Le++){let Ai=he[Le].image[At].image;Tt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Le+1,0,0,Ai.width,Ai.height,Lt,wt,Ai.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Le+1,Pt,Ai.width,Ai.height,0,Lt,wt,Ai.data)}}else{Tt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,Lt,wt,st[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Pt,Lt,wt,st[At]);for(let Le=0;Le<he.length;Le++){let an=he[Le];Tt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Le+1,0,0,Lt,wt,an.image[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Le+1,Pt,Lt,wt,an.image[At])}}}N(M)&&M.mipmapsAutoUpdate===!0&&R(i.TEXTURE_CUBE_MAP),It.__version=gt.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function ke(P,M,nt,bt,gt,It){let Ut=r.convert(nt.format,nt.colorSpace),ft=r.convert(nt.type),it=I(nt.internalFormat,Ut,ft,nt.normalized,nt.colorSpace),dt=n.get(M),L=n.get(nt);if(L.__renderTarget=M,!dt.__hasExternalTextures){let st=Math.max(1,M.width>>It),ct=Math.max(1,M.height>>It);gt===i.TEXTURE_3D||gt===i.TEXTURE_2D_ARRAY?e.texImage3D(gt,It,it,st,ct,M.depth,0,Ut,ft,null):e.texImage2D(gt,It,it,st,ct,0,Ut,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Rt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,gt,L.__webglTexture,0,Ue(M)):(gt===i.TEXTURE_2D||gt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,bt,gt,L.__webglTexture,It),e.bindFramebuffer(i.FRAMEBUFFER,null)}function wn(P,M,nt){if(i.bindRenderbuffer(i.RENDERBUFFER,P),M.depthBuffer){let bt=M.depthTexture,gt=bt&&bt.isDepthTexture?bt.type:null,It=y(M.stencilBuffer,gt),Ut=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Rt(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue(M),It,M.width,M.height):nt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue(M),It,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,It,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,P)}else{let bt=M.textures;for(let gt=0;gt<bt.length;gt++){let It=bt[gt],Ut=r.convert(It.format,It.colorSpace),ft=r.convert(It.type),it=I(It.internalFormat,Ut,ft,It.normalized,It.colorSpace);Rt(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue(M),it,M.width,M.height):nt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue(M),it,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,it,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Qe(P,M,nt){let bt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let gt=n.get(M.depthTexture);gt.__renderTarget=M;let It=bt?M.depthTexture.image[0]:M.depthTexture.image;(!gt.__webglTexture||It.width!==M.width||It.height!==M.height)&&(It.width=M.width,It.height=M.height,M.depthTexture.needsUpdate=!0),bt?kt(M.depthTexture,0):yt(M.depthTexture,0);let Ut=gt.__webglTexture,ft=Ue(M),it=bt?i.TEXTURE_CUBE_MAP_POSITIVE_X+nt:i.TEXTURE_2D,dt=M.depthTexture.format===hs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===ns)Rt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,it,Ut,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,dt,it,Ut,0);else if(M.depthTexture.format===hs)Rt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,it,Ut,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,dt,it,Ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Un(P){let M=n.get(P),nt=P.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==P.depthTexture){let bt=P.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),bt){let gt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,bt.removeEventListener("dispose",gt)};bt.addEventListener("dispose",gt),M.__depthDisposeCallback=gt}M.__boundDepthTexture=bt}if(P.depthTexture&&!M.__autoAllocateDepthBuffer)if(nt)for(let bt=0;bt<6;bt++)Qe(M.__webglFramebuffer[bt],P,bt);else P.texture.mipmaps.length>0?Qe(M.__webglFramebuffer[0],P,0):Qe(M.__webglFramebuffer,P,0);else if(nt){M.__webglDepthbuffer=[];for(let bt=0;bt<6;bt++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[bt]),M.__webglDepthbuffer[bt]===void 0)M.__webglDepthbuffer[bt]=i.createRenderbuffer(),wn(M.__webglDepthbuffer[bt],P,!1);else{let gt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=M.__webglDepthbuffer[bt];i.bindRenderbuffer(i.RENDERBUFFER,It),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,It)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),wn(M.__webglDepthbuffer,P,!1);else{let gt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,It),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,It)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Wt(P,M,nt){let bt=n.get(P);M!==void 0&&ke(bt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),nt!==void 0&&Un(P)}function On(P){let M=P.texture,nt=n.get(P),bt=n.get(M);P.addEventListener("dispose",tt),$(P);let gt=P.textures,It=P.isWebGLCubeRenderTarget===!0,Ut=gt.length>1;if(Ut||(bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture()),bt.__version=M.version,a.memory.textures++),It){nt.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(M.mipmaps.length>0){nt.__webglFramebuffer[ft]=[];for(let it=0;it<M.mipmaps.length;it++)nt.__webglFramebuffer[ft][it]=i.createFramebuffer()}else nt.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(M.mipmaps.length>0){nt.__webglFramebuffer=[];for(let ft=0;ft<M.mipmaps.length;ft++)nt.__webglFramebuffer[ft]=i.createFramebuffer()}else nt.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let ft=0,it=gt.length;ft<it;ft++){let dt=n.get(gt[ft]);dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Rt(P)===!1){nt.__webglMultisampledFramebuffer=i.createFramebuffer(),nt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let ft=0;ft<gt.length;ft++){let it=gt[ft];nt.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,nt.__webglColorRenderbuffer[ft]);let dt=r.convert(it.format,it.colorSpace),L=r.convert(it.type),st=I(it.internalFormat,dt,L,it.normalized,it.colorSpace,P.isXRRenderTarget===!0),ct=Ue(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,st,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,nt.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(nt.__webglDepthRenderbuffer=i.createRenderbuffer(),wn(nt.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(It){e.bindTexture(i.TEXTURE_CUBE_MAP,bt.__webglTexture),Se(i.TEXTURE_CUBE_MAP,M);for(let ft=0;ft<6;ft++)if(M.mipmaps.length>0)for(let it=0;it<M.mipmaps.length;it++)ke(nt.__webglFramebuffer[ft][it],P,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,it);else ke(nt.__webglFramebuffer[ft],P,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);N(M)?R(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(Ut){for(let ft=0,it=gt.length;ft<it;ft++){let dt=gt[ft],L=n.get(dt),st=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(st=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,L.__webglTexture),Se(st,dt),ke(nt.__webglFramebuffer,P,dt,i.COLOR_ATTACHMENT0+ft,st,0),N(dt)&&R(st)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ft=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,bt.__webglTexture),Se(ft,M),M.mipmaps.length>0)for(let it=0;it<M.mipmaps.length;it++)ke(nt.__webglFramebuffer[it],P,M,i.COLOR_ATTACHMENT0,ft,it);else ke(nt.__webglFramebuffer,P,M,i.COLOR_ATTACHMENT0,ft,0);N(M)?R(ft):M.mipmaps.length>0&&i.texParameteri(ft,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&Un(P)}function k(P){let M=P.textures;for(let nt=0,bt=M.length;nt<bt;nt++){let gt=M[nt];if(N(gt)&&gt.mipmapsAutoUpdate===!0){let It=D(P),Ut=n.get(gt).__webglTexture;e.bindTexture(It,Ut),R(It),e.unbindTexture()}}}let we=[];function Ce(P){if(P.samples>0){if(Rt(P)===!1){let M=P.textures,nt=P.width,bt=P.height,gt=i.COLOR_BUFFER_BIT,It=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(P),ft=M.length>1;if(ft)for(let dt=0;dt<M.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let dt=0;dt<M.length;dt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(gt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(gt|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[dt]);let L=n.get(M[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,nt,bt,0,0,nt,bt,gt,i.NEAREST),c===!0&&(we.length=0,we.push(i.COLOR_ATTACHMENT0+dt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&we.push(It),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,we))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let dt=0;dt<M.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[dt]);let L=n.get(M[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,L,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let M=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Ue(P){return Math.min(s.maxSamples,P.samples)}function Rt(P){let M=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function qe(P){let M=a.render.frame;d.get(P)!==M&&(d.set(P,M),P.update())}function ne(P,M){let nt=P.colorSpace,bt=P.format,gt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||nt!==ka&&nt!==us&&(Ie.getTransfer(nt)===He?(bt!==Ti||gt!==Vn)&&oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):fe("WebGLTextures: Unsupported texture color space:",nt)),M}function le(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(u.width=P.naturalWidth||P.width,u.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(u.width=P.displayWidth,u.height=P.displayHeight):(u.width=P.width,u.height=P.height),u}this.allocateTextureUnit=me,this.resetTextureUnits=xt,this.getTextureUnits=vt,this.setTextureUnits=Qt,this.setTexture2D=yt,this.setTexture2DArray=Dt,this.setTexture3D=se,this.setTextureCube=kt,this.rebindTextures=Wt,this.setupRenderTarget=On,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=Un,this.setupFrameBufferTexture=ke,this.useMultisampledRTT=Rt,this.dispose=at}function Dy(i,t){function e(n,s=us){let r,a=Ie.getTransfer(s);if(n===Vn)return i.UNSIGNED_BYTE;if(n===Jl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$l)return i.UNSIGNED_SHORT_5_5_5_1;if(n===eu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qh)return i.BYTE;if(n===tu)return i.SHORT;if(n===oa)return i.UNSIGNED_SHORT;if(n===Zl)return i.INT;if(n===Ei)return i.UNSIGNED_INT;if(n===mi)return i.FLOAT;if(n===wi)return i.HALF_FLOAT;if(n===iu)return i.ALPHA;if(n===su)return i.RGB;if(n===Ti)return i.RGBA;if(n===ns)return i.DEPTH_COMPONENT;if(n===hs)return i.DEPTH_STENCIL;if(n===Kl)return i.RED;if(n===jl)return i.RED_INTEGER;if(n===Bs)return i.RG;if(n===Ql)return i.RG_INTEGER;if(n===tc)return i.RGBA_INTEGER;if(n===oo||n===lo||n===co||n===ho)if(a===He)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ec||n===nc||n===ic||n===sc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ec)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rc||n===ac||n===oc||n===lc||n===cc||n===uo||n===hc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rc||n===ac)return a===He?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===oc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===lc)return r.COMPRESSED_R11_EAC;if(n===cc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===uo)return r.COMPRESSED_RG11_EAC;if(n===hc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===xc||n===_c||n===yc||n===vc||n===Mc||n===Sc||n===bc||n===Ec)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===uc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_c)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bc)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ec)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wc||n===Tc||n===Ac)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===wc)return a===He?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rc||n===Cc||n===fo||n===Pc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Uy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Oy=`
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

}`,Au=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new $a(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new pi({vertexShader:Uy,fragmentShader:Oy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ee(new os(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ru=class extends Si{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",c=1,u=null,d=null,f=null,p=null,m=null,v=null,w=typeof XRWebGLBinding<"u",g=new Au,x={},A=e.getContextAttributes(),N=null,R=null,D=[],I=[],y=new qt,T=null,$=null,X=new Fn;X.viewport=new je;let J=new Fn;J.viewport=new je;let tt=[X,J],lt=new Gl,H=null,at=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(pt){let yt=D[pt];return yt===void 0&&(yt=new $r,D[pt]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(pt){let yt=D[pt];return yt===void 0&&(yt=new $r,D[pt]=yt),yt.getGripSpace()},this.getHand=function(pt){let yt=D[pt];return yt===void 0&&(yt=new $r,D[pt]=yt),yt.getHandSpace()};function ut(pt){let yt=I.indexOf(pt.inputSource);if(yt===-1)return;let Dt=D[yt];Dt!==void 0&&(Dt.update(pt.inputSource,pt.frame,u||a),Dt.dispatchEvent({type:pt.type,data:pt.inputSource}))}function ot(){s.removeEventListener("select",ut),s.removeEventListener("selectstart",ut),s.removeEventListener("selectend",ut),s.removeEventListener("squeeze",ut),s.removeEventListener("squeezestart",ut),s.removeEventListener("squeezeend",ut),s.removeEventListener("end",ot),s.removeEventListener("inputsourceschange",St);for(let pt=0;pt<D.length;pt++){let yt=I[pt];yt!==null&&(I[pt]=null,D[pt].disconnect(yt))}H=null,at=null,g.reset();for(let pt in x)delete x[pt];if(t.setRenderTarget(N),m=null,p=null,f=null,s=null,R=null,me.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(y.width,y.height,!1),$!==null){let pt=$.camera;pt.fov=$.fov,pt.zoom=$.zoom,pt.updateProjectionMatrix(),$=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(pt){r=pt,n.isPresenting===!0&&oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(pt){l=pt,n.isPresenting===!0&&oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(pt){u=pt},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return f===null&&w&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(pt){if(s=pt,s!==null){if(N=t.getRenderTarget(),s.addEventListener("select",ut),s.addEventListener("selectstart",ut),s.addEventListener("selectend",ut),s.addEventListener("squeeze",ut),s.addEventListener("squeezestart",ut),s.addEventListener("squeezeend",ut),s.addEventListener("end",ot),s.addEventListener("inputsourceschange",St),A.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(y),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let Dt=null,se=null,kt=null;A.depth&&(kt=A.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Dt=A.stencil?hs:ns,se=A.stencil?hr:Ei);let te={colorFormat:e.RGBA8,depthFormat:kt,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(te),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),R=new Qn(p.textureWidth,p.textureHeight,{format:Ti,type:Vn,depthTexture:new as(p.textureWidth,p.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,Dt),stencilBuffer:A.stencil,colorSpace:t.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Dt={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Dt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),R=new Qn(m.framebufferWidth,m.framebufferHeight,{format:Ti,type:Vn,colorSpace:t.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(c),u=null,a=await s.requestReferenceSpace(l),me.setContext(s),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function St(pt){for(let yt=0;yt<pt.removed.length;yt++){let Dt=pt.removed[yt],se=I.indexOf(Dt);se>=0&&(I[se]=null,D[se].disconnect(Dt))}for(let yt=0;yt<pt.added.length;yt++){let Dt=pt.added[yt],se=I.indexOf(Dt);if(se===-1){for(let te=0;te<D.length;te++)if(te>=I.length){I.push(Dt),se=te;break}else if(I[te]===null){I[te]=Dt,se=te;break}if(se===-1)break}let kt=D[se];kt&&kt.connect(Dt)}}function ht(pt,yt){yt===null?pt.matrixWorld.copy(pt.matrix):pt.matrixWorld.multiplyMatrices(yt.matrixWorld,pt.matrix),pt.matrixWorldInverse.copy(pt.matrixWorld).invert()}this.updateCamera=function(pt){if(s===null)return;let yt=pt.near,Dt=pt.far;g.texture!==null&&(g.depthNear>0&&(yt=g.depthNear),g.depthFar>0&&(Dt=g.depthFar)),lt.near=J.near=X.near=yt,lt.far=J.far=X.far=Dt,(H!==lt.near||at!==lt.far)&&(s.updateRenderState({depthNear:lt.near,depthFar:lt.far}),H=lt.near,at=lt.far),lt.layers.mask=pt.layers.mask|6,X.layers.mask=lt.layers.mask&-5,J.layers.mask=lt.layers.mask&-3;let se=pt.parent,kt=lt.cameras;ht(lt,se);for(let te=0;te<kt.length;te++)ht(kt[te],se);lt.projectionMatrix.copy(X.projectionMatrix),lt.projectionMatrixInverse.copy(X.projectionMatrixInverse),$===null&&pt.isPerspectiveCamera&&($={camera:pt,fov:pt.fov,zoom:pt.zoom}),xt(pt,lt,se)};function xt(pt,yt,Dt){Dt===null?pt.matrix.copy(yt.matrixWorld):(pt.matrix.copy(Dt.matrixWorld),pt.matrix.invert(),pt.matrix.multiply(yt.matrixWorld)),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.updateMatrixWorld(!0),pt.projectionMatrix.copy(yt.projectionMatrix),pt.projectionMatrixInverse.copy(yt.projectionMatrixInverse),pt.isPerspectiveCamera&&(pt.fov=Yr*2*Math.atan(1/pt.projectionMatrix.elements[5]),pt.zoom=1)}this.getCamera=function(){return lt},this.getFoveation=function(){if(!(p===null&&m===null))return c},this.setFoveation=function(pt){c=pt,p!==null&&(p.fixedFoveation=pt),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=pt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(lt)},this.getCameraTexture=function(pt){return x[pt]};let vt=null;function Qt(pt,yt){if(d=yt.getViewerPose(u||a),v=yt,d!==null){let Dt=d.views;m!==null&&(t.setRenderTargetFramebuffer(R,m.framebuffer),t.setRenderTarget(R));let se=!1;Dt.length!==lt.cameras.length&&(lt.cameras.length=0,se=!0);for(let re=0;re<Dt.length;re++){let Se=Dt[re],zt=null;if(m!==null)zt=m.getViewport(Se);else{let $e=f.getViewSubImage(p,Se);zt=$e.viewport,re===0&&(t.setRenderTargetTextures(R,$e.colorTexture,$e.depthStencilTexture),t.setRenderTarget(R))}let jt=tt[re];jt===void 0&&(jt=new Fn,jt.layers.enable(re),jt.viewport=new je,tt[re]=jt),jt.matrix.fromArray(Se.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(Se.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(zt.x,zt.y,zt.width,zt.height),re===0&&(lt.matrix.copy(jt.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale)),se===!0&&lt.cameras.push(jt)}let kt=s.enabledFeatures;if(kt&&kt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&w){f=n.getBinding();let re=f.getDepthInformation(Dt[0]);re&&re.isValid&&re.texture&&g.init(re,s.renderState)}if(kt&&kt.includes("camera-access")&&w){t.state.unbindTexture(),f=n.getBinding();for(let re=0;re<Dt.length;re++){let Se=Dt[re].camera;if(Se){let zt=x[Se];zt||(zt=new $a,x[Se]=zt);let jt=f.getCameraImage(Se);zt.sourceTexture=jt}}}}for(let Dt=0;Dt<D.length;Dt++){let se=I[Dt],kt=D[Dt];se!==null&&kt!==void 0&&kt.update(se,yt,u||a)}vt&&vt(pt,yt),yt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:yt}),v=null}let me=new tp;me.setAnimationLoop(Qt),this.setAnimationLoop=function(pt){vt=pt},this.dispose=function(){}}},Fy=new Fe,hp=new xe;hp.set(-1,0,0,0,1,0,0,0,1);function By(i,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,mu(i)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,A,N,R){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),f(g,x)):x.isMeshPhongMaterial?(r(g,x),d(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),p(g,x),x.isMeshPhysicalMaterial&&m(g,x,R)):x.isMeshMatcapMaterial?(r(g,x),v(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),w(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&l(g,x)):x.isPointsMaterial?c(g,x,A,N):x.isSpriteMaterial?u(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===En&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===En&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let A=t.get(x),N=A.envMap,R=A.envMapRotation;N&&(g.envMap.value=N,g.envMapRotation.value.setFromMatrix4(Fy.makeRotationFromEuler(R)).transpose(),N.isCubeTexture&&N.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(hp),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function l(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function c(g,x,A,N){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*A,g.scale.value=N*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function u(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function d(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function f(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function p(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function m(g,x,A){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===En&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=A.texture,g.transmissionSamplerSize.value.set(A.width,A.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,x){x.matcap&&(g.matcap.value=x.matcap)}function w(g,x){let A=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(A.matrixWorld),g.nearDistance.value=A.shadow.camera.near,g.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ky(i,t,e,n){let s={},r={};function a(A,N){let R=N.program;n.uniformBlockBinding(A,R,s[A.id])}function l(A,N){let R=s[A.id];R===void 0&&(v(A),R=c(A),s[A.id]=R,A.addEventListener("dispose",g));let D=N.program;n.updateUBOMapping(A,D);let I=t.render.frame;r[A.id]!==I&&(u(A),r[A.id]=I)}function c(A){let N=i.createBuffer(),R=A.__size,D=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,N),i.bufferData(i.UNIFORM_BUFFER,R,D),i.bindBuffer(i.UNIFORM_BUFFER,null),N}function u(A){let N=s[A.id],R=A.uniforms,D=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,N);for(let I=0,y=R.length;I<y;I++){let T=R[I];if(Array.isArray(T))for(let $=0,X=T.length;$<X;$++)d(T[$],I,$,D);else d(T,I,0,D)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(A,N,R,D){if(p(A,N,R,D)===!0){let I=A.__offset,y=A.value;if(Array.isArray(y)){let T=0;for(let $=0;$<y.length;$++){let X=y[$],J=w(X,!0);f(X,A.__data,T),T+=J.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,A.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,I,A.__data)}}function f(A,N,R){typeof A=="number"||typeof A=="boolean"?N[R]=A:A.isMatrix3?(N[R]=A.elements[0],N[R+1]=A.elements[1],N[R+2]=A.elements[2],N[R+3]=0,N[R+4]=A.elements[3],N[R+5]=A.elements[4],N[R+6]=A.elements[5],N[R+7]=0,N[R+8]=A.elements[6],N[R+9]=A.elements[7],N[R+10]=A.elements[8],N[R+11]=0):ArrayBuffer.isView(A)?N.set(A.subarray(0,N.length-R),R):A.toArray(N,R)}function p(A,N,R,D){let I=A.value,y=N+"_"+R;if(Array.isArray(I)){D[y]===void 0&&(D[y]=[]);let T=D[y],$=!1;for(let X=0;X<I.length;X++)m(I[X],T,X)===!0&&($=!0);return $}return m(I,D,y)}function m(A,N,R){if(N[R]===void 0)return typeof A=="number"||typeof A=="boolean"?N[R]=A:ArrayBuffer.isView(A)?N[R]=A.slice():N[R]=A.clone(),!0;{let D=N[R];if(typeof A=="number"||typeof A=="boolean"){if(D!==A)return N[R]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(D.equals(A)===!1)return D.copy(A),!0}}return!1}function v(A){let N=A.uniforms,R=0,D=16;for(let y=0,T=N.length;y<T;y++){let $=Array.isArray(N[y])?N[y]:[N[y]];for(let X=0,J=$.length;X<J;X++){let tt=$[X],lt=Array.isArray(tt.value)?tt.value:[tt.value],H=Array.isArray(N[y])||Array.isArray(tt.value),at=R;for(let ot=0,St=lt.length;ot<St;ot++){let ht=lt[ot],xt=w(ht,H),vt=R%D,Qt=vt%xt.boundary,me=vt+Qt;R+=Qt,me!==0&&D-me<xt.storage&&(R+=D-me),ot===0&&(at=R),R+=xt.storage}let ut=tt.type==="int"?Int32Array:tt.type==="uint"?Uint32Array:Float32Array;tt.__data=new ut((R-at)/Float32Array.BYTES_PER_ELEMENT),tt.__offset=at}}let I=R%D;return I>0&&(R+=D-I),A.__size=R,A.__cache={},this}function w(A,N){let R={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(R.boundary=4,R.storage=4):A.isVector2?(R.boundary=8,R.storage=8):A.isVector3||A.isColor?(R.boundary=16,R.storage=12):A.isVector4?(R.boundary=16,R.storage=16):A.isMatrix3?(R.boundary=16,R.storage=48):A.isMatrix4?(R.boundary=16,R.storage=64):A.isTexture?oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(R.boundary=16,R.storage=A.byteLength):oe("WebGLRenderer: Unsupported uniform value type.",A),N===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function g(A){let N=A.target;N.removeEventListener("dispose",g),i.deleteBuffer(s[N.id]),delete s[N.id],delete r[N.id]}function x(){for(let A in s)i.deleteBuffer(s[A]);s={},r={}}return{bind:a,update:l,dispose:x}}var zy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gi=null;function Hy(){return Gi===null&&(Gi=new Xa(zy,16,16,Bs,wi),Gi.name="DFG_LUT",Gi.minFilter=Bn,Gi.magFilter=Bn,Gi.wrapS=Bi,Gi.wrapT=Bi,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}var Dc=class{constructor(t={}){let{canvas:e=bf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:m=Vn}=t;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let w=m,g=new Set([tc,Ql,jl]),x=new Set([Vn,Ei,oa,hr,Jl,$l]),A=new Uint32Array(4),N=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[]},D=null,I=null,y=[],T=[],$=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let X=this,J=!1,tt=null,lt=null,H=null,at=null;this._outputColorSpace=rn;let ut=0,ot=0,St=null,ht=-1,xt=null,vt=new je,Qt=new je,me=null,pt=new _e(0),yt=0,Dt=e.width,se=e.height,kt=1,te=null,Me=null,re=new je(0,0,Dt,se),Se=new je(0,0,Dt,se),zt=!1,jt=new Is,$e=new _l,en=!1,_n=!1,ke=new Fe,wn=new G,Qe=new je,Un={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wt=!1;function On(){return St===null?kt:1}let k=n;function we(b,W){return e.getContext(b,W)}let Ce,Ue,Rt,qe,ne,le,P,M,nt,bt,gt,It,Ut,ft,it,dt,L,st,ct,Lt,wt,Pt,Tt;try{let b={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Vl}`),e.addEventListener("webglcontextlost",ie,!1),e.addEventListener("webglcontextrestored",he,!1),e.addEventListener("webglcontextcreationerror",At,!1),k===null){let W="webgl2";if(k=we(W,b),k===null)throw we(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(b){throw e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",he,!1),e.removeEventListener("webglcontextcreationerror",At,!1),fe("WebGLRenderer: "+b.message),b}function Vt(){Ce=new jx(k),Ce.init(),wt=new Dy(k,Ce),Ue=new Hx(k,Ce,t,wt),Rt=new Ly(k,Ce),Ue.reversedDepthBuffer&&p&&Rt.buffers.depth.setReversed(!0),lt=k.createFramebuffer(),H=k.createFramebuffer(),at=k.createFramebuffer(),qe=new e_(k),ne=new _y,le=new Ny(k,Ce,Rt,ne,Ue,wt,qe),P=new Kx(X),M=new ig(k),Pt=new kx(k,M),nt=new Qx(k,M,qe,Pt),bt=new i_(k,nt,M,Pt,qe),st=new n_(k,Ue,le),it=new Gx(ne),gt=new xy(X,P,Ce,Ue,Pt,it),It=new By(X,ne),Ut=new vy,ft=new Ty(Ce),L=new Bx(X,P,Rt,bt,v,c),dt=new Iy(X,bt,Ue),Tt=new ky(k,qe,Ue,Rt),ct=new zx(k,Ce,qe),Lt=new t_(k,Ce,qe),qe.programs=gt.programs,X.capabilities=Ue,X.extensions=Ce,X.properties=ne,X.renderLists=Ut,X.shadowMap=dt,X.state=Rt,X.info=qe}w!==Vn&&($=new r_(w,e.width,e.height,l,s,r));let Mt=new Ru(X,k);this.xr=Mt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let b=Ce.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Ce.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return kt},this.setPixelRatio=function(b){b!==void 0&&(kt=b,this.setSize(Dt,se,!1))},this.getSize=function(b){return b.set(Dt,se)},this.setSize=function(b,W,rt=!0){if(Mt.isPresenting){oe("WebGLRenderer: Can't change size while VR device is presenting.");return}Dt=b,se=W,e.width=Math.floor(b*kt),e.height=Math.floor(W*kt),rt===!0&&(e.style.width=b+"px",e.style.height=W+"px"),$!==null&&$.setSize(e.width,e.height),this.setViewport(0,0,b,W)},this.getDrawingBufferSize=function(b){return b.set(Dt*kt,se*kt).floor()},this.setDrawingBufferSize=function(b,W,rt){Dt=b,se=W,kt=rt,e.width=Math.floor(b*rt),e.height=Math.floor(W*rt),this.setViewport(0,0,b,W)},this.setEffects=function(b){if(w===Vn){fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let W=0;W<b.length;W++)if(b[W].isOutputPass===!0){oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}$.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(vt)},this.getViewport=function(b){return b.copy(re)},this.setViewport=function(b,W,rt,j){b.isVector4?re.set(b.x,b.y,b.z,b.w):re.set(b,W,rt,j),Rt.viewport(vt.copy(re).multiplyScalar(On()).round())},this.getScissor=function(b){return b.copy(Se)},this.setScissor=function(b,W,rt,j){b.isVector4?Se.set(b.x,b.y,b.z,b.w):Se.set(b,W,rt,j),Rt.scissor(Qt.copy(Se).multiplyScalar(On()).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(b){Rt.setScissorTest(zt=b)},this.setOpaqueSort=function(b){te=b},this.setTransparentSort=function(b){Me=b},this.getClearColor=function(b){return b.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(b=!0,W=!0,rt=!0){let j=0;if(b){let K=!1;if(St!==null){let Ct=St.texture.format;K=g.has(Ct)}if(K){let Ct=St.texture.type,Ht=x.has(Ct),Nt=L.getClearColor(),Bt=L.getClearAlpha(),$t=Nt.r,ce=Nt.g,ge=Nt.b;Ht?(A[0]=$t,A[1]=ce,A[2]=ge,A[3]=Bt,k.clearBufferuiv(k.COLOR,0,A)):(N[0]=$t,N[1]=ce,N[2]=ge,N[3]=Bt,k.clearBufferiv(k.COLOR,0,N))}else j|=k.COLOR_BUFFER_BIT}W&&(j|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(j|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&k.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),tt=b},this.dispose=function(){e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",he,!1),e.removeEventListener("webglcontextcreationerror",At,!1),L.dispose(),Ut.dispose(),ft.dispose(),le.dispose(),ne.dispose(),P.dispose(),bt.dispose(),nt.dispose(),Pt.dispose(),Tt.dispose(),gt.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",fa),Mt.removeEventListener("sessionend",_o),Ci.stop()};function ie(b){b.preventDefault(),cu("WebGLRenderer: Context Lost."),J=!0}function he(){cu("WebGLRenderer: Context Restored."),J=!1;let b=qe.autoReset,W=dt.enabled,rt=dt.autoUpdate,j=dt.needsUpdate,K=dt.type;Vt(),qe.autoReset=b,dt.enabled=W,dt.autoUpdate=rt,dt.needsUpdate=j,dt.type=K}function At(b){fe("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Le(b){let W=b.target;W.removeEventListener("dispose",Le),an(W)}function an(b){Ai(b),ne.remove(b)}function Ai(b){let W=ne.get(b).programs;W!==void 0&&(W.forEach(function(rt){gt.releaseProgram(rt)}),b.isShaderMaterial&&gt.releaseShaderCache(b))}this.renderBufferDirect=function(b,W,rt,j,K,Ct){W===null&&(W=Un);let Ht=K.isMesh&&K.matrixWorld.determinantAffine()<0,Nt=mr(b,W,rt,j,K);Rt.setMaterial(j,Ht);let Bt=rt.index,$t=1;if(j.wireframe===!0){if(Bt=nt.getWireframeAttribute(rt),Bt===void 0)return;$t=2}let ce=rt.drawRange,ge=rt.attributes.position,Yt=ce.start*$t,ue=(ce.start+ce.count)*$t;Ct!==null&&(Yt=Math.max(Yt,Ct.start*$t),ue=Math.min(ue,(Ct.start+Ct.count)*$t)),Bt!==null?(Yt=Math.max(Yt,0),ue=Math.min(ue,Bt.count)):ge!=null&&(Yt=Math.max(Yt,0),ue=Math.min(ue,ge.count));let Oe=ue-Yt;if(Oe<0||Oe===1/0)return;Pt.setup(K,j,Nt,rt,Bt);let Ge,Ve=ct;if(Bt!==null&&(Ge=M.get(Bt),Ve=Lt,Ve.setIndex(Ge)),K.isMesh)j.wireframe===!0?(Rt.setLineWidth(j.wireframeLinewidth*On()),Ve.setMode(k.LINES)):Ve.setMode(k.TRIANGLES);else if(K.isLine){let yn=j.linewidth;yn===void 0&&(yn=1),Rt.setLineWidth(yn*On()),K.isLineSegments?Ve.setMode(k.LINES):K.isLineLoop?Ve.setMode(k.LINE_LOOP):Ve.setMode(k.LINE_STRIP)}else K.isPoints?Ve.setMode(k.POINTS):K.isSprite&&Ve.setMode(k.TRIANGLES);if(K.isBatchedMesh)if(Ce.get("WEBGL_multi_draw"))Ve.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let yn=K._multiDrawStarts,Zt=K._multiDrawCounts,vn=K._multiDrawCount,Te=Bt?M.get(Bt).bytesPerElement:1,Ii=ne.get(j).currentProgram.getUniforms();for(let Mn=0;Mn<vn;Mn++)Ii.setValue(k,"_gl_DrawID",Mn),Ve.render(yn[Mn]/Te,Zt[Mn])}else if(K.isInstancedMesh)Ve.renderInstances(Yt,Oe,K.count);else if(rt.isInstancedBufferGeometry){let yn=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Zt=Math.min(rt.instanceCount,yn);Ve.renderInstances(Yt,Oe,Zt)}else Ve.render(Yt,Oe)};function da(b,W,rt,j){tt!==null&&b.isNodeMaterial&&tt.setObject(j,b),en===!0&&it.setState(b,rt,!1),b.transparent===!0&&b.side===zn&&b.forceSinglePass===!1?(b.side=En,b.needsUpdate=!0,zs(b,W,j),b.side=Fs,b.needsUpdate=!0,zs(b,W,j),b.side=zn):zs(b,W,j)}this.compile=function(b,W,rt=null){rt===null&&(rt=b),tt!==null&&tt.renderStart(b,W,rt),I=ft.get(rt),I.init(W),T.push(I),rt.traverseVisible(function(K){K.isLight&&K.layers.test(W.layers)&&(I.pushLight(K),K.castShadow&&I.pushShadow(K))}),b!==rt&&b.traverseVisible(function(K){K.isLight&&K.layers.test(W.layers)&&(I.pushLight(K),K.castShadow&&I.pushShadow(K))}),I.setupLights(),tt!==null&&tt.updateLights(I.state.lightsArray),_n=this.localClippingEnabled,en=it.init(this.clippingPlanes,_n),en===!0&&it.setGlobalState(this.clippingPlanes,W),tt!==null&&dt.render(I.state.shadowsArray,rt,W);let j=new Set;return b.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Ct=K.material;if(Ct)if(Array.isArray(Ct))for(let Ht=0;Ht<Ct.length;Ht++){let Nt=Ct[Ht];da(Nt,rt,W,K),j.add(Nt)}else da(Ct,rt,W,K),j.add(Ct)}),I=T.pop(),tt!==null&&tt.renderEnd(),j},this.compileAsync=function(b,W,rt=null){let j=this.compile(b,W,rt);return new Promise(K=>{function Ct(){if(j.forEach(function(Ht){let Bt=ne.get(Ht).currentProgram;(Bt===void 0||Bt.isReady())&&j.delete(Ht)}),j.size===0){K(b);return}setTimeout(Ct,10)}Ce.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let Ri=null;function dr(b){Ri&&Ri(b)}function fa(){Ci.stop()}function _o(){Ci.start()}let Ci=new tp;Ci.setAnimationLoop(dr),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(b){Ri=b,Mt.setAnimationLoop(b),b===null?Ci.stop():Ci.start()},Mt.addEventListener("sessionstart",fa),Mt.addEventListener("sessionend",_o),this.render=function(b,W){if(W!==void 0&&W.isCamera!==!0){fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(J===!0)return;tt!==null&&tt.renderStart(b,W);let rt=Mt.enabled===!0&&Mt.isPresenting===!0,j=$!==null&&(St===null||rt)&&$.begin(X,St);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&($===null||$.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(W),W=Mt.getCamera()),b.isScene===!0&&b.onBeforeRender(X,b,W,St),I=ft.get(b,T.length),I.init(W),I.state.textureUnits=le.getTextureUnits(),T.push(I),ke.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?$e.setFromArrayCamera(W):jt.setFromProjectionMatrix(ke,hi,W.reversedDepth),_n=this.localClippingEnabled,en=it.init(this.clippingPlanes,_n),D=Ut.get(b,y.length),D.init(),y.push(D),this.info.render.frame++,Mt.enabled===!0&&Mt.isPresenting===!0){let Ht=X.xr.getDepthSensingMesh();Ht!==null&&fr(Ht,W,-1/0,X.sortObjects)}fr(b,W,0,X.sortObjects),D.finish(),tt!==null&&tt.updateLights(I.state.lightsArray),X.sortObjects===!0&&D.sort(te,Me),Wt=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,Wt&&L.addToRenderList(D,b),this.info.autoReset===!0&&this.info.reset(),en===!0&&it.beginShadows();let K=I.state.shadowsArray;if(dt.render(K,b,W),en===!0&&it.endShadows(),(j&&$.hasRenderPass())===!1){let Ht=D.opaque,Nt=D.transmissive;if(I.setupLights(),W.isArrayCamera){let Bt=W.cameras;if(Nt.length>0)for(let $t=0,ce=Bt.length;$t<ce;$t++){let ge=Bt[$t];Pi(Ht,Nt,b,ge)}Wt&&L.render(b);for(let $t=0,ce=Bt.length;$t<ce;$t++){let ge=Bt[$t];gi(D,b,ge,ge.viewport)}}else Nt.length>0&&Pi(Ht,Nt,b,W),Wt&&L.render(b),gi(D,b,W)}St!==null&&ot===0&&(le.updateMultisampleRenderTarget(St),le.updateRenderTargetMipmap(St)),j&&$.end(X),b.isScene===!0&&b.onAfterRender(X,b,W),Pt.resetDefaultState(),ht=-1,xt=null,T.pop(),T.length>0?(I=T[T.length-1],le.setTextureUnits(I.state.textureUnits),en===!0&&it.setGlobalState(X.clippingPlanes,I.state.camera)):I=null,y.pop(),y.length>0?D=y[y.length-1]:D=null,tt!==null&&tt.renderEnd()};function fr(b,W,rt,j){if(b.visible===!1)return;if(b.layers.test(W.layers)){if(b.isGroup)rt=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(W);else if(b.isLight)I.pushLight(b),b.castShadow&&I.pushShadow(b);else if(b.isSprite){let Ht=W.isArrayCamera?$e:jt;if(!b.frustumCulled||b.intersectsFrustum(Ht)){j&&Qe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ke);let Nt=bt.update(b),Bt=b.material;Bt.visible&&D.push(b,Nt,Bt,rt,Qe.z,null,W)}}else if(b.isMesh||b.isLine||b.isPoints){let Ht=W.isArrayCamera?$e:jt;if(!b.frustumCulled||b.intersectsFrustum(Ht)){let Nt=bt.update(b),Bt=b.material;if(j&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Qe.copy(b.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),Qe.copy(Nt.boundingSphere.center)),Qe.applyMatrix4(b.matrixWorld).applyMatrix4(ke)),Array.isArray(Bt)){let $t=Nt.groups;for(let ce=0,ge=$t.length;ce<ge;ce++){let Yt=$t[ce],ue=Bt[Yt.materialIndex];ue&&ue.visible&&D.push(b,Nt,ue,rt,Qe.z,Yt,W)}}else Bt.visible&&D.push(b,Nt,Bt,rt,Qe.z,null,W)}}}let Ct=b.children;for(let Ht=0,Nt=Ct.length;Ht<Nt;Ht++)fr(Ct[Ht],W,rt,j)}function gi(b,W,rt,j){let{opaque:K,transmissive:Ct,transparent:Ht}=b;I.setupLightsView(rt),en===!0&&it.setGlobalState(X.clippingPlanes,rt),j&&Rt.viewport(vt.copy(j)),K.length>0&&Hn(K,W,rt),Ct.length>0&&Hn(Ct,W,rt),Ht.length>0&&Hn(Ht,W,rt),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function Pi(b,W,rt,j){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[j.id]===void 0){let Yt=Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[j.id]=new Qn(1,1,{generateMipmaps:!0,type:Yt?wi:Vn,minFilter:cs,samples:Math.max(4,Ue.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ie.workingColorSpace})}let Ct=I.state.transmissionRenderTarget[j.id],Ht=j.viewport||vt;Ct.setSize(Ht.z*X.transmissionResolutionScale,Ht.w*X.transmissionResolutionScale);let Nt=X.getRenderTarget(),Bt=X.getActiveCubeFace(),$t=X.getActiveMipmapLevel();X.setRenderTarget(Ct),X.getClearColor(pt),yt=X.getClearAlpha(),yt<1&&X.setClearColor(16777215,.5),X.clear(),Wt&&L.render(rt);let ce=X.toneMapping;X.toneMapping=Hi;let ge=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),I.setupLightsView(j),en===!0&&it.setGlobalState(X.clippingPlanes,j),Hn(b,rt,j),le.updateMultisampleRenderTarget(Ct),le.updateRenderTargetMipmap(Ct),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let ue=0,Oe=W.length;ue<Oe;ue++){let Ge=W[ue],{object:Ve,geometry:yn,material:Zt,group:vn}=Ge;if(Zt.side===zn&&Ve.layers.test(j.layers)){let Te=Zt.side;Zt.side=En,Zt.needsUpdate=!0,Tn(Ve,rt,j,yn,Zt,vn),Zt.side=Te,Zt.needsUpdate=!0,Yt=!0}}Yt===!0&&(le.updateMultisampleRenderTarget(Ct),le.updateRenderTargetMipmap(Ct))}X.setRenderTarget(Nt,Bt,$t),X.setClearColor(pt,yt),ge!==void 0&&(j.viewport=ge),X.toneMapping=ce}function Hn(b,W,rt){let j=W.isScene===!0?W.overrideMaterial:null;for(let K=0,Ct=b.length;K<Ct;K++){let Ht=b[K],{object:Nt,geometry:Bt,group:$t}=Ht,ce=Ht.material;ce.allowOverride===!0&&j!==null&&(ce=j),Nt.layers.test(rt.layers)&&Tn(Nt,W,rt,Bt,ce,$t)}}function Tn(b,W,rt,j,K,Ct){tt!==null&&K.isNodeMaterial&&tt.setObject(b,K),b.onBeforeRender(X,W,rt,j,K,Ct),b.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),K.onBeforeRender(X,W,rt,j,b,Ct),K.transparent===!0&&K.side===zn&&K.forceSinglePass===!1?(K.side=En,K.needsUpdate=!0,X.renderBufferDirect(rt,W,j,K,b,Ct),K.side=Fs,K.needsUpdate=!0,X.renderBufferDirect(rt,W,j,K,b,Ct),K.side=zn):X.renderBufferDirect(rt,W,j,K,b,Ct),b.onAfterRender(X,W,rt,j,K,Ct)}function ks(b){let W=0;for(let rt of b)rt.texture!==null&&W++;return W}function zs(b,W,rt){W.isScene!==!0&&(W=Un);let j=ne.get(b),K=I.state.lights,Ct=I.state.shadowsArray,Ht=K.state.version,Nt=gt.getParameters(b,K.state,Ct,W,rt,I.state.lightProbeGridArray),Bt=gt.getProgramCacheKey(Nt),$t=j.programs;j.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?W.environment:null,j.fog=W.fog;let ce=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;j.envMap=P.get(b.envMap||j.environment,ce),j.envMapRotation=j.environment!==null&&b.envMap===null?W.environmentRotation:b.envMapRotation,$t===void 0&&(b.addEventListener("dispose",Le),$t=new Map,j.programs=$t,j.programVariants=new Map);let ge=$t.get(Bt);if(ge!==void 0){if(j.currentProgram===ge&&j.lightsStateVersion===Ht)return pa(b,Nt),ge}else Nt.uniforms=gt.getUniforms(b),tt!==null&&b.isNodeMaterial&&tt.build(b,rt,Nt),b.onBeforeCompile(Nt,X),ge=gt.acquireProgram(Nt,Bt),$t.set(Bt,ge),j.uniforms=Nt.uniforms;let Yt=j.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Yt.clippingPlanes=it.uniform),pa(b,Nt),j.needsLights=ma(b),j.lightsStateVersion=Ht,j.needsLights&&(Yt.ambientLightColor.value=K.state.ambient,Yt.lightProbe.value=K.state.probe,Yt.sunLights.value=K.state.sun,Yt.sunLightShadows.value=K.state.sunShadow,Yt.directionalLights.value=K.state.directional,Yt.directionalLightShadows.value=K.state.directionalShadow,Yt.spotLights.value=K.state.spot,Yt.spotLightShadows.value=K.state.spotShadow,Yt.rectAreaLights.value=K.state.rectArea,Yt.ltc_1.value=K.state.rectAreaLTC1,Yt.ltc_2.value=K.state.rectAreaLTC2,Yt.pointLights.value=K.state.point,Yt.pointLightShadows.value=K.state.pointShadow,Yt.hemisphereLights.value=K.state.hemi,Yt.sunShadowMatrix.value=K.state.sunShadowMatrix,Yt.sunShadowCascade.value=K.state.sunShadowCascade,Yt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Yt.spotLightMatrix.value=K.state.spotLightMatrix,Yt.spotLightMap.value=K.state.spotLightMap,Yt.pointShadowMatrix.value=K.state.pointShadowMatrix),j.numLightProbeGrids=ks(I.state.lightProbeGridArray),j.currentProgram=ge,j.uniformsList=null,ge}function qn(b,W,rt,j,K){let Ct=ne.get(b),Ht=Ct.currentProgram.id+","+j+","+K,Nt=Ct.programVariants.get(Ht);return Nt===void 0?(Nt=zs(b,W,rt),Ct.programVariants.set(Ht,Nt)):(Ct.currentProgram=Nt,Ct.uniformsList=null,Ct.outputColorSpace=j,Ct.toneMapping=K),Nt}function pr(b){if(b.uniformsList===null){let W=b.currentProgram.getUniforms();b.uniformsList=ca.seqWithValue(W.seq,b.uniforms)}return b.uniformsList}function pa(b,W){let rt=ne.get(b);rt.outputColorSpace=W.outputColorSpace,rt.batching=W.batching,rt.batchingColor=W.batchingColor,rt.instancing=W.instancing,rt.instancingColor=W.instancingColor,rt.instancingMorph=W.instancingMorph,rt.skinning=W.skinning,rt.morphTargets=W.morphTargets,rt.morphNormals=W.morphNormals,rt.morphColors=W.morphColors,rt.morphTargetsCount=W.morphTargetsCount,rt.numClippingPlanes=W.numClippingPlanes,rt.numIntersection=W.numClipIntersection,rt.vertexAlphas=W.vertexAlphas,rt.vertexTangents=W.vertexTangents,rt.toneMapping=W.toneMapping}function mr(b,W,rt,j,K){W.isScene!==!0&&(W=Un),le.resetTextureUnits();let Ct=W.fog,Ht=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?W.environment:null,Nt=St===null?X.outputColorSpace:St.isXRRenderTarget===!0?St.texture.colorSpace:Ie.workingColorSpace,Bt=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,$t=P.get(j.envMap||Ht,Bt),ce=j.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,ge=!!rt.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Yt=!!rt.morphAttributes.position,ue=!!rt.morphAttributes.normal,Oe=!!rt.morphAttributes.color,Ge=Hi;j.toneMapped&&(St===null||St.isXRRenderTarget===!0)&&(Ge=X.toneMapping);let Ve=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,yn=Ve!==void 0?Ve.length:0,Zt=ne.get(j),vn=I.state.lights;if(en===!0&&(_n===!0||b!==xt)){let Ze=b===xt&&j.id===ht;it.setState(j,b,Ze)}let Te=!1,Ii=!1;j.version===Zt.__version?Zt.needsLights&&Zt.lightsStateVersion!==vn.state.version||K.isBatchedMesh&&Zt.batching===!1||!K.isBatchedMesh&&Zt.batching===!0||K.isBatchedMesh&&Zt.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Zt.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Zt.instancing===!1||!K.isInstancedMesh&&Zt.instancing===!0||K.isSkinnedMesh&&Zt.skinning===!1||!K.isSkinnedMesh&&Zt.skinning===!0||K.isInstancedMesh&&Zt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Zt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Zt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Zt.instancingMorph===!1&&K.morphTexture!==null||Zt.envMap!==$t||j.fog===!0&&Zt.fog!==Ct||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==it.numPlanes||Zt.numIntersection!==it.numIntersection)||Zt.vertexAlphas!==ce||Zt.vertexTangents!==ge||Zt.morphTargets!==Yt||Zt.morphNormals!==ue||Zt.morphColors!==Oe||Zt.morphTargetsCount!==yn||Zt.numLightProbeGrids!==ks(I.state.lightProbeGridArray)?Te=!0:(Zt.outputColorSpace!==Nt||Zt.toneMapping!==Ge)&&(Ii=!0):(Te=!0,Zt.__version=j.version);let Mn=Zt.currentProgram;(Te===!0||Ii===!0)&&(Mn=Ii===!0?qn(j,W,K,Nt,Ge):zs(j,W,K),tt&&j.isNodeMaterial&&tt.onUpdateProgram(j,Mn,Zt));let gr=!1,Li=!1,ii=!1,Ae=Mn.getUniforms(),dn=Zt.uniforms;if(Rt.useProgram(Mn.program)&&(gr=!0,Li=!0,ii=!0),j.id!==ht&&(ht=j.id,Li=!0),gr||xt!==b){Rt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Ae.setValue(k,"projectionMatrix",b.projectionMatrix),Ae.setValue(k,"viewMatrix",b.matrixWorldInverse);let nn=Ae.map.cameraPosition;nn!==void 0&&nn.setValue(k,wn.setFromMatrixPosition(b.matrixWorld)),Ue.logarithmicDepthBuffer&&Ae.setValue(k,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ae.setValue(k,"isOrthographic",b.isOrthographicCamera===!0),xt!==b&&(xt=b,Li=!0,ii=!0)}if(Zt.needsLights&&(vn.state.sunShadowMap.length>0&&Ae.setValue(k,"sunShadowMap",vn.state.sunShadowMap,le),vn.state.directionalShadowMap.length>0&&Ae.setValue(k,"directionalShadowMap",vn.state.directionalShadowMap,le),vn.state.spotShadowMap.length>0&&Ae.setValue(k,"spotShadowMap",vn.state.spotShadowMap,le),vn.state.pointShadowMap.length>0&&Ae.setValue(k,"pointShadowMap",vn.state.pointShadowMap,le)),K.isSkinnedMesh){Ae.setOptional(k,K,"bindMatrix"),Ae.setOptional(k,K,"bindMatrixInverse");let Ze=K.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),Ae.setValue(k,"boneTexture",Ze.boneTexture,le))}K.isBatchedMesh&&(Ae.setOptional(k,K,"batchingTexture"),Ae.setValue(k,"batchingTexture",K._matricesTexture,le),Ae.setOptional(k,K,"batchingIdTexture"),Ae.setValue(k,"batchingIdTexture",K._indirectTexture,le),Ae.setOptional(k,K,"batchingColorTexture"),K._colorsTexture!==null&&Ae.setValue(k,"batchingColorTexture",K._colorsTexture,le));let An=rt.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0)&&st.update(K,rt,Mn),(Li||Zt.receiveShadow!==K.receiveShadow)&&(Zt.receiveShadow=K.receiveShadow,Ae.setValue(k,"receiveShadow",K.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&W.environment!==null&&(dn.envMapIntensity.value=W.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=Hy()),Li){if(Ae.setValue(k,"toneMappingExposure",X.toneMappingExposure),Zt.needsLights&&Hs(dn,ii),Ct&&j.fog===!0&&It.refreshFogUniforms(dn,Ct),It.refreshMaterialUniforms(dn,j,kt,se,I.state.transmissionRenderTarget[b.id]),Zt.needsLights&&Zt.numLightProbeGrids>0){let Ze=R,nn=0;for(let Gn of I.state.lightProbeGridArray)Gn.texture!==null&&(Ze.textures[nn]=Gn.texture,Ze.min[nn]=Gn.boundingBox.min,Ze.max[nn]=Gn.boundingBox.max,Ze.resolution[nn]=Gn.resolution,nn++);for(let Gn in Ze)Ze[Gn].length=nn;dn.probesSH.value=Ze.textures,dn.probesMin.value=Ze.min,dn.probesMax.value=Ze.max,dn.probesResolution.value=Ze.resolution}ca.upload(k,pr(Zt),dn,le)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(ca.upload(k,pr(Zt),dn,le),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ae.setValue(k,"center",K.center),Ae.setValue(k,"modelViewMatrix",K.modelViewMatrix),Ae.setValue(k,"normalMatrix",K.normalMatrix),Ae.setValue(k,"modelMatrix",K.matrixWorld),j.uniformsGroups!==void 0){let Ze=j.uniformsGroups;for(let nn=0,Gn=Ze.length;nn<Gn;nn++){let Gs=Ze[nn];Tt.update(Gs,Mn),Tt.bind(Gs,Mn)}}return Mn}function Hs(b,W){b.ambientLightColor.needsUpdate=W,b.lightProbe.needsUpdate=W,b.sunLights.needsUpdate=W,b.sunLightShadows.needsUpdate=W,b.directionalLights.needsUpdate=W,b.directionalLightShadows.needsUpdate=W,b.pointLights.needsUpdate=W,b.pointLightShadows.needsUpdate=W,b.spotLights.needsUpdate=W,b.spotLightShadows.needsUpdate=W,b.rectAreaLights.needsUpdate=W,b.hemisphereLights.needsUpdate=W}function ma(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return ut},this.getActiveMipmapLevel=function(){return ot},this.getRenderTarget=function(){return St},this.setRenderTargetTextures=function(b,W,rt){let j=ne.get(b);j.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),ne.get(b.texture).__webglTexture=W,ne.get(b.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:rt,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,W){let rt=ne.get(b);rt.__webglFramebuffer=W,rt.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(b,W=0,rt=0){St=b,ut=W,ot=rt;let j=null,K=!1,Ct=!1;if(b){let Nt=ne.get(b);if(Nt.__useDefaultFramebuffer!==void 0){Rt.bindFramebuffer(k.FRAMEBUFFER,Nt.__webglFramebuffer),vt.copy(b.viewport),Qt.copy(b.scissor),me=b.scissorTest,Rt.viewport(vt),Rt.scissor(Qt),Rt.setScissorTest(me),ht=-1;return}else if(Nt.__webglFramebuffer===void 0)le.setupRenderTarget(b);else if(Nt.__hasExternalTextures)le.rebindTextures(b,ne.get(b.texture).__webglTexture,ne.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let ce=b.depthTexture;if(Nt.__boundDepthTexture!==ce){if(ce!==null&&ne.has(ce)&&(b.width!==ce.image.width||b.height!==ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(b)}}let Bt=b.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(Ct=!0);let $t=ne.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray($t[W])?j=$t[W][rt]:j=$t[W],K=!0):b.samples>0&&le.useMultisampledRTT(b)===!1?j=ne.get(b).__webglMultisampledFramebuffer:Array.isArray($t)?j=$t[rt]:j=$t,vt.copy(b.viewport),Qt.copy(b.scissor),me=b.scissorTest}else vt.copy(re).multiplyScalar(kt).floor(),Qt.copy(Se).multiplyScalar(kt).floor(),me=zt;if(rt!==0&&(j=lt),Rt.bindFramebuffer(k.FRAMEBUFFER,j)&&Rt.drawBuffers(b,j),Rt.viewport(vt),Rt.scissor(Qt),Rt.setScissorTest(me),K){let Nt=ne.get(b.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+W,Nt.__webglTexture,rt)}else if(Ct){let Nt=W;for(let Bt=0;Bt<b.textures.length;Bt++){let $t=ne.get(b.textures[Bt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Bt,$t.__webglTexture,rt,Nt)}}else if(b!==null&&rt!==0){let Nt=ne.get(b.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Nt.__webglTexture,rt)}ht=-1};function ds(b){let W=ne.get(b);return(W.__readFormat!==b.format||W.__readType!==b.type)&&(W.__readFormat=b.format,W.__readType=b.type,W.__formatReadable=Ue.textureFormatReadable(b.format),W.__typeReadable=Ue.textureTypeReadable(b.type)),W}this.readRenderTargetPixels=function(b,W,rt,j,K,Ct,Ht,Nt=0){if(!(b&&b.isWebGLRenderTarget)){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=ne.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ht!==void 0&&(Bt=Bt[Ht],Array.isArray(Bt)&&(Bt=Bt[0])),Bt){Rt.bindFramebuffer(k.FRAMEBUFFER,Bt);try{let $t=b.textures[Nt],ce=$t.format,ge=$t.type;b.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Nt);let Yt=ds($t);if(Yt.__formatReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Yt.__typeReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=b.width-j&&rt>=0&&rt<=b.height-K&&k.readPixels(W,rt,j,K,wt.convert(ce),wt.convert(ge),Ct)}finally{let $t=St!==null?ne.get(St).__webglFramebuffer:null;Rt.bindFramebuffer(k.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(b,W,rt,j,K,Ct,Ht,Nt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=ne.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ht!==void 0&&(Bt=Bt[Ht],Array.isArray(Bt)&&(Bt=Bt[0])),Bt)if(W>=0&&W<=b.width-j&&rt>=0&&rt<=b.height-K){Rt.bindFramebuffer(k.FRAMEBUFFER,Bt);let $t=b.textures[Nt],ce=$t.format,ge=$t.type;b.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Nt);let Yt=ds($t);if(Yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ue=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ue),k.bufferData(k.PIXEL_PACK_BUFFER,Ct.byteLength,k.STREAM_READ),k.readPixels(W,rt,j,K,wt.convert(ce),wt.convert(ge),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let Oe=St!==null?ne.get(St).__webglFramebuffer:null;Rt.bindFramebuffer(k.FRAMEBUFFER,Oe);let Ge=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await wf(k,Ge,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ue),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ct),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(ue),k.deleteSync(Ge),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,W=null,rt=0){let j=Math.pow(2,-rt),K=Math.floor(b.image.width*j),Ct=Math.floor(b.image.height*j),Ht=W!==null?W.x:0,Nt=W!==null?W.y:0;le.setTexture2D(b,0),k.copyTexSubImage2D(k.TEXTURE_2D,rt,0,0,Ht,Nt,K,Ct),Rt.unbindTexture()},this.copyTextureToTexture=function(b,W,rt=null,j=null,K=0,Ct=0){let Ht,Nt,Bt,$t,ce,ge,Yt,ue,Oe,Ge=b.isCompressedTexture?b.mipmaps[Ct]:b.image;if(rt!==null)Ht=rt.max.x-rt.min.x,Nt=rt.max.y-rt.min.y,Bt=rt.isBox3?rt.max.z-rt.min.z:1,$t=rt.min.x,ce=rt.min.y,ge=rt.isBox3?rt.min.z:0;else{let Ae=Math.pow(2,-K);Ht=Math.floor(Ge.width*Ae),Nt=Math.floor(Ge.height*Ae),b.isDataArrayTexture?Bt=Ge.depth:b.isData3DTexture?Bt=Math.floor(Ge.depth*Ae):Bt=1,$t=0,ce=0,ge=0}j!==null?(Yt=j.x,ue=j.y,Oe=j.z):(Yt=0,ue=0,Oe=0);let Ve=wt.convert(W.format),yn=wt.convert(W.type),Zt;W.isData3DTexture?(le.setTexture3D(W,0),Zt=k.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(le.setTexture2DArray(W,0),Zt=k.TEXTURE_2D_ARRAY):(le.setTexture2D(W,0),Zt=k.TEXTURE_2D),Rt.activeTexture(k.TEXTURE0),Rt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,W.flipY),Rt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Rt.pixelStorei(k.UNPACK_ALIGNMENT,W.unpackAlignment);let vn=Rt.getParameter(k.UNPACK_ROW_LENGTH),Te=Rt.getParameter(k.UNPACK_IMAGE_HEIGHT),Ii=Rt.getParameter(k.UNPACK_SKIP_PIXELS),Mn=Rt.getParameter(k.UNPACK_SKIP_ROWS),gr=Rt.getParameter(k.UNPACK_SKIP_IMAGES);Rt.pixelStorei(k.UNPACK_ROW_LENGTH,Ge.width),Rt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ge.height),Rt.pixelStorei(k.UNPACK_SKIP_PIXELS,$t),Rt.pixelStorei(k.UNPACK_SKIP_ROWS,ce),Rt.pixelStorei(k.UNPACK_SKIP_IMAGES,ge);let Li=b.isDataArrayTexture||b.isData3DTexture,ii=W.isDataArrayTexture||W.isData3DTexture;if(b.isDepthTexture){let Ae=ne.get(b),dn=ne.get(W),An=ne.get(Ae.__renderTarget),Ze=ne.get(dn.__renderTarget);Rt.bindFramebuffer(k.READ_FRAMEBUFFER,An.__webglFramebuffer),Rt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let nn=0;nn<Bt;nn++)Li&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ne.get(b).__webglTexture,K,ge+nn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ne.get(W).__webglTexture,Ct,Oe+nn)),k.blitFramebuffer($t,ce,$t+Ht,ce+Nt,Yt,ue,Yt+Ht,ue+Nt,k.DEPTH_BUFFER_BIT,k.NEAREST);Rt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(K!==0||b.isRenderTargetTexture||ne.has(b)){let Ae=ne.get(b),dn=ne.get(W);Rt.bindFramebuffer(k.READ_FRAMEBUFFER,H),Rt.bindFramebuffer(k.DRAW_FRAMEBUFFER,at);for(let An=0;An<Bt;An++)Li?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ae.__webglTexture,K,ge+An):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ae.__webglTexture,K),ii?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,dn.__webglTexture,Ct,Oe+An):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,dn.__webglTexture,Ct),K!==0?k.blitFramebuffer($t,ce,$t+Ht,ce+Nt,Yt,ue,Yt+Ht,ue+Nt,k.COLOR_BUFFER_BIT,k.NEAREST):ii?k.copyTexSubImage3D(Zt,Ct,Yt,ue,Oe+An,$t,ce,Ht,Nt):k.copyTexSubImage2D(Zt,Ct,Yt,ue,$t,ce,Ht,Nt);Rt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ii?b.isDataTexture||b.isData3DTexture?k.texSubImage3D(Zt,Ct,Yt,ue,Oe,Ht,Nt,Bt,Ve,yn,Ge.data):W.isCompressedArrayTexture?k.compressedTexSubImage3D(Zt,Ct,Yt,ue,Oe,Ht,Nt,Bt,Ve,Ge.data):k.texSubImage3D(Zt,Ct,Yt,ue,Oe,Ht,Nt,Bt,Ve,yn,Ge):b.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Ct,Yt,ue,Ht,Nt,Ve,yn,Ge.data):b.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Ct,Yt,ue,Ge.width,Ge.height,Ve,Ge.data):k.texSubImage2D(k.TEXTURE_2D,Ct,Yt,ue,Ht,Nt,Ve,yn,Ge);Rt.pixelStorei(k.UNPACK_ROW_LENGTH,vn),Rt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Te),Rt.pixelStorei(k.UNPACK_SKIP_PIXELS,Ii),Rt.pixelStorei(k.UNPACK_SKIP_ROWS,Mn),Rt.pixelStorei(k.UNPACK_SKIP_IMAGES,gr),Ct===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&k.generateMipmap(Zt),Rt.unbindTexture()},this.initRenderTarget=function(b){ne.get(b).__webglFramebuffer===void 0&&le.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?le.setTextureCube(b,0):b.isData3DTexture?le.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?le.setTexture2DArray(b,0):le.setTexture2D(b,0),Rt.unbindTexture()},this.resetState=function(){ut=0,ot=0,St=null,Rt.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ie._getUnpackColorSpace()}};var up={type:"change"},Pu={type:"start"},fp={type:"end"},Fc=new Cs,dp=new $n,Vy=Math.cos(70*fu.DEG2RAD),xn=new G,Wn=2*Math.PI,Be={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Cu=1e-6,Bc=class extends so{constructor(t,e=null){super(t,e),this.state=Be.NONE,this.target=new G,this.cursor=new G,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Us.ROTATE,MIDDLE:Us.DOLLY,RIGHT:Us.PAN},this.touches={ONE:Os.ROTATE,TWO:Os.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new G,this._lastQuaternion=new jn,this._lastTargetPosition=new G,this._quat=new jn().setFromUnitVectors(t.up,new G(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ia,this._sphericalDelta=new ia,this._scale=1,this._panOffset=new G,this._rotateStart=new qt,this._rotateEnd=new qt,this._rotateDelta=new qt,this._panStart=new qt,this._panEnd=new qt,this._panDelta=new qt,this._dollyStart=new qt,this._dollyEnd=new qt,this._dollyDelta=new qt,this._dollyDirection=new G,this._mouse=new qt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Xy.bind(this),this._onPointerDown=Wy.bind(this),this._onPointerUp=qy.bind(this),this._onContextMenu=Qy.bind(this),this._onMouseWheel=Jy.bind(this),this._onKeyDown=$y.bind(this),this._onTouchStart=Ky.bind(this),this._onTouchMove=jy.bind(this),this._onMouseDown=Yy.bind(this),this._onMouseMove=Zy.bind(this),this._interceptControlDown=tv.bind(this),this._interceptControlUp=ev.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Be.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(up),this.update(),this.state=Be.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;xn.copy(e).sub(this.target),xn.applyQuaternion(this._quat),this._spherical.setFromVector3(xn),this.autoRotate&&this.state===Be.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Wn:n>Math.PI&&(n-=Wn),s<-Math.PI?s+=Wn:s>Math.PI&&(s-=Wn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(xn.setFromSpherical(this._spherical),xn.applyQuaternion(this._quatInverse),e.copy(this.target).add(xn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let l=xn.length();a=this._clampDistance(l*this._scale);let c=l-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let l=new G(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let u=new G(this._mouse.x,this._mouse.y,0);u.unproject(this.object),this.object.position.sub(u).add(l),this.object.updateMatrixWorld(),a=xn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Fc.origin.copy(this.object.position),Fc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Fc.direction))<Vy?this.object.lookAt(this.target):(dp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Fc.intersectPlane(dp,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Cu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Cu||this._lastTargetPosition.distanceToSquared(this.target)>Cu?(this.dispatchEvent(up),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Wn/60*this.autoRotateSpeed*t:Wn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){xn.setFromMatrixColumn(e,0),xn.multiplyScalar(-t),this._panOffset.add(xn)}_panUp(t,e){this.screenSpacePanning===!0?xn.setFromMatrixColumn(e,1):(xn.setFromMatrixColumn(e,0),xn.crossVectors(this.object.up,xn)),xn.multiplyScalar(t),this._panOffset.add(xn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;xn.copy(s).sub(this.target);let r=xn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,l=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Wn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Wn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Wn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Wn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,l=(t.pageY+e.y)*.5;this._updateZoomParameters(a,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new qt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Wy(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Xy(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function qy(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(fp),this.state=Be.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Yy(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Us.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Be.DOLLY;break;case Us.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Be.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Be.ROTATE}break;case Us.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Be.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Be.PAN}break;default:this.state=Be.NONE}this.state!==Be.NONE&&this.dispatchEvent(Pu)}function Zy(i){switch(this.state){case Be.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Be.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Be.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Jy(i){this.enabled===!1||this.enableZoom===!1||this.state!==Be.NONE||(i.preventDefault(),this.dispatchEvent(Pu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(fp))}function $y(i){this.enabled!==!1&&this._handleKeyDown(i)}function Ky(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Os.ROTATE:if(this.enableRotate===!1){this.state=Be.NONE;break}this._handleTouchStartRotate(i),this.state=Be.TOUCH_ROTATE;break;case Os.PAN:if(this.enablePan===!1){this.state=Be.NONE;break}this._handleTouchStartPan(i),this.state=Be.TOUCH_PAN;break;default:this.state=Be.NONE}break;case 2:switch(this.touches.TWO){case Os.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Be.TOUCH_DOLLY_PAN;break;case Os.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Be.TOUCH_DOLLY_ROTATE;break;default:this.state=Be.NONE}break;default:this.state=Be.NONE}this.state!==Be.NONE&&this.dispatchEvent(Pu)}function jy(i){switch(this._trackPointer(i),this.state){case Be.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Be.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Be.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Be.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Be.NONE}}function Qy(i){this.enabled!==!1&&i.preventDefault()}function tv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ev(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var nv=`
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
.grel .tourcap .wbk:empty{display:none}.grel .tourcap .wbk{margin:6px 0 0;padding:6px 0 0;border-top:1px solid #eee;font-size:14px;line-height:1.45;color:#333}.grel .tourcap .wb1{margin:2px 0}.grel .tourcap .wbl{font-size:12px;font-weight:700;letter-spacing:.12em;color:#111;margin-right:5px}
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
.grleg .grlf>summary{cursor:pointer;font-size:12.5px;color:#666;text-decoration:underline;margin:2px 0}`;function Je(i,t){let e=i*374761393+t*668265263;return e=(e^e>>>13)*1274126177,((e^e>>>16)>>>0)/4294967295}function Xn(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),l=r*r*(3-2*r),c=Je(e,n),u=Je(e+1,n),d=Je(e,n+1),f=Je(e+1,n+1);return c+(u-c)*a+(d-c)*l+(c-u-d+f)*a*l}function ni(i,t,e=5){let n=0,s=.5,r=1;for(let a=0;a<e;a++)n+=s*Xn(i*r,t*r),r*=2.03,s*=.5;return n}function iv(i,t,e=4){let n=0,s=.5,r=1;for(let a=0;a<e;a++){let l=1-Math.abs(Xn(i*r,t*r)*2-1);n+=s*l*l,r*=2.1,s*=.5}return n}var ve=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},un=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e];function sv(i,t){let[e,n,s]=i.map(v=>v/255),r=Math.max(e,n,s),a=Math.min(e,n,s),l=(r+a)/2,c=0,u=0,d=r-a;d>1e-6&&(c=l>.5?d/(2-r-a):d/(r+a),u=r===e?(n-s)/d+(n<s?6:0):r===n?(s-e)/d+2:(e-n)/d+4,u/=6),c=Math.min(1,c*1.5+.08),l=t?Math.min(.36,Math.max(.24,l)):Math.min(.62,Math.max(.42,l));let f=l<.5?l*(1+c):l+c-l*c,p=2*l-f,m=v=>(v=(v+1)%1,v<1/6?p+(f-p)*6*v:v<.5?f:v<2/3?p+(f-p)*(2/3-v)*6:p);return[m(u+1/3)*255,m(u)*255,m(u-1/3)*255]}var kc=new Map;function rv(i){let t=0;for(let e=0;e<i.hn.length;e+=97)t+=i.hn[e]*(e+1);return i.VX+","+i.VY+","+i.notes.length+","+t.toFixed(4)+","+i.notes.map(e=>e.k+":"+e.e+":"+Math.round(e.x)+":"+Math.round(e.y)).join(";")}function pp(i,t){if(!document.getElementById("gsm-relcss")){let o=document.createElement("style");o.id="gsm-relcss",o.textContent=nv,document.head.appendChild(o)}let e=t.VX,n=t.VY,s=t.CX,r=t.CY,a=(e-1)*s,l=(n-1)*r,c=58,u=.45,d=t.place||null,f=document.createElement("div");f.className="grel pnet",i.appendChild(f);let p=document.createElement("div");p.className="lbs",f.appendChild(p);let m=document.createElement("div");m.className="attr",m.style.display="none",m.textContent="Imagery \xA9 Esri, Maxar, Earthstar Geographics, and the GIS User Community \xB7 Powered by Esri",f.appendChild(m);let v=document.createElement("div");v.className="busy",v.textContent="Building the landscape\u2026",f.appendChild(v);let w=document.createElement("div");w.className="grbrand",w.innerHTML="<b>THE BEAR CANYON METHOD</b> \xB7 BY OPERATIONAL COHERENCE",i.appendChild(w);let g=document.createElement("div");g.className="grleg",i.appendChild(g);function x(o,h,_){let S=Math.max(0,Math.min(e-1.001,h/s)),E=Math.max(0,Math.min(n-1.001,_/r)),C=S|0,U=E|0,O=S-C,V=E-U,B=(F,Z)=>o[Z*e+F];return B(C,U)*(1-O)*(1-V)+B(C+1,U)*O*(1-V)+B(C,U+1)*(1-O)*V+B(C+1,U+1)*O*V}let A=12,N=28,R=24,D=65,I=(t.notes||[]).filter(o=>o.e!=null),y=(o,h)=>{let _=1e9;for(let S of I){let E=(S.x-o)**2+(S.y-h)**2;E<_&&(_=E)}return Math.sqrt(_)},T=220,$=Math.max(2,Math.round(T*l/a)),X=new Float32Array(T*$);if(!d&&I.length)for(let o=0;o<$;o++)for(let h=0;h<T;h++)X[o*T+h]=y(h/(T-1)*a,o/($-1)*l);let J=(o,h)=>{let _=Math.max(0,Math.min(T-1.001,o/a*(T-1))),S=Math.max(0,Math.min($-1.001,h/l*($-1))),E=_|0,C=S|0,U=_-E,O=S-C,V=(B,F)=>X[F*T+B];return V(E,C)*(1-U)*(1-O)+V(E+1,C)*U*(1-O)+V(E,C+1)*(1-U)*O+V(E+1,C+1)*U*O},tt=(o,h)=>d||!I.length?1:1-ve(A,N,J(o,h)),lt=(o,h)=>d||!I.length?1:1-ve(R,D,J(o,h)),H=0;if(!d)if(t.__hneu!=null)H=t.__hneu;else{let o=Array.from(t.hn).sort((h,_)=>h-_);H=o[o.length>>1]}let at=(o,h)=>{let _=x(t.hn,o,h)*c;if(d)return _;let S=lt(o,h);return S>.999?_:_*S+(H*c+(ni(o*.02+40,h*.02-9,3)-.5)*9)*(1-S)},ut=d?156543.03392*Math.cos(Math.atan(Math.sinh(Math.PI*(1-2*(d.Y0+l/2/d.k)/256))))/d.k:1,ot=d&&d.elev&&d.elev.hi>d.elev.lo?(d.elev.hi-d.elev.lo)/ut:0,St=ot?Math.max(1,Math.min(2.5,140/ot)):2.5,ht=St>1.05?"with heights exaggerated "+Math.round(St*10)/10+"\xD7 so its slopes and benches show":"true to scale";function xt(o,h){let _=Math.floor(o),S=Math.floor(h),E=9,C=9,U=0;for(let O=-1;O<=1;O++)for(let V=-1;V<=1;V++){let B=_+O,F=S+V,Z=B+Je(B,F)-o,Y=F+Je(F+71,B+13)-h,q=Z*Z+Y*Y;q<E?(C=E,E=q,U=Je(B+5,F+3)):q<C&&(C=q)}return[Math.sqrt(E),Math.sqrt(C),U]}let vt=6,Qt=(o,h,_)=>{let S=_/vt+o*.025-h*.012+(ni(o*.05+11,h*.05,3)-.5)*1.8;return S+.3*Math.sin(S*2.1+1.3)+.12*Math.sin(S*4.7)};function me(o,h){if(d)return d.elev?d.elev(o,h)/ut*St:0;let _=.6,S=(at(o+_,h)-at(o-_,h))/(2*_),E=(at(o,h+_)-at(o,h-_))/(2*_),C=Math.hypot(S,E),U=ve(.25,1.1,C),O=C>1e-4?-E/C:1,V=C>1e-4?S/C:0,B=o*O+h*V,F=(o*S+h*E)/(C||1),Z=(iv(B*.18+Xn(o*.04,h*.04)*2,F*.025,3)-.4)*1.6*U,Y=at(o,h),q=Qt(o,h,Y),Q=Math.floor(q),et=q-Q,z=.2+.8*ve(.55,.7,Je(Q+77,31)*.6+Xn(o*.035+Q*1.7,h*.035-Q*.9)*.7),mt=ve(.5,1.25,C)*ve(.2,.45,ni(B*.07+Q*3.7,F*.05+5,3)),Et=(ve(.68,.9,et)-et+.29)*vt*.95*mt*z;return Y+Z*(1-.5*mt)+Et+(ni(o*.08+3,h*.08+7,4)-.5)*1.1*(1-.8*mt)+(ni(o*.35,h*.35,3)-.5)*.3*(1-.6*mt)}let pt=d?2:3,yt=pt*(e-1)+1,Dt=pt*(n-1)+1,se=rv(t),kt=kc.has(se),te=kc.get(se)||{},Me=te.hGrid||new Float32Array(yt*Dt),re=1e9;if(!te.hGrid)for(let o=0;o<Dt;o++)for(let h=0;h<yt;h++){let _=me(h/(yt-1)*a,o/(Dt-1)*l);Me[o*yt+h]=_}for(let o=0;o<Me.length;o++)Me[o]<re&&(re=Me[o]);te.hGrid=Me,kc.set(se,te);let Se=re-7;function zt(o,h){let _=Math.max(0,Math.min(yt-1.001,o/a*(yt-1))),S=Math.max(0,Math.min(Dt-1.001,h/l*(Dt-1))),E=_|0,C=S|0,U=_-E,O=S-C,V=(B,F)=>Me[F*yt+B];return V(E,C)*(1-U)*(1-O)+V(E+1,C)*U*(1-O)+V(E,C+1)*(1-U)*O+V(E+1,C+1)*U*O}let jt=t.emo.length,$e=t.emo.map(o=>/accept/i.test(o[0])?0:/indiff/i.test(o[0])?1:/distrust/i.test(o[0])?2:/aggress/i.test(o[0])?3:4),en=$e.indexOf(4),_n=t.notes.filter(o=>o.e!=null),ke=t.emo.map((o,h)=>sv(o[1],h===en)),wn=$e.indexOf(1),Qe=[];if(wn>=0&&!d){let o=_n.filter(E=>E.e===wn),h=o.map((E,C)=>C),_=E=>h[E]===E?E:h[E]=_(h[E]),S=[];for(let E=0;E<o.length;E++)for(let C=E+1;C<o.length;C++)S.push([Math.hypot(o[E].x-o[C].x,o[E].y-o[C].y),E,C]);S.sort((E,C)=>E[0]-C[0]).forEach(([E,C,U])=>{E>95||_(C)===_(U)||(h[_(C)]=_(U),Qe.push([o[C].x,o[C].y,o[U].x,o[U].y]))})}let Un=(o,h)=>{let _=0;return Qe.forEach(([S,E,C,U])=>{let O=C-S,V=U-E,B=Math.max(0,Math.min(1,((o-S)*O+(h-E)*V)/(O*O+V*V||1))),F=(S+B*O-o)**2+(E+B*V-h)**2;_+=2.4*Math.exp(-F/(2*8*8))}),_},Wt={w:150};Wt.h=Math.round(Wt.w*l/a),Wt.a=new Float32Array(Wt.w*Wt.h*(jt+3));for(let o=0;o<Wt.h;o++)for(let h=0;h<Wt.w;h++){let _=h/(Wt.w-1)*a,S=o/(Wt.h-1)*l,E=new Float32Array(jt),C=(o*Wt.w+h)*(jt+3);_n.forEach(et=>{E[et.e]+=Math.exp(-((et.x-_)**2+(et.y-S)**2)/(2*26*26))}),Qe.length&&(E[wn]+=Un(_,S));let U=0,O=0;for(let et=0;et<jt;et++){let z=(E[et]*(et===en?1.6:1))**2.2;Wt.a[C+et]=z,O+=z,U+=E[et]}for(let et=0;et<jt;et++)Wt.a[C+et]/=O||1;Wt.a[C+jt]=ve(.04,.5,U),Wt.a[C+jt+2]=Qe.length?ve(.9,2,Un(_,S)):0;let V=[...E.keys()].sort((et,z)=>E[z]-E[et]),B=V[0],F=V[1],Z=E[B],Y=E[F];Wt.a[C+jt+1]=Math.abs($e[B]-$e[F])<2||$e[B]===1||$e[F]===1||Y<.03?0:ve(.22,.42,Y/(Z+Y));let q=-1,Q=0;if(_n.forEach(et=>{let z=Math.exp(-((et.x-_)**2+(et.y-S)**2)/128);z>Q&&(Q=z,q=et.e)}),q>=0){let et=ve(.25,.7,Q)*(1-Wt.a[C+q]);if(et>.001){for(let z=0;z<jt;z++)Wt.a[C+z]=Wt.a[C+z]*(1-et)+(z===q?et:0);Wt.a[C+jt+1]*=1-et,q!==wn&&(Wt.a[C+jt+2]*=1-et),Wt.a[C+jt]=Math.max(Wt.a[C+jt],et)}}{let et=tt(_,S);Wt.a[C+jt]*=et,Wt.a[C+jt+1]*=et}}function On(o,h){let _=Math.min(Wt.w-1.001,o/a*(Wt.w-1)),S=Math.min(Wt.h-1.001,h/l*(Wt.h-1)),E=_|0,C=S|0,U=_-E,O=S-C,V=(Z,Y,q)=>Wt.a[(Y*Wt.w+Z)*(jt+3)+q],B=Z=>V(E,C,Z)*(1-U)*(1-O)+V(E+1,C,Z)*U*(1-O)+V(E,C+1,Z)*(1-U)*O+V(E+1,C+1,Z)*U*O,F=[0,0,0];for(let Z=0;Z<jt;Z++){let Y=B(Z);F=[F[0]+ke[Z][0]*Y,F[1]+ke[Z][1]*Y,F[2]+ke[Z][2]*Y]}return[F,B(jt),B(jt+1),B(jt+2)]}let k=d?2560:1600,we=Math.round(k*l/a),Ce=t.__into||null,Ue=Ce?Ce.tcv:te.tcv||document.createElement("canvas");!Ce&&!te.tcv&&(Ue.width=k,Ue.height=we);let Rt=d?null:Ce?Ce.ncv:te.ncv||document.createElement("canvas");Rt&&!Ce&&!te.ncv&&(Rt.width=k,Rt.height=we);let qe=d?null:Ce?Ce.mcv:te.mcv||document.createElement("canvas");qe&&!Ce&&!te.mcv&&(qe.width=k,qe.height=we);let ne=pt,le=Math.floor((yt-1)/ne)+1,P=Math.floor((Dt-1)/ne)+1,M=te.hao||new Float32Array(le*P);if(!d&&!te.hao)for(let o=0;o<P;o++)for(let h=0;h<le;h++){let _=Math.min(a,h*ne/(yt-1)*a),S=Math.min(l,o*ne/(Dt-1)*l),E=zt(_,S),C=0;for(let U=0;U<8;U++){let O=U*Math.PI/4+.3,V=Math.cos(O),B=Math.sin(O),F=0;for(let Z of[1.5,3,5,8,12,17,24]){let Y=_+V*Z,q=S+B*Z;if(Y<0||q<0||Y>a||q>l)break;F=Math.max(F,(zt(Y,q)-E)/Z)}C+=F/Math.sqrt(1+F*F)}M[o*le+h]=C/8}d||(te.hao=M);let nt=(o,h)=>{let _=Math.max(0,Math.min(le-1.001,o/a*(yt-1)/ne)),S=Math.max(0,Math.min(P-1.001,h/l*(Dt-1)/ne)),E=_|0,C=S|0,U=_-E,O=S-C,V=(B,F)=>M[F*le+B];return V(E,C)*(1-U)*(1-O)+V(E+1,C)*U*(1-O)+V(E,C+1)*(1-U)*O+V(E+1,C+1)*U*O};function bt(o,h,_){h=h||[[0,0,k,we]],_=_||{};let S=Ue.getContext("2d"),E=_.img||(_.img=S.createImageData(k,we)),C=E.data,U=o&&o.data,O=Rt?_.DT||(_.DT=new Float32Array(k*we)):null,V=Rt?_.RW||(_.RW=new Uint8Array(k*we)):null,B=[98,108,62],F=[140,134,86],Z=[124,96,66],Y=[86,68,50],q=[122,118,112],Q=[168,160,148],et=Jt=>.3*Jt[0]+.59*Jt[1]+.11*Jt[2],z=[184,170,150],mt=[176,144,126],Et=[150,146,140],Ft=[158,156,108],_t=[104,96,88],Xt=[150,138,94],Ot=[100,112,64],Kt=[66,80,50],pe=[142,98,70],De=[100,74,56],Re=[170,156,138];for(let Jt of h)for(let ze=Jt[1];ze<Jt[3];ze++)for(let Ye=Jt[0];Ye<Jt[2];Ye++){let de=Ye/(k-1)*a,ye=ze/(we-1)*l,tn=a/k*1.5,Zi=zt(de,ye),ys=(zt(de+tn,ye)-zt(de-tn,ye))/(2*tn),Pe=(zt(de,ye+tn)-zt(de,ye-tn))/(2*tn),ln=Math.hypot(ys,Pe),Yn=zt(de+3*tn,ye)+zt(de-3*tn,ye)+zt(de,ye+3*tn)+zt(de,ye-3*tn)-4*Zi,Oi=ni(de*.08,ye*.08,4),ih=Xn(de*1.7,ye*1.7),Po=Je(Ye,ze),Sa=ni(de*.05+9,ye*.05,4),ba=ve(.55,1.15,ln+(Oi-.5)*.5),Ea=d?1:tt(de,ye),ai=ba*Ea,Qs=Math.min(1,ve(.25,.55,ln+(Oi-.5)*.6)*(1-ai)+ba*(1-Ea)*.85),[sh,Gp,wr,id]=On(de,ye);d&&(wr=0);let vs,Io,wa,sd=0,Lo=0;if(d)vs=un(B,F,ve(.35,.75,Sa)),Io=un(Z,Y,ve(-.2,-.9,Zi/c)*.8),wa=un(q,Q,ih*.7).map(sn=>sn*(.92+.08*Xn(de*.6,ye*.6)));else{let sn=Math.max(ai,wr),Ms=Math.min(1,Qs+ve(-.4,-1,Zi/c)*.5*(1-ai));if(wa=Io=vs=[0,0,0],sn>.003){let Ss=ln>1e-4?-Pe/ln:1,Ji=ln>1e-4?ys/ln:0,oi=de*Ss+ye*Ji,Ar=(de*ys+ye*Pe)/(ln||1),Rr=Qt(de,ye,at(de,ye)),tr=Rr*3,li=Math.floor(Rr),rd=tr-Math.floor(tr),ad=Je(li+300,17),qp=ve(.45,.6,Rr-li)*(1-ve(.9,.97,Rr-li)),Yp=ad<.42?un(z,Et,Je(li+9,4)*.5):ad<.75?un(mt,z,Je(li+2,8)*.6):un(Et,mt,Je(li+5,1)*.4),od=ve(.78,.98,rd),ld=1-ve(0,.07,rd),[Zp,Jp]=xt(oi*.42+tr*.35,tr*.9+oi*.05),ah=1-ve(.015,.09,Jp-Zp),cd=(1-ve(0,.06,Math.abs(Math.sin(oi*.55+(Xn(de*.2,ye*.2)-.5)*4))))*ve(.55,.75,Je(li+40,2)),$p=ve(.62,.72,ni(de*.22+40,ye*.22,3))*(1-ah)*.4,Kp=ve(.62,.82,Xn(oi*1.1,Ar*.07+li*.3))*.3,hd=ni(de*2.2,ye*2.2,3)-.5;wa=un(un(Yp,Ft,$p),_t,Math.max(Kp,ah*.2,cd*.15,od*.2,qp*.22)).map(jp=>jp*(1+hd*.1)*(1+ld*.04)),sd=(-.32*od+.08*ld-.45*ah-.25*cd+.36*hd)*.3}if(Ms>.003&&ai<.997){let[Ss,,Ji]=xt(de*1.6,ye*1.6),oi=ve(.3,.16,Ss)*ve(.62,.75,Ji);Io=un(un(pe,De,ve(-.2,-.9,Zi/c)*.8+(Xn(de*.3,ye*.3)-.5)*.5),Re.map(Ar=>Ar*(.8+.25*Ji)),oi*.55),Lo+=.1*oi*Ms}if(Ms<.997&&ai<.997){let Ss=Xn(de*6.5,ye*6.5)*.65+Xn(de*13.1,ye*13.1)*.35,Ji=ni(de*.6+7,ye*.6-3,2);vs=un(un(Ot,Xt,ve(.3,.7,Sa)),Kt,ve(.55,.85,Ji)*.3).map(li=>li*(.94+.12*Ss)),Lo+=(.06*(Ss-.5)+.08*(Ji-.5))*(1-Ms);let oi=Xn(de*22+Xn(de*3,ye*3)*2,ye*5.5)-.5,Ar=ve(.62,.74,ni(de*.18-13,ye*.18+5,3))*(1-ve(.4,.75,Sa)),Rr=ve(.5,.72,ni(de*.035+21,ye*.035-4,3)),tr=ve(.55,.8,Je(Ye*3+1,ze*7+2));vs=un(vs.map(li=>li*(1+oi*.14)),un(pe,Re,.35+tr*.35),Ar*.7),vs=un(vs,[92,78,58],Rr*.35*(.6+.4*Xn(de*2.5,ye*2.5))),Lo+=(oi*.05+tr*Ar*.08)*(1-Ms)}}let rh=(ze*k+Ye)*4,Pn=U?[U[rh],U[rh+1],U[rh+2]]:un(un(vs,Io,Qs+ve(-.4,-1,Zi/c)*.5*(1-ai)),wa,ai),Vp=U?1:d?.93+.14*Po:.96+.08*Po;Pn=Pn.map(sn=>sn*Vp);let Tr=Math.max(-.28,Math.min(.18,-Yn*(d?.5:.11)));if(!d){Tr=Math.max(-.42,Tr*.7-nt(de,ye)*.5);let sn=zt(de+tn,ye)+zt(de-tn,ye)+zt(de,ye+tn)+zt(de,ye-tn)-4*Zi;Tr+=Math.min(.1,Math.max(0,-sn-.02)*.6)*ve(.15,.5,ln)}if(Pn=Pn.map(sn=>sn*(1+Tr)),d){let sn=(zt(de+tn,ye)-zt(de-tn,ye))/(2*tn),Ms=(zt(de,ye+tn)-zt(de,ye-tn))/(2*tn),Ss=Math.hypot(sn,Ms,1),Ji=((sn+Ms)*.7071+1)*.7071/Ss/.7071-1;Pn=Pn.map(oi=>Math.min(255,oi*(1+Math.max(-.45,Math.min(.3,Ji*.9)))))}wr>.01&&(Pn=un(Pn,wa.map(sn=>sn*(1+Tr)),wr*.85));let Wp=et(Pn),Xp=et(sh)||1;Pn=un(Pn,d?sh:sh.map(sn=>Math.min(255,sn*Wp/Xp*1.05)),(d?.42:u)*Gp*(1-wr)),id>.01&&(Pn=un(Pn,ke[wn].map(sn=>sn*(.9+.1*(1+Tr))),.8*id));let No=(ze*k+Ye)*4;if(C[No]=Pn[0],C[No+1]=Pn[1],C[No+2]=Pn[2],C[No+3]=255,O){let sn=Math.max(ai,wr);O[ze*k+Ye]=Lo*(1-sn)+sd*sn,V[ze*k+Ye]=sn*255}}if(h.forEach(Jt=>S.putImageData(E,0,0,Jt[0],Jt[1],Jt[2]-Jt[0],Jt[3]-Jt[1])),O){let Jt=Rt.getContext("2d"),ze=_.ni||(_.ni=Jt.createImageData(k,we)),Ye=ze.data,de=.5/(a/k),ye=h.map(Pe=>[Pe[0]?Pe[0]+1:0,Pe[1]?Pe[1]+1:0,Pe[2]<k?Pe[2]-1:k,Pe[3]<we?Pe[3]-1:we]);for(let Pe of ye)for(let ln=Pe[1];ln<Pe[3];ln++)for(let Yn=Pe[0];Yn<Pe[2];Yn++){let Oi=O[ln*k+Math.max(0,Yn-1)],ih=O[ln*k+Math.min(k-1,Yn+1)],Po=O[Math.max(0,ln-1)*k+Yn],Sa=O[Math.min(we-1,ln+1)*k+Yn],ba=-(ih-Oi)/2*de,Ea=(Sa-Po)/2*de,ai=Math.hypot(ba,Ea,1),Qs=(ln*k+Yn)*4;Ye[Qs]=(ba/ai*.5+.5)*255,Ye[Qs+1]=(Ea/ai*.5+.5)*255,Ye[Qs+2]=(1/ai*.5+.5)*255,Ye[Qs+3]=255}ye.forEach(Pe=>Jt.putImageData(ze,0,0,Pe[0],Pe[1],Pe[2]-Pe[0],Pe[3]-Pe[1]));let tn=qe.getContext("2d"),Zi=_.mi||(_.mi=tn.createImageData(k,we)),ys=Zi.data;for(let Pe of h)for(let ln=Pe[1];ln<Pe[3];ln++)for(let Yn=Pe[0];Yn<Pe[2];Yn++){let Oi=ln*k+Yn;ys[4*Oi]=ys[4*Oi+1]=ys[4*Oi+2]=V[Oi],ys[4*Oi+3]=255}h.forEach(Pe=>tn.putImageData(Zi,0,0,Pe[0],Pe[1],Pe[2]-Pe[0],Pe[3]-Pe[1]))}}function gt(o){let h=!o||!o.hGrid||o.hGrid.length!==Me.length||!o.EF,_=new Float32Array((yt+1)*(Dt+1)),S=jt+3,E=Wt.w,C=Wt.h,U=!h&&o.EF.a&&o.EF.a.length===Wt.a.length;if(!h)for(let q=0;q<Dt;q++)for(let Q=0;Q<yt;Q++){let et=q*yt+Q,z=Math.abs(Me[et]-o.hGrid[et])>.12?1:0;if(!z)if(!U)z=1;else{let mt=(Math.round(q/(Dt-1)*(C-1))*E+Math.round(Q/(yt-1)*(E-1)))*S;for(let Et=0;Et<S;Et++)if(Math.abs(Wt.a[mt+Et]-o.EF.a[mt+Et])>.02){z=1;break}}_[(q+1)*(yt+1)+Q+1]=z+_[q*(yt+1)+Q+1]+_[(q+1)*(yt+1)+Q]-_[q*(yt+1)+Q]}let O=(q,Q,et,z)=>_[(z+1)*(yt+1)+et+1]-_[Q*(yt+1)+et+1]-_[(z+1)*(yt+1)+q]+_[Q*(yt+1)+q],V=48,B=26,F=[],Z=q=>Math.max(0,Math.min(yt-1,Math.floor(q/a*(yt-1)))),Y=q=>Math.max(0,Math.min(Dt-1,Math.floor(q/l*(Dt-1))));for(let q=0;q<we;q+=V)for(let Q=0;Q<k;Q+=V){let et=Q/(k-1)*a-B,z=Math.min(k,Q+V)/(k-1)*a+B,mt=q/(we-1)*l-B,Et=Math.min(we,q+V)/(we-1)*l+B;if(!h&&O(Z(et),Y(mt),Math.min(yt-1,Z(z)+1),Math.min(Dt-1,Y(Et)+1))<=0)continue;let Ft=[Math.max(0,Q-2),Math.max(0,q-2),Math.min(k,Q+V+2),Math.min(we,q+V+2)];Ft.k=Q+","+q,Ft.x=(Q+V/2)/(k-1)*a,Ft.y=(q+V/2)/(we-1)*l,F.push(Ft)}return F}let It=null,Ut={};if(Ce?It=gt(t.__prev):te.tcv||bt(null),Ce||(te.tcv=Ue,Rt&&(te.ncv=Rt,te.mcv=qe)),t.__ground)return kt||kc.delete(se),{hGrid:Me,tcv:Ue,ncv:Rt,mcv:qe,EF:Wt,tiles:It||[],paintTiles:o=>bt(null,o,Ut)};function ft(){if(!d)return;if(te.placed){m.style.display="";return}let o=a/d.k,h=Math.max(1,Math.min(18,Math.round(Math.log2(k*1.3/o)))),_,S,E,C,U=()=>{let Y=2**h;_=Math.floor(d.X0*Y/256),S=Math.floor((d.X0+o)*Y/256),E=Math.floor(d.Y0*Y/256),C=Math.floor((d.Y0+l/d.k)*Y/256)};for(U();(S-_+1)*(C-E+1)>64&&h>1;)h--,U();let O=2**h,V=k/(o*O),B=we/(l/d.k*O),F=(Y,q)=>new Promise(Q=>{let et=document.createElement("canvas");et.width=k,et.height=we;let z=et.getContext("2d");q&&(z.fillStyle="#c9c4b8",z.fillRect(0,0,k,we));let mt=(S-_+1)*(C-E+1),Et=0,Ft=()=>{--mt===0&&Q(Et?et:null)};setTimeout(()=>{mt=1,Ft()},2e4);for(let _t=_;_t<=S;_t++)for(let Xt=E;Xt<=C;Xt++){let Ot=new Image;Ot.crossOrigin="anonymous",Ot.onload=()=>{try{z.drawImage(Ot,(_t*256-d.X0*O)*V,(Xt*256-d.Y0*O)*B,256*V+1,256*B+1),Et++}catch{}Ft()},Ot.onerror=Ft,Ot.src=Y.replace("{z}",h).replace("{y}",Xt).replace("{x}",_t)}}),Z="https://server.arcgisonline.com/ArcGIS/rest/services/";Promise.all([F(Z+"World_Imagery/MapServer/tile/{z}/{y}/{x}",1),F(Z+"Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}"),F(Z+"Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}")]).then(([Y,q,Q])=>{if(!br)return;let et=null;try{et=Y&&Y.getContext("2d").getImageData(0,0,k,we)}catch{et=null}et&&bt(et);let z=Ue.getContext("2d");[q,Q].forEach(mt=>{if(mt)try{z.drawImage(mt,0,0)}catch{}}),(d.areas||[]).forEach(mt=>{if(!mt.pts||mt.pts.length<3)return;z.beginPath(),mt.pts.forEach((Ft,_t)=>z[_t?"lineTo":"moveTo"](Ft[0]/a*k,Ft[1]/l*we)),z.closePath();let Et=mt.e==null?[255,255,255]:ke[mt.e];z.fillStyle=`rgba(${Et.map(Ft=>Ft|0).join(",")},0.5)`,z.fill(),z.lineJoin="round",z.lineWidth=10,z.strokeStyle="rgba(255,255,255,0.9)",z.stroke(),z.lineWidth=5,z.strokeStyle=`rgb(${Et.map(Ft=>Ft*.7|0).join(",")})`,z.stroke()}),et&&(te.placed=1,m.style.display=""),he.needsUpdate=!0,Ne=!0})}let it=new Dc({antialias:!0,preserveDrawingBuffer:!0});it.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),it.shadowMap.enabled=!0,it.shadowMap.type=d?ar:Wl,it.outputColorSpace=rn,it.toneMapping=ro,it.toneMappingExposure=1.3,f.insertBefore(it.domElement,p),v.remove();let dt=new Kr;dt.background=new _e("#ffffff");let L=new Fn(30,1.6,1,5e3),st=new Bc(L,it.domElement);st.enableDamping=!0,st.maxPolarAngle=Math.PI*.47,st.minDistance=120,st.maxDistance=1400,dt.add(d?new ta(16777215,10130308,1):new ta(14871541,9403494,.85));let ct=new ea(d?16774890:16773340,3.3);d?ct.position.set(-260,260,-160):ct.position.set(-290,215,-175),ct.castShadow=!0,ct.shadow.mapSize.set(d?2048:4096,d?2048:4096),ct.shadow.bias=-6e-4,ct.shadow.normalBias=.6,Object.assign(ct.shadow.camera,{left:-260,right:260,top:200,bottom:-200,near:10,far:900}),dt.add(ct);let Lt=new ea(16777215,.9);if(Lt.position.set(120,90,400),dt.add(Lt),!d){let o=new Kr,h=new ls(10,32,16),_=new pi({side:En,vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec3 d; void main(){ float y = normalize(d).y; vec3 c = y > 0.0 ? mix(vec3(0.95, 0.93, 0.88), vec3(0.55, 0.68, 0.88), pow(y, 0.6)) : mix(vec3(0.62, 0.52, 0.42), vec3(0.32, 0.27, 0.22), -y); gl_FragColor = vec4(c * 1.4, 1.0); }"});o.add(new ee(h,_));let S=new ha(it);dt.environment=S.fromScene(o,.02).texture,dt.environmentIntensity=.3,S.dispose()}let wt={n:{value:1e5},f:{value:2e5}},Pt=()=>{if(!d){let o=L.position.distanceTo(st.target);wt.n.value=o*.9,wt.f.value=o*1.5}it.render(dt,L)},Tt=o=>o-a/2,Vt=o=>o-l/2,Mt=new os(a,l,yt-1,Dt-1);Mt.rotateX(-Math.PI/2);let ie=Mt.attributes.position;for(let o=0;o<yt*Dt;o++)ie.setY(o,Me[o]);Mt.computeVertexNormals();let he=new ui(Ue);he.colorSpace=rn,he.anisotropy=8;let At=new Xe({map:he,roughness:.95});if(Rt){let o=new ui(Rt);o.anisotropy=8,At.normalMap=o,At.normalScale.set(1,1)}if(qe){let o=new ui(qe);At.userData.mt=o,At.onBeforeCompile=h=>{h.uniforms.rockMask={value:o},h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vWP = (modelMatrix * vec4(transformed, 1.0)).xyz;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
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
{ float hz = clamp((length(vViewPosition) - hazeN) / max(1.0, hazeF - hazeN), 0.0, 1.0); gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.86, 0.89, 0.93), hz * 0.2); }`).replace("uniform sampler2D rockMask;","uniform sampler2D rockMask; uniform float hazeN; uniform float hazeF;"),h.uniforms.hazeN=wt.n,h.uniforms.hazeF=wt.f}}let Le=new ee(Mt,At);if(Le.castShadow=Le.receiveShadow=!0,Le.userData.fix=1,dt.add(Le),!d){let o=[],h=[],S=[];(t.routes||[]).forEach(U=>U.pts.forEach((O,V)=>{V%3===0&&S.push(O)}));for(let U=3;U<l-3;U+=2)for(let O=3;O<a-3;O+=2){let V=O+(Je(O*7|0,U*13|0)-.5)*2,B=U+(Je(U*11|0,O*5|0)-.5)*2,[,F,Z,Y]=On(V,B);if(Z>.03||Y>.03)continue;let q=1e9;for(let _t of t.notes||[]){let Xt=Math.hypot(_t.x-V,_t.y-B);Xt<q&&(q=Xt)}let Q=0;if(F>.34||Math.hypot(V-t.GOAL.x,B-t.GOAL.y)<24||Math.hypot(V-t.START.x,B-t.START.y)<12||S.some(_t=>Math.hypot(_t[0]-V,_t[1]-B)<7))continue;let et=.8;if(Math.hypot(zt(V+et,B)-zt(V-et,B),zt(V,B+et)-zt(V,B-et))/(2*et)>.55)continue;let mt=ni(V*.035+21,B*.035-4,3),Et=Je(V*31|0,B*17|0),Ft=Math.max(1-ve(.04,.34,F),Q);Et<Math.min(.95,ve(.28,.58,mt)*1.05+.12)*Ft?o.push([V,B,.75+.5*Je(B*3|0,V*9|0),Je(V|0,B*29|0)]):Et>1-(.08+ve(.3,.6,mt)*.16)*Ft?o.push([V,B,.4+.25*Je(V*5|0,B*3|0),Je(B*7|0,V|0)]):Et>1-.85*Ft*(1-.6*ve(.55,.75,mt))&&h.push([V,B,1.5+.9*Je(V*3|0,B*19|0),Je(B*23|0,V*3|0)])}let E=new pn,C=(U,O,V)=>{O.forEach((B,F)=>{V(B),E.updateMatrix(),U.setMatrixAt(F,E.matrix)}),U.instanceMatrix.needsUpdate=!0,U.castShadow=!0,U.receiveShadow=!0,dt.add(U)};if(o.length){let U=new Qr(1.35,4.6,7);U.translate(0,3.9,0);let O=new Qr(1.05,3.2,6);O.rotateY(.5),O.translate(.12,5.8,-.08);let V=new di(.16,.24,2.2,5);V.translate(0,1.1,0);let B=new Xe({color:16777215,roughness:.85,flatShading:!0,emissive:1054475,emissiveIntensity:.35}),F=new Xe({color:5916214,roughness:.95}),Z=new Ps(U,B,o.length),Y=new Ps(O,B,o.length),q=new Ps(V,F,o.length),Q=new _e,et=z=>{E.position.set(Tt(z[0]),zt(z[0],z[1])-.2,Vt(z[1])),E.rotation.set((z[3]-.5)*.08,z[3]*6.28,(z[2]-1)*.1),E.scale.set(z[2]*(.9+.2*z[3]),z[2],z[2]*(.9+.2*z[3]))};C(Z,o,et),C(Y,o,et),C(q,o,et),o.forEach((z,mt)=>{Q.setRGB(.2+.05*z[3],.28+.06*z[3],.17+.04*z[3],rn),Z.setColorAt(mt,Q),Q.setRGB(.24+.05*z[3],.33+.06*z[3],.2+.04*z[3],rn),Y.setColorAt(mt,Q)})}if(h.length){let U=[];for(let Z=0;Z<14;Z++){let Y=Z/14*6.28+Je(Z,3)*.6,q=.25+.35*Je(Z,7),Q=1.1+.9*Je(Z,11),et=.09,z=Math.cos(Y)*.18,mt=Math.sin(Y)*.18,Et=z+Math.cos(Y)*q,Ft=mt+Math.sin(Y)*q,_t=-Math.sin(Y)*et,Xt=Math.cos(Y)*et;U.push(z-_t,0,mt-Xt,z+_t,0,mt+Xt,Et,Q,Ft)}let V=new bn;V.setAttribute("position",new We(U,3)),V.computeVertexNormals();let B=new Ps(V,new Xe({color:16777215,roughness:1,side:zn}),h.length),F=new _e;C(B,h,Z=>{E.position.set(Tt(Z[0]),zt(Z[0],Z[1])-.05,Vt(Z[1])),E.rotation.set(0,Z[3]*6.28,0),E.scale.set(Z[2],Z[2]*(.9+.4*Z[3]),Z[2])}),h.forEach((Z,Y)=>{let q=Z[3];F.setRGB(.6-.2*q,.55-.08*q,.3-.06*q,rn),B.setColorAt(Y,F)}),B.castShadow=!1}}function an(o){let h=new bn,_=[],S=[];o.forEach(E=>{_.push(Tt(E[0]),zt(E[0],E[1]),Vt(E[1]),Tt(E[0]),Se,Vt(E[1]))});for(let E=0;E<o.length-1;E++){let C=2*E;S.push(C,C+1,C+2,C+2,C+1,C+3)}return h.setAttribute("position",new We(_,3)),h.setIndex(S),h.computeVertexNormals(),h}let Ai=new Xe({color:1907738,roughness:1,side:zn}),da=200,Ri={s:[],n:[],w:[],e:[]};for(let o=0;o<=da;o++){let h=o/da;Ri.s.push([h*a,l]),Ri.n.push([a-h*a,0]),Ri.w.push([0,h*l]),Ri.e.push([a,l-h*l])}Object.values(Ri).forEach(o=>{let h=new ee(an(o),Ai);h.receiveShadow=!0,h.userData.wall=o,dt.add(h)});{let o=1e9;Ri.s.forEach(_=>{o=Math.min(o,zt(_[0],_[1]))});let h=o-Se;if(h>1.5){let _=document.createElement("canvas");_.width=2048,_.height=96;let S=_.getContext("2d");S.fillStyle="#d8d4cc",S.textAlign="center",S.textBaseline="middle",S.font="600 52px Helvetica, Arial, sans-serif";let E="The Bear Canyon Method by Operational Coherence";"letterSpacing"in S&&(S.letterSpacing="4px"),S.fillText(E,1024,50);let C=Math.min(2040,S.measureText(E).width+40),U=Math.min(h*.42,9),O=U*_.width/_.height*.98,V=new ui(_);V.colorSpace=rn,V.anisotropy=8;let B=new ee(new os(Math.min(O,a*.9),U),new Nn({map:V,transparent:!0,opacity:.85,depthWrite:!1}));O>a*.9&&(B.scale.y=a*.9/O),B.userData.fix=1,B.position.set(0,Se+h*.5,l/2+.25),U>=4&&dt.add(B)}if(!(h>1.5)||Math.min(h*.42,9)<4){let _=document.createElement("canvas");_.width=2048,_.height=96;let S=_.getContext("2d");S.fillStyle="#55524c",S.textAlign="center",S.textBaseline="middle",S.font="600 52px Helvetica, Arial, sans-serif","letterSpacing"in S&&(S.letterSpacing="4px"),S.fillText("The Bear Canyon Method by Operational Coherence",1024,50);let E=new ui(_);E.colorSpace=rn,E.anisotropy=8;let C=7,U=Math.min(C*_.width/_.height*.98,a*.9),O=new Nn({map:E,transparent:!0,opacity:.85,depthWrite:!1}),V=new ee(new os(U,C*U/(C*_.width/_.height*.98)),O);V.rotation.x=-Math.PI/2,V.userData.fix=1,V.position.set(0,Se+.05,l/2+8),dt.add(V)}}let dr=new ee(new bi(a+30,4,l+30),new Xe({color:15658732,roughness:.9}));dr.position.y=Se-2,dr.receiveShadow=!0,dr.userData.fix=1,dt.add(dr);let fa=t.notes.map(o=>[o.x,o.y]).concat([[t.GOAL.x,t.GOAL.y],[t.START.x,t.START.y]]),_o=[0,Math.PI,.35,Math.PI-.35,-.35,Math.PI+.35,.8,Math.PI-.8,-.8,Math.PI+.8,Math.PI/2,-Math.PI/2];function Ci(o,h){let S=(C,U)=>C>=3&&C<=a-3&&U>=3&&U<=l-3&&fa.every(O=>Math.hypot(O[0]-C,O[1]-U)>=15),E=[o,h];if(!S(o,h))t:for(let C=4;C<=40;C+=4)for(let U of _o){let O=o+Math.cos(U)*C,V=h+Math.sin(U)*C;if(S(O,V)){E=[O,V];break t}}return fa.push(E),E}let fr=(t.qpos||[]).map(o=>{if(!o)return o;let h=Ci(o.x,o.y);return Object.assign({},o,{x:h[0],y:h[1]})}),gi=(t.read||[]).map(o=>o.at?Ci(o.at[0],o.at[1]):o.at),Pi=[],Hn=new Xe({color:1118481,roughness:.6});function Tn(o,h,_,S,E,C,U,O,V){let B=document.createElement("div");B.className="lb "+h+(V?" hit":""),B.textContent=o,p.appendChild(B);let F={el:B,v:new G(Tt(_),zt(_,S)+E,Vt(S)),pri:C,ax:U||0,ay:O||0,info:V};return Pi.push(F),V&&(B.addEventListener("mouseenter",Z=>{K||Ct(F,Z)}),B.addEventListener("mouseleave",()=>{K||Ht()}),B.addEventListener("click",Z=>{Z.stopPropagation(),K=K===F?null:F,K?Ct(F,Z):Ht()})),F}let ks=[],zs=new jr({color:2236962,transparent:!0,opacity:.55}),qn=t.clusters||null,pr={},pa=[];qn&&qn.list.forEach((o,h)=>o.ks.forEach(_=>{pr[_]=h}));let mr={},Hs=[];qn&&(t.read||[]).forEach((o,h)=>((o.text||"")+" "+(o.title||"")+" "+(o.cap||"")).replace(new RegExp("\\b"+(t.np||"N")+"(\\d+)\\b","g"),(_,S)=>((mr[+S]=mr[+S]||{})[h]=1,_)));function ma(o){Hs.forEach(h=>{h.hid=!(o!=null&&h.rds[o]),h.hid&&(h.el.style.display="none")}),Ne=!0}let ds=!!t.card;t.notes.forEach(o=>{if(ds)return;let h=zt(o.x,o.y);if(qn){let U=pr[o.k],O=U!=null,V=o.e==null?16777215:new _e(`rgb(${t.emo[o.e][1].join(",")})`),B=new Xe({color:V,roughness:.5,transparent:!0,opacity:O?1:.5}),F=new ee(new ls(O?2.4:1.5,14,10),B);F.position.set(Tt(o.x),h+(O?7:4.5),Vt(o.y)),O&&(F.castShadow=!0),dt.add(F);let Z=new Nn({color:16777215,side:En,transparent:!0,opacity:O?1:.5}),Y=new ee(new ls(O?3.1:1.9,14,10),Z);Y.position.copy(F.position),dt.add(Y);let q=null;O&&(q=new ee(new di(.3,.3,7,6),Hn),q.position.set(Tt(o.x),h+3.5,Vt(o.y)),dt.add(q)),pa.push({ci:O?U:-1,m:B,rm:Z,st:q,base:O?1:.5});let Q={el:document.createElement("div")};mr[o.k]&&(Q=Tn((t.np||"N")+o.k,"nl",o.x,o.y,O?7:4.5,1,6,-8,{head:(t.np||"N")+o.k+" \xB7 "+(o.e==null?"no emotion marked":t.emo[o.e][0].toUpperCase())+(o.q?" \xB7 Q."+o.q:""),body:o.t||""}),Q.head=F.position,Q.isN=1,Q.rds=mr[o.k],Q.hid=!0,Q.el.style.display="none",Hs.push(Q)),ks.push({q:o.q,st:Y,hd:F,lo:Q,sp:null}),q&&ks.push({q:o.q,st:q,hd:F,lo:{el:document.createElement("div")},sp:null});return}let _=new ee(new di(.4,.4,10,6),Hn);_.position.set(Tt(o.x),h+5,Vt(o.y)),_.castShadow=!0,dt.add(_);let S=new ee(new ls(2.8,18,12),new Xe({color:o.e==null?16777215:new _e(`rgb(${t.emo[o.e][1].join(",")})`),roughness:.5}));S.position.set(Tt(o.x),h+11,Vt(o.y)),S.castShadow=!0,dt.add(S);let E=Tn((t.np||"N")+o.k,"nl",o.x,o.y,11,1,6,-8,{head:(t.np||"N")+o.k+" \xB7 "+(o.e==null?"no emotion marked":t.emo[o.e][0].toUpperCase())+(o.q?" \xB7 Q."+o.q:""),body:o.t||""}),C=null;if(t.spokes&&o.q){let U=fr.find(O=>O&&O.q===o.q);if(U){let O=[];for(let V=0;V<=24;V++){let B=V/24,F=U.x+(o.x-U.x)*B,Z=U.y+(o.y-U.y)*B;O.push(new G(Tt(F),zt(F,Z)+1.4,Vt(Z)))}C=new Ya(new bn().setFromPoints(O),zs),dt.add(C)}}E.head=S.position,E.isN=1,ks.push({q:o.q,st:_,hd:S,lo:E,sp:C})}),fr.forEach(o=>{if(!o||ds)return;let h=zt(o.x,o.y),_=new ee(new di(.55,.55,18,6),Hn);_.position.set(Tt(o.x),h+9,Vt(o.y)),_.castShadow=!0,dt.add(_);let S=new ee(new bi(7,4.2,.6),Hn);S.position.set(Tt(o.x)+3.2,h+16.4,Vt(o.y)),S.castShadow=!0,dt.add(S),Tn("Q."+o.q,"ql",o.x,o.y,16.4,2,-4,-10,{head:"Q."+o.q+(o.title?" \xB7 "+o.title:""),body:o.ans||"No answer written yet.",sm:o.n?"Placed at the middle of its "+o.n+" note"+(o.n>1?"s":"")+".":"No notes yet; placed on the line between present and goal."})});{let o=t.START,h=zt(o.x,o.y),_=new ee(new di(.6,.6,22,6),Hn);_.position.set(Tt(o.x),h+11,Vt(o.y)),_.castShadow=!0,dt.add(_);let S=new ee(new bi(.5,7,11),new Xe({color:3054405,roughness:.55}));S.position.set(Tt(o.x),h+18.5,Vt(o.y)+5.5),S.castShadow=!0,dt.add(S),Tn("START","pl",o.x,o.y,24,3,-30,-24,d?{head:"START",body:"The note farthest from the goal. The ways run from here to the goal."}:{head:"START",body:"Where things stand now. The landscape runs from here toward the goal."})}let b=(o,h,_)=>{let S=[];for(let E=0;E<=64;E++){let C=E/64*Math.PI*2,U=o+Math.cos(C)*_,O=h+Math.sin(C)*_;S.push(new G(Tt(U),zt(U,O)+.5,Vt(O)))}return S},W=[];[22,14,6].forEach(o=>{let h=b(t.GOAL.x,t.GOAL.y,o);for(let _=0;_<64;_+=o>10?2:4)W.push(h[_])}),[22,14,6].forEach(o=>{let h=new ti(b(t.GOAL.x,t.GOAL.y,o),!0);dt.add(new ee(new zi(h,80,1,6,!0),new Xe({color:16777215}))),dt.add(new ee(new zi(h,80,.5,6,!0),Hn))});{let o=t.GOAL,h=zt(o.x,o.y),_=new ee(new di(.6,.6,16,6),Hn);_.position.set(Tt(o.x),h+8,Vt(o.y)),dt.add(_),_.scale.y=1.5,_.position.y=h+12;let S=document.createElement("canvas");S.width=96,S.height=64;{let U=S.getContext("2d");for(let O=0;O<6;O++)for(let V=0;V<4;V++)U.fillStyle=(O+V)%2?"#111111":"#ffffff",U.fillRect(O*16,V*16,16,16)}let E=new ui(S);E.colorSpace=rn,E.magFilter=hn;let C=new ee(new bi(.5,8,12),new Xe({map:E,roughness:.6}));C.position.set(Tt(o.x),h+20,Vt(o.y)+6),C.castShadow=!0,dt.add(C),Tn("GOAL","pl",o.x,o.y,25,3,-22,-22,{head:"GOAL",body:t.goalText||"No goal written yet."})}if(!d){let o=-1e9;for(let C=0;C<=60;C++)o=Math.max(o,zt(0,C/60*20));let h=Tn("\u2191 HELP","side",0,2,0,4,-104,-10);h.rt=1,h.v.set(Tt(-6),o+4,Vt(2));let _=Tn("\u2193 HINDER","side hd",0,l-2,0,4,-128,-10);_.rt=1,_.v.set(Tt(-6),(zt(0,l-2)+Se)/2,Vt(l)),Tn("\u2190 PRESENT","side ax",0,l,0,4,0,10).v.set(Tt(0),Se,Vt(l)+4);let E=Tn("FUTURE \u2192","side ax",a,l,0,4,-120,10);E.rt=1,E.v.set(Tt(a),Se,Vt(l)+4)}let rt=(t.read||[]).map((o,h)=>{let _=Tn(String(h+1),"rdm",gi[h][0],gi[h][1],21,5,-11,-11,{head:h+1+" \xB7 "+(o.title||""),body:o.text||"",rd:h}),S=zt(gi[h][0],gi[h][1]),E=new ee(new di(.35,.35,20,6),Hn);E.position.set(Tt(gi[h][0]),S+10,Vt(gi[h][1])),E.castShadow=!0,dt.add(E);let C=new ee(new ls(2.6,16,12),Hn);C.position.set(Tt(gi[h][0]),S+21,Vt(gi[h][1])),C.castShadow=!0,dt.add(C);let U=new ee(new rr(2.7,.35,6,24),new Xe({color:16777215}));return U.position.copy(C.position),dt.add(U),_.rim=U,_.head=C.position,_}),j=document.createElement("div");j.className="tip",f.appendChild(j);let K=null;function Ct(o,h){if(on&&on.paused==null)return;j.innerHTML="";let _=document.createElement("b");_.textContent=o.info.head,j.appendChild(_);let S=String(o.info.body||"");if(j.appendChild(document.createTextNode(S.length>(o.info.long?900:420)?S.slice(0,400).replace(/\s+\S*$/,"")+"\u2026":S)),o.info.sm){let O=document.createElement("div");O.className="sm",O.textContent=o.info.sm,j.appendChild(O)}Ne=!0,j.style.display="block";let E=f.getBoundingClientRect(),C=(h?h.clientX:E.left)-E.left,U=(h?h.clientY:E.top)-E.top;j.style.left=Math.max(4+(parseFloat(p.style.left)||0),Math.min(E.width-j.offsetWidth-4,C+12))+"px",j.style.top=Math.max(4,U-10-j.offsetHeight)+"px",rt.forEach((O,V)=>O.el.classList.toggle("on",V===o.info.rd)),Hs.length&&ma(o.info.rd),t.onHL&&t.onHL(o.info.rd==null?null:o.info.rd),o.info.way&&Wi(o.info.way)}function Ht(){Ne=!0,K||Wi(null),j.style.display="none",rt.forEach(o=>o.el.classList.remove("on")),Hs.length&&ma(null),t.onHL&&t.onHL(null)}function Nt(o){let h=it.domElement.getBoundingClientRect(),_=o.clientX-h.left,S=o.clientY-h.top,E=null,C=20;return Pi.forEach(U=>{if(!U.info||U.sx==null||U.off)return;let O=Math.hypot(U.sx-_,U.sy-S);O<C&&(C=O,E=U)}),E}let Bt=o=>{K&&!f.contains(o.target)&&(K=null,Wi(null),Ht())};document.addEventListener("click",Bt,!0);let $t=null;it.domElement.addEventListener("pointermove",o=>{if(o.buttons||K)return;let h=Nt(o);if(h){Ct(h,o);return}let _=Lu(o);if(Wi(_),_){let S=t.routes.find(E=>E.key===_);Ct({info:{head:_+" \xB7 "+S.name,body:S.text||""}},o)}else j.style.display!=="none"&&Ht()}),it.domElement.addEventListener("pointerdown",o=>{$t=[o.clientX,o.clientY]}),it.domElement.addEventListener("pointerup",o=>{if(!$t||Math.hypot(o.clientX-$t[0],o.clientY-$t[1])>5)return;let h=Nt(o);if(h){K=h,Ct(h,o);return}let _=Lu(o);if(_){let S=t.routes.find(E=>E.key===_);K={info:{head:_+" \xB7 "+S.name,body:S.text||""}},Wi(_),Ct(K,o)}else{let S=t.onGround&&mp(o),E=S&&t.onGround(S[0],S[1]);E?(K={info:E},Wi(null),Ct(K,o)):(K=null,Wi(null),Ht())}}),it.domElement.addEventListener("pointerleave",()=>{K||(Wi(null),j.style.display!=="none"&&Ht())});let ce={A:"#111111",B:"#f4f4f4",C:"#e0007a"},ge={},Yt=[];function ue(o,h,_,S,E,C,U){E=E||0,C=C??1,S=S||Math.max(60,Math.min(1400,Math.ceil(o.getLength()*(C-E)/.7)));let O=[],V=[],B=[];for(let Y=0;Y<=S;Y++)O.push(o.getPointAt(E+(C-E)*Y/S));let F=(Y,q)=>zt(Y+a/2,q+l/2);for(let Y=0;Y<=S;Y++){let q=O[Math.max(0,Y-1)],Q=O[Math.min(S,Y+1)],et=Q.x-q.x,z=Q.z-q.z,mt=Math.hypot(et,z)||1,Et=-z/mt,Ft=et/mt,_t=U?h*(1-Y/S):h,Xt=F(O[Y].x,O[Y].z);for(let Ot of[-1,1]){let Kt=O[Y].x+Et*_t/2*Ot,pe=O[Y].z+Ft*_t/2*Ot;V.push(Kt,Math.max(F(Kt,pe),Xt,F((Kt+O[Y].x)/2,(pe+O[Y].z)/2))+_,pe)}}for(let Y=0;Y<S;Y++){let q=2*Y;B.push(q,q+1,q+2,q+1,q+3,q+2)}let Z=new bn;return Z.setAttribute("position",new We(V,3)),Z.setIndex(B),Z.computeVertexNormals(),Z}let Oe=(o,h)=>(o.side=zn,o.transparent=!0,o.depthWrite=!1,o.polygonOffset=!0,o.polygonOffsetFactor=-h,o.polygonOffsetUnits=-h*2,o),Ge=[];qn&&qn.list.forEach((o,h)=>{let _=t.notes.filter(z=>pr[z.k]===h);if(!_.length)return;let S=_.reduce((z,mt)=>z+mt.x,0)/_.length,E=_.reduce((z,mt)=>z+mt.y,0)/_.length,C=Math.max(8,Math.min(60,Math.max(..._.map(z=>Math.abs(z.x-S)))+6)),U=Math.max(8,Math.min(45,Math.max(..._.map(z=>Math.abs(z.y-E)))+6)),O=[];for(let z=0;z<72;z++){let mt=z/72*Math.PI*2,Et=Math.max(1,Math.min(a-1,S+Math.cos(mt)*C)),Ft=Math.max(1,Math.min(l-1,E+Math.sin(mt)*U));O.push(new G(Tt(Et),zt(Et,Ft),Vt(Ft)))}let V=new ti(O,!0),B=new _e(`rgb(${t.emo[o.e][1].join(",")})`),F=Oe(new Xe({color:B,roughness:.8,opacity:1}),5),Z=Oe(new Xe({color:16777215,roughness:.9,opacity:.85}),4),Y=Math.max(14,Math.round(V.getLength()/7));for(let z=0;z<Y;z++){let mt=z/Y,Et=(z+.55)/Y,Ft=new ee(ue(V,3.4,3.2,12,mt,Et),Z);Ft.renderOrder=4,dt.add(Ft);let _t=new ee(ue(V,2,3.4,12,mt,Et),F);_t.renderOrder=5,dt.add(_t)}let q=Math.max(2,E-U),Q=Tn("","clt",S,q,3,4,0,-30,{head:o.head,body:o.body,long:1});Q.cen=1,Q.el.textContent="";let et=document.createElement("i");et.textContent=String(o.k),et.style.background=`rgb(${t.emo[o.e][1].join(",")})`,et.style.color=o.ink||"#fff",Q.el.appendChild(et),Q.el.appendChild(document.createTextNode(o.tag)),Q.el.addEventListener("click",()=>{t.onCluster&&t.onCluster(o.k)}),Ge.push({k:o.k,mat:F,wm:Z,tg:Q})});function Ve(o){let h=qn?qn.list.findIndex(_=>_.k===o):-1;Ge.forEach((_,S)=>{let E=h<0||qn.list[h]&&qn.list[h].k===_.k;_.mat.opacity=E?1:.25,_.wm.opacity=E?.85:.2,_.tg.el.style.opacity=E?"":"0.3"}),pa.forEach(_=>{let S=h<0?_.base:_.ci===h?1:_.ci<0?.15:.22;_.m.opacity=S,_.rm.opacity=S,_.st&&(_.st.visible=h<0||_.ci===h)}),Ne=!0}let yn=(t.routes||[]).length,Zt=[],vn=(o,h,_)=>{let S=1e9;return(t.routes||[]).forEach((E,C)=>{if(C!==_)for(let U=0;U<E.pts.length;U+=2)S=Math.min(S,Math.hypot(E.pts[U][0]-o,E.pts[U][1]-h))}),S};(t.routes||[]).forEach((o,h)=>{let _=(h-(yn-1)/2)*2.6,S=o.pts.map((Ot,Kt,pe)=>{let De=pe[Math.max(0,Kt-2)],Re=pe[Math.min(pe.length-1,Kt+2)],Jt=Re[0]-De[0],ze=Re[1]-De[1],Ye=Math.hypot(Jt,ze)||1;return vn(Ot[0],Ot[1],h)<4?[Ot[0]-ze/Ye*_,Ot[1]+Jt/Ye*_]:Ot}),E=S.filter((Ot,Kt)=>Kt%2===0||Kt===S.length-1).map(Ot=>new G(Tt(Ot[0]),zt(Ot[0],Ot[1])+1.6+h*.4,Vt(Ot[1])));if(E.length<2)return;let C=new ti(E),U=new Xe({color:ce[o.key]||"#111",roughness:.45,emissive:o.key==="B"?"#ffffff":"#000000",emissiveIntensity:o.key==="B"?.35:0,transparent:!0});U.roughness=.8,Oe(U,4+h);let O=new ee(ue(C,3.4,1.1+h*.2),U);O.receiveShadow=!0,O.renderOrder=3+h*2,dt.add(O);let V=new ee(ue(C,4.6,.9+h*.2),Oe(new Xe({color:o.key==="B"?"#222":"#f3efe6",roughness:.9,transparent:!0,opacity:.8}),3+h));V.receiveShadow=!0,V.renderOrder=2+h*2,dt.add(V);let B=new ee(new zi(C,200,5,6),new Nn({transparent:!0,opacity:0,depthWrite:!1}));B.userData.key=o.key,dt.add(B),Yt.push(B);let F={head:o.key+" \xB7 "+o.name,body:o.text||"",way:o.key},Z=Math.floor(S.length/2),Y=-1;for(let Ot=.2;Ot<=.8;Ot+=.04){let Kt=Math.floor(S.length*Ot),pe=S[Kt],De=Math.min(vn(pe[0],pe[1],h),40)+Math.min(40,...Zt.map(Re=>Math.hypot(Re[0]-pe[0],Re[1]-pe[1])),40)-Math.abs(Ot-.5)*10;De>Y&&(Y=De,Z=Kt)}Zt.push(S[Z]);let q=[S[Z]].map(Ot=>{let Kt=Tn(o.key,"wl",Ot[0],Ot[1],5,6,-13,-13,F);return Kt.el.style.background=ce[o.key],Kt.el.style.color=o.key==="B"?"#111":"#fff",Kt.el.style.borderColor=o.key==="B"?"#111":"#fff",Kt}),Q=Oe(new Nn({color:o.key==="B"?"#222222":"#ffffff",transparent:!0,opacity:.95}),3+h),et=[],z=C.getLength(),mt=Math.max(2,Math.min(14,Math.round(z/42))),Et=new G(0,1,0),Ft=new G(Tt(S[Z][0]),0,Vt(S[Z][1]));for(let Ot=0;Ot<mt;Ot++){let Kt=(Ot+.5)/mt,pe=C.getPointAt(Kt),De=C.getTangentAt(Kt).normalize();if(Math.hypot(pe.x-Ft.x,pe.z-Ft.z)<9)continue;let Re=11/z,Jt=Math.max(0,Kt-Re*.4),ze=Math.min(1,Kt+Re*.6),Ye=new ee(ue(C,9,1.5+h*.2,16,Jt,ze,!0),U);Ye.renderOrder=4+h*2,dt.add(Ye),et.push(Ye);let de=new ee(ue(C,12.5,1.5+h*.2,16,Math.max(0,Jt-Re*.12),Math.min(1,ze+Re*.12),!0),Q);de.renderOrder=3+h*2,dt.add(de),et.push(de)}let _t=[],Xt=null;(ds&&(o.stops||[]).length>14?[]:(o.stops||[]).slice(1,-1)).forEach(Ot=>{if(Xt&&Math.hypot(Ot[0]-Xt[0],Ot[1]-Xt[1])<3)return;Xt=Ot;let Kt=0,pe=1e9;S.forEach((Re,Jt)=>{let ze=Math.hypot(Re[0]-Ot[0],Re[1]-Ot[1]);ze<pe&&(pe=ze,Kt=Jt)});let De=Tn(String(_t.length+1),"wn",S[Kt][0],S[Kt][1],4,7,-9,-9,null);De.el.style.background=ce[o.key],De.el.style.color=o.key==="B"?"#111":"#fff",De.el.style.borderColor=o.key==="B"?"#111":"#fff",De.hid=o.key!=="A",_t.push(De)}),ge[o.key]={tube:O,edge:V,badges:q,mat:U,arrows:et,shell:Q,nums:_t,rp:S,ri:h,stops:o.stops||null,name:o.name}});let Te=new Kn;dt.add(Te);let Ii="",Mn=new Xe({color:3809036,roughness:.5,emissive:2757125,emissiveIntensity:.4}),gr=new Xe({color:16777215,roughness:.8});function Li(o){let h=(o||[]).map(_=>_.w).join("|");if(h!==Ii){for(Ii=h;Te.children.length;)Te.children.pop().geometry.dispose();(o||[]).forEach(_=>(_.lines||[]).forEach(S=>{if(!S||S.length<2)return;let E=S.map(O=>new G(Tt(O[0]),zt(O[0],O[1])+1.2,Vt(O[1]))),C=new ti(E),U=Math.max(24,E.length*3);Te.add(new ee(new zi(C,U,1.05,6),gr)),Te.add(new ee(new zi(C,U,.9,6),Mn))})),Ne=!0}}let ii=new Kn;dt.add(ii);let Ae=0;function dn(o){for(;ii.children.length;){let h=ii.children.pop();h.geometry.dispose(),h.material.dispose()}if(Ae=0,o&&o.pts&&o.pts.length>1){let h=o.pts,_=!!o.ask;for(let S=1;S<h.length;S++){let E=h[S-1],C=h[S],U=Math.max(8,Math.ceil(Math.hypot(C[0]-E[0],C[1]-E[1])/3)),O=[];for(let F=0;F<=U;F++){let Z=F/U,Y=E[0]+(C[0]-E[0])*Z,q=E[1]+(C[1]-E[1])*Z;O.push(new G(Tt(Y),zt(Y,q)+2+Math.sin(Math.PI*Z)*4,Vt(q)))}let V=new ti(O),B=_?Math.max(4,Math.round(V.getLength()/6)):1;for(let F=0;F<B;F+=_?2:1){let Z=[];for(let Y=0;Y<=8;Y++)Z.push(V.getPoint((F+Y/8)/B));ii.add(new ee(new zi(new ti(Z),_?8:U*4,.85,6),new Xe({color:_?"#b3261e":"#111111",roughness:.5,emissive:_?"#5a0d08":"#000000",emissiveIntensity:_?.35:0})))}Ae++}}Ne=!0}let An=null,Ze=null;function nn(){if(typeof fn<"u"&&fn)return;let o=Ze||An;Object.keys(ge).forEach(h=>{let _=ge[h],S=!o||h===o;_.mat.opacity=S?1:.15,_.edge&&(_.edge.material.opacity=S?.9:.1),_.shell&&(_.shell.opacity=S?.95:.12),(_.nums||[]).forEach(E=>{E.hid=!(o?h===o:h==="A")}),_.badges.forEach(E=>{E.el.style.opacity=S?1:.25})}),Ne=!0}let Gn=new io,Gs=new qt;function Lu(o){if(!Yt.length)return null;let h=it.domElement.getBoundingClientRect();Gs.set((o.clientX-h.left)/h.width*2-1,-(o.clientY-h.top)/h.height*2+1),Gn.setFromCamera(Gs,L);let _=Gn.intersectObjects(Yt,!1)[0];return _?_.object.userData.key:null}function mp(o){let h=it.domElement.getBoundingClientRect();Gs.set((o.clientX-h.left)/h.width*2-1,-(o.clientY-h.top)/h.height*2+1),Gn.setFromCamera(Gs,L);let _=Gn.intersectObject(Le,!1)[0];return _?[_.point.x+a/2,_.point.z+l/2]:null}function Wi(o){o!==Ze&&(Ze=o,nn(),t.onWay&&t.onWay(o))}let gp=o=>`rgb(${o.map(h=>h|0).join(",")})`,xp=[[0,"the highest ground"],[1,"a ridge"],[2,"low ground"],[3,"lower ground"],[4,"the lowest ground"]];g.innerHTML="<b>LEGEND</b>"+xp.map(([o,h])=>{let _=$e.indexOf(o);return _<0?"":`<div class="r"><i style="background:${gp(ke[_])}"></i><span>${t.emo[_][0]}${d?"":": "+h}</span></div>`}).join("")+(d?'<div class="r"><i style="background:linear-gradient(#cfc8b8,#7d7566)"></i><span>The ground is the real terrain, '+ht+". Emotion shows only as color.</span></div>":"")+(d?'<div class="r"><i style="background:rgba(120,160,120,.45);border:2px solid #2a9d8f"></i><span>Shaded patches: areas you drew on the place map, in their emotion\u2019s color.</span></div><div class="r"><i style="background:#8a8577"></i><span>The hinterlands: satellite image without color. No notes are near, so there is no information here.</span></div>':'<div class="r"><i style="background:rgb(140,135,127)"></i><span>Bare rock face: two distant emotions meet with no ridge of indifference between them, so getting across is a climb. A big move takes energy either way; most moves go through indifference.</span></div><div class="r"><i style="background:linear-gradient(90deg,rgb(42,157,143),rgb(27,42,143))"></i><span>How high or deep a note\u2019s ground goes follows its own words: strong ones (\u201Cnever\u201D, \u201Cfurious\u201D, \u201Ceveryone\u201D) go further, soft ones (\u201Ca little\u201D, \u201Csome\u201D, \u201Cfor now\u201D) less. Each emotion keeps its place in the order above.</span></div><div class="r"><i style="background:rgb(116,122,74)"></i><span>The hinterlands: trees, tall grass, and soil with no color. Your questions and notes are the data set that drives this landscape; no notes are near here, so the data set says nothing about this land.</span></div>')+(t.routes&&t.routes.length?t.routes.map(o=>`<div class="r"><i style="background:${ce[o.key]};border-color:#111;height:6px;margin-top:5px"></i><span><b style="display:inline;letter-spacing:0;font-size:12.5px">${o.key}</b> \xB7 ${o.name.replace(/[<>&]/g,"")}</span></div>`).join(""):"")+(t.spokes?'<div class="r"><i style="background:#222;height:2px;margin-top:7px"></i><span>Thin lines: from each question\u2019s flag to its notes.</span></div>':"")+((t.read||[]).length?'<div class="r"><i style="background:#111;border-radius:50%"></i><span>Numbered: what the landscape says'+(t.spokes?" (from Pattern Synthesis). Hover or tap a number to read it.":", read above the map.")+'</span></div><div class="r"><i style="background:#3a1f0c;height:6px;margin-top:5px;border:1px solid #fff;box-shadow:0 0 0 1px #bbb"></i><span>A brown line: a pattern you ticked under PATTERNS THAT RUN THROUGH IT.</span></div>':"")+(ds?'<div class="r"><span>Notes and questions are left off this map: the landscape and the ways only. The green flag is '+(d?"the start":"the present")+"; the checkered flag is the goal. Walk a pathway stop by stop to see what may change along it.</span></div>":d?'<div class="r"><i style="background:#111;border-radius:50%"></i><span>Pins are notes in their emotion\u2019s color, where you placed them; black flags are questions. The green flag (START) is the note farthest from the goal; the checkered flag is the goal, at '+(d.name?d.name.replace(/[<>&]/g,""):"your location")+". North is at the back.</span></div>":'<div class="r"><i style="background:#111;border-radius:50%"></i><span>Pins are notes in their emotion\u2019s color; black flags are questions. The green flag is the present; the checkered flag is the goal. \u2190 PRESENT and FUTURE \u2192 run along the front; \u2191 HELP and \u2193 HINDER run back to front.</span></div>')+(qn?'<div class="r"><i style="background:#fff;border:2px dashed #111;border-radius:50%"></i><span>A dashed ring: a cluster, notes from three or more people with the same emotion about the same thing. A faint dot: a note in no cluster. Tap a tag to read it; the list is under the map.</span></div>':"")+'<div class="r"><span style="color:#666">Drag to turn, scroll or pinch to zoom. '+(ds?"Hover or tap the goal or a way to read it.":"Hover or tap a note, question, the goal, a number, or a way to read it.")+"</span></div>",(t.card||t.bare)&&(g.innerHTML='<details class="grlf"><summary>Legend</summary>'+g.innerHTML.replace("<b>LEGEND</b>","")+"</details>");let si=document.createElement("div");si.className="grfs fsleg";let Ni=document.createElement("button");Ni.type="button",Ni.className="grfs fslb",Ni.textContent="Hide legend";let zc=document.createElement("div");zc.className="grfs brand",zc.innerHTML="<b>THE BEAR CANYON METHOD</b> \xB7 BY OPERATIONAL COHERENCE",Ni.onclick=o=>{o.stopPropagation();let h=!si.classList.contains("shut");si.classList.toggle("shut",h),Ni.textContent=h?"Legend":"Hide legend",Yi=!1,Cn()},[si,Ni,zc].forEach(o=>f.appendChild(o));let Hc=()=>{si.innerHTML="";let o=g.cloneNode(!0);o.style.display="",o.querySelectorAll("details").forEach(h=>{h.open=!0}),si.appendChild(o)},yo=document.createElement("button"),ri=document.createElement("button");yo.className=ri.className="bt",yo.textContent="Reset view",ri.textContent="Full screen";let Rn=document.createElement("button");Rn.className="bt tpb",Rn.textContent="Play the tour",Rn.dataset.st="play";let xr=document.createElement("button");xr.className="bt tpe",xr.textContent="End tour";let Vs=document.createElement("button"),Ws=document.createElement("button");Vs.className=Ws.className="bt tpn",Vs.textContent="\u2039 Back",Ws.textContent="Next \u203A",Vs.title="The stop before",Ws.title="The next stop";let Di=document.createElement("div");Di.className="tourbar",Di.appendChild(Vs),Di.appendChild(Rn),Di.appendChild(Ws),Di.appendChild(xr),f.appendChild(Di);let fs=(t.intro||[]).concat(t.read||[]),ga=(t.intro||[]).length,_r=document.createElement("div");_r.style.cssText="position:absolute;top:8px;right:8px;display:flex;gap:6px;z-index:3",[yo,ri].forEach(o=>{o.style.position="static",_r.appendChild(o)});let lv=_r;(t.card||fs.length<2)&&(Di.style.display="none"),t.card&&(ri.style.display="none"),f.appendChild(_r);let yr=document.createElement("button");yr.type="button",yr.className="bt",yr.textContent="Download",yr.style.position="static",_r.insertBefore(yr,_r.firstChild);let _p=!t.card&&fs.length>=2&&!!window.MediaRecorder&&!!HTMLCanvasElement.prototype.captureStream,Xi=document.createElement("div");Xi.className="dlm",Xi.style.display="none",Xi.innerHTML='<div class="dlh">DOWNLOAD, WITH THE LEGEND</div><button type="button" data-k="png">Picture of this view (PNG)</button>'+(_p?'<button type="button" data-k="vid">Video of the tour</button>':""),f.appendChild(Xi);let Gc=document.createElement("div");Gc.className="recb",Gc.textContent="\u25CF RECORDING \xB7 the video downloads when the tour ends",f.appendChild(Gc),yr.onclick=o=>{o.stopPropagation(),Xi.style.display=Xi.style.display==="none"?"flex":"none"},f.addEventListener("pointerdown",o=>{o.target.closest&&o.target.closest(".dlm,.bt")||(Xi.style.display="none")}),Xi.onclick=o=>{let h=o.target.closest("button");h&&(o.stopPropagation(),Xi.style.display="none",h.dataset.k==="png"?vp():Mp())};let Vc=()=>{if(t.title)return t.title;let o=U=>{let O=U.cloneNode(!0);return O.querySelectorAll("span,button,i,a,.psum,.chev").forEach(V=>V.remove()),O.textContent.replace(/[+\u2212\u25BE\u25B8]\s*$/,"").replace(/\s+/g," ").trim()},h=i.closest&&i.closest(".secb"),_=h&&h.previousElementSibling;if(_&&/plab/.test(_.className)&&o(_))return o(_);let S=i.closest&&i.closest(".coa"),E=S&&S.querySelector(".hd b");if(E&&E.textContent.trim())return E.textContent.trim();let C=i;for(let U=0;U<30&&C;U++){let O=C.previousElementSibling;for(;O;){let V=O.matches&&O.matches(".plab,.gsec,h2,h3")?[O]:O.querySelectorAll?[].slice.call(O.querySelectorAll(".plab,h2,h3")):[],B=Z=>!(Z.style&&Z.style.display==="none")&&getComputedStyle(Z).display!=="none",F=V.filter(B)[V.filter(B).length-1];if(F){let Z=F.cloneNode(!0);Z.querySelectorAll(".psum,.chev,button").forEach(q=>q.remove());let Y=Z.textContent.replace(/[+\u2212\u25BE\u25B8]\s*$/,"").replace(/\s+/g," ").trim();if(Y)return Y}O=O.previousElementSibling}C=C.parentElement}return"The landscape"},yp=()=>[].slice.call(g.querySelectorAll(".r")).map(o=>{let h=o.querySelector("i"),_=o.textContent.replace(/\s+/g," ").trim();if(!_||/^Drag to turn/.test(_))return null;let S=null;if(h){let E=getComputedStyle(h);S={bg:E.backgroundColor,img:E.backgroundImage,br:E.borderTopColor,bw:parseFloat(E.borderTopWidth)||0,round:parseFloat(E.borderTopLeftRadius)>4,h:Math.min(12,h.offsetHeight||12)}}return{c:S,t:_}}).filter(Boolean);function vo(o,h,_){let S=String(h).split(/\s+/),E=[],C="";return S.forEach(U=>{let O=C?C+" "+U:U;o.measureText(O).width>_&&C?(E.push(C),C=U):C=O}),C&&E.push(C),E}function Mo(o,h,_,S){let E=18*h,C=_>760*h?2:1,U=(_-E*2-(C-1)*24*h)/C,O=yp(),V=0;o.font=`${12.5*h}px Helvetica,Arial,sans-serif`;let B=O.map(et=>({r:et,L:vo(o,et.t,U-36*h)})),F=16*h,Z=Math.ceil(B.length/C),Y=[0,0];B.forEach((et,z)=>{let mt=C===2&&z>=Z?1:0,Et=E+mt*(U+24*h),Ft=Y[mt]+30*h;if(S){if(et.r.c){let _t=et.r.c;o.save();let Xt=Et,Ot=Ft+2*h,Kt=26*h,pe=_t.h*h;if(/gradient/.test(_t.img)){let De=o.createLinearGradient(0,Ot,0,Ot+pe);De.addColorStop(0,"#cfc8b8"),De.addColorStop(1,"#7d7566"),o.fillStyle=De}else o.fillStyle=_t.bg&&!/rgba\(0, 0, 0, 0\)/.test(_t.bg)?_t.bg:"#ccc";o.beginPath(),_t.round?o.arc(Xt+pe/2,Ot+pe/2,pe/2,0,7):o.rect(Xt,Ot,Kt,pe),o.fill(),_t.bw&&(o.lineWidth=_t.bw*h,o.strokeStyle=_t.br,o.stroke()),o.restore()}o.fillStyle="#333",o.textBaseline="top",o.font=`${12.5*h}px Helvetica,Arial,sans-serif`,et.L.forEach((_t,Xt)=>o.fillText(_t,Et+(et.r.c?36*h:0),Ft+Xt*F))}Y[mt]+=et.L.length*F+6*h}),V=Math.max(Y[0],Y[1])+30*h;let q=[(d?m.textContent+". ":"")+"Landscape after Vigneaux (2026) and Juarrero (2023).","The Bear Canyon Method is free to use; attribution to Operational Coherence is required. operationalcoherence.com/bcm \xB7 "+new Date().toISOString().slice(0,10)];o.font=`${11*h}px Helvetica,Arial,sans-serif`;let Q=[];return q.forEach(et=>vo(o,et,_-E*2).forEach(z=>Q.push(z))),S&&(o.fillStyle="#222",o.font=`bold ${11*h}px Helvetica,Arial,sans-serif`,o.textBaseline="top",o.fillText("LEGEND",E,10*h),o.fillStyle="#666",o.font=`${11*h}px Helvetica,Arial,sans-serif`,Q.forEach((et,z)=>o.fillText(et,E,V+z*15*h))),V+Q.length*15*h+14*h}function Nu(o,h,_,S,E,C,U,O){let V=it.domElement;o.drawImage(V,_,S,E*h,C*h);let B=p.getBoundingClientRect();if(o.save(),o.beginPath(),o.rect(_,S,E*h,C*h),o.clip(),[].slice.call(p.children).forEach(F=>{let Z=getComputedStyle(F);if(Z.display==="none"||Z.visibility==="hidden"||+Z.opacity<.05)return;if(F.classList.contains("ldr")){let Kt=/translate\(([-\d.]+)px,\s*([-\d.]+)px\)\s*rotate\(([-\d.]+)rad\)/.exec(F.style.transform||"");if(!Kt)return;let pe=+Kt[1],De=+Kt[2],Re=+Kt[3],Jt=parseFloat(F.style.width)||0;o.strokeStyle="rgba(255,255,255,.7)",o.lineWidth=3*h,o.beginPath(),o.moveTo(_+pe*h,S+De*h),o.lineTo(_+(pe+Math.cos(Re)*Jt)*h,S+(De+Math.sin(Re)*Jt)*h),o.stroke(),o.strokeStyle="rgba(20,20,20,.8)",o.lineWidth=1*h,o.stroke();return}let Y=F.getBoundingClientRect();if(!Y.width)return;let q=_+(Y.left-B.left)*h,Q=S+(Y.top-B.top)*h,et=Y.width*h,z=Y.height*h,mt=F.textContent.trim();if(!mt)return;let Et=/opacity\(([\d.]+)\)/.exec(F.style.filter||"");o.globalAlpha=(+Z.opacity||1)*(Et?+Et[1]:1);let Ft=Z.backgroundColor,_t=Ft&&!/rgba\(0, 0, 0, 0\)|transparent/.test(Ft),Xt=Math.min(z/2,(parseFloat(Z.borderTopLeftRadius)||0)*h);if(_t){o.fillStyle=Ft,o.beginPath(),o.roundRect?o.roundRect(q,Q,et,z,Xt):o.rect(q,Q,et,z),o.fill();let Kt=parseFloat(Z.borderTopWidth)||0;Kt&&(o.lineWidth=Kt*h,o.strokeStyle=Z.borderTopColor,o.stroke())}o.font=`${Z.fontWeight} ${parseFloat(Z.fontSize)*h}px ${Z.fontFamily}`,o.textBaseline="middle",o.textAlign="center";let Ot=parseFloat(Z.letterSpacing)||0;try{o.letterSpacing=Ot*h+"px"}catch{}_t||(o.strokeStyle="rgba(255,255,255,.95)",o.lineWidth=3.5*h,o.lineJoin="round",o.strokeText(mt,q+et/2,Q+z/2+.5*h)),o.fillStyle=Z.color,o.fillText(mt,q+et/2,Q+z/2+.5*h);try{o.letterSpacing="0px"}catch{}o.textAlign="left",o.globalAlpha=1}),U&&ae.style.display==="block"){let F=(ae.querySelector(".tt")||{}).textContent||"",Z=(ae.querySelector(".tx")||{}).textContent||"",Y=Math.min(620,E*.62)*h,q=14*h;o.font=`bold ${17*h}px Helvetica,Arial,sans-serif`;let Q=F?vo(o,F,Y-q*2):[];o.font=`${15*h}px Helvetica,Arial,sans-serif`;let et=Z?vo(o,Z,Y-q*2):[],z=q*2+Q.length*22*h+et.length*20*h+(Q.length&&et.length?6*h:0),mt=_+12*h,Et=S+14*h;o.fillStyle="rgba(255,255,255,.96)",o.fillRect(mt,Et,Y,z),o.strokeStyle="#222",o.lineWidth=h,o.strokeRect(mt,Et,Y,z),o.fillStyle="#111",o.textBaseline="top";let Ft=Et+q;o.font=`bold ${17*h}px Helvetica,Arial,sans-serif`,Q.forEach(_t=>{o.fillText(_t,mt+q,Ft),Ft+=22*h}),Q.length&&(Ft+=6*h),o.font=`${15*h}px Helvetica,Arial,sans-serif`,o.fillStyle="#333",et.forEach(_t=>{o.fillText(_t,mt+q,Ft),Ft+=20*h})}O||Wc(o,h,_,S,E,C),o.restore()}function Du(o,h,_){o.save(),o.font=`bold ${12*h}px Helvetica,Arial,sans-serif`;try{o.letterSpacing="0px"}catch{}let S=o.measureText("THE BEAR CANYON METHOD \xB7 BY OPERATIONAL COHERENCE").width+48*1.4*h;return o.restore(),S<=_*h-36*h}function Wc(o,h,_,S,E,C){o.save();let U="THE BEAR CANYON METHOD \xB7 BY OPERATIONAL COHERENCE";o.font=`bold ${12*h}px Helvetica,Arial,sans-serif`;try{o.letterSpacing=1.4*h+"px"}catch{}let O=o.measureText(U).width;if(Du(o,h,E))o.fillStyle="rgba(255,255,255,.78)",o.fillRect(_+E*h-O-26*h,S+8*h,O+16*h,22*h),o.fillStyle="#222",o.textBaseline="middle",o.fillText(U,_+E*h-O-18*h,S+19*h);else{let V=["THE BEAR CANYON METHOD","BY OPERATIONAL COHERENCE"],B=Math.max.apply(null,V.map(Z=>o.measureText(Z).width)),F=_+E*h/2;o.fillStyle="rgba(255,255,255,.78)",o.fillRect(F-B/2-8*h,S+8*h,B+16*h,38*h),o.fillStyle="#222",o.textBaseline="middle",o.textAlign="center",V.forEach((Z,Y)=>o.fillText(Z,F+.7*h,S+(19+16*Y)*h)),o.textAlign="left"}try{o.letterSpacing="0px"}catch{}if(!C){o.restore();return}o.globalAlpha=.09,o.translate(_+E*h/2,S+C*h/2),o.rotate(-.32),o.font=`bold ${Math.max(28,E/17)*h}px Helvetica,Arial,sans-serif`,o.textAlign="center",o.fillStyle="#fff",o.fillText("THE BEAR CANYON METHOD",0,0),o.restore()}function Uu(o,h,_,S){o.fillStyle="#111";let E=15,C=S.toUpperCase();for(;E>9;E-=.5){o.font=`bold ${E*h}px Helvetica,Arial,sans-serif`;try{o.letterSpacing="0px"}catch{}if(o.measureText(C).width+C.length*1.6*h*E/15<=_-36*h)break}try{o.letterSpacing=1.6*h*E/15+"px"}catch{}o.textBaseline="middle",o.fillText(S.toUpperCase(),18*h,24*h);try{o.letterSpacing="0px"}catch{}o.strokeStyle="#222",o.lineWidth=h,o.beginPath(),o.moveTo(18*h,44*h),o.lineTo(_-18*h,44*h),o.stroke()}let Ou=o=>"bcm-"+Vc().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,48)+"-"+new Date().toISOString().slice(0,10)+"."+o;function Fu(o,h){let _=document.createElement("a");_.href=URL.createObjectURL(o),_.download=h,document.body.appendChild(_),_.click(),setTimeout(()=>{URL.revokeObjectURL(_.href),_.remove()},4e3)}function vp(){let o=it.getPixelRatio(),h=Math.max(2,o);it.setPixelRatio(h),Cn(),Pt(),Qu();let _=it.domElement,S=_.clientWidth,E=_.clientHeight,C=_.width/S,U=Vc(),O=document.createElement("canvas").getContext("2d"),V=Mo(O,C,S*C,!1),B=52*C,F=document.createElement("canvas");F.width=Math.round(S*C),F.height=Math.round(E*C);let Z=F.getContext("2d");Z.fillStyle="#fff",Z.fillRect(0,0,F.width,F.height),Nu(Z,C,0,0,S,E,!0,!0);let Y=0,q=F.height;try{let Xt=Z.getImageData(0,0,F.width,F.height).data,Ot=F.width*4,Kt=pe=>{for(let De=pe*Ot;De<pe*Ot+Ot;De+=4)if(Xt[De]<238||Xt[De+1]<238||Xt[De+2]<238)return!0;return!1};for(;Y<F.height&&!Kt(Y);)Y++;for(;q>Y&&!Kt(q-1);)q--;q<=Y&&(Y=0,q=F.height)}catch{}let Q=Du(O,C,S),et=Q?0:44*C,z=14*C;Y=Math.max(0,Y-z-(Q?34*C:0)),q=Math.min(F.height,q+z);let mt=q-Y,Et=mt/C,Ft=document.createElement("canvas");Ft.width=Math.round(S*C),Ft.height=Math.round(B+et+mt+V);let _t=Ft.getContext("2d");_t.fillStyle="#fff",_t.fillRect(0,0,Ft.width,Ft.height),Uu(_t,C,Ft.width,U),_t.drawImage(F,0,Y,F.width,mt,0,B+et,F.width,mt),Q?Wc(_t,C,0,B,S,Et):(Wc(_t,C,0,B-4*C,S,0),_t.save(),_t.globalAlpha=.09,_t.translate(S*C/2,B+et+mt/2),_t.rotate(-.32),_t.font=`bold ${Math.max(28,S/17)*C}px Helvetica,Arial,sans-serif`,_t.textAlign="center",_t.fillStyle="#fff",_t.fillText("THE BEAR CANYON METHOD",0,0),_t.restore()),_t.save(),_t.translate(0,B+et+mt),Mo(_t,C,Ft.width,!0),_t.restore(),it.setPixelRatio(o),Cn(),Ne=!0;try{Ft.toBlob(Xt=>{Xt&&Fu(Xt,Ou("png"))},"image/png")}catch{alert("This picture could not be saved: the map imagery would not allow it.")}}var xa=null;function Mp(){if(xa)return;on&&Xs(),Yc();let o=!si.classList.contains("shut");o&&Ni.onclick({stopPropagation(){}});let h=it.domElement,_=h.clientWidth,S=h.clientHeight,E=h.width/_,C=Vc(),U=document.createElement("canvas").getContext("2d"),O=Mo(U,E,_*E,!1),V=52*E,B=document.createElement("canvas");B.width=Math.round(_*E)&-2,B.height=Math.round(V+S*E+O)&-2;let F=document.createElement("canvas");F.width=B.width,F.height=Math.ceil(O),Mo(F.getContext("2d"),E,B.width,!0);let Z=["video/mp4;codecs=avc1","video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"],Y=Z.find(z=>MediaRecorder.isTypeSupported(z))||"",q=B.captureStream(30),Q=new MediaRecorder(q,Y?{mimeType:Y,videoBitsPerSecond:8e6}:void 0),et=[];Q.ondataavailable=z=>{z.data&&z.data.size&&et.push(z.data)},Q.onstop=()=>{let z=Q.mimeType||Y||"video/webm";Fu(new Blob(et,{type:z}),Ou(/mp4/.test(z)?"mp4":"webm"))},xa={cv:B,c:B.getContext("2d"),s:E,vw:_,h:S,TOP:V,bandCv:F,title:C,mr:Q,legOpen:o,t0:performance.now()},f.classList.add("recording"),Q.start(500)}function Sp(){let o=xa;if(!on){xa=null,f.classList.remove("recording");try{o.mr.stop()}catch{}o.legOpen&&si.classList.contains("shut")&&Ni.onclick({stopPropagation(){}});return}let h=it.domElement;if(h.clientWidth!==o.vw||h.clientHeight!==o.h)return;let _=o.c;_.fillStyle="#fff",_.fillRect(0,0,o.cv.width,o.cv.height),Uu(_,o.s,o.cv.width,o.title),Nu(_,o.s,0,o.TOP,o.vw,o.h,!0),_.drawImage(o.bandCv,0,o.TOP+o.h*o.s)}let So=-1e9;for(let o=0;o<Me.length;o++)Me[o]>So&&(So=Me[o]);let Xc=[];[-a/2-16,a/2].forEach(o=>[Se-30,So+14].forEach(h=>[-l/2,l/2].forEach(_=>Xc.push(new G(o,h,_)))));function vr(){let o=new G(0,(Se+So)/2-6,8),h=new G(0,290,330).normalize(),_=440;for(let Z=0;Z<6;Z++){L.position.copy(o).addScaledVector(h,_),L.lookAt(o),L.updateMatrixWorld();let Y=0;Xc.forEach(q=>{let Q=q.clone().project(L);Y=Math.max(Y,Math.abs(Q.x),Math.abs(Q.y))}),_*=Y/.99}L.position.copy(o).addScaledVector(h,_),L.lookAt(o),L.updateMatrixWorld();let S=1,E=-1,C=1,U=-1;Xc.forEach(Z=>{let Y=Z.clone().project(L);S=Math.min(S,Y.y),E=Math.max(E,Y.y),C=Math.min(C,Y.x),U=Math.max(U,Y.x)});let O=new G(0,1,0).applyQuaternion(L.quaternion),V=new G(1,0,0).applyQuaternion(L.quaternion),B=Math.tan(L.fov*Math.PI/360)*_,F=O.multiplyScalar((S+E)/2*B).add(V.multiplyScalar((C+U)/2*B*L.aspect));o.add(F),L.position.copy(o).addScaledVector(h,_),st.target.copy(o),st.update(),Ne=!0}let ae=document.createElement("div");ae.className="tourcap",ae.setAttribute("aria-live","polite"),f.appendChild(ae);let on=null,bp=new Nn({color:"#ffffff",transparent:!0,opacity:.95,depthTest:!1,depthWrite:!1}),Bu=new Nn({color:"#ffffff",transparent:!0,opacity:.3,depthTest:!1,depthWrite:!1}),ps=new Kn,Ep=new ee(new rr(16,.9,8,72),bp),wp=new ee(new rr(16,3.4,8,72),Bu);[Ep,wp].forEach(o=>{o.rotation.x=-Math.PI/2,o.renderOrder=999,ps.add(o)}),ps.visible=!1,dt.add(ps);function _a(o){if(Pi.forEach(_=>_.el.classList.remove("tfoc")),!o||!o.at){ps.visible=!1,Ne=!0;return}ps.position.set(Tt(o.at[0]),zt(o.at[0],o.at[1])+2,Vt(o.at[1])),ps.visible=!0;let h={};(((o.title||"")+" "+(o.cap||o.text||"")).match(/\b[NP]\d+\b/g)||[]).forEach(_=>{h[_]=1}),Pi.forEach(_=>{/\bnl\b/.test(_.el.className)&&h[_.el.textContent.trim()]&&_.el.classList.add("tfoc")}),Ne=!0}function Tp(o){if(!ps.visible)return;let h=Math.sin(o/280);ps.scale.setScalar(1+.07*h),Bu.opacity=.26+.14*h}let ku=o=>o<.5?2*o*o:1-Math.pow(-2*o+2,2)/2;function Ap(){let o=L.position.clone(),h=st.target.clone();vr();let _=L.position.clone(),S=st.target.clone();return L.position.copy(o),st.target.copy(h),L.lookAt(h),[_,S]}function zu(o){let h=fs[o];if(o<ga||!h||h.grp==null||!t.actMean)return"";let _=fs[o-1];return(o===ga||!_||_.grp!==h.grp)&&t.actMean[h.grp]||""}function Rp(o){let h=fs[o],_=t.groups||[];ae.innerHTML='<div class="ta"></div><div class="tm"></div><div class="tt"></div><div class="tx"></div><div class="tp"><i></i></div>';let S=zu(o);ae.querySelector(".tm").textContent=S,ae.querySelector(".tm").style.display=S?"":"none",ae.querySelector(".ta").textContent=h.act||_[h.grp]||"",ae.querySelector(".tt").textContent=(o<ga?"":o-ga+1+" \xB7 ")+(h.title||""),ae.querySelector(".tx").textContent=String(h.cap||h.text||"").replace(/\s*\(\s*(?:after\s+)?Vigneaux,?\s*2026\s*\)/g,"").replace(/\s+in Vigneaux \(2026\)/g,"")}let qc=!1;function Xs(){on&&(on=null,_a(null),f.classList.remove("touring"),st.enabled=!0,ae.style.display="none",Rn.textContent="Play the tour",Rn.dataset.st="play",Rn.title="",xr.style.display=Vs.style.display=Ws.style.display="none",qc&&(qc=!1,f.classList.contains("fs")&&ri.onclick()),rt.forEach(o=>o.el.classList.remove("on")),t.onHL&&t.onHL(null),Yi=!1,vr(),Ne=!0)}function Hu(){let o=on;!o||o.paused!=null||(o.paused=(performance.now()-o.start)/1e3,st.enabled=!0,Rn.textContent="Play",Rn.dataset.st="play",Ne=!0)}function Cp(){let o=on;if(!o||o.paused==null)return;let h=o.legs[0];for(let _ of o.legs)o.paused>=_.t0&&(h=_);h.a=[L.position.clone(),st.target.clone()],o.start=performance.now()-h.t0*1e3,o.paused=null,st.enabled=!1,Rn.textContent="Pause",Rn.dataset.st="pause",K=null,Ht(),Ne=!0}function Yc(){if(on)return on.paused!=null?Cp():Hu();!t.card&&!f.classList.contains("fs")&&(qc=!0,ri.onclick());let[o,h]=Ap(),_=o.distanceTo(h),S=fs.length,E=+window.gsmTourSlow||1,C=1.2*E,U=[],O=(F,Z)=>(Math.max(2.4,Math.min(6,((F.title||"")+" "+(F.cap||F.text||"")).split(/\s+/).length/3.3))+Math.min(5,zu(Z).split(/\s+/).filter(Boolean).length/3.6))*E,V=[L.position.clone(),st.target.clone()];fs.forEach((F,Z)=>{if(!F.at){U.push({i:Z,a:V,b:[o.clone(),h.clone()],fly:C,hold:O(F,Z)}),V=[o.clone(),h.clone()];return}let Y=new G(Tt(F.at[0]),zt(F.at[0],F.at[1]),Vt(F.at[1])),q=-.55+1.1*(S>1?Z/(S-1):.5),Q=.74,et=Math.max(st.minDistance+10,_*.55),z=Y.clone().add(new G(Math.sin(Q)*Math.sin(q),Math.cos(Q),Math.sin(Q)*Math.cos(q)).multiplyScalar(et)),mt=Y.clone().add(new G(0,et*.08,0));U.push({i:Z,a:V,b:[z,mt],fly:C,hold:O(F,Z)}),V=[z,mt]}),U.push({i:-1,a:V,b:[o,h],fly:1.4*E,hold:0});let B=0;U.forEach(F=>{F.t0=B,B+=F.fly+F.hold}),f.classList.add("touring"),on={legs:U,start:performance.now(),total:B,cur:-2,paused:null},st.enabled=!1,ae.style.display="block",Rn.textContent="Pause",Rn.dataset.st="pause",Rn.title="Escape also ends the tour",xr.style.display=Vs.style.display=Ws.style.display="inline-block",K=null,Ht(),Ne=!0}function Gu(o){let h=on;if(!h)return;let _=h.legs.findIndex(C=>C.i===h.cur);_<0&&(_=0);let S=Math.max(0,Math.min(h.legs.length-1,_+o));if(S===h.legs.length-1&&o>0&&_===h.legs.length-2){Xs();return}let E=h.legs[S];E.a=[L.position.clone(),st.target.clone()],h.start=performance.now()-E.t0*1e3,h.paused=null,h.cur=-2,st.enabled=!1,Rn.textContent="Pause",Rn.dataset.st="pause",K=null,Ht(),Ne=!0}Vs.onclick=o=>{o.stopPropagation(),Gu(-1)},Ws.onclick=o=>{o.stopPropagation(),Gu(1)};function Pp(o){let h=on;if(h.paused!=null){st.update();return}let _=(o-h.start)/1e3;if(_>=h.total){Xs();return}let S=h.legs[0];for(let U of h.legs)_>=U.t0&&(S=U);if(Tp(o),S.i!==h.cur)if(h.cur=S.i,_a(S.i>=0?fs[S.i]:null),S.i>=0){Rp(S.i);let U=S.i-ga;rt.forEach((O,V)=>O.el.classList.toggle("on",V===U)),t.onHL&&t.onHL(U>=0?U:null)}else ae.style.display="none",rt.forEach(U=>U.el.classList.remove("on")),t.onHL&&t.onHL(null);let E=ku(Math.min(1,(_-S.t0)/S.fly));L.position.lerpVectors(S.a[0],S.b[0],E),st.target.lerpVectors(S.a[1],S.b[1],E),L.lookAt(st.target);let C=ae.querySelector(".tp i");C&&(C.style.width=(100*_/h.total).toFixed(1)+"%"),Ne=!0}var fn=null;let xi=new Kn;dt.add(xi);let ya=new Xe({color:"#f2b400",roughness:.4,emissive:"#5a3c00",emissiveIntensity:.35}),va=new Nn({color:"#111111"});Oe(ya,9),Oe(va,8);let Zc=new Nn({color:"#f2b400",transparent:!0,opacity:.5,depthTest:!1,depthWrite:!1,side:zn}),Vu=(o,h,_)=>{if(h===0)return"START";if(h===_-1)return"GOAL";let S=null,E=4.5;return t.notes.forEach(C=>{let U=Math.hypot(C.x-o[0],C.y-o[1]);U<E&&(E=U,S=C)}),S?{k:(t.np||"N")+S.k,n:S}:{k:"a turn",n:null}};function Wu(o){let h=ge[o];if(!h||!h.stops||h.stops.length<3)return null;let _=h.rp,S=[],E=[],C=0,U={};h.stops.forEach((B,F)=>{if(F&&Math.hypot(B[0]-h.stops[F-1][0],B[1]-h.stops[F-1][1])<3&&F<h.stops.length-1){(U[S.length-1]=U[S.length-1]||[]).push(B);return}let Z=-1,Y=1e9;for(let q=C;q<_.length;q++){let Q=Math.hypot(_[q][0]-B[0],_[q][1]-B[1]);if(Q<4.5){Z=q;break}Q<Y&&(Y=Q,Z=q)}F===h.stops.length-1&&(Z=_.length-1),F===0&&(Z=0),C=Z,S.push(B),E.push(Z)});let O=S.map((B,F)=>{let Z=Vu(B,F,S.length);if(typeof Z=="string"||!U[F])return Z;let Y=[Z.k];return U[F].forEach(q=>{let Q=Vu(q,1,3);typeof Q!="string"&&Q.n&&Y.indexOf(Q.k)<0&&Y.push(Q.k)}),{k:Y.join(" + "),n:Z.n,all:Y}}),V=S.length-2;if(V>9){let B=Math.min(7,Math.max(3,Math.round(V/7))),F=Et=>typeof O[Et]=="string"||!O[Et].n?null:O[Et].n.e,Z=[];for(let Et=1;Et<V;Et++)Z.push({at:Et,s:Math.hypot(S[Et+1][0]-S[Et][0],S[Et+1][1]-S[Et][1])+(F(Et)!==F(Et+1)?14:0)});let Y=Z.sort((Et,Ft)=>Ft.s-Et.s).slice(0,B-1).map(Et=>Et.at).sort((Et,Ft)=>Et-Ft),q=[],Q=1;Y.concat([V]).forEach(Et=>{let Ft=[];for(let _t=Q;_t<=Et;_t++)Ft.push(_t);Ft.length&&q.push(Ft),Q=Et+1});let et=[S[0]],z=[0],mt=[O[0]];return q.forEach((Et,Ft)=>{let _t=Et.reduce((Re,Jt)=>Re+S[Jt][0],0)/Et.length,Xt=Et.reduce((Re,Jt)=>Re+S[Jt][1],0)/Et.length,Ot=[],Kt={},pe=null,De=1e9;Et.forEach(Re=>{let Jt=O[Re];if(typeof Jt=="string"||!Jt.n)return;(Jt.all||[Jt.k]).forEach(Ye=>{Ot.indexOf(Ye)<0&&Ot.push(Ye)}),Jt.n.e!=null&&(Kt[Jt.n.e]=(Kt[Jt.n.e]||0)+(Jt.all?Jt.all.length:1));let ze=Math.hypot(Jt.n.x-_t,Jt.n.y-Xt);ze<De&&(De=ze,pe=Jt.n)}),et.push([_t,Xt]),z.push(E[Et[Et.length-1]]),mt.push({k:"Cluster "+(Ft+1),n:pe,cl:{i:Ft+1,ids:Ot,E:Kt,pts:Et.map(Re=>S[Re]),cx:_t,cy:Xt}})}),et.push(S[S.length-1]),z.push(E[E.length-1]),mt.push(O[O.length-1]),{k:o,w:h,st:et,idx:z,names:mt,ncl:q.length,nstops:V}}return{k:o,w:h,st:S,idx:E,names:O}}let ms=new Kn;dt.add(ms);let Mr=[];function Ip(o){for(;ms.children.length;)ms.children.pop().geometry.dispose();Mr.forEach(h=>{h.hid=!0,h.el.style.display="none"}),Mr=[],o.names.forEach(h=>{if(typeof h=="string"||!h.cl)return;let _=h.cl,S=Object.keys(_.E).sort((q,Q)=>_.E[Q]-_.E[q])[0],E=S!=null?`rgb(${t.emo[S][1].join(",")})`:"#555",C=Math.max(7,Math.min(60,Math.max(..._.pts.map(q=>Math.abs(q[0]-_.cx)))+6)),U=Math.max(7,Math.min(45,Math.max(..._.pts.map(q=>Math.abs(q[1]-_.cy)))+6)),O=[];for(let q=0;q<72;q++){let Q=q/72*Math.PI*2,et=Math.max(1,Math.min(a-1,_.cx+Math.cos(Q)*C)),z=Math.max(1,Math.min(l-1,_.cy+Math.sin(Q)*U));O.push(new G(Tt(et),zt(et,z),Vt(z)))}let V=new ti(O,!0),B=Oe(new Xe({color:new _e(E),roughness:.8,opacity:1}),10),F=Oe(new Xe({color:16777215,roughness:.9,opacity:.9}),9),Z=Math.max(14,Math.round(V.getLength()/7));for(let q=0;q<Z;q++){let Q=q/Z,et=(q+.55)/Z,z=new ee(ue(V,3.6,3.4,12,Q,et),F);z.renderOrder=23,z.userData.cl=_.i,ms.add(z);let mt=new ee(ue(V,2.2,3.6,12,Q,et),B);mt.renderOrder=24,mt.userData.cl=_.i,ms.add(mt)}let Y=Tn(String(_.i),"wl",_.cx,Math.max(2,_.cy-U),4,7,-13,-13);Y.el.style.background=E,Y.el.style.color="#fff",Y.el.style.borderColor="#fff",Y.cl=_.i,Mr.push(Y)})}function Xu(o){ms.children.forEach(h=>{let _=h.userData.cl===o;h.material=h.material,h.visible=!0,h.material.opacity=_?1:.35}),Mr.forEach(h=>{h.el.style.opacity=h.cl===o?"1":"0.45"})}let bo=(o,h,_)=>{let S=o.filter((C,U)=>U%2===0||U===o.length-1).map(C=>new G(Tt(C[0]),zt(C[0],C[1])+2+h*.4,Vt(C[1])));if(S.length<2)return null;S.length===2&&S.splice(1,0,S[0].clone().lerp(S[1],.5));let E=new ti(S);return{c:E,g:ue(E,_*2.4,_>2.5?1.6:_>1.5?1.8:1.6)}};function Jc(){for(;xi.children.length;){let o=xi.children.pop();o.geometry.dispose(),o.material!==ya&&o.material!==va&&o.material!==Zc&&o.material.dispose()}}let qu=0;function Yu(o){let h=window.gsmNav;if(!h)return;let _=qu;qu=o,!(h.busy()||o===_)&&(!_&&o?h.push("walk",()=>qi(),{h:i}):o?o>_?h.push("walkstep",()=>Ys(_),{h:i,f:_}):h.dropWhile(S=>S.k==="walkstep"&&S.x&&S.x.h===i&&S.x.f>=o):h.dropLast(S=>S.k==="walk"&&S.x&&S.x.h===i))}let Lp=o=>{let h=String(o).slice((t.np||"N").length);return t.notes.find(_=>String(_.k)===h)||null};function Zu(o,h){let _=o.names[h],S=o.st.length-1,E={i:h,n:S,k:o.k,goal:h===S,name:typeof _=="string"?_:_.k,ks:[],E:{},cl:!1};if(typeof _!="string"){let C=_.cl?_.cl.ids:_.n?_.all||[_.k]:[];E.cl=!!_.cl,C.forEach(U=>{let O=Lp(U);O&&(E.ks.push(+O.k),O.e!=null&&(E.E[O.e]=(E.E[O.e]||0)+1))})}return E}let qs=document.createElement("div");qs.className="wnp",f.appendChild(qs);let $c=o=>String(o??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");function Np(o){qs.innerHTML='<div class="wnph">THE NOTES HERE</div>'+o.ks.map(h=>{let _=t.notes.find(S=>String(S.k)===String(h));return _?'<div class="wnr"><b>'+$c((t.np||"N")+_.k)+"</b>"+(_.e!=null?' <span class="wne" style="background:rgb('+t.emo[_.e][1].join(",")+')"></span>'+t.emo[_.e][0].toLowerCase():"")+" \xB7 "+$c(String(_.t||"").replace(/\s+/g," "))+"</div>":""}).join("")}function Ju(o,h,_){let S=ae.querySelector(".wk"),E=o.names,C=U=>typeof U=="string"?U:U.k;if(E.forEach((U,O)=>{if(O){let B=document.createElement("i");B.textContent="\u203A",S.appendChild(B)}let V=document.createElement("span");V.textContent=C(U),V.className=_?"dn":O===h?"at":O===h-1?"fr":O<h?"dn":"",V.title=O?"Go to stop "+O:"The start",V.onclick=B=>{B.stopPropagation(),Ys(Math.max(1,O))},S.appendChild(V)}),t.onAhead){let U=document.createElement("i");U.textContent="\u203A",S.appendChild(U);let O=document.createElement("span");O.textContent="LOOKING AHEAD",O.className=_?"at":"",O.title="The forecast, on to step 12",O.onclick=V=>{V.stopPropagation(),Eo(0)},S.appendChild(O)}}function Ys(o){let h=fn;if(!h)return;let _=h.st.length;o=Math.max(1,Math.min(_-1,o)),h.i=o,h.ah=null,Yu(o),Jc();let S=h.w.ri,E=h.idx[o-1],C=h.idx[o];if(E>0){let Y=bo(h.w.rp.slice(0,E+1),S,.9);Y&&xi.add(new ee(Y.g,Oe(new Xe({color:h.k==="B"?"#666666":ce[h.k]||"#111",roughness:.8}),7)))}let U=bo(h.w.rp.slice(E,Math.max(E+2,C+1)),S,2.1);if(U){xi.add(new ee(U.g,ya)),xi.add(new ee(U.g.clone(),Zc));let Y=bo(h.w.rp.slice(E,Math.max(E+2,C+1)),S,3.6);Y&&xi.add(new ee(Y.g,va));let q=U.c.getLength(),Q=Math.max(0,1-13/q);xi.add(new ee(ue(U.c,11,1.9,16,Q,1,!0),ya)),xi.add(new ee(ue(U.c,14.5,1.8,16,Math.max(0,Q-1.5/q),1,!0),va))}xi.children.forEach(Y=>{Y.renderOrder=Y.material===ya?22:Y.material===va?21:Y.material===Zc?19:20});let O=h.names,V=O[o],B=O[o-1];_a({at:h.st[o],title:[B,V].map(Y=>typeof Y=="string"?"":Y.k).join(" ")}),h.ncl&&Xu(V&&V.cl?V.cl.i:-1);let F=Zu(h,o),Z=null;if(t.onStop)try{Z=t.onStop(F)}catch{Z=null}else if(t.onWalk)try{t.onWalk(o,_-1)}catch{}if(ae.innerHTML='<div class="wk"></div><div class="ta"></div><div class="wrow"><div class="tx"></div><div class="wbk"></div></div>',ae.appendChild(wo),Ju(h,o,!1),ae.querySelector(".ta").textContent="PATHWAY "+h.k+" \xB7 STOP "+o+" OF "+(_-1)+" \xB7 "+(F.goal?"THE GOAL":String(F.name).toUpperCase()),Z)ae.querySelector(".tx").innerHTML=Z.story||"",ae.querySelector(".wbk").innerHTML=(Z.blocks||[]).map(Y=>'<div class="wb1"><span class="wbl">'+$c(Y.lab)+"</span> "+Y.html+"</div>").join("");else{let Y=typeof V=="string"?null:V.n;ae.querySelector(".tx").textContent=V==="GOAL"?t.goalText||"The goal.":Y?String(Y.t||"").slice(0,220):""}qs.classList.remove("on"),gs.classList.toggle("off",!F.ks.length),gs.textContent="The notes here",Np(F),Zs.disabled=o<=1,Js.textContent=o>=_-1?t.onAhead?"Look ahead \u203A":"Done":"Next \u203A",jc(),Ne=!0}function Eo(o){let h=fn;if(!h||!t.onAhead)return;let _=null;try{_=t.onAhead(o)}catch{_=null}if(!_){qi();return}h.ah=_,Jc(),_a(null),h.ncl&&Xu(-1);let S=bo(h.w.rp,h.w.ri,1.2);if(S){let E=new ee(S.g,Oe(new Xe({color:h.k==="B"?"#666666":ce[h.k]||"#111",roughness:.8}),7));E.renderOrder=20,xi.add(E)}ae.innerHTML='<div class="wk"></div><div class="ta"></div><div class="wrow"><div class="tx wah"></div><div class="wbk wah"></div></div>',ae.appendChild(wo),Ju(h,-1,!0),ae.querySelector(".ta").textContent="PATHWAY "+h.k+" \xB7 LOOKING AHEAD"+(_.max?" \xB7 STEP "+_.step+" OF "+_.max:""),ae.querySelector(".tx").innerHTML=_.story||"",ae.querySelector(".wbk").innerHTML=_.side||"",qs.classList.remove("on"),gs.classList.add("off"),Zs.disabled=!1,Js.textContent=_.max&&_.step<_.max?"Next step \u203A":"Done",jc(),Ne=!0}let Kc=new G;function jc(){let o=fn;if(!o)return;if(f.classList.contains("capdock")){ae.style.top="",(f.classList.contains("fs")||f.classList.contains("cfs"))&&Math.abs(ae.offsetHeight+16-(f._capH||0))>2&&Cn();return}let h=it.domElement.clientWidth,_=it.domElement.clientHeight,S=parseFloat(it.domElement.style.marginLeft)||0,E=o.idx[o.i-1],C=o.idx[o.i],U=[];for(let z=E;z<=C;z+=Math.max(1,Math.floor((C-E)/12)))U.push(o.w.rp[z]);U.push(o.w.rp[C]);let O=U.map(z=>(Kc.set(Tt(z[0]),zt(z[0],z[1])+2,Vt(z[1])).project(L),[S+(Kc.x*.5+.5)*h,(-Kc.y*.5+.5)*_])),V=ae.offsetWidth,B=ae.offsetHeight,F=f.clientWidth,Z=f.clientHeight,Y=18,q=[[S+12,44],[S+12,Z-B-12],[F-V-12,Z-B-12],[F-V-12,44]],Q=q[0],et=1e9;q.forEach(([z,mt])=>{let Et=O.filter(([Ft,_t])=>Ft>z-Y&&Ft<z+V+Y&&_t>mt-Y&&_t<mt+B+Y).length;Et<et&&(et=Et,Q=[z,mt])}),ae.style.left=Math.max(S+4,Q[0])+"px",ae.style.right="auto",ae.style.top=Math.max(4,Q[1])+"px"}let Sr=null;function Dp(){!t.card||Sr||(Sr={fs:!f.classList.contains("fs"),leg:!si.classList.contains("shut"),z:st.enableZoom,p:st.enablePan},Sr.fs&&(Hc(),f.classList.add("fs"),document.documentElement.style.overflow="hidden"),f.classList.add("console"),si.classList.add("shut"),Ni.textContent="Legend",st.enableZoom=!1,st.enablePan=!1,Yi=!1,Cn())}function Up(){if(!Sr)return;let o=Sr;Sr=null,f.classList.remove("console"),st.enableZoom=o.z,st.enablePan=o.p,qs.classList.remove("on"),o.leg&&(si.classList.remove("shut"),Ni.textContent="Hide legend"),o.fs&&(f.classList.remove("fs"),document.documentElement.style.overflow="",ri.textContent="Full screen"),Yi=!1,Cn()}function $u(o){on&&Xs(),o=o||An||"A";let h=Wu(o);if(!h)return;if(t.onWalkStart)try{t.onWalkStart(o,h.names.map((S,E)=>E?Zu(h,E):null))}catch{}let _=Wu(o)||h;fn=_,f.classList.add("walking"),K=null,Ht(),Dp(),Object.keys(ge).forEach(S=>{let E=ge[S];E.mat.opacity=S===_.k?.22:.06,E.edge&&(E.edge.material.opacity=S===_.k?.15:.05),E.shell&&(E.shell.opacity=.05),(E.nums||[]).forEach(C=>{C.hid=!0}),E.badges.forEach(C=>{C.el.style.opacity=.2})}),_.ncl&&Ip(_),Ys(1)}st.addEventListener("end",()=>{fn&&jc()});function qi(){if(fn){for(fn=null,Yu(0),Jc();ms.children.length;)ms.children.pop().geometry.dispose();if(Mr.forEach(o=>{o.hid=!0,o.el.style.display="none"}),Mr=[],_a(null),f.classList.remove("walking"),ae.style.display="none",ae.innerHTML="",ae.style.top="",ae.style.right="",nn(),Qc(),t.onWalk)try{t.onWalk(null)}catch{}Up(),Ne=!0}}let wo=document.createElement("div");wo.className="walkbar";let Zs=document.createElement("button"),Js=document.createElement("button"),To=document.createElement("button"),gs=document.createElement("button");Zs.className=To.className="bt",Js.className="bt wnx",gs.className="bt wnts",Zs.textContent="\u2039 Back",Js.textContent="Next \u203A",To.textContent="Stop",gs.textContent="The notes here",[Zs,Js,To,gs].forEach(o=>{o.type="button",wo.appendChild(o)}),Zs.onclick=o=>{o.stopPropagation();let h=fn;h&&(h.ah?h.ah.max&&h.ah.step>h.ah.min?Eo(h.ah.step-1):Ys(h.st.length-1):Ys(h.i-1))},Js.onclick=o=>{o.stopPropagation();let h=fn;h&&(h.ah?h.ah.max&&h.ah.step<h.ah.max?Eo(h.ah.step+1):qi():h.i>=h.st.length-1?t.onAhead?Eo(0):qi():Ys(h.i+1))},To.onclick=o=>{o.stopPropagation(),qi()},gs.onclick=o=>{o.stopPropagation();let h=qs.classList.toggle("on");gs.textContent=h?"Hide the notes":"The notes here"};let Ma=document.createElement("div");Ma.className="wad",Ma.innerHTML='<span class="wadt">See the dynamics of change in action</span>',f.appendChild(Ma);let $s=document.createElement("button");$s.type="button",$s.className="bt wgo",$s.style.position="static",$s.textContent="Walk through it and look ahead",Ma.appendChild($s);function Qc(){let o=An||"A",h=ge[o]&&ge[o].stops&&ge[o].stops.length>=3;Ma.style.display=t.card&&h?"":"none",$s.title="Pathway "+o+", stop by stop, then the forecast on to step 12"}$s.onclick=o=>{o.stopPropagation(),fn?qi():$u()},document.addEventListener("keydown",o=>{!fn||!i.isConnected||(o.key==="ArrowRight"?(o.preventDefault(),Js.onclick(o)):o.key==="ArrowLeft"?(o.preventDefault(),Zs.onclick(o)):o.key==="Escape"&&qi())}),Qc(),Rn.onclick=o=>{o.stopPropagation(),Yc()},xr.onclick=o=>{o.stopPropagation(),Xs()},f.addEventListener("pointerdown",o=>{on&&!(o.target.closest&&o.target.closest(".bt,.grfs"))&&Hu()}),yo.onclick=()=>{on&&Xs(),Yi=!1,vr()},ri.onclick=()=>{let o=!f.classList.contains("fs");o&&Hc(),Yi=!1,f.classList.toggle("fs",o),t.onFs&&t.onFs(o,f),ri.textContent=o?"Close full screen":"Full screen",document.documentElement.style.overflow=o?"hidden":"",Cn()};let Ku=o=>{if(o.key!=="Escape")return;on?Xs():f.classList.contains("fs")&&ri.onclick();let h=f.classList.contains("fs");ri.textContent==="Close full screen"!==h&&(ri.textContent=h?"Close full screen":"Full screen",h||(document.documentElement.style.overflow=""),Yi=!1,Cn())};document.addEventListener("keydown",Ku);let Ne=!0,br=!0,ju=0,th=!1;function Cn(){let o=f.classList.contains("fs"),h=o?window.innerWidth:f.clientWidth;if(!h)return;let _=t.card&&i.closest(".gtfs-on"),S=(o||_)&&f.classList.contains("capdock"),E=o?window.innerHeight:Math.round(_?Math.max(S?520:420,window.innerHeight*(S?1:.78)-(S?72:0)):Math.max(h<480&&!t.card?240:300,Math.min(t.card?520:620,h*(t.card?.62:.56))));f.classList.toggle("cfs",!!_),_&&Hc(),g.style.display=w.style.display=_?"none":"";let C=(o||_)&&!si.classList.contains("shut")?Math.min(340,Math.round(h*.86)):0,U=Math.max(200,h-C);typeof ae<"u"&&(ae.style.right=S?"12px":ae.style.right);let O=S&&typeof ae<"u"?ae.offsetHeight+16:0,V=Math.max(240,E-O-(O&&it.domElement.offsetTop||0));f._capH=O,f.style.height=o?"":E+"px",it.setSize(U,V),it.domElement.style.marginLeft=C+"px",p.style.left=C+"px",m.style.left=C+6+"px",typeof ae<"u"&&(ae.style.left=C+12+"px"),typeof Di<"u"&&(Di.style.left=C+U/2+"px",Di.style.bottom=O?O+14+"px":"");let B=f.querySelector(".fslay");B&&(B.style.left=C+12+"px",B.style.maxWidth=Math.max(220,U*.62)+"px"),L.aspect=U/V,L.fov=30,L.updateProjectionMatrix(),ju=h,typeof vr=="function"&&!Yi&&vr(),Ne=!0}let Ao=window.ResizeObserver?new ResizeObserver(Cn):null;Ao&&Ao.observe(f),window.addEventListener("resize",Cn);let Yi=!1;st.addEventListener("start",()=>{Yi=!0}),st.addEventListener("change",()=>{Ne=!0,K||(j.style.display="none")});let Ro=new G,Ui=new G,eh=new G;function Qu(){let o=it.domElement.clientWidth,h=it.domElement.clientHeight,_=[],S=[],E=new G(0,1,0).applyQuaternion(L.quaternion);Pi.forEach(B=>{if(!B.head||B.hid||B.off||(Ui.copy(B.head).project(L),Ui.z>1))return;eh.copy(B.head).addScaledVector(E,2.8).project(L);let F=1.5*Math.max(3,Math.hypot((eh.x-Ui.x)*.5*o,(eh.y-Ui.y)*.5*h));S.push({o:B,x:(Ui.x*.5+.5)*o,y:(-Ui.y*.5+.5)*h,r:F})});let C=[];W.forEach(B=>{Ui.copy(B).project(L),Ui.z<=1&&C.push([(Ui.x*.5+.5)*o,(-Ui.y*.5+.5)*h])});let U=(B,F,Z,Y,q)=>{if(B.el.textContent==="GOAL")return 0;let Q=0;for(let et of C)et[0]>F-3&&et[0]<F+Y+3&&et[1]>Z-3&&et[1]<Z+q+3&&(Q+=30);return Q},O=(B,F,Z,Y)=>{let q=0;for(let Q of _)B<Q[0]+Q[2]&&B+Z>Q[0]&&F<Q[1]+Q[3]&&F+Y>Q[1]&&(q+=Math.min(B+Z,Q[0]+Q[2])-Math.max(B,Q[0])+1);return q},V=(B,F,Z,Y,q)=>{let Q=0;if(!B.isN)return 0;for(let et of S){if(et.o===B)continue;let z=Math.max(F,Math.min(et.x,F+Y)),mt=Math.max(Z,Math.min(et.y,Z+q));(z-et.x)**2+(mt-et.y)**2<(et.r+1)**2&&(Q+=40+et.r)}return Q};Pi.map(B=>(Ro.copy(B.v).project(L),B.sx=(Ro.x*.5+.5)*o,B.sy=(-Ro.y*.5+.5)*h,{o:B,x:B.sx+(B.rt&&o<560?-(B.el.offsetWidth||0)-6:B.ax)-(B.cen?(B.el.offsetWidth||0)/2:0),y:B.sy+B.ay,off:Ro.z>1})).sort((B,F)=>F.o.pri-B.o.pri||B.o.sy-F.o.sy).forEach(B=>{let F=B.o,Z=/\bside\b/.test(F.el.className);if(F.hid||B.off||!Z&&(B.x<-24||B.x>o+24||B.y<-24||B.y>h+24)){F.el.style.display="none",F.ld&&(F.ld.style.display="none");return}F.el.style.display="";let Y=F.el.offsetWidth||30,q=F.el.offsetHeight||16,Q=B.x,et=B.y;if(!/\bside\b/.test(F.el.className)&&(O(Q,et,Y,q)||V(F,Q,et,Y,q)||U(F,Q,et,Y,q))){let _t=F.sx,Xt=F.sy,Ot=4,Kt=[];[0,1,2,3].forEach(Re=>{let Jt=Re*(q+2);Kt.push([B.x,B.y-Jt-0],[_t+Ot+Jt,Xt-q/2],[_t-Ot-Y-Jt,Xt-q/2],[_t-Y/2,Xt-Ot-q-Jt],[_t-Y/2,Xt+Ot+Jt],[_t+Ot+Jt*.7,Xt-Ot-q-Jt*.7],[_t-Ot-Y-Jt*.7,Xt-Ot-q-Jt*.7],[_t+Ot+Jt*.7,Xt+Ot+Jt*.7],[_t-Ot-Y-Jt*.7,Xt+Ot+Jt*.7])});let pe=null,De=1e9;for(let Re=0;Re<Kt.length;Re++){let[Jt,ze]=Kt[Re];if(Jt<2||Jt+Y>o-2||ze<2||ze+q>h-2)continue;let Ye=O(Jt,ze,Y,q)*20+V(F,Jt,ze,Y,q)*20+U(F,Jt,ze,Y,q)*20+Re;if(Ye<De&&(De=Ye,pe=Kt[Re]),Ye===Re)break}pe&&(Q=pe[0],et=pe[1])}if(F.isN){let _t=L.position.distanceTo(F.v),Xt=L.position.distanceTo(st.target),Ot=Math.max(0,Math.min(1,(_t-Xt*.95)/(Xt*.4))),Kt=(1-.35*Ot).toFixed(2);F.el.style.filter=Kt==="1.00"?"":"opacity("+Kt+")"}Q=Math.max(2,Math.min(o-Y-2,Q)),Z&&(et=Math.max(2,Math.min(h-q-2-0,et))),Z&&o<560?_.push([Q-8,et-6,Y+16,q+12]):_.push([Q,et,Y,q]),F.el.style.transform=`translate(${Q.toFixed(1)}px,${et.toFixed(1)}px)`;let z=Math.max(Q,Math.min(F.sx,Q+Y)),mt=Math.max(et,Math.min(F.sy,et+q)),Et=Math.hypot(z-F.sx,mt-F.sy);if(Math.hypot(Q-B.x,et-B.y)>3&&Et>7&&!Z){F.ld||(F.ld=document.createElement("div"),F.ld.className="ldr",p.insertBefore(F.ld,p.firstChild));let _t=3.5,Xt=Et-_t;F.ld.style.display="block",F.ld.style.width=Xt.toFixed(1)+"px";let Ot=Math.atan2(mt-F.sy,z-F.sx);F.ld.style.transform=`translate(${(F.sx+Math.cos(Ot)*_t).toFixed(1)}px,${(F.sy+Math.sin(Ot)*_t).toFixed(1)}px) rotate(${Ot.toFixed(3)}rad)`,F.ld.style.opacity=F.el.style.opacity||""}else F.ld&&(F.ld.style.display="none")})}let xs=null,Er=null,Ks=null,nh={};t.notes.forEach(o=>{nh[o.k]=o.e});let js=[];function td(){if(br){if(!i.isConnected){ed();return}on?Pp(performance.now()):st.update(),Er&&nd(performance.now()),Ks&&kp(performance.now()),js.fade&&js.fade(performance.now()),!!(t.card&&i.closest(".gtfs-on"))!==th&&(Ne=!0);{let o=ae.style.display==="block"||f.classList.contains("walking");if(o!==f.classList.contains("capdock")&&(f.classList.toggle("capdock",o),ae.style.top=ae.style.right="",Cn(),o&&Cn(),Ne=!0),o&&(f.classList.contains("fs")||f.classList.contains("cfs"))&&Math.abs(ae.offsetHeight+16-(f._capH||0))>2&&(Cn(),Ne=!0),o){let h=ae.querySelector(".wk .at"),_=ae.querySelector(".wk");h&&_&&_._at!==h&&(_._at=h,_.scrollLeft=Math.max(0,h.offsetLeft-_.clientWidth/2))}}Ne&&f.clientWidth&&(rt.forEach(o=>o.rim&&o.rim.quaternion.copy(L.quaternion)),(f.clientWidth!==ju||!!(t.card&&i.closest(".gtfs-on"))!==th)&&!f.classList.contains("fs")&&(th=!!(t.card&&i.closest(".gtfs-on")),Cn()),Pt(),Qu(),Ne=!1),xa&&Sp(),requestAnimationFrame(td)}}function ed(){if(br){br=!1,Ao&&Ao.disconnect(),window.removeEventListener("resize",Cn),document.removeEventListener("keydown",Ku),document.removeEventListener("click",Bt,!0),it.dispose();try{it.forceContextLoss()}catch{}}}Cn(),vr(),td(),ft();let _s=null;function Op(o){if(_s&&(dt.remove(_s),_s.material.alphaMap.dispose(),_s.material.dispose(),_s=null),Ne=!0,o==null||o<0||o>=jt)return;let h=document.createElement("canvas");h.width=Wt.w,h.height=Wt.h;let _=h.getContext("2d"),S=_.createImageData(Wt.w,Wt.h);for(let U=0;U<Wt.h;U++)for(let O=0;O<Wt.w;O++){let V=(U*Wt.w+O)*(jt+3),B=ve(.2,.5,Wt.a[V+o])*ve(.1,.4,Wt.a[V+jt])+(o===wn?Wt.a[V+jt+2]:0),F=(U*Wt.w+O)*4;S.data[F]=S.data[F+1]=S.data[F+2]=Math.round(255*(1-Math.min(1,B))),S.data[F+3]=255}_.putImageData(S,0,0);let E=new ui(h),C=new Nn({color:855309,transparent:!0,opacity:.62,alphaMap:E,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});_s=new ee(Mt,C),_s.renderOrder=1,dt.add(_s)}let Co=(o,h,_)=>{let S=Math.max(0,Math.min(yt-1.001,h/a*(yt-1))),E=Math.max(0,Math.min(Dt-1.001,_/l*(Dt-1))),C=S|0,U=E|0,O=S-C,V=E-U,B=(F,Z)=>o[Z*yt+F];return B(C,U)*(1-O)*(1-V)+B(C+1,U)*O*(1-V)+B(C,U+1)*(1-O)*V+B(C+1,U+1)*O*V};function nd(o){let h=Er;if(!h)return;let _=h.dur?ku(Math.min(1,(o-h.t0)/h.dur)):1,S=_-h.f;h.f=_;for(let E=0;E<yt*Dt;E++)ie.setY(E,h.old[E]+(Me[E]-h.old[E])*_);ie.needsUpdate=!0,Mt.computeVertexNormals(),h.ops.forEach(E=>E(S)),Ne=!0,_>=1&&(Er=null,Mt.computeBoundingSphere(),Mt.computeBoundingBox(),h.walls.forEach(E=>{E.geometry.dispose(),E.geometry=an(E.userData.wall)}),h.done())}function Fp(o){if(js.splice(0).forEach(q=>{dt.remove(q),q.material.alphaMap.dispose(),q.material.dispose()}),!o)return;let h=240,_=Math.max(2,Math.round(h*l/a)),S=new Float32Array(h*_);for(let q=0;q<_;q++)for(let Q=0;Q<h;Q++)S[q*h+Q]=o(Q/(h-1)*a,q/(_-1)*l);let E=new Float32Array(S.length);for(let q=0;q<_;q++)for(let Q=0;Q<h;Q++){let et=0,z=0;for(let mt=-2;mt<=2;mt++)for(let Et=-2;Et<=2;Et++){let Ft=Q+Et,_t=q+mt;Ft>=0&&_t>=0&&Ft<h&&_t<_&&(et+=S[_t*h+Ft],z++)}E[q*h+Q]=et/z}let C=!1,U=q=>{let Q=document.createElement("canvas");Q.width=h,Q.height=_;let et=Q.getContext("2d"),z=et.createImageData(h,_);for(let mt=0;mt<E.length;mt++){let Et=Math.round(255*Math.max(0,Math.min(1,q(E[mt]))));z.data[4*mt]=z.data[4*mt+1]=z.data[4*mt+2]=Et,z.data[4*mt+3]=255,E[mt]>.5&&(C=!0)}return et.putImageData(z,0,0),new ui(Q)},O=U(q=>1-ve(.3,.55,q)),V=U(q=>1-Math.min(1,Math.abs(q-.45)/.07));if(!C){O.dispose(),V.dispose();return}let B=(q,Q,et)=>new Nn({color:q,transparent:!0,opacity:0,alphaMap:Q,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-et,polygonOffsetUnits:-et*2}),F=new ee(Mt,B(855309,O,3)),Z=new ee(Mt,B(16777215,V,4));F.renderOrder=2,Z.renderOrder=3,dt.add(F),dt.add(Z),js.push(F,Z);let Y=performance.now();js.fade=q=>{let Q=(q-Y)/1e3,et=Q<.35?Q/.35:Q<2.2?1:Math.max(0,1-(Q-2.2)/1.2);F.material.opacity=.5*et,Z.material.opacity=.95*et,Ne=!0,et<=0&&Q>1&&(js.fade=null,js.splice(0).forEach(z=>{dt.remove(z),z.material.alphaMap.dispose(),z.material.dispose()}))}}function Bp(o,h,_){Er&&(Er.dur=0,nd(performance.now()));let S=Me,E=Me,C=Wt.a;Me=o.hGrid,o.EF&&o.EF.a.length===Wt.a.length&&(Wt.a=o.EF.a);let U=(z,mt)=>Co(Me,z+a/2,mt+l/2)-Co(E,z+a/2,mt+l/2),O=new Set,V=new Fe,B=[],F=[];dt.traverse(z=>{if(!(z.isMesh||z.isLine||z.isPoints)||z.userData.fix||z.geometry===Mt)return;if(z.userData.wall){F.push(z);return}if(z.isInstancedMesh){let _t=[];for(let Xt=0;Xt<z.count;Xt++)z.getMatrixAt(Xt,V),_t.push(U(V.elements[12],V.elements[14]));B.push(Xt=>{for(let Ot=0;Ot<z.count;Ot++)z.getMatrixAt(Ot,V),V.elements[13]+=_t[Ot]*Xt,z.setMatrixAt(Ot,V);z.instanceMatrix.needsUpdate=!0});return}let mt=z.position;if(z.geometry&&z.geometry.attributes.position&&mt.lengthSq()<1e-9&&z.parent&&z.parent.position.lengthSq()<1e-9){if(O.has(z.geometry))return;O.add(z.geometry);let _t=z.geometry.attributes.position,Xt=new Float32Array(_t.count),Ot=!1;for(let Kt=0;Kt<_t.count;Kt++)Xt[Kt]=U(_t.getX(Kt),_t.getZ(Kt)),Math.abs(Xt[Kt])>1e-4&&(Ot=!0);Ot&&B.push(Kt=>{for(let pe=0;pe<_t.count;pe++)_t.setY(pe,_t.getY(pe)+Xt[pe]*Kt);_t.needsUpdate=!0,z.geometry.computeBoundingSphere()});return}let Ft=U(mt.x,mt.z);Math.abs(Ft)>1e-4&&B.push(_t=>{mt.y+=Ft*_t})}),Pi.forEach(z=>{if(z.el.classList.contains("side"))return;let mt=U(z.v.x,z.v.z);Math.abs(mt)>1e-4&&B.push(Et=>{z.v.y+=mt*Et})});let Z=[];(h.notes||[]).forEach(z=>{z.e!=null&&nh[z.k]!==z.e&&Z.push(z),nh[z.k]=z.e}),Er={t0:performance.now(),dur:700,f:0,old:S,ops:B,walls:F,done:()=>Fp(_||!Z.length?null:(z,mt)=>{let Et=jt+3,Ft=(Math.round(mt/l*(Wt.h-1))*Wt.w+Math.round(z/a*(Wt.w-1)))*Et,_t=0;if(C!==Wt.a)for(let Xt=0;Xt<jt;Xt++)_t=Math.max(_t,Math.abs(Wt.a[Ft+Xt]-C[Ft+Xt]));return Math.min(1,Math.abs(Co(Me,z,mt)-Co(E,z,mt))/1.5+_t*4)})},Ne=!0;let Y={},q=[];(o.tiles||[]).concat(Ks?Ks.list.slice(Ks.i):[]).forEach(z=>{Y[z.k]||(Y[z.k]=1,q.push(z))});let Q=Z.length?Z:h.notes.filter(z=>z.e!=null),et=z=>{let mt=1e9;return Q.forEach(Et=>{mt=Math.min(mt,Math.hypot(Et.x-z.x,Et.y-z.y))}),mt};q.forEach(z=>{z.d=et(z)}),q.sort((z,mt)=>z.d-mt.d),Ks=q.length?{G:o,list:q,i:0,up:0}:null}function kp(o){let h=Ks;if(!h)return;let _=performance.now(),S=Math.min(400,Math.max(14,h.last?(o-h.last)*.6:14));for(h.last=o;h.i<h.list.length&&performance.now()-_<S;){try{h.G.paintTiles([h.list[h.i]])}catch{}h.i++}let E=h.i>=h.list.length;(E||o-h.up>140)&&(h.up=o,he.needsUpdate=!0,At.normalMap&&(At.normalMap.needsUpdate=!0),At.userData.mt&&(At.userData.mt.needsUpdate=!0),Ne=!0),E&&(Ks=null)}function zp(o){return d||!br||!o?Promise.resolve(!1):new Promise(h=>{setTimeout(()=>{if(!br)return h(!1);let S=null;if(!xs){let E=C=>{if(!C)return null;let U=document.createElement("canvas");return U.width=C.width,U.height=C.height,U.getContext("2d").drawImage(C,0,0),U};xs={tcv:E(he.image),ncv:At.normalMap?E(At.normalMap.image):null,mcv:At.userData.mt?E(At.userData.mt.image):null},he.image=xs.tcv,xs.ncv&&(At.normalMap.image=xs.ncv),xs.mcv&&(At.userData.mt.image=xs.mcv)}try{S=pp(document.createElement("div"),Object.assign({},o,{__ground:1,__into:xs,__prev:{hGrid:Me,EF:Wt},__hneu:H}))}catch{S=null}if(!S||!S.hGrid||S.hGrid.length!==Me.length)return h(!1);Bp(S,o,o.__quick),h(!0)},30)})}function Hp(o){ks.forEach(h=>{let _=!o||h.q===o;h.st.visible=h.hd.visible=_,h.sp&&(h.sp.visible=_),h.lo.off=!_,h.lo.el.style.opacity=_?"":"0",h.lo.el.style.pointerEvents=_?"":"none"}),Ne=!0}return{emo:Op,cluster:Ve,loops:Li,hoses:dn,hoseCount(){return Ae},focusQ:Hp,tour:Yc,touring(){return!!on},paused(){return!!on&&on.paused!=null},hl(o){K||(rt.forEach((h,_)=>h.el.classList.toggle("on",_===o)),Hs.length&&ma(o))},setWay(o){o!==An&&(An=o,fn&&qi(),nn(),Qc())},walk(o){$u(o)},walking(){return fn?{k:fn.k,i:fn.i,n:fn.st.length-1,names:fn.names.map(o=>typeof o=="string"?o:o.k)}:null},walkStep(o){Ys(o)},walkEnd(){qi()},hoverWay(o){Wi(o)},repaint:zp,snap(){return Pt(),it.domElement.toDataURL("image/jpeg",.85)},height(){return f.offsetHeight},dispose:ed}}var Iu=new Map;function av(i){if(!i||i.elev!==void 0)return Promise.resolve();let t=[i.X0,i.Y0,i.k].map(e=>(+e).toFixed(7)).join("|");return Iu.has(t)||Iu.set(t,ov(i)),Iu.get(t).then(e=>{i.elev=e},()=>{i.elev=null})}function ov(i){let n=340/i.k,s=Math.max(1,Math.min(15,Math.round(Math.log2(640/n)))),r,a,l,c,u=()=>{let g=2**s;r=Math.floor(i.X0*g/256),a=Math.floor((i.X0+n)*g/256),l=Math.floor(i.Y0*g/256),c=Math.floor((i.Y0+230/i.k)*g/256)};for(u();(a-r+1)*(c-l+1)>36&&s>1;)s--,u();let d=2**s,f=(a-r+1)*256,p=(c-l+1)*256,m=document.createElement("canvas");m.width=f,m.height=p;let v=m.getContext("2d",{willReadFrequently:!0}),w=(a-r+1)*(c-l+1);return new Promise(g=>{let x=w,A=0,N=!1,R=()=>{if(N)return;if(N=!0,A<w)return g(null);let D;try{D=v.getImageData(0,0,f,p).data}catch{return g(null)}let I=new Float32Array(f*p);for(let J=0,tt=0;J<I.length;J++,tt+=4)I[J]=D[tt]*256+D[tt+1]+D[tt+2]/256-32768;let y=(J,tt)=>{let lt=Math.max(0,Math.min(f-1.001,(i.X0+J/i.k)*d-r*256)),H=Math.max(0,Math.min(p-1.001,(i.Y0+tt/i.k)*d-l*256)),at=lt|0,ut=H|0,ot=lt-at,St=H-ut,ht=(xt,vt)=>I[vt*f+xt];return ht(at,ut)*(1-ot)*(1-St)+ht(at+1,ut)*ot*(1-St)+ht(at,ut+1)*(1-ot)*St+ht(at+1,ut+1)*ot*St},T=1e9,$=-1e9;for(let J=0;J<=40;J++)for(let tt=0;tt<=60;tt++){let lt=y(tt/60*340,J/40*230);T=Math.min(T,lt),$=Math.max($,lt)}if(!isFinite(T)||$-T>9e3)return g(null);let X=(J,tt)=>y(J,tt)-T;X.lo=T,X.hi=$,g(X)};setTimeout(R,12e3);for(let D=r;D<=a;D++)for(let I=l;I<=c;I++){let y=new Image;y.crossOrigin="anonymous",y.onload=()=>{try{v.drawImage(y,(D-r)*256,(I-l)*256),A++}catch{}--x===0&&R()},y.onerror=()=>{--x===0&&R()},y.src="https://s3.amazonaws.com/elevation-tiles-prod/terrarium/"+s+"/"+D+"/"+I+".png"}})}window.gsmRelief={mount:pp,prep:av,version:"r2"};})();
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
