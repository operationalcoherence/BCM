(()=>{var lc="187",$s={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},js={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},bf=0,hu=1,Sf=2;var gr=1,cc=2,ua=3,Qs=0,Rn=1,Yn=2,xr=0,da=1,uu=2,du=3,fu=4,Ef=5;var _r=100,wf=101,Tf=102,Af=103,Rf=104,Cf=200,Pf=201,If=202,Lf=203,pu=204,mu=205,Nf=206,Df=207,Uf=208,Of=209,Ff=210,Bf=211,kf=212,zf=213,Hf=214,El=0,wl=1,Tl=2,$r=3,Al=4,Rl=5,Cl=6,Pl=7,gu=0,Gf=1,Vf=2,Zi=0,xu=1,_u=2,yu=3,yo=4,vu=5,Mu=6,bu=7;var Su=300,yr=301,fa=302,hc=303,uc=304,Il=1e3,Xi=1001,Ll=1002,xn=1003,Wf=1004;var vo=1005;var Xn=1006,dc=1007;var gs=1008;var jn=1009,Eu=1010,wu=1011,pa=1012,fc=1013,Ui=1014,Si=1015,Oi=1016,pc=1017,mc=1018,vr=1020,Tu=35902,Au=35899,Ru=1021,Cu=1022,Fi=1023,cs=1026,xs=1027,gc=1028,xc=1029,tr=1030,_c=1031;var yc=1033,Mo=33776,bo=33777,So=33778,Eo=33779,vc=35840,Mc=35841,bc=35842,Sc=35843,Ec=36196,wc=37492,Tc=37496,Ac=37488,Rc=37489,wo=37490,Cc=37491,Pc=37808,Ic=37809,Lc=37810,Nc=37811,Dc=37812,Uc=37813,Oc=37814,Fc=37815,Bc=37816,kc=37817,zc=37818,Hc=37819,Gc=37820,Vc=37821,Wc=36492,Xc=36494,qc=36495,Yc=36283,Zc=36284,To=36285,Jc=36286;var $a=2300,Nl=2301,bl=2302,nu=2303,iu=2400,su=2401,ru=2402;var Xf=3200;var Kc=0,qf=1,_s="",ln="srgb",ja="srgb-linear",Qa="linear",Ge="srgb";var Sl=7680;var Yf=519,Zf=512,Jf=513,Kf=514,Pu=515,$f=516,jf=517,Iu=518,Lu=519,Qf=35044;var Nu="300 es",yi=2e3,jr=2001;function Gm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Vm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function to(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function tp(){let i=to("canvas");return i.style.display="block",i}var Gd={},Qr=null;function Du(...i){let t="THREE."+i.shift();Qr?Qr("log",t,...i):console.log(t,...i)}function ep(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function me(...i){i=ep(i);let t="THREE."+i.shift();if(Qr)Qr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Me(...i){i=ep(i);let t="THREE."+i.shift();if(Qr)Qr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function qa(...i){let t=i.join(" ");t in Gd||(Gd[t]=!0,me(...i))}function np(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ip={[El]:El,[Tl]:Cl,[Al]:Al,[$r]:Rl,[wl]:wl,[Cl]:Tl,[Pl]:Pl,[Rl]:$r},Ni=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vd=1234567,Ya=Math.PI/180,ta=180/Math.PI;function ma(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]+"-"+Bn[t&255]+Bn[t>>8&255]+"-"+Bn[t>>16&15|64]+Bn[t>>24&255]+"-"+Bn[e&63|128]+Bn[e>>8&255]+"-"+Bn[e>>16&255]+Bn[e>>24&255]+Bn[n&255]+Bn[n>>8&255]+Bn[n>>16&255]+Bn[n>>24&255]).toLowerCase()}function Pe(i,t,e){return Math.max(t,Math.min(e,i))}function Uu(i,t){return(i%t+t)%t}function Wm(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Xm(i,t,e){return i!==t?(e-i)/(t-i):0}function Za(i,t,e){return(1-e)*i+e*t}function qm(i,t,e,n){return Za(i,t,1-Math.exp(-e*n))}function Ym(i,t=1){return t-Math.abs(Uu(i,t*2)-t)}function Zm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Jm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Km(i,t){return i+Math.floor(Math.random()*(t-i+1))}function $m(i,t){return i+Math.random()*(t-i)}function jm(i){return i*(.5-Math.random())}function Qm(i){i!==void 0&&(Vd=i);let t=Vd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function tg(i){return i*Ya}function eg(i){return i*ta}function ng(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ig(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ou(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function sg(i,t,e,n,s){let r=Math.cos,a=Math.sin,l=r(e/2),h=a(e/2),u=r((t+n)/2),f=a((t+n)/2),p=r((t-n)/2),g=a((t-n)/2),d=r((n-t)/2),y=a((n-t)/2);switch(s){case"XYX":i.set(l*f,h*p,h*g,l*u);break;case"YZY":i.set(h*g,l*f,h*p,l*u);break;case"ZXZ":i.set(h*p,h*g,l*f,l*u);break;case"XZX":i.set(l*f,h*y,h*d,l*u);break;case"YXY":i.set(h*d,l*f,h*y,l*u);break;case"ZYZ":i.set(h*y,h*d,l*f,l*u);break;default:me("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Fu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sp(i,t){if(t.constructor===Float32Array)return i;let e=Fu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function rp(i,t){if(t.constructor===Float32Array)return i;let e=Fu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Bu={DEG2RAD:Ya,RAD2DEG:ta,generateUUID:ma,clamp:Pe,euclideanModulo:Uu,mapLinear:Wm,inverseLerp:Xm,lerp:Za,damp:qm,pingpong:Ym,smoothstep:Zm,smootherstep:Jm,randInt:Km,randFloat:$m,randFloatSpread:jm,seededRandom:Qm,degToRad:tg,radToDeg:eg,isPowerOfTwo:ng,ceilPowerOfTwo:ig,floorPowerOfTwo:Ou,setQuaternionFromProperEuler:sg,normalize:rp,denormalize:sp},te=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},oi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let h=n[s+0],u=n[s+1],f=n[s+2],p=n[s+3],g=r[a+0],d=r[a+1],y=r[a+2],T=r[a+3];if(p!==T||h!==g||u!==d||f!==y){let _=h*g+u*d+f*y+p*T;_<0&&(g=-g,d=-d,y=-y,T=-T,_=-_);let x=1-l;if(_<.9995){let b=Math.acos(_),P=Math.sin(b);x=Math.sin(x*b)/P,l=Math.sin(l*b)/P,h=h*x+g*l,u=u*x+d*l,f=f*x+y*l,p=p*x+T*l}else{h=h*x+g*l,u=u*x+d*l,f=f*x+y*l,p=p*x+T*l;let b=1/Math.sqrt(h*h+u*u+f*f+p*p);h*=b,u*=b,f*=b,p*=b}}t[e]=h,t[e+1]=u,t[e+2]=f,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],h=n[s+1],u=n[s+2],f=n[s+3],p=r[a],g=r[a+1],d=r[a+2],y=r[a+3];return t[e]=l*y+f*p+h*d-u*g,t[e+1]=h*y+f*g+u*p-l*d,t[e+2]=u*y+f*d+l*g-h*p,t[e+3]=f*y-l*p-h*g-u*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,h=Math.sin,u=l(n/2),f=l(s/2),p=l(r/2),g=h(n/2),d=h(s/2),y=h(r/2);switch(a){case"XYZ":this._x=g*f*p+u*d*y,this._y=u*d*p-g*f*y,this._z=u*f*y+g*d*p,this._w=u*f*p-g*d*y;break;case"YXZ":this._x=g*f*p+u*d*y,this._y=u*d*p-g*f*y,this._z=u*f*y-g*d*p,this._w=u*f*p+g*d*y;break;case"ZXY":this._x=g*f*p-u*d*y,this._y=u*d*p+g*f*y,this._z=u*f*y+g*d*p,this._w=u*f*p-g*d*y;break;case"ZYX":this._x=g*f*p-u*d*y,this._y=u*d*p+g*f*y,this._z=u*f*y-g*d*p,this._w=u*f*p+g*d*y;break;case"YZX":this._x=g*f*p+u*d*y,this._y=u*d*p+g*f*y,this._z=u*f*y-g*d*p,this._w=u*f*p-g*d*y;break;case"XZY":this._x=g*f*p-u*d*y,this._y=u*d*p-g*f*y,this._z=u*f*y+g*d*p,this._w=u*f*p+g*d*y;break;default:me("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],h=e[9],u=e[2],f=e[6],p=e[10],g=n+l+p;if(g>0){let d=.5/Math.sqrt(g+1);this._w=.25/d,this._x=(f-h)*d,this._y=(r-u)*d,this._z=(a-s)*d}else if(n>l&&n>p){let d=2*Math.sqrt(1+n-l-p);this._w=(f-h)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+u)/d}else if(l>p){let d=2*Math.sqrt(1+l-n-p);this._w=(r-u)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(h+f)/d}else{let d=2*Math.sqrt(1+p-n-l);this._w=(a-s)/d,this._x=(r+u)/d,this._y=(h+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,h=e._y,u=e._z,f=e._w;return this._x=n*f+a*l+s*u-r*h,this._y=s*f+a*h+r*l-n*u,this._z=r*f+a*u+n*h-s*l,this._w=a*f-n*l-s*h-r*u,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let h=1-e;if(l<.9995){let u=Math.acos(l),f=Math.sin(u);h=Math.sin(h*u)/f,e=Math.sin(e*u)/f,this._x=this._x*h+n*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+a*e,this._onChangeCallback()}else this._x=this._x*h+n*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,h=t.w,u=2*(a*s-l*n),f=2*(l*e-r*s),p=2*(r*n-a*e);return this.x=e+h*u+a*p-l*f,this.y=n+h*f+l*u-r*p,this.z=s+h*p+r*f-a*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this.z=Pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this.z=Pe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,h=e.z;return this.x=s*h-r*l,this.y=r*a-n*h,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Lh.copy(this).projectOnVector(t),this.sub(Lh)}reflect(t){return this.sub(Lh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Lh=new G,Wd=new oi,we=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,l,h,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,h,u)}set(t,e,n,s,r,a,l,h,u){let f=this.elements;return f[0]=t,f[1]=s,f[2]=l,f[3]=e,f[4]=r,f[5]=h,f[6]=n,f[7]=a,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],h=n[6],u=n[1],f=n[4],p=n[7],g=n[2],d=n[5],y=n[8],T=s[0],_=s[3],x=s[6],b=s[1],P=s[4],R=s[7],D=s[2],N=s[5],v=s[8];return r[0]=a*T+l*b+h*D,r[3]=a*_+l*P+h*N,r[6]=a*x+l*R+h*v,r[1]=u*T+f*b+p*D,r[4]=u*_+f*P+p*N,r[7]=u*x+f*R+p*v,r[2]=g*T+d*b+y*D,r[5]=g*_+d*P+y*N,r[8]=g*x+d*R+y*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],h=t[6],u=t[7],f=t[8];return e*a*f-e*l*u-n*r*f+n*l*h+s*r*u-s*a*h}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],h=t[6],u=t[7],f=t[8],p=f*a-l*u,g=l*h-f*r,d=u*r-a*h,y=e*p+n*g+s*d;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/y;return t[0]=p*T,t[1]=(s*u-f*n)*T,t[2]=(l*n-s*a)*T,t[3]=g*T,t[4]=(f*e-s*h)*T,t[5]=(s*r-l*e)*T,t[6]=d*T,t[7]=(n*h-u*e)*T,t[8]=(a*e-n*r)*T,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let h=Math.cos(r),u=Math.sin(r);return this.set(n*h,n*u,-n*(h*a+u*l)+a+t,-s*u,s*h,-s*(-u*a+h*l)+l+e,0,0,1),this}scale(t,e){return qa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nh.makeScale(t,e)),this}rotate(t){return qa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nh.makeRotation(-t)),this}translate(t,e){return qa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Nh=new we,Xd=new we().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qd=new we().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rg(){let i={enabled:!0,workingColorSpace:ja,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ge&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ge&&(s.r=Kr(s.r),s.g=Kr(s.g),s.b=Kr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_s?Qa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ja]:{primaries:t,whitePoint:n,transfer:Qa,toXYZ:Xd,fromXYZ:qd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:n,transfer:Ge,toXYZ:Xd,fromXYZ:qd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}var De=rg();function ls(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Kr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Or,Dl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Or===void 0&&(Or=to("canvas")),Or.width=t.width,Or.height=t.height;let s=Or.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Or}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=to("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ls(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ls(e[n]/255)*255):e[n]=ls(e[n]);return{data:e,width:t.width,height:t.height}}else return me("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ag=0,ea=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=ma(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Dh(s[a].image)):r.push(Dh(s[a]))}else r=Dh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Dh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Dl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(me("Texture: Unable to serialize Texture."),{})}var og=0,Uh=new G,qn=class i extends Ni{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Xi,s=Xi,r=Xn,a=gs,l=Fi,h=jn,u=i.DEFAULT_ANISOTROPY,f=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=ma(),this.name="",this.source=new ea(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=h,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new we,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uh).x}get height(){return this.source.getSize(Uh).y}get depth(){return this.source.getSize(Uh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){me(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){me(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Su)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Il:t.x=t.x-Math.floor(t.x);break;case Xi:t.x=t.x<0?0:1;break;case Ll:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Il:t.y=t.y-Math.floor(t.y);break;case Xi:t.y=t.y<0?0:1;break;case Ll:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=Su;qn.DEFAULT_ANISOTROPY=1;var an=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,h=t.elements,u=h[0],f=h[4],p=h[8],g=h[1],d=h[5],y=h[9],T=h[2],_=h[6],x=h[10];if(Math.abs(f-g)<.01&&Math.abs(p-T)<.01&&Math.abs(y-_)<.01){if(Math.abs(f+g)<.1&&Math.abs(p+T)<.1&&Math.abs(y+_)<.1&&Math.abs(u+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let P=(u+1)/2,R=(d+1)/2,D=(x+1)/2,N=(f+g)/4,v=(p+T)/4,C=(y+_)/4;return P>R&&P>D?P<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(P),s=N/n,r=v/n):R>D?R<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(R),n=N/s,r=C/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=v/r,s=C/r),this.set(n,s,r,e),this}let b=Math.sqrt((_-y)*(_-y)+(p-T)*(p-T)+(g-f)*(g-f));return Math.abs(b)<.001&&(b=1),this.x=(_-y)/b,this.y=(p-T)/b,this.z=(g-f)/b,this.w=Math.acos((u+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this.z=Pe(this.z,t.z,e.z),this.w=Pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this.z=Pe(this.z,t,e),this.w=Pe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ul=class extends Ni{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new an(0,0,t,e),this.scissorTest=!1,this.viewport=new an(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new qn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ea(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},li=class extends Ul{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},eo=class extends qn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ol=class extends qn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Be=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,l,h,u,f,p,g,d,y,T,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,h,u,f,p,g,d,y,T,_)}set(t,e,n,s,r,a,l,h,u,f,p,g,d,y,T,_){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=l,x[13]=h,x[2]=u,x[6]=f,x[10]=p,x[14]=g,x[3]=d,x[7]=y,x[11]=T,x[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Fr.setFromMatrixColumn(t,0).length(),r=1/Fr.setFromMatrixColumn(t,1).length(),a=1/Fr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),h=Math.cos(s),u=Math.sin(s),f=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let g=a*f,d=a*p,y=l*f,T=l*p;e[0]=h*f,e[4]=-h*p,e[8]=u,e[1]=d+y*u,e[5]=g-T*u,e[9]=-l*h,e[2]=T-g*u,e[6]=y+d*u,e[10]=a*h}else if(t.order==="YXZ"){let g=h*f,d=h*p,y=u*f,T=u*p;e[0]=g+T*l,e[4]=y*l-d,e[8]=a*u,e[1]=a*p,e[5]=a*f,e[9]=-l,e[2]=d*l-y,e[6]=T+g*l,e[10]=a*h}else if(t.order==="ZXY"){let g=h*f,d=h*p,y=u*f,T=u*p;e[0]=g-T*l,e[4]=-a*p,e[8]=y+d*l,e[1]=d+y*l,e[5]=a*f,e[9]=T-g*l,e[2]=-a*u,e[6]=l,e[10]=a*h}else if(t.order==="ZYX"){let g=a*f,d=a*p,y=l*f,T=l*p;e[0]=h*f,e[4]=y*u-d,e[8]=g*u+T,e[1]=h*p,e[5]=T*u+g,e[9]=d*u-y,e[2]=-u,e[6]=l*h,e[10]=a*h}else if(t.order==="YZX"){let g=a*h,d=a*u,y=l*h,T=l*u;e[0]=h*f,e[4]=T-g*p,e[8]=y*p+d,e[1]=p,e[5]=a*f,e[9]=-l*f,e[2]=-u*f,e[6]=d*p+y,e[10]=g-T*p}else if(t.order==="XZY"){let g=a*h,d=a*u,y=l*h,T=l*u;e[0]=h*f,e[4]=-p,e[8]=u*f,e[1]=g*p+T,e[5]=a*f,e[9]=d*p-y,e[2]=y*p-d,e[6]=l*f,e[10]=T*p+g}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lg,t,cg)}lookAt(t,e,n){let s=this.elements;return ii.subVectors(t,e),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),ks.crossVectors(n,ii),ks.lengthSq()===0&&(Math.abs(n.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),ks.crossVectors(n,ii)),ks.normalize(),Qo.crossVectors(ii,ks),s[0]=ks.x,s[4]=Qo.x,s[8]=ii.x,s[1]=ks.y,s[5]=Qo.y,s[9]=ii.y,s[2]=ks.z,s[6]=Qo.z,s[10]=ii.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],h=n[8],u=n[12],f=n[1],p=n[5],g=n[9],d=n[13],y=n[2],T=n[6],_=n[10],x=n[14],b=n[3],P=n[7],R=n[11],D=n[15],N=s[0],v=s[4],C=s[8],j=s[12],W=s[1],J=s[5],nt=s[9],st=s[13],V=s[2],ht=s[6],ft=s[10],lt=s[14],Tt=s[3],dt=s[7],bt=s[11],wt=s[15];return r[0]=a*N+l*W+h*V+u*Tt,r[4]=a*v+l*J+h*ht+u*dt,r[8]=a*C+l*nt+h*ft+u*bt,r[12]=a*j+l*st+h*lt+u*wt,r[1]=f*N+p*W+g*V+d*Tt,r[5]=f*v+p*J+g*ht+d*dt,r[9]=f*C+p*nt+g*ft+d*bt,r[13]=f*j+p*st+g*lt+d*wt,r[2]=y*N+T*W+_*V+x*Tt,r[6]=y*v+T*J+_*ht+x*dt,r[10]=y*C+T*nt+_*ft+x*bt,r[14]=y*j+T*st+_*lt+x*wt,r[3]=b*N+P*W+R*V+D*Tt,r[7]=b*v+P*J+R*ht+D*dt,r[11]=b*C+P*nt+R*ft+D*bt,r[15]=b*j+P*st+R*lt+D*wt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],h=t[9],u=t[13],f=t[2],p=t[6],g=t[10],d=t[14],y=t[3],T=t[7],_=t[11],x=t[15],b=h*d-u*g,P=l*d-u*p,R=l*g-h*p,D=a*d-u*f,N=a*g-h*f,v=a*p-l*f;return e*(T*b-_*P+x*R)-n*(y*b-_*D+x*N)+s*(y*P-T*D+x*v)-r*(y*R-T*N+_*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],h=t[2],u=t[6],f=t[10];return e*(a*f-l*u)-n*(r*f-l*h)+s*(r*u-a*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],h=t[6],u=t[7],f=t[8],p=t[9],g=t[10],d=t[11],y=t[12],T=t[13],_=t[14],x=t[15],b=e*l-n*a,P=e*h-s*a,R=e*u-r*a,D=n*h-s*l,N=n*u-r*l,v=s*u-r*h,C=f*T-p*y,j=f*_-g*y,W=f*x-d*y,J=p*_-g*T,nt=p*x-d*T,st=g*x-d*_,V=b*st-P*nt+R*J+D*W-N*j+v*C;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ht=1/V;return t[0]=(l*st-h*nt+u*J)*ht,t[1]=(s*nt-n*st-r*J)*ht,t[2]=(T*v-_*N+x*D)*ht,t[3]=(g*N-p*v-d*D)*ht,t[4]=(h*W-a*st-u*j)*ht,t[5]=(e*st-s*W+r*j)*ht,t[6]=(_*R-y*v-x*P)*ht,t[7]=(f*v-g*R+d*P)*ht,t[8]=(a*nt-l*W+u*C)*ht,t[9]=(n*W-e*nt-r*C)*ht,t[10]=(y*N-T*R+x*b)*ht,t[11]=(p*R-f*N-d*b)*ht,t[12]=(l*j-a*J-h*C)*ht,t[13]=(e*J-n*j+s*C)*ht,t[14]=(T*P-y*D-_*b)*ht,t[15]=(f*D-p*P+g*b)*ht,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,h=t.z,u=r*a,f=r*l;return this.set(u*a+n,u*l-s*h,u*h+s*l,0,u*l+s*h,f*l+n,f*h-s*a,0,u*h-s*l,f*h+s*a,r*h*h+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,h=e._w,u=r+r,f=a+a,p=l+l,g=r*u,d=r*f,y=r*p,T=a*f,_=a*p,x=l*p,b=h*u,P=h*f,R=h*p,D=n.x,N=n.y,v=n.z;return s[0]=(1-(T+x))*D,s[1]=(d+R)*D,s[2]=(y-P)*D,s[3]=0,s[4]=(d-R)*N,s[5]=(1-(g+x))*N,s[6]=(_+b)*N,s[7]=0,s[8]=(y+P)*v,s[9]=(_-b)*v,s[10]=(1-(g+T))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Fr.set(s[0],s[1],s[2]).length(),l=Fr.set(s[4],s[5],s[6]).length(),h=Fr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ci.copy(this);let u=1/a,f=1/l,p=1/h;return Ci.elements[0]*=u,Ci.elements[1]*=u,Ci.elements[2]*=u,Ci.elements[4]*=f,Ci.elements[5]*=f,Ci.elements[6]*=f,Ci.elements[8]*=p,Ci.elements[9]*=p,Ci.elements[10]*=p,e.setFromRotationMatrix(Ci),n.x=a,n.y=l,n.z=h,this}makePerspective(t,e,n,s,r,a,l=yi,h=!1){let u=this.elements,f=2*r/(e-t),p=2*r/(n-s),g=(e+t)/(e-t),d=(n+s)/(n-s),y,T;if(h)y=r/(a-r),T=a*r/(a-r);else if(l===yi)y=-(a+r)/(a-r),T=-2*a*r/(a-r);else if(l===jr)y=-a/(a-r),T=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=f,u[4]=0,u[8]=g,u[12]=0,u[1]=0,u[5]=p,u[9]=d,u[13]=0,u[2]=0,u[6]=0,u[10]=y,u[14]=T,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=yi,h=!1){let u=this.elements,f=2/(e-t),p=2/(n-s),g=-(e+t)/(e-t),d=-(n+s)/(n-s),y,T;if(h)y=1/(a-r),T=a/(a-r);else if(l===yi)y=-2/(a-r),T=-(a+r)/(a-r);else if(l===jr)y=-1/(a-r),T=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=f,u[4]=0,u[8]=0,u[12]=g,u[1]=0,u[5]=p,u[9]=0,u[13]=d,u[2]=0,u[6]=0,u[10]=y,u[14]=T,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Fr=new G,Ci=new Be,lg=new G(0,0,0),cg=new G(1,1,1),ks=new G,Qo=new G,ii=new G,Yd=new Be,Zd=new oi,hs=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],h=s[1],u=s[5],f=s[9],p=s[2],g=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(g,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Pe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(h,u)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pe(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Pe(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(g,d),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Pe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-Pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(g,u),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:me("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Yd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zd.setFromEuler(this),this.setFromQuaternion(Zd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hs.DEFAULT_ORDER="XYZ";var na=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hg=0,Jd=new G,Br=new oi,is=new Be,tl=new G,ka=new G,ug=new G,dg=new oi,Kd=new G(1,0,0),$d=new G(0,1,0),jd=new G(0,0,1),Qd={type:"added"},fg={type:"removed"},kr={type:"childadded",child:null},Oh={type:"childremoved",child:null},Mn=class i extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=ma(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new hs,n=new oi,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new we}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Br.setFromAxisAngle(t,e),this.quaternion.multiply(Br),this}rotateOnWorldAxis(t,e){return Br.setFromAxisAngle(t,e),this.quaternion.premultiply(Br),this}rotateX(t){return this.rotateOnAxis(Kd,t)}rotateY(t){return this.rotateOnAxis($d,t)}rotateZ(t){return this.rotateOnAxis(jd,t)}translateOnAxis(t,e){return Jd.copy(t).applyQuaternion(this.quaternion),this.position.add(Jd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Kd,t)}translateY(t){return this.translateOnAxis($d,t)}translateZ(t){return this.translateOnAxis(jd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?tl.copy(t):tl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ka.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(ka,tl,this.up):is.lookAt(tl,ka,this.up),this.quaternion.setFromRotationMatrix(is),s&&(is.extractRotation(s.matrixWorld),Br.setFromRotationMatrix(is),this.quaternion.premultiply(Br.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Me("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qd),kr.child=t,this.dispatchEvent(kr),kr.child=null):Me("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fg),Oh.child=t,this.dispatchEvent(Oh),Oh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),is.multiply(t.parent.matrixWorld)),t.applyMatrix4(is),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qd),kr.child=t,this.dispatchEvent(kr),kr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,t,ug),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,dg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,h){return l[h.uuid]===void 0&&(l[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let h=l.shapes;if(Array.isArray(h))for(let u=0,f=h.length;u<f;u++){let p=h[u];r(t.shapes,p)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let h=0,u=this.material.length;h<u;h++)l.push(r(t.materials,this.material[h]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let h=this.animations[l];s.animations.push(r(t.animations,h))}}if(e){let l=a(t.geometries),h=a(t.materials),u=a(t.textures),f=a(t.images),p=a(t.shapes),g=a(t.skeletons),d=a(t.animations),y=a(t.nodes);l.length>0&&(n.geometries=l),h.length>0&&(n.materials=h),u.length>0&&(n.textures=u),f.length>0&&(n.images=f),p.length>0&&(n.shapes=p),g.length>0&&(n.skeletons=g),d.length>0&&(n.animations=d),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(l){let h=[];for(let u in l){let f=l[u];delete f.metadata,h.push(f)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Mn.DEFAULT_UP=new G(0,1,0);Mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ai=class extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},pg={type:"move"},ia=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,h=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){a=!0;for(let T of t.hand.values()){let _=e.getJointPose(T,n),x=this._getHandJoint(u,T);_!==null&&(x.matrix.fromArray(_.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=_.radius),x.visible=_!==null}let f=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],g=f.position.distanceTo(p.position),d=.02,y=.005;u.inputState.pinching&&g>d+y?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&g<=d-y&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(pg)))}return l!==null&&(l.visible=s!==null),h!==null&&(h.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ai;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ap={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zs={h:0,s:0,l:0},el={h:0,s:0,l:0};function Fh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ee=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,De.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=De.workingColorSpace){return this.r=t,this.g=e,this.b=n,De.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=De.workingColorSpace){if(t=Uu(t,1),e=Pe(e,0,1),n=Pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Fh(a,r,t+1/3),this.g=Fh(a,r,t),this.b=Fh(a,r,t-1/3)}return De.colorSpaceToWorking(this,s),this}setStyle(t,e=ln){function n(r){r!==void 0&&parseFloat(r)<1&&me("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:me("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);me("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let n=ap[t.toLowerCase()];return n!==void 0?this.setHex(n,e):me("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}copyLinearToSRGB(t){return this.r=Kr(t.r),this.g=Kr(t.g),this.b=Kr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return De.workingToColorSpace(kn.copy(this),t),Math.round(Pe(kn.r*255,0,255))*65536+Math.round(Pe(kn.g*255,0,255))*256+Math.round(Pe(kn.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=De.workingColorSpace){De.workingToColorSpace(kn.copy(this),e);let n=kn.r,s=kn.g,r=kn.b,a=Math.max(n,s,r),l=Math.min(n,s,r),h,u,f=(l+a)/2;if(l===a)h=0,u=0;else{let p=a-l;switch(u=f<=.5?p/(a+l):p/(2-a-l),a){case n:h=(s-r)/p+(s<r?6:0);break;case s:h=(r-n)/p+2;break;case r:h=(n-s)/p+4;break}h/=6}return t.h=h,t.s=u,t.l=f,t}getRGB(t,e=De.workingColorSpace){return De.workingToColorSpace(kn.copy(this),e),t.r=kn.r,t.g=kn.g,t.b=kn.b,t}getStyle(t=ln){De.workingToColorSpace(kn.copy(this),t);let e=kn.r,n=kn.g,s=kn.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(zs),this.setHSL(zs.h+t,zs.s+e,zs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zs),t.getHSL(el);let n=Za(zs.h,el.h,e),s=Za(zs.s,el.s,e),r=Za(zs.l,el.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kn=new Ee;Ee.NAMES=ap;var sa=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hs,this.environmentIntensity=1,this.environmentRotation=new hs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Pi=new G,ss=new G,Bh=new G,rs=new G,zr=new G,Hr=new G,tf=new G,kh=new G,zh=new G,Hh=new G,Gh=new an,Vh=new an,Wh=new an,Ws=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Pi.subVectors(t,e),s.cross(Pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Pi.subVectors(s,e),ss.subVectors(n,e),Bh.subVectors(t,e);let a=Pi.dot(Pi),l=Pi.dot(ss),h=Pi.dot(Bh),u=ss.dot(ss),f=ss.dot(Bh),p=a*u-l*l;if(p===0)return r.set(0,0,0),null;let g=1/p,d=(u*h-l*f)*g,y=(a*f-l*h)*g;return r.set(1-d-y,y,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(t,e,n,s,r,a,l,h){return this.getBarycoord(t,e,n,s,rs)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,rs.x),h.addScaledVector(a,rs.y),h.addScaledVector(l,rs.z),h)}static getInterpolatedAttribute(t,e,n,s,r,a){return Gh.setScalar(0),Vh.setScalar(0),Wh.setScalar(0),Gh.fromBufferAttribute(t,e),Vh.fromBufferAttribute(t,n),Wh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Gh,r.x),a.addScaledVector(Vh,r.y),a.addScaledVector(Wh,r.z),a}static isFrontFacing(t,e,n,s){return Pi.subVectors(n,e),ss.subVectors(t,e),Pi.cross(ss).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pi.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),Pi.cross(ss).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;zr.subVectors(s,n),Hr.subVectors(r,n),kh.subVectors(t,n);let h=zr.dot(kh),u=Hr.dot(kh);if(h<=0&&u<=0)return e.copy(n);zh.subVectors(t,s);let f=zr.dot(zh),p=Hr.dot(zh);if(f>=0&&p<=f)return e.copy(s);let g=h*p-f*u;if(g<=0&&h>=0&&f<=0&&h-f>0)return a=h/(h-f),e.copy(n).addScaledVector(zr,a);Hh.subVectors(t,r);let d=zr.dot(Hh),y=Hr.dot(Hh);if(y>=0&&d<=y)return e.copy(r);let T=d*u-h*y;if(T<=0&&u>=0&&y<=0)return l=u/(u-y),e.copy(n).addScaledVector(Hr,l);let _=f*y-d*p;if(_<=0&&p-f>=0&&d-y>=0)return tf.subVectors(r,s),l=(p-f)/(p-f+(d-y)),e.copy(s).addScaledVector(tf,l);let x=1/(_+T+g);return a=T*x,l=g*x,e.copy(n).addScaledVector(zr,a).addScaledVector(Hr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},qi=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,Ii):Ii.fromBufferAttribute(r,a),Ii.applyMatrix4(t.matrixWorld),this.expandByPoint(Ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),nl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),nl.copy(n.boundingBox)),nl.applyMatrix4(t.matrixWorld),this.union(nl)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ii),Ii.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(za),il.subVectors(this.max,za),Gr.subVectors(t.a,za),Vr.subVectors(t.b,za),Wr.subVectors(t.c,za),Hs.subVectors(Vr,Gr),Gs.subVectors(Wr,Vr),ur.subVectors(Gr,Wr);let e=[0,-Hs.z,Hs.y,0,-Gs.z,Gs.y,0,-ur.z,ur.y,Hs.z,0,-Hs.x,Gs.z,0,-Gs.x,ur.z,0,-ur.x,-Hs.y,Hs.x,0,-Gs.y,Gs.x,0,-ur.y,ur.x,0];return!Xh(e,Gr,Vr,Wr,il)||(e=[1,0,0,0,1,0,0,0,1],!Xh(e,Gr,Vr,Wr,il))?!1:(sl.crossVectors(Hs,Gs),e=[sl.x,sl.y,sl.z],Xh(e,Gr,Vr,Wr,il))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(as[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),as[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),as[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),as[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),as[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),as[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),as[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),as[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(as),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},as=[new G,new G,new G,new G,new G,new G,new G,new G],Ii=new G,nl=new qi,Gr=new G,Vr=new G,Wr=new G,Hs=new G,Gs=new G,ur=new G,za=new G,il=new G,sl=new G,dr=new G;function Xh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){dr.fromArray(i,r);let l=s.x*Math.abs(dr.x)+s.y*Math.abs(dr.y)+s.z*Math.abs(dr.z),h=t.dot(dr),u=e.dot(dr),f=n.dot(dr);if(Math.max(-Math.max(h,u,f),Math.min(h,u,f))>l)return!1}return!0}var gn=new G,rl=new te,mg=0,Li=class extends Ni{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Qf,this.updateRanges=[],this.gpuType=Si,this.version=0,this._normalizationScale=t!==void 0?Fu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)rl.fromBufferAttribute(this,e),rl.applyMatrix3(t),this.setXY(e,rl.x,rl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix3(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):sp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):rp(t,this.array)}};var no=class extends Li{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var io=class extends Li{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var qe=class extends Li{constructor(t,e,n){super(new Float32Array(t),e,n)}},gg=new qi,Ha=new G,qh=new G,us=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):gg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ha.subVectors(t,this.center);let e=Ha.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ha,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ha.copy(t.center).add(qh)),this.expandByPoint(Ha.copy(t.center).sub(qh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},xg=0,_i=new Be,Yh=new Mn,Xr=new G,si=new qi,Ga=new qi,Tn=new G,An=class i extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=ma(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gm(t)?io:no)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new we().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return _i.makeRotationFromQuaternion(t),this.applyMatrix4(_i),this}rotateX(t){return _i.makeRotationX(t),this.applyMatrix4(_i),this}rotateY(t){return _i.makeRotationY(t),this.applyMatrix4(_i),this}rotateZ(t){return _i.makeRotationZ(t),this.applyMatrix4(_i),this}translate(t,e,n){return _i.makeTranslation(t,e,n),this.applyMatrix4(_i),this}scale(t,e,n){return _i.makeScale(t,e,n),this.applyMatrix4(_i),this}lookAt(t){return Yh.lookAt(t),Yh.updateMatrix(),this.applyMatrix4(Yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xr).negate(),this.translate(Xr.x,Xr.y,Xr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&me("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Me("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];si.setFromBufferAttribute(r),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Me('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new us);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Me("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(si.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];Ga.setFromBufferAttribute(l),this.morphTargetsRelative?(Tn.addVectors(si.min,Ga.min),si.expandByPoint(Tn),Tn.addVectors(si.max,Ga.max),si.expandByPoint(Tn)):(si.expandByPoint(Ga.min),si.expandByPoint(Ga.max))}si.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Tn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Tn));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],h=this.morphTargetsRelative;for(let u=0,f=l.count;u<f;u++)Tn.fromBufferAttribute(l,u),h&&(Xr.fromBufferAttribute(t,u),Tn.add(Xr)),s=Math.max(s,n.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Me('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Me("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Li(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],h=[],u=new Uint8Array(n.count);for(let j=0;j<n.count;j++)l[j]=new G,h[j]=new G;let f=new G,p=new G,g=new G,d=new te,y=new te,T=new te,_=new G,x=new G;function b(j,W,J){u[j]=u[W]=u[J]=1,f.fromBufferAttribute(n,j),p.fromBufferAttribute(n,W),g.fromBufferAttribute(n,J),d.fromBufferAttribute(r,j),y.fromBufferAttribute(r,W),T.fromBufferAttribute(r,J),p.sub(f),g.sub(f),y.sub(d),T.sub(d);let nt=1/(y.x*T.y-T.x*y.y);isFinite(nt)&&(_.copy(p).multiplyScalar(T.y).addScaledVector(g,-y.y).multiplyScalar(nt),x.copy(g).multiplyScalar(y.x).addScaledVector(p,-T.x).multiplyScalar(nt),l[j].add(_),l[W].add(_),l[J].add(_),h[j].add(x),h[W].add(x),h[J].add(x))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let j=0,W=P.length;j<W;++j){let J=P[j],nt=J.start,st=J.count;for(let V=nt,ht=nt+st;V<ht;V+=3)b(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let R=new G,D=new G,N=new G,v=new G;function C(j){N.fromBufferAttribute(s,j),v.copy(N);let W=l[j];R.copy(W),R.sub(N.multiplyScalar(N.dot(W))).normalize(),D.crossVectors(v,W);let nt=D.dot(h[j])<0?-1:1;a.setXYZW(j,R.x,R.y,R.z,nt)}for(let j=0,W=n.count;j<W;++j)u[j]&&C(j);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Li(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let g=0,d=n.count;g<d;g++)n.setXYZ(g,0,0,0);let s=new G,r=new G,a=new G,l=new G,h=new G,u=new G,f=new G,p=new G;if(t)for(let g=0,d=t.count;g<d;g+=3){let y=t.getX(g+0),T=t.getX(g+1),_=t.getX(g+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,T),a.fromBufferAttribute(e,_),f.subVectors(a,r),p.subVectors(s,r),f.cross(p),l.fromBufferAttribute(n,y),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,_),l.add(f),h.add(f),u.add(f),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(T,h.x,h.y,h.z),n.setXYZ(_,u.x,u.y,u.z)}else for(let g=0,d=e.count;g<d;g+=3)s.fromBufferAttribute(e,g+0),r.fromBufferAttribute(e,g+1),a.fromBufferAttribute(e,g+2),f.subVectors(a,r),p.subVectors(s,r),f.cross(p),n.setXYZ(g+0,f.x,f.y,f.z),n.setXYZ(g+1,f.x,f.y,f.z),n.setXYZ(g+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Tn.fromBufferAttribute(t,e),Tn.normalize(),t.setXYZ(e,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function t(l,h){let u=l.array,f=l.itemSize,p=l.normalized,g=new u.constructor(h.length*f),d=0,y=0;for(let T=0,_=h.length;T<_;T++){l.isInterleavedBufferAttribute?d=h[T]*l.data.stride+l.offset:d=h[T]*f;for(let x=0;x<f;x++)g[y++]=u[d++]}return new Li(g,f,p)}if(this.index===null)return me("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let h=s[l],u=t(h,n);e.setAttribute(l,u)}let r=this.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,p=u.length;f<p;f++){let g=u[f],d=t(g,n);h.push(d)}e.morphAttributes[l]=h}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let u in h)h[u]!==void 0&&(t[u]=h[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let h in n){let u=n[h];t.data.attributes[h]=u.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let u=this.morphAttributes[h],f=[];for(let p=0,g=u.length;p<g;p++){let d=u[p];f.push(d.toJSON(t.data))}f.length>0&&(s[h]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let u in s){let f=s[u];this.setAttribute(u,f.clone(e))}let r=t.morphAttributes;for(let u in r){let f=[],p=r[u];for(let g=0,d=p.length;g<d;g++)f.push(p[g].clone(e));this.morphAttributes[u]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let u=0,f=a.length;u<f;u++){let p=a[u];this.addGroup(p.start,p.count,p.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Zh=new G,_g=new G,yg=new we,ri=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Zh.subVectors(n,e).cross(_g.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Zh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||yg.getNormalMatrix(t),s=this.coplanarPoint(Zh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},vg=0,ds=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=ma(),this.name="",this.type="Material",this.blending=da,this.side=Qs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pu,this.blendDst=mu,this.blendEquation=_r,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=$r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sl,this.stencilZFail=Sl,this.stencilZPass=Sl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){me(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){me(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let h=r[l];delete h.metadata,a.push(h)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ee().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ri().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new te().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new te().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var os=new G,Jh=new G,al=new G,ol=new G,Xs=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,os)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=os.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(os.copy(this.origin).addScaledVector(this.direction,e),os.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Jh.copy(t).add(e).multiplyScalar(.5),al.copy(e).sub(t).normalize(),ol.copy(this.origin).sub(Jh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(al),l=ol.dot(this.direction),h=-ol.dot(al),u=ol.lengthSq(),f=Math.abs(1-a*a),p,g,d,y;if(f>0)if(p=a*h-l,g=a*l-h,y=r*f,p>=0)if(g>=-y)if(g<=y){let T=1/f;p*=T,g*=T,d=p*(p+a*g+2*l)+g*(a*p+g+2*h)+u}else g=r,p=Math.max(0,-(a*g+l)),d=-p*p+g*(g+2*h)+u;else g=-r,p=Math.max(0,-(a*g+l)),d=-p*p+g*(g+2*h)+u;else g<=-y?(p=Math.max(0,-(-a*r+l)),g=p>0?-r:Math.min(Math.max(-r,-h),r),d=-p*p+g*(g+2*h)+u):g<=y?(p=0,g=Math.min(Math.max(-r,-h),r),d=g*(g+2*h)+u):(p=Math.max(0,-(a*r+l)),g=p>0?r:Math.min(Math.max(-r,-h),r),d=-p*p+g*(g+2*h)+u);else g=a>0?-r:r,p=Math.max(0,-(a*g+l)),d=-p*p+g*(g+2*h)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Jh).addScaledVector(al,g),d}intersectSphere(t,e){if(t.radius<0)return null;os.subVectors(t.center,this.origin);let n=os.dot(this.direction),s=os.dot(os)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,h=n+a;return h<0?null:l<0?this.at(h,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,h,u=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,g=this.origin;return u>=0?(n=(t.min.x-g.x)*u,s=(t.max.x-g.x)*u):(n=(t.max.x-g.x)*u,s=(t.min.x-g.x)*u),f>=0?(r=(t.min.y-g.y)*f,a=(t.max.y-g.y)*f):(r=(t.max.y-g.y)*f,a=(t.min.y-g.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(l=(t.min.z-g.z)*p,h=(t.max.z-g.z)*p):(l=(t.max.z-g.z)*p,h=(t.min.z-g.z)*p),n>h||l>s)||((l>n||n!==n)&&(n=l),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,os)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,h=l.x,u=l.y,f=l.z,p=t.x-a.x,g=t.y-a.y,d=t.z-a.z,y=e.x-a.x,T=e.y-a.y,_=e.z-a.z,x=n.x-a.x,b=n.y-a.y,P=n.z-a.z,R=Math.abs(h),D=Math.abs(u),N=Math.abs(f),v,C,j,W,J,nt,st,V,ht,ft,lt,Tt;if(R>=D&&R>=N?(j=h,nt=p,ht=y,Tt=x,h>=0?(v=u,C=f,W=g,J=d,st=T,V=_,ft=b,lt=P):(v=f,C=u,W=d,J=g,st=_,V=T,ft=P,lt=b)):D>=N?(j=u,nt=g,ht=T,Tt=b,u>=0?(v=f,C=h,W=d,J=p,st=_,V=y,ft=P,lt=x):(v=h,C=f,W=p,J=d,st=y,V=_,ft=x,lt=P)):(j=f,nt=d,ht=_,Tt=P,f>=0?(v=h,C=u,W=p,J=g,st=y,V=T,ft=x,lt=b):(v=u,C=h,W=g,J=p,st=T,V=y,ft=b,lt=x)),j===0)return null;let dt=v/j,bt=C/j,wt=1/j,se=W-dt*nt,be=J-bt*nt,_t=st-dt*ht,Zt=V-bt*ht,ee=ft-dt*Tt,Wt=lt-bt*Tt,Lt=ee*Zt-Wt*_t,ve=se*Wt-be*ee,cn=_t*be-Zt*se;if(s){if(Lt<0||ve<0||cn<0)return null}else if((Lt<0||ve<0||cn<0)&&(Lt>0||ve>0||cn>0))return null;let jt=Lt+ve+cn;if(jt===0)return null;let ge=wt*(Lt*nt+ve*ht+cn*Tt);return(jt>0?ge<0:ge>0)?null:this.at(ge/jt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zn=class extends ds{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hs,this.combine=gu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ef=new Be,fr=new Xs,ll=new us,nf=new G,cl=new G,hl=new G,ul=new G,Kh=new G,dl=new G,sf=new G,fl=new G,le=class extends Mn{constructor(t=new An,e=new zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(r&&l){dl.set(0,0,0);for(let h=0,u=r.length;h<u;h++){let f=l[h],p=r[h];f!==0&&(Kh.fromBufferAttribute(p,t),a?dl.addScaledVector(Kh,f):dl.addScaledVector(Kh.sub(e),f))}e.add(dl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ll.copy(n.boundingSphere),ll.applyMatrix4(r),fr.copy(t.ray).recast(t.near),!(ll.containsPoint(fr.origin)===!1&&(fr.intersectSphere(ll,nf)===null||fr.origin.distanceToSquared(nf)>(t.far-t.near)**2))&&(ef.copy(r).invert(),fr.copy(t.ray).applyMatrix4(ef),!(n.boundingBox!==null&&fr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,h=r.attributes.position,u=r.attributes.uv,f=r.attributes.uv1,p=r.attributes.normal,g=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(a))for(let y=0,T=g.length;y<T;y++){let _=g[y],x=a[_.materialIndex],b=Math.max(_.start,d.start),P=Math.min(l.count,Math.min(_.start+_.count,d.start+d.count));for(let R=b,D=P;R<D;R+=3){let N=l.getX(R),v=l.getX(R+1),C=l.getX(R+2);s=pl(this,x,t,n,u,f,p,N,v,C),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let y=Math.max(0,d.start),T=Math.min(l.count,d.start+d.count);for(let _=y,x=T;_<x;_+=3){let b=l.getX(_),P=l.getX(_+1),R=l.getX(_+2);s=pl(this,a,t,n,u,f,p,b,P,R),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let y=0,T=g.length;y<T;y++){let _=g[y],x=a[_.materialIndex],b=Math.max(_.start,d.start),P=Math.min(h.count,Math.min(_.start+_.count,d.start+d.count));for(let R=b,D=P;R<D;R+=3){let N=R,v=R+1,C=R+2;s=pl(this,x,t,n,u,f,p,N,v,C),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let y=Math.max(0,d.start),T=Math.min(h.count,d.start+d.count);for(let _=y,x=T;_<x;_+=3){let b=_,P=_+1,R=_+2;s=pl(this,a,t,n,u,f,p,b,P,R),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}};function Mg(i,t,e,n,s,r,a,l){let h;if(t.side===Rn?h=n.intersectTriangle(a,r,s,!0,l):h=n.intersectTriangle(s,r,a,t.side===Qs,l),h===null)return null;fl.copy(l),fl.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(fl);return u<e.near||u>e.far?null:{distance:u,point:fl.clone(),object:i}}function pl(i,t,e,n,s,r,a,l,h,u){i.getVertexPosition(l,cl),i.getVertexPosition(h,hl),i.getVertexPosition(u,ul);let f=Mg(i,t,e,n,cl,hl,ul,sf);if(f){let p=new G;Ws.getBarycoord(sf,cl,hl,ul,p),s&&(f.uv=Ws.getInterpolatedAttribute(s,l,h,u,p,new te)),r&&(f.uv1=Ws.getInterpolatedAttribute(r,l,h,u,p,new te)),a&&(f.normal=Ws.getInterpolatedAttribute(a,l,h,u,p,new G),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let g={a:l,b:h,c:u,normal:new G,materialIndex:0};Ws.getNormal(cl,hl,ul,g.normal),f.face=g,f.barycoord=p}return f}var so=class extends qn{constructor(t=null,e=1,n=1,s,r,a,l,h,u=xn,f=xn,p,g){super(null,a,l,h,u,f,s,r,p,g),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ro=class extends Li{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qr=new Be,rf=new Be,ml=[],af=new qi,bg=new Be,Va=new le,Wa=new us,qs=class extends le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ro(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,bg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qr),af.copy(t.boundingBox).applyMatrix4(qr),this.boundingBox.union(af)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new us),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qr),Wa.copy(t.boundingSphere).applyMatrix4(qr),this.boundingSphere.union(Wa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Va.geometry=this.geometry,Va.material=this.material,Va.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wa.copy(this.boundingSphere),Wa.applyMatrix4(n),t.ray.intersectsSphere(Wa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qr),rf.multiplyMatrices(n,qr),Va.matrixWorld=rf,Va.raycast(t,ml);for(let a=0,l=ml.length;a<l;a++){let h=ml[a];h.instanceId=r,h.object=this,e.push(h)}ml.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ro(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new so(new Float32Array(s*this.count),s,this.count,gc,Si));let r=this.morphTexture.source.data.data,a=0;for(let u=0;u<n.length;u++)a+=n[u];let l=this.geometry.morphTargetsRelative?1:1-a,h=s*t;return r[h]=l,r.set(n,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},pr=new us,Sg=new te(.5,.5),gl=new G,Ys=class{constructor(t=new ri,e=new ri,n=new ri,s=new ri,r=new ri,a=new ri){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=yi,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],h=r[2],u=r[3],f=r[4],p=r[5],g=r[6],d=r[7],y=r[8],T=r[9],_=r[10],x=r[11],b=r[12],P=r[13],R=r[14],D=r[15];if(s[0].setComponents(u-a,d-f,x-y,D-b).normalize(),s[1].setComponents(u+a,d+f,x+y,D+b).normalize(),s[2].setComponents(u+l,d+p,x+T,D+P).normalize(),s[3].setComponents(u-l,d-p,x-T,D-P).normalize(),n)s[4].setComponents(h,g,_,R).normalize(),s[5].setComponents(u-h,d-g,x-_,D-R).normalize();else if(s[4].setComponents(u-h,d-g,x-_,D-R).normalize(),e===yi)s[5].setComponents(u+h,d+g,x+_,D+R).normalize();else if(e===jr)s[5].setComponents(h,g,_,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),pr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),pr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(pr)}intersectsSprite(t){pr.center.set(0,0,0);let e=Sg.distanceTo(t.center);return pr.radius=.7071067811865476+e,pr.applyMatrix4(t.matrixWorld),this.intersectsSphere(pr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(gl.x=s.normal.x>0?t.max.x:t.min.x,gl.y=s.normal.y>0?t.max.y:t.min.y,gl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(gl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},of=new Be,Fl=class i{constructor(){this.coordinateSystem=yi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];of.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ys),n[s].setFromProjectionMatrix(of,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ys),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ra=class extends ds{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Bl=new G,kl=new G,lf=new Be,Xa=new Xs,xl=new us,$h=new G,cf=new G,ao=class extends Mn{constructor(t=new An,e=new ra){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Bl.fromBufferAttribute(e,s-1),kl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Bl.distanceTo(kl);t.setAttribute("lineDistance",new qe(n,1))}else me("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xl.copy(n.boundingSphere),xl.applyMatrix4(s),xl.radius+=r,t.ray.intersectsSphere(xl)===!1)return;lf.copy(s).invert(),Xa.copy(t.ray).applyMatrix4(lf);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=l*l,u=this.isLineSegments?2:1,f=n.index,g=n.attributes.position;if(f!==null){let d=Math.max(0,a.start),y=Math.min(f.count,a.start+a.count);for(let T=d,_=y-1;T<_;T+=u){let x=f.getX(T),b=f.getX(T+1),P=_l(this,t,Xa,h,x,b,T);P&&e.push(P)}if(this.isLineLoop){let T=f.getX(y-1),_=f.getX(d),x=_l(this,t,Xa,h,T,_,y-1);x&&e.push(x)}}else{let d=Math.max(0,a.start),y=Math.min(g.count,a.start+a.count);for(let T=d,_=y-1;T<_;T+=u){let x=_l(this,t,Xa,h,T,T+1,T);x&&e.push(x)}if(this.isLineLoop){let T=_l(this,t,Xa,h,y-1,d,y-1);T&&e.push(T)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function _l(i,t,e,n,s,r,a){let l=i.geometry.attributes.position;if(Bl.fromBufferAttribute(l,s),kl.fromBufferAttribute(l,r),e.distanceSqToSegment(Bl,kl,$h,cf)>n)return;$h.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo($h);if(!(u<t.near||u>t.far))return{distance:u,point:cf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var oo=class extends qn{constructor(t=[],e=yr,n,s,r,a,l,h,u,f){super(t,e,n,s,r,a,l,h,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ci=class extends qn{constructor(t,e,n,s,r,a,l,h,u){super(t,e,n,s,r,a,l,h,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fs=class extends qn{constructor(t,e,n=Ui,s,r,a,l=xn,h=xn,u,f=cs,p=1){if(f!==cs&&f!==xs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:t,height:e,depth:p};super(g,s,r,a,l,h,f,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ea(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},lo=class extends fs{constructor(t,e=Ui,n=yr,s,r,a=xn,l=xn,h,u=cs){let f={width:t,height:t,depth:1},p=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,l,h,u),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},co=class extends qn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Di=class i extends An{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let h=[],u=[],f=[],p=[],g=0,d=0;y("z","y","x",-1,-1,n,e,t,a,r,0),y("z","y","x",1,-1,n,e,-t,a,r,1),y("x","z","y",1,1,t,n,e,s,a,2),y("x","z","y",1,-1,t,n,-e,s,a,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new qe(u,3)),this.setAttribute("normal",new qe(f,3)),this.setAttribute("uv",new qe(p,2));function y(T,_,x,b,P,R,D,N,v,C,j){let W=R/v,J=D/C,nt=R/2,st=D/2,V=N/2,ht=v+1,ft=C+1,lt=0,Tt=0,dt=new G;for(let bt=0;bt<ft;bt++){let wt=bt*J-st;for(let se=0;se<ht;se++){let be=se*W-nt;dt[T]=be*b,dt[_]=wt*P,dt[x]=V,u.push(dt.x,dt.y,dt.z),dt[T]=0,dt[_]=0,dt[x]=N>0?1:-1,f.push(dt.x,dt.y,dt.z),p.push(se/v),p.push(1-bt/C),lt+=1}}for(let bt=0;bt<C;bt++)for(let wt=0;wt<v;wt++){let se=g+wt+ht*bt,be=g+wt+ht*(bt+1),_t=g+(wt+1)+ht*(bt+1),Zt=g+(wt+1)+ht*bt;h.push(se,be,Zt),h.push(be,_t,Zt),Tt+=6}l.addGroup(d,Tt,j),d+=Tt,g+=lt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var vi=class i extends An{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,l=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:h};let u=this;s=Math.floor(s),r=Math.floor(r);let f=[],p=[],g=[],d=[],y=0,T=[],_=n/2,x=0;b(),a===!1&&(t>0&&P(!0),e>0&&P(!1)),this.setIndex(f),this.setAttribute("position",new qe(p,3)),this.setAttribute("normal",new qe(g,3)),this.setAttribute("uv",new qe(d,2));function b(){let R=new G,D=new G,N=0,v=(e-t)/n;for(let C=0;C<=r;C++){let j=[],W=C/r,J=W*(e-t)+t;for(let nt=0;nt<=s;nt++){let st=nt/s,V=st*h+l,ht=Math.sin(V),ft=Math.cos(V);D.x=J*ht,D.y=-W*n+_,D.z=J*ft,p.push(D.x,D.y,D.z),R.set(ht,v,ft).normalize(),g.push(R.x,R.y,R.z),d.push(st,1-W),j.push(y++)}T.push(j)}for(let C=0;C<s;C++)for(let j=0;j<r;j++){let W=T[j][C],J=T[j+1][C],nt=T[j+1][C+1],st=T[j][C+1];(t>0||j!==0)&&(f.push(W,J,st),N+=3),(e>0||j!==r-1)&&(f.push(J,nt,st),N+=3)}u.addGroup(x,N,0),x+=N}function P(R){let D=y,N=new te,v=new G,C=0,j=R===!0?t:e,W=R===!0?1:-1;for(let nt=1;nt<=s;nt++)p.push(0,_*W,0),g.push(0,W,0),d.push(.5,.5),y++;let J=y;for(let nt=0;nt<=s;nt++){let V=nt/s*h+l,ht=Math.cos(V),ft=Math.sin(V);v.x=j*ft,v.y=_*W,v.z=j*ht,p.push(v.x,v.y,v.z),g.push(0,W,0),N.x=ht*.5+.5,N.y=ft*.5*W+.5,d.push(N.x,N.y),y++}for(let nt=0;nt<s;nt++){let st=D+nt,V=J+nt;R===!0?f.push(V,V+1,st):f.push(V+1,V,st),C+=3}u.addGroup(x,C,R===!0?1:2),x+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},aa=class i extends vi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,t,e,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Mi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){me("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let l=0,h=r-1,u;for(;l<=h;)if(s=Math.floor(l+(h-l)/2),u=n[s]-a,u<0)l=s+1;else if(u>0)h=s-1;else{h=s;break}if(s=h,n[s]===a)return s/(r-1);let f=n[s],g=n[s+1]-f,d=(a-f)/g;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),h=e||(a.isVector2?new te:new G);return h.copy(l).sub(a).normalize(),h}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new G,s=[],r=[],a=[],l=new G,h=new Be;for(let d=0;d<=t;d++){let y=d/t;s[d]=this.getTangentAt(y,new G)}r[0]=new G,a[0]=new G;let u=Number.MAX_VALUE,f=Math.abs(s[0].x),p=Math.abs(s[0].y),g=Math.abs(s[0].z);f<=u&&(u=f,n.set(1,0,0)),p<=u&&(u=p,n.set(0,1,0)),g<=u&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),l.crossVectors(s[d-1],s[d]),l.length()>Number.EPSILON){l.normalize();let y=Math.acos(Pe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(h.makeRotationAxis(l,y))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Pe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(d=-d);for(let y=1;y<=t;y++)r[y].applyMatrix4(h.makeRotationAxis(s[y],d*y)),a[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ho=class extends Mi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=h}getPoint(t,e=new te){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,h=this.aX+this.xRadius*Math.cos(l),u=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let f=Math.cos(this.aRotation),p=Math.sin(this.aRotation),g=h-this.aX,d=u-this.aY;h=g*f-d*p+this.aX,u=g*p+d*f+this.aY}return n.set(h,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},zl=class extends ho{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ku(){let i=0,t=0,e=0,n=0;function s(r,a,l,h){i=r,t=l,e=-3*r+3*a-2*l-h,n=2*r-2*a+l+h}return{initCatmullRom:function(r,a,l,h,u){s(a,l,u*(l-r),u*(h-a))},initNonuniformCatmullRom:function(r,a,l,h,u,f,p){let g=(a-r)/u-(l-r)/(u+f)+(l-a)/f,d=(l-a)/f-(h-a)/(f+p)+(h-l)/p;g*=f,d*=f,s(a,l,g,d)},calc:function(r){let a=r*r,l=a*r;return i+t*r+e*a+n*l}}}var hf=new G,uf=new G,jh=new ku,Qh=new ku,tu=new ku,hi=class extends Mi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new G){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,l=Math.floor(a),h=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:h===0&&l===r-1&&(l=r-2,h=1);let u,f;this.closed||l>0?u=s[(l-1)%r]:(uf.subVectors(s[0],s[1]).add(s[0]),u=uf);let p=s[l%r],g=s[(l+1)%r];if(this.closed||l+2<r?f=s[(l+2)%r]:(hf.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=hf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,y=Math.pow(u.distanceToSquared(p),d),T=Math.pow(p.distanceToSquared(g),d),_=Math.pow(g.distanceToSquared(f),d);T<1e-4&&(T=1),y<1e-4&&(y=T),_<1e-4&&(_=T),jh.initNonuniformCatmullRom(u.x,p.x,g.x,f.x,y,T,_),Qh.initNonuniformCatmullRom(u.y,p.y,g.y,f.y,y,T,_),tu.initNonuniformCatmullRom(u.z,p.z,g.z,f.z,y,T,_)}else this.curveType==="catmullrom"&&(jh.initCatmullRom(u.x,p.x,g.x,f.x,this.tension),Qh.initCatmullRom(u.y,p.y,g.y,f.y,this.tension),tu.initCatmullRom(u.z,p.z,g.z,f.z,this.tension));return n.set(jh.calc(h),Qh.calc(h),tu.calc(h)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new G().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function df(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,l=i*i,h=i*l;return(2*e-2*n+r+a)*h+(-3*e+3*n-2*r-a)*l+r*i+e}function Eg(i,t){let e=1-i;return e*e*t}function wg(i,t){return 2*(1-i)*i*t}function Tg(i,t){return i*i*t}function Ja(i,t,e,n){return Eg(i,t)+wg(i,e)+Tg(i,n)}function Ag(i,t){let e=1-i;return e*e*e*t}function Rg(i,t){let e=1-i;return 3*e*e*i*t}function Cg(i,t){return 3*(1-i)*i*i*t}function Pg(i,t){return i*i*i*t}function Ka(i,t,e,n,s){return Ag(i,t)+Rg(i,e)+Cg(i,n)+Pg(i,s)}var Hl=class extends Mi{constructor(t=new te,e=new te,n=new te,s=new te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new te){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Ka(t,s.x,r.x,a.x,l.x),Ka(t,s.y,r.y,a.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Gl=class extends Mi{constructor(t=new G,e=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Ka(t,s.x,r.x,a.x,l.x),Ka(t,s.y,r.y,a.y,l.y),Ka(t,s.z,r.z,a.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vl=class extends Mi{constructor(t=new te,e=new te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new te){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new te){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wl=class extends Mi{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xl=class extends Mi{constructor(t=new te,e=new te,n=new te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new te){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ja(t,s.x,r.x,a.x),Ja(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uo=class extends Mi{constructor(t=new G,e=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ja(t,s.x,r.x,a.x),Ja(t,s.y,r.y,a.y),Ja(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ql=class extends Mi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new te){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),l=r-a,h=s[a===0?a:a-1],u=s[a],f=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(df(l,h.x,u.x,f.x,p.x),df(l,h.y,u.y,f.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new te().fromArray(s))}return this}},Ig=Object.freeze({__proto__:null,ArcCurve:zl,CatmullRomCurve3:hi,CubicBezierCurve:Hl,CubicBezierCurve3:Gl,EllipseCurve:ho,LineCurve:Vl,LineCurve3:Wl,QuadraticBezierCurve:Xl,QuadraticBezierCurve3:uo,SplineCurve:ql});var ps=class i extends An{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),h=Math.floor(s),u=l+1,f=h+1,p=t/l,g=e/h,d=[],y=[],T=[],_=[];for(let x=0;x<f;x++){let b=x*g-a;for(let P=0;P<u;P++){let R=P*p-r;y.push(R,-b,0),T.push(0,0,1),_.push(P/l),_.push(1-x/h)}}for(let x=0;x<h;x++)for(let b=0;b<l;b++){let P=b+u*x,R=b+u*(x+1),D=b+1+u*(x+1),N=b+1+u*x;d.push(P,R,N),d.push(R,D,N)}this.setIndex(d),this.setAttribute("position",new qe(y,3)),this.setAttribute("normal",new qe(T,3)),this.setAttribute("uv",new qe(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ms=class i extends An{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let h=Math.min(a+l,Math.PI),u=0,f=[],p=new G,g=new G,d=[],y=[],T=[],_=[];for(let x=0;x<=n;x++){let b=[],P=x/n,R=a+P*l,D=t*Math.cos(R),N=Math.sqrt(t*t-D*D),v=0;x===0&&a===0?v=.5/e:x===n&&h===Math.PI&&(v=-.5/e);for(let C=0;C<=e;C++){let j=C/e,W=s+j*r;p.x=-N*Math.cos(W),p.y=D,p.z=N*Math.sin(W),y.push(p.x,p.y,p.z),g.copy(p).normalize(),T.push(g.x,g.y,g.z),_.push(j+v,1-P),b.push(u++)}f.push(b)}for(let x=0;x<n;x++)for(let b=0;b<e;b++){let P=f[x][b+1],R=f[x][b],D=f[x+1][b],N=f[x+1][b+1];(x!==0||a>0)&&d.push(P,R,N),(x!==n-1||h<Math.PI)&&d.push(R,D,N)}this.setIndex(d),this.setAttribute("position",new qe(y,3)),this.setAttribute("normal",new qe(T,3)),this.setAttribute("uv",new qe(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var mr=class i extends An{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let h=[],u=[],f=[],p=[],g=new G,d=new G,y=new G;for(let T=0;T<=n;T++){let _=a+T/n*l;for(let x=0;x<=s;x++){let b=x/s*r;d.x=(t+e*Math.cos(_))*Math.cos(b),d.y=(t+e*Math.cos(_))*Math.sin(b),d.z=e*Math.sin(_),u.push(d.x,d.y,d.z),g.x=t*Math.cos(b),g.y=t*Math.sin(b),y.subVectors(d,g).normalize(),f.push(y.x,y.y,y.z),p.push(x/s),p.push(T/n)}}for(let T=1;T<=n;T++)for(let _=1;_<=s;_++){let x=(s+1)*T+_-1,b=(s+1)*(T-1)+_-1,P=(s+1)*(T-1)+_,R=(s+1)*T+_;h.push(x,b,R),h.push(b,P,R)}this.setIndex(h),this.setAttribute("position",new qe(u,3)),this.setAttribute("normal",new qe(f,3)),this.setAttribute("uv",new qe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Yi=class i extends An{constructor(t=new uo(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new G,h=new G,u=new te,f=new G,p=[],g=[],d=[],y=[];T(),this.setIndex(y),this.setAttribute("position",new qe(p,3)),this.setAttribute("normal",new qe(g,3)),this.setAttribute("uv",new qe(d,2));function T(){for(let P=0;P<e;P++)_(P);_(r===!1?e:0),b(),x()}function _(P){f=t.getPointAt(P/e,f);let R=a.normals[P],D=a.binormals[P];for(let N=0;N<=s;N++){let v=N/s*Math.PI*2,C=Math.sin(v),j=-Math.cos(v);h.x=j*R.x+C*D.x,h.y=j*R.y+C*D.y,h.z=j*R.z+C*D.z,h.normalize(),g.push(h.x,h.y,h.z),l.x=f.x+n*h.x,l.y=f.y+n*h.y,l.z=f.z+n*h.z,p.push(l.x,l.y,l.z)}}function x(){for(let P=1;P<=e;P++)for(let R=1;R<=s;R++){let D=(s+1)*(P-1)+(R-1),N=(s+1)*P+(R-1),v=(s+1)*P+R,C=(s+1)*(P-1)+R;y.push(D,N,C),y.push(N,v,C)}}function b(){for(let P=0;P<=e;P++)for(let R=0;R<=s;R++)u.x=P/e,u.y=R/s,d.push(u.x,u.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ig[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Mr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ff(s))s.isRenderTargetTexture?(me("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ff(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Hn(i){let t={};for(let e=0;e<i.length;e++){let n=Mr(i[e]);for(let s in n)t[s]=n[s]}return t}function ff(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Lg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function zu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:De.workingColorSpace}var op={clone:Mr,merge:Hn},Ng=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bi=class extends ds{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ng,this.fragmentShader=Dg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Mr(t.uniforms),this.uniformsGroups=Lg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ee().setHex(s.value);break;case"v2":this.uniforms[n].value=new te().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new an().fromArray(s.value);break;case"m3":this.uniforms[n].value=new we().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Be().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Yl=class extends bi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ve=class extends ds{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kc,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Zl=class extends ds{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Jl=class extends ds{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Yr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function yl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Zs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break e}a=e.length;break n}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Kl=class extends Zs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:iu,endingEnd:iu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],h=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case su:r=t,l=2*e-n;break;case ru:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(h===void 0)switch(this.getSettings_().endingEnd){case su:a=t,h=2*n-e;break;case ru:a=1,h=n+s[1]-s[0];break;default:a=t-1,h=e}let u=(n-e)*.5,f=this.valueSize;this._weightPrev=u/(e-l),this._weightNext=u/(h-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=t*l,u=h-l,f=this._offsetPrev,p=this._offsetNext,g=this._weightPrev,d=this._weightNext,y=(n-e)/(s-e),T=y*y,_=T*y,x=-g*_+2*g*T-g*y,b=(1+g)*_+(-1.5-2*g)*T+(-.5+g)*y+1,P=(-1-d)*_+(1.5+d)*T+.5*y,R=d*_-d*T;for(let D=0;D!==l;++D)r[D]=x*a[f+D]+b*a[u+D]+P*a[h+D]+R*a[p+D];return r}},$l=class extends Zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=t*l,u=h-l,f=(n-e)/(s-e),p=1-f;for(let g=0;g!==l;++g)r[g]=a[u+g]*p+a[h+g]*f;return r}},jl=class extends Zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ql=class extends Zs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=t*l,u=h-l,f=this.inTangents,p=this.outTangents;if(!f||!p){let y=(n-e)/(s-e),T=1-y;for(let _=0;_!==l;++_)r[_]=a[u+_]*T+a[h+_]*y;return r}let g=l*2,d=t-1;for(let y=0;y!==l;++y){let T=a[u+y],_=a[h+y],x=d*g+y*2,b=p[x],P=p[x+1],R=t*g+y*2,D=f[R],N=f[R+1],v=Og(n,e,b,D,s);r[y]=lp(v,T,P,N,_)}return r}};function lp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Ug(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Og(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=lp(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let h=Ug(r,t,e,n,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-l/h))}return r}var ui=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Yr(e,this.TimeBufferType),this.values=Yr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Yr(t.times,Array),values:Yr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),yl(t.settings)&&(n.settings={inTangents:Yr(t.settings.inTangents,Array),outTangents:Yr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ql(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case $a:e=this.InterpolantFactoryMethodDiscrete;break;case Nl:e=this.InterpolantFactoryMethodLinear;break;case bl:e=this.InterpolantFactoryMethodSmooth;break;case nu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return me("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $a;case this.InterpolantFactoryMethodLinear:return Nl;case this.InterpolantFactoryMethodSmooth:return bl;case this.InterpolantFactoryMethodBezier:return nu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;yl(this.settings)&&(pf(this.settings.inTangents,t),pf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;yl(this.settings)&&(mf(this.settings.inTangents,t),mf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Me("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Me("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let h=n[l];if(typeof h=="number"&&isNaN(h)){Me("KeyframeTrack: Time is not a valid number.",this,l,h),t=!1;break}if(a!==null&&a>h){Me("KeyframeTrack: Out of order keys.",this,l,h,a),t=!1;break}a=h}if(s!==void 0&&Vm(s))for(let l=0,h=s.length;l!==h;++l){let u=s[l];if(isNaN(u)){Me("KeyframeTrack: Value is not a valid number.",this,l,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===bl,r=t.length-1,a=1;for(let l=1;l<r;++l){let h=!1,u=t[l],f=t[l+1];if(u!==f&&(l!==1||u!==t[0]))if(s)h=!0;else{let p=l*n,g=p-n,d=p+n;for(let y=0;y!==n;++y){let T=e[p+y];if(T!==e[g+y]||T!==e[d+y]){h=!0;break}}}if(h){if(l!==a){t[a]=t[l];let p=l*n,g=a*n;for(let d=0;d!==n;++d)e[g+d]=e[p+d]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,h=a*n,u=0;u!==n;++u)e[h+u]=e[l+u];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,yl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function mf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ui.prototype.ValueTypeName="";ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=Nl;var Js=class extends ui{constructor(t,e,n){super(t,e,n)}};Js.prototype.ValueTypeName="bool";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=$a;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;var tc=class extends ui{constructor(t,e,n,s){super(t,e,n,s)}};tc.prototype.ValueTypeName="color";var ec=class extends ui{constructor(t,e,n,s){super(t,e,n,s)}};ec.prototype.ValueTypeName="number";var nc=class extends Zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=(n-e)/(s-e),u=t*l;for(let f=u+l;u!==f;u+=4)oi.slerpFlat(r,0,a,u-l,a,u,h);return r}},fo=class extends ui{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new nc(this.times,this.values,this.getValueSize(),t)}};fo.prototype.ValueTypeName="quaternion";fo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ks=class extends ui{constructor(t,e,n){super(t,e,n)}};Ks.prototype.ValueTypeName="string";Ks.prototype.ValueBufferType=Array;Ks.prototype.DefaultInterpolation=$a;Ks.prototype.InterpolantFactoryMethodLinear=void 0;Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var ic=class extends ui{constructor(t,e,n,s){super(t,e,n,s)}};ic.prototype.ValueTypeName="vector";var sc=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,h,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){l++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,l),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),h?h(f):f},this.setURLModifier=function(f){return h=f,this},this.addHandler=function(f,p){return u.push(f,p),this},this.removeHandler=function(f){let p=u.indexOf(f);return p!==-1&&u.splice(p,2),this},this.getHandler=function(f){for(let p=0,g=u.length;p<g;p+=2){let d=u[p],y=u[p+1];if(d.global&&(d.lastIndex=0),d.test(f))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cp=new sc,rc=class{constructor(t){this.manager=t!==void 0?t:cp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};rc.DEFAULT_MATERIAL_NAME="__DEFAULT";var po=class extends Mn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},oa=class extends po{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},eu=new Be,gf=new G,xf=new G,ac=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ys,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new an(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;gf.setFromMatrixPosition(t.matrixWorld),e.position.copy(gf),xf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){eu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(eu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,h=s?s.x/r.x:0,u=s?s.y/r.y:0;t.coordinateSystem===jr||t.reversedDepth?e.set(.5*a,0,0,.5*a+h,0,.5*l,0,.5*l+u,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+h,0,.5*l,0,.5*l+u,0,0,.5,.5,0,0,0,1),e.multiply(eu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},vl=new G,Ml=new oi,Wi=new G,mo=class extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(vl,Ml,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vl,Ml,Wi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(vl,Ml,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vl,Ml,Wi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Vs=new G,_f=new te,yf=new te,Wn=class extends mo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ta*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ya*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ta*2*Math.atan(Math.tan(Ya*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vs.x,Vs.y).multiplyScalar(-t/Vs.z),Vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vs.x,Vs.y).multiplyScalar(-t/Vs.z)}getViewSize(t,e){return this.getViewBounds(t,_f,yf),e.subVectors(yf,_f)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ya*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/h,e-=a.offsetY*n/u,s*=a.width/h,n*=a.height/u}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var go=class extends mo{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,l-=f*this.view.offsetY,h=l-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},au=class extends ac{constructor(){super(new go(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},la=class extends po{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.target=new Mn,this.shadow=new au}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Zr=-90,Jr=1,ca=class extends Mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wn(Zr,Jr,t,e);s.layers=this.layers,this.add(s);let r=new Wn(Zr,Jr,t,e);r.layers=this.layers,this.add(r);let a=new Wn(Zr,Jr,t,e);a.layers=this.layers,this.add(a);let l=new Wn(Zr,Jr,t,e);l.layers=this.layers,this.add(l);let h=new Wn(Zr,Jr,t,e);h.layers=this.layers,this.add(h);let u=new Wn(Zr,Jr,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,h]=e;for(let u of e)this.remove(u);if(t===yi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,h,u,f]=this.children,p=t.getRenderTarget(),g=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(n,4,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),n.texture.mipmapsAutoUpdate=T,t.setRenderTarget(n,5,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(p,g,d),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},oc=class extends Wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Hu="\\[\\]\\.:\\/",Fg=new RegExp("["+Hu+"]","g"),Gu="[^"+Hu+"]",Bg="[^"+Hu.replace("\\.","")+"]",kg=/((?:WC+[\/:])*)/.source.replace("WC",Gu),zg=/(WCOD+)?/.source.replace("WCOD",Bg),Hg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gu),Gg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gu),Vg=new RegExp("^"+kg+zg+Hg+Gg+"$"),Wg=["material","materials","bones","map"],ou=class{constructor(t,e,n){let s=n||tn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},tn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Fg,"")}static parseTrackName(t){let e=Vg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Wg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let h=n(l.children);if(h)return h}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){me("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){Me("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Me("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Me("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===u){u=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Me("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Me("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Me("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){Me("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[s];if(a===void 0){let u=e.nodeName;Me("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tn.Composite=ou;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qv=new Float32Array(1);var vf=new Be,xo=class{constructor(t,e,n=0,s=1/0){this.ray=new Xs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new na,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Me("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return vf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vf),this}intersectObject(t,e=!0,n=[]){return lu(t,this,n,e),n.sort(Mf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)lu(t[s],this,n,e);return n.sort(Mf),n}};function Mf(i,t){return i.distance-t.distance}function lu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)lu(r[a],t,e,!0)}}var ha=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Pe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Pe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var cu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var _o=class extends Ni{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Vu(i,t,e,n){let s=Xg(n);switch(e){case Ru:return i*t;case gc:return i*t/s.components*s.byteLength;case xc:return i*t/s.components*s.byteLength;case tr:return i*t*2/s.components*s.byteLength;case _c:return i*t*2/s.components*s.byteLength;case Cu:return i*t*3/s.components*s.byteLength;case Fi:return i*t*4/s.components*s.byteLength;case yc:return i*t*4/s.components*s.byteLength;case Mo:case bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case So:case Eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mc:case Sc:return Math.max(i,16)*Math.max(t,8)/4;case vc:case bc:return Math.max(i,8)*Math.max(t,8)/2;case Ec:case wc:case Ac:case Rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tc:case wo:case Cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Lc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case kc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case zc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Gc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Vc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Wc:case Xc:case qc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Yc:case Zc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case To:case Jc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xg(i){switch(i){case jn:case Eu:return{byteLength:1,components:1};case pa:case wu:case Oi:return{byteLength:2,components:1};case pc:case mc:return{byteLength:2,components:4};case Ui:case fc:case Si:return{byteLength:4,components:1};case Tu:case Au:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:lc}}));typeof window<"u"&&(window.__THREE__?me("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=lc);function Ip(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function qg(i){let t=new WeakMap;function e(l,h){let u=l.array,f=l.usage,p=u.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,u,f),l.onUploadCallback();let d;if(u instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)d=i.HALF_FLOAT;else if(u instanceof Uint16Array)l.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=i.SHORT;else if(u instanceof Uint32Array)d=i.UNSIGNED_INT;else if(u instanceof Int32Array)d=i.INT;else if(u instanceof Int8Array)d=i.BYTE;else if(u instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,h,u){let f=h.array,p=h.updateRanges;if(i.bindBuffer(u,l),p.length===0)i.bufferSubData(u,0,f);else{p.sort((d,y)=>d.start-y.start);let g=0;for(let d=1;d<p.length;d++){let y=p[g],T=p[d];T.start<=y.start+y.count+1?y.count=Math.max(y.count,T.start+T.count-y.start):(++g,p[g]=T)}p.length=g+1;for(let d=0,y=p.length;d<y;d++){let T=p[d];i.bufferSubData(u,T.start*f.BYTES_PER_ELEMENT,f,T.start,T.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(i.deleteBuffer(h.buffer),t.delete(l))}function a(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,h),u.version=l.version}}return{get:s,remove:r,update:a}}var Yg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zg=`#ifdef USE_ALPHAHASH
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
#endif`,Jg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$g=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qg=`#ifdef USE_AOMAP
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
#endif`,t0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,e0=`#ifdef USE_BATCHING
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
#endif`,n0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,i0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,s0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,r0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,a0=`#ifdef USE_IRIDESCENCE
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
#endif`,o0=`#ifdef USE_BUMPMAP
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
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,d0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,f0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,p0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,m0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,g0=`#define PI 3.141592653589793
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
} // validated`,x0=`vec3 transformedNormal = objectNormal;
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
#endif`,_0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,v0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,M0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,b0="gl_FragColor = linearToOutputTexel( gl_FragColor );",S0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,E0=`#ifdef USE_ENVMAP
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
#endif`,w0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,T0=`#ifdef USE_ENVMAP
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
#endif`,A0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,R0=`#ifdef USE_ENVMAP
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
#endif`,C0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,P0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,I0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,L0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,N0=`#ifdef USE_GRADIENTMAP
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
}`,D0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,U0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,O0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,F0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,B0=`#ifdef USE_ENVMAP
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
#endif`,k0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,H0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,G0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,V0=`PhysicalMaterial material;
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
#endif`,W0=`uniform sampler2D dfgLUT;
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
}`,X0=`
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
#endif`,q0=`#if defined( RE_IndirectDiffuse )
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
#endif`,Y0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Z0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,J0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Q0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ex=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nx=`#if defined( USE_POINTS_UV )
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
#endif`,ix=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ax=`#if defined( USE_MORPHCOLORS )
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
#endif`,ox=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lx=`#ifdef USE_MORPHTARGETS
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
#endif`,cx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ux=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,px=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mx=`#ifdef USE_NORMALMAP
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
#endif`,gx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_x=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ex=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ax=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Px=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ix=`float getShadowMask() {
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
}`,Lx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nx=`#ifdef USE_SKINNING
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
#endif`,Dx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ux=`#ifdef USE_SKINNING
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
#endif`,Ox=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zx=`#ifdef USE_TRANSMISSION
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
#endif`,Hx=`#ifdef USE_TRANSMISSION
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
#endif`,Gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yx=`uniform sampler2D t2D;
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
}`,Zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jx=`uniform float backgroundBlurriness;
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
}`,Kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$x=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jx=`#include <common>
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
}`,Qx=`#if DEPTH_PACKING == 3200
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
}`,t_=`#define DISTANCE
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
}`,e_=`#define DISTANCE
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
}`,n_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,i_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s_=`uniform float scale;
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
}`,r_=`uniform vec3 diffuse;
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
}`,a_=`#include <common>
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
}`,o_=`uniform vec3 diffuse;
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
}`,l_=`#define LAMBERT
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
}`,c_=`#define LAMBERT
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
}`,h_=`#define MATCAP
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
}`,u_=`#define MATCAP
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
}`,d_=`#define NORMAL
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
}`,f_=`#define NORMAL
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
}`,p_=`#define PHONG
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
}`,m_=`#define PHONG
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
}`,g_=`#define STANDARD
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
}`,x_=`#define STANDARD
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
}`,__=`#define TOON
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
}`,y_=`#define TOON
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
}`,v_=`uniform float size;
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
}`,M_=`uniform vec3 diffuse;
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
}`,b_=`#include <common>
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
}`,S_=`uniform vec3 color;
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
}`,E_=`uniform float rotation;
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
}`,w_=`uniform vec3 diffuse;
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
}`,Ie={alphahash_fragment:Yg,alphahash_pars_fragment:Zg,alphamap_fragment:Jg,alphamap_pars_fragment:Kg,alphatest_fragment:$g,alphatest_pars_fragment:jg,aomap_fragment:Qg,aomap_pars_fragment:t0,batching_pars_vertex:e0,batching_vertex:n0,begin_vertex:i0,beginnormal_vertex:s0,bsdfs:r0,iridescence_fragment:a0,bumpmap_pars_fragment:o0,clipping_planes_fragment:l0,clipping_planes_pars_fragment:c0,clipping_planes_pars_vertex:h0,clipping_planes_vertex:u0,color_fragment:d0,color_pars_fragment:f0,color_pars_vertex:p0,color_vertex:m0,common:g0,defaultnormal_vertex:x0,displacementmap_pars_vertex:_0,displacementmap_vertex:y0,emissivemap_fragment:v0,emissivemap_pars_fragment:M0,colorspace_fragment:b0,colorspace_pars_fragment:S0,envmap_fragment:E0,envmap_common_pars_fragment:w0,envmap_pars_fragment:T0,envmap_pars_vertex:A0,envmap_physical_pars_fragment:B0,envmap_vertex:R0,fog_vertex:C0,fog_pars_vertex:P0,fog_fragment:I0,fog_pars_fragment:L0,gradientmap_pars_fragment:N0,lightmap_pars_fragment:D0,lights_lambert_fragment:U0,lights_lambert_pars_fragment:O0,lights_pars_begin:F0,lights_toon_fragment:k0,lights_toon_pars_fragment:z0,lights_phong_fragment:H0,lights_phong_pars_fragment:G0,lights_physical_fragment:V0,lights_physical_pars_fragment:W0,lights_fragment_begin:X0,lights_fragment_maps:q0,lights_fragment_end:Y0,lightprobes_pars_fragment:Z0,logdepthbuf_fragment:J0,logdepthbuf_pars_fragment:K0,logdepthbuf_pars_vertex:$0,logdepthbuf_vertex:j0,map_fragment:Q0,map_pars_fragment:tx,map_particle_fragment:ex,map_particle_pars_fragment:nx,metalnessmap_fragment:ix,metalnessmap_pars_fragment:sx,morphinstance_vertex:rx,morphcolor_vertex:ax,morphnormal_vertex:ox,morphtarget_pars_vertex:lx,morphtarget_vertex:cx,normal_fragment_begin:hx,normal_fragment_maps:ux,normal_pars_fragment:dx,normal_pars_vertex:fx,normal_vertex:px,normalmap_pars_fragment:mx,clearcoat_normal_fragment_begin:gx,clearcoat_normal_fragment_maps:xx,clearcoat_pars_fragment:_x,iridescence_pars_fragment:yx,opaque_fragment:vx,packing:Mx,premultiplied_alpha_fragment:bx,project_vertex:Sx,dithering_fragment:Ex,dithering_pars_fragment:wx,roughnessmap_fragment:Tx,roughnessmap_pars_fragment:Ax,shadowmap_pars_fragment:Rx,shadowmap_pars_vertex:Cx,shadowmap_vertex:Px,shadowmask_pars_fragment:Ix,skinbase_vertex:Lx,skinning_pars_vertex:Nx,skinning_vertex:Dx,skinnormal_vertex:Ux,specularmap_fragment:Ox,specularmap_pars_fragment:Fx,tonemapping_fragment:Bx,tonemapping_pars_fragment:kx,transmission_fragment:zx,transmission_pars_fragment:Hx,uv_pars_fragment:Gx,uv_pars_vertex:Vx,uv_vertex:Wx,worldpos_vertex:Xx,background_vert:qx,background_frag:Yx,backgroundCube_vert:Zx,backgroundCube_frag:Jx,cube_vert:Kx,cube_frag:$x,depth_vert:jx,depth_frag:Qx,distance_vert:t_,distance_frag:e_,equirect_vert:n_,equirect_frag:i_,linedashed_vert:s_,linedashed_frag:r_,meshbasic_vert:a_,meshbasic_frag:o_,meshlambert_vert:l_,meshlambert_frag:c_,meshmatcap_vert:h_,meshmatcap_frag:u_,meshnormal_vert:d_,meshnormal_frag:f_,meshphong_vert:p_,meshphong_frag:m_,meshphysical_vert:g_,meshphysical_frag:x_,meshtoon_vert:__,meshtoon_frag:y_,points_vert:v_,points_frag:M_,shadow_vert:b_,shadow_frag:S_,sprite_vert:E_,sprite_frag:w_},Kt={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new we}},envmap:{envMap:{value:null},envMapRotation:{value:new we},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new we}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new we}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new we},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new we},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new we},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new we}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new we}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new we}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0},uvTransform:{value:new we}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}}},Ki={basic:{uniforms:Hn([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:Hn([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new Ee(0)},envMapIntensity:{value:1}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:Hn([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:Hn([Kt.common,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.roughnessmap,Kt.metalnessmap,Kt.fog,Kt.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:Hn([Kt.common,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.gradientmap,Kt.fog,Kt.lights,{emissive:{value:new Ee(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:Hn([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:Hn([Kt.points,Kt.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:Hn([Kt.common,Kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:Hn([Kt.common,Kt.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:Hn([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:Hn([Kt.sprite,Kt.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new we},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new we}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distance:{uniforms:Hn([Kt.common,Kt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distance_vert,fragmentShader:Ie.distance_frag},shadow:{uniforms:Hn([Kt.lights,Kt.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};Ki.physical={uniforms:Hn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new we},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new we},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new we},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new we},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new we},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new we},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new we},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new we},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new we},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new we},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new we},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new we},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new we}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};var $c={r:0,b:0,g:0},T_=new Be,Lp=new we;Lp.set(-1,0,0,0,1,0,0,0,1);function A_(i,t,e,n,s,r){let a=new Ee(0),l=s===!0?0:1,h,u,f=null,p=0,g=null;function d(b){let P=b.isScene===!0?b.background:null;if(P&&P.isTexture){let R=b.backgroundBlurriness>0;P=t.get(P,R)}return P}function y(b){let P=!1,R=d(b);R===null?_(a,l):R&&R.isColor&&(_(R,1),P=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?e.buffers.color.setClear(0,0,0,1,r):D==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||P)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function T(b,P){let R=d(P);R&&R.isCubeTexture?(u===void 0&&(u=new le(new Di(1,1,1),new bi({name:"BackgroundCubeMaterial",uniforms:Mr(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(D,N,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=R,u.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(T_.makeRotationFromEuler(P.backgroundRotation)).transpose(),R.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Lp),u.material.toneMapped=De.getTransfer(R.colorSpace)!==Ge,(f!==R||p!==R.version||g!==i.toneMapping)&&(u.material.needsUpdate=!0,f=R,p=R.version,g=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(h===void 0&&(h=new le(new ps(2,2),new bi({name:"BackgroundMaterial",uniforms:Mr(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:Qs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=R,h.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,h.material.toneMapped=De.getTransfer(R.colorSpace)!==Ge,R.matrixAutoUpdate===!0&&R.updateMatrix(),h.material.uniforms.uvTransform.value.copy(R.matrix),(f!==R||p!==R.version||g!==i.toneMapping)&&(h.material.needsUpdate=!0,f=R,p=R.version,g=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null))}function _(b,P){b.getRGB($c,zu(i)),e.buffers.color.setClear($c.r,$c.g,$c.b,P,r)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,P=1){a.set(b),l=P,_(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,_(a,l)},render:y,addToRenderList:T,dispose:x}}function R_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=g(null),r=s,a=!1;function l(J,nt,st,V,ht){let ft=!1,lt=p(J,V,st,nt);r!==lt&&(r=lt,u(r.object)),ft=d(J,V,st,ht),ft&&y(J,V,st,ht),ht!==null&&t.update(ht,i.ELEMENT_ARRAY_BUFFER),(ft||a)&&(a=!1,R(J,nt,st,V),ht!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(ht).buffer))}function h(){return i.createVertexArray()}function u(J){return i.bindVertexArray(J)}function f(J){return i.deleteVertexArray(J)}function p(J,nt,st,V){let ht=V.wireframe===!0,ft=n[nt.id];ft===void 0&&(ft={},n[nt.id]=ft);let lt=J.isInstancedMesh===!0?J.id:0,Tt=ft[lt];Tt===void 0&&(Tt={},ft[lt]=Tt);let dt=Tt[st.id];dt===void 0&&(dt={},Tt[st.id]=dt);let bt=dt[ht];return bt===void 0&&(bt=g(h()),dt[ht]=bt),bt}function g(J){let nt=[],st=[],V=[];for(let ht=0;ht<e;ht++)nt[ht]=0,st[ht]=0,V[ht]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:nt,enabledAttributes:st,attributeDivisors:V,object:J,attributes:{},index:null}}function d(J,nt,st,V){let ht=r.attributes,ft=nt.attributes,lt=0,Tt=st.getAttributes();for(let dt in Tt)if(Tt[dt].location>=0){let wt=ht[dt],se=ft[dt];if(se===void 0&&(dt==="instanceMatrix"&&J.instanceMatrix&&(se=J.instanceMatrix),dt==="instanceColor"&&J.instanceColor&&(se=J.instanceColor)),wt===void 0||wt.attribute!==se||se&&wt.data!==se.data)return!0;lt++}return r.attributesNum!==lt||r.index!==V}function y(J,nt,st,V){let ht={},ft=nt.attributes,lt=0,Tt=st.getAttributes();for(let dt in Tt)if(Tt[dt].location>=0){let wt=ft[dt];wt===void 0&&(dt==="instanceMatrix"&&J.instanceMatrix&&(wt=J.instanceMatrix),dt==="instanceColor"&&J.instanceColor&&(wt=J.instanceColor));let se={};se.attribute=wt,wt&&wt.data&&(se.data=wt.data),ht[dt]=se,lt++}r.attributes=ht,r.attributesNum=lt,r.index=V}function T(){let J=r.newAttributes;for(let nt=0,st=J.length;nt<st;nt++)J[nt]=0}function _(J){x(J,0)}function x(J,nt){let st=r.newAttributes,V=r.enabledAttributes,ht=r.attributeDivisors;st[J]=1,V[J]===0&&(i.enableVertexAttribArray(J),V[J]=1),ht[J]!==nt&&(i.vertexAttribDivisor(J,nt),ht[J]=nt)}function b(){let J=r.newAttributes,nt=r.enabledAttributes;for(let st=0,V=nt.length;st<V;st++)nt[st]!==J[st]&&(i.disableVertexAttribArray(st),nt[st]=0)}function P(J,nt,st,V,ht,ft,lt){lt===!0?i.vertexAttribIPointer(J,nt,st,ht,ft):i.vertexAttribPointer(J,nt,st,V,ht,ft)}function R(J,nt,st,V){T();let ht=V.attributes,ft=st.getAttributes(),lt=nt.defaultAttributeValues;for(let Tt in ft){let dt=ft[Tt];if(dt.location>=0){let bt=ht[Tt];if(bt===void 0&&(Tt==="instanceMatrix"&&J.instanceMatrix&&(bt=J.instanceMatrix),Tt==="instanceColor"&&J.instanceColor&&(bt=J.instanceColor)),bt!==void 0){let wt=bt.normalized,se=bt.itemSize,be=t.get(bt);if(be===void 0)continue;let _t=be.buffer,Zt=be.type,ee=be.bytesPerElement,Wt=Zt===i.INT||Zt===i.UNSIGNED_INT||bt.gpuType===fc;if(bt.isInterleavedBufferAttribute){let Lt=bt.data,ve=Lt.isInterleavedBuffer===!0?Lt.stride:Lt.itemSize,cn=bt.offset;if(Lt.isInstancedInterleavedBuffer||Lt.isInstancedBufferAttribute){for(let jt=0;jt<dt.locationSize;jt++)x(dt.location+jt,Lt.meshPerAttribute);J.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Lt.meshPerAttribute*Lt.count)}else for(let jt=0;jt<dt.locationSize;jt++)_(dt.location+jt);i.bindBuffer(i.ARRAY_BUFFER,_t);for(let jt=0;jt<dt.locationSize;jt++)P(dt.location+jt,se/dt.locationSize,Zt,wt,ve*ee,(cn+se/dt.locationSize*jt)*ee,Wt)}else{if(bt.isInstancedBufferAttribute){for(let Lt=0;Lt<dt.locationSize;Lt++)x(dt.location+Lt,bt.meshPerAttribute);J.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Lt=0;Lt<dt.locationSize;Lt++)_(dt.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,_t);for(let Lt=0;Lt<dt.locationSize;Lt++)P(dt.location+Lt,se/dt.locationSize,Zt,wt,se*ee,se/dt.locationSize*Lt*ee,Wt)}}else if(lt!==void 0){let wt=lt[Tt];if(wt!==void 0)switch(wt.length){case 2:i.vertexAttrib2fv(dt.location,wt);break;case 3:i.vertexAttrib3fv(dt.location,wt);break;case 4:i.vertexAttrib4fv(dt.location,wt);break;default:i.vertexAttrib1fv(dt.location,wt)}}}}b()}function D(){j();for(let J in n){let nt=n[J];for(let st in nt){let V=nt[st];for(let ht in V){let ft=V[ht];for(let lt in ft)f(ft[lt].object),delete ft[lt];delete V[ht]}}delete n[J]}}function N(J){if(n[J.id]===void 0)return;let nt=n[J.id];for(let st in nt){let V=nt[st];for(let ht in V){let ft=V[ht];for(let lt in ft)f(ft[lt].object),delete ft[lt];delete V[ht]}}delete n[J.id]}function v(J){for(let nt in n){let st=n[nt];for(let V in st){let ht=st[V];if(ht[J.id]===void 0)continue;let ft=ht[J.id];for(let lt in ft)f(ft[lt].object),delete ft[lt];delete ht[J.id]}}}function C(J){for(let nt in n){let st=n[nt],V=J.isInstancedMesh===!0?J.id:0,ht=st[V];if(ht!==void 0){for(let ft in ht){let lt=ht[ft];for(let Tt in lt)f(lt[Tt].object),delete lt[Tt];delete ht[ft]}delete st[V],Object.keys(st).length===0&&delete n[nt]}}}function j(){W(),a=!0,r!==s&&(r=s,u(r.object))}function W(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:j,resetDefaultState:W,dispose:D,releaseStatesOfGeometry:N,releaseStatesOfObject:C,releaseStatesOfProgram:v,initAttributes:T,enableAttribute:_,disableUnusedAttributes:b}}function C_(i,t,e){let n;function s(h){n=h}function r(h,u){i.drawArrays(n,h,u),e.update(u,n,1)}function a(h,u,f){f!==0&&(i.drawArraysInstanced(n,h,u,f),e.update(u,n,f))}function l(h,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,u,0,f);let g=0;for(let d=0;d<f;d++)g+=u[d];e.update(g,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function P_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Fi&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(v){let C=v===Oi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==jn&&v!==Si&&!C&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",f=h(u);f!==u&&(me("WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),g=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&me("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&me("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),R=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=i.getParameter(i.MAX_SAMPLES),N=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:g,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:y,maxTextureSize:T,maxCubemapSize:_,maxAttributes:x,maxVertexUniforms:b,maxVaryings:P,maxFragmentUniforms:R,maxSamples:D,samples:N}}function I_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ri,l=new we,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(p,g){let d=p.length!==0||g||n!==0||s;return s=g,n=p.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,g){e=f(p,g,0)},this.setState=function(p,g,d){let y=p.clippingPlanes,T=p.clipIntersection,_=p.clipShadows,x=i.get(p);if(!s||y===null||y.length===0||r&&!_)r?f(null):u();else{let b=r?0:n,P=b*4,R=x.clippingState||null;h.value=R,R=f(y,g,P,d);for(let D=0;D!==P;++D)R[D]=e[D];x.clippingState=R,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=b}};function u(){h.value!==e&&(h.value=e,h.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(p,g,d,y){let T=p!==null?p.length:0,_=null;if(T!==0){if(_=h.value,y!==!0||_===null){let x=d+T*4,b=g.matrixWorldInverse;l.getNormalMatrix(b),(_===null||_.length<x)&&(_=new Float32Array(x));for(let P=0,R=d;P!==T;++P,R+=4)a.copy(p[P]).applyMatrix4(b,l),a.normal.toArray(_,R),_[R+3]=a.constant}h.value=_,h.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,_}}var Co=class extends li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new oo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Di(5,5,5),r=new bi({name:"CubemapFromEquirect",uniforms:Mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:xr});r.uniforms.tEquirect.value=e;let a=new le(s,r),l=e.minFilter;return e.minFilter===gs&&(e.minFilter=Xn),new ca(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},hp=256,L_=3,N_=20,Np=256,Dp=16,D_=3,U_=new G,O_=new Ee,xa=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ca(1,10,null),this._boxMesh=new le(new Di(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=U_}=r,h=this._renderer;this._setSize(a);let u=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let p=h.autoClear,g=h.autoClearColor,d=h.autoClearDepth,y=h.autoClearStencil,T=t.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,T===null&&(t.background=h.getClearColor(O_));let _=new ca(n,s,f);return _.position.copy(l),_.update(h,t),h.autoClear=p,h.autoClearColor=g,h.autoClearDepth=d,h.autoClearStencil=y,t.background=T,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(u,e)),this._applyPMREM(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(hp,Ou(t))}_fromTexture(t,e){t.mapping===yr||t.mapping===fa?this._setSize(t.image.length===0?hp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=up(t,!1,!1),n=Math.log2(t)-L_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=up(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===yr||t.mapping===fa?(this._cubemapMaterial===null&&(this._cubemapMaterial=fp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=F_(),this._integrationMaterial=B_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Dp);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-D_)r.roughness.value=l,this._renderCube(t,a,this._integrationMaterial);else{let h=l>0?Math.log2(e)+.5*Math.log2(6/(Np*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=h,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=k_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function up(i,t,e){return new Co(i,{minFilter:gs,generateMipmaps:t,type:Oi,colorSpace:ja,depthBuffer:e})}function Po(i,t,e){return new bi({name:i,uniforms:t,vertexShader:Ie.cube_vert,fragmentShader:e,side:Rn,blending:xr,depthTest:!1,depthWrite:!1})}function F_(){return Po("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Np}u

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
	`)}function B_(){return Po("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Dp}},`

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
	`)}function k_(){return Po("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${N_}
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
	`)}function dp(){return Po("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function fp(){return Po("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function z_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(g,d=!1){return g==null?null:d?a(g):r(g)}function r(g){if(g&&g.isTexture){let d=g.mapping;if(d===hc||d===uc)if(t.has(g)){let y=t.get(g).texture;return l(y,g.mapping)}else{let y=g.image;if(y&&y.height>0){let T=new Co(y.height);return T.fromEquirectangularTexture(i,g),t.set(g,T),g.addEventListener("dispose",u),l(T.texture,g.mapping)}else return null}}return g}function a(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){let d=g.mapping,y=d===hc||d===uc,T=d===yr||d===fa;if(y||T){let _=e.get(g),x=_!==void 0?_.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==x)return n===null&&(n=new xa(i)),_=y?n.fromEquirectangular(g,_):n.fromCubemap(g,_),_.texture.pmremVersion=g.pmremVersion,e.set(g,_),_.texture;if(_!==void 0)return _.texture;{let b=g.image;return y&&b&&b.height>0||T&&b&&h(b)?(n===null&&(n=new xa(i)),_=y?n.fromEquirectangular(g):n.fromCubemap(g),_.texture.pmremVersion=g.pmremVersion,e.set(g,_),g.addEventListener("dispose",f),_.texture):null}}}return g}function l(g,d){return d===hc?g.mapping=yr:d===uc&&(g.mapping=fa),g}function h(g){let d=0,y=6;for(let T=0;T<y;T++)g[T]!==void 0&&d++;return d===y}function u(g){let d=g.target;d.removeEventListener("dispose",u);let y=t.get(d);y!==void 0&&(t.delete(d),y.dispose())}function f(g){let d=g.target;d.removeEventListener("dispose",f);let y=e.get(d);y!==void 0&&(e.delete(d),y.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function H_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&qa("WebGLRenderer: "+n+" extension not supported."),s}}}function G_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(y=>delete s[y]);function l(y){h(y.target)}function h(y){y.index!==null&&t.remove(y.index);for(let _ in y.attributes)t.remove(y.attributes[_]);y.removeEventListener("dispose",l),delete s[y.id],a.unregister(y);let T=r.get(y);T&&(t.remove(T),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,e.memory.geometries--}function u(y,T){return s[T.id]!==void 0||(T.addEventListener("dispose",l),s[T.id]=new WeakRef(T),a.register(T,T.id,T),e.memory.geometries++),T}function f(y){let T=y.attributes;for(let _ in T)t.update(T[_],i.ARRAY_BUFFER)}function p(y){let T=y.index,_=y.attributes.position,x=0;if(_===void 0)return;let b=T!==null?T.array.length:_.array.length/3-1,P=_.count>=65535?io:no,R=new P(Math.ceil(b/3)*6,1),D=R.array;if(T!==null){let v=T.array;x=T.version;for(let C=0,j=0;C<b;C+=3){let W=v[C+0],J=v[C+1],nt=v[C+2];D[j++]=W,D[j++]=J,D[j++]=J,D[j++]=nt,D[j++]=nt,D[j++]=W}}else{x=_.version;for(let v=0,C=0;v<b;v+=3){let j=v+0,W=v+1,J=v+2;D[C++]=j,D[C++]=W,D[C++]=W,D[C++]=J,D[C++]=J,D[C++]=j}}R.version=x;let N=r.get(y);N&&t.remove(N),r.set(y,R)}function g(y){let T=r.get(y);if(T){let _=y.index;_!==null&&T.version<_.version&&p(y)}else p(y);return r.get(y)}function d(){for(let y in s){let T=s[y].deref();T!==void 0&&h(T)}}return{get:u,update:f,getWireframeAttribute:g,dispose:d}}function V_(i,t,e){let n;function s(p){n=p}let r,a;function l(p){r=p.type,a=p.bytesPerElement}function h(p,g){i.drawElements(n,g,r,p*a),e.update(g,n,1)}function u(p,g,d){d!==0&&(i.drawElementsInstanced(n,g,r,p*a,d),e.update(g,n,d))}function f(p,g,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,r,p,0,d);let T=0;for(let _=0;_<d;_++)T+=g[_];e.update(T,n,1)}this.setMode=s,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function W_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:Me("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function X_(i,t,e){let n=new WeakMap,s=new an;function r(a,l,h){let u=a.morphTargetInfluences,f=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,p=f!==void 0?f.length:0,g=n.get(l);if(g===void 0||g.count!==p){let j=function(){v.dispose(),n.delete(l),l.removeEventListener("dispose",j)};g!==void 0&&g.texture.dispose();let d=l.morphAttributes.position!==void 0,y=l.morphAttributes.normal!==void 0,T=l.morphAttributes.color!==void 0,_=l.morphAttributes.position||[],x=l.morphAttributes.normal||[],b=l.morphAttributes.color||[],P=0;d===!0&&(P=1),y===!0&&(P=2),T===!0&&(P=3);let R=l.attributes.position.count*P,D=1;R>t.maxTextureSize&&(D=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);let N=new Float32Array(R*D*4*p),v=new eo(N,R,D,p);v.type=Si,v.needsUpdate=!0;let C=P*4;for(let W=0;W<p;W++){let J=_[W],nt=x[W],st=b[W],V=R*D*4*W;for(let ht=0;ht<J.count;ht++){let ft=ht*C;d===!0&&(s.fromBufferAttribute(J,ht),N[V+ft+0]=s.x,N[V+ft+1]=s.y,N[V+ft+2]=s.z,N[V+ft+3]=0),y===!0&&(s.fromBufferAttribute(nt,ht),N[V+ft+4]=s.x,N[V+ft+5]=s.y,N[V+ft+6]=s.z,N[V+ft+7]=0),T===!0&&(s.fromBufferAttribute(st,ht),N[V+ft+8]=s.x,N[V+ft+9]=s.y,N[V+ft+10]=s.z,N[V+ft+11]=st.itemSize===4?s.w:1)}}g={count:p,texture:v,size:new te(R,D)},n.set(l,g),l.addEventListener("dispose",j)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let T=0;T<u.length;T++)d+=u[T];let y=l.morphTargetsRelative?1:1-d;h.getUniforms().setValue(i,"morphTargetBaseInfluence",y),h.getUniforms().setValue(i,"morphTargetInfluences",u)}h.getUniforms().setValue(i,"morphTargetsTexture",g.texture,e),h.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:r}}function q_(i,t,e,n,s){let r=new WeakMap;function a(u){let f=s.render.frame,p=u.geometry,g=t.get(u,p);if(r.get(g)!==f&&(t.update(g),r.set(g,f)),u.isInstancedMesh&&(u.hasEventListener("dispose",h)===!1&&u.addEventListener("dispose",h),r.get(u)!==f&&(e.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,i.ARRAY_BUFFER),r.set(u,f))),u.isSkinnedMesh){let d=u.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return g}function l(){r=new WeakMap}function h(u){let f=u.target;f.removeEventListener("dispose",h),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:l}}var Y_={[xu]:"LINEAR_TONE_MAPPING",[_u]:"REINHARD_TONE_MAPPING",[yu]:"CINEON_TONE_MAPPING",[yo]:"ACES_FILMIC_TONE_MAPPING",[Mu]:"AGX_TONE_MAPPING",[bu]:"NEUTRAL_TONE_MAPPING",[vu]:"CUSTOM_TONE_MAPPING"};function Z_(i,t,e,n,s,r){let a=new li(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,h=null,u=null,f=new An;f.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new qe([0,2,0,0,2,0],2));let p=new Yl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new le(f,p),d=new go(-1,1,1,-1,0,1),y=null,T=null,_=!1,x,b=null,P=[],R=!1;this.setSize=function(D,N){a.setSize(D,N),l!==null&&l.setSize(D,N),h!==null&&h.setSize(D,N);for(let v=0;v<P.length;v++){let C=P[v];C.setSize&&C.setSize(D,N)}},this.setEffects=function(D){P=D,R=P.length>0&&P[0].isRenderPass===!0;let N=a.width,v=a.height;P.length>0&&l===null&&(l=new li(N,v,{type:Oi,depthBuffer:!1,stencilBuffer:!1}),h=new li(N,v,{type:Oi,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&P.some(j=>j.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&u===null&&(u=new fs(N,v),r===!0&&(u.format=xs,u.type=vr)),a.dispose(),a.depthTexture=C?u:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let j=0;j<P.length;j++){let W=P[j];W.setSize&&W.setSize(N,v),C&&W.needsDepthTexture===!0&&W.setDepthTexture&&W.setDepthTexture(u)}},this.begin=function(D,N){if(_||D.toneMapping===Zi&&P.length===0)return!1;if(b=N,N!==null){let v=N.width,C=N.height;(a.width!==v||a.height!==C)&&this.setSize(v,C)}return R===!1&&D.setRenderTarget(a),x=D.toneMapping,D.toneMapping=Zi,!0},this.hasRenderPass=function(){return R},this.end=function(D,N){D.toneMapping=x,_=!0;let v=a,C=l;for(let j=0;j<P.length;j++){let W=P[j];W.enabled!==!1&&(W.render(D,C,v,N),W.needsSwap!==!1&&(v=C,C=C===l?h:l))}if(y!==D.outputColorSpace||T!==D.toneMapping){y=D.outputColorSpace,T=D.toneMapping,p.defines={},De.getTransfer(y)===Ge&&(p.defines.SRGB_TRANSFER="");let j=Y_[T];j&&(p.defines[j]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=v.texture,D.setRenderTarget(b),D.render(g,d),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),f.dispose(),p.dispose()}}var Up=new qn,Op=new fs(1,1),Fp=new lo(1),Bp=new eo,kp=new Ol,zp=new oo,pp=[],mp=[],gp=new Float32Array(16),xp=new Float32Array(9),_p=new Float32Array(4);function _a(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=pp[s];if(r===void 0&&(r=new Float32Array(s),pp[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function bn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Sn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function th(i,t){let e=mp[t];e===void 0&&(e=new Int32Array(t),mp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function J_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function K_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;i.uniform2fv(this.addr,t),Sn(e,t)}}function $_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(bn(e,t))return;i.uniform3fv(this.addr,t),Sn(e,t)}}function j_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;i.uniform4fv(this.addr,t),Sn(e,t)}}function Q_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Sn(e,t)}else{if(bn(e,n))return;_p.set(n),i.uniformMatrix2fv(this.addr,!1,_p),Sn(e,n)}}function ty(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Sn(e,t)}else{if(bn(e,n))return;xp.set(n),i.uniformMatrix3fv(this.addr,!1,xp),Sn(e,n)}}function ey(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Sn(e,t)}else{if(bn(e,n))return;gp.set(n),i.uniformMatrix4fv(this.addr,!1,gp),Sn(e,n)}}function ny(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function iy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;i.uniform2iv(this.addr,t),Sn(e,t)}}function sy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(bn(e,t))return;i.uniform3iv(this.addr,t),Sn(e,t)}}function ry(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;i.uniform4iv(this.addr,t),Sn(e,t)}}function ay(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function oy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;i.uniform2uiv(this.addr,t),Sn(e,t)}}function ly(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(bn(e,t))return;i.uniform3uiv(this.addr,t),Sn(e,t)}}function cy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;i.uniform4uiv(this.addr,t),Sn(e,t)}}function eh(i){return i.version===0&&(i.compareFunction=Lu,i.needsUpdate=!0),i}function hy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=eh(Op):r=Up,e.setTexture2D(t||r,s)}function uy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||kp,s)}function dy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=eh(Fp):r=zp,e.setTextureCube(t||r,s)}function fy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Bp,s)}function py(i){switch(i){case 5126:return J_;case 35664:return K_;case 35665:return $_;case 35666:return j_;case 35674:return Q_;case 35675:return ty;case 35676:return ey;case 5124:case 35670:return ny;case 35667:case 35671:return iy;case 35668:case 35672:return sy;case 35669:case 35673:return ry;case 5125:return ay;case 36294:return oy;case 36295:return ly;case 36296:return cy;case 35678:case 36198:case 36298:case 36306:case 35682:return hy;case 35679:case 36299:case 36307:return uy;case 35680:case 36300:case 36308:case 36293:return dy;case 36289:case 36303:case 36311:case 36292:return fy}}function my(i,t){i.uniform1fv(this.addr,t)}function gy(i,t){let e=_a(t,this.size,2);i.uniform2fv(this.addr,e)}function xy(i,t){let e=_a(t,this.size,3);i.uniform3fv(this.addr,e)}function _y(i,t){let e=_a(t,this.size,4);i.uniform4fv(this.addr,e)}function yy(i,t){let e=_a(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function vy(i,t){let e=_a(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function My(i,t){let e=_a(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function by(i,t){i.uniform1iv(this.addr,t)}function Sy(i,t){i.uniform2iv(this.addr,t)}function Ey(i,t){i.uniform3iv(this.addr,t)}function wy(i,t){i.uniform4iv(this.addr,t)}function Ty(i,t){i.uniform1uiv(this.addr,t)}function Ay(i,t){i.uniform2uiv(this.addr,t)}function Ry(i,t){i.uniform3uiv(this.addr,t)}function Cy(i,t){i.uniform4uiv(this.addr,t)}function Py(i,t,e){let n=this.cache,s=t.length,r=th(e,s);bn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=eh(Op):a=Up;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function Iy(i,t,e){let n=this.cache,s=t.length,r=th(e,s);bn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||kp,r[a])}function Ly(i,t,e){let n=this.cache,s=t.length,r=th(e,s);bn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=eh(Fp):a=zp;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function Ny(i,t,e){let n=this.cache,s=t.length,r=th(e,s);bn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Bp,r[a])}function Dy(i){switch(i){case 5126:return my;case 35664:return gy;case 35665:return xy;case 35666:return _y;case 35674:return yy;case 35675:return vy;case 35676:return My;case 5124:case 35670:return by;case 35667:case 35671:return Sy;case 35668:case 35672:return Ey;case 35669:case 35673:return wy;case 5125:return Ty;case 36294:return Ay;case 36295:return Ry;case 36296:return Cy;case 35678:case 36198:case 36298:case 36306:case 35682:return Py;case 35679:case 36299:case 36307:return Iy;case 35680:case 36300:case 36308:case 36293:return Ly;case 36289:case 36303:case 36311:case 36292:return Ny}}var qu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=py(e.type)}},Yu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Dy(e.type)}},Zu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Wu=/(\w+)(\])?(\[|\.)?/g;function yp(i,t){i.seq.push(t),i.map[t.id]=t}function Uy(i,t,e){let n=i.name,s=n.length;for(Wu.lastIndex=0;;){let r=Wu.exec(n),a=Wu.lastIndex,l=r[1],h=r[2]==="]",u=r[3];if(h&&(l=l|0),u===void 0||u==="["&&a+2===s){yp(e,u===void 0?new qu(l,i,t):new Yu(l,i,t));break}else{let p=e.map[l];p===void 0&&(p=new Zu(l),yp(e,p)),e=p}}}var ga=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),h=t.getUniformLocation(e,l.name);Uy(l,h,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],h=n[l.id];h.needsUpdate!==!1&&l.setValue(t,h.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function vp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Oy=37297,Fy=0;function By(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var Mp=new we;function ky(i){De._getMatrix(Mp,De.workingColorSpace,i);let t=`mat3( ${Mp.elements.map(e=>e.toFixed(4))} )`;switch(De.getTransfer(i)){case Qa:return[t,"LinearTransferOETF"];case Ge:return[t,"sRGBTransferOETF"];default:return me("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function bp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+By(i.getShaderSource(t),l)}else return r}function zy(i,t){let e=ky(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Hy={[xu]:"Linear",[_u]:"Reinhard",[yu]:"Cineon",[yo]:"ACESFilmic",[Mu]:"AgX",[bu]:"Neutral",[vu]:"Custom"};function Gy(i,t){let e=Hy[t];return e===void 0?(me("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jc=new G;function Vy(){De.getLuminanceCoefficients(jc);let i=jc.x.toFixed(4),t=jc.y.toFixed(4),e=jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ro).join(`
`)}function Xy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function qy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function Ro(i){return i!==""}function Sp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ep(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Yy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ju(i){return i.replace(Yy,Zy)}function Zy(i,t){let e=Ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ju(e)}var Jy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wp(i){return i.replace(Jy,Ky)}function Ky(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var $y={[gr]:"SHADOWMAP_TYPE_PCF",[ua]:"SHADOWMAP_TYPE_VSM"};function jy(i){return $y[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Qy={[fa]:"ENVMAP_MODE_REFRACTION"};function tv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Qy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ev={[gu]:"ENVMAP_BLENDING_MULTIPLY",[Gf]:"ENVMAP_BLENDING_MIX",[Vf]:"ENVMAP_BLENDING_ADD"};function nv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ev[i.combine]||"ENVMAP_BLENDING_NONE"}function iv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,h=jy(e),u=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=tv(e),p=nv(e),g=Wy(e),d=Xy(r),y=s.createProgram(),T,_,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(T=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ro).join(`
`),T.length>0&&(T+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ro).join(`
`),_.length>0&&(_+=`
`)):(T=[Tp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ro).join(`
`),_=[Tp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zi?"#define TONE_MAPPING":"",e.toneMapping!==Zi?Ie.tonemapping_pars_fragment:"",e.toneMapping!==Zi?Gy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,zy("linearToOutputTexel",e.outputColorSpace),Vy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ro).join(`
`)),a=Ju(a),a=Sp(a,e),a=Ep(a,e),l=Ju(l),l=Sp(l,e),l=Ep(l,e),a=wp(a),l=wp(l),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,T=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,_=["#define varying in",e.glslVersion===Nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let b=x+T+a,P=x+_+l,R=vp(s,s.VERTEX_SHADER,b),D=vp(s,s.FRAGMENT_SHADER,P);s.attachShader(y,R),s.attachShader(y,D),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function N(W){if(i.debug.checkShaderErrors){let J=s.getProgramInfoLog(y)||"",nt=s.getShaderInfoLog(R)||"",st=s.getShaderInfoLog(D)||"",V=J.trim(),ht=nt.trim(),ft=st.trim(),lt=!0,Tt=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(lt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,R,D);else{let dt=bp(s,R,"vertex"),bt=bp(s,D,"fragment");Me("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+W.name+`
Material Type: `+W.type+`

Program Info Log: `+V+`
`+dt+`
`+bt)}else V!==""?me("WebGLProgram: Program Info Log:",V):(ht===""||ft==="")&&(Tt=!1);Tt&&(W.diagnostics={runnable:lt,programLog:V,vertexShader:{log:ht,prefix:T},fragmentShader:{log:ft,prefix:_}})}s.deleteShader(R),s.deleteShader(D),v=new ga(s,y),C=qy(s,y)}let v;this.getUniforms=function(){return v===void 0&&N(this),v};let C;this.getAttributes=function(){return C===void 0&&N(this),C};let j=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return j===!1&&(j=s.getProgramParameter(y,Oy)),j},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Fy++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=R,this.fragmentShader=D,this}var sv=0,Ku=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new $u(t),e.set(t,n)),n}},$u=class{constructor(t){this.id=sv++,this.code=t,this.usedTimes=0}};function rv(i){return i===tr||i===wo||i===To}function av(i,t,e,n,s,r){let a=new na,l=new Ku,h=new Set,u=[],f=new Map,p=n.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return h.add(v),v===0?"uv":`uv${v}`}function y(v,C,j,W,J,nt){let st=W.fog,V=J.geometry,ht=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?W.environment:null,ft=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,lt=t.get(v.envMap||ht,ft),Tt=g[v.type],dt=n.precision;v.precision!==null&&(dt=n.getMaxPrecision(v.precision),dt!==v.precision&&me("WebGLProgram.getParameters:",v.precision,"not supported, using",dt,"instead."));let bt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,wt=bt!==void 0?bt.length:0,se=0;V.morphAttributes.position!==void 0&&(se=1),V.morphAttributes.normal!==void 0&&(se=2),V.morphAttributes.color!==void 0&&(se=3);let be,_t,Zt,ee;if(Tt){let Ot=Ki[Tt];be=Ot.vertexShader,_t=Ot.fragmentShader}else{be=v.vertexShader,_t=v.fragmentShader;let Ot=l.getVertexShaderStage(v),Fe=l.getFragmentShaderStage(v);l.update(v,Ot,Fe),Zt=Ot.id,ee=Fe.id}let Wt=i.getRenderTarget(),Lt=i.state.buffers.depth.getReversed(),ve=J.isInstancedMesh===!0,cn=J.isBatchedMesh===!0,jt=!!v.map,ge=!!v.matcap,Ne=!!lt,_e=Ne&&lt.isPMREMTexture===!0,kt=!!v.aoMap,xe=!!v.lightMap,on=!!v.bumpMap&&v.wireframe===!1,Je=!!v.normalMap,Zn=!!v.displacementMap,Ke=!!v.emissiveMap,dn=!!v.metalnessMap,Cn=!!v.roughnessMap,Gn=v.anisotropy>0,z=v.clearcoat>0,Vn=v.diffuseRoughness>0,re=v.dispersion>0,ye=v.retroreflectivity>0,Dt=v.iridescence>0,Ye=v.sheen>0,ae=v.transmission>0,ue=Gn&&!!v.anisotropyMap,L=z&&!!v.clearcoatMap,S=z&&!!v.clearcoatNormalMap,at=z&&!!v.clearcoatRoughnessMap,At=Vn&&!!v.diffuseRoughnessMap,vt=Dt&&!!v.iridescenceMap,Ut=Dt&&!!v.iridescenceThicknessMap,Xt=Ye&&!!v.sheenColorMap,mt=Ye&&!!v.sheenRoughnessMap,xt=!!v.specularMap,Ht=!!v.specularColorMap,F=!!v.specularIntensityMap,it=ae&&!!v.transmissionMap,$=ae&&!!v.thicknessMap,yt=!!v.gradientMap,Ct=!!v.alphaMap,Bt=v.alphaTest>0,ie=!!v.alphaHash,Ae=!!v.extensions,Pt=Zi;v.toneMapped&&(Wt===null||Wt.isXRRenderTarget===!0)&&(Pt=i.toneMapping);let It=_e?lt.isCompressedCubeTexture?lt.image[0].mipmaps:lt.mipmaps:null,Yt={shaderID:Tt,shaderType:v.type,shaderName:v.name,vertexShader:be,fragmentShader:_t,defines:v.defines,customVertexShaderID:Zt,customFragmentShaderID:ee,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:dt,batching:cn,batchingColor:cn&&J._colorsTexture!==null,instancing:ve,instancingColor:ve&&J.instanceColor!==null,instancingMorph:ve&&J.morphTexture!==null,outputColorSpace:Wt===null?i.outputColorSpace:Wt.isXRRenderTarget===!0?Wt.texture.colorSpace:De.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:jt,matcap:ge,envMap:Ne,envMapMode:Ne&&lt.mapping,envMapPMREM:_e,envMapMaxLod:_e?It.length-1:null,envMapSize:_e?It[0].width:null,aoMap:kt,lightMap:xe,bumpMap:on,normalMap:Je,displacementMap:Zn,emissiveMap:Ke,normalMapObjectSpace:Je&&v.normalMapType===qf,normalMapTangentSpace:Je&&v.normalMapType===Kc,packedNormalMap:Je&&v.normalMapType===Kc&&rv(v.normalMap.format),metalnessMap:dn,roughnessMap:Cn,anisotropy:Gn,anisotropyMap:ue,clearcoat:z,clearcoatMap:L,clearcoatNormalMap:S,clearcoatRoughnessMap:at,diffuseRoughness:Vn,diffuseRoughnessMap:At,dispersion:re,retroreflection:ye,iridescence:Dt,iridescenceMap:vt,iridescenceThicknessMap:Ut,sheen:Ye,sheenColorMap:Xt,sheenRoughnessMap:mt,specularMap:xt,specularColorMap:Ht,specularIntensityMap:F,transmission:ae,transmissionMap:it,thicknessMap:$,gradientMap:yt,opaque:v.transparent===!1&&v.blending===da&&v.alphaToCoverage===!1,alphaMap:Ct,alphaTest:Bt,alphaHash:ie,combine:v.combine,mapUv:jt&&d(v.map.channel),aoMapUv:kt&&d(v.aoMap.channel),lightMapUv:xe&&d(v.lightMap.channel),bumpMapUv:on&&d(v.bumpMap.channel),normalMapUv:Je&&d(v.normalMap.channel),displacementMapUv:Zn&&d(v.displacementMap.channel),emissiveMapUv:Ke&&d(v.emissiveMap.channel),metalnessMapUv:dn&&d(v.metalnessMap.channel),roughnessMapUv:Cn&&d(v.roughnessMap.channel),anisotropyMapUv:ue&&d(v.anisotropyMap.channel),clearcoatMapUv:L&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:At&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:vt&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ut&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:mt&&d(v.sheenRoughnessMap.channel),specularMapUv:xt&&d(v.specularMap.channel),specularColorMapUv:Ht&&d(v.specularColorMap.channel),specularIntensityMapUv:F&&d(v.specularIntensityMap.channel),transmissionMapUv:it&&d(v.transmissionMap.channel),thicknessMapUv:$&&d(v.thicknessMap.channel),alphaMapUv:Ct&&d(v.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Je||Gn),vertexNormals:!!V.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!V.attributes.uv&&(jt||Ct),fog:!!st,useFog:v.fog===!0,fogExp2:!!st&&st.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||V.attributes.normal===void 0&&Je===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Lt,skinning:J.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:se,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:nt.filter(Ot=>Ot.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&j.length>0,shadowMapType:i.shadowMap.type,toneMapping:Pt,decodeVideoTexture:jt&&v.map.isVideoTexture===!0&&De.getTransfer(v.map.colorSpace)===Ge,decodeVideoTextureEmissive:Ke&&v.emissiveMap.isVideoTexture===!0&&De.getTransfer(v.emissiveMap.colorSpace)===Ge,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Yn,flipSided:v.side===Rn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ae&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&v.extensions.multiDraw===!0||cn)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Yt.vertexUv1s=h.has(1),Yt.vertexUv2s=h.has(2),Yt.vertexUv3s=h.has(3),h.clear(),Yt}function T(v){let C=[];if(v.shaderID?C.push(v.shaderID):(C.push(v.customVertexShaderID),C.push(v.customFragmentShaderID)),v.defines!==void 0)for(let j in v.defines)C.push(j),C.push(v.defines[j]);return v.isRawShaderMaterial===!1&&(_(C,v),x(C,v),C.push(i.outputColorSpace)),C.push(v.customProgramCacheKey),C.join()}function _(v,C){v.push(C.precision),v.push(C.outputColorSpace),v.push(C.envMapMode),v.push(C.envMapPMREM),v.push(C.envMapMaxLod),v.push(C.envMapSize),v.push(C.mapUv),v.push(C.alphaMapUv),v.push(C.lightMapUv),v.push(C.aoMapUv),v.push(C.bumpMapUv),v.push(C.normalMapUv),v.push(C.displacementMapUv),v.push(C.emissiveMapUv),v.push(C.metalnessMapUv),v.push(C.roughnessMapUv),v.push(C.anisotropyMapUv),v.push(C.clearcoatMapUv),v.push(C.clearcoatNormalMapUv),v.push(C.clearcoatRoughnessMapUv),v.push(C.diffuseRoughnessMapUv),v.push(C.iridescenceMapUv),v.push(C.iridescenceThicknessMapUv),v.push(C.sheenColorMapUv),v.push(C.sheenRoughnessMapUv),v.push(C.specularMapUv),v.push(C.specularColorMapUv),v.push(C.specularIntensityMapUv),v.push(C.transmissionMapUv),v.push(C.thicknessMapUv),v.push(C.combine),v.push(C.fogExp2),v.push(C.sizeAttenuation),v.push(C.morphTargetsCount),v.push(C.numSunLights),v.push(C.numDirLights),v.push(C.numPointLights),v.push(C.numSpotLights),v.push(C.numSpotLightMaps),v.push(C.numHemiLights),v.push(C.numRectAreaLights),v.push(C.numSunLightShadows),v.push(C.numDirLightShadows),v.push(C.numPointLightShadows),v.push(C.numSpotLightShadows),v.push(C.numSpotLightShadowsWithMaps),v.push(C.numLightProbes),v.push(C.numLightProbeGrids),v.push(C.shadowMapType),v.push(C.toneMapping),v.push(C.numClippingPlanes),v.push(C.numClipIntersection),v.push(C.depthPacking)}function x(v,C){a.disableAll(),C.instancing&&a.enable(0),C.instancingColor&&a.enable(1),C.instancingMorph&&a.enable(2),C.matcap&&a.enable(3),C.envMap&&a.enable(4),C.normalMapObjectSpace&&a.enable(5),C.normalMapTangentSpace&&a.enable(6),C.clearcoat&&a.enable(7),C.iridescence&&a.enable(8),C.alphaTest&&a.enable(9),C.vertexColors&&a.enable(10),C.vertexAlphas&&a.enable(11),C.vertexUv1s&&a.enable(12),C.vertexUv2s&&a.enable(13),C.vertexUv3s&&a.enable(14),C.vertexTangents&&a.enable(15),C.anisotropy&&a.enable(16),C.alphaHash&&a.enable(17),C.batching&&a.enable(18),C.dispersion&&a.enable(19),C.retroreflection&&a.enable(24),C.diffuseRoughness&&a.enable(25),C.batchingColor&&a.enable(20),C.gradientMap&&a.enable(21),C.packedNormalMap&&a.enable(22),C.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),C.fog&&a.enable(0),C.useFog&&a.enable(1),C.flatShading&&a.enable(2),C.logarithmicDepthBuffer&&a.enable(3),C.reversedDepthBuffer&&a.enable(4),C.skinning&&a.enable(5),C.morphTargets&&a.enable(6),C.morphNormals&&a.enable(7),C.morphColors&&a.enable(8),C.premultipliedAlpha&&a.enable(9),C.shadowMapEnabled&&a.enable(10),C.doubleSided&&a.enable(11),C.flipSided&&a.enable(12),C.useDepthPacking&&a.enable(13),C.dithering&&a.enable(14),C.transmission&&a.enable(15),C.sheen&&a.enable(16),C.opaque&&a.enable(17),C.pointsUvs&&a.enable(18),C.decodeVideoTexture&&a.enable(19),C.decodeVideoTextureEmissive&&a.enable(20),C.alphaToCoverage&&a.enable(21),C.numLightProbeGrids>0&&a.enable(22),C.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function b(v){let C=g[v.type],j;if(C){let W=Ki[C];j=op.clone(W.uniforms)}else j=v.uniforms;return j}function P(v,C){let j=f.get(C);return j!==void 0?++j.usedTimes:(j=new iv(i,C,v,s),u.push(j),f.set(C,j)),j}function R(v){if(--v.usedTimes===0){let C=u.indexOf(v);u[C]=u[u.length-1],u.pop(),f.delete(v.cacheKey),v.destroy()}}function D(v){l.remove(v)}function N(){l.dispose()}return{getParameters:y,getProgramCacheKey:T,getUniforms:b,acquireProgram:P,releaseProgram:R,releaseShaderCache:D,programs:u,dispose:N}}function ov(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,h){i.get(a)[l]=h}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function lv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ap(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Rp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(g){let d=0;return g.isInstancedMesh&&(d+=2),g.isSkinnedMesh&&(d+=1),d}function l(g,d,y,T,_,x){let b=i[t];return b===void 0?(b={id:g.id,object:g,geometry:d,material:y,materialVariant:a(g),groupOrder:T,renderOrder:g.renderOrder,z:_,group:x},i[t]=b):(b.id=g.id,b.object=g,b.geometry=d,b.material=y,b.materialVariant=a(g),b.groupOrder=T,b.renderOrder=g.renderOrder,b.z=_,b.group=x),t++,b}function h(g,d,y,T,_,x,b){b.reversedDepth===!0&&(_=-_);let P=l(g,d,y,T,_,x);y.transmission>0?n.push(P):y.transparent===!0?s.push(P):e.push(P)}function u(g,d,y,T,_,x){let b=l(g,d,y,T,_,x);y.transmission>0?n.unshift(b):y.transparent===!0?s.unshift(b):e.unshift(b)}function f(g,d){e.length>1&&e.sort(g||lv),n.length>1&&n.sort(d||Ap),s.length>1&&s.sort(d||Ap)}function p(){for(let g=t,d=i.length;g<d;g++){let y=i[g];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:h,unshift:u,finish:p,sort:f}}function cv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Rp,i.set(n,[a])):s>=r.length?(a=new Rp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function hv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new Ee};break;case"SpotLight":e={position:new G,direction:new G,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":e={color:new Ee,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function uv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var dv=0;function fv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function pv(i){let t=new hv,e=uv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new G);let s=new G,r=new Be,a=new Be;function l(u){let f=0,p=0,g=0;for(let nt=0;nt<9;nt++)n.probe[nt].set(0,0,0);let d=0,y=0,T=0,_=0,x=0,b=0,P=0,R=0,D=0,N=0,v=0,C=0,j=0,W=0;u.sort(fv);for(let nt=0,st=u.length;nt<st;nt++){let V=u[nt],ht=V.color,ft=V.intensity,lt=V.distance,Tt=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===tr?Tt=V.shadow.map.texture:Tt=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)f+=ht.r*ft,p+=ht.g*ft,g+=ht.b*ft;else if(V.isLightProbe){for(let dt=0;dt<9;dt++)n.probe[dt].addScaledVector(V.sh.coefficients[dt],ft);W++}else if(V.isSunLight){let dt=t.get(V);if(dt.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let bt=V.shadow,wt=e.get(V);wt.shadowIntensity=bt.intensity,wt.shadowBias=bt.bias,wt.shadowNormalBias=bt.normalBias,wt.shadowRadius=bt.radius,wt.shadowMapSize.copy(bt.mapSize).multiply(bt.getFrameExtents()),n.sunShadow[y]=wt,n.sunShadowMap[y]=Tt;let se=bt.getViewportCount();for(let be=0;be<se;be++)n.sunShadowMatrix[T+be]=bt.getMatrix(be),n.sunShadowCascade[T+be]=bt._cascadeData[be];T+=se,y++}n.sun[d]=dt,d++}else if(V.isDirectionalLight){let dt=t.get(V);if(dt.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let bt=V.shadow,wt=e.get(V);wt.shadowIntensity=bt.intensity,wt.shadowBias=bt.bias,wt.shadowNormalBias=bt.normalBias,wt.shadowRadius=bt.radius,wt.shadowMapSize=bt.mapSize,n.directionalShadow[_]=wt,n.directionalShadowMap[_]=Tt,n.directionalShadowMatrix[_]=V.shadow.matrix,D++}n.directional[_]=dt,_++}else if(V.isSpotLight){let dt=t.get(V);dt.position.setFromMatrixPosition(V.matrixWorld),dt.color.copy(ht).multiplyScalar(ft),dt.distance=lt,dt.coneCos=Math.cos(V.angle),dt.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),dt.decay=V.decay,n.spot[b]=dt;let bt=V.shadow;if(V.map&&(n.spotLightMap[C]=V.map,C++,bt.updateMatrices(V),V.castShadow&&j++),n.spotLightMatrix[b]=bt.matrix,V.castShadow){let wt=e.get(V);wt.shadowIntensity=bt.intensity,wt.shadowBias=bt.bias,wt.shadowNormalBias=bt.normalBias,wt.shadowRadius=bt.radius,wt.shadowMapSize=bt.mapSize,n.spotShadow[b]=wt,n.spotShadowMap[b]=Tt,v++}b++}else if(V.isRectAreaLight){let dt=t.get(V);dt.color.copy(ht).multiplyScalar(ft),dt.halfWidth.set(V.width*.5,0,0),dt.halfHeight.set(0,V.height*.5,0),n.rectArea[P]=dt,P++}else if(V.isPointLight){let dt=t.get(V);if(dt.color.copy(V.color).multiplyScalar(V.intensity),dt.distance=V.distance,dt.decay=V.decay,V.castShadow){let bt=V.shadow,wt=e.get(V);wt.shadowIntensity=bt.intensity,wt.shadowBias=bt.bias,wt.shadowNormalBias=bt.normalBias,wt.shadowRadius=bt.radius,wt.shadowMapSize=bt.mapSize,wt.shadowCameraNear=bt.camera.near,wt.shadowCameraFar=bt.camera.far,n.pointShadow[x]=wt,n.pointShadowMap[x]=Tt,n.pointShadowMatrix[x]=V.shadow.matrix,N++}n.point[x]=dt,x++}else if(V.isHemisphereLight){let dt=t.get(V);dt.skyColor.copy(V.color).multiplyScalar(ft),dt.groundColor.copy(V.groundColor).multiplyScalar(ft),n.hemi[R]=dt,R++}}P>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Kt.LTC_FLOAT_1,n.rectAreaLTC2=Kt.LTC_FLOAT_2):(n.rectAreaLTC1=Kt.LTC_HALF_1,n.rectAreaLTC2=Kt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=p,n.ambient[2]=g;let J=n.hash;(J.sunLength!==d||J.directionalLength!==_||J.pointLength!==x||J.spotLength!==b||J.rectAreaLength!==P||J.hemiLength!==R||J.numSunShadows!==y||J.numDirectionalShadows!==D||J.numPointShadows!==N||J.numSpotShadows!==v||J.numSpotMaps!==C||J.numLightProbes!==W)&&(n.sun.length=d,n.directional.length=_,n.spot.length=b,n.rectArea.length=P,n.point.length=x,n.hemi.length=R,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.directionalShadowMatrix.length=D,n.pointShadow.length=N,n.pointShadowMap.length=N,n.pointShadowMatrix.length=N,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+C-j,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=j,n.numLightProbes=W,J.sunLength=d,J.directionalLength=_,J.pointLength=x,J.spotLength=b,J.rectAreaLength=P,J.hemiLength=R,J.numSunShadows=y,J.numDirectionalShadows=D,J.numPointShadows=N,J.numSpotShadows=v,J.numSpotMaps=C,J.numLightProbes=W,n.version=dv++)}function h(u,f){let p=0,g=0,d=0,y=0,T=0,_=0,x=f.matrixWorldInverse;for(let b=0,P=u.length;b<P;b++){let R=u[b];if(R.isSunLight){let D=n.sun[p];D.direction.setFromMatrixPosition(R.matrixWorld),D.direction.transformDirection(x),p++}else if(R.isDirectionalLight){let D=n.directional[g];D.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(x),g++}else if(R.isSpotLight){let D=n.spot[y];D.position.setFromMatrixPosition(R.matrixWorld),D.position.applyMatrix4(x),D.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(x),y++}else if(R.isRectAreaLight){let D=n.rectArea[T];D.position.setFromMatrixPosition(R.matrixWorld),D.position.applyMatrix4(x),a.identity(),r.copy(R.matrixWorld),r.premultiply(x),a.extractRotation(r),D.halfWidth.set(R.width*.5,0,0),D.halfHeight.set(0,R.height*.5,0),D.halfWidth.applyMatrix4(a),D.halfHeight.applyMatrix4(a),T++}else if(R.isPointLight){let D=n.point[d];D.position.setFromMatrixPosition(R.matrixWorld),D.position.applyMatrix4(x),d++}else if(R.isHemisphereLight){let D=n.hemi[_];D.direction.setFromMatrixPosition(R.matrixWorld),D.direction.transformDirection(x),_++}}}return{setup:l,setupView:h,state:n}}function Cp(i){let t=new pv(i),e=[],n=[],s=[];function r(p){f.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function l(p){n.push(p)}function h(){t.setup(e),s.sort((p,g)=>p.priority-g.priority||p.id-g.id)}function u(p){t.setupView(e,p)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:h,setupLightsView:u,pushLight:a,pushShadow:l}}function mv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new Cp(i),t.set(s,[l])):r>=a.length?(l=new Cp(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var gv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xv=`uniform sampler2D shadow_pass;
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
}`,_v=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],yv=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Pp=new Be,Ao=new G,Xu=new G;function vv(i,t,e){let n=new Ys,s=new te,r=new te,a=new an,l=new Zl,h=new Jl,u={},f=e.maxTextureSize,p={[Qs]:Rn,[Rn]:Qs,[Yn]:Yn},g=new bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:gv,fragmentShader:xv}),d=g.clone();d.defines.HORIZONTAL_PASS=1;let y=new An;y.setAttribute("position",new Li(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new le(y,g),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gr;let x=this.type;this.render=function(N,v,C){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||N.length===0)return;this.type===cc&&(me("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=gr);let j=i.getRenderTarget(),W=i.getActiveCubeFace(),J=i.getActiveMipmapLevel(),nt=i.state;nt.setBlending(xr),nt.buffers.depth.getReversed()===!0?nt.buffers.color.setClear(0,0,0,0):nt.buffers.color.setClear(1,1,1,1),nt.buffers.depth.setTest(!0),nt.setScissorTest(!1);let st=x!==this.type;st&&v.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(ht=>ht.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,ht=N.length;V<ht;V++){let ft=N[V],lt=ft.shadow;if(lt===void 0){me("WebGLShadowMap:",ft,"has no shadow.");continue}if(lt.autoUpdate===!1&&lt.needsUpdate===!1)continue;s.copy(lt.mapSize);let Tt=lt.getFrameExtents();s.multiply(Tt),r.copy(lt.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/Tt.x),s.x=r.x*Tt.x,lt.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/Tt.y),s.y=r.y*Tt.y,lt.mapSize.y=r.y));let dt=i.state.buffers.depth.getReversed();if(lt.camera._reversedDepth=dt,lt.map===null||st===!0){if(lt.map!==null&&(lt.map.depthTexture!==null&&(lt.map.depthTexture.dispose(),lt.map.depthTexture=null),lt.map.dispose()),this.type===ua){if(ft.isPointLight){me("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}lt.map=new li(s.x,s.y,{format:tr,type:Oi,minFilter:Xn,magFilter:Xn,generateMipmaps:!1}),lt.map.texture.name=ft.name+".shadowMap",lt.map.depthTexture=new fs(s.x,s.y,Si),lt.map.depthTexture.name=ft.name+".shadowMapDepth",lt.map.depthTexture.format=cs,lt.map.depthTexture.compareFunction=null,lt.map.depthTexture.minFilter=xn,lt.map.depthTexture.magFilter=xn}else ft.isPointLight?(lt.map=new Co(s.x),lt.map.depthTexture=new lo(s.x,Ui)):(lt.map=new li(s.x,s.y),lt.map.depthTexture=new fs(s.x,s.y,Ui)),lt.map.depthTexture.name=ft.name+".shadowMap",lt.map.depthTexture.format=cs,this.type===gr?(lt.map.depthTexture.compareFunction=dt?Iu:Pu,lt.map.depthTexture.minFilter=Xn,lt.map.depthTexture.magFilter=Xn):(lt.map.depthTexture.compareFunction=null,lt.map.depthTexture.minFilter=xn,lt.map.depthTexture.magFilter=xn);lt.camera.updateProjectionMatrix()}lt.map.isWebGLCubeRenderTarget!==!0&&(lt.map.width!==s.x||lt.map.height!==s.y)&&lt.map.setSize(s.x,s.y);let bt=lt.map.isWebGLCubeRenderTarget?6:lt.getViewportCount();ft.isPointLight!==!0&&lt.updateMatrices(ft,C);let wt=lt.camera.layers.mask&4294967294?lt.camera.layers:C.layers;for(let se=0;se<bt;se++){let be=lt.getCamera(se);if(ft.isPointLight){let _t=lt.camera,Zt=lt.matrix,ee=ft.distance||_t.far;ee!==_t.far&&(_t.far=ee,_t.updateProjectionMatrix()),Ao.setFromMatrixPosition(ft.matrixWorld),_t.position.copy(Ao),Xu.copy(_t.position),Xu.add(_v[se]),_t.up.copy(yv[se]),_t.lookAt(Xu),_t.updateMatrixWorld(),Zt.makeTranslation(-Ao.x,-Ao.y,-Ao.z),Pp.multiplyMatrices(_t.projectionMatrix,_t.matrixWorldInverse),lt._frustum.setFromProjectionMatrix(Pp,_t.coordinateSystem,_t.reversedDepth)}if(lt.map.isWebGLCubeRenderTarget)i.setRenderTarget(lt.map,se),i.clear();else{se===0&&(i.setRenderTarget(lt.map),i.clear());let _t=lt.getViewport(se);a.set(r.x*_t.x,r.y*_t.y,r.x*_t.z,r.y*_t.w),nt.viewport(a)}n=lt.getFrustum(se),R(v,C,be,ft,wt,this.type)}lt.isPointLightShadow!==!0&&this.type===ua&&b(lt,C),lt.needsUpdate=!1}x=this.type,_.needsUpdate=!1,i.setRenderTarget(j,W,J)};function b(N,v){let C=t.update(T);g.defines.VSM_SAMPLES!==N.blurSamples&&(g.defines.VSM_SAMPLES=N.blurSamples,d.defines.VSM_SAMPLES=N.blurSamples,g.needsUpdate=!0,d.needsUpdate=!0),N.mapPass===null?N.mapPass=new li(s.x,s.y,{format:tr,type:Oi}):(N.mapPass.width!==N.map.width||N.mapPass.height!==N.map.height)&&N.mapPass.setSize(N.map.width,N.map.height),g.uniforms.shadow_pass.value=N.map.depthTexture,g.uniforms.resolution.value.set(N.map.width,N.map.height),g.uniforms.radius.value=N.radius,i.setRenderTarget(N.mapPass),i.clear(),i.renderBufferDirect(v,null,C,g,T,null),d.uniforms.shadow_pass.value=N.mapPass.texture,d.uniforms.resolution.value.set(N.map.width,N.map.height),d.uniforms.radius.value=N.radius,i.setRenderTarget(N.map),i.clear(),i.renderBufferDirect(v,null,C,d,T,null)}function P(N,v,C,j){let W=null,J=C.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(J!==void 0)W=J;else if(W=C.isPointLight===!0?h:l,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let nt=W.uuid,st=v.uuid,V=u[nt];V===void 0&&(V={},u[nt]=V);let ht=V[st];ht===void 0&&(ht=W.clone(),V[st]=ht,v.addEventListener("dispose",D)),W=ht}if(W.visible=v.visible,W.wireframe=v.wireframe,j===ua?W.side=v.shadowSide!==null?v.shadowSide:v.side:W.side=v.shadowSide!==null?v.shadowSide:p[v.side],W.alphaMap=v.alphaMap,W.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,W.map=v.map,W.clipShadows=v.clipShadows,W.clippingPlanes=v.clippingPlanes,W.clipIntersection=v.clipIntersection,W.displacementMap=v.displacementMap,W.displacementScale=v.displacementScale,W.displacementBias=v.displacementBias,W.wireframeLinewidth=v.wireframeLinewidth,W.linewidth=v.linewidth,C.isPointLight===!0&&W.isMeshDistanceMaterial===!0){let nt=i.properties.get(W);nt.light=C}return W}function R(N,v,C,j,W,J){if(N.visible===!1)return;if(N.layers.test(W)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&J===ua)&&(!N.frustumCulled||N.intersectsFrustum(n))){N.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,N.matrixWorld);let V=t.update(N),ht=N.material;if(Array.isArray(ht)){let ft=V.groups;for(let lt=0,Tt=ft.length;lt<Tt;lt++){let dt=ft[lt],bt=ht[dt.materialIndex];if(bt&&bt.visible){let wt=P(N,bt,j,J);N.onBeforeShadow(i,N,v,C,V,wt,dt),i.renderBufferDirect(C,null,V,wt,N,dt),N.onAfterShadow(i,N,v,C,V,wt,dt)}}}else if(ht.visible){let ft=P(N,ht,j,J);N.onBeforeShadow(i,N,v,C,V,ft,null),i.renderBufferDirect(C,null,V,ft,N,null),N.onAfterShadow(i,N,v,C,V,ft,null)}}let st=N.children;for(let V=0,ht=st.length;V<ht;V++)R(st[V],v,C,j,W,J)}function D(N){N.target.removeEventListener("dispose",D);for(let C in u){let j=u[C],W=N.target.uuid;W in j&&(j[W].dispose(),delete j[W])}}}function Mv(i,t){function e(){let F=!1,it=new an,$=null,yt=new an(0,0,0,0);return{setMask:function(Ct){$!==Ct&&!F&&(i.colorMask(Ct,Ct,Ct,Ct),$=Ct)},setLocked:function(Ct){F=Ct},setClear:function(Ct,Bt,ie,Ae,Pt){Pt===!0&&(Ct*=Ae,Bt*=Ae,ie*=Ae),it.set(Ct,Bt,ie,Ae),yt.equals(it)===!1&&(i.clearColor(Ct,Bt,ie,Ae),yt.copy(it))},reset:function(){F=!1,$=null,yt.set(-1,0,0,0)}}}function n(){let F=!1,it=!1,$=null,yt=null,Ct=null;return{setReversed:function(Bt){if(it!==Bt){let ie=t.get("EXT_clip_control");Bt?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),it=Bt;let Ae=Ct;Ct=null,this.setClear(Ae)}},getReversed:function(){return it},setTest:function(Bt){Bt?Lt(i.DEPTH_TEST):ve(i.DEPTH_TEST)},setMask:function(Bt){$!==Bt&&!F&&(i.depthMask(Bt),$=Bt)},setFunc:function(Bt){if(it&&(Bt=ip[Bt]),yt!==Bt){switch(Bt){case El:i.depthFunc(i.NEVER);break;case wl:i.depthFunc(i.ALWAYS);break;case Tl:i.depthFunc(i.LESS);break;case $r:i.depthFunc(i.LEQUAL);break;case Al:i.depthFunc(i.EQUAL);break;case Rl:i.depthFunc(i.GEQUAL);break;case Cl:i.depthFunc(i.GREATER);break;case Pl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=Bt}},setLocked:function(Bt){F=Bt},setClear:function(Bt){Ct!==Bt&&(Ct=Bt,it&&(Bt=1-Bt),i.clearDepth(Bt))},reset:function(){F=!1,$=null,yt=null,Ct=null,it=!1}}}function s(){let F=!1,it=null,$=null,yt=null,Ct=null,Bt=null,ie=null,Ae=null,Pt=null;return{setTest:function(It){F||(It?Lt(i.STENCIL_TEST):ve(i.STENCIL_TEST))},setMask:function(It){it!==It&&!F&&(i.stencilMask(It),it=It)},setFunc:function(It,Yt,Ot){($!==It||yt!==Yt||Ct!==Ot)&&(i.stencilFunc(It,Yt,Ot),$=It,yt=Yt,Ct=Ot)},setOp:function(It,Yt,Ot){(Bt!==It||ie!==Yt||Ae!==Ot)&&(i.stencilOp(It,Yt,Ot),Bt=It,ie=Yt,Ae=Ot)},setLocked:function(It){F=It},setClear:function(It){Pt!==It&&(i.clearStencil(It),Pt=It)},reset:function(){F=!1,it=null,$=null,yt=null,Ct=null,Bt=null,ie=null,Ae=null,Pt=null}}}let r=new e,a=new n,l=new s,h={},u=new WeakMap,f={},p={},g={},d=new WeakMap,y=[],T=null,_=!1,x=null,b=null,P=null,R=null,D=null,N=null,v=null,C=new Ee(0,0,0),j=0,W=!1,J=null,nt=null,st=null,V=null,ht=null,ft=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),lt=!1,Tt=0,dt=i.getParameter(i.VERSION);dt.indexOf("WebGL")!==-1?(Tt=parseFloat(/^WebGL (\d)/.exec(dt)[1]),lt=Tt>=1):dt.indexOf("OpenGL ES")!==-1&&(Tt=parseFloat(/^OpenGL ES (\d)/.exec(dt)[1]),lt=Tt>=2);let bt=null,wt={},se=i.getParameter(i.SCISSOR_BOX),be=i.getParameter(i.VIEWPORT),_t=new an().fromArray(se),Zt=new an().fromArray(be);function ee(F,it,$,yt){let Ct=new Uint8Array(4),Bt=i.createTexture();i.bindTexture(F,Bt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ie=0;ie<$;ie++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,Ct):i.texImage2D(it+ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ct);return Bt}let Wt={};Wt[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),Wt[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Wt[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Wt[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Lt(i.DEPTH_TEST),a.setFunc($r),on(!1),Je(hu),Lt(i.CULL_FACE),kt(xr);function Lt(F){f[F]!==!0&&(i.enable(F),f[F]=!0)}function ve(F){f[F]!==!1&&(i.disable(F),f[F]=!1)}function cn(F,it){return g[F]!==it?(i.bindFramebuffer(F,it),g[F]=it,F===i.DRAW_FRAMEBUFFER&&(g[i.FRAMEBUFFER]=it),F===i.FRAMEBUFFER&&(g[i.DRAW_FRAMEBUFFER]=it),!0):!1}function jt(F,it){let $=y,yt=!1;if(F){$=d.get(it),$===void 0&&($=[],d.set(it,$));let Ct=F.textures;if($.length!==Ct.length||$[0]!==i.COLOR_ATTACHMENT0){for(let Bt=0,ie=Ct.length;Bt<ie;Bt++)$[Bt]=i.COLOR_ATTACHMENT0+Bt;$.length=Ct.length,yt=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,yt=!0);yt&&i.drawBuffers($)}function ge(F){return T!==F?(i.useProgram(F),T=F,!0):!1}let Ne={[_r]:i.FUNC_ADD,[wf]:i.FUNC_SUBTRACT,[Tf]:i.FUNC_REVERSE_SUBTRACT};Ne[Af]=i.MIN,Ne[Rf]=i.MAX;let _e={[Cf]:i.ZERO,[Pf]:i.ONE,[If]:i.SRC_COLOR,[pu]:i.SRC_ALPHA,[Ff]:i.SRC_ALPHA_SATURATE,[Uf]:i.DST_COLOR,[Nf]:i.DST_ALPHA,[Lf]:i.ONE_MINUS_SRC_COLOR,[mu]:i.ONE_MINUS_SRC_ALPHA,[Of]:i.ONE_MINUS_DST_COLOR,[Df]:i.ONE_MINUS_DST_ALPHA,[Bf]:i.CONSTANT_COLOR,[kf]:i.ONE_MINUS_CONSTANT_COLOR,[zf]:i.CONSTANT_ALPHA,[Hf]:i.ONE_MINUS_CONSTANT_ALPHA};function kt(F,it,$,yt,Ct,Bt,ie,Ae,Pt,It){if(F===xr){_===!0&&(ve(i.BLEND),_=!1);return}if(_===!1&&(Lt(i.BLEND),_=!0),F!==Ef){if(F!==x||It!==W){if((b!==_r||D!==_r)&&(i.blendEquation(i.FUNC_ADD),b=_r,D=_r),It)switch(F){case da:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case uu:i.blendFunc(i.ONE,i.ONE);break;case du:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Me("WebGLState: Invalid blending: ",F);break}else switch(F){case da:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case uu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case du:Me("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fu:Me("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Me("WebGLState: Invalid blending: ",F);break}P=null,R=null,N=null,v=null,C.set(0,0,0),j=0,x=F,W=It}return}Ct=Ct||it,Bt=Bt||$,ie=ie||yt,(it!==b||Ct!==D)&&(i.blendEquationSeparate(Ne[it],Ne[Ct]),b=it,D=Ct),($!==P||yt!==R||Bt!==N||ie!==v)&&(i.blendFuncSeparate(_e[$],_e[yt],_e[Bt],_e[ie]),P=$,R=yt,N=Bt,v=ie),(Ae.equals(C)===!1||Pt!==j)&&(i.blendColor(Ae.r,Ae.g,Ae.b,Pt),C.copy(Ae),j=Pt),x=F,W=!1}function xe(F,it){F.side===Yn?ve(i.CULL_FACE):Lt(i.CULL_FACE);let $=F.side===Rn;it&&($=!$),on($),F.blending===da&&F.transparent===!1?kt(xr):kt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let yt=F.stencilWrite;l.setTest(yt),yt&&(l.setMask(F.stencilWriteMask),l.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),l.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ke(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Lt(i.SAMPLE_ALPHA_TO_COVERAGE):ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function on(F){J!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),J=F)}function Je(F){F!==bf?(Lt(i.CULL_FACE),F!==nt&&(F===hu?i.cullFace(i.BACK):F===Sf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ve(i.CULL_FACE),nt=F}function Zn(F){F!==st&&(lt&&i.lineWidth(F),st=F)}function Ke(F,it,$){F?(Lt(i.POLYGON_OFFSET_FILL),(V!==it||ht!==$)&&(V=it,ht=$,a.getReversed()&&(it=-it,$=-$),i.polygonOffset(it,$))):ve(i.POLYGON_OFFSET_FILL)}function dn(F){F?Lt(i.SCISSOR_TEST):ve(i.SCISSOR_TEST)}function Cn(F){F===void 0&&(F=i.TEXTURE0+ft-1),bt!==F&&(i.activeTexture(F),bt=F)}function Gn(F,it,$){$===void 0&&(bt===null?$=i.TEXTURE0+ft-1:$=bt);let yt=wt[$];yt===void 0&&(yt={type:void 0,texture:void 0},wt[$]=yt),(yt.type!==F||yt.texture!==it)&&(bt!==$&&(i.activeTexture($),bt=$),i.bindTexture(F,it||Wt[F]),yt.type=F,yt.texture=it)}function z(){let F=wt[bt];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Vn(){try{i.compressedTexImage2D(...arguments)}catch(F){Me("WebGLState:",F)}}function re(){try{i.compressedTexImage3D(...arguments)}catch(F){Me("WebGLState:",F)}}function ye(){try{i.texSubImage2D(...arguments)}catch(F){Me("WebGLState:",F)}}function Dt(){try{i.texSubImage3D(...arguments)}catch(F){Me("WebGLState:",F)}}function Ye(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Me("WebGLState:",F)}}function ae(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Me("WebGLState:",F)}}function ue(){try{i.texStorage2D(...arguments)}catch(F){Me("WebGLState:",F)}}function L(){try{i.texStorage3D(...arguments)}catch(F){Me("WebGLState:",F)}}function S(){try{i.texImage2D(...arguments)}catch(F){Me("WebGLState:",F)}}function at(){try{i.texImage3D(...arguments)}catch(F){Me("WebGLState:",F)}}function At(F){return p[F]!==void 0?p[F]:i.getParameter(F)}function vt(F,it){p[F]!==it&&(i.pixelStorei(F,it),p[F]=it)}function Ut(F){_t.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),_t.copy(F))}function Xt(F){Zt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Zt.copy(F))}function mt(F,it){let $=u.get(it);$===void 0&&($=new WeakMap,u.set(it,$));let yt=$.get(F);yt===void 0&&(yt=i.getUniformBlockIndex(it,F.name),i.uniformBlockBinding(it,yt,yt),$.set(F,yt))}function xt(F,it,$){let Ct=u.get(it).get(F);h[Ct]!==$&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ct,$),h[Ct]=$)}function Ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},p={},bt=null,wt={},g={},h={},d=new WeakMap,y=[],T=null,_=!1,x=null,b=null,P=null,R=null,D=null,N=null,v=null,C=new Ee(0,0,0),j=0,W=!1,J=null,nt=null,st=null,V=null,ht=null,_t.set(0,0,i.canvas.width,i.canvas.height),Zt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:Lt,disable:ve,bindFramebuffer:cn,drawBuffers:jt,useProgram:ge,setBlending:kt,setMaterial:xe,setFlipSided:on,setCullFace:Je,setLineWidth:Zn,setPolygonOffset:Ke,setScissorTest:dn,activeTexture:Cn,bindTexture:Gn,unbindTexture:z,compressedTexImage2D:Vn,compressedTexImage3D:re,texImage2D:S,texImage3D:at,pixelStorei:vt,getParameter:At,updateUBOMapping:mt,uniformBlockBinding:xt,texStorage2D:ue,texStorage3D:L,texSubImage2D:ye,texSubImage3D:Dt,compressedTexSubImage2D:Ye,compressedTexSubImage3D:ae,scissor:Ut,viewport:Xt,reset:Ht}}function bv(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new te,f=new WeakMap,p=new Set,g,d=new WeakMap,y=new Set,T=new FinalizationRegistry(L=>y.delete(L)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,S){return _?new OffscreenCanvas(L,S):to("canvas")}function b(L,S,at){let At=1,vt=ue(L);if((vt.width>at||vt.height>at)&&(At=at/Math.max(vt.width,vt.height)),At<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Ut=Math.floor(At*vt.width),Xt=Math.floor(At*vt.height);g===void 0&&(g=x(Ut,Xt));let mt=S?x(Ut,Xt):g;return mt.width=Ut,mt.height=Xt,mt.getContext("2d").drawImage(L,0,0,Ut,Xt),me("WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+Ut+"x"+Xt+")."),mt}else return"data"in L&&me("WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),L;return L}function P(L){return L.generateMipmaps}function R(L){i.generateMipmap(L)}function D(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function N(L,S,at,At,vt,Ut=!1){if(L!==null){if(i[L]!==void 0)return i[L];me("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Xt;At&&(Xt=t.get("EXT_texture_norm16"),Xt||me("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let mt=S;if(S===i.RED&&(at===i.FLOAT&&(mt=i.R32F),at===i.HALF_FLOAT&&(mt=i.R16F),at===i.UNSIGNED_BYTE&&(mt=i.R8),at===i.UNSIGNED_SHORT&&Xt&&(mt=Xt.R16_EXT),at===i.SHORT&&Xt&&(mt=Xt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(at===i.UNSIGNED_BYTE&&(mt=i.R8UI),at===i.UNSIGNED_SHORT&&(mt=i.R16UI),at===i.UNSIGNED_INT&&(mt=i.R32UI),at===i.BYTE&&(mt=i.R8I),at===i.SHORT&&(mt=i.R16I),at===i.INT&&(mt=i.R32I)),S===i.RG&&(at===i.FLOAT&&(mt=i.RG32F),at===i.HALF_FLOAT&&(mt=i.RG16F),at===i.UNSIGNED_BYTE&&(mt=i.RG8),at===i.UNSIGNED_SHORT&&Xt&&(mt=Xt.RG16_EXT),at===i.SHORT&&Xt&&(mt=Xt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(at===i.UNSIGNED_BYTE&&(mt=i.RG8UI),at===i.UNSIGNED_SHORT&&(mt=i.RG16UI),at===i.UNSIGNED_INT&&(mt=i.RG32UI),at===i.BYTE&&(mt=i.RG8I),at===i.SHORT&&(mt=i.RG16I),at===i.INT&&(mt=i.RG32I)),S===i.RGB_INTEGER&&(at===i.UNSIGNED_BYTE&&(mt=i.RGB8UI),at===i.UNSIGNED_SHORT&&(mt=i.RGB16UI),at===i.UNSIGNED_INT&&(mt=i.RGB32UI),at===i.BYTE&&(mt=i.RGB8I),at===i.SHORT&&(mt=i.RGB16I),at===i.INT&&(mt=i.RGB32I)),S===i.RGBA_INTEGER&&(at===i.UNSIGNED_BYTE&&(mt=i.RGBA8UI),at===i.UNSIGNED_SHORT&&(mt=i.RGBA16UI),at===i.UNSIGNED_INT&&(mt=i.RGBA32UI),at===i.BYTE&&(mt=i.RGBA8I),at===i.SHORT&&(mt=i.RGBA16I),at===i.INT&&(mt=i.RGBA32I)),S===i.RGB&&(at===i.UNSIGNED_SHORT&&Xt&&(mt=Xt.RGB16_EXT),at===i.SHORT&&Xt&&(mt=Xt.RGB16_SNORM_EXT),at===i.UNSIGNED_INT_5_9_9_9_REV&&(mt=i.RGB9_E5),at===i.UNSIGNED_INT_10F_11F_11F_REV&&(mt=i.R11F_G11F_B10F)),S===i.RGBA){let xt=Ut?Qa:De.getTransfer(vt);at===i.FLOAT&&(mt=i.RGBA32F),at===i.HALF_FLOAT&&(mt=i.RGBA16F),at===i.UNSIGNED_BYTE&&(mt=xt===Ge?i.SRGB8_ALPHA8:i.RGBA8),at===i.UNSIGNED_SHORT&&Xt&&(mt=Xt.RGBA16_EXT),at===i.SHORT&&Xt&&(mt=Xt.RGBA16_SNORM_EXT),at===i.UNSIGNED_SHORT_4_4_4_4&&(mt=i.RGBA4),at===i.UNSIGNED_SHORT_5_5_5_1&&(mt=i.RGB5_A1)}return(mt===i.R16F||mt===i.R32F||mt===i.RG16F||mt===i.RG32F||mt===i.RGBA16F||mt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),mt}function v(L,S){let at;return L?S===null||S===Ui||S===vr?at=i.DEPTH24_STENCIL8:S===Si?at=i.DEPTH32F_STENCIL8:S===pa&&(at=i.DEPTH24_STENCIL8,me("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ui||S===vr?at=i.DEPTH_COMPONENT24:S===Si?at=i.DEPTH_COMPONENT32F:S===pa&&(at=i.DEPTH_COMPONENT16),at}function C(L,S){return P(L)===!0||L.isFramebufferTexture&&L.minFilter!==xn&&L.minFilter!==Xn?Math.log2(Math.max(S.width,S.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?S.mipmaps.length:1}function j(L){let S=new WeakRef(L);n.get(L).__ref=S,y.add(S),T.register(L,S,S)}function W(L){let S=n.get(L).__ref;S!==void 0&&(y.delete(S),T.unregister(S))}function J(L){st(L.target)}function nt(L){V(L.target)}function st(L){L.removeEventListener("dispose",J),W(L),ft(L),L.isVideoTexture&&f.delete(L),L.isHTMLTexture&&p.delete(L)}function V(L){L.removeEventListener("dispose",nt),W(L),Tt(L)}function ht(){for(let L of y){let S=L.deref();S!==void 0&&(S.isRenderTarget===!0?V(S):st(S))}y.clear(),p.clear()}function ft(L){let S=n.get(L);if(S.__webglInit===void 0)return;let at=L.source,At=d.get(at);if(At){let vt=At[S.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&lt(L),Object.keys(At).length===0&&d.delete(at)}n.remove(L)}function lt(L){let S=n.get(L);i.deleteTexture(S.__webglTexture);let at=L.source,At=d.get(at);delete At[S.__cacheKey],a.memory.textures--}function Tt(L){let S=n.get(L);S.__depthDisposeCallback&&S.__depthDisposeCallback();let at=L.depthTexture;if(at&&at.renderTarget===L&&st(at),L.isWebGLCubeRenderTarget)for(let vt=0;vt<6;vt++){if(Array.isArray(S.__webglFramebuffer[vt]))for(let Ut=0;Ut<S.__webglFramebuffer[vt].length;Ut++)i.deleteFramebuffer(S.__webglFramebuffer[vt][Ut]);else i.deleteFramebuffer(S.__webglFramebuffer[vt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[vt])}else{if(Array.isArray(S.__webglFramebuffer))for(let vt=0;vt<S.__webglFramebuffer.length;vt++)i.deleteFramebuffer(S.__webglFramebuffer[vt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let vt=0;vt<S.__webglColorRenderbuffer.length;vt++)S.__webglColorRenderbuffer[vt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[vt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let At=L.textures;for(let vt=0,Ut=At.length;vt<Ut;vt++){let Xt=n.get(At[vt]);Xt.__webglTexture&&(i.deleteTexture(Xt.__webglTexture),a.memory.textures--),n.remove(At[vt])}n.remove(L)}let dt=0;function bt(){dt=0}function wt(){return dt}function se(L){dt=L}function be(){let L=dt;return L>=s.maxTextures&&me("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),dt+=1,L}function _t(L){let S=[];return S.push(L.wrapS),S.push(L.wrapT),S.push(L.wrapR||0),S.push(L.magFilter),S.push(L.minFilter),S.push(L.anisotropy),S.push(L.internalFormat),S.push(L.format),S.push(L.type),S.push(L.generateMipmaps),S.push(L.mipmapsAutoUpdate),S.push(L.premultiplyAlpha),S.push(L.flipY),S.push(L.unpackAlignment),S.push(L.colorSpace),S.join()}function Zt(L,S){let at=n.get(L);if(L.isVideoTexture&&Ye(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&at.__version!==L.version){let At=L.image;if(At===null)me("WebGLRenderer: Texture marked for update but no image data found.");else if(At.complete===!1)me("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(at,L,S);return}}else L.isExternalTexture&&(at.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,at.__webglTexture,i.TEXTURE0+S)}function ee(L,S){let at=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&at.__version!==L.version){xe(at,L,S);return}else L.isExternalTexture&&(at.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,at.__webglTexture,i.TEXTURE0+S)}function Wt(L,S){let at=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&at.__version!==L.version){xe(at,L,S);return}e.bindTexture(i.TEXTURE_3D,at.__webglTexture,i.TEXTURE0+S)}function Lt(L,S){let at=n.get(L);if(L.version>0&&at.__version!==L.version){on(at,L,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture,i.TEXTURE0+S)}let ve={[Il]:i.REPEAT,[Xi]:i.CLAMP_TO_EDGE,[Ll]:i.MIRRORED_REPEAT},cn={[xn]:i.NEAREST,[Wf]:i.NEAREST_MIPMAP_NEAREST,[vo]:i.NEAREST_MIPMAP_LINEAR,[Xn]:i.LINEAR,[dc]:i.LINEAR_MIPMAP_NEAREST,[gs]:i.LINEAR_MIPMAP_LINEAR},jt={[Zf]:i.NEVER,[Lu]:i.ALWAYS,[Jf]:i.LESS,[Pu]:i.LEQUAL,[Kf]:i.EQUAL,[Iu]:i.GEQUAL,[$f]:i.GREATER,[jf]:i.NOTEQUAL};function ge(L,S){if(S.type===Si&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Xn||S.magFilter===dc||S.magFilter===vo||S.magFilter===gs||S.minFilter===Xn||S.minFilter===dc||S.minFilter===vo||S.minFilter===gs)&&me("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,ve[S.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,ve[S.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,ve[S.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,cn[S.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,cn[S.minFilter]),S.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,jt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===xn||S.minFilter!==vo&&S.minFilter!==gs||S.type===Si&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ne(L,S){let at=!1;L.__webglInit===void 0&&(L.__webglInit=!0,S.addEventListener("dispose",J),j(S));let At=S.source,vt=d.get(At);vt===void 0&&(vt={},d.set(At,vt));let Ut=_t(S);if(Ut!==L.__cacheKey){vt[Ut]===void 0&&(vt[Ut]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,at=!0),vt[Ut].usedTimes++;let Xt=vt[L.__cacheKey];Xt!==void 0&&(vt[L.__cacheKey].usedTimes--,Xt.usedTimes===0&&lt(S)),L.__cacheKey=Ut,L.__webglTexture=vt[Ut].texture}return at}function _e(L,S,at){return Math.floor(Math.floor(L/at)/S)}function kt(L,S,at,At){let Ut=L.updateRanges;if(Ut.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,at,At,S.data);else{Ut.sort((F,it)=>F.start-it.start);let Xt=0;for(let F=1;F<Ut.length;F++){let it=Ut[Xt],$=Ut[F],yt=it.start+it.count,Ct=_e($.start,S.width,4),Bt=_e(it.start,S.width,4);$.start<=yt+1&&Ct===Bt&&_e($.start+$.count-1,S.width,4)===Ct?it.count=Math.max(it.count,$.start+$.count-it.start):(++Xt,Ut[Xt]=$)}Ut.length=Xt+1;let mt=e.getParameter(i.UNPACK_ROW_LENGTH),xt=e.getParameter(i.UNPACK_SKIP_PIXELS),Ht=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let F=0,it=Ut.length;F<it;F++){let $=Ut[F],yt=Math.floor($.start/4),Ct=Math.ceil($.count/4),Bt=yt%S.width,ie=Math.floor(yt/S.width),Ae=Ct,Pt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Bt),e.pixelStorei(i.UNPACK_SKIP_ROWS,ie),e.texSubImage2D(i.TEXTURE_2D,0,Bt,ie,Ae,Pt,at,At,S.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,mt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ht)}}function xe(L,S,at){let At=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(At=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(At=i.TEXTURE_3D);let vt=Ne(L,S),Ut=S.source;e.bindTexture(At,L.__webglTexture,i.TEXTURE0+at);let Xt=n.get(Ut);if(Ut.version!==Xt.__version||vt===!0){if(e.activeTexture(i.TEXTURE0+at),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let Pt=De.getPrimaries(De.workingColorSpace),It=S.colorSpace===_s?null:De.getPrimaries(S.colorSpace),Yt=S.colorSpace===_s||Pt===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let xt=b(S.image,!1,s.maxTextureSize);xt=ae(S,xt);let Ht=r.convert(S.format,S.colorSpace),F=r.convert(S.type),it=N(S.internalFormat,Ht,F,S.normalized,S.colorSpace,S.isVideoTexture);ge(At,S);let $,yt=S.mipmaps,Ct=S.isVideoTexture!==!0,Bt=Xt.__version===void 0||vt===!0,ie=Ut.dataReady,Ae=C(S,xt);if(S.isDepthTexture)it=v(S.format===xs,S.type),Bt&&(Ct?e.texStorage2D(i.TEXTURE_2D,1,it,xt.width,xt.height):e.texImage2D(i.TEXTURE_2D,0,it,xt.width,xt.height,0,Ht,F,null));else if(S.isDataTexture)if(yt.length>0){Ct&&Bt&&e.texStorage2D(i.TEXTURE_2D,Ae,it,yt[0].width,yt[0].height);for(let Pt=0,It=yt.length;Pt<It;Pt++)$=yt[Pt],Ct?ie&&e.texSubImage2D(i.TEXTURE_2D,Pt,0,0,$.width,$.height,Ht,F,$.data):e.texImage2D(i.TEXTURE_2D,Pt,it,$.width,$.height,0,Ht,F,$.data);S.generateMipmaps=!1}else Ct?(Bt&&e.texStorage2D(i.TEXTURE_2D,Ae,it,xt.width,xt.height),ie&&kt(S,xt,Ht,F)):e.texImage2D(i.TEXTURE_2D,0,it,xt.width,xt.height,0,Ht,F,xt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ct&&Bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,it,yt[0].width,yt[0].height,xt.depth);for(let Pt=0,It=yt.length;Pt<It;Pt++)if($=yt[Pt],S.format!==Fi)if(Ht!==null)if(Ct){if(ie)if(S.layerUpdates.size>0){let Yt=Vu($.width,$.height,S.format,S.type);for(let Ot of S.layerUpdates){let Fe=$.data.subarray(Ot*Yt/$.data.BYTES_PER_ELEMENT,(Ot+1)*Yt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Pt,0,0,Ot,$.width,$.height,1,Ht,Fe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Pt,0,0,0,$.width,$.height,xt.depth,Ht,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Pt,it,$.width,$.height,xt.depth,0,$.data,0,0);else me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ct?ie&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Pt,0,0,0,$.width,$.height,xt.depth,Ht,F,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Pt,it,$.width,$.height,xt.depth,0,Ht,F,$.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Ct&&Bt&&e.texStorage2D(i.TEXTURE_2D,Ae,it,yt[0].width,yt[0].height);for(let Pt=0,It=yt.length;Pt<It;Pt++)$=yt[Pt],S.format!==Fi?Ht!==null?Ct?ie&&e.compressedTexSubImage2D(i.TEXTURE_2D,Pt,0,0,$.width,$.height,Ht,$.data):e.compressedTexImage2D(i.TEXTURE_2D,Pt,it,$.width,$.height,0,$.data):me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?ie&&e.texSubImage2D(i.TEXTURE_2D,Pt,0,0,$.width,$.height,Ht,F,$.data):e.texImage2D(i.TEXTURE_2D,Pt,it,$.width,$.height,0,Ht,F,$.data)}else if(S.isDataArrayTexture)if(Ct){if(Bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,it,xt.width,xt.height,xt.depth),ie)if(S.layerUpdates.size>0){let Pt=Vu(xt.width,xt.height,S.format,S.type);for(let It of S.layerUpdates){let Yt=xt.data.subarray(It*Pt/xt.data.BYTES_PER_ELEMENT,(It+1)*Pt/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,It,xt.width,xt.height,1,Ht,F,Yt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Ht,F,xt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,it,xt.width,xt.height,xt.depth,0,Ht,F,xt.data);else if(S.isData3DTexture)Ct?(Bt&&e.texStorage3D(i.TEXTURE_3D,Ae,it,xt.width,xt.height,xt.depth),ie&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Ht,F,xt.data)):e.texImage3D(i.TEXTURE_3D,0,it,xt.width,xt.height,xt.depth,0,Ht,F,xt.data);else if(S.isFramebufferTexture){if(Bt)if(Ct)e.texStorage2D(i.TEXTURE_2D,Ae,it,xt.width,xt.height);else{let Pt=xt.width,It=xt.height;for(let Yt=0;Yt<Ae;Yt++)e.texImage2D(i.TEXTURE_2D,Yt,it,Pt,It,0,Ht,F,null),Pt>>=1,It>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let Pt=i.canvas;if(Pt.hasAttribute("layoutsubtree")||Pt.setAttribute("layoutsubtree","true"),xt.parentNode!==Pt){Pt.appendChild(xt),p.add(S),Pt.onpaint=It=>{let Yt=It.changedElements;for(let Ot of p)Yt.includes(Ot.image)&&(Ot.needsUpdate=!0)},Pt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,xt);else{let Yt=i.RGBA,Ot=i.RGBA,Fe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Yt,Ot,Fe,xt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(yt.length>0){if(Ct&&Bt){let Pt=ue(yt[0]);e.texStorage2D(i.TEXTURE_2D,Ae,it,Pt.width,Pt.height)}for(let Pt=0,It=yt.length;Pt<It;Pt++)$=yt[Pt],Ct?ie&&e.texSubImage2D(i.TEXTURE_2D,Pt,0,0,Ht,F,$):e.texImage2D(i.TEXTURE_2D,Pt,it,Ht,F,$);S.generateMipmaps=!1}else if(Ct){if(Bt){let Pt=ue(xt);e.texStorage2D(i.TEXTURE_2D,Ae,it,Pt.width,Pt.height)}ie&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ht,F,xt)}else e.texImage2D(i.TEXTURE_2D,0,it,Ht,F,xt);P(S)&&S.mipmapsAutoUpdate===!0&&R(At),Xt.__version=Ut.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function on(L,S,at){if(S.image.length!==6)return;let At=Ne(L,S),vt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+at);let Ut=n.get(vt);if(vt.version!==Ut.__version||At===!0){e.activeTexture(i.TEXTURE0+at);let Xt=De.getPrimaries(De.workingColorSpace),mt=S.colorSpace===_s?null:De.getPrimaries(S.colorSpace),xt=S.colorSpace===_s||Xt===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let Ht=S.isCompressedTexture||S.image[0].isCompressedTexture,F=S.image[0]&&S.image[0].isDataTexture,it=[];for(let Ot=0;Ot<6;Ot++)!Ht&&!F?it[Ot]=b(S.image[Ot],!0,s.maxCubemapSize):it[Ot]=F?S.image[Ot].image:S.image[Ot],it[Ot]=ae(S,it[Ot]);let $=it[0],yt=r.convert(S.format,S.colorSpace),Ct=r.convert(S.type),Bt=N(S.internalFormat,yt,Ct,S.normalized,S.colorSpace),ie=S.isVideoTexture!==!0,Ae=Ut.__version===void 0||At===!0,Pt=vt.dataReady,It=C(S,$);ge(i.TEXTURE_CUBE_MAP,S);let Yt;if(S.isDepthTexture){if(Bt=v(S.format===xs,S.type),Ae)if(ie)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Bt,$.width,$.height);else for(let Ot=0;Ot<6;Ot++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Bt,$.width,$.height,0,yt,Ct,null)}else if(Ht){ie&&Ae&&e.texStorage2D(i.TEXTURE_CUBE_MAP,It,Bt,$.width,$.height);for(let Ot=0;Ot<6;Ot++){Yt=it[Ot].mipmaps;for(let Fe=0;Fe<Yt.length;Fe++){let $e=Yt[Fe];S.format!==Fi?yt!==null?ie?Pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Fe,0,0,$e.width,$e.height,yt,$e.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Fe,Bt,$e.width,$e.height,0,$e.data):me("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ie?Pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Fe,0,0,$e.width,$e.height,yt,Ct,$e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Fe,Bt,$e.width,$e.height,0,yt,Ct,$e.data)}}}else{if(Yt=S.mipmaps,ie&&Ae){Yt.length>0&&It++;let Ot=ue(it[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,It,Bt,Ot.width,Ot.height)}for(let Ot=0;Ot<6;Ot++)if(F){ie?Pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,it[Ot].width,it[Ot].height,yt,Ct,it[Ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Bt,it[Ot].width,it[Ot].height,0,yt,Ct,it[Ot].data);for(let Fe=0;Fe<Yt.length;Fe++){let en=Yt[Fe].image[Ot].image;ie?Pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Fe+1,0,0,en.width,en.height,yt,Ct,en.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Fe+1,Bt,en.width,en.height,0,yt,Ct,en.data)}}else{ie?Pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,yt,Ct,it[Ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Bt,yt,Ct,it[Ot]);for(let Fe=0;Fe<Yt.length;Fe++){let $e=Yt[Fe];ie?Pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Fe+1,0,0,yt,Ct,$e.image[Ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Fe+1,Bt,yt,Ct,$e.image[Ot])}}}P(S)&&S.mipmapsAutoUpdate===!0&&R(i.TEXTURE_CUBE_MAP),Ut.__version=vt.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function Je(L,S,at,At,vt,Ut){let Xt=r.convert(at.format,at.colorSpace),mt=r.convert(at.type),xt=N(at.internalFormat,Xt,mt,at.normalized,at.colorSpace),Ht=n.get(S),F=n.get(at);if(F.__renderTarget=S,!Ht.__hasExternalTextures){let it=Math.max(1,S.width>>Ut),$=Math.max(1,S.height>>Ut);vt===i.TEXTURE_3D||vt===i.TEXTURE_2D_ARRAY?e.texImage3D(vt,Ut,xt,it,$,S.depth,0,Xt,mt,null):e.texImage2D(vt,Ut,xt,it,$,0,Xt,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),Dt(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,At,vt,F.__webglTexture,0,ye(S)):(vt===i.TEXTURE_2D||vt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,At,vt,F.__webglTexture,Ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zn(L,S,at){if(i.bindRenderbuffer(i.RENDERBUFFER,L),S.depthBuffer){let At=S.depthTexture,vt=At&&At.isDepthTexture?At.type:null,Ut=v(S.stencilBuffer,vt),Xt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Dt(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(S),Ut,S.width,S.height):at?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(S),Ut,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ut,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Xt,i.RENDERBUFFER,L)}else{let At=S.textures;for(let vt=0;vt<At.length;vt++){let Ut=At[vt],Xt=r.convert(Ut.format,Ut.colorSpace),mt=r.convert(Ut.type),xt=N(Ut.internalFormat,Xt,mt,Ut.normalized,Ut.colorSpace);Dt(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(S),xt,S.width,S.height):at?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(S),xt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,xt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ke(L,S,at){let At=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let vt=n.get(S.depthTexture);vt.__renderTarget=S;let Ut=At?S.depthTexture.image[0]:S.depthTexture.image;(!vt.__webglTexture||Ut.width!==S.width||Ut.height!==S.height)&&(Ut.width=S.width,Ut.height=S.height,S.depthTexture.needsUpdate=!0),At?Lt(S.depthTexture,0):Zt(S.depthTexture,0);let Xt=vt.__webglTexture,mt=ye(S),xt=At?i.TEXTURE_CUBE_MAP_POSITIVE_X+at:i.TEXTURE_2D,Ht=S.depthTexture.format===xs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===cs)Dt(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ht,xt,Xt,0,mt):i.framebufferTexture2D(i.FRAMEBUFFER,Ht,xt,Xt,0);else if(S.depthTexture.format===xs)Dt(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ht,xt,Xt,0,mt):i.framebufferTexture2D(i.FRAMEBUFFER,Ht,xt,Xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dn(L){let S=n.get(L),at=L.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==L.depthTexture){let At=L.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),At){let vt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,At.removeEventListener("dispose",vt)};At.addEventListener("dispose",vt),S.__depthDisposeCallback=vt}S.__boundDepthTexture=At}if(L.depthTexture&&!S.__autoAllocateDepthBuffer)if(at)for(let At=0;At<6;At++)Ke(S.__webglFramebuffer[At],L,At);else L.texture.mipmaps.length>0?Ke(S.__webglFramebuffer[0],L,0):Ke(S.__webglFramebuffer,L,0);else if(at){S.__webglDepthbuffer=[];for(let At=0;At<6;At++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[At]),S.__webglDepthbuffer[At]===void 0)S.__webglDepthbuffer[At]=i.createRenderbuffer(),Zn(S.__webglDepthbuffer[At],L,!1);else{let vt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=S.__webglDepthbuffer[At];i.bindRenderbuffer(i.RENDERBUFFER,Ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,Ut)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Zn(S.__webglDepthbuffer,L,!1);else{let vt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,Ut)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Cn(L,S,at){let At=n.get(L);S!==void 0&&Je(At.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),at!==void 0&&dn(L)}function Gn(L){let S=L.texture,at=n.get(L),At=n.get(S);L.addEventListener("dispose",nt),j(L);let vt=L.textures,Ut=L.isWebGLCubeRenderTarget===!0,Xt=vt.length>1;if(Xt||(At.__webglTexture===void 0&&(At.__webglTexture=i.createTexture()),At.__version=S.version,a.memory.textures++),Ut){at.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(S.mipmaps.length>0){at.__webglFramebuffer[mt]=[];for(let xt=0;xt<S.mipmaps.length;xt++)at.__webglFramebuffer[mt][xt]=i.createFramebuffer()}else at.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(S.mipmaps.length>0){at.__webglFramebuffer=[];for(let mt=0;mt<S.mipmaps.length;mt++)at.__webglFramebuffer[mt]=i.createFramebuffer()}else at.__webglFramebuffer=i.createFramebuffer();if(Xt)for(let mt=0,xt=vt.length;mt<xt;mt++){let Ht=n.get(vt[mt]);Ht.__webglTexture===void 0&&(Ht.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&Dt(L)===!1){at.__webglMultisampledFramebuffer=i.createFramebuffer(),at.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let mt=0;mt<vt.length;mt++){let xt=vt[mt];at.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,at.__webglColorRenderbuffer[mt]);let Ht=r.convert(xt.format,xt.colorSpace),F=r.convert(xt.type),it=N(xt.internalFormat,Ht,F,xt.normalized,xt.colorSpace,L.isXRRenderTarget===!0),$=ye(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,it,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,at.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(at.__webglDepthRenderbuffer=i.createRenderbuffer(),Zn(at.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ut){e.bindTexture(i.TEXTURE_CUBE_MAP,At.__webglTexture),ge(i.TEXTURE_CUBE_MAP,S);for(let mt=0;mt<6;mt++)if(S.mipmaps.length>0)for(let xt=0;xt<S.mipmaps.length;xt++)Je(at.__webglFramebuffer[mt][xt],L,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,xt);else Je(at.__webglFramebuffer[mt],L,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);P(S)?R(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(Xt){for(let mt=0,xt=vt.length;mt<xt;mt++){let Ht=vt[mt],F=n.get(Ht),it=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(it=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,F.__webglTexture),ge(it,Ht),Je(at.__webglFramebuffer,L,Ht,i.COLOR_ATTACHMENT0+mt,it,0),P(Ht)&&R(it)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(mt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,At.__webglTexture),ge(mt,S),S.mipmaps.length>0)for(let xt=0;xt<S.mipmaps.length;xt++)Je(at.__webglFramebuffer[xt],L,S,i.COLOR_ATTACHMENT0,mt,xt);else Je(at.__webglFramebuffer,L,S,i.COLOR_ATTACHMENT0,mt,0);P(S)?R(mt):S.mipmaps.length>0&&i.texParameteri(mt,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&dn(L)}function z(L){let S=L.textures;for(let at=0,At=S.length;at<At;at++){let vt=S[at];if(P(vt)&&vt.mipmapsAutoUpdate===!0){let Ut=D(L),Xt=n.get(vt).__webglTexture;e.bindTexture(Ut,Xt),R(Ut),e.unbindTexture()}}}let Vn=[];function re(L){if(L.samples>0){if(Dt(L)===!1){let S=L.textures,at=L.width,At=L.height,vt=i.COLOR_BUFFER_BIT,Ut=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Xt=n.get(L),mt=S.length>1;if(mt)for(let Ht=0;Ht<S.length;Ht++)e.bindFramebuffer(i.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let Ht=0;Ht<S.length;Ht++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(vt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(vt|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Xt.__webglColorRenderbuffer[Ht]);let F=n.get(S[Ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,at,At,0,0,at,At,vt,i.NEAREST),h===!0&&(Vn.length=0,Vn.push(i.COLOR_ATTACHMENT0+Ht),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Vn.push(Ut),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Vn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let Ht=0;Ht<S.length;Ht++){e.bindFramebuffer(i.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.RENDERBUFFER,Xt.__webglColorRenderbuffer[Ht]);let F=n.get(S[Ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.TEXTURE_2D,F,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&h){let S=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ye(L){return Math.min(s.maxSamples,L.samples)}function Dt(L){let S=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ye(L){let S=a.render.frame;f.get(L)!==S&&(f.set(L,S),L.update())}function ae(L,S){let at=L.colorSpace,At=L.format,vt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||at!==ja&&at!==_s&&(De.getTransfer(at)===Ge?(At!==Fi||vt!==jn)&&me("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Me("WebGLTextures: Unsupported texture color space:",at)),S}function ue(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(u.width=L.naturalWidth||L.width,u.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(u.width=L.displayWidth,u.height=L.displayHeight):(u.width=L.width,u.height=L.height),u}this.allocateTextureUnit=be,this.resetTextureUnits=bt,this.getTextureUnits=wt,this.setTextureUnits=se,this.setTexture2D=Zt,this.setTexture2DArray=ee,this.setTexture3D=Wt,this.setTextureCube=Lt,this.rebindTextures=Cn,this.setupRenderTarget=Gn,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=dn,this.setupFrameBufferTexture=Je,this.useMultisampledRTT=Dt,this.dispose=ht}function Sv(i,t){function e(n,s=_s){let r,a=De.getTransfer(s);if(n===jn)return i.UNSIGNED_BYTE;if(n===pc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===mc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Tu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Au)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Eu)return i.BYTE;if(n===wu)return i.SHORT;if(n===pa)return i.UNSIGNED_SHORT;if(n===fc)return i.INT;if(n===Ui)return i.UNSIGNED_INT;if(n===Si)return i.FLOAT;if(n===Oi)return i.HALF_FLOAT;if(n===Ru)return i.ALPHA;if(n===Cu)return i.RGB;if(n===Fi)return i.RGBA;if(n===cs)return i.DEPTH_COMPONENT;if(n===xs)return i.DEPTH_STENCIL;if(n===gc)return i.RED;if(n===xc)return i.RED_INTEGER;if(n===tr)return i.RG;if(n===_c)return i.RG_INTEGER;if(n===yc)return i.RGBA_INTEGER;if(n===Mo||n===bo||n===So||n===Eo)if(a===Ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vc||n===Mc||n===bc||n===Sc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ec||n===wc||n===Tc||n===Ac||n===Rc||n===wo||n===Cc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ec||n===wc)return a===Ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ac)return r.COMPRESSED_R11_EAC;if(n===Rc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===wo)return r.COMPRESSED_RG11_EAC;if(n===Cc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Pc||n===Ic||n===Lc||n===Nc||n===Dc||n===Uc||n===Oc||n===Fc||n===Bc||n===kc||n===zc||n===Hc||n===Gc||n===Vc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Pc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ic)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wc||n===Xc||n===qc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Wc)return a===Ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yc||n===Zc||n===To||n===Jc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===To)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ev=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wv=`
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

}`,ju=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new co(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new bi({vertexShader:Ev,fragmentShader:wv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new ps(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qu=class extends Ni{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",h=1,u=null,f=null,p=null,g=null,d=null,y=null,T=typeof XRWebGLBinding<"u",_=new ju,x={},b=e.getContextAttributes(),P=null,R=null,D=[],N=[],v=new te,C=null,j=null,W=new Wn;W.viewport=new an;let J=new Wn;J.viewport=new an;let nt=[W,J],st=new oc,V=null,ht=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(_t){let Zt=D[_t];return Zt===void 0&&(Zt=new ia,D[_t]=Zt),Zt.getTargetRaySpace()},this.getControllerGrip=function(_t){let Zt=D[_t];return Zt===void 0&&(Zt=new ia,D[_t]=Zt),Zt.getGripSpace()},this.getHand=function(_t){let Zt=D[_t];return Zt===void 0&&(Zt=new ia,D[_t]=Zt),Zt.getHandSpace()};function ft(_t){let Zt=N.indexOf(_t.inputSource);if(Zt===-1)return;let ee=D[Zt];ee!==void 0&&(ee.update(_t.inputSource,_t.frame,u||a),ee.dispatchEvent({type:_t.type,data:_t.inputSource}))}function lt(){s.removeEventListener("select",ft),s.removeEventListener("selectstart",ft),s.removeEventListener("selectend",ft),s.removeEventListener("squeeze",ft),s.removeEventListener("squeezestart",ft),s.removeEventListener("squeezeend",ft),s.removeEventListener("end",lt),s.removeEventListener("inputsourceschange",Tt);for(let _t=0;_t<D.length;_t++){let Zt=N[_t];Zt!==null&&(N[_t]=null,D[_t].disconnect(Zt))}V=null,ht=null,_.reset();for(let _t in x)delete x[_t];if(t.setRenderTarget(P),d=null,g=null,p=null,s=null,R=null,be.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(v.width,v.height,!1),j!==null){let _t=j.camera;_t.fov=j.fov,_t.zoom=j.zoom,_t.updateProjectionMatrix(),j=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(_t){r=_t,n.isPresenting===!0&&me("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(_t){l=_t,n.isPresenting===!0&&me("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(_t){u=_t},this.getBaseLayer=function(){return g!==null?g:d},this.getBinding=function(){return p===null&&T&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(_t){if(s=_t,s!==null){if(P=t.getRenderTarget(),s.addEventListener("select",ft),s.addEventListener("selectstart",ft),s.addEventListener("selectend",ft),s.addEventListener("squeeze",ft),s.addEventListener("squeezestart",ft),s.addEventListener("squeezeend",ft),s.addEventListener("end",lt),s.addEventListener("inputsourceschange",Tt),b.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(v),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,Wt=null,Lt=null;b.depth&&(Lt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ee=b.stencil?xs:cs,Wt=b.stencil?vr:Ui);let ve={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:r};p=this.getBinding(),g=p.createProjectionLayer(ve),s.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),R=new li(g.textureWidth,g.textureHeight,{format:Fi,type:jn,depthTexture:new fs(g.textureWidth,g.textureHeight,Wt,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let ee={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ee),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),R=new li(d.framebufferWidth,d.framebufferHeight,{format:Fi,type:jn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(h),u=null,a=await s.requestReferenceSpace(l),be.setContext(s),be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Tt(_t){for(let Zt=0;Zt<_t.removed.length;Zt++){let ee=_t.removed[Zt],Wt=N.indexOf(ee);Wt>=0&&(N[Wt]=null,D[Wt].disconnect(ee))}for(let Zt=0;Zt<_t.added.length;Zt++){let ee=_t.added[Zt],Wt=N.indexOf(ee);if(Wt===-1){for(let ve=0;ve<D.length;ve++)if(ve>=N.length){N.push(ee),Wt=ve;break}else if(N[ve]===null){N[ve]=ee,Wt=ve;break}if(Wt===-1)break}let Lt=D[Wt];Lt&&Lt.connect(ee)}}function dt(_t,Zt){Zt===null?_t.matrixWorld.copy(_t.matrix):_t.matrixWorld.multiplyMatrices(Zt.matrixWorld,_t.matrix),_t.matrixWorldInverse.copy(_t.matrixWorld).invert()}this.updateCamera=function(_t){if(s===null)return;let Zt=_t.near,ee=_t.far;_.texture!==null&&(_.depthNear>0&&(Zt=_.depthNear),_.depthFar>0&&(ee=_.depthFar)),st.near=J.near=W.near=Zt,st.far=J.far=W.far=ee,(V!==st.near||ht!==st.far)&&(s.updateRenderState({depthNear:st.near,depthFar:st.far}),V=st.near,ht=st.far),st.layers.mask=_t.layers.mask|6,W.layers.mask=st.layers.mask&-5,J.layers.mask=st.layers.mask&-3;let Wt=_t.parent,Lt=st.cameras;dt(st,Wt);for(let ve=0;ve<Lt.length;ve++)dt(Lt[ve],Wt);st.projectionMatrix.copy(W.projectionMatrix),st.projectionMatrixInverse.copy(W.projectionMatrixInverse),j===null&&_t.isPerspectiveCamera&&(j={camera:_t,fov:_t.fov,zoom:_t.zoom}),bt(_t,st,Wt)};function bt(_t,Zt,ee){ee===null?_t.matrix.copy(Zt.matrixWorld):(_t.matrix.copy(ee.matrixWorld),_t.matrix.invert(),_t.matrix.multiply(Zt.matrixWorld)),_t.matrix.decompose(_t.position,_t.quaternion,_t.scale),_t.updateMatrixWorld(!0),_t.projectionMatrix.copy(Zt.projectionMatrix),_t.projectionMatrixInverse.copy(Zt.projectionMatrixInverse),_t.isPerspectiveCamera&&(_t.fov=ta*2*Math.atan(1/_t.projectionMatrix.elements[5]),_t.zoom=1)}this.getCamera=function(){return st},this.getFoveation=function(){if(!(g===null&&d===null))return h},this.setFoveation=function(_t){h=_t,g!==null&&(g.fixedFoveation=_t),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=_t)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(st)},this.getCameraTexture=function(_t){return x[_t]};let wt=null;function se(_t,Zt){if(f=Zt.getViewerPose(u||a),y=Zt,f!==null){let ee=f.views;d!==null&&(t.setRenderTargetFramebuffer(R,d.framebuffer),t.setRenderTarget(R));let Wt=!1;ee.length!==st.cameras.length&&(st.cameras.length=0,Wt=!0);for(let jt=0;jt<ee.length;jt++){let ge=ee[jt],Ne=null;if(d!==null)Ne=d.getViewport(ge);else{let kt=p.getViewSubImage(g,ge);Ne=kt.viewport,jt===0&&(t.setRenderTargetTextures(R,kt.colorTexture,kt.depthStencilTexture),t.setRenderTarget(R))}let _e=nt[jt];_e===void 0&&(_e=new Wn,_e.layers.enable(jt),_e.viewport=new an,nt[jt]=_e),_e.matrix.fromArray(ge.transform.matrix),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.projectionMatrix.fromArray(ge.projectionMatrix),_e.projectionMatrixInverse.copy(_e.projectionMatrix).invert(),_e.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),jt===0&&(st.matrix.copy(_e.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale)),Wt===!0&&st.cameras.push(_e)}let Lt=s.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&T){p=n.getBinding();let jt=p.getDepthInformation(ee[0]);jt&&jt.isValid&&jt.texture&&_.init(jt,s.renderState)}if(Lt&&Lt.includes("camera-access")&&T){t.state.unbindTexture(),p=n.getBinding();for(let jt=0;jt<ee.length;jt++){let ge=ee[jt].camera;if(ge){let Ne=x[ge];Ne||(Ne=new co,x[ge]=Ne);let _e=p.getCameraImage(ge);Ne.sourceTexture=_e}}}}for(let ee=0;ee<D.length;ee++){let Wt=N[ee],Lt=D[ee];Wt!==null&&Lt!==void 0&&Lt.update(Wt,Zt,u||a)}wt&&wt(_t,Zt),Zt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Zt}),y=null}let be=new Ip;be.setAnimationLoop(se),this.setAnimationLoop=function(_t){wt=_t},this.dispose=function(){}}},Tv=new Be,Hp=new we;Hp.set(-1,0,0,0,1,0,0,0,1);function Av(i,t){function e(_,x){_.matrixAutoUpdate===!0&&_.updateMatrix(),x.value.copy(_.matrix)}function n(_,x){x.color.getRGB(_.fogColor.value,zu(i)),x.isFog?(_.fogNear.value=x.near,_.fogFar.value=x.far):x.isFogExp2&&(_.fogDensity.value=x.density)}function s(_,x,b,P,R){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(_,x):x.isMeshLambertMaterial?(r(_,x),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(_,x),p(_,x)):x.isMeshPhongMaterial?(r(_,x),f(_,x),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(_,x),g(_,x),x.isMeshPhysicalMaterial&&d(_,x,R)):x.isMeshMatcapMaterial?(r(_,x),y(_,x)):x.isMeshDepthMaterial?r(_,x):x.isMeshDistanceMaterial?(r(_,x),T(_,x)):x.isMeshNormalMaterial?r(_,x):x.isLineBasicMaterial?(a(_,x),x.isLineDashedMaterial&&l(_,x)):x.isPointsMaterial?h(_,x,b,P):x.isSpriteMaterial?u(_,x):x.isShadowMaterial?(_.color.value.copy(x.color),_.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(_,x){_.opacity.value=x.opacity,x.color&&_.diffuse.value.copy(x.color),x.emissive&&_.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(_.map.value=x.map,e(x.map,_.mapTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,e(x.alphaMap,_.alphaMapTransform)),x.bumpMap&&(_.bumpMap.value=x.bumpMap,e(x.bumpMap,_.bumpMapTransform),_.bumpScale.value=x.bumpScale,x.side===Rn&&(_.bumpScale.value*=-1)),x.normalMap&&(_.normalMap.value=x.normalMap,e(x.normalMap,_.normalMapTransform),_.normalScale.value.copy(x.normalScale),x.side===Rn&&_.normalScale.value.negate()),x.displacementMap&&(_.displacementMap.value=x.displacementMap,e(x.displacementMap,_.displacementMapTransform),_.displacementScale.value=x.displacementScale,_.displacementBias.value=x.displacementBias),x.emissiveMap&&(_.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,_.emissiveMapTransform)),x.specularMap&&(_.specularMap.value=x.specularMap,e(x.specularMap,_.specularMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest);let b=t.get(x),P=b.envMap,R=b.envMapRotation;P&&(_.envMap.value=P,_.envMapRotation.value.setFromMatrix4(Tv.makeRotationFromEuler(R)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(Hp),_.reflectivity.value=x.reflectivity,_.ior.value=x.ior,_.refractionRatio.value=x.refractionRatio),x.lightMap&&(_.lightMap.value=x.lightMap,_.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,_.lightMapTransform)),x.aoMap&&(_.aoMap.value=x.aoMap,_.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,_.aoMapTransform))}function a(_,x){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,x.map&&(_.map.value=x.map,e(x.map,_.mapTransform))}function l(_,x){_.dashSize.value=x.dashSize,_.totalSize.value=x.dashSize+x.gapSize,_.scale.value=x.scale}function h(_,x,b,P){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,_.size.value=x.size*b,_.scale.value=P*.5,x.map&&(_.map.value=x.map,e(x.map,_.uvTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,e(x.alphaMap,_.alphaMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest)}function u(_,x){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,_.rotation.value=x.rotation,x.map&&(_.map.value=x.map,e(x.map,_.mapTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,e(x.alphaMap,_.alphaMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest)}function f(_,x){_.specular.value.copy(x.specular),_.shininess.value=Math.max(x.shininess,1e-4)}function p(_,x){x.gradientMap&&(_.gradientMap.value=x.gradientMap)}function g(_,x){_.metalness.value=x.metalness,x.metalnessMap&&(_.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,_.metalnessMapTransform)),_.roughness.value=x.roughness,x.roughnessMap&&(_.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,_.roughnessMapTransform)),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)}function d(_,x,b){_.ior.value=x.ior,x.diffuseRoughness>0&&(_.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),x.sheen>0&&(_.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),_.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(_.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,_.sheenColorMapTransform)),x.sheenRoughnessMap&&(_.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,_.sheenRoughnessMapTransform))),x.clearcoat>0&&(_.clearcoat.value=x.clearcoat,_.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(_.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,_.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(_.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Rn&&_.clearcoatNormalScale.value.negate())),x.dispersion>0&&(_.dispersion.value=x.dispersion),x.retroreflectivity>0&&(_.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(_.iridescence.value=x.iridescence,_.iridescenceIOR.value=x.iridescenceIOR,_.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(_.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,_.iridescenceMapTransform)),x.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),x.transmission>0&&(_.transmission.value=x.transmission,_.transmissionSamplerMap.value=b.texture,_.transmissionSamplerSize.value.set(b.width,b.height),x.transmissionMap&&(_.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,_.transmissionMapTransform)),_.thickness.value=x.thickness,x.thicknessMap&&(_.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=x.attenuationDistance,_.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(_.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(_.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=x.specularIntensity,_.specularColor.value.copy(x.specularColor),x.specularColorMap&&(_.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,_.specularColorMapTransform)),x.specularIntensityMap&&(_.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,_.specularIntensityMapTransform))}function y(_,x){x.matcap&&(_.matcap.value=x.matcap)}function T(_,x){let b=t.get(x).light;_.referencePosition.value.setFromMatrixPosition(b.matrixWorld),_.nearDistance.value=b.shadow.camera.near,_.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Rv(i,t,e,n){let s={},r={};function a(b,P){let R=P.program;n.uniformBlockBinding(b,R,s[b.id])}function l(b,P){let R=s[b.id];R===void 0&&(y(b),R=h(b),s[b.id]=R,b.addEventListener("dispose",_));let D=P.program;n.updateUBOMapping(b,D);let N=t.render.frame;r[b.id]!==N&&(u(b),r[b.id]=N)}function h(b){let P=i.createBuffer(),R=b.__size,D=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,P),i.bufferData(i.UNIFORM_BUFFER,R,D),i.bindBuffer(i.UNIFORM_BUFFER,null),P}function u(b){let P=s[b.id],R=b.uniforms,D=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let N=0,v=R.length;N<v;N++){let C=R[N];if(Array.isArray(C))for(let j=0,W=C.length;j<W;j++)f(C[j],N,j,D);else f(C,N,0,D)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,P,R,D){if(g(b,P,R,D)===!0){let N=b.__offset,v=b.value;if(Array.isArray(v)){let C=0;for(let j=0;j<v.length;j++){let W=v[j],J=T(W,!0);p(W,b.__data,C),C+=J.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,N,b.__data)}}function p(b,P,R){typeof b=="number"||typeof b=="boolean"?P[R]=b:b.isMatrix3?(P[R]=b.elements[0],P[R+1]=b.elements[1],P[R+2]=b.elements[2],P[R+3]=0,P[R+4]=b.elements[3],P[R+5]=b.elements[4],P[R+6]=b.elements[5],P[R+7]=0,P[R+8]=b.elements[6],P[R+9]=b.elements[7],P[R+10]=b.elements[8],P[R+11]=0):ArrayBuffer.isView(b)?P.set(b.subarray(0,P.length-R),R):b.toArray(P,R)}function g(b,P,R,D){let N=b.value,v=P+"_"+R;if(Array.isArray(N)){D[v]===void 0&&(D[v]=[]);let C=D[v],j=!1;for(let W=0;W<N.length;W++)d(N[W],C,W)===!0&&(j=!0);return j}return d(N,D,v)}function d(b,P,R){if(P[R]===void 0)return typeof b=="number"||typeof b=="boolean"?P[R]=b:ArrayBuffer.isView(b)?P[R]=b.slice():P[R]=b.clone(),!0;{let D=P[R];if(typeof b=="number"||typeof b=="boolean"){if(D!==b)return P[R]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(D.equals(b)===!1)return D.copy(b),!0}}return!1}function y(b){let P=b.uniforms,R=0,D=16;for(let v=0,C=P.length;v<C;v++){let j=Array.isArray(P[v])?P[v]:[P[v]];for(let W=0,J=j.length;W<J;W++){let nt=j[W],st=Array.isArray(nt.value)?nt.value:[nt.value],V=Array.isArray(P[v])||Array.isArray(nt.value),ht=R;for(let lt=0,Tt=st.length;lt<Tt;lt++){let dt=st[lt],bt=T(dt,V),wt=R%D,se=wt%bt.boundary,be=wt+se;R+=se,be!==0&&D-be<bt.storage&&(R+=D-be),lt===0&&(ht=R),R+=bt.storage}let ft=nt.type==="int"?Int32Array:nt.type==="uint"?Uint32Array:Float32Array;nt.__data=new ft((R-ht)/Float32Array.BYTES_PER_ELEMENT),nt.__offset=ht}}let N=R%D;return N>0&&(R+=D-N),b.__size=R,b.__cache={},this}function T(b,P){let R={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(R.boundary=4,R.storage=4):b.isVector2?(R.boundary=8,R.storage=8):b.isVector3||b.isColor?(R.boundary=16,R.storage=12):b.isVector4?(R.boundary=16,R.storage=16):b.isMatrix3?(R.boundary=16,R.storage=48):b.isMatrix4?(R.boundary=16,R.storage=64):b.isTexture?me("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(R.boundary=16,R.storage=b.byteLength):me("WebGLRenderer: Unsupported uniform value type.",b),P===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function _(b){let P=b.target;P.removeEventListener("dispose",_),i.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function x(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:l,dispose:x}}var Cv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ji=null;function Pv(){return Ji===null&&(Ji=new so(Cv,16,16,tr,Oi),Ji.name="DFG_LUT",Ji.minFilter=Xn,Ji.magFilter=Xn,Ji.wrapS=Xi,Ji.wrapT=Xi,Ji.generateMipmaps=!1,Ji.needsUpdate=!0),Ji}var Qc=class{constructor(t={}){let{canvas:e=tp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:g=!1,outputBufferType:d=jn}=t;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=a;let T=d,_=new Set([yc,_c,xc]),x=new Set([jn,Ui,pa,vr,pc,mc]),b=new Uint32Array(4),P=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[]},D=null,N=null,v=[],C=[],j=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let W=this,J=!1,nt=null,st=null,V=null,ht=null;this._outputColorSpace=ln;let ft=0,lt=0,Tt=null,dt=-1,bt=null,wt=new an,se=new an,be=null,_t=new Ee(0),Zt=0,ee=e.width,Wt=e.height,Lt=1,ve=null,cn=null,jt=new an(0,0,ee,Wt),ge=new an(0,0,ee,Wt),Ne=!1,_e=new Ys,kt=new Fl,xe=!1,on=!1,Je=new Be,Zn=new G,Ke=new an,dn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Cn=!1;function Gn(){return Tt===null?Lt:1}let z=n;function Vn(w,Z){return e.getContext(w,Z)}let re,ye,Dt,Ye,ae,ue,L,S,at,At,vt,Ut,Xt,mt,xt,Ht,F,it,$,yt,Ct,Bt,ie;try{let w={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${lc}`),e.addEventListener("webglcontextlost",It,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",Ot,!1),z===null){let Z="webgl2";if(z=Vn(Z,w),z===null)throw Vn(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ae()}catch(w){throw e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),Me("WebGLRenderer: "+w.message),w}function Ae(){re=new H_(z),re.init(),Ct=new Sv(z,re),ye=new P_(z,re,t,Ct),Dt=new Mv(z,re),ye.reversedDepthBuffer&&g&&Dt.buffers.depth.setReversed(!0),st=z.createFramebuffer(),V=z.createFramebuffer(),ht=z.createFramebuffer(),Ye=new W_(z),ae=new ov,ue=new bv(z,re,Dt,ae,ye,Ct,Ye),L=new z_(W),S=new qg(z),Bt=new R_(z,S),at=new G_(z,S,Ye,Bt),At=new q_(z,at,S,Bt,Ye),it=new X_(z,ye,ue),xt=new I_(ae),vt=new av(W,L,re,ye,Bt,xt),Ut=new Av(W,ae),Xt=new cv,mt=new mv(re),F=new A_(W,L,Dt,At,y,h),Ht=new vv(W,At,ye),ie=new Rv(z,Ye,ye,Dt),$=new C_(z,re,Ye),yt=new V_(z,re,Ye),Ye.programs=vt.programs,W.capabilities=ye,W.extensions=re,W.properties=ae,W.renderLists=Xt,W.shadowMap=Ht,W.state=Dt,W.info=Ye}T!==jn&&(j=new Z_(T,e.width,e.height,l,s,r));let Pt=new Qu(W,z);this.xr=Pt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let w=re.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=re.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Lt},this.setPixelRatio=function(w){w!==void 0&&(Lt=w,this.setSize(ee,Wt,!1))},this.getSize=function(w){return w.set(ee,Wt)},this.setSize=function(w,Z,ct=!0){if(Pt.isPresenting){me("WebGLRenderer: Can't change size while VR device is presenting.");return}ee=w,Wt=Z,e.width=Math.floor(w*Lt),e.height=Math.floor(Z*Lt),ct===!0&&(e.style.width=w+"px",e.style.height=Z+"px"),j!==null&&j.setSize(e.width,e.height),this.setViewport(0,0,w,Z)},this.getDrawingBufferSize=function(w){return w.set(ee*Lt,Wt*Lt).floor()},this.setDrawingBufferSize=function(w,Z,ct){ee=w,Wt=Z,Lt=ct,e.width=Math.floor(w*ct),e.height=Math.floor(Z*ct),this.setViewport(0,0,w,Z)},this.setEffects=function(w){if(T===jn){Me("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let Z=0;Z<w.length;Z++)if(w[Z].isOutputPass===!0){me("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}j.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(wt)},this.getViewport=function(w){return w.copy(jt)},this.setViewport=function(w,Z,ct,rt){w.isVector4?jt.set(w.x,w.y,w.z,w.w):jt.set(w,Z,ct,rt),Dt.viewport(wt.copy(jt).multiplyScalar(Gn()).round())},this.getScissor=function(w){return w.copy(ge)},this.setScissor=function(w,Z,ct,rt){w.isVector4?ge.set(w.x,w.y,w.z,w.w):ge.set(w,Z,ct,rt),Dt.scissor(se.copy(ge).multiplyScalar(Gn()).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(w){Dt.setScissorTest(Ne=w)},this.setOpaqueSort=function(w){ve=w},this.setTransparentSort=function(w){cn=w},this.getClearColor=function(w){return w.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(w=!0,Z=!0,ct=!0){let rt=0;if(w){let ot=!1;if(Tt!==null){let Gt=Tt.texture.format;ot=_.has(Gt)}if(ot){let Gt=Tt.texture.type,$t=x.has(Gt),zt=F.getClearColor(),Jt=F.getClearAlpha(),oe=zt.r,fe=zt.g,de=zt.b;$t?(b[0]=oe,b[1]=fe,b[2]=de,b[3]=Jt,z.clearBufferuiv(z.COLOR,0,b)):(P[0]=oe,P[1]=fe,P[2]=de,P[3]=Jt,z.clearBufferiv(z.COLOR,0,P))}else rt|=z.COLOR_BUFFER_BIT}Z&&(rt|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ct&&(rt|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),rt!==0&&z.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),nt=w},this.dispose=function(){e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),F.dispose(),Xt.dispose(),mt.dispose(),ue.dispose(),ae.dispose(),L.dispose(),At.dispose(),at.dispose(),Bt.dispose(),ie.dispose(),vt.dispose(),Pt.dispose(),Pt.removeEventListener("sessionstart",va),Pt.removeEventListener("sessionend",Ms),Bi.stop()};function It(w){w.preventDefault(),Du("WebGLRenderer: Context Lost."),J=!0}function Yt(){Du("WebGLRenderer: Context Restored."),J=!1;let w=Ye.autoReset,Z=Ht.enabled,ct=Ht.autoUpdate,rt=Ht.needsUpdate,ot=Ht.type;Ae(),Ye.autoReset=w,Ht.enabled=Z,Ht.autoUpdate=ct,Ht.needsUpdate=rt,Ht.type=ot}function Ot(w){Me("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Fe(w){let Z=w.target;Z.removeEventListener("dispose",Fe),$e(Z)}function $e(w){en(w),ae.remove(w)}function en(w){let Z=ae.get(w).programs;Z!==void 0&&(Z.forEach(function(ct){vt.releaseProgram(ct)}),w.isShaderMaterial&&vt.releaseShaderCache(w))}this.renderBufferDirect=function(w,Z,ct,rt,ot,Gt){Z===null&&(Z=dn);let $t=ot.isMesh&&ot.matrixWorld.determinantAffine()<0,zt=wi(w,Z,ct,rt,ot);Dt.setMaterial(rt,$t);let Jt=ct.index,oe=1;if(rt.wireframe===!0){if(Jt=at.getWireframeAttribute(ct),Jt===void 0)return;oe=2}let fe=ct.drawRange,de=ct.attributes.position,Nt=fe.start*oe,Te=(fe.start+fe.count)*oe;Gt!==null&&(Nt=Math.max(Nt,Gt.start*oe),Te=Math.min(Te,(Gt.start+Gt.count)*oe)),Jt!==null?(Nt=Math.max(Nt,0),Te=Math.min(Te,Jt.count)):de!=null&&(Nt=Math.max(Nt,0),Te=Math.min(Te,de.count));let ke=Te-Nt;if(ke<0||ke===1/0)return;Bt.setup(ot,rt,zt,ct,Jt);let We,He=$;if(Jt!==null&&(We=S.get(Jt),He=yt,He.setIndex(We)),ot.isMesh)rt.wireframe===!0?(Dt.setLineWidth(rt.wireframeLinewidth*Gn()),He.setMode(z.LINES)):He.setMode(z.TRIANGLES);else if(ot.isLine){let fn=rt.linewidth;fn===void 0&&(fn=1),Dt.setLineWidth(fn*Gn()),ot.isLineSegments?He.setMode(z.LINES):ot.isLineLoop?He.setMode(z.LINE_LOOP):He.setMode(z.LINE_STRIP)}else ot.isPoints?He.setMode(z.POINTS):ot.isSprite&&He.setMode(z.TRIANGLES);if(ot.isBatchedMesh)if(re.get("WEBGL_multi_draw"))He.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{let fn=ot._multiDrawStarts,ne=ot._multiDrawCounts,wn=ot._multiDrawCount,Le=Jt?S.get(Jt).bytesPerElement:1,In=ae.get(rt).currentProgram.getUniforms();for(let pn=0;pn<wn;pn++)In.setValue(z,"_gl_DrawID",pn),He.render(fn[pn]/Le,ne[pn])}else if(ot.isInstancedMesh)He.renderInstances(Nt,ke,ot.count);else if(ct.isInstancedBufferGeometry){let fn=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,ne=Math.min(ct.instanceCount,fn);He.renderInstances(Nt,ke,ne)}else He.render(Nt,ke)};function vs(w,Z,ct,rt){nt!==null&&w.isNodeMaterial&&nt.setObject(rt,w),xe===!0&&xt.setState(w,ct,!1),w.transparent===!0&&w.side===Yn&&w.forceSinglePass===!1?(w.side=Rn,w.needsUpdate=!0,bs(w,Z,rt),w.side=Qs,w.needsUpdate=!0,bs(w,Z,rt),w.side=Yn):bs(w,Z,rt)}this.compile=function(w,Z,ct=null){ct===null&&(ct=w),nt!==null&&nt.renderStart(w,Z,ct),N=mt.get(ct),N.init(Z),C.push(N),ct.traverseVisible(function(ot){ot.isLight&&ot.layers.test(Z.layers)&&(N.pushLight(ot),ot.castShadow&&N.pushShadow(ot))}),w!==ct&&w.traverseVisible(function(ot){ot.isLight&&ot.layers.test(Z.layers)&&(N.pushLight(ot),ot.castShadow&&N.pushShadow(ot))}),N.setupLights(),nt!==null&&nt.updateLights(N.state.lightsArray),on=this.localClippingEnabled,xe=xt.init(this.clippingPlanes,on),xe===!0&&xt.setGlobalState(this.clippingPlanes,Z),nt!==null&&Ht.render(N.state.shadowsArray,ct,Z);let rt=new Set;return w.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;let Gt=ot.material;if(Gt)if(Array.isArray(Gt))for(let $t=0;$t<Gt.length;$t++){let zt=Gt[$t];vs(zt,ct,Z,ot),rt.add(zt)}else vs(Gt,ct,Z,ot),rt.add(Gt)}),N=C.pop(),nt!==null&&nt.renderEnd(),rt},this.compileAsync=function(w,Z,ct=null){let rt=this.compile(w,Z,ct);return new Promise(ot=>{function Gt(){if(rt.forEach(function($t){let Jt=ae.get($t).currentProgram;(Jt===void 0||Jt.isReady())&&rt.delete($t)}),rt.size===0){ot(w);return}setTimeout(Gt,10)}re.get("KHR_parallel_shader_compile")!==null?Gt():setTimeout(Gt,10)})};let ei=null;function ya(w){ei&&ei(w)}function va(){Bi.stop()}function Ms(){Bi.start()}let Bi=new Ip;Bi.setAnimationLoop(ya),typeof self<"u"&&Bi.setContext(self),this.setAnimationLoop=function(w){ei=w,Pt.setAnimationLoop(w),w===null?Bi.stop():Bi.start()},Pt.addEventListener("sessionstart",va),Pt.addEventListener("sessionend",Ms),this.render=function(w,Z){if(Z!==void 0&&Z.isCamera!==!0){Me("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(J===!0)return;nt!==null&&nt.renderStart(w,Z);let ct=Pt.enabled===!0&&Pt.isPresenting===!0,rt=j!==null&&(Tt===null||ct)&&j.begin(W,Tt);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Pt.enabled===!0&&Pt.isPresenting===!0&&(j===null||j.isCompositing()===!1)&&(Pt.cameraAutoUpdate===!0&&Pt.updateCamera(Z),Z=Pt.getCamera()),w.isScene===!0&&w.onBeforeRender(W,w,Z,Tt),N=mt.get(w,C.length),N.init(Z),N.state.textureUnits=ue.getTextureUnits(),C.push(N),Je.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?kt.setFromArrayCamera(Z):_e.setFromProjectionMatrix(Je,yi,Z.reversedDepth),on=this.localClippingEnabled,xe=xt.init(this.clippingPlanes,on),D=Xt.get(w,v.length),D.init(),v.push(D),this.info.render.frame++,Pt.enabled===!0&&Pt.isPresenting===!0){let $t=W.xr.getDepthSensingMesh();$t!==null&&Ma($t,Z,-1/0,W.sortObjects)}Ma(w,Z,0,W.sortObjects),D.finish(),nt!==null&&nt.updateLights(N.state.lightsArray),W.sortObjects===!0&&D.sort(ve,cn),Cn=Pt.enabled===!1||Pt.isPresenting===!1||Pt.hasDepthSensing()===!1,Cn&&F.addToRenderList(D,w),this.info.autoReset===!0&&this.info.reset(),xe===!0&&xt.beginShadows();let ot=N.state.shadowsArray;if(Ht.render(ot,w,Z),xe===!0&&xt.endShadows(),(rt&&j.hasRenderPass())===!1){let $t=D.opaque,zt=D.transmissive;if(N.setupLights(),Z.isArrayCamera){let Jt=Z.cameras;if(zt.length>0)for(let oe=0,fe=Jt.length;oe<fe;oe++){let de=Jt[oe];$i($t,zt,w,de)}Cn&&F.render(w);for(let oe=0,fe=Jt.length;oe<fe;oe++){let de=Jt[oe];ba(D,w,de,de.viewport)}}else zt.length>0&&$i($t,zt,w,Z),Cn&&F.render(w),ba(D,w,Z)}Tt!==null&&lt===0&&(ue.updateMultisampleRenderTarget(Tt),ue.updateRenderTargetMipmap(Tt)),rt&&j.end(W),w.isScene===!0&&w.onAfterRender(W,w,Z),Bt.resetDefaultState(),dt=-1,bt=null,C.pop(),C.length>0?(N=C[C.length-1],ue.setTextureUnits(N.state.textureUnits),xe===!0&&xt.setGlobalState(W.clippingPlanes,N.state.camera)):N=null,v.pop(),v.length>0?D=v[v.length-1]:D=null,nt!==null&&nt.renderEnd()};function Ma(w,Z,ct,rt){if(w.visible===!1)return;if(w.layers.test(Z.layers)){if(w.isGroup)ct=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(Z);else if(w.isLight)N.pushLight(w),w.castShadow&&N.pushShadow(w);else if(w.isSprite){let $t=Z.isArrayCamera?kt:_e;if(!w.frustumCulled||w.intersectsFrustum($t)){rt&&Ke.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Je);let zt=At.update(w),Jt=w.material;Jt.visible&&D.push(w,zt,Jt,ct,Ke.z,null,Z)}}else if(w.isMesh||w.isLine||w.isPoints){let $t=Z.isArrayCamera?kt:_e;if(!w.frustumCulled||w.intersectsFrustum($t)){let zt=At.update(w),Jt=w.material;if(rt&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ke.copy(w.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),Ke.copy(zt.boundingSphere.center)),Ke.applyMatrix4(w.matrixWorld).applyMatrix4(Je)),Array.isArray(Jt)){let oe=zt.groups;for(let fe=0,de=oe.length;fe<de;fe++){let Nt=oe[fe],Te=Jt[Nt.materialIndex];Te&&Te.visible&&D.push(w,zt,Te,ct,Ke.z,Nt,Z)}}else Jt.visible&&D.push(w,zt,Jt,ct,Ke.z,null,Z)}}}let Gt=w.children;for(let $t=0,zt=Gt.length;$t<zt;$t++)Ma(Gt[$t],Z,ct,rt)}function ba(w,Z,ct,rt){let{opaque:ot,transmissive:Gt,transparent:$t}=w;N.setupLightsView(ct),xe===!0&&xt.setGlobalState(W.clippingPlanes,ct),rt&&Dt.viewport(wt.copy(rt)),ot.length>0&&ki(ot,Z,ct),Gt.length>0&&ki(Gt,Z,ct),$t.length>0&&ki($t,Z,ct),Dt.buffers.depth.setTest(!0),Dt.buffers.depth.setMask(!0),Dt.buffers.color.setMask(!0),Dt.setPolygonOffset(!1)}function $i(w,Z,ct,rt){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[rt.id]===void 0){let Nt=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");N.state.transmissionRenderTarget[rt.id]=new li(1,1,{generateMipmaps:!0,type:Nt?Oi:jn,minFilter:gs,samples:Math.max(4,ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:De.workingColorSpace})}let Gt=N.state.transmissionRenderTarget[rt.id],$t=rt.viewport||wt;Gt.setSize($t.z*W.transmissionResolutionScale,$t.w*W.transmissionResolutionScale);let zt=W.getRenderTarget(),Jt=W.getActiveCubeFace(),oe=W.getActiveMipmapLevel();W.setRenderTarget(Gt),W.getClearColor(_t),Zt=W.getClearAlpha(),Zt<1&&W.setClearColor(16777215,.5),W.clear(),Cn&&F.render(ct);let fe=W.toneMapping;W.toneMapping=Zi;let de=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),N.setupLightsView(rt),xe===!0&&xt.setGlobalState(W.clippingPlanes,rt),ki(w,ct,rt),ue.updateMultisampleRenderTarget(Gt),ue.updateRenderTargetMipmap(Gt),re.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let Te=0,ke=Z.length;Te<ke;Te++){let We=Z[Te],{object:He,geometry:fn,material:ne,group:wn}=We;if(ne.side===Yn&&He.layers.test(rt.layers)){let Le=ne.side;ne.side=Rn,ne.needsUpdate=!0,Sa(He,ct,rt,fn,ne,wn),ne.side=Le,ne.needsUpdate=!0,Nt=!0}}Nt===!0&&(ue.updateMultisampleRenderTarget(Gt),ue.updateRenderTargetMipmap(Gt))}W.setRenderTarget(zt,Jt,oe),W.setClearColor(_t,Zt),de!==void 0&&(rt.viewport=de),W.toneMapping=fe}function ki(w,Z,ct){let rt=Z.isScene===!0?Z.overrideMaterial:null;for(let ot=0,Gt=w.length;ot<Gt;ot++){let $t=w[ot],{object:zt,geometry:Jt,group:oe}=$t,fe=$t.material;fe.allowOverride===!0&&rt!==null&&(fe=rt),zt.layers.test(ct.layers)&&Sa(zt,Z,ct,Jt,fe,oe)}}function Sa(w,Z,ct,rt,ot,Gt){nt!==null&&ot.isNodeMaterial&&nt.setObject(w,ot),w.onBeforeRender(W,Z,ct,rt,ot,Gt),w.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),ot.onBeforeRender(W,Z,ct,rt,w,Gt),ot.transparent===!0&&ot.side===Yn&&ot.forceSinglePass===!1?(ot.side=Rn,ot.needsUpdate=!0,W.renderBufferDirect(ct,Z,rt,ot,w,Gt),ot.side=Qs,ot.needsUpdate=!0,W.renderBufferDirect(ct,Z,rt,ot,w,Gt),ot.side=Yn):W.renderBufferDirect(ct,Z,rt,ot,w,Gt),w.onAfterRender(W,Z,ct,rt,ot,Gt)}function Lo(w){let Z=0;for(let ct of w)ct.texture!==null&&Z++;return Z}function bs(w,Z,ct){Z.isScene!==!0&&(Z=dn);let rt=ae.get(w),ot=N.state.lights,Gt=N.state.shadowsArray,$t=ot.state.version,zt=vt.getParameters(w,ot.state,Gt,Z,ct,N.state.lightProbeGridArray),Jt=vt.getProgramCacheKey(zt),oe=rt.programs;rt.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?Z.environment:null,rt.fog=Z.fog;let fe=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;rt.envMap=L.get(w.envMap||rt.environment,fe),rt.envMapRotation=rt.environment!==null&&w.envMap===null?Z.environmentRotation:w.envMapRotation,oe===void 0&&(w.addEventListener("dispose",Fe),oe=new Map,rt.programs=oe,rt.programVariants=new Map);let de=oe.get(Jt);if(de!==void 0){if(rt.currentProgram===de&&rt.lightsStateVersion===$t)return fi(w,zt),de}else zt.uniforms=vt.getUniforms(w),nt!==null&&w.isNodeMaterial&&nt.build(w,ct,zt),w.onBeforeCompile(zt,W),de=vt.acquireProgram(zt,Jt),oe.set(Jt,de),rt.uniforms=zt.uniforms;let Nt=rt.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Nt.clippingPlanes=xt.uniform),fi(w,zt),rt.needsLights=br(w),rt.lightsStateVersion=$t,rt.needsLights&&(Nt.ambientLightColor.value=ot.state.ambient,Nt.lightProbe.value=ot.state.probe,Nt.sunLights.value=ot.state.sun,Nt.sunLightShadows.value=ot.state.sunShadow,Nt.directionalLights.value=ot.state.directional,Nt.directionalLightShadows.value=ot.state.directionalShadow,Nt.spotLights.value=ot.state.spot,Nt.spotLightShadows.value=ot.state.spotShadow,Nt.rectAreaLights.value=ot.state.rectArea,Nt.ltc_1.value=ot.state.rectAreaLTC1,Nt.ltc_2.value=ot.state.rectAreaLTC2,Nt.pointLights.value=ot.state.point,Nt.pointLightShadows.value=ot.state.pointShadow,Nt.hemisphereLights.value=ot.state.hemi,Nt.sunShadowMatrix.value=ot.state.sunShadowMatrix,Nt.sunShadowCascade.value=ot.state.sunShadowCascade,Nt.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,Nt.spotLightMatrix.value=ot.state.spotLightMatrix,Nt.spotLightMap.value=ot.state.spotLightMap,Nt.pointShadowMatrix.value=ot.state.pointShadowMatrix),rt.numLightProbeGrids=Lo(N.state.lightProbeGridArray),rt.currentProgram=de,rt.uniformsList=null,de}function No(w,Z,ct,rt,ot){let Gt=ae.get(w),$t=Gt.currentProgram.id+","+rt+","+ot,zt=Gt.programVariants.get($t);return zt===void 0?(zt=bs(w,Z,ct),Gt.programVariants.set($t,zt)):(Gt.currentProgram=zt,Gt.uniformsList=null,Gt.outputColorSpace=rt,Gt.toneMapping=ot),zt}function Ei(w){if(w.uniformsList===null){let Z=w.currentProgram.getUniforms();w.uniformsList=ga.seqWithValue(Z.seq,w.uniforms)}return w.uniformsList}function fi(w,Z){let ct=ae.get(w);ct.outputColorSpace=Z.outputColorSpace,ct.batching=Z.batching,ct.batchingColor=Z.batchingColor,ct.instancing=Z.instancing,ct.instancingColor=Z.instancingColor,ct.instancingMorph=Z.instancingMorph,ct.skinning=Z.skinning,ct.morphTargets=Z.morphTargets,ct.morphNormals=Z.morphNormals,ct.morphColors=Z.morphColors,ct.morphTargetsCount=Z.morphTargetsCount,ct.numClippingPlanes=Z.numClippingPlanes,ct.numIntersection=Z.numClipIntersection,ct.vertexAlphas=Z.vertexAlphas,ct.vertexTangents=Z.vertexTangents,ct.toneMapping=Z.toneMapping}function wi(w,Z,ct,rt,ot){Z.isScene!==!0&&(Z=dn),ue.resetTextureUnits();let Gt=Z.fog,$t=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial?Z.environment:null,zt=Tt===null?W.outputColorSpace:Tt.isXRRenderTarget===!0?Tt.texture.colorSpace:De.workingColorSpace,Jt=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial&&!rt.envMap||rt.isMeshPhongMaterial&&!rt.envMap,oe=L.get(rt.envMap||$t,Jt),fe=rt.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,de=!!ct.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),Nt=!!ct.morphAttributes.position,Te=!!ct.morphAttributes.normal,ke=!!ct.morphAttributes.color,We=Zi;rt.toneMapped&&(Tt===null||Tt.isXRRenderTarget===!0)&&(We=W.toneMapping);let He=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,fn=He!==void 0?He.length:0,ne=ae.get(rt),wn=N.state.lights;if(xe===!0&&(on===!0||w!==bt)){let je=w===bt&&rt.id===dt;xt.setState(rt,w,je)}let Le=!1,In=!1;rt.version===ne.__version?ne.needsLights&&ne.lightsStateVersion!==wn.state.version||ot.isBatchedMesh&&ne.batching===!1||!ot.isBatchedMesh&&ne.batching===!0||ot.isBatchedMesh&&ne.batchingColor===!0&&ot._colorsTexture===null||ot.isBatchedMesh&&ne.batchingColor===!1&&ot._colorsTexture!==null||ot.isInstancedMesh&&ne.instancing===!1||!ot.isInstancedMesh&&ne.instancing===!0||ot.isSkinnedMesh&&ne.skinning===!1||!ot.isSkinnedMesh&&ne.skinning===!0||ot.isInstancedMesh&&ne.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&ne.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&ne.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&ne.instancingMorph===!1&&ot.morphTexture!==null||ne.envMap!==oe||rt.fog===!0&&ne.fog!==Gt||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==xt.numPlanes||ne.numIntersection!==xt.numIntersection)||ne.vertexAlphas!==fe||ne.vertexTangents!==de||ne.morphTargets!==Nt||ne.morphNormals!==Te||ne.morphColors!==ke||ne.morphTargetsCount!==fn||ne.numLightProbeGrids!==Lo(N.state.lightProbeGridArray)?Le=!0:(ne.outputColorSpace!==zt||ne.toneMapping!==We)&&(In=!0):(Le=!0,ne.__version=rt.version);let pn=ne.currentProgram;(Le===!0||In===!0)&&(pn=In===!0?No(rt,Z,ot,zt,We):bs(rt,Z,ot),nt&&rt.isNodeMaterial&&nt.onUpdateProgram(rt,pn,ne));let On=!1,mn=!1,zi=!1,Ue=pn.getUniforms(),yn=ne.uniforms;if(Dt.useProgram(pn.program)&&(On=!0,mn=!0,zi=!0),rt.id!==dt&&(dt=rt.id,mn=!0),On||bt!==w){Dt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ue.setValue(z,"projectionMatrix",w.projectionMatrix),Ue.setValue(z,"viewMatrix",w.matrixWorldInverse);let nn=Ue.map.cameraPosition;nn!==void 0&&nn.setValue(z,Zn.setFromMatrixPosition(w.matrixWorld)),ye.logarithmicDepthBuffer&&Ue.setValue(z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&Ue.setValue(z,"isOrthographic",w.isOrthographicCamera===!0),bt!==w&&(bt=w,mn=!0,zi=!0)}if(ne.needsLights&&(wn.state.sunShadowMap.length>0&&Ue.setValue(z,"sunShadowMap",wn.state.sunShadowMap,ue),wn.state.directionalShadowMap.length>0&&Ue.setValue(z,"directionalShadowMap",wn.state.directionalShadowMap,ue),wn.state.spotShadowMap.length>0&&Ue.setValue(z,"spotShadowMap",wn.state.spotShadowMap,ue),wn.state.pointShadowMap.length>0&&Ue.setValue(z,"pointShadowMap",wn.state.pointShadowMap,ue)),ot.isSkinnedMesh){Ue.setOptional(z,ot,"bindMatrix"),Ue.setOptional(z,ot,"bindMatrixInverse");let je=ot.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),Ue.setValue(z,"boneTexture",je.boneTexture,ue))}ot.isBatchedMesh&&(Ue.setOptional(z,ot,"batchingTexture"),Ue.setValue(z,"batchingTexture",ot._matricesTexture,ue),Ue.setOptional(z,ot,"batchingIdTexture"),Ue.setValue(z,"batchingIdTexture",ot._indirectTexture,ue),Ue.setOptional(z,ot,"batchingColorTexture"),ot._colorsTexture!==null&&Ue.setValue(z,"batchingColorTexture",ot._colorsTexture,ue));let Jn=ct.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&it.update(ot,ct,pn),(mn||ne.receiveShadow!==ot.receiveShadow)&&(ne.receiveShadow=ot.receiveShadow,Ue.setValue(z,"receiveShadow",ot.receiveShadow)),(rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial)&&rt.envMap===null&&Z.environment!==null&&(yn.envMapIntensity.value=Z.environmentIntensity),yn.dfgLUT!==void 0&&(yn.dfgLUT.value=Pv()),mn){if(Ue.setValue(z,"toneMappingExposure",W.toneMappingExposure),ne.needsLights&&Pn(yn,zi),Gt&&rt.fog===!0&&Ut.refreshFogUniforms(yn,Gt),Ut.refreshMaterialUniforms(yn,rt,Lt,Wt,N.state.transmissionRenderTarget[w.id]),ne.needsLights&&ne.numLightProbeGrids>0){let je=R,nn=0;for(let pi of N.state.lightProbeGridArray)pi.texture!==null&&(je.textures[nn]=pi.texture,je.min[nn]=pi.boundingBox.min,je.max[nn]=pi.boundingBox.max,je.resolution[nn]=pi.resolution,nn++);for(let pi in je)je[pi].length=nn;yn.probesSH.value=je.textures,yn.probesMin.value=je.min,yn.probesMax.value=je.max,yn.probesResolution.value=je.resolution}ga.upload(z,Ei(ne),yn,ue)}if(rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(ga.upload(z,Ei(ne),yn,ue),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&Ue.setValue(z,"center",ot.center),Ue.setValue(z,"modelViewMatrix",ot.modelViewMatrix),Ue.setValue(z,"normalMatrix",ot.normalMatrix),Ue.setValue(z,"modelMatrix",ot.matrixWorld),rt.uniformsGroups!==void 0){let je=rt.uniformsGroups;for(let nn=0,pi=je.length;nn<pi;nn++){let Uo=je[nn];ie.update(Uo,pn),ie.bind(Uo,pn)}}return pn}function Pn(w,Z){w.ambientLightColor.needsUpdate=Z,w.lightProbe.needsUpdate=Z,w.sunLights.needsUpdate=Z,w.sunLightShadows.needsUpdate=Z,w.directionalLights.needsUpdate=Z,w.directionalLightShadows.needsUpdate=Z,w.pointLights.needsUpdate=Z,w.pointLightShadows.needsUpdate=Z,w.spotLights.needsUpdate=Z,w.spotLightShadows.needsUpdate=Z,w.rectAreaLights.needsUpdate=Z,w.hemisphereLights.needsUpdate=Z}function br(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return ft},this.getActiveMipmapLevel=function(){return lt},this.getRenderTarget=function(){return Tt},this.setRenderTargetTextures=function(w,Z,ct){let rt=ae.get(w);rt.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),ae.get(w.texture).__webglTexture=Z,ae.get(w.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:ct,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,Z){let ct=ae.get(w);ct.__webglFramebuffer=Z,ct.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(w,Z=0,ct=0){Tt=w,ft=Z,lt=ct;let rt=null,ot=!1,Gt=!1;if(w){let zt=ae.get(w);if(zt.__useDefaultFramebuffer!==void 0){Dt.bindFramebuffer(z.FRAMEBUFFER,zt.__webglFramebuffer),wt.copy(w.viewport),se.copy(w.scissor),be=w.scissorTest,Dt.viewport(wt),Dt.scissor(se),Dt.setScissorTest(be),dt=-1;return}else if(zt.__webglFramebuffer===void 0)ue.setupRenderTarget(w);else if(zt.__hasExternalTextures)ue.rebindTextures(w,ae.get(w.texture).__webglTexture,ae.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let fe=w.depthTexture;if(zt.__boundDepthTexture!==fe){if(fe!==null&&ae.has(fe)&&(w.width!==fe.image.width||w.height!==fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ue.setupDepthRenderbuffer(w)}}let Jt=w.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(Gt=!0);let oe=ae.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(oe[Z])?rt=oe[Z][ct]:rt=oe[Z],ot=!0):w.samples>0&&ue.useMultisampledRTT(w)===!1?rt=ae.get(w).__webglMultisampledFramebuffer:Array.isArray(oe)?rt=oe[ct]:rt=oe,wt.copy(w.viewport),se.copy(w.scissor),be=w.scissorTest}else wt.copy(jt).multiplyScalar(Lt).floor(),se.copy(ge).multiplyScalar(Lt).floor(),be=Ne;if(ct!==0&&(rt=st),Dt.bindFramebuffer(z.FRAMEBUFFER,rt)&&Dt.drawBuffers(w,rt),Dt.viewport(wt),Dt.scissor(se),Dt.setScissorTest(be),ot){let zt=ae.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+Z,zt.__webglTexture,ct)}else if(Gt){let zt=Z;for(let Jt=0;Jt<w.textures.length;Jt++){let oe=ae.get(w.textures[Jt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Jt,oe.__webglTexture,ct,zt)}}else if(w!==null&&ct!==0){let zt=ae.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,zt.__webglTexture,ct)}dt=-1};function Do(w){let Z=ae.get(w);return(Z.__readFormat!==w.format||Z.__readType!==w.type)&&(Z.__readFormat=w.format,Z.__readType=w.type,Z.__formatReadable=ye.textureFormatReadable(w.format),Z.__typeReadable=ye.textureTypeReadable(w.type)),Z}this.readRenderTargetPixels=function(w,Z,ct,rt,ot,Gt,$t,zt=0){if(!(w&&w.isWebGLRenderTarget)){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Jt=ae.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&$t!==void 0&&(Jt=Jt[$t],Array.isArray(Jt)&&(Jt=Jt[0])),Jt){Dt.bindFramebuffer(z.FRAMEBUFFER,Jt);try{let oe=w.textures[zt],fe=oe.format,de=oe.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+zt);let Nt=Do(oe);if(Nt.__formatReadable===!1){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Nt.__typeReadable===!1){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=w.width-rt&&ct>=0&&ct<=w.height-ot&&z.readPixels(Z,ct,rt,ot,Ct.convert(fe),Ct.convert(de),Gt)}finally{let oe=Tt!==null?ae.get(Tt).__webglFramebuffer:null;Dt.bindFramebuffer(z.FRAMEBUFFER,oe)}}},this.readRenderTargetPixelsAsync=async function(w,Z,ct,rt,ot,Gt,$t,zt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Jt=ae.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&$t!==void 0&&(Jt=Jt[$t],Array.isArray(Jt)&&(Jt=Jt[0])),Jt)if(Z>=0&&Z<=w.width-rt&&ct>=0&&ct<=w.height-ot){Dt.bindFramebuffer(z.FRAMEBUFFER,Jt);let oe=w.textures[zt],fe=oe.format,de=oe.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+zt);let Nt=Do(oe);if(Nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Te=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Te),z.bufferData(z.PIXEL_PACK_BUFFER,Gt.byteLength,z.STREAM_READ),z.readPixels(Z,ct,rt,ot,Ct.convert(fe),Ct.convert(de),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let ke=Tt!==null?ae.get(Tt).__webglFramebuffer:null;Dt.bindFramebuffer(z.FRAMEBUFFER,ke);let We=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await np(z,We,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Te),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Gt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Te),z.deleteSync(We),Gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,Z=null,ct=0){let rt=Math.pow(2,-ct),ot=Math.floor(w.image.width*rt),Gt=Math.floor(w.image.height*rt),$t=Z!==null?Z.x:0,zt=Z!==null?Z.y:0;ue.setTexture2D(w,0),z.copyTexSubImage2D(z.TEXTURE_2D,ct,0,0,$t,zt,ot,Gt),Dt.unbindTexture()},this.copyTextureToTexture=function(w,Z,ct=null,rt=null,ot=0,Gt=0){let $t,zt,Jt,oe,fe,de,Nt,Te,ke,We=w.isCompressedTexture?w.mipmaps[Gt]:w.image;if(ct!==null)$t=ct.max.x-ct.min.x,zt=ct.max.y-ct.min.y,Jt=ct.isBox3?ct.max.z-ct.min.z:1,oe=ct.min.x,fe=ct.min.y,de=ct.isBox3?ct.min.z:0;else{let Ue=Math.pow(2,-ot);$t=Math.floor(We.width*Ue),zt=Math.floor(We.height*Ue),w.isDataArrayTexture?Jt=We.depth:w.isData3DTexture?Jt=Math.floor(We.depth*Ue):Jt=1,oe=0,fe=0,de=0}rt!==null?(Nt=rt.x,Te=rt.y,ke=rt.z):(Nt=0,Te=0,ke=0);let He=Ct.convert(Z.format),fn=Ct.convert(Z.type),ne;Z.isData3DTexture?(ue.setTexture3D(Z,0),ne=z.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(ue.setTexture2DArray(Z,0),ne=z.TEXTURE_2D_ARRAY):(ue.setTexture2D(Z,0),ne=z.TEXTURE_2D),Dt.activeTexture(z.TEXTURE0),Dt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,Z.flipY),Dt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),Dt.pixelStorei(z.UNPACK_ALIGNMENT,Z.unpackAlignment);let wn=Dt.getParameter(z.UNPACK_ROW_LENGTH),Le=Dt.getParameter(z.UNPACK_IMAGE_HEIGHT),In=Dt.getParameter(z.UNPACK_SKIP_PIXELS),pn=Dt.getParameter(z.UNPACK_SKIP_ROWS),On=Dt.getParameter(z.UNPACK_SKIP_IMAGES);Dt.pixelStorei(z.UNPACK_ROW_LENGTH,We.width),Dt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,We.height),Dt.pixelStorei(z.UNPACK_SKIP_PIXELS,oe),Dt.pixelStorei(z.UNPACK_SKIP_ROWS,fe),Dt.pixelStorei(z.UNPACK_SKIP_IMAGES,de);let mn=w.isDataArrayTexture||w.isData3DTexture,zi=Z.isDataArrayTexture||Z.isData3DTexture;if(w.isDepthTexture){let Ue=ae.get(w),yn=ae.get(Z),Jn=ae.get(Ue.__renderTarget),je=ae.get(yn.__renderTarget);Dt.bindFramebuffer(z.READ_FRAMEBUFFER,Jn.__webglFramebuffer),Dt.bindFramebuffer(z.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let nn=0;nn<Jt;nn++)mn&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ae.get(w).__webglTexture,ot,de+nn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ae.get(Z).__webglTexture,Gt,ke+nn)),z.blitFramebuffer(oe,fe,oe+$t,fe+zt,Nt,Te,Nt+$t,Te+zt,z.DEPTH_BUFFER_BIT,z.NEAREST);Dt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Dt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(ot!==0||w.isRenderTargetTexture||ae.has(w)){let Ue=ae.get(w),yn=ae.get(Z);Dt.bindFramebuffer(z.READ_FRAMEBUFFER,V),Dt.bindFramebuffer(z.DRAW_FRAMEBUFFER,ht);for(let Jn=0;Jn<Jt;Jn++)mn?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ue.__webglTexture,ot,de+Jn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ue.__webglTexture,ot),zi?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,yn.__webglTexture,Gt,ke+Jn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,yn.__webglTexture,Gt),ot!==0?z.blitFramebuffer(oe,fe,oe+$t,fe+zt,Nt,Te,Nt+$t,Te+zt,z.COLOR_BUFFER_BIT,z.NEAREST):zi?z.copyTexSubImage3D(ne,Gt,Nt,Te,ke+Jn,oe,fe,$t,zt):z.copyTexSubImage2D(ne,Gt,Nt,Te,oe,fe,$t,zt);Dt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Dt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else zi?w.isDataTexture||w.isData3DTexture?z.texSubImage3D(ne,Gt,Nt,Te,ke,$t,zt,Jt,He,fn,We.data):Z.isCompressedArrayTexture?z.compressedTexSubImage3D(ne,Gt,Nt,Te,ke,$t,zt,Jt,He,We.data):z.texSubImage3D(ne,Gt,Nt,Te,ke,$t,zt,Jt,He,fn,We):w.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Gt,Nt,Te,$t,zt,He,fn,We.data):w.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Gt,Nt,Te,We.width,We.height,He,We.data):z.texSubImage2D(z.TEXTURE_2D,Gt,Nt,Te,$t,zt,He,fn,We);Dt.pixelStorei(z.UNPACK_ROW_LENGTH,wn),Dt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Le),Dt.pixelStorei(z.UNPACK_SKIP_PIXELS,In),Dt.pixelStorei(z.UNPACK_SKIP_ROWS,pn),Dt.pixelStorei(z.UNPACK_SKIP_IMAGES,On),Gt===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&z.generateMipmap(ne),Dt.unbindTexture()},this.initRenderTarget=function(w){ae.get(w).__webglFramebuffer===void 0&&ue.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ue.setTextureCube(w,0):w.isData3DTexture?ue.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ue.setTexture2DArray(w,0):ue.setTexture2D(w,0),Dt.unbindTexture()},this.resetState=function(){ft=0,lt=0,Tt=null,Dt.reset(),Bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=De._getDrawingBufferColorSpace(t),e.unpackColorSpace=De._getUnpackColorSpace()}};var Gp={type:"change"},ed={type:"start"},Wp={type:"end"},nh=new Xs,Vp=new ri,Lv=Math.cos(70*Bu.DEG2RAD),En=new G,Qn=2*Math.PI,ze={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},td=1e-6,ih=class extends _o{constructor(t,e=null){super(t,e),this.state=ze.NONE,this.target=new G,this.cursor=new G,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:$s.ROTATE,MIDDLE:$s.DOLLY,RIGHT:$s.PAN},this.touches={ONE:js.ROTATE,TWO:js.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new G,this._lastQuaternion=new oi,this._lastTargetPosition=new G,this._quat=new oi().setFromUnitVectors(t.up,new G(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ha,this._sphericalDelta=new ha,this._scale=1,this._panOffset=new G,this._rotateStart=new te,this._rotateEnd=new te,this._rotateDelta=new te,this._panStart=new te,this._panEnd=new te,this._panDelta=new te,this._dollyStart=new te,this._dollyEnd=new te,this._dollyDelta=new te,this._dollyDirection=new G,this._mouse=new te,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Dv.bind(this),this._onPointerDown=Nv.bind(this),this._onPointerUp=Uv.bind(this),this._onContextMenu=Gv.bind(this),this._onMouseWheel=Bv.bind(this),this._onKeyDown=kv.bind(this),this._onTouchStart=zv.bind(this),this._onTouchMove=Hv.bind(this),this._onMouseDown=Ov.bind(this),this._onMouseMove=Fv.bind(this),this._interceptControlDown=Vv.bind(this),this._interceptControlUp=Wv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ze.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Gp),this.update(),this.state=ze.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;En.copy(e).sub(this.target),En.applyQuaternion(this._quat),this._spherical.setFromVector3(En),this.autoRotate&&this.state===ze.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Qn:n>Math.PI&&(n-=Qn),s<-Math.PI?s+=Qn:s>Math.PI&&(s-=Qn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(En.setFromSpherical(this._spherical),En.applyQuaternion(this._quatInverse),e.copy(this.target).add(En),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let l=En.length();a=this._clampDistance(l*this._scale);let h=l-a;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),r=!!h}else if(this.object.isOrthographicCamera){let l=new G(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=h!==this.object.zoom;let u=new G(this._mouse.x,this._mouse.y,0);u.unproject(this.object),this.object.position.sub(u).add(l),this.object.updateMatrixWorld(),a=En.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(nh.origin.copy(this.object.position),nh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(nh.direction))<Lv?this.object.lookAt(this.target):(Vp.setFromNormalAndCoplanarPoint(this.object.up,this.target),nh.intersectPlane(Vp,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>td||8*(1-this._lastQuaternion.dot(this.object.quaternion))>td||this._lastTargetPosition.distanceToSquared(this.target)>td?(this.dispatchEvent(Gp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Qn/60*this.autoRotateSpeed*t:Qn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){En.setFromMatrixColumn(e,0),En.multiplyScalar(-t),this._panOffset.add(En)}_panUp(t,e){this.screenSpacePanning===!0?En.setFromMatrixColumn(e,1):(En.setFromMatrixColumn(e,0),En.crossVectors(this.object.up,En)),En.multiplyScalar(t),this._panOffset.add(En)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;En.copy(s).sub(this.target);let r=En.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,l=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Qn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Qn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Qn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Qn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,l=(t.pageY+e.y)*.5;this._updateZoomParameters(a,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new te,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Nv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Dv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Uv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Wp),this.state=ze.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Ov(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case $s.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ze.DOLLY;break;case $s.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ze.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ze.ROTATE}break;case $s.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ze.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ze.PAN}break;default:this.state=ze.NONE}this.state!==ze.NONE&&this.dispatchEvent(ed)}function Fv(i){switch(this.state){case ze.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ze.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ze.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Bv(i){this.enabled===!1||this.enableZoom===!1||this.state!==ze.NONE||(i.preventDefault(),this.dispatchEvent(ed),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Wp))}function kv(i){this.enabled!==!1&&this._handleKeyDown(i)}function zv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case js.ROTATE:if(this.enableRotate===!1){this.state=ze.NONE;break}this._handleTouchStartRotate(i),this.state=ze.TOUCH_ROTATE;break;case js.PAN:if(this.enablePan===!1){this.state=ze.NONE;break}this._handleTouchStartPan(i),this.state=ze.TOUCH_PAN;break;default:this.state=ze.NONE}break;case 2:switch(this.touches.TWO){case js.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ze.TOUCH_DOLLY_PAN;break;case js.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ze.TOUCH_DOLLY_ROTATE;break;default:this.state=ze.NONE}break;default:this.state=ze.NONE}this.state!==ze.NONE&&this.dispatchEvent(ed)}function Hv(i){switch(this._trackPointer(i),this.state){case ze.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ze.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ze.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ze.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ze.NONE}}function Gv(i){this.enabled!==!1&&i.preventDefault()}function Vv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Wv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Xv=`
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
.grleg .grlf>summary{cursor:pointer;font-size:12.5px;color:#666;text-decoration:underline;margin:2px 0}`;function Ze(i,t){let e=i*374761393+t*668265263;return e=(e^e>>>13)*1274126177,((e^e>>>16)>>>0)/4294967295}function ti(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),l=r*r*(3-2*r),h=Ze(e,n),u=Ze(e+1,n),f=Ze(e,n+1),p=Ze(e+1,n+1);return h+(u-h)*a+(f-h)*l+(h-u-f+p)*a*l}function di(i,t,e=5){let n=0,s=.5,r=1;for(let a=0;a<e;a++)n+=s*ti(i*r,t*r),r*=2.03,s*=.5;return n}function qv(i,t,e=4){let n=0,s=.5,r=1;for(let a=0;a<e;a++){let l=1-Math.abs(ti(i*r,t*r)*2-1);n+=s*l*l,r*=2.1,s*=.5}return n}var Re=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},_n=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e];function Yv(i,t){let[e,n,s]=i.map(y=>y/255),r=Math.max(e,n,s),a=Math.min(e,n,s),l=(r+a)/2,h=0,u=0,f=r-a;f>1e-6&&(h=l>.5?f/(2-r-a):f/(r+a),u=r===e?(n-s)/f+(n<s?6:0):r===n?(s-e)/f+2:(e-n)/f+4,u/=6),h=Math.min(1,h*1.5+.08),l=t?Math.min(.36,Math.max(.24,l)):Math.min(.62,Math.max(.42,l));let p=l<.5?l*(1+h):l+h-l*h,g=2*l-p,d=y=>(y=(y+1)%1,y<1/6?g+(p-g)*6*y:y<.5?p:y<2/3?g+(p-g)*(2/3-y)*6:g);return[d(u+1/3)*255,d(u)*255,d(u-1/3)*255]}var sh=new Map;function ys(i){let t=0;for(let e=0;e<i.hn.length;e+=97)t+=i.hn[e]*(e+1);return(i.dataView&&i.place?"dv|":i.plain&&i.place?"pl|":"")+(i.place&&window.gsmNoRef?"nr|":"")+i.VX+","+i.VY+","+i.notes.length+","+t.toFixed(4)+","+i.notes.map(e=>e.k+":"+e.e+":"+Math.round(e.x)+":"+Math.round(e.y)).join(";")}function Io(i,t){if(!document.getElementById("gsm-relcss")){let o=document.createElement("style");o.id="gsm-relcss",o.textContent=Xv,document.head.appendChild(o)}let e=t.VX,n=t.VY,s=t.CX,r=t.CY,a=(e-1)*s,l=(n-1)*r,h=58,u=.45,f=t.place||null,p=f&&!t.dataView?f:null,g=!!(f&&!p),d=document.createElement("div");d.className="grel pnet",i.appendChild(d);let y=document.createElement("div");y.className="lbs",d.appendChild(y);let T=document.createElement("div");T.className="attr",T.style.display="none",T.textContent="Imagery \xA9 Esri, Maxar, Earthstar Geographics, and the GIS User Community \xB7 Powered by Esri",d.appendChild(T);let _=document.createElement("div");_.className="busy",_.textContent="Building the landscape\u2026",d.appendChild(_);let x=document.createElement("div");x.className="grbrand",x.innerHTML="<b>THE BEAR CANYON METHOD</b> \xB7 BY OPERATIONAL COHERENCE",i.appendChild(x);let b=document.createElement("div");b.className="grleg",i.appendChild(b);function P(o,c,m){let M=Math.max(0,Math.min(e-1.001,c/s)),E=Math.max(0,Math.min(n-1.001,m/r)),A=M|0,I=E|0,B=M-A,k=E-I,U=(O,Y)=>o[Y*e+O];return U(A,I)*(1-B)*(1-k)+U(A+1,I)*B*(1-k)+U(A,I+1)*(1-B)*k+U(A+1,I+1)*B*k}let R=12,D=28,N=24,v=65,C=(t.notes||[]).filter(o=>o.e!=null),j=(o,c)=>{let m=1e9;for(let M of C){let E=(M.x-o)**2+(M.y-c)**2;E<m&&(m=E)}return Math.sqrt(m)},W=220,J=Math.max(2,Math.round(W*l/a)),nt=new Float32Array(W*J);if(!p&&C.length)for(let o=0;o<J;o++)for(let c=0;c<W;c++)nt[o*W+c]=j(c/(W-1)*a,o/(J-1)*l);let st=(o,c)=>{let m=Math.max(0,Math.min(W-1.001,o/a*(W-1))),M=Math.max(0,Math.min(J-1.001,c/l*(J-1))),E=m|0,A=M|0,I=m-E,B=M-A,k=(U,O)=>nt[O*W+U];return k(E,A)*(1-I)*(1-B)+k(E+1,A)*I*(1-B)+k(E,A+1)*(1-I)*B+k(E+1,A+1)*I*B},V=(o,c)=>p||!C.length?1:1-Re(R,D,st(o,c)),ht=(o,c)=>p||!C.length?1:1-Re(N,v,st(o,c)),ft=0;if(!p)if(t.__hneu!=null)ft=t.__hneu;else{let o=Array.from(t.hn).sort((c,m)=>c-m);ft=o[o.length>>1]}let lt=(o,c)=>{let m=P(t.hn,o,c)*h;if(p)return m;let M=ht(o,c);return M>.999?m:m*M+(ft*h+(di(o*.02+40,c*.02-9,3)-.5)*9)*(1-M)},Tt=p?156543.03392*Math.cos(Math.atan(Math.sinh(Math.PI*(1-2*(p.Y0+l/2/p.k)/256))))/p.k:1,dt=p&&p.elev&&p.elev.hi>p.elev.lo?(p.elev.hi-p.elev.lo)/Tt:0,bt=dt?Math.max(1,Math.min(2.5,140/dt)):2.5,wt=bt>1.05?"with heights exaggerated "+Math.round(bt*10)/10+"\xD7 so its slopes and benches show":"true to scale";function se(o,c){let m=Math.floor(o),M=Math.floor(c),E=9,A=9,I=0;for(let B=-1;B<=1;B++)for(let k=-1;k<=1;k++){let U=m+B,O=M+k,Y=U+Ze(U,O)-o,q=O+Ze(O+71,U+13)-c,X=Y*Y+q*q;X<E?(A=E,E=X,I=Ze(U+5,O+3)):X<A&&(A=X)}return[Math.sqrt(E),Math.sqrt(A),I]}let be=6,_t=(o,c,m)=>{let M=m/be+o*.025-c*.012+(di(o*.05+11,c*.05,3)-.5)*1.8;return M+.3*Math.sin(M*2.1+1.3)+.12*Math.sin(M*4.7)};function Zt(o,c){if(p)return p.elev?p.elev(o,c)/Tt*bt:0;let m=.6,M=(lt(o+m,c)-lt(o-m,c))/(2*m),E=(lt(o,c+m)-lt(o,c-m))/(2*m),A=Math.hypot(M,E),I=Re(.25,1.1,A),B=A>1e-4?-E/A:1,k=A>1e-4?M/A:0,U=o*B+c*k,O=(o*M+c*E)/(A||1),Y=(qv(U*.18+ti(o*.04,c*.04)*2,O*.025,3)-.4)*1.6*I,q=lt(o,c),X=_t(o,c,q),K=Math.floor(X),tt=X-K,H=.2+.8*Re(.55,.7,Ze(K+77,31)*.6+ti(o*.035+K*1.7,c*.035-K*.9)*.7),ut=Re(.5,1.25,A)*Re(.2,.45,di(U*.07+K*3.7,O*.05+5,3)),Et=(Re(.68,.9,tt)-tt+.29)*be*.95*ut*H;return q+Y*(1-.5*ut)+Et+(di(o*.08+3,c*.08+7,4)-.5)*1.1*(1-.8*ut)+(di(o*.35,c*.35,3)-.5)*.3*(1-.6*ut)}let ee=p?2:3,Wt=ee*(e-1)+1,Lt=ee*(n-1)+1,ve=ys(t),cn=sh.has(ve),jt=sh.get(ve)||{},ge=jt.hGrid||new Float32Array(Wt*Lt),Ne=1e9;if(!jt.hGrid)for(let o=0;o<Lt;o++)for(let c=0;c<Wt;c++){let m=Zt(c/(Wt-1)*a,o/(Lt-1)*l);ge[o*Wt+c]=m}for(let o=0;o<ge.length;o++)ge[o]<Ne&&(Ne=ge[o]);jt.hGrid=ge,sh.set(ve,jt);let _e=Ne-7;function kt(o,c){let m=Math.max(0,Math.min(Wt-1.001,o/a*(Wt-1))),M=Math.max(0,Math.min(Lt-1.001,c/l*(Lt-1))),E=m|0,A=M|0,I=m-E,B=M-A,k=(U,O)=>ge[O*Wt+U];return k(E,A)*(1-I)*(1-B)+k(E+1,A)*I*(1-B)+k(E,A+1)*(1-I)*B+k(E+1,A+1)*I*B}let xe=t.emo.length,on=t.emo.map(o=>/accept/i.test(o[0])?0:/indiff/i.test(o[0])?1:/distrust/i.test(o[0])?2:/aggress/i.test(o[0])?3:4),Je=on.indexOf(4),Zn=t.notes.filter(o=>o.e!=null),Ke=t.emo.map((o,c)=>Yv(o[1],c===Je)),dn=on.indexOf(1),Cn=[];if(dn>=0&&!p){let o=Zn.filter(E=>E.e===dn),c=o.map((E,A)=>A),m=E=>c[E]===E?E:c[E]=m(c[E]),M=[];for(let E=0;E<o.length;E++)for(let A=E+1;A<o.length;A++)M.push([Math.hypot(o[E].x-o[A].x,o[E].y-o[A].y),E,A]);M.sort((E,A)=>E[0]-A[0]).forEach(([E,A,I])=>{E>95||m(A)===m(I)||(c[m(A)]=m(I),Cn.push([o[A].x,o[A].y,o[I].x,o[I].y]))})}let Gn=(o,c)=>{let m=0;return Cn.forEach(([M,E,A,I])=>{let B=A-M,k=I-E,U=Math.max(0,Math.min(1,((o-M)*B+(c-E)*k)/(B*B+k*k||1))),O=(M+U*B-o)**2+(E+U*k-c)**2;m+=2.4*Math.exp(-O/(2*8*8))}),m},z={w:150};z.h=Math.round(z.w*l/a),z.a=new Float32Array(z.w*z.h*(xe+3));for(let o=0;o<z.h;o++)for(let c=0;c<z.w;c++){let m=c/(z.w-1)*a,M=o/(z.h-1)*l,E=new Float32Array(xe),A=(o*z.w+c)*(xe+3);Zn.forEach(tt=>{E[tt.e]+=Math.exp(-((tt.x-m)**2+(tt.y-M)**2)/(2*26*26))}),Cn.length&&(E[dn]+=Gn(m,M));let I=0,B=0;for(let tt=0;tt<xe;tt++){let H=(E[tt]*(tt===Je?1.6:1))**2.2;z.a[A+tt]=H,B+=H,I+=E[tt]}for(let tt=0;tt<xe;tt++)z.a[A+tt]/=B||1;z.a[A+xe]=Re(.04,.5,I),z.a[A+xe+2]=Cn.length?Re(.9,2,Gn(m,M)):0;let k=[...E.keys()].sort((tt,H)=>E[H]-E[tt]),U=k[0],O=k[1],Y=E[U],q=E[O];z.a[A+xe+1]=Math.abs(on[U]-on[O])<2||on[U]===1||on[O]===1||q<.03?0:Re(.22,.42,q/(Y+q));let X=-1,K=0;if(Zn.forEach(tt=>{let H=Math.exp(-((tt.x-m)**2+(tt.y-M)**2)/128);H>K&&(K=H,X=tt.e)}),X>=0){let tt=Re(.25,.7,K)*(1-z.a[A+X]);if(tt>.001){for(let H=0;H<xe;H++)z.a[A+H]=z.a[A+H]*(1-tt)+(H===X?tt:0);z.a[A+xe+1]*=1-tt,X!==dn&&(z.a[A+xe+2]*=1-tt),z.a[A+xe]=Math.max(z.a[A+xe],tt)}}{let tt=V(m,M);z.a[A+xe]*=tt,z.a[A+xe+1]*=tt}}function Vn(o,c){let m=Math.min(z.w-1.001,o/a*(z.w-1)),M=Math.min(z.h-1.001,c/l*(z.h-1)),E=m|0,A=M|0,I=m-E,B=M-A,k=(Y,q,X)=>z.a[(q*z.w+Y)*(xe+3)+X],U=Y=>k(E,A,Y)*(1-I)*(1-B)+k(E+1,A,Y)*I*(1-B)+k(E,A+1,Y)*(1-I)*B+k(E+1,A+1,Y)*I*B,O=[0,0,0];for(let Y=0;Y<xe;Y++){let q=U(Y);O=[O[0]+Ke[Y][0]*q,O[1]+Ke[Y][1]*q,O[2]+Ke[Y][2]*q]}return[O,U(xe),U(xe+1),U(xe+2)]}let re=p?2560:1600,ye=Math.round(re*l/a),Dt=t.__into||null,Ye=Dt?Dt.tcv:jt.tcv||document.createElement("canvas");!Dt&&!jt.tcv&&(Ye.width=re,Ye.height=ye);let ae=p?null:Dt?Dt.ncv:jt.ncv||document.createElement("canvas");ae&&!Dt&&!jt.ncv&&(ae.width=re,ae.height=ye);let ue=p?null:Dt?Dt.mcv:jt.mcv||document.createElement("canvas");ue&&!Dt&&!jt.mcv&&(ue.width=re,ue.height=ye);let L=ee,S=Math.floor((Wt-1)/L)+1,at=Math.floor((Lt-1)/L)+1,At=jt.hao||new Float32Array(S*at);if(!p&&!jt.hao)for(let o=0;o<at;o++)for(let c=0;c<S;c++){let m=Math.min(a,c*L/(Wt-1)*a),M=Math.min(l,o*L/(Lt-1)*l),E=kt(m,M),A=0;for(let I=0;I<8;I++){let B=I*Math.PI/4+.3,k=Math.cos(B),U=Math.sin(B),O=0;for(let Y of[1.5,3,5,8,12,17,24]){let q=m+k*Y,X=M+U*Y;if(q<0||X<0||q>a||X>l)break;O=Math.max(O,(kt(q,X)-E)/Y)}A+=O/Math.sqrt(1+O*O)}At[o*S+c]=A/8}p||(jt.hao=At);let vt=(o,c)=>{let m=Math.max(0,Math.min(S-1.001,o/a*(Wt-1)/L)),M=Math.max(0,Math.min(at-1.001,c/l*(Lt-1)/L)),E=m|0,A=M|0,I=m-E,B=M-A,k=(U,O)=>At[O*S+U];return k(E,A)*(1-I)*(1-B)+k(E+1,A)*I*(1-B)+k(E,A+1)*(1-I)*B+k(E+1,A+1)*I*B};function Ut(o,c,m){c=c||[[0,0,re,ye]],m=m||{};let M=Ye.getContext("2d"),E=m.img||(m.img=M.createImageData(re,ye)),A=E.data,I=o&&o.data,B=ae?m.DT||(m.DT=new Float32Array(re*ye)):null,k=ae?m.RW||(m.RW=new Uint8Array(re*ye)):null,U=[98,108,62],O=[140,134,86],Y=[124,96,66],q=[86,68,50],X=[122,118,112],K=[168,160,148],tt=Rt=>.3*Rt[0]+.59*Rt[1]+.11*Rt[2],H=[184,170,150],ut=[176,144,126],Et=[150,146,140],qt=[158,156,108],Q=[104,96,88],gt=[150,138,94],pt=[100,112,64],Mt=[66,80,50],St=[142,98,70],Ft=[100,74,56],Vt=[170,156,138];for(let Rt of c)for(let ce=Rt[1];ce<Rt[3];ce++)for(let Se=Rt[0];Se<Rt[2];Se++){let he=Se/(re-1)*a,pe=ce/(ye-1)*l,Xe=a/re*1.5,Dn=kt(he,pe),Un=(kt(he+Xe,pe)-kt(he-Xe,pe))/(2*Xe),Ce=(kt(he,pe+Xe)-kt(he,pe-Xe))/(2*Xe),rn=Math.hypot(Un,Ce),ni=kt(he+3*Xe,pe)+kt(he-3*Xe,pe)+kt(he,pe+3*Xe)+kt(he,pe-3*Xe)-4*Dn,Vi=di(he*.08,pe*.08,4),Rh=ti(he*1.7,pe*1.7),Jo=Ze(Se,ce),Ua=di(he*.05+9,pe*.05,4),Oa=Re(.55,1.15,rn+(Vi-.5)*.5),Fa=p?1:V(he,pe),mi=Oa*Fa,cr=Math.min(1,Re(.25,.55,rn+(Vi-.5)*.6)*(1-mi)+Oa*(1-Fa)*.85),[Ch,Im,Lr,Dd]=Vn(he,pe);p&&(Lr=0);let Os,Ko,Ba,Ud=0,$o=0;if(p)Os=_n(U,O,Re(.35,.75,Ua)),Ko=_n(Y,q,Re(-.2,-.9,Dn/h)*.8),Ba=_n(X,K,Rh*.7).map(un=>un*(.92+.08*ti(he*.6,pe*.6)));else{let un=Math.max(mi,Lr),Fs=Math.min(1,cr+Re(-.4,-1,Dn/h)*.5*(1-mi));if(Ba=Ko=Os=[0,0,0],un>.003){let Bs=rn>1e-4?-Ce/rn:1,ns=rn>1e-4?Un/rn:0,gi=he*Bs+pe*ns,Dr=(he*Un+pe*Ce)/(rn||1),Ur=_t(he,pe,lt(he,pe)),hr=Ur*3,xi=Math.floor(Ur),Od=hr-Math.floor(hr),Fd=Ze(xi+300,17),Um=Re(.45,.6,Ur-xi)*(1-Re(.9,.97,Ur-xi)),Om=Fd<.42?_n(H,Et,Ze(xi+9,4)*.5):Fd<.75?_n(ut,H,Ze(xi+2,8)*.6):_n(Et,ut,Ze(xi+5,1)*.4),Bd=Re(.78,.98,Od),kd=1-Re(0,.07,Od),[Fm,Bm]=se(gi*.42+hr*.35,hr*.9+gi*.05),Ih=1-Re(.015,.09,Bm-Fm),zd=(1-Re(0,.06,Math.abs(Math.sin(gi*.55+(ti(he*.2,pe*.2)-.5)*4))))*Re(.55,.75,Ze(xi+40,2)),km=Re(.62,.72,di(he*.22+40,pe*.22,3))*(1-Ih)*.4,zm=Re(.62,.82,ti(gi*1.1,Dr*.07+xi*.3))*.3,Hd=di(he*2.2,pe*2.2,3)-.5;Ba=_n(_n(Om,qt,km),Q,Math.max(zm,Ih*.2,zd*.15,Bd*.2,Um*.22)).map(Hm=>Hm*(1+Hd*.1)*(1+kd*.04)),Ud=(-.32*Bd+.08*kd-.45*Ih-.25*zd+.36*Hd)*.3}if(Fs>.003&&mi<.997){let[Bs,,ns]=se(he*1.6,pe*1.6),gi=Re(.3,.16,Bs)*Re(.62,.75,ns);Ko=_n(_n(St,Ft,Re(-.2,-.9,Dn/h)*.8+(ti(he*.3,pe*.3)-.5)*.5),Vt.map(Dr=>Dr*(.8+.25*ns)),gi*.55),$o+=.1*gi*Fs}if(Fs<.997&&mi<.997){let Bs=ti(he*6.5,pe*6.5)*.65+ti(he*13.1,pe*13.1)*.35,ns=di(he*.6+7,pe*.6-3,2);Os=_n(_n(pt,gt,Re(.3,.7,Ua)),Mt,Re(.55,.85,ns)*.3).map(xi=>xi*(.94+.12*Bs)),$o+=(.06*(Bs-.5)+.08*(ns-.5))*(1-Fs);let gi=ti(he*22+ti(he*3,pe*3)*2,pe*5.5)-.5,Dr=Re(.62,.74,di(he*.18-13,pe*.18+5,3))*(1-Re(.4,.75,Ua)),Ur=Re(.5,.72,di(he*.035+21,pe*.035-4,3)),hr=Re(.55,.8,Ze(Se*3+1,ce*7+2));Os=_n(Os.map(xi=>xi*(1+gi*.14)),_n(St,Vt,.35+hr*.35),Dr*.7),Os=_n(Os,[92,78,58],Ur*.35*(.6+.4*ti(he*2.5,pe*2.5))),$o+=(gi*.05+hr*Dr*.08)*(1-Fs)}}let Ph=(ce*re+Se)*4,Fn=I?[I[Ph],I[Ph+1],I[Ph+2]]:_n(_n(Os,Ko,cr+Re(-.4,-1,Dn/h)*.5*(1-mi)),Ba,mi),Lm=I?1:p?.93+.14*Jo:.96+.08*Jo;Fn=Fn.map(un=>un*Lm);let Nr=Math.max(-.28,Math.min(.18,-ni*(p?.5:.11)));if(!p){Nr=Math.max(-.42,Nr*.7-vt(he,pe)*.5);let un=kt(he+Xe,pe)+kt(he-Xe,pe)+kt(he,pe+Xe)+kt(he,pe-Xe)-4*Dn;Nr+=Math.min(.1,Math.max(0,-un-.02)*.6)*Re(.15,.5,rn)}if(Fn=Fn.map(un=>un*(1+Nr)),p){let un=(kt(he+Xe,pe)-kt(he-Xe,pe))/(2*Xe),Fs=(kt(he,pe+Xe)-kt(he,pe-Xe))/(2*Xe),Bs=Math.hypot(un,Fs,1),ns=((un+Fs)*.7071+1)*.7071/Bs/.7071-1;Fn=Fn.map(gi=>Math.min(255,gi*(1+Math.max(-.45,Math.min(.3,ns*.9)))))}Lr>.01&&(Fn=_n(Fn,Ba.map(un=>un*(1+Nr)),Lr*.85));let Nm=tt(Fn),Dm=tt(Ch)||1;Fn=_n(Fn,p?Ch:Ch.map(un=>Math.min(255,un*Nm/Dm*1.05)),(p?t.plain?0:.42:u)*Im*(1-Lr)),Dd>.01&&!(p&&t.plain)&&(Fn=_n(Fn,Ke[dn].map(un=>un*(.9+.1*(1+Nr))),.8*Dd));let jo=(ce*re+Se)*4;if(A[jo]=Fn[0],A[jo+1]=Fn[1],A[jo+2]=Fn[2],A[jo+3]=255,B){let un=Math.max(mi,Lr);B[ce*re+Se]=$o*(1-un)+Ud*un,k[ce*re+Se]=un*255}}if(c.forEach(Rt=>M.putImageData(E,0,0,Rt[0],Rt[1],Rt[2]-Rt[0],Rt[3]-Rt[1])),B){let Rt=ae.getContext("2d"),ce=m.ni||(m.ni=Rt.createImageData(re,ye)),Se=ce.data,he=.5/(a/re),pe=c.map(Ce=>[Ce[0]?Ce[0]+1:0,Ce[1]?Ce[1]+1:0,Ce[2]<re?Ce[2]-1:re,Ce[3]<ye?Ce[3]-1:ye]);for(let Ce of pe)for(let rn=Ce[1];rn<Ce[3];rn++)for(let ni=Ce[0];ni<Ce[2];ni++){let Vi=B[rn*re+Math.max(0,ni-1)],Rh=B[rn*re+Math.min(re-1,ni+1)],Jo=B[Math.max(0,rn-1)*re+ni],Ua=B[Math.min(ye-1,rn+1)*re+ni],Oa=-(Rh-Vi)/2*he,Fa=(Ua-Jo)/2*he,mi=Math.hypot(Oa,Fa,1),cr=(rn*re+ni)*4;Se[cr]=(Oa/mi*.5+.5)*255,Se[cr+1]=(Fa/mi*.5+.5)*255,Se[cr+2]=(1/mi*.5+.5)*255,Se[cr+3]=255}pe.forEach(Ce=>Rt.putImageData(ce,0,0,Ce[0],Ce[1],Ce[2]-Ce[0],Ce[3]-Ce[1]));let Xe=ue.getContext("2d"),Dn=m.mi||(m.mi=Xe.createImageData(re,ye)),Un=Dn.data;for(let Ce of c)for(let rn=Ce[1];rn<Ce[3];rn++)for(let ni=Ce[0];ni<Ce[2];ni++){let Vi=rn*re+ni;Un[4*Vi]=Un[4*Vi+1]=Un[4*Vi+2]=k[Vi],Un[4*Vi+3]=255}c.forEach(Ce=>Xe.putImageData(Dn,0,0,Ce[0],Ce[1],Ce[2]-Ce[0],Ce[3]-Ce[1]))}}function Xt(o){let c=!o||!o.hGrid||o.hGrid.length!==ge.length||!o.EF,m=new Float32Array((Wt+1)*(Lt+1)),M=xe+3,E=z.w,A=z.h,I=!c&&o.EF.a&&o.EF.a.length===z.a.length;if(!c)for(let X=0;X<Lt;X++)for(let K=0;K<Wt;K++){let tt=X*Wt+K,H=Math.abs(ge[tt]-o.hGrid[tt])>.12?1:0;if(!H)if(!I)H=1;else{let ut=(Math.round(X/(Lt-1)*(A-1))*E+Math.round(K/(Wt-1)*(E-1)))*M;for(let Et=0;Et<M;Et++)if(Math.abs(z.a[ut+Et]-o.EF.a[ut+Et])>.02){H=1;break}}m[(X+1)*(Wt+1)+K+1]=H+m[X*(Wt+1)+K+1]+m[(X+1)*(Wt+1)+K]-m[X*(Wt+1)+K]}let B=(X,K,tt,H)=>m[(H+1)*(Wt+1)+tt+1]-m[K*(Wt+1)+tt+1]-m[(H+1)*(Wt+1)+X]+m[K*(Wt+1)+X],k=48,U=26,O=[],Y=X=>Math.max(0,Math.min(Wt-1,Math.floor(X/a*(Wt-1)))),q=X=>Math.max(0,Math.min(Lt-1,Math.floor(X/l*(Lt-1))));for(let X=0;X<ye;X+=k)for(let K=0;K<re;K+=k){let tt=K/(re-1)*a-U,H=Math.min(re,K+k)/(re-1)*a+U,ut=X/(ye-1)*l-U,Et=Math.min(ye,X+k)/(ye-1)*l+U;if(!c&&B(Y(tt),q(ut),Math.min(Wt-1,Y(H)+1),Math.min(Lt-1,q(Et)+1))<=0)continue;let qt=[Math.max(0,K-2),Math.max(0,X-2),Math.min(re,K+k+2),Math.min(ye,X+k+2)];qt.k=K+","+X,qt.x=(K+k/2)/(re-1)*a,qt.y=(X+k/2)/(ye-1)*l,O.push(qt)}return O}let mt=null,xt={};if(Dt?mt=Xt(t.__prev):jt.tcv||Ut(null),Dt||(jt.tcv=Ye,ae&&(jt.ncv=ae,jt.mcv=ue)),t.__ground)return cn||sh.delete(ve),{hGrid:ge,tcv:Ye,ncv:ae,mcv:ue,EF:z,tiles:mt||[],paintTiles:o=>Ut(null,o,xt)};function Ht(){if(!p)return;if(jt.placed){T.style.display="";return}let o=a/p.k,c=Math.max(1,Math.min(18,Math.round(Math.log2(re*1.3/o)))),m,M,E,A,I=()=>{let q=2**c;m=Math.floor(p.X0*q/256),M=Math.floor((p.X0+o)*q/256),E=Math.floor(p.Y0*q/256),A=Math.floor((p.Y0+l/p.k)*q/256)};for(I();(M-m+1)*(A-E+1)>64&&c>1;)c--,I();let B=2**c,k=re/(o*B),U=ye/(l/p.k*B),O=(q,X)=>new Promise(K=>{let tt=document.createElement("canvas");tt.width=re,tt.height=ye;let H=tt.getContext("2d");X&&(H.fillStyle="#c9c4b8",H.fillRect(0,0,re,ye));let ut=(M-m+1)*(A-E+1),Et=0,qt=()=>{--ut===0&&K(Et?tt:null)};setTimeout(()=>{ut=1,qt()},2e4);for(let Q=m;Q<=M;Q++)for(let gt=E;gt<=A;gt++){let pt=new Image;pt.crossOrigin="anonymous",pt.onload=()=>{try{H.drawImage(pt,(Q*256-p.X0*B)*k,(gt*256-p.Y0*B)*U,256*k+1,256*U+1),Et++}catch{}qt()},pt.onerror=qt,pt.src=q.replace("{z}",c).replace("{y}",gt).replace("{x}",Q)}}),Y="https://server.arcgisonline.com/ArcGIS/rest/services/";Promise.all([O(Y+"World_Imagery/MapServer/tile/{z}/{y}/{x}",1),O(Y+"Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}"),O(Y+"Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}")]).then(([q,X,K])=>{if(!Pr)return;let tt=null;try{tt=q&&q.getContext("2d").getImageData(0,0,re,ye)}catch{tt=null}tt&&Ut(tt);let H=Ye.getContext("2d");(t.plain||window.gsmNoRef?[]:[X,K]).forEach(ut=>{if(ut)try{H.drawImage(ut,0,0)}catch{}}),(t.plain?[]:p.areas||[]).forEach(ut=>{if(!ut.pts||ut.pts.length<3)return;H.beginPath(),ut.pts.forEach((qt,Q)=>H[Q?"lineTo":"moveTo"](qt[0]/a*re,qt[1]/l*ye)),H.closePath();let Et=ut.e==null?[255,255,255]:Ke[ut.e];H.fillStyle=`rgba(${Et.map(qt=>qt|0).join(",")},0.5)`,H.fill(),H.lineJoin="round",H.lineWidth=10,H.strokeStyle="rgba(255,255,255,0.9)",H.stroke(),H.lineWidth=5,H.strokeStyle=`rgb(${Et.map(qt=>qt*.7|0).join(",")})`,H.stroke()}),tt&&(jt.placed=1,T.style.display=""),$e.needsUpdate=!0,Oe=!0})}let F=new Qc({antialias:!0,preserveDrawingBuffer:!0});F.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),F.shadowMap.enabled=!0,F.shadowMap.type=p?gr:cc,F.outputColorSpace=ln,F.toneMapping=yo,F.toneMappingExposure=1.3,d.insertBefore(F.domElement,y),_.remove();let it=new sa;it.background=new Ee("#ffffff");let $=new Wn(30,1.6,1,5e3),yt=new ih($,F.domElement);yt.enableDamping=!0,yt.maxPolarAngle=Math.PI*.47,yt.minDistance=120,yt.maxDistance=1400,it.add(p?new oa(16777215,10130308,1):new oa(14871541,9403494,.85));let Ct=new la(p?16774890:16773340,3.3);p?Ct.position.set(-260,260,-160):Ct.position.set(-290,215,-175),Ct.castShadow=!0,Ct.shadow.mapSize.set(p?2048:4096,p?2048:4096),Ct.shadow.bias=-6e-4,Ct.shadow.normalBias=.6,Object.assign(Ct.shadow.camera,{left:-260,right:260,top:200,bottom:-200,near:10,far:900}),it.add(Ct);let Bt=new la(16777215,.9);if(Bt.position.set(120,90,400),it.add(Bt),!p){let o=new sa,c=new ms(10,32,16),m=new bi({side:Rn,vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec3 d; void main(){ float y = normalize(d).y; vec3 c = y > 0.0 ? mix(vec3(0.95, 0.93, 0.88), vec3(0.55, 0.68, 0.88), pow(y, 0.6)) : mix(vec3(0.62, 0.52, 0.42), vec3(0.32, 0.27, 0.22), -y); gl_FragColor = vec4(c * 1.4, 1.0); }"});o.add(new le(c,m));let M=new xa(F);it.environment=M.fromScene(o,.02).texture,it.environmentIntensity=.3,M.dispose()}let ie={n:{value:1e5},f:{value:2e5}},Ae=!1,Pt=()=>{if(!p&&Ae)ie.n.value=1e5,ie.f.value=2e5;else if(!p){let o=$.position.distanceTo(yt.target);ie.n.value=o*.9,ie.f.value=o*1.5}F.render(it,$)},It=o=>o-a/2,Yt=o=>o-l/2,Ot=new ps(a,l,Wt-1,Lt-1);Ot.rotateX(-Math.PI/2);let Fe=Ot.attributes.position;for(let o=0;o<Wt*Lt;o++)Fe.setY(o,ge[o]);Ot.computeVertexNormals();let $e=new ci(Ye);$e.colorSpace=ln,$e.anisotropy=8;let en=new Ve({map:$e,roughness:.95});if(ae){let o=new ci(ae);o.anisotropy=8,en.normalMap=o,en.normalScale.set(1,1)}if(ue){let o=new ci(ue);en.userData.mt=o,en.onBeforeCompile=c=>{c.uniforms.rockMask={value:o},c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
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
{ float hz = clamp((length(vViewPosition) - hazeN) / max(1.0, hazeF - hazeN), 0.0, 1.0); gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.86, 0.89, 0.93), hz * 0.2); }`).replace("uniform sampler2D rockMask;","uniform sampler2D rockMask; uniform float hazeN; uniform float hazeF;"),c.uniforms.hazeN=ie.n,c.uniforms.hazeF=ie.f}}let vs=new le(Ot,en);vs.castShadow=vs.receiveShadow=!0,vs.userData.fix=1,it.add(vs);let ei=null,ya=null;if(g){let o=window.gsmNoRef?null:f.ref,c=document.createElement("canvas");c.width=o?o.width:1600,c.height=o?o.height:Math.round(1600*l/a);let m=c.getContext("2d");if(o)try{m.drawImage(o,0,0)}catch{}try{let A=m.getImageData(0,0,c.width,c.height).data,I=new Uint8Array(c.width*c.height),B=0;for(let k=0;k<I.length;k++)I[k]=A[4*k+3],I[k]>60&&(B=1);B&&(ei={A:I,w:c.width,h:c.height})}catch{}(f.areas||[]).forEach(A=>{if(!A.pts||A.pts.length<3)return;let I=c.width/a,B=c.height/l;m.beginPath(),A.pts.forEach((U,O)=>m[O?"lineTo":"moveTo"](U[0]*I,U[1]*B)),m.closePath();let k=A.e==null?[255,255,255]:Ke[A.e];m.lineJoin="round",m.lineWidth=6,m.strokeStyle="rgba(255,255,255,0.9)",m.stroke(),m.lineWidth=3,m.strokeStyle=`rgb(${k.map(U=>U*.7|0).join(",")})`,m.setLineDash([10,6]),m.stroke(),m.setLineDash([])});let M=new ci(c);M.colorSpace=ln,M.anisotropy=8;let E=new le(Ot,new Ve({map:M,transparent:!0,roughness:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));E.renderOrder=1,E.receiveShadow=!0,it.add(E),ya=E,T.textContent="Roads and place names \xA9 Esri, HERE, Garmin, \xA9 OpenStreetMap contributors, and the GIS User Community \xB7 Powered by Esri",o&&(T.style.display="")}let va=[],Ms=(o,c)=>{if(!ei)return 0;let m=Math.max(0,Math.min(ei.w-1,Math.round(o/a*(ei.w-1)))),M=Math.max(0,Math.min(ei.h-1,Math.round(c/l*(ei.h-1))));return ei.A[M*ei.w+m]/255};if(!p){let o=[],c=[],M=[];(t.routes||[]).forEach(I=>I.pts.forEach((B,k)=>{k%3===0&&M.push(B)}));for(let I=3;I<l-3;I+=2)for(let B=3;B<a-3;B+=2){let k=B+(Ze(B*7|0,I*13|0)-.5)*2,U=I+(Ze(I*11|0,B*5|0)-.5)*2,[,O,Y,q]=Vn(k,U);if(Y>.03||q>.03||ei&&Math.max(Ms(k,U),Ms(k+1.5,U),Ms(k-1.5,U),Ms(k,U+1.5),Ms(k,U-1.5))>.2)continue;let X=1e9;for(let Q of t.notes||[]){let gt=Math.hypot(Q.x-k,Q.y-U);gt<X&&(X=gt)}let K=0;if(O>.34||Math.hypot(k-t.GOAL.x,U-t.GOAL.y)<24||Math.hypot(k-t.START.x,U-t.START.y)<12||M.some(Q=>Math.hypot(Q[0]-k,Q[1]-U)<7))continue;let tt=.8;if(Math.hypot(kt(k+tt,U)-kt(k-tt,U),kt(k,U+tt)-kt(k,U-tt))/(2*tt)>.55)continue;let ut=di(k*.035+21,U*.035-4,3),Et=Ze(k*31|0,U*17|0),qt=Math.max(1-Re(.04,.34,O),K);Et<Math.min(.95,Re(.28,.58,ut)*1.05+.12)*qt?o.push([k,U,.75+.5*Ze(U*3|0,k*9|0),Ze(k|0,U*29|0)]):Et>1-(.08+Re(.3,.6,ut)*.16)*qt?o.push([k,U,.4+.25*Ze(k*5|0,U*3|0),Ze(U*7|0,k|0)]):Et>1-.85*qt*(1-.6*Re(.55,.75,ut))&&c.push([k,U,1.5+.9*Ze(k*3|0,U*19|0),Ze(U*23|0,k*3|0)])}let E=new Mn,A=(I,B,k)=>{B.forEach((U,O)=>{k(U),E.updateMatrix(),I.setMatrixAt(O,E.matrix)}),I.instanceMatrix.needsUpdate=!0,I.castShadow=!0,I.receiveShadow=!0,it.add(I)};if(o.forEach(I=>va.push([I[0],I[1]])),o.length){let I=new aa(1.35,4.6,7);I.translate(0,3.9,0);let B=new aa(1.05,3.2,6);B.rotateY(.5),B.translate(.12,5.8,-.08);let k=new vi(.16,.24,2.2,5);k.translate(0,1.1,0);let U=new Ve({color:16777215,roughness:.85,flatShading:!0,emissive:1054475,emissiveIntensity:.35}),O=new Ve({color:5916214,roughness:.95}),Y=new qs(I,U,o.length),q=new qs(B,U,o.length),X=new qs(k,O,o.length),K=new Ee,tt=H=>{E.position.set(It(H[0]),kt(H[0],H[1])-.2,Yt(H[1])),E.rotation.set((H[3]-.5)*.08,H[3]*6.28,(H[2]-1)*.1),E.scale.set(H[2]*(.9+.2*H[3]),H[2],H[2]*(.9+.2*H[3]))};A(Y,o,tt),A(q,o,tt),A(X,o,tt),o.forEach((H,ut)=>{K.setRGB(.2+.05*H[3],.28+.06*H[3],.17+.04*H[3],ln),Y.setColorAt(ut,K),K.setRGB(.24+.05*H[3],.33+.06*H[3],.2+.04*H[3],ln),q.setColorAt(ut,K)})}if(c.length){let I=[];for(let Y=0;Y<14;Y++){let q=Y/14*6.28+Ze(Y,3)*.6,X=.25+.35*Ze(Y,7),K=1.1+.9*Ze(Y,11),tt=.09,H=Math.cos(q)*.18,ut=Math.sin(q)*.18,Et=H+Math.cos(q)*X,qt=ut+Math.sin(q)*X,Q=-Math.sin(q)*tt,gt=Math.cos(q)*tt;I.push(H-Q,0,ut-gt,H+Q,0,ut+gt,Et,K,qt)}let k=new An;k.setAttribute("position",new qe(I,3)),k.computeVertexNormals();let U=new qs(k,new Ve({color:16777215,roughness:1,side:Yn}),c.length),O=new Ee;A(U,c,Y=>{E.position.set(It(Y[0]),kt(Y[0],Y[1])-.05,Yt(Y[1])),E.rotation.set(0,Y[3]*6.28,0),E.scale.set(Y[2],Y[2]*(.9+.4*Y[3]),Y[2])}),c.forEach((Y,q)=>{let X=Y[3];O.setRGB(.6-.2*X,.55-.08*X,.3-.06*X,ln),U.setColorAt(q,O)}),U.castShadow=!1}}function Bi(o){let c=new An,m=[],M=[];o.forEach(E=>{m.push(It(E[0]),kt(E[0],E[1]),Yt(E[1]),It(E[0]),_e,Yt(E[1]))});for(let E=0;E<o.length-1;E++){let A=2*E;M.push(A,A+1,A+2,A+2,A+1,A+3)}return c.setAttribute("position",new qe(m,3)),c.setIndex(M),c.computeVertexNormals(),c}let Ma=new Ve({color:1907738,roughness:1,side:Yn}),ba=200,$i={s:[],n:[],w:[],e:[]};for(let o=0;o<=ba;o++){let c=o/ba;$i.s.push([c*a,l]),$i.n.push([a-c*a,0]),$i.w.push([0,c*l]),$i.e.push([a,l-c*l])}Object.values($i).forEach(o=>{let c=new le(Bi(o),Ma);c.receiveShadow=!0,c.userData.wall=o,it.add(c)});{let o=1e9;$i.s.forEach(m=>{o=Math.min(o,kt(m[0],m[1]))});let c=o-_e;if(c>1.5){let m=document.createElement("canvas");m.width=2048,m.height=96;let M=m.getContext("2d");M.fillStyle="#d8d4cc",M.textAlign="center",M.textBaseline="middle",M.font="600 52px Helvetica, Arial, sans-serif";let E="The Bear Canyon Method by Operational Coherence";"letterSpacing"in M&&(M.letterSpacing="4px"),M.fillText(E,1024,50);let A=Math.min(2040,M.measureText(E).width+40),I=Math.min(c*.42,9),B=I*m.width/m.height*.98,k=new ci(m);k.colorSpace=ln,k.anisotropy=8;let U=new le(new ps(Math.min(B,a*.9),I),new zn({map:k,transparent:!0,opacity:.85,depthWrite:!1}));B>a*.9&&(U.scale.y=a*.9/B),U.userData.fix=1,U.position.set(0,_e+c*.5,l/2+.25),I>=4&&it.add(U)}if(!(c>1.5)||Math.min(c*.42,9)<4){let m=document.createElement("canvas");m.width=2048,m.height=96;let M=m.getContext("2d");M.fillStyle="#55524c",M.textAlign="center",M.textBaseline="middle",M.font="600 52px Helvetica, Arial, sans-serif","letterSpacing"in M&&(M.letterSpacing="4px"),M.fillText("The Bear Canyon Method by Operational Coherence",1024,50);let E=new ci(m);E.colorSpace=ln,E.anisotropy=8;let A=7,I=Math.min(A*m.width/m.height*.98,a*.9),B=new zn({map:E,transparent:!0,opacity:.85,depthWrite:!1}),k=new le(new ps(I,A*I/(A*m.width/m.height*.98)),B);k.rotation.x=-Math.PI/2,k.userData.fix=1,k.position.set(0,_e+.05,l/2+8),it.add(k)}}let ki=new le(new Di(a+30,4,l+30),new Ve({color:15658732,roughness:.9}));ki.position.y=_e-2,ki.receiveShadow=!0,ki.userData.fix=1,it.add(ki);let Sa=t.notes.map(o=>[o.x,o.y]).concat([[t.GOAL.x,t.GOAL.y],[t.START.x,t.START.y]]),Lo=[0,Math.PI,.35,Math.PI-.35,-.35,Math.PI+.35,.8,Math.PI-.8,-.8,Math.PI+.8,Math.PI/2,-Math.PI/2];function bs(o,c){let M=(A,I)=>A>=3&&A<=a-3&&I>=3&&I<=l-3&&Sa.every(B=>Math.hypot(B[0]-A,B[1]-I)>=15),E=[o,c];if(!M(o,c))t:for(let A=4;A<=40;A+=4)for(let I of Lo){let B=o+Math.cos(I)*A,k=c+Math.sin(I)*A;if(M(B,k)){E=[B,k];break t}}return Sa.push(E),E}let No=(t.qpos||[]).map(o=>{if(!o)return o;let c=bs(o.x,o.y);return Object.assign({},o,{x:c[0],y:c[1]})}),Ei=(t.read||[]).map(o=>o.at?bs(o.at[0],o.at[1]):o.at),fi=[],wi=new Ve({color:1118481,roughness:.6});function Pn(o,c,m,M,E,A,I,B,k){let U=document.createElement("div");U.className="lb "+c+(k?" hit":""),U.textContent=o,y.appendChild(U);let O={el:U,v:new G(It(m),kt(m,M)+E,Yt(M)),pri:A,ax:I||0,ay:B||0,info:k};return fi.push(O),k&&(U.addEventListener("mouseenter",Y=>{Nt||Te(O,Y)}),U.addEventListener("mouseleave",()=>{Nt||ke()}),U.addEventListener("click",Y=>{Y.stopPropagation(),Nt=Nt===O?null:O,Nt?Te(O,Y):ke()})),O}let br=[],Do=new ra({color:2236962,transparent:!0,opacity:.55}),w=t.clusters||null,Z={},ct=[];w&&w.list.forEach((o,c)=>o.ks.forEach(m=>{Z[m]=c}));let rt={},ot=[];w&&(t.read||[]).forEach((o,c)=>((o.text||"")+" "+(o.title||"")+" "+(o.cap||"")).replace(new RegExp("\\b"+(t.np||"N")+"(\\d+)\\b","g"),(m,M)=>((rt[+M]=rt[+M]||{})[c]=1,m)));function Gt(o){ot.forEach(c=>{c.hid=!(o!=null&&c.rds[o]),c.hid&&(c.el.style.display="none")}),Oe=!0}let $t=!!t.card;t.notes.forEach(o=>{if($t)return;let c=kt(o.x,o.y);if(w){let B=Z[o.k],k=B!=null,U=o.e==null?16777215:new Ee(`rgb(${t.emo[o.e][1].join(",")})`),O=new Ve({color:U,roughness:.5,transparent:!0,opacity:k?1:.5}),Y=new le(new ms(k?2.4:1.5,14,10),O);Y.position.set(It(o.x),c+(k?7:4.5),Yt(o.y)),k&&(Y.castShadow=!0),it.add(Y);let q=new zn({color:16777215,side:Rn,transparent:!0,opacity:k?1:.5}),X=new le(new ms(k?3.1:1.9,14,10),q);X.position.copy(Y.position),it.add(X);let K=null;k&&(K=new le(new vi(.3,.3,7,6),wi),K.position.set(It(o.x),c+3.5,Yt(o.y)),it.add(K)),ct.push({ci:k?B:-1,m:O,rm:q,st:K,base:k?1:.5});let tt={el:document.createElement("div")};rt[o.k]&&(tt=Pn((t.np||"N")+o.k,"nl",o.x,o.y,k?7:4.5,1,6,-8,{head:(t.np||"N")+o.k+" \xB7 "+(o.e==null?"no emotion marked":t.emo[o.e][0].toUpperCase())+(o.q?" \xB7 Q."+o.q:""),body:o.t||""}),tt.head=Y.position,tt.isN=1,tt.rds=rt[o.k],tt.hid=!0,tt.el.style.display="none",ot.push(tt)),br.push({q:o.q,st:X,hd:Y,lo:tt,sp:null}),K&&br.push({q:o.q,st:K,hd:Y,lo:{el:document.createElement("div")},sp:null});return}let m=new le(new vi(.4,.4,10,6),wi);m.position.set(It(o.x),c+5,Yt(o.y)),m.castShadow=!0,it.add(m);let M=!String(o.t||"").trim(),E=new le(new ms(M?2.2:2.8,18,12),new Ve({color:o.e==null?16777215:new Ee(`rgb(${t.emo[o.e][1].join(",")})`),roughness:.5}));E.position.set(It(o.x),c+11,Yt(o.y)),E.castShadow=!0,it.add(E);let A=M?Pn("","nl nw",o.x,o.y,11,0,6,-8,{head:(t.np||"N")+o.k+" \xB7 "+(o.e==null?"no emotion marked":t.emo[o.e][0].toUpperCase())+(o.q?" \xB7 Q."+o.q:""),body:"No words on this note."}):Pn((t.np||"N")+o.k,"nl",o.x,o.y,11,1,6,-8,{head:(t.np||"N")+o.k+" \xB7 "+(o.e==null?"no emotion marked":t.emo[o.e][0].toUpperCase())+(o.q?" \xB7 Q."+o.q:""),body:o.t||""});M&&(A.hid=!0);let I=null;if(t.spokes&&o.q){let B=No.find(k=>k&&k.q===o.q);if(B){let k=[];for(let U=0;U<=24;U++){let O=U/24,Y=B.x+(o.x-B.x)*O,q=B.y+(o.y-B.y)*O;k.push(new G(It(Y),kt(Y,q)+1.4,Yt(q)))}I=new ao(new An().setFromPoints(k),Do),it.add(I)}}A.head=E.position,A.isN=1,br.push({q:o.q,st:m,hd:E,lo:A,sp:I})});let zt=[];No.forEach(o=>{if(!o||$t)return;let c=kt(o.x,o.y),m=new le(new vi(.55,.55,18,6),wi);m.position.set(It(o.x),c+9,Yt(o.y)),m.castShadow=!0,it.add(m);let M=new le(new Di(7,4.2,.6),wi);M.position.set(It(o.x)+3.2,c+16.4,Yt(o.y)),M.castShadow=!0,it.add(M),zt.push(m,M),Pn("Q."+o.q,"ql",o.x,o.y,16.4,2,-4,-10,{head:"Q."+o.q+(o.title?" \xB7 "+o.title:""),body:o.ans||"No answer written yet.",sm:o.n?"Placed at the middle of its "+o.n+" note"+(o.n>1?"s":"")+".":"No notes yet; placed on the line between present and goal."})});{let o=t.START,c=kt(o.x,o.y),m=new le(new vi(.6,.6,22,6),wi);m.position.set(It(o.x),c+11,Yt(o.y)),m.castShadow=!0,it.add(m);let M=new le(new Di(.5,7,11),new Ve({color:3054405,roughness:.55}));M.position.set(It(o.x),c+18.5,Yt(o.y)+5.5),M.castShadow=!0,it.add(M),Pn("START","pl",o.x,o.y,24,3,-30,-24,f?{head:"START",body:"The note farthest from the goal. The ways run from here to the goal."}:{head:"START",body:"Where things stand now. The landscape runs from here toward the goal."})}let Jt=(o,c,m)=>{let M=[];for(let E=0;E<=64;E++){let A=E/64*Math.PI*2,I=o+Math.cos(A)*m,B=c+Math.sin(A)*m;M.push(new G(It(I),kt(I,B)+.5,Yt(B)))}return M},oe=[];[22,14,6].forEach(o=>{let c=Jt(t.GOAL.x,t.GOAL.y,o);for(let m=0;m<64;m+=o>10?2:4)oe.push(c[m])}),[22,14,6].forEach(o=>{let c=new hi(Jt(t.GOAL.x,t.GOAL.y,o),!0);it.add(new le(new Yi(c,80,1,6,!0),new Ve({color:16777215}))),it.add(new le(new Yi(c,80,.5,6,!0),wi))});{let o=t.GOAL,c=kt(o.x,o.y),m=new le(new vi(.6,.6,16,6),wi);m.position.set(It(o.x),c+8,Yt(o.y)),it.add(m),m.scale.y=1.5,m.position.y=c+12;let M=document.createElement("canvas");M.width=96,M.height=64;{let I=M.getContext("2d");for(let B=0;B<6;B++)for(let k=0;k<4;k++)I.fillStyle=(B+k)%2?"#111111":"#ffffff",I.fillRect(B*16,k*16,16,16)}let E=new ci(M);E.colorSpace=ln,E.magFilter=xn;let A=new le(new Di(.5,8,12),new Ve({map:E,roughness:.6}));A.position.set(It(o.x),c+20,Yt(o.y)+6),A.castShadow=!0,it.add(A),Pn("GOAL","pl",o.x,o.y,25,3,-22,-22,{head:"GOAL",body:t.goalText||"No goal written yet."})}if(!f){let o=-1e9;for(let A=0;A<=60;A++)o=Math.max(o,kt(0,A/60*20));let c=Pn("\u2191 HELP","side",0,2,0,4,-104,-10);c.rt=1,c.v.set(It(-6),o+4,Yt(2));let m=Pn("\u2193 HINDER","side hd",0,l-2,0,4,-128,-10);m.rt=1,m.v.set(It(-6),(kt(0,l-2)+_e)/2,Yt(l)),Pn("\u2190 PRESENT","side ax",0,l,0,4,0,10).v.set(It(0),_e,Yt(l)+4);let E=Pn("FUTURE \u2192","side ax",a,l,0,4,-120,10);E.rt=1,E.v.set(It(a),_e,Yt(l)+4)}let fe=(t.read||[]).map((o,c)=>{let m=Pn(String(c+1),"rdm",Ei[c][0],Ei[c][1],21,5,-11,-11,{head:c+1+" \xB7 "+(o.title||""),body:o.text||"",rd:c}),M=kt(Ei[c][0],Ei[c][1]),E=new le(new vi(.35,.35,20,6),wi);E.position.set(It(Ei[c][0]),M+10,Yt(Ei[c][1])),E.castShadow=!0,it.add(E);let A=new le(new ms(2.6,16,12),wi);A.position.set(It(Ei[c][0]),M+21,Yt(Ei[c][1])),A.castShadow=!0,it.add(A);let I=new le(new mr(2.7,.35,6,24),new Ve({color:16777215}));return I.position.copy(A.position),it.add(I),zt.push(E,A,I),m.rim=I,m.head=A.position,m}),de=document.createElement("div");de.className="tip",d.appendChild(de);let Nt=null;function Te(o,c){if(hn&&hn.paused==null)return;de.innerHTML="";let m=document.createElement("b");m.textContent=o.info.head,de.appendChild(m);let M=String(o.info.body||"");if(de.appendChild(document.createTextNode(M.length>(o.info.long?900:420)?M.slice(0,400).replace(/\s+\S*$/,"")+"\u2026":M)),o.info.sm){let B=document.createElement("div");B.className="sm",B.textContent=o.info.sm,de.appendChild(B)}Na=!0,de.style.display="block";let E=d.getBoundingClientRect(),A=(c?c.clientX:E.left)-E.left,I=(c?c.clientY:E.top)-E.top;de.style.left=Math.max(4+(parseFloat(y.style.left)||0),Math.min(E.width-de.offsetWidth-4,A+12))+"px",de.style.top=Math.max(4,I-10-de.offsetHeight)+"px",fe.forEach((B,k)=>B.el.classList.toggle("on",k===o.info.rd)),ot.length&&Gt(o.info.rd),t.onHL&&t.onHL(o.info.rd==null?null:o.info.rd),o.info.way&&ji(o.info.way)}function ke(){Na=!0,Nt||ji(null),de.style.display="none",fe.forEach(o=>o.el.classList.remove("on")),ot.length&&Gt(null),t.onHL&&t.onHL(null)}function We(o){let c=F.domElement.getBoundingClientRect(),m=o.clientX-c.left,M=o.clientY-c.top,E=null,A=20;return fi.forEach(I=>{if(!I.info||I.sx==null||I.off)return;let B=Math.hypot(I.sx-m,I.sy-M);B<A&&(A=B,E=I)}),E}let He=o=>{Nt&&!d.contains(o.target)&&(Nt=null,ji(null),ke())};document.addEventListener("click",He,!0);let fn=null,ne=0,wn=()=>{ne=0};["pointerup","pointercancel"].forEach(o=>window.addEventListener(o,wn,!0)),F.domElement.addEventListener("pointerdown",()=>{ne=1,Xo()},!0),F.domElement.addEventListener("pointermove",o=>{if(o.buttons||Nt)return;let c=We(o);if(c){Te(c,o);return}let m=rd(o);if(ji(m),m){let M=t.routes.find(E=>E.key===m);Te({info:{head:m+" \xB7 "+M.name,body:M.text||""}},o)}else de.style.display!=="none"&&ke()}),F.domElement.addEventListener("pointerdown",o=>{fn=[o.clientX,o.clientY]}),F.domElement.addEventListener("pointerup",o=>{if(!fn||Math.hypot(o.clientX-fn[0],o.clientY-fn[1])>5)return;let c=We(o);if(c){Nt=c,Te(c,o);return}let m=rd(o);if(m){let M=t.routes.find(E=>E.key===m);Nt={info:{head:m+" \xB7 "+M.name,body:M.text||""}},ji(m),Te(Nt,o)}else{let M=t.onGround&&Kp(o),E=M&&t.onGround(M[0],M[1]);E?(Nt={info:E},ji(null),Te(Nt,o)):(Nt=null,ji(null),ke())}}),F.domElement.addEventListener("pointerleave",()=>{Nt||(ji(null),de.style.display!=="none"&&ke())});let Le={A:"#111111",B:"#f4f4f4",C:"#e0007a"},In={},pn=[];function On(o,c,m,M,E,A,I){E=E||0,A=A??1,M=M||Math.max(60,Math.min(1400,Math.ceil(o.getLength()*(A-E)/.7)));let B=[],k=[],U=[];for(let q=0;q<=M;q++)B.push(o.getPointAt(E+(A-E)*q/M));let O=(q,X)=>kt(q+a/2,X+l/2);for(let q=0;q<=M;q++){let X=B[Math.max(0,q-1)],K=B[Math.min(M,q+1)],tt=K.x-X.x,H=K.z-X.z,ut=Math.hypot(tt,H)||1,Et=-H/ut,qt=tt/ut,Q=I?c*(1-q/M):c,gt=O(B[q].x,B[q].z);for(let pt of[-1,1]){let Mt=B[q].x+Et*Q/2*pt,St=B[q].z+qt*Q/2*pt;k.push(Mt,Math.max(O(Mt,St),gt,O((Mt+B[q].x)/2,(St+B[q].z)/2))+m,St)}}for(let q=0;q<M;q++){let X=2*q;U.push(X,X+1,X+2,X+1,X+3,X+2)}let Y=new An;return Y.setAttribute("position",new qe(k,3)),Y.setIndex(U),Y.computeVertexNormals(),Y}let mn=(o,c)=>(o.side=Yn,o.transparent=!0,o.depthWrite=!1,o.polygonOffset=!0,o.polygonOffsetFactor=-c,o.polygonOffsetUnits=-c*2,o),zi=[];w&&w.list.forEach((o,c)=>{let m=t.notes.filter(H=>Z[H.k]===c);if(!m.length)return;let M=m.reduce((H,ut)=>H+ut.x,0)/m.length,E=m.reduce((H,ut)=>H+ut.y,0)/m.length,A=Math.max(8,Math.min(60,Math.max(...m.map(H=>Math.abs(H.x-M)))+6)),I=Math.max(8,Math.min(45,Math.max(...m.map(H=>Math.abs(H.y-E)))+6)),B=[];for(let H=0;H<72;H++){let ut=H/72*Math.PI*2,Et=Math.max(1,Math.min(a-1,M+Math.cos(ut)*A)),qt=Math.max(1,Math.min(l-1,E+Math.sin(ut)*I));B.push(new G(It(Et),kt(Et,qt),Yt(qt)))}let k=new hi(B,!0),U=new Ee(`rgb(${t.emo[o.e][1].join(",")})`),O=mn(new Ve({color:U,roughness:.8,opacity:1}),5),Y=mn(new Ve({color:16777215,roughness:.9,opacity:.85}),4),q=Math.max(14,Math.round(k.getLength()/7));for(let H=0;H<q;H++){let ut=H/q,Et=(H+.55)/q,qt=new le(On(k,3.4,3.2,12,ut,Et),Y);qt.renderOrder=4,it.add(qt);let Q=new le(On(k,2,3.4,12,ut,Et),O);Q.renderOrder=5,it.add(Q)}let X=Math.max(2,E-I),K=Pn("","clt",M,X,3,4,0,-30,{head:o.head,body:o.body,long:1});K.cen=1,K.el.textContent="";let tt=document.createElement("i");tt.textContent=String(o.k),tt.style.background=`rgb(${t.emo[o.e][1].join(",")})`,tt.style.color=o.ink||"#fff",K.el.appendChild(tt),K.el.appendChild(document.createTextNode(o.tag)),K.el.addEventListener("click",()=>{t.onCluster&&t.onCluster(o.k)}),zi.push({k:o.k,mat:O,wm:Y,tg:K})});function Ue(o){let c=w?w.list.findIndex(m=>m.k===o):-1;zi.forEach((m,M)=>{let E=c<0||w.list[c]&&w.list[c].k===m.k;m.mat.opacity=E?1:.25,m.wm.opacity=E?.85:.2,m.tg.el.style.opacity=E?"":"0.3"}),ct.forEach(m=>{let M=c<0?m.base:m.ci===c?1:m.ci<0?.15:.22;m.m.opacity=M,m.rm.opacity=M,m.st&&(m.st.visible=c<0||m.ci===c)}),Oe=!0}let yn=(t.routes||[]).length,Jn=[],je=(o,c,m)=>{let M=1e9;return(t.routes||[]).forEach((E,A)=>{if(A!==m)for(let I=0;I<E.pts.length;I+=2)M=Math.min(M,Math.hypot(E.pts[I][0]-o,E.pts[I][1]-c))}),M};(t.routes||[]).forEach((o,c)=>{let m=(c-(yn-1)/2)*2.6,M=o.pts.map((pt,Mt,St)=>{let Ft=St[Math.max(0,Mt-2)],Vt=St[Math.min(St.length-1,Mt+2)],Rt=Vt[0]-Ft[0],ce=Vt[1]-Ft[1],Se=Math.hypot(Rt,ce)||1;return je(pt[0],pt[1],c)<4?[pt[0]-ce/Se*m,pt[1]+Rt/Se*m]:pt}),E=M.filter((pt,Mt)=>Mt%2===0||Mt===M.length-1).map(pt=>new G(It(pt[0]),kt(pt[0],pt[1])+1.6+c*.4,Yt(pt[1])));if(E.length<2)return;let A=new hi(E),I=new Ve({color:Le[o.key]||"#111",roughness:.45,emissive:o.key==="B"?"#ffffff":"#000000",emissiveIntensity:o.key==="B"?.35:0,transparent:!0});I.roughness=.8,mn(I,4+c);let B=new le(On(A,3.4,1.1+c*.2),I);B.receiveShadow=!0,B.renderOrder=3+c*2,it.add(B);let k=new le(On(A,4.6,.9+c*.2),mn(new Ve({color:o.key==="B"?"#222":"#f3efe6",roughness:.9,transparent:!0,opacity:.8}),3+c));k.receiveShadow=!0,k.renderOrder=2+c*2,it.add(k);let U=new le(new Yi(A,200,5,6),new zn({transparent:!0,opacity:0,depthWrite:!1}));U.userData.key=o.key,it.add(U),pn.push(U);let O={head:o.key+" \xB7 "+o.name,body:o.text||"",way:o.key},Y=Math.floor(M.length/2),q=-1;for(let pt=.2;pt<=.8;pt+=.04){let Mt=Math.floor(M.length*pt),St=M[Mt],Ft=Math.min(je(St[0],St[1],c),40)+Math.min(40,...Jn.map(Vt=>Math.hypot(Vt[0]-St[0],Vt[1]-St[1])),40)-Math.abs(pt-.5)*10;Ft>q&&(q=Ft,Y=Mt)}Jn.push(M[Y]);let X=[M[Y]].map(pt=>{let Mt=Pn(o.key,"wl",pt[0],pt[1],5,6,-13,-13,O);return Mt.el.style.background=Le[o.key],Mt.el.style.color=o.key==="B"?"#111":"#fff",Mt.el.style.borderColor=o.key==="B"?"#111":"#fff",Mt}),K=mn(new zn({color:o.key==="B"?"#222222":"#ffffff",transparent:!0,opacity:.95}),3+c),tt=[],H=A.getLength(),ut=Math.max(2,Math.min(14,Math.round(H/42))),Et=new G(0,1,0),qt=new G(It(M[Y][0]),0,Yt(M[Y][1]));for(let pt=0;pt<ut;pt++){let Mt=(pt+.5)/ut,St=A.getPointAt(Mt),Ft=A.getTangentAt(Mt).normalize();if(Math.hypot(St.x-qt.x,St.z-qt.z)<9)continue;let Vt=11/H,Rt=Math.max(0,Mt-Vt*.4),ce=Math.min(1,Mt+Vt*.6),Se=new le(On(A,9,1.5+c*.2,16,Rt,ce,!0),I);Se.renderOrder=4+c*2,it.add(Se),tt.push(Se);let he=new le(On(A,12.5,1.5+c*.2,16,Math.max(0,Rt-Vt*.12),Math.min(1,ce+Vt*.12),!0),K);he.renderOrder=3+c*2,it.add(he),tt.push(he)}let Q=[],gt=null;($t&&(o.stops||[]).length>14?[]:(o.stops||[]).slice(1,-1)).forEach(pt=>{if(gt&&Math.hypot(pt[0]-gt[0],pt[1]-gt[1])<3)return;gt=pt;let Mt=0,St=1e9;M.forEach((Vt,Rt)=>{let ce=Math.hypot(Vt[0]-pt[0],Vt[1]-pt[1]);ce<St&&(St=ce,Mt=Rt)});let Ft=Pn(String(Q.length+1),"wn",M[Mt][0],M[Mt][1],4,7,-9,-9,null);Ft.el.style.background=Le[o.key],Ft.el.style.color=o.key==="B"?"#111":"#fff",Ft.el.style.borderColor=o.key==="B"?"#111":"#fff",Ft.hid=o.key!=="A",Q.push(Ft)}),In[o.key]={tube:B,edge:k,badges:X,mat:I,arrows:tt,shell:K,nums:Q,rp:M,ri:c,stops:o.stops||null,name:o.name}});let nn=new ai;it.add(nn);let pi="",Uo=new Ve({color:3809036,roughness:.5,emissive:2757125,emissiveIntensity:.4}),Yp=new Ve({color:16777215,roughness:.8});function Zp(o){let c=(o||[]).map(m=>m.w).join("|");if(c!==pi){for(pi=c;nn.children.length;)nn.children.pop().geometry.dispose();(o||[]).forEach(m=>(m.lines||[]).forEach(M=>{if(!M||M.length<2)return;let E=M.map(B=>new G(It(B[0]),kt(B[0],B[1])+1.2,Yt(B[1]))),A=new hi(E),I=Math.max(24,E.length*3);nn.add(new le(new Yi(A,I,1.05,6),Yp)),nn.add(new le(new Yi(A,I,.9,6),Uo))})),Oe=!0}}let Oo=new ai;it.add(Oo);let rh=0;function Jp(o){for(;Oo.children.length;){let c=Oo.children.pop();c.geometry.dispose(),c.material.dispose()}if(rh=0,o&&o.pts&&o.pts.length>1){let c=o.pts,m=!!o.ask;for(let M=1;M<c.length;M++){let E=c[M-1],A=c[M],I=Math.max(8,Math.ceil(Math.hypot(A[0]-E[0],A[1]-E[1])/3)),B=[];for(let O=0;O<=I;O++){let Y=O/I,q=E[0]+(A[0]-E[0])*Y,X=E[1]+(A[1]-E[1])*Y;B.push(new G(It(q),kt(q,X)+2+Math.sin(Math.PI*Y)*4,Yt(X)))}let k=new hi(B),U=m?Math.max(4,Math.round(k.getLength()/6)):1;for(let O=0;O<U;O+=m?2:1){let Y=[];for(let q=0;q<=8;q++)Y.push(k.getPoint((O+q/8)/U));Oo.add(new le(new Yi(new hi(Y),m?8:I*4,.85,6),new Ve({color:m?"#b3261e":"#111111",roughness:.5,emissive:m?"#5a0d08":"#000000",emissiveIntensity:m?.35:0})))}rh++}}Oe=!0}let Ea=null,ah=null;function oh(){if(typeof Qe<"u"&&Qe)return;let o=ah||Ea;Object.keys(In).forEach(c=>{let m=In[c],M=!o||c===o;m.mat.opacity=M?1:.15,m.edge&&(m.edge.material.opacity=M?.9:.1),m.shell&&(m.shell.opacity=M?.95:.12),(m.nums||[]).forEach(E=>{E.hid=!(o?c===o:c==="A")}),m.badges.forEach(E=>{E.el.style.opacity=M?1:.25})}),Oe=!0}let Fo=new xo,Bo=new te;function rd(o){if(!pn.length)return null;let c=F.domElement.getBoundingClientRect();Bo.set((o.clientX-c.left)/c.width*2-1,-(o.clientY-c.top)/c.height*2+1),Fo.setFromCamera(Bo,$);let m=Fo.intersectObjects(pn,!1)[0];return m?m.object.userData.key:null}function Kp(o){let c=F.domElement.getBoundingClientRect();Bo.set((o.clientX-c.left)/c.width*2-1,-(o.clientY-c.top)/c.height*2+1),Fo.setFromCamera(Bo,$);let m=Fo.intersectObject(vs,!1)[0];return m?[m.point.x+a/2,m.point.z+l/2]:null}function ji(o){o!==ah&&(ah=o,oh(),t.onWay&&t.onWay(o))}let $p=o=>`rgb(${o.map(c=>c|0).join(",")})`,jp=[[0,"the highest ground"],[1,"a ridge"],[2,"low ground"],[3,"lower ground"],[4,"the lowest ground"]];b.innerHTML="<b>LEGEND</b>"+jp.map(([o,c])=>{let m=on.indexOf(o);return m<0?"":`<div class="r"><i style="background:${$p(Ke[m])}"></i><span>${t.emo[m][0]}${p?"":": "+c}</span></div>`}).join("")+(p?'<div class="r"><i style="background:linear-gradient(#cfc8b8,#7d7566)"></i><span>The ground is the real terrain, '+wt+". Emotion shows only as color.</span></div>":g?'<div class="r"><i style="background:linear-gradient(90deg,rgb(42,157,143),rgb(233,196,106),rgb(178,34,34))"></i><span>Your landscape: the land is built from your notes\u2019 emotions, not from the real land. Each note stays where you pinned it. Roads and place names are kept so you can find your way. Choose Real land to see the ground as it is.</span></div>':"")+(p?'<div class="r"><i style="background:rgba(120,160,120,.45);border:2px solid #2a9d8f"></i><span>Shaded patches: areas you drew on the place map, in their emotion\u2019s color.</span></div><div class="r"><i style="background:#8a8577"></i><span>The hinterlands: satellite image without color. No notes are near, so there is no information here.</span></div>':'<div class="r"><i style="background:rgb(140,135,127)"></i><span>Bare rock face: two distant emotions meet with no ridge of indifference between them, so getting across is a climb. A big move takes energy either way; most moves go through indifference.</span></div><div class="r"><i style="background:linear-gradient(90deg,rgb(42,157,143),rgb(27,42,143))"></i><span>How high or deep a note\u2019s ground goes follows its own words: strong ones (\u201Cnever\u201D, \u201Cfurious\u201D, \u201Ceveryone\u201D) go further, soft ones (\u201Ca little\u201D, \u201Csome\u201D, \u201Cfor now\u201D) less. Each emotion keeps its place in the order above.</span></div><div class="r"><i style="background:rgb(116,122,74)"></i><span>The hinterlands: trees, tall grass, and soil with no color. Your questions and notes are the data set that drives this landscape; no notes are near here, so the data set says nothing about this land.</span></div>')+(t.routes&&t.routes.length?t.routes.map(o=>`<div class="r"><i style="background:${Le[o.key]};border-color:#111;height:6px;margin-top:5px"></i><span><b style="display:inline;letter-spacing:0;font-size:12.5px">${o.key}</b> \xB7 ${o.name.replace(/[<>&]/g,"")}</span></div>`).join(""):"")+(t.spokes?'<div class="r"><i style="background:#222;height:2px;margin-top:7px"></i><span>Thin lines: from each question\u2019s flag to its notes.</span></div>':"")+((t.read||[]).length?'<div class="r"><i style="background:#111;border-radius:50%"></i><span>Numbered: what the landscape says'+(t.spokes?" (from Pattern Synthesis). Hover or tap a number to read it.":", read above the map.")+'</span></div><div class="r"><i style="background:#3a1f0c;height:6px;margin-top:5px;border:1px solid #fff;box-shadow:0 0 0 1px #bbb"></i><span>A brown line: a pattern you ticked under PATTERNS THAT RUN THROUGH IT.</span></div>':"")+($t?'<div class="r"><span>Notes and questions are left off this map: the landscape and the ways only. The green flag is '+(f?"the start":"the present")+"; the checkered flag is the goal. Walk a pathway stop by stop to see what may change along it.</span></div>":f?'<div class="r"><i style="background:#111;border-radius:50%"></i><span>Pins are notes in their emotion\u2019s color, where you placed them; black flags are questions.'+((t.notes||[]).some(o=>!String(o.t||"").trim())?" A pin with no number is a note with an emotion and no words; hover or tap it to see its number and emotion.":"")+" The green flag (START) is the note farthest from the goal; the checkered flag is the goal, at "+(f.name?f.name.replace(/[<>&]/g,""):"your location")+". North is at the back.</span></div>":'<div class="r"><i style="background:#111;border-radius:50%"></i><span>Pins are notes in their emotion\u2019s color; black flags are questions.'+((t.notes||[]).some(o=>!String(o.t||"").trim())?" A pin with no number is a note with an emotion and no words; hover or tap it to see which.":"")+" The green flag is the present; the checkered flag is the goal. \u2190 PRESENT and FUTURE \u2192 run along the front; \u2191 HELP and \u2193 HINDER run back to front.</span></div>")+(w?'<div class="r"><i style="background:#fff;border:2px dashed #111;border-radius:50%"></i><span>A dashed ring: a cluster, notes from three or more people with the same emotion about the same thing. A faint dot: a note in no cluster. Tap a tag to read it; the list is under the map.</span></div>':"")+'<div class="r"><span style="color:#666">Drag to turn, scroll or pinch to zoom. '+($t?"Hover or tap the goal or a way to read it.":"Hover or tap a note, question, the goal, a number, or a way to read it.")+"</span></div>",(t.card||t.bare)&&(b.innerHTML='<details class="grlf"><summary>Legend</summary>'+b.innerHTML.replace("<b>LEGEND</b>","")+"</details>");let Ln=document.createElement("div");Ln.className="grfs fsleg";let Ti=document.createElement("button");Ti.type="button",Ti.className="grfs fslb",Ti.textContent="Hide legend";let lh=document.createElement("div");lh.className="grfs brand",lh.innerHTML="<b>THE BEAR CANYON METHOD</b> \xB7 BY OPERATIONAL COHERENCE",Ti.onclick=o=>{o.stopPropagation();let c=!Ln.classList.contains("shut");Ln.classList.toggle("shut",c),Ti.textContent=c?"Legend":"Hide legend",$n=!1,vn()},[Ln,Ti,lh].forEach(o=>d.appendChild(o));let ch=()=>{Ln.innerHTML="";let o=b.cloneNode(!0);o.style.display="",o.querySelectorAll("details").forEach(c=>{c.open=!0}),Ln.appendChild(o)},ko=document.createElement("button"),Kn=document.createElement("button");ko.className=Kn.className="bt",ko.textContent="Reset view",Kn.textContent="Full screen";let Nn=document.createElement("button");Nn.className="bt tpb",Nn.textContent="Play the tour",Nn.dataset.st="play";let Sr=document.createElement("button");Sr.className="bt tpe",Sr.textContent="End tour";let er=document.createElement("button"),nr=document.createElement("button");er.className=nr.className="bt tpn",er.textContent="\u2039 Back",nr.textContent="Next \u203A",er.title="The stop before",nr.title="The next stop";let Hi=document.createElement("div");Hi.className="tourbar",Hi.appendChild(er),Hi.appendChild(Nn),Hi.appendChild(nr),Hi.appendChild(Sr),d.appendChild(Hi);let Ss=(t.intro||[]).concat(t.read||[]),wa=(t.intro||[]).length,Qi=document.createElement("div");Qi.style.cssText="position:absolute;top:8px;right:8px;display:flex;gap:6px;z-index:3",[ko,Kn].forEach(o=>{o.style.position="static",Qi.appendChild(o)});let jv=Qi;if(Qi.classList.add("rbar"),t.__tog){let o=document.createElement("div");o.className="bt rtog",o.style.position="static",o.setAttribute("role","group"),o.setAttribute("aria-label","Which land to show"),[["Real land",!1],["Your landscape",!0]].forEach(([c,m])=>{let M=document.createElement("button");M.type="button",M.textContent=c;let E=m===g;M.className=E?"on":"",M.setAttribute("aria-pressed",E?"true":"false"),M.title=m?"The land your notes build: their emotions shape it, as on a problem map. Your pins stay where you put them.":"The real ground at this place, with your notes pinned on it.",M.onclick=A=>{A.stopPropagation(),E||t.__tog(m)},o.appendChild(M)}),Qi.insertBefore(o,Qi.firstChild)}(t.card||Ss.length<2)&&(Hi.style.display="none"),t.card&&(Kn.style.display="none"),d.appendChild(Qi);let Er=document.createElement("button");Er.type="button",Er.className="bt",Er.textContent="Download",Er.style.position="static",Qi.insertBefore(Er,Qi.firstChild);let Qp=!t.card&&Ss.length>=2&&!!window.MediaRecorder&&!!HTMLCanvasElement.prototype.captureStream,ts=document.createElement("div");ts.className="dlm",ts.style.display="none",ts.innerHTML='<div class="dlh">DOWNLOAD, WITH THE LEGEND</div><button type="button" data-k="png">Picture of this view (PNG)</button>'+(Qp?'<button type="button" data-k="vid">Video of the tour</button>':""),d.appendChild(ts);let hh=document.createElement("div");hh.className="recb",hh.textContent="\u25CF RECORDING \xB7 the video downloads when the tour ends",d.appendChild(hh),Er.onclick=o=>{o.stopPropagation(),ts.style.display=ts.style.display==="none"?"flex":"none"},d.addEventListener("pointerdown",o=>{o.target.closest&&o.target.closest(".dlm,.bt")||(ts.style.display="none")}),ts.onclick=o=>{let c=o.target.closest("button");c&&(o.stopPropagation(),ts.style.display="none",c.dataset.k==="png"?em():nm())};let uh=()=>{if(t.title)return t.title;let o=I=>{let B=I.cloneNode(!0);return B.querySelectorAll("span,button,i,a,.psum,.chev").forEach(k=>k.remove()),B.textContent.replace(/[+\u2212\u25BE\u25B8]\s*$/,"").replace(/\s+/g," ").trim()},c=i.closest&&i.closest(".secb"),m=c&&c.previousElementSibling;if(m&&/plab/.test(m.className)&&o(m))return o(m);let M=i.closest&&i.closest(".coa"),E=M&&M.querySelector(".hd b");if(E&&E.textContent.trim())return E.textContent.trim();let A=i;for(let I=0;I<30&&A;I++){let B=A.previousElementSibling;for(;B;){let k=B.matches&&B.matches(".plab,.gsec,h2,h3")?[B]:B.querySelectorAll?[].slice.call(B.querySelectorAll(".plab,h2,h3")):[],U=Y=>!(Y.style&&Y.style.display==="none")&&getComputedStyle(Y).display!=="none",O=k.filter(U)[k.filter(U).length-1];if(O){let Y=O.cloneNode(!0);Y.querySelectorAll(".psum,.chev,button").forEach(X=>X.remove());let q=Y.textContent.replace(/[+\u2212\u25BE\u25B8]\s*$/,"").replace(/\s+/g," ").trim();if(q)return q}B=B.previousElementSibling}A=A.parentElement}return"The landscape"},tm=()=>[].slice.call(b.querySelectorAll(".r")).map(o=>{let c=o.querySelector("i"),m=o.textContent.replace(/\s+/g," ").trim();if(!m||/^Drag to turn/.test(m))return null;let M=null;if(c){let E=getComputedStyle(c);M={bg:E.backgroundColor,img:E.backgroundImage,br:E.borderTopColor,bw:parseFloat(E.borderTopWidth)||0,round:parseFloat(E.borderTopLeftRadius)>4,h:Math.min(12,c.offsetHeight||12)}}return{c:M,t:m}}).filter(Boolean);function zo(o,c,m){let M=String(c).split(/\s+/),E=[],A="";return M.forEach(I=>{let B=A?A+" "+I:I;o.measureText(B).width>m&&A?(E.push(A),A=I):A=B}),A&&E.push(A),E}function Ho(o,c,m,M){let E=18*c,A=m>760*c?2:1,I=(m-E*2-(A-1)*24*c)/A,B=tm(),k=0;o.font=`${12.5*c}px Helvetica,Arial,sans-serif`;let U=B.map(tt=>({r:tt,L:zo(o,tt.t,I-36*c)})),O=16*c,Y=Math.ceil(U.length/A),q=[0,0];U.forEach((tt,H)=>{let ut=A===2&&H>=Y?1:0,Et=E+ut*(I+24*c),qt=q[ut]+30*c;if(M){if(tt.r.c){let Q=tt.r.c;o.save();let gt=Et,pt=qt+2*c,Mt=26*c,St=Q.h*c;if(/gradient/.test(Q.img)){let Ft=o.createLinearGradient(0,pt,0,pt+St);Ft.addColorStop(0,"#cfc8b8"),Ft.addColorStop(1,"#7d7566"),o.fillStyle=Ft}else o.fillStyle=Q.bg&&!/rgba\(0, 0, 0, 0\)/.test(Q.bg)?Q.bg:"#ccc";o.beginPath(),Q.round?o.arc(gt+St/2,pt+St/2,St/2,0,7):o.rect(gt,pt,Mt,St),o.fill(),Q.bw&&(o.lineWidth=Q.bw*c,o.strokeStyle=Q.br,o.stroke()),o.restore()}o.fillStyle="#333",o.textBaseline="top",o.font=`${12.5*c}px Helvetica,Arial,sans-serif`,tt.L.forEach((Q,gt)=>o.fillText(Q,Et+(tt.r.c?36*c:0),qt+gt*O))}q[ut]+=tt.L.length*O+6*c}),k=Math.max(q[0],q[1])+30*c;let X=[(f?T.textContent+". ":"")+"Landscape after Vigneaux (2026) and Juarrero (2023).","The Bear Canyon Method is free to use; attribution to Operational Coherence is required. operationalcoherence.com/bcm \xB7 "+new Date().toISOString().slice(0,10)];o.font=`${11*c}px Helvetica,Arial,sans-serif`;let K=[];return X.forEach(tt=>zo(o,tt,m-E*2).forEach(H=>K.push(H))),M&&(o.fillStyle="#222",o.font=`bold ${11*c}px Helvetica,Arial,sans-serif`,o.textBaseline="top",o.fillText("LEGEND",E,10*c),o.fillStyle="#666",o.font=`${11*c}px Helvetica,Arial,sans-serif`,K.forEach((tt,H)=>o.fillText(tt,E,k+H*15*c))),k+K.length*15*c+14*c}function ad(o,c,m,M,E,A,I,B){let k=F.domElement;o.drawImage(k,m,M,E*c,A*c);let U=y.getBoundingClientRect();if(o.save(),o.beginPath(),o.rect(m,M,E*c,A*c),o.clip(),[].slice.call(y.children).forEach(O=>{let Y=getComputedStyle(O);if(Y.display==="none"||Y.visibility==="hidden"||+Y.opacity<.05)return;if(O.classList.contains("ldr")){let Mt=/translate\(([-\d.]+)px,\s*([-\d.]+)px\)\s*rotate\(([-\d.]+)rad\)/.exec(O.style.transform||"");if(!Mt)return;let St=+Mt[1],Ft=+Mt[2],Vt=+Mt[3],Rt=parseFloat(O.style.width)||0;o.strokeStyle="rgba(255,255,255,.7)",o.lineWidth=3*c,o.beginPath(),o.moveTo(m+St*c,M+Ft*c),o.lineTo(m+(St+Math.cos(Vt)*Rt)*c,M+(Ft+Math.sin(Vt)*Rt)*c),o.stroke(),o.strokeStyle="rgba(20,20,20,.8)",o.lineWidth=1*c,o.stroke();return}let q=O.getBoundingClientRect();if(!q.width)return;let X=m+(q.left-U.left)*c,K=M+(q.top-U.top)*c,tt=q.width*c,H=q.height*c,ut=O.textContent.trim();if(!ut)return;let Et=/opacity\(([\d.]+)\)/.exec(O.style.filter||"");o.globalAlpha=(+Y.opacity||1)*(Et?+Et[1]:1);let qt=Y.backgroundColor,Q=qt&&!/rgba\(0, 0, 0, 0\)|transparent/.test(qt),gt=Math.min(H/2,(parseFloat(Y.borderTopLeftRadius)||0)*c);if(Q){o.fillStyle=qt,o.beginPath(),o.roundRect?o.roundRect(X,K,tt,H,gt):o.rect(X,K,tt,H),o.fill();let Mt=parseFloat(Y.borderTopWidth)||0;Mt&&(o.lineWidth=Mt*c,o.strokeStyle=Y.borderTopColor,o.stroke())}o.font=`${Y.fontWeight} ${parseFloat(Y.fontSize)*c}px ${Y.fontFamily}`,o.textBaseline="middle",o.textAlign="center";let pt=parseFloat(Y.letterSpacing)||0;try{o.letterSpacing=pt*c+"px"}catch{}Q||(o.strokeStyle="rgba(255,255,255,.95)",o.lineWidth=3.5*c,o.lineJoin="round",o.strokeText(ut,X+tt/2,K+H/2+.5*c)),o.fillStyle=Y.color,o.fillText(ut,X+tt/2,K+H/2+.5*c);try{o.letterSpacing="0px"}catch{}o.textAlign="left",o.globalAlpha=1}),I&&Qt.style.display==="block"){let O=(Qt.querySelector(".tt")||{}).textContent||"",Y=(Qt.querySelector(".tx")||{}).textContent||"",q=Math.min(620,E*.62)*c,X=14*c;o.font=`bold ${17*c}px Helvetica,Arial,sans-serif`;let K=O?zo(o,O,q-X*2):[];o.font=`${15*c}px Helvetica,Arial,sans-serif`;let tt=Y?zo(o,Y,q-X*2):[],H=X*2+K.length*22*c+tt.length*20*c+(K.length&&tt.length?6*c:0),ut=m+12*c,Et=M+14*c;o.fillStyle="rgba(255,255,255,.96)",o.fillRect(ut,Et,q,H),o.strokeStyle="#222",o.lineWidth=c,o.strokeRect(ut,Et,q,H),o.fillStyle="#111",o.textBaseline="top";let qt=Et+X;o.font=`bold ${17*c}px Helvetica,Arial,sans-serif`,K.forEach(Q=>{o.fillText(Q,ut+X,qt),qt+=22*c}),K.length&&(qt+=6*c),o.font=`${15*c}px Helvetica,Arial,sans-serif`,o.fillStyle="#333",tt.forEach(Q=>{o.fillText(Q,ut+X,qt),qt+=20*c})}B||dh(o,c,m,M,E,A),o.restore()}function od(o,c,m){o.save(),o.font=`bold ${12*c}px Helvetica,Arial,sans-serif`;try{o.letterSpacing="0px"}catch{}let M=o.measureText("THE BEAR CANYON METHOD \xB7 BY OPERATIONAL COHERENCE").width+48*1.4*c;return o.restore(),M<=m*c-36*c}function dh(o,c,m,M,E,A){o.save();let I="THE BEAR CANYON METHOD \xB7 BY OPERATIONAL COHERENCE";o.font=`bold ${12*c}px Helvetica,Arial,sans-serif`;try{o.letterSpacing=1.4*c+"px"}catch{}let B=o.measureText(I).width;if(od(o,c,E))o.fillStyle="rgba(255,255,255,.78)",o.fillRect(m+E*c-B-26*c,M+8*c,B+16*c,22*c),o.fillStyle="#222",o.textBaseline="middle",o.fillText(I,m+E*c-B-18*c,M+19*c);else{let k=["THE BEAR CANYON METHOD","BY OPERATIONAL COHERENCE"],U=Math.max.apply(null,k.map(Y=>o.measureText(Y).width)),O=m+E*c/2;o.fillStyle="rgba(255,255,255,.78)",o.fillRect(O-U/2-8*c,M+8*c,U+16*c,38*c),o.fillStyle="#222",o.textBaseline="middle",o.textAlign="center",k.forEach((Y,q)=>o.fillText(Y,O+.7*c,M+(19+16*q)*c)),o.textAlign="left"}try{o.letterSpacing="0px"}catch{}if(!A){o.restore();return}o.globalAlpha=.09,o.translate(m+E*c/2,M+A*c/2),o.rotate(-.32),o.font=`bold ${Math.max(28,E/17)*c}px Helvetica,Arial,sans-serif`,o.textAlign="center",o.fillStyle="#fff",o.fillText("THE BEAR CANYON METHOD",0,0),o.restore()}function ld(o,c,m,M){o.fillStyle="#111";let E=15,A=M.toUpperCase();for(;E>9;E-=.5){o.font=`bold ${E*c}px Helvetica,Arial,sans-serif`;try{o.letterSpacing="0px"}catch{}if(o.measureText(A).width+A.length*1.6*c*E/15<=m-36*c)break}try{o.letterSpacing=1.6*c*E/15+"px"}catch{}o.textBaseline="middle",o.fillText(M.toUpperCase(),18*c,24*c);try{o.letterSpacing="0px"}catch{}o.strokeStyle="#222",o.lineWidth=c,o.beginPath(),o.moveTo(18*c,44*c),o.lineTo(m-18*c,44*c),o.stroke()}let cd=o=>"bcm-"+uh().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,48)+"-"+new Date().toISOString().slice(0,10)+"."+o;function hd(o,c){let m=document.createElement("a");m.href=URL.createObjectURL(o),m.download=c,document.body.appendChild(m),m.click(),setTimeout(()=>{URL.revokeObjectURL(m.href),m.remove()},4e3)}function em(){let o=F.getPixelRatio(),c=Math.max(2,o);F.setPixelRatio(c),vn(),Pt(),Th();let m=F.domElement,M=m.clientWidth,E=m.clientHeight,A=m.width/M,I=uh(),B=document.createElement("canvas").getContext("2d"),k=Ho(B,A,M*A,!1),U=52*A,O=document.createElement("canvas");O.width=Math.round(M*A),O.height=Math.round(E*A);let Y=O.getContext("2d");Y.fillStyle="#fff",Y.fillRect(0,0,O.width,O.height),ad(Y,A,0,0,M,E,!0,!0);let q=0,X=O.height;try{let gt=Y.getImageData(0,0,O.width,O.height).data,pt=O.width*4,Mt=St=>{for(let Ft=St*pt;Ft<St*pt+pt;Ft+=4)if(gt[Ft]<238||gt[Ft+1]<238||gt[Ft+2]<238)return!0;return!1};for(;q<O.height&&!Mt(q);)q++;for(;X>q&&!Mt(X-1);)X--;X<=q&&(q=0,X=O.height)}catch{}let K=od(B,A,M),tt=K?0:44*A,H=14*A;q=Math.max(0,q-H-(K?34*A:0)),X=Math.min(O.height,X+H);let ut=X-q,Et=ut/A,qt=document.createElement("canvas");qt.width=Math.round(M*A),qt.height=Math.round(U+tt+ut+k);let Q=qt.getContext("2d");Q.fillStyle="#fff",Q.fillRect(0,0,qt.width,qt.height),ld(Q,A,qt.width,I),Q.drawImage(O,0,q,O.width,ut,0,U+tt,O.width,ut),K?dh(Q,A,0,U,M,Et):(dh(Q,A,0,U-4*A,M,0),Q.save(),Q.globalAlpha=.09,Q.translate(M*A/2,U+tt+ut/2),Q.rotate(-.32),Q.font=`bold ${Math.max(28,M/17)*A}px Helvetica,Arial,sans-serif`,Q.textAlign="center",Q.fillStyle="#fff",Q.fillText("THE BEAR CANYON METHOD",0,0),Q.restore()),Q.save(),Q.translate(0,U+tt+ut),Ho(Q,A,qt.width,!0),Q.restore(),F.setPixelRatio(o),vn(),Oe=!0;try{qt.toBlob(gt=>{gt&&hd(gt,cd("png"))},"image/png")}catch{alert("This picture could not be saved: the map imagery would not allow it.")}}var wr=null;function nm(){if(wr)return;hn&&sr(),ph();let o=!Ln.classList.contains("shut");o&&Ti.onclick({stopPropagation(){}});let c=F.domElement,m=c.clientWidth,M=c.clientHeight,E=c.width/m,A=uh(),I=document.createElement("canvas").getContext("2d"),B=Ho(I,E,m*E,!1),k=52*E,U=document.createElement("canvas");U.width=Math.round(m*E)&-2,U.height=Math.round(k+M*E+B)&-2;let O=document.createElement("canvas");O.width=U.width,O.height=Math.ceil(B),Ho(O.getContext("2d"),E,U.width,!0);let Y=["video/mp4;codecs=avc1","video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"],q=Y.find(H=>MediaRecorder.isTypeSupported(H))||"",X=U.captureStream(30),K=new MediaRecorder(X,q?{mimeType:q,videoBitsPerSecond:8e6}:void 0),tt=[];K.ondataavailable=H=>{H.data&&H.data.size&&tt.push(H.data)},K.onstop=()=>{let H=K.mimeType||q||"video/webm";hd(new Blob(tt,{type:H}),cd(/mp4/.test(H)?"mp4":"webm"))},wr={cv:U,c:U.getContext("2d"),s:E,vw:m,h:M,TOP:k,bandCv:O,title:A,mr:K,legOpen:o,t0:performance.now()},d.classList.add("recording"),K.start(500)}function im(){let o=wr;if(!hn){wr=null,d.classList.remove("recording");try{o.mr.stop()}catch{}o.legOpen&&Ln.classList.contains("shut")&&Ti.onclick({stopPropagation(){}});return}let c=F.domElement;if(c.clientWidth!==o.vw||c.clientHeight!==o.h)return;let m=o.c;m.fillStyle="#fff",m.fillRect(0,0,o.cv.width,o.cv.height),ld(m,o.s,o.cv.width,o.title),ad(m,o.s,0,o.TOP,o.vw,o.h,!0),m.drawImage(o.bandCv,0,o.TOP+o.h*o.s)}let Es=-1e9;for(let o=0;o<ge.length;o++)ge[o]>Es&&(Es=ge[o]);let Go=[];[-a/2-16,a/2].forEach(o=>[_e-30,Es+14].forEach(c=>[-l/2,l/2].forEach(m=>Go.push(new G(o,c,m)))));function ir(){let o=new G(0,(_e+Es)/2-6,8),c=new G(0,290,330).normalize(),m=440;for(let Y=0;Y<6;Y++){$.position.copy(o).addScaledVector(c,m),$.lookAt(o),$.updateMatrixWorld();let q=0;Go.forEach(X=>{let K=X.clone().project($);q=Math.max(q,Math.abs(K.x),Math.abs(K.y))}),m*=q/.99}$.position.copy(o).addScaledVector(c,m),$.lookAt(o),$.updateMatrixWorld();let M=1,E=-1,A=1,I=-1;Go.forEach(Y=>{let q=Y.clone().project($);M=Math.min(M,q.y),E=Math.max(E,q.y),A=Math.min(A,q.x),I=Math.max(I,q.x)});let B=new G(0,1,0).applyQuaternion($.quaternion),k=new G(1,0,0).applyQuaternion($.quaternion),U=Math.tan($.fov*Math.PI/360)*m,O=B.multiplyScalar((M+E)/2*U).add(k.multiplyScalar((A+I)/2*U*$.aspect));o.add(O),$.position.copy(o).addScaledVector(c,m),yt.target.copy(o),yt.update(),Oe=!0}let Qt=document.createElement("div");Qt.className="tourcap",Qt.setAttribute("aria-live","polite"),d.appendChild(Qt);let hn=null,sm=new zn({color:"#ffffff",transparent:!0,opacity:.95,depthTest:!1,depthWrite:!1}),ud=new zn({color:"#ffffff",transparent:!0,opacity:.3,depthTest:!1,depthWrite:!1}),ws=new ai,rm=new le(new mr(16,.9,8,72),sm),am=new le(new mr(16,3.4,8,72),ud);[rm,am].forEach(o=>{o.rotation.x=-Math.PI/2,o.renderOrder=999,ws.add(o)}),ws.visible=!1,it.add(ws);function Ta(o){if(fi.forEach(m=>m.el.classList.remove("tfoc")),!o||!o.at){ws.visible=!1,Oe=!0;return}ws.position.set(It(o.at[0]),kt(o.at[0],o.at[1])+2,Yt(o.at[1])),ws.visible=!0;let c={};(((o.title||"")+" "+(o.cap||o.text||"")).match(/\b[NP]\d+\b/g)||[]).forEach(m=>{c[m]=1}),fi.forEach(m=>{/\bnl\b/.test(m.el.className)&&c[m.el.textContent.trim()]&&m.el.classList.add("tfoc")}),Oe=!0}function om(o){if(!ws.visible)return;let c=Math.sin(o/280);ws.scale.setScalar(1+.07*c),ud.opacity=.26+.14*c}let dd=o=>o<.5?2*o*o:1-Math.pow(-2*o+2,2)/2;function lm(){let o=$.position.clone(),c=yt.target.clone();ir();let m=$.position.clone(),M=yt.target.clone();return $.position.copy(o),yt.target.copy(c),$.lookAt(c),[m,M]}function fd(o){let c=Ss[o];if(o<wa||!c||c.grp==null||!t.actMean)return"";let m=Ss[o-1];return(o===wa||!m||m.grp!==c.grp)&&t.actMean[c.grp]||""}function cm(o){let c=Ss[o],m=t.groups||[];Qt.innerHTML='<div class="ta"></div><div class="tm"></div><div class="tt"></div><div class="tx"></div><div class="tp"><i></i></div>';let M=fd(o);Qt.querySelector(".tm").textContent=M,Qt.querySelector(".tm").style.display=M?"":"none",Qt.querySelector(".ta").textContent=c.act||m[c.grp]||"",Qt.querySelector(".tt").textContent=(o<wa?"":o-wa+1+" \xB7 ")+(c.title||""),Qt.querySelector(".tx").textContent=String(c.cap||c.text||"").replace(/\s*\(\s*(?:after\s+)?Vigneaux,?\s*2026\s*\)/g,"").replace(/\s+in Vigneaux \(2026\)/g,"")}let fh=!1;function sr(){hn&&(hn=null,Ta(null),d.classList.remove("touring"),yt.enabled=!0,Qt.style.display="none",Nn.textContent="Play the tour",Nn.dataset.st="play",Nn.title="",Sr.style.display=er.style.display=nr.style.display="none",fh&&(fh=!1,d.classList.contains("fs")&&Kn.onclick()),fe.forEach(o=>o.el.classList.remove("on")),t.onHL&&t.onHL(null),$n=!1,ir(),Oe=!0)}function pd(){let o=hn;!o||o.paused!=null||(o.paused=(performance.now()-o.start)/1e3,yt.enabled=!0,Nn.textContent="Play",Nn.dataset.st="play",Oe=!0)}function hm(){let o=hn;if(!o||o.paused==null)return;let c=o.legs[0];for(let m of o.legs)o.paused>=m.t0&&(c=m);c.a=[$.position.clone(),yt.target.clone()],o.start=performance.now()-c.t0*1e3,o.paused=null,yt.enabled=!1,Nn.textContent="Pause",Nn.dataset.st="pause",Nt=null,ke(),Oe=!0}function ph(){if(hn)return hn.paused!=null?hm():pd();!t.card&&!d.classList.contains("fs")&&(fh=!0,Kn.onclick());let[o,c]=lm(),m=o.distanceTo(c),M=Ss.length,E=+window.gsmTourSlow||1,A=1.2*E,I=[],B=(O,Y)=>(Math.max(2.4,Math.min(6,((O.title||"")+" "+(O.cap||O.text||"")).split(/\s+/).length/3.3))+Math.min(5,fd(Y).split(/\s+/).filter(Boolean).length/3.6))*E,k=[$.position.clone(),yt.target.clone()];Ss.forEach((O,Y)=>{if(!O.at){I.push({i:Y,a:k,b:[o.clone(),c.clone()],fly:A,hold:B(O,Y)}),k=[o.clone(),c.clone()];return}let q=new G(It(O.at[0]),kt(O.at[0],O.at[1]),Yt(O.at[1])),X=-.55+1.1*(M>1?Y/(M-1):.5),K=.74,tt=Math.max(yt.minDistance+10,m*.55),H=q.clone().add(new G(Math.sin(K)*Math.sin(X),Math.cos(K),Math.sin(K)*Math.cos(X)).multiplyScalar(tt)),ut=q.clone().add(new G(0,tt*.08,0));I.push({i:Y,a:k,b:[H,ut],fly:A,hold:B(O,Y)}),k=[H,ut]}),I.push({i:-1,a:k,b:[o,c],fly:1.4*E,hold:0});let U=0;I.forEach(O=>{O.t0=U,U+=O.fly+O.hold}),d.classList.add("touring"),hn={legs:I,start:performance.now(),total:U,cur:-2,paused:null},yt.enabled=!1,Qt.style.display="block",Nn.textContent="Pause",Nn.dataset.st="pause",Nn.title="Escape also ends the tour",Sr.style.display=er.style.display=nr.style.display="inline-block",Nt=null,ke(),Oe=!0}function md(o){let c=hn;if(!c)return;let m=c.legs.findIndex(A=>A.i===c.cur);m<0&&(m=0);let M=Math.max(0,Math.min(c.legs.length-1,m+o));if(M===c.legs.length-1&&o>0&&m===c.legs.length-2){sr();return}let E=c.legs[M];E.a=[$.position.clone(),yt.target.clone()],c.start=performance.now()-E.t0*1e3,c.paused=null,c.cur=-2,yt.enabled=!1,Nn.textContent="Pause",Nn.dataset.st="pause",Nt=null,ke(),Oe=!0}er.onclick=o=>{o.stopPropagation(),md(-1)},nr.onclick=o=>{o.stopPropagation(),md(1)};function um(o){let c=hn;if(c.paused!=null){yt.update();return}let m=(o-c.start)/1e3;if(m>=c.total){sr();return}let M=c.legs[0];for(let I of c.legs)m>=I.t0&&(M=I);if(om(o),M.i!==c.cur)if(c.cur=M.i,Ta(M.i>=0?Ss[M.i]:null),M.i>=0){cm(M.i);let I=M.i-wa;fe.forEach((B,k)=>B.el.classList.toggle("on",k===I)),t.onHL&&t.onHL(I>=0?I:null)}else Qt.style.display="none",fe.forEach(I=>I.el.classList.remove("on")),t.onHL&&t.onHL(null);let E=dd(Math.min(1,(m-M.t0)/M.fly));$.position.lerpVectors(M.a[0],M.b[0],E),yt.target.lerpVectors(M.a[1],M.b[1],E),$.lookAt(yt.target);let A=Qt.querySelector(".tp i");A&&(A.style.width=(100*m/c.total).toFixed(1)+"%"),Oe=!0}var Qe=null;let Ai=new ai;it.add(Ai);let Aa=new Ve({color:"#f2b400",roughness:.4,emissive:"#5a3c00",emissiveIntensity:.35}),Ra=new zn({color:"#111111"});mn(Aa,9),mn(Ra,8);let mh=new zn({color:"#f2b400",transparent:!0,opacity:.5,depthTest:!1,depthWrite:!1,side:Yn}),gd=(o,c,m)=>{if(c===0)return"START";if(c===m-1)return"GOAL";let M=null,E=4.5;return t.notes.forEach(A=>{let I=Math.hypot(A.x-o[0],A.y-o[1]);I<E&&(E=I,M=A)}),M?{k:(t.np||"N")+M.k,n:M}:{k:"a turn",n:null}};function xd(o){let c=In[o];if(!c||!c.stops||c.stops.length<3)return null;let m=c.rp,M=[],E=[],A=0,I={};c.stops.forEach((U,O)=>{if(O&&Math.hypot(U[0]-c.stops[O-1][0],U[1]-c.stops[O-1][1])<3&&O<c.stops.length-1){(I[M.length-1]=I[M.length-1]||[]).push(U);return}let Y=-1,q=1e9;for(let X=A;X<m.length;X++){let K=Math.hypot(m[X][0]-U[0],m[X][1]-U[1]);if(K<4.5){Y=X;break}K<q&&(q=K,Y=X)}O===c.stops.length-1&&(Y=m.length-1),O===0&&(Y=0),A=Y,M.push(U),E.push(Y)});let B=M.map((U,O)=>{let Y=gd(U,O,M.length);if(typeof Y=="string"||!I[O])return Y;let q=[Y.k];return I[O].forEach(X=>{let K=gd(X,1,3);typeof K!="string"&&K.n&&q.indexOf(K.k)<0&&q.push(K.k)}),{k:q.join(" + "),n:Y.n,all:q}}),k=M.length-2;if(k>9){let U=Math.min(7,Math.max(3,Math.round(k/7))),O=Et=>typeof B[Et]=="string"||!B[Et].n?null:B[Et].n.e,Y=[];for(let Et=1;Et<k;Et++)Y.push({at:Et,s:Math.hypot(M[Et+1][0]-M[Et][0],M[Et+1][1]-M[Et][1])+(O(Et)!==O(Et+1)?14:0)});let q=Y.sort((Et,qt)=>qt.s-Et.s).slice(0,U-1).map(Et=>Et.at).sort((Et,qt)=>Et-qt),X=[],K=1;q.concat([k]).forEach(Et=>{let qt=[];for(let Q=K;Q<=Et;Q++)qt.push(Q);qt.length&&X.push(qt),K=Et+1});let tt=[M[0]],H=[0],ut=[B[0]];return X.forEach((Et,qt)=>{let Q=Et.reduce((Vt,Rt)=>Vt+M[Rt][0],0)/Et.length,gt=Et.reduce((Vt,Rt)=>Vt+M[Rt][1],0)/Et.length,pt=[],Mt={},St=null,Ft=1e9;Et.forEach(Vt=>{let Rt=B[Vt];if(typeof Rt=="string"||!Rt.n)return;(Rt.all||[Rt.k]).forEach(Se=>{pt.indexOf(Se)<0&&pt.push(Se)}),Rt.n.e!=null&&(Mt[Rt.n.e]=(Mt[Rt.n.e]||0)+(Rt.all?Rt.all.length:1));let ce=Math.hypot(Rt.n.x-Q,Rt.n.y-gt);ce<Ft&&(Ft=ce,St=Rt.n)}),tt.push([Q,gt]),H.push(E[Et[Et.length-1]]),ut.push({k:"Cluster "+(qt+1),n:St,cl:{i:qt+1,ids:pt,E:Mt,pts:Et.map(Vt=>M[Vt]),cx:Q,cy:gt}})}),tt.push(M[M.length-1]),H.push(E[E.length-1]),ut.push(B[B.length-1]),{k:o,w:c,st:tt,idx:H,names:ut,ncl:X.length,nstops:k}}return{k:o,w:c,st:M,idx:E,names:B}}let Ts=new ai;it.add(Ts);let Tr=[];function dm(o){for(;Ts.children.length;)Ts.children.pop().geometry.dispose();Tr.forEach(c=>{c.hid=!0,c.el.style.display="none"}),Tr=[],o.names.forEach(c=>{if(typeof c=="string"||!c.cl)return;let m=c.cl,M=Object.keys(m.E).sort((X,K)=>m.E[K]-m.E[X])[0],E=M!=null?`rgb(${t.emo[M][1].join(",")})`:"#555",A=Math.max(7,Math.min(60,Math.max(...m.pts.map(X=>Math.abs(X[0]-m.cx)))+6)),I=Math.max(7,Math.min(45,Math.max(...m.pts.map(X=>Math.abs(X[1]-m.cy)))+6)),B=[];for(let X=0;X<72;X++){let K=X/72*Math.PI*2,tt=Math.max(1,Math.min(a-1,m.cx+Math.cos(K)*A)),H=Math.max(1,Math.min(l-1,m.cy+Math.sin(K)*I));B.push(new G(It(tt),kt(tt,H),Yt(H)))}let k=new hi(B,!0),U=mn(new Ve({color:new Ee(E),roughness:.8,opacity:1}),10),O=mn(new Ve({color:16777215,roughness:.9,opacity:.9}),9),Y=Math.max(14,Math.round(k.getLength()/7));for(let X=0;X<Y;X++){let K=X/Y,tt=(X+.55)/Y,H=new le(On(k,3.6,3.4,12,K,tt),O);H.renderOrder=23,H.userData.cl=m.i,Ts.add(H);let ut=new le(On(k,2.2,3.6,12,K,tt),U);ut.renderOrder=24,ut.userData.cl=m.i,Ts.add(ut)}let q=Pn(String(m.i),"wl",m.cx,Math.max(2,m.cy-I),4,7,-13,-13);q.el.style.background=E,q.el.style.color="#fff",q.el.style.borderColor="#fff",q.cl=m.i,Tr.push(q)})}function _d(o){Ts.children.forEach(c=>{let m=c.userData.cl===o;c.material=c.material,c.visible=!0,c.material.opacity=m?1:.35}),Tr.forEach(c=>{c.el.style.opacity=c.cl===o?"1":"0.45"})}let Vo=(o,c,m)=>{let M=o.filter((A,I)=>I%2===0||I===o.length-1).map(A=>new G(It(A[0]),kt(A[0],A[1])+2+c*.4,Yt(A[1])));if(M.length<2)return null;M.length===2&&M.splice(1,0,M[0].clone().lerp(M[1],.5));let E=new hi(M);return{c:E,g:On(E,m*2.4,m>2.5?1.6:m>1.5?1.8:1.6)}};function gh(){for(;Ai.children.length;){let o=Ai.children.pop();o.geometry.dispose(),o.material!==Aa&&o.material!==Ra&&o.material!==mh&&o.material.dispose()}}let yd=0;function vd(o){let c=window.gsmNav;if(!c)return;let m=yd;yd=o,!(c.busy()||o===m)&&(!m&&o?c.push("walk",()=>es(),{h:i}):o?o>m?c.push("walkstep",()=>As(m-1),{h:i,f:m}):c.dropWhile(M=>M.k==="walkstep"&&M.x&&M.x.h===i&&M.x.f>=o):c.dropLast(M=>M.k==="walk"&&M.x&&M.x.h===i))}let fm=o=>{let c=String(o).slice((t.np||"N").length);return t.notes.find(m=>String(m.k)===c)||null};function xh(o,c){let m=o.names[c],M=o.st.length-1,E={i:c,n:M,k:o.k,goal:c===M,x:o.st[c]?o.st[c][0]:null,y:o.st[c]?o.st[c][1]:null,name:typeof m=="string"?m:m.k,ks:[],E:{},cl:!1};if(typeof m!="string"){let A=m.cl?m.cl.ids:m.n?m.all||[m.k]:[];E.cl=!!m.cl,E.nt=[],A.forEach(I=>{let B=fm(I);B&&(E.ks.push(+B.k),E.nt.push({id:(t.np||"N")+B.k,t:String(B.t||""),e:B.e,emo:B.e!=null&&t.emo[B.e]?t.emo[B.e][0].toLowerCase():null,rgb:B.e!=null&&t.emo[B.e]?"rgb("+t.emo[B.e][1].join(",")+")":null}),B.e!=null&&(E.E[B.e]=(E.E[B.e]||0)+1))})}return E}let rr=document.createElement("div");rr.className="wnp",d.appendChild(rr);let _h=o=>String(o??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");function pm(o){rr.innerHTML='<div class="wnph">THE NOTES HERE</div>'+o.ks.map(c=>{let m=t.notes.find(M=>String(M.k)===String(c));return m?'<div class="wnr"><b>'+_h((t.np||"N")+m.k)+"</b>"+(m.e!=null?' <span class="wne" style="background:rgb('+t.emo[m.e][1].join(",")+')"></span>'+t.emo[m.e][0].toLowerCase():"")+" \xB7 "+_h(String(m.t||"").replace(/\s+/g," "))+"</div>":""}).join("")}function Md(o,c,m,M){let E=Qt.querySelector(".wk"),A=o.names,I=B=>typeof B=="string"?B:B.k;if(A.forEach((B,k)=>{if(k){let O=document.createElement("i");O.textContent="\u203A",E.appendChild(O)}let U=document.createElement("span");U.textContent=I(B),U.className=m?"dn":k===c?"at":k===c-1?"fr":k<c?"dn":"",U.title=k?"Go to stop "+k:"The start",U.onclick=O=>{O.stopPropagation(),As(k)},E.appendChild(U)}),t.onAhead){let B=document.createElement("i");B.textContent="\u203A",E.appendChild(B);let k=document.createElement("span");k.textContent="LOOKING AHEAD",k.className=m?M&&M.names&&M.names.length>1?"dn":"at":"",k.title="What the landscape may be disposed to do, if this pathway is followed to the end",k.onclick=U=>{U.stopPropagation(),Ar(0)},E.appendChild(k),m&&M&&M.names&&M.names.length>1&&M.names.forEach((U,O)=>{let Y=document.createElement("i");Y.textContent="\u203A",E.appendChild(Y);let q=document.createElement("span");q.textContent=U,q.className=O===M.step?"at":O<M.step?"dn":"",q.onclick=X=>{X.stopPropagation(),Ar(O)},E.appendChild(q)})}}function As(o){let c=Qe;if(!c)return;let m=c.st.length;o=Math.max(0,Math.min(m-1,o)),c.i=o,c.ah=null,vd(o+1),gh();let M=c.w.ri,E=c.idx[Math.max(0,o-1)],A=c.idx[o];if(o&&E>0){let q=Vo(c.w.rp.slice(0,E+1),M,.9);q&&Ai.add(new le(q.g,mn(new Ve({color:c.k==="B"?"#666666":Le[c.k]||"#111",roughness:.8}),7)))}let I=o?Vo(c.w.rp.slice(E,Math.max(E+2,A+1)),M,2.1):null;if(I){Ai.add(new le(I.g,Aa)),Ai.add(new le(I.g.clone(),mh));let q=Vo(c.w.rp.slice(E,Math.max(E+2,A+1)),M,3.6);q&&Ai.add(new le(q.g,Ra));let X=I.c.getLength(),K=Math.max(0,1-13/X);Ai.add(new le(On(I.c,11,1.9,16,K,1,!0),Aa)),Ai.add(new le(On(I.c,14.5,1.8,16,Math.max(0,K-1.5/X),1,!0),Ra))}Ai.children.forEach(q=>{q.renderOrder=q.material===Aa?22:q.material===Ra?21:q.material===mh?19:20});let B=c.names,k=B[o],U=B[Math.max(0,o-1)];Ta({at:c.st[o],title:(o?[U,k]:[k]).map(q=>typeof q=="string"?"":q.k).join(" ")}),c.ncl&&_d(k&&k.cl?k.cl.i:-1);let O=xh(c,o),Y=null;if(t.onStop)try{Y=t.onStop(O)}catch{Y=null}else if(t.onWalk)try{t.onWalk(o,m-1)}catch{}bd(c,o,O,Y),Qt.scrollTop=0,Rs.disabled=o<=0,Cs.textContent=o>=m-1?t.onAhead?"Look ahead \u203A":"Done":"Next \u203A",wd(o),vh(),Oe=!0}function bd(o,c,m,M){let E=o.st.length,A=o.names[c];if(Td(!1),Md(o,c,!1),Qt.querySelector(".ta").textContent="PATHWAY "+o.k+(c?" \xB7 STOP "+c+" OF "+(E-1)+" \xB7 "+(m.goal?"THE GOAL":String(m.name).toUpperCase()):" \xB7 START \xB7 THE LANDSCAPE AS IT IS NOW"),M)Qt.querySelector(".tx").innerHTML=M.story||"",Qt.querySelector(".wbk").innerHTML=(M.blocks||[]).map(I=>'<div class="wb1"><span class="wbl">'+_h(I.lab)+"</span> "+I.html+"</div>").join("");else{let I=typeof A=="string"?null:A.n;Qt.querySelector(".tx").textContent=A==="GOAL"?t.goalText||"The goal.":I?String(I.t||"").slice(0,220):""}rr.classList.remove("on"),Ps.classList.toggle("off",!m.ks.length||!!(M&&M.said)),Ps.textContent="The notes here",pm(m)}function Ar(o){let c=Qe;if(!c||!t.onAhead)return;let m=null;try{m=t.onAhead(o)}catch{m=null}if(!m){es();return}c.ah=m,gh(),Ta(null),c.ncl&&_d(-1);let M=Vo(c.w.rp,c.w.ri,1.2);if(M){let E=new le(M.g,mn(new Ve({color:c.k==="B"?"#666666":Le[c.k]||"#111",roughness:.8}),7));E.renderOrder=20,Ai.add(E)}Sd(c,m),Qt.scrollTop=0,Rs.disabled=!1,Cs.textContent=m.max&&m.step<m.max?"Next \u203A":"Done",wd(c.st.length+(m.step||0)),vh(),Oe=!0}function Sd(o,c){Td(!0),Md(o,-1,!0,c),Qt.querySelector(".ta").textContent="PATHWAY "+o.k+" \xB7 LOOKING AHEAD, IF THIS PATHWAY IS FOLLOWED TO THE END"+(c.label?" \xB7 "+c.label:c.max?" \xB7 STEP "+c.step+" OF "+c.max:""),Qt.querySelector(".tx").innerHTML=c.story||"",Qt.querySelector(".wbk").innerHTML=c.side||"",rr.classList.remove("on"),Ps.classList.add("off")}function mm(o){if(!t.card)return;Qt.style.removeProperty("height"),Qt.style.removeProperty("overflow-y");let c=0,m=()=>{c=Math.max(c,Qt.offsetHeight)};for(let E=0;E<o.st.length;E++){let A=xh(o,E),I=null;if(t.onStop)try{I=t.onStop(A)}catch{I=null}bd(o,E,A,I),m()}for(let E=0;E<(o.na||0);E++){let A=null;try{A=t.onAhead(E,"text")}catch{A=null}A&&(Sd(o,A),m())}let M=Math.max(160,Math.round(window.innerHeight*.45));c=Math.min(M,c||M),o.capH=c,Qt.style.setProperty("height",c+"px","important"),Qt.style.setProperty("overflow-y","auto","important")}function gm(){Qt.style.removeProperty("height"),Qt.style.removeProperty("overflow-y")}let yh=new G;function vh(){let o=Qe;if(!o)return;if(d.classList.contains("capdock")){Qt.style.top="",(d.classList.contains("fs")||d.classList.contains("cfs"))&&Math.abs(Qt.offsetHeight+16-(d._capH||0))>2&&vn();return}let c=F.domElement.clientWidth,m=F.domElement.clientHeight,M=parseFloat(F.domElement.style.marginLeft)||0,E=o.idx[Math.max(0,o.i-1)],A=o.idx[o.i],I=[];for(let H=E;H<=A;H+=Math.max(1,Math.floor((A-E)/12)))I.push(o.w.rp[H]);I.push(o.w.rp[A]);let B=I.map(H=>(yh.set(It(H[0]),kt(H[0],H[1])+2,Yt(H[1])).project($),[M+(yh.x*.5+.5)*c,(-yh.y*.5+.5)*m])),k=Qt.offsetWidth,U=Qt.offsetHeight,O=d.clientWidth,Y=d.clientHeight,q=18,X=[[M+12,44],[M+12,Y-U-12],[O-k-12,Y-U-12],[O-k-12,44]],K=X[0],tt=1e9;X.forEach(([H,ut])=>{let Et=B.filter(([qt,Q])=>qt>H-q&&qt<H+k+q&&Q>ut-q&&Q<ut+U+q).length;Et<tt&&(tt=Et,K=[H,ut])}),Qt.style.left=Math.max(M+4,K[0])+"px",Qt.style.right="auto",Qt.style.top=Math.max(4,K[1])+"px"}let Rr=null;function xm(){!t.card||Rr||(Rr={fs:!d.classList.contains("fs"),leg:!Ln.classList.contains("shut"),z:yt.enableZoom,p:yt.enablePan},Rr.fs&&(ch(),d.classList.add("fs"),document.documentElement.style.overflow="hidden"),d.classList.add("console"),Ln.classList.add("shut"),Ti.textContent="Legend",yt.enableZoom=!1,yt.enablePan=!1,$n=!1,vn())}function _m(){if(!Rr)return;let o=Rr;Rr=null,d.classList.remove("console"),yt.enableZoom=o.z,yt.enablePan=o.p,rr.classList.remove("on"),o.leg&&(Ln.classList.remove("shut"),Ti.textContent="Hide legend"),o.fs&&(d.classList.remove("fs"),document.documentElement.style.overflow="",Kn.textContent="Full screen"),$n=!1,vn()}function Ed(o){hn&&sr(),o=o||Ea||"A";let c=xd(o);if(!c)return;if(t.onWalkStart)try{t.onWalkStart(o,c.names.map((E,A)=>A?xh(c,A):null))}catch{}let m=xd(o)||c;Qe=m,d.classList.add("walking"),Nt=null,ke(),xm(),Object.keys(In).forEach(E=>{let A=In[E];A.mat.opacity=E===m.k?.22:.06,A.edge&&(A.edge.material.opacity=E===m.k?.15:.05),A.shell&&(A.shell.opacity=.05),(A.nums||[]).forEach(I=>{I.hid=!0}),A.badges.forEach(I=>{I.el.style.opacity=.2})}),m.ncl&&dm(m);let M=0;if(t.onAhead)try{let E=t.onAhead(0,!0);M=E?E.names&&E.names.length?E.names.length:1:0}catch{M=0}m.na=M,sn.min=0,sn.max=String(m.st.length-1+M),mm(m),vn(),As(0)}yt.addEventListener("end",()=>{Qe&&vh()});function es(){if(Qe){for(Wo(!1),Qe=null,vd(0),gh();Ts.children.length;)Ts.children.pop().geometry.dispose();if(Tr.forEach(o=>{o.hid=!0,o.el.style.display="none"}),Tr=[],Ta(null),d.classList.remove("walking"),Qt.style.display="none",gm(),Qt.innerHTML="",Qt.style.top="",Qt.style.right="",oh(),Sh(),t.onWalk)try{t.onWalk(null)}catch{}_m(),Oe=!0}}let Ca=document.createElement("div");Ca.className="walkbar";let Pa=document.createElement("button"),Rs=document.createElement("button"),Cs=document.createElement("button"),Cr=document.createElement("button"),Ps=document.createElement("button");Pa.className="bt wpl",Rs.className="bt",Cr.className="bt wend",Cs.className="bt wnx",Ps.className="bt wnts",Rs.textContent="\u2039 Back",Cs.textContent="Next \u203A",Cr.textContent="\u2715",Cr.title="End the walk (Esc)",Cr.setAttribute("aria-label","End the walk"),Ps.textContent="The notes here",[Rs,Cs,Cr,Ps].forEach(o=>{o.type="button",Ca.appendChild(o)}),Pa.type="button";let sn=document.createElement("input");sn.type="range",sn.className="wsld",sn.step="1",sn.min="0",sn.max="2",sn.value="0",sn.setAttribute("aria-label","Move along the pathway"),Ca.insertBefore(sn,Rs);let Mh=0,bh=!1;function wd(o){bh=!0,sn.value=String(o);let c=(o-+sn.min)/Math.max(1,+sn.max-+sn.min);sn.style.setProperty("--p",(100*c).toFixed(1)+"%"),bh=!1}function ym(){Mh=0;let o=Qe;if(!o)return;let c=+sn.value,m=o.st.length;if(c<=m-1)(o.ah||o.i!==c)&&As(c);else{let M=c-m;(!o.ah||o.ah.step!==M)&&Ar(M)}}sn.addEventListener("input",o=>{o.stopPropagation(),!bh&&(sn.style.setProperty("--p",(100*(+sn.value-+sn.min)/Math.max(1,+sn.max-+sn.min)).toFixed(1)+"%"),Mh||(Mh=requestAnimationFrame(ym)))}),["pointerdown","click","keydown"].forEach(o=>sn.addEventListener(o,c=>c.stopPropagation()));function Td(o){(Ca.parentNode!==Qt||!Qt.querySelector(":scope > .wrow"))&&(Qt.innerHTML='<div class="wk"></div><div class="ta"></div><div class="wrow"><div class="tx"></div><div class="wbk"></div></div>',Qt.appendChild(Ca)),Qt.querySelector(".wk").innerHTML="",Qt.querySelector(".ta").textContent="",Qt.querySelector(".tx").innerHTML="",Qt.querySelector(".wbk").innerHTML="",Qt.querySelectorAll(".tx, .wbk").forEach(c=>c.classList.toggle("wah",o))}let Is=!1,Ia=null,ar=document.createElement("div");ar.className="wplb",ar.innerHTML="<i></i>";function Ad(o){let c=ar.firstChild;if(c.style.transition="none",c.style.width="0%",!o){ar.style.display="none";return}ar.parentNode!==Qt&&Qt.appendChild(ar),ar.style.display="block",c.offsetWidth,c.style.transition="width "+o+"ms linear",c.style.width="100%"}function Wo(o){Is=!!o,clearTimeout(Ia),Ia=null,Ad(0),Pa.textContent=Is?"\u275A\u275A Pause":"\u25B6 Play",Pa.title=Is?"Pause the walk":"Play the walk on its own",d.classList.toggle("wplaying",Is)}function vm(){if(clearTimeout(Ia),Ia=null,!Is||!Qe)return;let o=Qe;if(o.ah&&!(o.ah.max&&o.ah.step<o.ah.max)){Wo(!1);return}let c=Qt.querySelector(".tx"),m=c?c.textContent.length:300,M=Math.min(14e3,5e3+m*12);Ad(M),Ia=setTimeout(()=>{Is&&Qe===o&&Cs.onclick({stopPropagation(){}})},M)}Pa.onclick=o=>{o.stopPropagation(),Qe&&(Wo(!Is),Is&&vm())},Wo(!1),Rs.onclick=o=>{o.stopPropagation();let c=Qe;c&&(c.ah?c.ah.max&&c.ah.step>c.ah.min?Ar(c.ah.step-1):As(c.st.length-1):As(c.i-1))},Cs.onclick=o=>{o.stopPropagation();let c=Qe;c&&(c.ah?c.ah.max&&c.ah.step<c.ah.max?Ar(c.ah.step+1):es():c.i>=c.st.length-1?t.onAhead?Ar(0):es():As(c.i+1))},Cr.onclick=o=>{o.stopPropagation(),es()},Ps.onclick=o=>{o.stopPropagation();let c=rr.classList.toggle("on");Ps.textContent=c?"Hide the notes":"The notes here"};let La=document.createElement("div");La.className="wad",La.innerHTML='<span class="wadt">See the dynamics of change in action</span>',d.appendChild(La);let or=document.createElement("button");or.type="button",or.className="bt wgo",or.style.position="static",or.textContent="Walk through it and look ahead",La.appendChild(or);function Sh(){let o=Ea||"A",c=In[o]&&In[o].stops&&In[o].stops.length>=3;La.style.display=t.card&&c?"":"none",or.title="Pathway "+o+", stop by stop, then what the landscape may be disposed to do if it is followed to the end"}or.onclick=o=>{o.stopPropagation(),Qe?es():Ed()},document.addEventListener("keydown",o=>{!Qe||!i.isConnected||o.target!==sn&&(o.key==="ArrowRight"?(o.preventDefault(),Cs.onclick(o)):o.key==="ArrowLeft"?(o.preventDefault(),Rs.onclick(o)):o.key==="Escape"&&es())}),Sh(),Nn.onclick=o=>{o.stopPropagation(),ph()},Sr.onclick=o=>{o.stopPropagation(),sr()},d.addEventListener("pointerdown",o=>{hn&&!(o.target.closest&&o.target.closest(".bt,.grfs"))&&pd()}),ko.onclick=()=>{hn&&sr(),$n=!1,ir()},Kn.onclick=()=>{let o=!d.classList.contains("fs");o&&ch(),$n=!1,d.classList.toggle("fs",o),t.onFs&&t.onFs(o,d),Kn.textContent=o?"Close full screen":"Full screen",document.documentElement.style.overflow=o?"hidden":"",vn()};let Rd=o=>{if(o.key!=="Escape")return;hn?sr():d.classList.contains("fs")&&Kn.onclick();let c=d.classList.contains("fs");Kn.textContent==="Close full screen"!==c&&(Kn.textContent=c?"Close full screen":"Full screen",c||(document.documentElement.style.overflow=""),$n=!1,vn())};document.addEventListener("keydown",Rd);let Oe=!0,Pr=!0,Cd=0,Eh=!1;var Na=!1,Pd=0,Ri=null;function Xo(){Ri&&(Ri.el.remove(),Ri=null)}function vn(){let o=d.classList.contains("fs"),c=o?window.innerWidth:d.clientWidth;if(!c)return;let m=t.card&&i.closest(".gtfs-on"),M=(o||m)&&d.classList.contains("capdock"),E=o?window.innerHeight:Math.round(m?Math.max(M?520:420,window.innerHeight*(M?1:.78)-(M?72:0)):Math.max(c<480&&!t.card?240:300,Math.min(t.card?520:620,c*(t.card?.62:.56))));d.classList.toggle("cfs",!!m),m&&ch(),b.style.display=x.style.display=m?"none":"";let A=(o||m)&&!Ln.classList.contains("shut")?Math.min(340,Math.round(c*.86)):0,I=Math.max(200,c-A);typeof Qt<"u"&&(Qt.style.right=M?"12px":Qt.style.right);let B=M&&typeof Qt<"u"?Qt.offsetHeight+16:0,k=Math.max(240,E-B-(B&&F.domElement.offsetTop||0));d._capH=B,d.style.height=o?"":E+"px",F.setSize(I,k),F.domElement.style.marginLeft=A+"px",y.style.left=A+"px",T.style.left=A+6+"px",typeof Qt<"u"&&(Qt.style.left=A+12+"px"),typeof Hi<"u"&&(Hi.style.left=A+I/2+"px",Hi.style.bottom=B?B+14+"px":"");let U=d.querySelector(".fslay");U&&(U.style.left=A+12+"px",U.style.maxWidth=Math.max(220,I*.62)+"px"),$.aspect=I/k,$.fov=30,$.updateProjectionMatrix(),Cd=c,typeof ir=="function"&&!$n&&ir(),Oe=!0}let qo=window.ResizeObserver?new ResizeObserver(vn):null;qo&&qo.observe(d),window.addEventListener("resize",vn);let $n=!1;yt.addEventListener("start",()=>{$n=!0,Xo()}),yt.addEventListener("change",()=>{Oe=!0,Nt||(de.style.display="none")});let Yo=new G,Gi=new G,wh=new G;function Th(){let o=F.domElement.clientWidth,c=F.domElement.clientHeight,m=[],M=[],E=new G(0,1,0).applyQuaternion($.quaternion);fi.forEach(U=>{if(!U.head||U.hid||U.off||(Gi.copy(U.head).project($),Gi.z>1))return;wh.copy(U.head).addScaledVector(E,2.8).project($);let O=1.5*Math.max(3,Math.hypot((wh.x-Gi.x)*.5*o,(wh.y-Gi.y)*.5*c));M.push({o:U,x:(Gi.x*.5+.5)*o,y:(-Gi.y*.5+.5)*c,r:O})});let A=[];oe.forEach(U=>{Gi.copy(U).project($),Gi.z<=1&&A.push([(Gi.x*.5+.5)*o,(-Gi.y*.5+.5)*c])});let I=(U,O,Y,q,X)=>{if(U.el.textContent==="GOAL")return 0;let K=0;for(let tt of A)tt[0]>O-3&&tt[0]<O+q+3&&tt[1]>Y-3&&tt[1]<Y+X+3&&(K+=30);return K},B=(U,O,Y,q)=>{let X=0;for(let K of m)U<K[0]+K[2]&&U+Y>K[0]&&O<K[1]+K[3]&&O+q>K[1]&&(X+=Math.min(U+Y,K[0]+K[2])-Math.max(U,K[0])+1);return X},k=(U,O,Y,q,X)=>{let K=0;if(!U.isN)return 0;for(let tt of M){if(tt.o===U)continue;let H=Math.max(O,Math.min(tt.x,O+q)),ut=Math.max(Y,Math.min(tt.y,Y+X));(H-tt.x)**2+(ut-tt.y)**2<(tt.r+1)**2&&(K+=40+tt.r)}return K};fi.map(U=>(Yo.copy(U.v).project($),U.sx=(Yo.x*.5+.5)*o,U.sy=(-Yo.y*.5+.5)*c,{o:U,x:U.sx+(U.rt&&o<560?-(U.el.offsetWidth||0)-6:U.ax)-(U.cen?(U.el.offsetWidth||0)/2:0),y:U.sy+U.ay,off:Yo.z>1})).sort((U,O)=>O.o.pri-U.o.pri||U.o.sy-O.o.sy).forEach(U=>{let O=U.o,Y=/\bside\b/.test(O.el.className);if(O.hid||U.off||!Y&&(U.x<-24||U.x>o+24||U.y<-24||U.y>c+24)){O.el.style.display="none",O.ld&&(O.ld.style.display="none");return}O.el.style.display="";let q=O.el.offsetWidth||30,X=O.el.offsetHeight||16,K=U.x,tt=U.y;if(!/\bside\b/.test(O.el.className)&&(B(K,tt,q,X)||k(O,K,tt,q,X)||I(O,K,tt,q,X))){let Q=O.sx,gt=O.sy,pt=4,Mt=[];[0,1,2,3].forEach(Vt=>{let Rt=Vt*(X+2);Mt.push([U.x,U.y-Rt-0],[Q+pt+Rt,gt-X/2],[Q-pt-q-Rt,gt-X/2],[Q-q/2,gt-pt-X-Rt],[Q-q/2,gt+pt+Rt],[Q+pt+Rt*.7,gt-pt-X-Rt*.7],[Q-pt-q-Rt*.7,gt-pt-X-Rt*.7],[Q+pt+Rt*.7,gt+pt+Rt*.7],[Q-pt-q-Rt*.7,gt+pt+Rt*.7])});let St=null,Ft=1e9;for(let Vt=0;Vt<Mt.length;Vt++){let[Rt,ce]=Mt[Vt];if(Rt<2||Rt+q>o-2||ce<2||ce+X>c-2)continue;let Se=B(Rt,ce,q,X)*20+k(O,Rt,ce,q,X)*20+I(O,Rt,ce,q,X)*20+Vt;if(Se<Ft&&(Ft=Se,St=Mt[Vt]),Se===Vt)break}St&&(K=St[0],tt=St[1])}if(O.isN){let Q=$.position.distanceTo(O.v),gt=$.position.distanceTo(yt.target),pt=Math.max(0,Math.min(1,(Q-gt*.95)/(gt*.4))),Mt=(1-.35*pt).toFixed(2);O.el.style.filter=Mt==="1.00"?"":"opacity("+Mt+")"}K=Math.max(2,Math.min(o-q-2,K)),Y&&(tt=Math.max(2,Math.min(c-X-2-0,tt))),Y&&o<560?m.push([K-8,tt-6,q+16,X+12]):m.push([K,tt,q,X]),O.el.style.transform=`translate(${K.toFixed(1)}px,${tt.toFixed(1)}px)`;let H=Math.max(K,Math.min(O.sx,K+q)),ut=Math.max(tt,Math.min(O.sy,tt+X)),Et=Math.hypot(H-O.sx,ut-O.sy);if(Math.hypot(K-U.x,tt-U.y)>3&&Et>7&&!Y){O.ld||(O.ld=document.createElement("div"),O.ld.className="ldr",y.insertBefore(O.ld,y.firstChild));let Q=3.5,gt=Et-Q;O.ld.style.display="block",O.ld.style.width=gt.toFixed(1)+"px";let pt=Math.atan2(ut-O.sy,H-O.sx);O.ld.style.transform=`translate(${(O.sx+Math.cos(pt)*Q).toFixed(1)}px,${(O.sy+Math.sin(pt)*Q).toFixed(1)}px) rotate(${pt.toFixed(3)}rad)`,O.ld.style.opacity=O.el.style.opacity||""}else O.ld&&(O.ld.style.display="none")})}let Ls=null,lr=null,Ns=null,Ah={};t.notes.forEach(o=>{Ah[o.k]=o.e});let Ds=[];function Id(){if(Pr){if(!i.isConnected){Ld();return}{let o=performance.now();yt.dampingFactor=Math.min(.6,1-Math.pow(.95,Math.min(400,o-(Pd||o))/16.7))||.05,Pd=o}hn?um(performance.now()):yt.update(),lr&&Nd(performance.now()),Ns&&Em(performance.now()),Ds.fade&&Ds.fade(performance.now()),!!(t.card&&i.closest(".gtfs-on"))!==Eh&&(Oe=!0);{let o=Qt.style.display==="block"||d.classList.contains("walking");if(o!==d.classList.contains("capdock")&&(d.classList.toggle("capdock",o),Qt.style.top=Qt.style.right="",vn(),o&&vn(),Oe=!0),o&&(d.classList.contains("fs")||d.classList.contains("cfs"))&&Math.abs(Qt.offsetHeight+16-(d._capH||0))>2&&(vn(),Oe=!0),o){let c=Qt.querySelector(".wk .at"),m=Qt.querySelector(".wk");c&&m&&m._at!==c&&(m._at=c,m.scrollLeft=Math.max(0,c.offsetLeft-m.clientWidth/2))}}if(Oe&&d.clientWidth){if(fe.forEach(o=>o.rim&&o.rim.quaternion.copy($.quaternion)),(d.clientWidth!==Cd||!!(t.card&&i.closest(".gtfs-on"))!==Eh)&&!d.classList.contains("fs")&&(Eh=!!(t.card&&i.closest(".gtfs-on")),vn()),Pt(),Th(),Oe=Na=!1,Ri){let o=performance.now();Ri.t?++Ri.n>4&&o>Ri.t&&Xo():Ri.t=o+700}}else Na&&(Na=!1,Th());wr&&im(),requestAnimationFrame(Id)}}function Ld(){if(Pr){Pr=!1,qo&&qo.disconnect(),window.removeEventListener("resize",vn),["pointerup","pointercancel"].forEach(o=>window.removeEventListener(o,wn,!0)),document.removeEventListener("keydown",Rd),document.removeEventListener("click",He,!0),F.dispose();try{F.forceContextLoss()}catch{}}}vn(),ir(),Id(),Ht();let Us=null;function Mm(o){if(Us&&(it.remove(Us),Us.material.alphaMap.dispose(),Us.material.dispose(),Us=null),Oe=!0,o==null||o<0||o>=xe)return;let c=document.createElement("canvas");c.width=z.w,c.height=z.h;let m=c.getContext("2d"),M=m.createImageData(z.w,z.h);for(let I=0;I<z.h;I++)for(let B=0;B<z.w;B++){let k=(I*z.w+B)*(xe+3),U=Re(.2,.5,z.a[k+o])*Re(.1,.4,z.a[k+xe])+(o===dn?z.a[k+xe+2]:0),O=(I*z.w+B)*4;M.data[O]=M.data[O+1]=M.data[O+2]=Math.round(255*(1-Math.min(1,U))),M.data[O+3]=255}m.putImageData(M,0,0);let E=new ci(c),A=new zn({color:855309,transparent:!0,opacity:.62,alphaMap:E,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});Us=new le(Ot,A),Us.renderOrder=1,it.add(Us)}let Zo=(o,c,m)=>{let M=Math.max(0,Math.min(Wt-1.001,c/a*(Wt-1))),E=Math.max(0,Math.min(Lt-1.001,m/l*(Lt-1))),A=M|0,I=E|0,B=M-A,k=E-I,U=(O,Y)=>o[Y*Wt+O];return U(A,I)*(1-B)*(1-k)+U(A+1,I)*B*(1-k)+U(A,I+1)*(1-B)*k+U(A+1,I+1)*B*k};function Nd(o){let c=lr;if(!c)return;let m=c.dur?dd(Math.min(1,(o-c.t0)/c.dur)):1,M=m-c.f;c.f=m;for(let E=0;E<Wt*Lt;E++)Fe.setY(E,c.old[E]+(ge[E]-c.old[E])*m);Fe.needsUpdate=!0,Ot.computeVertexNormals(),c.ops.forEach(E=>E(M)),Oe=!0,m>=1&&(lr=null,Ot.computeBoundingSphere(),Ot.computeBoundingBox(),c.walls.forEach(E=>{E.geometry.dispose(),E.geometry=Bi(E.userData.wall)}),c.done())}function bm(o){if(Ds.splice(0).forEach(X=>{it.remove(X),X.material.alphaMap.dispose(),X.material.dispose()}),!o)return;let c=240,m=Math.max(2,Math.round(c*l/a)),M=new Float32Array(c*m);for(let X=0;X<m;X++)for(let K=0;K<c;K++)M[X*c+K]=o(K/(c-1)*a,X/(m-1)*l);let E=new Float32Array(M.length);for(let X=0;X<m;X++)for(let K=0;K<c;K++){let tt=0,H=0;for(let ut=-2;ut<=2;ut++)for(let Et=-2;Et<=2;Et++){let qt=K+Et,Q=X+ut;qt>=0&&Q>=0&&qt<c&&Q<m&&(tt+=M[Q*c+qt],H++)}E[X*c+K]=tt/H}let A=!1,I=X=>{let K=document.createElement("canvas");K.width=c,K.height=m;let tt=K.getContext("2d"),H=tt.createImageData(c,m);for(let ut=0;ut<E.length;ut++){let Et=Math.round(255*Math.max(0,Math.min(1,X(E[ut]))));H.data[4*ut]=H.data[4*ut+1]=H.data[4*ut+2]=Et,H.data[4*ut+3]=255,E[ut]>.5&&(A=!0)}return tt.putImageData(H,0,0),new ci(K)},B=I(X=>1-Re(.3,.55,X)),k=I(X=>1-Math.min(1,Math.abs(X-.45)/.07));if(!A){B.dispose(),k.dispose();return}let U=(X,K,tt)=>new zn({color:X,transparent:!0,opacity:0,alphaMap:K,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-tt,polygonOffsetUnits:-tt*2}),O=new le(Ot,U(855309,B,3)),Y=new le(Ot,U(16777215,k,4));O.renderOrder=2,Y.renderOrder=3,it.add(O),it.add(Y),Ds.push(O,Y);let q=performance.now();Ds.fade=X=>{let K=(X-q)/1e3,tt=K<.35?K/.35:K<2.2?1:Math.max(0,1-(K-2.2)/1.2);O.material.opacity=.5*tt,Y.material.opacity=.95*tt,Oe=!0,tt<=0&&K>1&&(Ds.fade=null,Ds.splice(0).forEach(H=>{it.remove(H),H.material.alphaMap.dispose(),H.material.dispose()}))}}function Sm(o,c,m){lr&&(lr.dur=0,Nd(performance.now()));let M=ge,E=ge,A=z.a;ge=o.hGrid,o.EF&&o.EF.a.length===z.a.length&&(z.a=o.EF.a);let I=(H,ut)=>Zo(ge,H+a/2,ut+l/2)-Zo(E,H+a/2,ut+l/2),B=new Set,k=new Be,U=[],O=[];it.traverse(H=>{if(!(H.isMesh||H.isLine||H.isPoints)||H.userData.fix||H.geometry===Ot)return;if(H.userData.wall){O.push(H);return}if(H.isInstancedMesh){let Q=[];for(let gt=0;gt<H.count;gt++)H.getMatrixAt(gt,k),Q.push(I(k.elements[12],k.elements[14]));U.push(gt=>{for(let pt=0;pt<H.count;pt++)H.getMatrixAt(pt,k),k.elements[13]+=Q[pt]*gt,H.setMatrixAt(pt,k);H.instanceMatrix.needsUpdate=!0});return}let ut=H.position;if(H.geometry&&H.geometry.attributes.position&&ut.lengthSq()<1e-9&&H.parent&&H.parent.position.lengthSq()<1e-9){if(B.has(H.geometry))return;B.add(H.geometry);let Q=H.geometry.attributes.position,gt=new Float32Array(Q.count),pt=!1;for(let Mt=0;Mt<Q.count;Mt++)gt[Mt]=I(Q.getX(Mt),Q.getZ(Mt)),Math.abs(gt[Mt])>1e-4&&(pt=!0);pt&&U.push(Mt=>{for(let St=0;St<Q.count;St++)Q.setY(St,Q.getY(St)+gt[St]*Mt);Q.needsUpdate=!0,H.geometry.computeBoundingSphere()});return}let qt=I(ut.x,ut.z);Math.abs(qt)>1e-4&&U.push(Q=>{ut.y+=qt*Q})}),fi.forEach(H=>{if(H.el.classList.contains("side"))return;let ut=I(H.v.x,H.v.z);Math.abs(ut)>1e-4&&U.push(Et=>{H.v.y+=ut*Et})});let Y=[];(c.notes||[]).forEach(H=>{H.e!=null&&Ah[H.k]!==H.e&&Y.push(H),Ah[H.k]=H.e}),lr={t0:performance.now(),dur:700,f:0,old:M,ops:U,walls:O,done:()=>bm(m||!Y.length?null:(H,ut)=>{let Et=xe+3,qt=(Math.round(ut/l*(z.h-1))*z.w+Math.round(H/a*(z.w-1)))*Et,Q=0;if(A!==z.a)for(let gt=0;gt<xe;gt++)Q=Math.max(Q,Math.abs(z.a[qt+gt]-A[qt+gt]));return Math.min(1,Math.abs(Zo(ge,H,ut)-Zo(E,H,ut))/1.5+Q*4)})},Oe=!0;let q={},X=[];(o.tiles||[]).concat(Ns?Ns.list.slice(Ns.i):[]).forEach(H=>{q[H.k]||(q[H.k]=1,X.push(H))});let K=Y.length?Y:c.notes.filter(H=>H.e!=null),tt=H=>{let ut=1e9;return K.forEach(Et=>{ut=Math.min(ut,Math.hypot(Et.x-H.x,Et.y-H.y))}),ut};X.forEach(H=>{H.d=tt(H)}),X.sort((H,ut)=>H.d-ut.d),Ns=X.length?{G:o,list:X,i:0,up:0}:null}function Em(o){let c=Ns;if(!c)return;let m=performance.now(),M=Math.min(400,Math.max(14,c.last?(o-c.last)*.6:14));for(c.last=o;c.i<c.list.length&&performance.now()-m<M;){try{c.G.paintTiles([c.list[c.i]])}catch{}c.i++}let E=c.i>=c.list.length;(E||o-c.up>140)&&(c.up=o,$e.needsUpdate=!0,en.normalMap&&(en.normalMap.needsUpdate=!0),en.userData.mt&&(en.userData.mt.needsUpdate=!0),Oe=!0),E&&(Ns=null)}function wm(o){return p||!Pr||!o?Promise.resolve(!1):new Promise(c=>{setTimeout(()=>{if(!Pr)return c(!1);let M=null;if(!Ls){let E=A=>{if(!A)return null;let I=document.createElement("canvas");return I.width=A.width,I.height=A.height,I.getContext("2d").drawImage(A,0,0),I};Ls={tcv:E($e.image),ncv:en.normalMap?E(en.normalMap.image):null,mcv:en.userData.mt?E(en.userData.mt.image):null},$e.image=Ls.tcv,Ls.ncv&&(en.normalMap.image=Ls.ncv),Ls.mcv&&(en.userData.mt.image=Ls.mcv)}try{M=Io(document.createElement("div"),Object.assign({},o,{dataView:t.dataView,__ground:1,__into:Ls,__prev:{hGrid:ge,EF:z},__hneu:ft}))}catch{M=null}if(!M||!M.hGrid||M.hGrid.length!==ge.length)return c(!1);Sm(M,o,o.__quick),c(!0)},30)})}function Tm(o){br.forEach(c=>{let m=!o||c.q===o;c.st.visible=c.hd.visible=m,c.sp&&(c.sp.visible=m),c.lo.off=!m,c.lo.el.style.opacity=m?"":"0",c.lo.el.style.pointerEvents=m?"":"none"}),Oe=!0}let Ir=null,Da=null;function Am(o){o&&o.print&&Da==null?(Da=Ln.classList.contains("shut")?1:0,Ln.classList.add("shut"),$n=!0,vn()):!o&&Da!=null&&(Da||Ln.classList.remove("shut"),Da=null,vn()),zt.forEach(I=>{I.visible=!(o&&o.print)}),ki.visible=!(o&&o.bg),ya&&(ya.visible=!(o&&o.noref));{let I=o&&o.zoom||1;$.zoom!==I&&($.zoom=I,$.updateProjectionMatrix())}if(!o){Ir&&(it.background=Ir,Ir=null),Ae=!1,ir(),$n=!1;return}$n=!0,Ae=!!o.bg,Ir=Ir||it.background,it.background=o.bg?new Ee(o.bg):Ir;let c=(o.az||0)*Math.PI/180,m=(o.el||41.3)*Math.PI/180,M=new G(Math.sin(c)*Math.cos(m),Math.sin(m),Math.cos(c)*Math.cos(m)),E=Math.tan($.fov*Math.PI/360),A=(I,B)=>{$.position.copy(I).addScaledVector(M,B),yt.target.copy(I),$.lookAt(I),$.updateMatrixWorld()};if(o.at){let I=o.at[0],B=o.at[1];A(new G(It(I),kt(I,B),Yt(B)),Math.max(yt.minDistance,(o.span||190)/2/(E*$.aspect)))}else{let I=new G(0,(_e+Es)/2,0),B=440,k=o.bg?[]:Go.slice();if(o.bg&&o.band){[-a/2,a/2].forEach(U=>[-l/2,l/2].forEach(O=>k.push(new G(U,_e,O))));for(let U=0;U<=12;U++)[[U/12*a,0],[U/12*a,l],[0,U/12*l],[a,U/12*l]].forEach(O=>k.push(new G(It(O[0]),kt(O[0],O[1])+11,Yt(O[1]))));[t.START,t.GOAL].forEach(U=>k.push(new G(It(U.x),kt(U.x,U.y)+40,Yt(U.y))))}if(o.bg)for(let U=0;U<=12;U++)[[U/12*a,0],[U/12*a,l/2],[U/12*a,l],[0,U/12*l],[a,U/12*l]].forEach(O=>k.push(new G(It(O[0]),kt(O[0],O[1])+(O[1]?0:10),Yt(O[1]))));for(let U=1;U<16;U++)for(let O=1;O<12;O++){let Y=U/16*a,q=O/12*l;k.push(new G(It(Y),kt(Y,q),Yt(q)))}for(let U=0;U<8;U++){A(I,B);let O=9,Y=-9,q=9,X=-9;k.forEach(H=>{let ut=H.clone().project($);O=Math.min(O,ut.x),Y=Math.max(Y,ut.x),q=Math.min(q,ut.y),X=Math.max(X,ut.y)});let K=new G(0,1,0).applyQuaternion($.quaternion),tt=new G(1,0,0).applyQuaternion($.quaternion);I.add(K.multiplyScalar((q+X)/2*E*B)).add(tt.multiplyScalar((O+Y)/2*E*B*$.aspect)),B*=Math.max(Y-O,(X-q)/(o.band||1))/2/.96}A(I,B)}yt.update(),Oe=!0}function Rm(){let o=t.notes.map(A=>[A.x,A.y,1]).concat([[t.GOAL.x,t.GOAL.y,Math.max(4,t.notes.length/5)]]),c=null,m=46*Math.PI/180,M=Math.tan(m),E=Math.max(1,Es-Ne);for(let A=0;A<360;A+=15){if(Math.abs(Math.sin(A*Math.PI/180))>.51)continue;let I=A*Math.PI/180,B=Math.sin(I),k=Math.cos(I),U=0,O=0,Y=0,q=0;o.forEach(K=>{O+=K[2];let tt=kt(K[0],K[1])+5;for(let H=4;H<420;H+=4){let ut=K[0]+B*H,Et=K[1]+k*H;if(ut<0||Et<0||ut>a||Et>l)break;if(kt(ut,Et)>tt+H*M)return}U+=K[2]});for(let K=-1;K<=1;K+=.05){let tt=a/2+k*K*a/2,H=l/2-B*K*l/2;for(;tt>=0&&H>=0&&tt<=a&&H<=l;tt+=B*3,H+=k*3);Y+=kt(Math.max(0,Math.min(a,tt)),Math.max(0,Math.min(l,H)))-Ne,q++}let X=U/O-.75*Y/q/E-.4*Math.abs(B)-4e-4*Math.min(A,360-A);(!c||X>c.sc)&&(c={sc:X,az:A,seen:U/O})}return c}function Cm(){if(p)return[];let o=4,c=$.position.x+a/2,m=$.position.z+l/2,M=$.position.y,E=(Q,gt)=>{let pt=Math.max(0,Math.min(z.w-1,Math.round(Q/a*(z.w-1)))),Mt=Math.max(0,Math.min(z.h-1,Math.round(gt/l*(z.h-1)))),St=(Mt*z.w+pt)*(xe+3);return{p:Ft=>z.a[St+Ft],st:z.a[St+xe],gap:z.a[St+xe+1],rb:z.a[St+xe+2]}},A=(Q,gt)=>Math.hypot(kt(Q+2,gt)-kt(Q-2,gt),kt(Q,gt+2)-kt(Q,gt-2))/4,I=(Q,gt)=>{let pt=0,Mt=0;for(let St=-1;St<=1;St++)for(let Ft=-1;Ft<=1;Ft++)pt+=kt(Q+St*5,gt+Ft*5),Mt++;return pt/Mt},B=(Q,gt)=>{let pt=kt(Q,gt)+1.2,Mt=c-Q,St=m-gt,Ft=Math.hypot(Mt,St),Vt=Mt/Ft,Rt=St/Ft,ce=(M-pt)/Ft;if((kt(Q+Vt*3,gt+Rt*3)-kt(Q,gt))/3>ce*.8)return 0;for(let Se=3;Se<Ft;Se+=3){let he=Q+Vt*Se,pe=gt+Rt*Se;if(he<0||pe<0||he>a||pe>l)return 1;if(kt(he,pe)>pt+Se*ce)return 0}return 1},k=(Q,gt,pt,Mt)=>{let St=0,Ft=0;for(let Vt=-2;Vt<=2;Vt++)for(let Rt=-2;Rt<=2;Rt++){let ce=Q+Vt*pt/2,Se=gt+Rt*pt/2;if(ce<0||Se<0||ce>a||Se>l){Ft++;continue}St+=Mt(ce,Se),Ft++}return St/Ft},U=Math.max(1,Es-Ne),O=[],Y=[[t.GOAL.x,t.GOAL.y,34],[t.START.x,t.START.y,20]],q=(Q,gt)=>{let pt=Math.hypot(c-Q,m-gt),Mt=(c-Q)/pt,St=(m-gt)/pt;return!va.some(Ft=>{let Vt=Ft[0]-Q,Rt=Ft[1]-gt,ce=Vt*Mt+Rt*St;return ce>-4&&ce<15&&Math.abs(Vt*St-Rt*Mt)<4.5})},X=(Q,gt,pt,Mt)=>{let St=O.length;Q!=="hinter"&&K(Q,(Ft,Vt)=>{let Rt=gt(Ft,Vt);return Rt>pt&&q(Ft,Vt)?Rt:0},pt,Mt),O.length===St&&K(Q,gt,pt,Mt)},K=(Q,gt,pt,Mt)=>{let St=null;for(let Ft=14;Ft<=l-12;Ft+=o)for(let Vt=14;Vt<=a-14;Vt+=o){if(Y.some(Se=>Math.hypot(Se[0]-Vt,Se[1]-Ft)<Se[2]))continue;let Rt=gt(Vt,Ft);if(!(Rt>pt))continue;let ce=Rt*(.3+.7*Re(8,40,Math.min(Vt,Ft,a-Vt,l-Ft)));St&&ce<=St.v||B(Vt,Ft)&&k(Vt,Ft,Mt||8,B)>(Mt?.75:.6)&&(St={v:ce,x:Vt,y:Ft})}St&&(O.push({k:Q,at:[St.x,St.y],v:St.v}),Y.push([St.x,St.y,24]))},tt=Q=>on.indexOf(Q),H=(Q,gt,pt)=>{let Mt=E(Q,gt);return Mt.p(pt)>.6&&Mt.st>.35?1:0},ut=(Q,gt,pt,Mt)=>{let St=tt(Q);return St<0?()=>0:(Ft,Vt)=>H(Ft,Vt,St)&&k(Ft,Vt,Mt||9,(Rt,ce)=>H(Rt,ce,St))>=(pt||.55)?(gt?(Es-I(Ft,Vt))/U:(I(Ft,Vt)-Ne)/U)+.2:0},Et=(Q,gt,pt)=>{for(let Mt of[1,0])for(let[St,Ft]of[[.9,16],[.95,9],[.75,9],[.55,9]]){let Vt=gt(St,Ft);if(X(Q,(Rt,ce)=>!Mt||Rt>34&&ce>30&&Rt<a-34&&ce<l-36?Vt(Rt,ce):0,.2,pt),O.some(Rt=>Rt.k===Q))return}},qt=(Q,gt)=>{let pt=I(Q,gt),Mt=0;for(let St=0;St<8;St++){let Ft=Q+Math.cos(St*Math.PI/4)*20,Vt=gt+Math.sin(St*Math.PI/4)*20;Ft>0&&Vt>0&&Ft<a&&Vt<l&&kt(Ft,Vt)>pt+2&&Mt++}return Mt/8};X("rock",(Q,gt)=>k(Q,gt,6,(pt,Mt)=>E(pt,Mt).gap>.5?1:0),.3),dn>=0&&X("ridge",(Q,gt)=>{let pt=k(Q,gt,6,(Mt,St)=>E(Mt,St).rb>.6?1:0);return pt>=.6?pt+(I(Q,gt)-Ne)/U*.2:0},.5),dn>=0&&!O.some(Q=>Q.k==="ridge")&&X("ridge",ut(1,0),.2),Et("hole",(Q,gt)=>ut(4,1,Q,gt),12),Et("raised",(Q,gt)=>ut(0,0,Q,gt)),Et("hollow",(Q,gt)=>{let pt=ut(2,1,Q,gt),Mt=ut(3,1,Q,gt);return(St,Ft)=>{let Vt=Math.max(pt(St,Ft),Mt(St,Ft));return Vt?Vt*(.4+.6*qt(St,Ft)):0}},16),X("canyon",(Q,gt)=>{let pt=I(Q,gt),Mt=0;for(let St=0;St<8;St++){let Ft=St*Math.PI/8,Vt=Math.cos(Ft),Rt=Math.sin(Ft),ce=Xe=>{let Dn=-1e9;for(let Un=8;Un<=24;Un+=4){let Ce=Q+Vt*Un*Xe,rn=gt+Rt*Un*Xe;if(Ce<0||rn<0||Ce>a||rn>l)break;Dn=Math.max(Dn,kt(Ce,rn))}return Dn-pt},Se=Math.min(ce(1),ce(-1));if(Se<5)continue;let he=0,pe=0;for(let Xe of[-28,-21,-14,-7,7,14,21,28]){let Dn=Q-Rt*Xe,Un=gt+Vt*Xe,Ce=Dn<0||Un<0||Dn>a||Un>l?12:kt(Dn,Un)-pt;he=Math.max(he,Ce),pe=Math.max(pe,-Ce)}Mt=Math.max(Mt,Se-he*1.2-Math.max(0,pe-16)*.8)}return Mt},7);{let Q=Mt=>(St,Ft)=>k(St,Ft,8,(Vt,Rt)=>{let ce=E(Vt,Rt),Se=A(Vt,Rt);return ce.st<Mt&&ce.gap<.1&&ce.rb<.1&&Se>(Mt>.22?.45:.55)?1:0}),gt=Y[0][2],pt=(Mt,St)=>{let Ft=(Vt,Rt)=>q(Vt,Rt)?Mt(Vt,Rt):0;O.some(Vt=>Vt.k==="scree")||K("scree",Ft,St)};pt(Q(.22),.5),Y[0][2]=25,pt(Q(.22),.35),pt(Q(.34),.5),pt(Q(.34),.3),Y[0][2]=gt,O.some(Mt=>Mt.k==="scree")||K("scree",Q(.22),.5)}return X("hinter",(Q,gt)=>{let pt=k(Q,gt,14,(Mt,St)=>E(Mt,St).st<.04&&st(Mt,St)>D&&A(Mt,St)<.5?1:0);return pt>=.7?pt+Math.min(1,st(Q,gt)/80)*.5:0},.6),O.forEach(Q=>{let gt=/hole|hollow|canyon/.test(Q.k),pt=(Mt,St,Ft)=>Math.max(St,Math.min(Ft,Mt));Q.el=Q.k==="canyon"?58:gt?46:36,Q.aim=[pt(Q.at[0],48,a-48),pt(Q.at[1],gt?40:44,l-(gt?44:50))]}),O}function Pm(o){return $.updateMatrixWorld(),o.map(c=>{let m=new G(It(c[0]),kt(c[0],c[1])+(c[2]||0),Yt(c[1])).project($);return[(m.x+1)/2,(1-m.y)/2]})}return{emo:Mm,cluster:Ue,loops:Zp,hoses:Jp,_pose:Am,_best:Rm,_marks:Cm,_see:Pm,_spots(){return{n:t.notes.map(o=>[o.x,o.y,o.e]),start:[t.START.x,t.START.y],goal:[t.GOAL.x,t.GOAL.y]}},hoseCount(){return rh},focusQ:Tm,tour:ph,touring(){return!!hn},paused(){return!!hn&&hn.paused!=null},hl(o){Nt||(fe.forEach((c,m)=>c.el.classList.toggle("on",m===o)),ot.length&&Gt(o))},setWay(o){o!==Ea&&(Ea=o,Qe&&es(),oh(),Sh())},walk(o){Ed(o)},walking(){return Qe?{k:Qe.k,i:Qe.i,n:Qe.st.length-1,names:Qe.names.map(o=>typeof o=="string"?o:o.k)}:null},walkStep(o){As(o)},walkEnd(){es()},hoverWay(o){ji(o)},_els(){return[d,x,b]},_busy(){return!!(Qe||hn||wr||ne||lr||Ns||Ds.length)},_view(){let o=b.querySelector("details"),c=de.getBoundingClientRect(),m=d.getBoundingClientRect();return{p:$.position.toArray(),t:yt.target.toArray(),moved:$n,leg:o?o.open:null,shut:Ln.classList.contains("shut"),tip:Nt?{i:fi.indexOf(Nt),info:Nt.info,x:c.left-m.left-12,y:c.bottom-m.top+10}:null,w:F.domElement.clientWidth,h:F.domElement.clientHeight}},_setView(o){let c=b.querySelector("details");if(c&&o.leg!=null&&(c.open=o.leg),o.shut!==Ln.classList.contains("shut")&&d.classList.contains("fs")&&Ti.onclick({stopPropagation(){}}),o.moved&&($.position.fromArray(o.p),yt.target.fromArray(o.t),$.lookAt(yt.target),yt.update(),$n=!0),o.tip){let m=d.getBoundingClientRect();Nt=o.tip.i>=0?fi[o.tip.i]:{info:o.tip.info},Nt&&Te(Nt,{clientX:m.left+o.tip.x,clientY:m.top+o.tip.y})}Oe=!0},_cover(o){Xo();let c=F.domElement,m=document.createElement("img");m.alt="",m.src=o,m.className="gcov",m.style.cssText="position:absolute;top:0;left:"+(c.style.marginLeft||0)+";width:"+c.clientWidth+"px;height:"+c.clientHeight+"px;pointer-events:none",d.insertBefore(m,y),Ri={el:m,t:0,n:0}},_covered(){return Ri?Ri.el.src:""},_shot(){let o=F.domElement,c=document.createElement("canvas");return c.width=o.width,c.height=o.height,c.getContext("2d").drawImage(o,0,0),c.style.cssText="position:absolute;top:0;left:"+(o.style.marginLeft||0)+";width:"+o.clientWidth+"px;height:"+o.clientHeight+"px;pointer-events:none;transition:opacity .5s",c},_fade(o){d.insertBefore(o,y),requestAnimationFrame(()=>requestAnimationFrame(()=>{o.style.opacity="0"})),setTimeout(()=>o.remove(),700)},_isFs(){return d.classList.contains("fs")},_fsClose(){d.classList.contains("fs")&&Kn.onclick()},_fsOpen(){d.classList.contains("fs")||Kn.click()},repaint:wm,snap(){return Pt(),F.domElement.toDataURL("image/jpeg",.85)},height(){return d.offsetHeight},dispose:Ld}}var nd=new Map;function qp(i){if(!i||i.elev!==void 0)return Promise.resolve();let t=[i.X0,i.Y0,i.k].map(e=>(+e).toFixed(7)).join("|");return nd.has(t)||nd.set(t,Jv(i)),id.has(t)||id.set(t,Zv(i)),Promise.all([nd.get(t).then(e=>{i.elev=e},()=>{i.elev=null}),id.get(t).then(e=>{i.ref=e},()=>{i.ref=null})])}var id=new Map;function Zv(i){let s=Math.round(1082.3529411764705),r=340/i.k,a=Math.max(1,Math.min(18,Math.round(Math.log2(1600*1.3/r)))),l,h,u,f,p=()=>{let x=2**a;l=Math.floor(i.X0*x/256),h=Math.floor((i.X0+r)*x/256),u=Math.floor(i.Y0*x/256),f=Math.floor((i.Y0+230/i.k)*x/256)};for(p();(h-l+1)*(f-u+1)>64&&a>1;)a--,p();let g=2**a,d=1600/(r*g),y=s/(230/i.k*g),T="https://server.arcgisonline.com/ArcGIS/rest/services/Reference/",_=x=>new Promise(b=>{let P=document.createElement("canvas");P.width=1600,P.height=s;let R=P.getContext("2d"),D=(h-l+1)*(f-u+1),N=0,v=!1,C=()=>{!v&&--D<=0&&(v=!0,b(N?P:null))};setTimeout(()=>{v||(v=!0,b(N?P:null))},12e3);for(let j=l;j<=h;j++)for(let W=u;W<=f;W++){let J=new Image;J.crossOrigin="anonymous",J.onload=()=>{try{R.drawImage(J,(j*256-i.X0*g)*d,(W*256-i.Y0*g)*y,256*d+1,256*y+1),N++}catch{}C()},J.onerror=C,J.src=T+x+"/MapServer/tile/"+a+"/"+W+"/"+j}});return Promise.all([_("World_Transportation"),_("World_Boundaries_and_Places")]).then(([x,b])=>{if(!x&&!b)return null;let P=document.createElement("canvas");P.width=1600,P.height=s;let R=P.getContext("2d");return[x,b].forEach(D=>{D&&R.drawImage(D,0,0)}),P})}function Jv(i){let n=340/i.k,s=Math.max(1,Math.min(15,Math.round(Math.log2(640/n)))),r,a,l,h,u=()=>{let _=2**s;r=Math.floor(i.X0*_/256),a=Math.floor((i.X0+n)*_/256),l=Math.floor(i.Y0*_/256),h=Math.floor((i.Y0+230/i.k)*_/256)};for(u();(a-r+1)*(h-l+1)>36&&s>1;)s--,u();let f=2**s,p=(a-r+1)*256,g=(h-l+1)*256,d=document.createElement("canvas");d.width=p,d.height=g;let y=d.getContext("2d",{willReadFrequently:!0}),T=(a-r+1)*(h-l+1);return new Promise(_=>{let x=T,b=0,P=!1,R=()=>{if(P)return;if(P=!0,b<T)return _(null);let D;try{D=y.getImageData(0,0,p,g).data}catch{return _(null)}let N=new Float32Array(p*g);for(let J=0,nt=0;J<N.length;J++,nt+=4)N[J]=D[nt]*256+D[nt+1]+D[nt+2]/256-32768;let v=(J,nt)=>{let st=Math.max(0,Math.min(p-1.001,(i.X0+J/i.k)*f-r*256)),V=Math.max(0,Math.min(g-1.001,(i.Y0+nt/i.k)*f-l*256)),ht=st|0,ft=V|0,lt=st-ht,Tt=V-ft,dt=(bt,wt)=>N[wt*p+bt];return dt(ht,ft)*(1-lt)*(1-Tt)+dt(ht+1,ft)*lt*(1-Tt)+dt(ht,ft+1)*(1-lt)*Tt+dt(ht+1,ft+1)*lt*Tt},C=1e9,j=-1e9;for(let J=0;J<=40;J++)for(let nt=0;nt<=60;nt++){let st=v(nt/60*340,J/40*230);C=Math.min(C,st),j=Math.max(j,st)}if(!isFinite(C)||j-C>9e3)return _(null);let W=(J,nt)=>v(J,nt)-C;W.lo=C,W.hi=j,_(W)};setTimeout(R,12e3);for(let D=r;D<=a;D++)for(let N=l;N<=h;N++){let v=new Image;v.crossOrigin="anonymous",v.onload=()=>{try{y.drawImage(v,(D-r)*256,(N-l)*256),b++}catch{}--x===0&&R()},v.onerror=()=>{--x===0&&R()},v.src="https://s3.amazonaws.com/elevation-tiles-prod/terrarium/"+s+"/"+D+"/"+N+".png"}})}var Xp=!1,sd=["setWay","focusQ","cluster","loops","hoses","emo","hl"];function Kv(i,t){if(!t||t.__ground)return Io(i,t);let e=!!t.place,n=e?document.createElement("div"):i;e&&i.appendChild(n);let s={},r={},a=null,l=!1,h="",u=()=>{let b=a._els();a.dispose(),b.forEach(P=>P.remove())},f=()=>sd.forEach(b=>{if(s[b]&&a[b])try{a[b](...s[b])}catch{}}),p=()=>{if(t.__after)try{t.__after(n)}catch{}},g=b=>{if(l||!a||!!b==!!t.dataView)return;Xp=!!b;let P=a._isFs();P&&a._fsClose(),T.gen++,T.look=!1,i._cov=null,a.dispose(),n.innerHTML="",t.dataView=!!b,Promise.resolve(b?qp(t.place):null).then(()=>{l||(a=Io(n,t),T.at=performance.now(),p(),f(),P&&a._fsOpen())})};e&&(t.__tog=g,t.dataView=Xp);let d=()=>{let b=performance.now(),P=Io(n,t),R=window.GSM_LIVE;return R&&(R.made=(R.made||[]).concat(Math.round(performance.now()-b))),P};function y(b,P,R){let D=n.clientWidth,N=P&&P.h?P.h:Math.round(Math.max(D<480&&!t.card?240:300,Math.min(t.card?520:620,D*(t.card?.62:.56)))),v=document.createElement("div");v.className="grel pnet",v.style.cssText="touch-action:auto;height:"+N+"px;box-sizing:border-box";let C=()=>{let st=document.createElement("img");return st.alt="",st.src=b,st.className="gcov",st.style.cssText="position:absolute;top:0;left:0;width:100%;height:"+N+"px;pointer-events:none;transition:opacity .5s",st},j=b?"":et.backOf(t);if(j){let st=document.createElement("img");st.alt="",st.src=j,st.className="gback",st.style.cssText="position:absolute;top:0;left:0;width:100%;height:100%;object-fit:contain;pointer-events:none;transition:opacity .5s",v.appendChild(st);let V=document.createElement("div");V.className="lkback",V.setAttribute("role","status"),V.textContent="Building the landscape\u2026",V.style.cssText="position:absolute;left:50%;bottom:40px;transform:translateX(-50%);white-space:nowrap;font:14px Questrial,Helvetica,Arial,sans-serif;color:#111;background:rgba(255,255,255,.92);padding:5px 14px;border-radius:14px",v.appendChild(V)}if(b)v.appendChild(C());else if(!j){let st=document.createElement("div");st.className="busy",st.setAttribute("role","status"),st.textContent="Building the landscape\u2026",v.appendChild(st)}let W=[v].concat(R||[]);W.forEach(st=>n.appendChild(st));let J=()=>{},nt={stub:1,_els:()=>W,_busy:()=>!1,_view:()=>P||null,_setView(st){P=st},_isFs:()=>!1,_fsClose:J,_covered:()=>b,_cover:J,_shot:()=>b?C():v.querySelector(".gback"),snap:()=>b,height:()=>v.offsetHeight,hoverWay:J,touring:()=>!1,walking:()=>!1,paused:()=>!1,dispose:J};return sd.forEach(st=>{nt[st]=J}),nt}let T={host:i,box:n,D:t,look:!1,gen:0,at:performance.now(),get cur(){return a},get dead(){return l},take(b){let P=a._view(),R=a._isFs(),D=a._shot();R&&a._fsClose(),u(),a=b,b._adopt(n),T.look=!0,b._show(),p(),f(),R&&b._fsOpen(),P&&b._setView(P),b._now(),D&&b._fade(D)},rest(){if(a._isFs()||a._busy())return T.give();let b=a._view(),P=a._els()[0].querySelector("canvas"),R="";try{R=a.snap(),h=R}catch{}b.tip=null,b.w=b.w||parseFloat(P.style.width)||0,b.h=b.h||parseFloat(P.style.height)||0;let D=a._els().slice(1).map(N=>N.cloneNode(!0));u(),T.gen++,T.look=!1,T.at=performance.now(),a=y(R,b,D)},real(){if(!a.stub)return;let b=a._view(),P=a._covered();if(u(),T.gen++,a=d(),T.at=performance.now(),p(),f(),b){a._setView(b);let R=a._view();P&&Math.abs(R.w-b.w)<3&&Math.abs(R.h-b.h)<3&&a._cover(P)}},give(b){let P=a._view(),R=a._isFs(),D="";if(!b)try{D=a.snap(),h=D}catch{}R&&a._fsClose(),u(),T.gen++,a=Io(n,t),T.look=!1,T.at=performance.now(),p(),f(),R&&a._fsOpen(),a._setView(P),D&&a._cover(D)}},_=ys(t)+"|"+(t.routes||[]).map(b=>b.key+b.pts.length).join(),x=e?null:et.ready(i,t);if(x){a=x.n;let b=a._shot(),P=a._els()[0].querySelector("canvas");a._adopt(n),a._show(),a._now(),Math.abs(P.clientWidth-parseFloat(b.style.width))<3&&Math.abs(P.clientHeight-parseFloat(b.style.height))<3&&a._fade(b,600),T.look=!0}else if(et.quick(t)){let b=i._cov;i._cov=null,a=b&&b.sig===_&&b.v?y(b.url,b.v):y("")}else a=d();{let b=i._cov;if(i._cov=null,!x&&!a.stub&&b&&b.sig===_&&!et.held){a._setView(b.v);let P=a._view();Math.abs(P.w-b.v.w)<3&&Math.abs(P.h-b.v.h)<3&&a._cover(b.url)}}return et.add(T),x&&et.tell(T,x.log),new Proxy(r,{get(b,P){if(P in b)return b[P];if(P==="dispose")return()=>{if(!l){if(l=!0,T.gen++,a){let D=h&&!et.held?a._view():null;D&&(D.tip=null,i._cov={url:h,v:D,sig:_}),a.dispose()}et.kick()}};if(P==="snap")return()=>{let D=a._covered(),N=D||a.snap();return h=D||T.look?N:"",N};if(sd.includes(P))return(...D)=>(s[P]=D,a[P](...D));if(a.stub&&!(P in a)){if(typeof P!="string"||P==="_info"||P==="then")return;T.real()}let R=a[P];return typeof R=="function"?R.bind(a):R},set(b,P,R){return b[P]=R,!0},has(b,P){return P in b||P in a}})}var et={all:[],held:!1,busy:null,t:0,seen:null,since:0,scr:0,js:null,want:null,E:null,on:0,cfg(){let i=window.GSM_LIVE;return i&&i.S&&!i.off?i:null},hear(){et.on||(et.on=1,["keydown","input","pointerdown","pointermove","scroll","wheel","touchmove"].forEach(i=>window.addEventListener(i,()=>{et.inp=performance.now()},{passive:!0,capture:!0})),["scroll","wheel","touchmove"].forEach(i=>window.addEventListener(i,()=>{et.scr=performance.now()},{passive:!0,capture:!0})))},add(i){et.all.push(i),et.hear(),et.kick()},kick(){!et.t&&(et.all.length||et.want||et.E||et.V||et.W||et.N)&&(et.t=setTimeout(()=>{et.t=0;try{et.step()}catch(i){et.fail(i)}et.kick()},250))},fail(i){let t=window.GSM_LIVE;t&&(t.why=String(i&&i.message||i),t.off=1),window.console&&console.warn("the new look is off, today's maps stay:",i&&i.message||i),et.drop(),et.want=null,et.note(null),et.all.forEach(e=>{if(!e.dead)try{e.look?e.give(!0):e.real()}catch{}});try{window.gsmLive&&window.gsmLive.clear()}catch{}},see(i){let t=i.cur&&i.cur._els()[0];if(!t||!t.isConnected)return null;let e=t.getBoundingClientRect(),n=window.innerHeight;return e.width<60||e.height<60?null:{part:Math.max(0,Math.min(e.bottom,n)-Math.max(e.top,0))/Math.min(e.height,n),far:Math.abs((e.top+e.bottom)/2-n/2)}},early(i,t){t.place||et.E&&et.E.host===i||(et.want={host:i,D:t},et.hear(),et.kick())},quick(i){let t=et.cfg();return!!(t&&!et.held&&(t.log&&t.log.length||t.did||t.S.touch&&window.gsmLive&&window.gsmLive.warmed(i))&&!(i.place&&!i.dataView)&&window.gsmLive&&window.gsmLive.known(i))},same(i){try{return ys(i)+"|"+JSON.stringify(i,(t,e)=>t==="hn"||t.startsWith("__")||typeof e=="function"?void 0:e)}catch{return""}},soon(i){let t=performance.now();return new Promise(e=>{let n=()=>{let s=et.E&&et.E.host===i?et.E:null,r=et.want&&et.want.host===i,a=window.gsmLive,l=s&&a?a.LV.at:"",h=performance.now()-t;if(!et.cfg()||et.held||!(s||r)||s&&(s.n||s.quit)||h>(et.cfg().S.hold||12e3)||!et.cfg().S.touch&&(!l||l==="photos"||l==="land"&&!a.LV.FROM?h>1e3:l==="land"&&a.LV.FROM==="fresh"))return e();s&&(s.asked=!0),setTimeout(n,60)};n()})},V:null,W:null,vt:0,N:null,inp:0,warm(i,t){if(i.place)return;et.N=null,i.__host=t||null,et.V=i,et.vt=performance.now(),et.hear();let e=et.cfg();!et.warmed&&!et.busy&&e&&!document.hidden&&!et.all.length&&!et.want&&(et.warmed=1,et.heat(e)),et.kick()},heat(i){let t=et.V,e=t.__host;delete t.__host;let n=et.W={D:t,quit:""},s=document.createElement("div");et.V=null,s.setAttribute("aria-hidden","true"),s.style.cssText="position:fixed;left:0;top:0;width:360px;height:0;z-index:-1;visibility:hidden;pointer-events:none",document.body.appendChild(s),et.busy=n;let r={start:performance.now(),wait:0},a=()=>{if(et.W!==n||et.held||!et.cfg()||n.quit==="now")throw new Error("stopped")};(async()=>{await et.lib(i),a(),!window.gsmLive.warmed(t)&&(await window.gsmLive.warm(s,Object.assign({},t),i,{stop:a,log:r,lost:et.lost,moving:()=>et.scr>performance.now()-250,soft:()=>n.quit!=="soon"}),i.warm={began:Math.round(r.start),ms:Math.round(performance.now()-r.start),land:window.gsmLive.LV.FROM,steps:r.steps})})().catch(l=>{String(l&&l.message||l)!=="stopped"&&(i.warm={why:String(l&&l.message||l)})}).then(()=>{s.remove(),et.W===n&&(et.W=null),et.busy=null,e&&!n.quit&&!et.V&&window.gsmLive&&window.gsmLive.warmed(t)&&(et.N={host:e,D:t}),et.kick()})},drop(){let i=et.E;if(et.E=null,!!i){if(i.n)try{i.n.dispose()}catch{}i.hold.remove()}},ready(i,t){let e=et.E;return!e||e.host!==i||!e.n||et.held||!et.cfg()?null:!e.sig||e.sig!==et.same(t)?(et.drop(),null):(et.E=null,setTimeout(()=>e.hold.remove(),0),e)},NOTE:null,note(i){let t=et.NOTE;if(t&&t.m===i&&t.el.isConnected)return;t&&(t.el.remove(),et.NOTE=null);let e=i&&i.cur&&!i.look&&i.cur._els()[0];if(!e||i.cur.stub&&!i.cur._covered())return;let n=document.createElement("div");n.className="lknote",n.setAttribute("role","status"),n.textContent="Drawing the finer landscape\u2026",n.style.cssText="position:absolute;left:50%;bottom:40px;transform:translateX(-50%);z-index:3;pointer-events:none;white-space:nowrap;font:14px Questrial,Helvetica,Arial,sans-serif;color:#111;background:rgba(255,255,255,.92);padding:5px 14px;border-radius:14px",e.appendChild(n),et.NOTE={m:i,el:n}},step(){et.all=et.all.filter(d=>!d.dead&&(d.host.isConnected||performance.now()-d.at<3e3));let i=et.cfg(),t=performance.now();if(!i||et.held)return et.note(null);if(document.hidden)return;let e=null;et.all.forEach(d=>{if(d.look||d.D.place&&!d.D.dataView||!d.cur)return;let y=et.see(d);y&&y.part>.05&&d.from==null&&(d.from=t),y&&y.part>(d.cur.stub?.02:.3)&&(!e||y.far<e.far)&&(e={m:d,far:y.far,part:y.part})}),(!e||e.m!==et.seen)&&(et.seen=e&&e.m,et.since=t);let n=et.E;if(n&&!n.host.isConnected&&(et.drop(),n=null),n){let d=et.all.find(y=>y.host===n.host&&!y.look&&y.cur);if(n.m=d||null,d&&!n.fit&&(n.sig&&n.sig===et.same(d.D)?n.fit=d:(et.drop(),n=null)),n&&n.n&&d){et.note(e&&e.m===d?d:null),t-et.scr>250&&!d.cur._busy()&&(et.E=null,et.put(d,n.n,n.log),n.hold.remove());return}}let s=et.want,r=s&&s.host.isConnected&&s.host.clientWidth>60,a=n&&r&&s.host!==n.host&&!n.host.clientWidth;if(a&&n.n&&(et.drop(),n=null),n&&!n.n){let d=e&&e.m!==n.m&&t-et.since>=600?e.m.D:a?s.D:null;n.quit=d?ys(d)===ys(n.D)?"soon":"now":""}if(et.W){let d=et.W,y=e?e.m.D:r?s.D:et.V;d.quit=y?ys(y)!==ys(d.D)?"now":y===et.V?"":"soon":""}let l=et.all.filter(d=>d.look).map(d=>({m:d,s:et.see(d)||{part:0,far:1e9}})).sort((d,y)=>y.s.far-d.s.far);if(et.busy)return et.note(e&&(et.busy===e.m||n&&!n.n&&(n.m===e.m||n.quit==="soon")||et.W&&et.W.quit==="soon")?e.m:null);let h=d=>et.quick(d.D)?(d.rest(),!0):(d.give(),!1);if(!e){if(et.note(null),s&&et.all.some(d=>d.host===s.host&&d.look))et.want=null;else if(r&&!n){if(l.length>=i.S.max&&!(l[0].s.far===1e9&&h(l[0].m)))return;et.want=null,et.ahead(s,i)}else if(et.V&&!n&&!l.length&&t-et.vt>(et.warmed?5e3:0))et.warmed=1,et.heat(i);else if(et.N&&!n&&!l.length&&t-et.inp>1200){let d=et.N;et.N=null,d.host.isConnected&&!d.host.clientWidth&&et.ahead(d,i)}return}let u=l.length+(n?1:0)>=i.S.max,f=l[0],p=e.m.cur.stub,g=f&&(f.s.part<=.25||p&&f.s.part<e.part)&&!f.m.cur._busy();if(u&&!g&&!n)return et.note(null);if(et.note(e.m),!(p?t-et.since<200:t-et.since<600||t-e.m.at<900||t-et.scr<400||e.m.cur._busy())){if(u)if(g){if(!h(f.m))return}else et.drop();et.busy=e.m,et.make(e.m,i).catch(d=>et.oops(d)).then(()=>{et.busy=null})}},oops(i){String(i&&i.message||i)!=="stopped"&&et.fail(i)},lib(i){return window.gsmLive?Promise.resolve():et.js=et.js||new Promise((t,e)=>{let n=document.createElement("script");n.src=i.src,n.onload=()=>window.gsmLive?t():e(new Error("gsm-live.js did not run")),n.onerror=()=>e(new Error("gsm-live.js did not load")),document.head.appendChild(n)})},lost(){et.fail(new Error("the graphics chip stopped"))},BK:null,backOf(i){return et.BK&&!i.place&&et.BK.key===ys(i)?et.BK.url:""},keep(i,t){if(!(t.card||t.place))try{et.BK={key:ys(t),url:i.snap()}}catch{}},wide(i){if(i.clientWidth)return i.clientWidth;let t=[],e=0;for(let n=i;n&&n!==document.body;n=n.parentElement)getComputedStyle(n).display==="none"&&(t.push([n,n.getAttribute("style")]),n.style.setProperty("display","block","important"));return e=i.clientWidth,t.forEach(([n,s])=>s==null?n.removeAttribute("style"):n.setAttribute("style",s)),e||Math.max(280,Math.min(1110,(document.getElementById("gsm")||document.body).clientWidth-8))},put(i,t,e){i.take(t),et.tell(i,e)},tell(i,t){let e=window.GSM_LIVE;if(e&&(t.old=i.from==null?0:performance.now()-i.from,i.from=null,(e.log=e.log||[]).push(t),e.told))try{e.told(t)}catch{}},async make(i,t){let e=i.gen,n=()=>{if(i.dead||i.gen!==e||et.held||(window.GSM_LIVE||{}).off)throw new Error("stopped")},s=()=>et.scr>performance.now()-250,r=()=>!!(i.cur&&i.cur._busy()),a=u=>new Promise(f=>setTimeout(f,u)),l={start:performance.now(),wait:0};await et.lib(t),n();let h=null;try{for(h=await window.gsmLive.open(i.box,Object.assign({},i.D),t,{stop:n,rest:r,moving:s,soft:()=>!!i.cur.stub&&s(),log:l,lost:et.lost}),l.end=performance.now();i.cur._busy();)n(),await a(200);n()}catch(u){if(h){let f=h._els();h.dispose(),f.forEach(p=>p.remove())}throw u}l.ready=l.end-l.start-l.wait,et.put(i,h,l)},ahead(i,t){let e=document.createElement("div");e.setAttribute("aria-hidden","true"),e.style.cssText="position:fixed;left:0;top:0;height:0;z-index:-1;visibility:hidden;pointer-events:none;width:"+et.wide(i.host)+"px",document.body.appendChild(e);let n={start:performance.now(),wait:0,early:1},s=et.E={host:i.host,D:i.D,sig:et.same(i.D),n:null,m:null,fit:null,quit:"",hold:e,log:n,asked:!1};et.busy=s;let r=()=>{if(et.E!==s||et.held||!et.cfg()||s.quit==="now"||s.quit&&!/^(photos|land|paint|bounce)$/.test(window.gsmLive.LV.at))throw new Error("stopped")},a=()=>!s.host.clientWidth,l=()=>a()?et.inp>performance.now()-1200:et.scr>performance.now()-250,h=()=>{let u=s.m&&s.m.cur&&et.see(s.m);return!!(u&&u.part>.05)};(async()=>{await et.lib(t),r();let u=await window.gsmLive.open(e,Object.assign({},i.D),t,{stop:r,log:n,lost:et.lost,moving:l,patient:a,soft:()=>l()||!(s.asked||h()),rest:()=>!!(s.m&&s.m.cur&&s.m.cur._busy())});if(et.E!==s)throw u.dispose(),new Error("stopped");n.end=performance.now(),n.ready=n.end-n.start-n.wait,et.keep(u,i.D),s.n=u,t.did=1})().catch(u=>{e.remove(),et.E===s&&(et.E=null),et.oops(u)}).then(()=>{et.busy=null})}};function $v(i){if(et.held=!!i,!i)return et.kick();et.note(null),et.drop(),et.all.forEach(t=>{t.host._cov=null,t.dead||(t.look?t.give(!0):t.real())});try{window.gsmLive&&window.gsmLive.clear()}catch{}}window.gsmRelief={mount:Kv,prep:qp,hold:$v,early:et.early,warm:et.warm,soon:et.soon,version:"r8"};})();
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
