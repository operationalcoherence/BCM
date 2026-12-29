(()=>{var lc="187",js={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Qs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Sf=0,hu=1,wf=2;var xr=1,cc=2,da=3,tr=0,Rn=1,Xn=2,_r=0,fa=1,uu=2,du=3,fu=4,Ef=5;var yr=100,Tf=101,Af=102,Rf=103,Cf=104,Pf=200,If=201,Lf=202,Nf=203,pu=204,mu=205,Df=206,Uf=207,Of=208,Ff=209,Bf=210,kf=211,zf=212,Hf=213,Gf=214,wl=0,El=1,Tl=2,jr=3,Al=4,Rl=5,Cl=6,Pl=7,gu=0,Vf=1,Wf=2,qi=0,xu=1,_u=2,yu=3,vo=4,vu=5,Mu=6,bu=7;var Su=300,vr=301,pa=302,hc=303,uc=304,Il=1e3,Vi=1001,Ll=1002,_n=1003,Xf=1004;var Mo=1005;var Vn=1006,dc=1007;var ms=1008;var Kn=1009,wu=1010,Eu=1011,ma=1012,fc=1013,Di=1014,bi=1015,Ui=1016,pc=1017,mc=1018,Mr=1020,Tu=35902,Au=35899,Ru=1021,Cu=1022,Oi=1023,ls=1026,gs=1027,gc=1028,xc=1029,er=1030,_c=1031;var yc=1033,bo=33776,So=33777,wo=33778,Eo=33779,vc=35840,Mc=35841,bc=35842,Sc=35843,wc=36196,Ec=37492,Tc=37496,Ac=37488,Rc=37489,To=37490,Cc=37491,Pc=37808,Ic=37809,Lc=37810,Nc=37811,Dc=37812,Uc=37813,Oc=37814,Fc=37815,Bc=37816,kc=37817,zc=37818,Hc=37819,Gc=37820,Vc=37821,Wc=36492,Xc=36494,qc=36495,Yc=36283,Zc=36284,Ao=36285,Jc=36286;var ja=2300,Nl=2301,bl=2302,nu=2303,iu=2400,su=2401,ru=2402;var qf=3200;var Kc=0,Yf=1,xs="",ln="srgb",Qa="srgb-linear",to="linear",Ve="srgb";var Sl=7680;var Zf=519,Jf=512,Kf=513,$f=514,Pu=515,jf=516,Qf=517,Iu=518,Lu=519,tp=35044;var Nu="300 es",_i=2e3,Qr=2001;function Wm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Xm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function eo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ep(){let i=eo("canvas");return i.style.display="block",i}var Vd={},ta=null;function Du(...i){let t="THREE."+i.shift();ta?ta("log",t,...i):console.log(t,...i)}function np(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function me(...i){i=np(i);let t="THREE."+i.shift();if(ta)ta("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Me(...i){i=np(i);let t="THREE."+i.shift();if(ta)ta("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ya(...i){let t=i.join(" ");t in Vd||(Vd[t]=!0,me(...i))}function ip(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var sp={[wl]:wl,[Tl]:Cl,[Al]:Al,[jr]:Rl,[El]:El,[Cl]:Tl,[Pl]:Pl,[Rl]:jr},Li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wd=1234567,Za=Math.PI/180,ea=180/Math.PI;function ga(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]+"-"+On[t&255]+On[t>>8&255]+"-"+On[t>>16&15|64]+On[t>>24&255]+"-"+On[e&63|128]+On[e>>8&255]+"-"+On[e>>16&255]+On[e>>24&255]+On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]).toLowerCase()}function Ie(i,t,e){return Math.max(t,Math.min(e,i))}function Uu(i,t){return(i%t+t)%t}function qm(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ym(i,t,e){return i!==t?(e-i)/(t-i):0}function Ja(i,t,e){return(1-e)*i+e*t}function Zm(i,t,e,n){return Ja(i,t,1-Math.exp(-e*n))}function Jm(i,t=1){return t-Math.abs(Uu(i,t*2)-t)}function Km(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function $m(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function jm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Qm(i,t){return i+Math.random()*(t-i)}function tg(i){return i*(.5-Math.random())}function eg(i){i!==void 0&&(Wd=i);let t=Wd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ng(i){return i*Za}function ig(i){return i*ea}function sg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function rg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ou(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ag(i,t,e,n,s){let r=Math.cos,a=Math.sin,l=r(e/2),h=a(e/2),u=r((t+n)/2),f=a((t+n)/2),p=r((t-n)/2),g=a((t-n)/2),d=r((n-t)/2),y=a((n-t)/2);switch(s){case"XYX":i.set(l*f,h*p,h*g,l*u);break;case"YZY":i.set(h*g,l*f,h*p,l*u);break;case"ZXZ":i.set(h*p,h*g,l*f,l*u);break;case"XZX":i.set(l*f,h*y,h*d,l*u);break;case"YXY":i.set(h*d,l*f,h*y,l*u);break;case"ZYZ":i.set(h*y,h*d,l*f,l*u);break;default:me("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Fu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rp(i,t){if(t.constructor===Float32Array)return i;let e=Fu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ap(i,t){if(t.constructor===Float32Array)return i;let e=Fu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Bu={DEG2RAD:Za,RAD2DEG:ea,generateUUID:ga,clamp:Ie,euclideanModulo:Uu,mapLinear:qm,inverseLerp:Ym,lerp:Ja,damp:Zm,pingpong:Jm,smoothstep:Km,smootherstep:$m,randInt:jm,randFloat:Qm,randFloatSpread:tg,seededRandom:eg,degToRad:ng,radToDeg:ig,isPowerOfTwo:sg,ceilPowerOfTwo:rg,floorPowerOfTwo:Ou,setQuaternionFromProperEuler:ag,normalize:ap,denormalize:rp},te=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ai=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let h=n[s+0],u=n[s+1],f=n[s+2],p=n[s+3],g=r[a+0],d=r[a+1],y=r[a+2],T=r[a+3];if(p!==T||h!==g||u!==d||f!==y){let _=h*g+u*d+f*y+p*T;_<0&&(g=-g,d=-d,y=-y,T=-T,_=-_);let x=1-l;if(_<.9995){let b=Math.acos(_),P=Math.sin(b);x=Math.sin(x*b)/P,l=Math.sin(l*b)/P,h=h*x+g*l,u=u*x+d*l,f=f*x+y*l,p=p*x+T*l}else{h=h*x+g*l,u=u*x+d*l,f=f*x+y*l,p=p*x+T*l;let b=1/Math.sqrt(h*h+u*u+f*f+p*p);h*=b,u*=b,f*=b,p*=b}}t[e]=h,t[e+1]=u,t[e+2]=f,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],h=n[s+1],u=n[s+2],f=n[s+3],p=r[a],g=r[a+1],d=r[a+2],y=r[a+3];return t[e]=l*y+f*p+h*d-u*g,t[e+1]=h*y+f*g+u*p-l*d,t[e+2]=u*y+f*d+l*g-h*p,t[e+3]=f*y-l*p-h*g-u*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,h=Math.sin,u=l(n/2),f=l(s/2),p=l(r/2),g=h(n/2),d=h(s/2),y=h(r/2);switch(a){case"XYZ":this._x=g*f*p+u*d*y,this._y=u*d*p-g*f*y,this._z=u*f*y+g*d*p,this._w=u*f*p-g*d*y;break;case"YXZ":this._x=g*f*p+u*d*y,this._y=u*d*p-g*f*y,this._z=u*f*y-g*d*p,this._w=u*f*p+g*d*y;break;case"ZXY":this._x=g*f*p-u*d*y,this._y=u*d*p+g*f*y,this._z=u*f*y+g*d*p,this._w=u*f*p-g*d*y;break;case"ZYX":this._x=g*f*p-u*d*y,this._y=u*d*p+g*f*y,this._z=u*f*y-g*d*p,this._w=u*f*p+g*d*y;break;case"YZX":this._x=g*f*p+u*d*y,this._y=u*d*p+g*f*y,this._z=u*f*y-g*d*p,this._w=u*f*p-g*d*y;break;case"XZY":this._x=g*f*p-u*d*y,this._y=u*d*p-g*f*y,this._z=u*f*y+g*d*p,this._w=u*f*p+g*d*y;break;default:me("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],h=e[9],u=e[2],f=e[6],p=e[10],g=n+l+p;if(g>0){let d=.5/Math.sqrt(g+1);this._w=.25/d,this._x=(f-h)*d,this._y=(r-u)*d,this._z=(a-s)*d}else if(n>l&&n>p){let d=2*Math.sqrt(1+n-l-p);this._w=(f-h)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+u)/d}else if(l>p){let d=2*Math.sqrt(1+l-n-p);this._w=(r-u)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(h+f)/d}else{let d=2*Math.sqrt(1+p-n-l);this._w=(a-s)/d,this._x=(r+u)/d,this._y=(h+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,h=e._y,u=e._z,f=e._w;return this._x=n*f+a*l+s*u-r*h,this._y=s*f+a*h+r*l-n*u,this._z=r*f+a*u+n*h-s*l,this._w=a*f-n*l-s*h-r*u,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let h=1-e;if(l<.9995){let u=Math.acos(l),f=Math.sin(u);h=Math.sin(h*u)/f,e=Math.sin(e*u)/f,this._x=this._x*h+n*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+a*e,this._onChangeCallback()}else this._x=this._x*h+n*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,h=t.w,u=2*(a*s-l*n),f=2*(l*e-r*s),p=2*(r*n-a*e);return this.x=e+h*u+a*p-l*f,this.y=n+h*f+l*u-r*p,this.z=s+h*p+r*f-a*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this.z=Ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this.z=Ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,h=e.z;return this.x=s*h-r*l,this.y=r*a-n*h,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Lh.copy(this).projectOnVector(t),this.sub(Lh)}reflect(t){return this.sub(Lh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Lh=new G,Xd=new ai,we=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,l,h,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,h,u)}set(t,e,n,s,r,a,l,h,u){let f=this.elements;return f[0]=t,f[1]=s,f[2]=l,f[3]=e,f[4]=r,f[5]=h,f[6]=n,f[7]=a,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],h=n[6],u=n[1],f=n[4],p=n[7],g=n[2],d=n[5],y=n[8],T=s[0],_=s[3],x=s[6],b=s[1],P=s[4],R=s[7],N=s[2],D=s[5],v=s[8];return r[0]=a*T+l*b+h*N,r[3]=a*_+l*P+h*D,r[6]=a*x+l*R+h*v,r[1]=u*T+f*b+p*N,r[4]=u*_+f*P+p*D,r[7]=u*x+f*R+p*v,r[2]=g*T+d*b+y*N,r[5]=g*_+d*P+y*D,r[8]=g*x+d*R+y*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],h=t[6],u=t[7],f=t[8];return e*a*f-e*l*u-n*r*f+n*l*h+s*r*u-s*a*h}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],h=t[6],u=t[7],f=t[8],p=f*a-l*u,g=l*h-f*r,d=u*r-a*h,y=e*p+n*g+s*d;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/y;return t[0]=p*T,t[1]=(s*u-f*n)*T,t[2]=(l*n-s*a)*T,t[3]=g*T,t[4]=(f*e-s*h)*T,t[5]=(s*r-l*e)*T,t[6]=d*T,t[7]=(n*h-u*e)*T,t[8]=(a*e-n*r)*T,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let h=Math.cos(r),u=Math.sin(r);return this.set(n*h,n*u,-n*(h*a+u*l)+a+t,-s*u,s*h,-s*(-u*a+h*l)+l+e,0,0,1),this}scale(t,e){return Ya("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nh.makeScale(t,e)),this}rotate(t){return Ya("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nh.makeRotation(-t)),this}translate(t,e){return Ya("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Nh=new we,qd=new we().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yd=new we().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function og(){let i={enabled:!0,workingColorSpace:Qa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ve&&(s.r=os(s.r),s.g=os(s.g),s.b=os(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ve&&(s.r=$r(s.r),s.g=$r(s.g),s.b=$r(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xs?to:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qa]:{primaries:t,whitePoint:n,transfer:to,toXYZ:qd,fromXYZ:Yd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:n,transfer:Ve,toXYZ:qd,fromXYZ:Yd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}var Ue=og();function os(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $r(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fr,Dl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Fr===void 0&&(Fr=eo("canvas")),Fr.width=t.width,Fr.height=t.height;let s=Fr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Fr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=eo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=os(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(os(e[n]/255)*255):e[n]=os(e[n]);return{data:e,width:t.width,height:t.height}}else return me("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lg=0,na=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=ga(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Dh(s[a].image)):r.push(Dh(s[a]))}else r=Dh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Dh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Dl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(me("Texture: Unable to serialize Texture."),{})}var cg=0,Uh=new G,Wn=class i extends Li{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Vi,s=Vi,r=Vn,a=ms,l=Oi,h=Kn,u=i.DEFAULT_ANISOTROPY,f=xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=ga(),this.name="",this.source=new na(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=h,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new we,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uh).x}get height(){return this.source.getSize(Uh).y}get depth(){return this.source.getSize(Uh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){me(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){me(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Su)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Il:t.x=t.x-Math.floor(t.x);break;case Vi:t.x=t.x<0?0:1;break;case Ll:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Il:t.y=t.y-Math.floor(t.y);break;case Vi:t.y=t.y<0?0:1;break;case Ll:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=Su;Wn.DEFAULT_ANISOTROPY=1;var an=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,h=t.elements,u=h[0],f=h[4],p=h[8],g=h[1],d=h[5],y=h[9],T=h[2],_=h[6],x=h[10];if(Math.abs(f-g)<.01&&Math.abs(p-T)<.01&&Math.abs(y-_)<.01){if(Math.abs(f+g)<.1&&Math.abs(p+T)<.1&&Math.abs(y+_)<.1&&Math.abs(u+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let P=(u+1)/2,R=(d+1)/2,N=(x+1)/2,D=(f+g)/4,v=(p+T)/4,C=(y+_)/4;return P>R&&P>N?P<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(P),s=D/n,r=v/n):R>N?R<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(R),n=D/s,r=C/s):N<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),n=v/r,s=C/r),this.set(n,s,r,e),this}let b=Math.sqrt((_-y)*(_-y)+(p-T)*(p-T)+(g-f)*(g-f));return Math.abs(b)<.001&&(b=1),this.x=(_-y)/b,this.y=(p-T)/b,this.z=(g-f)/b,this.w=Math.acos((u+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this.z=Ie(this.z,t.z,e.z),this.w=Ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this.z=Ie(this.z,t,e),this.w=Ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ul=class extends Li{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new an(0,0,t,e),this.scissorTest=!1,this.viewport=new an(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Wn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new na(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class extends Ul{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},no=class extends Wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ol=class extends Wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ke=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,l,h,u,f,p,g,d,y,T,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,h,u,f,p,g,d,y,T,_)}set(t,e,n,s,r,a,l,h,u,f,p,g,d,y,T,_){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=l,x[13]=h,x[2]=u,x[6]=f,x[10]=p,x[14]=g,x[3]=d,x[7]=y,x[11]=T,x[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Br.setFromMatrixColumn(t,0).length(),r=1/Br.setFromMatrixColumn(t,1).length(),a=1/Br.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),h=Math.cos(s),u=Math.sin(s),f=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let g=a*f,d=a*p,y=l*f,T=l*p;e[0]=h*f,e[4]=-h*p,e[8]=u,e[1]=d+y*u,e[5]=g-T*u,e[9]=-l*h,e[2]=T-g*u,e[6]=y+d*u,e[10]=a*h}else if(t.order==="YXZ"){let g=h*f,d=h*p,y=u*f,T=u*p;e[0]=g+T*l,e[4]=y*l-d,e[8]=a*u,e[1]=a*p,e[5]=a*f,e[9]=-l,e[2]=d*l-y,e[6]=T+g*l,e[10]=a*h}else if(t.order==="ZXY"){let g=h*f,d=h*p,y=u*f,T=u*p;e[0]=g-T*l,e[4]=-a*p,e[8]=y+d*l,e[1]=d+y*l,e[5]=a*f,e[9]=T-g*l,e[2]=-a*u,e[6]=l,e[10]=a*h}else if(t.order==="ZYX"){let g=a*f,d=a*p,y=l*f,T=l*p;e[0]=h*f,e[4]=y*u-d,e[8]=g*u+T,e[1]=h*p,e[5]=T*u+g,e[9]=d*u-y,e[2]=-u,e[6]=l*h,e[10]=a*h}else if(t.order==="YZX"){let g=a*h,d=a*u,y=l*h,T=l*u;e[0]=h*f,e[4]=T-g*p,e[8]=y*p+d,e[1]=p,e[5]=a*f,e[9]=-l*f,e[2]=-u*f,e[6]=d*p+y,e[10]=g-T*p}else if(t.order==="XZY"){let g=a*h,d=a*u,y=l*h,T=l*u;e[0]=h*f,e[4]=-p,e[8]=u*f,e[1]=g*p+T,e[5]=a*f,e[9]=d*p-y,e[2]=y*p-d,e[6]=l*f,e[10]=T*p+g}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hg,t,ug)}lookAt(t,e,n){let s=this.elements;return ni.subVectors(t,e),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),zs.crossVectors(n,ni),zs.lengthSq()===0&&(Math.abs(n.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),zs.crossVectors(n,ni)),zs.normalize(),Qo.crossVectors(ni,zs),s[0]=zs.x,s[4]=Qo.x,s[8]=ni.x,s[1]=zs.y,s[5]=Qo.y,s[9]=ni.y,s[2]=zs.z,s[6]=Qo.z,s[10]=ni.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],h=n[8],u=n[12],f=n[1],p=n[5],g=n[9],d=n[13],y=n[2],T=n[6],_=n[10],x=n[14],b=n[3],P=n[7],R=n[11],N=n[15],D=s[0],v=s[4],C=s[8],Q=s[12],q=s[1],J=s[5],nt=s[9],st=s[13],W=s[2],ut=s[6],pt=s[10],ct=s[14],Tt=s[3],dt=s[7],bt=s[11],Et=s[15];return r[0]=a*D+l*q+h*W+u*Tt,r[4]=a*v+l*J+h*ut+u*dt,r[8]=a*C+l*nt+h*pt+u*bt,r[12]=a*Q+l*st+h*ct+u*Et,r[1]=f*D+p*q+g*W+d*Tt,r[5]=f*v+p*J+g*ut+d*dt,r[9]=f*C+p*nt+g*pt+d*bt,r[13]=f*Q+p*st+g*ct+d*Et,r[2]=y*D+T*q+_*W+x*Tt,r[6]=y*v+T*J+_*ut+x*dt,r[10]=y*C+T*nt+_*pt+x*bt,r[14]=y*Q+T*st+_*ct+x*Et,r[3]=b*D+P*q+R*W+N*Tt,r[7]=b*v+P*J+R*ut+N*dt,r[11]=b*C+P*nt+R*pt+N*bt,r[15]=b*Q+P*st+R*ct+N*Et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],h=t[9],u=t[13],f=t[2],p=t[6],g=t[10],d=t[14],y=t[3],T=t[7],_=t[11],x=t[15],b=h*d-u*g,P=l*d-u*p,R=l*g-h*p,N=a*d-u*f,D=a*g-h*f,v=a*p-l*f;return e*(T*b-_*P+x*R)-n*(y*b-_*N+x*D)+s*(y*P-T*N+x*v)-r*(y*R-T*D+_*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],h=t[2],u=t[6],f=t[10];return e*(a*f-l*u)-n*(r*f-l*h)+s*(r*u-a*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],h=t[6],u=t[7],f=t[8],p=t[9],g=t[10],d=t[11],y=t[12],T=t[13],_=t[14],x=t[15],b=e*l-n*a,P=e*h-s*a,R=e*u-r*a,N=n*h-s*l,D=n*u-r*l,v=s*u-r*h,C=f*T-p*y,Q=f*_-g*y,q=f*x-d*y,J=p*_-g*T,nt=p*x-d*T,st=g*x-d*_,W=b*st-P*nt+R*J+N*q-D*Q+v*C;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ut=1/W;return t[0]=(l*st-h*nt+u*J)*ut,t[1]=(s*nt-n*st-r*J)*ut,t[2]=(T*v-_*D+x*N)*ut,t[3]=(g*D-p*v-d*N)*ut,t[4]=(h*q-a*st-u*Q)*ut,t[5]=(e*st-s*q+r*Q)*ut,t[6]=(_*R-y*v-x*P)*ut,t[7]=(f*v-g*R+d*P)*ut,t[8]=(a*nt-l*q+u*C)*ut,t[9]=(n*q-e*nt-r*C)*ut,t[10]=(y*D-T*R+x*b)*ut,t[11]=(p*R-f*D-d*b)*ut,t[12]=(l*Q-a*J-h*C)*ut,t[13]=(e*J-n*Q+s*C)*ut,t[14]=(T*P-y*N-_*b)*ut,t[15]=(f*N-p*P+g*b)*ut,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,h=t.z,u=r*a,f=r*l;return this.set(u*a+n,u*l-s*h,u*h+s*l,0,u*l+s*h,f*l+n,f*h-s*a,0,u*h-s*l,f*h+s*a,r*h*h+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,h=e._w,u=r+r,f=a+a,p=l+l,g=r*u,d=r*f,y=r*p,T=a*f,_=a*p,x=l*p,b=h*u,P=h*f,R=h*p,N=n.x,D=n.y,v=n.z;return s[0]=(1-(T+x))*N,s[1]=(d+R)*N,s[2]=(y-P)*N,s[3]=0,s[4]=(d-R)*D,s[5]=(1-(g+x))*D,s[6]=(_+b)*D,s[7]=0,s[8]=(y+P)*v,s[9]=(_-b)*v,s[10]=(1-(g+T))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Br.set(s[0],s[1],s[2]).length(),l=Br.set(s[4],s[5],s[6]).length(),h=Br.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ri.copy(this);let u=1/a,f=1/l,p=1/h;return Ri.elements[0]*=u,Ri.elements[1]*=u,Ri.elements[2]*=u,Ri.elements[4]*=f,Ri.elements[5]*=f,Ri.elements[6]*=f,Ri.elements[8]*=p,Ri.elements[9]*=p,Ri.elements[10]*=p,e.setFromRotationMatrix(Ri),n.x=a,n.y=l,n.z=h,this}makePerspective(t,e,n,s,r,a,l=_i,h=!1){let u=this.elements,f=2*r/(e-t),p=2*r/(n-s),g=(e+t)/(e-t),d=(n+s)/(n-s),y,T;if(h)y=r/(a-r),T=a*r/(a-r);else if(l===_i)y=-(a+r)/(a-r),T=-2*a*r/(a-r);else if(l===Qr)y=-a/(a-r),T=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=f,u[4]=0,u[8]=g,u[12]=0,u[1]=0,u[5]=p,u[9]=d,u[13]=0,u[2]=0,u[6]=0,u[10]=y,u[14]=T,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=_i,h=!1){let u=this.elements,f=2/(e-t),p=2/(n-s),g=-(e+t)/(e-t),d=-(n+s)/(n-s),y,T;if(h)y=1/(a-r),T=a/(a-r);else if(l===_i)y=-2/(a-r),T=-(a+r)/(a-r);else if(l===Qr)y=-1/(a-r),T=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=f,u[4]=0,u[8]=0,u[12]=g,u[1]=0,u[5]=p,u[9]=0,u[13]=d,u[2]=0,u[6]=0,u[10]=y,u[14]=T,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Br=new G,Ri=new ke,hg=new G(0,0,0),ug=new G(1,1,1),zs=new G,Qo=new G,ni=new G,Zd=new ke,Jd=new ai,cs=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],h=s[1],u=s[5],f=s[9],p=s[2],g=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(g,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(h,u)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Ie(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(g,d),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Ie(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-Ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(g,u),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:me("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Zd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jd.setFromEuler(this),this.setFromQuaternion(Jd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cs.DEFAULT_ORDER="XYZ";var ia=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},dg=0,Kd=new G,kr=new ai,ns=new ke,tl=new G,za=new G,fg=new G,pg=new ai,$d=new G(1,0,0),jd=new G(0,1,0),Qd=new G(0,0,1),tf={type:"added"},mg={type:"removed"},zr={type:"childadded",child:null},Oh={type:"childremoved",child:null},Mn=class i extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=ga(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new cs,n=new ai,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ke},normalMatrix:{value:new we}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return kr.setFromAxisAngle(t,e),this.quaternion.multiply(kr),this}rotateOnWorldAxis(t,e){return kr.setFromAxisAngle(t,e),this.quaternion.premultiply(kr),this}rotateX(t){return this.rotateOnAxis($d,t)}rotateY(t){return this.rotateOnAxis(jd,t)}rotateZ(t){return this.rotateOnAxis(Qd,t)}translateOnAxis(t,e){return Kd.copy(t).applyQuaternion(this.quaternion),this.position.add(Kd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($d,t)}translateY(t){return this.translateOnAxis(jd,t)}translateZ(t){return this.translateOnAxis(Qd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ns.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?tl.copy(t):tl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),za.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ns.lookAt(za,tl,this.up):ns.lookAt(tl,za,this.up),this.quaternion.setFromRotationMatrix(ns),s&&(ns.extractRotation(s.matrixWorld),kr.setFromRotationMatrix(ns),this.quaternion.premultiply(kr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Me("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(tf),zr.child=t,this.dispatchEvent(zr),zr.child=null):Me("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mg),Oh.child=t,this.dispatchEvent(Oh),Oh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ns.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ns.multiply(t.parent.matrixWorld)),t.applyMatrix4(ns),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(tf),zr.child=t,this.dispatchEvent(zr),zr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,t,fg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,pg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,h){return l[h.uuid]===void 0&&(l[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let h=l.shapes;if(Array.isArray(h))for(let u=0,f=h.length;u<f;u++){let p=h[u];r(t.shapes,p)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let h=0,u=this.material.length;h<u;h++)l.push(r(t.materials,this.material[h]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let h=this.animations[l];s.animations.push(r(t.animations,h))}}if(e){let l=a(t.geometries),h=a(t.materials),u=a(t.textures),f=a(t.images),p=a(t.shapes),g=a(t.skeletons),d=a(t.animations),y=a(t.nodes);l.length>0&&(n.geometries=l),h.length>0&&(n.materials=h),u.length>0&&(n.textures=u),f.length>0&&(n.images=f),p.length>0&&(n.shapes=p),g.length>0&&(n.skeletons=g),d.length>0&&(n.animations=d),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(l){let h=[];for(let u in l){let f=l[u];delete f.metadata,h.push(f)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Mn.DEFAULT_UP=new G(0,1,0);Mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ri=class extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},gg={type:"move"},sa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ri,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ri,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ri,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,h=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){a=!0;for(let T of t.hand.values()){let _=e.getJointPose(T,n),x=this._getHandJoint(u,T);_!==null&&(x.matrix.fromArray(_.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=_.radius),x.visible=_!==null}let f=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],g=f.position.distanceTo(p.position),d=.02,y=.005;u.inputState.pinching&&g>d+y?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&g<=d-y&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(gg)))}return l!==null&&(l.visible=s!==null),h!==null&&(h.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ri;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},op={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hs={h:0,s:0,l:0},el={h:0,s:0,l:0};function Fh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ue.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ue.workingColorSpace){if(t=Uu(t,1),e=Ie(e,0,1),n=Ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Fh(a,r,t+1/3),this.g=Fh(a,r,t),this.b=Fh(a,r,t-1/3)}return Ue.colorSpaceToWorking(this,s),this}setStyle(t,e=ln){function n(r){r!==void 0&&parseFloat(r)<1&&me("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:me("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);me("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let n=op[t.toLowerCase()];return n!==void 0?this.setHex(n,e):me("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=os(t.r),this.g=os(t.g),this.b=os(t.b),this}copyLinearToSRGB(t){return this.r=$r(t.r),this.g=$r(t.g),this.b=$r(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return Ue.workingToColorSpace(Fn.copy(this),t),Math.round(Ie(Fn.r*255,0,255))*65536+Math.round(Ie(Fn.g*255,0,255))*256+Math.round(Ie(Fn.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ue.workingColorSpace){Ue.workingToColorSpace(Fn.copy(this),e);let n=Fn.r,s=Fn.g,r=Fn.b,a=Math.max(n,s,r),l=Math.min(n,s,r),h,u,f=(l+a)/2;if(l===a)h=0,u=0;else{let p=a-l;switch(u=f<=.5?p/(a+l):p/(2-a-l),a){case n:h=(s-r)/p+(s<r?6:0);break;case s:h=(r-n)/p+2;break;case r:h=(n-s)/p+4;break}h/=6}return t.h=h,t.s=u,t.l=f,t}getRGB(t,e=Ue.workingColorSpace){return Ue.workingToColorSpace(Fn.copy(this),e),t.r=Fn.r,t.g=Fn.g,t.b=Fn.b,t}getStyle(t=ln){Ue.workingToColorSpace(Fn.copy(this),t);let e=Fn.r,n=Fn.g,s=Fn.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Hs),this.setHSL(Hs.h+t,Hs.s+e,Hs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Hs),t.getHSL(el);let n=Ja(Hs.h,el.h,e),s=Ja(Hs.s,el.s,e),r=Ja(Hs.l,el.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new Se;Se.NAMES=op;var ra=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cs,this.environmentIntensity=1,this.environmentRotation=new cs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ci=new G,is=new G,Bh=new G,ss=new G,Hr=new G,Gr=new G,ef=new G,kh=new G,zh=new G,Hh=new G,Gh=new an,Vh=new an,Wh=new an,Xs=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ci.subVectors(t,e),s.cross(Ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ci.subVectors(s,e),is.subVectors(n,e),Bh.subVectors(t,e);let a=Ci.dot(Ci),l=Ci.dot(is),h=Ci.dot(Bh),u=is.dot(is),f=is.dot(Bh),p=a*u-l*l;if(p===0)return r.set(0,0,0),null;let g=1/p,d=(u*h-l*f)*g,y=(a*f-l*h)*g;return r.set(1-d-y,y,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ss)===null?!1:ss.x>=0&&ss.y>=0&&ss.x+ss.y<=1}static getInterpolation(t,e,n,s,r,a,l,h){return this.getBarycoord(t,e,n,s,ss)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,ss.x),h.addScaledVector(a,ss.y),h.addScaledVector(l,ss.z),h)}static getInterpolatedAttribute(t,e,n,s,r,a){return Gh.setScalar(0),Vh.setScalar(0),Wh.setScalar(0),Gh.fromBufferAttribute(t,e),Vh.fromBufferAttribute(t,n),Wh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Gh,r.x),a.addScaledVector(Vh,r.y),a.addScaledVector(Wh,r.z),a}static isFrontFacing(t,e,n,s){return Ci.subVectors(n,e),is.subVectors(t,e),Ci.cross(is).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ci.subVectors(this.c,this.b),is.subVectors(this.a,this.b),Ci.cross(is).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;Hr.subVectors(s,n),Gr.subVectors(r,n),kh.subVectors(t,n);let h=Hr.dot(kh),u=Gr.dot(kh);if(h<=0&&u<=0)return e.copy(n);zh.subVectors(t,s);let f=Hr.dot(zh),p=Gr.dot(zh);if(f>=0&&p<=f)return e.copy(s);let g=h*p-f*u;if(g<=0&&h>=0&&f<=0&&h-f>0)return a=h/(h-f),e.copy(n).addScaledVector(Hr,a);Hh.subVectors(t,r);let d=Hr.dot(Hh),y=Gr.dot(Hh);if(y>=0&&d<=y)return e.copy(r);let T=d*u-h*y;if(T<=0&&u>=0&&y<=0)return l=u/(u-y),e.copy(n).addScaledVector(Gr,l);let _=f*y-d*p;if(_<=0&&p-f>=0&&d-y>=0)return ef.subVectors(r,s),l=(p-f)/(p-f+(d-y)),e.copy(s).addScaledVector(ef,l);let x=1/(_+T+g);return a=T*x,l=g*x,e.copy(n).addScaledVector(Hr,a).addScaledVector(Gr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wi=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,Pi):Pi.fromBufferAttribute(r,a),Pi.applyMatrix4(t.matrixWorld),this.expandByPoint(Pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),nl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),nl.copy(n.boundingBox)),nl.applyMatrix4(t.matrixWorld),this.union(nl)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pi),Pi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ha),il.subVectors(this.max,Ha),Vr.subVectors(t.a,Ha),Wr.subVectors(t.b,Ha),Xr.subVectors(t.c,Ha),Gs.subVectors(Wr,Vr),Vs.subVectors(Xr,Wr),dr.subVectors(Vr,Xr);let e=[0,-Gs.z,Gs.y,0,-Vs.z,Vs.y,0,-dr.z,dr.y,Gs.z,0,-Gs.x,Vs.z,0,-Vs.x,dr.z,0,-dr.x,-Gs.y,Gs.x,0,-Vs.y,Vs.x,0,-dr.y,dr.x,0];return!Xh(e,Vr,Wr,Xr,il)||(e=[1,0,0,0,1,0,0,0,1],!Xh(e,Vr,Wr,Xr,il))?!1:(sl.crossVectors(Gs,Vs),e=[sl.x,sl.y,sl.z],Xh(e,Vr,Wr,Xr,il))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(rs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},rs=[new G,new G,new G,new G,new G,new G,new G,new G],Pi=new G,nl=new Wi,Vr=new G,Wr=new G,Xr=new G,Gs=new G,Vs=new G,dr=new G,Ha=new G,il=new G,sl=new G,fr=new G;function Xh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){fr.fromArray(i,r);let l=s.x*Math.abs(fr.x)+s.y*Math.abs(fr.y)+s.z*Math.abs(fr.z),h=t.dot(fr),u=e.dot(fr),f=n.dot(fr);if(Math.max(-Math.max(h,u,f),Math.min(h,u,f))>l)return!1}return!0}var xn=new G,rl=new te,xg=0,Ii=class extends Li{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=tp,this.updateRanges=[],this.gpuType=bi,this.version=0,this._normalizationScale=t!==void 0?Fu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)rl.fromBufferAttribute(this,e),rl.applyMatrix3(t),this.setXY(e,rl.x,rl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix3(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):rp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ap(t,this.array)}};var io=class extends Ii{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var so=class extends Ii{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var We=class extends Ii{constructor(t,e,n){super(new Float32Array(t),e,n)}},_g=new Wi,Ga=new G,qh=new G,hs=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):_g.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ga.subVectors(t,this.center);let e=Ga.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ga,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ga.copy(t.center).add(qh)),this.expandByPoint(Ga.copy(t.center).sub(qh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},yg=0,xi=new ke,Yh=new Mn,qr=new G,ii=new Wi,Va=new Wi,An=new G,bn=class i extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=ga(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wm(t)?so:io)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new we().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return xi.makeRotationFromQuaternion(t),this.applyMatrix4(xi),this}rotateX(t){return xi.makeRotationX(t),this.applyMatrix4(xi),this}rotateY(t){return xi.makeRotationY(t),this.applyMatrix4(xi),this}rotateZ(t){return xi.makeRotationZ(t),this.applyMatrix4(xi),this}translate(t,e,n){return xi.makeTranslation(t,e,n),this.applyMatrix4(xi),this}scale(t,e,n){return xi.makeScale(t,e,n),this.applyMatrix4(xi),this}lookAt(t){return Yh.lookAt(t),Yh.updateMatrix(),this.applyMatrix4(Yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qr).negate(),this.translate(qr.x,qr.y,qr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new We(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&me("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Me("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ii.setFromBufferAttribute(r),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Me('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Me("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(ii.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];Va.setFromBufferAttribute(l),this.morphTargetsRelative?(An.addVectors(ii.min,Va.min),ii.expandByPoint(An),An.addVectors(ii.max,Va.max),ii.expandByPoint(An)):(ii.expandByPoint(Va.min),ii.expandByPoint(Va.max))}ii.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)An.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(An));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],h=this.morphTargetsRelative;for(let u=0,f=l.count;u<f;u++)An.fromBufferAttribute(l,u),h&&(qr.fromBufferAttribute(t,u),An.add(qr)),s=Math.max(s,n.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Me('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Me("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ii(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],h=[],u=new Uint8Array(n.count);for(let Q=0;Q<n.count;Q++)l[Q]=new G,h[Q]=new G;let f=new G,p=new G,g=new G,d=new te,y=new te,T=new te,_=new G,x=new G;function b(Q,q,J){u[Q]=u[q]=u[J]=1,f.fromBufferAttribute(n,Q),p.fromBufferAttribute(n,q),g.fromBufferAttribute(n,J),d.fromBufferAttribute(r,Q),y.fromBufferAttribute(r,q),T.fromBufferAttribute(r,J),p.sub(f),g.sub(f),y.sub(d),T.sub(d);let nt=1/(y.x*T.y-T.x*y.y);isFinite(nt)&&(_.copy(p).multiplyScalar(T.y).addScaledVector(g,-y.y).multiplyScalar(nt),x.copy(g).multiplyScalar(y.x).addScaledVector(p,-T.x).multiplyScalar(nt),l[Q].add(_),l[q].add(_),l[J].add(_),h[Q].add(x),h[q].add(x),h[J].add(x))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let Q=0,q=P.length;Q<q;++Q){let J=P[Q],nt=J.start,st=J.count;for(let W=nt,ut=nt+st;W<ut;W+=3)b(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let R=new G,N=new G,D=new G,v=new G;function C(Q){D.fromBufferAttribute(s,Q),v.copy(D);let q=l[Q];R.copy(q),R.sub(D.multiplyScalar(D.dot(q))).normalize(),N.crossVectors(v,q);let nt=N.dot(h[Q])<0?-1:1;a.setXYZW(Q,R.x,R.y,R.z,nt)}for(let Q=0,q=n.count;Q<q;++Q)u[Q]&&C(Q);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ii(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let g=0,d=n.count;g<d;g++)n.setXYZ(g,0,0,0);let s=new G,r=new G,a=new G,l=new G,h=new G,u=new G,f=new G,p=new G;if(t)for(let g=0,d=t.count;g<d;g+=3){let y=t.getX(g+0),T=t.getX(g+1),_=t.getX(g+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,T),a.fromBufferAttribute(e,_),f.subVectors(a,r),p.subVectors(s,r),f.cross(p),l.fromBufferAttribute(n,y),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,_),l.add(f),h.add(f),u.add(f),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(T,h.x,h.y,h.z),n.setXYZ(_,u.x,u.y,u.z)}else for(let g=0,d=e.count;g<d;g+=3)s.fromBufferAttribute(e,g+0),r.fromBufferAttribute(e,g+1),a.fromBufferAttribute(e,g+2),f.subVectors(a,r),p.subVectors(s,r),f.cross(p),n.setXYZ(g+0,f.x,f.y,f.z),n.setXYZ(g+1,f.x,f.y,f.z),n.setXYZ(g+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)An.fromBufferAttribute(t,e),An.normalize(),t.setXYZ(e,An.x,An.y,An.z)}toNonIndexed(){function t(l,h){let u=l.array,f=l.itemSize,p=l.normalized,g=new u.constructor(h.length*f),d=0,y=0;for(let T=0,_=h.length;T<_;T++){l.isInterleavedBufferAttribute?d=h[T]*l.data.stride+l.offset:d=h[T]*f;for(let x=0;x<f;x++)g[y++]=u[d++]}return new Ii(g,f,p)}if(this.index===null)return me("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let h=s[l],u=t(h,n);e.setAttribute(l,u)}let r=this.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,p=u.length;f<p;f++){let g=u[f],d=t(g,n);h.push(d)}e.morphAttributes[l]=h}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let u in h)h[u]!==void 0&&(t[u]=h[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let h in n){let u=n[h];t.data.attributes[h]=u.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let u=this.morphAttributes[h],f=[];for(let p=0,g=u.length;p<g;p++){let d=u[p];f.push(d.toJSON(t.data))}f.length>0&&(s[h]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let u in s){let f=s[u];this.setAttribute(u,f.clone(e))}let r=t.morphAttributes;for(let u in r){let f=[],p=r[u];for(let g=0,d=p.length;g<d;g++)f.push(p[g].clone(e));this.morphAttributes[u]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let u=0,f=a.length;u<f;u++){let p=a[u];this.addGroup(p.start,p.count,p.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Zh=new G,vg=new G,Mg=new we,si=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Zh.subVectors(n,e).cross(vg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Zh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Mg.getNormalMatrix(t),s=this.coplanarPoint(Zh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},bg=0,us=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=ga(),this.name="",this.type="Material",this.blending=fa,this.side=tr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pu,this.blendDst=mu,this.blendEquation=yr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sl,this.stencilZFail=Sl,this.stencilZPass=Sl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){me(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){me(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let h=r[l];delete h.metadata,a.push(h)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Se().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new si().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new te().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new te().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var as=new G,Jh=new G,al=new G,ol=new G,qs=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,as)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=as.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(as.copy(this.origin).addScaledVector(this.direction,e),as.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Jh.copy(t).add(e).multiplyScalar(.5),al.copy(e).sub(t).normalize(),ol.copy(this.origin).sub(Jh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(al),l=ol.dot(this.direction),h=-ol.dot(al),u=ol.lengthSq(),f=Math.abs(1-a*a),p,g,d,y;if(f>0)if(p=a*h-l,g=a*l-h,y=r*f,p>=0)if(g>=-y)if(g<=y){let T=1/f;p*=T,g*=T,d=p*(p+a*g+2*l)+g*(a*p+g+2*h)+u}else g=r,p=Math.max(0,-(a*g+l)),d=-p*p+g*(g+2*h)+u;else g=-r,p=Math.max(0,-(a*g+l)),d=-p*p+g*(g+2*h)+u;else g<=-y?(p=Math.max(0,-(-a*r+l)),g=p>0?-r:Math.min(Math.max(-r,-h),r),d=-p*p+g*(g+2*h)+u):g<=y?(p=0,g=Math.min(Math.max(-r,-h),r),d=g*(g+2*h)+u):(p=Math.max(0,-(a*r+l)),g=p>0?r:Math.min(Math.max(-r,-h),r),d=-p*p+g*(g+2*h)+u);else g=a>0?-r:r,p=Math.max(0,-(a*g+l)),d=-p*p+g*(g+2*h)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Jh).addScaledVector(al,g),d}intersectSphere(t,e){if(t.radius<0)return null;as.subVectors(t.center,this.origin);let n=as.dot(this.direction),s=as.dot(as)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,h=n+a;return h<0?null:l<0?this.at(h,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,h,u=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,g=this.origin;return u>=0?(n=(t.min.x-g.x)*u,s=(t.max.x-g.x)*u):(n=(t.max.x-g.x)*u,s=(t.min.x-g.x)*u),f>=0?(r=(t.min.y-g.y)*f,a=(t.max.y-g.y)*f):(r=(t.max.y-g.y)*f,a=(t.min.y-g.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(l=(t.min.z-g.z)*p,h=(t.max.z-g.z)*p):(l=(t.max.z-g.z)*p,h=(t.min.z-g.z)*p),n>h||l>s)||((l>n||n!==n)&&(n=l),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,as)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,h=l.x,u=l.y,f=l.z,p=t.x-a.x,g=t.y-a.y,d=t.z-a.z,y=e.x-a.x,T=e.y-a.y,_=e.z-a.z,x=n.x-a.x,b=n.y-a.y,P=n.z-a.z,R=Math.abs(h),N=Math.abs(u),D=Math.abs(f),v,C,Q,q,J,nt,st,W,ut,pt,ct,Tt;if(R>=N&&R>=D?(Q=h,nt=p,ut=y,Tt=x,h>=0?(v=u,C=f,q=g,J=d,st=T,W=_,pt=b,ct=P):(v=f,C=u,q=d,J=g,st=_,W=T,pt=P,ct=b)):N>=D?(Q=u,nt=g,ut=T,Tt=b,u>=0?(v=f,C=h,q=d,J=p,st=_,W=y,pt=P,ct=x):(v=h,C=f,q=p,J=d,st=y,W=_,pt=x,ct=P)):(Q=f,nt=d,ut=_,Tt=P,f>=0?(v=h,C=u,q=p,J=g,st=y,W=T,pt=x,ct=b):(v=u,C=h,q=g,J=p,st=T,W=y,pt=b,ct=x)),Q===0)return null;let dt=v/Q,bt=C/Q,Et=1/Q,se=q-dt*nt,be=J-bt*nt,_t=st-dt*ut,Zt=W-bt*ut,ee=pt-dt*Tt,Wt=ct-bt*Tt,Lt=ee*Zt-Wt*_t,ve=se*Wt-be*ee,cn=_t*be-Zt*se;if(s){if(Lt<0||ve<0||cn<0)return null}else if((Lt<0||ve<0||cn<0)&&(Lt>0||ve>0||cn>0))return null;let jt=Lt+ve+cn;if(jt===0)return null;let ge=Et*(Lt*nt+ve*ut+cn*Tt);return(jt>0?ge<0:ge>0)?null:this.at(ge/jt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bn=class extends us{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cs,this.combine=gu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},nf=new ke,pr=new qs,ll=new hs,sf=new G,cl=new G,hl=new G,ul=new G,Kh=new G,dl=new G,rf=new G,fl=new G,le=class extends Mn{constructor(t=new bn,e=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(r&&l){dl.set(0,0,0);for(let h=0,u=r.length;h<u;h++){let f=l[h],p=r[h];f!==0&&(Kh.fromBufferAttribute(p,t),a?dl.addScaledVector(Kh,f):dl.addScaledVector(Kh.sub(e),f))}e.add(dl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ll.copy(n.boundingSphere),ll.applyMatrix4(r),pr.copy(t.ray).recast(t.near),!(ll.containsPoint(pr.origin)===!1&&(pr.intersectSphere(ll,sf)===null||pr.origin.distanceToSquared(sf)>(t.far-t.near)**2))&&(nf.copy(r).invert(),pr.copy(t.ray).applyMatrix4(nf),!(n.boundingBox!==null&&pr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,pr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,h=r.attributes.position,u=r.attributes.uv,f=r.attributes.uv1,p=r.attributes.normal,g=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(a))for(let y=0,T=g.length;y<T;y++){let _=g[y],x=a[_.materialIndex],b=Math.max(_.start,d.start),P=Math.min(l.count,Math.min(_.start+_.count,d.start+d.count));for(let R=b,N=P;R<N;R+=3){let D=l.getX(R),v=l.getX(R+1),C=l.getX(R+2);s=pl(this,x,t,n,u,f,p,D,v,C),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let y=Math.max(0,d.start),T=Math.min(l.count,d.start+d.count);for(let _=y,x=T;_<x;_+=3){let b=l.getX(_),P=l.getX(_+1),R=l.getX(_+2);s=pl(this,a,t,n,u,f,p,b,P,R),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let y=0,T=g.length;y<T;y++){let _=g[y],x=a[_.materialIndex],b=Math.max(_.start,d.start),P=Math.min(h.count,Math.min(_.start+_.count,d.start+d.count));for(let R=b,N=P;R<N;R+=3){let D=R,v=R+1,C=R+2;s=pl(this,x,t,n,u,f,p,D,v,C),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let y=Math.max(0,d.start),T=Math.min(h.count,d.start+d.count);for(let _=y,x=T;_<x;_+=3){let b=_,P=_+1,R=_+2;s=pl(this,a,t,n,u,f,p,b,P,R),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}};function Sg(i,t,e,n,s,r,a,l){let h;if(t.side===Rn?h=n.intersectTriangle(a,r,s,!0,l):h=n.intersectTriangle(s,r,a,t.side===tr,l),h===null)return null;fl.copy(l),fl.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(fl);return u<e.near||u>e.far?null:{distance:u,point:fl.clone(),object:i}}function pl(i,t,e,n,s,r,a,l,h,u){i.getVertexPosition(l,cl),i.getVertexPosition(h,hl),i.getVertexPosition(u,ul);let f=Sg(i,t,e,n,cl,hl,ul,rf);if(f){let p=new G;Xs.getBarycoord(rf,cl,hl,ul,p),s&&(f.uv=Xs.getInterpolatedAttribute(s,l,h,u,p,new te)),r&&(f.uv1=Xs.getInterpolatedAttribute(r,l,h,u,p,new te)),a&&(f.normal=Xs.getInterpolatedAttribute(a,l,h,u,p,new G),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let g={a:l,b:h,c:u,normal:new G,materialIndex:0};Xs.getNormal(cl,hl,ul,g.normal),f.face=g,f.barycoord=p}return f}var ro=class extends Wn{constructor(t=null,e=1,n=1,s,r,a,l,h,u=_n,f=_n,p,g){super(null,a,l,h,u,f,s,r,p,g),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ao=class extends Ii{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Yr=new ke,af=new ke,ml=[],of=new Wi,wg=new ke,Wa=new le,Xa=new hs,Ys=class extends le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ao(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,wg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Yr),of.copy(t.boundingBox).applyMatrix4(Yr),this.boundingBox.union(of)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Yr),Xa.copy(t.boundingSphere).applyMatrix4(Yr),this.boundingSphere.union(Xa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Wa.geometry=this.geometry,Wa.material=this.material,Wa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xa.copy(this.boundingSphere),Xa.applyMatrix4(n),t.ray.intersectsSphere(Xa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Yr),af.multiplyMatrices(n,Yr),Wa.matrixWorld=af,Wa.raycast(t,ml);for(let a=0,l=ml.length;a<l;a++){let h=ml[a];h.instanceId=r,h.object=this,e.push(h)}ml.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ao(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ro(new Float32Array(s*this.count),s,this.count,gc,bi));let r=this.morphTexture.source.data.data,a=0;for(let u=0;u<n.length;u++)a+=n[u];let l=this.geometry.morphTargetsRelative?1:1-a,h=s*t;return r[h]=l,r.set(n,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},mr=new hs,Eg=new te(.5,.5),gl=new G,Zs=class{constructor(t=new si,e=new si,n=new si,s=new si,r=new si,a=new si){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=_i,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],h=r[2],u=r[3],f=r[4],p=r[5],g=r[6],d=r[7],y=r[8],T=r[9],_=r[10],x=r[11],b=r[12],P=r[13],R=r[14],N=r[15];if(s[0].setComponents(u-a,d-f,x-y,N-b).normalize(),s[1].setComponents(u+a,d+f,x+y,N+b).normalize(),s[2].setComponents(u+l,d+p,x+T,N+P).normalize(),s[3].setComponents(u-l,d-p,x-T,N-P).normalize(),n)s[4].setComponents(h,g,_,R).normalize(),s[5].setComponents(u-h,d-g,x-_,N-R).normalize();else if(s[4].setComponents(u-h,d-g,x-_,N-R).normalize(),e===_i)s[5].setComponents(u+h,d+g,x+_,N+R).normalize();else if(e===Qr)s[5].setComponents(h,g,_,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),mr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),mr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(mr)}intersectsSprite(t){mr.center.set(0,0,0);let e=Eg.distanceTo(t.center);return mr.radius=.7071067811865476+e,mr.applyMatrix4(t.matrixWorld),this.intersectsSphere(mr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(gl.x=s.normal.x>0?t.max.x:t.min.x,gl.y=s.normal.y>0?t.max.y:t.min.y,gl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(gl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},lf=new ke,Fl=class i{constructor(){this.coordinateSystem=_i,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];lf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Zs),n[s].setFromProjectionMatrix(lf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Zs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var aa=class extends us{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Bl=new G,kl=new G,cf=new ke,qa=new qs,xl=new hs,$h=new G,hf=new G,oo=class extends Mn{constructor(t=new bn,e=new aa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Bl.fromBufferAttribute(e,s-1),kl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Bl.distanceTo(kl);t.setAttribute("lineDistance",new We(n,1))}else me("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xl.copy(n.boundingSphere),xl.applyMatrix4(s),xl.radius+=r,t.ray.intersectsSphere(xl)===!1)return;cf.copy(s).invert(),qa.copy(t.ray).applyMatrix4(cf);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=l*l,u=this.isLineSegments?2:1,f=n.index,g=n.attributes.position;if(f!==null){let d=Math.max(0,a.start),y=Math.min(f.count,a.start+a.count);for(let T=d,_=y-1;T<_;T+=u){let x=f.getX(T),b=f.getX(T+1),P=_l(this,t,qa,h,x,b,T);P&&e.push(P)}if(this.isLineLoop){let T=f.getX(y-1),_=f.getX(d),x=_l(this,t,qa,h,T,_,y-1);x&&e.push(x)}}else{let d=Math.max(0,a.start),y=Math.min(g.count,a.start+a.count);for(let T=d,_=y-1;T<_;T+=u){let x=_l(this,t,qa,h,T,T+1,T);x&&e.push(x)}if(this.isLineLoop){let T=_l(this,t,qa,h,y-1,d,y-1);T&&e.push(T)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function _l(i,t,e,n,s,r,a){let l=i.geometry.attributes.position;if(Bl.fromBufferAttribute(l,s),kl.fromBufferAttribute(l,r),e.distanceSqToSegment(Bl,kl,$h,hf)>n)return;$h.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo($h);if(!(u<t.near||u>t.far))return{distance:u,point:hf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var lo=class extends Wn{constructor(t=[],e=vr,n,s,r,a,l,h,u,f){super(t,e,n,s,r,a,l,h,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},li=class extends Wn{constructor(t,e,n,s,r,a,l,h,u){super(t,e,n,s,r,a,l,h,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ds=class extends Wn{constructor(t,e,n=Di,s,r,a,l=_n,h=_n,u,f=ls,p=1){if(f!==ls&&f!==gs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:t,height:e,depth:p};super(g,s,r,a,l,h,f,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new na(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},co=class extends ds{constructor(t,e=Di,n=vr,s,r,a=_n,l=_n,h,u=ls){let f={width:t,height:t,depth:1},p=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,l,h,u),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ho=class extends Wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ni=class i extends bn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let h=[],u=[],f=[],p=[],g=0,d=0;y("z","y","x",-1,-1,n,e,t,a,r,0),y("z","y","x",1,-1,n,e,-t,a,r,1),y("x","z","y",1,1,t,n,e,s,a,2),y("x","z","y",1,-1,t,n,-e,s,a,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(f,3)),this.setAttribute("uv",new We(p,2));function y(T,_,x,b,P,R,N,D,v,C,Q){let q=R/v,J=N/C,nt=R/2,st=N/2,W=D/2,ut=v+1,pt=C+1,ct=0,Tt=0,dt=new G;for(let bt=0;bt<pt;bt++){let Et=bt*J-st;for(let se=0;se<ut;se++){let be=se*q-nt;dt[T]=be*b,dt[_]=Et*P,dt[x]=W,u.push(dt.x,dt.y,dt.z),dt[T]=0,dt[_]=0,dt[x]=D>0?1:-1,f.push(dt.x,dt.y,dt.z),p.push(se/v),p.push(1-bt/C),ct+=1}}for(let bt=0;bt<C;bt++)for(let Et=0;Et<v;Et++){let se=g+Et+ut*bt,be=g+Et+ut*(bt+1),_t=g+(Et+1)+ut*(bt+1),Zt=g+(Et+1)+ut*bt;h.push(se,be,Zt),h.push(be,_t,Zt),Tt+=6}l.addGroup(d,Tt,Q),d+=Tt,g+=ct}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var yi=class i extends bn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,l=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:h};let u=this;s=Math.floor(s),r=Math.floor(r);let f=[],p=[],g=[],d=[],y=0,T=[],_=n/2,x=0;b(),a===!1&&(t>0&&P(!0),e>0&&P(!1)),this.setIndex(f),this.setAttribute("position",new We(p,3)),this.setAttribute("normal",new We(g,3)),this.setAttribute("uv",new We(d,2));function b(){let R=new G,N=new G,D=0,v=(e-t)/n;for(let C=0;C<=r;C++){let Q=[],q=C/r,J=q*(e-t)+t;for(let nt=0;nt<=s;nt++){let st=nt/s,W=st*h+l,ut=Math.sin(W),pt=Math.cos(W);N.x=J*ut,N.y=-q*n+_,N.z=J*pt,p.push(N.x,N.y,N.z),R.set(ut,v,pt).normalize(),g.push(R.x,R.y,R.z),d.push(st,1-q),Q.push(y++)}T.push(Q)}for(let C=0;C<s;C++)for(let Q=0;Q<r;Q++){let q=T[Q][C],J=T[Q+1][C],nt=T[Q+1][C+1],st=T[Q][C+1];(t>0||Q!==0)&&(f.push(q,J,st),D+=3),(e>0||Q!==r-1)&&(f.push(J,nt,st),D+=3)}u.addGroup(x,D,0),x+=D}function P(R){let N=y,D=new te,v=new G,C=0,Q=R===!0?t:e,q=R===!0?1:-1;for(let nt=1;nt<=s;nt++)p.push(0,_*q,0),g.push(0,q,0),d.push(.5,.5),y++;let J=y;for(let nt=0;nt<=s;nt++){let W=nt/s*h+l,ut=Math.cos(W),pt=Math.sin(W);v.x=Q*pt,v.y=_*q,v.z=Q*ut,p.push(v.x,v.y,v.z),g.push(0,q,0),D.x=ut*.5+.5,D.y=pt*.5*q+.5,d.push(D.x,D.y),y++}for(let nt=0;nt<s;nt++){let st=N+nt,W=J+nt;R===!0?f.push(W,W+1,st):f.push(W+1,W,st),C+=3}u.addGroup(x,C,R===!0?1:2),x+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},oa=class i extends yi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,t,e,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var vi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){me("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let l=0,h=r-1,u;for(;l<=h;)if(s=Math.floor(l+(h-l)/2),u=n[s]-a,u<0)l=s+1;else if(u>0)h=s-1;else{h=s;break}if(s=h,n[s]===a)return s/(r-1);let f=n[s],g=n[s+1]-f,d=(a-f)/g;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),h=e||(a.isVector2?new te:new G);return h.copy(l).sub(a).normalize(),h}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new G,s=[],r=[],a=[],l=new G,h=new ke;for(let d=0;d<=t;d++){let y=d/t;s[d]=this.getTangentAt(y,new G)}r[0]=new G,a[0]=new G;let u=Number.MAX_VALUE,f=Math.abs(s[0].x),p=Math.abs(s[0].y),g=Math.abs(s[0].z);f<=u&&(u=f,n.set(1,0,0)),p<=u&&(u=p,n.set(0,1,0)),g<=u&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),l.crossVectors(s[d-1],s[d]),l.length()>Number.EPSILON){l.normalize();let y=Math.acos(Ie(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(h.makeRotationAxis(l,y))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ie(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(d=-d);for(let y=1;y<=t;y++)r[y].applyMatrix4(h.makeRotationAxis(s[y],d*y)),a[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},uo=class extends vi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=h}getPoint(t,e=new te){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,h=this.aX+this.xRadius*Math.cos(l),u=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let f=Math.cos(this.aRotation),p=Math.sin(this.aRotation),g=h-this.aX,d=u-this.aY;h=g*f-d*p+this.aX,u=g*p+d*f+this.aY}return n.set(h,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},zl=class extends uo{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ku(){let i=0,t=0,e=0,n=0;function s(r,a,l,h){i=r,t=l,e=-3*r+3*a-2*l-h,n=2*r-2*a+l+h}return{initCatmullRom:function(r,a,l,h,u){s(a,l,u*(l-r),u*(h-a))},initNonuniformCatmullRom:function(r,a,l,h,u,f,p){let g=(a-r)/u-(l-r)/(u+f)+(l-a)/f,d=(l-a)/f-(h-a)/(f+p)+(h-l)/p;g*=f,d*=f,s(a,l,g,d)},calc:function(r){let a=r*r,l=a*r;return i+t*r+e*a+n*l}}}var uf=new G,df=new G,jh=new ku,Qh=new ku,tu=new ku,ci=class extends vi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new G){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,l=Math.floor(a),h=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:h===0&&l===r-1&&(l=r-2,h=1);let u,f;this.closed||l>0?u=s[(l-1)%r]:(df.subVectors(s[0],s[1]).add(s[0]),u=df);let p=s[l%r],g=s[(l+1)%r];if(this.closed||l+2<r?f=s[(l+2)%r]:(uf.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=uf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,y=Math.pow(u.distanceToSquared(p),d),T=Math.pow(p.distanceToSquared(g),d),_=Math.pow(g.distanceToSquared(f),d);T<1e-4&&(T=1),y<1e-4&&(y=T),_<1e-4&&(_=T),jh.initNonuniformCatmullRom(u.x,p.x,g.x,f.x,y,T,_),Qh.initNonuniformCatmullRom(u.y,p.y,g.y,f.y,y,T,_),tu.initNonuniformCatmullRom(u.z,p.z,g.z,f.z,y,T,_)}else this.curveType==="catmullrom"&&(jh.initCatmullRom(u.x,p.x,g.x,f.x,this.tension),Qh.initCatmullRom(u.y,p.y,g.y,f.y,this.tension),tu.initCatmullRom(u.z,p.z,g.z,f.z,this.tension));return n.set(jh.calc(h),Qh.calc(h),tu.calc(h)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new G().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ff(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,l=i*i,h=i*l;return(2*e-2*n+r+a)*h+(-3*e+3*n-2*r-a)*l+r*i+e}function Tg(i,t){let e=1-i;return e*e*t}function Ag(i,t){return 2*(1-i)*i*t}function Rg(i,t){return i*i*t}function Ka(i,t,e,n){return Tg(i,t)+Ag(i,e)+Rg(i,n)}function Cg(i,t){let e=1-i;return e*e*e*t}function Pg(i,t){let e=1-i;return 3*e*e*i*t}function Ig(i,t){return 3*(1-i)*i*i*t}function Lg(i,t){return i*i*i*t}function $a(i,t,e,n,s){return Cg(i,t)+Pg(i,e)+Ig(i,n)+Lg(i,s)}var Hl=class extends vi{constructor(t=new te,e=new te,n=new te,s=new te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new te){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set($a(t,s.x,r.x,a.x,l.x),$a(t,s.y,r.y,a.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Gl=class extends vi{constructor(t=new G,e=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set($a(t,s.x,r.x,a.x,l.x),$a(t,s.y,r.y,a.y,l.y),$a(t,s.z,r.z,a.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vl=class extends vi{constructor(t=new te,e=new te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new te){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new te){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wl=class extends vi{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xl=class extends vi{constructor(t=new te,e=new te,n=new te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new te){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ka(t,s.x,r.x,a.x),Ka(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fo=class extends vi{constructor(t=new G,e=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ka(t,s.x,r.x,a.x),Ka(t,s.y,r.y,a.y),Ka(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ql=class extends vi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new te){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),l=r-a,h=s[a===0?a:a-1],u=s[a],f=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(ff(l,h.x,u.x,f.x,p.x),ff(l,h.y,u.y,f.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new te().fromArray(s))}return this}},Ng=Object.freeze({__proto__:null,ArcCurve:zl,CatmullRomCurve3:ci,CubicBezierCurve:Hl,CubicBezierCurve3:Gl,EllipseCurve:uo,LineCurve:Vl,LineCurve3:Wl,QuadraticBezierCurve:Xl,QuadraticBezierCurve3:fo,SplineCurve:ql});var fs=class i extends bn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),h=Math.floor(s),u=l+1,f=h+1,p=t/l,g=e/h,d=[],y=[],T=[],_=[];for(let x=0;x<f;x++){let b=x*g-a;for(let P=0;P<u;P++){let R=P*p-r;y.push(R,-b,0),T.push(0,0,1),_.push(P/l),_.push(1-x/h)}}for(let x=0;x<h;x++)for(let b=0;b<l;b++){let P=b+u*x,R=b+u*(x+1),N=b+1+u*(x+1),D=b+1+u*x;d.push(P,R,D),d.push(R,N,D)}this.setIndex(d),this.setAttribute("position",new We(y,3)),this.setAttribute("normal",new We(T,3)),this.setAttribute("uv",new We(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ps=class i extends bn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let h=Math.min(a+l,Math.PI),u=0,f=[],p=new G,g=new G,d=[],y=[],T=[],_=[];for(let x=0;x<=n;x++){let b=[],P=x/n,R=a+P*l,N=t*Math.cos(R),D=Math.sqrt(t*t-N*N),v=0;x===0&&a===0?v=.5/e:x===n&&h===Math.PI&&(v=-.5/e);for(let C=0;C<=e;C++){let Q=C/e,q=s+Q*r;p.x=-D*Math.cos(q),p.y=N,p.z=D*Math.sin(q),y.push(p.x,p.y,p.z),g.copy(p).normalize(),T.push(g.x,g.y,g.z),_.push(Q+v,1-P),b.push(u++)}f.push(b)}for(let x=0;x<n;x++)for(let b=0;b<e;b++){let P=f[x][b+1],R=f[x][b],N=f[x+1][b],D=f[x+1][b+1];(x!==0||a>0)&&d.push(P,R,D),(x!==n-1||h<Math.PI)&&d.push(R,N,D)}this.setIndex(d),this.setAttribute("position",new We(y,3)),this.setAttribute("normal",new We(T,3)),this.setAttribute("uv",new We(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var gr=class i extends bn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let h=[],u=[],f=[],p=[],g=new G,d=new G,y=new G;for(let T=0;T<=n;T++){let _=a+T/n*l;for(let x=0;x<=s;x++){let b=x/s*r;d.x=(t+e*Math.cos(_))*Math.cos(b),d.y=(t+e*Math.cos(_))*Math.sin(b),d.z=e*Math.sin(_),u.push(d.x,d.y,d.z),g.x=t*Math.cos(b),g.y=t*Math.sin(b),y.subVectors(d,g).normalize(),f.push(y.x,y.y,y.z),p.push(x/s),p.push(T/n)}}for(let T=1;T<=n;T++)for(let _=1;_<=s;_++){let x=(s+1)*T+_-1,b=(s+1)*(T-1)+_-1,P=(s+1)*(T-1)+_,R=(s+1)*T+_;h.push(x,b,R),h.push(b,P,R)}this.setIndex(h),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(f,3)),this.setAttribute("uv",new We(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Xi=class i extends bn{constructor(t=new fo(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new G,h=new G,u=new te,f=new G,p=[],g=[],d=[],y=[];T(),this.setIndex(y),this.setAttribute("position",new We(p,3)),this.setAttribute("normal",new We(g,3)),this.setAttribute("uv",new We(d,2));function T(){for(let P=0;P<e;P++)_(P);_(r===!1?e:0),b(),x()}function _(P){f=t.getPointAt(P/e,f);let R=a.normals[P],N=a.binormals[P];for(let D=0;D<=s;D++){let v=D/s*Math.PI*2,C=Math.sin(v),Q=-Math.cos(v);h.x=Q*R.x+C*N.x,h.y=Q*R.y+C*N.y,h.z=Q*R.z+C*N.z,h.normalize(),g.push(h.x,h.y,h.z),l.x=f.x+n*h.x,l.y=f.y+n*h.y,l.z=f.z+n*h.z,p.push(l.x,l.y,l.z)}}function x(){for(let P=1;P<=e;P++)for(let R=1;R<=s;R++){let N=(s+1)*(P-1)+(R-1),D=(s+1)*P+(R-1),v=(s+1)*P+R,C=(s+1)*(P-1)+R;y.push(N,D,C),y.push(D,v,C)}}function b(){for(let P=0;P<=e;P++)for(let R=0;R<=s;R++)u.x=P/e,u.y=R/s,d.push(u.x,u.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ng[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function br(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(pf(s))s.isRenderTargetTexture?(me("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(pf(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function kn(i){let t={};for(let e=0;e<i.length;e++){let n=br(i[e]);for(let s in n)t[s]=n[s]}return t}function pf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Dg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function zu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ue.workingColorSpace}var lp={clone:br,merge:kn},Ug=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Og=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mi=class extends us{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ug,this.fragmentShader=Og,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=br(t.uniforms),this.uniformsGroups=Dg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Se().setHex(s.value);break;case"v2":this.uniforms[n].value=new te().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new an().fromArray(s.value);break;case"m3":this.uniforms[n].value=new we().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ke().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Yl=class extends Mi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Xe=class extends us{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kc,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Zl=class extends us{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Jl=class extends us{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Zr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function yl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Js=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break e}a=e.length;break n}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Kl=class extends Js{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:iu,endingEnd:iu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],h=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case su:r=t,l=2*e-n;break;case ru:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(h===void 0)switch(this.getSettings_().endingEnd){case su:a=t,h=2*n-e;break;case ru:a=1,h=n+s[1]-s[0];break;default:a=t-1,h=e}let u=(n-e)*.5,f=this.valueSize;this._weightPrev=u/(e-l),this._weightNext=u/(h-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=t*l,u=h-l,f=this._offsetPrev,p=this._offsetNext,g=this._weightPrev,d=this._weightNext,y=(n-e)/(s-e),T=y*y,_=T*y,x=-g*_+2*g*T-g*y,b=(1+g)*_+(-1.5-2*g)*T+(-.5+g)*y+1,P=(-1-d)*_+(1.5+d)*T+.5*y,R=d*_-d*T;for(let N=0;N!==l;++N)r[N]=x*a[f+N]+b*a[u+N]+P*a[h+N]+R*a[p+N];return r}},$l=class extends Js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=t*l,u=h-l,f=(n-e)/(s-e),p=1-f;for(let g=0;g!==l;++g)r[g]=a[u+g]*p+a[h+g]*f;return r}},jl=class extends Js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ql=class extends Js{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=t*l,u=h-l,f=this.inTangents,p=this.outTangents;if(!f||!p){let y=(n-e)/(s-e),T=1-y;for(let _=0;_!==l;++_)r[_]=a[u+_]*T+a[h+_]*y;return r}let g=l*2,d=t-1;for(let y=0;y!==l;++y){let T=a[u+y],_=a[h+y],x=d*g+y*2,b=p[x],P=p[x+1],R=t*g+y*2,N=f[R],D=f[R+1],v=Bg(n,e,b,N,s);r[y]=cp(v,T,P,D,_)}return r}};function cp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Fg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Bg(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=cp(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let h=Fg(r,t,e,n,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-l/h))}return r}var hi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Zr(e,this.TimeBufferType),this.values=Zr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Zr(t.times,Array),values:Zr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),yl(t.settings)&&(n.settings={inTangents:Zr(t.settings.inTangents,Array),outTangents:Zr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ql(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ja:e=this.InterpolantFactoryMethodDiscrete;break;case Nl:e=this.InterpolantFactoryMethodLinear;break;case bl:e=this.InterpolantFactoryMethodSmooth;break;case nu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return me("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ja;case this.InterpolantFactoryMethodLinear:return Nl;case this.InterpolantFactoryMethodSmooth:return bl;case this.InterpolantFactoryMethodBezier:return nu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;yl(this.settings)&&(mf(this.settings.inTangents,t),mf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;yl(this.settings)&&(gf(this.settings.inTangents,t),gf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Me("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Me("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let h=n[l];if(typeof h=="number"&&isNaN(h)){Me("KeyframeTrack: Time is not a valid number.",this,l,h),t=!1;break}if(a!==null&&a>h){Me("KeyframeTrack: Out of order keys.",this,l,h,a),t=!1;break}a=h}if(s!==void 0&&Xm(s))for(let l=0,h=s.length;l!==h;++l){let u=s[l];if(isNaN(u)){Me("KeyframeTrack: Value is not a valid number.",this,l,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===bl,r=t.length-1,a=1;for(let l=1;l<r;++l){let h=!1,u=t[l],f=t[l+1];if(u!==f&&(l!==1||u!==t[0]))if(s)h=!0;else{let p=l*n,g=p-n,d=p+n;for(let y=0;y!==n;++y){let T=e[p+y];if(T!==e[g+y]||T!==e[d+y]){h=!0;break}}}if(h){if(l!==a){t[a]=t[l];let p=l*n,g=a*n;for(let d=0;d!==n;++d)e[g+d]=e[p+d]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,h=a*n,u=0;u!==n;++u)e[h+u]=e[l+u];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,yl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function mf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function gf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}hi.prototype.ValueTypeName="";hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=Nl;var Ks=class extends hi{constructor(t,e,n){super(t,e,n)}};Ks.prototype.ValueTypeName="bool";Ks.prototype.ValueBufferType=Array;Ks.prototype.DefaultInterpolation=ja;Ks.prototype.InterpolantFactoryMethodLinear=void 0;Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var tc=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}};tc.prototype.ValueTypeName="color";var ec=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}};ec.prototype.ValueTypeName="number";var nc=class extends Js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=(n-e)/(s-e),u=t*l;for(let f=u+l;u!==f;u+=4)ai.slerpFlat(r,0,a,u-l,a,u,h);return r}},po=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new nc(this.times,this.values,this.getValueSize(),t)}};po.prototype.ValueTypeName="quaternion";po.prototype.InterpolantFactoryMethodSmooth=void 0;var $s=class extends hi{constructor(t,e,n){super(t,e,n)}};$s.prototype.ValueTypeName="string";$s.prototype.ValueBufferType=Array;$s.prototype.DefaultInterpolation=ja;$s.prototype.InterpolantFactoryMethodLinear=void 0;$s.prototype.InterpolantFactoryMethodSmooth=void 0;var ic=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}};ic.prototype.ValueTypeName="vector";var sc=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,h,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){l++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,l),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),h?h(f):f},this.setURLModifier=function(f){return h=f,this},this.addHandler=function(f,p){return u.push(f,p),this},this.removeHandler=function(f){let p=u.indexOf(f);return p!==-1&&u.splice(p,2),this},this.getHandler=function(f){for(let p=0,g=u.length;p<g;p+=2){let d=u[p],y=u[p+1];if(d.global&&(d.lastIndex=0),d.test(f))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hp=new sc,rc=class{constructor(t){this.manager=t!==void 0?t:hp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};rc.DEFAULT_MATERIAL_NAME="__DEFAULT";var mo=class extends Mn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},la=class extends mo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},eu=new ke,xf=new G,_f=new G,ac=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zs,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new an(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;xf.setFromMatrixPosition(t.matrixWorld),e.position.copy(xf),_f.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_f),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){eu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(eu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,h=s?s.x/r.x:0,u=s?s.y/r.y:0;t.coordinateSystem===Qr||t.reversedDepth?e.set(.5*a,0,0,.5*a+h,0,.5*l,0,.5*l+u,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+h,0,.5*l,0,.5*l+u,0,0,.5,.5,0,0,0,1),e.multiply(eu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},vl=new G,Ml=new ai,Gi=new G,go=class extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(vl,Ml,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vl,Ml,Gi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(vl,Ml,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vl,Ml,Gi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ws=new G,yf=new te,vf=new te,Gn=class extends go{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ea*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Za*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ea*2*Math.atan(Math.tan(Za*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ws.x,Ws.y).multiplyScalar(-t/Ws.z),Ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ws.x,Ws.y).multiplyScalar(-t/Ws.z)}getViewSize(t,e){return this.getViewBounds(t,yf,vf),e.subVectors(vf,yf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Za*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/h,e-=a.offsetY*n/u,s*=a.width/h,n*=a.height/u}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var xo=class extends go{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,l-=f*this.view.offsetY,h=l-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},au=class extends ac{constructor(){super(new xo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ca=class extends mo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.target=new Mn,this.shadow=new au}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Jr=-90,Kr=1,ha=class extends Mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gn(Jr,Kr,t,e);s.layers=this.layers,this.add(s);let r=new Gn(Jr,Kr,t,e);r.layers=this.layers,this.add(r);let a=new Gn(Jr,Kr,t,e);a.layers=this.layers,this.add(a);let l=new Gn(Jr,Kr,t,e);l.layers=this.layers,this.add(l);let h=new Gn(Jr,Kr,t,e);h.layers=this.layers,this.add(h);let u=new Gn(Jr,Kr,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,h]=e;for(let u of e)this.remove(u);if(t===_i)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===Qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,h,u,f]=this.children,p=t.getRenderTarget(),g=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(n,4,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),n.texture.mipmapsAutoUpdate=T,t.setRenderTarget(n,5,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(p,g,d),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},oc=class extends Gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Hu="\\[\\]\\.:\\/",kg=new RegExp("["+Hu+"]","g"),Gu="[^"+Hu+"]",zg="[^"+Hu.replace("\\.","")+"]",Hg=/((?:WC+[\/:])*)/.source.replace("WC",Gu),Gg=/(WCOD+)?/.source.replace("WCOD",zg),Vg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gu),Wg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gu),Xg=new RegExp("^"+Hg+Gg+Vg+Wg+"$"),qg=["material","materials","bones","map"],ou=class{constructor(t,e,n){let s=n||en.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},en=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(kg,"")}static parseTrackName(t){let e=Xg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);qg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let h=n(l.children);if(h)return h}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){me("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){Me("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Me("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Me("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===u){u=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Me("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Me("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Me("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){Me("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[s];if(a===void 0){let u=e.nodeName;Me("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=ou;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eM=new Float32Array(1);var Mf=new ke,_o=class{constructor(t,e,n=0,s=1/0){this.ray=new qs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ia,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Me("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Mf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mf),this}intersectObject(t,e=!0,n=[]){return lu(t,this,n,e),n.sort(bf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)lu(t[s],this,n,e);return n.sort(bf),n}};function bf(i,t){return i.distance-t.distance}function lu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)lu(r[a],t,e,!0)}}var ua=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ie(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ie(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var cu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var yo=class extends Li{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Vu(i,t,e,n){let s=Yg(n);switch(e){case Ru:return i*t;case gc:return i*t/s.components*s.byteLength;case xc:return i*t/s.components*s.byteLength;case er:return i*t*2/s.components*s.byteLength;case _c:return i*t*2/s.components*s.byteLength;case Cu:return i*t*3/s.components*s.byteLength;case Oi:return i*t*4/s.components*s.byteLength;case yc:return i*t*4/s.components*s.byteLength;case bo:case So:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wo:case Eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mc:case Sc:return Math.max(i,16)*Math.max(t,8)/4;case vc:case bc:return Math.max(i,8)*Math.max(t,8)/2;case wc:case Ec:case Ac:case Rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tc:case To:case Cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Lc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case kc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case zc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Gc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Vc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Wc:case Xc:case qc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Yc:case Zc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ao:case Jc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Yg(i){switch(i){case Kn:case wu:return{byteLength:1,components:1};case ma:case Eu:case Ui:return{byteLength:2,components:1};case pc:case mc:return{byteLength:2,components:4};case Di:case fc:case bi:return{byteLength:4,components:1};case Tu:case Au:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:lc}}));typeof window<"u"&&(window.__THREE__?me("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=lc);function Lp(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Zg(i){let t=new WeakMap;function e(l,h){let u=l.array,f=l.usage,p=u.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,u,f),l.onUploadCallback();let d;if(u instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)d=i.HALF_FLOAT;else if(u instanceof Uint16Array)l.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=i.SHORT;else if(u instanceof Uint32Array)d=i.UNSIGNED_INT;else if(u instanceof Int32Array)d=i.INT;else if(u instanceof Int8Array)d=i.BYTE;else if(u instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,h,u){let f=h.array,p=h.updateRanges;if(i.bindBuffer(u,l),p.length===0)i.bufferSubData(u,0,f);else{p.sort((d,y)=>d.start-y.start);let g=0;for(let d=1;d<p.length;d++){let y=p[g],T=p[d];T.start<=y.start+y.count+1?y.count=Math.max(y.count,T.start+T.count-y.start):(++g,p[g]=T)}p.length=g+1;for(let d=0,y=p.length;d<y;d++){let T=p[d];i.bufferSubData(u,T.start*f.BYTES_PER_ELEMENT,f,T.start,T.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(i.deleteBuffer(h.buffer),t.delete(l))}function a(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,h),u.version=l.version}}return{get:s,remove:r,update:a}}var Jg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kg=`#ifdef USE_ALPHAHASH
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
#endif`,$g=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,t0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,e0=`#ifdef USE_AOMAP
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
#endif`,n0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,i0=`#ifdef USE_BATCHING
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
#endif`,s0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,r0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,o0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,l0=`#ifdef USE_IRIDESCENCE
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
#endif`,c0=`#ifdef USE_BUMPMAP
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
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,p0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,m0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,g0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,x0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_0=`#define PI 3.141592653589793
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
} // validated`,y0=`vec3 transformedNormal = objectNormal;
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
#endif`,v0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,M0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,b0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,S0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,w0="gl_FragColor = linearToOutputTexel( gl_FragColor );",E0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,T0=`#ifdef USE_ENVMAP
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
#endif`,A0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,R0=`#ifdef USE_ENVMAP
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
#endif`,C0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,P0=`#ifdef USE_ENVMAP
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
#endif`,I0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,L0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,N0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,D0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,U0=`#ifdef USE_GRADIENTMAP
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
}`,O0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,F0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,B0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,k0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,z0=`#ifdef USE_ENVMAP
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
#endif`,H0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,G0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,V0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,W0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,X0=`PhysicalMaterial material;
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
#endif`,q0=`uniform sampler2D dfgLUT;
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
}`,Y0=`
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
#endif`,Z0=`#if defined( RE_IndirectDiffuse )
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
#endif`,J0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,K0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,j0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ex=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ix=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sx=`#if defined( USE_POINTS_UV )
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
#endif`,rx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ax=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ox=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lx=`#if defined( USE_MORPHCOLORS )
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
#endif`,cx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hx=`#ifdef USE_MORPHTARGETS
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
#endif`,ux=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,px=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xx=`#ifdef USE_NORMALMAP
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
#endif`,yx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mx=`#ifdef USE_IRIDESCENCEMAP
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
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ex=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ax=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Px=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Nx=`float getShadowMask() {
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
}`,Dx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ux=`#ifdef USE_SKINNING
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
#endif`,Ox=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fx=`#ifdef USE_SKINNING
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
#endif`,Bx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gx=`#ifdef USE_TRANSMISSION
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
#endif`,Vx=`#ifdef USE_TRANSMISSION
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
#endif`,Wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jx=`uniform sampler2D t2D;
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
}`,Kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$x=`uniform float backgroundBlurriness;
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
}`,jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t_=`#include <common>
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
}`,e_=`#if DEPTH_PACKING == 3200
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
}`,n_=`#define DISTANCE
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
}`,i_=`#define DISTANCE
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
}`,s_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,r_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a_=`uniform float scale;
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
}`,o_=`uniform vec3 diffuse;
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
}`,l_=`#include <common>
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
}`,c_=`uniform vec3 diffuse;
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
}`,h_=`#define LAMBERT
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
}`,u_=`#define LAMBERT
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
}`,d_=`#define MATCAP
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
}`,f_=`#define MATCAP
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
}`,p_=`#define NORMAL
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
}`,m_=`#define NORMAL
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
}`,g_=`#define PHONG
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
}`,x_=`#define PHONG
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
}`,__=`#define STANDARD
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
}`,y_=`#define STANDARD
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
}`,v_=`#define TOON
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
}`,M_=`#define TOON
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
}`,b_=`uniform float size;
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
}`,S_=`uniform vec3 diffuse;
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
}`,w_=`#include <common>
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
}`,E_=`uniform vec3 color;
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
}`,T_=`uniform float rotation;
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
}`,A_=`uniform vec3 diffuse;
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
}`,Le={alphahash_fragment:Jg,alphahash_pars_fragment:Kg,alphamap_fragment:$g,alphamap_pars_fragment:jg,alphatest_fragment:Qg,alphatest_pars_fragment:t0,aomap_fragment:e0,aomap_pars_fragment:n0,batching_pars_vertex:i0,batching_vertex:s0,begin_vertex:r0,beginnormal_vertex:a0,bsdfs:o0,iridescence_fragment:l0,bumpmap_pars_fragment:c0,clipping_planes_fragment:h0,clipping_planes_pars_fragment:u0,clipping_planes_pars_vertex:d0,clipping_planes_vertex:f0,color_fragment:p0,color_pars_fragment:m0,color_pars_vertex:g0,color_vertex:x0,common:_0,defaultnormal_vertex:y0,displacementmap_pars_vertex:v0,displacementmap_vertex:M0,emissivemap_fragment:b0,emissivemap_pars_fragment:S0,colorspace_fragment:w0,colorspace_pars_fragment:E0,envmap_fragment:T0,envmap_common_pars_fragment:A0,envmap_pars_fragment:R0,envmap_pars_vertex:C0,envmap_physical_pars_fragment:z0,envmap_vertex:P0,fog_vertex:I0,fog_pars_vertex:L0,fog_fragment:N0,fog_pars_fragment:D0,gradientmap_pars_fragment:U0,lightmap_pars_fragment:O0,lights_lambert_fragment:F0,lights_lambert_pars_fragment:B0,lights_pars_begin:k0,lights_toon_fragment:H0,lights_toon_pars_fragment:G0,lights_phong_fragment:V0,lights_phong_pars_fragment:W0,lights_physical_fragment:X0,lights_physical_pars_fragment:q0,lights_fragment_begin:Y0,lights_fragment_maps:Z0,lights_fragment_end:J0,lightprobes_pars_fragment:K0,logdepthbuf_fragment:$0,logdepthbuf_pars_fragment:j0,logdepthbuf_pars_vertex:Q0,logdepthbuf_vertex:tx,map_fragment:ex,map_pars_fragment:nx,map_particle_fragment:ix,map_particle_pars_fragment:sx,metalnessmap_fragment:rx,metalnessmap_pars_fragment:ax,morphinstance_vertex:ox,morphcolor_vertex:lx,morphnormal_vertex:cx,morphtarget_pars_vertex:hx,morphtarget_vertex:ux,normal_fragment_begin:dx,normal_fragment_maps:fx,normal_pars_fragment:px,normal_pars_vertex:mx,normal_vertex:gx,normalmap_pars_fragment:xx,clearcoat_normal_fragment_begin:_x,clearcoat_normal_fragment_maps:yx,clearcoat_pars_fragment:vx,iridescence_pars_fragment:Mx,opaque_fragment:bx,packing:Sx,premultiplied_alpha_fragment:wx,project_vertex:Ex,dithering_fragment:Tx,dithering_pars_fragment:Ax,roughnessmap_fragment:Rx,roughnessmap_pars_fragment:Cx,shadowmap_pars_fragment:Px,shadowmap_pars_vertex:Ix,shadowmap_vertex:Lx,shadowmask_pars_fragment:Nx,skinbase_vertex:Dx,skinning_pars_vertex:Ux,skinning_vertex:Ox,skinnormal_vertex:Fx,specularmap_fragment:Bx,specularmap_pars_fragment:kx,tonemapping_fragment:zx,tonemapping_pars_fragment:Hx,transmission_fragment:Gx,transmission_pars_fragment:Vx,uv_pars_fragment:Wx,uv_pars_vertex:Xx,uv_vertex:qx,worldpos_vertex:Yx,background_vert:Zx,background_frag:Jx,backgroundCube_vert:Kx,backgroundCube_frag:$x,cube_vert:jx,cube_frag:Qx,depth_vert:t_,depth_frag:e_,distance_vert:n_,distance_frag:i_,equirect_vert:s_,equirect_frag:r_,linedashed_vert:a_,linedashed_frag:o_,meshbasic_vert:l_,meshbasic_frag:c_,meshlambert_vert:h_,meshlambert_frag:u_,meshmatcap_vert:d_,meshmatcap_frag:f_,meshnormal_vert:p_,meshnormal_frag:m_,meshphong_vert:g_,meshphong_frag:x_,meshphysical_vert:__,meshphysical_frag:y_,meshtoon_vert:v_,meshtoon_frag:M_,points_vert:b_,points_frag:S_,shadow_vert:w_,shadow_frag:E_,sprite_vert:T_,sprite_frag:A_},Kt={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new we}},envmap:{envMap:{value:null},envMapRotation:{value:new we},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new we}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new we}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new we},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new we},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new we},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new we}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new we}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new we}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0},uvTransform:{value:new we}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}}},Zi={basic:{uniforms:kn([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.fog]),vertexShader:Le.meshbasic_vert,fragmentShader:Le.meshbasic_frag},lambert:{uniforms:kn([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new Se(0)},envMapIntensity:{value:1}}]),vertexShader:Le.meshlambert_vert,fragmentShader:Le.meshlambert_frag},phong:{uniforms:kn([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Le.meshphong_vert,fragmentShader:Le.meshphong_frag},standard:{uniforms:kn([Kt.common,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.roughnessmap,Kt.metalnessmap,Kt.fog,Kt.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag},toon:{uniforms:kn([Kt.common,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.gradientmap,Kt.fog,Kt.lights,{emissive:{value:new Se(0)}}]),vertexShader:Le.meshtoon_vert,fragmentShader:Le.meshtoon_frag},matcap:{uniforms:kn([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,{matcap:{value:null}}]),vertexShader:Le.meshmatcap_vert,fragmentShader:Le.meshmatcap_frag},points:{uniforms:kn([Kt.points,Kt.fog]),vertexShader:Le.points_vert,fragmentShader:Le.points_frag},dashed:{uniforms:kn([Kt.common,Kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Le.linedashed_vert,fragmentShader:Le.linedashed_frag},depth:{uniforms:kn([Kt.common,Kt.displacementmap]),vertexShader:Le.depth_vert,fragmentShader:Le.depth_frag},normal:{uniforms:kn([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,{opacity:{value:1}}]),vertexShader:Le.meshnormal_vert,fragmentShader:Le.meshnormal_frag},sprite:{uniforms:kn([Kt.sprite,Kt.fog]),vertexShader:Le.sprite_vert,fragmentShader:Le.sprite_frag},background:{uniforms:{uvTransform:{value:new we},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Le.background_vert,fragmentShader:Le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new we}},vertexShader:Le.backgroundCube_vert,fragmentShader:Le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Le.cube_vert,fragmentShader:Le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Le.equirect_vert,fragmentShader:Le.equirect_frag},distance:{uniforms:kn([Kt.common,Kt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Le.distance_vert,fragmentShader:Le.distance_frag},shadow:{uniforms:kn([Kt.lights,Kt.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:Le.shadow_vert,fragmentShader:Le.shadow_frag}};Zi.physical={uniforms:kn([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new we},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new we},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new we},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new we},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new we},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new we},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new we},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new we},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new we},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new we},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new we},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new we},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new we}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag};var $c={r:0,b:0,g:0},R_=new ke,Np=new we;Np.set(-1,0,0,0,1,0,0,0,1);function C_(i,t,e,n,s,r){let a=new Se(0),l=s===!0?0:1,h,u,f=null,p=0,g=null;function d(b){let P=b.isScene===!0?b.background:null;if(P&&P.isTexture){let R=b.backgroundBlurriness>0;P=t.get(P,R)}return P}function y(b){let P=!1,R=d(b);R===null?_(a,l):R&&R.isColor&&(_(R,1),P=!0);let N=i.xr.getEnvironmentBlendMode();N==="additive"?e.buffers.color.setClear(0,0,0,1,r):N==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||P)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function T(b,P){let R=d(P);R&&R.isCubeTexture?(u===void 0&&(u=new le(new Ni(1,1,1),new Mi({name:"BackgroundCubeMaterial",uniforms:br(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(N,D,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=R,u.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(R_.makeRotationFromEuler(P.backgroundRotation)).transpose(),R.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Np),u.material.toneMapped=Ue.getTransfer(R.colorSpace)!==Ve,(f!==R||p!==R.version||g!==i.toneMapping)&&(u.material.needsUpdate=!0,f=R,p=R.version,g=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(h===void 0&&(h=new le(new fs(2,2),new Mi({name:"BackgroundMaterial",uniforms:br(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:tr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=R,h.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,h.material.toneMapped=Ue.getTransfer(R.colorSpace)!==Ve,R.matrixAutoUpdate===!0&&R.updateMatrix(),h.material.uniforms.uvTransform.value.copy(R.matrix),(f!==R||p!==R.version||g!==i.toneMapping)&&(h.material.needsUpdate=!0,f=R,p=R.version,g=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null))}function _(b,P){b.getRGB($c,zu(i)),e.buffers.color.setClear($c.r,$c.g,$c.b,P,r)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,P=1){a.set(b),l=P,_(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,_(a,l)},render:y,addToRenderList:T,dispose:x}}function P_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=g(null),r=s,a=!1;function l(J,nt,st,W,ut){let pt=!1,ct=p(J,W,st,nt);r!==ct&&(r=ct,u(r.object)),pt=d(J,W,st,ut),pt&&y(J,W,st,ut),ut!==null&&t.update(ut,i.ELEMENT_ARRAY_BUFFER),(pt||a)&&(a=!1,R(J,nt,st,W),ut!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(ut).buffer))}function h(){return i.createVertexArray()}function u(J){return i.bindVertexArray(J)}function f(J){return i.deleteVertexArray(J)}function p(J,nt,st,W){let ut=W.wireframe===!0,pt=n[nt.id];pt===void 0&&(pt={},n[nt.id]=pt);let ct=J.isInstancedMesh===!0?J.id:0,Tt=pt[ct];Tt===void 0&&(Tt={},pt[ct]=Tt);let dt=Tt[st.id];dt===void 0&&(dt={},Tt[st.id]=dt);let bt=dt[ut];return bt===void 0&&(bt=g(h()),dt[ut]=bt),bt}function g(J){let nt=[],st=[],W=[];for(let ut=0;ut<e;ut++)nt[ut]=0,st[ut]=0,W[ut]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:nt,enabledAttributes:st,attributeDivisors:W,object:J,attributes:{},index:null}}function d(J,nt,st,W){let ut=r.attributes,pt=nt.attributes,ct=0,Tt=st.getAttributes();for(let dt in Tt)if(Tt[dt].location>=0){let Et=ut[dt],se=pt[dt];if(se===void 0&&(dt==="instanceMatrix"&&J.instanceMatrix&&(se=J.instanceMatrix),dt==="instanceColor"&&J.instanceColor&&(se=J.instanceColor)),Et===void 0||Et.attribute!==se||se&&Et.data!==se.data)return!0;ct++}return r.attributesNum!==ct||r.index!==W}function y(J,nt,st,W){let ut={},pt=nt.attributes,ct=0,Tt=st.getAttributes();for(let dt in Tt)if(Tt[dt].location>=0){let Et=pt[dt];Et===void 0&&(dt==="instanceMatrix"&&J.instanceMatrix&&(Et=J.instanceMatrix),dt==="instanceColor"&&J.instanceColor&&(Et=J.instanceColor));let se={};se.attribute=Et,Et&&Et.data&&(se.data=Et.data),ut[dt]=se,ct++}r.attributes=ut,r.attributesNum=ct,r.index=W}function T(){let J=r.newAttributes;for(let nt=0,st=J.length;nt<st;nt++)J[nt]=0}function _(J){x(J,0)}function x(J,nt){let st=r.newAttributes,W=r.enabledAttributes,ut=r.attributeDivisors;st[J]=1,W[J]===0&&(i.enableVertexAttribArray(J),W[J]=1),ut[J]!==nt&&(i.vertexAttribDivisor(J,nt),ut[J]=nt)}function b(){let J=r.newAttributes,nt=r.enabledAttributes;for(let st=0,W=nt.length;st<W;st++)nt[st]!==J[st]&&(i.disableVertexAttribArray(st),nt[st]=0)}function P(J,nt,st,W,ut,pt,ct){ct===!0?i.vertexAttribIPointer(J,nt,st,ut,pt):i.vertexAttribPointer(J,nt,st,W,ut,pt)}function R(J,nt,st,W){T();let ut=W.attributes,pt=st.getAttributes(),ct=nt.defaultAttributeValues;for(let Tt in pt){let dt=pt[Tt];if(dt.location>=0){let bt=ut[Tt];if(bt===void 0&&(Tt==="instanceMatrix"&&J.instanceMatrix&&(bt=J.instanceMatrix),Tt==="instanceColor"&&J.instanceColor&&(bt=J.instanceColor)),bt!==void 0){let Et=bt.normalized,se=bt.itemSize,be=t.get(bt);if(be===void 0)continue;let _t=be.buffer,Zt=be.type,ee=be.bytesPerElement,Wt=Zt===i.INT||Zt===i.UNSIGNED_INT||bt.gpuType===fc;if(bt.isInterleavedBufferAttribute){let Lt=bt.data,ve=Lt.isInterleavedBuffer===!0?Lt.stride:Lt.itemSize,cn=bt.offset;if(Lt.isInstancedInterleavedBuffer||Lt.isInstancedBufferAttribute){for(let jt=0;jt<dt.locationSize;jt++)x(dt.location+jt,Lt.meshPerAttribute);J.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Lt.meshPerAttribute*Lt.count)}else for(let jt=0;jt<dt.locationSize;jt++)_(dt.location+jt);i.bindBuffer(i.ARRAY_BUFFER,_t);for(let jt=0;jt<dt.locationSize;jt++)P(dt.location+jt,se/dt.locationSize,Zt,Et,ve*ee,(cn+se/dt.locationSize*jt)*ee,Wt)}else{if(bt.isInstancedBufferAttribute){for(let Lt=0;Lt<dt.locationSize;Lt++)x(dt.location+Lt,bt.meshPerAttribute);J.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Lt=0;Lt<dt.locationSize;Lt++)_(dt.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,_t);for(let Lt=0;Lt<dt.locationSize;Lt++)P(dt.location+Lt,se/dt.locationSize,Zt,Et,se*ee,se/dt.locationSize*Lt*ee,Wt)}}else if(ct!==void 0){let Et=ct[Tt];if(Et!==void 0)switch(Et.length){case 2:i.vertexAttrib2fv(dt.location,Et);break;case 3:i.vertexAttrib3fv(dt.location,Et);break;case 4:i.vertexAttrib4fv(dt.location,Et);break;default:i.vertexAttrib1fv(dt.location,Et)}}}}b()}function N(){Q();for(let J in n){let nt=n[J];for(let st in nt){let W=nt[st];for(let ut in W){let pt=W[ut];for(let ct in pt)f(pt[ct].object),delete pt[ct];delete W[ut]}}delete n[J]}}function D(J){if(n[J.id]===void 0)return;let nt=n[J.id];for(let st in nt){let W=nt[st];for(let ut in W){let pt=W[ut];for(let ct in pt)f(pt[ct].object),delete pt[ct];delete W[ut]}}delete n[J.id]}function v(J){for(let nt in n){let st=n[nt];for(let W in st){let ut=st[W];if(ut[J.id]===void 0)continue;let pt=ut[J.id];for(let ct in pt)f(pt[ct].object),delete pt[ct];delete ut[J.id]}}}function C(J){for(let nt in n){let st=n[nt],W=J.isInstancedMesh===!0?J.id:0,ut=st[W];if(ut!==void 0){for(let pt in ut){let ct=ut[pt];for(let Tt in ct)f(ct[Tt].object),delete ct[Tt];delete ut[pt]}delete st[W],Object.keys(st).length===0&&delete n[nt]}}}function Q(){q(),a=!0,r!==s&&(r=s,u(r.object))}function q(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:Q,resetDefaultState:q,dispose:N,releaseStatesOfGeometry:D,releaseStatesOfObject:C,releaseStatesOfProgram:v,initAttributes:T,enableAttribute:_,disableUnusedAttributes:b}}function I_(i,t,e){let n;function s(h){n=h}function r(h,u){i.drawArrays(n,h,u),e.update(u,n,1)}function a(h,u,f){f!==0&&(i.drawArraysInstanced(n,h,u,f),e.update(u,n,f))}function l(h,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,u,0,f);let g=0;for(let d=0;d<f;d++)g+=u[d];e.update(g,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function L_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Oi&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(v){let C=v===Ui&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Kn&&v!==bi&&!C&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",f=h(u);f!==u&&(me("WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),g=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&me("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&me("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),R=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=i.getParameter(i.MAX_SAMPLES),D=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:g,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:y,maxTextureSize:T,maxCubemapSize:_,maxAttributes:x,maxVertexUniforms:b,maxVaryings:P,maxFragmentUniforms:R,maxSamples:N,samples:D}}function N_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new si,l=new we,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(p,g){let d=p.length!==0||g||n!==0||s;return s=g,n=p.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,g){e=f(p,g,0)},this.setState=function(p,g,d){let y=p.clippingPlanes,T=p.clipIntersection,_=p.clipShadows,x=i.get(p);if(!s||y===null||y.length===0||r&&!_)r?f(null):u();else{let b=r?0:n,P=b*4,R=x.clippingState||null;h.value=R,R=f(y,g,P,d);for(let N=0;N!==P;++N)R[N]=e[N];x.clippingState=R,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=b}};function u(){h.value!==e&&(h.value=e,h.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(p,g,d,y){let T=p!==null?p.length:0,_=null;if(T!==0){if(_=h.value,y!==!0||_===null){let x=d+T*4,b=g.matrixWorldInverse;l.getNormalMatrix(b),(_===null||_.length<x)&&(_=new Float32Array(x));for(let P=0,R=d;P!==T;++P,R+=4)a.copy(p[P]).applyMatrix4(b,l),a.normal.toArray(_,R),_[R+3]=a.constant}h.value=_,h.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,_}}var Po=class extends oi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new lo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ni(5,5,5),r=new Mi({name:"CubemapFromEquirect",uniforms:br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:_r});r.uniforms.tEquirect.value=e;let a=new le(s,r),l=e.minFilter;return e.minFilter===ms&&(e.minFilter=Vn),new ha(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},up=256,D_=3,U_=20,Dp=256,Up=16,O_=3,F_=new G,B_=new Se,_a=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ha(1,10,null),this._boxMesh=new le(new Ni(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=F_}=r,h=this._renderer;this._setSize(a);let u=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let p=h.autoClear,g=h.autoClearColor,d=h.autoClearDepth,y=h.autoClearStencil,T=t.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,T===null&&(t.background=h.getClearColor(B_));let _=new ha(n,s,f);return _.position.copy(l),_.update(h,t),h.autoClear=p,h.autoClearColor=g,h.autoClearDepth=d,h.autoClearStencil=y,t.background=T,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(u,e)),this._applyPMREM(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(up,Ou(t))}_fromTexture(t,e){t.mapping===vr||t.mapping===pa?this._setSize(t.image.length===0?up:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=dp(t,!1,!1),n=Math.log2(t)-D_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=dp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===vr||t.mapping===pa?(this._cubemapMaterial===null&&(this._cubemapMaterial=pp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=k_(),this._integrationMaterial=z_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Up);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-O_)r.roughness.value=l,this._renderCube(t,a,this._integrationMaterial);else{let h=l>0?Math.log2(e)+.5*Math.log2(6/(Dp*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=h,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=H_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function dp(i,t,e){return new Po(i,{minFilter:ms,generateMipmaps:t,type:Ui,colorSpace:Qa,depthBuffer:e})}function Io(i,t,e){return new Mi({name:i,uniforms:t,vertexShader:Le.cube_vert,fragmentShader:e,side:Rn,blending:_r,depthTest:!1,depthWrite:!1})}function k_(){return Io("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dp}u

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
	`)}function z_(){return Io("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Up}},`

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
	`)}function H_(){return Io("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${U_}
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
	`)}function fp(){return Io("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pp(){return Io("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function G_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(g,d=!1){return g==null?null:d?a(g):r(g)}function r(g){if(g&&g.isTexture){let d=g.mapping;if(d===hc||d===uc)if(t.has(g)){let y=t.get(g).texture;return l(y,g.mapping)}else{let y=g.image;if(y&&y.height>0){let T=new Po(y.height);return T.fromEquirectangularTexture(i,g),t.set(g,T),g.addEventListener("dispose",u),l(T.texture,g.mapping)}else return null}}return g}function a(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){let d=g.mapping,y=d===hc||d===uc,T=d===vr||d===pa;if(y||T){let _=e.get(g),x=_!==void 0?_.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==x)return n===null&&(n=new _a(i)),_=y?n.fromEquirectangular(g,_):n.fromCubemap(g,_),_.texture.pmremVersion=g.pmremVersion,e.set(g,_),_.texture;if(_!==void 0)return _.texture;{let b=g.image;return y&&b&&b.height>0||T&&b&&h(b)?(n===null&&(n=new _a(i)),_=y?n.fromEquirectangular(g):n.fromCubemap(g),_.texture.pmremVersion=g.pmremVersion,e.set(g,_),g.addEventListener("dispose",f),_.texture):null}}}return g}function l(g,d){return d===hc?g.mapping=vr:d===uc&&(g.mapping=pa),g}function h(g){let d=0,y=6;for(let T=0;T<y;T++)g[T]!==void 0&&d++;return d===y}function u(g){let d=g.target;d.removeEventListener("dispose",u);let y=t.get(d);y!==void 0&&(t.delete(d),y.dispose())}function f(g){let d=g.target;d.removeEventListener("dispose",f);let y=e.get(d);y!==void 0&&(e.delete(d),y.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function V_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ya("WebGLRenderer: "+n+" extension not supported."),s}}}function W_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(y=>delete s[y]);function l(y){h(y.target)}function h(y){y.index!==null&&t.remove(y.index);for(let _ in y.attributes)t.remove(y.attributes[_]);y.removeEventListener("dispose",l),delete s[y.id],a.unregister(y);let T=r.get(y);T&&(t.remove(T),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,e.memory.geometries--}function u(y,T){return s[T.id]!==void 0||(T.addEventListener("dispose",l),s[T.id]=new WeakRef(T),a.register(T,T.id,T),e.memory.geometries++),T}function f(y){let T=y.attributes;for(let _ in T)t.update(T[_],i.ARRAY_BUFFER)}function p(y){let T=y.index,_=y.attributes.position,x=0;if(_===void 0)return;let b=T!==null?T.array.length:_.array.length/3-1,P=_.count>=65535?so:io,R=new P(Math.ceil(b/3)*6,1),N=R.array;if(T!==null){let v=T.array;x=T.version;for(let C=0,Q=0;C<b;C+=3){let q=v[C+0],J=v[C+1],nt=v[C+2];N[Q++]=q,N[Q++]=J,N[Q++]=J,N[Q++]=nt,N[Q++]=nt,N[Q++]=q}}else{x=_.version;for(let v=0,C=0;v<b;v+=3){let Q=v+0,q=v+1,J=v+2;N[C++]=Q,N[C++]=q,N[C++]=q,N[C++]=J,N[C++]=J,N[C++]=Q}}R.version=x;let D=r.get(y);D&&t.remove(D),r.set(y,R)}function g(y){let T=r.get(y);if(T){let _=y.index;_!==null&&T.version<_.version&&p(y)}else p(y);return r.get(y)}function d(){for(let y in s){let T=s[y].deref();T!==void 0&&h(T)}}return{get:u,update:f,getWireframeAttribute:g,dispose:d}}function X_(i,t,e){let n;function s(p){n=p}let r,a;function l(p){r=p.type,a=p.bytesPerElement}function h(p,g){i.drawElements(n,g,r,p*a),e.update(g,n,1)}function u(p,g,d){d!==0&&(i.drawElementsInstanced(n,g,r,p*a,d),e.update(g,n,d))}function f(p,g,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,r,p,0,d);let T=0;for(let _=0;_<d;_++)T+=g[_];e.update(T,n,1)}this.setMode=s,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function q_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:Me("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Y_(i,t,e){let n=new WeakMap,s=new an;function r(a,l,h){let u=a.morphTargetInfluences,f=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,p=f!==void 0?f.length:0,g=n.get(l);if(g===void 0||g.count!==p){let Q=function(){v.dispose(),n.delete(l),l.removeEventListener("dispose",Q)};g!==void 0&&g.texture.dispose();let d=l.morphAttributes.position!==void 0,y=l.morphAttributes.normal!==void 0,T=l.morphAttributes.color!==void 0,_=l.morphAttributes.position||[],x=l.morphAttributes.normal||[],b=l.morphAttributes.color||[],P=0;d===!0&&(P=1),y===!0&&(P=2),T===!0&&(P=3);let R=l.attributes.position.count*P,N=1;R>t.maxTextureSize&&(N=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);let D=new Float32Array(R*N*4*p),v=new no(D,R,N,p);v.type=bi,v.needsUpdate=!0;let C=P*4;for(let q=0;q<p;q++){let J=_[q],nt=x[q],st=b[q],W=R*N*4*q;for(let ut=0;ut<J.count;ut++){let pt=ut*C;d===!0&&(s.fromBufferAttribute(J,ut),D[W+pt+0]=s.x,D[W+pt+1]=s.y,D[W+pt+2]=s.z,D[W+pt+3]=0),y===!0&&(s.fromBufferAttribute(nt,ut),D[W+pt+4]=s.x,D[W+pt+5]=s.y,D[W+pt+6]=s.z,D[W+pt+7]=0),T===!0&&(s.fromBufferAttribute(st,ut),D[W+pt+8]=s.x,D[W+pt+9]=s.y,D[W+pt+10]=s.z,D[W+pt+11]=st.itemSize===4?s.w:1)}}g={count:p,texture:v,size:new te(R,N)},n.set(l,g),l.addEventListener("dispose",Q)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let T=0;T<u.length;T++)d+=u[T];let y=l.morphTargetsRelative?1:1-d;h.getUniforms().setValue(i,"morphTargetBaseInfluence",y),h.getUniforms().setValue(i,"morphTargetInfluences",u)}h.getUniforms().setValue(i,"morphTargetsTexture",g.texture,e),h.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:r}}function Z_(i,t,e,n,s){let r=new WeakMap;function a(u){let f=s.render.frame,p=u.geometry,g=t.get(u,p);if(r.get(g)!==f&&(t.update(g),r.set(g,f)),u.isInstancedMesh&&(u.hasEventListener("dispose",h)===!1&&u.addEventListener("dispose",h),r.get(u)!==f&&(e.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,i.ARRAY_BUFFER),r.set(u,f))),u.isSkinnedMesh){let d=u.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return g}function l(){r=new WeakMap}function h(u){let f=u.target;f.removeEventListener("dispose",h),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:l}}var J_={[xu]:"LINEAR_TONE_MAPPING",[_u]:"REINHARD_TONE_MAPPING",[yu]:"CINEON_TONE_MAPPING",[vo]:"ACES_FILMIC_TONE_MAPPING",[Mu]:"AGX_TONE_MAPPING",[bu]:"NEUTRAL_TONE_MAPPING",[vu]:"CUSTOM_TONE_MAPPING"};function K_(i,t,e,n,s,r){let a=new oi(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,h=null,u=null,f=new bn;f.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new We([0,2,0,0,2,0],2));let p=new Yl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new le(f,p),d=new xo(-1,1,1,-1,0,1),y=null,T=null,_=!1,x,b=null,P=[],R=!1;this.setSize=function(N,D){a.setSize(N,D),l!==null&&l.setSize(N,D),h!==null&&h.setSize(N,D);for(let v=0;v<P.length;v++){let C=P[v];C.setSize&&C.setSize(N,D)}},this.setEffects=function(N){P=N,R=P.length>0&&P[0].isRenderPass===!0;let D=a.width,v=a.height;P.length>0&&l===null&&(l=new oi(D,v,{type:Ui,depthBuffer:!1,stencilBuffer:!1}),h=new oi(D,v,{type:Ui,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&P.some(Q=>Q.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&u===null&&(u=new ds(D,v),r===!0&&(u.format=gs,u.type=Mr)),a.dispose(),a.depthTexture=C?u:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let Q=0;Q<P.length;Q++){let q=P[Q];q.setSize&&q.setSize(D,v),C&&q.needsDepthTexture===!0&&q.setDepthTexture&&q.setDepthTexture(u)}},this.begin=function(N,D){if(_||N.toneMapping===qi&&P.length===0)return!1;if(b=D,D!==null){let v=D.width,C=D.height;(a.width!==v||a.height!==C)&&this.setSize(v,C)}return R===!1&&N.setRenderTarget(a),x=N.toneMapping,N.toneMapping=qi,!0},this.hasRenderPass=function(){return R},this.end=function(N,D){N.toneMapping=x,_=!0;let v=a,C=l;for(let Q=0;Q<P.length;Q++){let q=P[Q];q.enabled!==!1&&(q.render(N,C,v,D),q.needsSwap!==!1&&(v=C,C=C===l?h:l))}if(y!==N.outputColorSpace||T!==N.toneMapping){y=N.outputColorSpace,T=N.toneMapping,p.defines={},Ue.getTransfer(y)===Ve&&(p.defines.SRGB_TRANSFER="");let Q=J_[T];Q&&(p.defines[Q]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=v.texture,N.setRenderTarget(b),N.render(g,d),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),f.dispose(),p.dispose()}}var Op=new Wn,Fp=new ds(1,1),Bp=new co(1),kp=new no,zp=new Ol,Hp=new lo,mp=[],gp=[],xp=new Float32Array(16),_p=new Float32Array(9),yp=new Float32Array(4);function ya(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=mp[s];if(r===void 0&&(r=new Float32Array(s),mp[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function Sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function wn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function th(i,t){let e=gp[t];e===void 0&&(e=new Int32Array(t),gp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function $_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function j_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2fv(this.addr,t),wn(e,t)}}function Q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Sn(e,t))return;i.uniform3fv(this.addr,t),wn(e,t)}}function ty(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4fv(this.addr,t),wn(e,t)}}function ey(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),wn(e,t)}else{if(Sn(e,n))return;yp.set(n),i.uniformMatrix2fv(this.addr,!1,yp),wn(e,n)}}function ny(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),wn(e,t)}else{if(Sn(e,n))return;_p.set(n),i.uniformMatrix3fv(this.addr,!1,_p),wn(e,n)}}function iy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),wn(e,t)}else{if(Sn(e,n))return;xp.set(n),i.uniformMatrix4fv(this.addr,!1,xp),wn(e,n)}}function sy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ry(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2iv(this.addr,t),wn(e,t)}}function ay(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;i.uniform3iv(this.addr,t),wn(e,t)}}function oy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4iv(this.addr,t),wn(e,t)}}function ly(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function cy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2uiv(this.addr,t),wn(e,t)}}function hy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;i.uniform3uiv(this.addr,t),wn(e,t)}}function uy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4uiv(this.addr,t),wn(e,t)}}function eh(i){return i.version===0&&(i.compareFunction=Lu,i.needsUpdate=!0),i}function dy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=eh(Fp):r=Op,e.setTexture2D(t||r,s)}function fy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||zp,s)}function py(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=eh(Bp):r=Hp,e.setTextureCube(t||r,s)}function my(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||kp,s)}function gy(i){switch(i){case 5126:return $_;case 35664:return j_;case 35665:return Q_;case 35666:return ty;case 35674:return ey;case 35675:return ny;case 35676:return iy;case 5124:case 35670:return sy;case 35667:case 35671:return ry;case 35668:case 35672:return ay;case 35669:case 35673:return oy;case 5125:return ly;case 36294:return cy;case 36295:return hy;case 36296:return uy;case 35678:case 36198:case 36298:case 36306:case 35682:return dy;case 35679:case 36299:case 36307:return fy;case 35680:case 36300:case 36308:case 36293:return py;case 36289:case 36303:case 36311:case 36292:return my}}function xy(i,t){i.uniform1fv(this.addr,t)}function _y(i,t){let e=ya(t,this.size,2);i.uniform2fv(this.addr,e)}function yy(i,t){let e=ya(t,this.size,3);i.uniform3fv(this.addr,e)}function vy(i,t){let e=ya(t,this.size,4);i.uniform4fv(this.addr,e)}function My(i,t){let e=ya(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function by(i,t){let e=ya(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Sy(i,t){let e=ya(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function wy(i,t){i.uniform1iv(this.addr,t)}function Ey(i,t){i.uniform2iv(this.addr,t)}function Ty(i,t){i.uniform3iv(this.addr,t)}function Ay(i,t){i.uniform4iv(this.addr,t)}function Ry(i,t){i.uniform1uiv(this.addr,t)}function Cy(i,t){i.uniform2uiv(this.addr,t)}function Py(i,t){i.uniform3uiv(this.addr,t)}function Iy(i,t){i.uniform4uiv(this.addr,t)}function Ly(i,t,e){let n=this.cache,s=t.length,r=th(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=eh(Fp):a=Op;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function Ny(i,t,e){let n=this.cache,s=t.length,r=th(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||zp,r[a])}function Dy(i,t,e){let n=this.cache,s=t.length,r=th(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=eh(Bp):a=Hp;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function Uy(i,t,e){let n=this.cache,s=t.length,r=th(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||kp,r[a])}function Oy(i){switch(i){case 5126:return xy;case 35664:return _y;case 35665:return yy;case 35666:return vy;case 35674:return My;case 35675:return by;case 35676:return Sy;case 5124:case 35670:return wy;case 35667:case 35671:return Ey;case 35668:case 35672:return Ty;case 35669:case 35673:return Ay;case 5125:return Ry;case 36294:return Cy;case 36295:return Py;case 36296:return Iy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ly;case 35679:case 36299:case 36307:return Ny;case 35680:case 36300:case 36308:case 36293:return Dy;case 36289:case 36303:case 36311:case 36292:return Uy}}var qu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=gy(e.type)}},Yu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Oy(e.type)}},Zu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Wu=/(\w+)(\])?(\[|\.)?/g;function vp(i,t){i.seq.push(t),i.map[t.id]=t}function Fy(i,t,e){let n=i.name,s=n.length;for(Wu.lastIndex=0;;){let r=Wu.exec(n),a=Wu.lastIndex,l=r[1],h=r[2]==="]",u=r[3];if(h&&(l=l|0),u===void 0||u==="["&&a+2===s){vp(e,u===void 0?new qu(l,i,t):new Yu(l,i,t));break}else{let p=e.map[l];p===void 0&&(p=new Zu(l),vp(e,p)),e=p}}}var xa=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),h=t.getUniformLocation(e,l.name);Fy(l,h,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],h=n[l.id];h.needsUpdate!==!1&&l.setValue(t,h.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Mp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var By=37297,ky=0;function zy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var bp=new we;function Hy(i){Ue._getMatrix(bp,Ue.workingColorSpace,i);let t=`mat3( ${bp.elements.map(e=>e.toFixed(4))} )`;switch(Ue.getTransfer(i)){case to:return[t,"LinearTransferOETF"];case Ve:return[t,"sRGBTransferOETF"];default:return me("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Sp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+zy(i.getShaderSource(t),l)}else return r}function Gy(i,t){let e=Hy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Vy={[xu]:"Linear",[_u]:"Reinhard",[yu]:"Cineon",[vo]:"ACESFilmic",[Mu]:"AgX",[bu]:"Neutral",[vu]:"Custom"};function Wy(i,t){let e=Vy[t];return e===void 0?(me("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jc=new G;function Xy(){Ue.getLuminanceCoefficients(jc);let i=jc.x.toFixed(4),t=jc.y.toFixed(4),e=jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Co).join(`
`)}function Yy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Zy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function Co(i){return i!==""}function wp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ep(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Jy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ju(i){return i.replace(Jy,Ky)}function Ky(i,t){let e=Le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ju(e)}var $y=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tp(i){return i.replace($y,jy)}function jy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ap(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Qy={[xr]:"SHADOWMAP_TYPE_PCF",[da]:"SHADOWMAP_TYPE_VSM"};function tv(i){return Qy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ev={[pa]:"ENVMAP_MODE_REFRACTION"};function nv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ev[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var iv={[gu]:"ENVMAP_BLENDING_MULTIPLY",[Vf]:"ENVMAP_BLENDING_MIX",[Wf]:"ENVMAP_BLENDING_ADD"};function sv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":iv[i.combine]||"ENVMAP_BLENDING_NONE"}function rv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,h=tv(e),u=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=nv(e),p=sv(e),g=qy(e),d=Yy(r),y=s.createProgram(),T,_,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(T=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Co).join(`
`),T.length>0&&(T+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Co).join(`
`),_.length>0&&(_+=`
`)):(T=[Ap(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Co).join(`
`),_=[Ap(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qi?"#define TONE_MAPPING":"",e.toneMapping!==qi?Le.tonemapping_pars_fragment:"",e.toneMapping!==qi?Wy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Le.colorspace_pars_fragment,Gy("linearToOutputTexel",e.outputColorSpace),Xy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Co).join(`
`)),a=Ju(a),a=wp(a,e),a=Ep(a,e),l=Ju(l),l=wp(l,e),l=Ep(l,e),a=Tp(a),l=Tp(l),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,T=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,_=["#define varying in",e.glslVersion===Nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let b=x+T+a,P=x+_+l,R=Mp(s,s.VERTEX_SHADER,b),N=Mp(s,s.FRAGMENT_SHADER,P);s.attachShader(y,R),s.attachShader(y,N),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function D(q){if(i.debug.checkShaderErrors){let J=s.getProgramInfoLog(y)||"",nt=s.getShaderInfoLog(R)||"",st=s.getShaderInfoLog(N)||"",W=J.trim(),ut=nt.trim(),pt=st.trim(),ct=!0,Tt=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(ct=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,R,N);else{let dt=Sp(s,R,"vertex"),bt=Sp(s,N,"fragment");Me("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+q.name+`
Material Type: `+q.type+`

Program Info Log: `+W+`
`+dt+`
`+bt)}else W!==""?me("WebGLProgram: Program Info Log:",W):(ut===""||pt==="")&&(Tt=!1);Tt&&(q.diagnostics={runnable:ct,programLog:W,vertexShader:{log:ut,prefix:T},fragmentShader:{log:pt,prefix:_}})}s.deleteShader(R),s.deleteShader(N),v=new xa(s,y),C=Zy(s,y)}let v;this.getUniforms=function(){return v===void 0&&D(this),v};let C;this.getAttributes=function(){return C===void 0&&D(this),C};let Q=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Q===!1&&(Q=s.getProgramParameter(y,By)),Q},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ky++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=R,this.fragmentShader=N,this}var av=0,Ku=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new $u(t),e.set(t,n)),n}},$u=class{constructor(t){this.id=av++,this.code=t,this.usedTimes=0}};function ov(i){return i===er||i===To||i===Ao}function lv(i,t,e,n,s,r){let a=new ia,l=new Ku,h=new Set,u=[],f=new Map,p=n.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return h.add(v),v===0?"uv":`uv${v}`}function y(v,C,Q,q,J,nt){let st=q.fog,W=J.geometry,ut=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?q.environment:null,pt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,ct=t.get(v.envMap||ut,pt),Tt=g[v.type],dt=n.precision;v.precision!==null&&(dt=n.getMaxPrecision(v.precision),dt!==v.precision&&me("WebGLProgram.getParameters:",v.precision,"not supported, using",dt,"instead."));let bt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Et=bt!==void 0?bt.length:0,se=0;W.morphAttributes.position!==void 0&&(se=1),W.morphAttributes.normal!==void 0&&(se=2),W.morphAttributes.color!==void 0&&(se=3);let be,_t,Zt,ee;if(Tt){let Ft=Zi[Tt];be=Ft.vertexShader,_t=Ft.fragmentShader}else{be=v.vertexShader,_t=v.fragmentShader;let Ft=l.getVertexShaderStage(v),Fe=l.getFragmentShaderStage(v);l.update(v,Ft,Fe),Zt=Ft.id,ee=Fe.id}let Wt=i.getRenderTarget(),Lt=i.state.buffers.depth.getReversed(),ve=J.isInstancedMesh===!0,cn=J.isBatchedMesh===!0,jt=!!v.map,ge=!!v.matcap,Ne=!!ct,_e=Ne&&ct.isPMREMTexture===!0,kt=!!v.aoMap,xe=!!v.lightMap,on=!!v.bumpMap&&v.wireframe===!1,Ke=!!v.normalMap,qn=!!v.displacementMap,$e=!!v.emissiveMap,dn=!!v.metalnessMap,Cn=!!v.roughnessMap,zn=v.anisotropy>0,z=v.clearcoat>0,Hn=v.diffuseRoughness>0,re=v.dispersion>0,ye=v.retroreflectivity>0,Ut=v.iridescence>0,Ye=v.sheen>0,ae=v.transmission>0,de=zn&&!!v.anisotropyMap,L=z&&!!v.clearcoatMap,w=z&&!!v.clearcoatNormalMap,at=z&&!!v.clearcoatRoughnessMap,At=Hn&&!!v.diffuseRoughnessMap,vt=Ut&&!!v.iridescenceMap,Ot=Ut&&!!v.iridescenceThicknessMap,Xt=Ye&&!!v.sheenColorMap,mt=Ye&&!!v.sheenRoughnessMap,xt=!!v.specularMap,Ht=!!v.specularColorMap,k=!!v.specularIntensityMap,it=ae&&!!v.transmissionMap,j=ae&&!!v.thicknessMap,yt=!!v.gradientMap,Ct=!!v.alphaMap,Bt=v.alphaTest>0,ie=!!v.alphaHash,Ae=!!v.extensions,Pt=qi;v.toneMapped&&(Wt===null||Wt.isXRRenderTarget===!0)&&(Pt=i.toneMapping);let It=_e?ct.isCompressedCubeTexture?ct.image[0].mipmaps:ct.mipmaps:null,qt={shaderID:Tt,shaderType:v.type,shaderName:v.name,vertexShader:be,fragmentShader:_t,defines:v.defines,customVertexShaderID:Zt,customFragmentShaderID:ee,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:dt,batching:cn,batchingColor:cn&&J._colorsTexture!==null,instancing:ve,instancingColor:ve&&J.instanceColor!==null,instancingMorph:ve&&J.morphTexture!==null,outputColorSpace:Wt===null?i.outputColorSpace:Wt.isXRRenderTarget===!0?Wt.texture.colorSpace:Ue.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:jt,matcap:ge,envMap:Ne,envMapMode:Ne&&ct.mapping,envMapPMREM:_e,envMapMaxLod:_e?It.length-1:null,envMapSize:_e?It[0].width:null,aoMap:kt,lightMap:xe,bumpMap:on,normalMap:Ke,displacementMap:qn,emissiveMap:$e,normalMapObjectSpace:Ke&&v.normalMapType===Yf,normalMapTangentSpace:Ke&&v.normalMapType===Kc,packedNormalMap:Ke&&v.normalMapType===Kc&&ov(v.normalMap.format),metalnessMap:dn,roughnessMap:Cn,anisotropy:zn,anisotropyMap:de,clearcoat:z,clearcoatMap:L,clearcoatNormalMap:w,clearcoatRoughnessMap:at,diffuseRoughness:Hn,diffuseRoughnessMap:At,dispersion:re,retroreflection:ye,iridescence:Ut,iridescenceMap:vt,iridescenceThicknessMap:Ot,sheen:Ye,sheenColorMap:Xt,sheenRoughnessMap:mt,specularMap:xt,specularColorMap:Ht,specularIntensityMap:k,transmission:ae,transmissionMap:it,thicknessMap:j,gradientMap:yt,opaque:v.transparent===!1&&v.blending===fa&&v.alphaToCoverage===!1,alphaMap:Ct,alphaTest:Bt,alphaHash:ie,combine:v.combine,mapUv:jt&&d(v.map.channel),aoMapUv:kt&&d(v.aoMap.channel),lightMapUv:xe&&d(v.lightMap.channel),bumpMapUv:on&&d(v.bumpMap.channel),normalMapUv:Ke&&d(v.normalMap.channel),displacementMapUv:qn&&d(v.displacementMap.channel),emissiveMapUv:$e&&d(v.emissiveMap.channel),metalnessMapUv:dn&&d(v.metalnessMap.channel),roughnessMapUv:Cn&&d(v.roughnessMap.channel),anisotropyMapUv:de&&d(v.anisotropyMap.channel),clearcoatMapUv:L&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:At&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:vt&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:mt&&d(v.sheenRoughnessMap.channel),specularMapUv:xt&&d(v.specularMap.channel),specularColorMapUv:Ht&&d(v.specularColorMap.channel),specularIntensityMapUv:k&&d(v.specularIntensityMap.channel),transmissionMapUv:it&&d(v.transmissionMap.channel),thicknessMapUv:j&&d(v.thicknessMap.channel),alphaMapUv:Ct&&d(v.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Ke||zn),vertexNormals:!!W.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!W.attributes.uv&&(jt||Ct),fog:!!st,useFog:v.fog===!0,fogExp2:!!st&&st.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||W.attributes.normal===void 0&&Ke===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Lt,skinning:J.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:se,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:nt.filter(Ft=>Ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&Q.length>0,shadowMapType:i.shadowMap.type,toneMapping:Pt,decodeVideoTexture:jt&&v.map.isVideoTexture===!0&&Ue.getTransfer(v.map.colorSpace)===Ve,decodeVideoTextureEmissive:$e&&v.emissiveMap.isVideoTexture===!0&&Ue.getTransfer(v.emissiveMap.colorSpace)===Ve,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Xn,flipSided:v.side===Rn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ae&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&v.extensions.multiDraw===!0||cn)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return qt.vertexUv1s=h.has(1),qt.vertexUv2s=h.has(2),qt.vertexUv3s=h.has(3),h.clear(),qt}function T(v){let C=[];if(v.shaderID?C.push(v.shaderID):(C.push(v.customVertexShaderID),C.push(v.customFragmentShaderID)),v.defines!==void 0)for(let Q in v.defines)C.push(Q),C.push(v.defines[Q]);return v.isRawShaderMaterial===!1&&(_(C,v),x(C,v),C.push(i.outputColorSpace)),C.push(v.customProgramCacheKey),C.join()}function _(v,C){v.push(C.precision),v.push(C.outputColorSpace),v.push(C.envMapMode),v.push(C.envMapPMREM),v.push(C.envMapMaxLod),v.push(C.envMapSize),v.push(C.mapUv),v.push(C.alphaMapUv),v.push(C.lightMapUv),v.push(C.aoMapUv),v.push(C.bumpMapUv),v.push(C.normalMapUv),v.push(C.displacementMapUv),v.push(C.emissiveMapUv),v.push(C.metalnessMapUv),v.push(C.roughnessMapUv),v.push(C.anisotropyMapUv),v.push(C.clearcoatMapUv),v.push(C.clearcoatNormalMapUv),v.push(C.clearcoatRoughnessMapUv),v.push(C.diffuseRoughnessMapUv),v.push(C.iridescenceMapUv),v.push(C.iridescenceThicknessMapUv),v.push(C.sheenColorMapUv),v.push(C.sheenRoughnessMapUv),v.push(C.specularMapUv),v.push(C.specularColorMapUv),v.push(C.specularIntensityMapUv),v.push(C.transmissionMapUv),v.push(C.thicknessMapUv),v.push(C.combine),v.push(C.fogExp2),v.push(C.sizeAttenuation),v.push(C.morphTargetsCount),v.push(C.numSunLights),v.push(C.numDirLights),v.push(C.numPointLights),v.push(C.numSpotLights),v.push(C.numSpotLightMaps),v.push(C.numHemiLights),v.push(C.numRectAreaLights),v.push(C.numSunLightShadows),v.push(C.numDirLightShadows),v.push(C.numPointLightShadows),v.push(C.numSpotLightShadows),v.push(C.numSpotLightShadowsWithMaps),v.push(C.numLightProbes),v.push(C.numLightProbeGrids),v.push(C.shadowMapType),v.push(C.toneMapping),v.push(C.numClippingPlanes),v.push(C.numClipIntersection),v.push(C.depthPacking)}function x(v,C){a.disableAll(),C.instancing&&a.enable(0),C.instancingColor&&a.enable(1),C.instancingMorph&&a.enable(2),C.matcap&&a.enable(3),C.envMap&&a.enable(4),C.normalMapObjectSpace&&a.enable(5),C.normalMapTangentSpace&&a.enable(6),C.clearcoat&&a.enable(7),C.iridescence&&a.enable(8),C.alphaTest&&a.enable(9),C.vertexColors&&a.enable(10),C.vertexAlphas&&a.enable(11),C.vertexUv1s&&a.enable(12),C.vertexUv2s&&a.enable(13),C.vertexUv3s&&a.enable(14),C.vertexTangents&&a.enable(15),C.anisotropy&&a.enable(16),C.alphaHash&&a.enable(17),C.batching&&a.enable(18),C.dispersion&&a.enable(19),C.retroreflection&&a.enable(24),C.diffuseRoughness&&a.enable(25),C.batchingColor&&a.enable(20),C.gradientMap&&a.enable(21),C.packedNormalMap&&a.enable(22),C.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),C.fog&&a.enable(0),C.useFog&&a.enable(1),C.flatShading&&a.enable(2),C.logarithmicDepthBuffer&&a.enable(3),C.reversedDepthBuffer&&a.enable(4),C.skinning&&a.enable(5),C.morphTargets&&a.enable(6),C.morphNormals&&a.enable(7),C.morphColors&&a.enable(8),C.premultipliedAlpha&&a.enable(9),C.shadowMapEnabled&&a.enable(10),C.doubleSided&&a.enable(11),C.flipSided&&a.enable(12),C.useDepthPacking&&a.enable(13),C.dithering&&a.enable(14),C.transmission&&a.enable(15),C.sheen&&a.enable(16),C.opaque&&a.enable(17),C.pointsUvs&&a.enable(18),C.decodeVideoTexture&&a.enable(19),C.decodeVideoTextureEmissive&&a.enable(20),C.alphaToCoverage&&a.enable(21),C.numLightProbeGrids>0&&a.enable(22),C.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function b(v){let C=g[v.type],Q;if(C){let q=Zi[C];Q=lp.clone(q.uniforms)}else Q=v.uniforms;return Q}function P(v,C){let Q=f.get(C);return Q!==void 0?++Q.usedTimes:(Q=new rv(i,C,v,s),u.push(Q),f.set(C,Q)),Q}function R(v){if(--v.usedTimes===0){let C=u.indexOf(v);u[C]=u[u.length-1],u.pop(),f.delete(v.cacheKey),v.destroy()}}function N(v){l.remove(v)}function D(){l.dispose()}return{getParameters:y,getProgramCacheKey:T,getUniforms:b,acquireProgram:P,releaseProgram:R,releaseShaderCache:N,programs:u,dispose:D}}function cv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,h){i.get(a)[l]=h}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function hv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Rp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Cp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(g){let d=0;return g.isInstancedMesh&&(d+=2),g.isSkinnedMesh&&(d+=1),d}function l(g,d,y,T,_,x){let b=i[t];return b===void 0?(b={id:g.id,object:g,geometry:d,material:y,materialVariant:a(g),groupOrder:T,renderOrder:g.renderOrder,z:_,group:x},i[t]=b):(b.id=g.id,b.object=g,b.geometry=d,b.material=y,b.materialVariant=a(g),b.groupOrder=T,b.renderOrder=g.renderOrder,b.z=_,b.group=x),t++,b}function h(g,d,y,T,_,x,b){b.reversedDepth===!0&&(_=-_);let P=l(g,d,y,T,_,x);y.transmission>0?n.push(P):y.transparent===!0?s.push(P):e.push(P)}function u(g,d,y,T,_,x){let b=l(g,d,y,T,_,x);y.transmission>0?n.unshift(b):y.transparent===!0?s.unshift(b):e.unshift(b)}function f(g,d){e.length>1&&e.sort(g||hv),n.length>1&&n.sort(d||Rp),s.length>1&&s.sort(d||Rp)}function p(){for(let g=t,d=i.length;g<d;g++){let y=i[g];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:h,unshift:u,finish:p,sort:f}}function uv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Cp,i.set(n,[a])):s>=r.length?(a=new Cp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function dv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new Se};break;case"SpotLight":e={position:new G,direction:new G,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":e={color:new Se,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function fv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var pv=0;function mv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function gv(i){let t=new dv,e=fv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new G);let s=new G,r=new ke,a=new ke;function l(u){let f=0,p=0,g=0;for(let nt=0;nt<9;nt++)n.probe[nt].set(0,0,0);let d=0,y=0,T=0,_=0,x=0,b=0,P=0,R=0,N=0,D=0,v=0,C=0,Q=0,q=0;u.sort(mv);for(let nt=0,st=u.length;nt<st;nt++){let W=u[nt],ut=W.color,pt=W.intensity,ct=W.distance,Tt=null;if(W.shadow&&W.shadow.map&&(W.shadow.map.texture.format===er?Tt=W.shadow.map.texture:Tt=W.shadow.map.depthTexture||W.shadow.map.texture),W.isAmbientLight)f+=ut.r*pt,p+=ut.g*pt,g+=ut.b*pt;else if(W.isLightProbe){for(let dt=0;dt<9;dt++)n.probe[dt].addScaledVector(W.sh.coefficients[dt],pt);q++}else if(W.isSunLight){let dt=t.get(W);if(dt.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){let bt=W.shadow,Et=e.get(W);Et.shadowIntensity=bt.intensity,Et.shadowBias=bt.bias,Et.shadowNormalBias=bt.normalBias,Et.shadowRadius=bt.radius,Et.shadowMapSize.copy(bt.mapSize).multiply(bt.getFrameExtents()),n.sunShadow[y]=Et,n.sunShadowMap[y]=Tt;let se=bt.getViewportCount();for(let be=0;be<se;be++)n.sunShadowMatrix[T+be]=bt.getMatrix(be),n.sunShadowCascade[T+be]=bt._cascadeData[be];T+=se,y++}n.sun[d]=dt,d++}else if(W.isDirectionalLight){let dt=t.get(W);if(dt.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){let bt=W.shadow,Et=e.get(W);Et.shadowIntensity=bt.intensity,Et.shadowBias=bt.bias,Et.shadowNormalBias=bt.normalBias,Et.shadowRadius=bt.radius,Et.shadowMapSize=bt.mapSize,n.directionalShadow[_]=Et,n.directionalShadowMap[_]=Tt,n.directionalShadowMatrix[_]=W.shadow.matrix,N++}n.directional[_]=dt,_++}else if(W.isSpotLight){let dt=t.get(W);dt.position.setFromMatrixPosition(W.matrixWorld),dt.color.copy(ut).multiplyScalar(pt),dt.distance=ct,dt.coneCos=Math.cos(W.angle),dt.penumbraCos=Math.cos(W.angle*(1-W.penumbra)),dt.decay=W.decay,n.spot[b]=dt;let bt=W.shadow;if(W.map&&(n.spotLightMap[C]=W.map,C++,bt.updateMatrices(W),W.castShadow&&Q++),n.spotLightMatrix[b]=bt.matrix,W.castShadow){let Et=e.get(W);Et.shadowIntensity=bt.intensity,Et.shadowBias=bt.bias,Et.shadowNormalBias=bt.normalBias,Et.shadowRadius=bt.radius,Et.shadowMapSize=bt.mapSize,n.spotShadow[b]=Et,n.spotShadowMap[b]=Tt,v++}b++}else if(W.isRectAreaLight){let dt=t.get(W);dt.color.copy(ut).multiplyScalar(pt),dt.halfWidth.set(W.width*.5,0,0),dt.halfHeight.set(0,W.height*.5,0),n.rectArea[P]=dt,P++}else if(W.isPointLight){let dt=t.get(W);if(dt.color.copy(W.color).multiplyScalar(W.intensity),dt.distance=W.distance,dt.decay=W.decay,W.castShadow){let bt=W.shadow,Et=e.get(W);Et.shadowIntensity=bt.intensity,Et.shadowBias=bt.bias,Et.shadowNormalBias=bt.normalBias,Et.shadowRadius=bt.radius,Et.shadowMapSize=bt.mapSize,Et.shadowCameraNear=bt.camera.near,Et.shadowCameraFar=bt.camera.far,n.pointShadow[x]=Et,n.pointShadowMap[x]=Tt,n.pointShadowMatrix[x]=W.shadow.matrix,D++}n.point[x]=dt,x++}else if(W.isHemisphereLight){let dt=t.get(W);dt.skyColor.copy(W.color).multiplyScalar(pt),dt.groundColor.copy(W.groundColor).multiplyScalar(pt),n.hemi[R]=dt,R++}}P>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Kt.LTC_FLOAT_1,n.rectAreaLTC2=Kt.LTC_FLOAT_2):(n.rectAreaLTC1=Kt.LTC_HALF_1,n.rectAreaLTC2=Kt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=p,n.ambient[2]=g;let J=n.hash;(J.sunLength!==d||J.directionalLength!==_||J.pointLength!==x||J.spotLength!==b||J.rectAreaLength!==P||J.hemiLength!==R||J.numSunShadows!==y||J.numDirectionalShadows!==N||J.numPointShadows!==D||J.numSpotShadows!==v||J.numSpotMaps!==C||J.numLightProbes!==q)&&(n.sun.length=d,n.directional.length=_,n.spot.length=b,n.rectArea.length=P,n.point.length=x,n.hemi.length=R,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=N,n.directionalShadowMap.length=N,n.directionalShadowMatrix.length=N,n.pointShadow.length=D,n.pointShadowMap.length=D,n.pointShadowMatrix.length=D,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+C-Q,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=Q,n.numLightProbes=q,J.sunLength=d,J.directionalLength=_,J.pointLength=x,J.spotLength=b,J.rectAreaLength=P,J.hemiLength=R,J.numSunShadows=y,J.numDirectionalShadows=N,J.numPointShadows=D,J.numSpotShadows=v,J.numSpotMaps=C,J.numLightProbes=q,n.version=pv++)}function h(u,f){let p=0,g=0,d=0,y=0,T=0,_=0,x=f.matrixWorldInverse;for(let b=0,P=u.length;b<P;b++){let R=u[b];if(R.isSunLight){let N=n.sun[p];N.direction.setFromMatrixPosition(R.matrixWorld),N.direction.transformDirection(x),p++}else if(R.isDirectionalLight){let N=n.directional[g];N.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),N.direction.sub(s),N.direction.transformDirection(x),g++}else if(R.isSpotLight){let N=n.spot[y];N.position.setFromMatrixPosition(R.matrixWorld),N.position.applyMatrix4(x),N.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),N.direction.sub(s),N.direction.transformDirection(x),y++}else if(R.isRectAreaLight){let N=n.rectArea[T];N.position.setFromMatrixPosition(R.matrixWorld),N.position.applyMatrix4(x),a.identity(),r.copy(R.matrixWorld),r.premultiply(x),a.extractRotation(r),N.halfWidth.set(R.width*.5,0,0),N.halfHeight.set(0,R.height*.5,0),N.halfWidth.applyMatrix4(a),N.halfHeight.applyMatrix4(a),T++}else if(R.isPointLight){let N=n.point[d];N.position.setFromMatrixPosition(R.matrixWorld),N.position.applyMatrix4(x),d++}else if(R.isHemisphereLight){let N=n.hemi[_];N.direction.setFromMatrixPosition(R.matrixWorld),N.direction.transformDirection(x),_++}}}return{setup:l,setupView:h,state:n}}function Pp(i){let t=new gv(i),e=[],n=[],s=[];function r(p){f.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function l(p){n.push(p)}function h(){t.setup(e),s.sort((p,g)=>p.priority-g.priority||p.id-g.id)}function u(p){t.setupView(e,p)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:h,setupLightsView:u,pushLight:a,pushShadow:l}}function xv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new Pp(i),t.set(s,[l])):r>=a.length?(l=new Pp(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var _v=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yv=`uniform sampler2D shadow_pass;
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
}`,vv=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Mv=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Ip=new ke,Ro=new G,Xu=new G;function bv(i,t,e){let n=new Zs,s=new te,r=new te,a=new an,l=new Zl,h=new Jl,u={},f=e.maxTextureSize,p={[tr]:Rn,[Rn]:tr,[Xn]:Xn},g=new Mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:_v,fragmentShader:yv}),d=g.clone();d.defines.HORIZONTAL_PASS=1;let y=new bn;y.setAttribute("position",new Ii(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new le(y,g),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xr;let x=this.type;this.render=function(D,v,C){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||D.length===0)return;this.type===cc&&(me("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xr);let Q=i.getRenderTarget(),q=i.getActiveCubeFace(),J=i.getActiveMipmapLevel(),nt=i.state;nt.setBlending(_r),nt.buffers.depth.getReversed()===!0?nt.buffers.color.setClear(0,0,0,0):nt.buffers.color.setClear(1,1,1,1),nt.buffers.depth.setTest(!0),nt.setScissorTest(!1);let st=x!==this.type;st&&v.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(ut=>ut.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,ut=D.length;W<ut;W++){let pt=D[W],ct=pt.shadow;if(ct===void 0){me("WebGLShadowMap:",pt,"has no shadow.");continue}if(ct.autoUpdate===!1&&ct.needsUpdate===!1)continue;s.copy(ct.mapSize);let Tt=ct.getFrameExtents();s.multiply(Tt),r.copy(ct.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/Tt.x),s.x=r.x*Tt.x,ct.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/Tt.y),s.y=r.y*Tt.y,ct.mapSize.y=r.y));let dt=i.state.buffers.depth.getReversed();if(ct.camera._reversedDepth=dt,ct.map===null||st===!0){if(ct.map!==null&&(ct.map.depthTexture!==null&&(ct.map.depthTexture.dispose(),ct.map.depthTexture=null),ct.map.dispose()),this.type===da){if(pt.isPointLight){me("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}ct.map=new oi(s.x,s.y,{format:er,type:Ui,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),ct.map.texture.name=pt.name+".shadowMap",ct.map.depthTexture=new ds(s.x,s.y,bi),ct.map.depthTexture.name=pt.name+".shadowMapDepth",ct.map.depthTexture.format=ls,ct.map.depthTexture.compareFunction=null,ct.map.depthTexture.minFilter=_n,ct.map.depthTexture.magFilter=_n}else pt.isPointLight?(ct.map=new Po(s.x),ct.map.depthTexture=new co(s.x,Di)):(ct.map=new oi(s.x,s.y),ct.map.depthTexture=new ds(s.x,s.y,Di)),ct.map.depthTexture.name=pt.name+".shadowMap",ct.map.depthTexture.format=ls,this.type===xr?(ct.map.depthTexture.compareFunction=dt?Iu:Pu,ct.map.depthTexture.minFilter=Vn,ct.map.depthTexture.magFilter=Vn):(ct.map.depthTexture.compareFunction=null,ct.map.depthTexture.minFilter=_n,ct.map.depthTexture.magFilter=_n);ct.camera.updateProjectionMatrix()}ct.map.isWebGLCubeRenderTarget!==!0&&(ct.map.width!==s.x||ct.map.height!==s.y)&&ct.map.setSize(s.x,s.y);let bt=ct.map.isWebGLCubeRenderTarget?6:ct.getViewportCount();pt.isPointLight!==!0&&ct.updateMatrices(pt,C);let Et=ct.camera.layers.mask&4294967294?ct.camera.layers:C.layers;for(let se=0;se<bt;se++){let be=ct.getCamera(se);if(pt.isPointLight){let _t=ct.camera,Zt=ct.matrix,ee=pt.distance||_t.far;ee!==_t.far&&(_t.far=ee,_t.updateProjectionMatrix()),Ro.setFromMatrixPosition(pt.matrixWorld),_t.position.copy(Ro),Xu.copy(_t.position),Xu.add(vv[se]),_t.up.copy(Mv[se]),_t.lookAt(Xu),_t.updateMatrixWorld(),Zt.makeTranslation(-Ro.x,-Ro.y,-Ro.z),Ip.multiplyMatrices(_t.projectionMatrix,_t.matrixWorldInverse),ct._frustum.setFromProjectionMatrix(Ip,_t.coordinateSystem,_t.reversedDepth)}if(ct.map.isWebGLCubeRenderTarget)i.setRenderTarget(ct.map,se),i.clear();else{se===0&&(i.setRenderTarget(ct.map),i.clear());let _t=ct.getViewport(se);a.set(r.x*_t.x,r.y*_t.y,r.x*_t.z,r.y*_t.w),nt.viewport(a)}n=ct.getFrustum(se),R(v,C,be,pt,Et,this.type)}ct.isPointLightShadow!==!0&&this.type===da&&b(ct,C),ct.needsUpdate=!1}x=this.type,_.needsUpdate=!1,i.setRenderTarget(Q,q,J)};function b(D,v){let C=t.update(T);g.defines.VSM_SAMPLES!==D.blurSamples&&(g.defines.VSM_SAMPLES=D.blurSamples,d.defines.VSM_SAMPLES=D.blurSamples,g.needsUpdate=!0,d.needsUpdate=!0),D.mapPass===null?D.mapPass=new oi(s.x,s.y,{format:er,type:Ui}):(D.mapPass.width!==D.map.width||D.mapPass.height!==D.map.height)&&D.mapPass.setSize(D.map.width,D.map.height),g.uniforms.shadow_pass.value=D.map.depthTexture,g.uniforms.resolution.value.set(D.map.width,D.map.height),g.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(v,null,C,g,T,null),d.uniforms.shadow_pass.value=D.mapPass.texture,d.uniforms.resolution.value.set(D.map.width,D.map.height),d.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(v,null,C,d,T,null)}function P(D,v,C,Q){let q=null,J=C.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(J!==void 0)q=J;else if(q=C.isPointLight===!0?h:l,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let nt=q.uuid,st=v.uuid,W=u[nt];W===void 0&&(W={},u[nt]=W);let ut=W[st];ut===void 0&&(ut=q.clone(),W[st]=ut,v.addEventListener("dispose",N)),q=ut}if(q.visible=v.visible,q.wireframe=v.wireframe,Q===da?q.side=v.shadowSide!==null?v.shadowSide:v.side:q.side=v.shadowSide!==null?v.shadowSide:p[v.side],q.alphaMap=v.alphaMap,q.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,q.map=v.map,q.clipShadows=v.clipShadows,q.clippingPlanes=v.clippingPlanes,q.clipIntersection=v.clipIntersection,q.displacementMap=v.displacementMap,q.displacementScale=v.displacementScale,q.displacementBias=v.displacementBias,q.wireframeLinewidth=v.wireframeLinewidth,q.linewidth=v.linewidth,C.isPointLight===!0&&q.isMeshDistanceMaterial===!0){let nt=i.properties.get(q);nt.light=C}return q}function R(D,v,C,Q,q,J){if(D.visible===!1)return;if(D.layers.test(q)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&J===da)&&(!D.frustumCulled||D.intersectsFrustum(n))){D.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,D.matrixWorld);let W=t.update(D),ut=D.material;if(Array.isArray(ut)){let pt=W.groups;for(let ct=0,Tt=pt.length;ct<Tt;ct++){let dt=pt[ct],bt=ut[dt.materialIndex];if(bt&&bt.visible){let Et=P(D,bt,Q,J);D.onBeforeShadow(i,D,v,C,W,Et,dt),i.renderBufferDirect(C,null,W,Et,D,dt),D.onAfterShadow(i,D,v,C,W,Et,dt)}}}else if(ut.visible){let pt=P(D,ut,Q,J);D.onBeforeShadow(i,D,v,C,W,pt,null),i.renderBufferDirect(C,null,W,pt,D,null),D.onAfterShadow(i,D,v,C,W,pt,null)}}let st=D.children;for(let W=0,ut=st.length;W<ut;W++)R(st[W],v,C,Q,q,J)}function N(D){D.target.removeEventListener("dispose",N);for(let C in u){let Q=u[C],q=D.target.uuid;q in Q&&(Q[q].dispose(),delete Q[q])}}}function Sv(i,t){function e(){let k=!1,it=new an,j=null,yt=new an(0,0,0,0);return{setMask:function(Ct){j!==Ct&&!k&&(i.colorMask(Ct,Ct,Ct,Ct),j=Ct)},setLocked:function(Ct){k=Ct},setClear:function(Ct,Bt,ie,Ae,Pt){Pt===!0&&(Ct*=Ae,Bt*=Ae,ie*=Ae),it.set(Ct,Bt,ie,Ae),yt.equals(it)===!1&&(i.clearColor(Ct,Bt,ie,Ae),yt.copy(it))},reset:function(){k=!1,j=null,yt.set(-1,0,0,0)}}}function n(){let k=!1,it=!1,j=null,yt=null,Ct=null;return{setReversed:function(Bt){if(it!==Bt){let ie=t.get("EXT_clip_control");Bt?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),it=Bt;let Ae=Ct;Ct=null,this.setClear(Ae)}},getReversed:function(){return it},setTest:function(Bt){Bt?Lt(i.DEPTH_TEST):ve(i.DEPTH_TEST)},setMask:function(Bt){j!==Bt&&!k&&(i.depthMask(Bt),j=Bt)},setFunc:function(Bt){if(it&&(Bt=sp[Bt]),yt!==Bt){switch(Bt){case wl:i.depthFunc(i.NEVER);break;case El:i.depthFunc(i.ALWAYS);break;case Tl:i.depthFunc(i.LESS);break;case jr:i.depthFunc(i.LEQUAL);break;case Al:i.depthFunc(i.EQUAL);break;case Rl:i.depthFunc(i.GEQUAL);break;case Cl:i.depthFunc(i.GREATER);break;case Pl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=Bt}},setLocked:function(Bt){k=Bt},setClear:function(Bt){Ct!==Bt&&(Ct=Bt,it&&(Bt=1-Bt),i.clearDepth(Bt))},reset:function(){k=!1,j=null,yt=null,Ct=null,it=!1}}}function s(){let k=!1,it=null,j=null,yt=null,Ct=null,Bt=null,ie=null,Ae=null,Pt=null;return{setTest:function(It){k||(It?Lt(i.STENCIL_TEST):ve(i.STENCIL_TEST))},setMask:function(It){it!==It&&!k&&(i.stencilMask(It),it=It)},setFunc:function(It,qt,Ft){(j!==It||yt!==qt||Ct!==Ft)&&(i.stencilFunc(It,qt,Ft),j=It,yt=qt,Ct=Ft)},setOp:function(It,qt,Ft){(Bt!==It||ie!==qt||Ae!==Ft)&&(i.stencilOp(It,qt,Ft),Bt=It,ie=qt,Ae=Ft)},setLocked:function(It){k=It},setClear:function(It){Pt!==It&&(i.clearStencil(It),Pt=It)},reset:function(){k=!1,it=null,j=null,yt=null,Ct=null,Bt=null,ie=null,Ae=null,Pt=null}}}let r=new e,a=new n,l=new s,h={},u=new WeakMap,f={},p={},g={},d=new WeakMap,y=[],T=null,_=!1,x=null,b=null,P=null,R=null,N=null,D=null,v=null,C=new Se(0,0,0),Q=0,q=!1,J=null,nt=null,st=null,W=null,ut=null,pt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ct=!1,Tt=0,dt=i.getParameter(i.VERSION);dt.indexOf("WebGL")!==-1?(Tt=parseFloat(/^WebGL (\d)/.exec(dt)[1]),ct=Tt>=1):dt.indexOf("OpenGL ES")!==-1&&(Tt=parseFloat(/^OpenGL ES (\d)/.exec(dt)[1]),ct=Tt>=2);let bt=null,Et={},se=i.getParameter(i.SCISSOR_BOX),be=i.getParameter(i.VIEWPORT),_t=new an().fromArray(se),Zt=new an().fromArray(be);function ee(k,it,j,yt){let Ct=new Uint8Array(4),Bt=i.createTexture();i.bindTexture(k,Bt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ie=0;ie<j;ie++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,Ct):i.texImage2D(it+ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ct);return Bt}let Wt={};Wt[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),Wt[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Wt[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Wt[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Lt(i.DEPTH_TEST),a.setFunc(jr),on(!1),Ke(hu),Lt(i.CULL_FACE),kt(_r);function Lt(k){f[k]!==!0&&(i.enable(k),f[k]=!0)}function ve(k){f[k]!==!1&&(i.disable(k),f[k]=!1)}function cn(k,it){return g[k]!==it?(i.bindFramebuffer(k,it),g[k]=it,k===i.DRAW_FRAMEBUFFER&&(g[i.FRAMEBUFFER]=it),k===i.FRAMEBUFFER&&(g[i.DRAW_FRAMEBUFFER]=it),!0):!1}function jt(k,it){let j=y,yt=!1;if(k){j=d.get(it),j===void 0&&(j=[],d.set(it,j));let Ct=k.textures;if(j.length!==Ct.length||j[0]!==i.COLOR_ATTACHMENT0){for(let Bt=0,ie=Ct.length;Bt<ie;Bt++)j[Bt]=i.COLOR_ATTACHMENT0+Bt;j.length=Ct.length,yt=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,yt=!0);yt&&i.drawBuffers(j)}function ge(k){return T!==k?(i.useProgram(k),T=k,!0):!1}let Ne={[yr]:i.FUNC_ADD,[Tf]:i.FUNC_SUBTRACT,[Af]:i.FUNC_REVERSE_SUBTRACT};Ne[Rf]=i.MIN,Ne[Cf]=i.MAX;let _e={[Pf]:i.ZERO,[If]:i.ONE,[Lf]:i.SRC_COLOR,[pu]:i.SRC_ALPHA,[Bf]:i.SRC_ALPHA_SATURATE,[Of]:i.DST_COLOR,[Df]:i.DST_ALPHA,[Nf]:i.ONE_MINUS_SRC_COLOR,[mu]:i.ONE_MINUS_SRC_ALPHA,[Ff]:i.ONE_MINUS_DST_COLOR,[Uf]:i.ONE_MINUS_DST_ALPHA,[kf]:i.CONSTANT_COLOR,[zf]:i.ONE_MINUS_CONSTANT_COLOR,[Hf]:i.CONSTANT_ALPHA,[Gf]:i.ONE_MINUS_CONSTANT_ALPHA};function kt(k,it,j,yt,Ct,Bt,ie,Ae,Pt,It){if(k===_r){_===!0&&(ve(i.BLEND),_=!1);return}if(_===!1&&(Lt(i.BLEND),_=!0),k!==Ef){if(k!==x||It!==q){if((b!==yr||N!==yr)&&(i.blendEquation(i.FUNC_ADD),b=yr,N=yr),It)switch(k){case fa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case uu:i.blendFunc(i.ONE,i.ONE);break;case du:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Me("WebGLState: Invalid blending: ",k);break}else switch(k){case fa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case uu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case du:Me("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fu:Me("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Me("WebGLState: Invalid blending: ",k);break}P=null,R=null,D=null,v=null,C.set(0,0,0),Q=0,x=k,q=It}return}Ct=Ct||it,Bt=Bt||j,ie=ie||yt,(it!==b||Ct!==N)&&(i.blendEquationSeparate(Ne[it],Ne[Ct]),b=it,N=Ct),(j!==P||yt!==R||Bt!==D||ie!==v)&&(i.blendFuncSeparate(_e[j],_e[yt],_e[Bt],_e[ie]),P=j,R=yt,D=Bt,v=ie),(Ae.equals(C)===!1||Pt!==Q)&&(i.blendColor(Ae.r,Ae.g,Ae.b,Pt),C.copy(Ae),Q=Pt),x=k,q=!1}function xe(k,it){k.side===Xn?ve(i.CULL_FACE):Lt(i.CULL_FACE);let j=k.side===Rn;it&&(j=!j),on(j),k.blending===fa&&k.transparent===!1?kt(_r):kt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let yt=k.stencilWrite;l.setTest(yt),yt&&(l.setMask(k.stencilWriteMask),l.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),l.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),$e(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Lt(i.SAMPLE_ALPHA_TO_COVERAGE):ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function on(k){J!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),J=k)}function Ke(k){k!==Sf?(Lt(i.CULL_FACE),k!==nt&&(k===hu?i.cullFace(i.BACK):k===wf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ve(i.CULL_FACE),nt=k}function qn(k){k!==st&&(ct&&i.lineWidth(k),st=k)}function $e(k,it,j){k?(Lt(i.POLYGON_OFFSET_FILL),(W!==it||ut!==j)&&(W=it,ut=j,a.getReversed()&&(it=-it,j=-j),i.polygonOffset(it,j))):ve(i.POLYGON_OFFSET_FILL)}function dn(k){k?Lt(i.SCISSOR_TEST):ve(i.SCISSOR_TEST)}function Cn(k){k===void 0&&(k=i.TEXTURE0+pt-1),bt!==k&&(i.activeTexture(k),bt=k)}function zn(k,it,j){j===void 0&&(bt===null?j=i.TEXTURE0+pt-1:j=bt);let yt=Et[j];yt===void 0&&(yt={type:void 0,texture:void 0},Et[j]=yt),(yt.type!==k||yt.texture!==it)&&(bt!==j&&(i.activeTexture(j),bt=j),i.bindTexture(k,it||Wt[k]),yt.type=k,yt.texture=it)}function z(){let k=Et[bt];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Hn(){try{i.compressedTexImage2D(...arguments)}catch(k){Me("WebGLState:",k)}}function re(){try{i.compressedTexImage3D(...arguments)}catch(k){Me("WebGLState:",k)}}function ye(){try{i.texSubImage2D(...arguments)}catch(k){Me("WebGLState:",k)}}function Ut(){try{i.texSubImage3D(...arguments)}catch(k){Me("WebGLState:",k)}}function Ye(){try{i.compressedTexSubImage2D(...arguments)}catch(k){Me("WebGLState:",k)}}function ae(){try{i.compressedTexSubImage3D(...arguments)}catch(k){Me("WebGLState:",k)}}function de(){try{i.texStorage2D(...arguments)}catch(k){Me("WebGLState:",k)}}function L(){try{i.texStorage3D(...arguments)}catch(k){Me("WebGLState:",k)}}function w(){try{i.texImage2D(...arguments)}catch(k){Me("WebGLState:",k)}}function at(){try{i.texImage3D(...arguments)}catch(k){Me("WebGLState:",k)}}function At(k){return p[k]!==void 0?p[k]:i.getParameter(k)}function vt(k,it){p[k]!==it&&(i.pixelStorei(k,it),p[k]=it)}function Ot(k){_t.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),_t.copy(k))}function Xt(k){Zt.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Zt.copy(k))}function mt(k,it){let j=u.get(it);j===void 0&&(j=new WeakMap,u.set(it,j));let yt=j.get(k);yt===void 0&&(yt=i.getUniformBlockIndex(it,k.name),i.uniformBlockBinding(it,yt,yt),j.set(k,yt))}function xt(k,it,j){let Ct=u.get(it).get(k);h[Ct]!==j&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ct,j),h[Ct]=j)}function Ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},p={},bt=null,Et={},g={},h={},d=new WeakMap,y=[],T=null,_=!1,x=null,b=null,P=null,R=null,N=null,D=null,v=null,C=new Se(0,0,0),Q=0,q=!1,J=null,nt=null,st=null,W=null,ut=null,_t.set(0,0,i.canvas.width,i.canvas.height),Zt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:Lt,disable:ve,bindFramebuffer:cn,drawBuffers:jt,useProgram:ge,setBlending:kt,setMaterial:xe,setFlipSided:on,setCullFace:Ke,setLineWidth:qn,setPolygonOffset:$e,setScissorTest:dn,activeTexture:Cn,bindTexture:zn,unbindTexture:z,compressedTexImage2D:Hn,compressedTexImage3D:re,texImage2D:w,texImage3D:at,pixelStorei:vt,getParameter:At,updateUBOMapping:mt,uniformBlockBinding:xt,texStorage2D:de,texStorage3D:L,texSubImage2D:ye,texSubImage3D:Ut,compressedTexSubImage2D:Ye,compressedTexSubImage3D:ae,scissor:Ot,viewport:Xt,reset:Ht}}function wv(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new te,f=new WeakMap,p=new Set,g,d=new WeakMap,y=new Set,T=new FinalizationRegistry(L=>y.delete(L)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,w){return _?new OffscreenCanvas(L,w):eo("canvas")}function b(L,w,at){let At=1,vt=de(L);if((vt.width>at||vt.height>at)&&(At=at/Math.max(vt.width,vt.height)),At<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Ot=Math.floor(At*vt.width),Xt=Math.floor(At*vt.height);g===void 0&&(g=x(Ot,Xt));let mt=w?x(Ot,Xt):g;return mt.width=Ot,mt.height=Xt,mt.getContext("2d").drawImage(L,0,0,Ot,Xt),me("WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+Ot+"x"+Xt+")."),mt}else return"data"in L&&me("WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),L;return L}function P(L){return L.generateMipmaps}function R(L){i.generateMipmap(L)}function N(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function D(L,w,at,At,vt,Ot=!1){if(L!==null){if(i[L]!==void 0)return i[L];me("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Xt;At&&(Xt=t.get("EXT_texture_norm16"),Xt||me("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let mt=w;if(w===i.RED&&(at===i.FLOAT&&(mt=i.R32F),at===i.HALF_FLOAT&&(mt=i.R16F),at===i.UNSIGNED_BYTE&&(mt=i.R8),at===i.UNSIGNED_SHORT&&Xt&&(mt=Xt.R16_EXT),at===i.SHORT&&Xt&&(mt=Xt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(at===i.UNSIGNED_BYTE&&(mt=i.R8UI),at===i.UNSIGNED_SHORT&&(mt=i.R16UI),at===i.UNSIGNED_INT&&(mt=i.R32UI),at===i.BYTE&&(mt=i.R8I),at===i.SHORT&&(mt=i.R16I),at===i.INT&&(mt=i.R32I)),w===i.RG&&(at===i.FLOAT&&(mt=i.RG32F),at===i.HALF_FLOAT&&(mt=i.RG16F),at===i.UNSIGNED_BYTE&&(mt=i.RG8),at===i.UNSIGNED_SHORT&&Xt&&(mt=Xt.RG16_EXT),at===i.SHORT&&Xt&&(mt=Xt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(at===i.UNSIGNED_BYTE&&(mt=i.RG8UI),at===i.UNSIGNED_SHORT&&(mt=i.RG16UI),at===i.UNSIGNED_INT&&(mt=i.RG32UI),at===i.BYTE&&(mt=i.RG8I),at===i.SHORT&&(mt=i.RG16I),at===i.INT&&(mt=i.RG32I)),w===i.RGB_INTEGER&&(at===i.UNSIGNED_BYTE&&(mt=i.RGB8UI),at===i.UNSIGNED_SHORT&&(mt=i.RGB16UI),at===i.UNSIGNED_INT&&(mt=i.RGB32UI),at===i.BYTE&&(mt=i.RGB8I),at===i.SHORT&&(mt=i.RGB16I),at===i.INT&&(mt=i.RGB32I)),w===i.RGBA_INTEGER&&(at===i.UNSIGNED_BYTE&&(mt=i.RGBA8UI),at===i.UNSIGNED_SHORT&&(mt=i.RGBA16UI),at===i.UNSIGNED_INT&&(mt=i.RGBA32UI),at===i.BYTE&&(mt=i.RGBA8I),at===i.SHORT&&(mt=i.RGBA16I),at===i.INT&&(mt=i.RGBA32I)),w===i.RGB&&(at===i.UNSIGNED_SHORT&&Xt&&(mt=Xt.RGB16_EXT),at===i.SHORT&&Xt&&(mt=Xt.RGB16_SNORM_EXT),at===i.UNSIGNED_INT_5_9_9_9_REV&&(mt=i.RGB9_E5),at===i.UNSIGNED_INT_10F_11F_11F_REV&&(mt=i.R11F_G11F_B10F)),w===i.RGBA){let xt=Ot?to:Ue.getTransfer(vt);at===i.FLOAT&&(mt=i.RGBA32F),at===i.HALF_FLOAT&&(mt=i.RGBA16F),at===i.UNSIGNED_BYTE&&(mt=xt===Ve?i.SRGB8_ALPHA8:i.RGBA8),at===i.UNSIGNED_SHORT&&Xt&&(mt=Xt.RGBA16_EXT),at===i.SHORT&&Xt&&(mt=Xt.RGBA16_SNORM_EXT),at===i.UNSIGNED_SHORT_4_4_4_4&&(mt=i.RGBA4),at===i.UNSIGNED_SHORT_5_5_5_1&&(mt=i.RGB5_A1)}return(mt===i.R16F||mt===i.R32F||mt===i.RG16F||mt===i.RG32F||mt===i.RGBA16F||mt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),mt}function v(L,w){let at;return L?w===null||w===Di||w===Mr?at=i.DEPTH24_STENCIL8:w===bi?at=i.DEPTH32F_STENCIL8:w===ma&&(at=i.DEPTH24_STENCIL8,me("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Di||w===Mr?at=i.DEPTH_COMPONENT24:w===bi?at=i.DEPTH_COMPONENT32F:w===ma&&(at=i.DEPTH_COMPONENT16),at}function C(L,w){return P(L)===!0||L.isFramebufferTexture&&L.minFilter!==_n&&L.minFilter!==Vn?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function Q(L){let w=new WeakRef(L);n.get(L).__ref=w,y.add(w),T.register(L,w,w)}function q(L){let w=n.get(L).__ref;w!==void 0&&(y.delete(w),T.unregister(w))}function J(L){st(L.target)}function nt(L){W(L.target)}function st(L){L.removeEventListener("dispose",J),q(L),pt(L),L.isVideoTexture&&f.delete(L),L.isHTMLTexture&&p.delete(L)}function W(L){L.removeEventListener("dispose",nt),q(L),Tt(L)}function ut(){for(let L of y){let w=L.deref();w!==void 0&&(w.isRenderTarget===!0?W(w):st(w))}y.clear(),p.clear()}function pt(L){let w=n.get(L);if(w.__webglInit===void 0)return;let at=L.source,At=d.get(at);if(At){let vt=At[w.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&ct(L),Object.keys(At).length===0&&d.delete(at)}n.remove(L)}function ct(L){let w=n.get(L);i.deleteTexture(w.__webglTexture);let at=L.source,At=d.get(at);delete At[w.__cacheKey],a.memory.textures--}function Tt(L){let w=n.get(L);w.__depthDisposeCallback&&w.__depthDisposeCallback();let at=L.depthTexture;if(at&&at.renderTarget===L&&st(at),L.isWebGLCubeRenderTarget)for(let vt=0;vt<6;vt++){if(Array.isArray(w.__webglFramebuffer[vt]))for(let Ot=0;Ot<w.__webglFramebuffer[vt].length;Ot++)i.deleteFramebuffer(w.__webglFramebuffer[vt][Ot]);else i.deleteFramebuffer(w.__webglFramebuffer[vt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[vt])}else{if(Array.isArray(w.__webglFramebuffer))for(let vt=0;vt<w.__webglFramebuffer.length;vt++)i.deleteFramebuffer(w.__webglFramebuffer[vt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let vt=0;vt<w.__webglColorRenderbuffer.length;vt++)w.__webglColorRenderbuffer[vt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[vt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let At=L.textures;for(let vt=0,Ot=At.length;vt<Ot;vt++){let Xt=n.get(At[vt]);Xt.__webglTexture&&(i.deleteTexture(Xt.__webglTexture),a.memory.textures--),n.remove(At[vt])}n.remove(L)}let dt=0;function bt(){dt=0}function Et(){return dt}function se(L){dt=L}function be(){let L=dt;return L>=s.maxTextures&&me("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),dt+=1,L}function _t(L){let w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.mipmapsAutoUpdate),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function Zt(L,w){let at=n.get(L);if(L.isVideoTexture&&Ye(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&at.__version!==L.version){let At=L.image;if(At===null)me("WebGLRenderer: Texture marked for update but no image data found.");else if(At.complete===!1)me("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(at,L,w);return}}else L.isExternalTexture&&(at.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,at.__webglTexture,i.TEXTURE0+w)}function ee(L,w){let at=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&at.__version!==L.version){xe(at,L,w);return}else L.isExternalTexture&&(at.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,at.__webglTexture,i.TEXTURE0+w)}function Wt(L,w){let at=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&at.__version!==L.version){xe(at,L,w);return}e.bindTexture(i.TEXTURE_3D,at.__webglTexture,i.TEXTURE0+w)}function Lt(L,w){let at=n.get(L);if(L.version>0&&at.__version!==L.version){on(at,L,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture,i.TEXTURE0+w)}let ve={[Il]:i.REPEAT,[Vi]:i.CLAMP_TO_EDGE,[Ll]:i.MIRRORED_REPEAT},cn={[_n]:i.NEAREST,[Xf]:i.NEAREST_MIPMAP_NEAREST,[Mo]:i.NEAREST_MIPMAP_LINEAR,[Vn]:i.LINEAR,[dc]:i.LINEAR_MIPMAP_NEAREST,[ms]:i.LINEAR_MIPMAP_LINEAR},jt={[Jf]:i.NEVER,[Lu]:i.ALWAYS,[Kf]:i.LESS,[Pu]:i.LEQUAL,[$f]:i.EQUAL,[Iu]:i.GEQUAL,[jf]:i.GREATER,[Qf]:i.NOTEQUAL};function ge(L,w){if(w.type===bi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Vn||w.magFilter===dc||w.magFilter===Mo||w.magFilter===ms||w.minFilter===Vn||w.minFilter===dc||w.minFilter===Mo||w.minFilter===ms)&&me("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,ve[w.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,ve[w.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,ve[w.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,cn[w.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,cn[w.minFilter]),w.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,jt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===_n||w.minFilter!==Mo&&w.minFilter!==ms||w.type===bi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ne(L,w){let at=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",J),Q(w));let At=w.source,vt=d.get(At);vt===void 0&&(vt={},d.set(At,vt));let Ot=_t(w);if(Ot!==L.__cacheKey){vt[Ot]===void 0&&(vt[Ot]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,at=!0),vt[Ot].usedTimes++;let Xt=vt[L.__cacheKey];Xt!==void 0&&(vt[L.__cacheKey].usedTimes--,Xt.usedTimes===0&&ct(w)),L.__cacheKey=Ot,L.__webglTexture=vt[Ot].texture}return at}function _e(L,w,at){return Math.floor(Math.floor(L/at)/w)}function kt(L,w,at,At){let Ot=L.updateRanges;if(Ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,at,At,w.data);else{Ot.sort((k,it)=>k.start-it.start);let Xt=0;for(let k=1;k<Ot.length;k++){let it=Ot[Xt],j=Ot[k],yt=it.start+it.count,Ct=_e(j.start,w.width,4),Bt=_e(it.start,w.width,4);j.start<=yt+1&&Ct===Bt&&_e(j.start+j.count-1,w.width,4)===Ct?it.count=Math.max(it.count,j.start+j.count-it.start):(++Xt,Ot[Xt]=j)}Ot.length=Xt+1;let mt=e.getParameter(i.UNPACK_ROW_LENGTH),xt=e.getParameter(i.UNPACK_SKIP_PIXELS),Ht=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let k=0,it=Ot.length;k<it;k++){let j=Ot[k],yt=Math.floor(j.start/4),Ct=Math.ceil(j.count/4),Bt=yt%w.width,ie=Math.floor(yt/w.width),Ae=Ct,Pt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Bt),e.pixelStorei(i.UNPACK_SKIP_ROWS,ie),e.texSubImage2D(i.TEXTURE_2D,0,Bt,ie,Ae,Pt,at,At,w.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,mt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ht)}}function xe(L,w,at){let At=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(At=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(At=i.TEXTURE_3D);let vt=Ne(L,w),Ot=w.source;e.bindTexture(At,L.__webglTexture,i.TEXTURE0+at);let Xt=n.get(Ot);if(Ot.version!==Xt.__version||vt===!0){if(e.activeTexture(i.TEXTURE0+at),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let Pt=Ue.getPrimaries(Ue.workingColorSpace),It=w.colorSpace===xs?null:Ue.getPrimaries(w.colorSpace),qt=w.colorSpace===xs||Pt===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let xt=b(w.image,!1,s.maxTextureSize);xt=ae(w,xt);let Ht=r.convert(w.format,w.colorSpace),k=r.convert(w.type),it=D(w.internalFormat,Ht,k,w.normalized,w.colorSpace,w.isVideoTexture);ge(At,w);let j,yt=w.mipmaps,Ct=w.isVideoTexture!==!0,Bt=Xt.__version===void 0||vt===!0,ie=Ot.dataReady,Ae=C(w,xt);if(w.isDepthTexture)it=v(w.format===gs,w.type),Bt&&(Ct?e.texStorage2D(i.TEXTURE_2D,1,it,xt.width,xt.height):e.texImage2D(i.TEXTURE_2D,0,it,xt.width,xt.height,0,Ht,k,null));else if(w.isDataTexture)if(yt.length>0){Ct&&Bt&&e.texStorage2D(i.TEXTURE_2D,Ae,it,yt[0].width,yt[0].height);for(let Pt=0,It=yt.length;Pt<It;Pt++)j=yt[Pt],Ct?ie&&e.texSubImage2D(i.TEXTURE_2D,Pt,0,0,j.width,j.height,Ht,k,j.data):e.texImage2D(i.TEXTURE_2D,Pt,it,j.width,j.height,0,Ht,k,j.data);w.generateMipmaps=!1}else Ct?(Bt&&e.texStorage2D(i.TEXTURE_2D,Ae,it,xt.width,xt.height),ie&&kt(w,xt,Ht,k)):e.texImage2D(i.TEXTURE_2D,0,it,xt.width,xt.height,0,Ht,k,xt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ct&&Bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,it,yt[0].width,yt[0].height,xt.depth);for(let Pt=0,It=yt.length;Pt<It;Pt++)if(j=yt[Pt],w.format!==Oi)if(Ht!==null)if(Ct){if(ie)if(w.layerUpdates.size>0){let qt=Vu(j.width,j.height,w.format,w.type);for(let Ft of w.layerUpdates){let Fe=j.data.subarray(Ft*qt/j.data.BYTES_PER_ELEMENT,(Ft+1)*qt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Pt,0,0,Ft,j.width,j.height,1,Ht,Fe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Pt,0,0,0,j.width,j.height,xt.depth,Ht,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Pt,it,j.width,j.height,xt.depth,0,j.data,0,0);else me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ct?ie&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Pt,0,0,0,j.width,j.height,xt.depth,Ht,k,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Pt,it,j.width,j.height,xt.depth,0,Ht,k,j.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Ct&&Bt&&e.texStorage2D(i.TEXTURE_2D,Ae,it,yt[0].width,yt[0].height);for(let Pt=0,It=yt.length;Pt<It;Pt++)j=yt[Pt],w.format!==Oi?Ht!==null?Ct?ie&&e.compressedTexSubImage2D(i.TEXTURE_2D,Pt,0,0,j.width,j.height,Ht,j.data):e.compressedTexImage2D(i.TEXTURE_2D,Pt,it,j.width,j.height,0,j.data):me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?ie&&e.texSubImage2D(i.TEXTURE_2D,Pt,0,0,j.width,j.height,Ht,k,j.data):e.texImage2D(i.TEXTURE_2D,Pt,it,j.width,j.height,0,Ht,k,j.data)}else if(w.isDataArrayTexture)if(Ct){if(Bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,it,xt.width,xt.height,xt.depth),ie)if(w.layerUpdates.size>0){let Pt=Vu(xt.width,xt.height,w.format,w.type);for(let It of w.layerUpdates){let qt=xt.data.subarray(It*Pt/xt.data.BYTES_PER_ELEMENT,(It+1)*Pt/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,It,xt.width,xt.height,1,Ht,k,qt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Ht,k,xt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,it,xt.width,xt.height,xt.depth,0,Ht,k,xt.data);else if(w.isData3DTexture)Ct?(Bt&&e.texStorage3D(i.TEXTURE_3D,Ae,it,xt.width,xt.height,xt.depth),ie&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Ht,k,xt.data)):e.texImage3D(i.TEXTURE_3D,0,it,xt.width,xt.height,xt.depth,0,Ht,k,xt.data);else if(w.isFramebufferTexture){if(Bt)if(Ct)e.texStorage2D(i.TEXTURE_2D,Ae,it,xt.width,xt.height);else{let Pt=xt.width,It=xt.height;for(let qt=0;qt<Ae;qt++)e.texImage2D(i.TEXTURE_2D,qt,it,Pt,It,0,Ht,k,null),Pt>>=1,It>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let Pt=i.canvas;if(Pt.hasAttribute("layoutsubtree")||Pt.setAttribute("layoutsubtree","true"),xt.parentNode!==Pt){Pt.appendChild(xt),p.add(w),Pt.onpaint=It=>{let qt=It.changedElements;for(let Ft of p)qt.includes(Ft.image)&&(Ft.needsUpdate=!0)},Pt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,xt);else{let qt=i.RGBA,Ft=i.RGBA,Fe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,qt,Ft,Fe,xt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(yt.length>0){if(Ct&&Bt){let Pt=de(yt[0]);e.texStorage2D(i.TEXTURE_2D,Ae,it,Pt.width,Pt.height)}for(let Pt=0,It=yt.length;Pt<It;Pt++)j=yt[Pt],Ct?ie&&e.texSubImage2D(i.TEXTURE_2D,Pt,0,0,Ht,k,j):e.texImage2D(i.TEXTURE_2D,Pt,it,Ht,k,j);w.generateMipmaps=!1}else if(Ct){if(Bt){let Pt=de(xt);e.texStorage2D(i.TEXTURE_2D,Ae,it,Pt.width,Pt.height)}ie&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ht,k,xt)}else e.texImage2D(i.TEXTURE_2D,0,it,Ht,k,xt);P(w)&&w.mipmapsAutoUpdate===!0&&R(At),Xt.__version=Ot.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function on(L,w,at){if(w.image.length!==6)return;let At=Ne(L,w),vt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+at);let Ot=n.get(vt);if(vt.version!==Ot.__version||At===!0){e.activeTexture(i.TEXTURE0+at);let Xt=Ue.getPrimaries(Ue.workingColorSpace),mt=w.colorSpace===xs?null:Ue.getPrimaries(w.colorSpace),xt=w.colorSpace===xs||Xt===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let Ht=w.isCompressedTexture||w.image[0].isCompressedTexture,k=w.image[0]&&w.image[0].isDataTexture,it=[];for(let Ft=0;Ft<6;Ft++)!Ht&&!k?it[Ft]=b(w.image[Ft],!0,s.maxCubemapSize):it[Ft]=k?w.image[Ft].image:w.image[Ft],it[Ft]=ae(w,it[Ft]);let j=it[0],yt=r.convert(w.format,w.colorSpace),Ct=r.convert(w.type),Bt=D(w.internalFormat,yt,Ct,w.normalized,w.colorSpace),ie=w.isVideoTexture!==!0,Ae=Ot.__version===void 0||At===!0,Pt=vt.dataReady,It=C(w,j);ge(i.TEXTURE_CUBE_MAP,w);let qt;if(w.isDepthTexture){if(Bt=v(w.format===gs,w.type),Ae)if(ie)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Bt,j.width,j.height);else for(let Ft=0;Ft<6;Ft++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Bt,j.width,j.height,0,yt,Ct,null)}else if(Ht){ie&&Ae&&e.texStorage2D(i.TEXTURE_CUBE_MAP,It,Bt,j.width,j.height);for(let Ft=0;Ft<6;Ft++){qt=it[Ft].mipmaps;for(let Fe=0;Fe<qt.length;Fe++){let je=qt[Fe];w.format!==Oi?yt!==null?ie?Pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Fe,0,0,je.width,je.height,yt,je.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Fe,Bt,je.width,je.height,0,je.data):me("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ie?Pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Fe,0,0,je.width,je.height,yt,Ct,je.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Fe,Bt,je.width,je.height,0,yt,Ct,je.data)}}}else{if(qt=w.mipmaps,ie&&Ae){qt.length>0&&It++;let Ft=de(it[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,It,Bt,Ft.width,Ft.height)}for(let Ft=0;Ft<6;Ft++)if(k){ie?Pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,it[Ft].width,it[Ft].height,yt,Ct,it[Ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Bt,it[Ft].width,it[Ft].height,0,yt,Ct,it[Ft].data);for(let Fe=0;Fe<qt.length;Fe++){let nn=qt[Fe].image[Ft].image;ie?Pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Fe+1,0,0,nn.width,nn.height,yt,Ct,nn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Fe+1,Bt,nn.width,nn.height,0,yt,Ct,nn.data)}}else{ie?Pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,yt,Ct,it[Ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Bt,yt,Ct,it[Ft]);for(let Fe=0;Fe<qt.length;Fe++){let je=qt[Fe];ie?Pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Fe+1,0,0,yt,Ct,je.image[Ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Fe+1,Bt,yt,Ct,je.image[Ft])}}}P(w)&&w.mipmapsAutoUpdate===!0&&R(i.TEXTURE_CUBE_MAP),Ot.__version=vt.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function Ke(L,w,at,At,vt,Ot){let Xt=r.convert(at.format,at.colorSpace),mt=r.convert(at.type),xt=D(at.internalFormat,Xt,mt,at.normalized,at.colorSpace),Ht=n.get(w),k=n.get(at);if(k.__renderTarget=w,!Ht.__hasExternalTextures){let it=Math.max(1,w.width>>Ot),j=Math.max(1,w.height>>Ot);vt===i.TEXTURE_3D||vt===i.TEXTURE_2D_ARRAY?e.texImage3D(vt,Ot,xt,it,j,w.depth,0,Xt,mt,null):e.texImage2D(vt,Ot,xt,it,j,0,Xt,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),Ut(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,At,vt,k.__webglTexture,0,ye(w)):(vt===i.TEXTURE_2D||vt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,At,vt,k.__webglTexture,Ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function qn(L,w,at){if(i.bindRenderbuffer(i.RENDERBUFFER,L),w.depthBuffer){let At=w.depthTexture,vt=At&&At.isDepthTexture?At.type:null,Ot=v(w.stencilBuffer,vt),Xt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ut(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(w),Ot,w.width,w.height):at?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(w),Ot,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Ot,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Xt,i.RENDERBUFFER,L)}else{let At=w.textures;for(let vt=0;vt<At.length;vt++){let Ot=At[vt],Xt=r.convert(Ot.format,Ot.colorSpace),mt=r.convert(Ot.type),xt=D(Ot.internalFormat,Xt,mt,Ot.normalized,Ot.colorSpace);Ut(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(w),xt,w.width,w.height):at?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(w),xt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,xt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $e(L,w,at){let At=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let vt=n.get(w.depthTexture);vt.__renderTarget=w;let Ot=At?w.depthTexture.image[0]:w.depthTexture.image;(!vt.__webglTexture||Ot.width!==w.width||Ot.height!==w.height)&&(Ot.width=w.width,Ot.height=w.height,w.depthTexture.needsUpdate=!0),At?Lt(w.depthTexture,0):Zt(w.depthTexture,0);let Xt=vt.__webglTexture,mt=ye(w),xt=At?i.TEXTURE_CUBE_MAP_POSITIVE_X+at:i.TEXTURE_2D,Ht=w.depthTexture.format===gs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===ls)Ut(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ht,xt,Xt,0,mt):i.framebufferTexture2D(i.FRAMEBUFFER,Ht,xt,Xt,0);else if(w.depthTexture.format===gs)Ut(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ht,xt,Xt,0,mt):i.framebufferTexture2D(i.FRAMEBUFFER,Ht,xt,Xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dn(L){let w=n.get(L),at=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){let At=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),At){let vt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,At.removeEventListener("dispose",vt)};At.addEventListener("dispose",vt),w.__depthDisposeCallback=vt}w.__boundDepthTexture=At}if(L.depthTexture&&!w.__autoAllocateDepthBuffer)if(at)for(let At=0;At<6;At++)$e(w.__webglFramebuffer[At],L,At);else L.texture.mipmaps.length>0?$e(w.__webglFramebuffer[0],L,0):$e(w.__webglFramebuffer,L,0);else if(at){w.__webglDepthbuffer=[];for(let At=0;At<6;At++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[At]),w.__webglDepthbuffer[At]===void 0)w.__webglDepthbuffer[At]=i.createRenderbuffer(),qn(w.__webglDepthbuffer[At],L,!1);else{let vt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=w.__webglDepthbuffer[At];i.bindRenderbuffer(i.RENDERBUFFER,Ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,Ot)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),qn(w.__webglDepthbuffer,L,!1);else{let vt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,Ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Cn(L,w,at){let At=n.get(L);w!==void 0&&Ke(At.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),at!==void 0&&dn(L)}function zn(L){let w=L.texture,at=n.get(L),At=n.get(w);L.addEventListener("dispose",nt),Q(L);let vt=L.textures,Ot=L.isWebGLCubeRenderTarget===!0,Xt=vt.length>1;if(Xt||(At.__webglTexture===void 0&&(At.__webglTexture=i.createTexture()),At.__version=w.version,a.memory.textures++),Ot){at.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(w.mipmaps.length>0){at.__webglFramebuffer[mt]=[];for(let xt=0;xt<w.mipmaps.length;xt++)at.__webglFramebuffer[mt][xt]=i.createFramebuffer()}else at.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(w.mipmaps.length>0){at.__webglFramebuffer=[];for(let mt=0;mt<w.mipmaps.length;mt++)at.__webglFramebuffer[mt]=i.createFramebuffer()}else at.__webglFramebuffer=i.createFramebuffer();if(Xt)for(let mt=0,xt=vt.length;mt<xt;mt++){let Ht=n.get(vt[mt]);Ht.__webglTexture===void 0&&(Ht.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&Ut(L)===!1){at.__webglMultisampledFramebuffer=i.createFramebuffer(),at.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let mt=0;mt<vt.length;mt++){let xt=vt[mt];at.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,at.__webglColorRenderbuffer[mt]);let Ht=r.convert(xt.format,xt.colorSpace),k=r.convert(xt.type),it=D(xt.internalFormat,Ht,k,xt.normalized,xt.colorSpace,L.isXRRenderTarget===!0),j=ye(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,it,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,at.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(at.__webglDepthRenderbuffer=i.createRenderbuffer(),qn(at.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ot){e.bindTexture(i.TEXTURE_CUBE_MAP,At.__webglTexture),ge(i.TEXTURE_CUBE_MAP,w);for(let mt=0;mt<6;mt++)if(w.mipmaps.length>0)for(let xt=0;xt<w.mipmaps.length;xt++)Ke(at.__webglFramebuffer[mt][xt],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,xt);else Ke(at.__webglFramebuffer[mt],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);P(w)?R(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(Xt){for(let mt=0,xt=vt.length;mt<xt;mt++){let Ht=vt[mt],k=n.get(Ht),it=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(it=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,k.__webglTexture),ge(it,Ht),Ke(at.__webglFramebuffer,L,Ht,i.COLOR_ATTACHMENT0+mt,it,0),P(Ht)&&R(it)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(mt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,At.__webglTexture),ge(mt,w),w.mipmaps.length>0)for(let xt=0;xt<w.mipmaps.length;xt++)Ke(at.__webglFramebuffer[xt],L,w,i.COLOR_ATTACHMENT0,mt,xt);else Ke(at.__webglFramebuffer,L,w,i.COLOR_ATTACHMENT0,mt,0);P(w)?R(mt):w.mipmaps.length>0&&i.texParameteri(mt,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&dn(L)}function z(L){let w=L.textures;for(let at=0,At=w.length;at<At;at++){let vt=w[at];if(P(vt)&&vt.mipmapsAutoUpdate===!0){let Ot=N(L),Xt=n.get(vt).__webglTexture;e.bindTexture(Ot,Xt),R(Ot),e.unbindTexture()}}}let Hn=[];function re(L){if(L.samples>0){if(Ut(L)===!1){let w=L.textures,at=L.width,At=L.height,vt=i.COLOR_BUFFER_BIT,Ot=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Xt=n.get(L),mt=w.length>1;if(mt)for(let Ht=0;Ht<w.length;Ht++)e.bindFramebuffer(i.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let Ht=0;Ht<w.length;Ht++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(vt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(vt|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Xt.__webglColorRenderbuffer[Ht]);let k=n.get(w[Ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,k,0)}i.blitFramebuffer(0,0,at,At,0,0,at,At,vt,i.NEAREST),h===!0&&(Hn.length=0,Hn.push(i.COLOR_ATTACHMENT0+Ht),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Hn.push(Ot),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Hn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let Ht=0;Ht<w.length;Ht++){e.bindFramebuffer(i.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.RENDERBUFFER,Xt.__webglColorRenderbuffer[Ht]);let k=n.get(w[Ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.TEXTURE_2D,k,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&h){let w=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ye(L){return Math.min(s.maxSamples,L.samples)}function Ut(L){let w=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ye(L){let w=a.render.frame;f.get(L)!==w&&(f.set(L,w),L.update())}function ae(L,w){let at=L.colorSpace,At=L.format,vt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||at!==Qa&&at!==xs&&(Ue.getTransfer(at)===Ve?(At!==Oi||vt!==Kn)&&me("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Me("WebGLTextures: Unsupported texture color space:",at)),w}function de(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(u.width=L.naturalWidth||L.width,u.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(u.width=L.displayWidth,u.height=L.displayHeight):(u.width=L.width,u.height=L.height),u}this.allocateTextureUnit=be,this.resetTextureUnits=bt,this.getTextureUnits=Et,this.setTextureUnits=se,this.setTexture2D=Zt,this.setTexture2DArray=ee,this.setTexture3D=Wt,this.setTextureCube=Lt,this.rebindTextures=Cn,this.setupRenderTarget=zn,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=dn,this.setupFrameBufferTexture=Ke,this.useMultisampledRTT=Ut,this.dispose=ut}function Ev(i,t){function e(n,s=xs){let r,a=Ue.getTransfer(s);if(n===Kn)return i.UNSIGNED_BYTE;if(n===pc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===mc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Tu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Au)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wu)return i.BYTE;if(n===Eu)return i.SHORT;if(n===ma)return i.UNSIGNED_SHORT;if(n===fc)return i.INT;if(n===Di)return i.UNSIGNED_INT;if(n===bi)return i.FLOAT;if(n===Ui)return i.HALF_FLOAT;if(n===Ru)return i.ALPHA;if(n===Cu)return i.RGB;if(n===Oi)return i.RGBA;if(n===ls)return i.DEPTH_COMPONENT;if(n===gs)return i.DEPTH_STENCIL;if(n===gc)return i.RED;if(n===xc)return i.RED_INTEGER;if(n===er)return i.RG;if(n===_c)return i.RG_INTEGER;if(n===yc)return i.RGBA_INTEGER;if(n===bo||n===So||n===wo||n===Eo)if(a===Ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vc||n===Mc||n===bc||n===Sc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wc||n===Ec||n===Tc||n===Ac||n===Rc||n===To||n===Cc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wc||n===Ec)return a===Ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ac)return r.COMPRESSED_R11_EAC;if(n===Rc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===To)return r.COMPRESSED_RG11_EAC;if(n===Cc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Pc||n===Ic||n===Lc||n===Nc||n===Dc||n===Uc||n===Oc||n===Fc||n===Bc||n===kc||n===zc||n===Hc||n===Gc||n===Vc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Pc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ic)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wc||n===Xc||n===qc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Wc)return a===Ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yc||n===Zc||n===Ao||n===Jc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ao)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Mr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Tv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Av=`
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

}`,ju=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ho(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Mi({vertexShader:Tv,fragmentShader:Av,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new fs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qu=class extends Li{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",h=1,u=null,f=null,p=null,g=null,d=null,y=null,T=typeof XRWebGLBinding<"u",_=new ju,x={},b=e.getContextAttributes(),P=null,R=null,N=[],D=[],v=new te,C=null,Q=null,q=new Gn;q.viewport=new an;let J=new Gn;J.viewport=new an;let nt=[q,J],st=new oc,W=null,ut=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(_t){let Zt=N[_t];return Zt===void 0&&(Zt=new sa,N[_t]=Zt),Zt.getTargetRaySpace()},this.getControllerGrip=function(_t){let Zt=N[_t];return Zt===void 0&&(Zt=new sa,N[_t]=Zt),Zt.getGripSpace()},this.getHand=function(_t){let Zt=N[_t];return Zt===void 0&&(Zt=new sa,N[_t]=Zt),Zt.getHandSpace()};function pt(_t){let Zt=D.indexOf(_t.inputSource);if(Zt===-1)return;let ee=N[Zt];ee!==void 0&&(ee.update(_t.inputSource,_t.frame,u||a),ee.dispatchEvent({type:_t.type,data:_t.inputSource}))}function ct(){s.removeEventListener("select",pt),s.removeEventListener("selectstart",pt),s.removeEventListener("selectend",pt),s.removeEventListener("squeeze",pt),s.removeEventListener("squeezestart",pt),s.removeEventListener("squeezeend",pt),s.removeEventListener("end",ct),s.removeEventListener("inputsourceschange",Tt);for(let _t=0;_t<N.length;_t++){let Zt=D[_t];Zt!==null&&(D[_t]=null,N[_t].disconnect(Zt))}W=null,ut=null,_.reset();for(let _t in x)delete x[_t];if(t.setRenderTarget(P),d=null,g=null,p=null,s=null,R=null,be.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(v.width,v.height,!1),Q!==null){let _t=Q.camera;_t.fov=Q.fov,_t.zoom=Q.zoom,_t.updateProjectionMatrix(),Q=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(_t){r=_t,n.isPresenting===!0&&me("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(_t){l=_t,n.isPresenting===!0&&me("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(_t){u=_t},this.getBaseLayer=function(){return g!==null?g:d},this.getBinding=function(){return p===null&&T&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(_t){if(s=_t,s!==null){if(P=t.getRenderTarget(),s.addEventListener("select",pt),s.addEventListener("selectstart",pt),s.addEventListener("selectend",pt),s.addEventListener("squeeze",pt),s.addEventListener("squeezestart",pt),s.addEventListener("squeezeend",pt),s.addEventListener("end",ct),s.addEventListener("inputsourceschange",Tt),b.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(v),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,Wt=null,Lt=null;b.depth&&(Lt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ee=b.stencil?gs:ls,Wt=b.stencil?Mr:Di);let ve={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:r};p=this.getBinding(),g=p.createProjectionLayer(ve),s.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),R=new oi(g.textureWidth,g.textureHeight,{format:Oi,type:Kn,depthTexture:new ds(g.textureWidth,g.textureHeight,Wt,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let ee={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ee),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),R=new oi(d.framebufferWidth,d.framebufferHeight,{format:Oi,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(h),u=null,a=await s.requestReferenceSpace(l),be.setContext(s),be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Tt(_t){for(let Zt=0;Zt<_t.removed.length;Zt++){let ee=_t.removed[Zt],Wt=D.indexOf(ee);Wt>=0&&(D[Wt]=null,N[Wt].disconnect(ee))}for(let Zt=0;Zt<_t.added.length;Zt++){let ee=_t.added[Zt],Wt=D.indexOf(ee);if(Wt===-1){for(let ve=0;ve<N.length;ve++)if(ve>=D.length){D.push(ee),Wt=ve;break}else if(D[ve]===null){D[ve]=ee,Wt=ve;break}if(Wt===-1)break}let Lt=N[Wt];Lt&&Lt.connect(ee)}}function dt(_t,Zt){Zt===null?_t.matrixWorld.copy(_t.matrix):_t.matrixWorld.multiplyMatrices(Zt.matrixWorld,_t.matrix),_t.matrixWorldInverse.copy(_t.matrixWorld).invert()}this.updateCamera=function(_t){if(s===null)return;let Zt=_t.near,ee=_t.far;_.texture!==null&&(_.depthNear>0&&(Zt=_.depthNear),_.depthFar>0&&(ee=_.depthFar)),st.near=J.near=q.near=Zt,st.far=J.far=q.far=ee,(W!==st.near||ut!==st.far)&&(s.updateRenderState({depthNear:st.near,depthFar:st.far}),W=st.near,ut=st.far),st.layers.mask=_t.layers.mask|6,q.layers.mask=st.layers.mask&-5,J.layers.mask=st.layers.mask&-3;let Wt=_t.parent,Lt=st.cameras;dt(st,Wt);for(let ve=0;ve<Lt.length;ve++)dt(Lt[ve],Wt);st.projectionMatrix.copy(q.projectionMatrix),st.projectionMatrixInverse.copy(q.projectionMatrixInverse),Q===null&&_t.isPerspectiveCamera&&(Q={camera:_t,fov:_t.fov,zoom:_t.zoom}),bt(_t,st,Wt)};function bt(_t,Zt,ee){ee===null?_t.matrix.copy(Zt.matrixWorld):(_t.matrix.copy(ee.matrixWorld),_t.matrix.invert(),_t.matrix.multiply(Zt.matrixWorld)),_t.matrix.decompose(_t.position,_t.quaternion,_t.scale),_t.updateMatrixWorld(!0),_t.projectionMatrix.copy(Zt.projectionMatrix),_t.projectionMatrixInverse.copy(Zt.projectionMatrixInverse),_t.isPerspectiveCamera&&(_t.fov=ea*2*Math.atan(1/_t.projectionMatrix.elements[5]),_t.zoom=1)}this.getCamera=function(){return st},this.getFoveation=function(){if(!(g===null&&d===null))return h},this.setFoveation=function(_t){h=_t,g!==null&&(g.fixedFoveation=_t),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=_t)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(st)},this.getCameraTexture=function(_t){return x[_t]};let Et=null;function se(_t,Zt){if(f=Zt.getViewerPose(u||a),y=Zt,f!==null){let ee=f.views;d!==null&&(t.setRenderTargetFramebuffer(R,d.framebuffer),t.setRenderTarget(R));let Wt=!1;ee.length!==st.cameras.length&&(st.cameras.length=0,Wt=!0);for(let jt=0;jt<ee.length;jt++){let ge=ee[jt],Ne=null;if(d!==null)Ne=d.getViewport(ge);else{let kt=p.getViewSubImage(g,ge);Ne=kt.viewport,jt===0&&(t.setRenderTargetTextures(R,kt.colorTexture,kt.depthStencilTexture),t.setRenderTarget(R))}let _e=nt[jt];_e===void 0&&(_e=new Gn,_e.layers.enable(jt),_e.viewport=new an,nt[jt]=_e),_e.matrix.fromArray(ge.transform.matrix),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.projectionMatrix.fromArray(ge.projectionMatrix),_e.projectionMatrixInverse.copy(_e.projectionMatrix).invert(),_e.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),jt===0&&(st.matrix.copy(_e.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale)),Wt===!0&&st.cameras.push(_e)}let Lt=s.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&T){p=n.getBinding();let jt=p.getDepthInformation(ee[0]);jt&&jt.isValid&&jt.texture&&_.init(jt,s.renderState)}if(Lt&&Lt.includes("camera-access")&&T){t.state.unbindTexture(),p=n.getBinding();for(let jt=0;jt<ee.length;jt++){let ge=ee[jt].camera;if(ge){let Ne=x[ge];Ne||(Ne=new ho,x[ge]=Ne);let _e=p.getCameraImage(ge);Ne.sourceTexture=_e}}}}for(let ee=0;ee<N.length;ee++){let Wt=D[ee],Lt=N[ee];Wt!==null&&Lt!==void 0&&Lt.update(Wt,Zt,u||a)}Et&&Et(_t,Zt),Zt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Zt}),y=null}let be=new Lp;be.setAnimationLoop(se),this.setAnimationLoop=function(_t){Et=_t},this.dispose=function(){}}},Rv=new ke,Gp=new we;Gp.set(-1,0,0,0,1,0,0,0,1);function Cv(i,t){function e(_,x){_.matrixAutoUpdate===!0&&_.updateMatrix(),x.value.copy(_.matrix)}function n(_,x){x.color.getRGB(_.fogColor.value,zu(i)),x.isFog?(_.fogNear.value=x.near,_.fogFar.value=x.far):x.isFogExp2&&(_.fogDensity.value=x.density)}function s(_,x,b,P,R){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(_,x):x.isMeshLambertMaterial?(r(_,x),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(_,x),p(_,x)):x.isMeshPhongMaterial?(r(_,x),f(_,x),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(_,x),g(_,x),x.isMeshPhysicalMaterial&&d(_,x,R)):x.isMeshMatcapMaterial?(r(_,x),y(_,x)):x.isMeshDepthMaterial?r(_,x):x.isMeshDistanceMaterial?(r(_,x),T(_,x)):x.isMeshNormalMaterial?r(_,x):x.isLineBasicMaterial?(a(_,x),x.isLineDashedMaterial&&l(_,x)):x.isPointsMaterial?h(_,x,b,P):x.isSpriteMaterial?u(_,x):x.isShadowMaterial?(_.color.value.copy(x.color),_.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(_,x){_.opacity.value=x.opacity,x.color&&_.diffuse.value.copy(x.color),x.emissive&&_.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(_.map.value=x.map,e(x.map,_.mapTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,e(x.alphaMap,_.alphaMapTransform)),x.bumpMap&&(_.bumpMap.value=x.bumpMap,e(x.bumpMap,_.bumpMapTransform),_.bumpScale.value=x.bumpScale,x.side===Rn&&(_.bumpScale.value*=-1)),x.normalMap&&(_.normalMap.value=x.normalMap,e(x.normalMap,_.normalMapTransform),_.normalScale.value.copy(x.normalScale),x.side===Rn&&_.normalScale.value.negate()),x.displacementMap&&(_.displacementMap.value=x.displacementMap,e(x.displacementMap,_.displacementMapTransform),_.displacementScale.value=x.displacementScale,_.displacementBias.value=x.displacementBias),x.emissiveMap&&(_.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,_.emissiveMapTransform)),x.specularMap&&(_.specularMap.value=x.specularMap,e(x.specularMap,_.specularMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest);let b=t.get(x),P=b.envMap,R=b.envMapRotation;P&&(_.envMap.value=P,_.envMapRotation.value.setFromMatrix4(Rv.makeRotationFromEuler(R)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(Gp),_.reflectivity.value=x.reflectivity,_.ior.value=x.ior,_.refractionRatio.value=x.refractionRatio),x.lightMap&&(_.lightMap.value=x.lightMap,_.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,_.lightMapTransform)),x.aoMap&&(_.aoMap.value=x.aoMap,_.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,_.aoMapTransform))}function a(_,x){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,x.map&&(_.map.value=x.map,e(x.map,_.mapTransform))}function l(_,x){_.dashSize.value=x.dashSize,_.totalSize.value=x.dashSize+x.gapSize,_.scale.value=x.scale}function h(_,x,b,P){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,_.size.value=x.size*b,_.scale.value=P*.5,x.map&&(_.map.value=x.map,e(x.map,_.uvTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,e(x.alphaMap,_.alphaMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest)}function u(_,x){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,_.rotation.value=x.rotation,x.map&&(_.map.value=x.map,e(x.map,_.mapTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,e(x.alphaMap,_.alphaMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest)}function f(_,x){_.specular.value.copy(x.specular),_.shininess.value=Math.max(x.shininess,1e-4)}function p(_,x){x.gradientMap&&(_.gradientMap.value=x.gradientMap)}function g(_,x){_.metalness.value=x.metalness,x.metalnessMap&&(_.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,_.metalnessMapTransform)),_.roughness.value=x.roughness,x.roughnessMap&&(_.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,_.roughnessMapTransform)),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)}function d(_,x,b){_.ior.value=x.ior,x.diffuseRoughness>0&&(_.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),x.sheen>0&&(_.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),_.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(_.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,_.sheenColorMapTransform)),x.sheenRoughnessMap&&(_.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,_.sheenRoughnessMapTransform))),x.clearcoat>0&&(_.clearcoat.value=x.clearcoat,_.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(_.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,_.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(_.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Rn&&_.clearcoatNormalScale.value.negate())),x.dispersion>0&&(_.dispersion.value=x.dispersion),x.retroreflectivity>0&&(_.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(_.iridescence.value=x.iridescence,_.iridescenceIOR.value=x.iridescenceIOR,_.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(_.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,_.iridescenceMapTransform)),x.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),x.transmission>0&&(_.transmission.value=x.transmission,_.transmissionSamplerMap.value=b.texture,_.transmissionSamplerSize.value.set(b.width,b.height),x.transmissionMap&&(_.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,_.transmissionMapTransform)),_.thickness.value=x.thickness,x.thicknessMap&&(_.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=x.attenuationDistance,_.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(_.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(_.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=x.specularIntensity,_.specularColor.value.copy(x.specularColor),x.specularColorMap&&(_.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,_.specularColorMapTransform)),x.specularIntensityMap&&(_.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,_.specularIntensityMapTransform))}function y(_,x){x.matcap&&(_.matcap.value=x.matcap)}function T(_,x){let b=t.get(x).light;_.referencePosition.value.setFromMatrixPosition(b.matrixWorld),_.nearDistance.value=b.shadow.camera.near,_.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Pv(i,t,e,n){let s={},r={};function a(b,P){let R=P.program;n.uniformBlockBinding(b,R,s[b.id])}function l(b,P){let R=s[b.id];R===void 0&&(y(b),R=h(b),s[b.id]=R,b.addEventListener("dispose",_));let N=P.program;n.updateUBOMapping(b,N);let D=t.render.frame;r[b.id]!==D&&(u(b),r[b.id]=D)}function h(b){let P=i.createBuffer(),R=b.__size,N=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,P),i.bufferData(i.UNIFORM_BUFFER,R,N),i.bindBuffer(i.UNIFORM_BUFFER,null),P}function u(b){let P=s[b.id],R=b.uniforms,N=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let D=0,v=R.length;D<v;D++){let C=R[D];if(Array.isArray(C))for(let Q=0,q=C.length;Q<q;Q++)f(C[Q],D,Q,N);else f(C,D,0,N)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,P,R,N){if(g(b,P,R,N)===!0){let D=b.__offset,v=b.value;if(Array.isArray(v)){let C=0;for(let Q=0;Q<v.length;Q++){let q=v[Q],J=T(q,!0);p(q,b.__data,C),C+=J.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,D,b.__data)}}function p(b,P,R){typeof b=="number"||typeof b=="boolean"?P[R]=b:b.isMatrix3?(P[R]=b.elements[0],P[R+1]=b.elements[1],P[R+2]=b.elements[2],P[R+3]=0,P[R+4]=b.elements[3],P[R+5]=b.elements[4],P[R+6]=b.elements[5],P[R+7]=0,P[R+8]=b.elements[6],P[R+9]=b.elements[7],P[R+10]=b.elements[8],P[R+11]=0):ArrayBuffer.isView(b)?P.set(b.subarray(0,P.length-R),R):b.toArray(P,R)}function g(b,P,R,N){let D=b.value,v=P+"_"+R;if(Array.isArray(D)){N[v]===void 0&&(N[v]=[]);let C=N[v],Q=!1;for(let q=0;q<D.length;q++)d(D[q],C,q)===!0&&(Q=!0);return Q}return d(D,N,v)}function d(b,P,R){if(P[R]===void 0)return typeof b=="number"||typeof b=="boolean"?P[R]=b:ArrayBuffer.isView(b)?P[R]=b.slice():P[R]=b.clone(),!0;{let N=P[R];if(typeof b=="number"||typeof b=="boolean"){if(N!==b)return P[R]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(N.equals(b)===!1)return N.copy(b),!0}}return!1}function y(b){let P=b.uniforms,R=0,N=16;for(let v=0,C=P.length;v<C;v++){let Q=Array.isArray(P[v])?P[v]:[P[v]];for(let q=0,J=Q.length;q<J;q++){let nt=Q[q],st=Array.isArray(nt.value)?nt.value:[nt.value],W=Array.isArray(P[v])||Array.isArray(nt.value),ut=R;for(let ct=0,Tt=st.length;ct<Tt;ct++){let dt=st[ct],bt=T(dt,W),Et=R%N,se=Et%bt.boundary,be=Et+se;R+=se,be!==0&&N-be<bt.storage&&(R+=N-be),ct===0&&(ut=R),R+=bt.storage}let pt=nt.type==="int"?Int32Array:nt.type==="uint"?Uint32Array:Float32Array;nt.__data=new pt((R-ut)/Float32Array.BYTES_PER_ELEMENT),nt.__offset=ut}}let D=R%N;return D>0&&(R+=N-D),b.__size=R,b.__cache={},this}function T(b,P){let R={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(R.boundary=4,R.storage=4):b.isVector2?(R.boundary=8,R.storage=8):b.isVector3||b.isColor?(R.boundary=16,R.storage=12):b.isVector4?(R.boundary=16,R.storage=16):b.isMatrix3?(R.boundary=16,R.storage=48):b.isMatrix4?(R.boundary=16,R.storage=64):b.isTexture?me("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(R.boundary=16,R.storage=b.byteLength):me("WebGLRenderer: Unsupported uniform value type.",b),P===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function _(b){let P=b.target;P.removeEventListener("dispose",_),i.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function x(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:l,dispose:x}}var Iv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yi=null;function Lv(){return Yi===null&&(Yi=new ro(Iv,16,16,er,Ui),Yi.name="DFG_LUT",Yi.minFilter=Vn,Yi.magFilter=Vn,Yi.wrapS=Vi,Yi.wrapT=Vi,Yi.generateMipmaps=!1,Yi.needsUpdate=!0),Yi}var Qc=class{constructor(t={}){let{canvas:e=ep(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:g=!1,outputBufferType:d=Kn}=t;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=a;let T=d,_=new Set([yc,_c,xc]),x=new Set([Kn,Di,ma,Mr,pc,mc]),b=new Uint32Array(4),P=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[]},N=null,D=null,v=[],C=[],Q=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let q=this,J=!1,nt=null,st=null,W=null,ut=null;this._outputColorSpace=ln;let pt=0,ct=0,Tt=null,dt=-1,bt=null,Et=new an,se=new an,be=null,_t=new Se(0),Zt=0,ee=e.width,Wt=e.height,Lt=1,ve=null,cn=null,jt=new an(0,0,ee,Wt),ge=new an(0,0,ee,Wt),Ne=!1,_e=new Zs,kt=new Fl,xe=!1,on=!1,Ke=new ke,qn=new G,$e=new an,dn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Cn=!1;function zn(){return Tt===null?Lt:1}let z=n;function Hn(E,Z){return e.getContext(E,Z)}let re,ye,Ut,Ye,ae,de,L,w,at,At,vt,Ot,Xt,mt,xt,Ht,k,it,j,yt,Ct,Bt,ie;try{let E={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${lc}`),e.addEventListener("webglcontextlost",It,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),z===null){let Z="webgl2";if(z=Hn(Z,E),z===null)throw Hn(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ae()}catch(E){throw e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),Me("WebGLRenderer: "+E.message),E}function Ae(){re=new V_(z),re.init(),Ct=new Ev(z,re),ye=new L_(z,re,t,Ct),Ut=new Sv(z,re),ye.reversedDepthBuffer&&g&&Ut.buffers.depth.setReversed(!0),st=z.createFramebuffer(),W=z.createFramebuffer(),ut=z.createFramebuffer(),Ye=new q_(z),ae=new cv,de=new wv(z,re,Ut,ae,ye,Ct,Ye),L=new G_(q),w=new Zg(z),Bt=new P_(z,w),at=new W_(z,w,Ye,Bt),At=new Z_(z,at,w,Bt,Ye),it=new Y_(z,ye,de),xt=new N_(ae),vt=new lv(q,L,re,ye,Bt,xt),Ot=new Cv(q,ae),Xt=new uv,mt=new xv(re),k=new C_(q,L,Ut,At,y,h),Ht=new bv(q,At,ye),ie=new Pv(z,Ye,ye,Ut),j=new I_(z,re,Ye),yt=new X_(z,re,Ye),Ye.programs=vt.programs,q.capabilities=ye,q.extensions=re,q.properties=ae,q.renderLists=Xt,q.shadowMap=Ht,q.state=Ut,q.info=Ye}T!==Kn&&(Q=new K_(T,e.width,e.height,l,s,r));let Pt=new Qu(q,z);this.xr=Pt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let E=re.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=re.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Lt},this.setPixelRatio=function(E){E!==void 0&&(Lt=E,this.setSize(ee,Wt,!1))},this.getSize=function(E){return E.set(ee,Wt)},this.setSize=function(E,Z,ht=!0){if(Pt.isPresenting){me("WebGLRenderer: Can't change size while VR device is presenting.");return}ee=E,Wt=Z,e.width=Math.floor(E*Lt),e.height=Math.floor(Z*Lt),ht===!0&&(e.style.width=E+"px",e.style.height=Z+"px"),Q!==null&&Q.setSize(e.width,e.height),this.setViewport(0,0,E,Z)},this.getDrawingBufferSize=function(E){return E.set(ee*Lt,Wt*Lt).floor()},this.setDrawingBufferSize=function(E,Z,ht){ee=E,Wt=Z,Lt=ht,e.width=Math.floor(E*ht),e.height=Math.floor(Z*ht),this.setViewport(0,0,E,Z)},this.setEffects=function(E){if(T===Kn){Me("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let Z=0;Z<E.length;Z++)if(E[Z].isOutputPass===!0){me("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Q.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Et)},this.getViewport=function(E){return E.copy(jt)},this.setViewport=function(E,Z,ht,rt){E.isVector4?jt.set(E.x,E.y,E.z,E.w):jt.set(E,Z,ht,rt),Ut.viewport(Et.copy(jt).multiplyScalar(zn()).round())},this.getScissor=function(E){return E.copy(ge)},this.setScissor=function(E,Z,ht,rt){E.isVector4?ge.set(E.x,E.y,E.z,E.w):ge.set(E,Z,ht,rt),Ut.scissor(se.copy(ge).multiplyScalar(zn()).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(E){Ut.setScissorTest(Ne=E)},this.setOpaqueSort=function(E){ve=E},this.setTransparentSort=function(E){cn=E},this.getClearColor=function(E){return E.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(E=!0,Z=!0,ht=!0){let rt=0;if(E){let ot=!1;if(Tt!==null){let Gt=Tt.texture.format;ot=_.has(Gt)}if(ot){let Gt=Tt.texture.type,$t=x.has(Gt),zt=k.getClearColor(),Jt=k.getClearAlpha(),oe=zt.r,pe=zt.g,fe=zt.b;$t?(b[0]=oe,b[1]=pe,b[2]=fe,b[3]=Jt,z.clearBufferuiv(z.COLOR,0,b)):(P[0]=oe,P[1]=pe,P[2]=fe,P[3]=Jt,z.clearBufferiv(z.COLOR,0,P))}else rt|=z.COLOR_BUFFER_BIT}Z&&(rt|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ht&&(rt|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),rt!==0&&z.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),nt=E},this.dispose=function(){e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),k.dispose(),Xt.dispose(),mt.dispose(),de.dispose(),ae.dispose(),L.dispose(),At.dispose(),at.dispose(),Bt.dispose(),ie.dispose(),vt.dispose(),Pt.dispose(),Pt.removeEventListener("sessionstart",Ma),Pt.removeEventListener("sessionend",vs),Fi.stop()};function It(E){E.preventDefault(),Du("WebGLRenderer: Context Lost."),J=!0}function qt(){Du("WebGLRenderer: Context Restored."),J=!1;let E=Ye.autoReset,Z=Ht.enabled,ht=Ht.autoUpdate,rt=Ht.needsUpdate,ot=Ht.type;Ae(),Ye.autoReset=E,Ht.enabled=Z,Ht.autoUpdate=ht,Ht.needsUpdate=rt,Ht.type=ot}function Ft(E){Me("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Fe(E){let Z=E.target;Z.removeEventListener("dispose",Fe),je(Z)}function je(E){nn(E),ae.remove(E)}function nn(E){let Z=ae.get(E).programs;Z!==void 0&&(Z.forEach(function(ht){vt.releaseProgram(ht)}),E.isShaderMaterial&&vt.releaseShaderCache(E))}this.renderBufferDirect=function(E,Z,ht,rt,ot,Gt){Z===null&&(Z=dn);let $t=ot.isMesh&&ot.matrixWorld.determinantAffine()<0,zt=wi(E,Z,ht,rt,ot);Ut.setMaterial(rt,$t);let Jt=ht.index,oe=1;if(rt.wireframe===!0){if(Jt=at.getWireframeAttribute(ht),Jt===void 0)return;oe=2}let pe=ht.drawRange,fe=ht.attributes.position,Nt=pe.start*oe,Ee=(pe.start+pe.count)*oe;Gt!==null&&(Nt=Math.max(Nt,Gt.start*oe),Ee=Math.min(Ee,(Gt.start+Gt.count)*oe)),Jt!==null?(Nt=Math.max(Nt,0),Ee=Math.min(Ee,Jt.count)):fe!=null&&(Nt=Math.max(Nt,0),Ee=Math.min(Ee,fe.count));let ze=Ee-Nt;if(ze<0||ze===1/0)return;Bt.setup(ot,rt,zt,ht,Jt);let qe,Ge=j;if(Jt!==null&&(qe=w.get(Jt),Ge=yt,Ge.setIndex(qe)),ot.isMesh)rt.wireframe===!0?(Ut.setLineWidth(rt.wireframeLinewidth*zn()),Ge.setMode(z.LINES)):Ge.setMode(z.TRIANGLES);else if(ot.isLine){let fn=rt.linewidth;fn===void 0&&(fn=1),Ut.setLineWidth(fn*zn()),ot.isLineSegments?Ge.setMode(z.LINES):ot.isLineLoop?Ge.setMode(z.LINE_LOOP):Ge.setMode(z.LINE_STRIP)}else ot.isPoints?Ge.setMode(z.POINTS):ot.isSprite&&Ge.setMode(z.TRIANGLES);if(ot.isBatchedMesh)if(re.get("WEBGL_multi_draw"))Ge.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{let fn=ot._multiDrawStarts,ne=ot._multiDrawCounts,Tn=ot._multiDrawCount,De=Jt?w.get(Jt).bytesPerElement:1,Yn=ae.get(rt).currentProgram.getUniforms();for(let Ze=0;Ze<Tn;Ze++)Yn.setValue(z,"_gl_DrawID",Ze),Ge.render(fn[Ze]/De,ne[Ze])}else if(ot.isInstancedMesh)Ge.renderInstances(Nt,ze,ot.count);else if(ht.isInstancedBufferGeometry){let fn=ht._maxInstanceCount!==void 0?ht._maxInstanceCount:1/0,ne=Math.min(ht.instanceCount,fn);Ge.renderInstances(Nt,ze,ne)}else Ge.render(Nt,ze)};function ys(E,Z,ht,rt){nt!==null&&E.isNodeMaterial&&nt.setObject(rt,E),xe===!0&&xt.setState(E,ht,!1),E.transparent===!0&&E.side===Xn&&E.forceSinglePass===!1?(E.side=Rn,E.needsUpdate=!0,Ms(E,Z,rt),E.side=tr,E.needsUpdate=!0,Ms(E,Z,rt),E.side=Xn):Ms(E,Z,rt)}this.compile=function(E,Z,ht=null){ht===null&&(ht=E),nt!==null&&nt.renderStart(E,Z,ht),D=mt.get(ht),D.init(Z),C.push(D),ht.traverseVisible(function(ot){ot.isLight&&ot.layers.test(Z.layers)&&(D.pushLight(ot),ot.castShadow&&D.pushShadow(ot))}),E!==ht&&E.traverseVisible(function(ot){ot.isLight&&ot.layers.test(Z.layers)&&(D.pushLight(ot),ot.castShadow&&D.pushShadow(ot))}),D.setupLights(),nt!==null&&nt.updateLights(D.state.lightsArray),on=this.localClippingEnabled,xe=xt.init(this.clippingPlanes,on),xe===!0&&xt.setGlobalState(this.clippingPlanes,Z),nt!==null&&Ht.render(D.state.shadowsArray,ht,Z);let rt=new Set;return E.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;let Gt=ot.material;if(Gt)if(Array.isArray(Gt))for(let $t=0;$t<Gt.length;$t++){let zt=Gt[$t];ys(zt,ht,Z,ot),rt.add(zt)}else ys(Gt,ht,Z,ot),rt.add(Gt)}),D=C.pop(),nt!==null&&nt.renderEnd(),rt},this.compileAsync=function(E,Z,ht=null){let rt=this.compile(E,Z,ht);return new Promise(ot=>{function Gt(){if(rt.forEach(function($t){let Jt=ae.get($t).currentProgram;(Jt===void 0||Jt.isReady())&&rt.delete($t)}),rt.size===0){ot(E);return}setTimeout(Gt,10)}re.get("KHR_parallel_shader_compile")!==null?Gt():setTimeout(Gt,10)})};let Qn=null;function va(E){Qn&&Qn(E)}function Ma(){Fi.stop()}function vs(){Fi.start()}let Fi=new Lp;Fi.setAnimationLoop(va),typeof self<"u"&&Fi.setContext(self),this.setAnimationLoop=function(E){Qn=E,Pt.setAnimationLoop(E),E===null?Fi.stop():Fi.start()},Pt.addEventListener("sessionstart",Ma),Pt.addEventListener("sessionend",vs),this.render=function(E,Z){if(Z!==void 0&&Z.isCamera!==!0){Me("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(J===!0)return;nt!==null&&nt.renderStart(E,Z);let ht=Pt.enabled===!0&&Pt.isPresenting===!0,rt=Q!==null&&(Tt===null||ht)&&Q.begin(q,Tt);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Pt.enabled===!0&&Pt.isPresenting===!0&&(Q===null||Q.isCompositing()===!1)&&(Pt.cameraAutoUpdate===!0&&Pt.updateCamera(Z),Z=Pt.getCamera()),E.isScene===!0&&E.onBeforeRender(q,E,Z,Tt),D=mt.get(E,C.length),D.init(Z),D.state.textureUnits=de.getTextureUnits(),C.push(D),Ke.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?kt.setFromArrayCamera(Z):_e.setFromProjectionMatrix(Ke,_i,Z.reversedDepth),on=this.localClippingEnabled,xe=xt.init(this.clippingPlanes,on),N=Xt.get(E,v.length),N.init(),v.push(N),this.info.render.frame++,Pt.enabled===!0&&Pt.isPresenting===!0){let $t=q.xr.getDepthSensingMesh();$t!==null&&ba($t,Z,-1/0,q.sortObjects)}ba(E,Z,0,q.sortObjects),N.finish(),nt!==null&&nt.updateLights(D.state.lightsArray),q.sortObjects===!0&&N.sort(ve,cn),Cn=Pt.enabled===!1||Pt.isPresenting===!1||Pt.hasDepthSensing()===!1,Cn&&k.addToRenderList(N,E),this.info.autoReset===!0&&this.info.reset(),xe===!0&&xt.beginShadows();let ot=D.state.shadowsArray;if(Ht.render(ot,E,Z),xe===!0&&xt.endShadows(),(rt&&Q.hasRenderPass())===!1){let $t=N.opaque,zt=N.transmissive;if(D.setupLights(),Z.isArrayCamera){let Jt=Z.cameras;if(zt.length>0)for(let oe=0,pe=Jt.length;oe<pe;oe++){let fe=Jt[oe];Ji($t,zt,E,fe)}Cn&&k.render(E);for(let oe=0,pe=Jt.length;oe<pe;oe++){let fe=Jt[oe];Sa(N,E,fe,fe.viewport)}}else zt.length>0&&Ji($t,zt,E,Z),Cn&&k.render(E),Sa(N,E,Z)}Tt!==null&&ct===0&&(de.updateMultisampleRenderTarget(Tt),de.updateRenderTargetMipmap(Tt)),rt&&Q.end(q),E.isScene===!0&&E.onAfterRender(q,E,Z),Bt.resetDefaultState(),dt=-1,bt=null,C.pop(),C.length>0?(D=C[C.length-1],de.setTextureUnits(D.state.textureUnits),xe===!0&&xt.setGlobalState(q.clippingPlanes,D.state.camera)):D=null,v.pop(),v.length>0?N=v[v.length-1]:N=null,nt!==null&&nt.renderEnd()};function ba(E,Z,ht,rt){if(E.visible===!1)return;if(E.layers.test(Z.layers)){if(E.isGroup)ht=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(Z);else if(E.isLight)D.pushLight(E),E.castShadow&&D.pushShadow(E);else if(E.isSprite){let $t=Z.isArrayCamera?kt:_e;if(!E.frustumCulled||E.intersectsFrustum($t)){rt&&$e.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ke);let zt=At.update(E),Jt=E.material;Jt.visible&&N.push(E,zt,Jt,ht,$e.z,null,Z)}}else if(E.isMesh||E.isLine||E.isPoints){let $t=Z.isArrayCamera?kt:_e;if(!E.frustumCulled||E.intersectsFrustum($t)){let zt=At.update(E),Jt=E.material;if(rt&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),$e.copy(E.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),$e.copy(zt.boundingSphere.center)),$e.applyMatrix4(E.matrixWorld).applyMatrix4(Ke)),Array.isArray(Jt)){let oe=zt.groups;for(let pe=0,fe=oe.length;pe<fe;pe++){let Nt=oe[pe],Ee=Jt[Nt.materialIndex];Ee&&Ee.visible&&N.push(E,zt,Ee,ht,$e.z,Nt,Z)}}else Jt.visible&&N.push(E,zt,Jt,ht,$e.z,null,Z)}}}let Gt=E.children;for(let $t=0,zt=Gt.length;$t<zt;$t++)ba(Gt[$t],Z,ht,rt)}function Sa(E,Z,ht,rt){let{opaque:ot,transmissive:Gt,transparent:$t}=E;D.setupLightsView(ht),xe===!0&&xt.setGlobalState(q.clippingPlanes,ht),rt&&Ut.viewport(Et.copy(rt)),ot.length>0&&Bi(ot,Z,ht),Gt.length>0&&Bi(Gt,Z,ht),$t.length>0&&Bi($t,Z,ht),Ut.buffers.depth.setTest(!0),Ut.buffers.depth.setMask(!0),Ut.buffers.color.setMask(!0),Ut.setPolygonOffset(!1)}function Ji(E,Z,ht,rt){if((ht.isScene===!0?ht.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[rt.id]===void 0){let Nt=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");D.state.transmissionRenderTarget[rt.id]=new oi(1,1,{generateMipmaps:!0,type:Nt?Ui:Kn,minFilter:ms,samples:Math.max(4,ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ue.workingColorSpace})}let Gt=D.state.transmissionRenderTarget[rt.id],$t=rt.viewport||Et;Gt.setSize($t.z*q.transmissionResolutionScale,$t.w*q.transmissionResolutionScale);let zt=q.getRenderTarget(),Jt=q.getActiveCubeFace(),oe=q.getActiveMipmapLevel();q.setRenderTarget(Gt),q.getClearColor(_t),Zt=q.getClearAlpha(),Zt<1&&q.setClearColor(16777215,.5),q.clear(),Cn&&k.render(ht);let pe=q.toneMapping;q.toneMapping=qi;let fe=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),D.setupLightsView(rt),xe===!0&&xt.setGlobalState(q.clippingPlanes,rt),Bi(E,ht,rt),de.updateMultisampleRenderTarget(Gt),de.updateRenderTargetMipmap(Gt),re.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let Ee=0,ze=Z.length;Ee<ze;Ee++){let qe=Z[Ee],{object:Ge,geometry:fn,material:ne,group:Tn}=qe;if(ne.side===Xn&&Ge.layers.test(rt.layers)){let De=ne.side;ne.side=Rn,ne.needsUpdate=!0,wa(Ge,ht,rt,fn,ne,Tn),ne.side=De,ne.needsUpdate=!0,Nt=!0}}Nt===!0&&(de.updateMultisampleRenderTarget(Gt),de.updateRenderTargetMipmap(Gt))}q.setRenderTarget(zt,Jt,oe),q.setClearColor(_t,Zt),fe!==void 0&&(rt.viewport=fe),q.toneMapping=pe}function Bi(E,Z,ht){let rt=Z.isScene===!0?Z.overrideMaterial:null;for(let ot=0,Gt=E.length;ot<Gt;ot++){let $t=E[ot],{object:zt,geometry:Jt,group:oe}=$t,pe=$t.material;pe.allowOverride===!0&&rt!==null&&(pe=rt),zt.layers.test(ht.layers)&&wa(zt,Z,ht,Jt,pe,oe)}}function wa(E,Z,ht,rt,ot,Gt){nt!==null&&ot.isNodeMaterial&&nt.setObject(E,ot),E.onBeforeRender(q,Z,ht,rt,ot,Gt),E.modelViewMatrix.multiplyMatrices(ht.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),ot.onBeforeRender(q,Z,ht,rt,E,Gt),ot.transparent===!0&&ot.side===Xn&&ot.forceSinglePass===!1?(ot.side=Rn,ot.needsUpdate=!0,q.renderBufferDirect(ht,Z,rt,ot,E,Gt),ot.side=tr,ot.needsUpdate=!0,q.renderBufferDirect(ht,Z,rt,ot,E,Gt),ot.side=Xn):q.renderBufferDirect(ht,Z,rt,ot,E,Gt),E.onAfterRender(q,Z,ht,rt,ot,Gt)}function No(E){let Z=0;for(let ht of E)ht.texture!==null&&Z++;return Z}function Ms(E,Z,ht){Z.isScene!==!0&&(Z=dn);let rt=ae.get(E),ot=D.state.lights,Gt=D.state.shadowsArray,$t=ot.state.version,zt=vt.getParameters(E,ot.state,Gt,Z,ht,D.state.lightProbeGridArray),Jt=vt.getProgramCacheKey(zt),oe=rt.programs;rt.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?Z.environment:null,rt.fog=Z.fog;let pe=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;rt.envMap=L.get(E.envMap||rt.environment,pe),rt.envMapRotation=rt.environment!==null&&E.envMap===null?Z.environmentRotation:E.envMapRotation,oe===void 0&&(E.addEventListener("dispose",Fe),oe=new Map,rt.programs=oe,rt.programVariants=new Map);let fe=oe.get(Jt);if(fe!==void 0){if(rt.currentProgram===fe&&rt.lightsStateVersion===$t)return di(E,zt),fe}else zt.uniforms=vt.getUniforms(E),nt!==null&&E.isNodeMaterial&&nt.build(E,ht,zt),E.onBeforeCompile(zt,q),fe=vt.acquireProgram(zt,Jt),oe.set(Jt,fe),rt.uniforms=zt.uniforms;let Nt=rt.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Nt.clippingPlanes=xt.uniform),di(E,zt),rt.needsLights=Sr(E),rt.lightsStateVersion=$t,rt.needsLights&&(Nt.ambientLightColor.value=ot.state.ambient,Nt.lightProbe.value=ot.state.probe,Nt.sunLights.value=ot.state.sun,Nt.sunLightShadows.value=ot.state.sunShadow,Nt.directionalLights.value=ot.state.directional,Nt.directionalLightShadows.value=ot.state.directionalShadow,Nt.spotLights.value=ot.state.spot,Nt.spotLightShadows.value=ot.state.spotShadow,Nt.rectAreaLights.value=ot.state.rectArea,Nt.ltc_1.value=ot.state.rectAreaLTC1,Nt.ltc_2.value=ot.state.rectAreaLTC2,Nt.pointLights.value=ot.state.point,Nt.pointLightShadows.value=ot.state.pointShadow,Nt.hemisphereLights.value=ot.state.hemi,Nt.sunShadowMatrix.value=ot.state.sunShadowMatrix,Nt.sunShadowCascade.value=ot.state.sunShadowCascade,Nt.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,Nt.spotLightMatrix.value=ot.state.spotLightMatrix,Nt.spotLightMap.value=ot.state.spotLightMap,Nt.pointShadowMatrix.value=ot.state.pointShadowMatrix),rt.numLightProbeGrids=No(D.state.lightProbeGridArray),rt.currentProgram=fe,rt.uniformsList=null,fe}function Do(E,Z,ht,rt,ot){let Gt=ae.get(E),$t=Gt.currentProgram.id+","+rt+","+ot,zt=Gt.programVariants.get($t);return zt===void 0?(zt=Ms(E,Z,ht),Gt.programVariants.set($t,zt)):(Gt.currentProgram=zt,Gt.uniformsList=null,Gt.outputColorSpace=rt,Gt.toneMapping=ot),zt}function Si(E){if(E.uniformsList===null){let Z=E.currentProgram.getUniforms();E.uniformsList=xa.seqWithValue(Z.seq,E.uniforms)}return E.uniformsList}function di(E,Z){let ht=ae.get(E);ht.outputColorSpace=Z.outputColorSpace,ht.batching=Z.batching,ht.batchingColor=Z.batchingColor,ht.instancing=Z.instancing,ht.instancingColor=Z.instancingColor,ht.instancingMorph=Z.instancingMorph,ht.skinning=Z.skinning,ht.morphTargets=Z.morphTargets,ht.morphNormals=Z.morphNormals,ht.morphColors=Z.morphColors,ht.morphTargetsCount=Z.morphTargetsCount,ht.numClippingPlanes=Z.numClippingPlanes,ht.numIntersection=Z.numClipIntersection,ht.vertexAlphas=Z.vertexAlphas,ht.vertexTangents=Z.vertexTangents,ht.toneMapping=Z.toneMapping}function wi(E,Z,ht,rt,ot){Z.isScene!==!0&&(Z=dn),de.resetTextureUnits();let Gt=Z.fog,$t=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial?Z.environment:null,zt=Tt===null?q.outputColorSpace:Tt.isXRRenderTarget===!0?Tt.texture.colorSpace:Ue.workingColorSpace,Jt=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial&&!rt.envMap||rt.isMeshPhongMaterial&&!rt.envMap,oe=L.get(rt.envMap||$t,Jt),pe=rt.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,fe=!!ht.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),Nt=!!ht.morphAttributes.position,Ee=!!ht.morphAttributes.normal,ze=!!ht.morphAttributes.color,qe=qi;rt.toneMapped&&(Tt===null||Tt.isXRRenderTarget===!0)&&(qe=q.toneMapping);let Ge=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,fn=Ge!==void 0?Ge.length:0,ne=ae.get(rt),Tn=D.state.lights;if(xe===!0&&(on===!0||E!==bt)){let Qe=E===bt&&rt.id===dt;xt.setState(rt,E,Qe)}let De=!1,Yn=!1;rt.version===ne.__version?ne.needsLights&&ne.lightsStateVersion!==Tn.state.version||ot.isBatchedMesh&&ne.batching===!1||!ot.isBatchedMesh&&ne.batching===!0||ot.isBatchedMesh&&ne.batchingColor===!0&&ot._colorsTexture===null||ot.isBatchedMesh&&ne.batchingColor===!1&&ot._colorsTexture!==null||ot.isInstancedMesh&&ne.instancing===!1||!ot.isInstancedMesh&&ne.instancing===!0||ot.isSkinnedMesh&&ne.skinning===!1||!ot.isSkinnedMesh&&ne.skinning===!0||ot.isInstancedMesh&&ne.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&ne.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&ne.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&ne.instancingMorph===!1&&ot.morphTexture!==null||ne.envMap!==oe||rt.fog===!0&&ne.fog!==Gt||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==xt.numPlanes||ne.numIntersection!==xt.numIntersection)||ne.vertexAlphas!==pe||ne.vertexTangents!==fe||ne.morphTargets!==Nt||ne.morphNormals!==Ee||ne.morphColors!==ze||ne.morphTargetsCount!==fn||ne.numLightProbeGrids!==No(D.state.lightProbeGridArray)?De=!0:(ne.outputColorSpace!==zt||ne.toneMapping!==qe)&&(Yn=!0):(De=!0,ne.__version=rt.version);let Ze=ne.currentProgram;(De===!0||Yn===!0)&&(Ze=Yn===!0?Do(rt,Z,ot,zt,qe):Ms(rt,Z,ot),nt&&rt.isNodeMaterial&&nt.onUpdateProgram(rt,Ze,ne));let bs=!1,mn=!1,Ki=!1,Te=Ze.getUniforms(),gn=ne.uniforms;if(Ut.useProgram(Ze.program)&&(bs=!0,mn=!0,Ki=!0),rt.id!==dt&&(dt=rt.id,mn=!0),bs||bt!==E){Ut.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Te.setValue(z,"projectionMatrix",E.projectionMatrix),Te.setValue(z,"viewMatrix",E.matrixWorldInverse);let pn=Te.map.cameraPosition;pn!==void 0&&pn.setValue(z,qn.setFromMatrixPosition(E.matrixWorld)),ye.logarithmicDepthBuffer&&Te.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&Te.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),bt!==E&&(bt=E,mn=!0,Ki=!0)}if(ne.needsLights&&(Tn.state.sunShadowMap.length>0&&Te.setValue(z,"sunShadowMap",Tn.state.sunShadowMap,de),Tn.state.directionalShadowMap.length>0&&Te.setValue(z,"directionalShadowMap",Tn.state.directionalShadowMap,de),Tn.state.spotShadowMap.length>0&&Te.setValue(z,"spotShadowMap",Tn.state.spotShadowMap,de),Tn.state.pointShadowMap.length>0&&Te.setValue(z,"pointShadowMap",Tn.state.pointShadowMap,de)),ot.isSkinnedMesh){Te.setOptional(z,ot,"bindMatrix"),Te.setOptional(z,ot,"bindMatrixInverse");let Qe=ot.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),Te.setValue(z,"boneTexture",Qe.boneTexture,de))}ot.isBatchedMesh&&(Te.setOptional(z,ot,"batchingTexture"),Te.setValue(z,"batchingTexture",ot._matricesTexture,de),Te.setOptional(z,ot,"batchingIdTexture"),Te.setValue(z,"batchingIdTexture",ot._indirectTexture,de),Te.setOptional(z,ot,"batchingColorTexture"),ot._colorsTexture!==null&&Te.setValue(z,"batchingColorTexture",ot._colorsTexture,de));let ti=ht.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&it.update(ot,ht,Ze),(mn||ne.receiveShadow!==ot.receiveShadow)&&(ne.receiveShadow=ot.receiveShadow,Te.setValue(z,"receiveShadow",ot.receiveShadow)),(rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial)&&rt.envMap===null&&Z.environment!==null&&(gn.envMapIntensity.value=Z.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=Lv()),mn){if(Te.setValue(z,"toneMappingExposure",q.toneMappingExposure),ne.needsLights&&Pn(gn,Ki),Gt&&rt.fog===!0&&Ot.refreshFogUniforms(gn,Gt),Ot.refreshMaterialUniforms(gn,rt,Lt,Wt,D.state.transmissionRenderTarget[E.id]),ne.needsLights&&ne.numLightProbeGrids>0){let Qe=R,pn=0;for(let fi of D.state.lightProbeGridArray)fi.texture!==null&&(Qe.textures[pn]=fi.texture,Qe.min[pn]=fi.boundingBox.min,Qe.max[pn]=fi.boundingBox.max,Qe.resolution[pn]=fi.resolution,pn++);for(let fi in Qe)Qe[fi].length=pn;gn.probesSH.value=Qe.textures,gn.probesMin.value=Qe.min,gn.probesMax.value=Qe.max,gn.probesResolution.value=Qe.resolution}xa.upload(z,Si(ne),gn,de)}if(rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(xa.upload(z,Si(ne),gn,de),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&Te.setValue(z,"center",ot.center),Te.setValue(z,"modelViewMatrix",ot.modelViewMatrix),Te.setValue(z,"normalMatrix",ot.normalMatrix),Te.setValue(z,"modelMatrix",ot.matrixWorld),rt.uniformsGroups!==void 0){let Qe=rt.uniformsGroups;for(let pn=0,fi=Qe.length;pn<fi;pn++){let Ss=Qe[pn];ie.update(Ss,Ze),ie.bind(Ss,Ze)}}return Ze}function Pn(E,Z){E.ambientLightColor.needsUpdate=Z,E.lightProbe.needsUpdate=Z,E.sunLights.needsUpdate=Z,E.sunLightShadows.needsUpdate=Z,E.directionalLights.needsUpdate=Z,E.directionalLightShadows.needsUpdate=Z,E.pointLights.needsUpdate=Z,E.pointLightShadows.needsUpdate=Z,E.spotLights.needsUpdate=Z,E.spotLightShadows.needsUpdate=Z,E.rectAreaLights.needsUpdate=Z,E.hemisphereLights.needsUpdate=Z}function Sr(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return pt},this.getActiveMipmapLevel=function(){return ct},this.getRenderTarget=function(){return Tt},this.setRenderTargetTextures=function(E,Z,ht){let rt=ae.get(E);rt.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),ae.get(E.texture).__webglTexture=Z,ae.get(E.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:ht,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,Z){let ht=ae.get(E);ht.__webglFramebuffer=Z,ht.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(E,Z=0,ht=0){Tt=E,pt=Z,ct=ht;let rt=null,ot=!1,Gt=!1;if(E){let zt=ae.get(E);if(zt.__useDefaultFramebuffer!==void 0){Ut.bindFramebuffer(z.FRAMEBUFFER,zt.__webglFramebuffer),Et.copy(E.viewport),se.copy(E.scissor),be=E.scissorTest,Ut.viewport(Et),Ut.scissor(se),Ut.setScissorTest(be),dt=-1;return}else if(zt.__webglFramebuffer===void 0)de.setupRenderTarget(E);else if(zt.__hasExternalTextures)de.rebindTextures(E,ae.get(E.texture).__webglTexture,ae.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let pe=E.depthTexture;if(zt.__boundDepthTexture!==pe){if(pe!==null&&ae.has(pe)&&(E.width!==pe.image.width||E.height!==pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(E)}}let Jt=E.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(Gt=!0);let oe=ae.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(oe[Z])?rt=oe[Z][ht]:rt=oe[Z],ot=!0):E.samples>0&&de.useMultisampledRTT(E)===!1?rt=ae.get(E).__webglMultisampledFramebuffer:Array.isArray(oe)?rt=oe[ht]:rt=oe,Et.copy(E.viewport),se.copy(E.scissor),be=E.scissorTest}else Et.copy(jt).multiplyScalar(Lt).floor(),se.copy(ge).multiplyScalar(Lt).floor(),be=Ne;if(ht!==0&&(rt=st),Ut.bindFramebuffer(z.FRAMEBUFFER,rt)&&Ut.drawBuffers(E,rt),Ut.viewport(Et),Ut.scissor(se),Ut.setScissorTest(be),ot){let zt=ae.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+Z,zt.__webglTexture,ht)}else if(Gt){let zt=Z;for(let Jt=0;Jt<E.textures.length;Jt++){let oe=ae.get(E.textures[Jt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Jt,oe.__webglTexture,ht,zt)}}else if(E!==null&&ht!==0){let zt=ae.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,zt.__webglTexture,ht)}dt=-1};function Uo(E){let Z=ae.get(E);return(Z.__readFormat!==E.format||Z.__readType!==E.type)&&(Z.__readFormat=E.format,Z.__readType=E.type,Z.__formatReadable=ye.textureFormatReadable(E.format),Z.__typeReadable=ye.textureTypeReadable(E.type)),Z}this.readRenderTargetPixels=function(E,Z,ht,rt,ot,Gt,$t,zt=0){if(!(E&&E.isWebGLRenderTarget)){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Jt=ae.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&$t!==void 0&&(Jt=Jt[$t],Array.isArray(Jt)&&(Jt=Jt[0])),Jt){Ut.bindFramebuffer(z.FRAMEBUFFER,Jt);try{let oe=E.textures[zt],pe=oe.format,fe=oe.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+zt);let Nt=Uo(oe);if(Nt.__formatReadable===!1){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Nt.__typeReadable===!1){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=E.width-rt&&ht>=0&&ht<=E.height-ot&&z.readPixels(Z,ht,rt,ot,Ct.convert(pe),Ct.convert(fe),Gt)}finally{let oe=Tt!==null?ae.get(Tt).__webglFramebuffer:null;Ut.bindFramebuffer(z.FRAMEBUFFER,oe)}}},this.readRenderTargetPixelsAsync=async function(E,Z,ht,rt,ot,Gt,$t,zt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Jt=ae.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&$t!==void 0&&(Jt=Jt[$t],Array.isArray(Jt)&&(Jt=Jt[0])),Jt)if(Z>=0&&Z<=E.width-rt&&ht>=0&&ht<=E.height-ot){Ut.bindFramebuffer(z.FRAMEBUFFER,Jt);let oe=E.textures[zt],pe=oe.format,fe=oe.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+zt);let Nt=Uo(oe);if(Nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ee=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ee),z.bufferData(z.PIXEL_PACK_BUFFER,Gt.byteLength,z.STREAM_READ),z.readPixels(Z,ht,rt,ot,Ct.convert(pe),Ct.convert(fe),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let ze=Tt!==null?ae.get(Tt).__webglFramebuffer:null;Ut.bindFramebuffer(z.FRAMEBUFFER,ze);let qe=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await ip(z,qe,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Ee),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Gt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Ee),z.deleteSync(qe),Gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,Z=null,ht=0){let rt=Math.pow(2,-ht),ot=Math.floor(E.image.width*rt),Gt=Math.floor(E.image.height*rt),$t=Z!==null?Z.x:0,zt=Z!==null?Z.y:0;de.setTexture2D(E,0),z.copyTexSubImage2D(z.TEXTURE_2D,ht,0,0,$t,zt,ot,Gt),Ut.unbindTexture()},this.copyTextureToTexture=function(E,Z,ht=null,rt=null,ot=0,Gt=0){let $t,zt,Jt,oe,pe,fe,Nt,Ee,ze,qe=E.isCompressedTexture?E.mipmaps[Gt]:E.image;if(ht!==null)$t=ht.max.x-ht.min.x,zt=ht.max.y-ht.min.y,Jt=ht.isBox3?ht.max.z-ht.min.z:1,oe=ht.min.x,pe=ht.min.y,fe=ht.isBox3?ht.min.z:0;else{let Te=Math.pow(2,-ot);$t=Math.floor(qe.width*Te),zt=Math.floor(qe.height*Te),E.isDataArrayTexture?Jt=qe.depth:E.isData3DTexture?Jt=Math.floor(qe.depth*Te):Jt=1,oe=0,pe=0,fe=0}rt!==null?(Nt=rt.x,Ee=rt.y,ze=rt.z):(Nt=0,Ee=0,ze=0);let Ge=Ct.convert(Z.format),fn=Ct.convert(Z.type),ne;Z.isData3DTexture?(de.setTexture3D(Z,0),ne=z.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(de.setTexture2DArray(Z,0),ne=z.TEXTURE_2D_ARRAY):(de.setTexture2D(Z,0),ne=z.TEXTURE_2D),Ut.activeTexture(z.TEXTURE0),Ut.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,Z.flipY),Ut.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),Ut.pixelStorei(z.UNPACK_ALIGNMENT,Z.unpackAlignment);let Tn=Ut.getParameter(z.UNPACK_ROW_LENGTH),De=Ut.getParameter(z.UNPACK_IMAGE_HEIGHT),Yn=Ut.getParameter(z.UNPACK_SKIP_PIXELS),Ze=Ut.getParameter(z.UNPACK_SKIP_ROWS),bs=Ut.getParameter(z.UNPACK_SKIP_IMAGES);Ut.pixelStorei(z.UNPACK_ROW_LENGTH,qe.width),Ut.pixelStorei(z.UNPACK_IMAGE_HEIGHT,qe.height),Ut.pixelStorei(z.UNPACK_SKIP_PIXELS,oe),Ut.pixelStorei(z.UNPACK_SKIP_ROWS,pe),Ut.pixelStorei(z.UNPACK_SKIP_IMAGES,fe);let mn=E.isDataArrayTexture||E.isData3DTexture,Ki=Z.isDataArrayTexture||Z.isData3DTexture;if(E.isDepthTexture){let Te=ae.get(E),gn=ae.get(Z),ti=ae.get(Te.__renderTarget),Qe=ae.get(gn.__renderTarget);Ut.bindFramebuffer(z.READ_FRAMEBUFFER,ti.__webglFramebuffer),Ut.bindFramebuffer(z.DRAW_FRAMEBUFFER,Qe.__webglFramebuffer);for(let pn=0;pn<Jt;pn++)mn&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ae.get(E).__webglTexture,ot,fe+pn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ae.get(Z).__webglTexture,Gt,ze+pn)),z.blitFramebuffer(oe,pe,oe+$t,pe+zt,Nt,Ee,Nt+$t,Ee+zt,z.DEPTH_BUFFER_BIT,z.NEAREST);Ut.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(ot!==0||E.isRenderTargetTexture||ae.has(E)){let Te=ae.get(E),gn=ae.get(Z);Ut.bindFramebuffer(z.READ_FRAMEBUFFER,W),Ut.bindFramebuffer(z.DRAW_FRAMEBUFFER,ut);for(let ti=0;ti<Jt;ti++)mn?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Te.__webglTexture,ot,fe+ti):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Te.__webglTexture,ot),Ki?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,gn.__webglTexture,Gt,ze+ti):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,gn.__webglTexture,Gt),ot!==0?z.blitFramebuffer(oe,pe,oe+$t,pe+zt,Nt,Ee,Nt+$t,Ee+zt,z.COLOR_BUFFER_BIT,z.NEAREST):Ki?z.copyTexSubImage3D(ne,Gt,Nt,Ee,ze+ti,oe,pe,$t,zt):z.copyTexSubImage2D(ne,Gt,Nt,Ee,oe,pe,$t,zt);Ut.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ki?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(ne,Gt,Nt,Ee,ze,$t,zt,Jt,Ge,fn,qe.data):Z.isCompressedArrayTexture?z.compressedTexSubImage3D(ne,Gt,Nt,Ee,ze,$t,zt,Jt,Ge,qe.data):z.texSubImage3D(ne,Gt,Nt,Ee,ze,$t,zt,Jt,Ge,fn,qe):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Gt,Nt,Ee,$t,zt,Ge,fn,qe.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Gt,Nt,Ee,qe.width,qe.height,Ge,qe.data):z.texSubImage2D(z.TEXTURE_2D,Gt,Nt,Ee,$t,zt,Ge,fn,qe);Ut.pixelStorei(z.UNPACK_ROW_LENGTH,Tn),Ut.pixelStorei(z.UNPACK_IMAGE_HEIGHT,De),Ut.pixelStorei(z.UNPACK_SKIP_PIXELS,Yn),Ut.pixelStorei(z.UNPACK_SKIP_ROWS,Ze),Ut.pixelStorei(z.UNPACK_SKIP_IMAGES,bs),Gt===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&z.generateMipmap(ne),Ut.unbindTexture()},this.initRenderTarget=function(E){ae.get(E).__webglFramebuffer===void 0&&de.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?de.setTextureCube(E,0):E.isData3DTexture?de.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?de.setTexture2DArray(E,0):de.setTexture2D(E,0),Ut.unbindTexture()},this.resetState=function(){pt=0,ct=0,Tt=null,Ut.reset(),Bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ue._getUnpackColorSpace()}};var Vp={type:"change"},ed={type:"start"},Xp={type:"end"},nh=new qs,Wp=new si,Dv=Math.cos(70*Bu.DEG2RAD),En=new G,$n=2*Math.PI,He={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},td=1e-6,ih=class extends yo{constructor(t,e=null){super(t,e),this.state=He.NONE,this.target=new G,this.cursor=new G,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:js.ROTATE,MIDDLE:js.DOLLY,RIGHT:js.PAN},this.touches={ONE:Qs.ROTATE,TWO:Qs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new G,this._lastQuaternion=new ai,this._lastTargetPosition=new G,this._quat=new ai().setFromUnitVectors(t.up,new G(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ua,this._sphericalDelta=new ua,this._scale=1,this._panOffset=new G,this._rotateStart=new te,this._rotateEnd=new te,this._rotateDelta=new te,this._panStart=new te,this._panEnd=new te,this._panDelta=new te,this._dollyStart=new te,this._dollyEnd=new te,this._dollyDelta=new te,this._dollyDirection=new G,this._mouse=new te,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ov.bind(this),this._onPointerDown=Uv.bind(this),this._onPointerUp=Fv.bind(this),this._onContextMenu=Wv.bind(this),this._onMouseWheel=zv.bind(this),this._onKeyDown=Hv.bind(this),this._onTouchStart=Gv.bind(this),this._onTouchMove=Vv.bind(this),this._onMouseDown=Bv.bind(this),this._onMouseMove=kv.bind(this),this._interceptControlDown=Xv.bind(this),this._interceptControlUp=qv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=He.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Vp),this.update(),this.state=He.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;En.copy(e).sub(this.target),En.applyQuaternion(this._quat),this._spherical.setFromVector3(En),this.autoRotate&&this.state===He.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=$n:n>Math.PI&&(n-=$n),s<-Math.PI?s+=$n:s>Math.PI&&(s-=$n),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(En.setFromSpherical(this._spherical),En.applyQuaternion(this._quatInverse),e.copy(this.target).add(En),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let l=En.length();a=this._clampDistance(l*this._scale);let h=l-a;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),r=!!h}else if(this.object.isOrthographicCamera){let l=new G(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=h!==this.object.zoom;let u=new G(this._mouse.x,this._mouse.y,0);u.unproject(this.object),this.object.position.sub(u).add(l),this.object.updateMatrixWorld(),a=En.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(nh.origin.copy(this.object.position),nh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(nh.direction))<Dv?this.object.lookAt(this.target):(Wp.setFromNormalAndCoplanarPoint(this.object.up,this.target),nh.intersectPlane(Wp,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>td||8*(1-this._lastQuaternion.dot(this.object.quaternion))>td||this._lastTargetPosition.distanceToSquared(this.target)>td?(this.dispatchEvent(Vp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?$n/60*this.autoRotateSpeed*t:$n/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){En.setFromMatrixColumn(e,0),En.multiplyScalar(-t),this._panOffset.add(En)}_panUp(t,e){this.screenSpacePanning===!0?En.setFromMatrixColumn(e,1):(En.setFromMatrixColumn(e,0),En.crossVectors(this.object.up,En)),En.multiplyScalar(t),this._panOffset.add(En)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;En.copy(s).sub(this.target);let r=En.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,l=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft($n*this._rotateDelta.x/e.clientHeight),this._rotateUp($n*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp($n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-$n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft($n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-$n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft($n*this._rotateDelta.x/e.clientHeight),this._rotateUp($n*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,l=(t.pageY+e.y)*.5;this._updateZoomParameters(a,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new te,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Uv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Ov(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Fv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Xp),this.state=He.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Bv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case js.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=He.DOLLY;break;case js.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=He.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=He.ROTATE}break;case js.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=He.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=He.PAN}break;default:this.state=He.NONE}this.state!==He.NONE&&this.dispatchEvent(ed)}function kv(i){switch(this.state){case He.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case He.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case He.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function zv(i){this.enabled===!1||this.enableZoom===!1||this.state!==He.NONE||(i.preventDefault(),this.dispatchEvent(ed),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Xp))}function Hv(i){this.enabled!==!1&&this._handleKeyDown(i)}function Gv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Qs.ROTATE:if(this.enableRotate===!1){this.state=He.NONE;break}this._handleTouchStartRotate(i),this.state=He.TOUCH_ROTATE;break;case Qs.PAN:if(this.enablePan===!1){this.state=He.NONE;break}this._handleTouchStartPan(i),this.state=He.TOUCH_PAN;break;default:this.state=He.NONE}break;case 2:switch(this.touches.TWO){case Qs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=He.TOUCH_DOLLY_PAN;break;case Qs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=He.TOUCH_DOLLY_ROTATE;break;default:this.state=He.NONE}break;default:this.state=He.NONE}this.state!==He.NONE&&this.dispatchEvent(ed)}function Vv(i){switch(this._trackPointer(i),this.state){case He.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case He.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case He.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case He.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=He.NONE}}function Wv(i){this.enabled!==!1&&i.preventDefault()}function Xv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function qv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Yv=`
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
.grleg .grlf>summary{cursor:pointer;font-size:12.5px;color:#666;text-decoration:underline;margin:2px 0}`;function Je(i,t){let e=i*374761393+t*668265263;return e=(e^e>>>13)*1274126177,((e^e>>>16)>>>0)/4294967295}function jn(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),l=r*r*(3-2*r),h=Je(e,n),u=Je(e+1,n),f=Je(e,n+1),p=Je(e+1,n+1);return h+(u-h)*a+(f-h)*l+(h-u-f+p)*a*l}function ui(i,t,e=5){let n=0,s=.5,r=1;for(let a=0;a<e;a++)n+=s*jn(i*r,t*r),r*=2.03,s*=.5;return n}function Zv(i,t,e=4){let n=0,s=.5,r=1;for(let a=0;a<e;a++){let l=1-Math.abs(jn(i*r,t*r)*2-1);n+=s*l*l,r*=2.1,s*=.5}return n}var Re=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},yn=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e];function Jv(i,t){let[e,n,s]=i.map(y=>y/255),r=Math.max(e,n,s),a=Math.min(e,n,s),l=(r+a)/2,h=0,u=0,f=r-a;f>1e-6&&(h=l>.5?f/(2-r-a):f/(r+a),u=r===e?(n-s)/f+(n<s?6:0):r===n?(s-e)/f+2:(e-n)/f+4,u/=6),h=Math.min(1,h*1.5+.08),l=t?Math.min(.36,Math.max(.24,l)):Math.min(.62,Math.max(.42,l));let p=l<.5?l*(1+h):l+h-l*h,g=2*l-p,d=y=>(y=(y+1)%1,y<1/6?g+(p-g)*6*y:y<.5?p:y<2/3?g+(p-g)*(2/3-y)*6:g);return[d(u+1/3)*255,d(u)*255,d(u-1/3)*255]}var sh=new Map;function _s(i){let t=0;for(let e=0;e<i.hn.length;e+=97)t+=i.hn[e]*(e+1);return(i.dataView&&i.place?"dv|":i.plain&&i.place?"pl|":"")+(i.place&&window.gsmNoRef?"nr|":"")+i.VX+","+i.VY+","+i.notes.length+","+t.toFixed(4)+","+i.notes.map(e=>e.k+":"+e.e+":"+Math.round(e.x)+":"+Math.round(e.y)).join(";")}function Lo(i,t){if(!document.getElementById("gsm-relcss")){let o=document.createElement("style");o.id="gsm-relcss",o.textContent=Yv,document.head.appendChild(o)}let e=t.VX,n=t.VY,s=t.CX,r=t.CY,a=(e-1)*s,l=(n-1)*r,h=58,u=.45,f=t.place||null,p=f&&!t.dataView?f:null,g=!!(f&&!p),d=document.createElement("div");d.className="grel pnet",i.appendChild(d);let y=document.createElement("div");y.className="lbs",d.appendChild(y);let T=document.createElement("div");T.className="attr",T.style.display="none",T.textContent="Imagery \xA9 Esri, Maxar, Earthstar Geographics, and the GIS User Community \xB7 Powered by Esri",d.appendChild(T);let _=document.createElement("div");_.className="busy",_.textContent="Building the landscape\u2026",d.appendChild(_);let x=document.createElement("div");x.className="grbrand",x.innerHTML="<b>THE BEAR CANYON METHOD</b> \xB7 BY OPERATIONAL COHERENCE",i.appendChild(x);let b=document.createElement("div");b.className="grleg",i.appendChild(b);function P(o,c,m){let M=Math.max(0,Math.min(e-1.001,c/s)),S=Math.max(0,Math.min(n-1.001,m/r)),A=M|0,I=S|0,B=M-A,F=S-I,U=(O,Y)=>o[Y*e+O];return U(A,I)*(1-B)*(1-F)+U(A+1,I)*B*(1-F)+U(A,I+1)*(1-B)*F+U(A+1,I+1)*B*F}let R=12,N=28,D=24,v=65,C=(t.notes||[]).filter(o=>o.e!=null),Q=(o,c)=>{let m=1e9;for(let M of C){let S=(M.x-o)**2+(M.y-c)**2;S<m&&(m=S)}return Math.sqrt(m)},q=220,J=Math.max(2,Math.round(q*l/a)),nt=new Float32Array(q*J);if(!p&&C.length)for(let o=0;o<J;o++)for(let c=0;c<q;c++)nt[o*q+c]=Q(c/(q-1)*a,o/(J-1)*l);let st=(o,c)=>{let m=Math.max(0,Math.min(q-1.001,o/a*(q-1))),M=Math.max(0,Math.min(J-1.001,c/l*(J-1))),S=m|0,A=M|0,I=m-S,B=M-A,F=(U,O)=>nt[O*q+U];return F(S,A)*(1-I)*(1-B)+F(S+1,A)*I*(1-B)+F(S,A+1)*(1-I)*B+F(S+1,A+1)*I*B},W=(o,c)=>p||!C.length?1:1-Re(R,N,st(o,c)),ut=(o,c)=>p||!C.length?1:1-Re(D,v,st(o,c)),pt=0;if(!p)if(t.__hneu!=null)pt=t.__hneu;else{let o=Array.from(t.hn).sort((c,m)=>c-m);pt=o[o.length>>1]}let ct=(o,c)=>{let m=P(t.hn,o,c)*h;if(p)return m;let M=ut(o,c);return M>.999?m:m*M+(pt*h+(ui(o*.02+40,c*.02-9,3)-.5)*9)*(1-M)},Tt=p?156543.03392*Math.cos(Math.atan(Math.sinh(Math.PI*(1-2*(p.Y0+l/2/p.k)/256))))/p.k:1,dt=p&&p.elev&&p.elev.hi>p.elev.lo?(p.elev.hi-p.elev.lo)/Tt:0,bt=dt?Math.max(1,Math.min(2.5,140/dt)):2.5,Et=bt>1.05?"with heights exaggerated "+Math.round(bt*10)/10+"\xD7 so its slopes and benches show":"true to scale";function se(o,c){let m=Math.floor(o),M=Math.floor(c),S=9,A=9,I=0;for(let B=-1;B<=1;B++)for(let F=-1;F<=1;F++){let U=m+B,O=M+F,Y=U+Je(U,O)-o,V=O+Je(O+71,U+13)-c,X=Y*Y+V*V;X<S?(A=S,S=X,I=Je(U+5,O+3)):X<A&&(A=X)}return[Math.sqrt(S),Math.sqrt(A),I]}let be=6,_t=(o,c,m)=>{let M=m/be+o*.025-c*.012+(ui(o*.05+11,c*.05,3)-.5)*1.8;return M+.3*Math.sin(M*2.1+1.3)+.12*Math.sin(M*4.7)};function Zt(o,c){if(p)return p.elev?p.elev(o,c)/Tt*bt:0;let m=.6,M=(ct(o+m,c)-ct(o-m,c))/(2*m),S=(ct(o,c+m)-ct(o,c-m))/(2*m),A=Math.hypot(M,S),I=Re(.25,1.1,A),B=A>1e-4?-S/A:1,F=A>1e-4?M/A:0,U=o*B+c*F,O=(o*M+c*S)/(A||1),Y=(Zv(U*.18+jn(o*.04,c*.04)*2,O*.025,3)-.4)*1.6*I,V=ct(o,c),X=_t(o,c,V),$=Math.floor(X),et=X-$,H=.2+.8*Re(.55,.7,Je($+77,31)*.6+jn(o*.035+$*1.7,c*.035-$*.9)*.7),ft=Re(.5,1.25,A)*Re(.2,.45,ui(U*.07+$*3.7,O*.05+5,3)),wt=(Re(.68,.9,et)-et+.29)*be*.95*ft*H;return V+Y*(1-.5*ft)+wt+(ui(o*.08+3,c*.08+7,4)-.5)*1.1*(1-.8*ft)+(ui(o*.35,c*.35,3)-.5)*.3*(1-.6*ft)}let ee=p?2:3,Wt=ee*(e-1)+1,Lt=ee*(n-1)+1,ve=_s(t),cn=sh.has(ve),jt=sh.get(ve)||{},ge=jt.hGrid||new Float32Array(Wt*Lt),Ne=1e9;if(!jt.hGrid)for(let o=0;o<Lt;o++)for(let c=0;c<Wt;c++){let m=Zt(c/(Wt-1)*a,o/(Lt-1)*l);ge[o*Wt+c]=m}for(let o=0;o<ge.length;o++)ge[o]<Ne&&(Ne=ge[o]);jt.hGrid=ge,sh.set(ve,jt);let _e=Ne-7;function kt(o,c){let m=Math.max(0,Math.min(Wt-1.001,o/a*(Wt-1))),M=Math.max(0,Math.min(Lt-1.001,c/l*(Lt-1))),S=m|0,A=M|0,I=m-S,B=M-A,F=(U,O)=>ge[O*Wt+U];return F(S,A)*(1-I)*(1-B)+F(S+1,A)*I*(1-B)+F(S,A+1)*(1-I)*B+F(S+1,A+1)*I*B}let xe=t.emo.length,on=t.emo.map(o=>/accept/i.test(o[0])?0:/indiff/i.test(o[0])?1:/distrust/i.test(o[0])?2:/aggress/i.test(o[0])?3:4),Ke=on.indexOf(4),qn=t.notes.filter(o=>o.e!=null),$e=t.emo.map((o,c)=>Jv(o[1],c===Ke)),dn=on.indexOf(1),Cn=[];if(dn>=0&&!p){let o=qn.filter(S=>S.e===dn),c=o.map((S,A)=>A),m=S=>c[S]===S?S:c[S]=m(c[S]),M=[];for(let S=0;S<o.length;S++)for(let A=S+1;A<o.length;A++)M.push([Math.hypot(o[S].x-o[A].x,o[S].y-o[A].y),S,A]);M.sort((S,A)=>S[0]-A[0]).forEach(([S,A,I])=>{S>95||m(A)===m(I)||(c[m(A)]=m(I),Cn.push([o[A].x,o[A].y,o[I].x,o[I].y]))})}let zn=(o,c)=>{let m=0;return Cn.forEach(([M,S,A,I])=>{let B=A-M,F=I-S,U=Math.max(0,Math.min(1,((o-M)*B+(c-S)*F)/(B*B+F*F||1))),O=(M+U*B-o)**2+(S+U*F-c)**2;m+=2.4*Math.exp(-O/(2*8*8))}),m},z={w:150};z.h=Math.round(z.w*l/a),z.a=new Float32Array(z.w*z.h*(xe+3));for(let o=0;o<z.h;o++)for(let c=0;c<z.w;c++){let m=c/(z.w-1)*a,M=o/(z.h-1)*l,S=new Float32Array(xe),A=(o*z.w+c)*(xe+3);qn.forEach(et=>{S[et.e]+=Math.exp(-((et.x-m)**2+(et.y-M)**2)/(2*26*26))}),Cn.length&&(S[dn]+=zn(m,M));let I=0,B=0;for(let et=0;et<xe;et++){let H=(S[et]*(et===Ke?1.6:1))**2.2;z.a[A+et]=H,B+=H,I+=S[et]}for(let et=0;et<xe;et++)z.a[A+et]/=B||1;z.a[A+xe]=Re(.04,.5,I),z.a[A+xe+2]=Cn.length?Re(.9,2,zn(m,M)):0;let F=[...S.keys()].sort((et,H)=>S[H]-S[et]),U=F[0],O=F[1],Y=S[U],V=S[O];z.a[A+xe+1]=Math.abs(on[U]-on[O])<2||on[U]===1||on[O]===1||V<.03?0:Re(.22,.42,V/(Y+V));let X=-1,$=0;if(qn.forEach(et=>{let H=Math.exp(-((et.x-m)**2+(et.y-M)**2)/128);H>$&&($=H,X=et.e)}),X>=0){let et=Re(.25,.7,$)*(1-z.a[A+X]);if(et>.001){for(let H=0;H<xe;H++)z.a[A+H]=z.a[A+H]*(1-et)+(H===X?et:0);z.a[A+xe+1]*=1-et,X!==dn&&(z.a[A+xe+2]*=1-et),z.a[A+xe]=Math.max(z.a[A+xe],et)}}{let et=W(m,M);z.a[A+xe]*=et,z.a[A+xe+1]*=et}}function Hn(o,c){let m=Math.min(z.w-1.001,o/a*(z.w-1)),M=Math.min(z.h-1.001,c/l*(z.h-1)),S=m|0,A=M|0,I=m-S,B=M-A,F=(Y,V,X)=>z.a[(V*z.w+Y)*(xe+3)+X],U=Y=>F(S,A,Y)*(1-I)*(1-B)+F(S+1,A,Y)*I*(1-B)+F(S,A+1,Y)*(1-I)*B+F(S+1,A+1,Y)*I*B,O=[0,0,0];for(let Y=0;Y<xe;Y++){let V=U(Y);O=[O[0]+$e[Y][0]*V,O[1]+$e[Y][1]*V,O[2]+$e[Y][2]*V]}return[O,U(xe),U(xe+1),U(xe+2)]}let re=p?2560:1600,ye=Math.round(re*l/a),Ut=t.__into||null,Ye=Ut?Ut.tcv:jt.tcv||document.createElement("canvas");!Ut&&!jt.tcv&&(Ye.width=re,Ye.height=ye);let ae=p?null:Ut?Ut.ncv:jt.ncv||document.createElement("canvas");ae&&!Ut&&!jt.ncv&&(ae.width=re,ae.height=ye);let de=p?null:Ut?Ut.mcv:jt.mcv||document.createElement("canvas");de&&!Ut&&!jt.mcv&&(de.width=re,de.height=ye);let L=ee,w=Math.floor((Wt-1)/L)+1,at=Math.floor((Lt-1)/L)+1,At=jt.hao||new Float32Array(w*at);if(!p&&!jt.hao)for(let o=0;o<at;o++)for(let c=0;c<w;c++){let m=Math.min(a,c*L/(Wt-1)*a),M=Math.min(l,o*L/(Lt-1)*l),S=kt(m,M),A=0;for(let I=0;I<8;I++){let B=I*Math.PI/4+.3,F=Math.cos(B),U=Math.sin(B),O=0;for(let Y of[1.5,3,5,8,12,17,24]){let V=m+F*Y,X=M+U*Y;if(V<0||X<0||V>a||X>l)break;O=Math.max(O,(kt(V,X)-S)/Y)}A+=O/Math.sqrt(1+O*O)}At[o*w+c]=A/8}p||(jt.hao=At);let vt=(o,c)=>{let m=Math.max(0,Math.min(w-1.001,o/a*(Wt-1)/L)),M=Math.max(0,Math.min(at-1.001,c/l*(Lt-1)/L)),S=m|0,A=M|0,I=m-S,B=M-A,F=(U,O)=>At[O*w+U];return F(S,A)*(1-I)*(1-B)+F(S+1,A)*I*(1-B)+F(S,A+1)*(1-I)*B+F(S+1,A+1)*I*B};function Ot(o,c,m){c=c||[[0,0,re,ye]],m=m||{};let M=Ye.getContext("2d"),S=m.img||(m.img=M.createImageData(re,ye)),A=S.data,I=o&&o.data,B=ae?m.DT||(m.DT=new Float32Array(re*ye)):null,F=ae?m.RW||(m.RW=new Uint8Array(re*ye)):null,U=[98,108,62],O=[140,134,86],Y=[124,96,66],V=[86,68,50],X=[122,118,112],$=[168,160,148],et=Rt=>.3*Rt[0]+.59*Rt[1]+.11*Rt[2],H=[184,170,150],ft=[176,144,126],wt=[150,146,140],Vt=[158,156,108],tt=[104,96,88],lt=[150,138,94],gt=[100,112,64],Mt=[66,80,50],St=[142,98,70],Dt=[100,74,56],Yt=[170,156,138];for(let Rt of c)for(let he=Rt[1];he<Rt[3];he++)for(let Ce=Rt[0];Ce<Rt[2];Ce++){let ue=Ce/(re-1)*a,ce=he/(ye-1)*l,Be=a/re*1.5,Nn=kt(ue,ce),Dn=(kt(ue+Be,ce)-kt(ue-Be,ce))/(2*Be),Pe=(kt(ue,ce+Be)-kt(ue,ce-Be))/(2*Be),rn=Math.hypot(Dn,Pe),ei=kt(ue+3*Be,ce)+kt(ue-3*Be,ce)+kt(ue,ce+3*Be)+kt(ue,ce-3*Be)-4*Nn,Hi=ui(ue*.08,ce*.08,4),Rh=jn(ue*1.7,ce*1.7),Jo=Je(Ce,he),Oa=ui(ue*.05+9,ce*.05,4),Fa=Re(.55,1.15,rn+(Hi-.5)*.5),Ba=p?1:W(ue,ce),pi=Fa*Ba,hr=Math.min(1,Re(.25,.55,rn+(Hi-.5)*.6)*(1-pi)+Fa*(1-Ba)*.85),[Ch,Nm,Nr,Ud]=Hn(ue,ce);p&&(Nr=0);let Fs,Ko,ka,Od=0,$o=0;if(p)Fs=yn(U,O,Re(.35,.75,Oa)),Ko=yn(Y,V,Re(-.2,-.9,Nn/h)*.8),ka=yn(X,$,Rh*.7).map(un=>un*(.92+.08*jn(ue*.6,ce*.6)));else{let un=Math.max(pi,Nr),Bs=Math.min(1,hr+Re(-.4,-1,Nn/h)*.5*(1-pi));if(ka=Ko=Fs=[0,0,0],un>.003){let ks=rn>1e-4?-Pe/rn:1,es=rn>1e-4?Dn/rn:0,mi=ue*ks+ce*es,Ur=(ue*Dn+ce*Pe)/(rn||1),Or=_t(ue,ce,ct(ue,ce)),ur=Or*3,gi=Math.floor(Or),Fd=ur-Math.floor(ur),Bd=Je(gi+300,17),Fm=Re(.45,.6,Or-gi)*(1-Re(.9,.97,Or-gi)),Bm=Bd<.42?yn(H,wt,Je(gi+9,4)*.5):Bd<.75?yn(ft,H,Je(gi+2,8)*.6):yn(wt,ft,Je(gi+5,1)*.4),kd=Re(.78,.98,Fd),zd=1-Re(0,.07,Fd),[km,zm]=se(mi*.42+ur*.35,ur*.9+mi*.05),Ih=1-Re(.015,.09,zm-km),Hd=(1-Re(0,.06,Math.abs(Math.sin(mi*.55+(jn(ue*.2,ce*.2)-.5)*4))))*Re(.55,.75,Je(gi+40,2)),Hm=Re(.62,.72,ui(ue*.22+40,ce*.22,3))*(1-Ih)*.4,Gm=Re(.62,.82,jn(mi*1.1,Ur*.07+gi*.3))*.3,Gd=ui(ue*2.2,ce*2.2,3)-.5;ka=yn(yn(Bm,Vt,Hm),tt,Math.max(Gm,Ih*.2,Hd*.15,kd*.2,Fm*.22)).map(Vm=>Vm*(1+Gd*.1)*(1+zd*.04)),Od=(-.32*kd+.08*zd-.45*Ih-.25*Hd+.36*Gd)*.3}if(Bs>.003&&pi<.997){let[ks,,es]=se(ue*1.6,ce*1.6),mi=Re(.3,.16,ks)*Re(.62,.75,es);Ko=yn(yn(St,Dt,Re(-.2,-.9,Nn/h)*.8+(jn(ue*.3,ce*.3)-.5)*.5),Yt.map(Ur=>Ur*(.8+.25*es)),mi*.55),$o+=.1*mi*Bs}if(Bs<.997&&pi<.997){let ks=jn(ue*6.5,ce*6.5)*.65+jn(ue*13.1,ce*13.1)*.35,es=ui(ue*.6+7,ce*.6-3,2);Fs=yn(yn(gt,lt,Re(.3,.7,Oa)),Mt,Re(.55,.85,es)*.3).map(gi=>gi*(.94+.12*ks)),$o+=(.06*(ks-.5)+.08*(es-.5))*(1-Bs);let mi=jn(ue*22+jn(ue*3,ce*3)*2,ce*5.5)-.5,Ur=Re(.62,.74,ui(ue*.18-13,ce*.18+5,3))*(1-Re(.4,.75,Oa)),Or=Re(.5,.72,ui(ue*.035+21,ce*.035-4,3)),ur=Re(.55,.8,Je(Ce*3+1,he*7+2));Fs=yn(Fs.map(gi=>gi*(1+mi*.14)),yn(St,Yt,.35+ur*.35),Ur*.7),Fs=yn(Fs,[92,78,58],Or*.35*(.6+.4*jn(ue*2.5,ce*2.5))),$o+=(mi*.05+ur*Ur*.08)*(1-Bs)}}let Ph=(he*re+Ce)*4,Un=I?[I[Ph],I[Ph+1],I[Ph+2]]:yn(yn(Fs,Ko,hr+Re(-.4,-1,Nn/h)*.5*(1-pi)),ka,pi),Dm=I?1:p?.93+.14*Jo:.96+.08*Jo;Un=Un.map(un=>un*Dm);let Dr=Math.max(-.28,Math.min(.18,-ei*(p?.5:.11)));if(!p){Dr=Math.max(-.42,Dr*.7-vt(ue,ce)*.5);let un=kt(ue+Be,ce)+kt(ue-Be,ce)+kt(ue,ce+Be)+kt(ue,ce-Be)-4*Nn;Dr+=Math.min(.1,Math.max(0,-un-.02)*.6)*Re(.15,.5,rn)}if(Un=Un.map(un=>un*(1+Dr)),p){let un=(kt(ue+Be,ce)-kt(ue-Be,ce))/(2*Be),Bs=(kt(ue,ce+Be)-kt(ue,ce-Be))/(2*Be),ks=Math.hypot(un,Bs,1),es=((un+Bs)*.7071+1)*.7071/ks/.7071-1;Un=Un.map(mi=>Math.min(255,mi*(1+Math.max(-.45,Math.min(.3,es*.9)))))}Nr>.01&&(Un=yn(Un,ka.map(un=>un*(1+Dr)),Nr*.85));let Um=et(Un),Om=et(Ch)||1;Un=yn(Un,p?Ch:Ch.map(un=>Math.min(255,un*Um/Om*1.05)),(p?t.plain?0:.42:u)*Nm*(1-Nr)),Ud>.01&&!(p&&t.plain)&&(Un=yn(Un,$e[dn].map(un=>un*(.9+.1*(1+Dr))),.8*Ud));let jo=(he*re+Ce)*4;if(A[jo]=Un[0],A[jo+1]=Un[1],A[jo+2]=Un[2],A[jo+3]=255,B){let un=Math.max(pi,Nr);B[he*re+Ce]=$o*(1-un)+Od*un,F[he*re+Ce]=un*255}}if(c.forEach(Rt=>M.putImageData(S,0,0,Rt[0],Rt[1],Rt[2]-Rt[0],Rt[3]-Rt[1])),B){let Rt=ae.getContext("2d"),he=m.ni||(m.ni=Rt.createImageData(re,ye)),Ce=he.data,ue=.5/(a/re),ce=c.map(Pe=>[Pe[0]?Pe[0]+1:0,Pe[1]?Pe[1]+1:0,Pe[2]<re?Pe[2]-1:re,Pe[3]<ye?Pe[3]-1:ye]);for(let Pe of ce)for(let rn=Pe[1];rn<Pe[3];rn++)for(let ei=Pe[0];ei<Pe[2];ei++){let Hi=B[rn*re+Math.max(0,ei-1)],Rh=B[rn*re+Math.min(re-1,ei+1)],Jo=B[Math.max(0,rn-1)*re+ei],Oa=B[Math.min(ye-1,rn+1)*re+ei],Fa=-(Rh-Hi)/2*ue,Ba=(Oa-Jo)/2*ue,pi=Math.hypot(Fa,Ba,1),hr=(rn*re+ei)*4;Ce[hr]=(Fa/pi*.5+.5)*255,Ce[hr+1]=(Ba/pi*.5+.5)*255,Ce[hr+2]=(1/pi*.5+.5)*255,Ce[hr+3]=255}ce.forEach(Pe=>Rt.putImageData(he,0,0,Pe[0],Pe[1],Pe[2]-Pe[0],Pe[3]-Pe[1]));let Be=de.getContext("2d"),Nn=m.mi||(m.mi=Be.createImageData(re,ye)),Dn=Nn.data;for(let Pe of c)for(let rn=Pe[1];rn<Pe[3];rn++)for(let ei=Pe[0];ei<Pe[2];ei++){let Hi=rn*re+ei;Dn[4*Hi]=Dn[4*Hi+1]=Dn[4*Hi+2]=F[Hi],Dn[4*Hi+3]=255}c.forEach(Pe=>Be.putImageData(Nn,0,0,Pe[0],Pe[1],Pe[2]-Pe[0],Pe[3]-Pe[1]))}}function Xt(o){let c=!o||!o.hGrid||o.hGrid.length!==ge.length||!o.EF,m=new Float32Array((Wt+1)*(Lt+1)),M=xe+3,S=z.w,A=z.h,I=!c&&o.EF.a&&o.EF.a.length===z.a.length;if(!c)for(let X=0;X<Lt;X++)for(let $=0;$<Wt;$++){let et=X*Wt+$,H=Math.abs(ge[et]-o.hGrid[et])>.12?1:0;if(!H)if(!I)H=1;else{let ft=(Math.round(X/(Lt-1)*(A-1))*S+Math.round($/(Wt-1)*(S-1)))*M;for(let wt=0;wt<M;wt++)if(Math.abs(z.a[ft+wt]-o.EF.a[ft+wt])>.02){H=1;break}}m[(X+1)*(Wt+1)+$+1]=H+m[X*(Wt+1)+$+1]+m[(X+1)*(Wt+1)+$]-m[X*(Wt+1)+$]}let B=(X,$,et,H)=>m[(H+1)*(Wt+1)+et+1]-m[$*(Wt+1)+et+1]-m[(H+1)*(Wt+1)+X]+m[$*(Wt+1)+X],F=48,U=26,O=[],Y=X=>Math.max(0,Math.min(Wt-1,Math.floor(X/a*(Wt-1)))),V=X=>Math.max(0,Math.min(Lt-1,Math.floor(X/l*(Lt-1))));for(let X=0;X<ye;X+=F)for(let $=0;$<re;$+=F){let et=$/(re-1)*a-U,H=Math.min(re,$+F)/(re-1)*a+U,ft=X/(ye-1)*l-U,wt=Math.min(ye,X+F)/(ye-1)*l+U;if(!c&&B(Y(et),V(ft),Math.min(Wt-1,Y(H)+1),Math.min(Lt-1,V(wt)+1))<=0)continue;let Vt=[Math.max(0,$-2),Math.max(0,X-2),Math.min(re,$+F+2),Math.min(ye,X+F+2)];Vt.k=$+","+X,Vt.x=($+F/2)/(re-1)*a,Vt.y=(X+F/2)/(ye-1)*l,O.push(Vt)}return O}let mt=null,xt={};if(Ut?mt=Xt(t.__prev):jt.tcv||Ot(null),Ut||(jt.tcv=Ye,ae&&(jt.ncv=ae,jt.mcv=de)),t.__ground)return cn||sh.delete(ve),{hGrid:ge,tcv:Ye,ncv:ae,mcv:de,EF:z,tiles:mt||[],paintTiles:o=>Ot(null,o,xt)};function Ht(){if(!p)return;if(jt.placed){T.style.display="";return}let o=a/p.k,c=Math.max(1,Math.min(18,Math.round(Math.log2(re*1.3/o)))),m,M,S,A,I=()=>{let V=2**c;m=Math.floor(p.X0*V/256),M=Math.floor((p.X0+o)*V/256),S=Math.floor(p.Y0*V/256),A=Math.floor((p.Y0+l/p.k)*V/256)};for(I();(M-m+1)*(A-S+1)>64&&c>1;)c--,I();let B=2**c,F=re/(o*B),U=ye/(l/p.k*B),O=(V,X)=>new Promise($=>{let et=document.createElement("canvas");et.width=re,et.height=ye;let H=et.getContext("2d");X&&(H.fillStyle="#c9c4b8",H.fillRect(0,0,re,ye));let ft=(M-m+1)*(A-S+1),wt=0,Vt=()=>{--ft===0&&$(wt?et:null)};setTimeout(()=>{ft=1,Vt()},2e4);for(let tt=m;tt<=M;tt++)for(let lt=S;lt<=A;lt++){let gt=new Image;gt.crossOrigin="anonymous",gt.onload=()=>{try{H.drawImage(gt,(tt*256-p.X0*B)*F,(lt*256-p.Y0*B)*U,256*F+1,256*U+1),wt++}catch{}Vt()},gt.onerror=Vt,gt.src=V.replace("{z}",c).replace("{y}",lt).replace("{x}",tt)}}),Y="https://server.arcgisonline.com/ArcGIS/rest/services/";Promise.all([O(Y+"World_Imagery/MapServer/tile/{z}/{y}/{x}",1),O(Y+"Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}"),O(Y+"Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}")]).then(([V,X,$])=>{if(!Ir)return;let et=null;try{et=V&&V.getContext("2d").getImageData(0,0,re,ye)}catch{et=null}et&&Ot(et);let H=Ye.getContext("2d");(t.plain||window.gsmNoRef?[]:[X,$]).forEach(ft=>{if(ft)try{H.drawImage(ft,0,0)}catch{}}),(t.plain?[]:p.areas||[]).forEach(ft=>{if(!ft.pts||ft.pts.length<3)return;H.beginPath(),ft.pts.forEach((Vt,tt)=>H[tt?"lineTo":"moveTo"](Vt[0]/a*re,Vt[1]/l*ye)),H.closePath();let wt=ft.e==null?[255,255,255]:$e[ft.e];H.fillStyle=`rgba(${wt.map(Vt=>Vt|0).join(",")},0.5)`,H.fill(),H.lineJoin="round",H.lineWidth=10,H.strokeStyle="rgba(255,255,255,0.9)",H.stroke(),H.lineWidth=5,H.strokeStyle=`rgb(${wt.map(Vt=>Vt*.7|0).join(",")})`,H.stroke()}),et&&(jt.placed=1,T.style.display=""),je.needsUpdate=!0,Oe=!0})}let k=new Qc({antialias:!0,preserveDrawingBuffer:!0});k.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),k.shadowMap.enabled=!0,k.shadowMap.type=p?xr:cc,k.outputColorSpace=ln,k.toneMapping=vo,k.toneMappingExposure=1.3,d.insertBefore(k.domElement,y),_.remove();let it=new ra;it.background=new Se("#ffffff");let j=new Gn(30,1.6,1,5e3),yt=new ih(j,k.domElement);yt.enableDamping=!0,yt.maxPolarAngle=Math.PI*(t.tall?.29:.47),yt.minDistance=120,yt.maxDistance=1400,it.add(p?new la(16777215,10130308,1):new la(14871541,9403494,.85));let Ct=new ca(p?16774890:16773340,3.3);p?Ct.position.set(-260,260,-160):Ct.position.set(-290,215,-175),Ct.castShadow=!0,Ct.shadow.mapSize.set(p?2048:4096,p?2048:4096),Ct.shadow.bias=-6e-4,Ct.shadow.normalBias=.6,Object.assign(Ct.shadow.camera,{left:-260,right:260,top:200,bottom:-200,near:10,far:900}),it.add(Ct);let Bt=new ca(16777215,.9);if(Bt.position.set(120,90,400),it.add(Bt),!p){let o=new ra,c=new ps(10,32,16),m=new Mi({side:Rn,vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec3 d; void main(){ float y = normalize(d).y; vec3 c = y > 0.0 ? mix(vec3(0.95, 0.93, 0.88), vec3(0.55, 0.68, 0.88), pow(y, 0.6)) : mix(vec3(0.62, 0.52, 0.42), vec3(0.32, 0.27, 0.22), -y); gl_FragColor = vec4(c * 1.4, 1.0); }"});o.add(new le(c,m));let M=new _a(k);it.environment=M.fromScene(o,.02).texture,it.environmentIntensity=.3,M.dispose()}let ie={n:{value:1e5},f:{value:2e5}},Ae=!1,Pt=()=>{if(!p&&Ae)ie.n.value=1e5,ie.f.value=2e5;else if(!p){let o=j.position.distanceTo(yt.target);ie.n.value=o*.9,ie.f.value=o*1.5}k.render(it,j)},It=o=>o-a/2,qt=o=>o-l/2,Ft=new fs(a,l,Wt-1,Lt-1);Ft.rotateX(-Math.PI/2);let Fe=Ft.attributes.position;for(let o=0;o<Wt*Lt;o++)Fe.setY(o,ge[o]);Ft.computeVertexNormals();let je=new li(Ye);je.colorSpace=ln,je.anisotropy=8;let nn=new Xe({map:je,roughness:.95});if(ae){let o=new li(ae);o.anisotropy=8,nn.normalMap=o,nn.normalScale.set(1,1)}if(de){let o=new li(de);nn.userData.mt=o,nn.onBeforeCompile=c=>{c.uniforms.rockMask={value:o},c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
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
{ float hz = clamp((length(vViewPosition) - hazeN) / max(1.0, hazeF - hazeN), 0.0, 1.0); gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.86, 0.89, 0.93), hz * 0.2); }`).replace("uniform sampler2D rockMask;","uniform sampler2D rockMask; uniform float hazeN; uniform float hazeF;"),c.uniforms.hazeN=ie.n,c.uniforms.hazeF=ie.f}}let ys=new le(Ft,nn);ys.castShadow=ys.receiveShadow=!0,ys.userData.fix=1,it.add(ys);let Qn=null,va=null;if(g){let o=window.gsmNoRef?null:f.ref,c=document.createElement("canvas");c.width=o?o.width:1600,c.height=o?o.height:Math.round(1600*l/a);let m=c.getContext("2d");if(o)try{m.drawImage(o,0,0)}catch{}try{let A=m.getImageData(0,0,c.width,c.height).data,I=new Uint8Array(c.width*c.height),B=0;for(let F=0;F<I.length;F++)I[F]=A[4*F+3],I[F]>60&&(B=1);B&&(Qn={A:I,w:c.width,h:c.height})}catch{}(f.areas||[]).forEach(A=>{if(!A.pts||A.pts.length<3)return;let I=c.width/a,B=c.height/l;m.beginPath(),A.pts.forEach((U,O)=>m[O?"lineTo":"moveTo"](U[0]*I,U[1]*B)),m.closePath();let F=A.e==null?[255,255,255]:$e[A.e];m.lineJoin="round",m.lineWidth=6,m.strokeStyle="rgba(255,255,255,0.9)",m.stroke(),m.lineWidth=3,m.strokeStyle=`rgb(${F.map(U=>U*.7|0).join(",")})`,m.setLineDash([10,6]),m.stroke(),m.setLineDash([])});let M=new li(c);M.colorSpace=ln,M.anisotropy=8;let S=new le(Ft,new Xe({map:M,transparent:!0,roughness:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));S.renderOrder=1,S.receiveShadow=!0,it.add(S),va=S,T.textContent="Roads and place names \xA9 Esri, HERE, Garmin, \xA9 OpenStreetMap contributors, and the GIS User Community \xB7 Powered by Esri",o&&(T.style.display="")}let Ma=[],vs=(o,c)=>{if(!Qn)return 0;let m=Math.max(0,Math.min(Qn.w-1,Math.round(o/a*(Qn.w-1)))),M=Math.max(0,Math.min(Qn.h-1,Math.round(c/l*(Qn.h-1))));return Qn.A[M*Qn.w+m]/255};if(!p){let o=[],c=[],M=[];(t.routes||[]).forEach(I=>I.pts.forEach((B,F)=>{F%3===0&&M.push(B)}));for(let I=3;I<l-3;I+=2)for(let B=3;B<a-3;B+=2){let F=B+(Je(B*7|0,I*13|0)-.5)*2,U=I+(Je(I*11|0,B*5|0)-.5)*2,[,O,Y,V]=Hn(F,U);if(Y>.03||V>.03||Qn&&Math.max(vs(F,U),vs(F+1.5,U),vs(F-1.5,U),vs(F,U+1.5),vs(F,U-1.5))>.2)continue;let X=1e9;for(let tt of t.notes||[]){let lt=Math.hypot(tt.x-F,tt.y-U);lt<X&&(X=lt)}let $=0;if(O>.34||Math.hypot(F-t.GOAL.x,U-t.GOAL.y)<24||Math.hypot(F-t.START.x,U-t.START.y)<12||M.some(tt=>Math.hypot(tt[0]-F,tt[1]-U)<7))continue;let et=.8;if(Math.hypot(kt(F+et,U)-kt(F-et,U),kt(F,U+et)-kt(F,U-et))/(2*et)>.55)continue;let ft=ui(F*.035+21,U*.035-4,3),wt=Je(F*31|0,U*17|0),Vt=Math.max(1-Re(.04,.34,O),$);wt<Math.min(.95,Re(.28,.58,ft)*1.05+.12)*Vt?o.push([F,U,.75+.5*Je(U*3|0,F*9|0),Je(F|0,U*29|0)]):wt>1-(.08+Re(.3,.6,ft)*.16)*Vt?o.push([F,U,.4+.25*Je(F*5|0,U*3|0),Je(U*7|0,F|0)]):wt>1-.85*Vt*(1-.6*Re(.55,.75,ft))&&c.push([F,U,1.5+.9*Je(F*3|0,U*19|0),Je(U*23|0,F*3|0)])}let S=new Mn,A=(I,B,F)=>{B.forEach((U,O)=>{F(U),S.updateMatrix(),I.setMatrixAt(O,S.matrix)}),I.instanceMatrix.needsUpdate=!0,I.castShadow=!0,I.receiveShadow=!0,it.add(I)};if(o.forEach(I=>Ma.push([I[0],I[1]])),o.length){let I=new oa(1.35,4.6,7);I.translate(0,3.9,0);let B=new oa(1.05,3.2,6);B.rotateY(.5),B.translate(.12,5.8,-.08);let F=new yi(.16,.24,2.2,5);F.translate(0,1.1,0);let U=new Xe({color:16777215,roughness:.85,flatShading:!0,emissive:1054475,emissiveIntensity:.35}),O=new Xe({color:5916214,roughness:.95}),Y=new Ys(I,U,o.length),V=new Ys(B,U,o.length),X=new Ys(F,O,o.length),$=new Se,et=H=>{S.position.set(It(H[0]),kt(H[0],H[1])-.2,qt(H[1])),S.rotation.set((H[3]-.5)*.08,H[3]*6.28,(H[2]-1)*.1),S.scale.set(H[2]*(.9+.2*H[3]),H[2],H[2]*(.9+.2*H[3]))};A(Y,o,et),A(V,o,et),A(X,o,et),o.forEach((H,ft)=>{$.setRGB(.2+.05*H[3],.28+.06*H[3],.17+.04*H[3],ln),Y.setColorAt(ft,$),$.setRGB(.24+.05*H[3],.33+.06*H[3],.2+.04*H[3],ln),V.setColorAt(ft,$)})}if(c.length){let I=[];for(let Y=0;Y<14;Y++){let V=Y/14*6.28+Je(Y,3)*.6,X=.25+.35*Je(Y,7),$=1.1+.9*Je(Y,11),et=.09,H=Math.cos(V)*.18,ft=Math.sin(V)*.18,wt=H+Math.cos(V)*X,Vt=ft+Math.sin(V)*X,tt=-Math.sin(V)*et,lt=Math.cos(V)*et;I.push(H-tt,0,ft-lt,H+tt,0,ft+lt,wt,$,Vt)}let F=new bn;F.setAttribute("position",new We(I,3)),F.computeVertexNormals();let U=new Ys(F,new Xe({color:16777215,roughness:1,side:Xn}),c.length),O=new Se;A(U,c,Y=>{S.position.set(It(Y[0]),kt(Y[0],Y[1])-.05,qt(Y[1])),S.rotation.set(0,Y[3]*6.28,0),S.scale.set(Y[2],Y[2]*(.9+.4*Y[3]),Y[2])}),c.forEach((Y,V)=>{let X=Y[3];O.setRGB(.6-.2*X,.55-.08*X,.3-.06*X,ln),U.setColorAt(V,O)}),U.castShadow=!1}}function Fi(o){let c=new bn,m=[],M=[];o.forEach(S=>{m.push(It(S[0]),kt(S[0],S[1]),qt(S[1]),It(S[0]),_e,qt(S[1]))});for(let S=0;S<o.length-1;S++){let A=2*S;M.push(A,A+1,A+2,A+2,A+1,A+3)}return c.setAttribute("position",new We(m,3)),c.setIndex(M),c.computeVertexNormals(),c}let ba=new Xe({color:1907738,roughness:1,side:Xn}),Sa=200,Ji={s:[],n:[],w:[],e:[]};for(let o=0;o<=Sa;o++){let c=o/Sa;Ji.s.push([c*a,l]),Ji.n.push([a-c*a,0]),Ji.w.push([0,c*l]),Ji.e.push([a,l-c*l])}Object.values(Ji).forEach(o=>{let c=new le(Fi(o),ba);c.receiveShadow=!0,c.userData.wall=o,it.add(c)});{let o=1e9;Ji.s.forEach(m=>{o=Math.min(o,kt(m[0],m[1]))});let c=o-_e;if(c>1.5){let m=document.createElement("canvas");m.width=2048,m.height=96;let M=m.getContext("2d");M.fillStyle="#d8d4cc",M.textAlign="center",M.textBaseline="middle",M.font="600 52px Helvetica, Arial, sans-serif";let S="The Bear Canyon Method by Operational Coherence";"letterSpacing"in M&&(M.letterSpacing="4px"),M.fillText(S,1024,50);let A=Math.min(2040,M.measureText(S).width+40),I=Math.min(c*.42,9),B=I*m.width/m.height*.98,F=new li(m);F.colorSpace=ln,F.anisotropy=8;let U=new le(new fs(Math.min(B,a*.9),I),new Bn({map:F,transparent:!0,opacity:.85,depthWrite:!1}));B>a*.9&&(U.scale.y=a*.9/B),U.userData.fix=1,U.position.set(0,_e+c*.5,l/2+.25),I>=4&&it.add(U)}if(!(c>1.5)||Math.min(c*.42,9)<4){let m=document.createElement("canvas");m.width=2048,m.height=96;let M=m.getContext("2d");M.fillStyle="#55524c",M.textAlign="center",M.textBaseline="middle",M.font="600 52px Helvetica, Arial, sans-serif","letterSpacing"in M&&(M.letterSpacing="4px"),M.fillText("The Bear Canyon Method by Operational Coherence",1024,50);let S=new li(m);S.colorSpace=ln,S.anisotropy=8;let A=7,I=Math.min(A*m.width/m.height*.98,a*.9),B=new Bn({map:S,transparent:!0,opacity:.85,depthWrite:!1}),F=new le(new fs(I,A*I/(A*m.width/m.height*.98)),B);F.rotation.x=-Math.PI/2,F.userData.fix=1,F.position.set(0,_e+.05,l/2+8),it.add(F)}}let Bi=new le(new Ni(a+30,4,l+30),new Xe({color:15658732,roughness:.9}));Bi.position.y=_e-2,Bi.receiveShadow=!0,Bi.userData.fix=1,it.add(Bi);let wa=t.notes.map(o=>[o.x,o.y]).concat([[t.GOAL.x,t.GOAL.y],[t.START.x,t.START.y]]),No=[0,Math.PI,.35,Math.PI-.35,-.35,Math.PI+.35,.8,Math.PI-.8,-.8,Math.PI+.8,Math.PI/2,-Math.PI/2];function Ms(o,c){let M=(A,I)=>A>=3&&A<=a-3&&I>=3&&I<=l-3&&wa.every(B=>Math.hypot(B[0]-A,B[1]-I)>=15),S=[o,c];if(!M(o,c))t:for(let A=4;A<=40;A+=4)for(let I of No){let B=o+Math.cos(I)*A,F=c+Math.sin(I)*A;if(M(B,F)){S=[B,F];break t}}return wa.push(S),S}let Do=(t.qpos||[]).map(o=>{if(!o)return o;let c=Ms(o.x,o.y);return Object.assign({},o,{x:c[0],y:c[1]})}),Si=(t.read||[]).map(o=>o.at?Ms(o.at[0],o.at[1]):o.at),di=[],wi=new Xe({color:1118481,roughness:.6});function Pn(o,c,m,M,S,A,I,B,F){let U=document.createElement("div");U.className="lb "+c+(F?" hit":""),U.textContent=o,y.appendChild(U);let O={el:U,v:new G(It(m),kt(m,M)+S,qt(M)),pri:A,ax:I||0,ay:B||0,info:F};return di.push(O),F&&(U.addEventListener("mouseenter",Y=>{Nt||Ee(O,Y)}),U.addEventListener("mouseleave",()=>{Nt||ze()}),U.addEventListener("click",Y=>{Y.stopPropagation(),Nt=Nt===O?null:O,Nt?Ee(O,Y):ze()})),O}let Sr=[],Uo=new aa({color:2236962,transparent:!0,opacity:.55}),E=t.clusters||null,Z={},ht=[];E&&E.list.forEach((o,c)=>o.ks.forEach(m=>{Z[m]=c}));let rt={},ot=[];E&&(t.read||[]).forEach((o,c)=>((o.text||"")+" "+(o.title||"")+" "+(o.cap||"")).replace(new RegExp("\\b"+(t.np||"N")+"(\\d+)\\b","g"),(m,M)=>((rt[+M]=rt[+M]||{})[c]=1,m)));function Gt(o){ot.forEach(c=>{c.hid=!(o!=null&&c.rds[o]),c.hid&&(c.el.style.display="none")}),Oe=!0}let $t=!!t.card;t.notes.forEach(o=>{if($t)return;let c=kt(o.x,o.y);if(E){let B=Z[o.k],F=B!=null,U=o.e==null?16777215:new Se(`rgb(${t.emo[o.e][1].join(",")})`),O=new Xe({color:U,roughness:.5,transparent:!0,opacity:F?1:.5}),Y=new le(new ps(F?2.4:1.5,14,10),O);Y.position.set(It(o.x),c+(F?7:4.5),qt(o.y)),F&&(Y.castShadow=!0),it.add(Y);let V=new Bn({color:16777215,side:Rn,transparent:!0,opacity:F?1:.5}),X=new le(new ps(F?3.1:1.9,14,10),V);X.position.copy(Y.position),it.add(X);let $=null;F&&($=new le(new yi(.3,.3,7,6),wi),$.position.set(It(o.x),c+3.5,qt(o.y)),it.add($)),ht.push({ci:F?B:-1,m:O,rm:V,st:$,base:F?1:.5});let et={el:document.createElement("div")};rt[o.k]&&(et=Pn((t.np||"N")+o.k,"nl",o.x,o.y,F?7:4.5,1,6,-8,{head:(t.np||"N")+o.k+" \xB7 "+(o.e==null?"no emotion marked":t.emo[o.e][0].toUpperCase())+(o.q?" \xB7 Q."+o.q:""),body:o.t||""}),et.head=Y.position,et.isN=1,et.rds=rt[o.k],et.hid=!0,et.el.style.display="none",ot.push(et)),Sr.push({q:o.q,st:X,hd:Y,lo:et,sp:null}),$&&Sr.push({q:o.q,st:$,hd:Y,lo:{el:document.createElement("div")},sp:null});return}let m=new le(new yi(.4,.4,10,6),wi);m.position.set(It(o.x),c+5,qt(o.y)),m.castShadow=!0,it.add(m);let M=!String(o.t||"").trim(),S=new le(new ps(M?2.2:2.8,18,12),new Xe({color:o.e==null?16777215:new Se(`rgb(${t.emo[o.e][1].join(",")})`),roughness:.5}));S.position.set(It(o.x),c+11,qt(o.y)),S.castShadow=!0,it.add(S);let A=M?Pn("","nl nw",o.x,o.y,11,0,6,-8,{head:(t.np||"N")+o.k+" \xB7 "+(o.e==null?"no emotion marked":t.emo[o.e][0].toUpperCase())+(o.q?" \xB7 Q."+o.q:""),body:"No words on this note."}):Pn((t.np||"N")+o.k,"nl",o.x,o.y,11,1,6,-8,{head:(t.np||"N")+o.k+" \xB7 "+(o.e==null?"no emotion marked":t.emo[o.e][0].toUpperCase())+(o.q?" \xB7 Q."+o.q:""),body:o.t||""});M&&(A.hid=!0);let I=null;if(t.spokes&&o.q){let B=Do.find(F=>F&&F.q===o.q);if(B){let F=[];for(let U=0;U<=24;U++){let O=U/24,Y=B.x+(o.x-B.x)*O,V=B.y+(o.y-B.y)*O;F.push(new G(It(Y),kt(Y,V)+1.4,qt(V)))}I=new oo(new bn().setFromPoints(F),Uo),it.add(I)}}A.head=S.position,A.isN=1,Sr.push({q:o.q,st:m,hd:S,lo:A,sp:I})});let zt=[];Do.forEach(o=>{if(!o||$t)return;let c=kt(o.x,o.y),m=new le(new yi(.55,.55,18,6),wi);m.position.set(It(o.x),c+9,qt(o.y)),m.castShadow=!0,it.add(m);let M=new le(new Ni(7,4.2,.6),wi);M.position.set(It(o.x)+3.2,c+16.4,qt(o.y)),M.castShadow=!0,it.add(M),zt.push(m,M),Pn("Q."+o.q,"ql",o.x,o.y,16.4,2,-4,-10,{head:"Q."+o.q+(o.title?" \xB7 "+o.title:""),body:o.ans||"No answer written yet.",sm:o.n?"Placed at the middle of its "+o.n+" note"+(o.n>1?"s":"")+".":"No notes yet; placed on the line between present and goal."})});{let o=t.START,c=kt(o.x,o.y),m=new le(new yi(.6,.6,22,6),wi);m.position.set(It(o.x),c+11,qt(o.y)),m.castShadow=!0,it.add(m);let M=new le(new Ni(.5,7,11),new Xe({color:3054405,roughness:.55}));M.position.set(It(o.x),c+18.5,qt(o.y)+5.5),M.castShadow=!0,it.add(M),Pn("START","pl",o.x,o.y,24,3,-30,-24,f?{head:"START",body:"The note farthest from the goal. The ways run from here to the goal."}:{head:"START",body:"Where things stand now. The landscape runs from here toward the goal."})}let Jt=(o,c,m)=>{let M=[];for(let S=0;S<=64;S++){let A=S/64*Math.PI*2,I=o+Math.cos(A)*m,B=c+Math.sin(A)*m;M.push(new G(It(I),kt(I,B)+.5,qt(B)))}return M},oe=[];[22,14,6].forEach(o=>{let c=Jt(t.GOAL.x,t.GOAL.y,o);for(let m=0;m<64;m+=o>10?2:4)oe.push(c[m])}),[22,14,6].forEach(o=>{let c=new ci(Jt(t.GOAL.x,t.GOAL.y,o),!0);it.add(new le(new Xi(c,80,1,6,!0),new Xe({color:16777215}))),it.add(new le(new Xi(c,80,.5,6,!0),wi))});{let o=t.GOAL,c=kt(o.x,o.y),m=new le(new yi(.6,.6,16,6),wi);m.position.set(It(o.x),c+8,qt(o.y)),it.add(m),m.scale.y=1.5,m.position.y=c+12;let M=document.createElement("canvas");M.width=96,M.height=64;{let I=M.getContext("2d");for(let B=0;B<6;B++)for(let F=0;F<4;F++)I.fillStyle=(B+F)%2?"#111111":"#ffffff",I.fillRect(B*16,F*16,16,16)}let S=new li(M);S.colorSpace=ln,S.magFilter=_n;let A=new le(new Ni(.5,8,12),new Xe({map:S,roughness:.6}));A.position.set(It(o.x),c+20,qt(o.y)+6),A.castShadow=!0,it.add(A),Pn("GOAL","pl",o.x,o.y,25,3,-22,-22,{head:"GOAL",body:t.goalText||"No goal written yet."})}if(!f){let o=-1e9;for(let A=0;A<=60;A++)o=Math.max(o,kt(0,A/60*20));let c=Pn("\u2191 HELP","side",0,2,0,4,-104,-10);c.rt=1,c.v.set(It(-6),o+4,qt(2));let m=Pn("\u2193 HINDER","side hd",0,l-2,0,4,-128,-10);m.rt=1,m.v.set(It(-6),(kt(0,l-2)+_e)/2,qt(l)),Pn("\u2190 PRESENT","side ax",0,l,0,4,0,10).v.set(It(0),_e,qt(l)+4);let S=Pn("FUTURE \u2192","side ax",a,l,0,4,-120,10);S.rt=1,S.v.set(It(a),_e,qt(l)+4)}let pe=(t.read||[]).map((o,c)=>{let m=Pn(String(c+1),"rdm",Si[c][0],Si[c][1],21,5,-11,-11,{head:c+1+" \xB7 "+(o.title||""),body:o.text||"",rd:c}),M=kt(Si[c][0],Si[c][1]),S=new le(new yi(.35,.35,20,6),wi);S.position.set(It(Si[c][0]),M+10,qt(Si[c][1])),S.castShadow=!0,it.add(S);let A=new le(new ps(2.6,16,12),wi);A.position.set(It(Si[c][0]),M+21,qt(Si[c][1])),A.castShadow=!0,it.add(A);let I=new le(new gr(2.7,.35,6,24),new Xe({color:16777215}));return I.position.copy(A.position),it.add(I),zt.push(S,A,I),m.rim=I,m.head=A.position,m}),fe=document.createElement("div");fe.className="tip",d.appendChild(fe);let Nt=null;function Ee(o,c){if(hn&&hn.paused==null)return;fe.innerHTML="";let m=document.createElement("b");m.textContent=o.info.head,fe.appendChild(m);let M=String(o.info.body||"");if(fe.appendChild(document.createTextNode(M.length>(o.info.long?900:420)?M.slice(0,400).replace(/\s+\S*$/,"")+"\u2026":M)),o.info.sm){let B=document.createElement("div");B.className="sm",B.textContent=o.info.sm,fe.appendChild(B)}Da=!0,fe.style.display="block";let S=d.getBoundingClientRect(),A=(c?c.clientX:S.left)-S.left,I=(c?c.clientY:S.top)-S.top;fe.style.left=Math.max(4+(parseFloat(y.style.left)||0),Math.min(S.width-fe.offsetWidth-4,A+12))+"px",fe.style.top=Math.max(4,I-10-fe.offsetHeight)+"px",pe.forEach((B,F)=>B.el.classList.toggle("on",F===o.info.rd)),ot.length&&Gt(o.info.rd),t.onHL&&t.onHL(o.info.rd==null?null:o.info.rd),o.info.way&&$i(o.info.way)}function ze(){Da=!0,Nt||$i(null),fe.style.display="none",pe.forEach(o=>o.el.classList.remove("on")),ot.length&&Gt(null),t.onHL&&t.onHL(null)}function qe(o){let c=k.domElement.getBoundingClientRect(),m=o.clientX-c.left,M=o.clientY-c.top,S=null,A=20;return di.forEach(I=>{if(!I.info||I.sx==null||I.off)return;let B=Math.hypot(I.sx-m,I.sy-M);B<A&&(A=B,S=I)}),S}let Ge=o=>{Nt&&!d.contains(o.target)&&(Nt=null,$i(null),ze())};document.addEventListener("click",Ge,!0);let fn=null,ne=0,Tn=()=>{ne=0};["pointerup","pointercancel"].forEach(o=>window.addEventListener(o,Tn,!0)),k.domElement.addEventListener("pointerdown",()=>{ne=1,Xo()},!0),k.domElement.addEventListener("pointermove",o=>{if(o.buttons||Nt)return;let c=qe(o);if(c){Ee(c,o);return}let m=ad(o);if($i(m),m){let M=t.routes.find(S=>S.key===m);Ee({info:{head:m+" \xB7 "+M.name,body:M.text||""}},o)}else fe.style.display!=="none"&&ze()}),k.domElement.addEventListener("pointerdown",o=>{fn=[o.clientX,o.clientY]}),k.domElement.addEventListener("pointerup",o=>{if(!fn||Math.hypot(o.clientX-fn[0],o.clientY-fn[1])>5)return;let c=qe(o);if(c){Nt=c,Ee(c,o);return}let m=ad(o);if(m){let M=t.routes.find(S=>S.key===m);Nt={info:{head:m+" \xB7 "+M.name,body:M.text||""}},$i(m),Ee(Nt,o)}else{let M=t.onGround&&jp(o),S=M&&t.onGround(M[0],M[1]);S?(Nt={info:S},$i(null),Ee(Nt,o)):(Nt=null,$i(null),ze())}}),k.domElement.addEventListener("pointerleave",()=>{Nt||($i(null),fe.style.display!=="none"&&ze())});let De=(t.routes&&t.routes[0]||{}).key||"A",Yn={A:"#111111",B:"#f4f4f4",C:"#e0007a"},Ze={},bs=[];function mn(o,c,m,M,S,A,I){S=S||0,A=A??1,M=M||Math.max(60,Math.min(1400,Math.ceil(o.getLength()*(A-S)/.7)));let B=[],F=[],U=[];for(let V=0;V<=M;V++)B.push(o.getPointAt(S+(A-S)*V/M));let O=(V,X)=>kt(V+a/2,X+l/2);for(let V=0;V<=M;V++){let X=B[Math.max(0,V-1)],$=B[Math.min(M,V+1)],et=$.x-X.x,H=$.z-X.z,ft=Math.hypot(et,H)||1,wt=-H/ft,Vt=et/ft,tt=I?c*(1-V/M):c,lt=O(B[V].x,B[V].z);for(let gt of[-1,1]){let Mt=B[V].x+wt*tt/2*gt,St=B[V].z+Vt*tt/2*gt;F.push(Mt,Math.max(O(Mt,St),lt,O((Mt+B[V].x)/2,(St+B[V].z)/2))+m,St)}}for(let V=0;V<M;V++){let X=2*V;U.push(X,X+1,X+2,X+1,X+3,X+2)}let Y=new bn;return Y.setAttribute("position",new We(F,3)),Y.setIndex(U),Y.computeVertexNormals(),Y}let Ki=o=>{let c=[],m=[];o.forEach(S=>{let A=c.length/3,I=S.attributes.position.array,B=S.index.array;for(let F=0;F<I.length;F++)c.push(I[F]);for(let F=0;F<B.length;F++)m.push(B[F]+A);S.dispose()});let M=new bn;return M.setAttribute("position",new We(c,3)),M.setIndex(m),M.computeVertexNormals(),M},Te=(o,c)=>(o.side=Xn,o.transparent=!0,o.depthWrite=!1,o.polygonOffset=!0,o.polygonOffsetFactor=-c,o.polygonOffsetUnits=-c*2,o),gn=[];E&&E.list.forEach((o,c)=>{let m=t.notes.filter(H=>Z[H.k]===c);if(!m.length)return;let M=m.reduce((H,ft)=>H+ft.x,0)/m.length,S=m.reduce((H,ft)=>H+ft.y,0)/m.length,A=Math.max(8,Math.min(60,Math.max(...m.map(H=>Math.abs(H.x-M)))+6)),I=Math.max(8,Math.min(45,Math.max(...m.map(H=>Math.abs(H.y-S)))+6)),B=[];for(let H=0;H<72;H++){let ft=H/72*Math.PI*2,wt=Math.max(1,Math.min(a-1,M+Math.cos(ft)*A)),Vt=Math.max(1,Math.min(l-1,S+Math.sin(ft)*I));B.push(new G(It(wt),kt(wt,Vt),qt(Vt)))}let F=new ci(B,!0),U=new Se(`rgb(${t.emo[o.e][1].join(",")})`),O=Te(new Xe({color:U,roughness:.8,opacity:1}),5),Y=Te(new Xe({color:16777215,roughness:.9,opacity:.85}),4),V=Math.max(14,Math.round(F.getLength()/7));for(let H=0;H<V;H++){let ft=H/V,wt=(H+.55)/V,Vt=new le(mn(F,3.4,3.2,12,ft,wt),Y);Vt.renderOrder=4,it.add(Vt);let tt=new le(mn(F,2,3.4,12,ft,wt),O);tt.renderOrder=5,it.add(tt)}let X=Math.max(2,S-I),$=Pn("","clt",M,X,3,4,0,-30,{head:o.head,body:o.body,long:1});$.cen=1,$.el.textContent="";let et=document.createElement("i");et.textContent=String(o.k),et.style.background=`rgb(${t.emo[o.e][1].join(",")})`,et.style.color=o.ink||"#fff",$.el.appendChild(et),$.el.appendChild(document.createTextNode(o.tag)),$.el.addEventListener("click",()=>{t.onCluster&&t.onCluster(o.k)}),gn.push({k:o.k,mat:O,wm:Y,tg:$})});function ti(o){let c=E?E.list.findIndex(m=>m.k===o):-1;gn.forEach((m,M)=>{let S=c<0||E.list[c]&&E.list[c].k===m.k;m.mat.opacity=S?1:.25,m.wm.opacity=S?.85:.2,m.tg.el.style.opacity=S?"":"0.3"}),ht.forEach(m=>{let M=c<0?m.base:m.ci===c?1:m.ci<0?.15:.22;m.m.opacity=M,m.rm.opacity=M,m.st&&(m.st.visible=c<0||m.ci===c)}),Oe=!0}let Qe=(t.routes||[]).length,pn=[],fi=(o,c,m)=>{let M=1e9;return(t.routes||[]).forEach((S,A)=>{if(A!==m)for(let I=0;I<S.pts.length;I+=2)M=Math.min(M,Math.hypot(S.pts[I][0]-o,S.pts[I][1]-c))}),M};(t.routes||[]).forEach((o,c)=>{let m=(c-(Qe-1)/2)*2.6,M=o.pts.map((lt,gt,Mt)=>{let St=Mt[Math.max(0,gt-2)],Dt=Mt[Math.min(Mt.length-1,gt+2)],Yt=Dt[0]-St[0],Rt=Dt[1]-St[1],he=Math.hypot(Yt,Rt)||1;return!o.segs&&fi(lt[0],lt[1],c)<4?[lt[0]-Rt/he*m,lt[1]+Yt/he*m]:lt}),S=o.segs||[[0,M.length-1]],A=S.map(([lt,gt])=>M.slice(lt,gt+1).filter((Mt,St,Dt)=>o.segs||St%2===0||St===Dt.length-1).map(Mt=>new G(It(Mt[0]),kt(Mt[0],Mt[1])+1.6+c*.4,qt(Mt[1])))).filter(lt=>lt.length>1).map(lt=>new ci(lt));if(!A.length)return;let I=A[0],B=new Xe({color:Yn[o.key]||"#111",roughness:.45,emissive:o.key==="B"?"#ffffff":"#000000",emissiveIntensity:o.key==="B"?.35:0,transparent:!0});B.roughness=.8,Te(B,4+c);let F=(lt,gt)=>A.length<2?mn(I,lt,gt):Ki(A.map(Mt=>mn(Mt,lt,gt))),U=new le(F(3.4,1.1+c*.2),B);U.receiveShadow=!0,U.renderOrder=3+c*2,it.add(U);let O=new le(F(4.6,.9+c*.2),Te(new Xe({color:o.key==="B"?"#222":"#f3efe6",roughness:.9,transparent:!0,opacity:.8}),3+c));O.receiveShadow=!0,O.renderOrder=2+c*2,it.add(O),A.forEach(lt=>{let gt=new le(new Xi(lt,200,5,6),new Bn({transparent:!0,opacity:0,depthWrite:!1}));gt.userData.key=o.key,it.add(gt),bs.push(gt)});let Y={head:o.key+" \xB7 "+o.name,body:o.text||"",way:o.key},V=Math.floor(M.length/2),X=-1;for(let lt=.2;lt<=.8;lt+=.04){let gt=Math.floor(M.length*lt),Mt=M[gt],St=Math.min(fi(Mt[0],Mt[1],c),40)+Math.min(40,...pn.map(Dt=>Math.hypot(Dt[0]-Mt[0],Dt[1]-Mt[1])),40)-Math.abs(lt-.5)*10;St>X&&(X=St,V=gt)}pn.push(M[V]);let $=[M[V]].map(lt=>{let gt=Pn(o.key,"wl",lt[0],lt[1],5,6,-13,-13,Y);return gt.el.style.background=Yn[o.key],gt.el.style.color=o.key==="B"?"#111":"#fff",gt.el.style.borderColor=o.key==="B"?"#111":"#fff",gt}),et=Te(new Bn({color:o.key==="B"?"#222222":"#ffffff",transparent:!0,opacity:.95}),3+c),H=[],ft=new G(0,1,0),wt=new G(It(M[V][0]),0,qt(M[V][1]));A.forEach(lt=>{let gt=lt.getLength(),Mt=Math.max(o.segs?1:2,Math.min(14,Math.round(gt/42)));for(let St=0;St<Mt;St++){let Dt=(St+.5)/Mt,Yt=lt.getPointAt(Dt),Rt=lt.getTangentAt(Dt).normalize();if(Math.hypot(Yt.x-wt.x,Yt.z-wt.z)<9)continue;let he=11/gt,Ce=Math.max(0,Dt-he*.4),ue=Math.min(1,Dt+he*.6),ce=new le(mn(lt,9,1.5+c*.2,16,Ce,ue,!0),B);ce.renderOrder=4+c*2,it.add(ce),H.push(ce);let Be=new le(mn(lt,12.5,1.5+c*.2,16,Math.max(0,Ce-he*.12),Math.min(1,ue+he*.12),!0),et);Be.renderOrder=3+c*2,it.add(Be),H.push(Be)}});let Vt=[],tt=null;($t&&(o.stops||[]).length>14?[]:(o.stops||[]).slice(1,-1)).forEach(lt=>{if(tt&&Math.hypot(lt[0]-tt[0],lt[1]-tt[1])<3)return;tt=lt;let gt=0,Mt=1e9;M.forEach((Dt,Yt)=>{let Rt=Math.hypot(Dt[0]-lt[0],Dt[1]-lt[1]);Rt<Mt&&(Mt=Rt,gt=Yt)});let St=Pn(String(Vt.length+1),"wn",M[gt][0],M[gt][1],4,7,-9,-9,null);St.el.style.background=Yn[o.key],St.el.style.color=o.key==="B"?"#111":"#fff",St.el.style.borderColor=o.key==="B"?"#111":"#fff",St.hid=o.key!==De,Vt.push(St)}),Ze[o.key]={tube:U,edge:O,badges:$,mat:B,arrows:H,shell:et,nums:Vt,rp:M,ri:c,stops:o.stops||null,name:o.name,end:o.end||null}});let Ss=new ri;it.add(Ss);let rd="",Zp=new Xe({color:3809036,roughness:.5,emissive:2757125,emissiveIntensity:.4}),Jp=new Xe({color:16777215,roughness:.8});function Kp(o){let c=(o||[]).map(m=>m.w).join("|");if(c!==rd){for(rd=c;Ss.children.length;)Ss.children.pop().geometry.dispose();(o||[]).forEach(m=>(m.lines||[]).forEach(M=>{if(!M||M.length<2)return;let S=M.map(B=>new G(It(B[0]),kt(B[0],B[1])+1.2,qt(B[1]))),A=new ci(S),I=Math.max(24,S.length*3);Ss.add(new le(new Xi(A,I,1.05,6),Jp)),Ss.add(new le(new Xi(A,I,.9,6),Zp))})),Oe=!0}}let Oo=new ri;it.add(Oo);let rh=0;function $p(o){for(;Oo.children.length;){let c=Oo.children.pop();c.geometry.dispose(),c.material.dispose()}if(rh=0,o&&o.pts&&o.pts.length>1){let c=o.pts,m=!!o.ask;for(let M=1;M<c.length;M++){let S=c[M-1],A=c[M],I=Math.max(8,Math.ceil(Math.hypot(A[0]-S[0],A[1]-S[1])/3)),B=[];for(let O=0;O<=I;O++){let Y=O/I,V=S[0]+(A[0]-S[0])*Y,X=S[1]+(A[1]-S[1])*Y;B.push(new G(It(V),kt(V,X)+2+Math.sin(Math.PI*Y)*4,qt(X)))}let F=new ci(B),U=m?Math.max(4,Math.round(F.getLength()/6)):1;for(let O=0;O<U;O+=m?2:1){let Y=[];for(let V=0;V<=8;V++)Y.push(F.getPoint((O+V/8)/U));Oo.add(new le(new Xi(new ci(Y),m?8:I*4,.85,6),new Xe({color:m?"#b3261e":"#111111",roughness:.5,emissive:m?"#5a0d08":"#000000",emissiveIntensity:m?.35:0})))}rh++}}Oe=!0}let Ea=null,ah=null;function oh(){if(typeof tn<"u"&&tn)return;let o=ah||Ea;Object.keys(Ze).forEach(c=>{let m=Ze[c],M=!o||c===o;m.mat.opacity=M?1:.15,m.edge&&(m.edge.material.opacity=M?.9:.1),m.shell&&(m.shell.opacity=M?.95:.12),(m.nums||[]).forEach(S=>{S.hid=!(o?c===o:c===De)}),m.badges.forEach(S=>{S.el.style.opacity=M?1:.25})}),Oe=!0}let Fo=new _o,Bo=new te;function ad(o){if(!bs.length)return null;let c=k.domElement.getBoundingClientRect();Bo.set((o.clientX-c.left)/c.width*2-1,-(o.clientY-c.top)/c.height*2+1),Fo.setFromCamera(Bo,j);let m=Fo.intersectObjects(bs,!1)[0];return m?m.object.userData.key:null}function jp(o){let c=k.domElement.getBoundingClientRect();Bo.set((o.clientX-c.left)/c.width*2-1,-(o.clientY-c.top)/c.height*2+1),Fo.setFromCamera(Bo,j);let m=Fo.intersectObject(ys,!1)[0];return m?[m.point.x+a/2,m.point.z+l/2]:null}function $i(o){o!==ah&&(ah=o,oh(),t.onWay&&t.onWay(o))}let Qp=o=>`rgb(${o.map(c=>c|0).join(",")})`,tm=[[0,"the highest ground"],[1,"a ridge"],[2,"low ground"],[3,"lower ground"],[4,"the lowest ground"]];b.innerHTML="<b>LEGEND</b>"+tm.map(([o,c])=>{let m=on.indexOf(o);return m<0?"":`<div class="r"><i style="background:${Qp($e[m])}"></i><span>${t.emo[m][0]}${p?"":": "+c}</span></div>`}).join("")+(p?'<div class="r"><i style="background:linear-gradient(#cfc8b8,#7d7566)"></i><span>The ground is the real terrain, '+Et+". Emotion shows only as color.</span></div>":g?'<div class="r"><i style="background:linear-gradient(90deg,rgb(42,157,143),rgb(233,196,106),rgb(178,34,34))"></i><span>Your landscape: the land is built from your notes\u2019 emotions, not from the real land. Each note stays where you pinned it. Roads and place names are kept so you can find your way. Choose Real land to see the ground as it is.</span></div>':"")+(p?'<div class="r"><i style="background:rgba(120,160,120,.45);border:2px solid #2a9d8f"></i><span>Shaded patches: areas you drew on the place map, in their emotion\u2019s color.</span></div><div class="r"><i style="background:#8a8577"></i><span>The hinterlands: satellite image without color. No notes are near, so there is no information here.</span></div>':'<div class="r"><i style="background:rgb(140,135,127)"></i><span>Bare rock face: two distant emotions meet with no ridge of indifference between them, so getting across is a climb. A big move takes energy either way; most moves go through indifference.</span></div><div class="r"><i style="background:linear-gradient(90deg,rgb(42,157,143),rgb(27,42,143))"></i><span>How high or deep a note\u2019s ground goes follows its own words: strong ones (\u201Cnever\u201D, \u201Cfurious\u201D, \u201Ceveryone\u201D) go further, soft ones (\u201Ca little\u201D, \u201Csome\u201D, \u201Cfor now\u201D) less. Each emotion keeps its place in the order above.</span></div><div class="r"><i style="background:rgb(116,122,74)"></i><span>The hinterlands: trees, tall grass, and soil with no color. Your questions and notes are the data set that drives this landscape; no notes are near here, so the data set says nothing about this land.</span></div>')+(t.routes&&t.routes.length?t.routes.map(o=>`<div class="r"><i style="background:${Yn[o.key]};border-color:#111;height:6px;margin-top:5px"></i><span><b style="display:inline;letter-spacing:0;font-size:12.5px">${o.key}</b> \xB7 ${o.name.replace(/[<>&]/g,"")}</span></div>`).join(""):"")+(t.spokes?'<div class="r"><i style="background:#222;height:2px;margin-top:7px"></i><span>Thin lines: from each question\u2019s flag to its notes.</span></div>':"")+((t.read||[]).length?'<div class="r"><i style="background:#111;border-radius:50%"></i><span>Numbered: what the landscape says'+(t.spokes?" (from Pattern Synthesis). Hover or tap a number to read it.":", read above the map.")+'</span></div><div class="r"><i style="background:#3a1f0c;height:6px;margin-top:5px;border:1px solid #fff;box-shadow:0 0 0 1px #bbb"></i><span>A brown line: a pattern you ticked under PATTERNS THAT RUN THROUGH IT.</span></div>':"")+($t?'<div class="r"><span>Notes and questions are left off this map: the landscape and the ways only. The green flag is '+(f?"the start":"the present")+"; the checkered flag is the goal. Walk a pathway stop by stop to see what may change along it.</span></div>":f?'<div class="r"><i style="background:#111;border-radius:50%"></i><span>Pins are notes in their emotion\u2019s color, where you placed them; black flags are questions.'+((t.notes||[]).some(o=>!String(o.t||"").trim())?" A pin with no number is a note with an emotion and no words; hover or tap it to see its number and emotion.":"")+" The green flag (START) is the note farthest from the goal; the checkered flag is the goal, at "+(f.name?f.name.replace(/[<>&]/g,""):"your location")+". North is at the back.</span></div>":'<div class="r"><i style="background:#111;border-radius:50%"></i><span>Pins are notes in their emotion\u2019s color; black flags are questions.'+((t.notes||[]).some(o=>!String(o.t||"").trim())?" A pin with no number is a note with an emotion and no words; hover or tap it to see which.":"")+" The green flag is the present; the checkered flag is the goal. \u2190 PRESENT and FUTURE \u2192 run along the front; \u2191 HELP and \u2193 HINDER run back to front.</span></div>")+(E?'<div class="r"><i style="background:#fff;border:2px dashed #111;border-radius:50%"></i><span>A dashed ring: a cluster, notes from three or more people with the same emotion about the same thing. A faint dot: a note in no cluster. Tap a tag to read it; the list is under the map.</span></div>':"")+'<div class="r"><span style="color:#666">Drag to turn, scroll or pinch to zoom. '+($t?"Hover or tap the goal or a way to read it.":"Hover or tap a note, question, the goal, a number, or a way to read it.")+"</span></div>",(t.card||t.bare)&&(b.innerHTML='<details class="grlf"><summary>Legend</summary>'+b.innerHTML.replace("<b>LEGEND</b>","")+"</details>");let In=document.createElement("div");In.className="grfs fsleg";let Ei=document.createElement("button");Ei.type="button",Ei.className="grfs fslb",Ei.textContent="Hide legend";let lh=document.createElement("div");lh.className="grfs brand",lh.innerHTML="<b>THE BEAR CANYON METHOD</b> \xB7 BY OPERATIONAL COHERENCE",Ei.onclick=o=>{o.stopPropagation();let c=!In.classList.contains("shut");In.classList.toggle("shut",c),Ei.textContent=c?"Legend":"Hide legend",Jn=!1,vn()},[In,Ei,lh].forEach(o=>d.appendChild(o));let ch=()=>{In.innerHTML="";let o=b.cloneNode(!0);o.style.display="",o.querySelectorAll("details").forEach(c=>{c.open=!0}),In.appendChild(o)},ko=document.createElement("button"),Zn=document.createElement("button");ko.className=Zn.className="bt",ko.textContent="Reset view",Zn.textContent="Full screen";let Ln=document.createElement("button");Ln.className="bt tpb",Ln.textContent="Play the tour",Ln.dataset.st="play";let wr=document.createElement("button");wr.className="bt tpe",wr.textContent="End tour";let nr=document.createElement("button"),ir=document.createElement("button");nr.className=ir.className="bt tpn",nr.textContent="\u2039 Back",ir.textContent="Next \u203A",nr.title="The stop before",ir.title="The next stop";let ki=document.createElement("div");ki.className="tourbar",ki.appendChild(nr),ki.appendChild(Ln),ki.appendChild(ir),ki.appendChild(wr),d.appendChild(ki);let ws=(t.intro||[]).concat(t.read||[]),Ta=(t.intro||[]).length,ji=document.createElement("div");ji.style.cssText="position:absolute;top:8px;right:8px;display:flex;gap:6px;z-index:3",[ko,Zn].forEach(o=>{o.style.position="static",ji.appendChild(o)});let tM=ji;if(ji.classList.add("rbar"),t.__tog){let o=document.createElement("div");o.className="bt rtog",o.style.position="static",o.setAttribute("role","group"),o.setAttribute("aria-label","Which land to show"),[["Real land",!1],["Your landscape",!0]].forEach(([c,m])=>{let M=document.createElement("button");M.type="button",M.textContent=c;let S=m===g;M.className=S?"on":"",M.setAttribute("aria-pressed",S?"true":"false"),M.title=m?"The land your notes build: their emotions shape it, as on a problem map. Your pins stay where you put them.":"The real ground at this place, with your notes pinned on it.",M.onclick=A=>{A.stopPropagation(),S||t.__tog(m)},o.appendChild(M)}),ji.insertBefore(o,ji.firstChild)}(t.card||ws.length<2)&&(ki.style.display="none"),t.card&&(Zn.style.display="none"),d.appendChild(ji);let Er=document.createElement("button");Er.type="button",Er.className="bt",Er.textContent="Download",Er.style.position="static",ji.insertBefore(Er,ji.firstChild);let em=!t.card&&ws.length>=2&&!!window.MediaRecorder&&!!HTMLCanvasElement.prototype.captureStream,Qi=document.createElement("div");Qi.className="dlm",Qi.style.display="none",Qi.innerHTML='<div class="dlh">DOWNLOAD, WITH THE LEGEND</div><button type="button" data-k="png">Picture of this view (PNG)</button>'+(em?'<button type="button" data-k="vid">Video of the tour</button>':""),d.appendChild(Qi);let hh=document.createElement("div");hh.className="recb",hh.textContent="\u25CF RECORDING \xB7 the video downloads when the tour ends",d.appendChild(hh),Er.onclick=o=>{o.stopPropagation(),Qi.style.display=Qi.style.display==="none"?"flex":"none"},d.addEventListener("pointerdown",o=>{o.target.closest&&o.target.closest(".dlm,.bt")||(Qi.style.display="none")}),Qi.onclick=o=>{let c=o.target.closest("button");c&&(o.stopPropagation(),Qi.style.display="none",c.dataset.k==="png"?im():sm())};let uh=()=>{if(t.title)return t.title;let o=I=>{let B=I.cloneNode(!0);return B.querySelectorAll("span,button,i,a,.psum,.chev").forEach(F=>F.remove()),B.textContent.replace(/[+\u2212\u25BE\u25B8]\s*$/,"").replace(/\s+/g," ").trim()},c=i.closest&&i.closest(".secb"),m=c&&c.previousElementSibling;if(m&&/plab/.test(m.className)&&o(m))return o(m);let M=i.closest&&i.closest(".coa"),S=M&&M.querySelector(".hd b");if(S&&S.textContent.trim())return S.textContent.trim();let A=i;for(let I=0;I<30&&A;I++){let B=A.previousElementSibling;for(;B;){let F=B.matches&&B.matches(".plab,.gsec,h2,h3")?[B]:B.querySelectorAll?[].slice.call(B.querySelectorAll(".plab,h2,h3")):[],U=Y=>!(Y.style&&Y.style.display==="none")&&getComputedStyle(Y).display!=="none",O=F.filter(U)[F.filter(U).length-1];if(O){let Y=O.cloneNode(!0);Y.querySelectorAll(".psum,.chev,button").forEach(X=>X.remove());let V=Y.textContent.replace(/[+\u2212\u25BE\u25B8]\s*$/,"").replace(/\s+/g," ").trim();if(V)return V}B=B.previousElementSibling}A=A.parentElement}return"The landscape"},nm=()=>[].slice.call(b.querySelectorAll(".r")).map(o=>{let c=o.querySelector("i"),m=o.textContent.replace(/\s+/g," ").trim();if(!m||/^Drag to turn/.test(m))return null;let M=null;if(c){let S=getComputedStyle(c);M={bg:S.backgroundColor,img:S.backgroundImage,br:S.borderTopColor,bw:parseFloat(S.borderTopWidth)||0,round:parseFloat(S.borderTopLeftRadius)>4,h:Math.min(12,c.offsetHeight||12)}}return{c:M,t:m}}).filter(Boolean);function zo(o,c,m){let M=String(c).split(/\s+/),S=[],A="";return M.forEach(I=>{let B=A?A+" "+I:I;o.measureText(B).width>m&&A?(S.push(A),A=I):A=B}),A&&S.push(A),S}function Ho(o,c,m,M){let S=18*c,A=m>760*c?2:1,I=(m-S*2-(A-1)*24*c)/A,B=nm(),F=0;o.font=`${12.5*c}px Helvetica,Arial,sans-serif`;let U=B.map(et=>({r:et,L:zo(o,et.t,I-36*c)})),O=16*c,Y=Math.ceil(U.length/A),V=[0,0];U.forEach((et,H)=>{let ft=A===2&&H>=Y?1:0,wt=S+ft*(I+24*c),Vt=V[ft]+30*c;if(M){if(et.r.c){let tt=et.r.c;o.save();let lt=wt,gt=Vt+2*c,Mt=26*c,St=tt.h*c;if(/gradient/.test(tt.img)){let Dt=o.createLinearGradient(0,gt,0,gt+St);Dt.addColorStop(0,"#cfc8b8"),Dt.addColorStop(1,"#7d7566"),o.fillStyle=Dt}else o.fillStyle=tt.bg&&!/rgba\(0, 0, 0, 0\)/.test(tt.bg)?tt.bg:"#ccc";o.beginPath(),tt.round?o.arc(lt+St/2,gt+St/2,St/2,0,7):o.rect(lt,gt,Mt,St),o.fill(),tt.bw&&(o.lineWidth=tt.bw*c,o.strokeStyle=tt.br,o.stroke()),o.restore()}o.fillStyle="#333",o.textBaseline="top",o.font=`${12.5*c}px Helvetica,Arial,sans-serif`,et.L.forEach((tt,lt)=>o.fillText(tt,wt+(et.r.c?36*c:0),Vt+lt*O))}V[ft]+=et.L.length*O+6*c}),F=Math.max(V[0],V[1])+30*c;let X=[(f?T.textContent+". ":"")+"Landscape after Vigneaux (2026) and Juarrero (2023).","The Bear Canyon Method is free to use; attribution to Operational Coherence is required. operationalcoherence.com/bcm \xB7 "+new Date().toISOString().slice(0,10)];o.font=`${11*c}px Helvetica,Arial,sans-serif`;let $=[];return X.forEach(et=>zo(o,et,m-S*2).forEach(H=>$.push(H))),M&&(o.fillStyle="#222",o.font=`bold ${11*c}px Helvetica,Arial,sans-serif`,o.textBaseline="top",o.fillText("LEGEND",S,10*c),o.fillStyle="#666",o.font=`${11*c}px Helvetica,Arial,sans-serif`,$.forEach((et,H)=>o.fillText(et,S,F+H*15*c))),F+$.length*15*c+14*c}function od(o,c,m,M,S,A,I,B){let F=k.domElement;o.drawImage(F,m,M,S*c,A*c);let U=y.getBoundingClientRect();if(o.save(),o.beginPath(),o.rect(m,M,S*c,A*c),o.clip(),[].slice.call(y.children).forEach(O=>{let Y=getComputedStyle(O);if(Y.display==="none"||Y.visibility==="hidden"||+Y.opacity<.05)return;if(O.classList.contains("ldr")){let Mt=/translate\(([-\d.]+)px,\s*([-\d.]+)px\)\s*rotate\(([-\d.]+)rad\)/.exec(O.style.transform||"");if(!Mt)return;let St=+Mt[1],Dt=+Mt[2],Yt=+Mt[3],Rt=parseFloat(O.style.width)||0;o.strokeStyle="rgba(255,255,255,.7)",o.lineWidth=3*c,o.beginPath(),o.moveTo(m+St*c,M+Dt*c),o.lineTo(m+(St+Math.cos(Yt)*Rt)*c,M+(Dt+Math.sin(Yt)*Rt)*c),o.stroke(),o.strokeStyle="rgba(20,20,20,.8)",o.lineWidth=1*c,o.stroke();return}let V=O.getBoundingClientRect();if(!V.width)return;let X=m+(V.left-U.left)*c,$=M+(V.top-U.top)*c,et=V.width*c,H=V.height*c,ft=O.textContent.trim();if(!ft)return;let wt=/opacity\(([\d.]+)\)/.exec(O.style.filter||"");o.globalAlpha=(+Y.opacity||1)*(wt?+wt[1]:1);let Vt=Y.backgroundColor,tt=Vt&&!/rgba\(0, 0, 0, 0\)|transparent/.test(Vt),lt=Math.min(H/2,(parseFloat(Y.borderTopLeftRadius)||0)*c);if(tt){o.fillStyle=Vt,o.beginPath(),o.roundRect?o.roundRect(X,$,et,H,lt):o.rect(X,$,et,H),o.fill();let Mt=parseFloat(Y.borderTopWidth)||0;Mt&&(o.lineWidth=Mt*c,o.strokeStyle=Y.borderTopColor,o.stroke())}o.font=`${Y.fontWeight} ${parseFloat(Y.fontSize)*c}px ${Y.fontFamily}`,o.textBaseline="middle",o.textAlign="center";let gt=parseFloat(Y.letterSpacing)||0;try{o.letterSpacing=gt*c+"px"}catch{}tt||(o.strokeStyle="rgba(255,255,255,.95)",o.lineWidth=3.5*c,o.lineJoin="round",o.strokeText(ft,X+et/2,$+H/2+.5*c)),o.fillStyle=Y.color,o.fillText(ft,X+et/2,$+H/2+.5*c);try{o.letterSpacing="0px"}catch{}o.textAlign="left",o.globalAlpha=1}),I&&Qt.style.display==="block"){let O=(Qt.querySelector(".tt")||{}).textContent||"",Y=(Qt.querySelector(".tx")||{}).textContent||"",V=Math.min(620,S*.62)*c,X=14*c;o.font=`bold ${17*c}px Helvetica,Arial,sans-serif`;let $=O?zo(o,O,V-X*2):[];o.font=`${15*c}px Helvetica,Arial,sans-serif`;let et=Y?zo(o,Y,V-X*2):[],H=X*2+$.length*22*c+et.length*20*c+($.length&&et.length?6*c:0),ft=m+12*c,wt=M+14*c;o.fillStyle="rgba(255,255,255,.96)",o.fillRect(ft,wt,V,H),o.strokeStyle="#222",o.lineWidth=c,o.strokeRect(ft,wt,V,H),o.fillStyle="#111",o.textBaseline="top";let Vt=wt+X;o.font=`bold ${17*c}px Helvetica,Arial,sans-serif`,$.forEach(tt=>{o.fillText(tt,ft+X,Vt),Vt+=22*c}),$.length&&(Vt+=6*c),o.font=`${15*c}px Helvetica,Arial,sans-serif`,o.fillStyle="#333",et.forEach(tt=>{o.fillText(tt,ft+X,Vt),Vt+=20*c})}B||dh(o,c,m,M,S,A),o.restore()}function ld(o,c,m){o.save(),o.font=`bold ${12*c}px Helvetica,Arial,sans-serif`;try{o.letterSpacing="0px"}catch{}let M=o.measureText("THE BEAR CANYON METHOD \xB7 BY OPERATIONAL COHERENCE").width+48*1.4*c;return o.restore(),M<=m*c-36*c}function dh(o,c,m,M,S,A){o.save();let I="THE BEAR CANYON METHOD \xB7 BY OPERATIONAL COHERENCE";o.font=`bold ${12*c}px Helvetica,Arial,sans-serif`;try{o.letterSpacing=1.4*c+"px"}catch{}let B=o.measureText(I).width;if(ld(o,c,S))o.fillStyle="rgba(255,255,255,.78)",o.fillRect(m+S*c-B-26*c,M+8*c,B+16*c,22*c),o.fillStyle="#222",o.textBaseline="middle",o.fillText(I,m+S*c-B-18*c,M+19*c);else{let F=["THE BEAR CANYON METHOD","BY OPERATIONAL COHERENCE"],U=Math.max.apply(null,F.map(Y=>o.measureText(Y).width)),O=m+S*c/2;o.fillStyle="rgba(255,255,255,.78)",o.fillRect(O-U/2-8*c,M+8*c,U+16*c,38*c),o.fillStyle="#222",o.textBaseline="middle",o.textAlign="center",F.forEach((Y,V)=>o.fillText(Y,O+.7*c,M+(19+16*V)*c)),o.textAlign="left"}try{o.letterSpacing="0px"}catch{}if(!A){o.restore();return}o.globalAlpha=.09,o.translate(m+S*c/2,M+A*c/2),o.rotate(-.32),o.font=`bold ${Math.max(28,S/17)*c}px Helvetica,Arial,sans-serif`,o.textAlign="center",o.fillStyle="#fff",o.fillText("THE BEAR CANYON METHOD",0,0),o.restore()}function cd(o,c,m,M){o.fillStyle="#111";let S=15,A=M.toUpperCase();for(;S>9;S-=.5){o.font=`bold ${S*c}px Helvetica,Arial,sans-serif`;try{o.letterSpacing="0px"}catch{}if(o.measureText(A).width+A.length*1.6*c*S/15<=m-36*c)break}try{o.letterSpacing=1.6*c*S/15+"px"}catch{}o.textBaseline="middle",o.fillText(M.toUpperCase(),18*c,24*c);try{o.letterSpacing="0px"}catch{}o.strokeStyle="#222",o.lineWidth=c,o.beginPath(),o.moveTo(18*c,44*c),o.lineTo(m-18*c,44*c),o.stroke()}let hd=o=>"bcm-"+uh().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,48)+"-"+new Date().toISOString().slice(0,10)+"."+o;function ud(o,c){let m=document.createElement("a");m.href=URL.createObjectURL(o),m.download=c,document.body.appendChild(m),m.click(),setTimeout(()=>{URL.revokeObjectURL(m.href),m.remove()},4e3)}function im(){let o=k.getPixelRatio(),c=Math.max(2,o);k.setPixelRatio(c),vn(),Pt(),Th();let m=k.domElement,M=m.clientWidth,S=m.clientHeight,A=m.width/M,I=uh(),B=document.createElement("canvas").getContext("2d"),F=Ho(B,A,M*A,!1),U=52*A,O=document.createElement("canvas");O.width=Math.round(M*A),O.height=Math.round(S*A);let Y=O.getContext("2d");Y.fillStyle="#fff",Y.fillRect(0,0,O.width,O.height),od(Y,A,0,0,M,S,!0,!0);let V=0,X=O.height;try{let lt=Y.getImageData(0,0,O.width,O.height).data,gt=O.width*4,Mt=St=>{for(let Dt=St*gt;Dt<St*gt+gt;Dt+=4)if(lt[Dt]<238||lt[Dt+1]<238||lt[Dt+2]<238)return!0;return!1};for(;V<O.height&&!Mt(V);)V++;for(;X>V&&!Mt(X-1);)X--;X<=V&&(V=0,X=O.height)}catch{}let $=ld(B,A,M),et=$?0:44*A,H=14*A;V=Math.max(0,V-H-($?34*A:0)),X=Math.min(O.height,X+H);let ft=X-V,wt=ft/A,Vt=document.createElement("canvas");Vt.width=Math.round(M*A),Vt.height=Math.round(U+et+ft+F);let tt=Vt.getContext("2d");tt.fillStyle="#fff",tt.fillRect(0,0,Vt.width,Vt.height),cd(tt,A,Vt.width,I),tt.drawImage(O,0,V,O.width,ft,0,U+et,O.width,ft),$?dh(tt,A,0,U,M,wt):(dh(tt,A,0,U-4*A,M,0),tt.save(),tt.globalAlpha=.09,tt.translate(M*A/2,U+et+ft/2),tt.rotate(-.32),tt.font=`bold ${Math.max(28,M/17)*A}px Helvetica,Arial,sans-serif`,tt.textAlign="center",tt.fillStyle="#fff",tt.fillText("THE BEAR CANYON METHOD",0,0),tt.restore()),tt.save(),tt.translate(0,U+et+ft),Ho(tt,A,Vt.width,!0),tt.restore(),k.setPixelRatio(o),vn(),Oe=!0;try{Vt.toBlob(lt=>{lt&&ud(lt,hd("png"))},"image/png")}catch{alert("This picture could not be saved: the map imagery would not allow it.")}}var Tr=null;function sm(){if(Tr)return;hn&&rr(),ph();let o=!In.classList.contains("shut");o&&Ei.onclick({stopPropagation(){}});let c=k.domElement,m=c.clientWidth,M=c.clientHeight,S=c.width/m,A=uh(),I=document.createElement("canvas").getContext("2d"),B=Ho(I,S,m*S,!1),F=52*S,U=document.createElement("canvas");U.width=Math.round(m*S)&-2,U.height=Math.round(F+M*S+B)&-2;let O=document.createElement("canvas");O.width=U.width,O.height=Math.ceil(B),Ho(O.getContext("2d"),S,U.width,!0);let Y=["video/mp4;codecs=avc1","video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"],V=Y.find(H=>MediaRecorder.isTypeSupported(H))||"",X=U.captureStream(30),$=new MediaRecorder(X,V?{mimeType:V,videoBitsPerSecond:8e6}:void 0),et=[];$.ondataavailable=H=>{H.data&&H.data.size&&et.push(H.data)},$.onstop=()=>{let H=$.mimeType||V||"video/webm";ud(new Blob(et,{type:H}),hd(/mp4/.test(H)?"mp4":"webm"))},Tr={cv:U,c:U.getContext("2d"),s:S,vw:m,h:M,TOP:F,bandCv:O,title:A,mr:$,legOpen:o,t0:performance.now()},d.classList.add("recording"),$.start(500)}function rm(){let o=Tr;if(!hn){Tr=null,d.classList.remove("recording");try{o.mr.stop()}catch{}o.legOpen&&In.classList.contains("shut")&&Ei.onclick({stopPropagation(){}});return}let c=k.domElement;if(c.clientWidth!==o.vw||c.clientHeight!==o.h)return;let m=o.c;m.fillStyle="#fff",m.fillRect(0,0,o.cv.width,o.cv.height),cd(m,o.s,o.cv.width,o.title),od(m,o.s,0,o.TOP,o.vw,o.h,!0),m.drawImage(o.bandCv,0,o.TOP+o.h*o.s)}let Es=-1e9;for(let o=0;o<ge.length;o++)ge[o]>Es&&(Es=ge[o]);let Go=[];[-a/2-16,a/2].forEach(o=>[_e-30,Es+14].forEach(c=>[-l/2,l/2].forEach(m=>Go.push(new G(o,c,m)))));function sr(){let o=new G(0,(_e+Es)/2-6,8),c=new G(0,290,330).normalize(),m=440;for(let Y=0;Y<6;Y++){j.position.copy(o).addScaledVector(c,m),j.lookAt(o),j.updateMatrixWorld();let V=0;Go.forEach(X=>{let $=X.clone().project(j);V=Math.max(V,Math.abs($.x),Math.abs($.y))}),m*=V/.99}j.position.copy(o).addScaledVector(c,m),j.lookAt(o),j.updateMatrixWorld();let M=1,S=-1,A=1,I=-1;Go.forEach(Y=>{let V=Y.clone().project(j);M=Math.min(M,V.y),S=Math.max(S,V.y),A=Math.min(A,V.x),I=Math.max(I,V.x)});let B=new G(0,1,0).applyQuaternion(j.quaternion),F=new G(1,0,0).applyQuaternion(j.quaternion),U=Math.tan(j.fov*Math.PI/360)*m,O=B.multiplyScalar((M+S)/2*U).add(F.multiplyScalar((A+I)/2*U*j.aspect));o.add(O),j.position.copy(o).addScaledVector(c,m),yt.target.copy(o),yt.update(),Oe=!0}let Qt=document.createElement("div");Qt.className="tourcap",Qt.setAttribute("aria-live","polite"),d.appendChild(Qt);let hn=null,am=new Bn({color:"#ffffff",transparent:!0,opacity:.95,depthTest:!1,depthWrite:!1}),dd=new Bn({color:"#ffffff",transparent:!0,opacity:.3,depthTest:!1,depthWrite:!1}),Ts=new ri,om=new le(new gr(16,.9,8,72),am),lm=new le(new gr(16,3.4,8,72),dd);[om,lm].forEach(o=>{o.rotation.x=-Math.PI/2,o.renderOrder=999,Ts.add(o)}),Ts.visible=!1,it.add(Ts);function Aa(o){if(di.forEach(m=>m.el.classList.remove("tfoc")),!o||!o.at){Ts.visible=!1,Oe=!0;return}Ts.position.set(It(o.at[0]),kt(o.at[0],o.at[1])+2,qt(o.at[1])),Ts.visible=!0;let c={};(((o.title||"")+" "+(o.cap||o.text||"")).match(/\b[NP]\d+\b/g)||[]).forEach(m=>{c[m]=1}),di.forEach(m=>{/\bnl\b/.test(m.el.className)&&c[m.el.textContent.trim()]&&m.el.classList.add("tfoc")}),Oe=!0}function cm(o){if(!Ts.visible)return;let c=Math.sin(o/280);Ts.scale.setScalar(1+.07*c),dd.opacity=.26+.14*c}let fd=o=>o<.5?2*o*o:1-Math.pow(-2*o+2,2)/2;function hm(){let o=j.position.clone(),c=yt.target.clone();sr();let m=j.position.clone(),M=yt.target.clone();return j.position.copy(o),yt.target.copy(c),j.lookAt(c),[m,M]}function pd(o){let c=ws[o];if(o<Ta||!c||c.grp==null||!t.actMean)return"";let m=ws[o-1];return(o===Ta||!m||m.grp!==c.grp)&&t.actMean[c.grp]||""}function um(o){let c=ws[o],m=t.groups||[];Qt.innerHTML='<div class="ta"></div><div class="tm"></div><div class="tt"></div><div class="tx"></div><div class="tp"><i></i></div>';let M=pd(o);Qt.querySelector(".tm").textContent=M,Qt.querySelector(".tm").style.display=M?"":"none",Qt.querySelector(".ta").textContent=c.act||m[c.grp]||"",Qt.querySelector(".tt").textContent=(o<Ta?"":o-Ta+1+" \xB7 ")+(c.title||""),Qt.querySelector(".tx").textContent=String(c.cap||c.text||"").replace(/\s*\(\s*(?:after\s+)?Vigneaux,?\s*2026\s*\)/g,"").replace(/\s+in Vigneaux \(2026\)/g,"")}let fh=!1;function rr(){hn&&(hn=null,Aa(null),d.classList.remove("touring"),yt.enabled=!0,Qt.style.display="none",Ln.textContent="Play the tour",Ln.dataset.st="play",Ln.title="",wr.style.display=nr.style.display=ir.style.display="none",fh&&(fh=!1,d.classList.contains("fs")&&Zn.onclick()),pe.forEach(o=>o.el.classList.remove("on")),t.onHL&&t.onHL(null),Jn=!1,sr(),Oe=!0)}function md(){let o=hn;!o||o.paused!=null||(o.paused=(performance.now()-o.start)/1e3,yt.enabled=!0,Ln.textContent="Play",Ln.dataset.st="play",Oe=!0)}function dm(){let o=hn;if(!o||o.paused==null)return;let c=o.legs[0];for(let m of o.legs)o.paused>=m.t0&&(c=m);c.a=[j.position.clone(),yt.target.clone()],o.start=performance.now()-c.t0*1e3,o.paused=null,yt.enabled=!1,Ln.textContent="Pause",Ln.dataset.st="pause",Nt=null,ze(),Oe=!0}function ph(){if(hn)return hn.paused!=null?dm():md();!t.card&&!d.classList.contains("fs")&&(fh=!0,Zn.onclick());let[o,c]=hm(),m=o.distanceTo(c),M=ws.length,S=+window.gsmTourSlow||1,A=1.2*S,I=[],B=(O,Y)=>(Math.max(2.4,Math.min(6,((O.title||"")+" "+(O.cap||O.text||"")).split(/\s+/).length/3.3))+Math.min(5,pd(Y).split(/\s+/).filter(Boolean).length/3.6))*S,F=[j.position.clone(),yt.target.clone()];ws.forEach((O,Y)=>{if(!O.at){I.push({i:Y,a:F,b:[o.clone(),c.clone()],fly:A,hold:B(O,Y)}),F=[o.clone(),c.clone()];return}let V=new G(It(O.at[0]),kt(O.at[0],O.at[1]),qt(O.at[1])),X=-.55+1.1*(M>1?Y/(M-1):.5),$=.74,et=Math.max(yt.minDistance+10,m*.55),H=V.clone().add(new G(Math.sin($)*Math.sin(X),Math.cos($),Math.sin($)*Math.cos(X)).multiplyScalar(et)),ft=V.clone().add(new G(0,et*.08,0));I.push({i:Y,a:F,b:[H,ft],fly:A,hold:B(O,Y)}),F=[H,ft]}),I.push({i:-1,a:F,b:[o,c],fly:1.4*S,hold:0});let U=0;I.forEach(O=>{O.t0=U,U+=O.fly+O.hold}),d.classList.add("touring"),hn={legs:I,start:performance.now(),total:U,cur:-2,paused:null},yt.enabled=!1,Qt.style.display="block",Ln.textContent="Pause",Ln.dataset.st="pause",Ln.title="Escape also ends the tour",wr.style.display=nr.style.display=ir.style.display="inline-block",Nt=null,ze(),Oe=!0}function gd(o){let c=hn;if(!c)return;let m=c.legs.findIndex(A=>A.i===c.cur);m<0&&(m=0);let M=Math.max(0,Math.min(c.legs.length-1,m+o));if(M===c.legs.length-1&&o>0&&m===c.legs.length-2){rr();return}let S=c.legs[M];S.a=[j.position.clone(),yt.target.clone()],c.start=performance.now()-S.t0*1e3,c.paused=null,c.cur=-2,yt.enabled=!1,Ln.textContent="Pause",Ln.dataset.st="pause",Nt=null,ze(),Oe=!0}nr.onclick=o=>{o.stopPropagation(),gd(-1)},ir.onclick=o=>{o.stopPropagation(),gd(1)};function fm(o){let c=hn;if(c.paused!=null){yt.update();return}let m=(o-c.start)/1e3;if(m>=c.total){rr();return}let M=c.legs[0];for(let I of c.legs)m>=I.t0&&(M=I);if(cm(o),M.i!==c.cur)if(c.cur=M.i,Aa(M.i>=0?ws[M.i]:null),M.i>=0){um(M.i);let I=M.i-Ta;pe.forEach((B,F)=>B.el.classList.toggle("on",F===I)),t.onHL&&t.onHL(I>=0?I:null)}else Qt.style.display="none",pe.forEach(I=>I.el.classList.remove("on")),t.onHL&&t.onHL(null);let S=fd(Math.min(1,(m-M.t0)/M.fly));j.position.lerpVectors(M.a[0],M.b[0],S),yt.target.lerpVectors(M.a[1],M.b[1],S),j.lookAt(yt.target);let A=Qt.querySelector(".tp i");A&&(A.style.width=(100*m/c.total).toFixed(1)+"%"),Oe=!0}var tn=null;let Ti=new ri;it.add(Ti);let Ra=new Xe({color:"#f2b400",roughness:.4,emissive:"#5a3c00",emissiveIntensity:.35}),Ca=new Bn({color:"#111111"});Te(Ra,9),Te(Ca,8);let mh=new Bn({color:"#f2b400",transparent:!0,opacity:.5,depthTest:!1,depthWrite:!1,side:Xn}),xd=(o,c,m)=>{if(c===0)return"START";if(c===m-1)return"GOAL";let M=null,S=4.5;return t.notes.forEach(A=>{let I=Math.hypot(A.x-o[0],A.y-o[1]);I<S&&(S=I,M=A)}),M?{k:(t.np||"N")+M.k,n:M}:{k:"a turn",n:null}};function _d(o){let c=Ze[o];if(!c||!c.stops||c.stops.length<3)return null;let m=c.rp,M=[],S=[],A=0,I={};c.stops.forEach((U,O)=>{if(O&&Math.hypot(U[0]-c.stops[O-1][0],U[1]-c.stops[O-1][1])<3&&O<c.stops.length-1){(I[M.length-1]=I[M.length-1]||[]).push(U);return}let Y=-1,V=1e9;for(let X=A;X<m.length;X++){let $=Math.hypot(m[X][0]-U[0],m[X][1]-U[1]);if($<4.5){Y=X;break}$<V&&(V=$,Y=X)}O===c.stops.length-1&&(Y=m.length-1),O===0&&(Y=0),A=Y,M.push(U),S.push(Y)});let B=M.map((U,O)=>{let Y=O===M.length-1&&c.end?c.end:xd(U,O,M.length);if(typeof Y=="string"||!I[O])return Y;let V=[Y.k];return I[O].forEach(X=>{let $=xd(X,1,3);typeof $!="string"&&$.n&&V.indexOf($.k)<0&&V.push($.k)}),{k:V.join(" + "),n:Y.n,all:V}}),F=M.length-2;if(F>9){let U=Math.min(7,Math.max(3,Math.round(F/7))),O=wt=>typeof B[wt]=="string"||!B[wt].n?null:B[wt].n.e,Y=[];for(let wt=1;wt<F;wt++)Y.push({at:wt,s:Math.hypot(M[wt+1][0]-M[wt][0],M[wt+1][1]-M[wt][1])+(O(wt)!==O(wt+1)?14:0)});let V=Y.sort((wt,Vt)=>Vt.s-wt.s).slice(0,U-1).map(wt=>wt.at).sort((wt,Vt)=>wt-Vt),X=[],$=1;V.concat([F]).forEach(wt=>{let Vt=[];for(let tt=$;tt<=wt;tt++)Vt.push(tt);Vt.length&&X.push(Vt),$=wt+1});let et=[M[0]],H=[0],ft=[B[0]];return X.forEach((wt,Vt)=>{let tt=wt.reduce((Yt,Rt)=>Yt+M[Rt][0],0)/wt.length,lt=wt.reduce((Yt,Rt)=>Yt+M[Rt][1],0)/wt.length,gt=[],Mt={},St=null,Dt=1e9;wt.forEach(Yt=>{let Rt=B[Yt];if(typeof Rt=="string"||!Rt.n)return;(Rt.all||[Rt.k]).forEach(Ce=>{gt.indexOf(Ce)<0&&gt.push(Ce)}),Rt.n.e!=null&&(Mt[Rt.n.e]=(Mt[Rt.n.e]||0)+(Rt.all?Rt.all.length:1));let he=Math.hypot(Rt.n.x-tt,Rt.n.y-lt);he<Dt&&(Dt=he,St=Rt.n)}),et.push([tt,lt]),H.push(S[wt[wt.length-1]]),ft.push({k:"Cluster "+(Vt+1),n:St,cl:{i:Vt+1,ids:gt,E:Mt,pts:wt.map(Yt=>M[Yt]),cx:tt,cy:lt}})}),et.push(M[M.length-1]),H.push(S[S.length-1]),ft.push(B[B.length-1]),{k:o,w:c,st:et,idx:H,names:ft,ncl:X.length,nstops:F}}return{k:o,w:c,st:M,idx:S,names:B}}let As=new ri;it.add(As);let Ar=[];function pm(o){for(;As.children.length;)As.children.pop().geometry.dispose();Ar.forEach(c=>{c.hid=!0,c.el.style.display="none"}),Ar=[],o.names.forEach(c=>{if(typeof c=="string"||!c.cl)return;let m=c.cl,M=Object.keys(m.E).sort((X,$)=>m.E[$]-m.E[X])[0],S=M!=null?`rgb(${t.emo[M][1].join(",")})`:"#555",A=Math.max(7,Math.min(60,Math.max(...m.pts.map(X=>Math.abs(X[0]-m.cx)))+6)),I=Math.max(7,Math.min(45,Math.max(...m.pts.map(X=>Math.abs(X[1]-m.cy)))+6)),B=[];for(let X=0;X<72;X++){let $=X/72*Math.PI*2,et=Math.max(1,Math.min(a-1,m.cx+Math.cos($)*A)),H=Math.max(1,Math.min(l-1,m.cy+Math.sin($)*I));B.push(new G(It(et),kt(et,H),qt(H)))}let F=new ci(B,!0),U=Te(new Xe({color:new Se(S),roughness:.8,opacity:1}),10),O=Te(new Xe({color:16777215,roughness:.9,opacity:.9}),9),Y=Math.max(14,Math.round(F.getLength()/7));for(let X=0;X<Y;X++){let $=X/Y,et=(X+.55)/Y,H=new le(mn(F,3.6,3.4,12,$,et),O);H.renderOrder=23,H.userData.cl=m.i,As.add(H);let ft=new le(mn(F,2.2,3.6,12,$,et),U);ft.renderOrder=24,ft.userData.cl=m.i,As.add(ft)}let V=Pn(String(m.i),"wl",m.cx,Math.max(2,m.cy-I),4,7,-13,-13);V.el.style.background=S,V.el.style.color="#fff",V.el.style.borderColor="#fff",V.cl=m.i,Ar.push(V)})}function yd(o){As.children.forEach(c=>{let m=c.userData.cl===o;c.material=c.material,c.visible=!0,c.material.opacity=m?1:.35}),Ar.forEach(c=>{c.el.style.opacity=c.cl===o?"1":"0.45"})}let Vo=(o,c,m)=>{let M=o.filter((A,I)=>I%2===0||I===o.length-1).map(A=>new G(It(A[0]),kt(A[0],A[1])+2+c*.4,qt(A[1])));if(M.length<2)return null;M.length===2&&M.splice(1,0,M[0].clone().lerp(M[1],.5));let S=new ci(M);return{c:S,g:mn(S,m*2.4,m>2.5?1.6:m>1.5?1.8:1.6)}};function gh(){for(;Ti.children.length;){let o=Ti.children.pop();o.geometry.dispose(),o.material!==Ra&&o.material!==Ca&&o.material!==mh&&o.material.dispose()}}let vd=0;function Md(o){let c=window.gsmNav;if(!c)return;let m=vd;vd=o,!(c.busy()||o===m)&&(!m&&o?c.push("walk",()=>ts(),{h:i}):o?o>m?c.push("walkstep",()=>Rs(m-1),{h:i,f:m}):c.dropWhile(M=>M.k==="walkstep"&&M.x&&M.x.h===i&&M.x.f>=o):c.dropLast(M=>M.k==="walk"&&M.x&&M.x.h===i))}let mm=o=>{let c=String(o).slice((t.np||"N").length);return t.notes.find(m=>String(m.k)===c)||null};function xh(o,c){let m=o.names[c],M=o.st.length-1,S={i:c,n:M,k:o.k,goal:c===M,end:(c===M||!c)&&(Ze[o.k]||{}).end||null,x:o.st[c]?o.st[c][0]:null,y:o.st[c]?o.st[c][1]:null,name:typeof m=="string"?m:m.k,ks:[],E:{},cl:!1};if(typeof m!="string"){let A=m.cl?m.cl.ids:m.n?m.all||[m.k]:[];S.cl=!!m.cl,S.nt=[],A.forEach(I=>{let B=mm(I);B&&(S.ks.push(+B.k),S.nt.push({id:(t.np||"N")+B.k,t:String(B.t||""),e:B.e,emo:B.e!=null&&t.emo[B.e]?t.emo[B.e][0].toLowerCase():null,rgb:B.e!=null&&t.emo[B.e]?"rgb("+t.emo[B.e][1].join(",")+")":null}),B.e!=null&&(S.E[B.e]=(S.E[B.e]||0)+1))})}return S}let ar=document.createElement("div");ar.className="wnp",d.appendChild(ar);let _h=o=>String(o??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");function gm(o){ar.innerHTML='<div class="wnph">THE NOTES HERE</div>'+o.ks.map(c=>{let m=t.notes.find(M=>String(M.k)===String(c));return m?'<div class="wnr"><b>'+_h((t.np||"N")+m.k)+"</b>"+(m.e!=null?' <span class="wne" style="background:rgb('+t.emo[m.e][1].join(",")+')"></span>'+t.emo[m.e][0].toLowerCase():"")+" \xB7 "+_h(String(m.t||"").replace(/\s+/g," "))+"</div>":""}).join("")}function bd(o,c,m,M){let S=Qt.querySelector(".wk"),A=o.names,I=B=>typeof B=="string"?B:B.k;if(A.forEach((B,F)=>{if(F){let O=document.createElement("i");O.textContent="\u203A",S.appendChild(O)}let U=document.createElement("span");U.textContent=I(B),U.className=m?"dn":F===c?"at":F===c-1?"fr":F<c?"dn":"",U.title=F?"Go to stop "+F:"The start",U.onclick=O=>{O.stopPropagation(),Rs(F)},S.appendChild(U)}),t.onAhead){let B=document.createElement("i");B.textContent="\u203A",S.appendChild(B);let F=document.createElement("span");F.textContent="LOOKING AHEAD",F.className=m?M&&M.names&&M.names.length>1?"dn":"at":"",F.title="What the landscape may be disposed to do, if this pathway is followed to the end",F.onclick=U=>{U.stopPropagation(),Rr(0)},S.appendChild(F),m&&M&&M.names&&M.names.length>1&&M.names.forEach((U,O)=>{let Y=document.createElement("i");Y.textContent="\u203A",S.appendChild(Y);let V=document.createElement("span");V.textContent=U,V.className=O===M.step?"at":O<M.step?"dn":"",V.onclick=X=>{X.stopPropagation(),Rr(O)},S.appendChild(V)})}}function Rs(o){let c=tn;if(!c)return;let m=c.st.length;o=Math.max(0,Math.min(m-1,o)),c.i=o,c.ah=null,Md(o+1),gh();let M=c.w.ri,S=c.idx[Math.max(0,o-1)],A=c.idx[o];if(o&&S>0){let V=Vo(c.w.rp.slice(0,S+1),M,.9);V&&Ti.add(new le(V.g,Te(new Xe({color:c.k==="B"?"#666666":Yn[c.k]||"#111",roughness:.8}),7)))}let I=o?Vo(c.w.rp.slice(S,Math.max(S+2,A+1)),M,2.1):null;if(I){Ti.add(new le(I.g,Ra)),Ti.add(new le(I.g.clone(),mh));let V=Vo(c.w.rp.slice(S,Math.max(S+2,A+1)),M,3.6);V&&Ti.add(new le(V.g,Ca));let X=I.c.getLength(),$=Math.max(0,1-13/X);Ti.add(new le(mn(I.c,11,1.9,16,$,1,!0),Ra)),Ti.add(new le(mn(I.c,14.5,1.8,16,Math.max(0,$-1.5/X),1,!0),Ca))}Ti.children.forEach(V=>{V.renderOrder=V.material===Ra?22:V.material===Ca?21:V.material===mh?19:20});let B=c.names,F=B[o],U=B[Math.max(0,o-1)];Aa({at:c.st[o],title:(o?[U,F]:[F]).map(V=>typeof V=="string"?"":V.k).join(" ")}),c.ncl&&yd(F&&F.cl?F.cl.i:-1);let O=xh(c,o),Y=null;if(t.onStop)try{Y=t.onStop(O)}catch{Y=null}else if(t.onWalk)try{t.onWalk(o,m-1)}catch{}Sd(c,o,O,Y),Qt.scrollTop=0,Cs.disabled=o<=0,Ps.textContent=o>=m-1?t.onAhead?"Look ahead \u203A":"Done":"Next \u203A",Td(o),vh(),Oe=!0}function Sd(o,c,m,M){let S=o.st.length,A=o.names[c];if(Ad(!1),bd(o,c,!1),Qt.querySelector(".ta").textContent="PATHWAY "+o.k+(c?" \xB7 STOP "+c+" OF "+(S-1)+" \xB7 "+(m.goal?m.end||"THE GOAL":String(m.name).toUpperCase()):" \xB7 START \xB7 THE LANDSCAPE AS IT IS NOW"),M)Qt.querySelector(".tx").innerHTML=M.story||"",Qt.querySelector(".wbk").innerHTML=(M.blocks||[]).map(I=>'<div class="wb1"><span class="wbl">'+_h(I.lab)+"</span> "+I.html+"</div>").join("");else{let I=typeof A=="string"?null:A.n;Qt.querySelector(".tx").textContent=A==="GOAL"?t.goalText||"The goal.":I?String(I.t||"").slice(0,220):""}ar.classList.remove("on"),Is.classList.toggle("off",!m.ks.length||!!(M&&M.said)),Is.textContent="The notes here",gm(m)}function Rr(o){let c=tn;if(!c||!t.onAhead)return;let m=null;try{m=t.onAhead(o)}catch{m=null}if(!m){ts();return}c.ah=m,gh(),Aa(null),c.ncl&&yd(-1);let M=Vo(c.w.rp,c.w.ri,1.2);if(M){let S=new le(M.g,Te(new Xe({color:c.k==="B"?"#666666":Yn[c.k]||"#111",roughness:.8}),7));S.renderOrder=20,Ti.add(S)}wd(c,m),Qt.scrollTop=0,Cs.disabled=!1,Ps.textContent=m.max&&m.step<m.max?"Next \u203A":"Done",Td(c.st.length+(m.step||0)),vh(),Oe=!0}function wd(o,c){Ad(!0),bd(o,-1,!0,c),Qt.querySelector(".ta").textContent="PATHWAY "+o.k+" \xB7 LOOKING AHEAD, IF THIS PATHWAY IS FOLLOWED TO THE END"+(c.label?" \xB7 "+c.label:c.max?" \xB7 STEP "+c.step+" OF "+c.max:""),Qt.querySelector(".tx").innerHTML=c.story||"",Qt.querySelector(".wbk").innerHTML=c.side||"",ar.classList.remove("on"),Is.classList.add("off")}function xm(o){if(!t.card)return;Qt.style.removeProperty("height"),Qt.style.removeProperty("overflow-y");let c=0,m=()=>{c=Math.max(c,Qt.offsetHeight)};for(let S=0;S<o.st.length;S++){let A=xh(o,S),I=null;if(t.onStop)try{I=t.onStop(A)}catch{I=null}Sd(o,S,A,I),m()}for(let S=0;S<(o.na||0);S++){let A=null;try{A=t.onAhead(S,"text")}catch{A=null}A&&(wd(o,A),m())}let M=Math.max(160,Math.round(window.innerHeight*.45));c=Math.min(M,c||M),o.capH=c,Qt.style.setProperty("height",c+"px","important"),Qt.style.setProperty("overflow-y","auto","important")}function _m(){Qt.style.removeProperty("height"),Qt.style.removeProperty("overflow-y")}let yh=new G;function vh(){let o=tn;if(!o)return;if(d.classList.contains("capdock")){Qt.style.top="",(d.classList.contains("fs")||d.classList.contains("cfs"))&&Math.abs(Qt.offsetHeight+16-(d._capH||0))>2&&vn();return}let c=k.domElement.clientWidth,m=k.domElement.clientHeight,M=parseFloat(k.domElement.style.marginLeft)||0,S=o.idx[Math.max(0,o.i-1)],A=o.idx[o.i],I=[];for(let H=S;H<=A;H+=Math.max(1,Math.floor((A-S)/12)))I.push(o.w.rp[H]);I.push(o.w.rp[A]);let B=I.map(H=>(yh.set(It(H[0]),kt(H[0],H[1])+2,qt(H[1])).project(j),[M+(yh.x*.5+.5)*c,(-yh.y*.5+.5)*m])),F=Qt.offsetWidth,U=Qt.offsetHeight,O=d.clientWidth,Y=d.clientHeight,V=18,X=[[M+12,44],[M+12,Y-U-12],[O-F-12,Y-U-12],[O-F-12,44]],$=X[0],et=1e9;X.forEach(([H,ft])=>{let wt=B.filter(([Vt,tt])=>Vt>H-V&&Vt<H+F+V&&tt>ft-V&&tt<ft+U+V).length;wt<et&&(et=wt,$=[H,ft])}),Qt.style.left=Math.max(M+4,$[0])+"px",Qt.style.right="auto",Qt.style.top=Math.max(4,$[1])+"px"}let Cr=null;function ym(){!t.card||Cr||(Cr={fs:!d.classList.contains("fs"),leg:!In.classList.contains("shut"),z:yt.enableZoom,p:yt.enablePan},Cr.fs&&(ch(),d.classList.add("fs"),document.documentElement.style.overflow="hidden"),d.classList.add("console"),In.classList.add("shut"),Ei.textContent="Legend",yt.enableZoom=!1,yt.enablePan=!1,Jn=!1,vn())}function vm(){if(!Cr)return;let o=Cr;Cr=null,d.classList.remove("console"),yt.enableZoom=o.z,yt.enablePan=o.p,ar.classList.remove("on"),o.leg&&(In.classList.remove("shut"),Ei.textContent="Hide legend"),o.fs&&(d.classList.remove("fs"),document.documentElement.style.overflow="",Zn.textContent="Full screen"),Jn=!1,vn()}function Ed(o){hn&&rr(),o=o||Ea||De;let c=_d(o);if(!c)return;if(t.onWalkStart)try{t.onWalkStart(o,c.names.map((S,A)=>A?xh(c,A):null))}catch{}let m=_d(o)||c;tn=m,d.classList.add("walking"),Nt=null,ze(),ym(),Object.keys(Ze).forEach(S=>{let A=Ze[S];A.mat.opacity=S===m.k?.22:.06,A.edge&&(A.edge.material.opacity=S===m.k?.15:.05),A.shell&&(A.shell.opacity=.05),(A.nums||[]).forEach(I=>{I.hid=!0}),A.badges.forEach(I=>{I.el.style.opacity=.2})}),m.ncl&&pm(m);let M=0;if(t.onAhead)try{let S=t.onAhead(0,!0);M=S?S.names&&S.names.length?S.names.length:1:0}catch{M=0}m.na=M,sn.min=0,sn.max=String(m.st.length-1+M),xm(m),vn(),Rs(0)}yt.addEventListener("end",()=>{tn&&vh()});function ts(){if(tn){for(Wo(!1),tn=null,Md(0),gh();As.children.length;)As.children.pop().geometry.dispose();if(Ar.forEach(o=>{o.hid=!0,o.el.style.display="none"}),Ar=[],Aa(null),d.classList.remove("walking"),Qt.style.display="none",_m(),Qt.innerHTML="",Qt.style.top="",Qt.style.right="",oh(),Sh(),t.onWalk)try{t.onWalk(null)}catch{}vm(),Oe=!0}}let Pa=document.createElement("div");Pa.className="walkbar";let Ia=document.createElement("button"),Cs=document.createElement("button"),Ps=document.createElement("button"),Pr=document.createElement("button"),Is=document.createElement("button");Ia.className="bt wpl",Cs.className="bt",Pr.className="bt wend",Ps.className="bt wnx",Is.className="bt wnts",Cs.textContent="\u2039 Back",Ps.textContent="Next \u203A",Pr.textContent="\u2715",Pr.title="End the walk (Esc)",Pr.setAttribute("aria-label","End the walk"),Is.textContent="The notes here",[Cs,Ps,Pr,Is].forEach(o=>{o.type="button",Pa.appendChild(o)}),Ia.type="button";let sn=document.createElement("input");sn.type="range",sn.className="wsld",sn.step="1",sn.min="0",sn.max="2",sn.value="0",sn.setAttribute("aria-label","Move along the pathway"),Pa.insertBefore(sn,Cs);let Mh=0,bh=!1;function Td(o){bh=!0,sn.value=String(o);let c=(o-+sn.min)/Math.max(1,+sn.max-+sn.min);sn.style.setProperty("--p",(100*c).toFixed(1)+"%"),bh=!1}function Mm(){Mh=0;let o=tn;if(!o)return;let c=+sn.value,m=o.st.length;if(c<=m-1)(o.ah||o.i!==c)&&Rs(c);else{let M=c-m;(!o.ah||o.ah.step!==M)&&Rr(M)}}sn.addEventListener("input",o=>{o.stopPropagation(),!bh&&(sn.style.setProperty("--p",(100*(+sn.value-+sn.min)/Math.max(1,+sn.max-+sn.min)).toFixed(1)+"%"),Mh||(Mh=requestAnimationFrame(Mm)))}),["pointerdown","click","keydown"].forEach(o=>sn.addEventListener(o,c=>c.stopPropagation()));function Ad(o){(Pa.parentNode!==Qt||!Qt.querySelector(":scope > .wrow"))&&(Qt.innerHTML='<div class="wk"></div><div class="ta"></div><div class="wrow"><div class="tx"></div><div class="wbk"></div></div>',Qt.appendChild(Pa)),Qt.querySelector(".wk").innerHTML="",Qt.querySelector(".ta").textContent="",Qt.querySelector(".tx").innerHTML="",Qt.querySelector(".wbk").innerHTML="",Qt.querySelectorAll(".tx, .wbk").forEach(c=>c.classList.toggle("wah",o))}let Ls=!1,La=null,or=document.createElement("div");or.className="wplb",or.innerHTML="<i></i>";function Rd(o){let c=or.firstChild;if(c.style.transition="none",c.style.width="0%",!o){or.style.display="none";return}or.parentNode!==Qt&&Qt.appendChild(or),or.style.display="block",c.offsetWidth,c.style.transition="width "+o+"ms linear",c.style.width="100%"}function Wo(o){Ls=!!o,clearTimeout(La),La=null,Rd(0),Ia.textContent=Ls?"\u275A\u275A Pause":"\u25B6 Play",Ia.title=Ls?"Pause the walk":"Play the walk on its own",d.classList.toggle("wplaying",Ls)}function bm(){if(clearTimeout(La),La=null,!Ls||!tn)return;let o=tn;if(o.ah&&!(o.ah.max&&o.ah.step<o.ah.max)){Wo(!1);return}let c=Qt.querySelector(".tx"),m=c?c.textContent.length:300,M=Math.min(14e3,5e3+m*12);Rd(M),La=setTimeout(()=>{Ls&&tn===o&&Ps.onclick({stopPropagation(){}})},M)}Ia.onclick=o=>{o.stopPropagation(),tn&&(Wo(!Ls),Ls&&bm())},Wo(!1),Cs.onclick=o=>{o.stopPropagation();let c=tn;c&&(c.ah?c.ah.max&&c.ah.step>c.ah.min?Rr(c.ah.step-1):Rs(c.st.length-1):Rs(c.i-1))},Ps.onclick=o=>{o.stopPropagation();let c=tn;c&&(c.ah?c.ah.max&&c.ah.step<c.ah.max?Rr(c.ah.step+1):ts():c.i>=c.st.length-1?t.onAhead?Rr(0):ts():Rs(c.i+1))},Pr.onclick=o=>{o.stopPropagation(),ts()},Is.onclick=o=>{o.stopPropagation();let c=ar.classList.toggle("on");Is.textContent=c?"Hide the notes":"The notes here"};let Na=document.createElement("div");Na.className="wad",Na.innerHTML='<span class="wadt">See the dynamics of change in action</span>',d.appendChild(Na);let lr=document.createElement("button");lr.type="button",lr.className="bt wgo",lr.style.position="static",lr.textContent="Walk through it and look ahead",Na.appendChild(lr);function Sh(){let o=Ea||De,c=Ze[o]&&Ze[o].stops&&Ze[o].stops.length>=3;Na.style.display=t.card&&c?"":"none",lr.title="Pathway "+o+", stop by stop, then what the landscape may be disposed to do if it is followed to the end"}lr.onclick=o=>{o.stopPropagation(),tn?ts():Ed()},document.addEventListener("keydown",o=>{!tn||!i.isConnected||o.target!==sn&&(o.key==="ArrowRight"?(o.preventDefault(),Ps.onclick(o)):o.key==="ArrowLeft"?(o.preventDefault(),Cs.onclick(o)):o.key==="Escape"&&ts())}),Sh(),Ln.onclick=o=>{o.stopPropagation(),ph()},wr.onclick=o=>{o.stopPropagation(),rr()},d.addEventListener("pointerdown",o=>{hn&&!(o.target.closest&&o.target.closest(".bt,.grfs"))&&md()}),ko.onclick=()=>{hn&&rr(),Jn=!1,sr()},Zn.onclick=()=>{let o=!d.classList.contains("fs");o&&ch(),Jn=!1,d.classList.toggle("fs",o),t.onFs&&t.onFs(o,d),Zn.textContent=o?"Close full screen":"Full screen",document.documentElement.style.overflow=o?"hidden":"",vn()};let Cd=o=>{if(o.key!=="Escape")return;hn?rr():d.classList.contains("fs")&&Zn.onclick();let c=d.classList.contains("fs");Zn.textContent==="Close full screen"!==c&&(Zn.textContent=c?"Close full screen":"Full screen",c||(document.documentElement.style.overflow=""),Jn=!1,vn())};document.addEventListener("keydown",Cd);let Oe=!0,Ir=!0,Pd=0,wh=!1;var Da=!1,Id=0,Ai=null;function Xo(){Ai&&(Ai.el.remove(),Ai=null)}function vn(){let o=d.classList.contains("fs"),c=o?window.innerWidth:d.clientWidth;if(!c)return;let m=t.card&&i.closest(".gtfs-on"),M=(o||m)&&d.classList.contains("capdock"),S=o?window.innerHeight:m?Math.round(Math.max(M?520:420,window.innerHeight*(M?1:.78)-(M?72:0))):t.tall?Math.round(c*t.tall):Math.round(Math.max(c<480&&!t.card?240:300,Math.min(t.card?520:620,c*(t.card?.62:.56))));d.classList.toggle("cfs",!!m),m&&ch(),b.style.display=x.style.display=m?"none":"";let A=(o||m)&&!In.classList.contains("shut")?Math.min(340,Math.round(c*.86)):0,I=Math.max(200,c-A);typeof Qt<"u"&&(Qt.style.right=M?"12px":Qt.style.right);let B=M&&typeof Qt<"u"?Qt.offsetHeight+16:0,F=Math.max(240,S-B-(B&&k.domElement.offsetTop||0));d._capH=B,d.style.height=o?"":S+"px",k.setSize(I,F),k.domElement.style.marginLeft=A+"px",y.style.left=A+"px",T.style.left=A+6+"px",typeof Qt<"u"&&(Qt.style.left=A+12+"px"),typeof ki<"u"&&(ki.style.left=A+I/2+"px",ki.style.bottom=B?B+14+"px":"");let U=d.querySelector(".fslay");U&&(U.style.left=A+12+"px",U.style.maxWidth=Math.max(220,I*.62)+"px"),j.aspect=I/F,j.fov=30,j.updateProjectionMatrix(),Pd=c,typeof sr=="function"&&!Jn&&sr(),Oe=!0}let qo=window.ResizeObserver?new ResizeObserver(vn):null;qo&&qo.observe(d),window.addEventListener("resize",vn);let Jn=!1;yt.addEventListener("start",()=>{Jn=!0,Xo()}),yt.addEventListener("change",()=>{Oe=!0,Nt||(fe.style.display="none")});let Yo=new G,zi=new G,Eh=new G;function Th(){let o=k.domElement.clientWidth,c=k.domElement.clientHeight,m=[],M=[],S=new G(0,1,0).applyQuaternion(j.quaternion);di.forEach(U=>{if(!U.head||U.hid||U.off||(zi.copy(U.head).project(j),zi.z>1))return;Eh.copy(U.head).addScaledVector(S,2.8).project(j);let O=1.5*Math.max(3,Math.hypot((Eh.x-zi.x)*.5*o,(Eh.y-zi.y)*.5*c));M.push({o:U,x:(zi.x*.5+.5)*o,y:(-zi.y*.5+.5)*c,r:O})});let A=[];oe.forEach(U=>{zi.copy(U).project(j),zi.z<=1&&A.push([(zi.x*.5+.5)*o,(-zi.y*.5+.5)*c])});let I=(U,O,Y,V,X)=>{if(U.el.textContent==="GOAL")return 0;let $=0;for(let et of A)et[0]>O-3&&et[0]<O+V+3&&et[1]>Y-3&&et[1]<Y+X+3&&($+=30);return $},B=(U,O,Y,V)=>{let X=0;for(let $ of m)U<$[0]+$[2]&&U+Y>$[0]&&O<$[1]+$[3]&&O+V>$[1]&&(X+=Math.min(U+Y,$[0]+$[2])-Math.max(U,$[0])+1);return X},F=(U,O,Y,V,X)=>{let $=0;if(!U.isN)return 0;for(let et of M){if(et.o===U)continue;let H=Math.max(O,Math.min(et.x,O+V)),ft=Math.max(Y,Math.min(et.y,Y+X));(H-et.x)**2+(ft-et.y)**2<(et.r+1)**2&&($+=40+et.r)}return $};di.map(U=>(Yo.copy(U.v).project(j),U.sx=(Yo.x*.5+.5)*o,U.sy=(-Yo.y*.5+.5)*c,{o:U,x:U.sx+(U.rt&&o<560?-(U.el.offsetWidth||0)-6:U.ax)-(U.cen?(U.el.offsetWidth||0)/2:0),y:U.sy+U.ay,off:Yo.z>1})).sort((U,O)=>O.o.pri-U.o.pri||U.o.sy-O.o.sy).forEach(U=>{let O=U.o,Y=/\bside\b/.test(O.el.className);if(O.hid||U.off||!Y&&(U.x<-24||U.x>o+24||U.y<-24||U.y>c+24)){O.el.style.display="none",O.ld&&(O.ld.style.display="none");return}O.el.style.display="";let V=O.el.offsetWidth||30,X=O.el.offsetHeight||16,$=U.x,et=U.y;if(!/\bside\b/.test(O.el.className)&&(B($,et,V,X)||F(O,$,et,V,X)||I(O,$,et,V,X))){let tt=O.sx,lt=O.sy,gt=4,Mt=[];[0,1,2,3].forEach(Yt=>{let Rt=Yt*(X+2);Mt.push([U.x,U.y-Rt-0],[tt+gt+Rt,lt-X/2],[tt-gt-V-Rt,lt-X/2],[tt-V/2,lt-gt-X-Rt],[tt-V/2,lt+gt+Rt],[tt+gt+Rt*.7,lt-gt-X-Rt*.7],[tt-gt-V-Rt*.7,lt-gt-X-Rt*.7],[tt+gt+Rt*.7,lt+gt+Rt*.7],[tt-gt-V-Rt*.7,lt+gt+Rt*.7])});let St=null,Dt=1e9;for(let Yt=0;Yt<Mt.length;Yt++){let[Rt,he]=Mt[Yt];if(Rt<2||Rt+V>o-2||he<2||he+X>c-2)continue;let Ce=B(Rt,he,V,X)*20+F(O,Rt,he,V,X)*20+I(O,Rt,he,V,X)*20+Yt;if(Ce<Dt&&(Dt=Ce,St=Mt[Yt]),Ce===Yt)break}St&&($=St[0],et=St[1])}if(O.isN){let tt=j.position.distanceTo(O.v),lt=j.position.distanceTo(yt.target),gt=Math.max(0,Math.min(1,(tt-lt*.95)/(lt*.4))),Mt=(1-.35*gt).toFixed(2);O.el.style.filter=Mt==="1.00"?"":"opacity("+Mt+")"}$=Math.max(2,Math.min(o-V-2,$)),Y&&(et=Math.max(2,Math.min(c-X-2-0,et))),Y&&o<560?m.push([$-8,et-6,V+16,X+12]):m.push([$,et,V,X]),O.el.style.transform=`translate(${$.toFixed(1)}px,${et.toFixed(1)}px)`;let H=Math.max($,Math.min(O.sx,$+V)),ft=Math.max(et,Math.min(O.sy,et+X)),wt=Math.hypot(H-O.sx,ft-O.sy);if(Math.hypot($-U.x,et-U.y)>3&&wt>7&&!Y){O.ld||(O.ld=document.createElement("div"),O.ld.className="ldr",y.insertBefore(O.ld,y.firstChild));let tt=3.5,lt=wt-tt;O.ld.style.display="block",O.ld.style.width=lt.toFixed(1)+"px";let gt=Math.atan2(ft-O.sy,H-O.sx);O.ld.style.transform=`translate(${(O.sx+Math.cos(gt)*tt).toFixed(1)}px,${(O.sy+Math.sin(gt)*tt).toFixed(1)}px) rotate(${gt.toFixed(3)}rad)`,O.ld.style.opacity=O.el.style.opacity||""}else O.ld&&(O.ld.style.display="none")})}let Ns=null,cr=null,Ds=null,Ah={};t.notes.forEach(o=>{Ah[o.k]=o.e});let Us=[];function Ld(){if(Ir){if(!i.isConnected){Nd();return}{let o=performance.now();yt.dampingFactor=Math.min(.6,1-Math.pow(.95,Math.min(400,o-(Id||o))/16.7))||.05,Id=o}hn?fm(performance.now()):yt.update(),cr&&Dd(performance.now()),Ds&&Tm(performance.now()),Us.fade&&Us.fade(performance.now()),!!(t.card&&i.closest(".gtfs-on"))!==wh&&(Oe=!0);{let o=Qt.style.display==="block"||d.classList.contains("walking");if(o!==d.classList.contains("capdock")&&(d.classList.toggle("capdock",o),Qt.style.top=Qt.style.right="",vn(),o&&vn(),Oe=!0),o&&(d.classList.contains("fs")||d.classList.contains("cfs"))&&Math.abs(Qt.offsetHeight+16-(d._capH||0))>2&&(vn(),Oe=!0),o){let c=Qt.querySelector(".wk .at"),m=Qt.querySelector(".wk");c&&m&&m._at!==c&&(m._at=c,m.scrollLeft=Math.max(0,c.offsetLeft-m.clientWidth/2))}}if(Oe&&d.clientWidth){if(pe.forEach(o=>o.rim&&o.rim.quaternion.copy(j.quaternion)),(d.clientWidth!==Pd||!!(t.card&&i.closest(".gtfs-on"))!==wh)&&!d.classList.contains("fs")&&(wh=!!(t.card&&i.closest(".gtfs-on")),vn()),Pt(),Th(),Oe=Da=!1,Ai){let o=performance.now();Ai.t?++Ai.n>4&&o>Ai.t&&Xo():Ai.t=o+700}}else Da&&(Da=!1,Th());Tr&&rm(),requestAnimationFrame(Ld)}}function Nd(){if(Ir){Ir=!1,qo&&qo.disconnect(),window.removeEventListener("resize",vn),["pointerup","pointercancel"].forEach(o=>window.removeEventListener(o,Tn,!0)),document.removeEventListener("keydown",Cd),document.removeEventListener("click",Ge,!0),k.dispose();try{k.forceContextLoss()}catch{}}}vn(),sr(),Ld(),Ht();let Os=null;function Sm(o){if(Os&&(it.remove(Os),Os.material.alphaMap.dispose(),Os.material.dispose(),Os=null),Oe=!0,o==null||o<0||o>=xe)return;let c=document.createElement("canvas");c.width=z.w,c.height=z.h;let m=c.getContext("2d"),M=m.createImageData(z.w,z.h);for(let I=0;I<z.h;I++)for(let B=0;B<z.w;B++){let F=(I*z.w+B)*(xe+3),U=Re(.2,.5,z.a[F+o])*Re(.1,.4,z.a[F+xe])+(o===dn?z.a[F+xe+2]:0),O=(I*z.w+B)*4;M.data[O]=M.data[O+1]=M.data[O+2]=Math.round(255*(1-Math.min(1,U))),M.data[O+3]=255}m.putImageData(M,0,0);let S=new li(c),A=new Bn({color:855309,transparent:!0,opacity:.62,alphaMap:S,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});Os=new le(Ft,A),Os.renderOrder=1,it.add(Os)}let Zo=(o,c,m)=>{let M=Math.max(0,Math.min(Wt-1.001,c/a*(Wt-1))),S=Math.max(0,Math.min(Lt-1.001,m/l*(Lt-1))),A=M|0,I=S|0,B=M-A,F=S-I,U=(O,Y)=>o[Y*Wt+O];return U(A,I)*(1-B)*(1-F)+U(A+1,I)*B*(1-F)+U(A,I+1)*(1-B)*F+U(A+1,I+1)*B*F};function Dd(o){let c=cr;if(!c)return;let m=c.dur?fd(Math.min(1,(o-c.t0)/c.dur)):1,M=m-c.f;c.f=m;for(let S=0;S<Wt*Lt;S++)Fe.setY(S,c.old[S]+(ge[S]-c.old[S])*m);Fe.needsUpdate=!0,Ft.computeVertexNormals(),c.ops.forEach(S=>S(M)),Oe=!0,m>=1&&(cr=null,Ft.computeBoundingSphere(),Ft.computeBoundingBox(),c.walls.forEach(S=>{S.geometry.dispose(),S.geometry=Fi(S.userData.wall)}),c.done())}function wm(o){if(Us.splice(0).forEach(X=>{it.remove(X),X.material.alphaMap.dispose(),X.material.dispose()}),!o)return;let c=240,m=Math.max(2,Math.round(c*l/a)),M=new Float32Array(c*m);for(let X=0;X<m;X++)for(let $=0;$<c;$++)M[X*c+$]=o($/(c-1)*a,X/(m-1)*l);let S=new Float32Array(M.length);for(let X=0;X<m;X++)for(let $=0;$<c;$++){let et=0,H=0;for(let ft=-2;ft<=2;ft++)for(let wt=-2;wt<=2;wt++){let Vt=$+wt,tt=X+ft;Vt>=0&&tt>=0&&Vt<c&&tt<m&&(et+=M[tt*c+Vt],H++)}S[X*c+$]=et/H}let A=!1,I=X=>{let $=document.createElement("canvas");$.width=c,$.height=m;let et=$.getContext("2d"),H=et.createImageData(c,m);for(let ft=0;ft<S.length;ft++){let wt=Math.round(255*Math.max(0,Math.min(1,X(S[ft]))));H.data[4*ft]=H.data[4*ft+1]=H.data[4*ft+2]=wt,H.data[4*ft+3]=255,S[ft]>.5&&(A=!0)}return et.putImageData(H,0,0),new li($)},B=I(X=>1-Re(.3,.55,X)),F=I(X=>1-Math.min(1,Math.abs(X-.45)/.07));if(!A){B.dispose(),F.dispose();return}let U=(X,$,et)=>new Bn({color:X,transparent:!0,opacity:0,alphaMap:$,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-et,polygonOffsetUnits:-et*2}),O=new le(Ft,U(855309,B,3)),Y=new le(Ft,U(16777215,F,4));O.renderOrder=2,Y.renderOrder=3,it.add(O),it.add(Y),Us.push(O,Y);let V=performance.now();Us.fade=X=>{let $=(X-V)/1e3,et=$<.35?$/.35:$<2.2?1:Math.max(0,1-($-2.2)/1.2);O.material.opacity=.5*et,Y.material.opacity=.95*et,Oe=!0,et<=0&&$>1&&(Us.fade=null,Us.splice(0).forEach(H=>{it.remove(H),H.material.alphaMap.dispose(),H.material.dispose()}))}}function Em(o,c,m){cr&&(cr.dur=0,Dd(performance.now()));let M=ge,S=ge,A=z.a;ge=o.hGrid,o.EF&&o.EF.a.length===z.a.length&&(z.a=o.EF.a);let I=(H,ft)=>Zo(ge,H+a/2,ft+l/2)-Zo(S,H+a/2,ft+l/2),B=new Set,F=new ke,U=[],O=[];it.traverse(H=>{if(!(H.isMesh||H.isLine||H.isPoints)||H.userData.fix||H.geometry===Ft)return;if(H.userData.wall){O.push(H);return}if(H.isInstancedMesh){let tt=[];for(let lt=0;lt<H.count;lt++)H.getMatrixAt(lt,F),tt.push(I(F.elements[12],F.elements[14]));U.push(lt=>{for(let gt=0;gt<H.count;gt++)H.getMatrixAt(gt,F),F.elements[13]+=tt[gt]*lt,H.setMatrixAt(gt,F);H.instanceMatrix.needsUpdate=!0});return}let ft=H.position;if(H.geometry&&H.geometry.attributes.position&&ft.lengthSq()<1e-9&&H.parent&&H.parent.position.lengthSq()<1e-9){if(B.has(H.geometry))return;B.add(H.geometry);let tt=H.geometry.attributes.position,lt=new Float32Array(tt.count),gt=!1;for(let Mt=0;Mt<tt.count;Mt++)lt[Mt]=I(tt.getX(Mt),tt.getZ(Mt)),Math.abs(lt[Mt])>1e-4&&(gt=!0);gt&&U.push(Mt=>{for(let St=0;St<tt.count;St++)tt.setY(St,tt.getY(St)+lt[St]*Mt);tt.needsUpdate=!0,H.geometry.computeBoundingSphere()});return}let Vt=I(ft.x,ft.z);Math.abs(Vt)>1e-4&&U.push(tt=>{ft.y+=Vt*tt})}),di.forEach(H=>{if(H.el.classList.contains("side"))return;let ft=I(H.v.x,H.v.z);Math.abs(ft)>1e-4&&U.push(wt=>{H.v.y+=ft*wt})});let Y=[];(c.notes||[]).forEach(H=>{H.e!=null&&Ah[H.k]!==H.e&&Y.push(H),Ah[H.k]=H.e}),cr={t0:performance.now(),dur:700,f:0,old:M,ops:U,walls:O,done:()=>wm(m||!Y.length?null:(H,ft)=>{let wt=xe+3,Vt=(Math.round(ft/l*(z.h-1))*z.w+Math.round(H/a*(z.w-1)))*wt,tt=0;if(A!==z.a)for(let lt=0;lt<xe;lt++)tt=Math.max(tt,Math.abs(z.a[Vt+lt]-A[Vt+lt]));return Math.min(1,Math.abs(Zo(ge,H,ft)-Zo(S,H,ft))/1.5+tt*4)})},Oe=!0;let V={},X=[];(o.tiles||[]).concat(Ds?Ds.list.slice(Ds.i):[]).forEach(H=>{V[H.k]||(V[H.k]=1,X.push(H))});let $=Y.length?Y:c.notes.filter(H=>H.e!=null),et=H=>{let ft=1e9;return $.forEach(wt=>{ft=Math.min(ft,Math.hypot(wt.x-H.x,wt.y-H.y))}),ft};X.forEach(H=>{H.d=et(H)}),X.sort((H,ft)=>H.d-ft.d),Ds=X.length?{G:o,list:X,i:0,up:0}:null}function Tm(o){let c=Ds;if(!c)return;let m=performance.now(),M=Math.min(400,Math.max(14,c.last?(o-c.last)*.6:14));for(c.last=o;c.i<c.list.length&&performance.now()-m<M;){try{c.G.paintTiles([c.list[c.i]])}catch{}c.i++}let S=c.i>=c.list.length;(S||o-c.up>140)&&(c.up=o,je.needsUpdate=!0,nn.normalMap&&(nn.normalMap.needsUpdate=!0),nn.userData.mt&&(nn.userData.mt.needsUpdate=!0),Oe=!0),S&&(Ds=null)}function Am(o){return p||!Ir||!o?Promise.resolve(!1):new Promise(c=>{setTimeout(()=>{if(!Ir)return c(!1);let M=null;if(!Ns){let S=A=>{if(!A)return null;let I=document.createElement("canvas");return I.width=A.width,I.height=A.height,I.getContext("2d").drawImage(A,0,0),I};Ns={tcv:S(je.image),ncv:nn.normalMap?S(nn.normalMap.image):null,mcv:nn.userData.mt?S(nn.userData.mt.image):null},je.image=Ns.tcv,Ns.ncv&&(nn.normalMap.image=Ns.ncv),Ns.mcv&&(nn.userData.mt.image=Ns.mcv)}try{M=Lo(document.createElement("div"),Object.assign({},o,{dataView:t.dataView,__ground:1,__into:Ns,__prev:{hGrid:ge,EF:z},__hneu:pt}))}catch{M=null}if(!M||!M.hGrid||M.hGrid.length!==ge.length)return c(!1);Em(M,o,o.__quick),c(!0)},30)})}function Rm(o){Sr.forEach(c=>{let m=!o||c.q===o;c.st.visible=c.hd.visible=m,c.sp&&(c.sp.visible=m),c.lo.off=!m,c.lo.el.style.opacity=m?"":"0",c.lo.el.style.pointerEvents=m?"":"none"}),Oe=!0}let Lr=null,Ua=null;function Cm(o){o&&o.print&&Ua==null?(Ua=In.classList.contains("shut")?1:0,In.classList.add("shut"),Jn=!0,vn()):!o&&Ua!=null&&(Ua||In.classList.remove("shut"),Ua=null,vn()),zt.forEach(I=>{I.visible=!(o&&o.print)}),Bi.visible=!(o&&o.bg),va&&(va.visible=!(o&&o.noref));{let I=o&&o.zoom||1;j.zoom!==I&&(j.zoom=I,j.updateProjectionMatrix())}if(!o){Lr&&(it.background=Lr,Lr=null),Ae=!1,sr(),Jn=!1;return}Jn=!0,Ae=!!o.bg,Lr=Lr||it.background,it.background=o.bg?new Se(o.bg):Lr;let c=(o.az||0)*Math.PI/180,m=(o.el||41.3)*Math.PI/180,M=new G(Math.sin(c)*Math.cos(m),Math.sin(m),Math.cos(c)*Math.cos(m)),S=Math.tan(j.fov*Math.PI/360),A=(I,B)=>{j.position.copy(I).addScaledVector(M,B),yt.target.copy(I),j.lookAt(I),j.updateMatrixWorld()};if(o.at){let I=o.at[0],B=o.at[1];A(new G(It(I),kt(I,B),qt(B)),Math.max(yt.minDistance,(o.span||190)/2/(S*j.aspect)))}else{let I=new G(0,(_e+Es)/2,0),B=440,F=o.bg?[]:Go.slice();if(o.bg&&o.band){[-a/2,a/2].forEach(U=>[-l/2,l/2].forEach(O=>F.push(new G(U,_e,O))));for(let U=0;U<=12;U++)[[U/12*a,0],[U/12*a,l],[0,U/12*l],[a,U/12*l]].forEach(O=>F.push(new G(It(O[0]),kt(O[0],O[1])+11,qt(O[1]))));[t.START,t.GOAL].forEach(U=>F.push(new G(It(U.x),kt(U.x,U.y)+40,qt(U.y))))}if(o.bg)for(let U=0;U<=12;U++)[[U/12*a,0],[U/12*a,l/2],[U/12*a,l],[0,U/12*l],[a,U/12*l]].forEach(O=>F.push(new G(It(O[0]),kt(O[0],O[1])+(O[1]?0:10),qt(O[1]))));for(let U=1;U<16;U++)for(let O=1;O<12;O++){let Y=U/16*a,V=O/12*l;F.push(new G(It(Y),kt(Y,V),qt(V)))}for(let U=0;U<8;U++){A(I,B);let O=9,Y=-9,V=9,X=-9;F.forEach(H=>{let ft=H.clone().project(j);O=Math.min(O,ft.x),Y=Math.max(Y,ft.x),V=Math.min(V,ft.y),X=Math.max(X,ft.y)});let $=new G(0,1,0).applyQuaternion(j.quaternion),et=new G(1,0,0).applyQuaternion(j.quaternion);I.add($.multiplyScalar((V+X)/2*S*B)).add(et.multiplyScalar((O+Y)/2*S*B*j.aspect)),B*=Math.max(Y-O,(X-V)/(o.band||1))/2/.96}A(I,B)}yt.update(),Oe=!0}function Pm(){let o=t.notes.map(A=>[A.x,A.y,1]).concat([[t.GOAL.x,t.GOAL.y,Math.max(4,t.notes.length/5)]]),c=null,m=46*Math.PI/180,M=Math.tan(m),S=Math.max(1,Es-Ne);for(let A=0;A<360;A+=15){if(Math.abs(Math.sin(A*Math.PI/180))>.51)continue;let I=A*Math.PI/180,B=Math.sin(I),F=Math.cos(I),U=0,O=0,Y=0,V=0;o.forEach($=>{O+=$[2];let et=kt($[0],$[1])+5;for(let H=4;H<420;H+=4){let ft=$[0]+B*H,wt=$[1]+F*H;if(ft<0||wt<0||ft>a||wt>l)break;if(kt(ft,wt)>et+H*M)return}U+=$[2]});for(let $=-1;$<=1;$+=.05){let et=a/2+F*$*a/2,H=l/2-B*$*l/2;for(;et>=0&&H>=0&&et<=a&&H<=l;et+=B*3,H+=F*3);Y+=kt(Math.max(0,Math.min(a,et)),Math.max(0,Math.min(l,H)))-Ne,V++}let X=U/O-.75*Y/V/S-.4*Math.abs(B)-4e-4*Math.min(A,360-A);(!c||X>c.sc)&&(c={sc:X,az:A,seen:U/O})}return c}function Im(){if(p)return[];let o=4,c=j.position.x+a/2,m=j.position.z+l/2,M=j.position.y,S=(tt,lt)=>{let gt=Math.max(0,Math.min(z.w-1,Math.round(tt/a*(z.w-1)))),Mt=Math.max(0,Math.min(z.h-1,Math.round(lt/l*(z.h-1)))),St=(Mt*z.w+gt)*(xe+3);return{p:Dt=>z.a[St+Dt],st:z.a[St+xe],gap:z.a[St+xe+1],rb:z.a[St+xe+2]}},A=(tt,lt)=>Math.hypot(kt(tt+2,lt)-kt(tt-2,lt),kt(tt,lt+2)-kt(tt,lt-2))/4,I=(tt,lt)=>{let gt=0,Mt=0;for(let St=-1;St<=1;St++)for(let Dt=-1;Dt<=1;Dt++)gt+=kt(tt+St*5,lt+Dt*5),Mt++;return gt/Mt},B=(tt,lt)=>{let gt=kt(tt,lt)+1.2,Mt=c-tt,St=m-lt,Dt=Math.hypot(Mt,St),Yt=Mt/Dt,Rt=St/Dt,he=(M-gt)/Dt;if((kt(tt+Yt*3,lt+Rt*3)-kt(tt,lt))/3>he*.8)return 0;for(let Ce=3;Ce<Dt;Ce+=3){let ue=tt+Yt*Ce,ce=lt+Rt*Ce;if(ue<0||ce<0||ue>a||ce>l)return 1;if(kt(ue,ce)>gt+Ce*he)return 0}return 1},F=(tt,lt,gt,Mt)=>{let St=0,Dt=0;for(let Yt=-2;Yt<=2;Yt++)for(let Rt=-2;Rt<=2;Rt++){let he=tt+Yt*gt/2,Ce=lt+Rt*gt/2;if(he<0||Ce<0||he>a||Ce>l){Dt++;continue}St+=Mt(he,Ce),Dt++}return St/Dt},U=Math.max(1,Es-Ne),O=[],Y=[[t.GOAL.x,t.GOAL.y,34],[t.START.x,t.START.y,20]],V=(tt,lt)=>{let gt=Math.hypot(c-tt,m-lt),Mt=(c-tt)/gt,St=(m-lt)/gt;return!Ma.some(Dt=>{let Yt=Dt[0]-tt,Rt=Dt[1]-lt,he=Yt*Mt+Rt*St;return he>-4&&he<15&&Math.abs(Yt*St-Rt*Mt)<4.5})},X=(tt,lt,gt,Mt)=>{let St=O.length;tt!=="hinter"&&$(tt,(Dt,Yt)=>{let Rt=lt(Dt,Yt);return Rt>gt&&V(Dt,Yt)?Rt:0},gt,Mt),O.length===St&&$(tt,lt,gt,Mt)},$=(tt,lt,gt,Mt)=>{let St=null;for(let Dt=14;Dt<=l-12;Dt+=o)for(let Yt=14;Yt<=a-14;Yt+=o){if(Y.some(Ce=>Math.hypot(Ce[0]-Yt,Ce[1]-Dt)<Ce[2]))continue;let Rt=lt(Yt,Dt);if(!(Rt>gt))continue;let he=Rt*(.3+.7*Re(8,40,Math.min(Yt,Dt,a-Yt,l-Dt)));St&&he<=St.v||B(Yt,Dt)&&F(Yt,Dt,Mt||8,B)>(Mt?.75:.6)&&(St={v:he,x:Yt,y:Dt})}St&&(O.push({k:tt,at:[St.x,St.y],v:St.v}),Y.push([St.x,St.y,24]))},et=tt=>on.indexOf(tt),H=(tt,lt,gt)=>{let Mt=S(tt,lt);return Mt.p(gt)>.6&&Mt.st>.35?1:0},ft=(tt,lt,gt,Mt)=>{let St=et(tt);return St<0?()=>0:(Dt,Yt)=>H(Dt,Yt,St)&&F(Dt,Yt,Mt||9,(Rt,he)=>H(Rt,he,St))>=(gt||.55)?(lt?(Es-I(Dt,Yt))/U:(I(Dt,Yt)-Ne)/U)+.2:0},wt=(tt,lt,gt)=>{for(let Mt of[1,0])for(let[St,Dt]of[[.9,16],[.95,9],[.75,9],[.55,9]]){let Yt=lt(St,Dt);if(X(tt,(Rt,he)=>!Mt||Rt>34&&he>30&&Rt<a-34&&he<l-36?Yt(Rt,he):0,.2,gt),O.some(Rt=>Rt.k===tt))return}},Vt=(tt,lt)=>{let gt=I(tt,lt),Mt=0;for(let St=0;St<8;St++){let Dt=tt+Math.cos(St*Math.PI/4)*20,Yt=lt+Math.sin(St*Math.PI/4)*20;Dt>0&&Yt>0&&Dt<a&&Yt<l&&kt(Dt,Yt)>gt+2&&Mt++}return Mt/8};X("rock",(tt,lt)=>F(tt,lt,6,(gt,Mt)=>S(gt,Mt).gap>.5?1:0),.3),dn>=0&&X("ridge",(tt,lt)=>{let gt=F(tt,lt,6,(Mt,St)=>S(Mt,St).rb>.6?1:0);return gt>=.6?gt+(I(tt,lt)-Ne)/U*.2:0},.5),dn>=0&&!O.some(tt=>tt.k==="ridge")&&X("ridge",ft(1,0),.2),wt("hole",(tt,lt)=>ft(4,1,tt,lt),12),wt("raised",(tt,lt)=>ft(0,0,tt,lt)),wt("hollow",(tt,lt)=>{let gt=ft(2,1,tt,lt),Mt=ft(3,1,tt,lt);return(St,Dt)=>{let Yt=Math.max(gt(St,Dt),Mt(St,Dt));return Yt?Yt*(.4+.6*Vt(St,Dt)):0}},16),X("canyon",(tt,lt)=>{let gt=I(tt,lt),Mt=0;for(let St=0;St<8;St++){let Dt=St*Math.PI/8,Yt=Math.cos(Dt),Rt=Math.sin(Dt),he=Be=>{let Nn=-1e9;for(let Dn=8;Dn<=24;Dn+=4){let Pe=tt+Yt*Dn*Be,rn=lt+Rt*Dn*Be;if(Pe<0||rn<0||Pe>a||rn>l)break;Nn=Math.max(Nn,kt(Pe,rn))}return Nn-gt},Ce=Math.min(he(1),he(-1));if(Ce<5)continue;let ue=0,ce=0;for(let Be of[-28,-21,-14,-7,7,14,21,28]){let Nn=tt-Rt*Be,Dn=lt+Yt*Be,Pe=Nn<0||Dn<0||Nn>a||Dn>l?12:kt(Nn,Dn)-gt;ue=Math.max(ue,Pe),ce=Math.max(ce,-Pe)}Mt=Math.max(Mt,Ce-ue*1.2-Math.max(0,ce-16)*.8)}return Mt},7);{let tt=Mt=>(St,Dt)=>F(St,Dt,8,(Yt,Rt)=>{let he=S(Yt,Rt),Ce=A(Yt,Rt);return he.st<Mt&&he.gap<.1&&he.rb<.1&&Ce>(Mt>.22?.45:.55)?1:0}),lt=Y[0][2],gt=(Mt,St)=>{let Dt=(Yt,Rt)=>V(Yt,Rt)?Mt(Yt,Rt):0;O.some(Yt=>Yt.k==="scree")||$("scree",Dt,St)};gt(tt(.22),.5),Y[0][2]=25,gt(tt(.22),.35),gt(tt(.34),.5),gt(tt(.34),.3),Y[0][2]=lt,O.some(Mt=>Mt.k==="scree")||$("scree",tt(.22),.5)}return X("hinter",(tt,lt)=>{let gt=F(tt,lt,14,(Mt,St)=>S(Mt,St).st<.04&&st(Mt,St)>N&&A(Mt,St)<.5?1:0);return gt>=.7?gt+Math.min(1,st(tt,lt)/80)*.5:0},.6),O.forEach(tt=>{let lt=/hole|hollow|canyon/.test(tt.k),gt=(Mt,St,Dt)=>Math.max(St,Math.min(Dt,Mt));tt.el=tt.k==="canyon"?58:lt?46:36,tt.aim=[gt(tt.at[0],48,a-48),gt(tt.at[1],lt?40:44,l-(lt?44:50))]}),O}function Lm(o){return j.updateMatrixWorld(),o.map(c=>{let m=new G(It(c[0]),kt(c[0],c[1])+(c[2]||0),qt(c[1])).project(j);return[(m.x+1)/2,(1-m.y)/2]})}return{emo:Sm,cluster:ti,loops:Kp,hoses:$p,_pose:Cm,_best:Pm,_marks:Im,_see:Lm,_spots(){return{n:t.notes.map(o=>[o.x,o.y,o.e]),start:[t.START.x,t.START.y],goal:[t.GOAL.x,t.GOAL.y]}},hoseCount(){return rh},focusQ:Rm,tour:ph,touring(){return!!hn},paused(){return!!hn&&hn.paused!=null},hl(o){Nt||(pe.forEach((c,m)=>c.el.classList.toggle("on",m===o)),ot.length&&Gt(o))},setWay(o){o!==Ea&&(Ea=o,tn&&ts(),oh(),Sh())},walk(o){Ed(o)},walking(){return tn?{k:tn.k,i:tn.i,n:tn.st.length-1,names:tn.names.map(o=>typeof o=="string"?o:o.k)}:null},walkStep(o){Rs(o)},walkEnd(){ts()},hoverWay(o){$i(o)},_els(){return[d,x,b]},_busy(){return!!(tn||hn||Tr||ne||cr||Ds||Us.length)},_view(){let o=b.querySelector("details"),c=fe.getBoundingClientRect(),m=d.getBoundingClientRect();return{p:j.position.toArray(),t:yt.target.toArray(),moved:Jn,leg:o?o.open:null,shut:In.classList.contains("shut"),tip:Nt?{i:di.indexOf(Nt),info:Nt.info,x:c.left-m.left-12,y:c.bottom-m.top+10}:null,w:k.domElement.clientWidth,h:k.domElement.clientHeight}},_setView(o){let c=b.querySelector("details");if(c&&o.leg!=null&&(c.open=o.leg),o.shut!==In.classList.contains("shut")&&d.classList.contains("fs")&&Ei.onclick({stopPropagation(){}}),o.moved&&(j.position.fromArray(o.p),yt.target.fromArray(o.t),j.lookAt(yt.target),yt.update(),Jn=!0),o.tip){let m=d.getBoundingClientRect();Nt=o.tip.i>=0?di[o.tip.i]:{info:o.tip.info},Nt&&Ee(Nt,{clientX:m.left+o.tip.x,clientY:m.top+o.tip.y})}Oe=!0},_cover(o){Xo();let c=k.domElement,m=document.createElement("img");m.alt="",m.src=o,m.className="gcov",m.style.cssText="position:absolute;top:0;left:"+(c.style.marginLeft||0)+";width:"+c.clientWidth+"px;height:"+c.clientHeight+"px;pointer-events:none",d.insertBefore(m,y),Ai={el:m,t:0,n:0}},_covered(){return Ai?Ai.el.src:""},_shot(){let o=k.domElement,c=document.createElement("canvas");return c.width=o.width,c.height=o.height,c.getContext("2d").drawImage(o,0,0),c.style.cssText="position:absolute;top:0;left:"+(o.style.marginLeft||0)+";width:"+o.clientWidth+"px;height:"+o.clientHeight+"px;pointer-events:none;transition:opacity .5s",c},_fade(o){d.insertBefore(o,y),requestAnimationFrame(()=>requestAnimationFrame(()=>{o.style.opacity="0"})),setTimeout(()=>o.remove(),700)},_isFs(){return d.classList.contains("fs")},_fsClose(){d.classList.contains("fs")&&Zn.onclick()},_fsOpen(){d.classList.contains("fs")||Zn.click()},repaint:Am,snap(){return Pt(),k.domElement.toDataURL("image/jpeg",.85)},height(){return d.offsetHeight},dispose:Nd}}var nd=new Map;function Yp(i){if(!i||i.elev!==void 0)return Promise.resolve();let t=[i.X0,i.Y0,i.k].map(e=>(+e).toFixed(7)).join("|");return nd.has(t)||nd.set(t,$v(i)),id.has(t)||id.set(t,Kv(i)),Promise.all([nd.get(t).then(e=>{i.elev=e},()=>{i.elev=null}),id.get(t).then(e=>{i.ref=e},()=>{i.ref=null})])}var id=new Map;function Kv(i){let s=Math.round(1082.3529411764705),r=340/i.k,a=Math.max(1,Math.min(18,Math.round(Math.log2(1600*1.3/r)))),l,h,u,f,p=()=>{let x=2**a;l=Math.floor(i.X0*x/256),h=Math.floor((i.X0+r)*x/256),u=Math.floor(i.Y0*x/256),f=Math.floor((i.Y0+230/i.k)*x/256)};for(p();(h-l+1)*(f-u+1)>64&&a>1;)a--,p();let g=2**a,d=1600/(r*g),y=s/(230/i.k*g),T="https://server.arcgisonline.com/ArcGIS/rest/services/Reference/",_=x=>new Promise(b=>{let P=document.createElement("canvas");P.width=1600,P.height=s;let R=P.getContext("2d"),N=(h-l+1)*(f-u+1),D=0,v=!1,C=()=>{!v&&--N<=0&&(v=!0,b(D?P:null))};setTimeout(()=>{v||(v=!0,b(D?P:null))},12e3);for(let Q=l;Q<=h;Q++)for(let q=u;q<=f;q++){let J=new Image;J.crossOrigin="anonymous",J.onload=()=>{try{R.drawImage(J,(Q*256-i.X0*g)*d,(q*256-i.Y0*g)*y,256*d+1,256*y+1),D++}catch{}C()},J.onerror=C,J.src=T+x+"/MapServer/tile/"+a+"/"+q+"/"+Q}});return Promise.all([_("World_Transportation"),_("World_Boundaries_and_Places")]).then(([x,b])=>{if(!x&&!b)return null;let P=document.createElement("canvas");P.width=1600,P.height=s;let R=P.getContext("2d");return[x,b].forEach(N=>{N&&R.drawImage(N,0,0)}),P})}function $v(i){let n=340/i.k,s=Math.max(1,Math.min(15,Math.round(Math.log2(640/n)))),r,a,l,h,u=()=>{let _=2**s;r=Math.floor(i.X0*_/256),a=Math.floor((i.X0+n)*_/256),l=Math.floor(i.Y0*_/256),h=Math.floor((i.Y0+230/i.k)*_/256)};for(u();(a-r+1)*(h-l+1)>36&&s>1;)s--,u();let f=2**s,p=(a-r+1)*256,g=(h-l+1)*256,d=document.createElement("canvas");d.width=p,d.height=g;let y=d.getContext("2d",{willReadFrequently:!0}),T=(a-r+1)*(h-l+1);return new Promise(_=>{let x=T,b=0,P=!1,R=()=>{if(P)return;if(P=!0,b<T)return _(null);let N;try{N=y.getImageData(0,0,p,g).data}catch{return _(null)}let D=new Float32Array(p*g);for(let J=0,nt=0;J<D.length;J++,nt+=4)D[J]=N[nt]*256+N[nt+1]+N[nt+2]/256-32768;let v=(J,nt)=>{let st=Math.max(0,Math.min(p-1.001,(i.X0+J/i.k)*f-r*256)),W=Math.max(0,Math.min(g-1.001,(i.Y0+nt/i.k)*f-l*256)),ut=st|0,pt=W|0,ct=st-ut,Tt=W-pt,dt=(bt,Et)=>D[Et*p+bt];return dt(ut,pt)*(1-ct)*(1-Tt)+dt(ut+1,pt)*ct*(1-Tt)+dt(ut,pt+1)*(1-ct)*Tt+dt(ut+1,pt+1)*ct*Tt},C=1e9,Q=-1e9;for(let J=0;J<=40;J++)for(let nt=0;nt<=60;nt++){let st=v(nt/60*340,J/40*230);C=Math.min(C,st),Q=Math.max(Q,st)}if(!isFinite(C)||Q-C>9e3)return _(null);let q=(J,nt)=>v(J,nt)-C;q.lo=C,q.hi=Q,_(q)};setTimeout(R,12e3);for(let N=r;N<=a;N++)for(let D=l;D<=h;D++){let v=new Image;v.crossOrigin="anonymous",v.onload=()=>{try{y.drawImage(v,(N-r)*256,(D-l)*256),b++}catch{}--x===0&&R()},v.onerror=()=>{--x===0&&R()},v.src="https://s3.amazonaws.com/elevation-tiles-prod/terrarium/"+s+"/"+N+"/"+D+".png"}})}var qp=!1,sd=["setWay","focusQ","cluster","loops","hoses","emo","hl"];function jv(i,t){if(!t||t.__ground)return Lo(i,t);let e=!!t.place,n=e?document.createElement("div"):i;e&&i.appendChild(n);let s={},r={},a=null,l=!1,h="",u=()=>{let b=a._els();a.dispose(),b.forEach(P=>P.remove())},f=()=>sd.forEach(b=>{if(s[b]&&a[b])try{a[b](...s[b])}catch{}}),p=()=>{if(t.__after)try{t.__after(n)}catch{}},g=b=>{if(l||!a||!!b==!!t.dataView)return;qp=!!b;let P=a._isFs();P&&a._fsClose(),T.gen++,T.look=!1,i._cov=null,a.dispose(),n.innerHTML="",t.dataView=!!b,Promise.resolve(b?Yp(t.place):null).then(()=>{l||(a=Lo(n,t),T.at=performance.now(),p(),f(),P&&a._fsOpen())})};e&&(t.__tog=g,t.dataView=qp);let d=()=>{let b=performance.now(),P=Lo(n,t),R=window.GSM_LIVE;return R&&(R.made=(R.made||[]).concat(Math.round(performance.now()-b))),P};function y(b,P,R){let N=n.clientWidth,D=P&&P.h?P.h:t.tall?Math.round(N*t.tall):Math.round(Math.max(N<480&&!t.card?240:300,Math.min(t.card?520:620,N*(t.card?.62:.56)))),v=document.createElement("div");v.className="grel pnet",v.style.cssText="touch-action:auto;height:"+D+"px;box-sizing:border-box";let C=()=>{let st=document.createElement("img");return st.alt="",st.src=b,st.className="gcov",st.style.cssText="position:absolute;top:0;left:0;width:100%;height:"+D+"px;pointer-events:none;transition:opacity .5s",st},Q=b?"":K.backOf(t);if(Q){let st=document.createElement("img");st.alt="",st.src=Q,st.className="gback",st.style.cssText="position:absolute;top:0;left:0;width:100%;height:100%;object-fit:contain;pointer-events:none;transition:opacity .5s",v.appendChild(st);let W=document.createElement("div");W.className="lkback",W.setAttribute("role","status"),W.textContent="Building the landscape\u2026",W.style.cssText="position:absolute;left:50%;bottom:40px;transform:translateX(-50%);white-space:nowrap;font:14px Questrial,Helvetica,Arial,sans-serif;color:#111;background:rgba(255,255,255,.92);padding:5px 14px;border-radius:14px",v.appendChild(W)}if(b)v.appendChild(C());else if(!Q){let st=document.createElement("div");st.className="busy",st.setAttribute("role","status"),st.textContent="Building the landscape\u2026",v.appendChild(st)}let q=[v].concat(R||[]);q.forEach(st=>n.appendChild(st));let J=()=>{},nt={stub:1,_els:()=>q,_busy:()=>!1,_view:()=>P||null,_setView(st){P=st},_isFs:()=>!1,_fsClose:J,_covered:()=>b,_cover:J,_shot:()=>b?C():v.querySelector(".gback"),snap:()=>b,height:()=>v.offsetHeight,hoverWay:J,touring:()=>!1,walking:()=>!1,paused:()=>!1,dispose:J};return sd.forEach(st=>{nt[st]=J}),nt}let T={host:i,box:n,D:t,look:!1,gen:0,at:performance.now(),get cur(){return a},get dead(){return l},take(b){let P=a._view(),R=a._isFs(),N=a._shot();R&&a._fsClose(),u(),a=b,b._adopt(n),T.look=!0,b._show(),p(),f(),R&&b._fsOpen(),P&&b._setView(P),b._now(),N&&b._fade(N)},rest(){if(a._isFs()||a._busy())return T.give();let b=a._view(),P=a._els()[0].querySelector("canvas"),R="";try{R=a.snap(),h=R}catch{}b.tip=null,b.w=b.w||parseFloat(P.style.width)||0,b.h=b.h||parseFloat(P.style.height)||0;let N=a._els().slice(1).map(D=>D.cloneNode(!0));u(),T.gen++,T.look=!1,T.at=performance.now(),a=y(R,b,N)},real(){if(!a.stub)return;let b=a._view(),P=a._covered();if(u(),T.gen++,a=d(),T.at=performance.now(),p(),f(),b){a._setView(b);let R=a._view();P&&Math.abs(R.w-b.w)<3&&Math.abs(R.h-b.h)<3&&a._cover(P)}},give(b){let P=a._view(),R=a._isFs(),N="";if(!b)try{N=a.snap(),h=N}catch{}R&&a._fsClose(),u(),T.gen++,a=Lo(n,t),T.look=!1,T.at=performance.now(),p(),f(),R&&a._fsOpen(),a._setView(P),N&&a._cover(N)}},_=_s(t)+"|"+(t.routes||[]).map(b=>b.key+b.pts.length).join(),x=e?null:K.ready(i,t);if(x){a=x.n;let b=a._shot(),P=a._els()[0].querySelector("canvas");a._adopt(n),a._show(),a._now(),Math.abs(P.clientWidth-parseFloat(b.style.width))<3&&Math.abs(P.clientHeight-parseFloat(b.style.height))<3&&a._fade(b,600),T.look=!0}else if(K.quick(t)){let b=i._cov;i._cov=null,a=b&&b.sig===_&&b.v?y(b.url,b.v):y("")}else a=d();{let b=i._cov;if(i._cov=null,!x&&!a.stub&&b&&b.sig===_&&!K.held){a._setView(b.v);let P=a._view();Math.abs(P.w-b.v.w)<3&&Math.abs(P.h-b.v.h)<3&&a._cover(b.url)}}return K.add(T),x&&K.tell(T,x.log),new Proxy(r,{get(b,P){if(P in b)return b[P];if(P==="dispose")return()=>{if(!l){if(l=!0,T.gen++,a){let N=h&&!K.held?a._view():null;N&&(N.tip=null,i._cov={url:h,v:N,sig:_}),a.dispose()}K.kick()}};if(P==="snap")return()=>{let N=a._covered(),D=N||a.snap();return h=N||T.look?D:"",D};if(sd.includes(P))return(...N)=>(s[P]=N,a[P](...N));if(a.stub&&!(P in a)){if(typeof P!="string"||P==="_info"||P==="then")return;T.real()}let R=a[P];return typeof R=="function"?R.bind(a):R},set(b,P,R){return b[P]=R,!0},has(b,P){return P in b||P in a}})}var K={all:[],held:!1,busy:null,t:0,seen:null,since:0,scr:0,js:null,want:null,E:null,on:0,cfg(){let i=window.GSM_LIVE;return i&&i.S&&!i.off?i:null},hear(){K.on||(K.on=1,["keydown","input","pointerdown","pointermove","scroll","wheel","touchmove"].forEach(i=>window.addEventListener(i,()=>{K.inp=performance.now()},{passive:!0,capture:!0})),["scroll","wheel","touchmove"].forEach(i=>window.addEventListener(i,()=>{K.scr=performance.now()},{passive:!0,capture:!0})))},add(i){K.all.push(i),K.hear(),K.kick()},kick(){!K.t&&(K.all.length||K.want||K.E||K.V||K.W||K.N)&&(K.t=setTimeout(()=>{K.t=0;try{K.step()}catch(i){K.fail(i)}K.kick()},250))},fail(i){let t=window.GSM_LIVE;t&&(t.why=String(i&&i.message||i),t.off=1),window.console&&console.warn("the new look is off, today's maps stay:",i&&i.message||i),K.drop(),K.want=null,K.note(null),K.all.forEach(e=>{if(!e.dead)try{e.look?e.give(!0):e.real()}catch{}});try{window.gsmLive&&window.gsmLive.clear()}catch{}},see(i){let t=i.cur&&i.cur._els()[0];if(!t||!t.isConnected)return null;let e=t.getBoundingClientRect(),n=window.innerHeight;return e.width<60||e.height<60?null:{part:Math.max(0,Math.min(e.bottom,n)-Math.max(e.top,0))/Math.min(e.height,n),far:Math.abs((e.top+e.bottom)/2-n/2)}},early(i,t){t.place||K.E&&K.E.host===i||(K.want={host:i,D:t},K.hear(),K.kick())},quick(i){let t=K.cfg();return!!(t&&!K.held&&(t.log&&t.log.length||t.did||t.S.touch&&window.gsmLive&&window.gsmLive.warmed(i))&&!(i.place&&!i.dataView)&&window.gsmLive&&window.gsmLive.known(i))},same(i){try{return _s(i)+"|"+JSON.stringify(i,(t,e)=>t==="hn"||t.startsWith("__")||typeof e=="function"?void 0:e)}catch{return""}},soon(i){let t=performance.now();return new Promise(e=>{let n=()=>{let s=K.E&&K.E.host===i?K.E:null,r=K.want&&K.want.host===i,a=window.gsmLive,l=s&&a?a.LV.at:"",h=performance.now()-t;if(!K.cfg()||K.held||!(s||r)||s&&(s.n||s.quit)||h>(K.cfg().S.hold||12e3)||!K.cfg().S.touch&&(!l||l==="photos"||l==="land"&&!a.LV.FROM?h>1e3:l==="land"&&a.LV.FROM==="fresh"))return e();s&&(s.asked=!0),setTimeout(n,60)};n()})},V:null,W:null,vt:0,N:null,inp:0,warm(i,t){if(i.place)return;K.N=null,i.__host=t||null,K.V=i,K.vt=performance.now(),K.hear();let e=K.cfg();!K.warmed&&!K.busy&&e&&!document.hidden&&!K.all.length&&!K.want&&(K.warmed=1,K.heat(e)),K.kick()},heat(i){let t=K.V,e=t.__host;delete t.__host;let n=K.W={D:t,quit:""},s=document.createElement("div");K.V=null,s.setAttribute("aria-hidden","true"),s.style.cssText="position:fixed;left:0;top:0;width:360px;height:0;z-index:-1;visibility:hidden;pointer-events:none",document.body.appendChild(s),K.busy=n;let r={start:performance.now(),wait:0},a=()=>{if(K.W!==n||K.held||!K.cfg()||n.quit==="now")throw new Error("stopped")};(async()=>{await K.lib(i),a(),!window.gsmLive.warmed(t)&&(await window.gsmLive.warm(s,Object.assign({},t),i,{stop:a,log:r,lost:K.lost,moving:()=>K.scr>performance.now()-250,soft:()=>n.quit!=="soon"}),i.warm={began:Math.round(r.start),ms:Math.round(performance.now()-r.start),land:window.gsmLive.LV.FROM,steps:r.steps})})().catch(l=>{String(l&&l.message||l)!=="stopped"&&(i.warm={why:String(l&&l.message||l)})}).then(()=>{s.remove(),K.W===n&&(K.W=null),K.busy=null,e&&!n.quit&&!K.V&&window.gsmLive&&window.gsmLive.warmed(t)&&!document.documentElement.classList.contains("bcmnew")&&(K.N={host:e,D:t}),K.kick()})},async still(i,t){let e={still:1},n=K.cfg(),s=()=>{if(K.held||!K.cfg()||t.quit&&t.quit())throw new Error("stopped")};if(!n)throw new Error((window.GSM_LIVE||{}).why||"the new look is off");for(let l=0;K.busy||K.W;l++){if(s(),l>600)throw new Error("busy");await new Promise(h=>setTimeout(h,100))}s(),K.busy=e;let r=document.createElement("div");r.setAttribute("aria-hidden","true"),r.style.cssText="position:fixed;left:0;top:0;width:900px;height:0;z-index:-1;visibility:hidden;pointer-events:none",document.body.appendChild(r);let a=null;try{return await K.lib(n),s(),a=await window.gsmLive.open(r,Object.assign({},i,{onFs:null,__after:null,__tog:null,onHL:null}),n,{stop:s,log:{start:performance.now(),wait:0},lost:K.lost,moving:()=>K.scr>performance.now()-250,soft:()=>!0}),await a._cut(t,s)}finally{try{a&&a.dispose()}catch{}r.remove(),K.busy===e&&(K.busy=null),K.kick()}},drop(){let i=K.E;if(K.E=null,!!i){if(i.n)try{i.n.dispose()}catch{}i.hold.remove()}},ready(i,t){let e=K.E;return!e||e.host!==i||!e.n||K.held||!K.cfg()?null:!e.sig||e.sig!==K.same(t)?(K.drop(),null):(K.E=null,setTimeout(()=>e.hold.remove(),0),e)},NOTE:null,note(i){let t=K.NOTE;if(t&&t.m===i&&t.el.isConnected)return;t&&(t.el.remove(),K.NOTE=null);let e=i&&i.cur&&!i.look&&i.cur._els()[0];if(!e||i.cur.stub&&!i.cur._covered())return;let n=document.createElement("div");n.className="lknote",n.setAttribute("role","status"),n.textContent="Drawing the finer landscape\u2026",n.style.cssText="position:absolute;left:50%;bottom:40px;transform:translateX(-50%);z-index:3;pointer-events:none;white-space:nowrap;font:14px Questrial,Helvetica,Arial,sans-serif;color:#111;background:rgba(255,255,255,.92);padding:5px 14px;border-radius:14px",e.appendChild(n),K.NOTE={m:i,el:n}},step(){K.all=K.all.filter(d=>!d.dead&&(d.host.isConnected||performance.now()-d.at<3e3));let i=K.cfg(),t=performance.now();if(!i||K.held)return K.note(null);if(document.hidden)return;let e=null;K.all.forEach(d=>{if(d.look||d.D.place&&!d.D.dataView||!d.cur)return;let y=K.see(d);y&&y.part>.05&&d.from==null&&(d.from=t),y&&y.part>(d.cur.stub?.02:.3)&&(!e||y.far<e.far)&&(e={m:d,far:y.far,part:y.part})}),(!e||e.m!==K.seen)&&(K.seen=e&&e.m,K.since=t);let n=K.E;if(n&&!n.host.isConnected&&(K.drop(),n=null),n){let d=K.all.find(y=>y.host===n.host&&!y.look&&y.cur);if(n.m=d||null,d&&!n.fit&&(n.sig&&n.sig===K.same(d.D)?n.fit=d:(K.drop(),n=null)),n&&n.n&&d){K.note(e&&e.m===d?d:null),t-K.scr>250&&!d.cur._busy()&&(K.E=null,K.put(d,n.n,n.log),n.hold.remove());return}}let s=K.want,r=s&&s.host.isConnected&&s.host.clientWidth>60,a=n&&r&&s.host!==n.host&&!n.host.clientWidth;if(a&&n.n&&(K.drop(),n=null),n&&!n.n){let d=e&&e.m!==n.m&&t-K.since>=600?e.m.D:a?s.D:null;n.quit=d?_s(d)===_s(n.D)?"soon":"now":""}if(K.W){let d=K.W,y=e?e.m.D:r?s.D:K.V;d.quit=y?_s(y)!==_s(d.D)?"now":y===K.V?"":"soon":""}let l=K.all.filter(d=>d.look).map(d=>({m:d,s:K.see(d)||{part:0,far:1e9}})).sort((d,y)=>y.s.far-d.s.far);if(K.busy)return K.note(e&&(K.busy===e.m||n&&!n.n&&(n.m===e.m||n.quit==="soon")||K.W&&K.W.quit==="soon")?e.m:null);let h=d=>K.quick(d.D)?(d.rest(),!0):(d.give(),!1);if(!e){if(K.note(null),s&&K.all.some(d=>d.host===s.host&&d.look))K.want=null;else if(r&&!n){if(l.length>=i.S.max&&!(l[0].s.far===1e9&&h(l[0].m)))return;K.want=null,K.ahead(s,i)}else if(K.V&&!n&&!l.length&&t-K.vt>(K.warmed?5e3:0))K.warmed=1,K.heat(i);else if(K.N&&!n&&!l.length&&t-K.inp>1200){let d=K.N;K.N=null,d.host.isConnected&&!d.host.clientWidth&&K.ahead(d,i)}return}let u=l.length+(n?1:0)>=i.S.max,f=l[0],p=e.m.cur.stub,g=f&&(f.s.part<=.25||p&&f.s.part<e.part)&&!f.m.cur._busy();if(u&&!g&&!n)return K.note(null);if(K.note(e.m),!(p?t-K.since<200:t-K.since<600||t-e.m.at<900||t-K.scr<400||e.m.cur._busy())){if(u)if(g){if(!h(f.m))return}else K.drop();K.busy=e.m,K.make(e.m,i).catch(d=>K.oops(d)).then(()=>{K.busy=null})}},oops(i){String(i&&i.message||i)!=="stopped"&&K.fail(i)},lib(i){return window.gsmLive?Promise.resolve():K.js=K.js||new Promise((t,e)=>{let n=document.createElement("script");n.src=i.src,n.onload=()=>window.gsmLive?t():e(new Error("gsm-live.js did not run")),n.onerror=()=>e(new Error("gsm-live.js did not load")),document.head.appendChild(n)})},lost(){K.fail(new Error("the graphics chip stopped"))},BK:null,backOf(i){return K.BK&&!i.place&&K.BK.key===_s(i)?K.BK.url:""},keep(i,t){if(!(t.card||t.place))try{K.BK={key:_s(t),url:i.snap()}}catch{}},wide(i){if(i.clientWidth)return i.clientWidth;let t=[],e=0;for(let n=i;n&&n!==document.body;n=n.parentElement)getComputedStyle(n).display==="none"&&(t.push([n,n.getAttribute("style")]),n.style.setProperty("display","block","important"));return e=i.clientWidth,t.forEach(([n,s])=>s==null?n.removeAttribute("style"):n.setAttribute("style",s)),e||Math.max(280,Math.min(1110,(document.getElementById("gsm")||document.body).clientWidth-8))},put(i,t,e){i.take(t),K.tell(i,e)},tell(i,t){let e=window.GSM_LIVE;if(e&&(t.old=i.from==null?0:performance.now()-i.from,i.from=null,(e.log=e.log||[]).push(t),e.told))try{e.told(t)}catch{}},async make(i,t){let e=i.gen,n=()=>{if(i.dead||i.gen!==e||K.held||(window.GSM_LIVE||{}).off)throw new Error("stopped")},s=()=>K.scr>performance.now()-250,r=()=>!!(i.cur&&i.cur._busy()),a=u=>new Promise(f=>setTimeout(f,u)),l={start:performance.now(),wait:0};await K.lib(t),n();let h=null;try{for(h=await window.gsmLive.open(i.box,Object.assign({},i.D),t,{stop:n,rest:r,moving:s,soft:()=>!!i.cur.stub&&s(),log:l,lost:K.lost}),l.end=performance.now();i.cur._busy();)n(),await a(200);n()}catch(u){if(h){let f=h._els();h.dispose(),f.forEach(p=>p.remove())}throw u}l.ready=l.end-l.start-l.wait,K.put(i,h,l)},ahead(i,t){let e=document.createElement("div");e.setAttribute("aria-hidden","true"),e.style.cssText="position:fixed;left:0;top:0;height:0;z-index:-1;visibility:hidden;pointer-events:none;width:"+K.wide(i.host)+"px",document.body.appendChild(e);let n={start:performance.now(),wait:0,early:1},s=K.E={host:i.host,D:i.D,sig:K.same(i.D),n:null,m:null,fit:null,quit:"",hold:e,log:n,asked:!1};K.busy=s;let r=()=>{if(K.E!==s||K.held||!K.cfg()||s.quit==="now"||s.quit&&!/^(photos|land|paint|bounce)$/.test(window.gsmLive.LV.at))throw new Error("stopped")},a=()=>!s.host.clientWidth,l=()=>a()?K.inp>performance.now()-1200:K.scr>performance.now()-250,h=()=>{let u=s.m&&s.m.cur&&K.see(s.m);return!!(u&&u.part>.05)};(async()=>{await K.lib(t),r();let u=await window.gsmLive.open(e,Object.assign({},i.D),t,{stop:r,log:n,lost:K.lost,moving:l,patient:a,soft:()=>l()||!(s.asked||h()),rest:()=>!!(s.m&&s.m.cur&&s.m.cur._busy())});if(K.E!==s)throw u.dispose(),new Error("stopped");n.end=performance.now(),n.ready=n.end-n.start-n.wait,K.keep(u,i.D),s.n=u,t.did=1})().catch(u=>{e.remove(),K.E===s&&(K.E=null),K.oops(u)}).then(()=>{K.busy=null})}};function Qv(i){if(K.held=!!i,!i)return K.kick();K.note(null),K.drop(),K.all.forEach(t=>{t.host._cov=null,t.dead||(t.look?t.give(!0):t.real())});try{window.gsmLive&&window.gsmLive.clear()}catch{}}window.gsmRelief={mount:jv,prep:Yp,hold:Qv,early:K.early,warm:K.warm,soon:K.soon,still:K.still,version:"r9"};})();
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
