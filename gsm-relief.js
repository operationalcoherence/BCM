(()=>{var oc="187",$s={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ks={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},vf=0,cu=1,Mf=2;var mr=1,lc=2,ha=3,js=0,Rn=1,Yn=2,gr=0,ua=1,hu=2,uu=3,du=4,bf=5;var xr=100,Sf=101,Ef=102,wf=103,Tf=104,Af=200,Rf=201,Cf=202,Pf=203,fu=204,pu=205,If=206,Lf=207,Nf=208,Df=209,Uf=210,Of=211,Ff=212,Bf=213,kf=214,Sl=0,El=1,wl=2,$r=3,Tl=4,Al=5,Rl=6,Cl=7,mu=0,zf=1,Hf=2,Zi=0,gu=1,xu=2,_u=3,_o=4,yu=5,vu=6,Mu=7;var bu=300,_r=301,da=302,cc=303,hc=304,Pl=1e3,Xi=1001,Il=1002,xn=1003,Gf=1004;var yo=1005;var Xn=1006,uc=1007;var gs=1008;var jn=1009,Su=1010,Eu=1011,fa=1012,dc=1013,Ui=1014,Si=1015,Oi=1016,fc=1017,pc=1018,yr=1020,wu=35902,Tu=35899,Au=1021,Ru=1022,Fi=1023,cs=1026,xs=1027,mc=1028,gc=1029,Qs=1030,xc=1031;var _c=1033,vo=33776,Mo=33777,bo=33778,So=33779,yc=35840,vc=35841,Mc=35842,bc=35843,Sc=36196,Ec=37492,wc=37496,Tc=37488,Ac=37489,Eo=37490,Rc=37491,Cc=37808,Pc=37809,Ic=37810,Lc=37811,Nc=37812,Dc=37813,Uc=37814,Oc=37815,Fc=37816,Bc=37817,kc=37818,zc=37819,Hc=37820,Gc=37821,Vc=36492,Wc=36494,Xc=36495,qc=36283,Yc=36284,wo=36285,Zc=36286;var $a=2300,Ll=2301,Ml=2302,eu=2303,nu=2400,iu=2401,su=2402;var Vf=3200;var Jc=0,Wf=1,_s="",ln="srgb",Ka="srgb-linear",ja="linear",Ge="srgb";var bl=7680;var Xf=519,qf=512,Yf=513,Zf=514,Cu=515,Jf=516,$f=517,Pu=518,Iu=519,Kf=35044;var Lu="300 es",yi=2e3,Kr=2001;function Gm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Vm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Qa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jf(){let i=Qa("canvas");return i.style.display="block",i}var zd={},jr=null;function Nu(...i){let t="THREE."+i.shift();jr?jr("log",t,...i):console.log(t,...i)}function Qf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function pe(...i){i=Qf(i);let t="THREE."+i.shift();if(jr)jr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ve(...i){i=Qf(i);let t="THREE."+i.shift();if(jr)jr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Xa(...i){let t=i.join(" ");t in zd||(zd[t]=!0,pe(...i))}function tp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ep={[Sl]:Sl,[wl]:Rl,[Tl]:Tl,[$r]:Al,[El]:El,[Rl]:wl,[Cl]:Cl,[Al]:$r},Ni=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hd=1234567,qa=Math.PI/180,Qr=180/Math.PI;function pa(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]+"-"+Bn[t&255]+Bn[t>>8&255]+"-"+Bn[t>>16&15|64]+Bn[t>>24&255]+"-"+Bn[e&63|128]+Bn[e>>8&255]+"-"+Bn[e>>16&255]+Bn[e>>24&255]+Bn[n&255]+Bn[n>>8&255]+Bn[n>>16&255]+Bn[n>>24&255]).toLowerCase()}function Pe(i,t,e){return Math.max(t,Math.min(e,i))}function Du(i,t){return(i%t+t)%t}function Wm(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Xm(i,t,e){return i!==t?(e-i)/(t-i):0}function Ya(i,t,e){return(1-e)*i+e*t}function qm(i,t,e,n){return Ya(i,t,1-Math.exp(-e*n))}function Ym(i,t=1){return t-Math.abs(Du(i,t*2)-t)}function Zm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Jm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function $m(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Km(i,t){return i+Math.random()*(t-i)}function jm(i){return i*(.5-Math.random())}function Qm(i){i!==void 0&&(Hd=i);let t=Hd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function tg(i){return i*qa}function eg(i){return i*Qr}function ng(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ig(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Uu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function sg(i,t,e,n,s){let r=Math.cos,a=Math.sin,l=r(e/2),h=a(e/2),u=r((t+n)/2),f=a((t+n)/2),p=r((t-n)/2),g=a((t-n)/2),d=r((n-t)/2),y=a((n-t)/2);switch(s){case"XYX":i.set(l*f,h*p,h*g,l*u);break;case"YZY":i.set(h*g,l*f,h*p,l*u);break;case"ZXZ":i.set(h*p,h*g,l*f,l*u);break;case"XZX":i.set(l*f,h*y,h*d,l*u);break;case"YXY":i.set(h*d,l*f,h*y,l*u);break;case"ZYZ":i.set(h*y,h*d,l*f,l*u);break;default:pe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ou(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function np(i,t){if(t.constructor===Float32Array)return i;let e=Ou(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ip(i,t){if(t.constructor===Float32Array)return i;let e=Ou(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Fu={DEG2RAD:qa,RAD2DEG:Qr,generateUUID:pa,clamp:Pe,euclideanModulo:Du,mapLinear:Wm,inverseLerp:Xm,lerp:Ya,damp:qm,pingpong:Ym,smoothstep:Zm,smootherstep:Jm,randInt:$m,randFloat:Km,randFloatSpread:jm,seededRandom:Qm,degToRad:tg,radToDeg:eg,isPowerOfTwo:ng,ceilPowerOfTwo:ig,floorPowerOfTwo:Uu,setQuaternionFromProperEuler:sg,normalize:ip,denormalize:np},Qt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},oi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let h=n[s+0],u=n[s+1],f=n[s+2],p=n[s+3],g=r[a+0],d=r[a+1],y=r[a+2],E=r[a+3];if(p!==E||h!==g||u!==d||f!==y){let x=h*g+u*d+f*y+p*E;x<0&&(g=-g,d=-d,y=-y,E=-E,x=-x);let _=1-l;if(x<.9995){let A=Math.acos(x),U=Math.sin(A);_=Math.sin(_*A)/U,l=Math.sin(l*A)/U,h=h*_+g*l,u=u*_+d*l,f=f*_+y*l,p=p*_+E*l}else{h=h*_+g*l,u=u*_+d*l,f=f*_+y*l,p=p*_+E*l;let A=1/Math.sqrt(h*h+u*u+f*f+p*p);h*=A,u*=A,f*=A,p*=A}}t[e]=h,t[e+1]=u,t[e+2]=f,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],h=n[s+1],u=n[s+2],f=n[s+3],p=r[a],g=r[a+1],d=r[a+2],y=r[a+3];return t[e]=l*y+f*p+h*d-u*g,t[e+1]=h*y+f*g+u*p-l*d,t[e+2]=u*y+f*d+l*g-h*p,t[e+3]=f*y-l*p-h*g-u*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,h=Math.sin,u=l(n/2),f=l(s/2),p=l(r/2),g=h(n/2),d=h(s/2),y=h(r/2);switch(a){case"XYZ":this._x=g*f*p+u*d*y,this._y=u*d*p-g*f*y,this._z=u*f*y+g*d*p,this._w=u*f*p-g*d*y;break;case"YXZ":this._x=g*f*p+u*d*y,this._y=u*d*p-g*f*y,this._z=u*f*y-g*d*p,this._w=u*f*p+g*d*y;break;case"ZXY":this._x=g*f*p-u*d*y,this._y=u*d*p+g*f*y,this._z=u*f*y+g*d*p,this._w=u*f*p-g*d*y;break;case"ZYX":this._x=g*f*p-u*d*y,this._y=u*d*p+g*f*y,this._z=u*f*y-g*d*p,this._w=u*f*p+g*d*y;break;case"YZX":this._x=g*f*p+u*d*y,this._y=u*d*p+g*f*y,this._z=u*f*y-g*d*p,this._w=u*f*p-g*d*y;break;case"XZY":this._x=g*f*p-u*d*y,this._y=u*d*p-g*f*y,this._z=u*f*y+g*d*p,this._w=u*f*p+g*d*y;break;default:pe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],h=e[9],u=e[2],f=e[6],p=e[10],g=n+l+p;if(g>0){let d=.5/Math.sqrt(g+1);this._w=.25/d,this._x=(f-h)*d,this._y=(r-u)*d,this._z=(a-s)*d}else if(n>l&&n>p){let d=2*Math.sqrt(1+n-l-p);this._w=(f-h)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+u)/d}else if(l>p){let d=2*Math.sqrt(1+l-n-p);this._w=(r-u)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(h+f)/d}else{let d=2*Math.sqrt(1+p-n-l);this._w=(a-s)/d,this._x=(r+u)/d,this._y=(h+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,h=e._y,u=e._z,f=e._w;return this._x=n*f+a*l+s*u-r*h,this._y=s*f+a*h+r*l-n*u,this._z=r*f+a*u+n*h-s*l,this._w=a*f-n*l-s*h-r*u,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let h=1-e;if(l<.9995){let u=Math.acos(l),f=Math.sin(u);h=Math.sin(h*u)/f,e=Math.sin(e*u)/f,this._x=this._x*h+n*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+a*e,this._onChangeCallback()}else this._x=this._x*h+n*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,h=t.w,u=2*(a*s-l*n),f=2*(l*e-r*s),p=2*(r*n-a*e);return this.x=e+h*u+a*p-l*f,this.y=n+h*f+l*u-r*p,this.z=s+h*p+r*f-a*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this.z=Pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this.z=Pe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,h=e.z;return this.x=s*h-r*l,this.y=r*a-n*h,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ih.copy(this).projectOnVector(t),this.sub(Ih)}reflect(t){return this.sub(Ih.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ih=new G,Gd=new oi,Ee=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,l,h,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,h,u)}set(t,e,n,s,r,a,l,h,u){let f=this.elements;return f[0]=t,f[1]=s,f[2]=l,f[3]=e,f[4]=r,f[5]=h,f[6]=n,f[7]=a,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],h=n[6],u=n[1],f=n[4],p=n[7],g=n[2],d=n[5],y=n[8],E=s[0],x=s[3],_=s[6],A=s[1],U=s[4],C=s[7],k=s[2],D=s[5],v=s[8];return r[0]=a*E+l*A+h*k,r[3]=a*x+l*U+h*D,r[6]=a*_+l*C+h*v,r[1]=u*E+f*A+p*k,r[4]=u*x+f*U+p*D,r[7]=u*_+f*C+p*v,r[2]=g*E+d*A+y*k,r[5]=g*x+d*U+y*D,r[8]=g*_+d*C+y*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],h=t[6],u=t[7],f=t[8];return e*a*f-e*l*u-n*r*f+n*l*h+s*r*u-s*a*h}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],h=t[6],u=t[7],f=t[8],p=f*a-l*u,g=l*h-f*r,d=u*r-a*h,y=e*p+n*g+s*d;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/y;return t[0]=p*E,t[1]=(s*u-f*n)*E,t[2]=(l*n-s*a)*E,t[3]=g*E,t[4]=(f*e-s*h)*E,t[5]=(s*r-l*e)*E,t[6]=d*E,t[7]=(n*h-u*e)*E,t[8]=(a*e-n*r)*E,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let h=Math.cos(r),u=Math.sin(r);return this.set(n*h,n*u,-n*(h*a+u*l)+a+t,-s*u,s*h,-s*(-u*a+h*l)+l+e,0,0,1),this}scale(t,e){return Xa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Lh.makeScale(t,e)),this}rotate(t){return Xa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Lh.makeRotation(-t)),this}translate(t,e){return Xa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Lh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Lh=new Ee,Vd=new Ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wd=new Ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rg(){let i={enabled:!0,workingColorSpace:Ka,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ge&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ge&&(s.r=Jr(s.r),s.g=Jr(s.g),s.b=Jr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_s?ja:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ka]:{primaries:t,whitePoint:n,transfer:ja,toXYZ:Vd,fromXYZ:Wd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:n,transfer:Ge,toXYZ:Vd,fromXYZ:Wd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}var De=rg();function ls(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Jr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ur,Nl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ur===void 0&&(Ur=Qa("canvas")),Ur.width=t.width,Ur.height=t.height;let s=Ur.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ur}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ls(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ls(e[n]/255)*255):e[n]=ls(e[n]);return{data:e,width:t.width,height:t.height}}else return pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ag=0,ta=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=pa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Nh(s[a].image)):r.push(Nh(s[a]))}else r=Nh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Nh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Nl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(pe("Texture: Unable to serialize Texture."),{})}var og=0,Dh=new G,qn=class i extends Ni{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Xi,s=Xi,r=Xn,a=gs,l=Fi,h=jn,u=i.DEFAULT_ANISOTROPY,f=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=pa(),this.name="",this.source=new ta(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=h,this.offset=new Qt(0,0),this.repeat=new Qt(1,1),this.center=new Qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dh).x}get height(){return this.source.getSize(Dh).y}get depth(){return this.source.getSize(Dh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){pe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){pe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pl:t.x=t.x-Math.floor(t.x);break;case Xi:t.x=t.x<0?0:1;break;case Il:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pl:t.y=t.y-Math.floor(t.y);break;case Xi:t.y=t.y<0?0:1;break;case Il:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=bu;qn.DEFAULT_ANISOTROPY=1;var an=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,h=t.elements,u=h[0],f=h[4],p=h[8],g=h[1],d=h[5],y=h[9],E=h[2],x=h[6],_=h[10];if(Math.abs(f-g)<.01&&Math.abs(p-E)<.01&&Math.abs(y-x)<.01){if(Math.abs(f+g)<.1&&Math.abs(p+E)<.1&&Math.abs(y+x)<.1&&Math.abs(u+d+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let U=(u+1)/2,C=(d+1)/2,k=(_+1)/2,D=(f+g)/4,v=(p+E)/4,R=(y+x)/4;return U>C&&U>k?U<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(U),s=D/n,r=v/n):C>k?C<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),n=D/s,r=R/s):k<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(k),n=v/r,s=R/r),this.set(n,s,r,e),this}let A=Math.sqrt((x-y)*(x-y)+(p-E)*(p-E)+(g-f)*(g-f));return Math.abs(A)<.001&&(A=1),this.x=(x-y)/A,this.y=(p-E)/A,this.z=(g-f)/A,this.w=Math.acos((u+d+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this.z=Pe(this.z,t.z,e.z),this.w=Pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this.z=Pe(this.z,t,e),this.w=Pe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Dl=class extends Ni{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new an(0,0,t,e),this.scissorTest=!1,this.viewport=new an(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new qn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ta(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},li=class extends Dl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},to=class extends qn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ul=class extends qn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Be=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,l,h,u,f,p,g,d,y,E,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,h,u,f,p,g,d,y,E,x)}set(t,e,n,s,r,a,l,h,u,f,p,g,d,y,E,x){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=l,_[13]=h,_[2]=u,_[6]=f,_[10]=p,_[14]=g,_[3]=d,_[7]=y,_[11]=E,_[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Or.setFromMatrixColumn(t,0).length(),r=1/Or.setFromMatrixColumn(t,1).length(),a=1/Or.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),h=Math.cos(s),u=Math.sin(s),f=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let g=a*f,d=a*p,y=l*f,E=l*p;e[0]=h*f,e[4]=-h*p,e[8]=u,e[1]=d+y*u,e[5]=g-E*u,e[9]=-l*h,e[2]=E-g*u,e[6]=y+d*u,e[10]=a*h}else if(t.order==="YXZ"){let g=h*f,d=h*p,y=u*f,E=u*p;e[0]=g+E*l,e[4]=y*l-d,e[8]=a*u,e[1]=a*p,e[5]=a*f,e[9]=-l,e[2]=d*l-y,e[6]=E+g*l,e[10]=a*h}else if(t.order==="ZXY"){let g=h*f,d=h*p,y=u*f,E=u*p;e[0]=g-E*l,e[4]=-a*p,e[8]=y+d*l,e[1]=d+y*l,e[5]=a*f,e[9]=E-g*l,e[2]=-a*u,e[6]=l,e[10]=a*h}else if(t.order==="ZYX"){let g=a*f,d=a*p,y=l*f,E=l*p;e[0]=h*f,e[4]=y*u-d,e[8]=g*u+E,e[1]=h*p,e[5]=E*u+g,e[9]=d*u-y,e[2]=-u,e[6]=l*h,e[10]=a*h}else if(t.order==="YZX"){let g=a*h,d=a*u,y=l*h,E=l*u;e[0]=h*f,e[4]=E-g*p,e[8]=y*p+d,e[1]=p,e[5]=a*f,e[9]=-l*f,e[2]=-u*f,e[6]=d*p+y,e[10]=g-E*p}else if(t.order==="XZY"){let g=a*h,d=a*u,y=l*h,E=l*u;e[0]=h*f,e[4]=-p,e[8]=u*f,e[1]=g*p+E,e[5]=a*f,e[9]=d*p-y,e[2]=y*p-d,e[6]=l*f,e[10]=E*p+g}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lg,t,cg)}lookAt(t,e,n){let s=this.elements;return ii.subVectors(t,e),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),Bs.crossVectors(n,ii),Bs.lengthSq()===0&&(Math.abs(n.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),Bs.crossVectors(n,ii)),Bs.normalize(),jo.crossVectors(ii,Bs),s[0]=Bs.x,s[4]=jo.x,s[8]=ii.x,s[1]=Bs.y,s[5]=jo.y,s[9]=ii.y,s[2]=Bs.z,s[6]=jo.z,s[10]=ii.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],h=n[8],u=n[12],f=n[1],p=n[5],g=n[9],d=n[13],y=n[2],E=n[6],x=n[10],_=n[14],A=n[3],U=n[7],C=n[11],k=n[15],D=s[0],v=s[4],R=s[8],tt=s[12],X=s[1],J=s[5],et=s[9],lt=s[13],q=s[2],ct=s[6],dt=s[10],at=s[14],wt=s[3],ut=s[7],Mt=s[11],Et=s[15];return r[0]=a*D+l*X+h*q+u*wt,r[4]=a*v+l*J+h*ct+u*ut,r[8]=a*R+l*et+h*dt+u*Mt,r[12]=a*tt+l*lt+h*at+u*Et,r[1]=f*D+p*X+g*q+d*wt,r[5]=f*v+p*J+g*ct+d*ut,r[9]=f*R+p*et+g*dt+d*Mt,r[13]=f*tt+p*lt+g*at+d*Et,r[2]=y*D+E*X+x*q+_*wt,r[6]=y*v+E*J+x*ct+_*ut,r[10]=y*R+E*et+x*dt+_*Mt,r[14]=y*tt+E*lt+x*at+_*Et,r[3]=A*D+U*X+C*q+k*wt,r[7]=A*v+U*J+C*ct+k*ut,r[11]=A*R+U*et+C*dt+k*Mt,r[15]=A*tt+U*lt+C*at+k*Et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],h=t[9],u=t[13],f=t[2],p=t[6],g=t[10],d=t[14],y=t[3],E=t[7],x=t[11],_=t[15],A=h*d-u*g,U=l*d-u*p,C=l*g-h*p,k=a*d-u*f,D=a*g-h*f,v=a*p-l*f;return e*(E*A-x*U+_*C)-n*(y*A-x*k+_*D)+s*(y*U-E*k+_*v)-r*(y*C-E*D+x*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],h=t[2],u=t[6],f=t[10];return e*(a*f-l*u)-n*(r*f-l*h)+s*(r*u-a*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],h=t[6],u=t[7],f=t[8],p=t[9],g=t[10],d=t[11],y=t[12],E=t[13],x=t[14],_=t[15],A=e*l-n*a,U=e*h-s*a,C=e*u-r*a,k=n*h-s*l,D=n*u-r*l,v=s*u-r*h,R=f*E-p*y,tt=f*x-g*y,X=f*_-d*y,J=p*x-g*E,et=p*_-d*E,lt=g*_-d*x,q=A*lt-U*et+C*J+k*X-D*tt+v*R;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ct=1/q;return t[0]=(l*lt-h*et+u*J)*ct,t[1]=(s*et-n*lt-r*J)*ct,t[2]=(E*v-x*D+_*k)*ct,t[3]=(g*D-p*v-d*k)*ct,t[4]=(h*X-a*lt-u*tt)*ct,t[5]=(e*lt-s*X+r*tt)*ct,t[6]=(x*C-y*v-_*U)*ct,t[7]=(f*v-g*C+d*U)*ct,t[8]=(a*et-l*X+u*R)*ct,t[9]=(n*X-e*et-r*R)*ct,t[10]=(y*D-E*C+_*A)*ct,t[11]=(p*C-f*D-d*A)*ct,t[12]=(l*tt-a*J-h*R)*ct,t[13]=(e*J-n*tt+s*R)*ct,t[14]=(E*U-y*k-x*A)*ct,t[15]=(f*k-p*U+g*A)*ct,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,h=t.z,u=r*a,f=r*l;return this.set(u*a+n,u*l-s*h,u*h+s*l,0,u*l+s*h,f*l+n,f*h-s*a,0,u*h-s*l,f*h+s*a,r*h*h+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,h=e._w,u=r+r,f=a+a,p=l+l,g=r*u,d=r*f,y=r*p,E=a*f,x=a*p,_=l*p,A=h*u,U=h*f,C=h*p,k=n.x,D=n.y,v=n.z;return s[0]=(1-(E+_))*k,s[1]=(d+C)*k,s[2]=(y-U)*k,s[3]=0,s[4]=(d-C)*D,s[5]=(1-(g+_))*D,s[6]=(x+A)*D,s[7]=0,s[8]=(y+U)*v,s[9]=(x-A)*v,s[10]=(1-(g+E))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Or.set(s[0],s[1],s[2]).length(),l=Or.set(s[4],s[5],s[6]).length(),h=Or.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ci.copy(this);let u=1/a,f=1/l,p=1/h;return Ci.elements[0]*=u,Ci.elements[1]*=u,Ci.elements[2]*=u,Ci.elements[4]*=f,Ci.elements[5]*=f,Ci.elements[6]*=f,Ci.elements[8]*=p,Ci.elements[9]*=p,Ci.elements[10]*=p,e.setFromRotationMatrix(Ci),n.x=a,n.y=l,n.z=h,this}makePerspective(t,e,n,s,r,a,l=yi,h=!1){let u=this.elements,f=2*r/(e-t),p=2*r/(n-s),g=(e+t)/(e-t),d=(n+s)/(n-s),y,E;if(h)y=r/(a-r),E=a*r/(a-r);else if(l===yi)y=-(a+r)/(a-r),E=-2*a*r/(a-r);else if(l===Kr)y=-a/(a-r),E=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=f,u[4]=0,u[8]=g,u[12]=0,u[1]=0,u[5]=p,u[9]=d,u[13]=0,u[2]=0,u[6]=0,u[10]=y,u[14]=E,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=yi,h=!1){let u=this.elements,f=2/(e-t),p=2/(n-s),g=-(e+t)/(e-t),d=-(n+s)/(n-s),y,E;if(h)y=1/(a-r),E=a/(a-r);else if(l===yi)y=-2/(a-r),E=-(a+r)/(a-r);else if(l===Kr)y=-1/(a-r),E=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=f,u[4]=0,u[8]=0,u[12]=g,u[1]=0,u[5]=p,u[9]=0,u[13]=d,u[2]=0,u[6]=0,u[10]=y,u[14]=E,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Or=new G,Ci=new Be,lg=new G(0,0,0),cg=new G(1,1,1),Bs=new G,jo=new G,ii=new G,Xd=new Be,qd=new oi,hs=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],h=s[1],u=s[5],f=s[9],p=s[2],g=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(g,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Pe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(h,u)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pe(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Pe(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(g,d),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Pe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-Pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(g,u),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qd.setFromEuler(this),this.setFromQuaternion(qd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hs.DEFAULT_ORDER="XYZ";var ea=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hg=0,Yd=new G,Fr=new oi,is=new Be,Qo=new G,Ba=new G,ug=new G,dg=new oi,Zd=new G(1,0,0),Jd=new G(0,1,0),$d=new G(0,0,1),Kd={type:"added"},fg={type:"removed"},Br={type:"childadded",child:null},Uh={type:"childremoved",child:null},Mn=class i extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=pa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new hs,n=new oi,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new Ee}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fr.setFromAxisAngle(t,e),this.quaternion.multiply(Fr),this}rotateOnWorldAxis(t,e){return Fr.setFromAxisAngle(t,e),this.quaternion.premultiply(Fr),this}rotateX(t){return this.rotateOnAxis(Zd,t)}rotateY(t){return this.rotateOnAxis(Jd,t)}rotateZ(t){return this.rotateOnAxis($d,t)}translateOnAxis(t,e){return Yd.copy(t).applyQuaternion(this.quaternion),this.position.add(Yd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zd,t)}translateY(t){return this.translateOnAxis(Jd,t)}translateZ(t){return this.translateOnAxis($d,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qo.copy(t):Qo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(Ba,Qo,this.up):is.lookAt(Qo,Ba,this.up),this.quaternion.setFromRotationMatrix(is),s&&(is.extractRotation(s.matrixWorld),Fr.setFromRotationMatrix(is),this.quaternion.premultiply(Fr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ve("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kd),Br.child=t,this.dispatchEvent(Br),Br.child=null):ve("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fg),Uh.child=t,this.dispatchEvent(Uh),Uh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),is.multiply(t.parent.matrixWorld)),t.applyMatrix4(is),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kd),Br.child=t,this.dispatchEvent(Br),Br.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,t,ug),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,dg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,h){return l[h.uuid]===void 0&&(l[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let h=l.shapes;if(Array.isArray(h))for(let u=0,f=h.length;u<f;u++){let p=h[u];r(t.shapes,p)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let h=0,u=this.material.length;h<u;h++)l.push(r(t.materials,this.material[h]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let h=this.animations[l];s.animations.push(r(t.animations,h))}}if(e){let l=a(t.geometries),h=a(t.materials),u=a(t.textures),f=a(t.images),p=a(t.shapes),g=a(t.skeletons),d=a(t.animations),y=a(t.nodes);l.length>0&&(n.geometries=l),h.length>0&&(n.materials=h),u.length>0&&(n.textures=u),f.length>0&&(n.images=f),p.length>0&&(n.shapes=p),g.length>0&&(n.skeletons=g),d.length>0&&(n.animations=d),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(l){let h=[];for(let u in l){let f=l[u];delete f.metadata,h.push(f)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Mn.DEFAULT_UP=new G(0,1,0);Mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ai=class extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},pg={type:"move"},na=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,h=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){a=!0;for(let E of t.hand.values()){let x=e.getJointPose(E,n),_=this._getHandJoint(u,E);x!==null&&(_.matrix.fromArray(x.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=x.radius),_.visible=x!==null}let f=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],g=f.position.distanceTo(p.position),d=.02,y=.005;u.inputState.pinching&&g>d+y?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&g<=d-y&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(pg)))}return l!==null&&(l.visible=s!==null),h!==null&&(h.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ai;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},sp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ks={h:0,s:0,l:0},tl={h:0,s:0,l:0};function Oh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,De.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=De.workingColorSpace){return this.r=t,this.g=e,this.b=n,De.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=De.workingColorSpace){if(t=Du(t,1),e=Pe(e,0,1),n=Pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Oh(a,r,t+1/3),this.g=Oh(a,r,t),this.b=Oh(a,r,t-1/3)}return De.colorSpaceToWorking(this,s),this}setStyle(t,e=ln){function n(r){r!==void 0&&parseFloat(r)<1&&pe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:pe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);pe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let n=sp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):pe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}copyLinearToSRGB(t){return this.r=Jr(t.r),this.g=Jr(t.g),this.b=Jr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return De.workingToColorSpace(kn.copy(this),t),Math.round(Pe(kn.r*255,0,255))*65536+Math.round(Pe(kn.g*255,0,255))*256+Math.round(Pe(kn.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=De.workingColorSpace){De.workingToColorSpace(kn.copy(this),e);let n=kn.r,s=kn.g,r=kn.b,a=Math.max(n,s,r),l=Math.min(n,s,r),h,u,f=(l+a)/2;if(l===a)h=0,u=0;else{let p=a-l;switch(u=f<=.5?p/(a+l):p/(2-a-l),a){case n:h=(s-r)/p+(s<r?6:0);break;case s:h=(r-n)/p+2;break;case r:h=(n-s)/p+4;break}h/=6}return t.h=h,t.s=u,t.l=f,t}getRGB(t,e=De.workingColorSpace){return De.workingToColorSpace(kn.copy(this),e),t.r=kn.r,t.g=kn.g,t.b=kn.b,t}getStyle(t=ln){De.workingToColorSpace(kn.copy(this),t);let e=kn.r,n=kn.g,s=kn.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ks),this.setHSL(ks.h+t,ks.s+e,ks.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ks),t.getHSL(tl);let n=Ya(ks.h,tl.h,e),s=Ya(ks.s,tl.s,e),r=Ya(ks.l,tl.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kn=new Se;Se.NAMES=sp;var ia=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hs,this.environmentIntensity=1,this.environmentRotation=new hs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Pi=new G,ss=new G,Fh=new G,rs=new G,kr=new G,zr=new G,jd=new G,Bh=new G,kh=new G,zh=new G,Hh=new an,Gh=new an,Vh=new an,Vs=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Pi.subVectors(t,e),s.cross(Pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Pi.subVectors(s,e),ss.subVectors(n,e),Fh.subVectors(t,e);let a=Pi.dot(Pi),l=Pi.dot(ss),h=Pi.dot(Fh),u=ss.dot(ss),f=ss.dot(Fh),p=a*u-l*l;if(p===0)return r.set(0,0,0),null;let g=1/p,d=(u*h-l*f)*g,y=(a*f-l*h)*g;return r.set(1-d-y,y,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(t,e,n,s,r,a,l,h){return this.getBarycoord(t,e,n,s,rs)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,rs.x),h.addScaledVector(a,rs.y),h.addScaledVector(l,rs.z),h)}static getInterpolatedAttribute(t,e,n,s,r,a){return Hh.setScalar(0),Gh.setScalar(0),Vh.setScalar(0),Hh.fromBufferAttribute(t,e),Gh.fromBufferAttribute(t,n),Vh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Hh,r.x),a.addScaledVector(Gh,r.y),a.addScaledVector(Vh,r.z),a}static isFrontFacing(t,e,n,s){return Pi.subVectors(n,e),ss.subVectors(t,e),Pi.cross(ss).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pi.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),Pi.cross(ss).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;kr.subVectors(s,n),zr.subVectors(r,n),Bh.subVectors(t,n);let h=kr.dot(Bh),u=zr.dot(Bh);if(h<=0&&u<=0)return e.copy(n);kh.subVectors(t,s);let f=kr.dot(kh),p=zr.dot(kh);if(f>=0&&p<=f)return e.copy(s);let g=h*p-f*u;if(g<=0&&h>=0&&f<=0&&h-f>0)return a=h/(h-f),e.copy(n).addScaledVector(kr,a);zh.subVectors(t,r);let d=kr.dot(zh),y=zr.dot(zh);if(y>=0&&d<=y)return e.copy(r);let E=d*u-h*y;if(E<=0&&u>=0&&y<=0)return l=u/(u-y),e.copy(n).addScaledVector(zr,l);let x=f*y-d*p;if(x<=0&&p-f>=0&&d-y>=0)return jd.subVectors(r,s),l=(p-f)/(p-f+(d-y)),e.copy(s).addScaledVector(jd,l);let _=1/(x+E+g);return a=E*_,l=g*_,e.copy(n).addScaledVector(kr,a).addScaledVector(zr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},qi=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,Ii):Ii.fromBufferAttribute(r,a),Ii.applyMatrix4(t.matrixWorld),this.expandByPoint(Ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),el.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),el.copy(n.boundingBox)),el.applyMatrix4(t.matrixWorld),this.union(el)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ii),Ii.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ka),nl.subVectors(this.max,ka),Hr.subVectors(t.a,ka),Gr.subVectors(t.b,ka),Vr.subVectors(t.c,ka),zs.subVectors(Gr,Hr),Hs.subVectors(Vr,Gr),hr.subVectors(Hr,Vr);let e=[0,-zs.z,zs.y,0,-Hs.z,Hs.y,0,-hr.z,hr.y,zs.z,0,-zs.x,Hs.z,0,-Hs.x,hr.z,0,-hr.x,-zs.y,zs.x,0,-Hs.y,Hs.x,0,-hr.y,hr.x,0];return!Wh(e,Hr,Gr,Vr,nl)||(e=[1,0,0,0,1,0,0,0,1],!Wh(e,Hr,Gr,Vr,nl))?!1:(il.crossVectors(zs,Hs),e=[il.x,il.y,il.z],Wh(e,Hr,Gr,Vr,nl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(as[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),as[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),as[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),as[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),as[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),as[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),as[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),as[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(as),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},as=[new G,new G,new G,new G,new G,new G,new G,new G],Ii=new G,el=new qi,Hr=new G,Gr=new G,Vr=new G,zs=new G,Hs=new G,hr=new G,ka=new G,nl=new G,il=new G,ur=new G;function Wh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ur.fromArray(i,r);let l=s.x*Math.abs(ur.x)+s.y*Math.abs(ur.y)+s.z*Math.abs(ur.z),h=t.dot(ur),u=e.dot(ur),f=n.dot(ur);if(Math.max(-Math.max(h,u,f),Math.min(h,u,f))>l)return!1}return!0}var gn=new G,sl=new Qt,mg=0,Li=class extends Ni{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Kf,this.updateRanges=[],this.gpuType=Si,this.version=0,this._normalizationScale=t!==void 0?Ou(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)sl.fromBufferAttribute(this,e),sl.applyMatrix3(t),this.setXY(e,sl.x,sl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix3(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):np(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ip(t,this.array)}};var eo=class extends Li{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var no=class extends Li{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var qe=class extends Li{constructor(t,e,n){super(new Float32Array(t),e,n)}},gg=new qi,za=new G,Xh=new G,us=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):gg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;za.subVectors(t,this.center);let e=za.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(za,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(za.copy(t.center).add(Xh)),this.expandByPoint(za.copy(t.center).sub(Xh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},xg=0,_i=new Be,qh=new Mn,Wr=new G,si=new qi,Ha=new qi,Tn=new G,An=class i extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=pa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gm(t)?no:eo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return _i.makeRotationFromQuaternion(t),this.applyMatrix4(_i),this}rotateX(t){return _i.makeRotationX(t),this.applyMatrix4(_i),this}rotateY(t){return _i.makeRotationY(t),this.applyMatrix4(_i),this}rotateZ(t){return _i.makeRotationZ(t),this.applyMatrix4(_i),this}translate(t,e,n){return _i.makeTranslation(t,e,n),this.applyMatrix4(_i),this}scale(t,e,n){return _i.makeScale(t,e,n),this.applyMatrix4(_i),this}lookAt(t){return qh.lookAt(t),qh.updateMatrix(),this.applyMatrix4(qh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wr).negate(),this.translate(Wr.x,Wr.y,Wr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];si.setFromBufferAttribute(r),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new us);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(si.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];Ha.setFromBufferAttribute(l),this.morphTargetsRelative?(Tn.addVectors(si.min,Ha.min),si.expandByPoint(Tn),Tn.addVectors(si.max,Ha.max),si.expandByPoint(Tn)):(si.expandByPoint(Ha.min),si.expandByPoint(Ha.max))}si.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Tn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Tn));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],h=this.morphTargetsRelative;for(let u=0,f=l.count;u<f;u++)Tn.fromBufferAttribute(l,u),h&&(Wr.fromBufferAttribute(t,u),Tn.add(Wr)),s=Math.max(s,n.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Li(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],h=[],u=new Uint8Array(n.count);for(let tt=0;tt<n.count;tt++)l[tt]=new G,h[tt]=new G;let f=new G,p=new G,g=new G,d=new Qt,y=new Qt,E=new Qt,x=new G,_=new G;function A(tt,X,J){u[tt]=u[X]=u[J]=1,f.fromBufferAttribute(n,tt),p.fromBufferAttribute(n,X),g.fromBufferAttribute(n,J),d.fromBufferAttribute(r,tt),y.fromBufferAttribute(r,X),E.fromBufferAttribute(r,J),p.sub(f),g.sub(f),y.sub(d),E.sub(d);let et=1/(y.x*E.y-E.x*y.y);isFinite(et)&&(x.copy(p).multiplyScalar(E.y).addScaledVector(g,-y.y).multiplyScalar(et),_.copy(g).multiplyScalar(y.x).addScaledVector(p,-E.x).multiplyScalar(et),l[tt].add(x),l[X].add(x),l[J].add(x),h[tt].add(_),h[X].add(_),h[J].add(_))}let U=this.groups;U.length===0&&(U=[{start:0,count:t.count}]);for(let tt=0,X=U.length;tt<X;++tt){let J=U[tt],et=J.start,lt=J.count;for(let q=et,ct=et+lt;q<ct;q+=3)A(t.getX(q+0),t.getX(q+1),t.getX(q+2))}let C=new G,k=new G,D=new G,v=new G;function R(tt){D.fromBufferAttribute(s,tt),v.copy(D);let X=l[tt];C.copy(X),C.sub(D.multiplyScalar(D.dot(X))).normalize(),k.crossVectors(v,X);let et=k.dot(h[tt])<0?-1:1;a.setXYZW(tt,C.x,C.y,C.z,et)}for(let tt=0,X=n.count;tt<X;++tt)u[tt]&&R(tt);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Li(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let g=0,d=n.count;g<d;g++)n.setXYZ(g,0,0,0);let s=new G,r=new G,a=new G,l=new G,h=new G,u=new G,f=new G,p=new G;if(t)for(let g=0,d=t.count;g<d;g+=3){let y=t.getX(g+0),E=t.getX(g+1),x=t.getX(g+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,E),a.fromBufferAttribute(e,x),f.subVectors(a,r),p.subVectors(s,r),f.cross(p),l.fromBufferAttribute(n,y),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,x),l.add(f),h.add(f),u.add(f),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(E,h.x,h.y,h.z),n.setXYZ(x,u.x,u.y,u.z)}else for(let g=0,d=e.count;g<d;g+=3)s.fromBufferAttribute(e,g+0),r.fromBufferAttribute(e,g+1),a.fromBufferAttribute(e,g+2),f.subVectors(a,r),p.subVectors(s,r),f.cross(p),n.setXYZ(g+0,f.x,f.y,f.z),n.setXYZ(g+1,f.x,f.y,f.z),n.setXYZ(g+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Tn.fromBufferAttribute(t,e),Tn.normalize(),t.setXYZ(e,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function t(l,h){let u=l.array,f=l.itemSize,p=l.normalized,g=new u.constructor(h.length*f),d=0,y=0;for(let E=0,x=h.length;E<x;E++){l.isInterleavedBufferAttribute?d=h[E]*l.data.stride+l.offset:d=h[E]*f;for(let _=0;_<f;_++)g[y++]=u[d++]}return new Li(g,f,p)}if(this.index===null)return pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let h=s[l],u=t(h,n);e.setAttribute(l,u)}let r=this.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,p=u.length;f<p;f++){let g=u[f],d=t(g,n);h.push(d)}e.morphAttributes[l]=h}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let u in h)h[u]!==void 0&&(t[u]=h[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let h in n){let u=n[h];t.data.attributes[h]=u.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let u=this.morphAttributes[h],f=[];for(let p=0,g=u.length;p<g;p++){let d=u[p];f.push(d.toJSON(t.data))}f.length>0&&(s[h]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let u in s){let f=s[u];this.setAttribute(u,f.clone(e))}let r=t.morphAttributes;for(let u in r){let f=[],p=r[u];for(let g=0,d=p.length;g<d;g++)f.push(p[g].clone(e));this.morphAttributes[u]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let u=0,f=a.length;u<f;u++){let p=a[u];this.addGroup(p.start,p.count,p.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Yh=new G,_g=new G,yg=new Ee,ri=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Yh.subVectors(n,e).cross(_g.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Yh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||yg.getNormalMatrix(t),s=this.coplanarPoint(Yh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},vg=0,ds=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=pa(),this.name="",this.type="Material",this.blending=ua,this.side=js,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fu,this.blendDst=pu,this.blendEquation=xr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=$r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bl,this.stencilZFail=bl,this.stencilZPass=bl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){pe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){pe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let h=r[l];delete h.metadata,a.push(h)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Se().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ri().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Qt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Qt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var os=new G,Zh=new G,rl=new G,al=new G,Ws=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,os)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=os.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(os.copy(this.origin).addScaledVector(this.direction,e),os.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Zh.copy(t).add(e).multiplyScalar(.5),rl.copy(e).sub(t).normalize(),al.copy(this.origin).sub(Zh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(rl),l=al.dot(this.direction),h=-al.dot(rl),u=al.lengthSq(),f=Math.abs(1-a*a),p,g,d,y;if(f>0)if(p=a*h-l,g=a*l-h,y=r*f,p>=0)if(g>=-y)if(g<=y){let E=1/f;p*=E,g*=E,d=p*(p+a*g+2*l)+g*(a*p+g+2*h)+u}else g=r,p=Math.max(0,-(a*g+l)),d=-p*p+g*(g+2*h)+u;else g=-r,p=Math.max(0,-(a*g+l)),d=-p*p+g*(g+2*h)+u;else g<=-y?(p=Math.max(0,-(-a*r+l)),g=p>0?-r:Math.min(Math.max(-r,-h),r),d=-p*p+g*(g+2*h)+u):g<=y?(p=0,g=Math.min(Math.max(-r,-h),r),d=g*(g+2*h)+u):(p=Math.max(0,-(a*r+l)),g=p>0?r:Math.min(Math.max(-r,-h),r),d=-p*p+g*(g+2*h)+u);else g=a>0?-r:r,p=Math.max(0,-(a*g+l)),d=-p*p+g*(g+2*h)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Zh).addScaledVector(rl,g),d}intersectSphere(t,e){if(t.radius<0)return null;os.subVectors(t.center,this.origin);let n=os.dot(this.direction),s=os.dot(os)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,h=n+a;return h<0?null:l<0?this.at(h,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,h,u=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,g=this.origin;return u>=0?(n=(t.min.x-g.x)*u,s=(t.max.x-g.x)*u):(n=(t.max.x-g.x)*u,s=(t.min.x-g.x)*u),f>=0?(r=(t.min.y-g.y)*f,a=(t.max.y-g.y)*f):(r=(t.max.y-g.y)*f,a=(t.min.y-g.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(l=(t.min.z-g.z)*p,h=(t.max.z-g.z)*p):(l=(t.max.z-g.z)*p,h=(t.min.z-g.z)*p),n>h||l>s)||((l>n||n!==n)&&(n=l),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,os)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,h=l.x,u=l.y,f=l.z,p=t.x-a.x,g=t.y-a.y,d=t.z-a.z,y=e.x-a.x,E=e.y-a.y,x=e.z-a.z,_=n.x-a.x,A=n.y-a.y,U=n.z-a.z,C=Math.abs(h),k=Math.abs(u),D=Math.abs(f),v,R,tt,X,J,et,lt,q,ct,dt,at,wt;if(C>=k&&C>=D?(tt=h,et=p,ct=y,wt=_,h>=0?(v=u,R=f,X=g,J=d,lt=E,q=x,dt=A,at=U):(v=f,R=u,X=d,J=g,lt=x,q=E,dt=U,at=A)):k>=D?(tt=u,et=g,ct=E,wt=A,u>=0?(v=f,R=h,X=d,J=p,lt=x,q=y,dt=U,at=_):(v=h,R=f,X=p,J=d,lt=y,q=x,dt=_,at=U)):(tt=f,et=d,ct=x,wt=U,f>=0?(v=h,R=u,X=p,J=g,lt=y,q=E,dt=_,at=A):(v=u,R=h,X=g,J=p,lt=E,q=y,dt=A,at=_)),tt===0)return null;let ut=v/tt,Mt=R/tt,Et=1/tt,ie=X-ut*et,Me=J-Mt*et,xt=lt-ut*ct,Yt=q-Mt*ct,te=dt-ut*wt,Vt=at-Mt*wt,It=te*Yt-Vt*xt,ye=ie*Vt-Me*te,cn=xt*Me-Yt*ie;if(s){if(It<0||ye<0||cn<0)return null}else if((It<0||ye<0||cn<0)&&(It>0||ye>0||cn>0))return null;let Kt=It+ye+cn;if(Kt===0)return null;let me=Et*(It*et+ye*ct+cn*wt);return(Kt>0?me<0:me>0)?null:this.at(me/Kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zn=class extends ds{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hs,this.combine=mu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Qd=new Be,dr=new Ws,ol=new us,tf=new G,ll=new G,cl=new G,hl=new G,Jh=new G,ul=new G,ef=new G,dl=new G,oe=class extends Mn{constructor(t=new An,e=new zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(r&&l){ul.set(0,0,0);for(let h=0,u=r.length;h<u;h++){let f=l[h],p=r[h];f!==0&&(Jh.fromBufferAttribute(p,t),a?ul.addScaledVector(Jh,f):ul.addScaledVector(Jh.sub(e),f))}e.add(ul)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ol.copy(n.boundingSphere),ol.applyMatrix4(r),dr.copy(t.ray).recast(t.near),!(ol.containsPoint(dr.origin)===!1&&(dr.intersectSphere(ol,tf)===null||dr.origin.distanceToSquared(tf)>(t.far-t.near)**2))&&(Qd.copy(r).invert(),dr.copy(t.ray).applyMatrix4(Qd),!(n.boundingBox!==null&&dr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,dr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,h=r.attributes.position,u=r.attributes.uv,f=r.attributes.uv1,p=r.attributes.normal,g=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(a))for(let y=0,E=g.length;y<E;y++){let x=g[y],_=a[x.materialIndex],A=Math.max(x.start,d.start),U=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let C=A,k=U;C<k;C+=3){let D=l.getX(C),v=l.getX(C+1),R=l.getX(C+2);s=fl(this,_,t,n,u,f,p,D,v,R),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let y=Math.max(0,d.start),E=Math.min(l.count,d.start+d.count);for(let x=y,_=E;x<_;x+=3){let A=l.getX(x),U=l.getX(x+1),C=l.getX(x+2);s=fl(this,a,t,n,u,f,p,A,U,C),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let y=0,E=g.length;y<E;y++){let x=g[y],_=a[x.materialIndex],A=Math.max(x.start,d.start),U=Math.min(h.count,Math.min(x.start+x.count,d.start+d.count));for(let C=A,k=U;C<k;C+=3){let D=C,v=C+1,R=C+2;s=fl(this,_,t,n,u,f,p,D,v,R),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let y=Math.max(0,d.start),E=Math.min(h.count,d.start+d.count);for(let x=y,_=E;x<_;x+=3){let A=x,U=x+1,C=x+2;s=fl(this,a,t,n,u,f,p,A,U,C),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function Mg(i,t,e,n,s,r,a,l){let h;if(t.side===Rn?h=n.intersectTriangle(a,r,s,!0,l):h=n.intersectTriangle(s,r,a,t.side===js,l),h===null)return null;dl.copy(l),dl.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(dl);return u<e.near||u>e.far?null:{distance:u,point:dl.clone(),object:i}}function fl(i,t,e,n,s,r,a,l,h,u){i.getVertexPosition(l,ll),i.getVertexPosition(h,cl),i.getVertexPosition(u,hl);let f=Mg(i,t,e,n,ll,cl,hl,ef);if(f){let p=new G;Vs.getBarycoord(ef,ll,cl,hl,p),s&&(f.uv=Vs.getInterpolatedAttribute(s,l,h,u,p,new Qt)),r&&(f.uv1=Vs.getInterpolatedAttribute(r,l,h,u,p,new Qt)),a&&(f.normal=Vs.getInterpolatedAttribute(a,l,h,u,p,new G),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let g={a:l,b:h,c:u,normal:new G,materialIndex:0};Vs.getNormal(ll,cl,hl,g.normal),f.face=g,f.barycoord=p}return f}var io=class extends qn{constructor(t=null,e=1,n=1,s,r,a,l,h,u=xn,f=xn,p,g){super(null,a,l,h,u,f,s,r,p,g),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var so=class extends Li{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Xr=new Be,nf=new Be,pl=[],sf=new qi,bg=new Be,Ga=new oe,Va=new us,Xs=class extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new so(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,bg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xr),sf.copy(t.boundingBox).applyMatrix4(Xr),this.boundingBox.union(sf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new us),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xr),Va.copy(t.boundingSphere).applyMatrix4(Xr),this.boundingSphere.union(Va)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ga.geometry=this.geometry,Ga.material=this.material,Ga.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Va.copy(this.boundingSphere),Va.applyMatrix4(n),t.ray.intersectsSphere(Va)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xr),nf.multiplyMatrices(n,Xr),Ga.matrixWorld=nf,Ga.raycast(t,pl);for(let a=0,l=pl.length;a<l;a++){let h=pl[a];h.instanceId=r,h.object=this,e.push(h)}pl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new so(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new io(new Float32Array(s*this.count),s,this.count,mc,Si));let r=this.morphTexture.source.data.data,a=0;for(let u=0;u<n.length;u++)a+=n[u];let l=this.geometry.morphTargetsRelative?1:1-a,h=s*t;return r[h]=l,r.set(n,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},fr=new us,Sg=new Qt(.5,.5),ml=new G,qs=class{constructor(t=new ri,e=new ri,n=new ri,s=new ri,r=new ri,a=new ri){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=yi,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],h=r[2],u=r[3],f=r[4],p=r[5],g=r[6],d=r[7],y=r[8],E=r[9],x=r[10],_=r[11],A=r[12],U=r[13],C=r[14],k=r[15];if(s[0].setComponents(u-a,d-f,_-y,k-A).normalize(),s[1].setComponents(u+a,d+f,_+y,k+A).normalize(),s[2].setComponents(u+l,d+p,_+E,k+U).normalize(),s[3].setComponents(u-l,d-p,_-E,k-U).normalize(),n)s[4].setComponents(h,g,x,C).normalize(),s[5].setComponents(u-h,d-g,_-x,k-C).normalize();else if(s[4].setComponents(u-h,d-g,_-x,k-C).normalize(),e===yi)s[5].setComponents(u+h,d+g,_+x,k+C).normalize();else if(e===Kr)s[5].setComponents(h,g,x,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fr)}intersectsSprite(t){fr.center.set(0,0,0);let e=Sg.distanceTo(t.center);return fr.radius=.7071067811865476+e,fr.applyMatrix4(t.matrixWorld),this.intersectsSphere(fr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ml.x=s.normal.x>0?t.max.x:t.min.x,ml.y=s.normal.y>0?t.max.y:t.min.y,ml.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ml)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rf=new Be,Ol=class i{constructor(){this.coordinateSystem=yi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];rf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new qs),n[s].setFromProjectionMatrix(rf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new qs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var sa=class extends ds{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Fl=new G,Bl=new G,af=new Be,Wa=new Ws,gl=new us,$h=new G,of=new G,ro=class extends Mn{constructor(t=new An,e=new sa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Fl.fromBufferAttribute(e,s-1),Bl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Fl.distanceTo(Bl);t.setAttribute("lineDistance",new qe(n,1))}else pe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gl.copy(n.boundingSphere),gl.applyMatrix4(s),gl.radius+=r,t.ray.intersectsSphere(gl)===!1)return;af.copy(s).invert(),Wa.copy(t.ray).applyMatrix4(af);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=l*l,u=this.isLineSegments?2:1,f=n.index,g=n.attributes.position;if(f!==null){let d=Math.max(0,a.start),y=Math.min(f.count,a.start+a.count);for(let E=d,x=y-1;E<x;E+=u){let _=f.getX(E),A=f.getX(E+1),U=xl(this,t,Wa,h,_,A,E);U&&e.push(U)}if(this.isLineLoop){let E=f.getX(y-1),x=f.getX(d),_=xl(this,t,Wa,h,E,x,y-1);_&&e.push(_)}}else{let d=Math.max(0,a.start),y=Math.min(g.count,a.start+a.count);for(let E=d,x=y-1;E<x;E+=u){let _=xl(this,t,Wa,h,E,E+1,E);_&&e.push(_)}if(this.isLineLoop){let E=xl(this,t,Wa,h,y-1,d,y-1);E&&e.push(E)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function xl(i,t,e,n,s,r,a){let l=i.geometry.attributes.position;if(Fl.fromBufferAttribute(l,s),Bl.fromBufferAttribute(l,r),e.distanceSqToSegment(Fl,Bl,$h,of)>n)return;$h.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo($h);if(!(u<t.near||u>t.far))return{distance:u,point:of.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var ao=class extends qn{constructor(t=[],e=_r,n,s,r,a,l,h,u,f){super(t,e,n,s,r,a,l,h,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ci=class extends qn{constructor(t,e,n,s,r,a,l,h,u){super(t,e,n,s,r,a,l,h,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fs=class extends qn{constructor(t,e,n=Ui,s,r,a,l=xn,h=xn,u,f=cs,p=1){if(f!==cs&&f!==xs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:t,height:e,depth:p};super(g,s,r,a,l,h,f,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ta(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},oo=class extends fs{constructor(t,e=Ui,n=_r,s,r,a=xn,l=xn,h,u=cs){let f={width:t,height:t,depth:1},p=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,l,h,u),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},lo=class extends qn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Di=class i extends An{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let h=[],u=[],f=[],p=[],g=0,d=0;y("z","y","x",-1,-1,n,e,t,a,r,0),y("z","y","x",1,-1,n,e,-t,a,r,1),y("x","z","y",1,1,t,n,e,s,a,2),y("x","z","y",1,-1,t,n,-e,s,a,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new qe(u,3)),this.setAttribute("normal",new qe(f,3)),this.setAttribute("uv",new qe(p,2));function y(E,x,_,A,U,C,k,D,v,R,tt){let X=C/v,J=k/R,et=C/2,lt=k/2,q=D/2,ct=v+1,dt=R+1,at=0,wt=0,ut=new G;for(let Mt=0;Mt<dt;Mt++){let Et=Mt*J-lt;for(let ie=0;ie<ct;ie++){let Me=ie*X-et;ut[E]=Me*A,ut[x]=Et*U,ut[_]=q,u.push(ut.x,ut.y,ut.z),ut[E]=0,ut[x]=0,ut[_]=D>0?1:-1,f.push(ut.x,ut.y,ut.z),p.push(ie/v),p.push(1-Mt/R),at+=1}}for(let Mt=0;Mt<R;Mt++)for(let Et=0;Et<v;Et++){let ie=g+Et+ct*Mt,Me=g+Et+ct*(Mt+1),xt=g+(Et+1)+ct*(Mt+1),Yt=g+(Et+1)+ct*Mt;h.push(ie,Me,Yt),h.push(Me,xt,Yt),wt+=6}l.addGroup(d,wt,tt),d+=wt,g+=at}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var vi=class i extends An{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,l=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:h};let u=this;s=Math.floor(s),r=Math.floor(r);let f=[],p=[],g=[],d=[],y=0,E=[],x=n/2,_=0;A(),a===!1&&(t>0&&U(!0),e>0&&U(!1)),this.setIndex(f),this.setAttribute("position",new qe(p,3)),this.setAttribute("normal",new qe(g,3)),this.setAttribute("uv",new qe(d,2));function A(){let C=new G,k=new G,D=0,v=(e-t)/n;for(let R=0;R<=r;R++){let tt=[],X=R/r,J=X*(e-t)+t;for(let et=0;et<=s;et++){let lt=et/s,q=lt*h+l,ct=Math.sin(q),dt=Math.cos(q);k.x=J*ct,k.y=-X*n+x,k.z=J*dt,p.push(k.x,k.y,k.z),C.set(ct,v,dt).normalize(),g.push(C.x,C.y,C.z),d.push(lt,1-X),tt.push(y++)}E.push(tt)}for(let R=0;R<s;R++)for(let tt=0;tt<r;tt++){let X=E[tt][R],J=E[tt+1][R],et=E[tt+1][R+1],lt=E[tt][R+1];(t>0||tt!==0)&&(f.push(X,J,lt),D+=3),(e>0||tt!==r-1)&&(f.push(J,et,lt),D+=3)}u.addGroup(_,D,0),_+=D}function U(C){let k=y,D=new Qt,v=new G,R=0,tt=C===!0?t:e,X=C===!0?1:-1;for(let et=1;et<=s;et++)p.push(0,x*X,0),g.push(0,X,0),d.push(.5,.5),y++;let J=y;for(let et=0;et<=s;et++){let q=et/s*h+l,ct=Math.cos(q),dt=Math.sin(q);v.x=tt*dt,v.y=x*X,v.z=tt*ct,p.push(v.x,v.y,v.z),g.push(0,X,0),D.x=ct*.5+.5,D.y=dt*.5*X+.5,d.push(D.x,D.y),y++}for(let et=0;et<s;et++){let lt=k+et,q=J+et;C===!0?f.push(q,q+1,lt):f.push(q+1,q,lt),R+=3}u.addGroup(_,R,C===!0?1:2),_+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ra=class i extends vi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,t,e,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Mi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){pe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let l=0,h=r-1,u;for(;l<=h;)if(s=Math.floor(l+(h-l)/2),u=n[s]-a,u<0)l=s+1;else if(u>0)h=s-1;else{h=s;break}if(s=h,n[s]===a)return s/(r-1);let f=n[s],g=n[s+1]-f,d=(a-f)/g;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),h=e||(a.isVector2?new Qt:new G);return h.copy(l).sub(a).normalize(),h}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new G,s=[],r=[],a=[],l=new G,h=new Be;for(let d=0;d<=t;d++){let y=d/t;s[d]=this.getTangentAt(y,new G)}r[0]=new G,a[0]=new G;let u=Number.MAX_VALUE,f=Math.abs(s[0].x),p=Math.abs(s[0].y),g=Math.abs(s[0].z);f<=u&&(u=f,n.set(1,0,0)),p<=u&&(u=p,n.set(0,1,0)),g<=u&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),l.crossVectors(s[d-1],s[d]),l.length()>Number.EPSILON){l.normalize();let y=Math.acos(Pe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(h.makeRotationAxis(l,y))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Pe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(d=-d);for(let y=1;y<=t;y++)r[y].applyMatrix4(h.makeRotationAxis(s[y],d*y)),a[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},co=class extends Mi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=h}getPoint(t,e=new Qt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,h=this.aX+this.xRadius*Math.cos(l),u=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let f=Math.cos(this.aRotation),p=Math.sin(this.aRotation),g=h-this.aX,d=u-this.aY;h=g*f-d*p+this.aX,u=g*p+d*f+this.aY}return n.set(h,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},kl=class extends co{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Bu(){let i=0,t=0,e=0,n=0;function s(r,a,l,h){i=r,t=l,e=-3*r+3*a-2*l-h,n=2*r-2*a+l+h}return{initCatmullRom:function(r,a,l,h,u){s(a,l,u*(l-r),u*(h-a))},initNonuniformCatmullRom:function(r,a,l,h,u,f,p){let g=(a-r)/u-(l-r)/(u+f)+(l-a)/f,d=(l-a)/f-(h-a)/(f+p)+(h-l)/p;g*=f,d*=f,s(a,l,g,d)},calc:function(r){let a=r*r,l=a*r;return i+t*r+e*a+n*l}}}var lf=new G,cf=new G,Kh=new Bu,jh=new Bu,Qh=new Bu,hi=class extends Mi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new G){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,l=Math.floor(a),h=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:h===0&&l===r-1&&(l=r-2,h=1);let u,f;this.closed||l>0?u=s[(l-1)%r]:(cf.subVectors(s[0],s[1]).add(s[0]),u=cf);let p=s[l%r],g=s[(l+1)%r];if(this.closed||l+2<r?f=s[(l+2)%r]:(lf.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=lf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,y=Math.pow(u.distanceToSquared(p),d),E=Math.pow(p.distanceToSquared(g),d),x=Math.pow(g.distanceToSquared(f),d);E<1e-4&&(E=1),y<1e-4&&(y=E),x<1e-4&&(x=E),Kh.initNonuniformCatmullRom(u.x,p.x,g.x,f.x,y,E,x),jh.initNonuniformCatmullRom(u.y,p.y,g.y,f.y,y,E,x),Qh.initNonuniformCatmullRom(u.z,p.z,g.z,f.z,y,E,x)}else this.curveType==="catmullrom"&&(Kh.initCatmullRom(u.x,p.x,g.x,f.x,this.tension),jh.initCatmullRom(u.y,p.y,g.y,f.y,this.tension),Qh.initCatmullRom(u.z,p.z,g.z,f.z,this.tension));return n.set(Kh.calc(h),jh.calc(h),Qh.calc(h)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new G().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function hf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,l=i*i,h=i*l;return(2*e-2*n+r+a)*h+(-3*e+3*n-2*r-a)*l+r*i+e}function Eg(i,t){let e=1-i;return e*e*t}function wg(i,t){return 2*(1-i)*i*t}function Tg(i,t){return i*i*t}function Za(i,t,e,n){return Eg(i,t)+wg(i,e)+Tg(i,n)}function Ag(i,t){let e=1-i;return e*e*e*t}function Rg(i,t){let e=1-i;return 3*e*e*i*t}function Cg(i,t){return 3*(1-i)*i*i*t}function Pg(i,t){return i*i*i*t}function Ja(i,t,e,n,s){return Ag(i,t)+Rg(i,e)+Cg(i,n)+Pg(i,s)}var zl=class extends Mi{constructor(t=new Qt,e=new Qt,n=new Qt,s=new Qt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Qt){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Ja(t,s.x,r.x,a.x,l.x),Ja(t,s.y,r.y,a.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Hl=class extends Mi{constructor(t=new G,e=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Ja(t,s.x,r.x,a.x,l.x),Ja(t,s.y,r.y,a.y,l.y),Ja(t,s.z,r.z,a.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Gl=class extends Mi{constructor(t=new Qt,e=new Qt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Qt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Qt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vl=class extends Mi{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wl=class extends Mi{constructor(t=new Qt,e=new Qt,n=new Qt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Qt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Za(t,s.x,r.x,a.x),Za(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ho=class extends Mi{constructor(t=new G,e=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Za(t,s.x,r.x,a.x),Za(t,s.y,r.y,a.y),Za(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xl=class extends Mi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Qt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),l=r-a,h=s[a===0?a:a-1],u=s[a],f=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(hf(l,h.x,u.x,f.x,p.x),hf(l,h.y,u.y,f.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Qt().fromArray(s))}return this}},Ig=Object.freeze({__proto__:null,ArcCurve:kl,CatmullRomCurve3:hi,CubicBezierCurve:zl,CubicBezierCurve3:Hl,EllipseCurve:co,LineCurve:Gl,LineCurve3:Vl,QuadraticBezierCurve:Wl,QuadraticBezierCurve3:ho,SplineCurve:Xl});var ps=class i extends An{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),h=Math.floor(s),u=l+1,f=h+1,p=t/l,g=e/h,d=[],y=[],E=[],x=[];for(let _=0;_<f;_++){let A=_*g-a;for(let U=0;U<u;U++){let C=U*p-r;y.push(C,-A,0),E.push(0,0,1),x.push(U/l),x.push(1-_/h)}}for(let _=0;_<h;_++)for(let A=0;A<l;A++){let U=A+u*_,C=A+u*(_+1),k=A+1+u*(_+1),D=A+1+u*_;d.push(U,C,D),d.push(C,k,D)}this.setIndex(d),this.setAttribute("position",new qe(y,3)),this.setAttribute("normal",new qe(E,3)),this.setAttribute("uv",new qe(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ms=class i extends An{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let h=Math.min(a+l,Math.PI),u=0,f=[],p=new G,g=new G,d=[],y=[],E=[],x=[];for(let _=0;_<=n;_++){let A=[],U=_/n,C=a+U*l,k=t*Math.cos(C),D=Math.sqrt(t*t-k*k),v=0;_===0&&a===0?v=.5/e:_===n&&h===Math.PI&&(v=-.5/e);for(let R=0;R<=e;R++){let tt=R/e,X=s+tt*r;p.x=-D*Math.cos(X),p.y=k,p.z=D*Math.sin(X),y.push(p.x,p.y,p.z),g.copy(p).normalize(),E.push(g.x,g.y,g.z),x.push(tt+v,1-U),A.push(u++)}f.push(A)}for(let _=0;_<n;_++)for(let A=0;A<e;A++){let U=f[_][A+1],C=f[_][A],k=f[_+1][A],D=f[_+1][A+1];(_!==0||a>0)&&d.push(U,C,D),(_!==n-1||h<Math.PI)&&d.push(C,k,D)}this.setIndex(d),this.setAttribute("position",new qe(y,3)),this.setAttribute("normal",new qe(E,3)),this.setAttribute("uv",new qe(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var pr=class i extends An{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let h=[],u=[],f=[],p=[],g=new G,d=new G,y=new G;for(let E=0;E<=n;E++){let x=a+E/n*l;for(let _=0;_<=s;_++){let A=_/s*r;d.x=(t+e*Math.cos(x))*Math.cos(A),d.y=(t+e*Math.cos(x))*Math.sin(A),d.z=e*Math.sin(x),u.push(d.x,d.y,d.z),g.x=t*Math.cos(A),g.y=t*Math.sin(A),y.subVectors(d,g).normalize(),f.push(y.x,y.y,y.z),p.push(_/s),p.push(E/n)}}for(let E=1;E<=n;E++)for(let x=1;x<=s;x++){let _=(s+1)*E+x-1,A=(s+1)*(E-1)+x-1,U=(s+1)*(E-1)+x,C=(s+1)*E+x;h.push(_,A,C),h.push(A,U,C)}this.setIndex(h),this.setAttribute("position",new qe(u,3)),this.setAttribute("normal",new qe(f,3)),this.setAttribute("uv",new qe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Yi=class i extends An{constructor(t=new ho(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new G,h=new G,u=new Qt,f=new G,p=[],g=[],d=[],y=[];E(),this.setIndex(y),this.setAttribute("position",new qe(p,3)),this.setAttribute("normal",new qe(g,3)),this.setAttribute("uv",new qe(d,2));function E(){for(let U=0;U<e;U++)x(U);x(r===!1?e:0),A(),_()}function x(U){f=t.getPointAt(U/e,f);let C=a.normals[U],k=a.binormals[U];for(let D=0;D<=s;D++){let v=D/s*Math.PI*2,R=Math.sin(v),tt=-Math.cos(v);h.x=tt*C.x+R*k.x,h.y=tt*C.y+R*k.y,h.z=tt*C.z+R*k.z,h.normalize(),g.push(h.x,h.y,h.z),l.x=f.x+n*h.x,l.y=f.y+n*h.y,l.z=f.z+n*h.z,p.push(l.x,l.y,l.z)}}function _(){for(let U=1;U<=e;U++)for(let C=1;C<=s;C++){let k=(s+1)*(U-1)+(C-1),D=(s+1)*U+(C-1),v=(s+1)*U+C,R=(s+1)*(U-1)+C;y.push(k,D,R),y.push(D,v,R)}}function A(){for(let U=0;U<=e;U++)for(let C=0;C<=s;C++)u.x=U/e,u.y=C/s,d.push(u.x,u.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ig[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function vr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(uf(s))s.isRenderTargetTexture?(pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(uf(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Hn(i){let t={};for(let e=0;e<i.length;e++){let n=vr(i[e]);for(let s in n)t[s]=n[s]}return t}function uf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Lg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ku(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:De.workingColorSpace}var rp={clone:vr,merge:Hn},Ng=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bi=class extends ds{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ng,this.fragmentShader=Dg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vr(t.uniforms),this.uniformsGroups=Lg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Se().setHex(s.value);break;case"v2":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new an().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ee().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Be().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ql=class extends bi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ve=class extends ds{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jc,this.normalScale=new Qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Yl=class extends ds{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zl=class extends ds{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function qr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function _l(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ys=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break e}a=e.length;break n}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Jl=class extends Ys{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nu,endingEnd:nu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],h=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case iu:r=t,l=2*e-n;break;case su:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(h===void 0)switch(this.getSettings_().endingEnd){case iu:a=t,h=2*n-e;break;case su:a=1,h=n+s[1]-s[0];break;default:a=t-1,h=e}let u=(n-e)*.5,f=this.valueSize;this._weightPrev=u/(e-l),this._weightNext=u/(h-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=t*l,u=h-l,f=this._offsetPrev,p=this._offsetNext,g=this._weightPrev,d=this._weightNext,y=(n-e)/(s-e),E=y*y,x=E*y,_=-g*x+2*g*E-g*y,A=(1+g)*x+(-1.5-2*g)*E+(-.5+g)*y+1,U=(-1-d)*x+(1.5+d)*E+.5*y,C=d*x-d*E;for(let k=0;k!==l;++k)r[k]=_*a[f+k]+A*a[u+k]+U*a[h+k]+C*a[p+k];return r}},$l=class extends Ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=t*l,u=h-l,f=(n-e)/(s-e),p=1-f;for(let g=0;g!==l;++g)r[g]=a[u+g]*p+a[h+g]*f;return r}},Kl=class extends Ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},jl=class extends Ys{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=t*l,u=h-l,f=this.inTangents,p=this.outTangents;if(!f||!p){let y=(n-e)/(s-e),E=1-y;for(let x=0;x!==l;++x)r[x]=a[u+x]*E+a[h+x]*y;return r}let g=l*2,d=t-1;for(let y=0;y!==l;++y){let E=a[u+y],x=a[h+y],_=d*g+y*2,A=p[_],U=p[_+1],C=t*g+y*2,k=f[C],D=f[C+1],v=Og(n,e,A,k,s);r[y]=ap(v,E,U,D,x)}return r}};function ap(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Ug(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Og(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=ap(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let h=Ug(r,t,e,n,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-l/h))}return r}var ui=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qr(e,this.TimeBufferType),this.values=qr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qr(t.times,Array),values:qr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),_l(t.settings)&&(n.settings={inTangents:qr(t.settings.inTangents,Array),outTangents:qr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new jl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case $a:e=this.InterpolantFactoryMethodDiscrete;break;case Ll:e=this.InterpolantFactoryMethodLinear;break;case Ml:e=this.InterpolantFactoryMethodSmooth;break;case eu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return pe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $a;case this.InterpolantFactoryMethodLinear:return Ll;case this.InterpolantFactoryMethodSmooth:return Ml;case this.InterpolantFactoryMethodBezier:return eu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;_l(this.settings)&&(df(this.settings.inTangents,t),df(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;_l(this.settings)&&(ff(this.settings.inTangents,t),ff(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ve("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ve("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let h=n[l];if(typeof h=="number"&&isNaN(h)){ve("KeyframeTrack: Time is not a valid number.",this,l,h),t=!1;break}if(a!==null&&a>h){ve("KeyframeTrack: Out of order keys.",this,l,h,a),t=!1;break}a=h}if(s!==void 0&&Vm(s))for(let l=0,h=s.length;l!==h;++l){let u=s[l];if(isNaN(u)){ve("KeyframeTrack: Value is not a valid number.",this,l,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ml,r=t.length-1,a=1;for(let l=1;l<r;++l){let h=!1,u=t[l],f=t[l+1];if(u!==f&&(l!==1||u!==t[0]))if(s)h=!0;else{let p=l*n,g=p-n,d=p+n;for(let y=0;y!==n;++y){let E=e[p+y];if(E!==e[g+y]||E!==e[d+y]){h=!0;break}}}if(h){if(l!==a){t[a]=t[l];let p=l*n,g=a*n;for(let d=0;d!==n;++d)e[g+d]=e[p+d]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,h=a*n,u=0;u!==n;++u)e[h+u]=e[l+u];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,_l(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function df(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ff(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ui.prototype.ValueTypeName="";ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=Ll;var Zs=class extends ui{constructor(t,e,n){super(t,e,n)}};Zs.prototype.ValueTypeName="bool";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=$a;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ql=class extends ui{constructor(t,e,n,s){super(t,e,n,s)}};Ql.prototype.ValueTypeName="color";var tc=class extends ui{constructor(t,e,n,s){super(t,e,n,s)}};tc.prototype.ValueTypeName="number";var ec=class extends Ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=(n-e)/(s-e),u=t*l;for(let f=u+l;u!==f;u+=4)oi.slerpFlat(r,0,a,u-l,a,u,h);return r}},uo=class extends ui{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ec(this.times,this.values,this.getValueSize(),t)}};uo.prototype.ValueTypeName="quaternion";uo.prototype.InterpolantFactoryMethodSmooth=void 0;var Js=class extends ui{constructor(t,e,n){super(t,e,n)}};Js.prototype.ValueTypeName="string";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=$a;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;var nc=class extends ui{constructor(t,e,n,s){super(t,e,n,s)}};nc.prototype.ValueTypeName="vector";var ic=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,h,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){l++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,l),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),h?h(f):f},this.setURLModifier=function(f){return h=f,this},this.addHandler=function(f,p){return u.push(f,p),this},this.removeHandler=function(f){let p=u.indexOf(f);return p!==-1&&u.splice(p,2),this},this.getHandler=function(f){for(let p=0,g=u.length;p<g;p+=2){let d=u[p],y=u[p+1];if(d.global&&(d.lastIndex=0),d.test(f))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},op=new ic,sc=class{constructor(t){this.manager=t!==void 0?t:op,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};sc.DEFAULT_MATERIAL_NAME="__DEFAULT";var fo=class extends Mn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},aa=class extends fo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},tu=new Be,pf=new G,mf=new G,rc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qt(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qs,this._frameExtents=new Qt(1,1),this._viewportCount=1,this._viewports=[new an(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;pf.setFromMatrixPosition(t.matrixWorld),e.position.copy(pf),mf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(mf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){tu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(tu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,h=s?s.x/r.x:0,u=s?s.y/r.y:0;t.coordinateSystem===Kr||t.reversedDepth?e.set(.5*a,0,0,.5*a+h,0,.5*l,0,.5*l+u,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+h,0,.5*l,0,.5*l+u,0,0,.5,.5,0,0,0,1),e.multiply(tu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},yl=new G,vl=new oi,Wi=new G,po=class extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(yl,vl,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yl,vl,Wi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(yl,vl,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yl,vl,Wi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Gs=new G,gf=new Qt,xf=new Qt,Wn=class extends po{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qr*2*Math.atan(Math.tan(qa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gs.x,Gs.y).multiplyScalar(-t/Gs.z),Gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gs.x,Gs.y).multiplyScalar(-t/Gs.z)}getViewSize(t,e){return this.getViewBounds(t,gf,xf),e.subVectors(xf,gf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/h,e-=a.offsetY*n/u,s*=a.width/h,n*=a.height/u}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var mo=class extends po{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,l-=f*this.view.offsetY,h=l-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ru=class extends rc{constructor(){super(new mo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oa=class extends fo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.target=new Mn,this.shadow=new ru}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Yr=-90,Zr=1,la=class extends Mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wn(Yr,Zr,t,e);s.layers=this.layers,this.add(s);let r=new Wn(Yr,Zr,t,e);r.layers=this.layers,this.add(r);let a=new Wn(Yr,Zr,t,e);a.layers=this.layers,this.add(a);let l=new Wn(Yr,Zr,t,e);l.layers=this.layers,this.add(l);let h=new Wn(Yr,Zr,t,e);h.layers=this.layers,this.add(h);let u=new Wn(Yr,Zr,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,h]=e;for(let u of e)this.remove(u);if(t===yi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===Kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,h,u,f]=this.children,p=t.getRenderTarget(),g=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let E=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),n.texture.mipmapsAutoUpdate=E,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(p,g,d),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},ac=class extends Wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var zu="\\[\\]\\.:\\/",Fg=new RegExp("["+zu+"]","g"),Hu="[^"+zu+"]",Bg="[^"+zu.replace("\\.","")+"]",kg=/((?:WC+[\/:])*)/.source.replace("WC",Hu),zg=/(WCOD+)?/.source.replace("WCOD",Bg),Hg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hu),Gg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hu),Vg=new RegExp("^"+kg+zg+Hg+Gg+"$"),Wg=["material","materials","bones","map"],au=class{constructor(t,e,n){let s=n||tn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},tn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Fg,"")}static parseTrackName(t){let e=Vg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Wg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let h=n(l.children);if(h)return h}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){pe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===u){u=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[s];if(a===void 0){let u=e.nodeName;ve("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tn.Composite=au;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qv=new Float32Array(1);var _f=new Be,go=class{constructor(t,e,n=0,s=1/0){this.ray=new Ws(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ea,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ve("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return _f.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_f),this}intersectObject(t,e=!0,n=[]){return ou(t,this,n,e),n.sort(yf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)ou(t[s],this,n,e);return n.sort(yf),n}};function yf(i,t){return i.distance-t.distance}function ou(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)ou(r[a],t,e,!0)}}var ca=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Pe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Pe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var lu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var xo=class extends Ni{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Gu(i,t,e,n){let s=Xg(n);switch(e){case Au:return i*t;case mc:return i*t/s.components*s.byteLength;case gc:return i*t/s.components*s.byteLength;case Qs:return i*t*2/s.components*s.byteLength;case xc:return i*t*2/s.components*s.byteLength;case Ru:return i*t*3/s.components*s.byteLength;case Fi:return i*t*4/s.components*s.byteLength;case _c:return i*t*4/s.components*s.byteLength;case vo:case Mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bo:case So:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vc:case bc:return Math.max(i,16)*Math.max(t,8)/4;case yc:case Mc:return Math.max(i,8)*Math.max(t,8)/2;case Sc:case Ec:case Tc:case Ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wc:case Eo:case Rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Dc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Oc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case kc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case zc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Hc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Gc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Vc:case Wc:case Xc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case qc:case Yc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case wo:case Zc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xg(i){switch(i){case jn:case Su:return{byteLength:1,components:1};case fa:case Eu:case Oi:return{byteLength:2,components:1};case fc:case pc:return{byteLength:2,components:4};case Ui:case dc:case Si:return{byteLength:4,components:1};case wu:case Tu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:oc}}));typeof window<"u"&&(window.__THREE__?pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=oc);function Cp(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function qg(i){let t=new WeakMap;function e(l,h){let u=l.array,f=l.usage,p=u.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,u,f),l.onUploadCallback();let d;if(u instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)d=i.HALF_FLOAT;else if(u instanceof Uint16Array)l.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=i.SHORT;else if(u instanceof Uint32Array)d=i.UNSIGNED_INT;else if(u instanceof Int32Array)d=i.INT;else if(u instanceof Int8Array)d=i.BYTE;else if(u instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,h,u){let f=h.array,p=h.updateRanges;if(i.bindBuffer(u,l),p.length===0)i.bufferSubData(u,0,f);else{p.sort((d,y)=>d.start-y.start);let g=0;for(let d=1;d<p.length;d++){let y=p[g],E=p[d];E.start<=y.start+y.count+1?y.count=Math.max(y.count,E.start+E.count-y.start):(++g,p[g]=E)}p.length=g+1;for(let d=0,y=p.length;d<y;d++){let E=p[d];i.bufferSubData(u,E.start*f.BYTES_PER_ELEMENT,f,E.start,E.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(i.deleteBuffer(h.buffer),t.delete(l))}function a(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,h),u.version=l.version}}return{get:s,remove:r,update:a}}var Yg=`#ifdef USE_ALPHAHASH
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
#endif`,$g=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kg=`#ifdef USE_ALPHATEST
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
#endif`,$0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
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
}`,$x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kx=`uniform samplerCube tCube;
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
}`,Ie={alphahash_fragment:Yg,alphahash_pars_fragment:Zg,alphamap_fragment:Jg,alphamap_pars_fragment:$g,alphatest_fragment:Kg,alphatest_pars_fragment:jg,aomap_fragment:Qg,aomap_pars_fragment:t0,batching_pars_vertex:e0,batching_vertex:n0,begin_vertex:i0,beginnormal_vertex:s0,bsdfs:r0,iridescence_fragment:a0,bumpmap_pars_fragment:o0,clipping_planes_fragment:l0,clipping_planes_pars_fragment:c0,clipping_planes_pars_vertex:h0,clipping_planes_vertex:u0,color_fragment:d0,color_pars_fragment:f0,color_pars_vertex:p0,color_vertex:m0,common:g0,defaultnormal_vertex:x0,displacementmap_pars_vertex:_0,displacementmap_vertex:y0,emissivemap_fragment:v0,emissivemap_pars_fragment:M0,colorspace_fragment:b0,colorspace_pars_fragment:S0,envmap_fragment:E0,envmap_common_pars_fragment:w0,envmap_pars_fragment:T0,envmap_pars_vertex:A0,envmap_physical_pars_fragment:B0,envmap_vertex:R0,fog_vertex:C0,fog_pars_vertex:P0,fog_fragment:I0,fog_pars_fragment:L0,gradientmap_pars_fragment:N0,lightmap_pars_fragment:D0,lights_lambert_fragment:U0,lights_lambert_pars_fragment:O0,lights_pars_begin:F0,lights_toon_fragment:k0,lights_toon_pars_fragment:z0,lights_phong_fragment:H0,lights_phong_pars_fragment:G0,lights_physical_fragment:V0,lights_physical_pars_fragment:W0,lights_fragment_begin:X0,lights_fragment_maps:q0,lights_fragment_end:Y0,lightprobes_pars_fragment:Z0,logdepthbuf_fragment:J0,logdepthbuf_pars_fragment:$0,logdepthbuf_pars_vertex:K0,logdepthbuf_vertex:j0,map_fragment:Q0,map_pars_fragment:tx,map_particle_fragment:ex,map_particle_pars_fragment:nx,metalnessmap_fragment:ix,metalnessmap_pars_fragment:sx,morphinstance_vertex:rx,morphcolor_vertex:ax,morphnormal_vertex:ox,morphtarget_pars_vertex:lx,morphtarget_vertex:cx,normal_fragment_begin:hx,normal_fragment_maps:ux,normal_pars_fragment:dx,normal_pars_vertex:fx,normal_vertex:px,normalmap_pars_fragment:mx,clearcoat_normal_fragment_begin:gx,clearcoat_normal_fragment_maps:xx,clearcoat_pars_fragment:_x,iridescence_pars_fragment:yx,opaque_fragment:vx,packing:Mx,premultiplied_alpha_fragment:bx,project_vertex:Sx,dithering_fragment:Ex,dithering_pars_fragment:wx,roughnessmap_fragment:Tx,roughnessmap_pars_fragment:Ax,shadowmap_pars_fragment:Rx,shadowmap_pars_vertex:Cx,shadowmap_vertex:Px,shadowmask_pars_fragment:Ix,skinbase_vertex:Lx,skinning_pars_vertex:Nx,skinning_vertex:Dx,skinnormal_vertex:Ux,specularmap_fragment:Ox,specularmap_pars_fragment:Fx,tonemapping_fragment:Bx,tonemapping_pars_fragment:kx,transmission_fragment:zx,transmission_pars_fragment:Hx,uv_pars_fragment:Gx,uv_pars_vertex:Vx,uv_vertex:Wx,worldpos_vertex:Xx,background_vert:qx,background_frag:Yx,backgroundCube_vert:Zx,backgroundCube_frag:Jx,cube_vert:$x,cube_frag:Kx,depth_vert:jx,depth_frag:Qx,distance_vert:t_,distance_frag:e_,equirect_vert:n_,equirect_frag:i_,linedashed_vert:s_,linedashed_frag:r_,meshbasic_vert:a_,meshbasic_frag:o_,meshlambert_vert:l_,meshlambert_frag:c_,meshmatcap_vert:h_,meshmatcap_frag:u_,meshnormal_vert:d_,meshnormal_frag:f_,meshphong_vert:p_,meshphong_frag:m_,meshphysical_vert:g_,meshphysical_frag:x_,meshtoon_vert:__,meshtoon_frag:y_,points_vert:v_,points_frag:M_,shadow_vert:b_,shadow_frag:S_,sprite_vert:E_,sprite_frag:w_},Jt={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ee}},envmap:{envMap:{value:null},envMapRotation:{value:new Ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ee},normalScale:{value:new Qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0},uvTransform:{value:new Ee}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new Qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}}},$i={basic:{uniforms:Hn([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:Hn([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,Jt.lights,{emissive:{value:new Se(0)},envMapIntensity:{value:1}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:Hn([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,Jt.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:Hn([Jt.common,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.roughnessmap,Jt.metalnessmap,Jt.fog,Jt.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:Hn([Jt.common,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.gradientmap,Jt.fog,Jt.lights,{emissive:{value:new Se(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:Hn([Jt.common,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:Hn([Jt.points,Jt.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:Hn([Jt.common,Jt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:Hn([Jt.common,Jt.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:Hn([Jt.common,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:Hn([Jt.sprite,Jt.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ee}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distance:{uniforms:Hn([Jt.common,Jt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distance_vert,fragmentShader:Ie.distance_frag},shadow:{uniforms:Hn([Jt.lights,Jt.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};$i.physical={uniforms:Hn([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ee},clearcoatNormalScale:{value:new Qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ee},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ee},transmissionSamplerSize:{value:new Qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ee},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ee},anisotropyVector:{value:new Qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ee}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};var $c={r:0,b:0,g:0},T_=new Be,Pp=new Ee;Pp.set(-1,0,0,0,1,0,0,0,1);function A_(i,t,e,n,s,r){let a=new Se(0),l=s===!0?0:1,h,u,f=null,p=0,g=null;function d(A){let U=A.isScene===!0?A.background:null;if(U&&U.isTexture){let C=A.backgroundBlurriness>0;U=t.get(U,C)}return U}function y(A){let U=!1,C=d(A);C===null?x(a,l):C&&C.isColor&&(x(C,1),U=!0);let k=i.xr.getEnvironmentBlendMode();k==="additive"?e.buffers.color.setClear(0,0,0,1,r):k==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||U)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(A,U){let C=d(U);C&&C.isCubeTexture?(u===void 0&&(u=new oe(new Di(1,1,1),new bi({name:"BackgroundCubeMaterial",uniforms:vr($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(k,D,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=C,u.material.uniforms.backgroundBlurriness.value=U.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(T_.makeRotationFromEuler(U.backgroundRotation)).transpose(),C.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Pp),u.material.toneMapped=De.getTransfer(C.colorSpace)!==Ge,(f!==C||p!==C.version||g!==i.toneMapping)&&(u.material.needsUpdate=!0,f=C,p=C.version,g=i.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(h===void 0&&(h=new oe(new ps(2,2),new bi({name:"BackgroundMaterial",uniforms:vr($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:js,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=C,h.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,h.material.toneMapped=De.getTransfer(C.colorSpace)!==Ge,C.matrixAutoUpdate===!0&&C.updateMatrix(),h.material.uniforms.uvTransform.value.copy(C.matrix),(f!==C||p!==C.version||g!==i.toneMapping)&&(h.material.needsUpdate=!0,f=C,p=C.version,g=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null))}function x(A,U){A.getRGB($c,ku(i)),e.buffers.color.setClear($c.r,$c.g,$c.b,U,r)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(A,U=1){a.set(A),l=U,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,x(a,l)},render:y,addToRenderList:E,dispose:_}}function R_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=g(null),r=s,a=!1;function l(J,et,lt,q,ct){let dt=!1,at=p(J,q,lt,et);r!==at&&(r=at,u(r.object)),dt=d(J,q,lt,ct),dt&&y(J,q,lt,ct),ct!==null&&t.update(ct,i.ELEMENT_ARRAY_BUFFER),(dt||a)&&(a=!1,C(J,et,lt,q),ct!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(ct).buffer))}function h(){return i.createVertexArray()}function u(J){return i.bindVertexArray(J)}function f(J){return i.deleteVertexArray(J)}function p(J,et,lt,q){let ct=q.wireframe===!0,dt=n[et.id];dt===void 0&&(dt={},n[et.id]=dt);let at=J.isInstancedMesh===!0?J.id:0,wt=dt[at];wt===void 0&&(wt={},dt[at]=wt);let ut=wt[lt.id];ut===void 0&&(ut={},wt[lt.id]=ut);let Mt=ut[ct];return Mt===void 0&&(Mt=g(h()),ut[ct]=Mt),Mt}function g(J){let et=[],lt=[],q=[];for(let ct=0;ct<e;ct++)et[ct]=0,lt[ct]=0,q[ct]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:et,enabledAttributes:lt,attributeDivisors:q,object:J,attributes:{},index:null}}function d(J,et,lt,q){let ct=r.attributes,dt=et.attributes,at=0,wt=lt.getAttributes();for(let ut in wt)if(wt[ut].location>=0){let Et=ct[ut],ie=dt[ut];if(ie===void 0&&(ut==="instanceMatrix"&&J.instanceMatrix&&(ie=J.instanceMatrix),ut==="instanceColor"&&J.instanceColor&&(ie=J.instanceColor)),Et===void 0||Et.attribute!==ie||ie&&Et.data!==ie.data)return!0;at++}return r.attributesNum!==at||r.index!==q}function y(J,et,lt,q){let ct={},dt=et.attributes,at=0,wt=lt.getAttributes();for(let ut in wt)if(wt[ut].location>=0){let Et=dt[ut];Et===void 0&&(ut==="instanceMatrix"&&J.instanceMatrix&&(Et=J.instanceMatrix),ut==="instanceColor"&&J.instanceColor&&(Et=J.instanceColor));let ie={};ie.attribute=Et,Et&&Et.data&&(ie.data=Et.data),ct[ut]=ie,at++}r.attributes=ct,r.attributesNum=at,r.index=q}function E(){let J=r.newAttributes;for(let et=0,lt=J.length;et<lt;et++)J[et]=0}function x(J){_(J,0)}function _(J,et){let lt=r.newAttributes,q=r.enabledAttributes,ct=r.attributeDivisors;lt[J]=1,q[J]===0&&(i.enableVertexAttribArray(J),q[J]=1),ct[J]!==et&&(i.vertexAttribDivisor(J,et),ct[J]=et)}function A(){let J=r.newAttributes,et=r.enabledAttributes;for(let lt=0,q=et.length;lt<q;lt++)et[lt]!==J[lt]&&(i.disableVertexAttribArray(lt),et[lt]=0)}function U(J,et,lt,q,ct,dt,at){at===!0?i.vertexAttribIPointer(J,et,lt,ct,dt):i.vertexAttribPointer(J,et,lt,q,ct,dt)}function C(J,et,lt,q){E();let ct=q.attributes,dt=lt.getAttributes(),at=et.defaultAttributeValues;for(let wt in dt){let ut=dt[wt];if(ut.location>=0){let Mt=ct[wt];if(Mt===void 0&&(wt==="instanceMatrix"&&J.instanceMatrix&&(Mt=J.instanceMatrix),wt==="instanceColor"&&J.instanceColor&&(Mt=J.instanceColor)),Mt!==void 0){let Et=Mt.normalized,ie=Mt.itemSize,Me=t.get(Mt);if(Me===void 0)continue;let xt=Me.buffer,Yt=Me.type,te=Me.bytesPerElement,Vt=Yt===i.INT||Yt===i.UNSIGNED_INT||Mt.gpuType===dc;if(Mt.isInterleavedBufferAttribute){let It=Mt.data,ye=It.isInterleavedBuffer===!0?It.stride:It.itemSize,cn=Mt.offset;if(It.isInstancedInterleavedBuffer||It.isInstancedBufferAttribute){for(let Kt=0;Kt<ut.locationSize;Kt++)_(ut.location+Kt,It.meshPerAttribute);J.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=It.meshPerAttribute*It.count)}else for(let Kt=0;Kt<ut.locationSize;Kt++)x(ut.location+Kt);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let Kt=0;Kt<ut.locationSize;Kt++)U(ut.location+Kt,ie/ut.locationSize,Yt,Et,ye*te,(cn+ie/ut.locationSize*Kt)*te,Vt)}else{if(Mt.isInstancedBufferAttribute){for(let It=0;It<ut.locationSize;It++)_(ut.location+It,Mt.meshPerAttribute);J.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let It=0;It<ut.locationSize;It++)x(ut.location+It);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let It=0;It<ut.locationSize;It++)U(ut.location+It,ie/ut.locationSize,Yt,Et,ie*te,ie/ut.locationSize*It*te,Vt)}}else if(at!==void 0){let Et=at[wt];if(Et!==void 0)switch(Et.length){case 2:i.vertexAttrib2fv(ut.location,Et);break;case 3:i.vertexAttrib3fv(ut.location,Et);break;case 4:i.vertexAttrib4fv(ut.location,Et);break;default:i.vertexAttrib1fv(ut.location,Et)}}}}A()}function k(){tt();for(let J in n){let et=n[J];for(let lt in et){let q=et[lt];for(let ct in q){let dt=q[ct];for(let at in dt)f(dt[at].object),delete dt[at];delete q[ct]}}delete n[J]}}function D(J){if(n[J.id]===void 0)return;let et=n[J.id];for(let lt in et){let q=et[lt];for(let ct in q){let dt=q[ct];for(let at in dt)f(dt[at].object),delete dt[at];delete q[ct]}}delete n[J.id]}function v(J){for(let et in n){let lt=n[et];for(let q in lt){let ct=lt[q];if(ct[J.id]===void 0)continue;let dt=ct[J.id];for(let at in dt)f(dt[at].object),delete dt[at];delete ct[J.id]}}}function R(J){for(let et in n){let lt=n[et],q=J.isInstancedMesh===!0?J.id:0,ct=lt[q];if(ct!==void 0){for(let dt in ct){let at=ct[dt];for(let wt in at)f(at[wt].object),delete at[wt];delete ct[dt]}delete lt[q],Object.keys(lt).length===0&&delete n[et]}}}function tt(){X(),a=!0,r!==s&&(r=s,u(r.object))}function X(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:tt,resetDefaultState:X,dispose:k,releaseStatesOfGeometry:D,releaseStatesOfObject:R,releaseStatesOfProgram:v,initAttributes:E,enableAttribute:x,disableUnusedAttributes:A}}function C_(i,t,e){let n;function s(h){n=h}function r(h,u){i.drawArrays(n,h,u),e.update(u,n,1)}function a(h,u,f){f!==0&&(i.drawArraysInstanced(n,h,u,f),e.update(u,n,f))}function l(h,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,u,0,f);let g=0;for(let d=0;d<f;d++)g+=u[d];e.update(g,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function P_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Fi&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(v){let R=v===Oi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==jn&&v!==Si&&!R&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",f=h(u);f!==u&&(pe("WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),g=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&pe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),U=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),k=i.getParameter(i.MAX_SAMPLES),D=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:g,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:y,maxTextureSize:E,maxCubemapSize:x,maxAttributes:_,maxVertexUniforms:A,maxVaryings:U,maxFragmentUniforms:C,maxSamples:k,samples:D}}function I_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ri,l=new Ee,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(p,g){let d=p.length!==0||g||n!==0||s;return s=g,n=p.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,g){e=f(p,g,0)},this.setState=function(p,g,d){let y=p.clippingPlanes,E=p.clipIntersection,x=p.clipShadows,_=i.get(p);if(!s||y===null||y.length===0||r&&!x)r?f(null):u();else{let A=r?0:n,U=A*4,C=_.clippingState||null;h.value=C,C=f(y,g,U,d);for(let k=0;k!==U;++k)C[k]=e[k];_.clippingState=C,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=A}};function u(){h.value!==e&&(h.value=e,h.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(p,g,d,y){let E=p!==null?p.length:0,x=null;if(E!==0){if(x=h.value,y!==!0||x===null){let _=d+E*4,A=g.matrixWorldInverse;l.getNormalMatrix(A),(x===null||x.length<_)&&(x=new Float32Array(_));for(let U=0,C=d;U!==E;++U,C+=4)a.copy(p[U]).applyMatrix4(A,l),a.normal.toArray(x,C),x[C+3]=a.constant}h.value=x,h.needsUpdate=!0}return t.numPlanes=E,t.numIntersection=0,x}}var Ro=class extends li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ao(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Di(5,5,5),r=new bi({name:"CubemapFromEquirect",uniforms:vr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:gr});r.uniforms.tEquirect.value=e;let a=new oe(s,r),l=e.minFilter;return e.minFilter===gs&&(e.minFilter=Xn),new la(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},lp=256,L_=3,N_=20,Ip=256,Lp=16,D_=3,U_=new G,O_=new Se,ga=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new la(1,10,null),this._boxMesh=new oe(new Di(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=U_}=r,h=this._renderer;this._setSize(a);let u=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let p=h.autoClear,g=h.autoClearColor,d=h.autoClearDepth,y=h.autoClearStencil,E=t.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,E===null&&(t.background=h.getClearColor(O_));let x=new la(n,s,f);return x.position.copy(l),x.update(h,t),h.autoClear=p,h.autoClearColor=g,h.autoClearDepth=d,h.autoClearStencil=y,t.background=E,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(u,e)),this._applyPMREM(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=up(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(lp,Uu(t))}_fromTexture(t,e){t.mapping===_r||t.mapping===da?this._setSize(t.image.length===0?lp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=cp(t,!1,!1),n=Math.log2(t)-L_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=cp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===_r||t.mapping===da?(this._cubemapMaterial===null&&(this._cubemapMaterial=up()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=F_(),this._integrationMaterial=B_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Lp);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-D_)r.roughness.value=l,this._renderCube(t,a,this._integrationMaterial);else{let h=l>0?Math.log2(e)+.5*Math.log2(6/(Ip*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=h,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=k_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function cp(i,t,e){return new Ro(i,{minFilter:gs,generateMipmaps:t,type:Oi,colorSpace:Ka,depthBuffer:e})}function Co(i,t,e){return new bi({name:i,uniforms:t,vertexShader:Ie.cube_vert,fragmentShader:e,side:Rn,blending:gr,depthTest:!1,depthWrite:!1})}function F_(){return Co("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ip}u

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
	`)}function B_(){return Co("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Lp}},`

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
	`)}function k_(){return Co("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function hp(){return Co("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function up(){return Co("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function z_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(g,d=!1){return g==null?null:d?a(g):r(g)}function r(g){if(g&&g.isTexture){let d=g.mapping;if(d===cc||d===hc)if(t.has(g)){let y=t.get(g).texture;return l(y,g.mapping)}else{let y=g.image;if(y&&y.height>0){let E=new Ro(y.height);return E.fromEquirectangularTexture(i,g),t.set(g,E),g.addEventListener("dispose",u),l(E.texture,g.mapping)}else return null}}return g}function a(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){let d=g.mapping,y=d===cc||d===hc,E=d===_r||d===da;if(y||E){let x=e.get(g),_=x!==void 0?x.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==_)return n===null&&(n=new ga(i)),x=y?n.fromEquirectangular(g,x):n.fromCubemap(g,x),x.texture.pmremVersion=g.pmremVersion,e.set(g,x),x.texture;if(x!==void 0)return x.texture;{let A=g.image;return y&&A&&A.height>0||E&&A&&h(A)?(n===null&&(n=new ga(i)),x=y?n.fromEquirectangular(g):n.fromCubemap(g),x.texture.pmremVersion=g.pmremVersion,e.set(g,x),g.addEventListener("dispose",f),x.texture):null}}}return g}function l(g,d){return d===cc?g.mapping=_r:d===hc&&(g.mapping=da),g}function h(g){let d=0,y=6;for(let E=0;E<y;E++)g[E]!==void 0&&d++;return d===y}function u(g){let d=g.target;d.removeEventListener("dispose",u);let y=t.get(d);y!==void 0&&(t.delete(d),y.dispose())}function f(g){let d=g.target;d.removeEventListener("dispose",f);let y=e.get(d);y!==void 0&&(e.delete(d),y.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function H_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Xa("WebGLRenderer: "+n+" extension not supported."),s}}}function G_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(y=>delete s[y]);function l(y){h(y.target)}function h(y){y.index!==null&&t.remove(y.index);for(let x in y.attributes)t.remove(y.attributes[x]);y.removeEventListener("dispose",l),delete s[y.id],a.unregister(y);let E=r.get(y);E&&(t.remove(E),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,e.memory.geometries--}function u(y,E){return s[E.id]!==void 0||(E.addEventListener("dispose",l),s[E.id]=new WeakRef(E),a.register(E,E.id,E),e.memory.geometries++),E}function f(y){let E=y.attributes;for(let x in E)t.update(E[x],i.ARRAY_BUFFER)}function p(y){let E=y.index,x=y.attributes.position,_=0;if(x===void 0)return;let A=E!==null?E.array.length:x.array.length/3-1,U=x.count>=65535?no:eo,C=new U(Math.ceil(A/3)*6,1),k=C.array;if(E!==null){let v=E.array;_=E.version;for(let R=0,tt=0;R<A;R+=3){let X=v[R+0],J=v[R+1],et=v[R+2];k[tt++]=X,k[tt++]=J,k[tt++]=J,k[tt++]=et,k[tt++]=et,k[tt++]=X}}else{_=x.version;for(let v=0,R=0;v<A;v+=3){let tt=v+0,X=v+1,J=v+2;k[R++]=tt,k[R++]=X,k[R++]=X,k[R++]=J,k[R++]=J,k[R++]=tt}}C.version=_;let D=r.get(y);D&&t.remove(D),r.set(y,C)}function g(y){let E=r.get(y);if(E){let x=y.index;x!==null&&E.version<x.version&&p(y)}else p(y);return r.get(y)}function d(){for(let y in s){let E=s[y].deref();E!==void 0&&h(E)}}return{get:u,update:f,getWireframeAttribute:g,dispose:d}}function V_(i,t,e){let n;function s(p){n=p}let r,a;function l(p){r=p.type,a=p.bytesPerElement}function h(p,g){i.drawElements(n,g,r,p*a),e.update(g,n,1)}function u(p,g,d){d!==0&&(i.drawElementsInstanced(n,g,r,p*a,d),e.update(g,n,d))}function f(p,g,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,r,p,0,d);let E=0;for(let x=0;x<d;x++)E+=g[x];e.update(E,n,1)}this.setMode=s,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function W_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:ve("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function X_(i,t,e){let n=new WeakMap,s=new an;function r(a,l,h){let u=a.morphTargetInfluences,f=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,p=f!==void 0?f.length:0,g=n.get(l);if(g===void 0||g.count!==p){let tt=function(){v.dispose(),n.delete(l),l.removeEventListener("dispose",tt)};g!==void 0&&g.texture.dispose();let d=l.morphAttributes.position!==void 0,y=l.morphAttributes.normal!==void 0,E=l.morphAttributes.color!==void 0,x=l.morphAttributes.position||[],_=l.morphAttributes.normal||[],A=l.morphAttributes.color||[],U=0;d===!0&&(U=1),y===!0&&(U=2),E===!0&&(U=3);let C=l.attributes.position.count*U,k=1;C>t.maxTextureSize&&(k=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);let D=new Float32Array(C*k*4*p),v=new to(D,C,k,p);v.type=Si,v.needsUpdate=!0;let R=U*4;for(let X=0;X<p;X++){let J=x[X],et=_[X],lt=A[X],q=C*k*4*X;for(let ct=0;ct<J.count;ct++){let dt=ct*R;d===!0&&(s.fromBufferAttribute(J,ct),D[q+dt+0]=s.x,D[q+dt+1]=s.y,D[q+dt+2]=s.z,D[q+dt+3]=0),y===!0&&(s.fromBufferAttribute(et,ct),D[q+dt+4]=s.x,D[q+dt+5]=s.y,D[q+dt+6]=s.z,D[q+dt+7]=0),E===!0&&(s.fromBufferAttribute(lt,ct),D[q+dt+8]=s.x,D[q+dt+9]=s.y,D[q+dt+10]=s.z,D[q+dt+11]=lt.itemSize===4?s.w:1)}}g={count:p,texture:v,size:new Qt(C,k)},n.set(l,g),l.addEventListener("dispose",tt)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let E=0;E<u.length;E++)d+=u[E];let y=l.morphTargetsRelative?1:1-d;h.getUniforms().setValue(i,"morphTargetBaseInfluence",y),h.getUniforms().setValue(i,"morphTargetInfluences",u)}h.getUniforms().setValue(i,"morphTargetsTexture",g.texture,e),h.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:r}}function q_(i,t,e,n,s){let r=new WeakMap;function a(u){let f=s.render.frame,p=u.geometry,g=t.get(u,p);if(r.get(g)!==f&&(t.update(g),r.set(g,f)),u.isInstancedMesh&&(u.hasEventListener("dispose",h)===!1&&u.addEventListener("dispose",h),r.get(u)!==f&&(e.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,i.ARRAY_BUFFER),r.set(u,f))),u.isSkinnedMesh){let d=u.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return g}function l(){r=new WeakMap}function h(u){let f=u.target;f.removeEventListener("dispose",h),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:l}}var Y_={[gu]:"LINEAR_TONE_MAPPING",[xu]:"REINHARD_TONE_MAPPING",[_u]:"CINEON_TONE_MAPPING",[_o]:"ACES_FILMIC_TONE_MAPPING",[vu]:"AGX_TONE_MAPPING",[Mu]:"NEUTRAL_TONE_MAPPING",[yu]:"CUSTOM_TONE_MAPPING"};function Z_(i,t,e,n,s,r){let a=new li(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,h=null,u=null,f=new An;f.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new qe([0,2,0,0,2,0],2));let p=new ql({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new oe(f,p),d=new mo(-1,1,1,-1,0,1),y=null,E=null,x=!1,_,A=null,U=[],C=!1;this.setSize=function(k,D){a.setSize(k,D),l!==null&&l.setSize(k,D),h!==null&&h.setSize(k,D);for(let v=0;v<U.length;v++){let R=U[v];R.setSize&&R.setSize(k,D)}},this.setEffects=function(k){U=k,C=U.length>0&&U[0].isRenderPass===!0;let D=a.width,v=a.height;U.length>0&&l===null&&(l=new li(D,v,{type:Oi,depthBuffer:!1,stencilBuffer:!1}),h=new li(D,v,{type:Oi,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&U.some(tt=>tt.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&u===null&&(u=new fs(D,v),r===!0&&(u.format=xs,u.type=yr)),a.dispose(),a.depthTexture=R?u:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let tt=0;tt<U.length;tt++){let X=U[tt];X.setSize&&X.setSize(D,v),R&&X.needsDepthTexture===!0&&X.setDepthTexture&&X.setDepthTexture(u)}},this.begin=function(k,D){if(x||k.toneMapping===Zi&&U.length===0)return!1;if(A=D,D!==null){let v=D.width,R=D.height;(a.width!==v||a.height!==R)&&this.setSize(v,R)}return C===!1&&k.setRenderTarget(a),_=k.toneMapping,k.toneMapping=Zi,!0},this.hasRenderPass=function(){return C},this.end=function(k,D){k.toneMapping=_,x=!0;let v=a,R=l;for(let tt=0;tt<U.length;tt++){let X=U[tt];X.enabled!==!1&&(X.render(k,R,v,D),X.needsSwap!==!1&&(v=R,R=R===l?h:l))}if(y!==k.outputColorSpace||E!==k.toneMapping){y=k.outputColorSpace,E=k.toneMapping,p.defines={},De.getTransfer(y)===Ge&&(p.defines.SRGB_TRANSFER="");let tt=Y_[E];tt&&(p.defines[tt]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=v.texture,k.setRenderTarget(A),k.render(g,d),A=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),f.dispose(),p.dispose()}}var Np=new qn,Dp=new fs(1,1),Up=new oo(1),Op=new to,Fp=new Ul,Bp=new ao,dp=[],fp=[],pp=new Float32Array(16),mp=new Float32Array(9),gp=new Float32Array(4);function xa(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=dp[s];if(r===void 0&&(r=new Float32Array(s),dp[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function bn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Sn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Qc(i,t){let e=fp[t];e===void 0&&(e=new Int32Array(t),fp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function J_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function $_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;i.uniform2fv(this.addr,t),Sn(e,t)}}function K_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(bn(e,t))return;i.uniform3fv(this.addr,t),Sn(e,t)}}function j_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;i.uniform4fv(this.addr,t),Sn(e,t)}}function Q_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Sn(e,t)}else{if(bn(e,n))return;gp.set(n),i.uniformMatrix2fv(this.addr,!1,gp),Sn(e,n)}}function ty(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Sn(e,t)}else{if(bn(e,n))return;mp.set(n),i.uniformMatrix3fv(this.addr,!1,mp),Sn(e,n)}}function ey(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Sn(e,t)}else{if(bn(e,n))return;pp.set(n),i.uniformMatrix4fv(this.addr,!1,pp),Sn(e,n)}}function ny(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function iy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;i.uniform2iv(this.addr,t),Sn(e,t)}}function sy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(bn(e,t))return;i.uniform3iv(this.addr,t),Sn(e,t)}}function ry(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;i.uniform4iv(this.addr,t),Sn(e,t)}}function ay(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function oy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;i.uniform2uiv(this.addr,t),Sn(e,t)}}function ly(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(bn(e,t))return;i.uniform3uiv(this.addr,t),Sn(e,t)}}function cy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;i.uniform4uiv(this.addr,t),Sn(e,t)}}function th(i){return i.version===0&&(i.compareFunction=Iu,i.needsUpdate=!0),i}function hy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=th(Dp):r=Np,e.setTexture2D(t||r,s)}function uy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Fp,s)}function dy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=th(Up):r=Bp,e.setTextureCube(t||r,s)}function fy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Op,s)}function py(i){switch(i){case 5126:return J_;case 35664:return $_;case 35665:return K_;case 35666:return j_;case 35674:return Q_;case 35675:return ty;case 35676:return ey;case 5124:case 35670:return ny;case 35667:case 35671:return iy;case 35668:case 35672:return sy;case 35669:case 35673:return ry;case 5125:return ay;case 36294:return oy;case 36295:return ly;case 36296:return cy;case 35678:case 36198:case 36298:case 36306:case 35682:return hy;case 35679:case 36299:case 36307:return uy;case 35680:case 36300:case 36308:case 36293:return dy;case 36289:case 36303:case 36311:case 36292:return fy}}function my(i,t){i.uniform1fv(this.addr,t)}function gy(i,t){let e=xa(t,this.size,2);i.uniform2fv(this.addr,e)}function xy(i,t){let e=xa(t,this.size,3);i.uniform3fv(this.addr,e)}function _y(i,t){let e=xa(t,this.size,4);i.uniform4fv(this.addr,e)}function yy(i,t){let e=xa(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function vy(i,t){let e=xa(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function My(i,t){let e=xa(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function by(i,t){i.uniform1iv(this.addr,t)}function Sy(i,t){i.uniform2iv(this.addr,t)}function Ey(i,t){i.uniform3iv(this.addr,t)}function wy(i,t){i.uniform4iv(this.addr,t)}function Ty(i,t){i.uniform1uiv(this.addr,t)}function Ay(i,t){i.uniform2uiv(this.addr,t)}function Ry(i,t){i.uniform3uiv(this.addr,t)}function Cy(i,t){i.uniform4uiv(this.addr,t)}function Py(i,t,e){let n=this.cache,s=t.length,r=Qc(e,s);bn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=th(Dp):a=Np;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function Iy(i,t,e){let n=this.cache,s=t.length,r=Qc(e,s);bn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Fp,r[a])}function Ly(i,t,e){let n=this.cache,s=t.length,r=Qc(e,s);bn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=th(Up):a=Bp;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function Ny(i,t,e){let n=this.cache,s=t.length,r=Qc(e,s);bn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Op,r[a])}function Dy(i){switch(i){case 5126:return my;case 35664:return gy;case 35665:return xy;case 35666:return _y;case 35674:return yy;case 35675:return vy;case 35676:return My;case 5124:case 35670:return by;case 35667:case 35671:return Sy;case 35668:case 35672:return Ey;case 35669:case 35673:return wy;case 5125:return Ty;case 36294:return Ay;case 36295:return Ry;case 36296:return Cy;case 35678:case 36198:case 36298:case 36306:case 35682:return Py;case 35679:case 36299:case 36307:return Iy;case 35680:case 36300:case 36308:case 36293:return Ly;case 36289:case 36303:case 36311:case 36292:return Ny}}var Xu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=py(e.type)}},qu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Dy(e.type)}},Yu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Vu=/(\w+)(\])?(\[|\.)?/g;function xp(i,t){i.seq.push(t),i.map[t.id]=t}function Uy(i,t,e){let n=i.name,s=n.length;for(Vu.lastIndex=0;;){let r=Vu.exec(n),a=Vu.lastIndex,l=r[1],h=r[2]==="]",u=r[3];if(h&&(l=l|0),u===void 0||u==="["&&a+2===s){xp(e,u===void 0?new Xu(l,i,t):new qu(l,i,t));break}else{let p=e.map[l];p===void 0&&(p=new Yu(l),xp(e,p)),e=p}}}var ma=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),h=t.getUniformLocation(e,l.name);Uy(l,h,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],h=n[l.id];h.needsUpdate!==!1&&l.setValue(t,h.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function _p(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Oy=37297,Fy=0;function By(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var yp=new Ee;function ky(i){De._getMatrix(yp,De.workingColorSpace,i);let t=`mat3( ${yp.elements.map(e=>e.toFixed(4))} )`;switch(De.getTransfer(i)){case ja:return[t,"LinearTransferOETF"];case Ge:return[t,"sRGBTransferOETF"];default:return pe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function vp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+By(i.getShaderSource(t),l)}else return r}function zy(i,t){let e=ky(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Hy={[gu]:"Linear",[xu]:"Reinhard",[_u]:"Cineon",[_o]:"ACESFilmic",[vu]:"AgX",[Mu]:"Neutral",[yu]:"Custom"};function Gy(i,t){let e=Hy[t];return e===void 0?(pe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Kc=new G;function Vy(){De.getLuminanceCoefficients(Kc);let i=Kc.x.toFixed(4),t=Kc.y.toFixed(4),e=Kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ao).join(`
`)}function Xy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function qy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function Ao(i){return i!==""}function Mp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function bp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Yy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zu(i){return i.replace(Yy,Zy)}function Zy(i,t){let e=Ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Zu(e)}var Jy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sp(i){return i.replace(Jy,$y)}function $y(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ep(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Ky={[mr]:"SHADOWMAP_TYPE_PCF",[ha]:"SHADOWMAP_TYPE_VSM"};function jy(i){return Ky[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Qy={[da]:"ENVMAP_MODE_REFRACTION"};function tv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Qy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ev={[mu]:"ENVMAP_BLENDING_MULTIPLY",[zf]:"ENVMAP_BLENDING_MIX",[Hf]:"ENVMAP_BLENDING_ADD"};function nv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ev[i.combine]||"ENVMAP_BLENDING_NONE"}function iv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,h=jy(e),u=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=tv(e),p=nv(e),g=Wy(e),d=Xy(r),y=s.createProgram(),E,x,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(E=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ao).join(`
`),E.length>0&&(E+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ao).join(`
`),x.length>0&&(x+=`
`)):(E=[Ep(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ao).join(`
`),x=[Ep(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zi?"#define TONE_MAPPING":"",e.toneMapping!==Zi?Ie.tonemapping_pars_fragment:"",e.toneMapping!==Zi?Gy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,zy("linearToOutputTexel",e.outputColorSpace),Vy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ao).join(`
`)),a=Zu(a),a=Mp(a,e),a=bp(a,e),l=Zu(l),l=Mp(l,e),l=bp(l,e),a=Sp(a),l=Sp(l),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,E=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,x=["#define varying in",e.glslVersion===Lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let A=_+E+a,U=_+x+l,C=_p(s,s.VERTEX_SHADER,A),k=_p(s,s.FRAGMENT_SHADER,U);s.attachShader(y,C),s.attachShader(y,k),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function D(X){if(i.debug.checkShaderErrors){let J=s.getProgramInfoLog(y)||"",et=s.getShaderInfoLog(C)||"",lt=s.getShaderInfoLog(k)||"",q=J.trim(),ct=et.trim(),dt=lt.trim(),at=!0,wt=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(at=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,C,k);else{let ut=vp(s,C,"vertex"),Mt=vp(s,k,"fragment");ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+X.name+`
Material Type: `+X.type+`

Program Info Log: `+q+`
`+ut+`
`+Mt)}else q!==""?pe("WebGLProgram: Program Info Log:",q):(ct===""||dt==="")&&(wt=!1);wt&&(X.diagnostics={runnable:at,programLog:q,vertexShader:{log:ct,prefix:E},fragmentShader:{log:dt,prefix:x}})}s.deleteShader(C),s.deleteShader(k),v=new ma(s,y),R=qy(s,y)}let v;this.getUniforms=function(){return v===void 0&&D(this),v};let R;this.getAttributes=function(){return R===void 0&&D(this),R};let tt=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return tt===!1&&(tt=s.getProgramParameter(y,Oy)),tt},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Fy++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=C,this.fragmentShader=k,this}var sv=0,Ju=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new $u(t),e.set(t,n)),n}},$u=class{constructor(t){this.id=sv++,this.code=t,this.usedTimes=0}};function rv(i){return i===Qs||i===Eo||i===wo}function av(i,t,e,n,s,r){let a=new ea,l=new Ju,h=new Set,u=[],f=new Map,p=n.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return h.add(v),v===0?"uv":`uv${v}`}function y(v,R,tt,X,J,et){let lt=X.fog,q=J.geometry,ct=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?X.environment:null,dt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,at=t.get(v.envMap||ct,dt),wt=g[v.type],ut=n.precision;v.precision!==null&&(ut=n.getMaxPrecision(v.precision),ut!==v.precision&&pe("WebGLProgram.getParameters:",v.precision,"not supported, using",ut,"instead."));let Mt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Et=Mt!==void 0?Mt.length:0,ie=0;q.morphAttributes.position!==void 0&&(ie=1),q.morphAttributes.normal!==void 0&&(ie=2),q.morphAttributes.color!==void 0&&(ie=3);let Me,xt,Yt,te;if(wt){let Ut=$i[wt];Me=Ut.vertexShader,xt=Ut.fragmentShader}else{Me=v.vertexShader,xt=v.fragmentShader;let Ut=l.getVertexShaderStage(v),Fe=l.getFragmentShaderStage(v);l.update(v,Ut,Fe),Yt=Ut.id,te=Fe.id}let Vt=i.getRenderTarget(),It=i.state.buffers.depth.getReversed(),ye=J.isInstancedMesh===!0,cn=J.isBatchedMesh===!0,Kt=!!v.map,me=!!v.matcap,Ne=!!at,xe=Ne&&at.isPMREMTexture===!0,Bt=!!v.aoMap,ge=!!v.lightMap,on=!!v.bumpMap&&v.wireframe===!1,Je=!!v.normalMap,Zn=!!v.displacementMap,$e=!!v.emissiveMap,dn=!!v.metalnessMap,Cn=!!v.roughnessMap,Gn=v.anisotropy>0,z=v.clearcoat>0,Vn=v.diffuseRoughness>0,se=v.dispersion>0,_e=v.retroreflectivity>0,Nt=v.iridescence>0,Ye=v.sheen>0,re=v.transmission>0,he=Gn&&!!v.anisotropyMap,I=z&&!!v.clearcoatMap,b=z&&!!v.clearcoatNormalMap,st=z&&!!v.clearcoatRoughnessMap,Tt=Vn&&!!v.diffuseRoughnessMap,yt=Nt&&!!v.iridescenceMap,Dt=Nt&&!!v.iridescenceThicknessMap,Wt=Ye&&!!v.sheenColorMap,pt=Ye&&!!v.sheenRoughnessMap,gt=!!v.specularMap,zt=!!v.specularColorMap,O=!!v.specularIntensityMap,nt=re&&!!v.transmissionMap,K=re&&!!v.thicknessMap,_t=!!v.gradientMap,Rt=!!v.alphaMap,Ft=v.alphaTest>0,ne=!!v.alphaHash,Te=!!v.extensions,Ct=Zi;v.toneMapped&&(Vt===null||Vt.isXRRenderTarget===!0)&&(Ct=i.toneMapping);let Pt=xe?at.isCompressedCubeTexture?at.image[0].mipmaps:at.mipmaps:null,qt={shaderID:wt,shaderType:v.type,shaderName:v.name,vertexShader:Me,fragmentShader:xt,defines:v.defines,customVertexShaderID:Yt,customFragmentShaderID:te,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:ut,batching:cn,batchingColor:cn&&J._colorsTexture!==null,instancing:ye,instancingColor:ye&&J.instanceColor!==null,instancingMorph:ye&&J.morphTexture!==null,outputColorSpace:Vt===null?i.outputColorSpace:Vt.isXRRenderTarget===!0?Vt.texture.colorSpace:De.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Kt,matcap:me,envMap:Ne,envMapMode:Ne&&at.mapping,envMapPMREM:xe,envMapMaxLod:xe?Pt.length-1:null,envMapSize:xe?Pt[0].width:null,aoMap:Bt,lightMap:ge,bumpMap:on,normalMap:Je,displacementMap:Zn,emissiveMap:$e,normalMapObjectSpace:Je&&v.normalMapType===Wf,normalMapTangentSpace:Je&&v.normalMapType===Jc,packedNormalMap:Je&&v.normalMapType===Jc&&rv(v.normalMap.format),metalnessMap:dn,roughnessMap:Cn,anisotropy:Gn,anisotropyMap:he,clearcoat:z,clearcoatMap:I,clearcoatNormalMap:b,clearcoatRoughnessMap:st,diffuseRoughness:Vn,diffuseRoughnessMap:Tt,dispersion:se,retroreflection:_e,iridescence:Nt,iridescenceMap:yt,iridescenceThicknessMap:Dt,sheen:Ye,sheenColorMap:Wt,sheenRoughnessMap:pt,specularMap:gt,specularColorMap:zt,specularIntensityMap:O,transmission:re,transmissionMap:nt,thicknessMap:K,gradientMap:_t,opaque:v.transparent===!1&&v.blending===ua&&v.alphaToCoverage===!1,alphaMap:Rt,alphaTest:Ft,alphaHash:ne,combine:v.combine,mapUv:Kt&&d(v.map.channel),aoMapUv:Bt&&d(v.aoMap.channel),lightMapUv:ge&&d(v.lightMap.channel),bumpMapUv:on&&d(v.bumpMap.channel),normalMapUv:Je&&d(v.normalMap.channel),displacementMapUv:Zn&&d(v.displacementMap.channel),emissiveMapUv:$e&&d(v.emissiveMap.channel),metalnessMapUv:dn&&d(v.metalnessMap.channel),roughnessMapUv:Cn&&d(v.roughnessMap.channel),anisotropyMapUv:he&&d(v.anisotropyMap.channel),clearcoatMapUv:I&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Tt&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:yt&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Wt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:pt&&d(v.sheenRoughnessMap.channel),specularMapUv:gt&&d(v.specularMap.channel),specularColorMapUv:zt&&d(v.specularColorMap.channel),specularIntensityMapUv:O&&d(v.specularIntensityMap.channel),transmissionMapUv:nt&&d(v.transmissionMap.channel),thicknessMapUv:K&&d(v.thicknessMap.channel),alphaMapUv:Rt&&d(v.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Je||Gn),vertexNormals:!!q.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!q.attributes.uv&&(Kt||Rt),fog:!!lt,useFog:v.fog===!0,fogExp2:!!lt&&lt.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||q.attributes.normal===void 0&&Je===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:It,skinning:J.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:ie,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:et.filter(Ut=>Ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&tt.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ct,decodeVideoTexture:Kt&&v.map.isVideoTexture===!0&&De.getTransfer(v.map.colorSpace)===Ge,decodeVideoTextureEmissive:$e&&v.emissiveMap.isVideoTexture===!0&&De.getTransfer(v.emissiveMap.colorSpace)===Ge,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Yn,flipSided:v.side===Rn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Te&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&v.extensions.multiDraw===!0||cn)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return qt.vertexUv1s=h.has(1),qt.vertexUv2s=h.has(2),qt.vertexUv3s=h.has(3),h.clear(),qt}function E(v){let R=[];if(v.shaderID?R.push(v.shaderID):(R.push(v.customVertexShaderID),R.push(v.customFragmentShaderID)),v.defines!==void 0)for(let tt in v.defines)R.push(tt),R.push(v.defines[tt]);return v.isRawShaderMaterial===!1&&(x(R,v),_(R,v),R.push(i.outputColorSpace)),R.push(v.customProgramCacheKey),R.join()}function x(v,R){v.push(R.precision),v.push(R.outputColorSpace),v.push(R.envMapMode),v.push(R.envMapPMREM),v.push(R.envMapMaxLod),v.push(R.envMapSize),v.push(R.mapUv),v.push(R.alphaMapUv),v.push(R.lightMapUv),v.push(R.aoMapUv),v.push(R.bumpMapUv),v.push(R.normalMapUv),v.push(R.displacementMapUv),v.push(R.emissiveMapUv),v.push(R.metalnessMapUv),v.push(R.roughnessMapUv),v.push(R.anisotropyMapUv),v.push(R.clearcoatMapUv),v.push(R.clearcoatNormalMapUv),v.push(R.clearcoatRoughnessMapUv),v.push(R.diffuseRoughnessMapUv),v.push(R.iridescenceMapUv),v.push(R.iridescenceThicknessMapUv),v.push(R.sheenColorMapUv),v.push(R.sheenRoughnessMapUv),v.push(R.specularMapUv),v.push(R.specularColorMapUv),v.push(R.specularIntensityMapUv),v.push(R.transmissionMapUv),v.push(R.thicknessMapUv),v.push(R.combine),v.push(R.fogExp2),v.push(R.sizeAttenuation),v.push(R.morphTargetsCount),v.push(R.numSunLights),v.push(R.numDirLights),v.push(R.numPointLights),v.push(R.numSpotLights),v.push(R.numSpotLightMaps),v.push(R.numHemiLights),v.push(R.numRectAreaLights),v.push(R.numSunLightShadows),v.push(R.numDirLightShadows),v.push(R.numPointLightShadows),v.push(R.numSpotLightShadows),v.push(R.numSpotLightShadowsWithMaps),v.push(R.numLightProbes),v.push(R.numLightProbeGrids),v.push(R.shadowMapType),v.push(R.toneMapping),v.push(R.numClippingPlanes),v.push(R.numClipIntersection),v.push(R.depthPacking)}function _(v,R){a.disableAll(),R.instancing&&a.enable(0),R.instancingColor&&a.enable(1),R.instancingMorph&&a.enable(2),R.matcap&&a.enable(3),R.envMap&&a.enable(4),R.normalMapObjectSpace&&a.enable(5),R.normalMapTangentSpace&&a.enable(6),R.clearcoat&&a.enable(7),R.iridescence&&a.enable(8),R.alphaTest&&a.enable(9),R.vertexColors&&a.enable(10),R.vertexAlphas&&a.enable(11),R.vertexUv1s&&a.enable(12),R.vertexUv2s&&a.enable(13),R.vertexUv3s&&a.enable(14),R.vertexTangents&&a.enable(15),R.anisotropy&&a.enable(16),R.alphaHash&&a.enable(17),R.batching&&a.enable(18),R.dispersion&&a.enable(19),R.retroreflection&&a.enable(24),R.diffuseRoughness&&a.enable(25),R.batchingColor&&a.enable(20),R.gradientMap&&a.enable(21),R.packedNormalMap&&a.enable(22),R.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.reversedDepthBuffer&&a.enable(4),R.skinning&&a.enable(5),R.morphTargets&&a.enable(6),R.morphNormals&&a.enable(7),R.morphColors&&a.enable(8),R.premultipliedAlpha&&a.enable(9),R.shadowMapEnabled&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),R.decodeVideoTextureEmissive&&a.enable(20),R.alphaToCoverage&&a.enable(21),R.numLightProbeGrids>0&&a.enable(22),R.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function A(v){let R=g[v.type],tt;if(R){let X=$i[R];tt=rp.clone(X.uniforms)}else tt=v.uniforms;return tt}function U(v,R){let tt=f.get(R);return tt!==void 0?++tt.usedTimes:(tt=new iv(i,R,v,s),u.push(tt),f.set(R,tt)),tt}function C(v){if(--v.usedTimes===0){let R=u.indexOf(v);u[R]=u[u.length-1],u.pop(),f.delete(v.cacheKey),v.destroy()}}function k(v){l.remove(v)}function D(){l.dispose()}return{getParameters:y,getProgramCacheKey:E,getUniforms:A,acquireProgram:U,releaseProgram:C,releaseShaderCache:k,programs:u,dispose:D}}function ov(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,h){i.get(a)[l]=h}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function lv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function wp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Tp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(g){let d=0;return g.isInstancedMesh&&(d+=2),g.isSkinnedMesh&&(d+=1),d}function l(g,d,y,E,x,_){let A=i[t];return A===void 0?(A={id:g.id,object:g,geometry:d,material:y,materialVariant:a(g),groupOrder:E,renderOrder:g.renderOrder,z:x,group:_},i[t]=A):(A.id=g.id,A.object=g,A.geometry=d,A.material=y,A.materialVariant=a(g),A.groupOrder=E,A.renderOrder=g.renderOrder,A.z=x,A.group=_),t++,A}function h(g,d,y,E,x,_,A){A.reversedDepth===!0&&(x=-x);let U=l(g,d,y,E,x,_);y.transmission>0?n.push(U):y.transparent===!0?s.push(U):e.push(U)}function u(g,d,y,E,x,_){let A=l(g,d,y,E,x,_);y.transmission>0?n.unshift(A):y.transparent===!0?s.unshift(A):e.unshift(A)}function f(g,d){e.length>1&&e.sort(g||lv),n.length>1&&n.sort(d||wp),s.length>1&&s.sort(d||wp)}function p(){for(let g=t,d=i.length;g<d;g++){let y=i[g];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:h,unshift:u,finish:p,sort:f}}function cv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Tp,i.set(n,[a])):s>=r.length?(a=new Tp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function hv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new Se};break;case"SpotLight":e={position:new G,direction:new G,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":e={color:new Se,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function uv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var dv=0;function fv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function pv(i){let t=new hv,e=uv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new G);let s=new G,r=new Be,a=new Be;function l(u){let f=0,p=0,g=0;for(let et=0;et<9;et++)n.probe[et].set(0,0,0);let d=0,y=0,E=0,x=0,_=0,A=0,U=0,C=0,k=0,D=0,v=0,R=0,tt=0,X=0;u.sort(fv);for(let et=0,lt=u.length;et<lt;et++){let q=u[et],ct=q.color,dt=q.intensity,at=q.distance,wt=null;if(q.shadow&&q.shadow.map&&(q.shadow.map.texture.format===Qs?wt=q.shadow.map.texture:wt=q.shadow.map.depthTexture||q.shadow.map.texture),q.isAmbientLight)f+=ct.r*dt,p+=ct.g*dt,g+=ct.b*dt;else if(q.isLightProbe){for(let ut=0;ut<9;ut++)n.probe[ut].addScaledVector(q.sh.coefficients[ut],dt);X++}else if(q.isSunLight){let ut=t.get(q);if(ut.color.copy(q.color).multiplyScalar(q.intensity),q.castShadow){let Mt=q.shadow,Et=e.get(q);Et.shadowIntensity=Mt.intensity,Et.shadowBias=Mt.bias,Et.shadowNormalBias=Mt.normalBias,Et.shadowRadius=Mt.radius,Et.shadowMapSize.copy(Mt.mapSize).multiply(Mt.getFrameExtents()),n.sunShadow[y]=Et,n.sunShadowMap[y]=wt;let ie=Mt.getViewportCount();for(let Me=0;Me<ie;Me++)n.sunShadowMatrix[E+Me]=Mt.getMatrix(Me),n.sunShadowCascade[E+Me]=Mt._cascadeData[Me];E+=ie,y++}n.sun[d]=ut,d++}else if(q.isDirectionalLight){let ut=t.get(q);if(ut.color.copy(q.color).multiplyScalar(q.intensity),q.castShadow){let Mt=q.shadow,Et=e.get(q);Et.shadowIntensity=Mt.intensity,Et.shadowBias=Mt.bias,Et.shadowNormalBias=Mt.normalBias,Et.shadowRadius=Mt.radius,Et.shadowMapSize=Mt.mapSize,n.directionalShadow[x]=Et,n.directionalShadowMap[x]=wt,n.directionalShadowMatrix[x]=q.shadow.matrix,k++}n.directional[x]=ut,x++}else if(q.isSpotLight){let ut=t.get(q);ut.position.setFromMatrixPosition(q.matrixWorld),ut.color.copy(ct).multiplyScalar(dt),ut.distance=at,ut.coneCos=Math.cos(q.angle),ut.penumbraCos=Math.cos(q.angle*(1-q.penumbra)),ut.decay=q.decay,n.spot[A]=ut;let Mt=q.shadow;if(q.map&&(n.spotLightMap[R]=q.map,R++,Mt.updateMatrices(q),q.castShadow&&tt++),n.spotLightMatrix[A]=Mt.matrix,q.castShadow){let Et=e.get(q);Et.shadowIntensity=Mt.intensity,Et.shadowBias=Mt.bias,Et.shadowNormalBias=Mt.normalBias,Et.shadowRadius=Mt.radius,Et.shadowMapSize=Mt.mapSize,n.spotShadow[A]=Et,n.spotShadowMap[A]=wt,v++}A++}else if(q.isRectAreaLight){let ut=t.get(q);ut.color.copy(ct).multiplyScalar(dt),ut.halfWidth.set(q.width*.5,0,0),ut.halfHeight.set(0,q.height*.5,0),n.rectArea[U]=ut,U++}else if(q.isPointLight){let ut=t.get(q);if(ut.color.copy(q.color).multiplyScalar(q.intensity),ut.distance=q.distance,ut.decay=q.decay,q.castShadow){let Mt=q.shadow,Et=e.get(q);Et.shadowIntensity=Mt.intensity,Et.shadowBias=Mt.bias,Et.shadowNormalBias=Mt.normalBias,Et.shadowRadius=Mt.radius,Et.shadowMapSize=Mt.mapSize,Et.shadowCameraNear=Mt.camera.near,Et.shadowCameraFar=Mt.camera.far,n.pointShadow[_]=Et,n.pointShadowMap[_]=wt,n.pointShadowMatrix[_]=q.shadow.matrix,D++}n.point[_]=ut,_++}else if(q.isHemisphereLight){let ut=t.get(q);ut.skyColor.copy(q.color).multiplyScalar(dt),ut.groundColor.copy(q.groundColor).multiplyScalar(dt),n.hemi[C]=ut,C++}}U>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Jt.LTC_FLOAT_1,n.rectAreaLTC2=Jt.LTC_FLOAT_2):(n.rectAreaLTC1=Jt.LTC_HALF_1,n.rectAreaLTC2=Jt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=p,n.ambient[2]=g;let J=n.hash;(J.sunLength!==d||J.directionalLength!==x||J.pointLength!==_||J.spotLength!==A||J.rectAreaLength!==U||J.hemiLength!==C||J.numSunShadows!==y||J.numDirectionalShadows!==k||J.numPointShadows!==D||J.numSpotShadows!==v||J.numSpotMaps!==R||J.numLightProbes!==X)&&(n.sun.length=d,n.directional.length=x,n.spot.length=A,n.rectArea.length=U,n.point.length=_,n.hemi.length=C,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=E,n.sunShadowCascade.length=E,n.directionalShadow.length=k,n.directionalShadowMap.length=k,n.directionalShadowMatrix.length=k,n.pointShadow.length=D,n.pointShadowMap.length=D,n.pointShadowMatrix.length=D,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+R-tt,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=tt,n.numLightProbes=X,J.sunLength=d,J.directionalLength=x,J.pointLength=_,J.spotLength=A,J.rectAreaLength=U,J.hemiLength=C,J.numSunShadows=y,J.numDirectionalShadows=k,J.numPointShadows=D,J.numSpotShadows=v,J.numSpotMaps=R,J.numLightProbes=X,n.version=dv++)}function h(u,f){let p=0,g=0,d=0,y=0,E=0,x=0,_=f.matrixWorldInverse;for(let A=0,U=u.length;A<U;A++){let C=u[A];if(C.isSunLight){let k=n.sun[p];k.direction.setFromMatrixPosition(C.matrixWorld),k.direction.transformDirection(_),p++}else if(C.isDirectionalLight){let k=n.directional[g];k.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),k.direction.sub(s),k.direction.transformDirection(_),g++}else if(C.isSpotLight){let k=n.spot[y];k.position.setFromMatrixPosition(C.matrixWorld),k.position.applyMatrix4(_),k.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),k.direction.sub(s),k.direction.transformDirection(_),y++}else if(C.isRectAreaLight){let k=n.rectArea[E];k.position.setFromMatrixPosition(C.matrixWorld),k.position.applyMatrix4(_),a.identity(),r.copy(C.matrixWorld),r.premultiply(_),a.extractRotation(r),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),k.halfWidth.applyMatrix4(a),k.halfHeight.applyMatrix4(a),E++}else if(C.isPointLight){let k=n.point[d];k.position.setFromMatrixPosition(C.matrixWorld),k.position.applyMatrix4(_),d++}else if(C.isHemisphereLight){let k=n.hemi[x];k.direction.setFromMatrixPosition(C.matrixWorld),k.direction.transformDirection(_),x++}}}return{setup:l,setupView:h,state:n}}function Ap(i){let t=new pv(i),e=[],n=[],s=[];function r(p){f.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function l(p){n.push(p)}function h(){t.setup(e),s.sort((p,g)=>p.priority-g.priority||p.id-g.id)}function u(p){t.setupView(e,p)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:h,setupLightsView:u,pushLight:a,pushShadow:l}}function mv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new Ap(i),t.set(s,[l])):r>=a.length?(l=new Ap(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var gv=`void main() {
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
}`,_v=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],yv=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Rp=new Be,To=new G,Wu=new G;function vv(i,t,e){let n=new qs,s=new Qt,r=new Qt,a=new an,l=new Yl,h=new Zl,u={},f=e.maxTextureSize,p={[js]:Rn,[Rn]:js,[Yn]:Yn},g=new bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qt},radius:{value:4}},vertexShader:gv,fragmentShader:xv}),d=g.clone();d.defines.HORIZONTAL_PASS=1;let y=new An;y.setAttribute("position",new Li(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new oe(y,g),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mr;let _=this.type;this.render=function(D,v,R){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||D.length===0)return;this.type===lc&&(pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=mr);let tt=i.getRenderTarget(),X=i.getActiveCubeFace(),J=i.getActiveMipmapLevel(),et=i.state;et.setBlending(gr),et.buffers.depth.getReversed()===!0?et.buffers.color.setClear(0,0,0,0):et.buffers.color.setClear(1,1,1,1),et.buffers.depth.setTest(!0),et.setScissorTest(!1);let lt=_!==this.type;lt&&v.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(ct=>ct.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,ct=D.length;q<ct;q++){let dt=D[q],at=dt.shadow;if(at===void 0){pe("WebGLShadowMap:",dt,"has no shadow.");continue}if(at.autoUpdate===!1&&at.needsUpdate===!1)continue;s.copy(at.mapSize);let wt=at.getFrameExtents();s.multiply(wt),r.copy(at.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/wt.x),s.x=r.x*wt.x,at.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/wt.y),s.y=r.y*wt.y,at.mapSize.y=r.y));let ut=i.state.buffers.depth.getReversed();if(at.camera._reversedDepth=ut,at.map===null||lt===!0){if(at.map!==null&&(at.map.depthTexture!==null&&(at.map.depthTexture.dispose(),at.map.depthTexture=null),at.map.dispose()),this.type===ha){if(dt.isPointLight){pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}at.map=new li(s.x,s.y,{format:Qs,type:Oi,minFilter:Xn,magFilter:Xn,generateMipmaps:!1}),at.map.texture.name=dt.name+".shadowMap",at.map.depthTexture=new fs(s.x,s.y,Si),at.map.depthTexture.name=dt.name+".shadowMapDepth",at.map.depthTexture.format=cs,at.map.depthTexture.compareFunction=null,at.map.depthTexture.minFilter=xn,at.map.depthTexture.magFilter=xn}else dt.isPointLight?(at.map=new Ro(s.x),at.map.depthTexture=new oo(s.x,Ui)):(at.map=new li(s.x,s.y),at.map.depthTexture=new fs(s.x,s.y,Ui)),at.map.depthTexture.name=dt.name+".shadowMap",at.map.depthTexture.format=cs,this.type===mr?(at.map.depthTexture.compareFunction=ut?Pu:Cu,at.map.depthTexture.minFilter=Xn,at.map.depthTexture.magFilter=Xn):(at.map.depthTexture.compareFunction=null,at.map.depthTexture.minFilter=xn,at.map.depthTexture.magFilter=xn);at.camera.updateProjectionMatrix()}at.map.isWebGLCubeRenderTarget!==!0&&(at.map.width!==s.x||at.map.height!==s.y)&&at.map.setSize(s.x,s.y);let Mt=at.map.isWebGLCubeRenderTarget?6:at.getViewportCount();dt.isPointLight!==!0&&at.updateMatrices(dt,R);let Et=at.camera.layers.mask&4294967294?at.camera.layers:R.layers;for(let ie=0;ie<Mt;ie++){let Me=at.getCamera(ie);if(dt.isPointLight){let xt=at.camera,Yt=at.matrix,te=dt.distance||xt.far;te!==xt.far&&(xt.far=te,xt.updateProjectionMatrix()),To.setFromMatrixPosition(dt.matrixWorld),xt.position.copy(To),Wu.copy(xt.position),Wu.add(_v[ie]),xt.up.copy(yv[ie]),xt.lookAt(Wu),xt.updateMatrixWorld(),Yt.makeTranslation(-To.x,-To.y,-To.z),Rp.multiplyMatrices(xt.projectionMatrix,xt.matrixWorldInverse),at._frustum.setFromProjectionMatrix(Rp,xt.coordinateSystem,xt.reversedDepth)}if(at.map.isWebGLCubeRenderTarget)i.setRenderTarget(at.map,ie),i.clear();else{ie===0&&(i.setRenderTarget(at.map),i.clear());let xt=at.getViewport(ie);a.set(r.x*xt.x,r.y*xt.y,r.x*xt.z,r.y*xt.w),et.viewport(a)}n=at.getFrustum(ie),C(v,R,Me,dt,Et,this.type)}at.isPointLightShadow!==!0&&this.type===ha&&A(at,R),at.needsUpdate=!1}_=this.type,x.needsUpdate=!1,i.setRenderTarget(tt,X,J)};function A(D,v){let R=t.update(E);g.defines.VSM_SAMPLES!==D.blurSamples&&(g.defines.VSM_SAMPLES=D.blurSamples,d.defines.VSM_SAMPLES=D.blurSamples,g.needsUpdate=!0,d.needsUpdate=!0),D.mapPass===null?D.mapPass=new li(s.x,s.y,{format:Qs,type:Oi}):(D.mapPass.width!==D.map.width||D.mapPass.height!==D.map.height)&&D.mapPass.setSize(D.map.width,D.map.height),g.uniforms.shadow_pass.value=D.map.depthTexture,g.uniforms.resolution.value.set(D.map.width,D.map.height),g.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(v,null,R,g,E,null),d.uniforms.shadow_pass.value=D.mapPass.texture,d.uniforms.resolution.value.set(D.map.width,D.map.height),d.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(v,null,R,d,E,null)}function U(D,v,R,tt){let X=null,J=R.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(J!==void 0)X=J;else if(X=R.isPointLight===!0?h:l,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let et=X.uuid,lt=v.uuid,q=u[et];q===void 0&&(q={},u[et]=q);let ct=q[lt];ct===void 0&&(ct=X.clone(),q[lt]=ct,v.addEventListener("dispose",k)),X=ct}if(X.visible=v.visible,X.wireframe=v.wireframe,tt===ha?X.side=v.shadowSide!==null?v.shadowSide:v.side:X.side=v.shadowSide!==null?v.shadowSide:p[v.side],X.alphaMap=v.alphaMap,X.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,X.map=v.map,X.clipShadows=v.clipShadows,X.clippingPlanes=v.clippingPlanes,X.clipIntersection=v.clipIntersection,X.displacementMap=v.displacementMap,X.displacementScale=v.displacementScale,X.displacementBias=v.displacementBias,X.wireframeLinewidth=v.wireframeLinewidth,X.linewidth=v.linewidth,R.isPointLight===!0&&X.isMeshDistanceMaterial===!0){let et=i.properties.get(X);et.light=R}return X}function C(D,v,R,tt,X,J){if(D.visible===!1)return;if(D.layers.test(X)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&J===ha)&&(!D.frustumCulled||D.intersectsFrustum(n))){D.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,D.matrixWorld);let q=t.update(D),ct=D.material;if(Array.isArray(ct)){let dt=q.groups;for(let at=0,wt=dt.length;at<wt;at++){let ut=dt[at],Mt=ct[ut.materialIndex];if(Mt&&Mt.visible){let Et=U(D,Mt,tt,J);D.onBeforeShadow(i,D,v,R,q,Et,ut),i.renderBufferDirect(R,null,q,Et,D,ut),D.onAfterShadow(i,D,v,R,q,Et,ut)}}}else if(ct.visible){let dt=U(D,ct,tt,J);D.onBeforeShadow(i,D,v,R,q,dt,null),i.renderBufferDirect(R,null,q,dt,D,null),D.onAfterShadow(i,D,v,R,q,dt,null)}}let lt=D.children;for(let q=0,ct=lt.length;q<ct;q++)C(lt[q],v,R,tt,X,J)}function k(D){D.target.removeEventListener("dispose",k);for(let R in u){let tt=u[R],X=D.target.uuid;X in tt&&(tt[X].dispose(),delete tt[X])}}}function Mv(i,t){function e(){let O=!1,nt=new an,K=null,_t=new an(0,0,0,0);return{setMask:function(Rt){K!==Rt&&!O&&(i.colorMask(Rt,Rt,Rt,Rt),K=Rt)},setLocked:function(Rt){O=Rt},setClear:function(Rt,Ft,ne,Te,Ct){Ct===!0&&(Rt*=Te,Ft*=Te,ne*=Te),nt.set(Rt,Ft,ne,Te),_t.equals(nt)===!1&&(i.clearColor(Rt,Ft,ne,Te),_t.copy(nt))},reset:function(){O=!1,K=null,_t.set(-1,0,0,0)}}}function n(){let O=!1,nt=!1,K=null,_t=null,Rt=null;return{setReversed:function(Ft){if(nt!==Ft){let ne=t.get("EXT_clip_control");Ft?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),nt=Ft;let Te=Rt;Rt=null,this.setClear(Te)}},getReversed:function(){return nt},setTest:function(Ft){Ft?It(i.DEPTH_TEST):ye(i.DEPTH_TEST)},setMask:function(Ft){K!==Ft&&!O&&(i.depthMask(Ft),K=Ft)},setFunc:function(Ft){if(nt&&(Ft=ep[Ft]),_t!==Ft){switch(Ft){case Sl:i.depthFunc(i.NEVER);break;case El:i.depthFunc(i.ALWAYS);break;case wl:i.depthFunc(i.LESS);break;case $r:i.depthFunc(i.LEQUAL);break;case Tl:i.depthFunc(i.EQUAL);break;case Al:i.depthFunc(i.GEQUAL);break;case Rl:i.depthFunc(i.GREATER);break;case Cl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=Ft}},setLocked:function(Ft){O=Ft},setClear:function(Ft){Rt!==Ft&&(Rt=Ft,nt&&(Ft=1-Ft),i.clearDepth(Ft))},reset:function(){O=!1,K=null,_t=null,Rt=null,nt=!1}}}function s(){let O=!1,nt=null,K=null,_t=null,Rt=null,Ft=null,ne=null,Te=null,Ct=null;return{setTest:function(Pt){O||(Pt?It(i.STENCIL_TEST):ye(i.STENCIL_TEST))},setMask:function(Pt){nt!==Pt&&!O&&(i.stencilMask(Pt),nt=Pt)},setFunc:function(Pt,qt,Ut){(K!==Pt||_t!==qt||Rt!==Ut)&&(i.stencilFunc(Pt,qt,Ut),K=Pt,_t=qt,Rt=Ut)},setOp:function(Pt,qt,Ut){(Ft!==Pt||ne!==qt||Te!==Ut)&&(i.stencilOp(Pt,qt,Ut),Ft=Pt,ne=qt,Te=Ut)},setLocked:function(Pt){O=Pt},setClear:function(Pt){Ct!==Pt&&(i.clearStencil(Pt),Ct=Pt)},reset:function(){O=!1,nt=null,K=null,_t=null,Rt=null,Ft=null,ne=null,Te=null,Ct=null}}}let r=new e,a=new n,l=new s,h={},u=new WeakMap,f={},p={},g={},d=new WeakMap,y=[],E=null,x=!1,_=null,A=null,U=null,C=null,k=null,D=null,v=null,R=new Se(0,0,0),tt=0,X=!1,J=null,et=null,lt=null,q=null,ct=null,dt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),at=!1,wt=0,ut=i.getParameter(i.VERSION);ut.indexOf("WebGL")!==-1?(wt=parseFloat(/^WebGL (\d)/.exec(ut)[1]),at=wt>=1):ut.indexOf("OpenGL ES")!==-1&&(wt=parseFloat(/^OpenGL ES (\d)/.exec(ut)[1]),at=wt>=2);let Mt=null,Et={},ie=i.getParameter(i.SCISSOR_BOX),Me=i.getParameter(i.VIEWPORT),xt=new an().fromArray(ie),Yt=new an().fromArray(Me);function te(O,nt,K,_t){let Rt=new Uint8Array(4),Ft=i.createTexture();i.bindTexture(O,Ft),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ne=0;ne<K;ne++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,_t,0,i.RGBA,i.UNSIGNED_BYTE,Rt):i.texImage2D(nt+ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Rt);return Ft}let Vt={};Vt[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),Vt[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Vt[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Vt[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),It(i.DEPTH_TEST),a.setFunc($r),on(!1),Je(cu),It(i.CULL_FACE),Bt(gr);function It(O){f[O]!==!0&&(i.enable(O),f[O]=!0)}function ye(O){f[O]!==!1&&(i.disable(O),f[O]=!1)}function cn(O,nt){return g[O]!==nt?(i.bindFramebuffer(O,nt),g[O]=nt,O===i.DRAW_FRAMEBUFFER&&(g[i.FRAMEBUFFER]=nt),O===i.FRAMEBUFFER&&(g[i.DRAW_FRAMEBUFFER]=nt),!0):!1}function Kt(O,nt){let K=y,_t=!1;if(O){K=d.get(nt),K===void 0&&(K=[],d.set(nt,K));let Rt=O.textures;if(K.length!==Rt.length||K[0]!==i.COLOR_ATTACHMENT0){for(let Ft=0,ne=Rt.length;Ft<ne;Ft++)K[Ft]=i.COLOR_ATTACHMENT0+Ft;K.length=Rt.length,_t=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,_t=!0);_t&&i.drawBuffers(K)}function me(O){return E!==O?(i.useProgram(O),E=O,!0):!1}let Ne={[xr]:i.FUNC_ADD,[Sf]:i.FUNC_SUBTRACT,[Ef]:i.FUNC_REVERSE_SUBTRACT};Ne[wf]=i.MIN,Ne[Tf]=i.MAX;let xe={[Af]:i.ZERO,[Rf]:i.ONE,[Cf]:i.SRC_COLOR,[fu]:i.SRC_ALPHA,[Uf]:i.SRC_ALPHA_SATURATE,[Nf]:i.DST_COLOR,[If]:i.DST_ALPHA,[Pf]:i.ONE_MINUS_SRC_COLOR,[pu]:i.ONE_MINUS_SRC_ALPHA,[Df]:i.ONE_MINUS_DST_COLOR,[Lf]:i.ONE_MINUS_DST_ALPHA,[Of]:i.CONSTANT_COLOR,[Ff]:i.ONE_MINUS_CONSTANT_COLOR,[Bf]:i.CONSTANT_ALPHA,[kf]:i.ONE_MINUS_CONSTANT_ALPHA};function Bt(O,nt,K,_t,Rt,Ft,ne,Te,Ct,Pt){if(O===gr){x===!0&&(ye(i.BLEND),x=!1);return}if(x===!1&&(It(i.BLEND),x=!0),O!==bf){if(O!==_||Pt!==X){if((A!==xr||k!==xr)&&(i.blendEquation(i.FUNC_ADD),A=xr,k=xr),Pt)switch(O){case ua:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hu:i.blendFunc(i.ONE,i.ONE);break;case uu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case du:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ve("WebGLState: Invalid blending: ",O);break}else switch(O){case ua:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case uu:ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case du:ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ve("WebGLState: Invalid blending: ",O);break}U=null,C=null,D=null,v=null,R.set(0,0,0),tt=0,_=O,X=Pt}return}Rt=Rt||nt,Ft=Ft||K,ne=ne||_t,(nt!==A||Rt!==k)&&(i.blendEquationSeparate(Ne[nt],Ne[Rt]),A=nt,k=Rt),(K!==U||_t!==C||Ft!==D||ne!==v)&&(i.blendFuncSeparate(xe[K],xe[_t],xe[Ft],xe[ne]),U=K,C=_t,D=Ft,v=ne),(Te.equals(R)===!1||Ct!==tt)&&(i.blendColor(Te.r,Te.g,Te.b,Ct),R.copy(Te),tt=Ct),_=O,X=!1}function ge(O,nt){O.side===Yn?ye(i.CULL_FACE):It(i.CULL_FACE);let K=O.side===Rn;nt&&(K=!K),on(K),O.blending===ua&&O.transparent===!1?Bt(gr):Bt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let _t=O.stencilWrite;l.setTest(_t),_t&&(l.setMask(O.stencilWriteMask),l.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),l.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),$e(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?It(i.SAMPLE_ALPHA_TO_COVERAGE):ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function on(O){J!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),J=O)}function Je(O){O!==vf?(It(i.CULL_FACE),O!==et&&(O===cu?i.cullFace(i.BACK):O===Mf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ye(i.CULL_FACE),et=O}function Zn(O){O!==lt&&(at&&i.lineWidth(O),lt=O)}function $e(O,nt,K){O?(It(i.POLYGON_OFFSET_FILL),(q!==nt||ct!==K)&&(q=nt,ct=K,a.getReversed()&&(nt=-nt,K=-K),i.polygonOffset(nt,K))):ye(i.POLYGON_OFFSET_FILL)}function dn(O){O?It(i.SCISSOR_TEST):ye(i.SCISSOR_TEST)}function Cn(O){O===void 0&&(O=i.TEXTURE0+dt-1),Mt!==O&&(i.activeTexture(O),Mt=O)}function Gn(O,nt,K){K===void 0&&(Mt===null?K=i.TEXTURE0+dt-1:K=Mt);let _t=Et[K];_t===void 0&&(_t={type:void 0,texture:void 0},Et[K]=_t),(_t.type!==O||_t.texture!==nt)&&(Mt!==K&&(i.activeTexture(K),Mt=K),i.bindTexture(O,nt||Vt[O]),_t.type=O,_t.texture=nt)}function z(){let O=Et[Mt];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Vn(){try{i.compressedTexImage2D(...arguments)}catch(O){ve("WebGLState:",O)}}function se(){try{i.compressedTexImage3D(...arguments)}catch(O){ve("WebGLState:",O)}}function _e(){try{i.texSubImage2D(...arguments)}catch(O){ve("WebGLState:",O)}}function Nt(){try{i.texSubImage3D(...arguments)}catch(O){ve("WebGLState:",O)}}function Ye(){try{i.compressedTexSubImage2D(...arguments)}catch(O){ve("WebGLState:",O)}}function re(){try{i.compressedTexSubImage3D(...arguments)}catch(O){ve("WebGLState:",O)}}function he(){try{i.texStorage2D(...arguments)}catch(O){ve("WebGLState:",O)}}function I(){try{i.texStorage3D(...arguments)}catch(O){ve("WebGLState:",O)}}function b(){try{i.texImage2D(...arguments)}catch(O){ve("WebGLState:",O)}}function st(){try{i.texImage3D(...arguments)}catch(O){ve("WebGLState:",O)}}function Tt(O){return p[O]!==void 0?p[O]:i.getParameter(O)}function yt(O,nt){p[O]!==nt&&(i.pixelStorei(O,nt),p[O]=nt)}function Dt(O){xt.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),xt.copy(O))}function Wt(O){Yt.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Yt.copy(O))}function pt(O,nt){let K=u.get(nt);K===void 0&&(K=new WeakMap,u.set(nt,K));let _t=K.get(O);_t===void 0&&(_t=i.getUniformBlockIndex(nt,O.name),i.uniformBlockBinding(nt,_t,_t),K.set(O,_t))}function gt(O,nt,K){let Rt=u.get(nt).get(O);h[Rt]!==K&&(i.bindBufferBase(i.UNIFORM_BUFFER,Rt,K),h[Rt]=K)}function zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},p={},Mt=null,Et={},g={},h={},d=new WeakMap,y=[],E=null,x=!1,_=null,A=null,U=null,C=null,k=null,D=null,v=null,R=new Se(0,0,0),tt=0,X=!1,J=null,et=null,lt=null,q=null,ct=null,xt.set(0,0,i.canvas.width,i.canvas.height),Yt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:It,disable:ye,bindFramebuffer:cn,drawBuffers:Kt,useProgram:me,setBlending:Bt,setMaterial:ge,setFlipSided:on,setCullFace:Je,setLineWidth:Zn,setPolygonOffset:$e,setScissorTest:dn,activeTexture:Cn,bindTexture:Gn,unbindTexture:z,compressedTexImage2D:Vn,compressedTexImage3D:se,texImage2D:b,texImage3D:st,pixelStorei:yt,getParameter:Tt,updateUBOMapping:pt,uniformBlockBinding:gt,texStorage2D:he,texStorage3D:I,texSubImage2D:_e,texSubImage3D:Nt,compressedTexSubImage2D:Ye,compressedTexSubImage3D:re,scissor:Dt,viewport:Wt,reset:zt}}function bv(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Qt,f=new WeakMap,p=new Set,g,d=new WeakMap,y=new Set,E=new FinalizationRegistry(I=>y.delete(I)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(I,b){return x?new OffscreenCanvas(I,b):Qa("canvas")}function A(I,b,st){let Tt=1,yt=he(I);if((yt.width>st||yt.height>st)&&(Tt=st/Math.max(yt.width,yt.height)),Tt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Dt=Math.floor(Tt*yt.width),Wt=Math.floor(Tt*yt.height);g===void 0&&(g=_(Dt,Wt));let pt=b?_(Dt,Wt):g;return pt.width=Dt,pt.height=Wt,pt.getContext("2d").drawImage(I,0,0,Dt,Wt),pe("WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+Dt+"x"+Wt+")."),pt}else return"data"in I&&pe("WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),I;return I}function U(I){return I.generateMipmaps}function C(I){i.generateMipmap(I)}function k(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function D(I,b,st,Tt,yt,Dt=!1){if(I!==null){if(i[I]!==void 0)return i[I];pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Wt;Tt&&(Wt=t.get("EXT_texture_norm16"),Wt||pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pt=b;if(b===i.RED&&(st===i.FLOAT&&(pt=i.R32F),st===i.HALF_FLOAT&&(pt=i.R16F),st===i.UNSIGNED_BYTE&&(pt=i.R8),st===i.UNSIGNED_SHORT&&Wt&&(pt=Wt.R16_EXT),st===i.SHORT&&Wt&&(pt=Wt.R16_SNORM_EXT)),b===i.RED_INTEGER&&(st===i.UNSIGNED_BYTE&&(pt=i.R8UI),st===i.UNSIGNED_SHORT&&(pt=i.R16UI),st===i.UNSIGNED_INT&&(pt=i.R32UI),st===i.BYTE&&(pt=i.R8I),st===i.SHORT&&(pt=i.R16I),st===i.INT&&(pt=i.R32I)),b===i.RG&&(st===i.FLOAT&&(pt=i.RG32F),st===i.HALF_FLOAT&&(pt=i.RG16F),st===i.UNSIGNED_BYTE&&(pt=i.RG8),st===i.UNSIGNED_SHORT&&Wt&&(pt=Wt.RG16_EXT),st===i.SHORT&&Wt&&(pt=Wt.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(st===i.UNSIGNED_BYTE&&(pt=i.RG8UI),st===i.UNSIGNED_SHORT&&(pt=i.RG16UI),st===i.UNSIGNED_INT&&(pt=i.RG32UI),st===i.BYTE&&(pt=i.RG8I),st===i.SHORT&&(pt=i.RG16I),st===i.INT&&(pt=i.RG32I)),b===i.RGB_INTEGER&&(st===i.UNSIGNED_BYTE&&(pt=i.RGB8UI),st===i.UNSIGNED_SHORT&&(pt=i.RGB16UI),st===i.UNSIGNED_INT&&(pt=i.RGB32UI),st===i.BYTE&&(pt=i.RGB8I),st===i.SHORT&&(pt=i.RGB16I),st===i.INT&&(pt=i.RGB32I)),b===i.RGBA_INTEGER&&(st===i.UNSIGNED_BYTE&&(pt=i.RGBA8UI),st===i.UNSIGNED_SHORT&&(pt=i.RGBA16UI),st===i.UNSIGNED_INT&&(pt=i.RGBA32UI),st===i.BYTE&&(pt=i.RGBA8I),st===i.SHORT&&(pt=i.RGBA16I),st===i.INT&&(pt=i.RGBA32I)),b===i.RGB&&(st===i.UNSIGNED_SHORT&&Wt&&(pt=Wt.RGB16_EXT),st===i.SHORT&&Wt&&(pt=Wt.RGB16_SNORM_EXT),st===i.UNSIGNED_INT_5_9_9_9_REV&&(pt=i.RGB9_E5),st===i.UNSIGNED_INT_10F_11F_11F_REV&&(pt=i.R11F_G11F_B10F)),b===i.RGBA){let gt=Dt?ja:De.getTransfer(yt);st===i.FLOAT&&(pt=i.RGBA32F),st===i.HALF_FLOAT&&(pt=i.RGBA16F),st===i.UNSIGNED_BYTE&&(pt=gt===Ge?i.SRGB8_ALPHA8:i.RGBA8),st===i.UNSIGNED_SHORT&&Wt&&(pt=Wt.RGBA16_EXT),st===i.SHORT&&Wt&&(pt=Wt.RGBA16_SNORM_EXT),st===i.UNSIGNED_SHORT_4_4_4_4&&(pt=i.RGBA4),st===i.UNSIGNED_SHORT_5_5_5_1&&(pt=i.RGB5_A1)}return(pt===i.R16F||pt===i.R32F||pt===i.RG16F||pt===i.RG32F||pt===i.RGBA16F||pt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function v(I,b){let st;return I?b===null||b===Ui||b===yr?st=i.DEPTH24_STENCIL8:b===Si?st=i.DEPTH32F_STENCIL8:b===fa&&(st=i.DEPTH24_STENCIL8,pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ui||b===yr?st=i.DEPTH_COMPONENT24:b===Si?st=i.DEPTH_COMPONENT32F:b===fa&&(st=i.DEPTH_COMPONENT16),st}function R(I,b){return U(I)===!0||I.isFramebufferTexture&&I.minFilter!==xn&&I.minFilter!==Xn?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function tt(I){let b=new WeakRef(I);n.get(I).__ref=b,y.add(b),E.register(I,b,b)}function X(I){let b=n.get(I).__ref;b!==void 0&&(y.delete(b),E.unregister(b))}function J(I){lt(I.target)}function et(I){q(I.target)}function lt(I){I.removeEventListener("dispose",J),X(I),dt(I),I.isVideoTexture&&f.delete(I),I.isHTMLTexture&&p.delete(I)}function q(I){I.removeEventListener("dispose",et),X(I),wt(I)}function ct(){for(let I of y){let b=I.deref();b!==void 0&&(b.isRenderTarget===!0?q(b):lt(b))}y.clear(),p.clear()}function dt(I){let b=n.get(I);if(b.__webglInit===void 0)return;let st=I.source,Tt=d.get(st);if(Tt){let yt=Tt[b.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&at(I),Object.keys(Tt).length===0&&d.delete(st)}n.remove(I)}function at(I){let b=n.get(I);i.deleteTexture(b.__webglTexture);let st=I.source,Tt=d.get(st);delete Tt[b.__cacheKey],a.memory.textures--}function wt(I){let b=n.get(I);b.__depthDisposeCallback&&b.__depthDisposeCallback();let st=I.depthTexture;if(st&&st.renderTarget===I&&lt(st),I.isWebGLCubeRenderTarget)for(let yt=0;yt<6;yt++){if(Array.isArray(b.__webglFramebuffer[yt]))for(let Dt=0;Dt<b.__webglFramebuffer[yt].length;Dt++)i.deleteFramebuffer(b.__webglFramebuffer[yt][Dt]);else i.deleteFramebuffer(b.__webglFramebuffer[yt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[yt])}else{if(Array.isArray(b.__webglFramebuffer))for(let yt=0;yt<b.__webglFramebuffer.length;yt++)i.deleteFramebuffer(b.__webglFramebuffer[yt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let yt=0;yt<b.__webglColorRenderbuffer.length;yt++)b.__webglColorRenderbuffer[yt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[yt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let Tt=I.textures;for(let yt=0,Dt=Tt.length;yt<Dt;yt++){let Wt=n.get(Tt[yt]);Wt.__webglTexture&&(i.deleteTexture(Wt.__webglTexture),a.memory.textures--),n.remove(Tt[yt])}n.remove(I)}let ut=0;function Mt(){ut=0}function Et(){return ut}function ie(I){ut=I}function Me(){let I=ut;return I>=s.maxTextures&&pe("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),ut+=1,I}function xt(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.mipmapsAutoUpdate),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function Yt(I,b){let st=n.get(I);if(I.isVideoTexture&&Ye(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&st.__version!==I.version){let Tt=I.image;if(Tt===null)pe("WebGLRenderer: Texture marked for update but no image data found.");else if(Tt.complete===!1)pe("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(st,I,b);return}}else I.isExternalTexture&&(st.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,st.__webglTexture,i.TEXTURE0+b)}function te(I,b){let st=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&st.__version!==I.version){ge(st,I,b);return}else I.isExternalTexture&&(st.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,st.__webglTexture,i.TEXTURE0+b)}function Vt(I,b){let st=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&st.__version!==I.version){ge(st,I,b);return}e.bindTexture(i.TEXTURE_3D,st.__webglTexture,i.TEXTURE0+b)}function It(I,b){let st=n.get(I);if(I.version>0&&st.__version!==I.version){on(st,I,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture,i.TEXTURE0+b)}let ye={[Pl]:i.REPEAT,[Xi]:i.CLAMP_TO_EDGE,[Il]:i.MIRRORED_REPEAT},cn={[xn]:i.NEAREST,[Gf]:i.NEAREST_MIPMAP_NEAREST,[yo]:i.NEAREST_MIPMAP_LINEAR,[Xn]:i.LINEAR,[uc]:i.LINEAR_MIPMAP_NEAREST,[gs]:i.LINEAR_MIPMAP_LINEAR},Kt={[qf]:i.NEVER,[Iu]:i.ALWAYS,[Yf]:i.LESS,[Cu]:i.LEQUAL,[Zf]:i.EQUAL,[Pu]:i.GEQUAL,[Jf]:i.GREATER,[$f]:i.NOTEQUAL};function me(I,b){if(b.type===Si&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Xn||b.magFilter===uc||b.magFilter===yo||b.magFilter===gs||b.minFilter===Xn||b.minFilter===uc||b.minFilter===yo||b.minFilter===gs)&&pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,ye[b.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,ye[b.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,ye[b.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,cn[b.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,cn[b.minFilter]),b.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Kt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===xn||b.minFilter!==yo&&b.minFilter!==gs||b.type===Si&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ne(I,b){let st=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",J),tt(b));let Tt=b.source,yt=d.get(Tt);yt===void 0&&(yt={},d.set(Tt,yt));let Dt=xt(b);if(Dt!==I.__cacheKey){yt[Dt]===void 0&&(yt[Dt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,st=!0),yt[Dt].usedTimes++;let Wt=yt[I.__cacheKey];Wt!==void 0&&(yt[I.__cacheKey].usedTimes--,Wt.usedTimes===0&&at(b)),I.__cacheKey=Dt,I.__webglTexture=yt[Dt].texture}return st}function xe(I,b,st){return Math.floor(Math.floor(I/st)/b)}function Bt(I,b,st,Tt){let Dt=I.updateRanges;if(Dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,st,Tt,b.data);else{Dt.sort((O,nt)=>O.start-nt.start);let Wt=0;for(let O=1;O<Dt.length;O++){let nt=Dt[Wt],K=Dt[O],_t=nt.start+nt.count,Rt=xe(K.start,b.width,4),Ft=xe(nt.start,b.width,4);K.start<=_t+1&&Rt===Ft&&xe(K.start+K.count-1,b.width,4)===Rt?nt.count=Math.max(nt.count,K.start+K.count-nt.start):(++Wt,Dt[Wt]=K)}Dt.length=Wt+1;let pt=e.getParameter(i.UNPACK_ROW_LENGTH),gt=e.getParameter(i.UNPACK_SKIP_PIXELS),zt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let O=0,nt=Dt.length;O<nt;O++){let K=Dt[O],_t=Math.floor(K.start/4),Rt=Math.ceil(K.count/4),Ft=_t%b.width,ne=Math.floor(_t/b.width),Te=Rt,Ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,ne),e.texSubImage2D(i.TEXTURE_2D,0,Ft,ne,Te,Ct,st,Tt,b.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,pt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,zt)}}function ge(I,b,st){let Tt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Tt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Tt=i.TEXTURE_3D);let yt=Ne(I,b),Dt=b.source;e.bindTexture(Tt,I.__webglTexture,i.TEXTURE0+st);let Wt=n.get(Dt);if(Dt.version!==Wt.__version||yt===!0){if(e.activeTexture(i.TEXTURE0+st),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let Ct=De.getPrimaries(De.workingColorSpace),Pt=b.colorSpace===_s?null:De.getPrimaries(b.colorSpace),qt=b.colorSpace===_s||Ct===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let gt=A(b.image,!1,s.maxTextureSize);gt=re(b,gt);let zt=r.convert(b.format,b.colorSpace),O=r.convert(b.type),nt=D(b.internalFormat,zt,O,b.normalized,b.colorSpace,b.isVideoTexture);me(Tt,b);let K,_t=b.mipmaps,Rt=b.isVideoTexture!==!0,Ft=Wt.__version===void 0||yt===!0,ne=Dt.dataReady,Te=R(b,gt);if(b.isDepthTexture)nt=v(b.format===xs,b.type),Ft&&(Rt?e.texStorage2D(i.TEXTURE_2D,1,nt,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,nt,gt.width,gt.height,0,zt,O,null));else if(b.isDataTexture)if(_t.length>0){Rt&&Ft&&e.texStorage2D(i.TEXTURE_2D,Te,nt,_t[0].width,_t[0].height);for(let Ct=0,Pt=_t.length;Ct<Pt;Ct++)K=_t[Ct],Rt?ne&&e.texSubImage2D(i.TEXTURE_2D,Ct,0,0,K.width,K.height,zt,O,K.data):e.texImage2D(i.TEXTURE_2D,Ct,nt,K.width,K.height,0,zt,O,K.data);b.generateMipmaps=!1}else Rt?(Ft&&e.texStorage2D(i.TEXTURE_2D,Te,nt,gt.width,gt.height),ne&&Bt(b,gt,zt,O)):e.texImage2D(i.TEXTURE_2D,0,nt,gt.width,gt.height,0,zt,O,gt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Rt&&Ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Te,nt,_t[0].width,_t[0].height,gt.depth);for(let Ct=0,Pt=_t.length;Ct<Pt;Ct++)if(K=_t[Ct],b.format!==Fi)if(zt!==null)if(Rt){if(ne)if(b.layerUpdates.size>0){let qt=Gu(K.width,K.height,b.format,b.type);for(let Ut of b.layerUpdates){let Fe=K.data.subarray(Ut*qt/K.data.BYTES_PER_ELEMENT,(Ut+1)*qt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ct,0,0,Ut,K.width,K.height,1,zt,Fe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ct,0,0,0,K.width,K.height,gt.depth,zt,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ct,nt,K.width,K.height,gt.depth,0,K.data,0,0);else pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Rt?ne&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Ct,0,0,0,K.width,K.height,gt.depth,zt,O,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Ct,nt,K.width,K.height,gt.depth,0,zt,O,K.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Rt&&Ft&&e.texStorage2D(i.TEXTURE_2D,Te,nt,_t[0].width,_t[0].height);for(let Ct=0,Pt=_t.length;Ct<Pt;Ct++)K=_t[Ct],b.format!==Fi?zt!==null?Rt?ne&&e.compressedTexSubImage2D(i.TEXTURE_2D,Ct,0,0,K.width,K.height,zt,K.data):e.compressedTexImage2D(i.TEXTURE_2D,Ct,nt,K.width,K.height,0,K.data):pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Rt?ne&&e.texSubImage2D(i.TEXTURE_2D,Ct,0,0,K.width,K.height,zt,O,K.data):e.texImage2D(i.TEXTURE_2D,Ct,nt,K.width,K.height,0,zt,O,K.data)}else if(b.isDataArrayTexture)if(Rt){if(Ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Te,nt,gt.width,gt.height,gt.depth),ne)if(b.layerUpdates.size>0){let Ct=Gu(gt.width,gt.height,b.format,b.type);for(let Pt of b.layerUpdates){let qt=gt.data.subarray(Pt*Ct/gt.data.BYTES_PER_ELEMENT,(Pt+1)*Ct/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Pt,gt.width,gt.height,1,zt,O,qt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,zt,O,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,nt,gt.width,gt.height,gt.depth,0,zt,O,gt.data);else if(b.isData3DTexture)Rt?(Ft&&e.texStorage3D(i.TEXTURE_3D,Te,nt,gt.width,gt.height,gt.depth),ne&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,zt,O,gt.data)):e.texImage3D(i.TEXTURE_3D,0,nt,gt.width,gt.height,gt.depth,0,zt,O,gt.data);else if(b.isFramebufferTexture){if(Ft)if(Rt)e.texStorage2D(i.TEXTURE_2D,Te,nt,gt.width,gt.height);else{let Ct=gt.width,Pt=gt.height;for(let qt=0;qt<Te;qt++)e.texImage2D(i.TEXTURE_2D,qt,nt,Ct,Pt,0,zt,O,null),Ct>>=1,Pt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let Ct=i.canvas;if(Ct.hasAttribute("layoutsubtree")||Ct.setAttribute("layoutsubtree","true"),gt.parentNode!==Ct){Ct.appendChild(gt),p.add(b),Ct.onpaint=Pt=>{let qt=Pt.changedElements;for(let Ut of p)qt.includes(Ut.image)&&(Ut.needsUpdate=!0)},Ct.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,gt);else{let qt=i.RGBA,Ut=i.RGBA,Fe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,qt,Ut,Fe,gt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_t.length>0){if(Rt&&Ft){let Ct=he(_t[0]);e.texStorage2D(i.TEXTURE_2D,Te,nt,Ct.width,Ct.height)}for(let Ct=0,Pt=_t.length;Ct<Pt;Ct++)K=_t[Ct],Rt?ne&&e.texSubImage2D(i.TEXTURE_2D,Ct,0,0,zt,O,K):e.texImage2D(i.TEXTURE_2D,Ct,nt,zt,O,K);b.generateMipmaps=!1}else if(Rt){if(Ft){let Ct=he(gt);e.texStorage2D(i.TEXTURE_2D,Te,nt,Ct.width,Ct.height)}ne&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,zt,O,gt)}else e.texImage2D(i.TEXTURE_2D,0,nt,zt,O,gt);U(b)&&b.mipmapsAutoUpdate===!0&&C(Tt),Wt.__version=Dt.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function on(I,b,st){if(b.image.length!==6)return;let Tt=Ne(I,b),yt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+st);let Dt=n.get(yt);if(yt.version!==Dt.__version||Tt===!0){e.activeTexture(i.TEXTURE0+st);let Wt=De.getPrimaries(De.workingColorSpace),pt=b.colorSpace===_s?null:De.getPrimaries(b.colorSpace),gt=b.colorSpace===_s||Wt===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let zt=b.isCompressedTexture||b.image[0].isCompressedTexture,O=b.image[0]&&b.image[0].isDataTexture,nt=[];for(let Ut=0;Ut<6;Ut++)!zt&&!O?nt[Ut]=A(b.image[Ut],!0,s.maxCubemapSize):nt[Ut]=O?b.image[Ut].image:b.image[Ut],nt[Ut]=re(b,nt[Ut]);let K=nt[0],_t=r.convert(b.format,b.colorSpace),Rt=r.convert(b.type),Ft=D(b.internalFormat,_t,Rt,b.normalized,b.colorSpace),ne=b.isVideoTexture!==!0,Te=Dt.__version===void 0||Tt===!0,Ct=yt.dataReady,Pt=R(b,K);me(i.TEXTURE_CUBE_MAP,b);let qt;if(b.isDepthTexture){if(Ft=v(b.format===xs,b.type),Te)if(ne)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ft,K.width,K.height);else for(let Ut=0;Ut<6;Ut++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Ft,K.width,K.height,0,_t,Rt,null)}else if(zt){ne&&Te&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Ft,K.width,K.height);for(let Ut=0;Ut<6;Ut++){qt=nt[Ut].mipmaps;for(let Fe=0;Fe<qt.length;Fe++){let Ke=qt[Fe];b.format!==Fi?_t!==null?ne?Ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Fe,0,0,Ke.width,Ke.height,_t,Ke.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Fe,Ft,Ke.width,Ke.height,0,Ke.data):pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ne?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Fe,0,0,Ke.width,Ke.height,_t,Rt,Ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Fe,Ft,Ke.width,Ke.height,0,_t,Rt,Ke.data)}}}else{if(qt=b.mipmaps,ne&&Te){qt.length>0&&Pt++;let Ut=he(nt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Ft,Ut.width,Ut.height)}for(let Ut=0;Ut<6;Ut++)if(O){ne?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,nt[Ut].width,nt[Ut].height,_t,Rt,nt[Ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Ft,nt[Ut].width,nt[Ut].height,0,_t,Rt,nt[Ut].data);for(let Fe=0;Fe<qt.length;Fe++){let en=qt[Fe].image[Ut].image;ne?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Fe+1,0,0,en.width,en.height,_t,Rt,en.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Fe+1,Ft,en.width,en.height,0,_t,Rt,en.data)}}else{ne?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,_t,Rt,nt[Ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Ft,_t,Rt,nt[Ut]);for(let Fe=0;Fe<qt.length;Fe++){let Ke=qt[Fe];ne?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Fe+1,0,0,_t,Rt,Ke.image[Ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Fe+1,Ft,_t,Rt,Ke.image[Ut])}}}U(b)&&b.mipmapsAutoUpdate===!0&&C(i.TEXTURE_CUBE_MAP),Dt.__version=yt.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function Je(I,b,st,Tt,yt,Dt){let Wt=r.convert(st.format,st.colorSpace),pt=r.convert(st.type),gt=D(st.internalFormat,Wt,pt,st.normalized,st.colorSpace),zt=n.get(b),O=n.get(st);if(O.__renderTarget=b,!zt.__hasExternalTextures){let nt=Math.max(1,b.width>>Dt),K=Math.max(1,b.height>>Dt);yt===i.TEXTURE_3D||yt===i.TEXTURE_2D_ARRAY?e.texImage3D(yt,Dt,gt,nt,K,b.depth,0,Wt,pt,null):e.texImage2D(yt,Dt,gt,nt,K,0,Wt,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Nt(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,yt,O.__webglTexture,0,_e(b)):(yt===i.TEXTURE_2D||yt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Tt,yt,O.__webglTexture,Dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zn(I,b,st){if(i.bindRenderbuffer(i.RENDERBUFFER,I),b.depthBuffer){let Tt=b.depthTexture,yt=Tt&&Tt.isDepthTexture?Tt.type:null,Dt=v(b.stencilBuffer,yt),Wt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Nt(b)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(b),Dt,b.width,b.height):st?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(b),Dt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Dt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Wt,i.RENDERBUFFER,I)}else{let Tt=b.textures;for(let yt=0;yt<Tt.length;yt++){let Dt=Tt[yt],Wt=r.convert(Dt.format,Dt.colorSpace),pt=r.convert(Dt.type),gt=D(Dt.internalFormat,Wt,pt,Dt.normalized,Dt.colorSpace);Nt(b)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(b),gt,b.width,b.height):st?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(b),gt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,gt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $e(I,b,st){let Tt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let yt=n.get(b.depthTexture);yt.__renderTarget=b;let Dt=Tt?b.depthTexture.image[0]:b.depthTexture.image;(!yt.__webglTexture||Dt.width!==b.width||Dt.height!==b.height)&&(Dt.width=b.width,Dt.height=b.height,b.depthTexture.needsUpdate=!0),Tt?It(b.depthTexture,0):Yt(b.depthTexture,0);let Wt=yt.__webglTexture,pt=_e(b),gt=Tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+st:i.TEXTURE_2D,zt=b.depthTexture.format===xs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===cs)Nt(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,zt,gt,Wt,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,zt,gt,Wt,0);else if(b.depthTexture.format===xs)Nt(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,zt,gt,Wt,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,zt,gt,Wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dn(I){let b=n.get(I),st=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let Tt=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Tt){let yt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Tt.removeEventListener("dispose",yt)};Tt.addEventListener("dispose",yt),b.__depthDisposeCallback=yt}b.__boundDepthTexture=Tt}if(I.depthTexture&&!b.__autoAllocateDepthBuffer)if(st)for(let Tt=0;Tt<6;Tt++)$e(b.__webglFramebuffer[Tt],I,Tt);else I.texture.mipmaps.length>0?$e(b.__webglFramebuffer[0],I,0):$e(b.__webglFramebuffer,I,0);else if(st){b.__webglDepthbuffer=[];for(let Tt=0;Tt<6;Tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[Tt]),b.__webglDepthbuffer[Tt]===void 0)b.__webglDepthbuffer[Tt]=i.createRenderbuffer(),Zn(b.__webglDepthbuffer[Tt],I,!1);else{let yt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=b.__webglDepthbuffer[Tt];i.bindRenderbuffer(i.RENDERBUFFER,Dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,Dt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Zn(b.__webglDepthbuffer,I,!1);else{let yt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,Dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Cn(I,b,st){let Tt=n.get(I);b!==void 0&&Je(Tt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),st!==void 0&&dn(I)}function Gn(I){let b=I.texture,st=n.get(I),Tt=n.get(b);I.addEventListener("dispose",et),tt(I);let yt=I.textures,Dt=I.isWebGLCubeRenderTarget===!0,Wt=yt.length>1;if(Wt||(Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture()),Tt.__version=b.version,a.memory.textures++),Dt){st.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(b.mipmaps.length>0){st.__webglFramebuffer[pt]=[];for(let gt=0;gt<b.mipmaps.length;gt++)st.__webglFramebuffer[pt][gt]=i.createFramebuffer()}else st.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(b.mipmaps.length>0){st.__webglFramebuffer=[];for(let pt=0;pt<b.mipmaps.length;pt++)st.__webglFramebuffer[pt]=i.createFramebuffer()}else st.__webglFramebuffer=i.createFramebuffer();if(Wt)for(let pt=0,gt=yt.length;pt<gt;pt++){let zt=n.get(yt[pt]);zt.__webglTexture===void 0&&(zt.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&Nt(I)===!1){st.__webglMultisampledFramebuffer=i.createFramebuffer(),st.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let pt=0;pt<yt.length;pt++){let gt=yt[pt];st.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,st.__webglColorRenderbuffer[pt]);let zt=r.convert(gt.format,gt.colorSpace),O=r.convert(gt.type),nt=D(gt.internalFormat,zt,O,gt.normalized,gt.colorSpace,I.isXRRenderTarget===!0),K=_e(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,nt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,st.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(st.__webglDepthRenderbuffer=i.createRenderbuffer(),Zn(st.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Dt){e.bindTexture(i.TEXTURE_CUBE_MAP,Tt.__webglTexture),me(i.TEXTURE_CUBE_MAP,b);for(let pt=0;pt<6;pt++)if(b.mipmaps.length>0)for(let gt=0;gt<b.mipmaps.length;gt++)Je(st.__webglFramebuffer[pt][gt],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,gt);else Je(st.__webglFramebuffer[pt],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);U(b)?C(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(Wt){for(let pt=0,gt=yt.length;pt<gt;pt++){let zt=yt[pt],O=n.get(zt),nt=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(nt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,O.__webglTexture),me(nt,zt),Je(st.__webglFramebuffer,I,zt,i.COLOR_ATTACHMENT0+pt,nt,0),U(zt)&&C(nt)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(pt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,Tt.__webglTexture),me(pt,b),b.mipmaps.length>0)for(let gt=0;gt<b.mipmaps.length;gt++)Je(st.__webglFramebuffer[gt],I,b,i.COLOR_ATTACHMENT0,pt,gt);else Je(st.__webglFramebuffer,I,b,i.COLOR_ATTACHMENT0,pt,0);U(b)?C(pt):b.mipmaps.length>0&&i.texParameteri(pt,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&dn(I)}function z(I){let b=I.textures;for(let st=0,Tt=b.length;st<Tt;st++){let yt=b[st];if(U(yt)&&yt.mipmapsAutoUpdate===!0){let Dt=k(I),Wt=n.get(yt).__webglTexture;e.bindTexture(Dt,Wt),C(Dt),e.unbindTexture()}}}let Vn=[];function se(I){if(I.samples>0){if(Nt(I)===!1){let b=I.textures,st=I.width,Tt=I.height,yt=i.COLOR_BUFFER_BIT,Dt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Wt=n.get(I),pt=b.length>1;if(pt)for(let zt=0;zt<b.length;zt++)e.bindFramebuffer(i.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let zt=0;zt<b.length;zt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(yt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(yt|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Wt.__webglColorRenderbuffer[zt]);let O=n.get(b[zt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,O,0)}i.blitFramebuffer(0,0,st,Tt,0,0,st,Tt,yt,i.NEAREST),h===!0&&(Vn.length=0,Vn.push(i.COLOR_ATTACHMENT0+zt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Vn.push(Dt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Vn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let zt=0;zt<b.length;zt++){e.bindFramebuffer(i.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,Wt.__webglColorRenderbuffer[zt]);let O=n.get(b[zt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,O,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&h){let b=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function _e(I){return Math.min(s.maxSamples,I.samples)}function Nt(I){let b=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ye(I){let b=a.render.frame;f.get(I)!==b&&(f.set(I,b),I.update())}function re(I,b){let st=I.colorSpace,Tt=I.format,yt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||st!==Ka&&st!==_s&&(De.getTransfer(st)===Ge?(Tt!==Fi||yt!==jn)&&pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ve("WebGLTextures: Unsupported texture color space:",st)),b}function he(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(u.width=I.naturalWidth||I.width,u.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(u.width=I.displayWidth,u.height=I.displayHeight):(u.width=I.width,u.height=I.height),u}this.allocateTextureUnit=Me,this.resetTextureUnits=Mt,this.getTextureUnits=Et,this.setTextureUnits=ie,this.setTexture2D=Yt,this.setTexture2DArray=te,this.setTexture3D=Vt,this.setTextureCube=It,this.rebindTextures=Cn,this.setupRenderTarget=Gn,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=dn,this.setupFrameBufferTexture=Je,this.useMultisampledRTT=Nt,this.dispose=ct}function Sv(i,t){function e(n,s=_s){let r,a=De.getTransfer(s);if(n===jn)return i.UNSIGNED_BYTE;if(n===fc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Tu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Su)return i.BYTE;if(n===Eu)return i.SHORT;if(n===fa)return i.UNSIGNED_SHORT;if(n===dc)return i.INT;if(n===Ui)return i.UNSIGNED_INT;if(n===Si)return i.FLOAT;if(n===Oi)return i.HALF_FLOAT;if(n===Au)return i.ALPHA;if(n===Ru)return i.RGB;if(n===Fi)return i.RGBA;if(n===cs)return i.DEPTH_COMPONENT;if(n===xs)return i.DEPTH_STENCIL;if(n===mc)return i.RED;if(n===gc)return i.RED_INTEGER;if(n===Qs)return i.RG;if(n===xc)return i.RG_INTEGER;if(n===_c)return i.RGBA_INTEGER;if(n===vo||n===Mo||n===bo||n===So)if(a===Ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yc||n===vc||n===Mc||n===bc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sc||n===Ec||n===wc||n===Tc||n===Ac||n===Eo||n===Rc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sc||n===Ec)return a===Ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Tc)return r.COMPRESSED_R11_EAC;if(n===Ac)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Eo)return r.COMPRESSED_RG11_EAC;if(n===Rc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Cc||n===Pc||n===Ic||n===Lc||n===Nc||n===Dc||n===Uc||n===Oc||n===Fc||n===Bc||n===kc||n===zc||n===Hc||n===Gc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ic)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vc||n===Wc||n===Xc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Vc)return a===Ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qc||n===Yc||n===wo||n===Zc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===qc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===yr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ev=`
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

}`,Ku=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new lo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new bi({vertexShader:Ev,fragmentShader:wv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new ps(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ju=class extends Ni{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",h=1,u=null,f=null,p=null,g=null,d=null,y=null,E=typeof XRWebGLBinding<"u",x=new Ku,_={},A=e.getContextAttributes(),U=null,C=null,k=[],D=[],v=new Qt,R=null,tt=null,X=new Wn;X.viewport=new an;let J=new Wn;J.viewport=new an;let et=[X,J],lt=new ac,q=null,ct=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(xt){let Yt=k[xt];return Yt===void 0&&(Yt=new na,k[xt]=Yt),Yt.getTargetRaySpace()},this.getControllerGrip=function(xt){let Yt=k[xt];return Yt===void 0&&(Yt=new na,k[xt]=Yt),Yt.getGripSpace()},this.getHand=function(xt){let Yt=k[xt];return Yt===void 0&&(Yt=new na,k[xt]=Yt),Yt.getHandSpace()};function dt(xt){let Yt=D.indexOf(xt.inputSource);if(Yt===-1)return;let te=k[Yt];te!==void 0&&(te.update(xt.inputSource,xt.frame,u||a),te.dispatchEvent({type:xt.type,data:xt.inputSource}))}function at(){s.removeEventListener("select",dt),s.removeEventListener("selectstart",dt),s.removeEventListener("selectend",dt),s.removeEventListener("squeeze",dt),s.removeEventListener("squeezestart",dt),s.removeEventListener("squeezeend",dt),s.removeEventListener("end",at),s.removeEventListener("inputsourceschange",wt);for(let xt=0;xt<k.length;xt++){let Yt=D[xt];Yt!==null&&(D[xt]=null,k[xt].disconnect(Yt))}q=null,ct=null,x.reset();for(let xt in _)delete _[xt];if(t.setRenderTarget(U),d=null,g=null,p=null,s=null,C=null,Me.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(v.width,v.height,!1),tt!==null){let xt=tt.camera;xt.fov=tt.fov,xt.zoom=tt.zoom,xt.updateProjectionMatrix(),tt=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(xt){r=xt,n.isPresenting===!0&&pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(xt){l=xt,n.isPresenting===!0&&pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(xt){u=xt},this.getBaseLayer=function(){return g!==null?g:d},this.getBinding=function(){return p===null&&E&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(xt){if(s=xt,s!==null){if(U=t.getRenderTarget(),s.addEventListener("select",dt),s.addEventListener("selectstart",dt),s.addEventListener("selectend",dt),s.addEventListener("squeeze",dt),s.addEventListener("squeezestart",dt),s.addEventListener("squeezeend",dt),s.addEventListener("end",at),s.addEventListener("inputsourceschange",wt),A.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(v),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,Vt=null,It=null;A.depth&&(It=A.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,te=A.stencil?xs:cs,Vt=A.stencil?yr:Ui);let ye={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:r};p=this.getBinding(),g=p.createProjectionLayer(ye),s.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),C=new li(g.textureWidth,g.textureHeight,{format:Fi,type:jn,depthTexture:new fs(g.textureWidth,g.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:A.stencil,colorSpace:t.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let te={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,te),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),C=new li(d.framebufferWidth,d.framebufferHeight,{format:Fi,type:jn,colorSpace:t.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(h),u=null,a=await s.requestReferenceSpace(l),Me.setContext(s),Me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function wt(xt){for(let Yt=0;Yt<xt.removed.length;Yt++){let te=xt.removed[Yt],Vt=D.indexOf(te);Vt>=0&&(D[Vt]=null,k[Vt].disconnect(te))}for(let Yt=0;Yt<xt.added.length;Yt++){let te=xt.added[Yt],Vt=D.indexOf(te);if(Vt===-1){for(let ye=0;ye<k.length;ye++)if(ye>=D.length){D.push(te),Vt=ye;break}else if(D[ye]===null){D[ye]=te,Vt=ye;break}if(Vt===-1)break}let It=k[Vt];It&&It.connect(te)}}function ut(xt,Yt){Yt===null?xt.matrixWorld.copy(xt.matrix):xt.matrixWorld.multiplyMatrices(Yt.matrixWorld,xt.matrix),xt.matrixWorldInverse.copy(xt.matrixWorld).invert()}this.updateCamera=function(xt){if(s===null)return;let Yt=xt.near,te=xt.far;x.texture!==null&&(x.depthNear>0&&(Yt=x.depthNear),x.depthFar>0&&(te=x.depthFar)),lt.near=J.near=X.near=Yt,lt.far=J.far=X.far=te,(q!==lt.near||ct!==lt.far)&&(s.updateRenderState({depthNear:lt.near,depthFar:lt.far}),q=lt.near,ct=lt.far),lt.layers.mask=xt.layers.mask|6,X.layers.mask=lt.layers.mask&-5,J.layers.mask=lt.layers.mask&-3;let Vt=xt.parent,It=lt.cameras;ut(lt,Vt);for(let ye=0;ye<It.length;ye++)ut(It[ye],Vt);lt.projectionMatrix.copy(X.projectionMatrix),lt.projectionMatrixInverse.copy(X.projectionMatrixInverse),tt===null&&xt.isPerspectiveCamera&&(tt={camera:xt,fov:xt.fov,zoom:xt.zoom}),Mt(xt,lt,Vt)};function Mt(xt,Yt,te){te===null?xt.matrix.copy(Yt.matrixWorld):(xt.matrix.copy(te.matrixWorld),xt.matrix.invert(),xt.matrix.multiply(Yt.matrixWorld)),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.updateMatrixWorld(!0),xt.projectionMatrix.copy(Yt.projectionMatrix),xt.projectionMatrixInverse.copy(Yt.projectionMatrixInverse),xt.isPerspectiveCamera&&(xt.fov=Qr*2*Math.atan(1/xt.projectionMatrix.elements[5]),xt.zoom=1)}this.getCamera=function(){return lt},this.getFoveation=function(){if(!(g===null&&d===null))return h},this.setFoveation=function(xt){h=xt,g!==null&&(g.fixedFoveation=xt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=xt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(lt)},this.getCameraTexture=function(xt){return _[xt]};let Et=null;function ie(xt,Yt){if(f=Yt.getViewerPose(u||a),y=Yt,f!==null){let te=f.views;d!==null&&(t.setRenderTargetFramebuffer(C,d.framebuffer),t.setRenderTarget(C));let Vt=!1;te.length!==lt.cameras.length&&(lt.cameras.length=0,Vt=!0);for(let Kt=0;Kt<te.length;Kt++){let me=te[Kt],Ne=null;if(d!==null)Ne=d.getViewport(me);else{let Bt=p.getViewSubImage(g,me);Ne=Bt.viewport,Kt===0&&(t.setRenderTargetTextures(C,Bt.colorTexture,Bt.depthStencilTexture),t.setRenderTarget(C))}let xe=et[Kt];xe===void 0&&(xe=new Wn,xe.layers.enable(Kt),xe.viewport=new an,et[Kt]=xe),xe.matrix.fromArray(me.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(me.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),Kt===0&&(lt.matrix.copy(xe.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale)),Vt===!0&&lt.cameras.push(xe)}let It=s.enabledFeatures;if(It&&It.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&E){p=n.getBinding();let Kt=p.getDepthInformation(te[0]);Kt&&Kt.isValid&&Kt.texture&&x.init(Kt,s.renderState)}if(It&&It.includes("camera-access")&&E){t.state.unbindTexture(),p=n.getBinding();for(let Kt=0;Kt<te.length;Kt++){let me=te[Kt].camera;if(me){let Ne=_[me];Ne||(Ne=new lo,_[me]=Ne);let xe=p.getCameraImage(me);Ne.sourceTexture=xe}}}}for(let te=0;te<k.length;te++){let Vt=D[te],It=k[te];Vt!==null&&It!==void 0&&It.update(Vt,Yt,u||a)}Et&&Et(xt,Yt),Yt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Yt}),y=null}let Me=new Cp;Me.setAnimationLoop(ie),this.setAnimationLoop=function(xt){Et=xt},this.dispose=function(){}}},Tv=new Be,kp=new Ee;kp.set(-1,0,0,0,1,0,0,0,1);function Av(i,t){function e(x,_){x.matrixAutoUpdate===!0&&x.updateMatrix(),_.value.copy(x.matrix)}function n(x,_){_.color.getRGB(x.fogColor.value,ku(i)),_.isFog?(x.fogNear.value=_.near,x.fogFar.value=_.far):_.isFogExp2&&(x.fogDensity.value=_.density)}function s(x,_,A,U,C){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(x,_):_.isMeshLambertMaterial?(r(x,_),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(x,_),p(x,_)):_.isMeshPhongMaterial?(r(x,_),f(x,_),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(x,_),g(x,_),_.isMeshPhysicalMaterial&&d(x,_,C)):_.isMeshMatcapMaterial?(r(x,_),y(x,_)):_.isMeshDepthMaterial?r(x,_):_.isMeshDistanceMaterial?(r(x,_),E(x,_)):_.isMeshNormalMaterial?r(x,_):_.isLineBasicMaterial?(a(x,_),_.isLineDashedMaterial&&l(x,_)):_.isPointsMaterial?h(x,_,A,U):_.isSpriteMaterial?u(x,_):_.isShadowMaterial?(x.color.value.copy(_.color),x.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(x,_){x.opacity.value=_.opacity,_.color&&x.diffuse.value.copy(_.color),_.emissive&&x.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(x.map.value=_.map,e(_.map,x.mapTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,e(_.alphaMap,x.alphaMapTransform)),_.bumpMap&&(x.bumpMap.value=_.bumpMap,e(_.bumpMap,x.bumpMapTransform),x.bumpScale.value=_.bumpScale,_.side===Rn&&(x.bumpScale.value*=-1)),_.normalMap&&(x.normalMap.value=_.normalMap,e(_.normalMap,x.normalMapTransform),x.normalScale.value.copy(_.normalScale),_.side===Rn&&x.normalScale.value.negate()),_.displacementMap&&(x.displacementMap.value=_.displacementMap,e(_.displacementMap,x.displacementMapTransform),x.displacementScale.value=_.displacementScale,x.displacementBias.value=_.displacementBias),_.emissiveMap&&(x.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,x.emissiveMapTransform)),_.specularMap&&(x.specularMap.value=_.specularMap,e(_.specularMap,x.specularMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest);let A=t.get(_),U=A.envMap,C=A.envMapRotation;U&&(x.envMap.value=U,x.envMapRotation.value.setFromMatrix4(Tv.makeRotationFromEuler(C)).transpose(),U.isCubeTexture&&U.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(kp),x.reflectivity.value=_.reflectivity,x.ior.value=_.ior,x.refractionRatio.value=_.refractionRatio),_.lightMap&&(x.lightMap.value=_.lightMap,x.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,x.lightMapTransform)),_.aoMap&&(x.aoMap.value=_.aoMap,x.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,x.aoMapTransform))}function a(x,_){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,_.map&&(x.map.value=_.map,e(_.map,x.mapTransform))}function l(x,_){x.dashSize.value=_.dashSize,x.totalSize.value=_.dashSize+_.gapSize,x.scale.value=_.scale}function h(x,_,A,U){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,x.size.value=_.size*A,x.scale.value=U*.5,_.map&&(x.map.value=_.map,e(_.map,x.uvTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,e(_.alphaMap,x.alphaMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest)}function u(x,_){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,x.rotation.value=_.rotation,_.map&&(x.map.value=_.map,e(_.map,x.mapTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,e(_.alphaMap,x.alphaMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest)}function f(x,_){x.specular.value.copy(_.specular),x.shininess.value=Math.max(_.shininess,1e-4)}function p(x,_){_.gradientMap&&(x.gradientMap.value=_.gradientMap)}function g(x,_){x.metalness.value=_.metalness,_.metalnessMap&&(x.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,x.metalnessMapTransform)),x.roughness.value=_.roughness,_.roughnessMap&&(x.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,x.roughnessMapTransform)),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)}function d(x,_,A){x.ior.value=_.ior,_.diffuseRoughness>0&&(x.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),_.sheen>0&&(x.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),x.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(x.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,x.sheenColorMapTransform)),_.sheenRoughnessMap&&(x.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,x.sheenRoughnessMapTransform))),_.clearcoat>0&&(x.clearcoat.value=_.clearcoat,x.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(x.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,x.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(x.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Rn&&x.clearcoatNormalScale.value.negate())),_.dispersion>0&&(x.dispersion.value=_.dispersion),_.retroreflectivity>0&&(x.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(x.iridescence.value=_.iridescence,x.iridescenceIOR.value=_.iridescenceIOR,x.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(x.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,x.iridescenceMapTransform)),_.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),_.transmission>0&&(x.transmission.value=_.transmission,x.transmissionSamplerMap.value=A.texture,x.transmissionSamplerSize.value.set(A.width,A.height),_.transmissionMap&&(x.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,x.transmissionMapTransform)),x.thickness.value=_.thickness,_.thicknessMap&&(x.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=_.attenuationDistance,x.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(x.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(x.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=_.specularIntensity,x.specularColor.value.copy(_.specularColor),_.specularColorMap&&(x.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,x.specularColorMapTransform)),_.specularIntensityMap&&(x.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,x.specularIntensityMapTransform))}function y(x,_){_.matcap&&(x.matcap.value=_.matcap)}function E(x,_){let A=t.get(_).light;x.referencePosition.value.setFromMatrixPosition(A.matrixWorld),x.nearDistance.value=A.shadow.camera.near,x.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Rv(i,t,e,n){let s={},r={};function a(A,U){let C=U.program;n.uniformBlockBinding(A,C,s[A.id])}function l(A,U){let C=s[A.id];C===void 0&&(y(A),C=h(A),s[A.id]=C,A.addEventListener("dispose",x));let k=U.program;n.updateUBOMapping(A,k);let D=t.render.frame;r[A.id]!==D&&(u(A),r[A.id]=D)}function h(A){let U=i.createBuffer(),C=A.__size,k=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,U),i.bufferData(i.UNIFORM_BUFFER,C,k),i.bindBuffer(i.UNIFORM_BUFFER,null),U}function u(A){let U=s[A.id],C=A.uniforms,k=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,U);for(let D=0,v=C.length;D<v;D++){let R=C[D];if(Array.isArray(R))for(let tt=0,X=R.length;tt<X;tt++)f(R[tt],D,tt,k);else f(R,D,0,k)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(A,U,C,k){if(g(A,U,C,k)===!0){let D=A.__offset,v=A.value;if(Array.isArray(v)){let R=0;for(let tt=0;tt<v.length;tt++){let X=v[tt],J=E(X,!0);p(X,A.__data,R),R+=J.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,A.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,D,A.__data)}}function p(A,U,C){typeof A=="number"||typeof A=="boolean"?U[C]=A:A.isMatrix3?(U[C]=A.elements[0],U[C+1]=A.elements[1],U[C+2]=A.elements[2],U[C+3]=0,U[C+4]=A.elements[3],U[C+5]=A.elements[4],U[C+6]=A.elements[5],U[C+7]=0,U[C+8]=A.elements[6],U[C+9]=A.elements[7],U[C+10]=A.elements[8],U[C+11]=0):ArrayBuffer.isView(A)?U.set(A.subarray(0,U.length-C),C):A.toArray(U,C)}function g(A,U,C,k){let D=A.value,v=U+"_"+C;if(Array.isArray(D)){k[v]===void 0&&(k[v]=[]);let R=k[v],tt=!1;for(let X=0;X<D.length;X++)d(D[X],R,X)===!0&&(tt=!0);return tt}return d(D,k,v)}function d(A,U,C){if(U[C]===void 0)return typeof A=="number"||typeof A=="boolean"?U[C]=A:ArrayBuffer.isView(A)?U[C]=A.slice():U[C]=A.clone(),!0;{let k=U[C];if(typeof A=="number"||typeof A=="boolean"){if(k!==A)return U[C]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(k.equals(A)===!1)return k.copy(A),!0}}return!1}function y(A){let U=A.uniforms,C=0,k=16;for(let v=0,R=U.length;v<R;v++){let tt=Array.isArray(U[v])?U[v]:[U[v]];for(let X=0,J=tt.length;X<J;X++){let et=tt[X],lt=Array.isArray(et.value)?et.value:[et.value],q=Array.isArray(U[v])||Array.isArray(et.value),ct=C;for(let at=0,wt=lt.length;at<wt;at++){let ut=lt[at],Mt=E(ut,q),Et=C%k,ie=Et%Mt.boundary,Me=Et+ie;C+=ie,Me!==0&&k-Me<Mt.storage&&(C+=k-Me),at===0&&(ct=C),C+=Mt.storage}let dt=et.type==="int"?Int32Array:et.type==="uint"?Uint32Array:Float32Array;et.__data=new dt((C-ct)/Float32Array.BYTES_PER_ELEMENT),et.__offset=ct}}let D=C%k;return D>0&&(C+=k-D),A.__size=C,A.__cache={},this}function E(A,U){let C={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(C.boundary=4,C.storage=4):A.isVector2?(C.boundary=8,C.storage=8):A.isVector3||A.isColor?(C.boundary=16,C.storage=12):A.isVector4?(C.boundary=16,C.storage=16):A.isMatrix3?(C.boundary=16,C.storage=48):A.isMatrix4?(C.boundary=16,C.storage=64):A.isTexture?pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(C.boundary=16,C.storage=A.byteLength):pe("WebGLRenderer: Unsupported uniform value type.",A),U===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function x(A){let U=A.target;U.removeEventListener("dispose",x),i.deleteBuffer(s[U.id]),delete s[U.id],delete r[U.id]}function _(){for(let A in s)i.deleteBuffer(s[A]);s={},r={}}return{bind:a,update:l,dispose:_}}var Cv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ji=null;function Pv(){return Ji===null&&(Ji=new io(Cv,16,16,Qs,Oi),Ji.name="DFG_LUT",Ji.minFilter=Xn,Ji.magFilter=Xn,Ji.wrapS=Xi,Ji.wrapT=Xi,Ji.generateMipmaps=!1,Ji.needsUpdate=!0),Ji}var jc=class{constructor(t={}){let{canvas:e=jf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:g=!1,outputBufferType:d=jn}=t;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=a;let E=d,x=new Set([_c,xc,gc]),_=new Set([jn,Ui,fa,yr,fc,pc]),A=new Uint32Array(4),U=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[]},k=null,D=null,v=[],R=[],tt=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let X=this,J=!1,et=null,lt=null,q=null,ct=null;this._outputColorSpace=ln;let dt=0,at=0,wt=null,ut=-1,Mt=null,Et=new an,ie=new an,Me=null,xt=new Se(0),Yt=0,te=e.width,Vt=e.height,It=1,ye=null,cn=null,Kt=new an(0,0,te,Vt),me=new an(0,0,te,Vt),Ne=!1,xe=new qs,Bt=new Ol,ge=!1,on=!1,Je=new Be,Zn=new G,$e=new an,dn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Cn=!1;function Gn(){return wt===null?It:1}let z=n;function Vn(w,Z){return e.getContext(w,Z)}let se,_e,Nt,Ye,re,he,I,b,st,Tt,yt,Dt,Wt,pt,gt,zt,O,nt,K,_t,Rt,Ft,ne;try{let w={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${oc}`),e.addEventListener("webglcontextlost",Pt,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",Ut,!1),z===null){let Z="webgl2";if(z=Vn(Z,w),z===null)throw Vn(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Te()}catch(w){throw e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),ve("WebGLRenderer: "+w.message),w}function Te(){se=new H_(z),se.init(),Rt=new Sv(z,se),_e=new P_(z,se,t,Rt),Nt=new Mv(z,se),_e.reversedDepthBuffer&&g&&Nt.buffers.depth.setReversed(!0),lt=z.createFramebuffer(),q=z.createFramebuffer(),ct=z.createFramebuffer(),Ye=new W_(z),re=new ov,he=new bv(z,se,Nt,re,_e,Rt,Ye),I=new z_(X),b=new qg(z),Ft=new R_(z,b),st=new G_(z,b,Ye,Ft),Tt=new q_(z,st,b,Ft,Ye),nt=new X_(z,_e,he),gt=new I_(re),yt=new av(X,I,se,_e,Ft,gt),Dt=new Av(X,re),Wt=new cv,pt=new mv(se),O=new A_(X,I,Nt,Tt,y,h),zt=new vv(X,Tt,_e),ne=new Rv(z,Ye,_e,Nt),K=new C_(z,se,Ye),_t=new V_(z,se,Ye),Ye.programs=yt.programs,X.capabilities=_e,X.extensions=se,X.properties=re,X.renderLists=Wt,X.shadowMap=zt,X.state=Nt,X.info=Ye}E!==jn&&(tt=new Z_(E,e.width,e.height,l,s,r));let Ct=new ju(X,z);this.xr=Ct,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let w=se.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=se.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return It},this.setPixelRatio=function(w){w!==void 0&&(It=w,this.setSize(te,Vt,!1))},this.getSize=function(w){return w.set(te,Vt)},this.setSize=function(w,Z,ot=!0){if(Ct.isPresenting){pe("WebGLRenderer: Can't change size while VR device is presenting.");return}te=w,Vt=Z,e.width=Math.floor(w*It),e.height=Math.floor(Z*It),ot===!0&&(e.style.width=w+"px",e.style.height=Z+"px"),tt!==null&&tt.setSize(e.width,e.height),this.setViewport(0,0,w,Z)},this.getDrawingBufferSize=function(w){return w.set(te*It,Vt*It).floor()},this.setDrawingBufferSize=function(w,Z,ot){te=w,Vt=Z,It=ot,e.width=Math.floor(w*ot),e.height=Math.floor(Z*ot),this.setViewport(0,0,w,Z)},this.setEffects=function(w){if(E===jn){ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let Z=0;Z<w.length;Z++)if(w[Z].isOutputPass===!0){pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}tt.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(Et)},this.getViewport=function(w){return w.copy(Kt)},this.setViewport=function(w,Z,ot,it){w.isVector4?Kt.set(w.x,w.y,w.z,w.w):Kt.set(w,Z,ot,it),Nt.viewport(Et.copy(Kt).multiplyScalar(Gn()).round())},this.getScissor=function(w){return w.copy(me)},this.setScissor=function(w,Z,ot,it){w.isVector4?me.set(w.x,w.y,w.z,w.w):me.set(w,Z,ot,it),Nt.scissor(ie.copy(me).multiplyScalar(Gn()).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(w){Nt.setScissorTest(Ne=w)},this.setOpaqueSort=function(w){ye=w},this.setTransparentSort=function(w){cn=w},this.getClearColor=function(w){return w.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(w=!0,Z=!0,ot=!0){let it=0;if(w){let rt=!1;if(wt!==null){let Ht=wt.texture.format;rt=x.has(Ht)}if(rt){let Ht=wt.texture.type,$t=_.has(Ht),kt=O.getClearColor(),Zt=O.getClearAlpha(),ae=kt.r,de=kt.g,ue=kt.b;$t?(A[0]=ae,A[1]=de,A[2]=ue,A[3]=Zt,z.clearBufferuiv(z.COLOR,0,A)):(U[0]=ae,U[1]=de,U[2]=ue,U[3]=Zt,z.clearBufferiv(z.COLOR,0,U))}else it|=z.COLOR_BUFFER_BIT}Z&&(it|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(it|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),it!==0&&z.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),et=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),O.dispose(),Wt.dispose(),pt.dispose(),he.dispose(),re.dispose(),I.dispose(),Tt.dispose(),st.dispose(),Ft.dispose(),ne.dispose(),yt.dispose(),Ct.dispose(),Ct.removeEventListener("sessionstart",ya),Ct.removeEventListener("sessionend",vs),Bi.stop()};function Pt(w){w.preventDefault(),Nu("WebGLRenderer: Context Lost."),J=!0}function qt(){Nu("WebGLRenderer: Context Restored."),J=!1;let w=Ye.autoReset,Z=zt.enabled,ot=zt.autoUpdate,it=zt.needsUpdate,rt=zt.type;Te(),Ye.autoReset=w,zt.enabled=Z,zt.autoUpdate=ot,zt.needsUpdate=it,zt.type=rt}function Ut(w){ve("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Fe(w){let Z=w.target;Z.removeEventListener("dispose",Fe),Ke(Z)}function Ke(w){en(w),re.remove(w)}function en(w){let Z=re.get(w).programs;Z!==void 0&&(Z.forEach(function(ot){yt.releaseProgram(ot)}),w.isShaderMaterial&&yt.releaseShaderCache(w))}this.renderBufferDirect=function(w,Z,ot,it,rt,Ht){Z===null&&(Z=dn);let $t=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,kt=wi(w,Z,ot,it,rt);Nt.setMaterial(it,$t);let Zt=ot.index,ae=1;if(it.wireframe===!0){if(Zt=st.getWireframeAttribute(ot),Zt===void 0)return;ae=2}let de=ot.drawRange,ue=ot.attributes.position,Lt=de.start*ae,we=(de.start+de.count)*ae;Ht!==null&&(Lt=Math.max(Lt,Ht.start*ae),we=Math.min(we,(Ht.start+Ht.count)*ae)),Zt!==null?(Lt=Math.max(Lt,0),we=Math.min(we,Zt.count)):ue!=null&&(Lt=Math.max(Lt,0),we=Math.min(we,ue.count));let ke=we-Lt;if(ke<0||ke===1/0)return;Ft.setup(rt,it,kt,ot,Zt);let We,He=K;if(Zt!==null&&(We=b.get(Zt),He=_t,He.setIndex(We)),rt.isMesh)it.wireframe===!0?(Nt.setLineWidth(it.wireframeLinewidth*Gn()),He.setMode(z.LINES)):He.setMode(z.TRIANGLES);else if(rt.isLine){let fn=it.linewidth;fn===void 0&&(fn=1),Nt.setLineWidth(fn*Gn()),rt.isLineSegments?He.setMode(z.LINES):rt.isLineLoop?He.setMode(z.LINE_LOOP):He.setMode(z.LINE_STRIP)}else rt.isPoints?He.setMode(z.POINTS):rt.isSprite&&He.setMode(z.TRIANGLES);if(rt.isBatchedMesh)if(se.get("WEBGL_multi_draw"))He.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{let fn=rt._multiDrawStarts,ee=rt._multiDrawCounts,wn=rt._multiDrawCount,Le=Zt?b.get(Zt).bytesPerElement:1,In=re.get(it).currentProgram.getUniforms();for(let pn=0;pn<wn;pn++)In.setValue(z,"_gl_DrawID",pn),He.render(fn[pn]/Le,ee[pn])}else if(rt.isInstancedMesh)He.renderInstances(Lt,ke,rt.count);else if(ot.isInstancedBufferGeometry){let fn=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,ee=Math.min(ot.instanceCount,fn);He.renderInstances(Lt,ke,ee)}else He.render(Lt,ke)};function ys(w,Z,ot,it){et!==null&&w.isNodeMaterial&&et.setObject(it,w),ge===!0&&gt.setState(w,ot,!1),w.transparent===!0&&w.side===Yn&&w.forceSinglePass===!1?(w.side=Rn,w.needsUpdate=!0,Ms(w,Z,it),w.side=js,w.needsUpdate=!0,Ms(w,Z,it),w.side=Yn):Ms(w,Z,it)}this.compile=function(w,Z,ot=null){ot===null&&(ot=w),et!==null&&et.renderStart(w,Z,ot),D=pt.get(ot),D.init(Z),R.push(D),ot.traverseVisible(function(rt){rt.isLight&&rt.layers.test(Z.layers)&&(D.pushLight(rt),rt.castShadow&&D.pushShadow(rt))}),w!==ot&&w.traverseVisible(function(rt){rt.isLight&&rt.layers.test(Z.layers)&&(D.pushLight(rt),rt.castShadow&&D.pushShadow(rt))}),D.setupLights(),et!==null&&et.updateLights(D.state.lightsArray),on=this.localClippingEnabled,ge=gt.init(this.clippingPlanes,on),ge===!0&&gt.setGlobalState(this.clippingPlanes,Z),et!==null&&zt.render(D.state.shadowsArray,ot,Z);let it=new Set;return w.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;let Ht=rt.material;if(Ht)if(Array.isArray(Ht))for(let $t=0;$t<Ht.length;$t++){let kt=Ht[$t];ys(kt,ot,Z,rt),it.add(kt)}else ys(Ht,ot,Z,rt),it.add(Ht)}),D=R.pop(),et!==null&&et.renderEnd(),it},this.compileAsync=function(w,Z,ot=null){let it=this.compile(w,Z,ot);return new Promise(rt=>{function Ht(){if(it.forEach(function($t){let Zt=re.get($t).currentProgram;(Zt===void 0||Zt.isReady())&&it.delete($t)}),it.size===0){rt(w);return}setTimeout(Ht,10)}se.get("KHR_parallel_shader_compile")!==null?Ht():setTimeout(Ht,10)})};let ei=null;function _a(w){ei&&ei(w)}function ya(){Bi.stop()}function vs(){Bi.start()}let Bi=new Cp;Bi.setAnimationLoop(_a),typeof self<"u"&&Bi.setContext(self),this.setAnimationLoop=function(w){ei=w,Ct.setAnimationLoop(w),w===null?Bi.stop():Bi.start()},Ct.addEventListener("sessionstart",ya),Ct.addEventListener("sessionend",vs),this.render=function(w,Z){if(Z!==void 0&&Z.isCamera!==!0){ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(J===!0)return;et!==null&&et.renderStart(w,Z);let ot=Ct.enabled===!0&&Ct.isPresenting===!0,it=tt!==null&&(wt===null||ot)&&tt.begin(X,wt);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Ct.enabled===!0&&Ct.isPresenting===!0&&(tt===null||tt.isCompositing()===!1)&&(Ct.cameraAutoUpdate===!0&&Ct.updateCamera(Z),Z=Ct.getCamera()),w.isScene===!0&&w.onBeforeRender(X,w,Z,wt),D=pt.get(w,R.length),D.init(Z),D.state.textureUnits=he.getTextureUnits(),R.push(D),Je.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?Bt.setFromArrayCamera(Z):xe.setFromProjectionMatrix(Je,yi,Z.reversedDepth),on=this.localClippingEnabled,ge=gt.init(this.clippingPlanes,on),k=Wt.get(w,v.length),k.init(),v.push(k),this.info.render.frame++,Ct.enabled===!0&&Ct.isPresenting===!0){let $t=X.xr.getDepthSensingMesh();$t!==null&&va($t,Z,-1/0,X.sortObjects)}va(w,Z,0,X.sortObjects),k.finish(),et!==null&&et.updateLights(D.state.lightsArray),X.sortObjects===!0&&k.sort(ye,cn),Cn=Ct.enabled===!1||Ct.isPresenting===!1||Ct.hasDepthSensing()===!1,Cn&&O.addToRenderList(k,w),this.info.autoReset===!0&&this.info.reset(),ge===!0&&gt.beginShadows();let rt=D.state.shadowsArray;if(zt.render(rt,w,Z),ge===!0&&gt.endShadows(),(it&&tt.hasRenderPass())===!1){let $t=k.opaque,kt=k.transmissive;if(D.setupLights(),Z.isArrayCamera){let Zt=Z.cameras;if(kt.length>0)for(let ae=0,de=Zt.length;ae<de;ae++){let ue=Zt[ae];Ki($t,kt,w,ue)}Cn&&O.render(w);for(let ae=0,de=Zt.length;ae<de;ae++){let ue=Zt[ae];Ma(k,w,ue,ue.viewport)}}else kt.length>0&&Ki($t,kt,w,Z),Cn&&O.render(w),Ma(k,w,Z)}wt!==null&&at===0&&(he.updateMultisampleRenderTarget(wt),he.updateRenderTargetMipmap(wt)),it&&tt.end(X),w.isScene===!0&&w.onAfterRender(X,w,Z),Ft.resetDefaultState(),ut=-1,Mt=null,R.pop(),R.length>0?(D=R[R.length-1],he.setTextureUnits(D.state.textureUnits),ge===!0&&gt.setGlobalState(X.clippingPlanes,D.state.camera)):D=null,v.pop(),v.length>0?k=v[v.length-1]:k=null,et!==null&&et.renderEnd()};function va(w,Z,ot,it){if(w.visible===!1)return;if(w.layers.test(Z.layers)){if(w.isGroup)ot=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(Z);else if(w.isLight)D.pushLight(w),w.castShadow&&D.pushShadow(w);else if(w.isSprite){let $t=Z.isArrayCamera?Bt:xe;if(!w.frustumCulled||w.intersectsFrustum($t)){it&&$e.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Je);let kt=Tt.update(w),Zt=w.material;Zt.visible&&k.push(w,kt,Zt,ot,$e.z,null,Z)}}else if(w.isMesh||w.isLine||w.isPoints){let $t=Z.isArrayCamera?Bt:xe;if(!w.frustumCulled||w.intersectsFrustum($t)){let kt=Tt.update(w),Zt=w.material;if(it&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),$e.copy(w.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),$e.copy(kt.boundingSphere.center)),$e.applyMatrix4(w.matrixWorld).applyMatrix4(Je)),Array.isArray(Zt)){let ae=kt.groups;for(let de=0,ue=ae.length;de<ue;de++){let Lt=ae[de],we=Zt[Lt.materialIndex];we&&we.visible&&k.push(w,kt,we,ot,$e.z,Lt,Z)}}else Zt.visible&&k.push(w,kt,Zt,ot,$e.z,null,Z)}}}let Ht=w.children;for(let $t=0,kt=Ht.length;$t<kt;$t++)va(Ht[$t],Z,ot,it)}function Ma(w,Z,ot,it){let{opaque:rt,transmissive:Ht,transparent:$t}=w;D.setupLightsView(ot),ge===!0&&gt.setGlobalState(X.clippingPlanes,ot),it&&Nt.viewport(Et.copy(it)),rt.length>0&&ki(rt,Z,ot),Ht.length>0&&ki(Ht,Z,ot),$t.length>0&&ki($t,Z,ot),Nt.buffers.depth.setTest(!0),Nt.buffers.depth.setMask(!0),Nt.buffers.color.setMask(!0),Nt.setPolygonOffset(!1)}function Ki(w,Z,ot,it){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[it.id]===void 0){let Lt=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");D.state.transmissionRenderTarget[it.id]=new li(1,1,{generateMipmaps:!0,type:Lt?Oi:jn,minFilter:gs,samples:Math.max(4,_e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:De.workingColorSpace})}let Ht=D.state.transmissionRenderTarget[it.id],$t=it.viewport||Et;Ht.setSize($t.z*X.transmissionResolutionScale,$t.w*X.transmissionResolutionScale);let kt=X.getRenderTarget(),Zt=X.getActiveCubeFace(),ae=X.getActiveMipmapLevel();X.setRenderTarget(Ht),X.getClearColor(xt),Yt=X.getClearAlpha(),Yt<1&&X.setClearColor(16777215,.5),X.clear(),Cn&&O.render(ot);let de=X.toneMapping;X.toneMapping=Zi;let ue=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),D.setupLightsView(it),ge===!0&&gt.setGlobalState(X.clippingPlanes,it),ki(w,ot,it),he.updateMultisampleRenderTarget(Ht),he.updateRenderTargetMipmap(Ht),se.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let we=0,ke=Z.length;we<ke;we++){let We=Z[we],{object:He,geometry:fn,material:ee,group:wn}=We;if(ee.side===Yn&&He.layers.test(it.layers)){let Le=ee.side;ee.side=Rn,ee.needsUpdate=!0,ba(He,ot,it,fn,ee,wn),ee.side=Le,ee.needsUpdate=!0,Lt=!0}}Lt===!0&&(he.updateMultisampleRenderTarget(Ht),he.updateRenderTargetMipmap(Ht))}X.setRenderTarget(kt,Zt,ae),X.setClearColor(xt,Yt),ue!==void 0&&(it.viewport=ue),X.toneMapping=de}function ki(w,Z,ot){let it=Z.isScene===!0?Z.overrideMaterial:null;for(let rt=0,Ht=w.length;rt<Ht;rt++){let $t=w[rt],{object:kt,geometry:Zt,group:ae}=$t,de=$t.material;de.allowOverride===!0&&it!==null&&(de=it),kt.layers.test(ot.layers)&&ba(kt,Z,ot,Zt,de,ae)}}function ba(w,Z,ot,it,rt,Ht){et!==null&&rt.isNodeMaterial&&et.setObject(w,rt),w.onBeforeRender(X,Z,ot,it,rt,Ht),w.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),rt.onBeforeRender(X,Z,ot,it,w,Ht),rt.transparent===!0&&rt.side===Yn&&rt.forceSinglePass===!1?(rt.side=Rn,rt.needsUpdate=!0,X.renderBufferDirect(ot,Z,it,rt,w,Ht),rt.side=js,rt.needsUpdate=!0,X.renderBufferDirect(ot,Z,it,rt,w,Ht),rt.side=Yn):X.renderBufferDirect(ot,Z,it,rt,w,Ht),w.onAfterRender(X,Z,ot,it,rt,Ht)}function Io(w){let Z=0;for(let ot of w)ot.texture!==null&&Z++;return Z}function Ms(w,Z,ot){Z.isScene!==!0&&(Z=dn);let it=re.get(w),rt=D.state.lights,Ht=D.state.shadowsArray,$t=rt.state.version,kt=yt.getParameters(w,rt.state,Ht,Z,ot,D.state.lightProbeGridArray),Zt=yt.getProgramCacheKey(kt),ae=it.programs;it.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?Z.environment:null,it.fog=Z.fog;let de=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;it.envMap=I.get(w.envMap||it.environment,de),it.envMapRotation=it.environment!==null&&w.envMap===null?Z.environmentRotation:w.envMapRotation,ae===void 0&&(w.addEventListener("dispose",Fe),ae=new Map,it.programs=ae,it.programVariants=new Map);let ue=ae.get(Zt);if(ue!==void 0){if(it.currentProgram===ue&&it.lightsStateVersion===$t)return fi(w,kt),ue}else kt.uniforms=yt.getUniforms(w),et!==null&&w.isNodeMaterial&&et.build(w,ot,kt),w.onBeforeCompile(kt,X),ue=yt.acquireProgram(kt,Zt),ae.set(Zt,ue),it.uniforms=kt.uniforms;let Lt=it.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Lt.clippingPlanes=gt.uniform),fi(w,kt),it.needsLights=Mr(w),it.lightsStateVersion=$t,it.needsLights&&(Lt.ambientLightColor.value=rt.state.ambient,Lt.lightProbe.value=rt.state.probe,Lt.sunLights.value=rt.state.sun,Lt.sunLightShadows.value=rt.state.sunShadow,Lt.directionalLights.value=rt.state.directional,Lt.directionalLightShadows.value=rt.state.directionalShadow,Lt.spotLights.value=rt.state.spot,Lt.spotLightShadows.value=rt.state.spotShadow,Lt.rectAreaLights.value=rt.state.rectArea,Lt.ltc_1.value=rt.state.rectAreaLTC1,Lt.ltc_2.value=rt.state.rectAreaLTC2,Lt.pointLights.value=rt.state.point,Lt.pointLightShadows.value=rt.state.pointShadow,Lt.hemisphereLights.value=rt.state.hemi,Lt.sunShadowMatrix.value=rt.state.sunShadowMatrix,Lt.sunShadowCascade.value=rt.state.sunShadowCascade,Lt.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,Lt.spotLightMatrix.value=rt.state.spotLightMatrix,Lt.spotLightMap.value=rt.state.spotLightMap,Lt.pointShadowMatrix.value=rt.state.pointShadowMatrix),it.numLightProbeGrids=Io(D.state.lightProbeGridArray),it.currentProgram=ue,it.uniformsList=null,ue}function Lo(w,Z,ot,it,rt){let Ht=re.get(w),$t=Ht.currentProgram.id+","+it+","+rt,kt=Ht.programVariants.get($t);return kt===void 0?(kt=Ms(w,Z,ot),Ht.programVariants.set($t,kt)):(Ht.currentProgram=kt,Ht.uniformsList=null,Ht.outputColorSpace=it,Ht.toneMapping=rt),kt}function Ei(w){if(w.uniformsList===null){let Z=w.currentProgram.getUniforms();w.uniformsList=ma.seqWithValue(Z.seq,w.uniforms)}return w.uniformsList}function fi(w,Z){let ot=re.get(w);ot.outputColorSpace=Z.outputColorSpace,ot.batching=Z.batching,ot.batchingColor=Z.batchingColor,ot.instancing=Z.instancing,ot.instancingColor=Z.instancingColor,ot.instancingMorph=Z.instancingMorph,ot.skinning=Z.skinning,ot.morphTargets=Z.morphTargets,ot.morphNormals=Z.morphNormals,ot.morphColors=Z.morphColors,ot.morphTargetsCount=Z.morphTargetsCount,ot.numClippingPlanes=Z.numClippingPlanes,ot.numIntersection=Z.numClipIntersection,ot.vertexAlphas=Z.vertexAlphas,ot.vertexTangents=Z.vertexTangents,ot.toneMapping=Z.toneMapping}function wi(w,Z,ot,it,rt){Z.isScene!==!0&&(Z=dn),he.resetTextureUnits();let Ht=Z.fog,$t=it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial?Z.environment:null,kt=wt===null?X.outputColorSpace:wt.isXRRenderTarget===!0?wt.texture.colorSpace:De.workingColorSpace,Zt=it.isMeshStandardMaterial||it.isMeshLambertMaterial&&!it.envMap||it.isMeshPhongMaterial&&!it.envMap,ae=I.get(it.envMap||$t,Zt),de=it.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,ue=!!ot.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),Lt=!!ot.morphAttributes.position,we=!!ot.morphAttributes.normal,ke=!!ot.morphAttributes.color,We=Zi;it.toneMapped&&(wt===null||wt.isXRRenderTarget===!0)&&(We=X.toneMapping);let He=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,fn=He!==void 0?He.length:0,ee=re.get(it),wn=D.state.lights;if(ge===!0&&(on===!0||w!==Mt)){let je=w===Mt&&it.id===ut;gt.setState(it,w,je)}let Le=!1,In=!1;it.version===ee.__version?ee.needsLights&&ee.lightsStateVersion!==wn.state.version||rt.isBatchedMesh&&ee.batching===!1||!rt.isBatchedMesh&&ee.batching===!0||rt.isBatchedMesh&&ee.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&ee.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&ee.instancing===!1||!rt.isInstancedMesh&&ee.instancing===!0||rt.isSkinnedMesh&&ee.skinning===!1||!rt.isSkinnedMesh&&ee.skinning===!0||rt.isInstancedMesh&&ee.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&ee.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&ee.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&ee.instancingMorph===!1&&rt.morphTexture!==null||ee.envMap!==ae||it.fog===!0&&ee.fog!==Ht||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==gt.numPlanes||ee.numIntersection!==gt.numIntersection)||ee.vertexAlphas!==de||ee.vertexTangents!==ue||ee.morphTargets!==Lt||ee.morphNormals!==we||ee.morphColors!==ke||ee.morphTargetsCount!==fn||ee.numLightProbeGrids!==Io(D.state.lightProbeGridArray)?Le=!0:(ee.outputColorSpace!==kt||ee.toneMapping!==We)&&(In=!0):(Le=!0,ee.__version=it.version);let pn=ee.currentProgram;(Le===!0||In===!0)&&(pn=In===!0?Lo(it,Z,rt,kt,We):Ms(it,Z,rt),et&&it.isNodeMaterial&&et.onUpdateProgram(it,pn,ee));let On=!1,mn=!1,zi=!1,Ue=pn.getUniforms(),yn=ee.uniforms;if(Nt.useProgram(pn.program)&&(On=!0,mn=!0,zi=!0),it.id!==ut&&(ut=it.id,mn=!0),On||Mt!==w){Nt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ue.setValue(z,"projectionMatrix",w.projectionMatrix),Ue.setValue(z,"viewMatrix",w.matrixWorldInverse);let nn=Ue.map.cameraPosition;nn!==void 0&&nn.setValue(z,Zn.setFromMatrixPosition(w.matrixWorld)),_e.logarithmicDepthBuffer&&Ue.setValue(z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&Ue.setValue(z,"isOrthographic",w.isOrthographicCamera===!0),Mt!==w&&(Mt=w,mn=!0,zi=!0)}if(ee.needsLights&&(wn.state.sunShadowMap.length>0&&Ue.setValue(z,"sunShadowMap",wn.state.sunShadowMap,he),wn.state.directionalShadowMap.length>0&&Ue.setValue(z,"directionalShadowMap",wn.state.directionalShadowMap,he),wn.state.spotShadowMap.length>0&&Ue.setValue(z,"spotShadowMap",wn.state.spotShadowMap,he),wn.state.pointShadowMap.length>0&&Ue.setValue(z,"pointShadowMap",wn.state.pointShadowMap,he)),rt.isSkinnedMesh){Ue.setOptional(z,rt,"bindMatrix"),Ue.setOptional(z,rt,"bindMatrixInverse");let je=rt.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),Ue.setValue(z,"boneTexture",je.boneTexture,he))}rt.isBatchedMesh&&(Ue.setOptional(z,rt,"batchingTexture"),Ue.setValue(z,"batchingTexture",rt._matricesTexture,he),Ue.setOptional(z,rt,"batchingIdTexture"),Ue.setValue(z,"batchingIdTexture",rt._indirectTexture,he),Ue.setOptional(z,rt,"batchingColorTexture"),rt._colorsTexture!==null&&Ue.setValue(z,"batchingColorTexture",rt._colorsTexture,he));let Jn=ot.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&nt.update(rt,ot,pn),(mn||ee.receiveShadow!==rt.receiveShadow)&&(ee.receiveShadow=rt.receiveShadow,Ue.setValue(z,"receiveShadow",rt.receiveShadow)),(it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial)&&it.envMap===null&&Z.environment!==null&&(yn.envMapIntensity.value=Z.environmentIntensity),yn.dfgLUT!==void 0&&(yn.dfgLUT.value=Pv()),mn){if(Ue.setValue(z,"toneMappingExposure",X.toneMappingExposure),ee.needsLights&&Pn(yn,zi),Ht&&it.fog===!0&&Dt.refreshFogUniforms(yn,Ht),Dt.refreshMaterialUniforms(yn,it,It,Vt,D.state.transmissionRenderTarget[w.id]),ee.needsLights&&ee.numLightProbeGrids>0){let je=C,nn=0;for(let pi of D.state.lightProbeGridArray)pi.texture!==null&&(je.textures[nn]=pi.texture,je.min[nn]=pi.boundingBox.min,je.max[nn]=pi.boundingBox.max,je.resolution[nn]=pi.resolution,nn++);for(let pi in je)je[pi].length=nn;yn.probesSH.value=je.textures,yn.probesMin.value=je.min,yn.probesMax.value=je.max,yn.probesResolution.value=je.resolution}ma.upload(z,Ei(ee),yn,he)}if(it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(ma.upload(z,Ei(ee),yn,he),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&Ue.setValue(z,"center",rt.center),Ue.setValue(z,"modelViewMatrix",rt.modelViewMatrix),Ue.setValue(z,"normalMatrix",rt.normalMatrix),Ue.setValue(z,"modelMatrix",rt.matrixWorld),it.uniformsGroups!==void 0){let je=it.uniformsGroups;for(let nn=0,pi=je.length;nn<pi;nn++){let Do=je[nn];ne.update(Do,pn),ne.bind(Do,pn)}}return pn}function Pn(w,Z){w.ambientLightColor.needsUpdate=Z,w.lightProbe.needsUpdate=Z,w.sunLights.needsUpdate=Z,w.sunLightShadows.needsUpdate=Z,w.directionalLights.needsUpdate=Z,w.directionalLightShadows.needsUpdate=Z,w.pointLights.needsUpdate=Z,w.pointLightShadows.needsUpdate=Z,w.spotLights.needsUpdate=Z,w.spotLightShadows.needsUpdate=Z,w.rectAreaLights.needsUpdate=Z,w.hemisphereLights.needsUpdate=Z}function Mr(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return dt},this.getActiveMipmapLevel=function(){return at},this.getRenderTarget=function(){return wt},this.setRenderTargetTextures=function(w,Z,ot){let it=re.get(w);it.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),re.get(w.texture).__webglTexture=Z,re.get(w.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:ot,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,Z){let ot=re.get(w);ot.__webglFramebuffer=Z,ot.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(w,Z=0,ot=0){wt=w,dt=Z,at=ot;let it=null,rt=!1,Ht=!1;if(w){let kt=re.get(w);if(kt.__useDefaultFramebuffer!==void 0){Nt.bindFramebuffer(z.FRAMEBUFFER,kt.__webglFramebuffer),Et.copy(w.viewport),ie.copy(w.scissor),Me=w.scissorTest,Nt.viewport(Et),Nt.scissor(ie),Nt.setScissorTest(Me),ut=-1;return}else if(kt.__webglFramebuffer===void 0)he.setupRenderTarget(w);else if(kt.__hasExternalTextures)he.rebindTextures(w,re.get(w.texture).__webglTexture,re.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let de=w.depthTexture;if(kt.__boundDepthTexture!==de){if(de!==null&&re.has(de)&&(w.width!==de.image.width||w.height!==de.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(w)}}let Zt=w.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Ht=!0);let ae=re.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ae[Z])?it=ae[Z][ot]:it=ae[Z],rt=!0):w.samples>0&&he.useMultisampledRTT(w)===!1?it=re.get(w).__webglMultisampledFramebuffer:Array.isArray(ae)?it=ae[ot]:it=ae,Et.copy(w.viewport),ie.copy(w.scissor),Me=w.scissorTest}else Et.copy(Kt).multiplyScalar(It).floor(),ie.copy(me).multiplyScalar(It).floor(),Me=Ne;if(ot!==0&&(it=lt),Nt.bindFramebuffer(z.FRAMEBUFFER,it)&&Nt.drawBuffers(w,it),Nt.viewport(Et),Nt.scissor(ie),Nt.setScissorTest(Me),rt){let kt=re.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+Z,kt.__webglTexture,ot)}else if(Ht){let kt=Z;for(let Zt=0;Zt<w.textures.length;Zt++){let ae=re.get(w.textures[Zt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Zt,ae.__webglTexture,ot,kt)}}else if(w!==null&&ot!==0){let kt=re.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,kt.__webglTexture,ot)}ut=-1};function No(w){let Z=re.get(w);return(Z.__readFormat!==w.format||Z.__readType!==w.type)&&(Z.__readFormat=w.format,Z.__readType=w.type,Z.__formatReadable=_e.textureFormatReadable(w.format),Z.__typeReadable=_e.textureTypeReadable(w.type)),Z}this.readRenderTargetPixels=function(w,Z,ot,it,rt,Ht,$t,kt=0){if(!(w&&w.isWebGLRenderTarget)){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Zt=re.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&$t!==void 0&&(Zt=Zt[$t],Array.isArray(Zt)&&(Zt=Zt[0])),Zt){Nt.bindFramebuffer(z.FRAMEBUFFER,Zt);try{let ae=w.textures[kt],de=ae.format,ue=ae.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+kt);let Lt=No(ae);if(Lt.__formatReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Lt.__typeReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=w.width-it&&ot>=0&&ot<=w.height-rt&&z.readPixels(Z,ot,it,rt,Rt.convert(de),Rt.convert(ue),Ht)}finally{let ae=wt!==null?re.get(wt).__webglFramebuffer:null;Nt.bindFramebuffer(z.FRAMEBUFFER,ae)}}},this.readRenderTargetPixelsAsync=async function(w,Z,ot,it,rt,Ht,$t,kt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Zt=re.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&$t!==void 0&&(Zt=Zt[$t],Array.isArray(Zt)&&(Zt=Zt[0])),Zt)if(Z>=0&&Z<=w.width-it&&ot>=0&&ot<=w.height-rt){Nt.bindFramebuffer(z.FRAMEBUFFER,Zt);let ae=w.textures[kt],de=ae.format,ue=ae.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+kt);let Lt=No(ae);if(Lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let we=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,we),z.bufferData(z.PIXEL_PACK_BUFFER,Ht.byteLength,z.STREAM_READ),z.readPixels(Z,ot,it,rt,Rt.convert(de),Rt.convert(ue),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let ke=wt!==null?re.get(wt).__webglFramebuffer:null;Nt.bindFramebuffer(z.FRAMEBUFFER,ke);let We=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await tp(z,We,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,we),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ht),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(we),z.deleteSync(We),Ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,Z=null,ot=0){let it=Math.pow(2,-ot),rt=Math.floor(w.image.width*it),Ht=Math.floor(w.image.height*it),$t=Z!==null?Z.x:0,kt=Z!==null?Z.y:0;he.setTexture2D(w,0),z.copyTexSubImage2D(z.TEXTURE_2D,ot,0,0,$t,kt,rt,Ht),Nt.unbindTexture()},this.copyTextureToTexture=function(w,Z,ot=null,it=null,rt=0,Ht=0){let $t,kt,Zt,ae,de,ue,Lt,we,ke,We=w.isCompressedTexture?w.mipmaps[Ht]:w.image;if(ot!==null)$t=ot.max.x-ot.min.x,kt=ot.max.y-ot.min.y,Zt=ot.isBox3?ot.max.z-ot.min.z:1,ae=ot.min.x,de=ot.min.y,ue=ot.isBox3?ot.min.z:0;else{let Ue=Math.pow(2,-rt);$t=Math.floor(We.width*Ue),kt=Math.floor(We.height*Ue),w.isDataArrayTexture?Zt=We.depth:w.isData3DTexture?Zt=Math.floor(We.depth*Ue):Zt=1,ae=0,de=0,ue=0}it!==null?(Lt=it.x,we=it.y,ke=it.z):(Lt=0,we=0,ke=0);let He=Rt.convert(Z.format),fn=Rt.convert(Z.type),ee;Z.isData3DTexture?(he.setTexture3D(Z,0),ee=z.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(he.setTexture2DArray(Z,0),ee=z.TEXTURE_2D_ARRAY):(he.setTexture2D(Z,0),ee=z.TEXTURE_2D),Nt.activeTexture(z.TEXTURE0),Nt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,Z.flipY),Nt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),Nt.pixelStorei(z.UNPACK_ALIGNMENT,Z.unpackAlignment);let wn=Nt.getParameter(z.UNPACK_ROW_LENGTH),Le=Nt.getParameter(z.UNPACK_IMAGE_HEIGHT),In=Nt.getParameter(z.UNPACK_SKIP_PIXELS),pn=Nt.getParameter(z.UNPACK_SKIP_ROWS),On=Nt.getParameter(z.UNPACK_SKIP_IMAGES);Nt.pixelStorei(z.UNPACK_ROW_LENGTH,We.width),Nt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,We.height),Nt.pixelStorei(z.UNPACK_SKIP_PIXELS,ae),Nt.pixelStorei(z.UNPACK_SKIP_ROWS,de),Nt.pixelStorei(z.UNPACK_SKIP_IMAGES,ue);let mn=w.isDataArrayTexture||w.isData3DTexture,zi=Z.isDataArrayTexture||Z.isData3DTexture;if(w.isDepthTexture){let Ue=re.get(w),yn=re.get(Z),Jn=re.get(Ue.__renderTarget),je=re.get(yn.__renderTarget);Nt.bindFramebuffer(z.READ_FRAMEBUFFER,Jn.__webglFramebuffer),Nt.bindFramebuffer(z.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let nn=0;nn<Zt;nn++)mn&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,re.get(w).__webglTexture,rt,ue+nn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,re.get(Z).__webglTexture,Ht,ke+nn)),z.blitFramebuffer(ae,de,ae+$t,de+kt,Lt,we,Lt+$t,we+kt,z.DEPTH_BUFFER_BIT,z.NEAREST);Nt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(rt!==0||w.isRenderTargetTexture||re.has(w)){let Ue=re.get(w),yn=re.get(Z);Nt.bindFramebuffer(z.READ_FRAMEBUFFER,q),Nt.bindFramebuffer(z.DRAW_FRAMEBUFFER,ct);for(let Jn=0;Jn<Zt;Jn++)mn?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ue.__webglTexture,rt,ue+Jn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ue.__webglTexture,rt),zi?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,yn.__webglTexture,Ht,ke+Jn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,yn.__webglTexture,Ht),rt!==0?z.blitFramebuffer(ae,de,ae+$t,de+kt,Lt,we,Lt+$t,we+kt,z.COLOR_BUFFER_BIT,z.NEAREST):zi?z.copyTexSubImage3D(ee,Ht,Lt,we,ke+Jn,ae,de,$t,kt):z.copyTexSubImage2D(ee,Ht,Lt,we,ae,de,$t,kt);Nt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else zi?w.isDataTexture||w.isData3DTexture?z.texSubImage3D(ee,Ht,Lt,we,ke,$t,kt,Zt,He,fn,We.data):Z.isCompressedArrayTexture?z.compressedTexSubImage3D(ee,Ht,Lt,we,ke,$t,kt,Zt,He,We.data):z.texSubImage3D(ee,Ht,Lt,we,ke,$t,kt,Zt,He,fn,We):w.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Ht,Lt,we,$t,kt,He,fn,We.data):w.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Ht,Lt,we,We.width,We.height,He,We.data):z.texSubImage2D(z.TEXTURE_2D,Ht,Lt,we,$t,kt,He,fn,We);Nt.pixelStorei(z.UNPACK_ROW_LENGTH,wn),Nt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Le),Nt.pixelStorei(z.UNPACK_SKIP_PIXELS,In),Nt.pixelStorei(z.UNPACK_SKIP_ROWS,pn),Nt.pixelStorei(z.UNPACK_SKIP_IMAGES,On),Ht===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&z.generateMipmap(ee),Nt.unbindTexture()},this.initRenderTarget=function(w){re.get(w).__webglFramebuffer===void 0&&he.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?he.setTextureCube(w,0):w.isData3DTexture?he.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?he.setTexture2DArray(w,0):he.setTexture2D(w,0),Nt.unbindTexture()},this.resetState=function(){dt=0,at=0,wt=null,Nt.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=De._getDrawingBufferColorSpace(t),e.unpackColorSpace=De._getUnpackColorSpace()}};var zp={type:"change"},td={type:"start"},Gp={type:"end"},eh=new Ws,Hp=new ri,Lv=Math.cos(70*Fu.DEG2RAD),En=new G,Qn=2*Math.PI,ze={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Qu=1e-6,nh=class extends xo{constructor(t,e=null){super(t,e),this.state=ze.NONE,this.target=new G,this.cursor=new G,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:$s.ROTATE,MIDDLE:$s.DOLLY,RIGHT:$s.PAN},this.touches={ONE:Ks.ROTATE,TWO:Ks.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new G,this._lastQuaternion=new oi,this._lastTargetPosition=new G,this._quat=new oi().setFromUnitVectors(t.up,new G(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ca,this._sphericalDelta=new ca,this._scale=1,this._panOffset=new G,this._rotateStart=new Qt,this._rotateEnd=new Qt,this._rotateDelta=new Qt,this._panStart=new Qt,this._panEnd=new Qt,this._panDelta=new Qt,this._dollyStart=new Qt,this._dollyEnd=new Qt,this._dollyDelta=new Qt,this._dollyDirection=new G,this._mouse=new Qt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Dv.bind(this),this._onPointerDown=Nv.bind(this),this._onPointerUp=Uv.bind(this),this._onContextMenu=Gv.bind(this),this._onMouseWheel=Bv.bind(this),this._onKeyDown=kv.bind(this),this._onTouchStart=zv.bind(this),this._onTouchMove=Hv.bind(this),this._onMouseDown=Ov.bind(this),this._onMouseMove=Fv.bind(this),this._interceptControlDown=Vv.bind(this),this._interceptControlUp=Wv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ze.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(zp),this.update(),this.state=ze.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;En.copy(e).sub(this.target),En.applyQuaternion(this._quat),this._spherical.setFromVector3(En),this.autoRotate&&this.state===ze.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Qn:n>Math.PI&&(n-=Qn),s<-Math.PI?s+=Qn:s>Math.PI&&(s-=Qn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(En.setFromSpherical(this._spherical),En.applyQuaternion(this._quatInverse),e.copy(this.target).add(En),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let l=En.length();a=this._clampDistance(l*this._scale);let h=l-a;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),r=!!h}else if(this.object.isOrthographicCamera){let l=new G(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=h!==this.object.zoom;let u=new G(this._mouse.x,this._mouse.y,0);u.unproject(this.object),this.object.position.sub(u).add(l),this.object.updateMatrixWorld(),a=En.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(eh.origin.copy(this.object.position),eh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(eh.direction))<Lv?this.object.lookAt(this.target):(Hp.setFromNormalAndCoplanarPoint(this.object.up,this.target),eh.intersectPlane(Hp,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Qu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Qu||this._lastTargetPosition.distanceToSquared(this.target)>Qu?(this.dispatchEvent(zp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Qn/60*this.autoRotateSpeed*t:Qn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){En.setFromMatrixColumn(e,0),En.multiplyScalar(-t),this._panOffset.add(En)}_panUp(t,e){this.screenSpacePanning===!0?En.setFromMatrixColumn(e,1):(En.setFromMatrixColumn(e,0),En.crossVectors(this.object.up,En)),En.multiplyScalar(t),this._panOffset.add(En)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;En.copy(s).sub(this.target);let r=En.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,l=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Qn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Qn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Qn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Qn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,l=(t.pageY+e.y)*.5;this._updateZoomParameters(a,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Qt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Nv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Dv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Uv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Gp),this.state=ze.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Ov(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case $s.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ze.DOLLY;break;case $s.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ze.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ze.ROTATE}break;case $s.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ze.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ze.PAN}break;default:this.state=ze.NONE}this.state!==ze.NONE&&this.dispatchEvent(td)}function Fv(i){switch(this.state){case ze.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ze.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ze.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Bv(i){this.enabled===!1||this.enableZoom===!1||this.state!==ze.NONE||(i.preventDefault(),this.dispatchEvent(td),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Gp))}function kv(i){this.enabled!==!1&&this._handleKeyDown(i)}function zv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ks.ROTATE:if(this.enableRotate===!1){this.state=ze.NONE;break}this._handleTouchStartRotate(i),this.state=ze.TOUCH_ROTATE;break;case Ks.PAN:if(this.enablePan===!1){this.state=ze.NONE;break}this._handleTouchStartPan(i),this.state=ze.TOUCH_PAN;break;default:this.state=ze.NONE}break;case 2:switch(this.touches.TWO){case Ks.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ze.TOUCH_DOLLY_PAN;break;case Ks.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ze.TOUCH_DOLLY_ROTATE;break;default:this.state=ze.NONE}break;default:this.state=ze.NONE}this.state!==ze.NONE&&this.dispatchEvent(td)}function Hv(i){switch(this._trackPointer(i),this.state){case ze.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ze.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ze.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ze.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ze.NONE}}function Gv(i){this.enabled!==!1&&i.preventDefault()}function Vv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Wv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Xv=`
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
.grleg .grlf>summary{cursor:pointer;font-size:12.5px;color:#666;text-decoration:underline;margin:2px 0}`;function Ze(i,t){let e=i*374761393+t*668265263;return e=(e^e>>>13)*1274126177,((e^e>>>16)>>>0)/4294967295}function ti(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),l=r*r*(3-2*r),h=Ze(e,n),u=Ze(e+1,n),f=Ze(e,n+1),p=Ze(e+1,n+1);return h+(u-h)*a+(f-h)*l+(h-u-f+p)*a*l}function di(i,t,e=5){let n=0,s=.5,r=1;for(let a=0;a<e;a++)n+=s*ti(i*r,t*r),r*=2.03,s*=.5;return n}function qv(i,t,e=4){let n=0,s=.5,r=1;for(let a=0;a<e;a++){let l=1-Math.abs(ti(i*r,t*r)*2-1);n+=s*l*l,r*=2.1,s*=.5}return n}var Ae=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},_n=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e];function Yv(i,t){let[e,n,s]=i.map(y=>y/255),r=Math.max(e,n,s),a=Math.min(e,n,s),l=(r+a)/2,h=0,u=0,f=r-a;f>1e-6&&(h=l>.5?f/(2-r-a):f/(r+a),u=r===e?(n-s)/f+(n<s?6:0):r===n?(s-e)/f+2:(e-n)/f+4,u/=6),h=Math.min(1,h*1.5+.08),l=t?Math.min(.36,Math.max(.24,l)):Math.min(.62,Math.max(.42,l));let p=l<.5?l*(1+h):l+h-l*h,g=2*l-p,d=y=>(y=(y+1)%1,y<1/6?g+(p-g)*6*y:y<.5?p:y<2/3?g+(p-g)*(2/3-y)*6:g);return[d(u+1/3)*255,d(u)*255,d(u-1/3)*255]}var ih=new Map;function Xp(i){let t=0;for(let e=0;e<i.hn.length;e+=97)t+=i.hn[e]*(e+1);return(i.dataView&&i.place?"dv|":i.plain&&i.place?"pl|":"")+(i.place&&window.gsmNoRef?"nr|":"")+i.VX+","+i.VY+","+i.notes.length+","+t.toFixed(4)+","+i.notes.map(e=>e.k+":"+e.e+":"+Math.round(e.x)+":"+Math.round(e.y)).join(";")}function Po(i,t){if(!document.getElementById("gsm-relcss")){let o=document.createElement("style");o.id="gsm-relcss",o.textContent=Xv,document.head.appendChild(o)}let e=t.VX,n=t.VY,s=t.CX,r=t.CY,a=(e-1)*s,l=(n-1)*r,h=58,u=.45,f=t.place||null,p=f&&!t.dataView?f:null,g=!!(f&&!p),d=document.createElement("div");d.className="grel pnet",i.appendChild(d);let y=document.createElement("div");y.className="lbs",d.appendChild(y);let E=document.createElement("div");E.className="attr",E.style.display="none",E.textContent="Imagery \xA9 Esri, Maxar, Earthstar Geographics, and the GIS User Community \xB7 Powered by Esri",d.appendChild(E);let x=document.createElement("div");x.className="busy",x.textContent="Building the landscape\u2026",d.appendChild(x);let _=document.createElement("div");_.className="grbrand",_.innerHTML="<b>THE BEAR CANYON METHOD</b> \xB7 BY OPERATIONAL COHERENCE",i.appendChild(_);let A=document.createElement("div");A.className="grleg",i.appendChild(A);function U(o,c,m){let M=Math.max(0,Math.min(e-1.001,c/s)),S=Math.max(0,Math.min(n-1.001,m/r)),T=M|0,P=S|0,F=M-T,B=S-P,L=(N,Y)=>o[Y*e+N];return L(T,P)*(1-F)*(1-B)+L(T+1,P)*F*(1-B)+L(T,P+1)*(1-F)*B+L(T+1,P+1)*F*B}let C=12,k=28,D=24,v=65,R=(t.notes||[]).filter(o=>o.e!=null),tt=(o,c)=>{let m=1e9;for(let M of R){let S=(M.x-o)**2+(M.y-c)**2;S<m&&(m=S)}return Math.sqrt(m)},X=220,J=Math.max(2,Math.round(X*l/a)),et=new Float32Array(X*J);if(!p&&R.length)for(let o=0;o<J;o++)for(let c=0;c<X;c++)et[o*X+c]=tt(c/(X-1)*a,o/(J-1)*l);let lt=(o,c)=>{let m=Math.max(0,Math.min(X-1.001,o/a*(X-1))),M=Math.max(0,Math.min(J-1.001,c/l*(J-1))),S=m|0,T=M|0,P=m-S,F=M-T,B=(L,N)=>et[N*X+L];return B(S,T)*(1-P)*(1-F)+B(S+1,T)*P*(1-F)+B(S,T+1)*(1-P)*F+B(S+1,T+1)*P*F},q=(o,c)=>p||!R.length?1:1-Ae(C,k,lt(o,c)),ct=(o,c)=>p||!R.length?1:1-Ae(D,v,lt(o,c)),dt=0;if(!p)if(t.__hneu!=null)dt=t.__hneu;else{let o=Array.from(t.hn).sort((c,m)=>c-m);dt=o[o.length>>1]}let at=(o,c)=>{let m=U(t.hn,o,c)*h;if(p)return m;let M=ct(o,c);return M>.999?m:m*M+(dt*h+(di(o*.02+40,c*.02-9,3)-.5)*9)*(1-M)},wt=p?156543.03392*Math.cos(Math.atan(Math.sinh(Math.PI*(1-2*(p.Y0+l/2/p.k)/256))))/p.k:1,ut=p&&p.elev&&p.elev.hi>p.elev.lo?(p.elev.hi-p.elev.lo)/wt:0,Mt=ut?Math.max(1,Math.min(2.5,140/ut)):2.5,Et=Mt>1.05?"with heights exaggerated "+Math.round(Mt*10)/10+"\xD7 so its slopes and benches show":"true to scale";function ie(o,c){let m=Math.floor(o),M=Math.floor(c),S=9,T=9,P=0;for(let F=-1;F<=1;F++)for(let B=-1;B<=1;B++){let L=m+F,N=M+B,Y=L+Ze(L,N)-o,W=N+Ze(N+71,L+13)-c,V=Y*Y+W*W;V<S?(T=S,S=V,P=Ze(L+5,N+3)):V<T&&(T=V)}return[Math.sqrt(S),Math.sqrt(T),P]}let Me=6,xt=(o,c,m)=>{let M=m/Me+o*.025-c*.012+(di(o*.05+11,c*.05,3)-.5)*1.8;return M+.3*Math.sin(M*2.1+1.3)+.12*Math.sin(M*4.7)};function Yt(o,c){if(p)return p.elev?p.elev(o,c)/wt*Mt:0;let m=.6,M=(at(o+m,c)-at(o-m,c))/(2*m),S=(at(o,c+m)-at(o,c-m))/(2*m),T=Math.hypot(M,S),P=Ae(.25,1.1,T),F=T>1e-4?-S/T:1,B=T>1e-4?M/T:0,L=o*F+c*B,N=(o*M+c*S)/(T||1),Y=(qv(L*.18+ti(o*.04,c*.04)*2,N*.025,3)-.4)*1.6*P,W=at(o,c),V=xt(o,c,W),$=Math.floor(V),Q=V-$,H=.2+.8*Ae(.55,.7,Ze($+77,31)*.6+ti(o*.035+$*1.7,c*.035-$*.9)*.7),ht=Ae(.5,1.25,T)*Ae(.2,.45,di(L*.07+$*3.7,N*.05+5,3)),St=(Ae(.68,.9,Q)-Q+.29)*Me*.95*ht*H;return W+Y*(1-.5*ht)+St+(di(o*.08+3,c*.08+7,4)-.5)*1.1*(1-.8*ht)+(di(o*.35,c*.35,3)-.5)*.3*(1-.6*ht)}let te=p?2:3,Vt=te*(e-1)+1,It=te*(n-1)+1,ye=Xp(t),cn=ih.has(ye),Kt=ih.get(ye)||{},me=Kt.hGrid||new Float32Array(Vt*It),Ne=1e9;if(!Kt.hGrid)for(let o=0;o<It;o++)for(let c=0;c<Vt;c++){let m=Yt(c/(Vt-1)*a,o/(It-1)*l);me[o*Vt+c]=m}for(let o=0;o<me.length;o++)me[o]<Ne&&(Ne=me[o]);Kt.hGrid=me,ih.set(ye,Kt);let xe=Ne-7;function Bt(o,c){let m=Math.max(0,Math.min(Vt-1.001,o/a*(Vt-1))),M=Math.max(0,Math.min(It-1.001,c/l*(It-1))),S=m|0,T=M|0,P=m-S,F=M-T,B=(L,N)=>me[N*Vt+L];return B(S,T)*(1-P)*(1-F)+B(S+1,T)*P*(1-F)+B(S,T+1)*(1-P)*F+B(S+1,T+1)*P*F}let ge=t.emo.length,on=t.emo.map(o=>/accept/i.test(o[0])?0:/indiff/i.test(o[0])?1:/distrust/i.test(o[0])?2:/aggress/i.test(o[0])?3:4),Je=on.indexOf(4),Zn=t.notes.filter(o=>o.e!=null),$e=t.emo.map((o,c)=>Yv(o[1],c===Je)),dn=on.indexOf(1),Cn=[];if(dn>=0&&!p){let o=Zn.filter(S=>S.e===dn),c=o.map((S,T)=>T),m=S=>c[S]===S?S:c[S]=m(c[S]),M=[];for(let S=0;S<o.length;S++)for(let T=S+1;T<o.length;T++)M.push([Math.hypot(o[S].x-o[T].x,o[S].y-o[T].y),S,T]);M.sort((S,T)=>S[0]-T[0]).forEach(([S,T,P])=>{S>95||m(T)===m(P)||(c[m(T)]=m(P),Cn.push([o[T].x,o[T].y,o[P].x,o[P].y]))})}let Gn=(o,c)=>{let m=0;return Cn.forEach(([M,S,T,P])=>{let F=T-M,B=P-S,L=Math.max(0,Math.min(1,((o-M)*F+(c-S)*B)/(F*F+B*B||1))),N=(M+L*F-o)**2+(S+L*B-c)**2;m+=2.4*Math.exp(-N/(2*8*8))}),m},z={w:150};z.h=Math.round(z.w*l/a),z.a=new Float32Array(z.w*z.h*(ge+3));for(let o=0;o<z.h;o++)for(let c=0;c<z.w;c++){let m=c/(z.w-1)*a,M=o/(z.h-1)*l,S=new Float32Array(ge),T=(o*z.w+c)*(ge+3);Zn.forEach(Q=>{S[Q.e]+=Math.exp(-((Q.x-m)**2+(Q.y-M)**2)/(2*26*26))}),Cn.length&&(S[dn]+=Gn(m,M));let P=0,F=0;for(let Q=0;Q<ge;Q++){let H=(S[Q]*(Q===Je?1.6:1))**2.2;z.a[T+Q]=H,F+=H,P+=S[Q]}for(let Q=0;Q<ge;Q++)z.a[T+Q]/=F||1;z.a[T+ge]=Ae(.04,.5,P),z.a[T+ge+2]=Cn.length?Ae(.9,2,Gn(m,M)):0;let B=[...S.keys()].sort((Q,H)=>S[H]-S[Q]),L=B[0],N=B[1],Y=S[L],W=S[N];z.a[T+ge+1]=Math.abs(on[L]-on[N])<2||on[L]===1||on[N]===1||W<.03?0:Ae(.22,.42,W/(Y+W));let V=-1,$=0;if(Zn.forEach(Q=>{let H=Math.exp(-((Q.x-m)**2+(Q.y-M)**2)/128);H>$&&($=H,V=Q.e)}),V>=0){let Q=Ae(.25,.7,$)*(1-z.a[T+V]);if(Q>.001){for(let H=0;H<ge;H++)z.a[T+H]=z.a[T+H]*(1-Q)+(H===V?Q:0);z.a[T+ge+1]*=1-Q,V!==dn&&(z.a[T+ge+2]*=1-Q),z.a[T+ge]=Math.max(z.a[T+ge],Q)}}{let Q=q(m,M);z.a[T+ge]*=Q,z.a[T+ge+1]*=Q}}function Vn(o,c){let m=Math.min(z.w-1.001,o/a*(z.w-1)),M=Math.min(z.h-1.001,c/l*(z.h-1)),S=m|0,T=M|0,P=m-S,F=M-T,B=(Y,W,V)=>z.a[(W*z.w+Y)*(ge+3)+V],L=Y=>B(S,T,Y)*(1-P)*(1-F)+B(S+1,T,Y)*P*(1-F)+B(S,T+1,Y)*(1-P)*F+B(S+1,T+1,Y)*P*F,N=[0,0,0];for(let Y=0;Y<ge;Y++){let W=L(Y);N=[N[0]+$e[Y][0]*W,N[1]+$e[Y][1]*W,N[2]+$e[Y][2]*W]}return[N,L(ge),L(ge+1),L(ge+2)]}let se=p?2560:1600,_e=Math.round(se*l/a),Nt=t.__into||null,Ye=Nt?Nt.tcv:Kt.tcv||document.createElement("canvas");!Nt&&!Kt.tcv&&(Ye.width=se,Ye.height=_e);let re=p?null:Nt?Nt.ncv:Kt.ncv||document.createElement("canvas");re&&!Nt&&!Kt.ncv&&(re.width=se,re.height=_e);let he=p?null:Nt?Nt.mcv:Kt.mcv||document.createElement("canvas");he&&!Nt&&!Kt.mcv&&(he.width=se,he.height=_e);let I=te,b=Math.floor((Vt-1)/I)+1,st=Math.floor((It-1)/I)+1,Tt=Kt.hao||new Float32Array(b*st);if(!p&&!Kt.hao)for(let o=0;o<st;o++)for(let c=0;c<b;c++){let m=Math.min(a,c*I/(Vt-1)*a),M=Math.min(l,o*I/(It-1)*l),S=Bt(m,M),T=0;for(let P=0;P<8;P++){let F=P*Math.PI/4+.3,B=Math.cos(F),L=Math.sin(F),N=0;for(let Y of[1.5,3,5,8,12,17,24]){let W=m+B*Y,V=M+L*Y;if(W<0||V<0||W>a||V>l)break;N=Math.max(N,(Bt(W,V)-S)/Y)}T+=N/Math.sqrt(1+N*N)}Tt[o*b+c]=T/8}p||(Kt.hao=Tt);let yt=(o,c)=>{let m=Math.max(0,Math.min(b-1.001,o/a*(Vt-1)/I)),M=Math.max(0,Math.min(st-1.001,c/l*(It-1)/I)),S=m|0,T=M|0,P=m-S,F=M-T,B=(L,N)=>Tt[N*b+L];return B(S,T)*(1-P)*(1-F)+B(S+1,T)*P*(1-F)+B(S,T+1)*(1-P)*F+B(S+1,T+1)*P*F};function Dt(o,c,m){c=c||[[0,0,se,_e]],m=m||{};let M=Ye.getContext("2d"),S=m.img||(m.img=M.createImageData(se,_e)),T=S.data,P=o&&o.data,F=re?m.DT||(m.DT=new Float32Array(se*_e)):null,B=re?m.RW||(m.RW=new Uint8Array(se*_e)):null,L=[98,108,62],N=[140,134,86],Y=[124,96,66],W=[86,68,50],V=[122,118,112],$=[168,160,148],Q=At=>.3*At[0]+.59*At[1]+.11*At[2],H=[184,170,150],ht=[176,144,126],St=[150,146,140],Xt=[158,156,108],j=[104,96,88],mt=[150,138,94],ft=[100,112,64],vt=[66,80,50],bt=[142,98,70],Ot=[100,74,56],Gt=[170,156,138];for(let At of c)for(let le=At[1];le<At[3];le++)for(let be=At[0];be<At[2];be++){let ce=be/(se-1)*a,fe=le/(_e-1)*l,Xe=a/se*1.5,Dn=Bt(ce,fe),Un=(Bt(ce+Xe,fe)-Bt(ce-Xe,fe))/(2*Xe),Re=(Bt(ce,fe+Xe)-Bt(ce,fe-Xe))/(2*Xe),rn=Math.hypot(Un,Re),ni=Bt(ce+3*Xe,fe)+Bt(ce-3*Xe,fe)+Bt(ce,fe+3*Xe)+Bt(ce,fe-3*Xe)-4*Dn,Vi=di(ce*.08,fe*.08,4),Ah=ti(ce*1.7,fe*1.7),Zo=Ze(be,le),Da=di(ce*.05+9,fe*.05,4),Ua=Ae(.55,1.15,rn+(Vi-.5)*.5),Oa=p?1:q(ce,fe),mi=Ua*Oa,lr=Math.min(1,Ae(.25,.55,rn+(Vi-.5)*.6)*(1-mi)+Ua*(1-Oa)*.85),[Rh,Im,Ir,Ld]=Vn(ce,fe);p&&(Ir=0);let Us,Jo,Fa,Nd=0,$o=0;if(p)Us=_n(L,N,Ae(.35,.75,Da)),Jo=_n(Y,W,Ae(-.2,-.9,Dn/h)*.8),Fa=_n(V,$,Ah*.7).map(un=>un*(.92+.08*ti(ce*.6,fe*.6)));else{let un=Math.max(mi,Ir),Os=Math.min(1,lr+Ae(-.4,-1,Dn/h)*.5*(1-mi));if(Fa=Jo=Us=[0,0,0],un>.003){let Fs=rn>1e-4?-Re/rn:1,ns=rn>1e-4?Un/rn:0,gi=ce*Fs+fe*ns,Nr=(ce*Un+fe*Re)/(rn||1),Dr=xt(ce,fe,at(ce,fe)),cr=Dr*3,xi=Math.floor(Dr),Dd=cr-Math.floor(cr),Ud=Ze(xi+300,17),Um=Ae(.45,.6,Dr-xi)*(1-Ae(.9,.97,Dr-xi)),Om=Ud<.42?_n(H,St,Ze(xi+9,4)*.5):Ud<.75?_n(ht,H,Ze(xi+2,8)*.6):_n(St,ht,Ze(xi+5,1)*.4),Od=Ae(.78,.98,Dd),Fd=1-Ae(0,.07,Dd),[Fm,Bm]=ie(gi*.42+cr*.35,cr*.9+gi*.05),Ph=1-Ae(.015,.09,Bm-Fm),Bd=(1-Ae(0,.06,Math.abs(Math.sin(gi*.55+(ti(ce*.2,fe*.2)-.5)*4))))*Ae(.55,.75,Ze(xi+40,2)),km=Ae(.62,.72,di(ce*.22+40,fe*.22,3))*(1-Ph)*.4,zm=Ae(.62,.82,ti(gi*1.1,Nr*.07+xi*.3))*.3,kd=di(ce*2.2,fe*2.2,3)-.5;Fa=_n(_n(Om,Xt,km),j,Math.max(zm,Ph*.2,Bd*.15,Od*.2,Um*.22)).map(Hm=>Hm*(1+kd*.1)*(1+Fd*.04)),Nd=(-.32*Od+.08*Fd-.45*Ph-.25*Bd+.36*kd)*.3}if(Os>.003&&mi<.997){let[Fs,,ns]=ie(ce*1.6,fe*1.6),gi=Ae(.3,.16,Fs)*Ae(.62,.75,ns);Jo=_n(_n(bt,Ot,Ae(-.2,-.9,Dn/h)*.8+(ti(ce*.3,fe*.3)-.5)*.5),Gt.map(Nr=>Nr*(.8+.25*ns)),gi*.55),$o+=.1*gi*Os}if(Os<.997&&mi<.997){let Fs=ti(ce*6.5,fe*6.5)*.65+ti(ce*13.1,fe*13.1)*.35,ns=di(ce*.6+7,fe*.6-3,2);Us=_n(_n(ft,mt,Ae(.3,.7,Da)),vt,Ae(.55,.85,ns)*.3).map(xi=>xi*(.94+.12*Fs)),$o+=(.06*(Fs-.5)+.08*(ns-.5))*(1-Os);let gi=ti(ce*22+ti(ce*3,fe*3)*2,fe*5.5)-.5,Nr=Ae(.62,.74,di(ce*.18-13,fe*.18+5,3))*(1-Ae(.4,.75,Da)),Dr=Ae(.5,.72,di(ce*.035+21,fe*.035-4,3)),cr=Ae(.55,.8,Ze(be*3+1,le*7+2));Us=_n(Us.map(xi=>xi*(1+gi*.14)),_n(bt,Gt,.35+cr*.35),Nr*.7),Us=_n(Us,[92,78,58],Dr*.35*(.6+.4*ti(ce*2.5,fe*2.5))),$o+=(gi*.05+cr*Nr*.08)*(1-Os)}}let Ch=(le*se+be)*4,Fn=P?[P[Ch],P[Ch+1],P[Ch+2]]:_n(_n(Us,Jo,lr+Ae(-.4,-1,Dn/h)*.5*(1-mi)),Fa,mi),Lm=P?1:p?.93+.14*Zo:.96+.08*Zo;Fn=Fn.map(un=>un*Lm);let Lr=Math.max(-.28,Math.min(.18,-ni*(p?.5:.11)));if(!p){Lr=Math.max(-.42,Lr*.7-yt(ce,fe)*.5);let un=Bt(ce+Xe,fe)+Bt(ce-Xe,fe)+Bt(ce,fe+Xe)+Bt(ce,fe-Xe)-4*Dn;Lr+=Math.min(.1,Math.max(0,-un-.02)*.6)*Ae(.15,.5,rn)}if(Fn=Fn.map(un=>un*(1+Lr)),p){let un=(Bt(ce+Xe,fe)-Bt(ce-Xe,fe))/(2*Xe),Os=(Bt(ce,fe+Xe)-Bt(ce,fe-Xe))/(2*Xe),Fs=Math.hypot(un,Os,1),ns=((un+Os)*.7071+1)*.7071/Fs/.7071-1;Fn=Fn.map(gi=>Math.min(255,gi*(1+Math.max(-.45,Math.min(.3,ns*.9)))))}Ir>.01&&(Fn=_n(Fn,Fa.map(un=>un*(1+Lr)),Ir*.85));let Nm=Q(Fn),Dm=Q(Rh)||1;Fn=_n(Fn,p?Rh:Rh.map(un=>Math.min(255,un*Nm/Dm*1.05)),(p?t.plain?0:.42:u)*Im*(1-Ir)),Ld>.01&&!(p&&t.plain)&&(Fn=_n(Fn,$e[dn].map(un=>un*(.9+.1*(1+Lr))),.8*Ld));let Ko=(le*se+be)*4;if(T[Ko]=Fn[0],T[Ko+1]=Fn[1],T[Ko+2]=Fn[2],T[Ko+3]=255,F){let un=Math.max(mi,Ir);F[le*se+be]=$o*(1-un)+Nd*un,B[le*se+be]=un*255}}if(c.forEach(At=>M.putImageData(S,0,0,At[0],At[1],At[2]-At[0],At[3]-At[1])),F){let At=re.getContext("2d"),le=m.ni||(m.ni=At.createImageData(se,_e)),be=le.data,ce=.5/(a/se),fe=c.map(Re=>[Re[0]?Re[0]+1:0,Re[1]?Re[1]+1:0,Re[2]<se?Re[2]-1:se,Re[3]<_e?Re[3]-1:_e]);for(let Re of fe)for(let rn=Re[1];rn<Re[3];rn++)for(let ni=Re[0];ni<Re[2];ni++){let Vi=F[rn*se+Math.max(0,ni-1)],Ah=F[rn*se+Math.min(se-1,ni+1)],Zo=F[Math.max(0,rn-1)*se+ni],Da=F[Math.min(_e-1,rn+1)*se+ni],Ua=-(Ah-Vi)/2*ce,Oa=(Da-Zo)/2*ce,mi=Math.hypot(Ua,Oa,1),lr=(rn*se+ni)*4;be[lr]=(Ua/mi*.5+.5)*255,be[lr+1]=(Oa/mi*.5+.5)*255,be[lr+2]=(1/mi*.5+.5)*255,be[lr+3]=255}fe.forEach(Re=>At.putImageData(le,0,0,Re[0],Re[1],Re[2]-Re[0],Re[3]-Re[1]));let Xe=he.getContext("2d"),Dn=m.mi||(m.mi=Xe.createImageData(se,_e)),Un=Dn.data;for(let Re of c)for(let rn=Re[1];rn<Re[3];rn++)for(let ni=Re[0];ni<Re[2];ni++){let Vi=rn*se+ni;Un[4*Vi]=Un[4*Vi+1]=Un[4*Vi+2]=B[Vi],Un[4*Vi+3]=255}c.forEach(Re=>Xe.putImageData(Dn,0,0,Re[0],Re[1],Re[2]-Re[0],Re[3]-Re[1]))}}function Wt(o){let c=!o||!o.hGrid||o.hGrid.length!==me.length||!o.EF,m=new Float32Array((Vt+1)*(It+1)),M=ge+3,S=z.w,T=z.h,P=!c&&o.EF.a&&o.EF.a.length===z.a.length;if(!c)for(let V=0;V<It;V++)for(let $=0;$<Vt;$++){let Q=V*Vt+$,H=Math.abs(me[Q]-o.hGrid[Q])>.12?1:0;if(!H)if(!P)H=1;else{let ht=(Math.round(V/(It-1)*(T-1))*S+Math.round($/(Vt-1)*(S-1)))*M;for(let St=0;St<M;St++)if(Math.abs(z.a[ht+St]-o.EF.a[ht+St])>.02){H=1;break}}m[(V+1)*(Vt+1)+$+1]=H+m[V*(Vt+1)+$+1]+m[(V+1)*(Vt+1)+$]-m[V*(Vt+1)+$]}let F=(V,$,Q,H)=>m[(H+1)*(Vt+1)+Q+1]-m[$*(Vt+1)+Q+1]-m[(H+1)*(Vt+1)+V]+m[$*(Vt+1)+V],B=48,L=26,N=[],Y=V=>Math.max(0,Math.min(Vt-1,Math.floor(V/a*(Vt-1)))),W=V=>Math.max(0,Math.min(It-1,Math.floor(V/l*(It-1))));for(let V=0;V<_e;V+=B)for(let $=0;$<se;$+=B){let Q=$/(se-1)*a-L,H=Math.min(se,$+B)/(se-1)*a+L,ht=V/(_e-1)*l-L,St=Math.min(_e,V+B)/(_e-1)*l+L;if(!c&&F(Y(Q),W(ht),Math.min(Vt-1,Y(H)+1),Math.min(It-1,W(St)+1))<=0)continue;let Xt=[Math.max(0,$-2),Math.max(0,V-2),Math.min(se,$+B+2),Math.min(_e,V+B+2)];Xt.k=$+","+V,Xt.x=($+B/2)/(se-1)*a,Xt.y=(V+B/2)/(_e-1)*l,N.push(Xt)}return N}let pt=null,gt={};if(Nt?pt=Wt(t.__prev):Kt.tcv||Dt(null),Nt||(Kt.tcv=Ye,re&&(Kt.ncv=re,Kt.mcv=he)),t.__ground)return cn||ih.delete(ye),{hGrid:me,tcv:Ye,ncv:re,mcv:he,EF:z,tiles:pt||[],paintTiles:o=>Dt(null,o,gt)};function zt(){if(!p)return;if(Kt.placed){E.style.display="";return}let o=a/p.k,c=Math.max(1,Math.min(18,Math.round(Math.log2(se*1.3/o)))),m,M,S,T,P=()=>{let W=2**c;m=Math.floor(p.X0*W/256),M=Math.floor((p.X0+o)*W/256),S=Math.floor(p.Y0*W/256),T=Math.floor((p.Y0+l/p.k)*W/256)};for(P();(M-m+1)*(T-S+1)>64&&c>1;)c--,P();let F=2**c,B=se/(o*F),L=_e/(l/p.k*F),N=(W,V)=>new Promise($=>{let Q=document.createElement("canvas");Q.width=se,Q.height=_e;let H=Q.getContext("2d");V&&(H.fillStyle="#c9c4b8",H.fillRect(0,0,se,_e));let ht=(M-m+1)*(T-S+1),St=0,Xt=()=>{--ht===0&&$(St?Q:null)};setTimeout(()=>{ht=1,Xt()},2e4);for(let j=m;j<=M;j++)for(let mt=S;mt<=T;mt++){let ft=new Image;ft.crossOrigin="anonymous",ft.onload=()=>{try{H.drawImage(ft,(j*256-p.X0*F)*B,(mt*256-p.Y0*F)*L,256*B+1,256*L+1),St++}catch{}Xt()},ft.onerror=Xt,ft.src=W.replace("{z}",c).replace("{y}",mt).replace("{x}",j)}}),Y="https://server.arcgisonline.com/ArcGIS/rest/services/";Promise.all([N(Y+"World_Imagery/MapServer/tile/{z}/{y}/{x}",1),N(Y+"Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}"),N(Y+"Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}")]).then(([W,V,$])=>{if(!Cr)return;let Q=null;try{Q=W&&W.getContext("2d").getImageData(0,0,se,_e)}catch{Q=null}Q&&Dt(Q);let H=Ye.getContext("2d");(t.plain||window.gsmNoRef?[]:[V,$]).forEach(ht=>{if(ht)try{H.drawImage(ht,0,0)}catch{}}),(t.plain?[]:p.areas||[]).forEach(ht=>{if(!ht.pts||ht.pts.length<3)return;H.beginPath(),ht.pts.forEach((Xt,j)=>H[j?"lineTo":"moveTo"](Xt[0]/a*se,Xt[1]/l*_e)),H.closePath();let St=ht.e==null?[255,255,255]:$e[ht.e];H.fillStyle=`rgba(${St.map(Xt=>Xt|0).join(",")},0.5)`,H.fill(),H.lineJoin="round",H.lineWidth=10,H.strokeStyle="rgba(255,255,255,0.9)",H.stroke(),H.lineWidth=5,H.strokeStyle=`rgb(${St.map(Xt=>Xt*.7|0).join(",")})`,H.stroke()}),Q&&(Kt.placed=1,E.style.display=""),Ke.needsUpdate=!0,Oe=!0})}let O=new jc({antialias:!0,preserveDrawingBuffer:!0});O.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),O.shadowMap.enabled=!0,O.shadowMap.type=p?mr:lc,O.outputColorSpace=ln,O.toneMapping=_o,O.toneMappingExposure=1.3,d.insertBefore(O.domElement,y),x.remove();let nt=new ia;nt.background=new Se("#ffffff");let K=new Wn(30,1.6,1,5e3),_t=new nh(K,O.domElement);_t.enableDamping=!0,_t.maxPolarAngle=Math.PI*.47,_t.minDistance=120,_t.maxDistance=1400,nt.add(p?new aa(16777215,10130308,1):new aa(14871541,9403494,.85));let Rt=new oa(p?16774890:16773340,3.3);p?Rt.position.set(-260,260,-160):Rt.position.set(-290,215,-175),Rt.castShadow=!0,Rt.shadow.mapSize.set(p?2048:4096,p?2048:4096),Rt.shadow.bias=-6e-4,Rt.shadow.normalBias=.6,Object.assign(Rt.shadow.camera,{left:-260,right:260,top:200,bottom:-200,near:10,far:900}),nt.add(Rt);let Ft=new oa(16777215,.9);if(Ft.position.set(120,90,400),nt.add(Ft),!p){let o=new ia,c=new ms(10,32,16),m=new bi({side:Rn,vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec3 d; void main(){ float y = normalize(d).y; vec3 c = y > 0.0 ? mix(vec3(0.95, 0.93, 0.88), vec3(0.55, 0.68, 0.88), pow(y, 0.6)) : mix(vec3(0.62, 0.52, 0.42), vec3(0.32, 0.27, 0.22), -y); gl_FragColor = vec4(c * 1.4, 1.0); }"});o.add(new oe(c,m));let M=new ga(O);nt.environment=M.fromScene(o,.02).texture,nt.environmentIntensity=.3,M.dispose()}let ne={n:{value:1e5},f:{value:2e5}},Te=!1,Ct=()=>{if(!p&&Te)ne.n.value=1e5,ne.f.value=2e5;else if(!p){let o=K.position.distanceTo(_t.target);ne.n.value=o*.9,ne.f.value=o*1.5}O.render(nt,K)},Pt=o=>o-a/2,qt=o=>o-l/2,Ut=new ps(a,l,Vt-1,It-1);Ut.rotateX(-Math.PI/2);let Fe=Ut.attributes.position;for(let o=0;o<Vt*It;o++)Fe.setY(o,me[o]);Ut.computeVertexNormals();let Ke=new ci(Ye);Ke.colorSpace=ln,Ke.anisotropy=8;let en=new Ve({map:Ke,roughness:.95});if(re){let o=new ci(re);o.anisotropy=8,en.normalMap=o,en.normalScale.set(1,1)}if(he){let o=new ci(he);en.userData.mt=o,en.onBeforeCompile=c=>{c.uniforms.rockMask={value:o},c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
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
{ float hz = clamp((length(vViewPosition) - hazeN) / max(1.0, hazeF - hazeN), 0.0, 1.0); gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.86, 0.89, 0.93), hz * 0.2); }`).replace("uniform sampler2D rockMask;","uniform sampler2D rockMask; uniform float hazeN; uniform float hazeF;"),c.uniforms.hazeN=ne.n,c.uniforms.hazeF=ne.f}}let ys=new oe(Ut,en);ys.castShadow=ys.receiveShadow=!0,ys.userData.fix=1,nt.add(ys);let ei=null,_a=null;if(g){let o=window.gsmNoRef?null:f.ref,c=document.createElement("canvas");c.width=o?o.width:1600,c.height=o?o.height:Math.round(1600*l/a);let m=c.getContext("2d");if(o)try{m.drawImage(o,0,0)}catch{}try{let T=m.getImageData(0,0,c.width,c.height).data,P=new Uint8Array(c.width*c.height),F=0;for(let B=0;B<P.length;B++)P[B]=T[4*B+3],P[B]>60&&(F=1);F&&(ei={A:P,w:c.width,h:c.height})}catch{}(f.areas||[]).forEach(T=>{if(!T.pts||T.pts.length<3)return;let P=c.width/a,F=c.height/l;m.beginPath(),T.pts.forEach((L,N)=>m[N?"lineTo":"moveTo"](L[0]*P,L[1]*F)),m.closePath();let B=T.e==null?[255,255,255]:$e[T.e];m.lineJoin="round",m.lineWidth=6,m.strokeStyle="rgba(255,255,255,0.9)",m.stroke(),m.lineWidth=3,m.strokeStyle=`rgb(${B.map(L=>L*.7|0).join(",")})`,m.setLineDash([10,6]),m.stroke(),m.setLineDash([])});let M=new ci(c);M.colorSpace=ln,M.anisotropy=8;let S=new oe(Ut,new Ve({map:M,transparent:!0,roughness:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));S.renderOrder=1,S.receiveShadow=!0,nt.add(S),_a=S,E.textContent="Roads and place names \xA9 Esri, HERE, Garmin, \xA9 OpenStreetMap contributors, and the GIS User Community \xB7 Powered by Esri",o&&(E.style.display="")}let ya=[],vs=(o,c)=>{if(!ei)return 0;let m=Math.max(0,Math.min(ei.w-1,Math.round(o/a*(ei.w-1)))),M=Math.max(0,Math.min(ei.h-1,Math.round(c/l*(ei.h-1))));return ei.A[M*ei.w+m]/255};if(!p){let o=[],c=[],M=[];(t.routes||[]).forEach(P=>P.pts.forEach((F,B)=>{B%3===0&&M.push(F)}));for(let P=3;P<l-3;P+=2)for(let F=3;F<a-3;F+=2){let B=F+(Ze(F*7|0,P*13|0)-.5)*2,L=P+(Ze(P*11|0,F*5|0)-.5)*2,[,N,Y,W]=Vn(B,L);if(Y>.03||W>.03||ei&&Math.max(vs(B,L),vs(B+1.5,L),vs(B-1.5,L),vs(B,L+1.5),vs(B,L-1.5))>.2)continue;let V=1e9;for(let j of t.notes||[]){let mt=Math.hypot(j.x-B,j.y-L);mt<V&&(V=mt)}let $=0;if(N>.34||Math.hypot(B-t.GOAL.x,L-t.GOAL.y)<24||Math.hypot(B-t.START.x,L-t.START.y)<12||M.some(j=>Math.hypot(j[0]-B,j[1]-L)<7))continue;let Q=.8;if(Math.hypot(Bt(B+Q,L)-Bt(B-Q,L),Bt(B,L+Q)-Bt(B,L-Q))/(2*Q)>.55)continue;let ht=di(B*.035+21,L*.035-4,3),St=Ze(B*31|0,L*17|0),Xt=Math.max(1-Ae(.04,.34,N),$);St<Math.min(.95,Ae(.28,.58,ht)*1.05+.12)*Xt?o.push([B,L,.75+.5*Ze(L*3|0,B*9|0),Ze(B|0,L*29|0)]):St>1-(.08+Ae(.3,.6,ht)*.16)*Xt?o.push([B,L,.4+.25*Ze(B*5|0,L*3|0),Ze(L*7|0,B|0)]):St>1-.85*Xt*(1-.6*Ae(.55,.75,ht))&&c.push([B,L,1.5+.9*Ze(B*3|0,L*19|0),Ze(L*23|0,B*3|0)])}let S=new Mn,T=(P,F,B)=>{F.forEach((L,N)=>{B(L),S.updateMatrix(),P.setMatrixAt(N,S.matrix)}),P.instanceMatrix.needsUpdate=!0,P.castShadow=!0,P.receiveShadow=!0,nt.add(P)};if(o.forEach(P=>ya.push([P[0],P[1]])),o.length){let P=new ra(1.35,4.6,7);P.translate(0,3.9,0);let F=new ra(1.05,3.2,6);F.rotateY(.5),F.translate(.12,5.8,-.08);let B=new vi(.16,.24,2.2,5);B.translate(0,1.1,0);let L=new Ve({color:16777215,roughness:.85,flatShading:!0,emissive:1054475,emissiveIntensity:.35}),N=new Ve({color:5916214,roughness:.95}),Y=new Xs(P,L,o.length),W=new Xs(F,L,o.length),V=new Xs(B,N,o.length),$=new Se,Q=H=>{S.position.set(Pt(H[0]),Bt(H[0],H[1])-.2,qt(H[1])),S.rotation.set((H[3]-.5)*.08,H[3]*6.28,(H[2]-1)*.1),S.scale.set(H[2]*(.9+.2*H[3]),H[2],H[2]*(.9+.2*H[3]))};T(Y,o,Q),T(W,o,Q),T(V,o,Q),o.forEach((H,ht)=>{$.setRGB(.2+.05*H[3],.28+.06*H[3],.17+.04*H[3],ln),Y.setColorAt(ht,$),$.setRGB(.24+.05*H[3],.33+.06*H[3],.2+.04*H[3],ln),W.setColorAt(ht,$)})}if(c.length){let P=[];for(let Y=0;Y<14;Y++){let W=Y/14*6.28+Ze(Y,3)*.6,V=.25+.35*Ze(Y,7),$=1.1+.9*Ze(Y,11),Q=.09,H=Math.cos(W)*.18,ht=Math.sin(W)*.18,St=H+Math.cos(W)*V,Xt=ht+Math.sin(W)*V,j=-Math.sin(W)*Q,mt=Math.cos(W)*Q;P.push(H-j,0,ht-mt,H+j,0,ht+mt,St,$,Xt)}let B=new An;B.setAttribute("position",new qe(P,3)),B.computeVertexNormals();let L=new Xs(B,new Ve({color:16777215,roughness:1,side:Yn}),c.length),N=new Se;T(L,c,Y=>{S.position.set(Pt(Y[0]),Bt(Y[0],Y[1])-.05,qt(Y[1])),S.rotation.set(0,Y[3]*6.28,0),S.scale.set(Y[2],Y[2]*(.9+.4*Y[3]),Y[2])}),c.forEach((Y,W)=>{let V=Y[3];N.setRGB(.6-.2*V,.55-.08*V,.3-.06*V,ln),L.setColorAt(W,N)}),L.castShadow=!1}}function Bi(o){let c=new An,m=[],M=[];o.forEach(S=>{m.push(Pt(S[0]),Bt(S[0],S[1]),qt(S[1]),Pt(S[0]),xe,qt(S[1]))});for(let S=0;S<o.length-1;S++){let T=2*S;M.push(T,T+1,T+2,T+2,T+1,T+3)}return c.setAttribute("position",new qe(m,3)),c.setIndex(M),c.computeVertexNormals(),c}let va=new Ve({color:1907738,roughness:1,side:Yn}),Ma=200,Ki={s:[],n:[],w:[],e:[]};for(let o=0;o<=Ma;o++){let c=o/Ma;Ki.s.push([c*a,l]),Ki.n.push([a-c*a,0]),Ki.w.push([0,c*l]),Ki.e.push([a,l-c*l])}Object.values(Ki).forEach(o=>{let c=new oe(Bi(o),va);c.receiveShadow=!0,c.userData.wall=o,nt.add(c)});{let o=1e9;Ki.s.forEach(m=>{o=Math.min(o,Bt(m[0],m[1]))});let c=o-xe;if(c>1.5){let m=document.createElement("canvas");m.width=2048,m.height=96;let M=m.getContext("2d");M.fillStyle="#d8d4cc",M.textAlign="center",M.textBaseline="middle",M.font="600 52px Helvetica, Arial, sans-serif";let S="The Bear Canyon Method by Operational Coherence";"letterSpacing"in M&&(M.letterSpacing="4px"),M.fillText(S,1024,50);let T=Math.min(2040,M.measureText(S).width+40),P=Math.min(c*.42,9),F=P*m.width/m.height*.98,B=new ci(m);B.colorSpace=ln,B.anisotropy=8;let L=new oe(new ps(Math.min(F,a*.9),P),new zn({map:B,transparent:!0,opacity:.85,depthWrite:!1}));F>a*.9&&(L.scale.y=a*.9/F),L.userData.fix=1,L.position.set(0,xe+c*.5,l/2+.25),P>=4&&nt.add(L)}if(!(c>1.5)||Math.min(c*.42,9)<4){let m=document.createElement("canvas");m.width=2048,m.height=96;let M=m.getContext("2d");M.fillStyle="#55524c",M.textAlign="center",M.textBaseline="middle",M.font="600 52px Helvetica, Arial, sans-serif","letterSpacing"in M&&(M.letterSpacing="4px"),M.fillText("The Bear Canyon Method by Operational Coherence",1024,50);let S=new ci(m);S.colorSpace=ln,S.anisotropy=8;let T=7,P=Math.min(T*m.width/m.height*.98,a*.9),F=new zn({map:S,transparent:!0,opacity:.85,depthWrite:!1}),B=new oe(new ps(P,T*P/(T*m.width/m.height*.98)),F);B.rotation.x=-Math.PI/2,B.userData.fix=1,B.position.set(0,xe+.05,l/2+8),nt.add(B)}}let ki=new oe(new Di(a+30,4,l+30),new Ve({color:15658732,roughness:.9}));ki.position.y=xe-2,ki.receiveShadow=!0,ki.userData.fix=1,nt.add(ki);let ba=t.notes.map(o=>[o.x,o.y]).concat([[t.GOAL.x,t.GOAL.y],[t.START.x,t.START.y]]),Io=[0,Math.PI,.35,Math.PI-.35,-.35,Math.PI+.35,.8,Math.PI-.8,-.8,Math.PI+.8,Math.PI/2,-Math.PI/2];function Ms(o,c){let M=(T,P)=>T>=3&&T<=a-3&&P>=3&&P<=l-3&&ba.every(F=>Math.hypot(F[0]-T,F[1]-P)>=15),S=[o,c];if(!M(o,c))t:for(let T=4;T<=40;T+=4)for(let P of Io){let F=o+Math.cos(P)*T,B=c+Math.sin(P)*T;if(M(F,B)){S=[F,B];break t}}return ba.push(S),S}let Lo=(t.qpos||[]).map(o=>{if(!o)return o;let c=Ms(o.x,o.y);return Object.assign({},o,{x:c[0],y:c[1]})}),Ei=(t.read||[]).map(o=>o.at?Ms(o.at[0],o.at[1]):o.at),fi=[],wi=new Ve({color:1118481,roughness:.6});function Pn(o,c,m,M,S,T,P,F,B){let L=document.createElement("div");L.className="lb "+c+(B?" hit":""),L.textContent=o,y.appendChild(L);let N={el:L,v:new G(Pt(m),Bt(m,M)+S,qt(M)),pri:T,ax:P||0,ay:F||0,info:B};return fi.push(N),B&&(L.addEventListener("mouseenter",Y=>{Lt||we(N,Y)}),L.addEventListener("mouseleave",()=>{Lt||ke()}),L.addEventListener("click",Y=>{Y.stopPropagation(),Lt=Lt===N?null:N,Lt?we(N,Y):ke()})),N}let Mr=[],No=new sa({color:2236962,transparent:!0,opacity:.55}),w=t.clusters||null,Z={},ot=[];w&&w.list.forEach((o,c)=>o.ks.forEach(m=>{Z[m]=c}));let it={},rt=[];w&&(t.read||[]).forEach((o,c)=>((o.text||"")+" "+(o.title||"")+" "+(o.cap||"")).replace(new RegExp("\\b"+(t.np||"N")+"(\\d+)\\b","g"),(m,M)=>((it[+M]=it[+M]||{})[c]=1,m)));function Ht(o){rt.forEach(c=>{c.hid=!(o!=null&&c.rds[o]),c.hid&&(c.el.style.display="none")}),Oe=!0}let $t=!!t.card;t.notes.forEach(o=>{if($t)return;let c=Bt(o.x,o.y);if(w){let F=Z[o.k],B=F!=null,L=o.e==null?16777215:new Se(`rgb(${t.emo[o.e][1].join(",")})`),N=new Ve({color:L,roughness:.5,transparent:!0,opacity:B?1:.5}),Y=new oe(new ms(B?2.4:1.5,14,10),N);Y.position.set(Pt(o.x),c+(B?7:4.5),qt(o.y)),B&&(Y.castShadow=!0),nt.add(Y);let W=new zn({color:16777215,side:Rn,transparent:!0,opacity:B?1:.5}),V=new oe(new ms(B?3.1:1.9,14,10),W);V.position.copy(Y.position),nt.add(V);let $=null;B&&($=new oe(new vi(.3,.3,7,6),wi),$.position.set(Pt(o.x),c+3.5,qt(o.y)),nt.add($)),ot.push({ci:B?F:-1,m:N,rm:W,st:$,base:B?1:.5});let Q={el:document.createElement("div")};it[o.k]&&(Q=Pn((t.np||"N")+o.k,"nl",o.x,o.y,B?7:4.5,1,6,-8,{head:(t.np||"N")+o.k+" \xB7 "+(o.e==null?"no emotion marked":t.emo[o.e][0].toUpperCase())+(o.q?" \xB7 Q."+o.q:""),body:o.t||""}),Q.head=Y.position,Q.isN=1,Q.rds=it[o.k],Q.hid=!0,Q.el.style.display="none",rt.push(Q)),Mr.push({q:o.q,st:V,hd:Y,lo:Q,sp:null}),$&&Mr.push({q:o.q,st:$,hd:Y,lo:{el:document.createElement("div")},sp:null});return}let m=new oe(new vi(.4,.4,10,6),wi);m.position.set(Pt(o.x),c+5,qt(o.y)),m.castShadow=!0,nt.add(m);let M=!String(o.t||"").trim(),S=new oe(new ms(M?2.2:2.8,18,12),new Ve({color:o.e==null?16777215:new Se(`rgb(${t.emo[o.e][1].join(",")})`),roughness:.5}));S.position.set(Pt(o.x),c+11,qt(o.y)),S.castShadow=!0,nt.add(S);let T=M?Pn("","nl nw",o.x,o.y,11,0,6,-8,{head:(t.np||"N")+o.k+" \xB7 "+(o.e==null?"no emotion marked":t.emo[o.e][0].toUpperCase())+(o.q?" \xB7 Q."+o.q:""),body:"No words on this note."}):Pn((t.np||"N")+o.k,"nl",o.x,o.y,11,1,6,-8,{head:(t.np||"N")+o.k+" \xB7 "+(o.e==null?"no emotion marked":t.emo[o.e][0].toUpperCase())+(o.q?" \xB7 Q."+o.q:""),body:o.t||""});M&&(T.hid=!0);let P=null;if(t.spokes&&o.q){let F=Lo.find(B=>B&&B.q===o.q);if(F){let B=[];for(let L=0;L<=24;L++){let N=L/24,Y=F.x+(o.x-F.x)*N,W=F.y+(o.y-F.y)*N;B.push(new G(Pt(Y),Bt(Y,W)+1.4,qt(W)))}P=new ro(new An().setFromPoints(B),No),nt.add(P)}}T.head=S.position,T.isN=1,Mr.push({q:o.q,st:m,hd:S,lo:T,sp:P})});let kt=[];Lo.forEach(o=>{if(!o||$t)return;let c=Bt(o.x,o.y),m=new oe(new vi(.55,.55,18,6),wi);m.position.set(Pt(o.x),c+9,qt(o.y)),m.castShadow=!0,nt.add(m);let M=new oe(new Di(7,4.2,.6),wi);M.position.set(Pt(o.x)+3.2,c+16.4,qt(o.y)),M.castShadow=!0,nt.add(M),kt.push(m,M),Pn("Q."+o.q,"ql",o.x,o.y,16.4,2,-4,-10,{head:"Q."+o.q+(o.title?" \xB7 "+o.title:""),body:o.ans||"No answer written yet.",sm:o.n?"Placed at the middle of its "+o.n+" note"+(o.n>1?"s":"")+".":"No notes yet; placed on the line between present and goal."})});{let o=t.START,c=Bt(o.x,o.y),m=new oe(new vi(.6,.6,22,6),wi);m.position.set(Pt(o.x),c+11,qt(o.y)),m.castShadow=!0,nt.add(m);let M=new oe(new Di(.5,7,11),new Ve({color:3054405,roughness:.55}));M.position.set(Pt(o.x),c+18.5,qt(o.y)+5.5),M.castShadow=!0,nt.add(M),Pn("START","pl",o.x,o.y,24,3,-30,-24,f?{head:"START",body:"The note farthest from the goal. The ways run from here to the goal."}:{head:"START",body:"Where things stand now. The landscape runs from here toward the goal."})}let Zt=(o,c,m)=>{let M=[];for(let S=0;S<=64;S++){let T=S/64*Math.PI*2,P=o+Math.cos(T)*m,F=c+Math.sin(T)*m;M.push(new G(Pt(P),Bt(P,F)+.5,qt(F)))}return M},ae=[];[22,14,6].forEach(o=>{let c=Zt(t.GOAL.x,t.GOAL.y,o);for(let m=0;m<64;m+=o>10?2:4)ae.push(c[m])}),[22,14,6].forEach(o=>{let c=new hi(Zt(t.GOAL.x,t.GOAL.y,o),!0);nt.add(new oe(new Yi(c,80,1,6,!0),new Ve({color:16777215}))),nt.add(new oe(new Yi(c,80,.5,6,!0),wi))});{let o=t.GOAL,c=Bt(o.x,o.y),m=new oe(new vi(.6,.6,16,6),wi);m.position.set(Pt(o.x),c+8,qt(o.y)),nt.add(m),m.scale.y=1.5,m.position.y=c+12;let M=document.createElement("canvas");M.width=96,M.height=64;{let P=M.getContext("2d");for(let F=0;F<6;F++)for(let B=0;B<4;B++)P.fillStyle=(F+B)%2?"#111111":"#ffffff",P.fillRect(F*16,B*16,16,16)}let S=new ci(M);S.colorSpace=ln,S.magFilter=xn;let T=new oe(new Di(.5,8,12),new Ve({map:S,roughness:.6}));T.position.set(Pt(o.x),c+20,qt(o.y)+6),T.castShadow=!0,nt.add(T),Pn("GOAL","pl",o.x,o.y,25,3,-22,-22,{head:"GOAL",body:t.goalText||"No goal written yet."})}if(!f){let o=-1e9;for(let T=0;T<=60;T++)o=Math.max(o,Bt(0,T/60*20));let c=Pn("\u2191 HELP","side",0,2,0,4,-104,-10);c.rt=1,c.v.set(Pt(-6),o+4,qt(2));let m=Pn("\u2193 HINDER","side hd",0,l-2,0,4,-128,-10);m.rt=1,m.v.set(Pt(-6),(Bt(0,l-2)+xe)/2,qt(l)),Pn("\u2190 PRESENT","side ax",0,l,0,4,0,10).v.set(Pt(0),xe,qt(l)+4);let S=Pn("FUTURE \u2192","side ax",a,l,0,4,-120,10);S.rt=1,S.v.set(Pt(a),xe,qt(l)+4)}let de=(t.read||[]).map((o,c)=>{let m=Pn(String(c+1),"rdm",Ei[c][0],Ei[c][1],21,5,-11,-11,{head:c+1+" \xB7 "+(o.title||""),body:o.text||"",rd:c}),M=Bt(Ei[c][0],Ei[c][1]),S=new oe(new vi(.35,.35,20,6),wi);S.position.set(Pt(Ei[c][0]),M+10,qt(Ei[c][1])),S.castShadow=!0,nt.add(S);let T=new oe(new ms(2.6,16,12),wi);T.position.set(Pt(Ei[c][0]),M+21,qt(Ei[c][1])),T.castShadow=!0,nt.add(T);let P=new oe(new pr(2.7,.35,6,24),new Ve({color:16777215}));return P.position.copy(T.position),nt.add(P),kt.push(S,T,P),m.rim=P,m.head=T.position,m}),ue=document.createElement("div");ue.className="tip",d.appendChild(ue);let Lt=null;function we(o,c){if(hn&&hn.paused==null)return;ue.innerHTML="";let m=document.createElement("b");m.textContent=o.info.head,ue.appendChild(m);let M=String(o.info.body||"");if(ue.appendChild(document.createTextNode(M.length>(o.info.long?900:420)?M.slice(0,400).replace(/\s+\S*$/,"")+"\u2026":M)),o.info.sm){let F=document.createElement("div");F.className="sm",F.textContent=o.info.sm,ue.appendChild(F)}La=!0,ue.style.display="block";let S=d.getBoundingClientRect(),T=(c?c.clientX:S.left)-S.left,P=(c?c.clientY:S.top)-S.top;ue.style.left=Math.max(4+(parseFloat(y.style.left)||0),Math.min(S.width-ue.offsetWidth-4,T+12))+"px",ue.style.top=Math.max(4,P-10-ue.offsetHeight)+"px",de.forEach((F,B)=>F.el.classList.toggle("on",B===o.info.rd)),rt.length&&Ht(o.info.rd),t.onHL&&t.onHL(o.info.rd==null?null:o.info.rd),o.info.way&&ji(o.info.way)}function ke(){La=!0,Lt||ji(null),ue.style.display="none",de.forEach(o=>o.el.classList.remove("on")),rt.length&&Ht(null),t.onHL&&t.onHL(null)}function We(o){let c=O.domElement.getBoundingClientRect(),m=o.clientX-c.left,M=o.clientY-c.top,S=null,T=20;return fi.forEach(P=>{if(!P.info||P.sx==null||P.off)return;let F=Math.hypot(P.sx-m,P.sy-M);F<T&&(T=F,S=P)}),S}let He=o=>{Lt&&!d.contains(o.target)&&(Lt=null,ji(null),ke())};document.addEventListener("click",He,!0);let fn=null,ee=0,wn=()=>{ee=0};["pointerup","pointercancel"].forEach(o=>window.addEventListener(o,wn,!0)),O.domElement.addEventListener("pointerdown",()=>{ee=1,Wo()},!0),O.domElement.addEventListener("pointermove",o=>{if(o.buttons||Lt)return;let c=We(o);if(c){we(c,o);return}let m=id(o);if(ji(m),m){let M=t.routes.find(S=>S.key===m);we({info:{head:m+" \xB7 "+M.name,body:M.text||""}},o)}else ue.style.display!=="none"&&ke()}),O.domElement.addEventListener("pointerdown",o=>{fn=[o.clientX,o.clientY]}),O.domElement.addEventListener("pointerup",o=>{if(!fn||Math.hypot(o.clientX-fn[0],o.clientY-fn[1])>5)return;let c=We(o);if(c){Lt=c,we(c,o);return}let m=id(o);if(m){let M=t.routes.find(S=>S.key===m);Lt={info:{head:m+" \xB7 "+M.name,body:M.text||""}},ji(m),we(Lt,o)}else{let M=t.onGround&&$p(o),S=M&&t.onGround(M[0],M[1]);S?(Lt={info:S},ji(null),we(Lt,o)):(Lt=null,ji(null),ke())}}),O.domElement.addEventListener("pointerleave",()=>{Lt||(ji(null),ue.style.display!=="none"&&ke())});let Le={A:"#111111",B:"#f4f4f4",C:"#e0007a"},In={},pn=[];function On(o,c,m,M,S,T,P){S=S||0,T=T??1,M=M||Math.max(60,Math.min(1400,Math.ceil(o.getLength()*(T-S)/.7)));let F=[],B=[],L=[];for(let W=0;W<=M;W++)F.push(o.getPointAt(S+(T-S)*W/M));let N=(W,V)=>Bt(W+a/2,V+l/2);for(let W=0;W<=M;W++){let V=F[Math.max(0,W-1)],$=F[Math.min(M,W+1)],Q=$.x-V.x,H=$.z-V.z,ht=Math.hypot(Q,H)||1,St=-H/ht,Xt=Q/ht,j=P?c*(1-W/M):c,mt=N(F[W].x,F[W].z);for(let ft of[-1,1]){let vt=F[W].x+St*j/2*ft,bt=F[W].z+Xt*j/2*ft;B.push(vt,Math.max(N(vt,bt),mt,N((vt+F[W].x)/2,(bt+F[W].z)/2))+m,bt)}}for(let W=0;W<M;W++){let V=2*W;L.push(V,V+1,V+2,V+1,V+3,V+2)}let Y=new An;return Y.setAttribute("position",new qe(B,3)),Y.setIndex(L),Y.computeVertexNormals(),Y}let mn=(o,c)=>(o.side=Yn,o.transparent=!0,o.depthWrite=!1,o.polygonOffset=!0,o.polygonOffsetFactor=-c,o.polygonOffsetUnits=-c*2,o),zi=[];w&&w.list.forEach((o,c)=>{let m=t.notes.filter(H=>Z[H.k]===c);if(!m.length)return;let M=m.reduce((H,ht)=>H+ht.x,0)/m.length,S=m.reduce((H,ht)=>H+ht.y,0)/m.length,T=Math.max(8,Math.min(60,Math.max(...m.map(H=>Math.abs(H.x-M)))+6)),P=Math.max(8,Math.min(45,Math.max(...m.map(H=>Math.abs(H.y-S)))+6)),F=[];for(let H=0;H<72;H++){let ht=H/72*Math.PI*2,St=Math.max(1,Math.min(a-1,M+Math.cos(ht)*T)),Xt=Math.max(1,Math.min(l-1,S+Math.sin(ht)*P));F.push(new G(Pt(St),Bt(St,Xt),qt(Xt)))}let B=new hi(F,!0),L=new Se(`rgb(${t.emo[o.e][1].join(",")})`),N=mn(new Ve({color:L,roughness:.8,opacity:1}),5),Y=mn(new Ve({color:16777215,roughness:.9,opacity:.85}),4),W=Math.max(14,Math.round(B.getLength()/7));for(let H=0;H<W;H++){let ht=H/W,St=(H+.55)/W,Xt=new oe(On(B,3.4,3.2,12,ht,St),Y);Xt.renderOrder=4,nt.add(Xt);let j=new oe(On(B,2,3.4,12,ht,St),N);j.renderOrder=5,nt.add(j)}let V=Math.max(2,S-P),$=Pn("","clt",M,V,3,4,0,-30,{head:o.head,body:o.body,long:1});$.cen=1,$.el.textContent="";let Q=document.createElement("i");Q.textContent=String(o.k),Q.style.background=`rgb(${t.emo[o.e][1].join(",")})`,Q.style.color=o.ink||"#fff",$.el.appendChild(Q),$.el.appendChild(document.createTextNode(o.tag)),$.el.addEventListener("click",()=>{t.onCluster&&t.onCluster(o.k)}),zi.push({k:o.k,mat:N,wm:Y,tg:$})});function Ue(o){let c=w?w.list.findIndex(m=>m.k===o):-1;zi.forEach((m,M)=>{let S=c<0||w.list[c]&&w.list[c].k===m.k;m.mat.opacity=S?1:.25,m.wm.opacity=S?.85:.2,m.tg.el.style.opacity=S?"":"0.3"}),ot.forEach(m=>{let M=c<0?m.base:m.ci===c?1:m.ci<0?.15:.22;m.m.opacity=M,m.rm.opacity=M,m.st&&(m.st.visible=c<0||m.ci===c)}),Oe=!0}let yn=(t.routes||[]).length,Jn=[],je=(o,c,m)=>{let M=1e9;return(t.routes||[]).forEach((S,T)=>{if(T!==m)for(let P=0;P<S.pts.length;P+=2)M=Math.min(M,Math.hypot(S.pts[P][0]-o,S.pts[P][1]-c))}),M};(t.routes||[]).forEach((o,c)=>{let m=(c-(yn-1)/2)*2.6,M=o.pts.map((ft,vt,bt)=>{let Ot=bt[Math.max(0,vt-2)],Gt=bt[Math.min(bt.length-1,vt+2)],At=Gt[0]-Ot[0],le=Gt[1]-Ot[1],be=Math.hypot(At,le)||1;return je(ft[0],ft[1],c)<4?[ft[0]-le/be*m,ft[1]+At/be*m]:ft}),S=M.filter((ft,vt)=>vt%2===0||vt===M.length-1).map(ft=>new G(Pt(ft[0]),Bt(ft[0],ft[1])+1.6+c*.4,qt(ft[1])));if(S.length<2)return;let T=new hi(S),P=new Ve({color:Le[o.key]||"#111",roughness:.45,emissive:o.key==="B"?"#ffffff":"#000000",emissiveIntensity:o.key==="B"?.35:0,transparent:!0});P.roughness=.8,mn(P,4+c);let F=new oe(On(T,3.4,1.1+c*.2),P);F.receiveShadow=!0,F.renderOrder=3+c*2,nt.add(F);let B=new oe(On(T,4.6,.9+c*.2),mn(new Ve({color:o.key==="B"?"#222":"#f3efe6",roughness:.9,transparent:!0,opacity:.8}),3+c));B.receiveShadow=!0,B.renderOrder=2+c*2,nt.add(B);let L=new oe(new Yi(T,200,5,6),new zn({transparent:!0,opacity:0,depthWrite:!1}));L.userData.key=o.key,nt.add(L),pn.push(L);let N={head:o.key+" \xB7 "+o.name,body:o.text||"",way:o.key},Y=Math.floor(M.length/2),W=-1;for(let ft=.2;ft<=.8;ft+=.04){let vt=Math.floor(M.length*ft),bt=M[vt],Ot=Math.min(je(bt[0],bt[1],c),40)+Math.min(40,...Jn.map(Gt=>Math.hypot(Gt[0]-bt[0],Gt[1]-bt[1])),40)-Math.abs(ft-.5)*10;Ot>W&&(W=Ot,Y=vt)}Jn.push(M[Y]);let V=[M[Y]].map(ft=>{let vt=Pn(o.key,"wl",ft[0],ft[1],5,6,-13,-13,N);return vt.el.style.background=Le[o.key],vt.el.style.color=o.key==="B"?"#111":"#fff",vt.el.style.borderColor=o.key==="B"?"#111":"#fff",vt}),$=mn(new zn({color:o.key==="B"?"#222222":"#ffffff",transparent:!0,opacity:.95}),3+c),Q=[],H=T.getLength(),ht=Math.max(2,Math.min(14,Math.round(H/42))),St=new G(0,1,0),Xt=new G(Pt(M[Y][0]),0,qt(M[Y][1]));for(let ft=0;ft<ht;ft++){let vt=(ft+.5)/ht,bt=T.getPointAt(vt),Ot=T.getTangentAt(vt).normalize();if(Math.hypot(bt.x-Xt.x,bt.z-Xt.z)<9)continue;let Gt=11/H,At=Math.max(0,vt-Gt*.4),le=Math.min(1,vt+Gt*.6),be=new oe(On(T,9,1.5+c*.2,16,At,le,!0),P);be.renderOrder=4+c*2,nt.add(be),Q.push(be);let ce=new oe(On(T,12.5,1.5+c*.2,16,Math.max(0,At-Gt*.12),Math.min(1,le+Gt*.12),!0),$);ce.renderOrder=3+c*2,nt.add(ce),Q.push(ce)}let j=[],mt=null;($t&&(o.stops||[]).length>14?[]:(o.stops||[]).slice(1,-1)).forEach(ft=>{if(mt&&Math.hypot(ft[0]-mt[0],ft[1]-mt[1])<3)return;mt=ft;let vt=0,bt=1e9;M.forEach((Gt,At)=>{let le=Math.hypot(Gt[0]-ft[0],Gt[1]-ft[1]);le<bt&&(bt=le,vt=At)});let Ot=Pn(String(j.length+1),"wn",M[vt][0],M[vt][1],4,7,-9,-9,null);Ot.el.style.background=Le[o.key],Ot.el.style.color=o.key==="B"?"#111":"#fff",Ot.el.style.borderColor=o.key==="B"?"#111":"#fff",Ot.hid=o.key!=="A",j.push(Ot)}),In[o.key]={tube:F,edge:B,badges:V,mat:P,arrows:Q,shell:$,nums:j,rp:M,ri:c,stops:o.stops||null,name:o.name}});let nn=new ai;nt.add(nn);let pi="",Do=new Ve({color:3809036,roughness:.5,emissive:2757125,emissiveIntensity:.4}),Yp=new Ve({color:16777215,roughness:.8});function Zp(o){let c=(o||[]).map(m=>m.w).join("|");if(c!==pi){for(pi=c;nn.children.length;)nn.children.pop().geometry.dispose();(o||[]).forEach(m=>(m.lines||[]).forEach(M=>{if(!M||M.length<2)return;let S=M.map(F=>new G(Pt(F[0]),Bt(F[0],F[1])+1.2,qt(F[1]))),T=new hi(S),P=Math.max(24,S.length*3);nn.add(new oe(new Yi(T,P,1.05,6),Yp)),nn.add(new oe(new Yi(T,P,.9,6),Do))})),Oe=!0}}let Uo=new ai;nt.add(Uo);let sh=0;function Jp(o){for(;Uo.children.length;){let c=Uo.children.pop();c.geometry.dispose(),c.material.dispose()}if(sh=0,o&&o.pts&&o.pts.length>1){let c=o.pts,m=!!o.ask;for(let M=1;M<c.length;M++){let S=c[M-1],T=c[M],P=Math.max(8,Math.ceil(Math.hypot(T[0]-S[0],T[1]-S[1])/3)),F=[];for(let N=0;N<=P;N++){let Y=N/P,W=S[0]+(T[0]-S[0])*Y,V=S[1]+(T[1]-S[1])*Y;F.push(new G(Pt(W),Bt(W,V)+2+Math.sin(Math.PI*Y)*4,qt(V)))}let B=new hi(F),L=m?Math.max(4,Math.round(B.getLength()/6)):1;for(let N=0;N<L;N+=m?2:1){let Y=[];for(let W=0;W<=8;W++)Y.push(B.getPoint((N+W/8)/L));Uo.add(new oe(new Yi(new hi(Y),m?8:P*4,.85,6),new Ve({color:m?"#b3261e":"#111111",roughness:.5,emissive:m?"#5a0d08":"#000000",emissiveIntensity:m?.35:0})))}sh++}}Oe=!0}let Sa=null,rh=null;function ah(){if(typeof Qe<"u"&&Qe)return;let o=rh||Sa;Object.keys(In).forEach(c=>{let m=In[c],M=!o||c===o;m.mat.opacity=M?1:.15,m.edge&&(m.edge.material.opacity=M?.9:.1),m.shell&&(m.shell.opacity=M?.95:.12),(m.nums||[]).forEach(S=>{S.hid=!(o?c===o:c==="A")}),m.badges.forEach(S=>{S.el.style.opacity=M?1:.25})}),Oe=!0}let Oo=new go,Fo=new Qt;function id(o){if(!pn.length)return null;let c=O.domElement.getBoundingClientRect();Fo.set((o.clientX-c.left)/c.width*2-1,-(o.clientY-c.top)/c.height*2+1),Oo.setFromCamera(Fo,K);let m=Oo.intersectObjects(pn,!1)[0];return m?m.object.userData.key:null}function $p(o){let c=O.domElement.getBoundingClientRect();Fo.set((o.clientX-c.left)/c.width*2-1,-(o.clientY-c.top)/c.height*2+1),Oo.setFromCamera(Fo,K);let m=Oo.intersectObject(ys,!1)[0];return m?[m.point.x+a/2,m.point.z+l/2]:null}function ji(o){o!==rh&&(rh=o,ah(),t.onWay&&t.onWay(o))}let Kp=o=>`rgb(${o.map(c=>c|0).join(",")})`,jp=[[0,"the highest ground"],[1,"a ridge"],[2,"low ground"],[3,"lower ground"],[4,"the lowest ground"]];A.innerHTML="<b>LEGEND</b>"+jp.map(([o,c])=>{let m=on.indexOf(o);return m<0?"":`<div class="r"><i style="background:${Kp($e[m])}"></i><span>${t.emo[m][0]}${p?"":": "+c}</span></div>`}).join("")+(p?'<div class="r"><i style="background:linear-gradient(#cfc8b8,#7d7566)"></i><span>The ground is the real terrain, '+Et+". Emotion shows only as color.</span></div>":g?'<div class="r"><i style="background:linear-gradient(90deg,rgb(42,157,143),rgb(233,196,106),rgb(178,34,34))"></i><span>Your landscape: the land is built from your notes\u2019 emotions, not from the real land. Each note stays where you pinned it. Roads and place names are kept so you can find your way. Choose Real land to see the ground as it is.</span></div>':"")+(p?'<div class="r"><i style="background:rgba(120,160,120,.45);border:2px solid #2a9d8f"></i><span>Shaded patches: areas you drew on the place map, in their emotion\u2019s color.</span></div><div class="r"><i style="background:#8a8577"></i><span>The hinterlands: satellite image without color. No notes are near, so there is no information here.</span></div>':'<div class="r"><i style="background:rgb(140,135,127)"></i><span>Bare rock face: two distant emotions meet with no ridge of indifference between them, so getting across is a climb. A big move takes energy either way; most moves go through indifference.</span></div><div class="r"><i style="background:linear-gradient(90deg,rgb(42,157,143),rgb(27,42,143))"></i><span>How high or deep a note\u2019s ground goes follows its own words: strong ones (\u201Cnever\u201D, \u201Cfurious\u201D, \u201Ceveryone\u201D) go further, soft ones (\u201Ca little\u201D, \u201Csome\u201D, \u201Cfor now\u201D) less. Each emotion keeps its place in the order above.</span></div><div class="r"><i style="background:rgb(116,122,74)"></i><span>The hinterlands: trees, tall grass, and soil with no color. Your questions and notes are the data set that drives this landscape; no notes are near here, so the data set says nothing about this land.</span></div>')+(t.routes&&t.routes.length?t.routes.map(o=>`<div class="r"><i style="background:${Le[o.key]};border-color:#111;height:6px;margin-top:5px"></i><span><b style="display:inline;letter-spacing:0;font-size:12.5px">${o.key}</b> \xB7 ${o.name.replace(/[<>&]/g,"")}</span></div>`).join(""):"")+(t.spokes?'<div class="r"><i style="background:#222;height:2px;margin-top:7px"></i><span>Thin lines: from each question\u2019s flag to its notes.</span></div>':"")+((t.read||[]).length?'<div class="r"><i style="background:#111;border-radius:50%"></i><span>Numbered: what the landscape says'+(t.spokes?" (from Pattern Synthesis). Hover or tap a number to read it.":", read above the map.")+'</span></div><div class="r"><i style="background:#3a1f0c;height:6px;margin-top:5px;border:1px solid #fff;box-shadow:0 0 0 1px #bbb"></i><span>A brown line: a pattern you ticked under PATTERNS THAT RUN THROUGH IT.</span></div>':"")+($t?'<div class="r"><span>Notes and questions are left off this map: the landscape and the ways only. The green flag is '+(f?"the start":"the present")+"; the checkered flag is the goal. Walk a pathway stop by stop to see what may change along it.</span></div>":f?'<div class="r"><i style="background:#111;border-radius:50%"></i><span>Pins are notes in their emotion\u2019s color, where you placed them; black flags are questions.'+((t.notes||[]).some(o=>!String(o.t||"").trim())?" A pin with no number is a note with an emotion and no words; hover or tap it to see its number and emotion.":"")+" The green flag (START) is the note farthest from the goal; the checkered flag is the goal, at "+(f.name?f.name.replace(/[<>&]/g,""):"your location")+". North is at the back.</span></div>":'<div class="r"><i style="background:#111;border-radius:50%"></i><span>Pins are notes in their emotion\u2019s color; black flags are questions.'+((t.notes||[]).some(o=>!String(o.t||"").trim())?" A pin with no number is a note with an emotion and no words; hover or tap it to see which.":"")+" The green flag is the present; the checkered flag is the goal. \u2190 PRESENT and FUTURE \u2192 run along the front; \u2191 HELP and \u2193 HINDER run back to front.</span></div>")+(w?'<div class="r"><i style="background:#fff;border:2px dashed #111;border-radius:50%"></i><span>A dashed ring: a cluster, notes from three or more people with the same emotion about the same thing. A faint dot: a note in no cluster. Tap a tag to read it; the list is under the map.</span></div>':"")+'<div class="r"><span style="color:#666">Drag to turn, scroll or pinch to zoom. '+($t?"Hover or tap the goal or a way to read it.":"Hover or tap a note, question, the goal, a number, or a way to read it.")+"</span></div>",(t.card||t.bare)&&(A.innerHTML='<details class="grlf"><summary>Legend</summary>'+A.innerHTML.replace("<b>LEGEND</b>","")+"</details>");let Ln=document.createElement("div");Ln.className="grfs fsleg";let Ti=document.createElement("button");Ti.type="button",Ti.className="grfs fslb",Ti.textContent="Hide legend";let oh=document.createElement("div");oh.className="grfs brand",oh.innerHTML="<b>THE BEAR CANYON METHOD</b> \xB7 BY OPERATIONAL COHERENCE",Ti.onclick=o=>{o.stopPropagation();let c=!Ln.classList.contains("shut");Ln.classList.toggle("shut",c),Ti.textContent=c?"Legend":"Hide legend",Kn=!1,vn()},[Ln,Ti,oh].forEach(o=>d.appendChild(o));let lh=()=>{Ln.innerHTML="";let o=A.cloneNode(!0);o.style.display="",o.querySelectorAll("details").forEach(c=>{c.open=!0}),Ln.appendChild(o)},Bo=document.createElement("button"),$n=document.createElement("button");Bo.className=$n.className="bt",Bo.textContent="Reset view",$n.textContent="Full screen";let Nn=document.createElement("button");Nn.className="bt tpb",Nn.textContent="Play the tour",Nn.dataset.st="play";let br=document.createElement("button");br.className="bt tpe",br.textContent="End tour";let tr=document.createElement("button"),er=document.createElement("button");tr.className=er.className="bt tpn",tr.textContent="\u2039 Back",er.textContent="Next \u203A",tr.title="The stop before",er.title="The next stop";let Hi=document.createElement("div");Hi.className="tourbar",Hi.appendChild(tr),Hi.appendChild(Nn),Hi.appendChild(er),Hi.appendChild(br),d.appendChild(Hi);let bs=(t.intro||[]).concat(t.read||[]),Ea=(t.intro||[]).length,Qi=document.createElement("div");Qi.style.cssText="position:absolute;top:8px;right:8px;display:flex;gap:6px;z-index:3",[Bo,$n].forEach(o=>{o.style.position="static",Qi.appendChild(o)});let jv=Qi;if(Qi.classList.add("rbar"),t.__tog){let o=document.createElement("div");o.className="bt rtog",o.style.position="static",o.setAttribute("role","group"),o.setAttribute("aria-label","Which land to show"),[["Real land",!1],["Your landscape",!0]].forEach(([c,m])=>{let M=document.createElement("button");M.type="button",M.textContent=c;let S=m===g;M.className=S?"on":"",M.setAttribute("aria-pressed",S?"true":"false"),M.title=m?"The land your notes build: their emotions shape it, as on a problem map. Your pins stay where you put them.":"The real ground at this place, with your notes pinned on it.",M.onclick=T=>{T.stopPropagation(),S||t.__tog(m)},o.appendChild(M)}),Qi.insertBefore(o,Qi.firstChild)}(t.card||bs.length<2)&&(Hi.style.display="none"),t.card&&($n.style.display="none"),d.appendChild(Qi);let Sr=document.createElement("button");Sr.type="button",Sr.className="bt",Sr.textContent="Download",Sr.style.position="static",Qi.insertBefore(Sr,Qi.firstChild);let Qp=!t.card&&bs.length>=2&&!!window.MediaRecorder&&!!HTMLCanvasElement.prototype.captureStream,ts=document.createElement("div");ts.className="dlm",ts.style.display="none",ts.innerHTML='<div class="dlh">DOWNLOAD, WITH THE LEGEND</div><button type="button" data-k="png">Picture of this view (PNG)</button>'+(Qp?'<button type="button" data-k="vid">Video of the tour</button>':""),d.appendChild(ts);let ch=document.createElement("div");ch.className="recb",ch.textContent="\u25CF RECORDING \xB7 the video downloads when the tour ends",d.appendChild(ch),Sr.onclick=o=>{o.stopPropagation(),ts.style.display=ts.style.display==="none"?"flex":"none"},d.addEventListener("pointerdown",o=>{o.target.closest&&o.target.closest(".dlm,.bt")||(ts.style.display="none")}),ts.onclick=o=>{let c=o.target.closest("button");c&&(o.stopPropagation(),ts.style.display="none",c.dataset.k==="png"?em():nm())};let hh=()=>{if(t.title)return t.title;let o=P=>{let F=P.cloneNode(!0);return F.querySelectorAll("span,button,i,a,.psum,.chev").forEach(B=>B.remove()),F.textContent.replace(/[+\u2212\u25BE\u25B8]\s*$/,"").replace(/\s+/g," ").trim()},c=i.closest&&i.closest(".secb"),m=c&&c.previousElementSibling;if(m&&/plab/.test(m.className)&&o(m))return o(m);let M=i.closest&&i.closest(".coa"),S=M&&M.querySelector(".hd b");if(S&&S.textContent.trim())return S.textContent.trim();let T=i;for(let P=0;P<30&&T;P++){let F=T.previousElementSibling;for(;F;){let B=F.matches&&F.matches(".plab,.gsec,h2,h3")?[F]:F.querySelectorAll?[].slice.call(F.querySelectorAll(".plab,h2,h3")):[],L=Y=>!(Y.style&&Y.style.display==="none")&&getComputedStyle(Y).display!=="none",N=B.filter(L)[B.filter(L).length-1];if(N){let Y=N.cloneNode(!0);Y.querySelectorAll(".psum,.chev,button").forEach(V=>V.remove());let W=Y.textContent.replace(/[+\u2212\u25BE\u25B8]\s*$/,"").replace(/\s+/g," ").trim();if(W)return W}F=F.previousElementSibling}T=T.parentElement}return"The landscape"},tm=()=>[].slice.call(A.querySelectorAll(".r")).map(o=>{let c=o.querySelector("i"),m=o.textContent.replace(/\s+/g," ").trim();if(!m||/^Drag to turn/.test(m))return null;let M=null;if(c){let S=getComputedStyle(c);M={bg:S.backgroundColor,img:S.backgroundImage,br:S.borderTopColor,bw:parseFloat(S.borderTopWidth)||0,round:parseFloat(S.borderTopLeftRadius)>4,h:Math.min(12,c.offsetHeight||12)}}return{c:M,t:m}}).filter(Boolean);function ko(o,c,m){let M=String(c).split(/\s+/),S=[],T="";return M.forEach(P=>{let F=T?T+" "+P:P;o.measureText(F).width>m&&T?(S.push(T),T=P):T=F}),T&&S.push(T),S}function zo(o,c,m,M){let S=18*c,T=m>760*c?2:1,P=(m-S*2-(T-1)*24*c)/T,F=tm(),B=0;o.font=`${12.5*c}px Helvetica,Arial,sans-serif`;let L=F.map(Q=>({r:Q,L:ko(o,Q.t,P-36*c)})),N=16*c,Y=Math.ceil(L.length/T),W=[0,0];L.forEach((Q,H)=>{let ht=T===2&&H>=Y?1:0,St=S+ht*(P+24*c),Xt=W[ht]+30*c;if(M){if(Q.r.c){let j=Q.r.c;o.save();let mt=St,ft=Xt+2*c,vt=26*c,bt=j.h*c;if(/gradient/.test(j.img)){let Ot=o.createLinearGradient(0,ft,0,ft+bt);Ot.addColorStop(0,"#cfc8b8"),Ot.addColorStop(1,"#7d7566"),o.fillStyle=Ot}else o.fillStyle=j.bg&&!/rgba\(0, 0, 0, 0\)/.test(j.bg)?j.bg:"#ccc";o.beginPath(),j.round?o.arc(mt+bt/2,ft+bt/2,bt/2,0,7):o.rect(mt,ft,vt,bt),o.fill(),j.bw&&(o.lineWidth=j.bw*c,o.strokeStyle=j.br,o.stroke()),o.restore()}o.fillStyle="#333",o.textBaseline="top",o.font=`${12.5*c}px Helvetica,Arial,sans-serif`,Q.L.forEach((j,mt)=>o.fillText(j,St+(Q.r.c?36*c:0),Xt+mt*N))}W[ht]+=Q.L.length*N+6*c}),B=Math.max(W[0],W[1])+30*c;let V=[(f?E.textContent+". ":"")+"Landscape after Vigneaux (2026) and Juarrero (2023).","The Bear Canyon Method is free to use; attribution to Operational Coherence is required. operationalcoherence.com/bcm \xB7 "+new Date().toISOString().slice(0,10)];o.font=`${11*c}px Helvetica,Arial,sans-serif`;let $=[];return V.forEach(Q=>ko(o,Q,m-S*2).forEach(H=>$.push(H))),M&&(o.fillStyle="#222",o.font=`bold ${11*c}px Helvetica,Arial,sans-serif`,o.textBaseline="top",o.fillText("LEGEND",S,10*c),o.fillStyle="#666",o.font=`${11*c}px Helvetica,Arial,sans-serif`,$.forEach((Q,H)=>o.fillText(Q,S,B+H*15*c))),B+$.length*15*c+14*c}function sd(o,c,m,M,S,T,P,F){let B=O.domElement;o.drawImage(B,m,M,S*c,T*c);let L=y.getBoundingClientRect();if(o.save(),o.beginPath(),o.rect(m,M,S*c,T*c),o.clip(),[].slice.call(y.children).forEach(N=>{let Y=getComputedStyle(N);if(Y.display==="none"||Y.visibility==="hidden"||+Y.opacity<.05)return;if(N.classList.contains("ldr")){let vt=/translate\(([-\d.]+)px,\s*([-\d.]+)px\)\s*rotate\(([-\d.]+)rad\)/.exec(N.style.transform||"");if(!vt)return;let bt=+vt[1],Ot=+vt[2],Gt=+vt[3],At=parseFloat(N.style.width)||0;o.strokeStyle="rgba(255,255,255,.7)",o.lineWidth=3*c,o.beginPath(),o.moveTo(m+bt*c,M+Ot*c),o.lineTo(m+(bt+Math.cos(Gt)*At)*c,M+(Ot+Math.sin(Gt)*At)*c),o.stroke(),o.strokeStyle="rgba(20,20,20,.8)",o.lineWidth=1*c,o.stroke();return}let W=N.getBoundingClientRect();if(!W.width)return;let V=m+(W.left-L.left)*c,$=M+(W.top-L.top)*c,Q=W.width*c,H=W.height*c,ht=N.textContent.trim();if(!ht)return;let St=/opacity\(([\d.]+)\)/.exec(N.style.filter||"");o.globalAlpha=(+Y.opacity||1)*(St?+St[1]:1);let Xt=Y.backgroundColor,j=Xt&&!/rgba\(0, 0, 0, 0\)|transparent/.test(Xt),mt=Math.min(H/2,(parseFloat(Y.borderTopLeftRadius)||0)*c);if(j){o.fillStyle=Xt,o.beginPath(),o.roundRect?o.roundRect(V,$,Q,H,mt):o.rect(V,$,Q,H),o.fill();let vt=parseFloat(Y.borderTopWidth)||0;vt&&(o.lineWidth=vt*c,o.strokeStyle=Y.borderTopColor,o.stroke())}o.font=`${Y.fontWeight} ${parseFloat(Y.fontSize)*c}px ${Y.fontFamily}`,o.textBaseline="middle",o.textAlign="center";let ft=parseFloat(Y.letterSpacing)||0;try{o.letterSpacing=ft*c+"px"}catch{}j||(o.strokeStyle="rgba(255,255,255,.95)",o.lineWidth=3.5*c,o.lineJoin="round",o.strokeText(ht,V+Q/2,$+H/2+.5*c)),o.fillStyle=Y.color,o.fillText(ht,V+Q/2,$+H/2+.5*c);try{o.letterSpacing="0px"}catch{}o.textAlign="left",o.globalAlpha=1}),P&&jt.style.display==="block"){let N=(jt.querySelector(".tt")||{}).textContent||"",Y=(jt.querySelector(".tx")||{}).textContent||"",W=Math.min(620,S*.62)*c,V=14*c;o.font=`bold ${17*c}px Helvetica,Arial,sans-serif`;let $=N?ko(o,N,W-V*2):[];o.font=`${15*c}px Helvetica,Arial,sans-serif`;let Q=Y?ko(o,Y,W-V*2):[],H=V*2+$.length*22*c+Q.length*20*c+($.length&&Q.length?6*c:0),ht=m+12*c,St=M+14*c;o.fillStyle="rgba(255,255,255,.96)",o.fillRect(ht,St,W,H),o.strokeStyle="#222",o.lineWidth=c,o.strokeRect(ht,St,W,H),o.fillStyle="#111",o.textBaseline="top";let Xt=St+V;o.font=`bold ${17*c}px Helvetica,Arial,sans-serif`,$.forEach(j=>{o.fillText(j,ht+V,Xt),Xt+=22*c}),$.length&&(Xt+=6*c),o.font=`${15*c}px Helvetica,Arial,sans-serif`,o.fillStyle="#333",Q.forEach(j=>{o.fillText(j,ht+V,Xt),Xt+=20*c})}F||uh(o,c,m,M,S,T),o.restore()}function rd(o,c,m){o.save(),o.font=`bold ${12*c}px Helvetica,Arial,sans-serif`;try{o.letterSpacing="0px"}catch{}let M=o.measureText("THE BEAR CANYON METHOD \xB7 BY OPERATIONAL COHERENCE").width+48*1.4*c;return o.restore(),M<=m*c-36*c}function uh(o,c,m,M,S,T){o.save();let P="THE BEAR CANYON METHOD \xB7 BY OPERATIONAL COHERENCE";o.font=`bold ${12*c}px Helvetica,Arial,sans-serif`;try{o.letterSpacing=1.4*c+"px"}catch{}let F=o.measureText(P).width;if(rd(o,c,S))o.fillStyle="rgba(255,255,255,.78)",o.fillRect(m+S*c-F-26*c,M+8*c,F+16*c,22*c),o.fillStyle="#222",o.textBaseline="middle",o.fillText(P,m+S*c-F-18*c,M+19*c);else{let B=["THE BEAR CANYON METHOD","BY OPERATIONAL COHERENCE"],L=Math.max.apply(null,B.map(Y=>o.measureText(Y).width)),N=m+S*c/2;o.fillStyle="rgba(255,255,255,.78)",o.fillRect(N-L/2-8*c,M+8*c,L+16*c,38*c),o.fillStyle="#222",o.textBaseline="middle",o.textAlign="center",B.forEach((Y,W)=>o.fillText(Y,N+.7*c,M+(19+16*W)*c)),o.textAlign="left"}try{o.letterSpacing="0px"}catch{}if(!T){o.restore();return}o.globalAlpha=.09,o.translate(m+S*c/2,M+T*c/2),o.rotate(-.32),o.font=`bold ${Math.max(28,S/17)*c}px Helvetica,Arial,sans-serif`,o.textAlign="center",o.fillStyle="#fff",o.fillText("THE BEAR CANYON METHOD",0,0),o.restore()}function ad(o,c,m,M){o.fillStyle="#111";let S=15,T=M.toUpperCase();for(;S>9;S-=.5){o.font=`bold ${S*c}px Helvetica,Arial,sans-serif`;try{o.letterSpacing="0px"}catch{}if(o.measureText(T).width+T.length*1.6*c*S/15<=m-36*c)break}try{o.letterSpacing=1.6*c*S/15+"px"}catch{}o.textBaseline="middle",o.fillText(M.toUpperCase(),18*c,24*c);try{o.letterSpacing="0px"}catch{}o.strokeStyle="#222",o.lineWidth=c,o.beginPath(),o.moveTo(18*c,44*c),o.lineTo(m-18*c,44*c),o.stroke()}let od=o=>"bcm-"+hh().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,48)+"-"+new Date().toISOString().slice(0,10)+"."+o;function ld(o,c){let m=document.createElement("a");m.href=URL.createObjectURL(o),m.download=c,document.body.appendChild(m),m.click(),setTimeout(()=>{URL.revokeObjectURL(m.href),m.remove()},4e3)}function em(){let o=O.getPixelRatio(),c=Math.max(2,o);O.setPixelRatio(c),vn(),Ct(),wh();let m=O.domElement,M=m.clientWidth,S=m.clientHeight,T=m.width/M,P=hh(),F=document.createElement("canvas").getContext("2d"),B=zo(F,T,M*T,!1),L=52*T,N=document.createElement("canvas");N.width=Math.round(M*T),N.height=Math.round(S*T);let Y=N.getContext("2d");Y.fillStyle="#fff",Y.fillRect(0,0,N.width,N.height),sd(Y,T,0,0,M,S,!0,!0);let W=0,V=N.height;try{let mt=Y.getImageData(0,0,N.width,N.height).data,ft=N.width*4,vt=bt=>{for(let Ot=bt*ft;Ot<bt*ft+ft;Ot+=4)if(mt[Ot]<238||mt[Ot+1]<238||mt[Ot+2]<238)return!0;return!1};for(;W<N.height&&!vt(W);)W++;for(;V>W&&!vt(V-1);)V--;V<=W&&(W=0,V=N.height)}catch{}let $=rd(F,T,M),Q=$?0:44*T,H=14*T;W=Math.max(0,W-H-($?34*T:0)),V=Math.min(N.height,V+H);let ht=V-W,St=ht/T,Xt=document.createElement("canvas");Xt.width=Math.round(M*T),Xt.height=Math.round(L+Q+ht+B);let j=Xt.getContext("2d");j.fillStyle="#fff",j.fillRect(0,0,Xt.width,Xt.height),ad(j,T,Xt.width,P),j.drawImage(N,0,W,N.width,ht,0,L+Q,N.width,ht),$?uh(j,T,0,L,M,St):(uh(j,T,0,L-4*T,M,0),j.save(),j.globalAlpha=.09,j.translate(M*T/2,L+Q+ht/2),j.rotate(-.32),j.font=`bold ${Math.max(28,M/17)*T}px Helvetica,Arial,sans-serif`,j.textAlign="center",j.fillStyle="#fff",j.fillText("THE BEAR CANYON METHOD",0,0),j.restore()),j.save(),j.translate(0,L+Q+ht),zo(j,T,Xt.width,!0),j.restore(),O.setPixelRatio(o),vn(),Oe=!0;try{Xt.toBlob(mt=>{mt&&ld(mt,od("png"))},"image/png")}catch{alert("This picture could not be saved: the map imagery would not allow it.")}}var Er=null;function nm(){if(Er)return;hn&&ir(),fh();let o=!Ln.classList.contains("shut");o&&Ti.onclick({stopPropagation(){}});let c=O.domElement,m=c.clientWidth,M=c.clientHeight,S=c.width/m,T=hh(),P=document.createElement("canvas").getContext("2d"),F=zo(P,S,m*S,!1),B=52*S,L=document.createElement("canvas");L.width=Math.round(m*S)&-2,L.height=Math.round(B+M*S+F)&-2;let N=document.createElement("canvas");N.width=L.width,N.height=Math.ceil(F),zo(N.getContext("2d"),S,L.width,!0);let Y=["video/mp4;codecs=avc1","video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"],W=Y.find(H=>MediaRecorder.isTypeSupported(H))||"",V=L.captureStream(30),$=new MediaRecorder(V,W?{mimeType:W,videoBitsPerSecond:8e6}:void 0),Q=[];$.ondataavailable=H=>{H.data&&H.data.size&&Q.push(H.data)},$.onstop=()=>{let H=$.mimeType||W||"video/webm";ld(new Blob(Q,{type:H}),od(/mp4/.test(H)?"mp4":"webm"))},Er={cv:L,c:L.getContext("2d"),s:S,vw:m,h:M,TOP:B,bandCv:N,title:T,mr:$,legOpen:o,t0:performance.now()},d.classList.add("recording"),$.start(500)}function im(){let o=Er;if(!hn){Er=null,d.classList.remove("recording");try{o.mr.stop()}catch{}o.legOpen&&Ln.classList.contains("shut")&&Ti.onclick({stopPropagation(){}});return}let c=O.domElement;if(c.clientWidth!==o.vw||c.clientHeight!==o.h)return;let m=o.c;m.fillStyle="#fff",m.fillRect(0,0,o.cv.width,o.cv.height),ad(m,o.s,o.cv.width,o.title),sd(m,o.s,0,o.TOP,o.vw,o.h,!0),m.drawImage(o.bandCv,0,o.TOP+o.h*o.s)}let Ss=-1e9;for(let o=0;o<me.length;o++)me[o]>Ss&&(Ss=me[o]);let Ho=[];[-a/2-16,a/2].forEach(o=>[xe-30,Ss+14].forEach(c=>[-l/2,l/2].forEach(m=>Ho.push(new G(o,c,m)))));function nr(){let o=new G(0,(xe+Ss)/2-6,8),c=new G(0,290,330).normalize(),m=440;for(let Y=0;Y<6;Y++){K.position.copy(o).addScaledVector(c,m),K.lookAt(o),K.updateMatrixWorld();let W=0;Ho.forEach(V=>{let $=V.clone().project(K);W=Math.max(W,Math.abs($.x),Math.abs($.y))}),m*=W/.99}K.position.copy(o).addScaledVector(c,m),K.lookAt(o),K.updateMatrixWorld();let M=1,S=-1,T=1,P=-1;Ho.forEach(Y=>{let W=Y.clone().project(K);M=Math.min(M,W.y),S=Math.max(S,W.y),T=Math.min(T,W.x),P=Math.max(P,W.x)});let F=new G(0,1,0).applyQuaternion(K.quaternion),B=new G(1,0,0).applyQuaternion(K.quaternion),L=Math.tan(K.fov*Math.PI/360)*m,N=F.multiplyScalar((M+S)/2*L).add(B.multiplyScalar((T+P)/2*L*K.aspect));o.add(N),K.position.copy(o).addScaledVector(c,m),_t.target.copy(o),_t.update(),Oe=!0}let jt=document.createElement("div");jt.className="tourcap",jt.setAttribute("aria-live","polite"),d.appendChild(jt);let hn=null,sm=new zn({color:"#ffffff",transparent:!0,opacity:.95,depthTest:!1,depthWrite:!1}),cd=new zn({color:"#ffffff",transparent:!0,opacity:.3,depthTest:!1,depthWrite:!1}),Es=new ai,rm=new oe(new pr(16,.9,8,72),sm),am=new oe(new pr(16,3.4,8,72),cd);[rm,am].forEach(o=>{o.rotation.x=-Math.PI/2,o.renderOrder=999,Es.add(o)}),Es.visible=!1,nt.add(Es);function wa(o){if(fi.forEach(m=>m.el.classList.remove("tfoc")),!o||!o.at){Es.visible=!1,Oe=!0;return}Es.position.set(Pt(o.at[0]),Bt(o.at[0],o.at[1])+2,qt(o.at[1])),Es.visible=!0;let c={};(((o.title||"")+" "+(o.cap||o.text||"")).match(/\b[NP]\d+\b/g)||[]).forEach(m=>{c[m]=1}),fi.forEach(m=>{/\bnl\b/.test(m.el.className)&&c[m.el.textContent.trim()]&&m.el.classList.add("tfoc")}),Oe=!0}function om(o){if(!Es.visible)return;let c=Math.sin(o/280);Es.scale.setScalar(1+.07*c),cd.opacity=.26+.14*c}let hd=o=>o<.5?2*o*o:1-Math.pow(-2*o+2,2)/2;function lm(){let o=K.position.clone(),c=_t.target.clone();nr();let m=K.position.clone(),M=_t.target.clone();return K.position.copy(o),_t.target.copy(c),K.lookAt(c),[m,M]}function ud(o){let c=bs[o];if(o<Ea||!c||c.grp==null||!t.actMean)return"";let m=bs[o-1];return(o===Ea||!m||m.grp!==c.grp)&&t.actMean[c.grp]||""}function cm(o){let c=bs[o],m=t.groups||[];jt.innerHTML='<div class="ta"></div><div class="tm"></div><div class="tt"></div><div class="tx"></div><div class="tp"><i></i></div>';let M=ud(o);jt.querySelector(".tm").textContent=M,jt.querySelector(".tm").style.display=M?"":"none",jt.querySelector(".ta").textContent=c.act||m[c.grp]||"",jt.querySelector(".tt").textContent=(o<Ea?"":o-Ea+1+" \xB7 ")+(c.title||""),jt.querySelector(".tx").textContent=String(c.cap||c.text||"").replace(/\s*\(\s*(?:after\s+)?Vigneaux,?\s*2026\s*\)/g,"").replace(/\s+in Vigneaux \(2026\)/g,"")}let dh=!1;function ir(){hn&&(hn=null,wa(null),d.classList.remove("touring"),_t.enabled=!0,jt.style.display="none",Nn.textContent="Play the tour",Nn.dataset.st="play",Nn.title="",br.style.display=tr.style.display=er.style.display="none",dh&&(dh=!1,d.classList.contains("fs")&&$n.onclick()),de.forEach(o=>o.el.classList.remove("on")),t.onHL&&t.onHL(null),Kn=!1,nr(),Oe=!0)}function dd(){let o=hn;!o||o.paused!=null||(o.paused=(performance.now()-o.start)/1e3,_t.enabled=!0,Nn.textContent="Play",Nn.dataset.st="play",Oe=!0)}function hm(){let o=hn;if(!o||o.paused==null)return;let c=o.legs[0];for(let m of o.legs)o.paused>=m.t0&&(c=m);c.a=[K.position.clone(),_t.target.clone()],o.start=performance.now()-c.t0*1e3,o.paused=null,_t.enabled=!1,Nn.textContent="Pause",Nn.dataset.st="pause",Lt=null,ke(),Oe=!0}function fh(){if(hn)return hn.paused!=null?hm():dd();!t.card&&!d.classList.contains("fs")&&(dh=!0,$n.onclick());let[o,c]=lm(),m=o.distanceTo(c),M=bs.length,S=+window.gsmTourSlow||1,T=1.2*S,P=[],F=(N,Y)=>(Math.max(2.4,Math.min(6,((N.title||"")+" "+(N.cap||N.text||"")).split(/\s+/).length/3.3))+Math.min(5,ud(Y).split(/\s+/).filter(Boolean).length/3.6))*S,B=[K.position.clone(),_t.target.clone()];bs.forEach((N,Y)=>{if(!N.at){P.push({i:Y,a:B,b:[o.clone(),c.clone()],fly:T,hold:F(N,Y)}),B=[o.clone(),c.clone()];return}let W=new G(Pt(N.at[0]),Bt(N.at[0],N.at[1]),qt(N.at[1])),V=-.55+1.1*(M>1?Y/(M-1):.5),$=.74,Q=Math.max(_t.minDistance+10,m*.55),H=W.clone().add(new G(Math.sin($)*Math.sin(V),Math.cos($),Math.sin($)*Math.cos(V)).multiplyScalar(Q)),ht=W.clone().add(new G(0,Q*.08,0));P.push({i:Y,a:B,b:[H,ht],fly:T,hold:F(N,Y)}),B=[H,ht]}),P.push({i:-1,a:B,b:[o,c],fly:1.4*S,hold:0});let L=0;P.forEach(N=>{N.t0=L,L+=N.fly+N.hold}),d.classList.add("touring"),hn={legs:P,start:performance.now(),total:L,cur:-2,paused:null},_t.enabled=!1,jt.style.display="block",Nn.textContent="Pause",Nn.dataset.st="pause",Nn.title="Escape also ends the tour",br.style.display=tr.style.display=er.style.display="inline-block",Lt=null,ke(),Oe=!0}function fd(o){let c=hn;if(!c)return;let m=c.legs.findIndex(T=>T.i===c.cur);m<0&&(m=0);let M=Math.max(0,Math.min(c.legs.length-1,m+o));if(M===c.legs.length-1&&o>0&&m===c.legs.length-2){ir();return}let S=c.legs[M];S.a=[K.position.clone(),_t.target.clone()],c.start=performance.now()-S.t0*1e3,c.paused=null,c.cur=-2,_t.enabled=!1,Nn.textContent="Pause",Nn.dataset.st="pause",Lt=null,ke(),Oe=!0}tr.onclick=o=>{o.stopPropagation(),fd(-1)},er.onclick=o=>{o.stopPropagation(),fd(1)};function um(o){let c=hn;if(c.paused!=null){_t.update();return}let m=(o-c.start)/1e3;if(m>=c.total){ir();return}let M=c.legs[0];for(let P of c.legs)m>=P.t0&&(M=P);if(om(o),M.i!==c.cur)if(c.cur=M.i,wa(M.i>=0?bs[M.i]:null),M.i>=0){cm(M.i);let P=M.i-Ea;de.forEach((F,B)=>F.el.classList.toggle("on",B===P)),t.onHL&&t.onHL(P>=0?P:null)}else jt.style.display="none",de.forEach(P=>P.el.classList.remove("on")),t.onHL&&t.onHL(null);let S=hd(Math.min(1,(m-M.t0)/M.fly));K.position.lerpVectors(M.a[0],M.b[0],S),_t.target.lerpVectors(M.a[1],M.b[1],S),K.lookAt(_t.target);let T=jt.querySelector(".tp i");T&&(T.style.width=(100*m/c.total).toFixed(1)+"%"),Oe=!0}var Qe=null;let Ai=new ai;nt.add(Ai);let Ta=new Ve({color:"#f2b400",roughness:.4,emissive:"#5a3c00",emissiveIntensity:.35}),Aa=new zn({color:"#111111"});mn(Ta,9),mn(Aa,8);let ph=new zn({color:"#f2b400",transparent:!0,opacity:.5,depthTest:!1,depthWrite:!1,side:Yn}),pd=(o,c,m)=>{if(c===0)return"START";if(c===m-1)return"GOAL";let M=null,S=4.5;return t.notes.forEach(T=>{let P=Math.hypot(T.x-o[0],T.y-o[1]);P<S&&(S=P,M=T)}),M?{k:(t.np||"N")+M.k,n:M}:{k:"a turn",n:null}};function md(o){let c=In[o];if(!c||!c.stops||c.stops.length<3)return null;let m=c.rp,M=[],S=[],T=0,P={};c.stops.forEach((L,N)=>{if(N&&Math.hypot(L[0]-c.stops[N-1][0],L[1]-c.stops[N-1][1])<3&&N<c.stops.length-1){(P[M.length-1]=P[M.length-1]||[]).push(L);return}let Y=-1,W=1e9;for(let V=T;V<m.length;V++){let $=Math.hypot(m[V][0]-L[0],m[V][1]-L[1]);if($<4.5){Y=V;break}$<W&&(W=$,Y=V)}N===c.stops.length-1&&(Y=m.length-1),N===0&&(Y=0),T=Y,M.push(L),S.push(Y)});let F=M.map((L,N)=>{let Y=pd(L,N,M.length);if(typeof Y=="string"||!P[N])return Y;let W=[Y.k];return P[N].forEach(V=>{let $=pd(V,1,3);typeof $!="string"&&$.n&&W.indexOf($.k)<0&&W.push($.k)}),{k:W.join(" + "),n:Y.n,all:W}}),B=M.length-2;if(B>9){let L=Math.min(7,Math.max(3,Math.round(B/7))),N=St=>typeof F[St]=="string"||!F[St].n?null:F[St].n.e,Y=[];for(let St=1;St<B;St++)Y.push({at:St,s:Math.hypot(M[St+1][0]-M[St][0],M[St+1][1]-M[St][1])+(N(St)!==N(St+1)?14:0)});let W=Y.sort((St,Xt)=>Xt.s-St.s).slice(0,L-1).map(St=>St.at).sort((St,Xt)=>St-Xt),V=[],$=1;W.concat([B]).forEach(St=>{let Xt=[];for(let j=$;j<=St;j++)Xt.push(j);Xt.length&&V.push(Xt),$=St+1});let Q=[M[0]],H=[0],ht=[F[0]];return V.forEach((St,Xt)=>{let j=St.reduce((Gt,At)=>Gt+M[At][0],0)/St.length,mt=St.reduce((Gt,At)=>Gt+M[At][1],0)/St.length,ft=[],vt={},bt=null,Ot=1e9;St.forEach(Gt=>{let At=F[Gt];if(typeof At=="string"||!At.n)return;(At.all||[At.k]).forEach(be=>{ft.indexOf(be)<0&&ft.push(be)}),At.n.e!=null&&(vt[At.n.e]=(vt[At.n.e]||0)+(At.all?At.all.length:1));let le=Math.hypot(At.n.x-j,At.n.y-mt);le<Ot&&(Ot=le,bt=At.n)}),Q.push([j,mt]),H.push(S[St[St.length-1]]),ht.push({k:"Cluster "+(Xt+1),n:bt,cl:{i:Xt+1,ids:ft,E:vt,pts:St.map(Gt=>M[Gt]),cx:j,cy:mt}})}),Q.push(M[M.length-1]),H.push(S[S.length-1]),ht.push(F[F.length-1]),{k:o,w:c,st:Q,idx:H,names:ht,ncl:V.length,nstops:B}}return{k:o,w:c,st:M,idx:S,names:F}}let ws=new ai;nt.add(ws);let wr=[];function dm(o){for(;ws.children.length;)ws.children.pop().geometry.dispose();wr.forEach(c=>{c.hid=!0,c.el.style.display="none"}),wr=[],o.names.forEach(c=>{if(typeof c=="string"||!c.cl)return;let m=c.cl,M=Object.keys(m.E).sort((V,$)=>m.E[$]-m.E[V])[0],S=M!=null?`rgb(${t.emo[M][1].join(",")})`:"#555",T=Math.max(7,Math.min(60,Math.max(...m.pts.map(V=>Math.abs(V[0]-m.cx)))+6)),P=Math.max(7,Math.min(45,Math.max(...m.pts.map(V=>Math.abs(V[1]-m.cy)))+6)),F=[];for(let V=0;V<72;V++){let $=V/72*Math.PI*2,Q=Math.max(1,Math.min(a-1,m.cx+Math.cos($)*T)),H=Math.max(1,Math.min(l-1,m.cy+Math.sin($)*P));F.push(new G(Pt(Q),Bt(Q,H),qt(H)))}let B=new hi(F,!0),L=mn(new Ve({color:new Se(S),roughness:.8,opacity:1}),10),N=mn(new Ve({color:16777215,roughness:.9,opacity:.9}),9),Y=Math.max(14,Math.round(B.getLength()/7));for(let V=0;V<Y;V++){let $=V/Y,Q=(V+.55)/Y,H=new oe(On(B,3.6,3.4,12,$,Q),N);H.renderOrder=23,H.userData.cl=m.i,ws.add(H);let ht=new oe(On(B,2.2,3.6,12,$,Q),L);ht.renderOrder=24,ht.userData.cl=m.i,ws.add(ht)}let W=Pn(String(m.i),"wl",m.cx,Math.max(2,m.cy-P),4,7,-13,-13);W.el.style.background=S,W.el.style.color="#fff",W.el.style.borderColor="#fff",W.cl=m.i,wr.push(W)})}function gd(o){ws.children.forEach(c=>{let m=c.userData.cl===o;c.material=c.material,c.visible=!0,c.material.opacity=m?1:.35}),wr.forEach(c=>{c.el.style.opacity=c.cl===o?"1":"0.45"})}let Go=(o,c,m)=>{let M=o.filter((T,P)=>P%2===0||P===o.length-1).map(T=>new G(Pt(T[0]),Bt(T[0],T[1])+2+c*.4,qt(T[1])));if(M.length<2)return null;M.length===2&&M.splice(1,0,M[0].clone().lerp(M[1],.5));let S=new hi(M);return{c:S,g:On(S,m*2.4,m>2.5?1.6:m>1.5?1.8:1.6)}};function mh(){for(;Ai.children.length;){let o=Ai.children.pop();o.geometry.dispose(),o.material!==Ta&&o.material!==Aa&&o.material!==ph&&o.material.dispose()}}let xd=0;function _d(o){let c=window.gsmNav;if(!c)return;let m=xd;xd=o,!(c.busy()||o===m)&&(!m&&o?c.push("walk",()=>es(),{h:i}):o?o>m?c.push("walkstep",()=>Ts(m-1),{h:i,f:m}):c.dropWhile(M=>M.k==="walkstep"&&M.x&&M.x.h===i&&M.x.f>=o):c.dropLast(M=>M.k==="walk"&&M.x&&M.x.h===i))}let fm=o=>{let c=String(o).slice((t.np||"N").length);return t.notes.find(m=>String(m.k)===c)||null};function gh(o,c){let m=o.names[c],M=o.st.length-1,S={i:c,n:M,k:o.k,goal:c===M,x:o.st[c]?o.st[c][0]:null,y:o.st[c]?o.st[c][1]:null,name:typeof m=="string"?m:m.k,ks:[],E:{},cl:!1};if(typeof m!="string"){let T=m.cl?m.cl.ids:m.n?m.all||[m.k]:[];S.cl=!!m.cl,S.nt=[],T.forEach(P=>{let F=fm(P);F&&(S.ks.push(+F.k),S.nt.push({id:(t.np||"N")+F.k,t:String(F.t||""),e:F.e,emo:F.e!=null&&t.emo[F.e]?t.emo[F.e][0].toLowerCase():null,rgb:F.e!=null&&t.emo[F.e]?"rgb("+t.emo[F.e][1].join(",")+")":null}),F.e!=null&&(S.E[F.e]=(S.E[F.e]||0)+1))})}return S}let sr=document.createElement("div");sr.className="wnp",d.appendChild(sr);let xh=o=>String(o??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");function pm(o){sr.innerHTML='<div class="wnph">THE NOTES HERE</div>'+o.ks.map(c=>{let m=t.notes.find(M=>String(M.k)===String(c));return m?'<div class="wnr"><b>'+xh((t.np||"N")+m.k)+"</b>"+(m.e!=null?' <span class="wne" style="background:rgb('+t.emo[m.e][1].join(",")+')"></span>'+t.emo[m.e][0].toLowerCase():"")+" \xB7 "+xh(String(m.t||"").replace(/\s+/g," "))+"</div>":""}).join("")}function yd(o,c,m,M){let S=jt.querySelector(".wk"),T=o.names,P=F=>typeof F=="string"?F:F.k;if(T.forEach((F,B)=>{if(B){let N=document.createElement("i");N.textContent="\u203A",S.appendChild(N)}let L=document.createElement("span");L.textContent=P(F),L.className=m?"dn":B===c?"at":B===c-1?"fr":B<c?"dn":"",L.title=B?"Go to stop "+B:"The start",L.onclick=N=>{N.stopPropagation(),Ts(B)},S.appendChild(L)}),t.onAhead){let F=document.createElement("i");F.textContent="\u203A",S.appendChild(F);let B=document.createElement("span");B.textContent="LOOKING AHEAD",B.className=m?M&&M.names&&M.names.length>1?"dn":"at":"",B.title="What the landscape may be disposed to do, if this pathway is followed to the end",B.onclick=L=>{L.stopPropagation(),Tr(0)},S.appendChild(B),m&&M&&M.names&&M.names.length>1&&M.names.forEach((L,N)=>{let Y=document.createElement("i");Y.textContent="\u203A",S.appendChild(Y);let W=document.createElement("span");W.textContent=L,W.className=N===M.step?"at":N<M.step?"dn":"",W.onclick=V=>{V.stopPropagation(),Tr(N)},S.appendChild(W)})}}function Ts(o){let c=Qe;if(!c)return;let m=c.st.length;o=Math.max(0,Math.min(m-1,o)),c.i=o,c.ah=null,_d(o+1),mh();let M=c.w.ri,S=c.idx[Math.max(0,o-1)],T=c.idx[o];if(o&&S>0){let W=Go(c.w.rp.slice(0,S+1),M,.9);W&&Ai.add(new oe(W.g,mn(new Ve({color:c.k==="B"?"#666666":Le[c.k]||"#111",roughness:.8}),7)))}let P=o?Go(c.w.rp.slice(S,Math.max(S+2,T+1)),M,2.1):null;if(P){Ai.add(new oe(P.g,Ta)),Ai.add(new oe(P.g.clone(),ph));let W=Go(c.w.rp.slice(S,Math.max(S+2,T+1)),M,3.6);W&&Ai.add(new oe(W.g,Aa));let V=P.c.getLength(),$=Math.max(0,1-13/V);Ai.add(new oe(On(P.c,11,1.9,16,$,1,!0),Ta)),Ai.add(new oe(On(P.c,14.5,1.8,16,Math.max(0,$-1.5/V),1,!0),Aa))}Ai.children.forEach(W=>{W.renderOrder=W.material===Ta?22:W.material===Aa?21:W.material===ph?19:20});let F=c.names,B=F[o],L=F[Math.max(0,o-1)];wa({at:c.st[o],title:(o?[L,B]:[B]).map(W=>typeof W=="string"?"":W.k).join(" ")}),c.ncl&&gd(B&&B.cl?B.cl.i:-1);let N=gh(c,o),Y=null;if(t.onStop)try{Y=t.onStop(N)}catch{Y=null}else if(t.onWalk)try{t.onWalk(o,m-1)}catch{}vd(c,o,N,Y),jt.scrollTop=0,As.disabled=o<=0,Rs.textContent=o>=m-1?t.onAhead?"Look ahead \u203A":"Done":"Next \u203A",Sd(o),yh(),Oe=!0}function vd(o,c,m,M){let S=o.st.length,T=o.names[c];if(Ed(!1),yd(o,c,!1),jt.querySelector(".ta").textContent="PATHWAY "+o.k+(c?" \xB7 STOP "+c+" OF "+(S-1)+" \xB7 "+(m.goal?"THE GOAL":String(m.name).toUpperCase()):" \xB7 START \xB7 THE LANDSCAPE AS IT IS NOW"),M)jt.querySelector(".tx").innerHTML=M.story||"",jt.querySelector(".wbk").innerHTML=(M.blocks||[]).map(P=>'<div class="wb1"><span class="wbl">'+xh(P.lab)+"</span> "+P.html+"</div>").join("");else{let P=typeof T=="string"?null:T.n;jt.querySelector(".tx").textContent=T==="GOAL"?t.goalText||"The goal.":P?String(P.t||"").slice(0,220):""}sr.classList.remove("on"),Cs.classList.toggle("off",!m.ks.length||!!(M&&M.said)),Cs.textContent="The notes here",pm(m)}function Tr(o){let c=Qe;if(!c||!t.onAhead)return;let m=null;try{m=t.onAhead(o)}catch{m=null}if(!m){es();return}c.ah=m,mh(),wa(null),c.ncl&&gd(-1);let M=Go(c.w.rp,c.w.ri,1.2);if(M){let S=new oe(M.g,mn(new Ve({color:c.k==="B"?"#666666":Le[c.k]||"#111",roughness:.8}),7));S.renderOrder=20,Ai.add(S)}Md(c,m),jt.scrollTop=0,As.disabled=!1,Rs.textContent=m.max&&m.step<m.max?"Next \u203A":"Done",Sd(c.st.length+(m.step||0)),yh(),Oe=!0}function Md(o,c){Ed(!0),yd(o,-1,!0,c),jt.querySelector(".ta").textContent="PATHWAY "+o.k+" \xB7 LOOKING AHEAD, IF THIS PATHWAY IS FOLLOWED TO THE END"+(c.label?" \xB7 "+c.label:c.max?" \xB7 STEP "+c.step+" OF "+c.max:""),jt.querySelector(".tx").innerHTML=c.story||"",jt.querySelector(".wbk").innerHTML=c.side||"",sr.classList.remove("on"),Cs.classList.add("off")}function mm(o){if(!t.card)return;jt.style.removeProperty("height"),jt.style.removeProperty("overflow-y");let c=0,m=()=>{c=Math.max(c,jt.offsetHeight)};for(let S=0;S<o.st.length;S++){let T=gh(o,S),P=null;if(t.onStop)try{P=t.onStop(T)}catch{P=null}vd(o,S,T,P),m()}for(let S=0;S<(o.na||0);S++){let T=null;try{T=t.onAhead(S,"text")}catch{T=null}T&&(Md(o,T),m())}let M=Math.max(160,Math.round(window.innerHeight*.45));c=Math.min(M,c||M),o.capH=c,jt.style.setProperty("height",c+"px","important"),jt.style.setProperty("overflow-y","auto","important")}function gm(){jt.style.removeProperty("height"),jt.style.removeProperty("overflow-y")}let _h=new G;function yh(){let o=Qe;if(!o)return;if(d.classList.contains("capdock")){jt.style.top="",(d.classList.contains("fs")||d.classList.contains("cfs"))&&Math.abs(jt.offsetHeight+16-(d._capH||0))>2&&vn();return}let c=O.domElement.clientWidth,m=O.domElement.clientHeight,M=parseFloat(O.domElement.style.marginLeft)||0,S=o.idx[Math.max(0,o.i-1)],T=o.idx[o.i],P=[];for(let H=S;H<=T;H+=Math.max(1,Math.floor((T-S)/12)))P.push(o.w.rp[H]);P.push(o.w.rp[T]);let F=P.map(H=>(_h.set(Pt(H[0]),Bt(H[0],H[1])+2,qt(H[1])).project(K),[M+(_h.x*.5+.5)*c,(-_h.y*.5+.5)*m])),B=jt.offsetWidth,L=jt.offsetHeight,N=d.clientWidth,Y=d.clientHeight,W=18,V=[[M+12,44],[M+12,Y-L-12],[N-B-12,Y-L-12],[N-B-12,44]],$=V[0],Q=1e9;V.forEach(([H,ht])=>{let St=F.filter(([Xt,j])=>Xt>H-W&&Xt<H+B+W&&j>ht-W&&j<ht+L+W).length;St<Q&&(Q=St,$=[H,ht])}),jt.style.left=Math.max(M+4,$[0])+"px",jt.style.right="auto",jt.style.top=Math.max(4,$[1])+"px"}let Ar=null;function xm(){!t.card||Ar||(Ar={fs:!d.classList.contains("fs"),leg:!Ln.classList.contains("shut"),z:_t.enableZoom,p:_t.enablePan},Ar.fs&&(lh(),d.classList.add("fs"),document.documentElement.style.overflow="hidden"),d.classList.add("console"),Ln.classList.add("shut"),Ti.textContent="Legend",_t.enableZoom=!1,_t.enablePan=!1,Kn=!1,vn())}function _m(){if(!Ar)return;let o=Ar;Ar=null,d.classList.remove("console"),_t.enableZoom=o.z,_t.enablePan=o.p,sr.classList.remove("on"),o.leg&&(Ln.classList.remove("shut"),Ti.textContent="Hide legend"),o.fs&&(d.classList.remove("fs"),document.documentElement.style.overflow="",$n.textContent="Full screen"),Kn=!1,vn()}function bd(o){hn&&ir(),o=o||Sa||"A";let c=md(o);if(!c)return;if(t.onWalkStart)try{t.onWalkStart(o,c.names.map((S,T)=>T?gh(c,T):null))}catch{}let m=md(o)||c;Qe=m,d.classList.add("walking"),Lt=null,ke(),xm(),Object.keys(In).forEach(S=>{let T=In[S];T.mat.opacity=S===m.k?.22:.06,T.edge&&(T.edge.material.opacity=S===m.k?.15:.05),T.shell&&(T.shell.opacity=.05),(T.nums||[]).forEach(P=>{P.hid=!0}),T.badges.forEach(P=>{P.el.style.opacity=.2})}),m.ncl&&dm(m);let M=0;if(t.onAhead)try{let S=t.onAhead(0,!0);M=S?S.names&&S.names.length?S.names.length:1:0}catch{M=0}m.na=M,sn.min=0,sn.max=String(m.st.length-1+M),mm(m),vn(),Ts(0)}_t.addEventListener("end",()=>{Qe&&yh()});function es(){if(Qe){for(Vo(!1),Qe=null,_d(0),mh();ws.children.length;)ws.children.pop().geometry.dispose();if(wr.forEach(o=>{o.hid=!0,o.el.style.display="none"}),wr=[],wa(null),d.classList.remove("walking"),jt.style.display="none",gm(),jt.innerHTML="",jt.style.top="",jt.style.right="",ah(),bh(),t.onWalk)try{t.onWalk(null)}catch{}_m(),Oe=!0}}let Ra=document.createElement("div");Ra.className="walkbar";let Ca=document.createElement("button"),As=document.createElement("button"),Rs=document.createElement("button"),Rr=document.createElement("button"),Cs=document.createElement("button");Ca.className="bt wpl",As.className="bt",Rr.className="bt wend",Rs.className="bt wnx",Cs.className="bt wnts",As.textContent="\u2039 Back",Rs.textContent="Next \u203A",Rr.textContent="\u2715",Rr.title="End the walk (Esc)",Rr.setAttribute("aria-label","End the walk"),Cs.textContent="The notes here",[As,Rs,Rr,Cs].forEach(o=>{o.type="button",Ra.appendChild(o)}),Ca.type="button";let sn=document.createElement("input");sn.type="range",sn.className="wsld",sn.step="1",sn.min="0",sn.max="2",sn.value="0",sn.setAttribute("aria-label","Move along the pathway"),Ra.insertBefore(sn,As);let vh=0,Mh=!1;function Sd(o){Mh=!0,sn.value=String(o);let c=(o-+sn.min)/Math.max(1,+sn.max-+sn.min);sn.style.setProperty("--p",(100*c).toFixed(1)+"%"),Mh=!1}function ym(){vh=0;let o=Qe;if(!o)return;let c=+sn.value,m=o.st.length;if(c<=m-1)(o.ah||o.i!==c)&&Ts(c);else{let M=c-m;(!o.ah||o.ah.step!==M)&&Tr(M)}}sn.addEventListener("input",o=>{o.stopPropagation(),!Mh&&(sn.style.setProperty("--p",(100*(+sn.value-+sn.min)/Math.max(1,+sn.max-+sn.min)).toFixed(1)+"%"),vh||(vh=requestAnimationFrame(ym)))}),["pointerdown","click","keydown"].forEach(o=>sn.addEventListener(o,c=>c.stopPropagation()));function Ed(o){(Ra.parentNode!==jt||!jt.querySelector(":scope > .wrow"))&&(jt.innerHTML='<div class="wk"></div><div class="ta"></div><div class="wrow"><div class="tx"></div><div class="wbk"></div></div>',jt.appendChild(Ra)),jt.querySelector(".wk").innerHTML="",jt.querySelector(".ta").textContent="",jt.querySelector(".tx").innerHTML="",jt.querySelector(".wbk").innerHTML="",jt.querySelectorAll(".tx, .wbk").forEach(c=>c.classList.toggle("wah",o))}let Ps=!1,Pa=null,rr=document.createElement("div");rr.className="wplb",rr.innerHTML="<i></i>";function wd(o){let c=rr.firstChild;if(c.style.transition="none",c.style.width="0%",!o){rr.style.display="none";return}rr.parentNode!==jt&&jt.appendChild(rr),rr.style.display="block",c.offsetWidth,c.style.transition="width "+o+"ms linear",c.style.width="100%"}function Vo(o){Ps=!!o,clearTimeout(Pa),Pa=null,wd(0),Ca.textContent=Ps?"\u275A\u275A Pause":"\u25B6 Play",Ca.title=Ps?"Pause the walk":"Play the walk on its own",d.classList.toggle("wplaying",Ps)}function vm(){if(clearTimeout(Pa),Pa=null,!Ps||!Qe)return;let o=Qe;if(o.ah&&!(o.ah.max&&o.ah.step<o.ah.max)){Vo(!1);return}let c=jt.querySelector(".tx"),m=c?c.textContent.length:300,M=Math.min(14e3,5e3+m*12);wd(M),Pa=setTimeout(()=>{Ps&&Qe===o&&Rs.onclick({stopPropagation(){}})},M)}Ca.onclick=o=>{o.stopPropagation(),Qe&&(Vo(!Ps),Ps&&vm())},Vo(!1),As.onclick=o=>{o.stopPropagation();let c=Qe;c&&(c.ah?c.ah.max&&c.ah.step>c.ah.min?Tr(c.ah.step-1):Ts(c.st.length-1):Ts(c.i-1))},Rs.onclick=o=>{o.stopPropagation();let c=Qe;c&&(c.ah?c.ah.max&&c.ah.step<c.ah.max?Tr(c.ah.step+1):es():c.i>=c.st.length-1?t.onAhead?Tr(0):es():Ts(c.i+1))},Rr.onclick=o=>{o.stopPropagation(),es()},Cs.onclick=o=>{o.stopPropagation();let c=sr.classList.toggle("on");Cs.textContent=c?"Hide the notes":"The notes here"};let Ia=document.createElement("div");Ia.className="wad",Ia.innerHTML='<span class="wadt">See the dynamics of change in action</span>',d.appendChild(Ia);let ar=document.createElement("button");ar.type="button",ar.className="bt wgo",ar.style.position="static",ar.textContent="Walk through it and look ahead",Ia.appendChild(ar);function bh(){let o=Sa||"A",c=In[o]&&In[o].stops&&In[o].stops.length>=3;Ia.style.display=t.card&&c?"":"none",ar.title="Pathway "+o+", stop by stop, then what the landscape may be disposed to do if it is followed to the end"}ar.onclick=o=>{o.stopPropagation(),Qe?es():bd()},document.addEventListener("keydown",o=>{!Qe||!i.isConnected||o.target!==sn&&(o.key==="ArrowRight"?(o.preventDefault(),Rs.onclick(o)):o.key==="ArrowLeft"?(o.preventDefault(),As.onclick(o)):o.key==="Escape"&&es())}),bh(),Nn.onclick=o=>{o.stopPropagation(),fh()},br.onclick=o=>{o.stopPropagation(),ir()},d.addEventListener("pointerdown",o=>{hn&&!(o.target.closest&&o.target.closest(".bt,.grfs"))&&dd()}),Bo.onclick=()=>{hn&&ir(),Kn=!1,nr()},$n.onclick=()=>{let o=!d.classList.contains("fs");o&&lh(),Kn=!1,d.classList.toggle("fs",o),t.onFs&&t.onFs(o,d),$n.textContent=o?"Close full screen":"Full screen",document.documentElement.style.overflow=o?"hidden":"",vn()};let Td=o=>{if(o.key!=="Escape")return;hn?ir():d.classList.contains("fs")&&$n.onclick();let c=d.classList.contains("fs");$n.textContent==="Close full screen"!==c&&($n.textContent=c?"Close full screen":"Full screen",c||(document.documentElement.style.overflow=""),Kn=!1,vn())};document.addEventListener("keydown",Td);let Oe=!0,Cr=!0,Ad=0,Sh=!1;var La=!1,Rd=0,Ri=null;function Wo(){Ri&&(Ri.el.remove(),Ri=null)}function vn(){let o=d.classList.contains("fs"),c=o?window.innerWidth:d.clientWidth;if(!c)return;let m=t.card&&i.closest(".gtfs-on"),M=(o||m)&&d.classList.contains("capdock"),S=o?window.innerHeight:Math.round(m?Math.max(M?520:420,window.innerHeight*(M?1:.78)-(M?72:0)):Math.max(c<480&&!t.card?240:300,Math.min(t.card?520:620,c*(t.card?.62:.56))));d.classList.toggle("cfs",!!m),m&&lh(),A.style.display=_.style.display=m?"none":"";let T=(o||m)&&!Ln.classList.contains("shut")?Math.min(340,Math.round(c*.86)):0,P=Math.max(200,c-T);typeof jt<"u"&&(jt.style.right=M?"12px":jt.style.right);let F=M&&typeof jt<"u"?jt.offsetHeight+16:0,B=Math.max(240,S-F-(F&&O.domElement.offsetTop||0));d._capH=F,d.style.height=o?"":S+"px",O.setSize(P,B),O.domElement.style.marginLeft=T+"px",y.style.left=T+"px",E.style.left=T+6+"px",typeof jt<"u"&&(jt.style.left=T+12+"px"),typeof Hi<"u"&&(Hi.style.left=T+P/2+"px",Hi.style.bottom=F?F+14+"px":"");let L=d.querySelector(".fslay");L&&(L.style.left=T+12+"px",L.style.maxWidth=Math.max(220,P*.62)+"px"),K.aspect=P/B,K.fov=30,K.updateProjectionMatrix(),Ad=c,typeof nr=="function"&&!Kn&&nr(),Oe=!0}let Xo=window.ResizeObserver?new ResizeObserver(vn):null;Xo&&Xo.observe(d),window.addEventListener("resize",vn);let Kn=!1;_t.addEventListener("start",()=>{Kn=!0,Wo()}),_t.addEventListener("change",()=>{Oe=!0,Lt||(ue.style.display="none")});let qo=new G,Gi=new G,Eh=new G;function wh(){let o=O.domElement.clientWidth,c=O.domElement.clientHeight,m=[],M=[],S=new G(0,1,0).applyQuaternion(K.quaternion);fi.forEach(L=>{if(!L.head||L.hid||L.off||(Gi.copy(L.head).project(K),Gi.z>1))return;Eh.copy(L.head).addScaledVector(S,2.8).project(K);let N=1.5*Math.max(3,Math.hypot((Eh.x-Gi.x)*.5*o,(Eh.y-Gi.y)*.5*c));M.push({o:L,x:(Gi.x*.5+.5)*o,y:(-Gi.y*.5+.5)*c,r:N})});let T=[];ae.forEach(L=>{Gi.copy(L).project(K),Gi.z<=1&&T.push([(Gi.x*.5+.5)*o,(-Gi.y*.5+.5)*c])});let P=(L,N,Y,W,V)=>{if(L.el.textContent==="GOAL")return 0;let $=0;for(let Q of T)Q[0]>N-3&&Q[0]<N+W+3&&Q[1]>Y-3&&Q[1]<Y+V+3&&($+=30);return $},F=(L,N,Y,W)=>{let V=0;for(let $ of m)L<$[0]+$[2]&&L+Y>$[0]&&N<$[1]+$[3]&&N+W>$[1]&&(V+=Math.min(L+Y,$[0]+$[2])-Math.max(L,$[0])+1);return V},B=(L,N,Y,W,V)=>{let $=0;if(!L.isN)return 0;for(let Q of M){if(Q.o===L)continue;let H=Math.max(N,Math.min(Q.x,N+W)),ht=Math.max(Y,Math.min(Q.y,Y+V));(H-Q.x)**2+(ht-Q.y)**2<(Q.r+1)**2&&($+=40+Q.r)}return $};fi.map(L=>(qo.copy(L.v).project(K),L.sx=(qo.x*.5+.5)*o,L.sy=(-qo.y*.5+.5)*c,{o:L,x:L.sx+(L.rt&&o<560?-(L.el.offsetWidth||0)-6:L.ax)-(L.cen?(L.el.offsetWidth||0)/2:0),y:L.sy+L.ay,off:qo.z>1})).sort((L,N)=>N.o.pri-L.o.pri||L.o.sy-N.o.sy).forEach(L=>{let N=L.o,Y=/\bside\b/.test(N.el.className);if(N.hid||L.off||!Y&&(L.x<-24||L.x>o+24||L.y<-24||L.y>c+24)){N.el.style.display="none",N.ld&&(N.ld.style.display="none");return}N.el.style.display="";let W=N.el.offsetWidth||30,V=N.el.offsetHeight||16,$=L.x,Q=L.y;if(!/\bside\b/.test(N.el.className)&&(F($,Q,W,V)||B(N,$,Q,W,V)||P(N,$,Q,W,V))){let j=N.sx,mt=N.sy,ft=4,vt=[];[0,1,2,3].forEach(Gt=>{let At=Gt*(V+2);vt.push([L.x,L.y-At-0],[j+ft+At,mt-V/2],[j-ft-W-At,mt-V/2],[j-W/2,mt-ft-V-At],[j-W/2,mt+ft+At],[j+ft+At*.7,mt-ft-V-At*.7],[j-ft-W-At*.7,mt-ft-V-At*.7],[j+ft+At*.7,mt+ft+At*.7],[j-ft-W-At*.7,mt+ft+At*.7])});let bt=null,Ot=1e9;for(let Gt=0;Gt<vt.length;Gt++){let[At,le]=vt[Gt];if(At<2||At+W>o-2||le<2||le+V>c-2)continue;let be=F(At,le,W,V)*20+B(N,At,le,W,V)*20+P(N,At,le,W,V)*20+Gt;if(be<Ot&&(Ot=be,bt=vt[Gt]),be===Gt)break}bt&&($=bt[0],Q=bt[1])}if(N.isN){let j=K.position.distanceTo(N.v),mt=K.position.distanceTo(_t.target),ft=Math.max(0,Math.min(1,(j-mt*.95)/(mt*.4))),vt=(1-.35*ft).toFixed(2);N.el.style.filter=vt==="1.00"?"":"opacity("+vt+")"}$=Math.max(2,Math.min(o-W-2,$)),Y&&(Q=Math.max(2,Math.min(c-V-2-0,Q))),Y&&o<560?m.push([$-8,Q-6,W+16,V+12]):m.push([$,Q,W,V]),N.el.style.transform=`translate(${$.toFixed(1)}px,${Q.toFixed(1)}px)`;let H=Math.max($,Math.min(N.sx,$+W)),ht=Math.max(Q,Math.min(N.sy,Q+V)),St=Math.hypot(H-N.sx,ht-N.sy);if(Math.hypot($-L.x,Q-L.y)>3&&St>7&&!Y){N.ld||(N.ld=document.createElement("div"),N.ld.className="ldr",y.insertBefore(N.ld,y.firstChild));let j=3.5,mt=St-j;N.ld.style.display="block",N.ld.style.width=mt.toFixed(1)+"px";let ft=Math.atan2(ht-N.sy,H-N.sx);N.ld.style.transform=`translate(${(N.sx+Math.cos(ft)*j).toFixed(1)}px,${(N.sy+Math.sin(ft)*j).toFixed(1)}px) rotate(${ft.toFixed(3)}rad)`,N.ld.style.opacity=N.el.style.opacity||""}else N.ld&&(N.ld.style.display="none")})}let Is=null,or=null,Ls=null,Th={};t.notes.forEach(o=>{Th[o.k]=o.e});let Ns=[];function Cd(){if(Cr){if(!i.isConnected){Pd();return}{let o=performance.now();_t.dampingFactor=Math.min(.6,1-Math.pow(.95,Math.min(400,o-(Rd||o))/16.7))||.05,Rd=o}hn?um(performance.now()):_t.update(),or&&Id(performance.now()),Ls&&Em(performance.now()),Ns.fade&&Ns.fade(performance.now()),!!(t.card&&i.closest(".gtfs-on"))!==Sh&&(Oe=!0);{let o=jt.style.display==="block"||d.classList.contains("walking");if(o!==d.classList.contains("capdock")&&(d.classList.toggle("capdock",o),jt.style.top=jt.style.right="",vn(),o&&vn(),Oe=!0),o&&(d.classList.contains("fs")||d.classList.contains("cfs"))&&Math.abs(jt.offsetHeight+16-(d._capH||0))>2&&(vn(),Oe=!0),o){let c=jt.querySelector(".wk .at"),m=jt.querySelector(".wk");c&&m&&m._at!==c&&(m._at=c,m.scrollLeft=Math.max(0,c.offsetLeft-m.clientWidth/2))}}if(Oe&&d.clientWidth){if(de.forEach(o=>o.rim&&o.rim.quaternion.copy(K.quaternion)),(d.clientWidth!==Ad||!!(t.card&&i.closest(".gtfs-on"))!==Sh)&&!d.classList.contains("fs")&&(Sh=!!(t.card&&i.closest(".gtfs-on")),vn()),Ct(),wh(),Oe=La=!1,Ri){let o=performance.now();Ri.t?++Ri.n>4&&o>Ri.t&&Wo():Ri.t=o+700}}else La&&(La=!1,wh());Er&&im(),requestAnimationFrame(Cd)}}function Pd(){if(Cr){Cr=!1,Xo&&Xo.disconnect(),window.removeEventListener("resize",vn),["pointerup","pointercancel"].forEach(o=>window.removeEventListener(o,wn,!0)),document.removeEventListener("keydown",Td),document.removeEventListener("click",He,!0),O.dispose();try{O.forceContextLoss()}catch{}}}vn(),nr(),Cd(),zt();let Ds=null;function Mm(o){if(Ds&&(nt.remove(Ds),Ds.material.alphaMap.dispose(),Ds.material.dispose(),Ds=null),Oe=!0,o==null||o<0||o>=ge)return;let c=document.createElement("canvas");c.width=z.w,c.height=z.h;let m=c.getContext("2d"),M=m.createImageData(z.w,z.h);for(let P=0;P<z.h;P++)for(let F=0;F<z.w;F++){let B=(P*z.w+F)*(ge+3),L=Ae(.2,.5,z.a[B+o])*Ae(.1,.4,z.a[B+ge])+(o===dn?z.a[B+ge+2]:0),N=(P*z.w+F)*4;M.data[N]=M.data[N+1]=M.data[N+2]=Math.round(255*(1-Math.min(1,L))),M.data[N+3]=255}m.putImageData(M,0,0);let S=new ci(c),T=new zn({color:855309,transparent:!0,opacity:.62,alphaMap:S,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});Ds=new oe(Ut,T),Ds.renderOrder=1,nt.add(Ds)}let Yo=(o,c,m)=>{let M=Math.max(0,Math.min(Vt-1.001,c/a*(Vt-1))),S=Math.max(0,Math.min(It-1.001,m/l*(It-1))),T=M|0,P=S|0,F=M-T,B=S-P,L=(N,Y)=>o[Y*Vt+N];return L(T,P)*(1-F)*(1-B)+L(T+1,P)*F*(1-B)+L(T,P+1)*(1-F)*B+L(T+1,P+1)*F*B};function Id(o){let c=or;if(!c)return;let m=c.dur?hd(Math.min(1,(o-c.t0)/c.dur)):1,M=m-c.f;c.f=m;for(let S=0;S<Vt*It;S++)Fe.setY(S,c.old[S]+(me[S]-c.old[S])*m);Fe.needsUpdate=!0,Ut.computeVertexNormals(),c.ops.forEach(S=>S(M)),Oe=!0,m>=1&&(or=null,Ut.computeBoundingSphere(),Ut.computeBoundingBox(),c.walls.forEach(S=>{S.geometry.dispose(),S.geometry=Bi(S.userData.wall)}),c.done())}function bm(o){if(Ns.splice(0).forEach(V=>{nt.remove(V),V.material.alphaMap.dispose(),V.material.dispose()}),!o)return;let c=240,m=Math.max(2,Math.round(c*l/a)),M=new Float32Array(c*m);for(let V=0;V<m;V++)for(let $=0;$<c;$++)M[V*c+$]=o($/(c-1)*a,V/(m-1)*l);let S=new Float32Array(M.length);for(let V=0;V<m;V++)for(let $=0;$<c;$++){let Q=0,H=0;for(let ht=-2;ht<=2;ht++)for(let St=-2;St<=2;St++){let Xt=$+St,j=V+ht;Xt>=0&&j>=0&&Xt<c&&j<m&&(Q+=M[j*c+Xt],H++)}S[V*c+$]=Q/H}let T=!1,P=V=>{let $=document.createElement("canvas");$.width=c,$.height=m;let Q=$.getContext("2d"),H=Q.createImageData(c,m);for(let ht=0;ht<S.length;ht++){let St=Math.round(255*Math.max(0,Math.min(1,V(S[ht]))));H.data[4*ht]=H.data[4*ht+1]=H.data[4*ht+2]=St,H.data[4*ht+3]=255,S[ht]>.5&&(T=!0)}return Q.putImageData(H,0,0),new ci($)},F=P(V=>1-Ae(.3,.55,V)),B=P(V=>1-Math.min(1,Math.abs(V-.45)/.07));if(!T){F.dispose(),B.dispose();return}let L=(V,$,Q)=>new zn({color:V,transparent:!0,opacity:0,alphaMap:$,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-Q,polygonOffsetUnits:-Q*2}),N=new oe(Ut,L(855309,F,3)),Y=new oe(Ut,L(16777215,B,4));N.renderOrder=2,Y.renderOrder=3,nt.add(N),nt.add(Y),Ns.push(N,Y);let W=performance.now();Ns.fade=V=>{let $=(V-W)/1e3,Q=$<.35?$/.35:$<2.2?1:Math.max(0,1-($-2.2)/1.2);N.material.opacity=.5*Q,Y.material.opacity=.95*Q,Oe=!0,Q<=0&&$>1&&(Ns.fade=null,Ns.splice(0).forEach(H=>{nt.remove(H),H.material.alphaMap.dispose(),H.material.dispose()}))}}function Sm(o,c,m){or&&(or.dur=0,Id(performance.now()));let M=me,S=me,T=z.a;me=o.hGrid,o.EF&&o.EF.a.length===z.a.length&&(z.a=o.EF.a);let P=(H,ht)=>Yo(me,H+a/2,ht+l/2)-Yo(S,H+a/2,ht+l/2),F=new Set,B=new Be,L=[],N=[];nt.traverse(H=>{if(!(H.isMesh||H.isLine||H.isPoints)||H.userData.fix||H.geometry===Ut)return;if(H.userData.wall){N.push(H);return}if(H.isInstancedMesh){let j=[];for(let mt=0;mt<H.count;mt++)H.getMatrixAt(mt,B),j.push(P(B.elements[12],B.elements[14]));L.push(mt=>{for(let ft=0;ft<H.count;ft++)H.getMatrixAt(ft,B),B.elements[13]+=j[ft]*mt,H.setMatrixAt(ft,B);H.instanceMatrix.needsUpdate=!0});return}let ht=H.position;if(H.geometry&&H.geometry.attributes.position&&ht.lengthSq()<1e-9&&H.parent&&H.parent.position.lengthSq()<1e-9){if(F.has(H.geometry))return;F.add(H.geometry);let j=H.geometry.attributes.position,mt=new Float32Array(j.count),ft=!1;for(let vt=0;vt<j.count;vt++)mt[vt]=P(j.getX(vt),j.getZ(vt)),Math.abs(mt[vt])>1e-4&&(ft=!0);ft&&L.push(vt=>{for(let bt=0;bt<j.count;bt++)j.setY(bt,j.getY(bt)+mt[bt]*vt);j.needsUpdate=!0,H.geometry.computeBoundingSphere()});return}let Xt=P(ht.x,ht.z);Math.abs(Xt)>1e-4&&L.push(j=>{ht.y+=Xt*j})}),fi.forEach(H=>{if(H.el.classList.contains("side"))return;let ht=P(H.v.x,H.v.z);Math.abs(ht)>1e-4&&L.push(St=>{H.v.y+=ht*St})});let Y=[];(c.notes||[]).forEach(H=>{H.e!=null&&Th[H.k]!==H.e&&Y.push(H),Th[H.k]=H.e}),or={t0:performance.now(),dur:700,f:0,old:M,ops:L,walls:N,done:()=>bm(m||!Y.length?null:(H,ht)=>{let St=ge+3,Xt=(Math.round(ht/l*(z.h-1))*z.w+Math.round(H/a*(z.w-1)))*St,j=0;if(T!==z.a)for(let mt=0;mt<ge;mt++)j=Math.max(j,Math.abs(z.a[Xt+mt]-T[Xt+mt]));return Math.min(1,Math.abs(Yo(me,H,ht)-Yo(S,H,ht))/1.5+j*4)})},Oe=!0;let W={},V=[];(o.tiles||[]).concat(Ls?Ls.list.slice(Ls.i):[]).forEach(H=>{W[H.k]||(W[H.k]=1,V.push(H))});let $=Y.length?Y:c.notes.filter(H=>H.e!=null),Q=H=>{let ht=1e9;return $.forEach(St=>{ht=Math.min(ht,Math.hypot(St.x-H.x,St.y-H.y))}),ht};V.forEach(H=>{H.d=Q(H)}),V.sort((H,ht)=>H.d-ht.d),Ls=V.length?{G:o,list:V,i:0,up:0}:null}function Em(o){let c=Ls;if(!c)return;let m=performance.now(),M=Math.min(400,Math.max(14,c.last?(o-c.last)*.6:14));for(c.last=o;c.i<c.list.length&&performance.now()-m<M;){try{c.G.paintTiles([c.list[c.i]])}catch{}c.i++}let S=c.i>=c.list.length;(S||o-c.up>140)&&(c.up=o,Ke.needsUpdate=!0,en.normalMap&&(en.normalMap.needsUpdate=!0),en.userData.mt&&(en.userData.mt.needsUpdate=!0),Oe=!0),S&&(Ls=null)}function wm(o){return p||!Cr||!o?Promise.resolve(!1):new Promise(c=>{setTimeout(()=>{if(!Cr)return c(!1);let M=null;if(!Is){let S=T=>{if(!T)return null;let P=document.createElement("canvas");return P.width=T.width,P.height=T.height,P.getContext("2d").drawImage(T,0,0),P};Is={tcv:S(Ke.image),ncv:en.normalMap?S(en.normalMap.image):null,mcv:en.userData.mt?S(en.userData.mt.image):null},Ke.image=Is.tcv,Is.ncv&&(en.normalMap.image=Is.ncv),Is.mcv&&(en.userData.mt.image=Is.mcv)}try{M=Po(document.createElement("div"),Object.assign({},o,{dataView:t.dataView,__ground:1,__into:Is,__prev:{hGrid:me,EF:z},__hneu:dt}))}catch{M=null}if(!M||!M.hGrid||M.hGrid.length!==me.length)return c(!1);Sm(M,o,o.__quick),c(!0)},30)})}function Tm(o){Mr.forEach(c=>{let m=!o||c.q===o;c.st.visible=c.hd.visible=m,c.sp&&(c.sp.visible=m),c.lo.off=!m,c.lo.el.style.opacity=m?"":"0",c.lo.el.style.pointerEvents=m?"":"none"}),Oe=!0}let Pr=null,Na=null;function Am(o){o&&o.print&&Na==null?(Na=Ln.classList.contains("shut")?1:0,Ln.classList.add("shut"),Kn=!0,vn()):!o&&Na!=null&&(Na||Ln.classList.remove("shut"),Na=null,vn()),kt.forEach(P=>{P.visible=!(o&&o.print)}),ki.visible=!(o&&o.bg),_a&&(_a.visible=!(o&&o.noref));{let P=o&&o.zoom||1;K.zoom!==P&&(K.zoom=P,K.updateProjectionMatrix())}if(!o){Pr&&(nt.background=Pr,Pr=null),Te=!1,nr(),Kn=!1;return}Kn=!0,Te=!!o.bg,Pr=Pr||nt.background,nt.background=o.bg?new Se(o.bg):Pr;let c=(o.az||0)*Math.PI/180,m=(o.el||41.3)*Math.PI/180,M=new G(Math.sin(c)*Math.cos(m),Math.sin(m),Math.cos(c)*Math.cos(m)),S=Math.tan(K.fov*Math.PI/360),T=(P,F)=>{K.position.copy(P).addScaledVector(M,F),_t.target.copy(P),K.lookAt(P),K.updateMatrixWorld()};if(o.at){let P=o.at[0],F=o.at[1];T(new G(Pt(P),Bt(P,F),qt(F)),Math.max(_t.minDistance,(o.span||190)/2/(S*K.aspect)))}else{let P=new G(0,(xe+Ss)/2,0),F=440,B=o.bg?[]:Ho.slice();if(o.bg&&o.band){[-a/2,a/2].forEach(L=>[-l/2,l/2].forEach(N=>B.push(new G(L,xe,N))));for(let L=0;L<=12;L++)[[L/12*a,0],[L/12*a,l],[0,L/12*l],[a,L/12*l]].forEach(N=>B.push(new G(Pt(N[0]),Bt(N[0],N[1])+11,qt(N[1]))));[t.START,t.GOAL].forEach(L=>B.push(new G(Pt(L.x),Bt(L.x,L.y)+40,qt(L.y))))}if(o.bg)for(let L=0;L<=12;L++)[[L/12*a,0],[L/12*a,l/2],[L/12*a,l],[0,L/12*l],[a,L/12*l]].forEach(N=>B.push(new G(Pt(N[0]),Bt(N[0],N[1])+(N[1]?0:10),qt(N[1]))));for(let L=1;L<16;L++)for(let N=1;N<12;N++){let Y=L/16*a,W=N/12*l;B.push(new G(Pt(Y),Bt(Y,W),qt(W)))}for(let L=0;L<8;L++){T(P,F);let N=9,Y=-9,W=9,V=-9;B.forEach(H=>{let ht=H.clone().project(K);N=Math.min(N,ht.x),Y=Math.max(Y,ht.x),W=Math.min(W,ht.y),V=Math.max(V,ht.y)});let $=new G(0,1,0).applyQuaternion(K.quaternion),Q=new G(1,0,0).applyQuaternion(K.quaternion);P.add($.multiplyScalar((W+V)/2*S*F)).add(Q.multiplyScalar((N+Y)/2*S*F*K.aspect)),F*=Math.max(Y-N,(V-W)/(o.band||1))/2/.96}T(P,F)}_t.update(),Oe=!0}function Rm(){let o=t.notes.map(T=>[T.x,T.y,1]).concat([[t.GOAL.x,t.GOAL.y,Math.max(4,t.notes.length/5)]]),c=null,m=46*Math.PI/180,M=Math.tan(m),S=Math.max(1,Ss-Ne);for(let T=0;T<360;T+=15){if(Math.abs(Math.sin(T*Math.PI/180))>.51)continue;let P=T*Math.PI/180,F=Math.sin(P),B=Math.cos(P),L=0,N=0,Y=0,W=0;o.forEach($=>{N+=$[2];let Q=Bt($[0],$[1])+5;for(let H=4;H<420;H+=4){let ht=$[0]+F*H,St=$[1]+B*H;if(ht<0||St<0||ht>a||St>l)break;if(Bt(ht,St)>Q+H*M)return}L+=$[2]});for(let $=-1;$<=1;$+=.05){let Q=a/2+B*$*a/2,H=l/2-F*$*l/2;for(;Q>=0&&H>=0&&Q<=a&&H<=l;Q+=F*3,H+=B*3);Y+=Bt(Math.max(0,Math.min(a,Q)),Math.max(0,Math.min(l,H)))-Ne,W++}let V=L/N-.75*Y/W/S-.4*Math.abs(F)-4e-4*Math.min(T,360-T);(!c||V>c.sc)&&(c={sc:V,az:T,seen:L/N})}return c}function Cm(){if(p)return[];let o=4,c=K.position.x+a/2,m=K.position.z+l/2,M=K.position.y,S=(j,mt)=>{let ft=Math.max(0,Math.min(z.w-1,Math.round(j/a*(z.w-1)))),vt=Math.max(0,Math.min(z.h-1,Math.round(mt/l*(z.h-1)))),bt=(vt*z.w+ft)*(ge+3);return{p:Ot=>z.a[bt+Ot],st:z.a[bt+ge],gap:z.a[bt+ge+1],rb:z.a[bt+ge+2]}},T=(j,mt)=>Math.hypot(Bt(j+2,mt)-Bt(j-2,mt),Bt(j,mt+2)-Bt(j,mt-2))/4,P=(j,mt)=>{let ft=0,vt=0;for(let bt=-1;bt<=1;bt++)for(let Ot=-1;Ot<=1;Ot++)ft+=Bt(j+bt*5,mt+Ot*5),vt++;return ft/vt},F=(j,mt)=>{let ft=Bt(j,mt)+1.2,vt=c-j,bt=m-mt,Ot=Math.hypot(vt,bt),Gt=vt/Ot,At=bt/Ot,le=(M-ft)/Ot;if((Bt(j+Gt*3,mt+At*3)-Bt(j,mt))/3>le*.8)return 0;for(let be=3;be<Ot;be+=3){let ce=j+Gt*be,fe=mt+At*be;if(ce<0||fe<0||ce>a||fe>l)return 1;if(Bt(ce,fe)>ft+be*le)return 0}return 1},B=(j,mt,ft,vt)=>{let bt=0,Ot=0;for(let Gt=-2;Gt<=2;Gt++)for(let At=-2;At<=2;At++){let le=j+Gt*ft/2,be=mt+At*ft/2;if(le<0||be<0||le>a||be>l){Ot++;continue}bt+=vt(le,be),Ot++}return bt/Ot},L=Math.max(1,Ss-Ne),N=[],Y=[[t.GOAL.x,t.GOAL.y,34],[t.START.x,t.START.y,20]],W=(j,mt)=>{let ft=Math.hypot(c-j,m-mt),vt=(c-j)/ft,bt=(m-mt)/ft;return!ya.some(Ot=>{let Gt=Ot[0]-j,At=Ot[1]-mt,le=Gt*vt+At*bt;return le>-4&&le<15&&Math.abs(Gt*bt-At*vt)<4.5})},V=(j,mt,ft,vt)=>{let bt=N.length;j!=="hinter"&&$(j,(Ot,Gt)=>{let At=mt(Ot,Gt);return At>ft&&W(Ot,Gt)?At:0},ft,vt),N.length===bt&&$(j,mt,ft,vt)},$=(j,mt,ft,vt)=>{let bt=null;for(let Ot=14;Ot<=l-12;Ot+=o)for(let Gt=14;Gt<=a-14;Gt+=o){if(Y.some(be=>Math.hypot(be[0]-Gt,be[1]-Ot)<be[2]))continue;let At=mt(Gt,Ot);if(!(At>ft))continue;let le=At*(.3+.7*Ae(8,40,Math.min(Gt,Ot,a-Gt,l-Ot)));bt&&le<=bt.v||F(Gt,Ot)&&B(Gt,Ot,vt||8,F)>(vt?.75:.6)&&(bt={v:le,x:Gt,y:Ot})}bt&&(N.push({k:j,at:[bt.x,bt.y],v:bt.v}),Y.push([bt.x,bt.y,24]))},Q=j=>on.indexOf(j),H=(j,mt,ft)=>{let vt=S(j,mt);return vt.p(ft)>.6&&vt.st>.35?1:0},ht=(j,mt,ft,vt)=>{let bt=Q(j);return bt<0?()=>0:(Ot,Gt)=>H(Ot,Gt,bt)&&B(Ot,Gt,vt||9,(At,le)=>H(At,le,bt))>=(ft||.55)?(mt?(Ss-P(Ot,Gt))/L:(P(Ot,Gt)-Ne)/L)+.2:0},St=(j,mt,ft)=>{for(let vt of[1,0])for(let[bt,Ot]of[[.9,16],[.95,9],[.75,9],[.55,9]]){let Gt=mt(bt,Ot);if(V(j,(At,le)=>!vt||At>34&&le>30&&At<a-34&&le<l-36?Gt(At,le):0,.2,ft),N.some(At=>At.k===j))return}},Xt=(j,mt)=>{let ft=P(j,mt),vt=0;for(let bt=0;bt<8;bt++){let Ot=j+Math.cos(bt*Math.PI/4)*20,Gt=mt+Math.sin(bt*Math.PI/4)*20;Ot>0&&Gt>0&&Ot<a&&Gt<l&&Bt(Ot,Gt)>ft+2&&vt++}return vt/8};V("rock",(j,mt)=>B(j,mt,6,(ft,vt)=>S(ft,vt).gap>.5?1:0),.3),dn>=0&&V("ridge",(j,mt)=>{let ft=B(j,mt,6,(vt,bt)=>S(vt,bt).rb>.6?1:0);return ft>=.6?ft+(P(j,mt)-Ne)/L*.2:0},.5),dn>=0&&!N.some(j=>j.k==="ridge")&&V("ridge",ht(1,0),.2),St("hole",(j,mt)=>ht(4,1,j,mt),12),St("raised",(j,mt)=>ht(0,0,j,mt)),St("hollow",(j,mt)=>{let ft=ht(2,1,j,mt),vt=ht(3,1,j,mt);return(bt,Ot)=>{let Gt=Math.max(ft(bt,Ot),vt(bt,Ot));return Gt?Gt*(.4+.6*Xt(bt,Ot)):0}},16),V("canyon",(j,mt)=>{let ft=P(j,mt),vt=0;for(let bt=0;bt<8;bt++){let Ot=bt*Math.PI/8,Gt=Math.cos(Ot),At=Math.sin(Ot),le=Xe=>{let Dn=-1e9;for(let Un=8;Un<=24;Un+=4){let Re=j+Gt*Un*Xe,rn=mt+At*Un*Xe;if(Re<0||rn<0||Re>a||rn>l)break;Dn=Math.max(Dn,Bt(Re,rn))}return Dn-ft},be=Math.min(le(1),le(-1));if(be<5)continue;let ce=0,fe=0;for(let Xe of[-28,-21,-14,-7,7,14,21,28]){let Dn=j-At*Xe,Un=mt+Gt*Xe,Re=Dn<0||Un<0||Dn>a||Un>l?12:Bt(Dn,Un)-ft;ce=Math.max(ce,Re),fe=Math.max(fe,-Re)}vt=Math.max(vt,be-ce*1.2-Math.max(0,fe-16)*.8)}return vt},7);{let j=vt=>(bt,Ot)=>B(bt,Ot,8,(Gt,At)=>{let le=S(Gt,At),be=T(Gt,At);return le.st<vt&&le.gap<.1&&le.rb<.1&&be>(vt>.22?.45:.55)?1:0}),mt=Y[0][2],ft=(vt,bt)=>{let Ot=(Gt,At)=>W(Gt,At)?vt(Gt,At):0;N.some(Gt=>Gt.k==="scree")||$("scree",Ot,bt)};ft(j(.22),.5),Y[0][2]=25,ft(j(.22),.35),ft(j(.34),.5),ft(j(.34),.3),Y[0][2]=mt,N.some(vt=>vt.k==="scree")||$("scree",j(.22),.5)}return V("hinter",(j,mt)=>{let ft=B(j,mt,14,(vt,bt)=>S(vt,bt).st<.04&&lt(vt,bt)>k&&T(vt,bt)<.5?1:0);return ft>=.7?ft+Math.min(1,lt(j,mt)/80)*.5:0},.6),N.forEach(j=>{let mt=/hole|hollow|canyon/.test(j.k),ft=(vt,bt,Ot)=>Math.max(bt,Math.min(Ot,vt));j.el=j.k==="canyon"?58:mt?46:36,j.aim=[ft(j.at[0],48,a-48),ft(j.at[1],mt?40:44,l-(mt?44:50))]}),N}function Pm(o){return K.updateMatrixWorld(),o.map(c=>{let m=new G(Pt(c[0]),Bt(c[0],c[1])+(c[2]||0),qt(c[1])).project(K);return[(m.x+1)/2,(1-m.y)/2]})}return{emo:Mm,cluster:Ue,loops:Zp,hoses:Jp,_pose:Am,_best:Rm,_marks:Cm,_see:Pm,_spots(){return{n:t.notes.map(o=>[o.x,o.y,o.e]),start:[t.START.x,t.START.y],goal:[t.GOAL.x,t.GOAL.y]}},hoseCount(){return sh},focusQ:Tm,tour:fh,touring(){return!!hn},paused(){return!!hn&&hn.paused!=null},hl(o){Lt||(de.forEach((c,m)=>c.el.classList.toggle("on",m===o)),rt.length&&Ht(o))},setWay(o){o!==Sa&&(Sa=o,Qe&&es(),ah(),bh())},walk(o){bd(o)},walking(){return Qe?{k:Qe.k,i:Qe.i,n:Qe.st.length-1,names:Qe.names.map(o=>typeof o=="string"?o:o.k)}:null},walkStep(o){Ts(o)},walkEnd(){es()},hoverWay(o){ji(o)},_els(){return[d,_,A]},_busy(){return!!(Qe||hn||Er||ee||or||Ls||Ns.length)},_view(){let o=A.querySelector("details"),c=ue.getBoundingClientRect(),m=d.getBoundingClientRect();return{p:K.position.toArray(),t:_t.target.toArray(),moved:Kn,leg:o?o.open:null,shut:Ln.classList.contains("shut"),tip:Lt?{i:fi.indexOf(Lt),info:Lt.info,x:c.left-m.left-12,y:c.bottom-m.top+10}:null,w:O.domElement.clientWidth,h:O.domElement.clientHeight}},_setView(o){let c=A.querySelector("details");if(c&&o.leg!=null&&(c.open=o.leg),o.shut!==Ln.classList.contains("shut")&&d.classList.contains("fs")&&Ti.onclick({stopPropagation(){}}),o.moved&&(K.position.fromArray(o.p),_t.target.fromArray(o.t),K.lookAt(_t.target),_t.update(),Kn=!0),o.tip){let m=d.getBoundingClientRect();Lt=o.tip.i>=0?fi[o.tip.i]:{info:o.tip.info},Lt&&we(Lt,{clientX:m.left+o.tip.x,clientY:m.top+o.tip.y})}Oe=!0},_cover(o){Wo();let c=O.domElement,m=document.createElement("img");m.alt="",m.src=o,m.className="gcov",m.style.cssText="position:absolute;top:0;left:"+(c.style.marginLeft||0)+";width:"+c.clientWidth+"px;height:"+c.clientHeight+"px;pointer-events:none",d.insertBefore(m,y),Ri={el:m,t:0,n:0}},_covered(){return Ri?Ri.el.src:""},_shot(){let o=O.domElement,c=document.createElement("canvas");return c.width=o.width,c.height=o.height,c.getContext("2d").drawImage(o,0,0),c.style.cssText="position:absolute;top:0;left:"+(o.style.marginLeft||0)+";width:"+o.clientWidth+"px;height:"+o.clientHeight+"px;pointer-events:none;transition:opacity .5s",c},_fade(o){d.insertBefore(o,y),requestAnimationFrame(()=>requestAnimationFrame(()=>{o.style.opacity="0"})),setTimeout(()=>o.remove(),700)},_isFs(){return d.classList.contains("fs")},_fsClose(){d.classList.contains("fs")&&$n.onclick()},_fsOpen(){d.classList.contains("fs")||$n.click()},repaint:wm,snap(){return Ct(),O.domElement.toDataURL("image/jpeg",.85)},height(){return d.offsetHeight},dispose:Pd}}var ed=new Map;function qp(i){if(!i||i.elev!==void 0)return Promise.resolve();let t=[i.X0,i.Y0,i.k].map(e=>(+e).toFixed(7)).join("|");return ed.has(t)||ed.set(t,Jv(i)),nd.has(t)||nd.set(t,Zv(i)),Promise.all([ed.get(t).then(e=>{i.elev=e},()=>{i.elev=null}),nd.get(t).then(e=>{i.ref=e},()=>{i.ref=null})])}var nd=new Map;function Zv(i){let s=Math.round(1082.3529411764705),r=340/i.k,a=Math.max(1,Math.min(18,Math.round(Math.log2(1600*1.3/r)))),l,h,u,f,p=()=>{let _=2**a;l=Math.floor(i.X0*_/256),h=Math.floor((i.X0+r)*_/256),u=Math.floor(i.Y0*_/256),f=Math.floor((i.Y0+230/i.k)*_/256)};for(p();(h-l+1)*(f-u+1)>64&&a>1;)a--,p();let g=2**a,d=1600/(r*g),y=s/(230/i.k*g),E="https://server.arcgisonline.com/ArcGIS/rest/services/Reference/",x=_=>new Promise(A=>{let U=document.createElement("canvas");U.width=1600,U.height=s;let C=U.getContext("2d"),k=(h-l+1)*(f-u+1),D=0,v=!1,R=()=>{!v&&--k<=0&&(v=!0,A(D?U:null))};setTimeout(()=>{v||(v=!0,A(D?U:null))},12e3);for(let tt=l;tt<=h;tt++)for(let X=u;X<=f;X++){let J=new Image;J.crossOrigin="anonymous",J.onload=()=>{try{C.drawImage(J,(tt*256-i.X0*g)*d,(X*256-i.Y0*g)*y,256*d+1,256*y+1),D++}catch{}R()},J.onerror=R,J.src=E+_+"/MapServer/tile/"+a+"/"+X+"/"+tt}});return Promise.all([x("World_Transportation"),x("World_Boundaries_and_Places")]).then(([_,A])=>{if(!_&&!A)return null;let U=document.createElement("canvas");U.width=1600,U.height=s;let C=U.getContext("2d");return[_,A].forEach(k=>{k&&C.drawImage(k,0,0)}),U})}function Jv(i){let n=340/i.k,s=Math.max(1,Math.min(15,Math.round(Math.log2(640/n)))),r,a,l,h,u=()=>{let x=2**s;r=Math.floor(i.X0*x/256),a=Math.floor((i.X0+n)*x/256),l=Math.floor(i.Y0*x/256),h=Math.floor((i.Y0+230/i.k)*x/256)};for(u();(a-r+1)*(h-l+1)>36&&s>1;)s--,u();let f=2**s,p=(a-r+1)*256,g=(h-l+1)*256,d=document.createElement("canvas");d.width=p,d.height=g;let y=d.getContext("2d",{willReadFrequently:!0}),E=(a-r+1)*(h-l+1);return new Promise(x=>{let _=E,A=0,U=!1,C=()=>{if(U)return;if(U=!0,A<E)return x(null);let k;try{k=y.getImageData(0,0,p,g).data}catch{return x(null)}let D=new Float32Array(p*g);for(let J=0,et=0;J<D.length;J++,et+=4)D[J]=k[et]*256+k[et+1]+k[et+2]/256-32768;let v=(J,et)=>{let lt=Math.max(0,Math.min(p-1.001,(i.X0+J/i.k)*f-r*256)),q=Math.max(0,Math.min(g-1.001,(i.Y0+et/i.k)*f-l*256)),ct=lt|0,dt=q|0,at=lt-ct,wt=q-dt,ut=(Mt,Et)=>D[Et*p+Mt];return ut(ct,dt)*(1-at)*(1-wt)+ut(ct+1,dt)*at*(1-wt)+ut(ct,dt+1)*(1-at)*wt+ut(ct+1,dt+1)*at*wt},R=1e9,tt=-1e9;for(let J=0;J<=40;J++)for(let et=0;et<=60;et++){let lt=v(et/60*340,J/40*230);R=Math.min(R,lt),tt=Math.max(tt,lt)}if(!isFinite(R)||tt-R>9e3)return x(null);let X=(J,et)=>v(J,et)-R;X.lo=R,X.hi=tt,x(X)};setTimeout(C,12e3);for(let k=r;k<=a;k++)for(let D=l;D<=h;D++){let v=new Image;v.crossOrigin="anonymous",v.onload=()=>{try{y.drawImage(v,(k-r)*256,(D-l)*256),A++}catch{}--_===0&&C()},v.onerror=()=>{--_===0&&C()},v.src="https://s3.amazonaws.com/elevation-tiles-prod/terrarium/"+s+"/"+k+"/"+D+".png"}})}var Vp=!1,Wp=["setWay","focusQ","cluster","loops","hoses","emo","hl"];function $v(i,t){if(!t||t.__ground)return Po(i,t);let e=!!t.place,n=e?document.createElement("div"):i;e&&i.appendChild(n);let s={},r={},a=null,l=!1,h="",u=()=>{let E=a._els();a.dispose(),E.forEach(x=>x.remove())},f=()=>Wp.forEach(E=>{if(s[E]&&a[E])try{a[E](...s[E])}catch{}}),p=()=>{if(t.__after)try{t.__after(n)}catch{}},g=E=>{if(l||!a||!!E==!!t.dataView)return;Vp=!!E;let x=a._isFs();x&&a._fsClose(),d.gen++,d.look=!1,i._cov=null,a.dispose(),n.innerHTML="",t.dataView=!!E,Promise.resolve(E?qp(t.place):null).then(()=>{l||(a=Po(n,t),d.at=performance.now(),p(),f(),x&&a._fsOpen())})};e&&(t.__tog=g,t.dataView=Vp);let d={host:i,box:n,D:t,look:!1,gen:0,at:performance.now(),get cur(){return a},get dead(){return l},take(E){let x=a._view(),_=a._isFs(),A=a._shot();_&&a._fsClose(),u(),a=E,d.look=!0,E._show(),p(),f(),_&&E._fsOpen(),E._setView(x),E._now(),E._fade(A)},give(E){let x=a._view(),_=a._isFs(),A="";if(!E)try{A=a.snap(),h=A}catch{}_&&a._fsClose(),u(),d.gen++,a=Po(n,t),d.look=!1,d.at=performance.now(),p(),f(),_&&a._fsOpen(),a._setView(x),A&&a._cover(A)}};a=Po(n,t);let y=Xp(t)+"|"+(t.routes||[]).map(E=>E.key+E.pts.length).join();{let E=i._cov;if(i._cov=null,E&&E.sig===y&&!Ce.held){a._setView(E.v);let x=a._view();Math.abs(x.w-E.v.w)<3&&Math.abs(x.h-E.v.h)<3&&a._cover(E.url)}}return Ce.add(d),new Proxy(r,{get(E,x){if(x in E)return E[x];if(x==="dispose")return()=>{if(!l){if(l=!0,d.gen++,a){if(h&&!Ce.held){let A=a._view();A.tip=null,i._cov={url:h,v:A,sig:y}}a.dispose()}Ce.kick()}};if(x==="snap")return()=>{let A=a._covered(),U=A||a.snap();return h=A||d.look?U:"",U};if(Wp.includes(x))return(...A)=>(s[x]=A,a[x](...A));let _=a[x];return typeof _=="function"?_.bind(a):_},set(E,x,_){return E[x]=_,!0},has(E,x){return x in E||x in a}})}var Ce={all:[],held:!1,busy:null,t:0,seen:null,since:0,scr:0,lib:null,cfg(){let i=window.GSM_LIVE;return i&&i.S&&!i.off?i:null},add(i){Ce.all.push(i),Ce.on||(Ce.on=1,["scroll","wheel","touchmove"].forEach(t=>window.addEventListener(t,()=>{Ce.scr=performance.now()},{passive:!0,capture:!0}))),Ce.kick()},kick(){!Ce.t&&Ce.all.length&&(Ce.t=setTimeout(()=>{Ce.t=0;try{Ce.step()}catch(i){Ce.fail(i)}Ce.kick()},250))},fail(i){let t=window.GSM_LIVE;t&&(t.why=String(i&&i.message||i),t.off=1),window.console&&console.warn("the new look is off, today's maps stay:",i&&i.message||i),Ce.all.forEach(e=>{if(e.look&&!e.dead)try{e.give(!0)}catch{}});try{window.gsmLive&&window.gsmLive.clear()}catch{}},see(i){let t=i.cur&&i.cur._els()[0];if(!t||!t.isConnected)return null;let e=t.getBoundingClientRect(),n=window.innerHeight;return e.width<60||e.height<60?null:{part:Math.max(0,Math.min(e.bottom,n)-Math.max(e.top,0))/Math.min(e.height,n),far:Math.abs((e.top+e.bottom)/2-n/2)}},step(){Ce.all=Ce.all.filter(s=>!s.dead&&(s.host.isConnected||performance.now()-s.at<3e3));let i=Ce.cfg();if(!i||Ce.held||Ce.busy||document.hidden)return;let t=performance.now(),e=null;if(Ce.all.forEach(s=>{if(s.look||s.D.place&&!s.D.dataView||!s.cur)return;let r=Ce.see(s);r&&r.part>.3&&(!e||r.far<e.far)&&(e={m:s,far:r.far,part:r.part})}),!e||e.m!==Ce.seen){Ce.seen=e&&e.m,Ce.since=t;return}if(t-Ce.since<600||t-e.m.at<900||t-Ce.scr<400||e.m.cur._busy())return;let n=Ce.all.filter(s=>s.look);if(n.length>=i.S.max){let s=n.map(r=>({m:r,s:Ce.see(r)||{part:0,far:1e9}})).sort((r,a)=>a.s.far-r.s.far)[0];if(s.s.part>.25||s.m.cur._busy())return;s.m.give();return}Ce.busy=e.m,Ce.make(e.m,i).catch(s=>{String(s&&s.message||s)!=="stopped"&&Ce.fail(s)}).then(()=>{Ce.busy=null})},async make(i,t){let e=i.gen,n=()=>{if(i.dead||i.gen!==e||Ce.held||(window.GSM_LIVE||{}).off)throw new Error("stopped")},s=()=>Ce.scr>performance.now()-250||i.cur&&i.cur._busy(),r=h=>new Promise(u=>setTimeout(u,h)),a={start:performance.now(),wait:0};window.gsmLive||await(Ce.lib=Ce.lib||new Promise((h,u)=>{let f=document.createElement("script");f.src=t.src,f.onload=()=>window.gsmLive?h():u(new Error("gsm-live.js did not run")),f.onerror=()=>u(new Error("gsm-live.js did not load")),document.head.appendChild(f)})),n();let l=null;try{for(l=await window.gsmLive.open(i.box,Object.assign({},i.D),t,{stop:n,rest:s,log:a,lost(){Ce.fail(new Error("the graphics chip stopped"))}});i.cur._busy();)n(),await r(200);n()}catch(h){if(l){let u=l._els();l.dispose(),u.forEach(f=>f.remove())}throw h}if(i.take(l),a.ready=performance.now()-a.start-a.wait,delete a.start,(t.log=t.log||[]).push(a),t.told)try{t.told(a)}catch{}}};function Kv(i){if(Ce.held=!!i,!i)return Ce.kick();Ce.all.forEach(t=>{t.host._cov=null,t.look&&!t.dead&&t.give(!0)});try{window.gsmLive&&window.gsmLive.clear()}catch{}}window.gsmRelief={mount:$v,prep:qp,hold:Kv,version:"r5"};})();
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
