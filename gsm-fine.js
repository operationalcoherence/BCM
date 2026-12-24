(()=>{var Af=`(()=>{function j(r,e){let a=r*374761393+e*668265263;return a=(a^a>>>13)*1274126177,((a^a>>>16)>>>0)/4294967295}function Z(r,e){let a=Math.floor(r),s=Math.floor(e),o=r-a,h=e-s,i=o*o*(3-2*o),f=h*h*(3-2*h),m=j(a,s),d=j(a+1,s),p=j(a,s+1),u=j(a+1,s+1);return m+(d-m)*i+(p-m)*f+(m-d-p+u)*i*f}function k(r,e,a){let s=0,o=.5,h=1;for(let i=0;i<a;i++)s+=o*Z(r*h,e*h),h*=2.03,o*=.5;return s}function j0(r,e,a){let s=0,o=.5,h=1;for(let i=0;i<a;i++){let f=1-Math.abs(Z(r*h,e*h)*2-1);s+=o*f*f,h*=2.1,o*=.5}return s}function c(r,e,a){let s=(a-r)/(e-r),o=s>0?s<1?s:1:0;return o*o*(3-2*o)}var x=0,y=0,T=0;function _(r,e){let a=Math.floor(r),s=Math.floor(e),o=9,h=9,i=0,f=0;for(let m=-1;m<=1;m++)for(let d=-1;d<=1;d++){let p=a+m,u=s+d,L=p+j(p,u)-r,g=u+j(u+71,p+13)-e,R=L*L+g*g;R<o?(h=o,o=R,i=p,f=u):R<h&&(h=R)}x=Math.sqrt(o),y=Math.sqrt(h),T=j(i+5,f+3)}var w0=6;function I0(r,e,a){let s=a/w0+r*.025-e*.012+(k(r*.05+11,e*.05,3)-.5)*1.8,o=(k(r*.13+3,e*.13+8,4)-.5)*1.3;_(r*.13+o*.5,e*.16);let h=T-.5;_(r*.34+9,e*.34+o);let i=T-.5;return s+.3*Math.sin(s*2.1+1.3)+o+h*.6+i*.12}function p0(r,e,a,s,o){let h=(r*.82+e*.57)/a+(k(r*.05+o,e*.05,3)-.5)*2.2,i=Math.floor((r*-.57+e*.82)/(a*2.1)+j(Math.floor(h)+o,9)*3),f=j(i,o)*.5,m=Math.floor(h+f),d=h+f-m;return(d<.84?d/.84:1-c(.84,1,d))*s*(.35+.95*j(m*7+o,i*5))-s*.4}function v0({W:r,H:e,K:a,VX:s,VY:o,CX:h,CY:i,MX:f,MY:m,NDW:d,NDH:p,EW:u,EH:L,EA:g,NDG:R,hn:F0,HNEU:L0,IND:$,ACC:n0,KN:r0}){let B=a+3,G=new Float64Array(a);function o0(t,n,v,M,q){M=Math.max(0,Math.min(n-1.001,M)),q=Math.max(0,Math.min(v-1.001,q));let l=M|0,F=q|0,S=M-l,C=q-F,z=F*n+l;return t[z]*(1-S)*(1-C)+t[z+1]*S*(1-C)+t[z+n]*(1-S)*C+t[z+n+1]*S*C}function e0(t,n){return o0(R,d,p,t/r*(d-1),n/e*(p-1))}function J(t,n){let v=o0(F0,s,o,t/h,n/i)*58,M=r0?1-c(24,65,e0(t,n)):1;return M>.999?v:v*M+(L0*58+(k(t*.02+40,n*.02-9,3)-.5)*9)*(1-M)}let K=0;function S0(t,n){let M=(J(t+.6,n)-J(t-.6,n))/1.2,q=(J(t,n+.6)-J(t,n-.6))/(2*.6),l=Math.hypot(M,q),F=e0(t,n),S=r0?1-c(12,28,F):1,C=c(.25,1.1,l),z=l>1e-4?-q/l:1,R0=l>1e-4?M/l:0,C0=t*z+n*R0,z0=(t*M+n*q)/(l||1),B0=(j0(C0*.18+Z(t*.04,n*.04)*2,z0*.025,3)-.4)*1.6*C,a0=J(t,n),s0=Math.min(u-1.001,t/r*(u-1)),h0=Math.min(L-1.001,n/e*(L-1)),c0=s0|0,i0=h0|0,U=s0-c0,V=h0-i0,I=(i0*u+c0)*B+a,l0=u*B,X=w=>g[w]*(1-U)*(1-V)+g[w+B]*U*(1-V)+g[w+l0]*(1-U)*V+g[w+l0+B]*U*V,A=X(I),f0=X(I+1),u0=X(I+2),D=0;if($>=0){let w=Math.min(u-1,Math.round(t/r*(u-1))),P=Math.min(L-1,Math.round(n/e*(L-1))),Q=(b,K0)=>(Math.max(0,Math.min(L-1,K0))*u+Math.max(0,Math.min(u-1,b)))*B,V0=Q(w,P),Y0=Q(w-1,P),Z0=Q(w+1,P),_0=Q(w,P-1),$0=Q(w,P+1),E=0;for(let b=0;b<a;b++)G[b]=(2*g[V0+b]+g[Y0+b]+g[Z0+b]+g[_0+b]+g[$0+b])/6,b!==$&&G[b]>E&&(E=G[b]);let q0=G[$],k0=c(.3,.6,A);D=c(.12,.28,q0)*(1-c(.15,.6,u0))*(1-c(.02,.15,f0))*(1-c(.9,.98,q0)*c(.7,.95,A))*(1-c(.52,.7,E)*k0)*(1-(n0<0?0:c(.2,.4,G[n0]))*k0)*c(7,12,F)}let M0=I0(t,n,a0),O=Math.floor(M0),m0=M0-O,G0=.2+.8*c(.55,.7,j(O+77,31)*.6+Z(t*.035+O*1.7,n*.035-O*.9)*.7),Y=c(.5,1.25,l)*c(.2,.45,k(t*.07+O*3.7,n*.07+5,3)),d0=(1-c(.04,.3,A))*(1-c(.02,.15,Math.max(f0,u0))),b0=(.8+.2*S)*(1-.92*d0)*(1-.8*D),J0=(c(.62,.86,m0)-m0+.29)*w0*1*Y*G0*b0,H=t+(k(t*.3,n*.3,3)-.5)*5,N=n+(k(t*.3+50,n*.3,3)-.5)*5,W=c(.3,1.2,l);_(H*.24,N*.24);let O0=x,P0=y,Q0=T;_(H*.6+4,N*.6);let g0=c(.62,1.05,l)*S*(1-d0)*(1-D)*c(.32,.5,k(t*.045+70,n*.045,2)),T0=g0<.01?0:(p0(t,n,9.5,6.6,3)+p0(t,n,3.8,1.5,17))*g0,U0=(-(1-c(0,.13,P0-O0))*.3+(Q0-.5)*.9-(1-c(0,.14,y-x))*.05+(T-.5)*.16)*W*b0+T0+(j0(H*.07,N*.07,3)-.45)*2.2*W+(k(t*.9,n*.9,4)-.5)*.32*(.25+W);return K=J0+U0,a0+B0*.12*(1-.5*Y)+K*.3+(k(t*.08+3,n*.08+7,4)-.5)*1.1*(1-.8*Y)+(k(t*.35,n*.35,3)-.5)*.3*(1-.6*Y)}return(t,n)=>{let v=new Float32Array((n-t)*f),M=new Float32Array(v.length);for(let q=t,l=0;q<n;q++)for(let F=0;F<f;F++,l++)v[l]=S0(F/(f-1)*r,q/(m-1)*e),M[l]=K;return[v,M]}}var t0=null;onmessage=r=>{if(!t0){t0=v0(r.data);return}let[e,a]=r.data,[s,o]=t0(e,a);postMessage([e,s,o],[s.buffer,o.buffer])};})();
`;function Xi(i,t){let e=i*374761393+t*668265263;return e=(e^e>>>13)*1274126177,((e^e>>>16)>>>0)/4294967295}function Ml(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),l=r*r*(3-2*r),h=Xi(e,n),u=Xi(e+1,n),f=Xi(e,n+1),g=Xi(e+1,n+1);return h+(u-h)*o+(f-h)*l+(h-u-f+g)*o*l}function Wi(i,t,e){let n=0,s=.5,r=1;for(let o=0;o<e;o++)n+=s*Ml(i*r,t*r),r*=2.03,s*=.5;return n}function Rf(i,t,e){let n=0,s=.5,r=1;for(let o=0;o<e;o++){let l=1-Math.abs(Ml(i*r,t*r)*2-1);n+=s*l*l,r*=2.1,s*=.5}return n}function _n(i,t,e){let n=(e-i)/(t-i),s=n>0?n<1?n:1:0;return s*s*(3-2*s)}var su=0,ru=0,oo=0;function bl(i,t){let e=Math.floor(i),n=Math.floor(t),s=9,r=9,o=0,l=0;for(let h=-1;h<=1;h++)for(let u=-1;u<=1;u++){let f=e+h,g=n+u,m=f+Xi(f,g)-i,d=g+Xi(g+71,f+13)-t,y=m*m+d*d;y<s?(r=s,s=y,o=f,l=g):y<r&&(r=y)}su=Math.sqrt(s),ru=Math.sqrt(r),oo=Xi(o+5,l+3)}var Pf=6;function H0(i,t,e){let n=e/Pf+i*.025-t*.012+(Wi(i*.05+11,t*.05,3)-.5)*1.8,s=(Wi(i*.13+3,t*.13+8,4)-.5)*1.3;bl(i*.13+s*.5,t*.16);let r=oo-.5;bl(i*.34+9,t*.34+s);let o=oo-.5;return n+.3*Math.sin(n*2.1+1.3)+s+r*.6+o*.12}function Cf(i,t,e,n,s){let r=(i*.82+t*.57)/e+(Wi(i*.05+s,t*.05,3)-.5)*2.2,o=Math.floor((i*-.57+t*.82)/(e*2.1)+Xi(Math.floor(r)+s,9)*3),l=Xi(o,s)*.5,h=Math.floor(r+l),u=r+l-h;return(u<.84?u/.84:1-_n(.84,1,u))*n*(.35+.95*Xi(h*7+s,o*5))-n*.4}function If({W:i,H:t,K:e,VX:n,VY:s,CX:r,CY:o,MX:l,MY:h,NDW:u,NDH:f,EW:g,EH:m,EA:d,NDG:y,hn:S,HNEU:_,IND:x,ACC:T,KN:O}){let z=e+3,k=new Float64Array(e);function v($,rt,J,dt,_t){dt=Math.max(0,Math.min(rt-1.001,dt)),_t=Math.max(0,Math.min(J-1.001,_t));let ft=dt|0,Pt=_t|0,pt=dt-ft,wt=_t-Pt,Ct=Pt*rt+ft;return $[Ct]*(1-pt)*(1-wt)+$[Ct+1]*pt*(1-wt)+$[Ct+rt]*(1-pt)*wt+$[Ct+rt+1]*pt*wt}function C($,rt){return v(y,u,f,$/i*(u-1),rt/t*(f-1))}function K($,rt){let J=v(S,n,s,$/r,rt/o)*58,dt=O?1-_n(24,65,C($,rt)):1;return dt>.999?J:J*dt+(_*58+(Wi($*.02+40,rt*.02-9,3)-.5)*9)*(1-dt)}let X=0;function et($,rt){let dt=(K($+.6,rt)-K($-.6,rt))/1.2,_t=(K($,rt+.6)-K($,rt-.6))/(2*.6),ft=Math.hypot(dt,_t),Pt=C($,rt),pt=O?1-_n(12,28,Pt):1,wt=_n(.25,1.1,ft),Ct=ft>1e-4?-_t/ft:1,ie=ft>1e-4?dt/ft:0,we=$*Ct+rt*ie,vt=($*dt+rt*_t)/(ft||1),Wt=(Rf(we*.18+Ml($*.04,rt*.04)*2,vt*.025,3)-.4)*1.6*wt,ne=K($,rt),fe=Math.min(g-1.001,$/i*(g-1)),qt=Math.min(m-1.001,rt/t*(m-1)),St=fe|0,Gt=qt|0,$t=fe-St,Se=qt-Gt,Ae=(Gt*g+St)*z+e,se=g*z,We=kt=>d[kt]*(1-$t)*(1-Se)+d[kt+z]*$t*(1-Se)+d[kt+se]*(1-$t)*Se+d[kt+se+z]*$t*Se,rn=We(Ae),Ft=We(Ae+1),Ze=We(Ae+2),ni=0;if(x>=0){let kt=Math.min(g-1,Math.round($/i*(g-1))),Vt=Math.min(m-1,Math.round(rt/t*(m-1))),Mt=(Kt,Te)=>(Math.max(0,Math.min(m-1,Te))*g+Math.max(0,Math.min(g-1,Kt)))*z,bt=Mt(kt,Vt),Zt=Mt(kt-1,Vt),q=Mt(kt+1,Vt),Q=Mt(kt,Vt-1),ot=Mt(kt,Vt+1),Rt=0;for(let Kt=0;Kt<e;Kt++)k[Kt]=(2*d[bt+Kt]+d[Zt+Kt]+d[q+Kt]+d[Q+Kt]+d[ot+Kt])/6,Kt!==x&&k[Kt]>Rt&&(Rt=k[Kt]);let Dt=k[x],Ht=_n(.3,.6,rn);ni=_n(.12,.28,Dt)*(1-_n(.15,.6,Ze))*(1-_n(.02,.15,Ft))*(1-_n(.9,.98,Dt)*_n(.7,.95,rn))*(1-_n(.52,.7,Rt)*Ht)*(1-(T<0?0:_n(.2,.4,k[T]))*Ht)*_n(7,12,Pt)}let vn=H0($,rt,ne),Cn=Math.floor(vn),An=vn-Cn,Wn=.2+.8*_n(.55,.7,Xi(Cn+77,31)*.6+Ml($*.035+Cn*1.7,rt*.035-Cn*.9)*.7),nt=_n(.5,1.25,ft)*_n(.2,.45,Wi($*.07+Cn*3.7,rt*.07+5,3)),Un=(1-_n(.04,.3,rn))*(1-_n(.02,.15,Math.max(Ft,Ze))),Ut=(.8+.2*pt)*(1-.92*Un)*(1-.8*ni),pe=(_n(.62,.86,An)-An+.29)*Pf*1*nt*Wn*Ut,Yt=$+(Wi($*.3,rt*.3,3)-.5)*5,pn=rt+(Wi($*.3+50,rt*.3,3)-.5)*5,te=_n(.3,1.2,ft);bl(Yt*.24,pn*.24);let Pe=su,U=ru,w=oo;bl(Yt*.6+4,pn*.6);let ct=_n(.62,1.05,ft)*pt*(1-Un)*(1-ni)*_n(.32,.5,Wi($*.045+70,rt*.045,2)),Ot=ct<.01?0:(Cf($,rt,9.5,6.6,3)+Cf($,rt,3.8,1.5,17))*ct,At=(-(1-_n(0,.13,U-Pe))*.3+(w-.5)*.9-(1-_n(0,.14,ru-su))*.05+(oo-.5)*.16)*te*Ut+Ot+(Rf(Yt*.07,pn*.07,3)-.45)*2.2*te+(Wi($*.9,rt*.9,4)-.5)*.32*(.25+te);return X=pe+At,ne+Wt*.12*(1-.5*nt)+X*.3+(Wi($*.08+3,rt*.08+7,4)-.5)*1.1*(1-.8*nt)+(Wi($*.35,rt*.35,3)-.5)*.3*(1-.6*nt)}return($,rt)=>{let J=new Float32Array((rt-$)*l),dt=new Float32Array(J.length);for(let _t=$,ft=0;_t<rt;_t++)for(let Pt=0;Pt<l;Pt++,ft++)J[ft]=et(Pt/(l-1)*i,_t/(h-1)*t),dt[ft]=X;return[J,dt]}}async function Lf(i,t,e,n){let{MX:s,MY:r}=i,o=12,l=navigator.hardwareConcurrency||4,h=Math.min(10,l>4?l-1:l),u=[];for(let T=0;T<r;T+=o)u.push(T);let f=u.length,g=0,m="",d=[],y=(T,O,A)=>{t.set(O,T*s),e.set(A,T*s),g++},S=()=>{d.forEach(T=>T.terminate()),d=[]},_=null;try{if(h>1){_=URL.createObjectURL(new Blob([Af],{type:"text/javascript"}));let T=null,O=new Map,A=C=>{if(!u.length)return;let K=u.shift();O.set(C,K),C.postMessage([K,Math.min(r,K+o)])},z=(C,K)=>{m=String(K||"refused"),C.terminate(),d=d.filter(X=>X!==C),O.has(C)&&u.push(O.get(C)),O.delete(C),T&&T()};for(let C=0;C<h;C++){let K=new Worker(_);d.push(K),K.onerror=X=>{X.preventDefault(),z(K,X.message)},K.onmessage=X=>{let[et,$,rt]=X.data;O.delete(K),y(et,$,rt),A(K),T&&T()},K.postMessage(i),A(K)}let k=g,v=performance.now();for(;g<f&&d.length;)await new Promise(C=>{T=C,setTimeout(C,200)}),T=null,await n(g/f),!O.size&&u.length&&d.forEach(A),g>k?(k=g,v=performance.now()):performance.now()-v>15e3&&[...d].forEach(C=>z(C,"no answer"))}}catch(T){if(/^(stopped|lost)$/.test(T&&T.message))throw S(),T;m=String(T&&T.message||T)}finally{S(),_&&URL.revokeObjectURL(_)}let x=g;if(g<f){let T=If(i),O=new Set(u);if(x+O.size<f){O.clear();for(let A=0;A<r;A+=o)O.add(A);g=0}for(let A of O)y(A,...T(A,Math.min(r,A+o))),await n(g/f)}return{by:x===f?h+" cores":"one core",why:x===f?"":m}}function z0(i,t){i=Math.abs(i),t=Math.abs(t);let e=i>t?i:t;if(e===0)return 0;let n=i/e,s=n*n,r=0,o=s;s=0+o,r=s-0-o,n=t/e;let l=n*n-r,h=s+l;return Math.sqrt(h)*e}function G0(i,t,e,n,s,r,o,l,h){let u=l[0],f=r.length,g=n-6,m=s-6;for(let d=0;d<h;d++){u=u*1664525+1013904223>>>0;let y=5+u/4294967296*(n-11);u=u*1664525+1013904223>>>0;let S=5+u/4294967296*(s-11),_=0,x=0,T=1,O=1,A=0,z=y|0,k=S|0,v=y-z,C=S-k,K=k*n+z;for(let X=0;X<70;X++){let et=i[K],$=i[K+1],rt=i[K+n],J=i[K+n+1],dt=($-et)*(1-C)+(J-rt)*C,_t=(rt-et)*(1-v)+(J-$)*v,ft=et*(1-v)*(1-C)+$*v*(1-C)+rt*(1-v)*C+J*v*C;_=_*.25-dt*.75,x=x*.25-_t*.75;let Pt=z0(_,x);if(Pt<1e-6||(_/=Pt,x/=Pt,y+=_,S+=x,y<5||S<5||y>g||S>m))break;let pt=y|0,wt=S|0,Ct=y-pt,ie=S-wt,we=wt*n+pt,vt=i[we]*(1-Ct)*(1-ie)+i[we+1]*Ct*(1-ie)+i[we+n]*(1-Ct)*ie+i[we+n+1]*Ct*ie-ft,Wt=(-vt>.01?-vt:.01)*T*O*3.2;if(e[K]+=O,A>Wt||vt>0){let fe=vt>0?vt<A?vt:A:(A-Wt)*.25;A-=fe,i[K]+=fe*(1-v)*(1-C),i[K+1]+=fe*v*(1-C),i[K+n]+=fe*(1-v)*C,i[K+n+1]+=fe*v*C}else{let fe=(Wt-A)*.22,qt=fe<-vt?fe:-vt;for(let St=0;St<f;St++){let Gt=K+r[St],$t=i[Gt],Se=2.6+($t-t[Gt]);i[Gt]=$t-qt*o[St]*(Se>1?1:Se>0?Se:0)}A+=qt}let ne=T*T-vt*3;T=Math.sqrt(ne>.05?ne:.05),T>3&&(T=3),O*=.975,z=pt,k=wt,v=Ct,C=ie,K=we}}l[0]=u}async function Nf(i,t,e,n,s,r,o,l,h){let u=Int32Array.from(r,d=>d[0]),f=Float64Array.from(r,d=>d[1]),g=new Float64Array([o]),m=4096;for(let d=0;d<l;d+=m)G0(i,t,e,n,s,u,f,g,Math.min(m,l-d)),await h(Math.min(1,(d+m)/l))}function Df(i,t,e,n){for(let s=0;s<n;s++)for(let r=0,o=s*e;r<e;r++,o++){let l=r>1?2:r,h=r<e-2?2:e-1-r;t[o]=(i[o-l]+2*i[o-(l?1:0)]+3*i[o]+2*i[o+(h?1:0)]+i[o+h])/9}for(let s=0;s<n;s++){let r=s>1?2:s,o=s<n-2?2:n-1-s,l=r*e,h=r?e:0,u=o?e:0,f=o*e;for(let g=0,m=s*e;g<e;g++,m++)i[m]=(t[m-l]+2*t[m-h]+3*t[m]+2*t[m+u]+t[m+f])/9}}function Ff(i,t,e,n,s,r){let o=2*r+1,l=new Float64Array(n);for(let h=0;h<s;h++){let u=h*n;for(let f=0;f<n;f++){let g=0;if(f>=r&&f<n-r)for(let m=u+f-r,d=u+f+r;m<=d;m++)g+=i[m];else for(let m=-r;m<=r;m++)g+=i[u+Math.max(0,Math.min(n-1,f+m))];t[u+f]=g/o}}for(let h=0;h<s;h++){l.fill(0);for(let f=-r;f<=r;f++){let g=Math.max(0,Math.min(s-1,h+f))*n;for(let m=0;m<n;m++)l[m]+=t[g+m]}let u=h*n;for(let f=0;f<n;f++)e[u+f]=l[f]/o}}var V0=`#version 300 es
void main(){ vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }`,au=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uvec4 hashU(ivec4 x, ivec4 y){ uvec4 a = uvec4(x) * 374761393u + uvec4(y) * 668265263u; a ^= a >> 13;
  uvec4 neg = a >> 31, m = (a ^ (0u - neg)) + neg, al = m & 65535u, ah = m >> 16;
  uvec4 ll = al * 40801u, lh = al * 19441u, hl = ah * 40801u, mid = (ll >> 16) + (lh & 65535u) + (hl & 65535u);
  uvec4 lo = m * 1274126177u, hi = ah * 19441u + (lh >> 16) + (hl >> 16) + (mid >> 16), v = hi >> 21;
  uvec4 k = uvec4(max(ivec4(0), (floatBitsToInt(vec4(v)) >> 23) - 126)), one = uvec4(1u) << k, r = lo & (one - 1u), h2 = r << 1;
  lo -= r; uvec4 odd = (lo >> k) & 1u; lo += one * uvec4(greaterThan(h2 + odd, one)); lo = (lo ^ (0u - neg)) + neg; return lo ^ (lo >> 16); }
vec4 hash4(ivec4 x, ivec4 y){ return vec4(hashU(x, y)) / 4294967295.0; }
float hash(int x, int y){ return hash4(ivec4(x), ivec4(y)).x; }
`,W0=au+`uniform highp isampler2D XY; out vec4 o;
void main(){ ivec4 q = texelFetch(XY, ivec2(gl_FragCoord.xy), 0); uint h = hashU(ivec4(q.x), ivec4(q.y)).x; o = vec4(uvec4(h, h >> 8, h >> 16, h >> 24) & 255u) / 255.0; }`,X0=au+`
uniform sampler2D HG, FL, AO, HN, ND, E0, E1; uniform ivec2 T, M, AS, VS, NS, ES; uniform vec2 S; uniform float HNEU; uniform int Y0, K, IND, ACC, KN; uniform vec3 EC[5];
layout(location = 0) out vec4 oC; layout(location = 1) out vec4 oM; layout(location = 2) out vec4 oD;
const float HS = 58.0, ALPHA = 0.45;
float ss(float a, float b, float x){ float t = clamp((x - a) / (b - a), 0.0, 1.0); return t * t * (3.0 - 2.0 * t); }
float vn(vec2 p){ vec2 f = floor(p), u = p - f, s = u * u * (3.0 - 2.0 * u); ivec2 i = ivec2(f); vec4 h = hash4(i.x + ivec4(0, 1, 0, 1), i.y + ivec4(0, 0, 1, 1)); return mix(mix(h.x, h.y, s.x), mix(h.z, h.w, s.x), s.y); }
float fbm(vec2 p, int o){ float s = 0.0, a = 0.5, f = 1.0; for (int k = 0; k < o; k++) { s += a * vn(p * f); f *= 2.03; a *= 0.5; } return s; }
vec3 cell(vec2 p){ ivec2 c = ivec2(floor(p)); float f1 = 9.0, f2 = 9.0; ivec2 at = c;
  for (int q = 0; q < 9; q++) { ivec2 g = c + ivec2(q / 3 - 1, q % 3 - 1); vec4 h = hash4(ivec4(g.x, g.y + 71, 0, 0), ivec4(g.y, g.x + 13, 0, 0)); vec2 d2 = vec2(g) + h.xy - p; float d = dot(d2, d2);
    if (d < f1) { f2 = f1; f1 = d; at = g; } else if (d < f2) f2 = d; }
  return vec3(sqrt(f1), sqrt(f2), hash(at.x + 5, at.y + 3)); }
vec4 bi(sampler2D t, ivec2 n, vec2 f){ f = clamp(f, vec2(0.0), vec2(n) - 1.001); ivec2 i = ivec2(f); vec2 u = f - vec2(i);
  return mix(mix(texelFetch(t, i, 0), texelFetch(t, i + ivec2(1, 0), 0), u.x), mix(texelFetch(t, i + ivec2(0, 1), 0), texelFetch(t, i + ivec2(1, 1), 0), u.x), u.y); }
float gH(vec2 p){ return bi(HG, M, p / S * vec2(M - 1)).x; }
float ndAt(vec2 p){ return bi(ND, NS, p / S * vec2(NS - 1)).x; }
float hRaw(vec2 p, float nd){ float h0 = bi(HN, VS, p / S * vec2(VS - 1)).x * HS, k = KN == 0 ? 1.0 : 1.0 - ss(24.0, 65.0, nd); if (k > 0.999) return h0;
  return h0 * k + (HNEU * HS + (fbm(p * 0.02 + vec2(40.0, -9.0), 3) - 0.5) * 9.0) * (1.0 - k); }
float layerAt(vec2 p, float hr){ float L = hr / 6.0 + p.x * 0.025 - p.y * 0.012 + (fbm(p * 0.05 + vec2(11.0, 0.0), 3) - 0.5) * 1.8, w = (fbm(p * 0.13 + vec2(3.0, 8.0), 4) - 0.5) * 1.3;
  float b1 = cell(vec2(p.x * 0.13 + w * 0.5, p.y * 0.16)).z - 0.5, b2 = cell(vec2(p.x * 0.34 + 9.0, p.y * 0.34 + w)).z - 0.5; return L + 0.3 * sin(L * 2.1 + 1.3) + w + b1 * 0.6 + b2 * 0.12; }
float lum(vec3 q){ return dot(q, vec3(0.3, 0.59, 0.11)); }
void main(){ ivec2 P = ivec2(gl_FragCoord.xy) + ivec2(0, Y0); vec2 p = vec2(P) / vec2(T - 1) * S; float e = S.x / float(T.x) * 1.5; vec2 ex = vec2(e, 0.0), ey = vec2(0.0, e);
  float h = gH(p), hE = gH(p + ex), hW = gH(p - ex), hS = gH(p + ey), hN = gH(p - ey), gx = (hE - hW) / (2.0 * e), gy = (hS - hN) / (2.0 * e), s = length(vec2(gx, gy));
  vec2 sx = vec2(0.55, 0.0), sy = vec2(0.0, 0.55); float sW = length(vec2(gH(p + sx) - gH(p - sx), gH(p + sy) - gH(p - sy)) / 1.1);
  float wash = min(1.0, texelFetch(FL, min(M - 1, ivec2(floor(p / S * vec2(M - 1) + 0.5))), 0).x / 26.0);
  float lap = gH(p + 3.0 * ex) + gH(p - 3.0 * ex) + gH(p + 3.0 * ey) + gH(p - 3.0 * ey) - 4.0 * h;
  float n1 = fbm(p * 0.08, 4), fg = fbm(p * 0.05 + vec2(9.0, 0.0), 4), sp = hash(P.x, P.y), nd = ndAt(p);
  /* the emotion field: E0 holds the shares of emotions 0 to 3; E1 emotion 4, strength, rock face, ridge */
  vec2 ef = p / S * vec2(ES - 1); vec4 a0 = bi(E0, ES, ef), a1 = bi(E1, ES, ef); float st = a1.y, gap = a1.z, rb = a1.w;
  vec3 em = EC[0] * a0.x + EC[1] * a0.y + EC[2] * a0.z + EC[3] * a0.w + EC[4] * a1.x;
  float md0 = 0.0; if (IND >= 0) { ivec2 q = min(ES - 1, ivec2(floor(ef + 0.5))), z = ivec2(0), t = ES - 1, l = clamp(q - ivec2(1, 0), z, t), r = clamp(q + ivec2(1, 0), z, t), u = clamp(q - ivec2(0, 1), z, t), d = clamp(q + ivec2(0, 1), z, t);
    vec4 m0 = (2.0 * texelFetch(E0, q, 0) + texelFetch(E0, l, 0) + texelFetch(E0, r, 0) + texelFetch(E0, u, 0) + texelFetch(E0, d, 0)) / 6.0;
    float m4 = (2.0 * texelFetch(E1, q, 0).x + texelFetch(E1, l, 0).x + texelFetch(E1, r, 0).x + texelFetch(E1, u, 0).x + texelFetch(E1, d, 0).x) / 6.0, pI = 0.0, mx = 0.0, mA = 0.0;
    for (int k = 0; k < 5; k++) { float v = k == 0 ? m0.x : k == 1 ? m0.y : k == 2 ? m0.z : k == 3 ? m0.w : m4; if (k == IND) pI = v; else mx = max(mx, v); if (k == ACC) mA = v; }
    float clr = ss(0.3, 0.6, st);
    md0 = ss(0.12, 0.28, pI) * (1.0 - ss(0.15, 0.6, rb)) * (1.0 - ss(0.02, 0.15, gap)) * (1.0 - ss(0.9, 0.98, pI) * ss(0.7, 0.95, st)) * (1.0 - ss(0.52, 0.7, mx) * clr) * (1.0 - (ACC < 0 ? 0.0 : ss(0.2, 0.4, mA)) * clr) * ss(7.0, 12.0, nd); }
  float rim = (1.0 - ss(0.3, 0.8, st)) * (1.0 - ss(0.02, 0.15, gap)) * (1.0 - ss(0.05, 0.4, rb)), wl = max(rim, md0);
  float tR0 = ss(0.55, 1.15, sW + (n1 - 0.5) * 0.5) * (1.0 - wash * 0.45), knT = (KN == 0 ? 1.0 : 1.0 - ss(12.0, 28.0, nd)) * (1.0 - wl), tR = tR0 * knT;
  float tS = (1.0 - 0.6 * wl) * min(1.0, ss(0.25, 0.55, sW + wash * 0.2 + (n1 - 0.5) * 0.6) * (1.0 - tR) + tR0 * (1.0 - knT) * 0.85);
  float rw = max(tR, gap), s0 = tS + ss(-0.4, -1.0, h / HS) * 0.5 * (1.0 - 0.75 * wl) * (1.0 - tR), sw = min(1.0, s0), dR = 0.0, dG = 0.0; vec3 rock = vec3(0.0), soil = rock, grass = rock;
  const vec3 BUFF = vec3(184, 170, 150), SALM = vec3(176, 144, 126), GRAY = vec3(150, 146, 140), LICH = vec3(158, 156, 108), VARN = vec3(104, 96, 88), DRY = vec3(150, 138, 94), GRN = vec3(100, 112, 64), SHRB = vec3(66, 80, 50), RED = vec3(142, 98, 70), RED2 = vec3(100, 74, 56), STN = vec3(170, 156, 138);
  if (rw > 0.003) { float across = s > 1e-4 ? (-p.x * gy + p.y * gx) / s : p.x;
    float Lg = layerAt(p, hRaw(p, nd)), sb = Lg * 3.0, lf = floor(Lg), lq = Lg - lf, band = fract(sb); int lay = int(lf); vec4 h1 = hash4(lay + ivec4(300, 9, 2, 5), ivec4(17, 4, 8, 1)); float riser = ss(0.45, 0.6, lq) * (1.0 - ss(0.9, 0.97, lq));
    vec3 rc = h1.x < 0.42 ? mix(BUFF, GRAY, h1.y * 0.5) : h1.x < 0.75 ? mix(SALM, BUFF, h1.z * 0.6) : mix(GRAY, SALM, h1.w * 0.4);
    float under = ss(0.78, 0.98, band), lip = 1.0 - ss(0.0, 0.07, band); vec2 f = cell(vec2(p.x * 0.4 + sb * 0.2, p.y * 0.4 + sb * 0.6)).xy; float crack = 1.0 - ss(0.015, 0.09, f.y - f.x);
    float joint = (1.0 - ss(0.0, 0.06, abs(sin(across * 0.55 + (vn(p * 0.2) - 0.5) * 4.0)))) * ss(0.55, 0.75, hash(lay + 40, 2));
    float lich = ss(0.62, 0.72, fbm(p * 0.22 + vec2(40.0, 0.0), 3)) * (1.0 - crack) * 0.4, rough = fbm(p * 2.2, 3) - 0.5;
    rock = mix(mix(rc, LICH, lich), VARN, max(max(crack * 0.2, joint * 0.15), max(under * 0.2, riser * 0.22))) * (1.0 + rough * 0.1) * (1.0 + lip * 0.04);
    dR = (-0.32 * under + 0.08 * lip - 0.45 * crack - 0.25 * joint + 0.36 * rough) * 0.08; }
  if (sw > 0.003 && tR < 0.997) soil = mix(RED, RED2, ss(-0.2, -0.9, h / HS) * 0.8 + (vn(p * 0.3) - 0.5) * 0.5);
  if (sw < 0.997 && tR < 0.997) { float tuft = vn(p * 6.5) * 0.65 + vn(p * 13.1) * 0.35, pat = fbm(p * 0.6 + vec2(7.0, -3.0), 2);
    grass = mix(mix(GRN, DRY, ss(0.3, 0.7, fg)), SHRB, ss(0.55, 0.85, pat) * 0.3) * (0.94 + 0.12 * tuft); dG += (0.06 * (tuft - 0.5) + 0.08 * (pat - 0.5)) * (1.0 - sw);
    float blade = vn(vec2(p.x * 22.0 + vn(p * 3.0) * 2.0, p.y * 5.5)) - 0.5, bare = ss(0.62, 0.74, fbm(p * 0.18 + vec2(-13.0, 5.0), 3)) * (1.0 - ss(0.4, 0.75, fg));
    float grove = ss(0.5, 0.72, fbm(p * 0.035 + vec2(21.0, -4.0), 3)), grav = ss(0.55, 0.8, hash(P.x * 3 + 1, P.y * 7 + 2));
    grass = mix(grass * (1.0 + blade * 0.14), mix(RED, STN, 0.35 + grav * 0.35), bare * 0.7);
    grass = mix(grass, vec3(92, 78, 58), grove * 0.35 * (0.6 + 0.4 * vn(p * 2.5))); dG += (blade * 0.05 + grav * bare * 0.08) * (1.0 - sw); }
  vec3 c = mix(mix(grass, soil, s0), rock, tR) * (0.96 + 0.08 * sp);
  float ao = max(-0.3, clamp(-lap * 0.11, -0.28, 0.18) * 0.5 - bi(AO, AS, p / S * vec2(AS - 1)).x * 0.12), l1 = hE + hW + hS + hN - 4.0 * h; ao += min(0.1, max(0.0, -l1 - 0.02) * 0.6) * ss(0.15, 0.5, s); c *= 1.0 + ao;
  if (gap > 0.01) c = mix(c, rock * (1.0 + ao), gap * 0.85);
  float ls = lum(c), le = lum(em); if (le == 0.0) le = 1.0; c = mix(c, min(vec3(255.0), em * ls / le * 1.05), ALPHA * st * (1.0 - gap));
  if (rb > 0.01 && IND >= 0) c = mix(c, EC[IND] * clamp(0.45 + 0.55 * ls / 122.0, 0.72, 1.12), 0.8 * rb);
  oC = vec4(c / 255.0, 1.0); oM = vec4(floor(255.0 * vec3(rw, sw, min(1.0, max(st * (1.0 - gap) * (1.0 - 0.5 * md0), rb)))) / 255.0, 1.0);
  uint D = uint(clamp(mix(dG, dR, rw) + 0.5, 0.0, 1.0) * 16777215.0 + 0.5); oD = vec4(uvec4(D, D >> 8, D >> 16, 255u) & 255u) / 255.0; }`,q0=au.split("uvec4 hashU")[0]+`uniform sampler2D DT; uniform ivec2 T; uniform float KS; uniform int Y0, Y1; out vec4 o;
float d(int x, int y){ y = clamp(y, 0, T.y - 1) - Y1; x = clamp(x, 0, T.x - 1); return dot(floor(texelFetch(DT, ivec2(x, y), 0).xyz * 255.0 + 0.5), vec3(1.0, 256.0, 65536.0)) / 16777215.0; }
void main(){ ivec2 P = ivec2(gl_FragCoord.xy) + ivec2(0, Y0); o = vec4(normalize(vec3(-(d(P.x + 1, P.y) - d(P.x - 1, P.y)) * 0.5 * KS, (d(P.x, P.y + 1) - d(P.x, P.y - 1)) * 0.5 * KS, 1.0)) * 0.5 + 0.5, 1.0); }`;async function Uf(i,t){let e=()=>performance.now(),n=e(),{TW:s,TH:r}=i,o=document.createElement("canvas");o.width=o.height=1;let l=o.getContext("webgl2",{antialias:!1,depth:!1,stencil:!1,alpha:!1,powerPreference:"high-performance",failIfMajorPerformanceCaveat:!1});if(!l)throw new Error("no WebGL 2");try{if(i.K>5)throw new Error("more than five emotions");if(l.getParameter(l.MAX_TEXTURE_SIZE)<s)throw new Error("pictures too large");let h=l.getExtension("KHR_parallel_shader_compile"),u=St=>{let Gt=l.createProgram();for(let[$t,Se]of[[l.VERTEX_SHADER,V0],[l.FRAGMENT_SHADER,St]]){let Ae=l.createShader($t);l.shaderSource(Ae,Se),l.compileShader(Ae),l.attachShader(Gt,Ae),(Gt.sh=Gt.sh||[]).push(Ae)}return l.linkProgram(Gt),Gt},f=[u(W0),u(X0),u(q0)];if(h)for(let St of f)for(;!l.getProgramParameter(St,h.COMPLETION_STATUS_KHR)&&!l.isContextLost();)await t(0),await new Promise(Gt=>setTimeout(Gt,15));for(let St of f)if(!l.getProgramParameter(St,l.LINK_STATUS))throw new Error("shader: "+(l.getProgramInfoLog(St)||St.sh.map(Gt=>l.getShaderInfoLog(Gt)).join(" ")||"did not build").slice(0,300));let[g,m,d]=f,y=(St,Gt)=>l.getUniformLocation(St,Gt),S=(St,Gt,$t,Se,Ae,se,We)=>{let rn=l.createTexture();l.activeTexture(l.TEXTURE0+St),l.bindTexture(l.TEXTURE_2D,rn),l.pixelStorei(l.UNPACK_ALIGNMENT,1),l.texImage2D(l.TEXTURE_2D,0,Gt,$t,Se,0,Ae,se,We);for(let Ft of[l.TEXTURE_MIN_FILTER,l.TEXTURE_MAG_FILTER])l.texParameteri(l.TEXTURE_2D,Ft,l.NEAREST);for(let Ft of[l.TEXTURE_WRAP_S,l.TEXTURE_WRAP_T])l.texParameteri(l.TEXTURE_2D,Ft,l.CLAMP_TO_EDGE);return rn},_=St=>{let Gt=l.createFramebuffer();if(l.bindFramebuffer(l.FRAMEBUFFER,Gt),St.forEach(($t,Se)=>l.framebufferTexture2D(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+Se,l.TEXTURE_2D,$t,0)),l.drawBuffers(St.map(($t,Se)=>l.COLOR_ATTACHMENT0+Se)),l.checkFramebufferStatus(l.FRAMEBUFFER)!==l.FRAMEBUFFER_COMPLETE)throw new Error("drawing target");return Gt},x=(St,Gt,$t)=>S(St,l.RGBA8,Gt,$t,l.RGBA,l.UNSIGNED_BYTE,null);l.disable(l.DITHER),l.disable(l.BLEND),l.bindVertexArray(l.createVertexArray());{let Gt=new Int32Array(8192),$t=new Uint8Array(64*64*4);for(let se=0;se<64*64;se++){let We=se&3;Gt[2*se]=We?Math.floor(i.hash(se,1)*[0,400,12289,4e4][We])-(We===3?2e4:9):(se>>2)%300,Gt[2*se+1]=We?Math.floor(i.hash(se,2)*[0,400,19400,4e4][We])-(We===3?2e4:9):(se>>2)/300|0}S(0,l.RG32I,64,64,l.RG_INTEGER,l.INT,Gt),l.useProgram(g),l.uniform1i(y(g,"XY"),0),_([x(1,64,64)]),l.viewport(0,0,64,64),l.drawArrays(l.TRIANGLES,0,3),l.readPixels(0,0,64,64,l.RGBA,l.UNSIGNED_BYTE,$t);let Se=0,Ae=new Uint32Array($t.buffer);for(let se=0;se<64*64;se++)Ae[se]!==Math.round(i.hash(Gt[2*se],Gt[2*se+1])*4294967295)&&Se++;if(Se)throw new Error("hash differs in "+Se+" of "+64*64)}let T=e(),O=(St,Gt,$t,Se)=>S(St,l.R32F,$t,Se,l.RED,l.FLOAT,Gt),A=i.EF.w,z=i.EF.h,k=i.K+3,v=new Float32Array(A*z*4),C=new Float32Array(A*z*4);for(let St=0;St<A*z;St++){for(let Gt=0;Gt<i.K;Gt++)(Gt<4?v:C)[4*St+(Gt&3)]=i.EF.a[St*k+Gt];for(let Gt=0;Gt<3;Gt++)C[4*St+1+Gt]=i.EF.a[St*k+i.K+Gt]}O(0,i.hGrid,i.MX,i.MY),O(1,i.FLOW,i.MX,i.MY),O(2,i.HAO,i.AOW,i.AOH),O(3,i.hn instanceof Float32Array?i.hn:new Float32Array(i.hn),i.VX,i.VY),O(4,i.NDG,i.NDW,i.NDH),S(5,l.RGBA32F,A,z,l.RGBA,l.FLOAT,v),S(6,l.RGBA32F,A,z,l.RGBA,l.FLOAT,C);let K=Math.min(256,r),X=x(7,s,K+2),et=x(8,s,K+2),$=x(9,s,K+2),rt=x(10,s,K),J=_([X,et,$]),dt=_([rt]);l.useProgram(m),["HG","FL","AO","HN","ND","E0","E1"].forEach((St,Gt)=>l.uniform1i(y(m,St),Gt)),[["T",s,r],["M",i.MX,i.MY],["AS",i.AOW,i.AOH],["VS",i.VX,i.VY],["NS",i.NDW,i.NDH],["ES",A,z]].forEach(([St,Gt,$t])=>l.uniform2i(y(m,St),Gt,$t)),l.uniform2f(y(m,"S"),i.W,i.H),l.uniform1f(y(m,"HNEU"),i.HNEU),l.uniform1i(y(m,"IND"),i.IND),l.uniform1i(y(m,"ACC"),i.ACC),l.uniform1i(y(m,"KN"),i.KN);let _t=new Float32Array(15);i.EMOC.forEach((St,Gt)=>_t.set(St,3*Gt)),l.uniform3fv(y(m,"EC"),_t),l.useProgram(d),l.uniform1i(y(d,"DT"),9),l.uniform2i(y(d,"T"),s,r),l.uniform1f(y(d,"KS"),.5/(i.W/s));let ft=y(m,"Y0"),Pt=y(d,"Y0"),pt=y(d,"Y1"),wt=[i.tcv,i.mcv,i.ncv].map(St=>St.getContext("2d")),Ct=new Uint8Array(4),ie=Math.min(16,K),we=0,vt=0,Wt=0,ne=null,fe=0;for(let St=0;St<r;){let Gt=Math.min(ie,r-St),$t=Math.max(0,St-1),Se=Math.min(r,St+Gt+1),Ae=e();l.bindFramebuffer(l.FRAMEBUFFER,J),l.viewport(0,0,s,Se-$t),l.useProgram(m),l.uniform1i(ft,$t),l.drawArrays(l.TRIANGLES,0,3),l.bindFramebuffer(l.FRAMEBUFFER,dt),l.viewport(0,0,s,Gt),l.useProgram(d),l.uniform1i(Pt,St),l.uniform1i(pt,$t),l.drawArrays(l.TRIANGLES,0,3),l.readPixels(0,0,1,1,l.RGBA,l.UNSIGNED_BYTE,Ct);let se=e();(!ne||ne.height!==Gt)&&(ne=new ImageData(s,Gt));let We=(Ft,Ze)=>{l.readPixels(0,Ze,s,Gt,l.RGBA,l.UNSIGNED_BYTE,ne.data),Ft.putImageData(ne,0,St)};We(wt[2],0),l.bindFramebuffer(l.FRAMEBUFFER,J),l.readBuffer(l.COLOR_ATTACHMENT0),We(wt[0],St-$t),l.readBuffer(l.COLOR_ATTACHMENT1),We(wt[1],St-$t);let rn=e();if(we+=se-Ae,vt+=rn-se,Wt++||(fe=se-Ae),St+=Gt,Wt>1&&(ie=Math.max(4,Math.min(K,Math.round(Gt*Math.max(.25,Math.min(3,60/Math.max(1,se-Ae))))))),l.isContextLost())throw new Error("the graphics chip stopped");await t(St/r)}let qt=l.getError();if(qt)throw new Error("graphics error "+qt);return{prep:T-n,first:fe,draw:we,copy:vt,bands:Wt}}finally{let h=l.getExtension("WEBGL_lose_context");h&&h.loseContext()}}var Lc="187",mr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},gr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},gp=0,ku=1,xp=2;var zr=1,Nc=2,La=3,hs=0,Zn=1,Kn=2,Gr=0,Na=1,Hu=2,zu=3,Gu=4,_p=5;var Vr=100,yp=101,vp=102,Mp=103,bp=104,Sp=200,Ep=201,wp=202,Tp=203,Vu=204,Wu=205,Ap=206,Rp=207,Cp=208,Pp=209,Ip=210,Lp=211,Np=212,Dp=213,Fp=214,Zl=0,Kl=1,Jl=2,va=3,$l=4,jl=5,Ql=6,tc=7,Xu=0,Up=1,Op=2,us=0,qu=1,Yu=2,Zu=3,Vo=4,Ku=5,Ju=6,$u=7;var ju=300,Wr=301,Da=302,Dc=303,Fc=304,Ma=1e3,os=1001,ec=1002,Dn=1003,Bp=1004;var Wo=1005;var ti=1006,Uc=1007;var Bs=1008;var _i=1009,Qu=1010,td=1011,Fa=1012,Oc=1013,Qi=1014,fi=1015,Pi=1016,Bc=1017,kc=1018,Xr=1020,ed=35902,nd=35899,id=1021,sd=1022,Ii=1023,Ps=1026,ks=1027,Hc=1028,zc=1029,xr=1030,Gc=1031;var Vc=1033,Xo=33776,qo=33777,Yo=33778,Zo=33779,Wc=35840,Xc=35841,qc=35842,Yc=35843,Zc=36196,Kc=37492,Jc=37496,$c=37488,jc=37489,Ko=37490,Qc=37491,th=37808,eh=37809,nh=37810,ih=37811,sh=37812,rh=37813,ah=37814,oh=37815,lh=37816,ch=37817,hh=37818,uh=37819,dh=37820,fh=37821,ph=36492,mh=36494,gh=36495,xh=36283,_h=36284,Jo=36285,yh=36286;var Mo=2300,nc=2301,ql=2302,Iu=2303,Lu=2400,Nu=2401,Du=2402;var kp=3200;var vh=0,Hp=1,Hs="",en="srgb",bo="srgb-linear",So="linear",cn="srgb";var Yl=7680;var zp=519,Gp=512,Vp=513,Wp=514,rd=515,Xp=516,qp=517,ad=518,od=519,Yp=35044;var ld="300 es",Ni=2e3,ba=2001;function Y0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Z0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Eo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zp(){let i=Eo("canvas");return i.style.display="block",i}var Of={},Sa=null;function cd(...i){let t="THREE."+i.shift();Sa?Sa("log",t,...i):console.log(t,...i)}function Kp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Re(...i){i=Kp(i);let t="THREE."+i.shift();if(Sa)Sa("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Fe(...i){i=Kp(i);let t="THREE."+i.shift();if(Sa)Sa("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function go(...i){let t=i.join(" ");t in Of||(Of[t]=!0,Re(...i))}function Jp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var $p={[Zl]:Zl,[Jl]:Ql,[$l]:$l,[va]:jl,[Kl]:Kl,[Ql]:Jl,[tc]:tc,[jl]:va},Ji=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ri=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bf=1234567,xo=Math.PI/180,Ea=180/Math.PI;function Ua(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ri[i&255]+ri[i>>8&255]+ri[i>>16&255]+ri[i>>24&255]+"-"+ri[t&255]+ri[t>>8&255]+"-"+ri[t>>16&15|64]+ri[t>>24&255]+"-"+ri[e&63|128]+ri[e>>8&255]+"-"+ri[e>>16&255]+ri[e>>24&255]+ri[n&255]+ri[n>>8&255]+ri[n>>16&255]+ri[n>>24&255]).toLowerCase()}function Ge(i,t,e){return Math.max(t,Math.min(e,i))}function hd(i,t){return(i%t+t)%t}function K0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function J0(i,t,e){return i!==t?(e-i)/(t-i):0}function _o(i,t,e){return(1-e)*i+e*t}function $0(i,t,e,n){return _o(i,t,1-Math.exp(-e*n))}function j0(i,t=1){return t-Math.abs(hd(i,t*2)-t)}function Q0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function tg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function eg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ng(i,t){return i+Math.random()*(t-i)}function ig(i){return i*(.5-Math.random())}function sg(i){i!==void 0&&(Bf=i);let t=Bf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function rg(i){return i*xo}function ag(i){return i*Ea}function og(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function lg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ud(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function cg(i,t,e,n,s){let r=Math.cos,o=Math.sin,l=r(e/2),h=o(e/2),u=r((t+n)/2),f=o((t+n)/2),g=r((t-n)/2),m=o((t-n)/2),d=r((n-t)/2),y=o((n-t)/2);switch(s){case"XYX":i.set(l*f,h*g,h*m,l*u);break;case"YZY":i.set(h*m,l*f,h*g,l*u);break;case"ZXZ":i.set(h*g,h*m,l*f,l*u);break;case"XZX":i.set(l*f,h*y,h*d,l*u);break;case"YXY":i.set(h*d,l*f,h*y,l*u);break;case"ZYZ":i.set(h*y,h*d,l*f,l*u);break;default:Re("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function dd(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jp(i,t){if(t.constructor===Float32Array)return i;let e=dd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Qp(i,t){if(t.constructor===Float32Array)return i;let e=dd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var fd={DEG2RAD:xo,RAD2DEG:Ea,generateUUID:Ua,clamp:Ge,euclideanModulo:hd,mapLinear:K0,inverseLerp:J0,lerp:_o,damp:$0,pingpong:j0,smoothstep:Q0,smootherstep:tg,randInt:eg,randFloat:ng,randFloatSpread:ig,seededRandom:sg,degToRad:rg,radToDeg:ag,isPowerOfTwo:og,ceilPowerOfTwo:lg,floorPowerOfTwo:ud,setQuaternionFromProperEuler:cg,normalize:Qp,denormalize:jp},he=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ge(this.x,t.x,e.x),this.y=Ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ge(this.x,t,e),this.y=Ge(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ti=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,l){let h=n[s+0],u=n[s+1],f=n[s+2],g=n[s+3],m=r[o+0],d=r[o+1],y=r[o+2],S=r[o+3];if(g!==S||h!==m||u!==d||f!==y){let _=h*m+u*d+f*y+g*S;_<0&&(m=-m,d=-d,y=-y,S=-S,_=-_);let x=1-l;if(_<.9995){let T=Math.acos(_),O=Math.sin(T);x=Math.sin(x*T)/O,l=Math.sin(l*T)/O,h=h*x+m*l,u=u*x+d*l,f=f*x+y*l,g=g*x+S*l}else{h=h*x+m*l,u=u*x+d*l,f=f*x+y*l,g=g*x+S*l;let T=1/Math.sqrt(h*h+u*u+f*f+g*g);h*=T,u*=T,f*=T,g*=T}}t[e]=h,t[e+1]=u,t[e+2]=f,t[e+3]=g}static multiplyQuaternionsFlat(t,e,n,s,r,o){let l=n[s],h=n[s+1],u=n[s+2],f=n[s+3],g=r[o],m=r[o+1],d=r[o+2],y=r[o+3];return t[e]=l*y+f*g+h*d-u*m,t[e+1]=h*y+f*m+u*g-l*d,t[e+2]=u*y+f*d+l*m-h*g,t[e+3]=f*y-l*g-h*m-u*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,l=Math.cos,h=Math.sin,u=l(n/2),f=l(s/2),g=l(r/2),m=h(n/2),d=h(s/2),y=h(r/2);switch(o){case"XYZ":this._x=m*f*g+u*d*y,this._y=u*d*g-m*f*y,this._z=u*f*y+m*d*g,this._w=u*f*g-m*d*y;break;case"YXZ":this._x=m*f*g+u*d*y,this._y=u*d*g-m*f*y,this._z=u*f*y-m*d*g,this._w=u*f*g+m*d*y;break;case"ZXY":this._x=m*f*g-u*d*y,this._y=u*d*g+m*f*y,this._z=u*f*y+m*d*g,this._w=u*f*g-m*d*y;break;case"ZYX":this._x=m*f*g-u*d*y,this._y=u*d*g+m*f*y,this._z=u*f*y-m*d*g,this._w=u*f*g+m*d*y;break;case"YZX":this._x=m*f*g+u*d*y,this._y=u*d*g+m*f*y,this._z=u*f*y-m*d*g,this._w=u*f*g-m*d*y;break;case"XZY":this._x=m*f*g-u*d*y,this._y=u*d*g-m*f*y,this._z=u*f*y+m*d*g,this._w=u*f*g+m*d*y;break;default:Re("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],l=e[5],h=e[9],u=e[2],f=e[6],g=e[10],m=n+l+g;if(m>0){let d=.5/Math.sqrt(m+1);this._w=.25/d,this._x=(f-h)*d,this._y=(r-u)*d,this._z=(o-s)*d}else if(n>l&&n>g){let d=2*Math.sqrt(1+n-l-g);this._w=(f-h)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+u)/d}else if(l>g){let d=2*Math.sqrt(1+l-n-g);this._w=(r-u)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(h+f)/d}else{let d=2*Math.sqrt(1+g-n-l);this._w=(o-s)/d,this._x=(r+u)/d,this._y=(h+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ge(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=e._x,h=e._y,u=e._z,f=e._w;return this._x=n*f+o*l+s*u-r*h,this._y=s*f+o*h+r*l-n*u,this._z=r*f+o*u+n*h-s*l,this._w=o*f-n*l-s*h-r*u,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let h=1-e;if(l<.9995){let u=Math.acos(l),f=Math.sin(u);h=Math.sin(h*u)/f,e=Math.sin(e*u)/f,this._x=this._x*h+n*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+o*e,this._onChangeCallback()}else this._x=this._x*h+n*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,l=t.z,h=t.w,u=2*(o*s-l*n),f=2*(l*e-r*s),g=2*(r*n-o*e);return this.x=e+h*u+o*g-l*f,this.y=n+h*f+l*u-r*g,this.z=s+h*g+r*f-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ge(this.x,t.x,e.x),this.y=Ge(this.y,t.y,e.y),this.z=Ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ge(this.x,t,e),this.y=Ge(this.y,t,e),this.z=Ge(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,l=e.y,h=e.z;return this.x=s*h-r*l,this.y=r*o-n*h,this.z=n*l-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ou.copy(this).projectOnVector(t),this.sub(ou)}reflect(t){return this.sub(ou.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ou=new Y,kf=new Ti,Oe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,l,h,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,h,u)}set(t,e,n,s,r,o,l,h,u){let f=this.elements;return f[0]=t,f[1]=s,f[2]=l,f[3]=e,f[4]=r,f[5]=h,f[6]=n,f[7]=o,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[3],h=n[6],u=n[1],f=n[4],g=n[7],m=n[2],d=n[5],y=n[8],S=s[0],_=s[3],x=s[6],T=s[1],O=s[4],A=s[7],z=s[2],k=s[5],v=s[8];return r[0]=o*S+l*T+h*z,r[3]=o*_+l*O+h*k,r[6]=o*x+l*A+h*v,r[1]=u*S+f*T+g*z,r[4]=u*_+f*O+g*k,r[7]=u*x+f*A+g*v,r[2]=m*S+d*T+y*z,r[5]=m*_+d*O+y*k,r[8]=m*x+d*A+y*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],h=t[6],u=t[7],f=t[8];return e*o*f-e*l*u-n*r*f+n*l*h+s*r*u-s*o*h}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],h=t[6],u=t[7],f=t[8],g=f*o-l*u,m=l*h-f*r,d=u*r-o*h,y=e*g+n*m+s*d;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/y;return t[0]=g*S,t[1]=(s*u-f*n)*S,t[2]=(l*n-s*o)*S,t[3]=m*S,t[4]=(f*e-s*h)*S,t[5]=(s*r-l*e)*S,t[6]=d*S,t[7]=(n*h-u*e)*S,t[8]=(o*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,l){let h=Math.cos(r),u=Math.sin(r);return this.set(n*h,n*u,-n*(h*o+u*l)+o+t,-s*u,s*h,-s*(-u*o+h*l)+l+e,0,0,1),this}scale(t,e){return go("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lu.makeScale(t,e)),this}rotate(t){return go("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lu.makeRotation(-t)),this}translate(t,e){return go("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},lu=new Oe,Hf=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zf=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hg(){let i={enabled:!0,workingColorSpace:bo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===cn&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===cn&&(s.r=ya(s.r),s.g=ya(s.g),s.b=ya(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hs?So:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[bo]:{primaries:t,whitePoint:n,transfer:So,toXYZ:Hf,fromXYZ:zf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:t,whitePoint:n,transfer:cn,toXYZ:Hf,fromXYZ:zf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}var $e=hg();function Cs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ya(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ra,ic=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ra===void 0&&(ra=Eo("canvas")),ra.width=t.width,ra.height=t.height;let s=ra.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ra}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Eo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Cs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Cs(e[n]/255)*255):e[n]=Cs(e[n]);return{data:e,width:t.width,height:t.height}}else return Re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ug=0,wa=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=Ua(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(cu(s[o].image)):r.push(cu(s[o]))}else r=cu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function cu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ic.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Re("Texture: Unable to serialize Texture."),{})}var dg=0,hu=new Y,ei=class i extends Ji{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=os,s=os,r=ti,o=Bs,l=Ii,h=_i,u=i.DEFAULT_ANISOTROPY,f=Hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=Ua(),this.name="",this.source=new wa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=h,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hu).x}get height(){return this.source.getSize(hu).y}get depth(){return this.source.getSize(hu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Re(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Re(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ju)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ma:t.x=t.x-Math.floor(t.x);break;case os:t.x=t.x<0?0:1;break;case ec:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ma:t.y=t.y-Math.floor(t.y);break;case os:t.y=t.y<0?0:1;break;case ec:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ei.DEFAULT_IMAGE=null;ei.DEFAULT_MAPPING=ju;ei.DEFAULT_ANISOTROPY=1;var yn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,h=t.elements,u=h[0],f=h[4],g=h[8],m=h[1],d=h[5],y=h[9],S=h[2],_=h[6],x=h[10];if(Math.abs(f-m)<.01&&Math.abs(g-S)<.01&&Math.abs(y-_)<.01){if(Math.abs(f+m)<.1&&Math.abs(g+S)<.1&&Math.abs(y+_)<.1&&Math.abs(u+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let O=(u+1)/2,A=(d+1)/2,z=(x+1)/2,k=(f+m)/4,v=(g+S)/4,C=(y+_)/4;return O>A&&O>z?O<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(O),s=k/n,r=v/n):A>z?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=k/s,r=C/s):z<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(z),n=v/r,s=C/r),this.set(n,s,r,e),this}let T=Math.sqrt((_-y)*(_-y)+(g-S)*(g-S)+(m-f)*(m-f));return Math.abs(T)<.001&&(T=1),this.x=(_-y)/T,this.y=(g-S)/T,this.z=(m-f)/T,this.w=Math.acos((u+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ge(this.x,t.x,e.x),this.y=Ge(this.y,t.y,e.y),this.z=Ge(this.z,t.z,e.z),this.w=Ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ge(this.x,t,e),this.y=Ge(this.y,t,e),this.z=Ge(this.z,t,e),this.w=Ge(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sc=class extends Ji{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new yn(0,0,t,e),this.scissorTest=!1,this.viewport=new yn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ei({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ti,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new wa(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},di=class extends sc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},wo=class extends ei{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var rc=class extends ei{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var nn=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,l,h,u,f,g,m,d,y,S,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,h,u,f,g,m,d,y,S,_)}set(t,e,n,s,r,o,l,h,u,f,g,m,d,y,S,_){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=l,x[13]=h,x[2]=u,x[6]=f,x[10]=g,x[14]=m,x[3]=d,x[7]=y,x[11]=S,x[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/aa.setFromMatrixColumn(t,0).length(),r=1/aa.setFromMatrixColumn(t,1).length(),o=1/aa.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),l=Math.sin(n),h=Math.cos(s),u=Math.sin(s),f=Math.cos(r),g=Math.sin(r);if(t.order==="XYZ"){let m=o*f,d=o*g,y=l*f,S=l*g;e[0]=h*f,e[4]=-h*g,e[8]=u,e[1]=d+y*u,e[5]=m-S*u,e[9]=-l*h,e[2]=S-m*u,e[6]=y+d*u,e[10]=o*h}else if(t.order==="YXZ"){let m=h*f,d=h*g,y=u*f,S=u*g;e[0]=m+S*l,e[4]=y*l-d,e[8]=o*u,e[1]=o*g,e[5]=o*f,e[9]=-l,e[2]=d*l-y,e[6]=S+m*l,e[10]=o*h}else if(t.order==="ZXY"){let m=h*f,d=h*g,y=u*f,S=u*g;e[0]=m-S*l,e[4]=-o*g,e[8]=y+d*l,e[1]=d+y*l,e[5]=o*f,e[9]=S-m*l,e[2]=-o*u,e[6]=l,e[10]=o*h}else if(t.order==="ZYX"){let m=o*f,d=o*g,y=l*f,S=l*g;e[0]=h*f,e[4]=y*u-d,e[8]=m*u+S,e[1]=h*g,e[5]=S*u+m,e[9]=d*u-y,e[2]=-u,e[6]=l*h,e[10]=o*h}else if(t.order==="YZX"){let m=o*h,d=o*u,y=l*h,S=l*u;e[0]=h*f,e[4]=S-m*g,e[8]=y*g+d,e[1]=g,e[5]=o*f,e[9]=-l*f,e[2]=-u*f,e[6]=d*g+y,e[10]=m-S*g}else if(t.order==="XZY"){let m=o*h,d=o*u,y=l*h,S=l*u;e[0]=h*f,e[4]=-g,e[8]=u*f,e[1]=m*g+S,e[5]=o*f,e[9]=d*g-y,e[2]=y*g-d,e[6]=l*f,e[10]=S*g+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fg,t,pg)}lookAt(t,e,n){let s=this.elements;return bi.subVectors(t,e),bi.lengthSq()===0&&(bi.z=1),bi.normalize(),sr.crossVectors(n,bi),sr.lengthSq()===0&&(Math.abs(n.z)===1?bi.x+=1e-4:bi.z+=1e-4,bi.normalize(),sr.crossVectors(n,bi)),sr.normalize(),Sl.crossVectors(bi,sr),s[0]=sr.x,s[4]=Sl.x,s[8]=bi.x,s[1]=sr.y,s[5]=Sl.y,s[9]=bi.y,s[2]=sr.z,s[6]=Sl.z,s[10]=bi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[4],h=n[8],u=n[12],f=n[1],g=n[5],m=n[9],d=n[13],y=n[2],S=n[6],_=n[10],x=n[14],T=n[3],O=n[7],A=n[11],z=n[15],k=s[0],v=s[4],C=s[8],K=s[12],X=s[1],et=s[5],$=s[9],rt=s[13],J=s[2],dt=s[6],_t=s[10],ft=s[14],Pt=s[3],pt=s[7],wt=s[11],Ct=s[15];return r[0]=o*k+l*X+h*J+u*Pt,r[4]=o*v+l*et+h*dt+u*pt,r[8]=o*C+l*$+h*_t+u*wt,r[12]=o*K+l*rt+h*ft+u*Ct,r[1]=f*k+g*X+m*J+d*Pt,r[5]=f*v+g*et+m*dt+d*pt,r[9]=f*C+g*$+m*_t+d*wt,r[13]=f*K+g*rt+m*ft+d*Ct,r[2]=y*k+S*X+_*J+x*Pt,r[6]=y*v+S*et+_*dt+x*pt,r[10]=y*C+S*$+_*_t+x*wt,r[14]=y*K+S*rt+_*ft+x*Ct,r[3]=T*k+O*X+A*J+z*Pt,r[7]=T*v+O*et+A*dt+z*pt,r[11]=T*C+O*$+A*_t+z*wt,r[15]=T*K+O*rt+A*ft+z*Ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],l=t[5],h=t[9],u=t[13],f=t[2],g=t[6],m=t[10],d=t[14],y=t[3],S=t[7],_=t[11],x=t[15],T=h*d-u*m,O=l*d-u*g,A=l*m-h*g,z=o*d-u*f,k=o*m-h*f,v=o*g-l*f;return e*(S*T-_*O+x*A)-n*(y*T-_*z+x*k)+s*(y*O-S*z+x*v)-r*(y*A-S*k+_*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],l=t[9],h=t[2],u=t[6],f=t[10];return e*(o*f-l*u)-n*(r*f-l*h)+s*(r*u-o*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],h=t[6],u=t[7],f=t[8],g=t[9],m=t[10],d=t[11],y=t[12],S=t[13],_=t[14],x=t[15],T=e*l-n*o,O=e*h-s*o,A=e*u-r*o,z=n*h-s*l,k=n*u-r*l,v=s*u-r*h,C=f*S-g*y,K=f*_-m*y,X=f*x-d*y,et=g*_-m*S,$=g*x-d*S,rt=m*x-d*_,J=T*rt-O*$+A*et+z*X-k*K+v*C;if(J===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let dt=1/J;return t[0]=(l*rt-h*$+u*et)*dt,t[1]=(s*$-n*rt-r*et)*dt,t[2]=(S*v-_*k+x*z)*dt,t[3]=(m*k-g*v-d*z)*dt,t[4]=(h*X-o*rt-u*K)*dt,t[5]=(e*rt-s*X+r*K)*dt,t[6]=(_*A-y*v-x*O)*dt,t[7]=(f*v-m*A+d*O)*dt,t[8]=(o*$-l*X+u*C)*dt,t[9]=(n*X-e*$-r*C)*dt,t[10]=(y*k-S*A+x*T)*dt,t[11]=(g*A-f*k-d*T)*dt,t[12]=(l*K-o*et-h*C)*dt,t[13]=(e*et-n*K+s*C)*dt,t[14]=(S*O-y*z-_*T)*dt,t[15]=(f*z-g*O+m*T)*dt,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,l=t.y,h=t.z,u=r*o,f=r*l;return this.set(u*o+n,u*l-s*h,u*h+s*l,0,u*l+s*h,f*l+n,f*h-s*o,0,u*h-s*l,f*h+s*o,r*h*h+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,l=e._z,h=e._w,u=r+r,f=o+o,g=l+l,m=r*u,d=r*f,y=r*g,S=o*f,_=o*g,x=l*g,T=h*u,O=h*f,A=h*g,z=n.x,k=n.y,v=n.z;return s[0]=(1-(S+x))*z,s[1]=(d+A)*z,s[2]=(y-O)*z,s[3]=0,s[4]=(d-A)*k,s[5]=(1-(m+x))*k,s[6]=(_+T)*k,s[7]=0,s[8]=(y+O)*v,s[9]=(_-T)*v,s[10]=(1-(m+S))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=aa.set(s[0],s[1],s[2]).length(),l=aa.set(s[4],s[5],s[6]).length(),h=aa.set(s[8],s[9],s[10]).length();r<0&&(o=-o),qi.copy(this);let u=1/o,f=1/l,g=1/h;return qi.elements[0]*=u,qi.elements[1]*=u,qi.elements[2]*=u,qi.elements[4]*=f,qi.elements[5]*=f,qi.elements[6]*=f,qi.elements[8]*=g,qi.elements[9]*=g,qi.elements[10]*=g,e.setFromRotationMatrix(qi),n.x=o,n.y=l,n.z=h,this}makePerspective(t,e,n,s,r,o,l=Ni,h=!1){let u=this.elements,f=2*r/(e-t),g=2*r/(n-s),m=(e+t)/(e-t),d=(n+s)/(n-s),y,S;if(h)y=r/(o-r),S=o*r/(o-r);else if(l===Ni)y=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(l===ba)y=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=f,u[4]=0,u[8]=m,u[12]=0,u[1]=0,u[5]=g,u[9]=d,u[13]=0,u[2]=0,u[6]=0,u[10]=y,u[14]=S,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,s,r,o,l=Ni,h=!1){let u=this.elements,f=2/(e-t),g=2/(n-s),m=-(e+t)/(e-t),d=-(n+s)/(n-s),y,S;if(h)y=1/(o-r),S=o/(o-r);else if(l===Ni)y=-2/(o-r),S=-(o+r)/(o-r);else if(l===ba)y=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=f,u[4]=0,u[8]=0,u[12]=m,u[1]=0,u[5]=g,u[9]=0,u[13]=d,u[2]=0,u[6]=0,u[10]=y,u[14]=S,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},aa=new Y,qi=new nn,fg=new Y(0,0,0),pg=new Y(1,1,1),sr=new Y,Sl=new Y,bi=new Y,Gf=new nn,Vf=new Ti,Is=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],l=s[8],h=s[1],u=s[5],f=s[9],g=s[2],m=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(h,u)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-g,d),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Ge(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(m,d),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Ge(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,u),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:Re("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vf.setFromEuler(this),this.setFromQuaternion(Vf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Is.DEFAULT_ORDER="XYZ";var Ta=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},mg=0,Wf=new Y,oa=new Ti,Ss=new nn,El=new Y,lo=new Y,gg=new Y,xg=new Ti,Xf=new Y(1,0,0),qf=new Y(0,1,0),Yf=new Y(0,0,1),Zf={type:"added"},_g={type:"removed"},la={type:"childadded",child:null},uu={type:"childremoved",child:null},Hn=class i extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=Ua(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Y,e=new Is,n=new Ti,s=new Y(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nn},normalMatrix:{value:new Oe}}),this.matrix=new nn,this.matrixWorld=new nn,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return oa.setFromAxisAngle(t,e),this.quaternion.multiply(oa),this}rotateOnWorldAxis(t,e){return oa.setFromAxisAngle(t,e),this.quaternion.premultiply(oa),this}rotateX(t){return this.rotateOnAxis(Xf,t)}rotateY(t){return this.rotateOnAxis(qf,t)}rotateZ(t){return this.rotateOnAxis(Yf,t)}translateOnAxis(t,e){return Wf.copy(t).applyQuaternion(this.quaternion),this.position.add(Wf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xf,t)}translateY(t){return this.translateOnAxis(qf,t)}translateZ(t){return this.translateOnAxis(Yf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ss.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?El.copy(t):El.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ss.lookAt(lo,El,this.up):Ss.lookAt(El,lo,this.up),this.quaternion.setFromRotationMatrix(Ss),s&&(Ss.extractRotation(s.matrixWorld),oa.setFromRotationMatrix(Ss),this.quaternion.premultiply(oa.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Fe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zf),la.child=t,this.dispatchEvent(la),la.child=null):Fe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_g),uu.child=t,this.dispatchEvent(uu),uu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ss.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ss.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ss),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zf),la.child=t,this.dispatchEvent(la),la.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,t,gg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,xg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,h){return l[h.uuid]===void 0&&(l[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let h=l.shapes;if(Array.isArray(h))for(let u=0,f=h.length;u<f;u++){let g=h[u];r(t.shapes,g)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let h=0,u=this.material.length;h<u;h++)l.push(r(t.materials,this.material[h]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let h=this.animations[l];s.animations.push(r(t.animations,h))}}if(e){let l=o(t.geometries),h=o(t.materials),u=o(t.textures),f=o(t.images),g=o(t.shapes),m=o(t.skeletons),d=o(t.animations),y=o(t.nodes);l.length>0&&(n.geometries=l),h.length>0&&(n.materials=h),u.length>0&&(n.textures=u),f.length>0&&(n.images=f),g.length>0&&(n.shapes=g),m.length>0&&(n.skeletons=m),d.length>0&&(n.animations=d),y.length>0&&(n.nodes=y)}return n.object=s,n;function o(l){let h=[];for(let u in l){let f=l[u];delete f.metadata,h.push(f)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Hn.DEFAULT_UP=new Y(0,1,0);Hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wi=class extends Hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},yg={type:"move"},Aa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,l=this._targetRay,h=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){o=!0;for(let S of t.hand.values()){let _=e.getJointPose(S,n),x=this._getHandJoint(u,S);_!==null&&(x.matrix.fromArray(_.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=_.radius),x.visible=_!==null}let f=u.joints["index-finger-tip"],g=u.joints["thumb-tip"],m=f.position.distanceTo(g.position),d=.02,y=.005;u.inputState.pinching&&m>d+y?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&m<=d-y&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(yg)))}return l!==null&&(l.visible=s!==null),h!==null&&(h.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new wi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},tm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rr={h:0,s:0,l:0},wl={h:0,s:0,l:0};function du(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ne=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$e.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=$e.workingColorSpace){return this.r=t,this.g=e,this.b=n,$e.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=$e.workingColorSpace){if(t=hd(t,1),e=Ge(e,0,1),n=Ge(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=du(o,r,t+1/3),this.g=du(o,r,t),this.b=du(o,r,t-1/3)}return $e.colorSpaceToWorking(this,s),this}setStyle(t,e=en){function n(r){r!==void 0&&parseFloat(r)<1&&Re("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Re("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Re("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let n=tm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Re("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}copyLinearToSRGB(t){return this.r=ya(t.r),this.g=ya(t.g),this.b=ya(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return $e.workingToColorSpace(ai.copy(this),t),Math.round(Ge(ai.r*255,0,255))*65536+Math.round(Ge(ai.g*255,0,255))*256+Math.round(Ge(ai.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$e.workingColorSpace){$e.workingToColorSpace(ai.copy(this),e);let n=ai.r,s=ai.g,r=ai.b,o=Math.max(n,s,r),l=Math.min(n,s,r),h,u,f=(l+o)/2;if(l===o)h=0,u=0;else{let g=o-l;switch(u=f<=.5?g/(o+l):g/(2-o-l),o){case n:h=(s-r)/g+(s<r?6:0);break;case s:h=(r-n)/g+2;break;case r:h=(n-s)/g+4;break}h/=6}return t.h=h,t.s=u,t.l=f,t}getRGB(t,e=$e.workingColorSpace){return $e.workingToColorSpace(ai.copy(this),e),t.r=ai.r,t.g=ai.g,t.b=ai.b,t}getStyle(t=en){$e.workingToColorSpace(ai.copy(this),t);let e=ai.r,n=ai.g,s=ai.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(rr),this.setHSL(rr.h+t,rr.s+e,rr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(rr),t.getHSL(wl);let n=_o(rr.h,wl.h,e),s=_o(rr.s,wl.s,e),r=_o(rr.l,wl.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ai=new Ne;Ne.NAMES=tm;var Ra=class extends Hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Is,this.environmentIntensity=1,this.environmentRotation=new Is,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Yi=new Y,Es=new Y,fu=new Y,ws=new Y,ca=new Y,ha=new Y,Kf=new Y,pu=new Y,mu=new Y,gu=new Y,xu=new yn,_u=new yn,yu=new yn,cr=class i{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Yi.subVectors(t,e),s.cross(Yi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Yi.subVectors(s,e),Es.subVectors(n,e),fu.subVectors(t,e);let o=Yi.dot(Yi),l=Yi.dot(Es),h=Yi.dot(fu),u=Es.dot(Es),f=Es.dot(fu),g=o*u-l*l;if(g===0)return r.set(0,0,0),null;let m=1/g,d=(u*h-l*f)*m,y=(o*f-l*h)*m;return r.set(1-d-y,y,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ws)===null?!1:ws.x>=0&&ws.y>=0&&ws.x+ws.y<=1}static getInterpolation(t,e,n,s,r,o,l,h){return this.getBarycoord(t,e,n,s,ws)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,ws.x),h.addScaledVector(o,ws.y),h.addScaledVector(l,ws.z),h)}static getInterpolatedAttribute(t,e,n,s,r,o){return xu.setScalar(0),_u.setScalar(0),yu.setScalar(0),xu.fromBufferAttribute(t,e),_u.fromBufferAttribute(t,n),yu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(xu,r.x),o.addScaledVector(_u,r.y),o.addScaledVector(yu,r.z),o}static isFrontFacing(t,e,n,s){return Yi.subVectors(n,e),Es.subVectors(t,e),Yi.cross(Es).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yi.subVectors(this.c,this.b),Es.subVectors(this.a,this.b),Yi.cross(Es).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,l;ca.subVectors(s,n),ha.subVectors(r,n),pu.subVectors(t,n);let h=ca.dot(pu),u=ha.dot(pu);if(h<=0&&u<=0)return e.copy(n);mu.subVectors(t,s);let f=ca.dot(mu),g=ha.dot(mu);if(f>=0&&g<=f)return e.copy(s);let m=h*g-f*u;if(m<=0&&h>=0&&f<=0&&h-f>0)return o=h/(h-f),e.copy(n).addScaledVector(ca,o);gu.subVectors(t,r);let d=ca.dot(gu),y=ha.dot(gu);if(y>=0&&d<=y)return e.copy(r);let S=d*u-h*y;if(S<=0&&u>=0&&y<=0)return l=u/(u-y),e.copy(n).addScaledVector(ha,l);let _=f*y-d*g;if(_<=0&&g-f>=0&&d-y>=0)return Kf.subVectors(r,s),l=(g-f)/(g-f+(d-y)),e.copy(s).addScaledVector(Kf,l);let x=1/(_+S+m);return o=S*x,l=m*x,e.copy(n).addScaledVector(ca,o).addScaledVector(ha,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ls=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Zi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Zi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Zi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,Zi):Zi.fromBufferAttribute(r,o),Zi.applyMatrix4(t.matrixWorld),this.expandByPoint(Zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Tl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Tl.copy(n.boundingBox)),Tl.applyMatrix4(t.matrixWorld),this.union(Tl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Zi),Zi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(co),Al.subVectors(this.max,co),ua.subVectors(t.a,co),da.subVectors(t.b,co),fa.subVectors(t.c,co),ar.subVectors(da,ua),or.subVectors(fa,da),Nr.subVectors(ua,fa);let e=[0,-ar.z,ar.y,0,-or.z,or.y,0,-Nr.z,Nr.y,ar.z,0,-ar.x,or.z,0,-or.x,Nr.z,0,-Nr.x,-ar.y,ar.x,0,-or.y,or.x,0,-Nr.y,Nr.x,0];return!vu(e,ua,da,fa,Al)||(e=[1,0,0,0,1,0,0,0,1],!vu(e,ua,da,fa,Al))?!1:(Rl.crossVectors(ar,or),e=[Rl.x,Rl.y,Rl.z],vu(e,ua,da,fa,Al))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ts),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ts=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Zi=new Y,Tl=new ls,ua=new Y,da=new Y,fa=new Y,ar=new Y,or=new Y,Nr=new Y,co=new Y,Al=new Y,Rl=new Y,Dr=new Y;function vu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Dr.fromArray(i,r);let l=s.x*Math.abs(Dr.x)+s.y*Math.abs(Dr.y)+s.z*Math.abs(Dr.z),h=t.dot(Dr),u=e.dot(Dr),f=n.dot(Dr);if(Math.max(-Math.max(h,u,f),Math.min(h,u,f))>l)return!1}return!0}var Rs=vg();function vg(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let h=0;h<256;++h){let u=h-127;u<-27?(n[h]=0,n[h|256]=32768,s[h]=24,s[h|256]=24):u<-14?(n[h]=1024>>-u-14,n[h|256]=1024>>-u-14|32768,s[h]=-u-1,s[h|256]=-u-1):u<=15?(n[h]=u+15<<10,n[h|256]=u+15<<10|32768,s[h]=13,s[h|256]=13):u<128?(n[h]=31744,n[h|256]=64512,s[h]=24,s[h|256]=24):(n[h]=31744,n[h|256]=64512,s[h]=13,s[h|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),l=new Uint32Array(64);for(let h=1;h<1024;++h){let u=h<<13,f=0;for(;!(u&8388608);)u<<=1,f-=8388608;u&=-8388609,f+=947912704,r[h]=u|f}for(let h=1024;h<2048;++h)r[h]=939524096+(h-1024<<13);for(let h=1;h<31;++h)o[h]=h<<23;o[31]=1199570944,o[32]=2147483648;for(let h=33;h<63;++h)o[h]=2147483648+(h-32<<23);o[63]=3347054592;for(let h=1;h<64;++h)h!==32&&(l[h]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:l}}function Mg(i){Math.abs(i)>65504&&Re("DataUtils.toHalfFloat(): Value out of range."),i=Ge(i,-65504,65504),Rs.floatView[0]=i;let t=Rs.uint32View[0],e=t>>23&511;return Rs.baseTable[e]+((t&8388607)>>Rs.shiftTable[e])}function bg(i){let t=i>>10;return Rs.uint32View[0]=Rs.mantissaTable[Rs.offsetTable[t]+(i&1023)]+Rs.exponentTable[t],Rs.floatView[0]}var To=class{static toHalfFloat(t){return Mg(t)}static fromHalfFloat(t){return bg(t)}},Nn=new Y,Cl=new he,Sg=0,Ki=class extends Ji{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Yp,this.updateRanges=[],this.gpuType=fi,this.version=0,this._normalizationScale=t!==void 0?dd(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Cl.fromBufferAttribute(this,e),Cl.applyMatrix3(t),this.setXY(e,Cl.x,Cl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyMatrix3(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyMatrix4(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyNormalMatrix(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.transformDirection(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):jp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Qp(t,this.array)}};var Ao=class extends Ki{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ro=class extends Ki{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var He=class extends Ki{constructor(t,e,n){super(new Float32Array(t),e,n)}},Eg=new ls,ho=new Y,Mu=new Y,Ls=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Eg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ho.subVectors(t,this.center);let e=ho.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ho,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ho.copy(t.center).add(Mu)),this.expandByPoint(ho.copy(t.center).sub(Mu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},wg=0,Li=new nn,bu=new Hn,pa=new Y,Si=new ls,uo=new ls,Yn=new Y,En=class i extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=Ua(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Y0(t)?Ro:Ao)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Oe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Li.makeRotationFromQuaternion(t),this.applyMatrix4(Li),this}rotateX(t){return Li.makeRotationX(t),this.applyMatrix4(Li),this}rotateY(t){return Li.makeRotationY(t),this.applyMatrix4(Li),this}rotateZ(t){return Li.makeRotationZ(t),this.applyMatrix4(Li),this}translate(t,e,n){return Li.makeTranslation(t,e,n),this.applyMatrix4(Li),this}scale(t,e,n){return Li.makeScale(t,e,n),this.applyMatrix4(Li),this}lookAt(t){return bu.lookAt(t),bu.updateMatrix(),this.applyMatrix4(bu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pa).negate(),this.translate(pa.x,pa.y,pa.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new He(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ls);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Si.setFromBufferAttribute(r),this.morphTargetsRelative?(Yn.addVectors(this.boundingBox.min,Si.min),this.boundingBox.expandByPoint(Yn),Yn.addVectors(this.boundingBox.max,Si.max),this.boundingBox.expandByPoint(Yn)):(this.boundingBox.expandByPoint(Si.min),this.boundingBox.expandByPoint(Si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ls);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let n=this.boundingSphere.center;if(Si.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let l=e[r];uo.setFromBufferAttribute(l),this.morphTargetsRelative?(Yn.addVectors(Si.min,uo.min),Si.expandByPoint(Yn),Yn.addVectors(Si.max,uo.max),Si.expandByPoint(Yn)):(Si.expandByPoint(uo.min),Si.expandByPoint(uo.max))}Si.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Yn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Yn));if(e)for(let r=0,o=e.length;r<o;r++){let l=e[r],h=this.morphTargetsRelative;for(let u=0,f=l.count;u<f;u++)Yn.fromBufferAttribute(l,u),h&&(pa.fromBufferAttribute(t,u),Yn.add(pa)),s=Math.max(s,n.distanceToSquared(Yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ki(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],h=[],u=new Uint8Array(n.count);for(let K=0;K<n.count;K++)l[K]=new Y,h[K]=new Y;let f=new Y,g=new Y,m=new Y,d=new he,y=new he,S=new he,_=new Y,x=new Y;function T(K,X,et){u[K]=u[X]=u[et]=1,f.fromBufferAttribute(n,K),g.fromBufferAttribute(n,X),m.fromBufferAttribute(n,et),d.fromBufferAttribute(r,K),y.fromBufferAttribute(r,X),S.fromBufferAttribute(r,et),g.sub(f),m.sub(f),y.sub(d),S.sub(d);let $=1/(y.x*S.y-S.x*y.y);isFinite($)&&(_.copy(g).multiplyScalar(S.y).addScaledVector(m,-y.y).multiplyScalar($),x.copy(m).multiplyScalar(y.x).addScaledVector(g,-S.x).multiplyScalar($),l[K].add(_),l[X].add(_),l[et].add(_),h[K].add(x),h[X].add(x),h[et].add(x))}let O=this.groups;O.length===0&&(O=[{start:0,count:t.count}]);for(let K=0,X=O.length;K<X;++K){let et=O[K],$=et.start,rt=et.count;for(let J=$,dt=$+rt;J<dt;J+=3)T(t.getX(J+0),t.getX(J+1),t.getX(J+2))}let A=new Y,z=new Y,k=new Y,v=new Y;function C(K){k.fromBufferAttribute(s,K),v.copy(k);let X=l[K];A.copy(X),A.sub(k.multiplyScalar(k.dot(X))).normalize(),z.crossVectors(v,X);let $=z.dot(h[K])<0?-1:1;o.setXYZW(K,A.x,A.y,A.z,$)}for(let K=0,X=n.count;K<X;++K)u[K]&&C(K);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ki(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,d=n.count;m<d;m++)n.setXYZ(m,0,0,0);let s=new Y,r=new Y,o=new Y,l=new Y,h=new Y,u=new Y,f=new Y,g=new Y;if(t)for(let m=0,d=t.count;m<d;m+=3){let y=t.getX(m+0),S=t.getX(m+1),_=t.getX(m+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,S),o.fromBufferAttribute(e,_),f.subVectors(o,r),g.subVectors(s,r),f.cross(g),l.fromBufferAttribute(n,y),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,_),l.add(f),h.add(f),u.add(f),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(S,h.x,h.y,h.z),n.setXYZ(_,u.x,u.y,u.z)}else for(let m=0,d=e.count;m<d;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),o.fromBufferAttribute(e,m+2),f.subVectors(o,r),g.subVectors(s,r),f.cross(g),n.setXYZ(m+0,f.x,f.y,f.z),n.setXYZ(m+1,f.x,f.y,f.z),n.setXYZ(m+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Yn.fromBufferAttribute(t,e),Yn.normalize(),t.setXYZ(e,Yn.x,Yn.y,Yn.z)}toNonIndexed(){function t(l,h){let u=l.array,f=l.itemSize,g=l.normalized,m=new u.constructor(h.length*f),d=0,y=0;for(let S=0,_=h.length;S<_;S++){l.isInterleavedBufferAttribute?d=h[S]*l.data.stride+l.offset:d=h[S]*f;for(let x=0;x<f;x++)m[y++]=u[d++]}return new Ki(m,f,g)}if(this.index===null)return Re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let h=s[l],u=t(h,n);e.setAttribute(l,u)}let r=this.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,g=u.length;f<g;f++){let m=u[f],d=t(m,n);h.push(d)}e.morphAttributes[l]=h}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let u in h)h[u]!==void 0&&(t[u]=h[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let h in n){let u=n[h];t.data.attributes[h]=u.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let u=this.morphAttributes[h],f=[];for(let g=0,m=u.length;g<m;g++){let d=u[g];f.push(d.toJSON(t.data))}f.length>0&&(s[h]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let u in s){let f=s[u];this.setAttribute(u,f.clone(e))}let r=t.morphAttributes;for(let u in r){let f=[],g=r[u];for(let m=0,d=g.length;m<d;m++)f.push(g[m].clone(e));this.morphAttributes[u]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let u=0,f=o.length;u<f;u++){let g=o[u];this.addGroup(g.start,g.count,g.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Su=new Y,Tg=new Y,Ag=new Oe,Ei=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Su.subVectors(n,e).cross(Tg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Su),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ag.getNormalMatrix(t),s=this.coplanarPoint(Su).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Rg=0,Ns=class extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=Ua(),this.name="",this.type="Material",this.blending=Na,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vu,this.blendDst=Wu,this.blendEquation=Vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=va,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yl,this.stencilZFail=Yl,this.stencilZPass=Yl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Re(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Re(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let h=r[l];delete h.metadata,o.push(h)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ne().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ei().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new he().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new he().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var As=new Y,Eu=new Y,Pl=new Y,Il=new Y,hr=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,As)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=As.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(As.copy(this.origin).addScaledVector(this.direction,e),As.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Eu.copy(t).add(e).multiplyScalar(.5),Pl.copy(e).sub(t).normalize(),Il.copy(this.origin).sub(Eu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Pl),l=Il.dot(this.direction),h=-Il.dot(Pl),u=Il.lengthSq(),f=Math.abs(1-o*o),g,m,d,y;if(f>0)if(g=o*h-l,m=o*l-h,y=r*f,g>=0)if(m>=-y)if(m<=y){let S=1/f;g*=S,m*=S,d=g*(g+o*m+2*l)+m*(o*g+m+2*h)+u}else m=r,g=Math.max(0,-(o*m+l)),d=-g*g+m*(m+2*h)+u;else m=-r,g=Math.max(0,-(o*m+l)),d=-g*g+m*(m+2*h)+u;else m<=-y?(g=Math.max(0,-(-o*r+l)),m=g>0?-r:Math.min(Math.max(-r,-h),r),d=-g*g+m*(m+2*h)+u):m<=y?(g=0,m=Math.min(Math.max(-r,-h),r),d=m*(m+2*h)+u):(g=Math.max(0,-(o*r+l)),m=g>0?r:Math.min(Math.max(-r,-h),r),d=-g*g+m*(m+2*h)+u);else m=o>0?-r:r,g=Math.max(0,-(o*m+l)),d=-g*g+m*(m+2*h)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(Eu).addScaledVector(Pl,m),d}intersectSphere(t,e){if(t.radius<0)return null;As.subVectors(t.center,this.origin);let n=As.dot(this.direction),s=As.dot(As)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,h=n+o;return h<0?null:l<0?this.at(h,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,l,h,u=1/this.direction.x,f=1/this.direction.y,g=1/this.direction.z,m=this.origin;return u>=0?(n=(t.min.x-m.x)*u,s=(t.max.x-m.x)*u):(n=(t.max.x-m.x)*u,s=(t.min.x-m.x)*u),f>=0?(r=(t.min.y-m.y)*f,o=(t.max.y-m.y)*f):(r=(t.max.y-m.y)*f,o=(t.min.y-m.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),g>=0?(l=(t.min.z-m.z)*g,h=(t.max.z-m.z)*g):(l=(t.max.z-m.z)*g,h=(t.min.z-m.z)*g),n>h||l>s)||((l>n||n!==n)&&(n=l),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,As)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,l=this.direction,h=l.x,u=l.y,f=l.z,g=t.x-o.x,m=t.y-o.y,d=t.z-o.z,y=e.x-o.x,S=e.y-o.y,_=e.z-o.z,x=n.x-o.x,T=n.y-o.y,O=n.z-o.z,A=Math.abs(h),z=Math.abs(u),k=Math.abs(f),v,C,K,X,et,$,rt,J,dt,_t,ft,Pt;if(A>=z&&A>=k?(K=h,$=g,dt=y,Pt=x,h>=0?(v=u,C=f,X=m,et=d,rt=S,J=_,_t=T,ft=O):(v=f,C=u,X=d,et=m,rt=_,J=S,_t=O,ft=T)):z>=k?(K=u,$=m,dt=S,Pt=T,u>=0?(v=f,C=h,X=d,et=g,rt=_,J=y,_t=O,ft=x):(v=h,C=f,X=g,et=d,rt=y,J=_,_t=x,ft=O)):(K=f,$=d,dt=_,Pt=O,f>=0?(v=h,C=u,X=g,et=m,rt=y,J=S,_t=x,ft=T):(v=u,C=h,X=m,et=g,rt=S,J=y,_t=T,ft=x)),K===0)return null;let pt=v/K,wt=C/K,Ct=1/K,ie=X-pt*$,we=et-wt*$,vt=rt-pt*dt,Wt=J-wt*dt,ne=_t-pt*Pt,fe=ft-wt*Pt,qt=ne*Wt-fe*vt,St=ie*fe-we*ne,Gt=vt*we-Wt*ie;if(s){if(qt<0||St<0||Gt<0)return null}else if((qt<0||St<0||Gt<0)&&(qt>0||St>0||Gt>0))return null;let $t=qt+St+Gt;if($t===0)return null;let Se=Ct*(qt*$+St*dt+Gt*Pt);return($t>0?Se<0:Se>0)?null:this.at(Se/$t,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oi=class extends Ns{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Is,this.combine=Xu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Jf=new nn,Fr=new hr,Ll=new Ls,$f=new Y,Nl=new Y,Dl=new Y,Fl=new Y,wu=new Y,Ul=new Y,jf=new Y,Ol=new Y,Me=class extends Hn{constructor(t=new En,e=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(r&&l){Ul.set(0,0,0);for(let h=0,u=r.length;h<u;h++){let f=l[h],g=r[h];f!==0&&(wu.fromBufferAttribute(g,t),o?Ul.addScaledVector(wu,f):Ul.addScaledVector(wu.sub(e),f))}e.add(Ul)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ll.copy(n.boundingSphere),Ll.applyMatrix4(r),Fr.copy(t.ray).recast(t.near),!(Ll.containsPoint(Fr.origin)===!1&&(Fr.intersectSphere(Ll,$f)===null||Fr.origin.distanceToSquared($f)>(t.far-t.near)**2))&&(Jf.copy(r).invert(),Fr.copy(t.ray).applyMatrix4(Jf),!(n.boundingBox!==null&&Fr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Fr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,l=r.index,h=r.attributes.position,u=r.attributes.uv,f=r.attributes.uv1,g=r.attributes.normal,m=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(o))for(let y=0,S=m.length;y<S;y++){let _=m[y],x=o[_.materialIndex],T=Math.max(_.start,d.start),O=Math.min(l.count,Math.min(_.start+_.count,d.start+d.count));for(let A=T,z=O;A<z;A+=3){let k=l.getX(A),v=l.getX(A+1),C=l.getX(A+2);s=Bl(this,x,t,n,u,f,g,k,v,C),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let y=Math.max(0,d.start),S=Math.min(l.count,d.start+d.count);for(let _=y,x=S;_<x;_+=3){let T=l.getX(_),O=l.getX(_+1),A=l.getX(_+2);s=Bl(this,o,t,n,u,f,g,T,O,A),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let y=0,S=m.length;y<S;y++){let _=m[y],x=o[_.materialIndex],T=Math.max(_.start,d.start),O=Math.min(h.count,Math.min(_.start+_.count,d.start+d.count));for(let A=T,z=O;A<z;A+=3){let k=A,v=A+1,C=A+2;s=Bl(this,x,t,n,u,f,g,k,v,C),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let y=Math.max(0,d.start),S=Math.min(h.count,d.start+d.count);for(let _=y,x=S;_<x;_+=3){let T=_,O=_+1,A=_+2;s=Bl(this,o,t,n,u,f,g,T,O,A),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}};function Cg(i,t,e,n,s,r,o,l){let h;if(t.side===Zn?h=n.intersectTriangle(o,r,s,!0,l):h=n.intersectTriangle(s,r,o,t.side===hs,l),h===null)return null;Ol.copy(l),Ol.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(Ol);return u<e.near||u>e.far?null:{distance:u,point:Ol.clone(),object:i}}function Bl(i,t,e,n,s,r,o,l,h,u){i.getVertexPosition(l,Nl),i.getVertexPosition(h,Dl),i.getVertexPosition(u,Fl);let f=Cg(i,t,e,n,Nl,Dl,Fl,jf);if(f){let g=new Y;cr.getBarycoord(jf,Nl,Dl,Fl,g),s&&(f.uv=cr.getInterpolatedAttribute(s,l,h,u,g,new he)),r&&(f.uv1=cr.getInterpolatedAttribute(r,l,h,u,g,new he)),o&&(f.normal=cr.getInterpolatedAttribute(o,l,h,u,g,new Y),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let m={a:l,b:h,c:u,normal:new Y,materialIndex:0};cr.getNormal(Nl,Dl,Fl,m.normal),f.face=m,f.barycoord=g}return f}var Or=class extends ei{constructor(t=null,e=1,n=1,s,r,o,l,h,u=Dn,f=Dn,g,m){super(null,o,l,h,u,f,s,r,g,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Co=class extends Ki{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ma=new nn,Qf=new nn,kl=[],tp=new ls,Pg=new nn,fo=new Me,po=new Ls,Ds=class extends Me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Co(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Pg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ls),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ma),tp.copy(t.boundingBox).applyMatrix4(ma),this.boundingBox.union(tp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ls),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ma),po.copy(t.boundingSphere).applyMatrix4(ma),this.boundingSphere.union(po)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(fo.geometry=this.geometry,fo.material=this.material,fo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),po.copy(this.boundingSphere),po.applyMatrix4(n),t.ray.intersectsSphere(po)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ma),Qf.multiplyMatrices(n,ma),fo.matrixWorld=Qf,fo.raycast(t,kl);for(let o=0,l=kl.length;o<l;o++){let h=kl[o];h.instanceId=r,h.object=this,e.push(h)}kl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Co(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Or(new Float32Array(s*this.count),s,this.count,Hc,fi));let r=this.morphTexture.source.data.data,o=0;for(let u=0;u<n.length;u++)o+=n[u];let l=this.geometry.morphTargetsRelative?1:1-o,h=s*t;return r[h]=l,r.set(n,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ur=new Ls,Ig=new he(.5,.5),Hl=new Y,ur=class{constructor(t=new Ei,e=new Ei,n=new Ei,s=new Ei,r=new Ei,o=new Ei){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ni,n=!1){let s=this.planes,r=t.elements,o=r[0],l=r[1],h=r[2],u=r[3],f=r[4],g=r[5],m=r[6],d=r[7],y=r[8],S=r[9],_=r[10],x=r[11],T=r[12],O=r[13],A=r[14],z=r[15];if(s[0].setComponents(u-o,d-f,x-y,z-T).normalize(),s[1].setComponents(u+o,d+f,x+y,z+T).normalize(),s[2].setComponents(u+l,d+g,x+S,z+O).normalize(),s[3].setComponents(u-l,d-g,x-S,z-O).normalize(),n)s[4].setComponents(h,m,_,A).normalize(),s[5].setComponents(u-h,d-m,x-_,z-A).normalize();else if(s[4].setComponents(u-h,d-m,x-_,z-A).normalize(),e===Ni)s[5].setComponents(u+h,d+m,x+_,z+A).normalize();else if(e===ba)s[5].setComponents(h,m,_,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ur.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ur.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ur)}intersectsSprite(t){Ur.center.set(0,0,0);let e=Ig.distanceTo(t.center);return Ur.radius=.7071067811865476+e,Ur.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ur)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Hl.x=s.normal.x>0?t.max.x:t.min.x,Hl.y=s.normal.y>0?t.max.y:t.min.y,Hl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Hl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ep=new nn,ac=class i{constructor(){this.coordinateSystem=Ni,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ep.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ur),n[s].setFromProjectionMatrix(ep,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ur),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ca=class extends Ns{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},oc=new Y,lc=new Y,np=new nn,mo=new hr,zl=new Ls,Tu=new Y,ip=new Y,Po=class extends Hn{constructor(t=new En,e=new Ca){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)oc.fromBufferAttribute(e,s-1),lc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=oc.distanceTo(lc);t.setAttribute("lineDistance",new He(n,1))}else Re("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zl.copy(n.boundingSphere),zl.applyMatrix4(s),zl.radius+=r,t.ray.intersectsSphere(zl)===!1)return;np.copy(s).invert(),mo.copy(t.ray).applyMatrix4(np);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=l*l,u=this.isLineSegments?2:1,f=n.index,m=n.attributes.position;if(f!==null){let d=Math.max(0,o.start),y=Math.min(f.count,o.start+o.count);for(let S=d,_=y-1;S<_;S+=u){let x=f.getX(S),T=f.getX(S+1),O=Gl(this,t,mo,h,x,T,S);O&&e.push(O)}if(this.isLineLoop){let S=f.getX(y-1),_=f.getX(d),x=Gl(this,t,mo,h,S,_,y-1);x&&e.push(x)}}else{let d=Math.max(0,o.start),y=Math.min(m.count,o.start+o.count);for(let S=d,_=y-1;S<_;S+=u){let x=Gl(this,t,mo,h,S,S+1,S);x&&e.push(x)}if(this.isLineLoop){let S=Gl(this,t,mo,h,y-1,d,y-1);S&&e.push(S)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Gl(i,t,e,n,s,r,o){let l=i.geometry.attributes.position;if(oc.fromBufferAttribute(l,s),lc.fromBufferAttribute(l,r),e.distanceSqToSegment(oc,lc,Tu,ip)>n)return;Tu.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo(Tu);if(!(u<t.near||u>t.far))return{distance:u,point:ip.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Io=class extends ei{constructor(t=[],e=Wr,n,s,r,o,l,h,u,f){super(t,e,n,s,r,o,l,h,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ai=class extends ei{constructor(t,e,n,s,r,o,l,h,u){super(t,e,n,s,r,o,l,h,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fs=class extends ei{constructor(t,e,n=Qi,s,r,o,l=Dn,h=Dn,u,f=Ps,g=1){if(f!==Ps&&f!==ks)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:g};super(m,s,r,o,l,h,f,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new wa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Lo=class extends Fs{constructor(t,e=Qi,n=Wr,s,r,o=Dn,l=Dn,h,u=Ps){let f={width:t,height:t,depth:1},g=[f,f,f,f,f,f];super(t,t,e,n,s,r,o,l,h,u),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},No=class extends ei{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},$i=class i extends En{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let h=[],u=[],f=[],g=[],m=0,d=0;y("z","y","x",-1,-1,n,e,t,o,r,0),y("z","y","x",1,-1,n,e,-t,o,r,1),y("x","z","y",1,1,t,n,e,s,o,2),y("x","z","y",1,-1,t,n,-e,s,o,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new He(u,3)),this.setAttribute("normal",new He(f,3)),this.setAttribute("uv",new He(g,2));function y(S,_,x,T,O,A,z,k,v,C,K){let X=A/v,et=z/C,$=A/2,rt=z/2,J=k/2,dt=v+1,_t=C+1,ft=0,Pt=0,pt=new Y;for(let wt=0;wt<_t;wt++){let Ct=wt*et-rt;for(let ie=0;ie<dt;ie++){let we=ie*X-$;pt[S]=we*T,pt[_]=Ct*O,pt[x]=J,u.push(pt.x,pt.y,pt.z),pt[S]=0,pt[_]=0,pt[x]=k>0?1:-1,f.push(pt.x,pt.y,pt.z),g.push(ie/v),g.push(1-wt/C),ft+=1}}for(let wt=0;wt<C;wt++)for(let Ct=0;Ct<v;Ct++){let ie=m+Ct+dt*wt,we=m+Ct+dt*(wt+1),vt=m+(Ct+1)+dt*(wt+1),Wt=m+(Ct+1)+dt*wt;h.push(ie,we,Wt),h.push(we,vt,Wt),Pt+=6}l.addGroup(d,Pt,K),d+=Pt,m+=ft}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ji=class i extends En{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,l=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:h};let u=this;s=Math.floor(s),r=Math.floor(r);let f=[],g=[],m=[],d=[],y=0,S=[],_=n/2,x=0;T(),o===!1&&(t>0&&O(!0),e>0&&O(!1)),this.setIndex(f),this.setAttribute("position",new He(g,3)),this.setAttribute("normal",new He(m,3)),this.setAttribute("uv",new He(d,2));function T(){let A=new Y,z=new Y,k=0,v=(e-t)/n;for(let C=0;C<=r;C++){let K=[],X=C/r,et=X*(e-t)+t;for(let $=0;$<=s;$++){let rt=$/s,J=rt*h+l,dt=Math.sin(J),_t=Math.cos(J);z.x=et*dt,z.y=-X*n+_,z.z=et*_t,g.push(z.x,z.y,z.z),A.set(dt,v,_t).normalize(),m.push(A.x,A.y,A.z),d.push(rt,1-X),K.push(y++)}S.push(K)}for(let C=0;C<s;C++)for(let K=0;K<r;K++){let X=S[K][C],et=S[K+1][C],$=S[K+1][C+1],rt=S[K][C+1];(t>0||K!==0)&&(f.push(X,et,rt),k+=3),(e>0||K!==r-1)&&(f.push(et,$,rt),k+=3)}u.addGroup(x,k,0),x+=k}function O(A){let z=y,k=new he,v=new Y,C=0,K=A===!0?t:e,X=A===!0?1:-1;for(let $=1;$<=s;$++)g.push(0,_*X,0),m.push(0,X,0),d.push(.5,.5),y++;let et=y;for(let $=0;$<=s;$++){let J=$/s*h+l,dt=Math.cos(J),_t=Math.sin(J);v.x=K*_t,v.y=_*X,v.z=K*dt,g.push(v.x,v.y,v.z),m.push(0,X,0),k.x=dt*.5+.5,k.y=_t*.5*X+.5,d.push(k.x,k.y),y++}for(let $=0;$<s;$++){let rt=z+$,J=et+$;A===!0?f.push(J,J+1,rt):f.push(J+1,J,rt),C+=3}u.addGroup(x,C,A===!0?1:2),x+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var cc=class i extends En{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];l(s),u(n),f(),this.setAttribute("position",new He(r,3)),this.setAttribute("normal",new He(r.slice(),3)),this.setAttribute("uv",new He(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(T){let O=new Y,A=new Y,z=new Y;for(let k=0;k<e.length;k+=3)d(e[k+0],O),d(e[k+1],A),d(e[k+2],z),h(O,A,z,T)}function h(T,O,A,z){let k=z+1,v=[];for(let C=0;C<=k;C++){v[C]=[];let K=T.clone().lerp(A,C/k),X=O.clone().lerp(A,C/k),et=k-C;for(let $=0;$<=et;$++)$===0&&C===k?v[C][$]=K:v[C][$]=K.clone().lerp(X,$/et)}for(let C=0;C<k;C++)for(let K=0;K<2*(k-C)-1;K++){let X=Math.floor(K/2);K%2===0?(m(v[C][X+1]),m(v[C+1][X]),m(v[C][X])):(m(v[C][X+1]),m(v[C+1][X+1]),m(v[C+1][X]))}}function u(T){let O=new Y;for(let A=0;A<r.length;A+=3)O.x=r[A+0],O.y=r[A+1],O.z=r[A+2],O.normalize().multiplyScalar(T),r[A+0]=O.x,r[A+1]=O.y,r[A+2]=O.z}function f(){let T=new Y;for(let O=0;O<r.length;O+=3){T.x=r[O+0],T.y=r[O+1],T.z=r[O+2];let A=_(T)/2/Math.PI+.5,z=x(T)/Math.PI+.5;o.push(A,1-z)}y(),g()}function g(){for(let T=0;T<o.length;T+=6){let O=o[T+0],A=o[T+2],z=o[T+4],k=Math.max(O,A,z),v=Math.min(O,A,z);k>.9&&v<.1&&(O<.2&&(o[T+0]+=1),A<.2&&(o[T+2]+=1),z<.2&&(o[T+4]+=1))}}function m(T){r.push(T.x,T.y,T.z)}function d(T,O){let A=T*3;O.x=t[A+0],O.y=t[A+1],O.z=t[A+2]}function y(){let T=new Y,O=new Y,A=new Y,z=new Y,k=new he,v=new he,C=new he;for(let K=0,X=0;K<r.length;K+=9,X+=6){T.set(r[K+0],r[K+1],r[K+2]),O.set(r[K+3],r[K+4],r[K+5]),A.set(r[K+6],r[K+7],r[K+8]),k.set(o[X+0],o[X+1]),v.set(o[X+2],o[X+3]),C.set(o[X+4],o[X+5]),z.copy(T).add(O).add(A).divideScalar(3);let et=_(z);S(k,X+0,T,et),S(v,X+2,O,et),S(C,X+4,A,et)}}function S(T,O,A,z){z<0&&T.x===1&&(o[O]=T.x-1),A.x===0&&A.z===0&&(o[O]=z/2/Math.PI+.5)}function _(T){return Math.atan2(T.z,-T.x)}function x(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Re("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let l=0,h=r-1,u;for(;l<=h;)if(s=Math.floor(l+(h-l)/2),u=n[s]-o,u<0)l=s+1;else if(u>0)h=s-1;else{h=s;break}if(s=h,n[s]===o)return s/(r-1);let f=n[s],m=n[s+1]-f,d=(o-f)/m;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),l=this.getPoint(r),h=e||(o.isVector2?new he:new Y);return h.copy(l).sub(o).normalize(),h}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new Y,s=[],r=[],o=[],l=new Y,h=new nn;for(let d=0;d<=t;d++){let y=d/t;s[d]=this.getTangentAt(y,new Y)}r[0]=new Y,o[0]=new Y;let u=Number.MAX_VALUE,f=Math.abs(s[0].x),g=Math.abs(s[0].y),m=Math.abs(s[0].z);f<=u&&(u=f,n.set(1,0,0)),g<=u&&(u=g,n.set(0,1,0)),m<=u&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),l.crossVectors(s[d-1],s[d]),l.length()>Number.EPSILON){l.normalize();let y=Math.acos(Ge(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(h.makeRotationAxis(l,y))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ge(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(d=-d);for(let y=1;y<=t;y++)r[y].applyMatrix4(h.makeRotationAxis(s[y],d*y)),o[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Do=class extends Di{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,l=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=l,this.aRotation=h}getPoint(t,e=new he){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,h=this.aX+this.xRadius*Math.cos(l),u=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let f=Math.cos(this.aRotation),g=Math.sin(this.aRotation),m=h-this.aX,d=u-this.aY;h=m*f-d*g+this.aX,u=m*g+d*f+this.aY}return n.set(h,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},hc=class extends Do{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function pd(){let i=0,t=0,e=0,n=0;function s(r,o,l,h){i=r,t=l,e=-3*r+3*o-2*l-h,n=2*r-2*o+l+h}return{initCatmullRom:function(r,o,l,h,u){s(o,l,u*(l-r),u*(h-o))},initNonuniformCatmullRom:function(r,o,l,h,u,f,g){let m=(o-r)/u-(l-r)/(u+f)+(l-o)/f,d=(l-o)/f-(h-o)/(f+g)+(h-l)/g;m*=f,d*=f,s(o,l,m,d)},calc:function(r){let o=r*r,l=o*r;return i+t*r+e*o+n*l}}}var sp=new Y,rp=new Y,Au=new pd,Ru=new pd,Cu=new pd,Ri=class extends Di{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Y){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,l=Math.floor(o),h=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:h===0&&l===r-1&&(l=r-2,h=1);let u,f;this.closed||l>0?u=s[(l-1)%r]:(rp.subVectors(s[0],s[1]).add(s[0]),u=rp);let g=s[l%r],m=s[(l+1)%r];if(this.closed||l+2<r?f=s[(l+2)%r]:(sp.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=sp),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,y=Math.pow(u.distanceToSquared(g),d),S=Math.pow(g.distanceToSquared(m),d),_=Math.pow(m.distanceToSquared(f),d);S<1e-4&&(S=1),y<1e-4&&(y=S),_<1e-4&&(_=S),Au.initNonuniformCatmullRom(u.x,g.x,m.x,f.x,y,S,_),Ru.initNonuniformCatmullRom(u.y,g.y,m.y,f.y,y,S,_),Cu.initNonuniformCatmullRom(u.z,g.z,m.z,f.z,y,S,_)}else this.curveType==="catmullrom"&&(Au.initCatmullRom(u.x,g.x,m.x,f.x,this.tension),Ru.initCatmullRom(u.y,g.y,m.y,f.y,this.tension),Cu.initCatmullRom(u.z,g.z,m.z,f.z,this.tension));return n.set(Au.calc(h),Ru.calc(h),Cu.calc(h)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Y().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ap(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,l=i*i,h=i*l;return(2*e-2*n+r+o)*h+(-3*e+3*n-2*r-o)*l+r*i+e}function Lg(i,t){let e=1-i;return e*e*t}function Ng(i,t){return 2*(1-i)*i*t}function Dg(i,t){return i*i*t}function yo(i,t,e,n){return Lg(i,t)+Ng(i,e)+Dg(i,n)}function Fg(i,t){let e=1-i;return e*e*e*t}function Ug(i,t){let e=1-i;return 3*e*e*i*t}function Og(i,t){return 3*(1-i)*i*i*t}function Bg(i,t){return i*i*i*t}function vo(i,t,e,n,s){return Fg(i,t)+Ug(i,e)+Og(i,n)+Bg(i,s)}var uc=class extends Di{constructor(t=new he,e=new he,n=new he,s=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new he){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(vo(t,s.x,r.x,o.x,l.x),vo(t,s.y,r.y,o.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},dc=class extends Di{constructor(t=new Y,e=new Y,n=new Y,s=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Y){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(vo(t,s.x,r.x,o.x,l.x),vo(t,s.y,r.y,o.y,l.y),vo(t,s.z,r.z,o.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fc=class extends Di{constructor(t=new he,e=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new he){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new he){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pc=class extends Di{constructor(t=new Y,e=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Y){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Y){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mc=class extends Di{constructor(t=new he,e=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new he){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(yo(t,s.x,r.x,o.x),yo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fo=class extends Di{constructor(t=new Y,e=new Y,n=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Y){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(yo(t,s.x,r.x,o.x),yo(t,s.y,r.y,o.y),yo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gc=class extends Di{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new he){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),l=r-o,h=s[o===0?o:o-1],u=s[o],f=s[o>s.length-2?s.length-1:o+1],g=s[o>s.length-3?s.length-1:o+2];return n.set(ap(l,h.x,u.x,f.x,g.x),ap(l,h.y,u.y,f.y,g.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new he().fromArray(s))}return this}},kg=Object.freeze({__proto__:null,ArcCurve:hc,CatmullRomCurve3:Ri,CubicBezierCurve:uc,CubicBezierCurve3:dc,EllipseCurve:Do,LineCurve:fc,LineCurve3:pc,QuadraticBezierCurve:mc,QuadraticBezierCurve3:Fo,SplineCurve:gc});var Uo=class i extends cc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Us=class i extends En{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,l=Math.floor(n),h=Math.floor(s),u=l+1,f=h+1,g=t/l,m=e/h,d=[],y=[],S=[],_=[];for(let x=0;x<f;x++){let T=x*m-o;for(let O=0;O<u;O++){let A=O*g-r;y.push(A,-T,0),S.push(0,0,1),_.push(O/l),_.push(1-x/h)}}for(let x=0;x<h;x++)for(let T=0;T<l;T++){let O=T+u*x,A=T+u*(x+1),z=T+1+u*(x+1),k=T+1+u*x;d.push(O,A,k),d.push(A,z,k)}this.setIndex(d),this.setAttribute("position",new He(y,3)),this.setAttribute("normal",new He(S,3)),this.setAttribute("uv",new He(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Os=class i extends En{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let h=Math.min(o+l,Math.PI),u=0,f=[],g=new Y,m=new Y,d=[],y=[],S=[],_=[];for(let x=0;x<=n;x++){let T=[],O=x/n,A=o+O*l,z=t*Math.cos(A),k=Math.sqrt(t*t-z*z),v=0;x===0&&o===0?v=.5/e:x===n&&h===Math.PI&&(v=-.5/e);for(let C=0;C<=e;C++){let K=C/e,X=s+K*r;g.x=-k*Math.cos(X),g.y=z,g.z=k*Math.sin(X),y.push(g.x,g.y,g.z),m.copy(g).normalize(),S.push(m.x,m.y,m.z),_.push(K+v,1-O),T.push(u++)}f.push(T)}for(let x=0;x<n;x++)for(let T=0;T<e;T++){let O=f[x][T+1],A=f[x][T],z=f[x+1][T],k=f[x+1][T+1];(x!==0||o>0)&&d.push(O,A,k),(x!==n-1||h<Math.PI)&&d.push(A,z,k)}this.setIndex(d),this.setAttribute("position",new He(y,3)),this.setAttribute("normal",new He(S,3)),this.setAttribute("uv",new He(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Br=class i extends En{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let h=[],u=[],f=[],g=[],m=new Y,d=new Y,y=new Y;for(let S=0;S<=n;S++){let _=o+S/n*l;for(let x=0;x<=s;x++){let T=x/s*r;d.x=(t+e*Math.cos(_))*Math.cos(T),d.y=(t+e*Math.cos(_))*Math.sin(T),d.z=e*Math.sin(_),u.push(d.x,d.y,d.z),m.x=t*Math.cos(T),m.y=t*Math.sin(T),y.subVectors(d,m).normalize(),f.push(y.x,y.y,y.z),g.push(x/s),g.push(S/n)}}for(let S=1;S<=n;S++)for(let _=1;_<=s;_++){let x=(s+1)*S+_-1,T=(s+1)*(S-1)+_-1,O=(s+1)*(S-1)+_,A=(s+1)*S+_;h.push(x,T,A),h.push(T,O,A)}this.setIndex(h),this.setAttribute("position",new He(u,3)),this.setAttribute("normal",new He(f,3)),this.setAttribute("uv",new He(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var cs=class i extends En{constructor(t=new Fo(new Y(-1,-1,0),new Y(-1,1,0),new Y(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let l=new Y,h=new Y,u=new he,f=new Y,g=[],m=[],d=[],y=[];S(),this.setIndex(y),this.setAttribute("position",new He(g,3)),this.setAttribute("normal",new He(m,3)),this.setAttribute("uv",new He(d,2));function S(){for(let O=0;O<e;O++)_(O);_(r===!1?e:0),T(),x()}function _(O){f=t.getPointAt(O/e,f);let A=o.normals[O],z=o.binormals[O];for(let k=0;k<=s;k++){let v=k/s*Math.PI*2,C=Math.sin(v),K=-Math.cos(v);h.x=K*A.x+C*z.x,h.y=K*A.y+C*z.y,h.z=K*A.z+C*z.z,h.normalize(),m.push(h.x,h.y,h.z),l.x=f.x+n*h.x,l.y=f.y+n*h.y,l.z=f.z+n*h.z,g.push(l.x,l.y,l.z)}}function x(){for(let O=1;O<=e;O++)for(let A=1;A<=s;A++){let z=(s+1)*(O-1)+(A-1),k=(s+1)*O+(A-1),v=(s+1)*O+A,C=(s+1)*(O-1)+A;y.push(z,k,C),y.push(k,v,C)}}function T(){for(let O=0;O<=e;O++)for(let A=0;A<=s;A++)u.x=O/e,u.y=A/s,d.push(u.x,u.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new kg[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function qr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(op(s))s.isRenderTargetTexture?(Re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(op(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function li(i){let t={};for(let e=0;e<i.length;e++){let n=qr(i[e]);for(let s in n)t[s]=n[s]}return t}function op(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Hg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function md(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$e.workingColorSpace}var em={clone:qr,merge:li},zg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fi=class extends Ns{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zg,this.fragmentShader=Gg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qr(t.uniforms),this.uniformsGroups=Hg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ne().setHex(s.value);break;case"v2":this.uniforms[n].value=new he().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[n].value=new yn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Oe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new nn().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},xc=class extends Fi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},sn=class extends Ns{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vh,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Is,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var _c=class extends Ns{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},yc=class extends Ns{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ga(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Vl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var dr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},vc=class extends dr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lu,endingEnd:Lu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,l=s[r],h=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case Nu:r=t,l=2*e-n;break;case Du:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Nu:o=t,h=2*n-e;break;case Du:o=1,h=n+s[1]-s[0];break;default:o=t-1,h=e}let u=(n-e)*.5,f=this.valueSize;this._weightPrev=u/(e-l),this._weightNext=u/(h-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,h=t*l,u=h-l,f=this._offsetPrev,g=this._offsetNext,m=this._weightPrev,d=this._weightNext,y=(n-e)/(s-e),S=y*y,_=S*y,x=-m*_+2*m*S-m*y,T=(1+m)*_+(-1.5-2*m)*S+(-.5+m)*y+1,O=(-1-d)*_+(1.5+d)*S+.5*y,A=d*_-d*S;for(let z=0;z!==l;++z)r[z]=x*o[f+z]+T*o[u+z]+O*o[h+z]+A*o[g+z];return r}},Mc=class extends dr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,h=t*l,u=h-l,f=(n-e)/(s-e),g=1-f;for(let m=0;m!==l;++m)r[m]=o[u+m]*g+o[h+m]*f;return r}},bc=class extends dr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Sc=class extends dr{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,h=t*l,u=h-l,f=this.inTangents,g=this.outTangents;if(!f||!g){let y=(n-e)/(s-e),S=1-y;for(let _=0;_!==l;++_)r[_]=o[u+_]*S+o[h+_]*y;return r}let m=l*2,d=t-1;for(let y=0;y!==l;++y){let S=o[u+y],_=o[h+y],x=d*m+y*2,T=g[x],O=g[x+1],A=t*m+y*2,z=f[A],k=f[A+1],v=Wg(n,e,T,z,s);r[y]=nm(v,S,O,k,_)}return r}};function nm(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Vg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Wg(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let l=nm(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let h=Vg(r,t,e,n,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-l/h))}return r}var Ci=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ga(e,this.TimeBufferType),this.values=ga(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ga(t.times,Array),values:ga(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Vl(t.settings)&&(n.settings={inTangents:ga(t.settings.inTangents,Array),outTangents:ga(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new bc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new vc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Sc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Mo:e=this.InterpolantFactoryMethodDiscrete;break;case nc:e=this.InterpolantFactoryMethodLinear;break;case ql:e=this.InterpolantFactoryMethodSmooth;break;case Iu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Re("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mo;case this.InterpolantFactoryMethodLinear:return nc;case this.InterpolantFactoryMethodSmooth:return ql;case this.InterpolantFactoryMethodBezier:return Iu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Vl(this.settings)&&(lp(this.settings.inTangents,t),lp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Vl(this.settings)&&(cp(this.settings.inTangents,t),cp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Fe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Fe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==r;l++){let h=n[l];if(typeof h=="number"&&isNaN(h)){Fe("KeyframeTrack: Time is not a valid number.",this,l,h),t=!1;break}if(o!==null&&o>h){Fe("KeyframeTrack: Out of order keys.",this,l,h,o),t=!1;break}o=h}if(s!==void 0&&Z0(s))for(let l=0,h=s.length;l!==h;++l){let u=s[l];if(isNaN(u)){Fe("KeyframeTrack: Value is not a valid number.",this,l,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ql,r=t.length-1,o=1;for(let l=1;l<r;++l){let h=!1,u=t[l],f=t[l+1];if(u!==f&&(l!==1||u!==t[0]))if(s)h=!0;else{let g=l*n,m=g-n,d=g+n;for(let y=0;y!==n;++y){let S=e[g+y];if(S!==e[m+y]||S!==e[d+y]){h=!0;break}}}if(h){if(l!==o){t[o]=t[l];let g=l*n,m=o*n;for(let d=0;d!==n;++d)e[m+d]=e[g+d]}++o}}if(r>0){t[o]=t[r];for(let l=r*n,h=o*n,u=0;u!==n;++u)e[h+u]=e[l+u];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Vl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function lp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function cp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ci.prototype.ValueTypeName="";Ci.prototype.TimeBufferType=Float32Array;Ci.prototype.ValueBufferType=Float32Array;Ci.prototype.DefaultInterpolation=nc;var fr=class extends Ci{constructor(t,e,n){super(t,e,n)}};fr.prototype.ValueTypeName="bool";fr.prototype.ValueBufferType=Array;fr.prototype.DefaultInterpolation=Mo;fr.prototype.InterpolantFactoryMethodLinear=void 0;fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ec=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}};Ec.prototype.ValueTypeName="color";var wc=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}};wc.prototype.ValueTypeName="number";var Tc=class extends dr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,h=(n-e)/(s-e),u=t*l;for(let f=u+l;u!==f;u+=4)Ti.slerpFlat(r,0,o,u-l,o,u,h);return r}},Oo=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Tc(this.times,this.values,this.getValueSize(),t)}};Oo.prototype.ValueTypeName="quaternion";Oo.prototype.InterpolantFactoryMethodSmooth=void 0;var pr=class extends Ci{constructor(t,e,n){super(t,e,n)}};pr.prototype.ValueTypeName="string";pr.prototype.ValueBufferType=Array;pr.prototype.DefaultInterpolation=Mo;pr.prototype.InterpolantFactoryMethodLinear=void 0;pr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ac=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}};Ac.prototype.ValueTypeName="vector";var Rc=class{constructor(t,e,n){let s=this,r=!1,o=0,l=0,h,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){l++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,l),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),h?h(f):f},this.setURLModifier=function(f){return h=f,this},this.addHandler=function(f,g){return u.push(f,g),this},this.removeHandler=function(f){let g=u.indexOf(f);return g!==-1&&u.splice(g,2),this},this.getHandler=function(f){for(let g=0,m=u.length;g<m;g+=2){let d=u[g],y=u[g+1];if(d.global&&(d.lastIndex=0),d.test(f))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},im=new Rc,Cc=class{constructor(t){this.manager=t!==void 0?t:im,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Cc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bo=class extends Hn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},kr=class extends Bo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Pu=new nn,hp=new Y,up=new Y,Pc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=_i,this.map=null,this.mapPass=null,this.matrix=new nn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ur,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new yn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;hp.setFromMatrixPosition(t.matrixWorld),e.position.copy(hp),up.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(up),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Pu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Pu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,l=s?s.w/r.y:1,h=s?s.x/r.x:0,u=s?s.y/r.y:0;t.coordinateSystem===ba||t.reversedDepth?e.set(.5*o,0,0,.5*o+h,0,.5*l,0,.5*l+u,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+h,0,.5*l,0,.5*l+u,0,0,.5,.5,0,0,0,1),e.multiply(Pu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Wl=new Y,Xl=new Ti,as=new Y,ko=class extends Hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nn,this.projectionMatrix=new nn,this.projectionMatrixInverse=new nn,this.coordinateSystem=Ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Wl,Xl,as),as.x===1&&as.y===1&&as.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wl,Xl,as.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Wl,Xl,as),as.x===1&&as.y===1&&as.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wl,Xl,as.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},lr=new Y,dp=new he,fp=new he,ui=class extends ko{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ea*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ea*2*Math.atan(Math.tan(xo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(lr.x,lr.y).multiplyScalar(-t/lr.z),lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(lr.x,lr.y).multiplyScalar(-t/lr.z)}getViewSize(t,e){return this.getViewBounds(t,dp,fp),e.subVectors(fp,dp)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(xo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let h=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/h,e-=o.offsetY*n/u,s*=o.width/h,n*=o.height/u}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ho=class extends ko{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,l=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,l-=f*this.view.offsetY,h=l-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Fu=class extends Pc{constructor(){super(new Ho(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hr=class extends Bo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.target=new Hn,this.shadow=new Fu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var xa=-90,_a=1,Pa=class extends Hn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ui(xa,_a,t,e);s.layers=this.layers,this.add(s);let r=new ui(xa,_a,t,e);r.layers=this.layers,this.add(r);let o=new ui(xa,_a,t,e);o.layers=this.layers,this.add(o);let l=new ui(xa,_a,t,e);l.layers=this.layers,this.add(l);let h=new ui(xa,_a,t,e);h.layers=this.layers,this.add(h);let u=new ui(xa,_a,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,l,h]=e;for(let u of e)this.remove(u);if(t===Ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===ba)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,h,u,f]=this.children,g=t.getRenderTarget(),m=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(n,4,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(g,m,d),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},Ic=class extends ui{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var gd="\\[\\]\\.:\\/",Xg=new RegExp("["+gd+"]","g"),xd="[^"+gd+"]",qg="[^"+gd.replace("\\.","")+"]",Yg=/((?:WC+[\/:])*)/.source.replace("WC",xd),Zg=/(WCOD+)?/.source.replace("WCOD",qg),Kg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xd),Jg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xd),$g=new RegExp("^"+Yg+Zg+Kg+Jg+"$"),jg=["material","materials","bones","map"],Uu=class{constructor(t,e,n){let s=n||gn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},gn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xg,"")}static parseTrackName(t){let e=$g.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);jg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===e||l.uuid===e)return l;let h=n(l.children);if(h)return h}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Re("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===u){u=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){Fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let o=t[s];if(o===void 0){let u=e.nodeName;Fe("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gn.Composite=Uu;gn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gn.prototype.GetterByBindingType=[gn.prototype._getValue_direct,gn.prototype._getValue_array,gn.prototype._getValue_arrayElement,gn.prototype._getValue_toArray];gn.prototype.SetterByBindingTypeAndVersioning=[[gn.prototype._setValue_direct,gn.prototype._setValue_direct_setNeedsUpdate,gn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gn.prototype._setValue_array,gn.prototype._setValue_array_setNeedsUpdate,gn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gn.prototype._setValue_arrayElement,gn.prototype._setValue_arrayElement_setNeedsUpdate,gn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gn.prototype._setValue_fromArray,gn.prototype._setValue_fromArray_setNeedsUpdate,gn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hM=new Float32Array(1);var pp=new nn,zo=class{constructor(t,e,n=0,s=1/0){this.ray=new hr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ta,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Fe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return pp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pp),this}intersectObject(t,e=!0,n=[]){return Ou(t,this,n,e),n.sort(mp),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ou(t[s],this,n,e);return n.sort(mp),n}};function mp(i,t){return i.distance-t.distance}function Ou(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,l=r.length;o<l;o++)Ou(r[o],t,e,!0)}}var Ia=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ge(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ge(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Bu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var Go=class extends Ji{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function _d(i,t,e,n){let s=Qg(n);switch(e){case id:return i*t;case Hc:return i*t/s.components*s.byteLength;case zc:return i*t/s.components*s.byteLength;case xr:return i*t*2/s.components*s.byteLength;case Gc:return i*t*2/s.components*s.byteLength;case sd:return i*t*3/s.components*s.byteLength;case Ii:return i*t*4/s.components*s.byteLength;case Vc:return i*t*4/s.components*s.byteLength;case Xo:case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yo:case Zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xc:case Yc:return Math.max(i,16)*Math.max(t,8)/4;case Wc:case qc:return Math.max(i,8)*Math.max(t,8)/2;case Zc:case Kc:case $c:case jc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Jc:case Ko:case Qc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case th:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case eh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case nh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ih:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case sh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case rh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ah:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case oh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case lh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ch:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case hh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case uh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case dh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case fh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ph:case mh:case gh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case xh:case _h:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Jo:case yh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qg(i){switch(i){case _i:case Qu:return{byteLength:1,components:1};case Fa:case td:case Pi:return{byteLength:2,components:1};case Bc:case kc:return{byteLength:2,components:4};case Qi:case Oc:case fi:return{byteLength:4,components:1};case ed:case nd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Lc}}));typeof window<"u"&&(window.__THREE__?Re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Lc);function wm(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function tx(i){let t=new WeakMap;function e(l,h){let u=l.array,f=l.usage,g=u.byteLength,m=i.createBuffer();i.bindBuffer(h,m),i.bufferData(h,u,f),l.onUploadCallback();let d;if(u instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)d=i.HALF_FLOAT;else if(u instanceof Uint16Array)l.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=i.SHORT;else if(u instanceof Uint32Array)d=i.UNSIGNED_INT;else if(u instanceof Int32Array)d=i.INT;else if(u instanceof Int8Array)d=i.BYTE;else if(u instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:g}}function n(l,h,u){let f=h.array,g=h.updateRanges;if(i.bindBuffer(u,l),g.length===0)i.bufferSubData(u,0,f);else{g.sort((d,y)=>d.start-y.start);let m=0;for(let d=1;d<g.length;d++){let y=g[m],S=g[d];S.start<=y.start+y.count+1?y.count=Math.max(y.count,S.start+S.count-y.start):(++m,g[m]=S)}g.length=m+1;for(let d=0,y=g.length;d<y;d++){let S=g[d];i.bufferSubData(u,S.start*f.BYTES_PER_ELEMENT,f,S.start,S.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(i.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,h),u.version=l.version}}return{get:s,remove:r,update:o}}var ex=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nx=`#ifdef USE_ALPHAHASH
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
#endif`,ix=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ax=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ox=`#ifdef USE_AOMAP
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
#endif`,lx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cx=`#ifdef USE_BATCHING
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
#endif`,hx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ux=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,px=`#ifdef USE_IRIDESCENCE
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
#endif`,mx=`#ifdef USE_BUMPMAP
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
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_x=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ex=`#define PI 3.141592653589793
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
} // validated`,wx=`vec3 transformedNormal = objectNormal;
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
#endif`,Tx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ax=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Px="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ix=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lx=`#ifdef USE_ENVMAP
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
#endif`,Nx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Dx=`#ifdef USE_ENVMAP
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
#endif`,Fx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ux=`#ifdef USE_ENVMAP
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
#endif`,Ox=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zx=`#ifdef USE_GRADIENTMAP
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
}`,Gx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,qx=`#ifdef USE_ENVMAP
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
#endif`,Yx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$x=`PhysicalMaterial material;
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
#endif`,jx=`uniform sampler2D dfgLUT;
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
}`,Qx=`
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
#endif`,t_=`#if defined( RE_IndirectDiffuse )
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
#endif`,e_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,n_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,i_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,s_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,o_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,l_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,c_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,h_=`#if defined( USE_POINTS_UV )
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
#endif`,u_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,d_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,f_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,p_=`#if defined( USE_MORPHCOLORS )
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
#endif`,m_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g_=`#ifdef USE_MORPHTARGETS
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
#endif`,x_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,__=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,y_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,v_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,S_=`#ifdef USE_NORMALMAP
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
#endif`,E_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,T_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,A_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,R_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,C_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,P_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,I_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,L_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,N_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,D_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,F_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,U_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,B_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,k_=`float getShadowMask() {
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
}`,H_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,z_=`#ifdef USE_SKINNING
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
#endif`,G_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,V_=`#ifdef USE_SKINNING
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
#endif`,W_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,X_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,q_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Y_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Z_=`#ifdef USE_TRANSMISSION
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
#endif`,K_=`#ifdef USE_TRANSMISSION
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
#endif`,J_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ty=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ey=`uniform sampler2D t2D;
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
}`,ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iy=`uniform float backgroundBlurriness;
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
}`,sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ry=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ay=`#include <common>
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
}`,oy=`#if DEPTH_PACKING == 3200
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
}`,ly=`#define DISTANCE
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
}`,cy=`#define DISTANCE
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
}`,hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,uy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dy=`uniform float scale;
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
}`,fy=`uniform vec3 diffuse;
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
}`,py=`#include <common>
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
}`,my=`uniform vec3 diffuse;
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
}`,gy=`#define LAMBERT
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
}`,xy=`#define LAMBERT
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
}`,_y=`#define MATCAP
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
}`,yy=`#define MATCAP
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
}`,vy=`#define NORMAL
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
}`,My=`#define NORMAL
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
}`,by=`#define PHONG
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
}`,Sy=`#define PHONG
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
}`,Ey=`#define STANDARD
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
}`,wy=`#define STANDARD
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
}`,Ty=`#define TOON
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
}`,Ay=`#define TOON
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
}`,Ry=`uniform float size;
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
}`,Cy=`uniform vec3 diffuse;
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
}`,Py=`#include <common>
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
}`,Iy=`uniform vec3 color;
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
}`,Ly=`uniform float rotation;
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
}`,Ny=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:ex,alphahash_pars_fragment:nx,alphamap_fragment:ix,alphamap_pars_fragment:sx,alphatest_fragment:rx,alphatest_pars_fragment:ax,aomap_fragment:ox,aomap_pars_fragment:lx,batching_pars_vertex:cx,batching_vertex:hx,begin_vertex:ux,beginnormal_vertex:dx,bsdfs:fx,iridescence_fragment:px,bumpmap_pars_fragment:mx,clipping_planes_fragment:gx,clipping_planes_pars_fragment:xx,clipping_planes_pars_vertex:_x,clipping_planes_vertex:yx,color_fragment:vx,color_pars_fragment:Mx,color_pars_vertex:bx,color_vertex:Sx,common:Ex,defaultnormal_vertex:wx,displacementmap_pars_vertex:Tx,displacementmap_vertex:Ax,emissivemap_fragment:Rx,emissivemap_pars_fragment:Cx,colorspace_fragment:Px,colorspace_pars_fragment:Ix,envmap_fragment:Lx,envmap_common_pars_fragment:Nx,envmap_pars_fragment:Dx,envmap_pars_vertex:Fx,envmap_physical_pars_fragment:qx,envmap_vertex:Ux,fog_vertex:Ox,fog_pars_vertex:Bx,fog_fragment:kx,fog_pars_fragment:Hx,gradientmap_pars_fragment:zx,lightmap_pars_fragment:Gx,lights_lambert_fragment:Vx,lights_lambert_pars_fragment:Wx,lights_pars_begin:Xx,lights_toon_fragment:Yx,lights_toon_pars_fragment:Zx,lights_phong_fragment:Kx,lights_phong_pars_fragment:Jx,lights_physical_fragment:$x,lights_physical_pars_fragment:jx,lights_fragment_begin:Qx,lights_fragment_maps:t_,lights_fragment_end:e_,lightprobes_pars_fragment:n_,logdepthbuf_fragment:i_,logdepthbuf_pars_fragment:s_,logdepthbuf_pars_vertex:r_,logdepthbuf_vertex:a_,map_fragment:o_,map_pars_fragment:l_,map_particle_fragment:c_,map_particle_pars_fragment:h_,metalnessmap_fragment:u_,metalnessmap_pars_fragment:d_,morphinstance_vertex:f_,morphcolor_vertex:p_,morphnormal_vertex:m_,morphtarget_pars_vertex:g_,morphtarget_vertex:x_,normal_fragment_begin:__,normal_fragment_maps:y_,normal_pars_fragment:v_,normal_pars_vertex:M_,normal_vertex:b_,normalmap_pars_fragment:S_,clearcoat_normal_fragment_begin:E_,clearcoat_normal_fragment_maps:w_,clearcoat_pars_fragment:T_,iridescence_pars_fragment:A_,opaque_fragment:R_,packing:C_,premultiplied_alpha_fragment:P_,project_vertex:I_,dithering_fragment:L_,dithering_pars_fragment:N_,roughnessmap_fragment:D_,roughnessmap_pars_fragment:F_,shadowmap_pars_fragment:U_,shadowmap_pars_vertex:O_,shadowmap_vertex:B_,shadowmask_pars_fragment:k_,skinbase_vertex:H_,skinning_pars_vertex:z_,skinning_vertex:G_,skinnormal_vertex:V_,specularmap_fragment:W_,specularmap_pars_fragment:X_,tonemapping_fragment:q_,tonemapping_pars_fragment:Y_,transmission_fragment:Z_,transmission_pars_fragment:K_,uv_pars_fragment:J_,uv_pars_vertex:$_,uv_vertex:j_,worldpos_vertex:Q_,background_vert:ty,background_frag:ey,backgroundCube_vert:ny,backgroundCube_frag:iy,cube_vert:sy,cube_frag:ry,depth_vert:ay,depth_frag:oy,distance_vert:ly,distance_frag:cy,equirect_vert:hy,equirect_frag:uy,linedashed_vert:dy,linedashed_frag:fy,meshbasic_vert:py,meshbasic_frag:my,meshlambert_vert:gy,meshlambert_frag:xy,meshmatcap_vert:_y,meshmatcap_frag:yy,meshnormal_vert:vy,meshnormal_frag:My,meshphong_vert:by,meshphong_frag:Sy,meshphysical_vert:Ey,meshphysical_frag:wy,meshtoon_vert:Ty,meshtoon_frag:Ay,points_vert:Ry,points_frag:Cy,shadow_vert:Py,shadow_frag:Iy,sprite_vert:Ly,sprite_frag:Ny},ae={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},fs={basic:{uniforms:li([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:li([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Ne(0)},envMapIntensity:{value:1}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:li([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:li([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:li([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new Ne(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:li([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:li([ae.points,ae.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:li([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:li([ae.common,ae.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:li([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:li([ae.sprite,ae.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distance:{uniforms:li([ae.common,ae.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distance_vert,fragmentShader:Ve.distance_frag},shadow:{uniforms:li([ae.lights,ae.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};fs.physical={uniforms:li([fs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var Mh={r:0,b:0,g:0},Dy=new nn,Tm=new Oe;Tm.set(-1,0,0,0,1,0,0,0,1);function Fy(i,t,e,n,s,r){let o=new Ne(0),l=s===!0?0:1,h,u,f=null,g=0,m=null;function d(T){let O=T.isScene===!0?T.background:null;if(O&&O.isTexture){let A=T.backgroundBlurriness>0;O=t.get(O,A)}return O}function y(T){let O=!1,A=d(T);A===null?_(o,l):A&&A.isColor&&(_(A,1),O=!0);let z=i.xr.getEnvironmentBlendMode();z==="additive"?e.buffers.color.setClear(0,0,0,1,r):z==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||O)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(T,O){let A=d(O);A&&A.isCubeTexture?(u===void 0&&(u=new Me(new $i(1,1,1),new Fi({name:"BackgroundCubeMaterial",uniforms:qr(fs.backgroundCube.uniforms),vertexShader:fs.backgroundCube.vertexShader,fragmentShader:fs.backgroundCube.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(z,k,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=A,u.material.uniforms.backgroundBlurriness.value=O.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Dy.makeRotationFromEuler(O.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Tm),u.material.toneMapped=$e.getTransfer(A.colorSpace)!==cn,(f!==A||g!==A.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,f=A,g=A.version,m=i.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(h===void 0&&(h=new Me(new Us(2,2),new Fi({name:"BackgroundMaterial",uniforms:qr(fs.background.uniforms),vertexShader:fs.background.vertexShader,fragmentShader:fs.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=A,h.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,h.material.toneMapped=$e.getTransfer(A.colorSpace)!==cn,A.matrixAutoUpdate===!0&&A.updateMatrix(),h.material.uniforms.uvTransform.value.copy(A.matrix),(f!==A||g!==A.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,f=A,g=A.version,m=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null))}function _(T,O){T.getRGB(Mh,md(i)),e.buffers.color.setClear(Mh.r,Mh.g,Mh.b,O,r)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(T,O=1){o.set(T),l=O,_(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,_(o,l)},render:y,addToRenderList:S,dispose:x}}function Uy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,o=!1;function l(et,$,rt,J,dt){let _t=!1,ft=g(et,J,rt,$);r!==ft&&(r=ft,u(r.object)),_t=d(et,J,rt,dt),_t&&y(et,J,rt,dt),dt!==null&&t.update(dt,i.ELEMENT_ARRAY_BUFFER),(_t||o)&&(o=!1,A(et,$,rt,J),dt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(dt).buffer))}function h(){return i.createVertexArray()}function u(et){return i.bindVertexArray(et)}function f(et){return i.deleteVertexArray(et)}function g(et,$,rt,J){let dt=J.wireframe===!0,_t=n[$.id];_t===void 0&&(_t={},n[$.id]=_t);let ft=et.isInstancedMesh===!0?et.id:0,Pt=_t[ft];Pt===void 0&&(Pt={},_t[ft]=Pt);let pt=Pt[rt.id];pt===void 0&&(pt={},Pt[rt.id]=pt);let wt=pt[dt];return wt===void 0&&(wt=m(h()),pt[dt]=wt),wt}function m(et){let $=[],rt=[],J=[];for(let dt=0;dt<e;dt++)$[dt]=0,rt[dt]=0,J[dt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:rt,attributeDivisors:J,object:et,attributes:{},index:null}}function d(et,$,rt,J){let dt=r.attributes,_t=$.attributes,ft=0,Pt=rt.getAttributes();for(let pt in Pt)if(Pt[pt].location>=0){let Ct=dt[pt],ie=_t[pt];if(ie===void 0&&(pt==="instanceMatrix"&&et.instanceMatrix&&(ie=et.instanceMatrix),pt==="instanceColor"&&et.instanceColor&&(ie=et.instanceColor)),Ct===void 0||Ct.attribute!==ie||ie&&Ct.data!==ie.data)return!0;ft++}return r.attributesNum!==ft||r.index!==J}function y(et,$,rt,J){let dt={},_t=$.attributes,ft=0,Pt=rt.getAttributes();for(let pt in Pt)if(Pt[pt].location>=0){let Ct=_t[pt];Ct===void 0&&(pt==="instanceMatrix"&&et.instanceMatrix&&(Ct=et.instanceMatrix),pt==="instanceColor"&&et.instanceColor&&(Ct=et.instanceColor));let ie={};ie.attribute=Ct,Ct&&Ct.data&&(ie.data=Ct.data),dt[pt]=ie,ft++}r.attributes=dt,r.attributesNum=ft,r.index=J}function S(){let et=r.newAttributes;for(let $=0,rt=et.length;$<rt;$++)et[$]=0}function _(et){x(et,0)}function x(et,$){let rt=r.newAttributes,J=r.enabledAttributes,dt=r.attributeDivisors;rt[et]=1,J[et]===0&&(i.enableVertexAttribArray(et),J[et]=1),dt[et]!==$&&(i.vertexAttribDivisor(et,$),dt[et]=$)}function T(){let et=r.newAttributes,$=r.enabledAttributes;for(let rt=0,J=$.length;rt<J;rt++)$[rt]!==et[rt]&&(i.disableVertexAttribArray(rt),$[rt]=0)}function O(et,$,rt,J,dt,_t,ft){ft===!0?i.vertexAttribIPointer(et,$,rt,dt,_t):i.vertexAttribPointer(et,$,rt,J,dt,_t)}function A(et,$,rt,J){S();let dt=J.attributes,_t=rt.getAttributes(),ft=$.defaultAttributeValues;for(let Pt in _t){let pt=_t[Pt];if(pt.location>=0){let wt=dt[Pt];if(wt===void 0&&(Pt==="instanceMatrix"&&et.instanceMatrix&&(wt=et.instanceMatrix),Pt==="instanceColor"&&et.instanceColor&&(wt=et.instanceColor)),wt!==void 0){let Ct=wt.normalized,ie=wt.itemSize,we=t.get(wt);if(we===void 0)continue;let vt=we.buffer,Wt=we.type,ne=we.bytesPerElement,fe=Wt===i.INT||Wt===i.UNSIGNED_INT||wt.gpuType===Oc;if(wt.isInterleavedBufferAttribute){let qt=wt.data,St=qt.isInterleavedBuffer===!0?qt.stride:qt.itemSize,Gt=wt.offset;if(qt.isInstancedInterleavedBuffer||qt.isInstancedBufferAttribute){for(let $t=0;$t<pt.locationSize;$t++)x(pt.location+$t,qt.meshPerAttribute);et.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=qt.meshPerAttribute*qt.count)}else for(let $t=0;$t<pt.locationSize;$t++)_(pt.location+$t);i.bindBuffer(i.ARRAY_BUFFER,vt);for(let $t=0;$t<pt.locationSize;$t++)O(pt.location+$t,ie/pt.locationSize,Wt,Ct,St*ne,(Gt+ie/pt.locationSize*$t)*ne,fe)}else{if(wt.isInstancedBufferAttribute){for(let qt=0;qt<pt.locationSize;qt++)x(pt.location+qt,wt.meshPerAttribute);et.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let qt=0;qt<pt.locationSize;qt++)_(pt.location+qt);i.bindBuffer(i.ARRAY_BUFFER,vt);for(let qt=0;qt<pt.locationSize;qt++)O(pt.location+qt,ie/pt.locationSize,Wt,Ct,ie*ne,ie/pt.locationSize*qt*ne,fe)}}else if(ft!==void 0){let Ct=ft[Pt];if(Ct!==void 0)switch(Ct.length){case 2:i.vertexAttrib2fv(pt.location,Ct);break;case 3:i.vertexAttrib3fv(pt.location,Ct);break;case 4:i.vertexAttrib4fv(pt.location,Ct);break;default:i.vertexAttrib1fv(pt.location,Ct)}}}}T()}function z(){K();for(let et in n){let $=n[et];for(let rt in $){let J=$[rt];for(let dt in J){let _t=J[dt];for(let ft in _t)f(_t[ft].object),delete _t[ft];delete J[dt]}}delete n[et]}}function k(et){if(n[et.id]===void 0)return;let $=n[et.id];for(let rt in $){let J=$[rt];for(let dt in J){let _t=J[dt];for(let ft in _t)f(_t[ft].object),delete _t[ft];delete J[dt]}}delete n[et.id]}function v(et){for(let $ in n){let rt=n[$];for(let J in rt){let dt=rt[J];if(dt[et.id]===void 0)continue;let _t=dt[et.id];for(let ft in _t)f(_t[ft].object),delete _t[ft];delete dt[et.id]}}}function C(et){for(let $ in n){let rt=n[$],J=et.isInstancedMesh===!0?et.id:0,dt=rt[J];if(dt!==void 0){for(let _t in dt){let ft=dt[_t];for(let Pt in ft)f(ft[Pt].object),delete ft[Pt];delete dt[_t]}delete rt[J],Object.keys(rt).length===0&&delete n[$]}}}function K(){X(),o=!0,r!==s&&(r=s,u(r.object))}function X(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:K,resetDefaultState:X,dispose:z,releaseStatesOfGeometry:k,releaseStatesOfObject:C,releaseStatesOfProgram:v,initAttributes:S,enableAttribute:_,disableUnusedAttributes:T}}function Oy(i,t,e){let n;function s(h){n=h}function r(h,u){i.drawArrays(n,h,u),e.update(u,n,1)}function o(h,u,f){f!==0&&(i.drawArraysInstanced(n,h,u,f),e.update(u,n,f))}function l(h,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,u,0,f);let m=0;for(let d=0;d<f;d++)m+=u[d];e.update(m,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function By(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==Ii&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(v){let C=v===Pi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==_i&&v!==fi&&!C&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",f=h(u);f!==u&&(Re("WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);let g=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.logarithmicDepthBuffer===!0&&g===!1;e.reversedDepthBuffer===!0&&g===!1&&Re("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&g===!0&&Re("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),O=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),z=i.getParameter(i.MAX_SAMPLES),k=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:m,reversedDepthBuffer:g,maxTextures:d,maxVertexTextures:y,maxTextureSize:S,maxCubemapSize:_,maxAttributes:x,maxVertexUniforms:T,maxVaryings:O,maxFragmentUniforms:A,maxSamples:z,samples:k}}function ky(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ei,l=new Oe,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(g,m){let d=g.length!==0||m||n!==0||s;return s=m,n=g.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,m){e=f(g,m,0)},this.setState=function(g,m,d){let y=g.clippingPlanes,S=g.clipIntersection,_=g.clipShadows,x=i.get(g);if(!s||y===null||y.length===0||r&&!_)r?f(null):u();else{let T=r?0:n,O=T*4,A=x.clippingState||null;h.value=A,A=f(y,m,O,d);for(let z=0;z!==O;++z)A[z]=e[z];x.clippingState=A,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=T}};function u(){h.value!==e&&(h.value=e,h.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(g,m,d,y){let S=g!==null?g.length:0,_=null;if(S!==0){if(_=h.value,y!==!0||_===null){let x=d+S*4,T=m.matrixWorldInverse;l.getNormalMatrix(T),(_===null||_.length<x)&&(_=new Float32Array(x));for(let O=0,A=d;O!==S;++O,A+=4)o.copy(g[O]).applyMatrix4(T,l),o.normal.toArray(_,A),_[A+3]=o.constant}h.value=_,h.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,_}}var Qo=class extends di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Io(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $i(5,5,5),r=new Fi({name:"CubemapFromEquirect",uniforms:qr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zn,blending:Gr});r.uniforms.tEquirect.value=e;let o=new Me(s,r),l=e.minFilter;return e.minFilter===Bs&&(e.minFilter=ti),new Pa(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},sm=256,Hy=3,zy=20,Am=256,Rm=16,Gy=3,Vy=new Y,Wy=new Ne,Ba=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Pa(1,10,null),this._boxMesh=new Me(new $i(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:l=Vy}=r,h=this._renderer;this._setSize(o);let u=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let g=h.autoClear,m=h.autoClearColor,d=h.autoClearDepth,y=h.autoClearStencil,S=t.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,S===null&&(t.background=h.getClearColor(Wy));let _=new Pa(n,s,f);return _.position.copy(l),_.update(h,t),h.autoClear=g,h.autoClearColor=m,h.autoClearDepth=d,h.autoClearStencil=y,t.background=S,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(u,e)),this._applyPMREM(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=om(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=am(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(sm,ud(t))}_fromTexture(t,e){t.mapping===Wr||t.mapping===Da?this._setSize(t.image.length===0?sm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=rm(t,!1,!1),n=Math.log2(t)-Hy;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rm(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Wr||t.mapping===Da?(this._cubemapMaterial===null&&(this._cubemapMaterial=om()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=am()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Xy(),this._integrationMaterial=qy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Rm);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-Gy)r.roughness.value=l,this._renderCube(t,o,this._integrationMaterial);else{let h=l>0?Math.log2(e)+.5*Math.log2(6/(Am*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=h,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Yy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function rm(i,t,e){return new Qo(i,{minFilter:Bs,generateMipmaps:t,type:Pi,colorSpace:bo,depthBuffer:e})}function tl(i,t,e){return new Fi({name:i,uniforms:t,vertexShader:Ve.cube_vert,fragmentShader:e,side:Zn,blending:Gr,depthTest:!1,depthWrite:!1})}function Xy(){return tl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Am}u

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
	`)}function qy(){return tl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rm}},`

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
	`)}function Yy(){return tl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zy}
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
	`)}function am(){return tl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function om(){return tl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Zy(i){let t=new WeakMap,e=new WeakMap,n=null;function s(m,d=!1){return m==null?null:d?o(m):r(m)}function r(m){if(m&&m.isTexture){let d=m.mapping;if(d===Dc||d===Fc)if(t.has(m)){let y=t.get(m).texture;return l(y,m.mapping)}else{let y=m.image;if(y&&y.height>0){let S=new Qo(y.height);return S.fromEquirectangularTexture(i,m),t.set(m,S),m.addEventListener("dispose",u),l(S.texture,m.mapping)}else return null}}return m}function o(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let d=m.mapping,y=d===Dc||d===Fc,S=d===Wr||d===Da;if(y||S){let _=e.get(m),x=_!==void 0?_.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==x)return n===null&&(n=new Ba(i)),_=y?n.fromEquirectangular(m,_):n.fromCubemap(m,_),_.texture.pmremVersion=m.pmremVersion,e.set(m,_),_.texture;if(_!==void 0)return _.texture;{let T=m.image;return y&&T&&T.height>0||S&&T&&h(T)?(n===null&&(n=new Ba(i)),_=y?n.fromEquirectangular(m):n.fromCubemap(m),_.texture.pmremVersion=m.pmremVersion,e.set(m,_),m.addEventListener("dispose",f),_.texture):null}}}return m}function l(m,d){return d===Dc?m.mapping=Wr:d===Fc&&(m.mapping=Da),m}function h(m){let d=0,y=6;for(let S=0;S<y;S++)m[S]!==void 0&&d++;return d===y}function u(m){let d=m.target;d.removeEventListener("dispose",u);let y=t.get(d);y!==void 0&&(t.delete(d),y.dispose())}function f(m){let d=m.target;d.removeEventListener("dispose",f);let y=e.get(d);y!==void 0&&(e.delete(d),y.dispose())}function g(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function Ky(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&go("WebGLRenderer: "+n+" extension not supported."),s}}}function Jy(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(y=>delete s[y]);function l(y){h(y.target)}function h(y){y.index!==null&&t.remove(y.index);for(let _ in y.attributes)t.remove(y.attributes[_]);y.removeEventListener("dispose",l),delete s[y.id],o.unregister(y);let S=r.get(y);S&&(t.remove(S),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,e.memory.geometries--}function u(y,S){return s[S.id]!==void 0||(S.addEventListener("dispose",l),s[S.id]=new WeakRef(S),o.register(S,S.id,S),e.memory.geometries++),S}function f(y){let S=y.attributes;for(let _ in S)t.update(S[_],i.ARRAY_BUFFER)}function g(y){let S=y.index,_=y.attributes.position,x=0;if(_===void 0)return;let T=S!==null?S.array.length:_.array.length/3-1,O=_.count>=65535?Ro:Ao,A=new O(Math.ceil(T/3)*6,1),z=A.array;if(S!==null){let v=S.array;x=S.version;for(let C=0,K=0;C<T;C+=3){let X=v[C+0],et=v[C+1],$=v[C+2];z[K++]=X,z[K++]=et,z[K++]=et,z[K++]=$,z[K++]=$,z[K++]=X}}else{x=_.version;for(let v=0,C=0;v<T;v+=3){let K=v+0,X=v+1,et=v+2;z[C++]=K,z[C++]=X,z[C++]=X,z[C++]=et,z[C++]=et,z[C++]=K}}A.version=x;let k=r.get(y);k&&t.remove(k),r.set(y,A)}function m(y){let S=r.get(y);if(S){let _=y.index;_!==null&&S.version<_.version&&g(y)}else g(y);return r.get(y)}function d(){for(let y in s){let S=s[y].deref();S!==void 0&&h(S)}}return{get:u,update:f,getWireframeAttribute:m,dispose:d}}function $y(i,t,e){let n;function s(g){n=g}let r,o;function l(g){r=g.type,o=g.bytesPerElement}function h(g,m){i.drawElements(n,m,r,g*o),e.update(m,n,1)}function u(g,m,d){d!==0&&(i.drawElementsInstanced(n,m,r,g*o,d),e.update(m,n,d))}function f(g,m,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,g,0,d);let S=0;for(let _=0;_<d;_++)S+=m[_];e.update(S,n,1)}this.setMode=s,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function jy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:Fe("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Qy(i,t,e){let n=new WeakMap,s=new yn;function r(o,l,h){let u=o.morphTargetInfluences,f=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,g=f!==void 0?f.length:0,m=n.get(l);if(m===void 0||m.count!==g){let K=function(){v.dispose(),n.delete(l),l.removeEventListener("dispose",K)};m!==void 0&&m.texture.dispose();let d=l.morphAttributes.position!==void 0,y=l.morphAttributes.normal!==void 0,S=l.morphAttributes.color!==void 0,_=l.morphAttributes.position||[],x=l.morphAttributes.normal||[],T=l.morphAttributes.color||[],O=0;d===!0&&(O=1),y===!0&&(O=2),S===!0&&(O=3);let A=l.attributes.position.count*O,z=1;A>t.maxTextureSize&&(z=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let k=new Float32Array(A*z*4*g),v=new wo(k,A,z,g);v.type=fi,v.needsUpdate=!0;let C=O*4;for(let X=0;X<g;X++){let et=_[X],$=x[X],rt=T[X],J=A*z*4*X;for(let dt=0;dt<et.count;dt++){let _t=dt*C;d===!0&&(s.fromBufferAttribute(et,dt),k[J+_t+0]=s.x,k[J+_t+1]=s.y,k[J+_t+2]=s.z,k[J+_t+3]=0),y===!0&&(s.fromBufferAttribute($,dt),k[J+_t+4]=s.x,k[J+_t+5]=s.y,k[J+_t+6]=s.z,k[J+_t+7]=0),S===!0&&(s.fromBufferAttribute(rt,dt),k[J+_t+8]=s.x,k[J+_t+9]=s.y,k[J+_t+10]=s.z,k[J+_t+11]=rt.itemSize===4?s.w:1)}}m={count:g,texture:v,size:new he(A,z)},n.set(l,m),l.addEventListener("dispose",K)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let S=0;S<u.length;S++)d+=u[S];let y=l.morphTargetsRelative?1:1-d;h.getUniforms().setValue(i,"morphTargetBaseInfluence",y),h.getUniforms().setValue(i,"morphTargetInfluences",u)}h.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),h.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function tv(i,t,e,n,s){let r=new WeakMap;function o(u){let f=s.render.frame,g=u.geometry,m=t.get(u,g);if(r.get(m)!==f&&(t.update(m),r.set(m,f)),u.isInstancedMesh&&(u.hasEventListener("dispose",h)===!1&&u.addEventListener("dispose",h),r.get(u)!==f&&(e.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,i.ARRAY_BUFFER),r.set(u,f))),u.isSkinnedMesh){let d=u.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return m}function l(){r=new WeakMap}function h(u){let f=u.target;f.removeEventListener("dispose",h),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:o,dispose:l}}var ev={[qu]:"LINEAR_TONE_MAPPING",[Yu]:"REINHARD_TONE_MAPPING",[Zu]:"CINEON_TONE_MAPPING",[Vo]:"ACES_FILMIC_TONE_MAPPING",[Ju]:"AGX_TONE_MAPPING",[$u]:"NEUTRAL_TONE_MAPPING",[Ku]:"CUSTOM_TONE_MAPPING"};function nv(i,t,e,n,s,r){let o=new di(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,h=null,u=null,f=new En;f.setAttribute("position",new He([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new He([0,2,0,0,2,0],2));let g=new xc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new Me(f,g),d=new Ho(-1,1,1,-1,0,1),y=null,S=null,_=!1,x,T=null,O=[],A=!1;this.setSize=function(z,k){o.setSize(z,k),l!==null&&l.setSize(z,k),h!==null&&h.setSize(z,k);for(let v=0;v<O.length;v++){let C=O[v];C.setSize&&C.setSize(z,k)}},this.setEffects=function(z){O=z,A=O.length>0&&O[0].isRenderPass===!0;let k=o.width,v=o.height;O.length>0&&l===null&&(l=new di(k,v,{type:Pi,depthBuffer:!1,stencilBuffer:!1}),h=new di(k,v,{type:Pi,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&O.some(K=>K.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&u===null&&(u=new Fs(k,v),r===!0&&(u.format=ks,u.type=Xr)),o.dispose(),o.depthTexture=C?u:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let K=0;K<O.length;K++){let X=O[K];X.setSize&&X.setSize(k,v),C&&X.needsDepthTexture===!0&&X.setDepthTexture&&X.setDepthTexture(u)}},this.begin=function(z,k){if(_||z.toneMapping===us&&O.length===0)return!1;if(T=k,k!==null){let v=k.width,C=k.height;(o.width!==v||o.height!==C)&&this.setSize(v,C)}return A===!1&&z.setRenderTarget(o),x=z.toneMapping,z.toneMapping=us,!0},this.hasRenderPass=function(){return A},this.end=function(z,k){z.toneMapping=x,_=!0;let v=o,C=l;for(let K=0;K<O.length;K++){let X=O[K];X.enabled!==!1&&(X.render(z,C,v,k),X.needsSwap!==!1&&(v=C,C=C===l?h:l))}if(y!==z.outputColorSpace||S!==z.toneMapping){y=z.outputColorSpace,S=z.toneMapping,g.defines={},$e.getTransfer(y)===cn&&(g.defines.SRGB_TRANSFER="");let K=ev[S];K&&(g.defines[K]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=v.texture,z.setRenderTarget(T),z.render(m,d),T=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),f.dispose(),g.dispose()}}var Cm=new ei,Pm=new Fs(1,1),Im=new Lo(1),Lm=new wo,Nm=new rc,Dm=new Io,lm=[],cm=[],hm=new Float32Array(16),um=new Float32Array(9),dm=new Float32Array(4);function ka(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=lm[s];if(r===void 0&&(r=new Float32Array(s),lm[s]=r),t!==0){n.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(r,l)}return r}function zn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Gn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Eh(i,t){let e=cm[t];e===void 0&&(e=new Int32Array(t),cm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function iv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(zn(e,t))return;i.uniform2fv(this.addr,t),Gn(e,t)}}function rv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(zn(e,t))return;i.uniform3fv(this.addr,t),Gn(e,t)}}function av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(zn(e,t))return;i.uniform4fv(this.addr,t),Gn(e,t)}}function ov(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(zn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Gn(e,t)}else{if(zn(e,n))return;dm.set(n),i.uniformMatrix2fv(this.addr,!1,dm),Gn(e,n)}}function lv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(zn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Gn(e,t)}else{if(zn(e,n))return;um.set(n),i.uniformMatrix3fv(this.addr,!1,um),Gn(e,n)}}function cv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(zn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Gn(e,t)}else{if(zn(e,n))return;hm.set(n),i.uniformMatrix4fv(this.addr,!1,hm),Gn(e,n)}}function hv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(zn(e,t))return;i.uniform2iv(this.addr,t),Gn(e,t)}}function dv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(zn(e,t))return;i.uniform3iv(this.addr,t),Gn(e,t)}}function fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(zn(e,t))return;i.uniform4iv(this.addr,t),Gn(e,t)}}function pv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(zn(e,t))return;i.uniform2uiv(this.addr,t),Gn(e,t)}}function gv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(zn(e,t))return;i.uniform3uiv(this.addr,t),Gn(e,t)}}function xv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(zn(e,t))return;i.uniform4uiv(this.addr,t),Gn(e,t)}}function wh(i){return i.version===0&&(i.compareFunction=od,i.needsUpdate=!0),i}function _v(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=wh(Pm):r=Cm,e.setTexture2D(t||r,s)}function yv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Nm,s)}function vv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=wh(Im):r=Dm,e.setTextureCube(t||r,s)}function Mv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Lm,s)}function bv(i){switch(i){case 5126:return iv;case 35664:return sv;case 35665:return rv;case 35666:return av;case 35674:return ov;case 35675:return lv;case 35676:return cv;case 5124:case 35670:return hv;case 35667:case 35671:return uv;case 35668:case 35672:return dv;case 35669:case 35673:return fv;case 5125:return pv;case 36294:return mv;case 36295:return gv;case 36296:return xv;case 35678:case 36198:case 36298:case 36306:case 35682:return _v;case 35679:case 36299:case 36307:return yv;case 35680:case 36300:case 36308:case 36293:return vv;case 36289:case 36303:case 36311:case 36292:return Mv}}function Sv(i,t){i.uniform1fv(this.addr,t)}function Ev(i,t){let e=ka(t,this.size,2);i.uniform2fv(this.addr,e)}function wv(i,t){let e=ka(t,this.size,3);i.uniform3fv(this.addr,e)}function Tv(i,t){let e=ka(t,this.size,4);i.uniform4fv(this.addr,e)}function Av(i,t){let e=ka(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Rv(i,t){let e=ka(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Cv(i,t){let e=ka(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Pv(i,t){i.uniform1iv(this.addr,t)}function Iv(i,t){i.uniform2iv(this.addr,t)}function Lv(i,t){i.uniform3iv(this.addr,t)}function Nv(i,t){i.uniform4iv(this.addr,t)}function Dv(i,t){i.uniform1uiv(this.addr,t)}function Fv(i,t){i.uniform2uiv(this.addr,t)}function Uv(i,t){i.uniform3uiv(this.addr,t)}function Ov(i,t){i.uniform4uiv(this.addr,t)}function Bv(i,t,e){let n=this.cache,s=t.length,r=Eh(e,s);zn(n,r)||(i.uniform1iv(this.addr,r),Gn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=wh(Pm):o=Cm;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||o,r[l])}function kv(i,t,e){let n=this.cache,s=t.length,r=Eh(e,s);zn(n,r)||(i.uniform1iv(this.addr,r),Gn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Nm,r[o])}function Hv(i,t,e){let n=this.cache,s=t.length,r=Eh(e,s);zn(n,r)||(i.uniform1iv(this.addr,r),Gn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=wh(Im):o=Dm;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||o,r[l])}function zv(i,t,e){let n=this.cache,s=t.length,r=Eh(e,s);zn(n,r)||(i.uniform1iv(this.addr,r),Gn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Lm,r[o])}function Gv(i){switch(i){case 5126:return Sv;case 35664:return Ev;case 35665:return wv;case 35666:return Tv;case 35674:return Av;case 35675:return Rv;case 35676:return Cv;case 5124:case 35670:return Pv;case 35667:case 35671:return Iv;case 35668:case 35672:return Lv;case 35669:case 35673:return Nv;case 5125:return Dv;case 36294:return Fv;case 36295:return Uv;case 36296:return Ov;case 35678:case 36198:case 36298:case 36306:case 35682:return Bv;case 35679:case 36299:case 36307:return kv;case 35680:case 36300:case 36308:case 36293:return Hv;case 36289:case 36303:case 36311:case 36292:return zv}}var Md=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=bv(e.type)}},bd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Gv(e.type)}},Sd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},yd=/(\w+)(\])?(\[|\.)?/g;function fm(i,t){i.seq.push(t),i.map[t.id]=t}function Vv(i,t,e){let n=i.name,s=n.length;for(yd.lastIndex=0;;){let r=yd.exec(n),o=yd.lastIndex,l=r[1],h=r[2]==="]",u=r[3];if(h&&(l=l|0),u===void 0||u==="["&&o+2===s){fm(e,u===void 0?new Md(l,i,t):new bd(l,i,t));break}else{let g=e.map[l];g===void 0&&(g=new Sd(l),fm(e,g)),e=g}}}var Oa=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=t.getActiveUniform(e,o),h=t.getUniformLocation(e,l.name);Vv(l,h,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let l=e[r],h=n[l.id];h.needsUpdate!==!1&&l.setValue(t,h.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function pm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Wv=37297,Xv=0;function qv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}var mm=new Oe;function Yv(i){$e._getMatrix(mm,$e.workingColorSpace,i);let t=`mat3( ${mm.elements.map(e=>e.toFixed(4))} )`;switch($e.getTransfer(i)){case So:return[t,"LinearTransferOETF"];case cn:return[t,"sRGBTransferOETF"];default:return Re("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function gm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+qv(i.getShaderSource(t),l)}else return r}function Zv(i,t){let e=Yv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Kv={[qu]:"Linear",[Yu]:"Reinhard",[Zu]:"Cineon",[Vo]:"ACESFilmic",[Ju]:"AgX",[$u]:"Neutral",[Ku]:"Custom"};function Jv(i,t){let e=Kv[t];return e===void 0?(Re("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var bh=new Y;function $v(){$e.getLuminanceCoefficients(bh);let i=bh.x.toFixed(4),t=bh.y.toFixed(4),e=bh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jo).join(`
`)}function Qv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function t1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function jo(i){return i!==""}function xm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function _m(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var e1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ed(i){return i.replace(e1,n1)}function n1(i,t){let e=Ve[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ed(e)}var i1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ym(i){return i.replace(i1,s1)}function s1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var r1={[zr]:"SHADOWMAP_TYPE_PCF",[La]:"SHADOWMAP_TYPE_VSM"};function a1(i){return r1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var o1={[Da]:"ENVMAP_MODE_REFRACTION"};function l1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":o1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var c1={[Xu]:"ENVMAP_BLENDING_MULTIPLY",[Up]:"ENVMAP_BLENDING_MIX",[Op]:"ENVMAP_BLENDING_ADD"};function h1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":c1[i.combine]||"ENVMAP_BLENDING_NONE"}function u1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,l=e.fragmentShader,h=a1(e),u=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=l1(e),g=h1(e),m=jv(e),d=Qv(r),y=s.createProgram(),S,_,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(jo).join(`
`),S.length>0&&(S+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(jo).join(`
`),_.length>0&&(_+=`
`)):(S=[vm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jo).join(`
`),_=[vm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMap?"#define "+g:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==us?"#define TONE_MAPPING":"",e.toneMapping!==us?Ve.tonemapping_pars_fragment:"",e.toneMapping!==us?Jv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,Zv("linearToOutputTexel",e.outputColorSpace),$v(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(jo).join(`
`)),o=Ed(o),o=xm(o,e),o=_m(o,e),l=Ed(l),l=xm(l,e),l=_m(l,e),o=ym(o),l=ym(l),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,S=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,_=["#define varying in",e.glslVersion===ld?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ld?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let T=x+S+o,O=x+_+l,A=pm(s,s.VERTEX_SHADER,T),z=pm(s,s.FRAGMENT_SHADER,O);s.attachShader(y,A),s.attachShader(y,z),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function k(X){if(i.debug.checkShaderErrors){let et=s.getProgramInfoLog(y)||"",$=s.getShaderInfoLog(A)||"",rt=s.getShaderInfoLog(z)||"",J=et.trim(),dt=$.trim(),_t=rt.trim(),ft=!0,Pt=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(ft=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,A,z);else{let pt=gm(s,A,"vertex"),wt=gm(s,z,"fragment");Fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+X.name+`
Material Type: `+X.type+`

Program Info Log: `+J+`
`+pt+`
`+wt)}else J!==""?Re("WebGLProgram: Program Info Log:",J):(dt===""||_t==="")&&(Pt=!1);Pt&&(X.diagnostics={runnable:ft,programLog:J,vertexShader:{log:dt,prefix:S},fragmentShader:{log:_t,prefix:_}})}s.deleteShader(A),s.deleteShader(z),v=new Oa(s,y),C=t1(s,y)}let v;this.getUniforms=function(){return v===void 0&&k(this),v};let C;this.getAttributes=function(){return C===void 0&&k(this),C};let K=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return K===!1&&(K=s.getProgramParameter(y,Wv)),K},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Xv++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=A,this.fragmentShader=z,this}var d1=0,wd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Td(t),e.set(t,n)),n}},Td=class{constructor(t){this.id=d1++,this.code=t,this.usedTimes=0}};function f1(i){return i===xr||i===Ko||i===Jo}function p1(i,t,e,n,s,r){let o=new Ta,l=new wd,h=new Set,u=[],f=new Map,g=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return h.add(v),v===0?"uv":`uv${v}`}function y(v,C,K,X,et,$){let rt=X.fog,J=et.geometry,dt=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?X.environment:null,_t=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,ft=t.get(v.envMap||dt,_t),Pt=m[v.type],pt=n.precision;v.precision!==null&&(pt=n.getMaxPrecision(v.precision),pt!==v.precision&&Re("WebGLProgram.getParameters:",v.precision,"not supported, using",pt,"instead."));let wt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Ct=wt!==void 0?wt.length:0,ie=0;J.morphAttributes.position!==void 0&&(ie=1),J.morphAttributes.normal!==void 0&&(ie=2),J.morphAttributes.color!==void 0&&(ie=3);let we,vt,Wt,ne;if(Pt){let jt=fs[Pt];we=jt.vertexShader,vt=jt.fragmentShader}else{we=v.vertexShader,vt=v.fragmentShader;let jt=l.getVertexShaderStage(v),an=l.getFragmentShaderStage(v);l.update(v,jt,an),Wt=jt.id,ne=an.id}let fe=i.getRenderTarget(),qt=i.state.buffers.depth.getReversed(),St=et.isInstancedMesh===!0,Gt=et.isBatchedMesh===!0,$t=!!v.map,Se=!!v.matcap,Ae=!!ft,se=Ae&&ft.isPMREMTexture===!0,We=!!v.aoMap,rn=!!v.lightMap,Ft=!!v.bumpMap&&v.wireframe===!1,Ze=!!v.normalMap,ni=!!v.displacementMap,vn=!!v.emissiveMap,Cn=!!v.metalnessMap,An=!!v.roughnessMap,Wn=v.anisotropy>0,nt=v.clearcoat>0,Un=v.diffuseRoughness>0,Ut=v.dispersion>0,pe=v.retroreflectivity>0,Yt=v.iridescence>0,pn=v.sheen>0,te=v.transmission>0,Pe=Wn&&!!v.anisotropyMap,U=nt&&!!v.clearcoatMap,w=nt&&!!v.clearcoatNormalMap,ct=nt&&!!v.clearcoatRoughnessMap,Ot=Un&&!!v.diffuseRoughnessMap,At=Yt&&!!v.iridescenceMap,kt=Yt&&!!v.iridescenceThicknessMap,Vt=pn&&!!v.sheenColorMap,Mt=pn&&!!v.sheenRoughnessMap,bt=!!v.specularMap,Zt=!!v.specularColorMap,q=!!v.specularIntensityMap,Q=te&&!!v.transmissionMap,ot=te&&!!v.thicknessMap,Rt=!!v.gradientMap,Dt=!!v.alphaMap,Ht=v.alphaTest>0,Kt=!!v.alphaHash,Te=!!v.extensions,Bt=us;v.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(Bt=i.toneMapping);let ye=se?ft.isCompressedCubeTexture?ft.image[0].mipmaps:ft.mipmaps:null,De={shaderID:Pt,shaderType:v.type,shaderName:v.name,vertexShader:we,fragmentShader:vt,defines:v.defines,customVertexShaderID:Wt,customFragmentShaderID:ne,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:pt,batching:Gt,batchingColor:Gt&&et._colorsTexture!==null,instancing:St,instancingColor:St&&et.instanceColor!==null,instancingMorph:St&&et.morphTexture!==null,outputColorSpace:fe===null?i.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:$e.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:$t,matcap:Se,envMap:Ae,envMapMode:Ae&&ft.mapping,envMapPMREM:se,envMapMaxLod:se?ye.length-1:null,envMapSize:se?ye[0].width:null,aoMap:We,lightMap:rn,bumpMap:Ft,normalMap:Ze,displacementMap:ni,emissiveMap:vn,normalMapObjectSpace:Ze&&v.normalMapType===Hp,normalMapTangentSpace:Ze&&v.normalMapType===vh,packedNormalMap:Ze&&v.normalMapType===vh&&f1(v.normalMap.format),metalnessMap:Cn,roughnessMap:An,anisotropy:Wn,anisotropyMap:Pe,clearcoat:nt,clearcoatMap:U,clearcoatNormalMap:w,clearcoatRoughnessMap:ct,diffuseRoughness:Un,diffuseRoughnessMap:Ot,dispersion:Ut,retroreflection:pe,iridescence:Yt,iridescenceMap:At,iridescenceThicknessMap:kt,sheen:pn,sheenColorMap:Vt,sheenRoughnessMap:Mt,specularMap:bt,specularColorMap:Zt,specularIntensityMap:q,transmission:te,transmissionMap:Q,thicknessMap:ot,gradientMap:Rt,opaque:v.transparent===!1&&v.blending===Na&&v.alphaToCoverage===!1,alphaMap:Dt,alphaTest:Ht,alphaHash:Kt,combine:v.combine,mapUv:$t&&d(v.map.channel),aoMapUv:We&&d(v.aoMap.channel),lightMapUv:rn&&d(v.lightMap.channel),bumpMapUv:Ft&&d(v.bumpMap.channel),normalMapUv:Ze&&d(v.normalMap.channel),displacementMapUv:ni&&d(v.displacementMap.channel),emissiveMapUv:vn&&d(v.emissiveMap.channel),metalnessMapUv:Cn&&d(v.metalnessMap.channel),roughnessMapUv:An&&d(v.roughnessMap.channel),anisotropyMapUv:Pe&&d(v.anisotropyMap.channel),clearcoatMapUv:U&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ot&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:At&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&d(v.sheenRoughnessMap.channel),specularMapUv:bt&&d(v.specularMap.channel),specularColorMapUv:Zt&&d(v.specularColorMap.channel),specularIntensityMapUv:q&&d(v.specularIntensityMap.channel),transmissionMapUv:Q&&d(v.transmissionMap.channel),thicknessMapUv:ot&&d(v.thicknessMap.channel),alphaMapUv:Dt&&d(v.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(Ze||Wn),vertexNormals:!!J.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:et.isPoints===!0&&!!J.attributes.uv&&($t||Dt),fog:!!rt,useFog:v.fog===!0,fogExp2:!!rt&&rt.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||J.attributes.normal===void 0&&Ze===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:qt,skinning:et.isSkinnedMesh===!0,hasPositionAttribute:J.attributes.position!==void 0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:ie,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:$.filter(jt=>jt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&K.length>0,shadowMapType:i.shadowMap.type,toneMapping:Bt,decodeVideoTexture:$t&&v.map.isVideoTexture===!0&&$e.getTransfer(v.map.colorSpace)===cn,decodeVideoTextureEmissive:vn&&v.emissiveMap.isVideoTexture===!0&&$e.getTransfer(v.emissiveMap.colorSpace)===cn,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Kn,flipSided:v.side===Zn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Te&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&v.extensions.multiDraw===!0||Gt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return De.vertexUv1s=h.has(1),De.vertexUv2s=h.has(2),De.vertexUv3s=h.has(3),h.clear(),De}function S(v){let C=[];if(v.shaderID?C.push(v.shaderID):(C.push(v.customVertexShaderID),C.push(v.customFragmentShaderID)),v.defines!==void 0)for(let K in v.defines)C.push(K),C.push(v.defines[K]);return v.isRawShaderMaterial===!1&&(_(C,v),x(C,v),C.push(i.outputColorSpace)),C.push(v.customProgramCacheKey),C.join()}function _(v,C){v.push(C.precision),v.push(C.outputColorSpace),v.push(C.envMapMode),v.push(C.envMapPMREM),v.push(C.envMapMaxLod),v.push(C.envMapSize),v.push(C.mapUv),v.push(C.alphaMapUv),v.push(C.lightMapUv),v.push(C.aoMapUv),v.push(C.bumpMapUv),v.push(C.normalMapUv),v.push(C.displacementMapUv),v.push(C.emissiveMapUv),v.push(C.metalnessMapUv),v.push(C.roughnessMapUv),v.push(C.anisotropyMapUv),v.push(C.clearcoatMapUv),v.push(C.clearcoatNormalMapUv),v.push(C.clearcoatRoughnessMapUv),v.push(C.diffuseRoughnessMapUv),v.push(C.iridescenceMapUv),v.push(C.iridescenceThicknessMapUv),v.push(C.sheenColorMapUv),v.push(C.sheenRoughnessMapUv),v.push(C.specularMapUv),v.push(C.specularColorMapUv),v.push(C.specularIntensityMapUv),v.push(C.transmissionMapUv),v.push(C.thicknessMapUv),v.push(C.combine),v.push(C.fogExp2),v.push(C.sizeAttenuation),v.push(C.morphTargetsCount),v.push(C.numSunLights),v.push(C.numDirLights),v.push(C.numPointLights),v.push(C.numSpotLights),v.push(C.numSpotLightMaps),v.push(C.numHemiLights),v.push(C.numRectAreaLights),v.push(C.numSunLightShadows),v.push(C.numDirLightShadows),v.push(C.numPointLightShadows),v.push(C.numSpotLightShadows),v.push(C.numSpotLightShadowsWithMaps),v.push(C.numLightProbes),v.push(C.numLightProbeGrids),v.push(C.shadowMapType),v.push(C.toneMapping),v.push(C.numClippingPlanes),v.push(C.numClipIntersection),v.push(C.depthPacking)}function x(v,C){o.disableAll(),C.instancing&&o.enable(0),C.instancingColor&&o.enable(1),C.instancingMorph&&o.enable(2),C.matcap&&o.enable(3),C.envMap&&o.enable(4),C.normalMapObjectSpace&&o.enable(5),C.normalMapTangentSpace&&o.enable(6),C.clearcoat&&o.enable(7),C.iridescence&&o.enable(8),C.alphaTest&&o.enable(9),C.vertexColors&&o.enable(10),C.vertexAlphas&&o.enable(11),C.vertexUv1s&&o.enable(12),C.vertexUv2s&&o.enable(13),C.vertexUv3s&&o.enable(14),C.vertexTangents&&o.enable(15),C.anisotropy&&o.enable(16),C.alphaHash&&o.enable(17),C.batching&&o.enable(18),C.dispersion&&o.enable(19),C.retroreflection&&o.enable(24),C.diffuseRoughness&&o.enable(25),C.batchingColor&&o.enable(20),C.gradientMap&&o.enable(21),C.packedNormalMap&&o.enable(22),C.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),C.fog&&o.enable(0),C.useFog&&o.enable(1),C.flatShading&&o.enable(2),C.logarithmicDepthBuffer&&o.enable(3),C.reversedDepthBuffer&&o.enable(4),C.skinning&&o.enable(5),C.morphTargets&&o.enable(6),C.morphNormals&&o.enable(7),C.morphColors&&o.enable(8),C.premultipliedAlpha&&o.enable(9),C.shadowMapEnabled&&o.enable(10),C.doubleSided&&o.enable(11),C.flipSided&&o.enable(12),C.useDepthPacking&&o.enable(13),C.dithering&&o.enable(14),C.transmission&&o.enable(15),C.sheen&&o.enable(16),C.opaque&&o.enable(17),C.pointsUvs&&o.enable(18),C.decodeVideoTexture&&o.enable(19),C.decodeVideoTextureEmissive&&o.enable(20),C.alphaToCoverage&&o.enable(21),C.numLightProbeGrids>0&&o.enable(22),C.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function T(v){let C=m[v.type],K;if(C){let X=fs[C];K=em.clone(X.uniforms)}else K=v.uniforms;return K}function O(v,C){let K=f.get(C);return K!==void 0?++K.usedTimes:(K=new u1(i,C,v,s),u.push(K),f.set(C,K)),K}function A(v){if(--v.usedTimes===0){let C=u.indexOf(v);u[C]=u[u.length-1],u.pop(),f.delete(v.cacheKey),v.destroy()}}function z(v){l.remove(v)}function k(){l.dispose()}return{getParameters:y,getProgramCacheKey:S,getUniforms:T,acquireProgram:O,releaseProgram:A,releaseShaderCache:z,programs:u,dispose:k}}function m1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,h){i.get(o)[l]=h}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function g1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Mm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function bm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(m){let d=0;return m.isInstancedMesh&&(d+=2),m.isSkinnedMesh&&(d+=1),d}function l(m,d,y,S,_,x){let T=i[t];return T===void 0?(T={id:m.id,object:m,geometry:d,material:y,materialVariant:o(m),groupOrder:S,renderOrder:m.renderOrder,z:_,group:x},i[t]=T):(T.id=m.id,T.object=m,T.geometry=d,T.material=y,T.materialVariant=o(m),T.groupOrder=S,T.renderOrder=m.renderOrder,T.z=_,T.group=x),t++,T}function h(m,d,y,S,_,x,T){T.reversedDepth===!0&&(_=-_);let O=l(m,d,y,S,_,x);y.transmission>0?n.push(O):y.transparent===!0?s.push(O):e.push(O)}function u(m,d,y,S,_,x){let T=l(m,d,y,S,_,x);y.transmission>0?n.unshift(T):y.transparent===!0?s.unshift(T):e.unshift(T)}function f(m,d){e.length>1&&e.sort(m||g1),n.length>1&&n.sort(d||Mm),s.length>1&&s.sort(d||Mm)}function g(){for(let m=t,d=i.length;m<d;m++){let y=i[m];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:h,unshift:u,finish:g,sort:f}}function x1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new bm,i.set(n,[o])):s>=r.length?(o=new bm,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function _1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Y,color:new Ne};break;case"SpotLight":e={position:new Y,direction:new Y,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":e={color:new Ne,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[t.id]=e,e}}}function y1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var v1=0;function M1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function b1(i){let t=new _1,e=y1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new Y);let s=new Y,r=new nn,o=new nn;function l(u){let f=0,g=0,m=0;for(let $=0;$<9;$++)n.probe[$].set(0,0,0);let d=0,y=0,S=0,_=0,x=0,T=0,O=0,A=0,z=0,k=0,v=0,C=0,K=0,X=0;u.sort(M1);for(let $=0,rt=u.length;$<rt;$++){let J=u[$],dt=J.color,_t=J.intensity,ft=J.distance,Pt=null;if(J.shadow&&J.shadow.map&&(J.shadow.map.texture.format===xr?Pt=J.shadow.map.texture:Pt=J.shadow.map.depthTexture||J.shadow.map.texture),J.isAmbientLight)f+=dt.r*_t,g+=dt.g*_t,m+=dt.b*_t;else if(J.isLightProbe){for(let pt=0;pt<9;pt++)n.probe[pt].addScaledVector(J.sh.coefficients[pt],_t);X++}else if(J.isSunLight){let pt=t.get(J);if(pt.color.copy(J.color).multiplyScalar(J.intensity),J.castShadow){let wt=J.shadow,Ct=e.get(J);Ct.shadowIntensity=wt.intensity,Ct.shadowBias=wt.bias,Ct.shadowNormalBias=wt.normalBias,Ct.shadowRadius=wt.radius,Ct.shadowMapSize.copy(wt.mapSize).multiply(wt.getFrameExtents()),n.sunShadow[y]=Ct,n.sunShadowMap[y]=Pt;let ie=wt.getViewportCount();for(let we=0;we<ie;we++)n.sunShadowMatrix[S+we]=wt.getMatrix(we),n.sunShadowCascade[S+we]=wt._cascadeData[we];S+=ie,y++}n.sun[d]=pt,d++}else if(J.isDirectionalLight){let pt=t.get(J);if(pt.color.copy(J.color).multiplyScalar(J.intensity),J.castShadow){let wt=J.shadow,Ct=e.get(J);Ct.shadowIntensity=wt.intensity,Ct.shadowBias=wt.bias,Ct.shadowNormalBias=wt.normalBias,Ct.shadowRadius=wt.radius,Ct.shadowMapSize=wt.mapSize,n.directionalShadow[_]=Ct,n.directionalShadowMap[_]=Pt,n.directionalShadowMatrix[_]=J.shadow.matrix,z++}n.directional[_]=pt,_++}else if(J.isSpotLight){let pt=t.get(J);pt.position.setFromMatrixPosition(J.matrixWorld),pt.color.copy(dt).multiplyScalar(_t),pt.distance=ft,pt.coneCos=Math.cos(J.angle),pt.penumbraCos=Math.cos(J.angle*(1-J.penumbra)),pt.decay=J.decay,n.spot[T]=pt;let wt=J.shadow;if(J.map&&(n.spotLightMap[C]=J.map,C++,wt.updateMatrices(J),J.castShadow&&K++),n.spotLightMatrix[T]=wt.matrix,J.castShadow){let Ct=e.get(J);Ct.shadowIntensity=wt.intensity,Ct.shadowBias=wt.bias,Ct.shadowNormalBias=wt.normalBias,Ct.shadowRadius=wt.radius,Ct.shadowMapSize=wt.mapSize,n.spotShadow[T]=Ct,n.spotShadowMap[T]=Pt,v++}T++}else if(J.isRectAreaLight){let pt=t.get(J);pt.color.copy(dt).multiplyScalar(_t),pt.halfWidth.set(J.width*.5,0,0),pt.halfHeight.set(0,J.height*.5,0),n.rectArea[O]=pt,O++}else if(J.isPointLight){let pt=t.get(J);if(pt.color.copy(J.color).multiplyScalar(J.intensity),pt.distance=J.distance,pt.decay=J.decay,J.castShadow){let wt=J.shadow,Ct=e.get(J);Ct.shadowIntensity=wt.intensity,Ct.shadowBias=wt.bias,Ct.shadowNormalBias=wt.normalBias,Ct.shadowRadius=wt.radius,Ct.shadowMapSize=wt.mapSize,Ct.shadowCameraNear=wt.camera.near,Ct.shadowCameraFar=wt.camera.far,n.pointShadow[x]=Ct,n.pointShadowMap[x]=Pt,n.pointShadowMatrix[x]=J.shadow.matrix,k++}n.point[x]=pt,x++}else if(J.isHemisphereLight){let pt=t.get(J);pt.skyColor.copy(J.color).multiplyScalar(_t),pt.groundColor.copy(J.groundColor).multiplyScalar(_t),n.hemi[A]=pt,A++}}O>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ae.LTC_FLOAT_1,n.rectAreaLTC2=ae.LTC_FLOAT_2):(n.rectAreaLTC1=ae.LTC_HALF_1,n.rectAreaLTC2=ae.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=g,n.ambient[2]=m;let et=n.hash;(et.sunLength!==d||et.directionalLength!==_||et.pointLength!==x||et.spotLength!==T||et.rectAreaLength!==O||et.hemiLength!==A||et.numSunShadows!==y||et.numDirectionalShadows!==z||et.numPointShadows!==k||et.numSpotShadows!==v||et.numSpotMaps!==C||et.numLightProbes!==X)&&(n.sun.length=d,n.directional.length=_,n.spot.length=T,n.rectArea.length=O,n.point.length=x,n.hemi.length=A,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=z,n.directionalShadowMap.length=z,n.directionalShadowMatrix.length=z,n.pointShadow.length=k,n.pointShadowMap.length=k,n.pointShadowMatrix.length=k,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+C-K,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=K,n.numLightProbes=X,et.sunLength=d,et.directionalLength=_,et.pointLength=x,et.spotLength=T,et.rectAreaLength=O,et.hemiLength=A,et.numSunShadows=y,et.numDirectionalShadows=z,et.numPointShadows=k,et.numSpotShadows=v,et.numSpotMaps=C,et.numLightProbes=X,n.version=v1++)}function h(u,f){let g=0,m=0,d=0,y=0,S=0,_=0,x=f.matrixWorldInverse;for(let T=0,O=u.length;T<O;T++){let A=u[T];if(A.isSunLight){let z=n.sun[g];z.direction.setFromMatrixPosition(A.matrixWorld),z.direction.transformDirection(x),g++}else if(A.isDirectionalLight){let z=n.directional[m];z.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),z.direction.sub(s),z.direction.transformDirection(x),m++}else if(A.isSpotLight){let z=n.spot[y];z.position.setFromMatrixPosition(A.matrixWorld),z.position.applyMatrix4(x),z.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),z.direction.sub(s),z.direction.transformDirection(x),y++}else if(A.isRectAreaLight){let z=n.rectArea[S];z.position.setFromMatrixPosition(A.matrixWorld),z.position.applyMatrix4(x),o.identity(),r.copy(A.matrixWorld),r.premultiply(x),o.extractRotation(r),z.halfWidth.set(A.width*.5,0,0),z.halfHeight.set(0,A.height*.5,0),z.halfWidth.applyMatrix4(o),z.halfHeight.applyMatrix4(o),S++}else if(A.isPointLight){let z=n.point[d];z.position.setFromMatrixPosition(A.matrixWorld),z.position.applyMatrix4(x),d++}else if(A.isHemisphereLight){let z=n.hemi[_];z.direction.setFromMatrixPosition(A.matrixWorld),z.direction.transformDirection(x),_++}}}return{setup:l,setupView:h,state:n}}function Sm(i){let t=new b1(i),e=[],n=[],s=[];function r(g){f.camera=g,e.length=0,n.length=0,s.length=0}function o(g){g.isLightProbeGrid?s.push(g):e.push(g)}function l(g){n.push(g)}function h(){t.setup(e),s.sort((g,m)=>g.priority-m.priority||g.id-m.id)}function u(g){t.setupView(e,g)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:h,setupLightsView:u,pushLight:o,pushShadow:l}}function S1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),l;return o===void 0?(l=new Sm(i),t.set(s,[l])):r>=o.length?(l=new Sm(i),o.push(l)):l=o[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var E1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,w1=`uniform sampler2D shadow_pass;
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
}`,T1=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],A1=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],Em=new nn,$o=new Y,vd=new Y;function R1(i,t,e){let n=new ur,s=new he,r=new he,o=new yn,l=new _c,h=new yc,u={},f=e.maxTextureSize,g={[hs]:Zn,[Zn]:hs,[Kn]:Kn},m=new Fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:E1,fragmentShader:w1}),d=m.clone();d.defines.HORIZONTAL_PASS=1;let y=new En;y.setAttribute("position",new Ki(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Me(y,m),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zr;let x=this.type;this.render=function(k,v,C){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||k.length===0)return;this.type===Nc&&(Re("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zr);let K=i.getRenderTarget(),X=i.getActiveCubeFace(),et=i.getActiveMipmapLevel(),$=i.state;$.setBlending(Gr),$.buffers.depth.getReversed()===!0?$.buffers.color.setClear(0,0,0,0):$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let rt=x!==this.type;rt&&v.traverse(function(J){J.material&&(Array.isArray(J.material)?J.material.forEach(dt=>dt.needsUpdate=!0):J.material.needsUpdate=!0)});for(let J=0,dt=k.length;J<dt;J++){let _t=k[J],ft=_t.shadow;if(ft===void 0){Re("WebGLShadowMap:",_t,"has no shadow.");continue}if(ft.autoUpdate===!1&&ft.needsUpdate===!1)continue;s.copy(ft.mapSize);let Pt=ft.getFrameExtents();s.multiply(Pt),r.copy(ft.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/Pt.x),s.x=r.x*Pt.x,ft.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/Pt.y),s.y=r.y*Pt.y,ft.mapSize.y=r.y));let pt=i.state.buffers.depth.getReversed();if(ft.camera._reversedDepth=pt,ft.map===null||rt===!0){if(ft.map!==null&&(ft.map.depthTexture!==null&&(ft.map.depthTexture.dispose(),ft.map.depthTexture=null),ft.map.dispose()),this.type===La){if(_t.isPointLight){Re("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}ft.map=new di(s.x,s.y,{format:xr,type:Pi,minFilter:ti,magFilter:ti,generateMipmaps:!1}),ft.map.texture.name=_t.name+".shadowMap",ft.map.depthTexture=new Fs(s.x,s.y,fi),ft.map.depthTexture.name=_t.name+".shadowMapDepth",ft.map.depthTexture.format=Ps,ft.map.depthTexture.compareFunction=null,ft.map.depthTexture.minFilter=Dn,ft.map.depthTexture.magFilter=Dn}else _t.isPointLight?(ft.map=new Qo(s.x),ft.map.depthTexture=new Lo(s.x,Qi)):(ft.map=new di(s.x,s.y),ft.map.depthTexture=new Fs(s.x,s.y,Qi)),ft.map.depthTexture.name=_t.name+".shadowMap",ft.map.depthTexture.format=Ps,this.type===zr?(ft.map.depthTexture.compareFunction=pt?ad:rd,ft.map.depthTexture.minFilter=ti,ft.map.depthTexture.magFilter=ti):(ft.map.depthTexture.compareFunction=null,ft.map.depthTexture.minFilter=Dn,ft.map.depthTexture.magFilter=Dn);ft.camera.updateProjectionMatrix()}ft.map.isWebGLCubeRenderTarget!==!0&&(ft.map.width!==s.x||ft.map.height!==s.y)&&ft.map.setSize(s.x,s.y);let wt=ft.map.isWebGLCubeRenderTarget?6:ft.getViewportCount();_t.isPointLight!==!0&&ft.updateMatrices(_t,C);let Ct=ft.camera.layers.mask&4294967294?ft.camera.layers:C.layers;for(let ie=0;ie<wt;ie++){let we=ft.getCamera(ie);if(_t.isPointLight){let vt=ft.camera,Wt=ft.matrix,ne=_t.distance||vt.far;ne!==vt.far&&(vt.far=ne,vt.updateProjectionMatrix()),$o.setFromMatrixPosition(_t.matrixWorld),vt.position.copy($o),vd.copy(vt.position),vd.add(T1[ie]),vt.up.copy(A1[ie]),vt.lookAt(vd),vt.updateMatrixWorld(),Wt.makeTranslation(-$o.x,-$o.y,-$o.z),Em.multiplyMatrices(vt.projectionMatrix,vt.matrixWorldInverse),ft._frustum.setFromProjectionMatrix(Em,vt.coordinateSystem,vt.reversedDepth)}if(ft.map.isWebGLCubeRenderTarget)i.setRenderTarget(ft.map,ie),i.clear();else{ie===0&&(i.setRenderTarget(ft.map),i.clear());let vt=ft.getViewport(ie);o.set(r.x*vt.x,r.y*vt.y,r.x*vt.z,r.y*vt.w),$.viewport(o)}n=ft.getFrustum(ie),A(v,C,we,_t,Ct,this.type)}ft.isPointLightShadow!==!0&&this.type===La&&T(ft,C),ft.needsUpdate=!1}x=this.type,_.needsUpdate=!1,i.setRenderTarget(K,X,et)};function T(k,v){let C=t.update(S);m.defines.VSM_SAMPLES!==k.blurSamples&&(m.defines.VSM_SAMPLES=k.blurSamples,d.defines.VSM_SAMPLES=k.blurSamples,m.needsUpdate=!0,d.needsUpdate=!0),k.mapPass===null?k.mapPass=new di(s.x,s.y,{format:xr,type:Pi}):(k.mapPass.width!==k.map.width||k.mapPass.height!==k.map.height)&&k.mapPass.setSize(k.map.width,k.map.height),m.uniforms.shadow_pass.value=k.map.depthTexture,m.uniforms.resolution.value.set(k.map.width,k.map.height),m.uniforms.radius.value=k.radius,i.setRenderTarget(k.mapPass),i.clear(),i.renderBufferDirect(v,null,C,m,S,null),d.uniforms.shadow_pass.value=k.mapPass.texture,d.uniforms.resolution.value.set(k.map.width,k.map.height),d.uniforms.radius.value=k.radius,i.setRenderTarget(k.map),i.clear(),i.renderBufferDirect(v,null,C,d,S,null)}function O(k,v,C,K){let X=null,et=C.isPointLight===!0?k.customDistanceMaterial:k.customDepthMaterial;if(et!==void 0)X=et;else if(X=C.isPointLight===!0?h:l,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let $=X.uuid,rt=v.uuid,J=u[$];J===void 0&&(J={},u[$]=J);let dt=J[rt];dt===void 0&&(dt=X.clone(),J[rt]=dt,v.addEventListener("dispose",z)),X=dt}if(X.visible=v.visible,X.wireframe=v.wireframe,K===La?X.side=v.shadowSide!==null?v.shadowSide:v.side:X.side=v.shadowSide!==null?v.shadowSide:g[v.side],X.alphaMap=v.alphaMap,X.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,X.map=v.map,X.clipShadows=v.clipShadows,X.clippingPlanes=v.clippingPlanes,X.clipIntersection=v.clipIntersection,X.displacementMap=v.displacementMap,X.displacementScale=v.displacementScale,X.displacementBias=v.displacementBias,X.wireframeLinewidth=v.wireframeLinewidth,X.linewidth=v.linewidth,C.isPointLight===!0&&X.isMeshDistanceMaterial===!0){let $=i.properties.get(X);$.light=C}return X}function A(k,v,C,K,X,et){if(k.visible===!1)return;if(k.layers.test(X)&&(k.isMesh||k.isLine||k.isPoints)&&(k.castShadow||k.receiveShadow&&et===La)&&(!k.frustumCulled||k.intersectsFrustum(n))){k.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,k.matrixWorld);let J=t.update(k),dt=k.material;if(Array.isArray(dt)){let _t=J.groups;for(let ft=0,Pt=_t.length;ft<Pt;ft++){let pt=_t[ft],wt=dt[pt.materialIndex];if(wt&&wt.visible){let Ct=O(k,wt,K,et);k.onBeforeShadow(i,k,v,C,J,Ct,pt),i.renderBufferDirect(C,null,J,Ct,k,pt),k.onAfterShadow(i,k,v,C,J,Ct,pt)}}}else if(dt.visible){let _t=O(k,dt,K,et);k.onBeforeShadow(i,k,v,C,J,_t,null),i.renderBufferDirect(C,null,J,_t,k,null),k.onAfterShadow(i,k,v,C,J,_t,null)}}let rt=k.children;for(let J=0,dt=rt.length;J<dt;J++)A(rt[J],v,C,K,X,et)}function z(k){k.target.removeEventListener("dispose",z);for(let C in u){let K=u[C],X=k.target.uuid;X in K&&(K[X].dispose(),delete K[X])}}}function C1(i,t){function e(){let q=!1,Q=new yn,ot=null,Rt=new yn(0,0,0,0);return{setMask:function(Dt){ot!==Dt&&!q&&(i.colorMask(Dt,Dt,Dt,Dt),ot=Dt)},setLocked:function(Dt){q=Dt},setClear:function(Dt,Ht,Kt,Te,Bt){Bt===!0&&(Dt*=Te,Ht*=Te,Kt*=Te),Q.set(Dt,Ht,Kt,Te),Rt.equals(Q)===!1&&(i.clearColor(Dt,Ht,Kt,Te),Rt.copy(Q))},reset:function(){q=!1,ot=null,Rt.set(-1,0,0,0)}}}function n(){let q=!1,Q=!1,ot=null,Rt=null,Dt=null;return{setReversed:function(Ht){if(Q!==Ht){let Kt=t.get("EXT_clip_control");Ht?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),Q=Ht;let Te=Dt;Dt=null,this.setClear(Te)}},getReversed:function(){return Q},setTest:function(Ht){Ht?qt(i.DEPTH_TEST):St(i.DEPTH_TEST)},setMask:function(Ht){ot!==Ht&&!q&&(i.depthMask(Ht),ot=Ht)},setFunc:function(Ht){if(Q&&(Ht=$p[Ht]),Rt!==Ht){switch(Ht){case Zl:i.depthFunc(i.NEVER);break;case Kl:i.depthFunc(i.ALWAYS);break;case Jl:i.depthFunc(i.LESS);break;case va:i.depthFunc(i.LEQUAL);break;case $l:i.depthFunc(i.EQUAL);break;case jl:i.depthFunc(i.GEQUAL);break;case Ql:i.depthFunc(i.GREATER);break;case tc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Rt=Ht}},setLocked:function(Ht){q=Ht},setClear:function(Ht){Dt!==Ht&&(Dt=Ht,Q&&(Ht=1-Ht),i.clearDepth(Ht))},reset:function(){q=!1,ot=null,Rt=null,Dt=null,Q=!1}}}function s(){let q=!1,Q=null,ot=null,Rt=null,Dt=null,Ht=null,Kt=null,Te=null,Bt=null;return{setTest:function(ye){q||(ye?qt(i.STENCIL_TEST):St(i.STENCIL_TEST))},setMask:function(ye){Q!==ye&&!q&&(i.stencilMask(ye),Q=ye)},setFunc:function(ye,De,jt){(ot!==ye||Rt!==De||Dt!==jt)&&(i.stencilFunc(ye,De,jt),ot=ye,Rt=De,Dt=jt)},setOp:function(ye,De,jt){(Ht!==ye||Kt!==De||Te!==jt)&&(i.stencilOp(ye,De,jt),Ht=ye,Kt=De,Te=jt)},setLocked:function(ye){q=ye},setClear:function(ye){Bt!==ye&&(i.clearStencil(ye),Bt=ye)},reset:function(){q=!1,Q=null,ot=null,Rt=null,Dt=null,Ht=null,Kt=null,Te=null,Bt=null}}}let r=new e,o=new n,l=new s,h={},u=new WeakMap,f={},g={},m={},d=new WeakMap,y=[],S=null,_=!1,x=null,T=null,O=null,A=null,z=null,k=null,v=null,C=new Ne(0,0,0),K=0,X=!1,et=null,$=null,rt=null,J=null,dt=null,_t=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ft=!1,Pt=0,pt=i.getParameter(i.VERSION);pt.indexOf("WebGL")!==-1?(Pt=parseFloat(/^WebGL (\d)/.exec(pt)[1]),ft=Pt>=1):pt.indexOf("OpenGL ES")!==-1&&(Pt=parseFloat(/^OpenGL ES (\d)/.exec(pt)[1]),ft=Pt>=2);let wt=null,Ct={},ie=i.getParameter(i.SCISSOR_BOX),we=i.getParameter(i.VIEWPORT),vt=new yn().fromArray(ie),Wt=new yn().fromArray(we);function ne(q,Q,ot,Rt){let Dt=new Uint8Array(4),Ht=i.createTexture();i.bindTexture(q,Ht),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Kt=0;Kt<ot;Kt++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,Rt,0,i.RGBA,i.UNSIGNED_BYTE,Dt):i.texImage2D(Q+Kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Dt);return Ht}let fe={};fe[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),fe[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),fe[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),qt(i.DEPTH_TEST),o.setFunc(va),Ft(!1),Ze(ku),qt(i.CULL_FACE),We(Gr);function qt(q){f[q]!==!0&&(i.enable(q),f[q]=!0)}function St(q){f[q]!==!1&&(i.disable(q),f[q]=!1)}function Gt(q,Q){return m[q]!==Q?(i.bindFramebuffer(q,Q),m[q]=Q,q===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=Q),q===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=Q),!0):!1}function $t(q,Q){let ot=y,Rt=!1;if(q){ot=d.get(Q),ot===void 0&&(ot=[],d.set(Q,ot));let Dt=q.textures;if(ot.length!==Dt.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let Ht=0,Kt=Dt.length;Ht<Kt;Ht++)ot[Ht]=i.COLOR_ATTACHMENT0+Ht;ot.length=Dt.length,Rt=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,Rt=!0);Rt&&i.drawBuffers(ot)}function Se(q){return S!==q?(i.useProgram(q),S=q,!0):!1}let Ae={[Vr]:i.FUNC_ADD,[yp]:i.FUNC_SUBTRACT,[vp]:i.FUNC_REVERSE_SUBTRACT};Ae[Mp]=i.MIN,Ae[bp]=i.MAX;let se={[Sp]:i.ZERO,[Ep]:i.ONE,[wp]:i.SRC_COLOR,[Vu]:i.SRC_ALPHA,[Ip]:i.SRC_ALPHA_SATURATE,[Cp]:i.DST_COLOR,[Ap]:i.DST_ALPHA,[Tp]:i.ONE_MINUS_SRC_COLOR,[Wu]:i.ONE_MINUS_SRC_ALPHA,[Pp]:i.ONE_MINUS_DST_COLOR,[Rp]:i.ONE_MINUS_DST_ALPHA,[Lp]:i.CONSTANT_COLOR,[Np]:i.ONE_MINUS_CONSTANT_COLOR,[Dp]:i.CONSTANT_ALPHA,[Fp]:i.ONE_MINUS_CONSTANT_ALPHA};function We(q,Q,ot,Rt,Dt,Ht,Kt,Te,Bt,ye){if(q===Gr){_===!0&&(St(i.BLEND),_=!1);return}if(_===!1&&(qt(i.BLEND),_=!0),q!==_p){if(q!==x||ye!==X){if((T!==Vr||z!==Vr)&&(i.blendEquation(i.FUNC_ADD),T=Vr,z=Vr),ye)switch(q){case Na:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hu:i.blendFunc(i.ONE,i.ONE);break;case zu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Fe("WebGLState: Invalid blending: ",q);break}else switch(q){case Na:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zu:Fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gu:Fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Fe("WebGLState: Invalid blending: ",q);break}O=null,A=null,k=null,v=null,C.set(0,0,0),K=0,x=q,X=ye}return}Dt=Dt||Q,Ht=Ht||ot,Kt=Kt||Rt,(Q!==T||Dt!==z)&&(i.blendEquationSeparate(Ae[Q],Ae[Dt]),T=Q,z=Dt),(ot!==O||Rt!==A||Ht!==k||Kt!==v)&&(i.blendFuncSeparate(se[ot],se[Rt],se[Ht],se[Kt]),O=ot,A=Rt,k=Ht,v=Kt),(Te.equals(C)===!1||Bt!==K)&&(i.blendColor(Te.r,Te.g,Te.b,Bt),C.copy(Te),K=Bt),x=q,X=!1}function rn(q,Q){q.side===Kn?St(i.CULL_FACE):qt(i.CULL_FACE);let ot=q.side===Zn;Q&&(ot=!ot),Ft(ot),q.blending===Na&&q.transparent===!1?We(Gr):We(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);let Rt=q.stencilWrite;l.setTest(Rt),Rt&&(l.setMask(q.stencilWriteMask),l.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),l.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),vn(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?qt(i.SAMPLE_ALPHA_TO_COVERAGE):St(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(q){et!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),et=q)}function Ze(q){q!==gp?(qt(i.CULL_FACE),q!==$&&(q===ku?i.cullFace(i.BACK):q===xp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):St(i.CULL_FACE),$=q}function ni(q){q!==rt&&(ft&&i.lineWidth(q),rt=q)}function vn(q,Q,ot){q?(qt(i.POLYGON_OFFSET_FILL),(J!==Q||dt!==ot)&&(J=Q,dt=ot,o.getReversed()&&(Q=-Q,ot=-ot),i.polygonOffset(Q,ot))):St(i.POLYGON_OFFSET_FILL)}function Cn(q){q?qt(i.SCISSOR_TEST):St(i.SCISSOR_TEST)}function An(q){q===void 0&&(q=i.TEXTURE0+_t-1),wt!==q&&(i.activeTexture(q),wt=q)}function Wn(q,Q,ot){ot===void 0&&(wt===null?ot=i.TEXTURE0+_t-1:ot=wt);let Rt=Ct[ot];Rt===void 0&&(Rt={type:void 0,texture:void 0},Ct[ot]=Rt),(Rt.type!==q||Rt.texture!==Q)&&(wt!==ot&&(i.activeTexture(ot),wt=ot),i.bindTexture(q,Q||fe[q]),Rt.type=q,Rt.texture=Q)}function nt(){let q=Ct[wt];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function Un(){try{i.compressedTexImage2D(...arguments)}catch(q){Fe("WebGLState:",q)}}function Ut(){try{i.compressedTexImage3D(...arguments)}catch(q){Fe("WebGLState:",q)}}function pe(){try{i.texSubImage2D(...arguments)}catch(q){Fe("WebGLState:",q)}}function Yt(){try{i.texSubImage3D(...arguments)}catch(q){Fe("WebGLState:",q)}}function pn(){try{i.compressedTexSubImage2D(...arguments)}catch(q){Fe("WebGLState:",q)}}function te(){try{i.compressedTexSubImage3D(...arguments)}catch(q){Fe("WebGLState:",q)}}function Pe(){try{i.texStorage2D(...arguments)}catch(q){Fe("WebGLState:",q)}}function U(){try{i.texStorage3D(...arguments)}catch(q){Fe("WebGLState:",q)}}function w(){try{i.texImage2D(...arguments)}catch(q){Fe("WebGLState:",q)}}function ct(){try{i.texImage3D(...arguments)}catch(q){Fe("WebGLState:",q)}}function Ot(q){return g[q]!==void 0?g[q]:i.getParameter(q)}function At(q,Q){g[q]!==Q&&(i.pixelStorei(q,Q),g[q]=Q)}function kt(q){vt.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),vt.copy(q))}function Vt(q){Wt.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),Wt.copy(q))}function Mt(q,Q){let ot=u.get(Q);ot===void 0&&(ot=new WeakMap,u.set(Q,ot));let Rt=ot.get(q);Rt===void 0&&(Rt=i.getUniformBlockIndex(Q,q.name),i.uniformBlockBinding(Q,Rt,Rt),ot.set(q,Rt))}function bt(q,Q,ot){let Dt=u.get(Q).get(q);h[Dt]!==ot&&(i.bindBufferBase(i.UNIFORM_BUFFER,Dt,ot),h[Dt]=ot)}function Zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},g={},wt=null,Ct={},m={},h={},d=new WeakMap,y=[],S=null,_=!1,x=null,T=null,O=null,A=null,z=null,k=null,v=null,C=new Ne(0,0,0),K=0,X=!1,et=null,$=null,rt=null,J=null,dt=null,vt.set(0,0,i.canvas.width,i.canvas.height),Wt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:qt,disable:St,bindFramebuffer:Gt,drawBuffers:$t,useProgram:Se,setBlending:We,setMaterial:rn,setFlipSided:Ft,setCullFace:Ze,setLineWidth:ni,setPolygonOffset:vn,setScissorTest:Cn,activeTexture:An,bindTexture:Wn,unbindTexture:nt,compressedTexImage2D:Un,compressedTexImage3D:Ut,texImage2D:w,texImage3D:ct,pixelStorei:At,getParameter:Ot,updateUBOMapping:Mt,uniformBlockBinding:bt,texStorage2D:Pe,texStorage3D:U,texSubImage2D:pe,texSubImage3D:Yt,compressedTexSubImage2D:pn,compressedTexSubImage3D:te,scissor:kt,viewport:Vt,reset:Zt}}function P1(i,t,e,n,s,r,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new he,f=new WeakMap,g=new Set,m,d=new WeakMap,y=new Set,S=new FinalizationRegistry(U=>y.delete(U)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(U,w){return _?new OffscreenCanvas(U,w):Eo("canvas")}function T(U,w,ct){let Ot=1,At=Pe(U);if((At.width>ct||At.height>ct)&&(Ot=ct/Math.max(At.width,At.height)),Ot<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let kt=Math.floor(Ot*At.width),Vt=Math.floor(Ot*At.height);m===void 0&&(m=x(kt,Vt));let Mt=w?x(kt,Vt):m;return Mt.width=kt,Mt.height=Vt,Mt.getContext("2d").drawImage(U,0,0,kt,Vt),Re("WebGLRenderer: Texture has been resized from ("+At.width+"x"+At.height+") to ("+kt+"x"+Vt+")."),Mt}else return"data"in U&&Re("WebGLRenderer: Image in DataTexture is too big ("+At.width+"x"+At.height+")."),U;return U}function O(U){return U.generateMipmaps}function A(U){i.generateMipmap(U)}function z(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function k(U,w,ct,Ot,At,kt=!1){if(U!==null){if(i[U]!==void 0)return i[U];Re("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Vt;Ot&&(Vt=t.get("EXT_texture_norm16"),Vt||Re("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Mt=w;if(w===i.RED&&(ct===i.FLOAT&&(Mt=i.R32F),ct===i.HALF_FLOAT&&(Mt=i.R16F),ct===i.UNSIGNED_BYTE&&(Mt=i.R8),ct===i.UNSIGNED_SHORT&&Vt&&(Mt=Vt.R16_EXT),ct===i.SHORT&&Vt&&(Mt=Vt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(ct===i.UNSIGNED_BYTE&&(Mt=i.R8UI),ct===i.UNSIGNED_SHORT&&(Mt=i.R16UI),ct===i.UNSIGNED_INT&&(Mt=i.R32UI),ct===i.BYTE&&(Mt=i.R8I),ct===i.SHORT&&(Mt=i.R16I),ct===i.INT&&(Mt=i.R32I)),w===i.RG&&(ct===i.FLOAT&&(Mt=i.RG32F),ct===i.HALF_FLOAT&&(Mt=i.RG16F),ct===i.UNSIGNED_BYTE&&(Mt=i.RG8),ct===i.UNSIGNED_SHORT&&Vt&&(Mt=Vt.RG16_EXT),ct===i.SHORT&&Vt&&(Mt=Vt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(ct===i.UNSIGNED_BYTE&&(Mt=i.RG8UI),ct===i.UNSIGNED_SHORT&&(Mt=i.RG16UI),ct===i.UNSIGNED_INT&&(Mt=i.RG32UI),ct===i.BYTE&&(Mt=i.RG8I),ct===i.SHORT&&(Mt=i.RG16I),ct===i.INT&&(Mt=i.RG32I)),w===i.RGB_INTEGER&&(ct===i.UNSIGNED_BYTE&&(Mt=i.RGB8UI),ct===i.UNSIGNED_SHORT&&(Mt=i.RGB16UI),ct===i.UNSIGNED_INT&&(Mt=i.RGB32UI),ct===i.BYTE&&(Mt=i.RGB8I),ct===i.SHORT&&(Mt=i.RGB16I),ct===i.INT&&(Mt=i.RGB32I)),w===i.RGBA_INTEGER&&(ct===i.UNSIGNED_BYTE&&(Mt=i.RGBA8UI),ct===i.UNSIGNED_SHORT&&(Mt=i.RGBA16UI),ct===i.UNSIGNED_INT&&(Mt=i.RGBA32UI),ct===i.BYTE&&(Mt=i.RGBA8I),ct===i.SHORT&&(Mt=i.RGBA16I),ct===i.INT&&(Mt=i.RGBA32I)),w===i.RGB&&(ct===i.UNSIGNED_SHORT&&Vt&&(Mt=Vt.RGB16_EXT),ct===i.SHORT&&Vt&&(Mt=Vt.RGB16_SNORM_EXT),ct===i.UNSIGNED_INT_5_9_9_9_REV&&(Mt=i.RGB9_E5),ct===i.UNSIGNED_INT_10F_11F_11F_REV&&(Mt=i.R11F_G11F_B10F)),w===i.RGBA){let bt=kt?So:$e.getTransfer(At);ct===i.FLOAT&&(Mt=i.RGBA32F),ct===i.HALF_FLOAT&&(Mt=i.RGBA16F),ct===i.UNSIGNED_BYTE&&(Mt=bt===cn?i.SRGB8_ALPHA8:i.RGBA8),ct===i.UNSIGNED_SHORT&&Vt&&(Mt=Vt.RGBA16_EXT),ct===i.SHORT&&Vt&&(Mt=Vt.RGBA16_SNORM_EXT),ct===i.UNSIGNED_SHORT_4_4_4_4&&(Mt=i.RGBA4),ct===i.UNSIGNED_SHORT_5_5_5_1&&(Mt=i.RGB5_A1)}return(Mt===i.R16F||Mt===i.R32F||Mt===i.RG16F||Mt===i.RG32F||Mt===i.RGBA16F||Mt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Mt}function v(U,w){let ct;return U?w===null||w===Qi||w===Xr?ct=i.DEPTH24_STENCIL8:w===fi?ct=i.DEPTH32F_STENCIL8:w===Fa&&(ct=i.DEPTH24_STENCIL8,Re("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Qi||w===Xr?ct=i.DEPTH_COMPONENT24:w===fi?ct=i.DEPTH_COMPONENT32F:w===Fa&&(ct=i.DEPTH_COMPONENT16),ct}function C(U,w){return O(U)===!0||U.isFramebufferTexture&&U.minFilter!==Dn&&U.minFilter!==ti?Math.log2(Math.max(w.width,w.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?w.mipmaps.length:1}function K(U){let w=new WeakRef(U);n.get(U).__ref=w,y.add(w),S.register(U,w,w)}function X(U){let w=n.get(U).__ref;w!==void 0&&(y.delete(w),S.unregister(w))}function et(U){rt(U.target)}function $(U){J(U.target)}function rt(U){U.removeEventListener("dispose",et),X(U),_t(U),U.isVideoTexture&&f.delete(U),U.isHTMLTexture&&g.delete(U)}function J(U){U.removeEventListener("dispose",$),X(U),Pt(U)}function dt(){for(let U of y){let w=U.deref();w!==void 0&&(w.isRenderTarget===!0?J(w):rt(w))}y.clear(),g.clear()}function _t(U){let w=n.get(U);if(w.__webglInit===void 0)return;let ct=U.source,Ot=d.get(ct);if(Ot){let At=Ot[w.__cacheKey];At.usedTimes--,At.usedTimes===0&&ft(U),Object.keys(Ot).length===0&&d.delete(ct)}n.remove(U)}function ft(U){let w=n.get(U);i.deleteTexture(w.__webglTexture);let ct=U.source,Ot=d.get(ct);delete Ot[w.__cacheKey],o.memory.textures--}function Pt(U){let w=n.get(U);w.__depthDisposeCallback&&w.__depthDisposeCallback();let ct=U.depthTexture;if(ct&&ct.renderTarget===U&&rt(ct),U.isWebGLCubeRenderTarget)for(let At=0;At<6;At++){if(Array.isArray(w.__webglFramebuffer[At]))for(let kt=0;kt<w.__webglFramebuffer[At].length;kt++)i.deleteFramebuffer(w.__webglFramebuffer[At][kt]);else i.deleteFramebuffer(w.__webglFramebuffer[At]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[At])}else{if(Array.isArray(w.__webglFramebuffer))for(let At=0;At<w.__webglFramebuffer.length;At++)i.deleteFramebuffer(w.__webglFramebuffer[At]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let At=0;At<w.__webglColorRenderbuffer.length;At++)w.__webglColorRenderbuffer[At]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[At]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Ot=U.textures;for(let At=0,kt=Ot.length;At<kt;At++){let Vt=n.get(Ot[At]);Vt.__webglTexture&&(i.deleteTexture(Vt.__webglTexture),o.memory.textures--),n.remove(Ot[At])}n.remove(U)}let pt=0;function wt(){pt=0}function Ct(){return pt}function ie(U){pt=U}function we(){let U=pt;return U>=s.maxTextures&&Re("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),pt+=1,U}function vt(U){let w=[];return w.push(U.wrapS),w.push(U.wrapT),w.push(U.wrapR||0),w.push(U.magFilter),w.push(U.minFilter),w.push(U.anisotropy),w.push(U.internalFormat),w.push(U.format),w.push(U.type),w.push(U.generateMipmaps),w.push(U.mipmapsAutoUpdate),w.push(U.premultiplyAlpha),w.push(U.flipY),w.push(U.unpackAlignment),w.push(U.colorSpace),w.join()}function Wt(U,w){let ct=n.get(U);if(U.isVideoTexture&&pn(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&ct.__version!==U.version){let Ot=U.image;if(Ot===null)Re("WebGLRenderer: Texture marked for update but no image data found.");else if(Ot.complete===!1)Re("WebGLRenderer: Texture marked for update but image is incomplete");else{rn(ct,U,w);return}}else U.isExternalTexture&&(ct.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,ct.__webglTexture,i.TEXTURE0+w)}function ne(U,w){let ct=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&ct.__version!==U.version){rn(ct,U,w);return}else U.isExternalTexture&&(ct.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,ct.__webglTexture,i.TEXTURE0+w)}function fe(U,w){let ct=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&ct.__version!==U.version){rn(ct,U,w);return}e.bindTexture(i.TEXTURE_3D,ct.__webglTexture,i.TEXTURE0+w)}function qt(U,w){let ct=n.get(U);if(U.version>0&&ct.__version!==U.version){Ft(ct,U,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture,i.TEXTURE0+w)}let St={[Ma]:i.REPEAT,[os]:i.CLAMP_TO_EDGE,[ec]:i.MIRRORED_REPEAT},Gt={[Dn]:i.NEAREST,[Bp]:i.NEAREST_MIPMAP_NEAREST,[Wo]:i.NEAREST_MIPMAP_LINEAR,[ti]:i.LINEAR,[Uc]:i.LINEAR_MIPMAP_NEAREST,[Bs]:i.LINEAR_MIPMAP_LINEAR},$t={[Gp]:i.NEVER,[od]:i.ALWAYS,[Vp]:i.LESS,[rd]:i.LEQUAL,[Wp]:i.EQUAL,[ad]:i.GEQUAL,[Xp]:i.GREATER,[qp]:i.NOTEQUAL};function Se(U,w){if(w.type===fi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===ti||w.magFilter===Uc||w.magFilter===Wo||w.magFilter===Bs||w.minFilter===ti||w.minFilter===Uc||w.minFilter===Wo||w.minFilter===Bs)&&Re("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,St[w.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,St[w.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,St[w.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,Gt[w.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,Gt[w.minFilter]),w.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,$t[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Dn||w.minFilter!==Wo&&w.minFilter!==Bs||w.type===fi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let ct=t.get("EXT_texture_filter_anisotropic");i.texParameterf(U,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ae(U,w){let ct=!1;U.__webglInit===void 0&&(U.__webglInit=!0,w.addEventListener("dispose",et),K(w));let Ot=w.source,At=d.get(Ot);At===void 0&&(At={},d.set(Ot,At));let kt=vt(w);if(kt!==U.__cacheKey){At[kt]===void 0&&(At[kt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ct=!0),At[kt].usedTimes++;let Vt=At[U.__cacheKey];Vt!==void 0&&(At[U.__cacheKey].usedTimes--,Vt.usedTimes===0&&ft(w)),U.__cacheKey=kt,U.__webglTexture=At[kt].texture}return ct}function se(U,w,ct){return Math.floor(Math.floor(U/ct)/w)}function We(U,w,ct,Ot){let kt=U.updateRanges;if(kt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,ct,Ot,w.data);else{kt.sort((q,Q)=>q.start-Q.start);let Vt=0;for(let q=1;q<kt.length;q++){let Q=kt[Vt],ot=kt[q],Rt=Q.start+Q.count,Dt=se(ot.start,w.width,4),Ht=se(Q.start,w.width,4);ot.start<=Rt+1&&Dt===Ht&&se(ot.start+ot.count-1,w.width,4)===Dt?Q.count=Math.max(Q.count,ot.start+ot.count-Q.start):(++Vt,kt[Vt]=ot)}kt.length=Vt+1;let Mt=e.getParameter(i.UNPACK_ROW_LENGTH),bt=e.getParameter(i.UNPACK_SKIP_PIXELS),Zt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let q=0,Q=kt.length;q<Q;q++){let ot=kt[q],Rt=Math.floor(ot.start/4),Dt=Math.ceil(ot.count/4),Ht=Rt%w.width,Kt=Math.floor(Rt/w.width),Te=Dt,Bt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,Kt),e.texSubImage2D(i.TEXTURE_2D,0,Ht,Kt,Te,Bt,ct,Ot,w.data)}U.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Mt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Zt)}}function rn(U,w,ct){let Ot=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Ot=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Ot=i.TEXTURE_3D);let At=Ae(U,w),kt=w.source;e.bindTexture(Ot,U.__webglTexture,i.TEXTURE0+ct);let Vt=n.get(kt);if(kt.version!==Vt.__version||At===!0){if(e.activeTexture(i.TEXTURE0+ct),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let Bt=$e.getPrimaries($e.workingColorSpace),ye=w.colorSpace===Hs?null:$e.getPrimaries(w.colorSpace),De=w.colorSpace===Hs||Bt===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let bt=T(w.image,!1,s.maxTextureSize);bt=te(w,bt);let Zt=r.convert(w.format,w.colorSpace),q=r.convert(w.type),Q=k(w.internalFormat,Zt,q,w.normalized,w.colorSpace,w.isVideoTexture);Se(Ot,w);let ot,Rt=w.mipmaps,Dt=w.isVideoTexture!==!0,Ht=Vt.__version===void 0||At===!0,Kt=kt.dataReady,Te=C(w,bt);if(w.isDepthTexture)Q=v(w.format===ks,w.type),Ht&&(Dt?e.texStorage2D(i.TEXTURE_2D,1,Q,bt.width,bt.height):e.texImage2D(i.TEXTURE_2D,0,Q,bt.width,bt.height,0,Zt,q,null));else if(w.isDataTexture)if(Rt.length>0){Dt&&Ht&&e.texStorage2D(i.TEXTURE_2D,Te,Q,Rt[0].width,Rt[0].height);for(let Bt=0,ye=Rt.length;Bt<ye;Bt++)ot=Rt[Bt],Dt?Kt&&e.texSubImage2D(i.TEXTURE_2D,Bt,0,0,ot.width,ot.height,Zt,q,ot.data):e.texImage2D(i.TEXTURE_2D,Bt,Q,ot.width,ot.height,0,Zt,q,ot.data);w.generateMipmaps=!1}else Dt?(Ht&&e.texStorage2D(i.TEXTURE_2D,Te,Q,bt.width,bt.height),Kt&&We(w,bt,Zt,q)):e.texImage2D(i.TEXTURE_2D,0,Q,bt.width,bt.height,0,Zt,q,bt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Dt&&Ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Te,Q,Rt[0].width,Rt[0].height,bt.depth);for(let Bt=0,ye=Rt.length;Bt<ye;Bt++)if(ot=Rt[Bt],w.format!==Ii)if(Zt!==null)if(Dt){if(Kt)if(w.layerUpdates.size>0){let De=_d(ot.width,ot.height,w.format,w.type);for(let jt of w.layerUpdates){let an=ot.data.subarray(jt*De/ot.data.BYTES_PER_ELEMENT,(jt+1)*De/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Bt,0,0,jt,ot.width,ot.height,1,Zt,an)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Bt,0,0,0,ot.width,ot.height,bt.depth,Zt,ot.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Bt,Q,ot.width,ot.height,bt.depth,0,ot.data,0,0);else Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Dt?Kt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Bt,0,0,0,ot.width,ot.height,bt.depth,Zt,q,ot.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Bt,Q,ot.width,ot.height,bt.depth,0,Zt,q,ot.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Dt&&Ht&&e.texStorage2D(i.TEXTURE_2D,Te,Q,Rt[0].width,Rt[0].height);for(let Bt=0,ye=Rt.length;Bt<ye;Bt++)ot=Rt[Bt],w.format!==Ii?Zt!==null?Dt?Kt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Bt,0,0,ot.width,ot.height,Zt,ot.data):e.compressedTexImage2D(i.TEXTURE_2D,Bt,Q,ot.width,ot.height,0,ot.data):Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Dt?Kt&&e.texSubImage2D(i.TEXTURE_2D,Bt,0,0,ot.width,ot.height,Zt,q,ot.data):e.texImage2D(i.TEXTURE_2D,Bt,Q,ot.width,ot.height,0,Zt,q,ot.data)}else if(w.isDataArrayTexture)if(Dt){if(Ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Te,Q,bt.width,bt.height,bt.depth),Kt)if(w.layerUpdates.size>0){let Bt=_d(bt.width,bt.height,w.format,w.type);for(let ye of w.layerUpdates){let De=bt.data.subarray(ye*Bt/bt.data.BYTES_PER_ELEMENT,(ye+1)*Bt/bt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ye,bt.width,bt.height,1,Zt,q,De)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,Zt,q,bt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Q,bt.width,bt.height,bt.depth,0,Zt,q,bt.data);else if(w.isData3DTexture)Dt?(Ht&&e.texStorage3D(i.TEXTURE_3D,Te,Q,bt.width,bt.height,bt.depth),Kt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,Zt,q,bt.data)):e.texImage3D(i.TEXTURE_3D,0,Q,bt.width,bt.height,bt.depth,0,Zt,q,bt.data);else if(w.isFramebufferTexture){if(Ht)if(Dt)e.texStorage2D(i.TEXTURE_2D,Te,Q,bt.width,bt.height);else{let Bt=bt.width,ye=bt.height;for(let De=0;De<Te;De++)e.texImage2D(i.TEXTURE_2D,De,Q,Bt,ye,0,Zt,q,null),Bt>>=1,ye>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let Bt=i.canvas;if(Bt.hasAttribute("layoutsubtree")||Bt.setAttribute("layoutsubtree","true"),bt.parentNode!==Bt){Bt.appendChild(bt),g.add(w),Bt.onpaint=ye=>{let De=ye.changedElements;for(let jt of g)De.includes(jt.image)&&(jt.needsUpdate=!0)},Bt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,bt);else{let De=i.RGBA,jt=i.RGBA,an=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,De,jt,an,bt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Rt.length>0){if(Dt&&Ht){let Bt=Pe(Rt[0]);e.texStorage2D(i.TEXTURE_2D,Te,Q,Bt.width,Bt.height)}for(let Bt=0,ye=Rt.length;Bt<ye;Bt++)ot=Rt[Bt],Dt?Kt&&e.texSubImage2D(i.TEXTURE_2D,Bt,0,0,Zt,q,ot):e.texImage2D(i.TEXTURE_2D,Bt,Q,Zt,q,ot);w.generateMipmaps=!1}else if(Dt){if(Ht){let Bt=Pe(bt);e.texStorage2D(i.TEXTURE_2D,Te,Q,Bt.width,Bt.height)}Kt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Zt,q,bt)}else e.texImage2D(i.TEXTURE_2D,0,Q,Zt,q,bt);O(w)&&w.mipmapsAutoUpdate===!0&&A(Ot),Vt.__version=kt.version,w.onUpdate&&w.onUpdate(w)}U.__version=w.version}function Ft(U,w,ct){if(w.image.length!==6)return;let Ot=Ae(U,w),At=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+ct);let kt=n.get(At);if(At.version!==kt.__version||Ot===!0){e.activeTexture(i.TEXTURE0+ct);let Vt=$e.getPrimaries($e.workingColorSpace),Mt=w.colorSpace===Hs?null:$e.getPrimaries(w.colorSpace),bt=w.colorSpace===Hs||Vt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let Zt=w.isCompressedTexture||w.image[0].isCompressedTexture,q=w.image[0]&&w.image[0].isDataTexture,Q=[];for(let jt=0;jt<6;jt++)!Zt&&!q?Q[jt]=T(w.image[jt],!0,s.maxCubemapSize):Q[jt]=q?w.image[jt].image:w.image[jt],Q[jt]=te(w,Q[jt]);let ot=Q[0],Rt=r.convert(w.format,w.colorSpace),Dt=r.convert(w.type),Ht=k(w.internalFormat,Rt,Dt,w.normalized,w.colorSpace),Kt=w.isVideoTexture!==!0,Te=kt.__version===void 0||Ot===!0,Bt=At.dataReady,ye=C(w,ot);Se(i.TEXTURE_CUBE_MAP,w);let De;if(w.isDepthTexture){if(Ht=v(w.format===ks,w.type),Te)if(Kt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ht,ot.width,ot.height);else for(let jt=0;jt<6;jt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,Ht,ot.width,ot.height,0,Rt,Dt,null)}else if(Zt){Kt&&Te&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ye,Ht,ot.width,ot.height);for(let jt=0;jt<6;jt++){De=Q[jt].mipmaps;for(let an=0;an<De.length;an++){let Mn=De[an];w.format!==Ii?Rt!==null?Kt?Bt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,an,0,0,Mn.width,Mn.height,Rt,Mn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,an,Ht,Mn.width,Mn.height,0,Mn.data):Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,an,0,0,Mn.width,Mn.height,Rt,Dt,Mn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,an,Ht,Mn.width,Mn.height,0,Rt,Dt,Mn.data)}}}else{if(De=w.mipmaps,Kt&&Te){De.length>0&&ye++;let jt=Pe(Q[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ye,Ht,jt.width,jt.height)}for(let jt=0;jt<6;jt++)if(q){Kt?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,0,0,Q[jt].width,Q[jt].height,Rt,Dt,Q[jt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,Ht,Q[jt].width,Q[jt].height,0,Rt,Dt,Q[jt].data);for(let an=0;an<De.length;an++){let ts=De[an].image[jt].image;Kt?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,an+1,0,0,ts.width,ts.height,Rt,Dt,ts.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,an+1,Ht,ts.width,ts.height,0,Rt,Dt,ts.data)}}else{Kt?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,0,0,Rt,Dt,Q[jt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,Ht,Rt,Dt,Q[jt]);for(let an=0;an<De.length;an++){let Mn=De[an];Kt?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,an+1,0,0,Rt,Dt,Mn.image[jt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,an+1,Ht,Rt,Dt,Mn.image[jt])}}}O(w)&&w.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),kt.__version=At.version,w.onUpdate&&w.onUpdate(w)}U.__version=w.version}function Ze(U,w,ct,Ot,At,kt){let Vt=r.convert(ct.format,ct.colorSpace),Mt=r.convert(ct.type),bt=k(ct.internalFormat,Vt,Mt,ct.normalized,ct.colorSpace),Zt=n.get(w),q=n.get(ct);if(q.__renderTarget=w,!Zt.__hasExternalTextures){let Q=Math.max(1,w.width>>kt),ot=Math.max(1,w.height>>kt);At===i.TEXTURE_3D||At===i.TEXTURE_2D_ARRAY?e.texImage3D(At,kt,bt,Q,ot,w.depth,0,Vt,Mt,null):e.texImage2D(At,kt,bt,Q,ot,0,Vt,Mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,U),Yt(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ot,At,q.__webglTexture,0,pe(w)):(At===i.TEXTURE_2D||At>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&At<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ot,At,q.__webglTexture,kt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ni(U,w,ct){if(i.bindRenderbuffer(i.RENDERBUFFER,U),w.depthBuffer){let Ot=w.depthTexture,At=Ot&&Ot.isDepthTexture?Ot.type:null,kt=v(w.stencilBuffer,At),Vt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Yt(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe(w),kt,w.width,w.height):ct?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe(w),kt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,kt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Vt,i.RENDERBUFFER,U)}else{let Ot=w.textures;for(let At=0;At<Ot.length;At++){let kt=Ot[At],Vt=r.convert(kt.format,kt.colorSpace),Mt=r.convert(kt.type),bt=k(kt.internalFormat,Vt,Mt,kt.normalized,kt.colorSpace);Yt(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe(w),bt,w.width,w.height):ct?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe(w),bt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,bt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function vn(U,w,ct){let Ot=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,U),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let At=n.get(w.depthTexture);At.__renderTarget=w;let kt=Ot?w.depthTexture.image[0]:w.depthTexture.image;(!At.__webglTexture||kt.width!==w.width||kt.height!==w.height)&&(kt.width=w.width,kt.height=w.height,w.depthTexture.needsUpdate=!0),Ot?qt(w.depthTexture,0):Wt(w.depthTexture,0);let Vt=At.__webglTexture,Mt=pe(w),bt=Ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+ct:i.TEXTURE_2D,Zt=w.depthTexture.format===ks?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Ps)Yt(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Zt,bt,Vt,0,Mt):i.framebufferTexture2D(i.FRAMEBUFFER,Zt,bt,Vt,0);else if(w.depthTexture.format===ks)Yt(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Zt,bt,Vt,0,Mt):i.framebufferTexture2D(i.FRAMEBUFFER,Zt,bt,Vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Cn(U){let w=n.get(U),ct=U.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==U.depthTexture){let Ot=U.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Ot){let At=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Ot.removeEventListener("dispose",At)};Ot.addEventListener("dispose",At),w.__depthDisposeCallback=At}w.__boundDepthTexture=Ot}if(U.depthTexture&&!w.__autoAllocateDepthBuffer)if(ct)for(let Ot=0;Ot<6;Ot++)vn(w.__webglFramebuffer[Ot],U,Ot);else U.texture.mipmaps.length>0?vn(w.__webglFramebuffer[0],U,0):vn(w.__webglFramebuffer,U,0);else if(ct){w.__webglDepthbuffer=[];for(let Ot=0;Ot<6;Ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[Ot]),w.__webglDepthbuffer[Ot]===void 0)w.__webglDepthbuffer[Ot]=i.createRenderbuffer(),ni(w.__webglDepthbuffer[Ot],U,!1);else{let At=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,kt=w.__webglDepthbuffer[Ot];i.bindRenderbuffer(i.RENDERBUFFER,kt),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,kt)}}else if(U.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ni(w.__webglDepthbuffer,U,!1);else{let At=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,kt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,kt),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,kt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function An(U,w,ct){let Ot=n.get(U);w!==void 0&&Ze(Ot.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ct!==void 0&&Cn(U)}function Wn(U){let w=U.texture,ct=n.get(U),Ot=n.get(w);U.addEventListener("dispose",$),K(U);let At=U.textures,kt=U.isWebGLCubeRenderTarget===!0,Vt=At.length>1;if(Vt||(Ot.__webglTexture===void 0&&(Ot.__webglTexture=i.createTexture()),Ot.__version=w.version,o.memory.textures++),kt){ct.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(w.mipmaps.length>0){ct.__webglFramebuffer[Mt]=[];for(let bt=0;bt<w.mipmaps.length;bt++)ct.__webglFramebuffer[Mt][bt]=i.createFramebuffer()}else ct.__webglFramebuffer[Mt]=i.createFramebuffer()}else{if(w.mipmaps.length>0){ct.__webglFramebuffer=[];for(let Mt=0;Mt<w.mipmaps.length;Mt++)ct.__webglFramebuffer[Mt]=i.createFramebuffer()}else ct.__webglFramebuffer=i.createFramebuffer();if(Vt)for(let Mt=0,bt=At.length;Mt<bt;Mt++){let Zt=n.get(At[Mt]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&Yt(U)===!1){ct.__webglMultisampledFramebuffer=i.createFramebuffer(),ct.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer);for(let Mt=0;Mt<At.length;Mt++){let bt=At[Mt];ct.__webglColorRenderbuffer[Mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ct.__webglColorRenderbuffer[Mt]);let Zt=r.convert(bt.format,bt.colorSpace),q=r.convert(bt.type),Q=k(bt.internalFormat,Zt,q,bt.normalized,bt.colorSpace,U.isXRRenderTarget===!0),ot=pe(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,Q,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,ct.__webglColorRenderbuffer[Mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(ct.__webglDepthRenderbuffer=i.createRenderbuffer(),ni(ct.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(kt){e.bindTexture(i.TEXTURE_CUBE_MAP,Ot.__webglTexture),Se(i.TEXTURE_CUBE_MAP,w);for(let Mt=0;Mt<6;Mt++)if(w.mipmaps.length>0)for(let bt=0;bt<w.mipmaps.length;bt++)Ze(ct.__webglFramebuffer[Mt][bt],U,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,bt);else Ze(ct.__webglFramebuffer[Mt],U,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);O(w)?A(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(Vt){for(let Mt=0,bt=At.length;Mt<bt;Mt++){let Zt=At[Mt],q=n.get(Zt),Q=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Q=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,q.__webglTexture),Se(Q,Zt),Ze(ct.__webglFramebuffer,U,Zt,i.COLOR_ATTACHMENT0+Mt,Q,0),O(Zt)&&A(Q)}e.unbindTexture()}else{let Mt=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Mt=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,Ot.__webglTexture),Se(Mt,w),w.mipmaps.length>0)for(let bt=0;bt<w.mipmaps.length;bt++)Ze(ct.__webglFramebuffer[bt],U,w,i.COLOR_ATTACHMENT0,Mt,bt);else Ze(ct.__webglFramebuffer,U,w,i.COLOR_ATTACHMENT0,Mt,0);O(w)?A(Mt):w.mipmaps.length>0&&i.texParameteri(Mt,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}U.depthBuffer&&Cn(U)}function nt(U){let w=U.textures;for(let ct=0,Ot=w.length;ct<Ot;ct++){let At=w[ct];if(O(At)&&At.mipmapsAutoUpdate===!0){let kt=z(U),Vt=n.get(At).__webglTexture;e.bindTexture(kt,Vt),A(kt),e.unbindTexture()}}}let Un=[];function Ut(U){if(U.samples>0){if(Yt(U)===!1){let w=U.textures,ct=U.width,Ot=U.height,At=i.COLOR_BUFFER_BIT,kt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Vt=n.get(U),Mt=w.length>1;if(Mt)for(let Zt=0;Zt<w.length;Zt++)e.bindFramebuffer(i.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Zt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Zt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let Zt=0;Zt<w.length;Zt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(At|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(At|=i.STENCIL_BUFFER_BIT)),Mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Vt.__webglColorRenderbuffer[Zt]);let q=n.get(w[Zt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,q,0)}i.blitFramebuffer(0,0,ct,Ot,0,0,ct,Ot,At,i.NEAREST),h===!0&&(Un.length=0,Un.push(i.COLOR_ATTACHMENT0+Zt),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&Un.push(kt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Un))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Mt)for(let Zt=0;Zt<w.length;Zt++){e.bindFramebuffer(i.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Zt,i.RENDERBUFFER,Vt.__webglColorRenderbuffer[Zt]);let q=n.get(w[Zt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Zt,i.TEXTURE_2D,q,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&h){let w=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function pe(U){return Math.min(s.maxSamples,U.samples)}function Yt(U){let w=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function pn(U){let w=o.render.frame;f.get(U)!==w&&(f.set(U,w),U.update())}function te(U,w){let ct=U.colorSpace,Ot=U.format,At=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||ct!==bo&&ct!==Hs&&($e.getTransfer(ct)===cn?(Ot!==Ii||At!==_i)&&Re("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Fe("WebGLTextures: Unsupported texture color space:",ct)),w}function Pe(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(u.width=U.naturalWidth||U.width,u.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(u.width=U.displayWidth,u.height=U.displayHeight):(u.width=U.width,u.height=U.height),u}this.allocateTextureUnit=we,this.resetTextureUnits=wt,this.getTextureUnits=Ct,this.setTextureUnits=ie,this.setTexture2D=Wt,this.setTexture2DArray=ne,this.setTexture3D=fe,this.setTextureCube=qt,this.rebindTextures=An,this.setupRenderTarget=Wn,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=Cn,this.setupFrameBufferTexture=Ze,this.useMultisampledRTT=Yt,this.dispose=dt}function I1(i,t){function e(n,s=Hs){let r,o=$e.getTransfer(s);if(n===_i)return i.UNSIGNED_BYTE;if(n===Bc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===kc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ed)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qu)return i.BYTE;if(n===td)return i.SHORT;if(n===Fa)return i.UNSIGNED_SHORT;if(n===Oc)return i.INT;if(n===Qi)return i.UNSIGNED_INT;if(n===fi)return i.FLOAT;if(n===Pi)return i.HALF_FLOAT;if(n===id)return i.ALPHA;if(n===sd)return i.RGB;if(n===Ii)return i.RGBA;if(n===Ps)return i.DEPTH_COMPONENT;if(n===ks)return i.DEPTH_STENCIL;if(n===Hc)return i.RED;if(n===zc)return i.RED_INTEGER;if(n===xr)return i.RG;if(n===Gc)return i.RG_INTEGER;if(n===Vc)return i.RGBA_INTEGER;if(n===Xo||n===qo||n===Yo||n===Zo)if(o===cn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wc||n===Xc||n===qc||n===Yc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zc||n===Kc||n===Jc||n===$c||n===jc||n===Ko||n===Qc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Zc||n===Kc)return o===cn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Jc)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===$c)return r.COMPRESSED_R11_EAC;if(n===jc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ko)return r.COMPRESSED_RG11_EAC;if(n===Qc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===th||n===eh||n===nh||n===ih||n===sh||n===rh||n===ah||n===oh||n===lh||n===ch||n===hh||n===uh||n===dh||n===fh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===th)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===eh)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nh)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ih)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sh)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rh)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ah)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oh)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lh)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ch)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hh)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===uh)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dh)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fh)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ph||n===mh||n===gh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ph)return o===cn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===mh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xh||n===_h||n===Jo||n===yh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===xh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_h)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var L1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N1=`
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

}`,Ad=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new No(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Fi({vertexShader:L1,fragmentShader:N1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Me(new Us(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rd=class extends Ji{constructor(t,e){super();let n=this,s=null,r=1,o=null,l="local-floor",h=1,u=null,f=null,g=null,m=null,d=null,y=null,S=typeof XRWebGLBinding<"u",_=new Ad,x={},T=e.getContextAttributes(),O=null,A=null,z=[],k=[],v=new he,C=null,K=null,X=new ui;X.viewport=new yn;let et=new ui;et.viewport=new yn;let $=[X,et],rt=new Ic,J=null,dt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(vt){let Wt=z[vt];return Wt===void 0&&(Wt=new Aa,z[vt]=Wt),Wt.getTargetRaySpace()},this.getControllerGrip=function(vt){let Wt=z[vt];return Wt===void 0&&(Wt=new Aa,z[vt]=Wt),Wt.getGripSpace()},this.getHand=function(vt){let Wt=z[vt];return Wt===void 0&&(Wt=new Aa,z[vt]=Wt),Wt.getHandSpace()};function _t(vt){let Wt=k.indexOf(vt.inputSource);if(Wt===-1)return;let ne=z[Wt];ne!==void 0&&(ne.update(vt.inputSource,vt.frame,u||o),ne.dispatchEvent({type:vt.type,data:vt.inputSource}))}function ft(){s.removeEventListener("select",_t),s.removeEventListener("selectstart",_t),s.removeEventListener("selectend",_t),s.removeEventListener("squeeze",_t),s.removeEventListener("squeezestart",_t),s.removeEventListener("squeezeend",_t),s.removeEventListener("end",ft),s.removeEventListener("inputsourceschange",Pt);for(let vt=0;vt<z.length;vt++){let Wt=k[vt];Wt!==null&&(k[vt]=null,z[vt].disconnect(Wt))}J=null,dt=null,_.reset();for(let vt in x)delete x[vt];if(t.setRenderTarget(O),d=null,m=null,g=null,s=null,A=null,we.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(v.width,v.height,!1),K!==null){let vt=K.camera;vt.fov=K.fov,vt.zoom=K.zoom,vt.updateProjectionMatrix(),K=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(vt){r=vt,n.isPresenting===!0&&Re("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(vt){l=vt,n.isPresenting===!0&&Re("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(vt){u=vt},this.getBaseLayer=function(){return m!==null?m:d},this.getBinding=function(){return g===null&&S&&(g=new XRWebGLBinding(s,e)),g},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(vt){if(s=vt,s!==null){if(O=t.getRenderTarget(),s.addEventListener("select",_t),s.addEventListener("selectstart",_t),s.addEventListener("selectend",_t),s.addEventListener("squeeze",_t),s.addEventListener("squeezestart",_t),s.addEventListener("squeezeend",_t),s.addEventListener("end",ft),s.addEventListener("inputsourceschange",Pt),T.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(v),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,fe=null,qt=null;T.depth&&(qt=T.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ne=T.stencil?ks:Ps,fe=T.stencil?Xr:Qi);let St={colorFormat:e.RGBA8,depthFormat:qt,scaleFactor:r};g=this.getBinding(),m=g.createProjectionLayer(St),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),A=new di(m.textureWidth,m.textureHeight,{format:Ii,type:_i,depthTexture:new Fs(m.textureWidth,m.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let ne={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ne),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),A=new di(d.framebufferWidth,d.framebufferHeight,{format:Ii,type:_i,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(h),u=null,o=await s.requestReferenceSpace(l),we.setContext(s),we.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Pt(vt){for(let Wt=0;Wt<vt.removed.length;Wt++){let ne=vt.removed[Wt],fe=k.indexOf(ne);fe>=0&&(k[fe]=null,z[fe].disconnect(ne))}for(let Wt=0;Wt<vt.added.length;Wt++){let ne=vt.added[Wt],fe=k.indexOf(ne);if(fe===-1){for(let St=0;St<z.length;St++)if(St>=k.length){k.push(ne),fe=St;break}else if(k[St]===null){k[St]=ne,fe=St;break}if(fe===-1)break}let qt=z[fe];qt&&qt.connect(ne)}}function pt(vt,Wt){Wt===null?vt.matrixWorld.copy(vt.matrix):vt.matrixWorld.multiplyMatrices(Wt.matrixWorld,vt.matrix),vt.matrixWorldInverse.copy(vt.matrixWorld).invert()}this.updateCamera=function(vt){if(s===null)return;let Wt=vt.near,ne=vt.far;_.texture!==null&&(_.depthNear>0&&(Wt=_.depthNear),_.depthFar>0&&(ne=_.depthFar)),rt.near=et.near=X.near=Wt,rt.far=et.far=X.far=ne,(J!==rt.near||dt!==rt.far)&&(s.updateRenderState({depthNear:rt.near,depthFar:rt.far}),J=rt.near,dt=rt.far),rt.layers.mask=vt.layers.mask|6,X.layers.mask=rt.layers.mask&-5,et.layers.mask=rt.layers.mask&-3;let fe=vt.parent,qt=rt.cameras;pt(rt,fe);for(let St=0;St<qt.length;St++)pt(qt[St],fe);rt.projectionMatrix.copy(X.projectionMatrix),rt.projectionMatrixInverse.copy(X.projectionMatrixInverse),K===null&&vt.isPerspectiveCamera&&(K={camera:vt,fov:vt.fov,zoom:vt.zoom}),wt(vt,rt,fe)};function wt(vt,Wt,ne){ne===null?vt.matrix.copy(Wt.matrixWorld):(vt.matrix.copy(ne.matrixWorld),vt.matrix.invert(),vt.matrix.multiply(Wt.matrixWorld)),vt.matrix.decompose(vt.position,vt.quaternion,vt.scale),vt.updateMatrixWorld(!0),vt.projectionMatrix.copy(Wt.projectionMatrix),vt.projectionMatrixInverse.copy(Wt.projectionMatrixInverse),vt.isPerspectiveCamera&&(vt.fov=Ea*2*Math.atan(1/vt.projectionMatrix.elements[5]),vt.zoom=1)}this.getCamera=function(){return rt},this.getFoveation=function(){if(!(m===null&&d===null))return h},this.setFoveation=function(vt){h=vt,m!==null&&(m.fixedFoveation=vt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=vt)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(rt)},this.getCameraTexture=function(vt){return x[vt]};let Ct=null;function ie(vt,Wt){if(f=Wt.getViewerPose(u||o),y=Wt,f!==null){let ne=f.views;d!==null&&(t.setRenderTargetFramebuffer(A,d.framebuffer),t.setRenderTarget(A));let fe=!1;ne.length!==rt.cameras.length&&(rt.cameras.length=0,fe=!0);for(let $t=0;$t<ne.length;$t++){let Se=ne[$t],Ae=null;if(d!==null)Ae=d.getViewport(Se);else{let We=g.getViewSubImage(m,Se);Ae=We.viewport,$t===0&&(t.setRenderTargetTextures(A,We.colorTexture,We.depthStencilTexture),t.setRenderTarget(A))}let se=$[$t];se===void 0&&(se=new ui,se.layers.enable($t),se.viewport=new yn,$[$t]=se),se.matrix.fromArray(Se.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(Se.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),$t===0&&(rt.matrix.copy(se.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale)),fe===!0&&rt.cameras.push(se)}let qt=s.enabledFeatures;if(qt&&qt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){g=n.getBinding();let $t=g.getDepthInformation(ne[0]);$t&&$t.isValid&&$t.texture&&_.init($t,s.renderState)}if(qt&&qt.includes("camera-access")&&S){t.state.unbindTexture(),g=n.getBinding();for(let $t=0;$t<ne.length;$t++){let Se=ne[$t].camera;if(Se){let Ae=x[Se];Ae||(Ae=new No,x[Se]=Ae);let se=g.getCameraImage(Se);Ae.sourceTexture=se}}}}for(let ne=0;ne<z.length;ne++){let fe=k[ne],qt=z[ne];fe!==null&&qt!==void 0&&qt.update(fe,Wt,u||o)}Ct&&Ct(vt,Wt),Wt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Wt}),y=null}let we=new wm;we.setAnimationLoop(ie),this.setAnimationLoop=function(vt){Ct=vt},this.dispose=function(){}}},D1=new nn,Fm=new Oe;Fm.set(-1,0,0,0,1,0,0,0,1);function F1(i,t){function e(_,x){_.matrixAutoUpdate===!0&&_.updateMatrix(),x.value.copy(_.matrix)}function n(_,x){x.color.getRGB(_.fogColor.value,md(i)),x.isFog?(_.fogNear.value=x.near,_.fogFar.value=x.far):x.isFogExp2&&(_.fogDensity.value=x.density)}function s(_,x,T,O,A){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(_,x):x.isMeshLambertMaterial?(r(_,x),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(_,x),g(_,x)):x.isMeshPhongMaterial?(r(_,x),f(_,x),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(_,x),m(_,x),x.isMeshPhysicalMaterial&&d(_,x,A)):x.isMeshMatcapMaterial?(r(_,x),y(_,x)):x.isMeshDepthMaterial?r(_,x):x.isMeshDistanceMaterial?(r(_,x),S(_,x)):x.isMeshNormalMaterial?r(_,x):x.isLineBasicMaterial?(o(_,x),x.isLineDashedMaterial&&l(_,x)):x.isPointsMaterial?h(_,x,T,O):x.isSpriteMaterial?u(_,x):x.isShadowMaterial?(_.color.value.copy(x.color),_.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(_,x){_.opacity.value=x.opacity,x.color&&_.diffuse.value.copy(x.color),x.emissive&&_.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(_.map.value=x.map,e(x.map,_.mapTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,e(x.alphaMap,_.alphaMapTransform)),x.bumpMap&&(_.bumpMap.value=x.bumpMap,e(x.bumpMap,_.bumpMapTransform),_.bumpScale.value=x.bumpScale,x.side===Zn&&(_.bumpScale.value*=-1)),x.normalMap&&(_.normalMap.value=x.normalMap,e(x.normalMap,_.normalMapTransform),_.normalScale.value.copy(x.normalScale),x.side===Zn&&_.normalScale.value.negate()),x.displacementMap&&(_.displacementMap.value=x.displacementMap,e(x.displacementMap,_.displacementMapTransform),_.displacementScale.value=x.displacementScale,_.displacementBias.value=x.displacementBias),x.emissiveMap&&(_.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,_.emissiveMapTransform)),x.specularMap&&(_.specularMap.value=x.specularMap,e(x.specularMap,_.specularMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest);let T=t.get(x),O=T.envMap,A=T.envMapRotation;O&&(_.envMap.value=O,_.envMapRotation.value.setFromMatrix4(D1.makeRotationFromEuler(A)).transpose(),O.isCubeTexture&&O.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(Fm),_.reflectivity.value=x.reflectivity,_.ior.value=x.ior,_.refractionRatio.value=x.refractionRatio),x.lightMap&&(_.lightMap.value=x.lightMap,_.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,_.lightMapTransform)),x.aoMap&&(_.aoMap.value=x.aoMap,_.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,_.aoMapTransform))}function o(_,x){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,x.map&&(_.map.value=x.map,e(x.map,_.mapTransform))}function l(_,x){_.dashSize.value=x.dashSize,_.totalSize.value=x.dashSize+x.gapSize,_.scale.value=x.scale}function h(_,x,T,O){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,_.size.value=x.size*T,_.scale.value=O*.5,x.map&&(_.map.value=x.map,e(x.map,_.uvTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,e(x.alphaMap,_.alphaMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest)}function u(_,x){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,_.rotation.value=x.rotation,x.map&&(_.map.value=x.map,e(x.map,_.mapTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,e(x.alphaMap,_.alphaMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest)}function f(_,x){_.specular.value.copy(x.specular),_.shininess.value=Math.max(x.shininess,1e-4)}function g(_,x){x.gradientMap&&(_.gradientMap.value=x.gradientMap)}function m(_,x){_.metalness.value=x.metalness,x.metalnessMap&&(_.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,_.metalnessMapTransform)),_.roughness.value=x.roughness,x.roughnessMap&&(_.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,_.roughnessMapTransform)),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)}function d(_,x,T){_.ior.value=x.ior,x.diffuseRoughness>0&&(_.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),x.sheen>0&&(_.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),_.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(_.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,_.sheenColorMapTransform)),x.sheenRoughnessMap&&(_.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,_.sheenRoughnessMapTransform))),x.clearcoat>0&&(_.clearcoat.value=x.clearcoat,_.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(_.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,_.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(_.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Zn&&_.clearcoatNormalScale.value.negate())),x.dispersion>0&&(_.dispersion.value=x.dispersion),x.retroreflectivity>0&&(_.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(_.iridescence.value=x.iridescence,_.iridescenceIOR.value=x.iridescenceIOR,_.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(_.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,_.iridescenceMapTransform)),x.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),x.transmission>0&&(_.transmission.value=x.transmission,_.transmissionSamplerMap.value=T.texture,_.transmissionSamplerSize.value.set(T.width,T.height),x.transmissionMap&&(_.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,_.transmissionMapTransform)),_.thickness.value=x.thickness,x.thicknessMap&&(_.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=x.attenuationDistance,_.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(_.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(_.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=x.specularIntensity,_.specularColor.value.copy(x.specularColor),x.specularColorMap&&(_.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,_.specularColorMapTransform)),x.specularIntensityMap&&(_.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,_.specularIntensityMapTransform))}function y(_,x){x.matcap&&(_.matcap.value=x.matcap)}function S(_,x){let T=t.get(x).light;_.referencePosition.value.setFromMatrixPosition(T.matrixWorld),_.nearDistance.value=T.shadow.camera.near,_.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function U1(i,t,e,n){let s={},r={};function o(T,O){let A=O.program;n.uniformBlockBinding(T,A,s[T.id])}function l(T,O){let A=s[T.id];A===void 0&&(y(T),A=h(T),s[T.id]=A,T.addEventListener("dispose",_));let z=O.program;n.updateUBOMapping(T,z);let k=t.render.frame;r[T.id]!==k&&(u(T),r[T.id]=k)}function h(T){let O=i.createBuffer(),A=T.__size,z=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,O),i.bufferData(i.UNIFORM_BUFFER,A,z),i.bindBuffer(i.UNIFORM_BUFFER,null),O}function u(T){let O=s[T.id],A=T.uniforms,z=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,O);for(let k=0,v=A.length;k<v;k++){let C=A[k];if(Array.isArray(C))for(let K=0,X=C.length;K<X;K++)f(C[K],k,K,z);else f(C,k,0,z)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(T,O,A,z){if(m(T,O,A,z)===!0){let k=T.__offset,v=T.value;if(Array.isArray(v)){let C=0;for(let K=0;K<v.length;K++){let X=v[K],et=S(X,!0);g(X,T.__data,C),C+=et.storage/Float32Array.BYTES_PER_ELEMENT}}else g(v,T.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,k,T.__data)}}function g(T,O,A){typeof T=="number"||typeof T=="boolean"?O[A]=T:T.isMatrix3?(O[A]=T.elements[0],O[A+1]=T.elements[1],O[A+2]=T.elements[2],O[A+3]=0,O[A+4]=T.elements[3],O[A+5]=T.elements[4],O[A+6]=T.elements[5],O[A+7]=0,O[A+8]=T.elements[6],O[A+9]=T.elements[7],O[A+10]=T.elements[8],O[A+11]=0):ArrayBuffer.isView(T)?O.set(T.subarray(0,O.length-A),A):T.toArray(O,A)}function m(T,O,A,z){let k=T.value,v=O+"_"+A;if(Array.isArray(k)){z[v]===void 0&&(z[v]=[]);let C=z[v],K=!1;for(let X=0;X<k.length;X++)d(k[X],C,X)===!0&&(K=!0);return K}return d(k,z,v)}function d(T,O,A){if(O[A]===void 0)return typeof T=="number"||typeof T=="boolean"?O[A]=T:ArrayBuffer.isView(T)?O[A]=T.slice():O[A]=T.clone(),!0;{let z=O[A];if(typeof T=="number"||typeof T=="boolean"){if(z!==T)return O[A]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(z.equals(T)===!1)return z.copy(T),!0}}return!1}function y(T){let O=T.uniforms,A=0,z=16;for(let v=0,C=O.length;v<C;v++){let K=Array.isArray(O[v])?O[v]:[O[v]];for(let X=0,et=K.length;X<et;X++){let $=K[X],rt=Array.isArray($.value)?$.value:[$.value],J=Array.isArray(O[v])||Array.isArray($.value),dt=A;for(let ft=0,Pt=rt.length;ft<Pt;ft++){let pt=rt[ft],wt=S(pt,J),Ct=A%z,ie=Ct%wt.boundary,we=Ct+ie;A+=ie,we!==0&&z-we<wt.storage&&(A+=z-we),ft===0&&(dt=A),A+=wt.storage}let _t=$.type==="int"?Int32Array:$.type==="uint"?Uint32Array:Float32Array;$.__data=new _t((A-dt)/Float32Array.BYTES_PER_ELEMENT),$.__offset=dt}}let k=A%z;return k>0&&(A+=z-k),T.__size=A,T.__cache={},this}function S(T,O){let A={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(A.boundary=4,A.storage=4):T.isVector2?(A.boundary=8,A.storage=8):T.isVector3||T.isColor?(A.boundary=16,A.storage=12):T.isVector4?(A.boundary=16,A.storage=16):T.isMatrix3?(A.boundary=16,A.storage=48):T.isMatrix4?(A.boundary=16,A.storage=64):T.isTexture?Re("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(A.boundary=16,A.storage=T.byteLength):Re("WebGLRenderer: Unsupported uniform value type.",T),O===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function _(T){let O=T.target;O.removeEventListener("dispose",_),i.deleteBuffer(s[O.id]),delete s[O.id],delete r[O.id]}function x(){for(let T in s)i.deleteBuffer(s[T]);s={},r={}}return{bind:o,update:l,dispose:x}}var O1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ds=null;function B1(){return ds===null&&(ds=new Or(O1,16,16,xr,Pi),ds.name="DFG_LUT",ds.minFilter=ti,ds.magFilter=ti,ds.wrapS=os,ds.wrapT=os,ds.generateMipmaps=!1,ds.needsUpdate=!0),ds}var Sh=class{constructor(t={}){let{canvas:e=Zp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:m=!1,outputBufferType:d=_i}=t;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=o;let S=d,_=new Set([Vc,Gc,zc]),x=new Set([_i,Qi,Fa,Xr,Bc,kc]),T=new Uint32Array(4),O=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[]},z=null,k=null,v=[],C=[],K=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=us,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let X=this,et=!1,$=null,rt=null,J=null,dt=null;this._outputColorSpace=en;let _t=0,ft=0,Pt=null,pt=-1,wt=null,Ct=new yn,ie=new yn,we=null,vt=new Ne(0),Wt=0,ne=e.width,fe=e.height,qt=1,St=null,Gt=null,$t=new yn(0,0,ne,fe),Se=new yn(0,0,ne,fe),Ae=!1,se=new ur,We=new ac,rn=!1,Ft=!1,Ze=new nn,ni=new Y,vn=new yn,Cn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},An=!1;function Wn(){return Pt===null?qt:1}let nt=n;function Un(R,j){return e.getContext(R,j)}let Ut,pe,Yt,pn,te,Pe,U,w,ct,Ot,At,kt,Vt,Mt,bt,Zt,q,Q,ot,Rt,Dt,Ht,Kt;try{let R={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Lc}`),e.addEventListener("webglcontextlost",ye,!1),e.addEventListener("webglcontextrestored",De,!1),e.addEventListener("webglcontextcreationerror",jt,!1),nt===null){let j="webgl2";if(nt=Un(j,R),nt===null)throw Un(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Te()}catch(R){throw e.removeEventListener("webglcontextlost",ye,!1),e.removeEventListener("webglcontextrestored",De,!1),e.removeEventListener("webglcontextcreationerror",jt,!1),Fe("WebGLRenderer: "+R.message),R}function Te(){Ut=new Ky(nt),Ut.init(),Dt=new I1(nt,Ut),pe=new By(nt,Ut,t,Dt),Yt=new C1(nt,Ut),pe.reversedDepthBuffer&&m&&Yt.buffers.depth.setReversed(!0),rt=nt.createFramebuffer(),J=nt.createFramebuffer(),dt=nt.createFramebuffer(),pn=new jy(nt),te=new m1,Pe=new P1(nt,Ut,Yt,te,pe,Dt,pn),U=new Zy(X),w=new tx(nt),Ht=new Uy(nt,w),ct=new Jy(nt,w,pn,Ht),Ot=new tv(nt,ct,w,Ht,pn),Q=new Qy(nt,pe,Pe),bt=new ky(te),At=new p1(X,U,Ut,pe,Ht,bt),kt=new F1(X,te),Vt=new x1,Mt=new S1(Ut),q=new Fy(X,U,Yt,Ot,y,h),Zt=new R1(X,Ot,pe),Kt=new U1(nt,pn,pe,Yt),ot=new Oy(nt,Ut,pn),Rt=new $y(nt,Ut,pn),pn.programs=At.programs,X.capabilities=pe,X.extensions=Ut,X.properties=te,X.renderLists=Vt,X.shadowMap=Zt,X.state=Yt,X.info=pn}S!==_i&&(K=new nv(S,e.width,e.height,l,s,r));let Bt=new Rd(X,nt);this.xr=Bt,this.getContext=function(){return nt},this.getContextAttributes=function(){return nt.getContextAttributes()},this.forceContextLoss=function(){let R=Ut.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Ut.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return qt},this.setPixelRatio=function(R){R!==void 0&&(qt=R,this.setSize(ne,fe,!1))},this.getSize=function(R){return R.set(ne,fe)},this.setSize=function(R,j,xt=!0){if(Bt.isPresenting){Re("WebGLRenderer: Can't change size while VR device is presenting.");return}ne=R,fe=j,e.width=Math.floor(R*qt),e.height=Math.floor(j*qt),xt===!0&&(e.style.width=R+"px",e.style.height=j+"px"),K!==null&&K.setSize(e.width,e.height),this.setViewport(0,0,R,j)},this.getDrawingBufferSize=function(R){return R.set(ne*qt,fe*qt).floor()},this.setDrawingBufferSize=function(R,j,xt){ne=R,fe=j,qt=xt,e.width=Math.floor(R*xt),e.height=Math.floor(j*xt),this.setViewport(0,0,R,j)},this.setEffects=function(R){if(S===_i){Fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let j=0;j<R.length;j++)if(R[j].isOutputPass===!0){Re("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}K.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(Ct)},this.getViewport=function(R){return R.copy($t)},this.setViewport=function(R,j,xt,ut){R.isVector4?$t.set(R.x,R.y,R.z,R.w):$t.set(R,j,xt,ut),Yt.viewport(Ct.copy($t).multiplyScalar(Wn()).round())},this.getScissor=function(R){return R.copy(Se)},this.setScissor=function(R,j,xt,ut){R.isVector4?Se.set(R.x,R.y,R.z,R.w):Se.set(R,j,xt,ut),Yt.scissor(ie.copy(Se).multiplyScalar(Wn()).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(R){Yt.setScissorTest(Ae=R)},this.setOpaqueSort=function(R){St=R},this.setTransparentSort=function(R){Gt=R},this.getClearColor=function(R){return R.copy(q.getClearColor())},this.setClearColor=function(){q.setClearColor(...arguments)},this.getClearAlpha=function(){return q.getClearAlpha()},this.setClearAlpha=function(){q.setClearAlpha(...arguments)},this.clear=function(R=!0,j=!0,xt=!0){let ut=0;if(R){let mt=!1;if(Pt!==null){let Xt=Pt.texture.format;mt=_.has(Xt)}if(mt){let Xt=Pt.texture.type,me=x.has(Xt),Jt=q.getClearColor(),re=q.getClearAlpha(),ge=Jt.r,Ce=Jt.g,Xe=Jt.b;me?(T[0]=ge,T[1]=Ce,T[2]=Xe,T[3]=re,nt.clearBufferuiv(nt.COLOR,0,T)):(O[0]=ge,O[1]=Ce,O[2]=Xe,O[3]=re,nt.clearBufferiv(nt.COLOR,0,O))}else ut|=nt.COLOR_BUFFER_BIT}j&&(ut|=nt.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),xt&&(ut|=nt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ut!==0&&nt.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),$=R},this.dispose=function(){e.removeEventListener("webglcontextlost",ye,!1),e.removeEventListener("webglcontextrestored",De,!1),e.removeEventListener("webglcontextcreationerror",jt,!1),q.dispose(),Vt.dispose(),Mt.dispose(),Pe.dispose(),te.dispose(),U.dispose(),Ot.dispose(),ct.dispose(),Ht.dispose(),Kt.dispose(),At.dispose(),Bt.dispose(),Bt.removeEventListener("sessionstart",Ee),Bt.removeEventListener("sessionend",il),ue.stop()};function ye(R){R.preventDefault(),cd("WebGLRenderer: Context Lost."),et=!0}function De(){cd("WebGLRenderer: Context Restored."),et=!1;let R=pn.autoReset,j=Zt.enabled,xt=Zt.autoUpdate,ut=Zt.needsUpdate,mt=Zt.type;Te(),pn.autoReset=R,Zt.enabled=j,Zt.autoUpdate=xt,Zt.needsUpdate=ut,Zt.type=mt}function jt(R){Fe("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function an(R){let j=R.target;j.removeEventListener("dispose",an),Mn(j)}function Mn(R){ts(R),te.remove(R)}function ts(R){let j=te.get(R).programs;j!==void 0&&(j.forEach(function(xt){At.releaseProgram(xt)}),R.isShaderMaterial&&At.releaseShaderCache(R))}this.renderBufferDirect=function(R,j,xt,ut,mt,Xt){j===null&&(j=Cn);let me=mt.isMesh&&mt.matrixWorld.determinantAffine()<0,Jt=Ga(R,j,xt,ut,mt);Yt.setMaterial(ut,me);let re=xt.index,ge=1;if(ut.wireframe===!0){if(re=ct.getWireframeAttribute(xt),re===void 0)return;ge=2}let Ce=xt.drawRange,Xe=xt.attributes.position,_e=Ce.start*ge,qe=(Ce.start+Ce.count)*ge;Xt!==null&&(_e=Math.max(_e,Xt.start*ge),qe=Math.min(qe,(Xt.start+Xt.count)*ge)),re!==null?(_e=Math.max(_e,0),qe=Math.min(qe,re.count)):Xe!=null&&(_e=Math.max(_e,0),qe=Math.min(qe,Xe.count));let bn=qe-_e;if(bn<0||bn===1/0)return;Ht.setup(mt,ut,Jt,xt,re);let je,Ke=ot;if(re!==null&&(je=w.get(re),Ke=Rt,Ke.setIndex(je)),mt.isMesh)ut.wireframe===!0?(Yt.setLineWidth(ut.wireframeLinewidth*Wn()),Ke.setMode(nt.LINES)):Ke.setMode(nt.TRIANGLES);else if(mt.isLine){let dn=ut.linewidth;dn===void 0&&(dn=1),Yt.setLineWidth(dn*Wn()),mt.isLineSegments?Ke.setMode(nt.LINES):mt.isLineLoop?Ke.setMode(nt.LINE_LOOP):Ke.setMode(nt.LINE_STRIP)}else mt.isPoints?Ke.setMode(nt.POINTS):mt.isSprite&&Ke.setMode(nt.TRIANGLES);if(mt.isBatchedMesh)if(Ut.get("WEBGL_multi_draw"))Ke.renderMultiDraw(mt._multiDrawStarts,mt._multiDrawCounts,mt._multiDrawCount);else{let dn=mt._multiDrawStarts,ee=mt._multiDrawCounts,Pn=mt._multiDrawCount,tn=re?w.get(re).bytesPerElement:1,On=te.get(ut).currentProgram.getUniforms();for(let In=0;In<Pn;In++)On.setValue(nt,"_gl_DrawID",In),Ke.render(dn[In]/tn,ee[In])}else if(mt.isInstancedMesh)Ke.renderInstances(_e,bn,mt.count);else if(xt.isInstancedBufferGeometry){let dn=xt._maxInstanceCount!==void 0?xt._maxInstanceCount:1/0,ee=Math.min(xt.instanceCount,dn);Ke.renderInstances(_e,bn,ee)}else Ke.render(_e,bn)};function Ha(R,j,xt,ut){$!==null&&R.isNodeMaterial&&$.setObject(ut,R),rn===!0&&bt.setState(R,xt,!1),R.transparent===!0&&R.side===Kn&&R.forceSinglePass===!1?(R.side=Zn,R.needsUpdate=!0,es(R,j,ut),R.side=hs,R.needsUpdate=!0,es(R,j,ut),R.side=Kn):es(R,j,ut)}this.compile=function(R,j,xt=null){xt===null&&(xt=R),$!==null&&$.renderStart(R,j,xt),k=Mt.get(xt),k.init(j),C.push(k),xt.traverseVisible(function(mt){mt.isLight&&mt.layers.test(j.layers)&&(k.pushLight(mt),mt.castShadow&&k.pushShadow(mt))}),R!==xt&&R.traverseVisible(function(mt){mt.isLight&&mt.layers.test(j.layers)&&(k.pushLight(mt),mt.castShadow&&k.pushShadow(mt))}),k.setupLights(),$!==null&&$.updateLights(k.state.lightsArray),Ft=this.localClippingEnabled,rn=bt.init(this.clippingPlanes,Ft),rn===!0&&bt.setGlobalState(this.clippingPlanes,j),$!==null&&Zt.render(k.state.shadowsArray,xt,j);let ut=new Set;return R.traverse(function(mt){if(!(mt.isMesh||mt.isPoints||mt.isLine||mt.isSprite))return;let Xt=mt.material;if(Xt)if(Array.isArray(Xt))for(let me=0;me<Xt.length;me++){let Jt=Xt[me];Ha(Jt,xt,j,mt),ut.add(Jt)}else Ha(Xt,xt,j,mt),ut.add(Xt)}),k=C.pop(),$!==null&&$.renderEnd(),ut},this.compileAsync=function(R,j,xt=null){let ut=this.compile(R,j,xt);return new Promise(mt=>{function Xt(){if(ut.forEach(function(me){let re=te.get(me).currentProgram;(re===void 0||re.isReady())&&ut.delete(me)}),ut.size===0){mt(R);return}setTimeout(Xt,10)}Ut.get("KHR_parallel_shader_compile")!==null?Xt():setTimeout(Xt,10)})};let za=null;function Ld(R){za&&za(R)}function Ee(){ue.stop()}function il(){ue.start()}let ue=new wm;ue.setAnimationLoop(Ld),typeof self<"u"&&ue.setContext(self),this.setAnimationLoop=function(R){za=R,Bt.setAnimationLoop(R),R===null?ue.stop():ue.start()},Bt.addEventListener("sessionstart",Ee),Bt.addEventListener("sessionend",il),this.render=function(R,j){if(j!==void 0&&j.isCamera!==!0){Fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(et===!0)return;$!==null&&$.renderStart(R,j);let xt=Bt.enabled===!0&&Bt.isPresenting===!0,ut=K!==null&&(Pt===null||xt)&&K.begin(X,Pt);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Bt.enabled===!0&&Bt.isPresenting===!0&&(K===null||K.isCompositing()===!1)&&(Bt.cameraAutoUpdate===!0&&Bt.updateCamera(j),j=Bt.getCamera()),R.isScene===!0&&R.onBeforeRender(X,R,j,Pt),k=Mt.get(R,C.length),k.init(j),k.state.textureUnits=Pe.getTextureUnits(),C.push(k),Ze.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera?We.setFromArrayCamera(j):se.setFromProjectionMatrix(Ze,Ni,j.reversedDepth),Ft=this.localClippingEnabled,rn=bt.init(this.clippingPlanes,Ft),z=Vt.get(R,v.length),z.init(),v.push(z),this.info.render.frame++,Bt.enabled===!0&&Bt.isPresenting===!0){let me=X.xr.getDepthSensingMesh();me!==null&&oe(me,j,-1/0,X.sortObjects)}oe(R,j,0,X.sortObjects),z.finish(),$!==null&&$.updateLights(k.state.lightsArray),X.sortObjects===!0&&z.sort(St,Gt),An=Bt.enabled===!1||Bt.isPresenting===!1||Bt.hasDepthSensing()===!1,An&&q.addToRenderList(z,R),this.info.autoReset===!0&&this.info.reset(),rn===!0&&bt.beginShadows();let mt=k.state.shadowsArray;if(Zt.render(mt,R,j),rn===!0&&bt.endShadows(),(ut&&K.hasRenderPass())===!1){let me=z.opaque,Jt=z.transmissive;if(k.setupLights(),j.isArrayCamera){let re=j.cameras;if(Jt.length>0)for(let ge=0,Ce=re.length;ge<Ce;ge++){let Xe=re[ge];Xn(me,Jt,R,Xe)}An&&q.render(R);for(let ge=0,Ce=re.length;ge<Ce;ge++){let Xe=re[ge];Be(z,R,Xe,Xe.viewport)}}else Jt.length>0&&Xn(me,Jt,R,j),An&&q.render(R),Be(z,R,j)}Pt!==null&&ft===0&&(Pe.updateMultisampleRenderTarget(Pt),Pe.updateRenderTargetMipmap(Pt)),ut&&K.end(X),R.isScene===!0&&R.onAfterRender(X,R,j),Ht.resetDefaultState(),pt=-1,wt=null,C.pop(),C.length>0?(k=C[C.length-1],Pe.setTextureUnits(k.state.textureUnits),rn===!0&&bt.setGlobalState(X.clippingPlanes,k.state.camera)):k=null,v.pop(),v.length>0?z=v[v.length-1]:z=null,$!==null&&$.renderEnd()};function oe(R,j,xt,ut){if(R.visible===!1)return;if(R.layers.test(j.layers)){if(R.isGroup)xt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(j);else if(R.isLight)k.pushLight(R),R.castShadow&&k.pushShadow(R);else if(R.isSprite){let me=j.isArrayCamera?We:se;if(!R.frustumCulled||R.intersectsFrustum(me)){ut&&vn.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ze);let Jt=Ot.update(R),re=R.material;re.visible&&z.push(R,Jt,re,xt,vn.z,null,j)}}else if(R.isMesh||R.isLine||R.isPoints){let me=j.isArrayCamera?We:se;if(!R.frustumCulled||R.intersectsFrustum(me)){let Jt=Ot.update(R),re=R.material;if(ut&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),vn.copy(R.boundingSphere.center)):(Jt.boundingSphere===null&&Jt.computeBoundingSphere(),vn.copy(Jt.boundingSphere.center)),vn.applyMatrix4(R.matrixWorld).applyMatrix4(Ze)),Array.isArray(re)){let ge=Jt.groups;for(let Ce=0,Xe=ge.length;Ce<Xe;Ce++){let _e=ge[Ce],qe=re[_e.materialIndex];qe&&qe.visible&&z.push(R,Jt,qe,xt,vn.z,_e,j)}}else re.visible&&z.push(R,Jt,re,xt,vn.z,null,j)}}}let Xt=R.children;for(let me=0,Jt=Xt.length;me<Jt;me++)oe(Xt[me],j,xt,ut)}function Be(R,j,xt,ut){let{opaque:mt,transmissive:Xt,transparent:me}=R;k.setupLightsView(xt),rn===!0&&bt.setGlobalState(X.clippingPlanes,xt),ut&&Yt.viewport(Ct.copy(ut)),mt.length>0&&_r(mt,j,xt),Xt.length>0&&_r(Xt,j,xt),me.length>0&&_r(me,j,xt),Yt.buffers.depth.setTest(!0),Yt.buffers.depth.setMask(!0),Yt.buffers.color.setMask(!0),Yt.setPolygonOffset(!1)}function Xn(R,j,xt,ut){if((xt.isScene===!0?xt.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[ut.id]===void 0){let _e=Ut.has("EXT_color_buffer_half_float")||Ut.has("EXT_color_buffer_float");k.state.transmissionRenderTarget[ut.id]=new di(1,1,{generateMipmaps:!0,type:_e?Pi:_i,minFilter:Bs,samples:Math.max(4,pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$e.workingColorSpace})}let Xt=k.state.transmissionRenderTarget[ut.id],me=ut.viewport||Ct;Xt.setSize(me.z*X.transmissionResolutionScale,me.w*X.transmissionResolutionScale);let Jt=X.getRenderTarget(),re=X.getActiveCubeFace(),ge=X.getActiveMipmapLevel();X.setRenderTarget(Xt),X.getClearColor(vt),Wt=X.getClearAlpha(),Wt<1&&X.setClearColor(16777215,.5),X.clear(),An&&q.render(xt);let Ce=X.toneMapping;X.toneMapping=us;let Xe=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),k.setupLightsView(ut),rn===!0&&bt.setGlobalState(X.clippingPlanes,ut),_r(R,xt,ut),Pe.updateMultisampleRenderTarget(Xt),Pe.updateRenderTargetMipmap(Xt),Ut.has("WEBGL_multisampled_render_to_texture")===!1){let _e=!1;for(let qe=0,bn=j.length;qe<bn;qe++){let je=j[qe],{object:Ke,geometry:dn,material:ee,group:Pn}=je;if(ee.side===Kn&&Ke.layers.test(ut.layers)){let tn=ee.side;ee.side=Zn,ee.needsUpdate=!0,Ui(Ke,xt,ut,dn,ee,Pn),ee.side=tn,ee.needsUpdate=!0,_e=!0}}_e===!0&&(Pe.updateMultisampleRenderTarget(Xt),Pe.updateRenderTargetMipmap(Xt))}X.setRenderTarget(Jt,re,ge),X.setClearColor(vt,Wt),Xe!==void 0&&(ut.viewport=Xe),X.toneMapping=Ce}function _r(R,j,xt){let ut=j.isScene===!0?j.overrideMaterial:null;for(let mt=0,Xt=R.length;mt<Xt;mt++){let me=R[mt],{object:Jt,geometry:re,group:ge}=me,Ce=me.material;Ce.allowOverride===!0&&ut!==null&&(Ce=ut),Jt.layers.test(xt.layers)&&Ui(Jt,j,xt,re,Ce,ge)}}function Ui(R,j,xt,ut,mt,Xt){$!==null&&mt.isNodeMaterial&&$.setObject(R,mt),R.onBeforeRender(X,j,xt,ut,mt,Xt),R.modelViewMatrix.multiplyMatrices(xt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),mt.onBeforeRender(X,j,xt,ut,R,Xt),mt.transparent===!0&&mt.side===Kn&&mt.forceSinglePass===!1?(mt.side=Zn,mt.needsUpdate=!0,X.renderBufferDirect(xt,j,ut,mt,R,Xt),mt.side=hs,mt.needsUpdate=!0,X.renderBufferDirect(xt,j,ut,mt,R,Xt),mt.side=Kn):X.renderBufferDirect(xt,j,ut,mt,R,Xt),R.onAfterRender(X,j,xt,ut,mt,Xt)}function Yr(R){let j=0;for(let xt of R)xt.texture!==null&&j++;return j}function es(R,j,xt){j.isScene!==!0&&(j=Cn);let ut=te.get(R),mt=k.state.lights,Xt=k.state.shadowsArray,me=mt.state.version,Jt=At.getParameters(R,mt.state,Xt,j,xt,k.state.lightProbeGridArray),re=At.getProgramCacheKey(Jt),ge=ut.programs;ut.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?j.environment:null,ut.fog=j.fog;let Ce=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;ut.envMap=U.get(R.envMap||ut.environment,Ce),ut.envMapRotation=ut.environment!==null&&R.envMap===null?j.environmentRotation:R.envMapRotation,ge===void 0&&(R.addEventListener("dispose",an),ge=new Map,ut.programs=ge,ut.programVariants=new Map);let Xe=ge.get(re);if(Xe!==void 0){if(ut.currentProgram===Xe&&ut.lightsStateVersion===me)return ci(R,Jt),Xe}else Jt.uniforms=At.getUniforms(R),$!==null&&R.isNodeMaterial&&$.build(R,xt,Jt),R.onBeforeCompile(Jt,X),Xe=At.acquireProgram(Jt,re),ge.set(re,Xe),ut.uniforms=Jt.uniforms;let _e=ut.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(_e.clippingPlanes=bt.uniform),ci(R,Jt),ut.needsLights=Jn(R),ut.lightsStateVersion=me,ut.needsLights&&(_e.ambientLightColor.value=mt.state.ambient,_e.lightProbe.value=mt.state.probe,_e.sunLights.value=mt.state.sun,_e.sunLightShadows.value=mt.state.sunShadow,_e.directionalLights.value=mt.state.directional,_e.directionalLightShadows.value=mt.state.directionalShadow,_e.spotLights.value=mt.state.spot,_e.spotLightShadows.value=mt.state.spotShadow,_e.rectAreaLights.value=mt.state.rectArea,_e.ltc_1.value=mt.state.rectAreaLTC1,_e.ltc_2.value=mt.state.rectAreaLTC2,_e.pointLights.value=mt.state.point,_e.pointLightShadows.value=mt.state.pointShadow,_e.hemisphereLights.value=mt.state.hemi,_e.sunShadowMatrix.value=mt.state.sunShadowMatrix,_e.sunShadowCascade.value=mt.state.sunShadowCascade,_e.directionalShadowMatrix.value=mt.state.directionalShadowMatrix,_e.spotLightMatrix.value=mt.state.spotLightMatrix,_e.spotLightMap.value=mt.state.spotLightMap,_e.pointShadowMatrix.value=mt.state.pointShadowMatrix),ut.numLightProbeGrids=Yr(k.state.lightProbeGridArray),ut.currentProgram=Xe,ut.uniformsList=null,Xe}function ze(R,j,xt,ut,mt){let Xt=te.get(R),me=Xt.currentProgram.id+","+ut+","+mt,Jt=Xt.programVariants.get(me);return Jt===void 0?(Jt=es(R,j,xt),Xt.programVariants.set(me,Jt)):(Xt.currentProgram=Jt,Xt.uniformsList=null,Xt.outputColorSpace=ut,Xt.toneMapping=mt),Jt}function ke(R){if(R.uniformsList===null){let j=R.currentProgram.getUniforms();R.uniformsList=Oa.seqWithValue(j.seq,R.uniforms)}return R.uniformsList}function ci(R,j){let xt=te.get(R);xt.outputColorSpace=j.outputColorSpace,xt.batching=j.batching,xt.batchingColor=j.batchingColor,xt.instancing=j.instancing,xt.instancingColor=j.instancingColor,xt.instancingMorph=j.instancingMorph,xt.skinning=j.skinning,xt.morphTargets=j.morphTargets,xt.morphNormals=j.morphNormals,xt.morphColors=j.morphColors,xt.morphTargetsCount=j.morphTargetsCount,xt.numClippingPlanes=j.numClippingPlanes,xt.numIntersection=j.numClipIntersection,xt.vertexAlphas=j.vertexAlphas,xt.vertexTangents=j.vertexTangents,xt.toneMapping=j.toneMapping}function Ga(R,j,xt,ut,mt){j.isScene!==!0&&(j=Cn),Pe.resetTextureUnits();let Xt=j.fog,me=ut.isMeshStandardMaterial||ut.isMeshLambertMaterial||ut.isMeshPhongMaterial?j.environment:null,Jt=Pt===null?X.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:$e.workingColorSpace,re=ut.isMeshStandardMaterial||ut.isMeshLambertMaterial&&!ut.envMap||ut.isMeshPhongMaterial&&!ut.envMap,ge=U.get(ut.envMap||me,re),Ce=ut.vertexColors===!0&&!!xt.attributes.color&&xt.attributes.color.itemSize===4,Xe=!!xt.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),_e=!!xt.morphAttributes.position,qe=!!xt.morphAttributes.normal,bn=!!xt.morphAttributes.color,je=us;ut.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(je=X.toneMapping);let Ke=xt.morphAttributes.position||xt.morphAttributes.normal||xt.morphAttributes.color,dn=Ke!==void 0?Ke.length:0,ee=te.get(ut),Pn=k.state.lights;if(rn===!0&&(Ft===!0||R!==wt)){let fn=R===wt&&ut.id===pt;bt.setState(ut,R,fn)}let tn=!1,On=!1;ut.version===ee.__version?ee.needsLights&&ee.lightsStateVersion!==Pn.state.version||mt.isBatchedMesh&&ee.batching===!1||!mt.isBatchedMesh&&ee.batching===!0||mt.isBatchedMesh&&ee.batchingColor===!0&&mt._colorsTexture===null||mt.isBatchedMesh&&ee.batchingColor===!1&&mt._colorsTexture!==null||mt.isInstancedMesh&&ee.instancing===!1||!mt.isInstancedMesh&&ee.instancing===!0||mt.isSkinnedMesh&&ee.skinning===!1||!mt.isSkinnedMesh&&ee.skinning===!0||mt.isInstancedMesh&&ee.instancingColor===!0&&mt.instanceColor===null||mt.isInstancedMesh&&ee.instancingColor===!1&&mt.instanceColor!==null||mt.isInstancedMesh&&ee.instancingMorph===!0&&mt.morphTexture===null||mt.isInstancedMesh&&ee.instancingMorph===!1&&mt.morphTexture!==null||ee.envMap!==ge||ut.fog===!0&&ee.fog!==Xt||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==bt.numPlanes||ee.numIntersection!==bt.numIntersection)||ee.vertexAlphas!==Ce||ee.vertexTangents!==Xe||ee.morphTargets!==_e||ee.morphNormals!==qe||ee.morphColors!==bn||ee.morphTargetsCount!==dn||ee.numLightProbeGrids!==Yr(k.state.lightProbeGridArray)?tn=!0:(ee.outputColorSpace!==Jt||ee.toneMapping!==je)&&(On=!0):(tn=!0,ee.__version=ut.version);let In=ee.currentProgram;(tn===!0||On===!0)&&(In=On===!0?ze(ut,j,mt,Jt,je):es(ut,j,mt),$&&ut.isNodeMaterial&&$.onUpdateProgram(ut,In,ee));let yr=!1,vi=!1,Mi=!1,Je=In.getUniforms(),Sn=ee.uniforms;if(Yt.useProgram(In.program)&&(yr=!0,vi=!0,Mi=!0),ut.id!==pt&&(pt=ut.id,vi=!0),yr||wt!==R){Yt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Je.setValue(nt,"projectionMatrix",R.projectionMatrix),Je.setValue(nt,"viewMatrix",R.matrixWorldInverse);let Rn=Je.map.cameraPosition;Rn!==void 0&&Rn.setValue(nt,ni.setFromMatrixPosition(R.matrixWorld)),pe.logarithmicDepthBuffer&&Je.setValue(nt,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&Je.setValue(nt,"isOrthographic",R.isOrthographicCamera===!0),wt!==R&&(wt=R,vi=!0,Mi=!0)}if(ee.needsLights&&(Pn.state.sunShadowMap.length>0&&Je.setValue(nt,"sunShadowMap",Pn.state.sunShadowMap,Pe),Pn.state.directionalShadowMap.length>0&&Je.setValue(nt,"directionalShadowMap",Pn.state.directionalShadowMap,Pe),Pn.state.spotShadowMap.length>0&&Je.setValue(nt,"spotShadowMap",Pn.state.spotShadowMap,Pe),Pn.state.pointShadowMap.length>0&&Je.setValue(nt,"pointShadowMap",Pn.state.pointShadowMap,Pe)),mt.isSkinnedMesh){Je.setOptional(nt,mt,"bindMatrix"),Je.setOptional(nt,mt,"bindMatrixInverse");let fn=mt.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Je.setValue(nt,"boneTexture",fn.boneTexture,Pe))}mt.isBatchedMesh&&(Je.setOptional(nt,mt,"batchingTexture"),Je.setValue(nt,"batchingTexture",mt._matricesTexture,Pe),Je.setOptional(nt,mt,"batchingIdTexture"),Je.setValue(nt,"batchingIdTexture",mt._indirectTexture,Pe),Je.setOptional(nt,mt,"batchingColorTexture"),mt._colorsTexture!==null&&Je.setValue(nt,"batchingColorTexture",mt._colorsTexture,Pe));let hi=xt.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&Q.update(mt,xt,In),(vi||ee.receiveShadow!==mt.receiveShadow)&&(ee.receiveShadow=mt.receiveShadow,Je.setValue(nt,"receiveShadow",mt.receiveShadow)),(ut.isMeshStandardMaterial||ut.isMeshLambertMaterial||ut.isMeshPhongMaterial)&&ut.envMap===null&&j.environment!==null&&(Sn.envMapIntensity.value=j.environmentIntensity),Sn.dfgLUT!==void 0&&(Sn.dfgLUT.value=B1()),vi){if(Je.setValue(nt,"toneMappingExposure",X.toneMappingExposure),ee.needsLights&&ps(Sn,Mi),Xt&&ut.fog===!0&&kt.refreshFogUniforms(Sn,Xt),kt.refreshMaterialUniforms(Sn,ut,qt,fe,k.state.transmissionRenderTarget[R.id]),ee.needsLights&&ee.numLightProbeGrids>0){let fn=A,Rn=0;for(let qn of k.state.lightProbeGridArray)qn.texture!==null&&(fn.textures[Rn]=qn.texture,fn.min[Rn]=qn.boundingBox.min,fn.max[Rn]=qn.boundingBox.max,fn.resolution[Rn]=qn.resolution,Rn++);for(let qn in fn)fn[qn].length=Rn;Sn.probesSH.value=fn.textures,Sn.probesMin.value=fn.min,Sn.probesMax.value=fn.max,Sn.probesResolution.value=fn.resolution}Oa.upload(nt,ke(ee),Sn,Pe)}if(ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(Oa.upload(nt,ke(ee),Sn,Pe),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&Je.setValue(nt,"center",mt.center),Je.setValue(nt,"modelViewMatrix",mt.modelViewMatrix),Je.setValue(nt,"normalMatrix",mt.normalMatrix),Je.setValue(nt,"modelMatrix",mt.matrixWorld),ut.uniformsGroups!==void 0){let fn=ut.uniformsGroups;for(let Rn=0,qn=fn.length;Rn<qn;Rn++){let Bn=fn[Rn];Kt.update(Bn,In),Kt.bind(Bn,In)}}return In}function ps(R,j){R.ambientLightColor.needsUpdate=j,R.lightProbe.needsUpdate=j,R.sunLights.needsUpdate=j,R.sunLightShadows.needsUpdate=j,R.directionalLights.needsUpdate=j,R.directionalLightShadows.needsUpdate=j,R.pointLights.needsUpdate=j,R.pointLightShadows.needsUpdate=j,R.spotLights.needsUpdate=j,R.spotLightShadows.needsUpdate=j,R.rectAreaLights.needsUpdate=j,R.hemisphereLights.needsUpdate=j}function Jn(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return _t},this.getActiveMipmapLevel=function(){return ft},this.getRenderTarget=function(){return Pt},this.setRenderTargetTextures=function(R,j,xt){let ut=te.get(R);ut.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ut.__autoAllocateDepthBuffer===!1&&(ut.__useRenderToTexture=!1),te.get(R.texture).__webglTexture=j,te.get(R.depthTexture).__webglTexture=ut.__autoAllocateDepthBuffer?void 0:xt,ut.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,j){let xt=te.get(R);xt.__webglFramebuffer=j,xt.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(R,j=0,xt=0){Pt=R,_t=j,ft=xt;let ut=null,mt=!1,Xt=!1;if(R){let Jt=te.get(R);if(Jt.__useDefaultFramebuffer!==void 0){Yt.bindFramebuffer(nt.FRAMEBUFFER,Jt.__webglFramebuffer),Ct.copy(R.viewport),ie.copy(R.scissor),we=R.scissorTest,Yt.viewport(Ct),Yt.scissor(ie),Yt.setScissorTest(we),pt=-1;return}else if(Jt.__webglFramebuffer===void 0)Pe.setupRenderTarget(R);else if(Jt.__hasExternalTextures)Pe.rebindTextures(R,te.get(R.texture).__webglTexture,te.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ce=R.depthTexture;if(Jt.__boundDepthTexture!==Ce){if(Ce!==null&&te.has(Ce)&&(R.width!==Ce.image.width||R.height!==Ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(R)}}let re=R.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(Xt=!0);let ge=te.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ge[j])?ut=ge[j][xt]:ut=ge[j],mt=!0):R.samples>0&&Pe.useMultisampledRTT(R)===!1?ut=te.get(R).__webglMultisampledFramebuffer:Array.isArray(ge)?ut=ge[xt]:ut=ge,Ct.copy(R.viewport),ie.copy(R.scissor),we=R.scissorTest}else Ct.copy($t).multiplyScalar(qt).floor(),ie.copy(Se).multiplyScalar(qt).floor(),we=Ae;if(xt!==0&&(ut=rt),Yt.bindFramebuffer(nt.FRAMEBUFFER,ut)&&Yt.drawBuffers(R,ut),Yt.viewport(Ct),Yt.scissor(ie),Yt.setScissorTest(we),mt){let Jt=te.get(R.texture);nt.framebufferTexture2D(nt.FRAMEBUFFER,nt.COLOR_ATTACHMENT0,nt.TEXTURE_CUBE_MAP_POSITIVE_X+j,Jt.__webglTexture,xt)}else if(Xt){let Jt=j;for(let re=0;re<R.textures.length;re++){let ge=te.get(R.textures[re]);nt.framebufferTextureLayer(nt.FRAMEBUFFER,nt.COLOR_ATTACHMENT0+re,ge.__webglTexture,xt,Jt)}}else if(R!==null&&xt!==0){let Jt=te.get(R.texture);nt.framebufferTexture2D(nt.FRAMEBUFFER,nt.COLOR_ATTACHMENT0,nt.TEXTURE_2D,Jt.__webglTexture,xt)}pt=-1};function zs(R){let j=te.get(R);return(j.__readFormat!==R.format||j.__readType!==R.type)&&(j.__readFormat=R.format,j.__readType=R.type,j.__formatReadable=pe.textureFormatReadable(R.format),j.__typeReadable=pe.textureTypeReadable(R.type)),j}this.readRenderTargetPixels=function(R,j,xt,ut,mt,Xt,me,Jt=0){if(!(R&&R.isWebGLRenderTarget)){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let re=te.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&me!==void 0&&(re=re[me],Array.isArray(re)&&(re=re[0])),re){Yt.bindFramebuffer(nt.FRAMEBUFFER,re);try{let ge=R.textures[Jt],Ce=ge.format,Xe=ge.type;R.textures.length>1&&nt.readBuffer(nt.COLOR_ATTACHMENT0+Jt);let _e=zs(ge);if(_e.__formatReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_e.__typeReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=R.width-ut&&xt>=0&&xt<=R.height-mt&&nt.readPixels(j,xt,ut,mt,Dt.convert(Ce),Dt.convert(Xe),Xt)}finally{let ge=Pt!==null?te.get(Pt).__webglFramebuffer:null;Yt.bindFramebuffer(nt.FRAMEBUFFER,ge)}}},this.readRenderTargetPixelsAsync=async function(R,j,xt,ut,mt,Xt,me,Jt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let re=te.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&me!==void 0&&(re=re[me],Array.isArray(re)&&(re=re[0])),re)if(j>=0&&j<=R.width-ut&&xt>=0&&xt<=R.height-mt){Yt.bindFramebuffer(nt.FRAMEBUFFER,re);let ge=R.textures[Jt],Ce=ge.format,Xe=ge.type;R.textures.length>1&&nt.readBuffer(nt.COLOR_ATTACHMENT0+Jt);let _e=zs(ge);if(_e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=nt.createBuffer();nt.bindBuffer(nt.PIXEL_PACK_BUFFER,qe),nt.bufferData(nt.PIXEL_PACK_BUFFER,Xt.byteLength,nt.STREAM_READ),nt.readPixels(j,xt,ut,mt,Dt.convert(Ce),Dt.convert(Xe),0),nt.bindBuffer(nt.PIXEL_PACK_BUFFER,null);let bn=Pt!==null?te.get(Pt).__webglFramebuffer:null;Yt.bindFramebuffer(nt.FRAMEBUFFER,bn);let je=nt.fenceSync(nt.SYNC_GPU_COMMANDS_COMPLETE,0);return nt.flush(),await Jp(nt,je,4),nt.bindBuffer(nt.PIXEL_PACK_BUFFER,qe),nt.getBufferSubData(nt.PIXEL_PACK_BUFFER,0,Xt),nt.bindBuffer(nt.PIXEL_PACK_BUFFER,null),nt.deleteBuffer(qe),nt.deleteSync(je),Xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,j=null,xt=0){let ut=Math.pow(2,-xt),mt=Math.floor(R.image.width*ut),Xt=Math.floor(R.image.height*ut),me=j!==null?j.x:0,Jt=j!==null?j.y:0;Pe.setTexture2D(R,0),nt.copyTexSubImage2D(nt.TEXTURE_2D,xt,0,0,me,Jt,mt,Xt),Yt.unbindTexture()},this.copyTextureToTexture=function(R,j,xt=null,ut=null,mt=0,Xt=0){let me,Jt,re,ge,Ce,Xe,_e,qe,bn,je=R.isCompressedTexture?R.mipmaps[Xt]:R.image;if(xt!==null)me=xt.max.x-xt.min.x,Jt=xt.max.y-xt.min.y,re=xt.isBox3?xt.max.z-xt.min.z:1,ge=xt.min.x,Ce=xt.min.y,Xe=xt.isBox3?xt.min.z:0;else{let Je=Math.pow(2,-mt);me=Math.floor(je.width*Je),Jt=Math.floor(je.height*Je),R.isDataArrayTexture?re=je.depth:R.isData3DTexture?re=Math.floor(je.depth*Je):re=1,ge=0,Ce=0,Xe=0}ut!==null?(_e=ut.x,qe=ut.y,bn=ut.z):(_e=0,qe=0,bn=0);let Ke=Dt.convert(j.format),dn=Dt.convert(j.type),ee;j.isData3DTexture?(Pe.setTexture3D(j,0),ee=nt.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(Pe.setTexture2DArray(j,0),ee=nt.TEXTURE_2D_ARRAY):(Pe.setTexture2D(j,0),ee=nt.TEXTURE_2D),Yt.activeTexture(nt.TEXTURE0),Yt.pixelStorei(nt.UNPACK_FLIP_Y_WEBGL,j.flipY),Yt.pixelStorei(nt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),Yt.pixelStorei(nt.UNPACK_ALIGNMENT,j.unpackAlignment);let Pn=Yt.getParameter(nt.UNPACK_ROW_LENGTH),tn=Yt.getParameter(nt.UNPACK_IMAGE_HEIGHT),On=Yt.getParameter(nt.UNPACK_SKIP_PIXELS),In=Yt.getParameter(nt.UNPACK_SKIP_ROWS),yr=Yt.getParameter(nt.UNPACK_SKIP_IMAGES);Yt.pixelStorei(nt.UNPACK_ROW_LENGTH,je.width),Yt.pixelStorei(nt.UNPACK_IMAGE_HEIGHT,je.height),Yt.pixelStorei(nt.UNPACK_SKIP_PIXELS,ge),Yt.pixelStorei(nt.UNPACK_SKIP_ROWS,Ce),Yt.pixelStorei(nt.UNPACK_SKIP_IMAGES,Xe);let vi=R.isDataArrayTexture||R.isData3DTexture,Mi=j.isDataArrayTexture||j.isData3DTexture;if(R.isDepthTexture){let Je=te.get(R),Sn=te.get(j),hi=te.get(Je.__renderTarget),fn=te.get(Sn.__renderTarget);Yt.bindFramebuffer(nt.READ_FRAMEBUFFER,hi.__webglFramebuffer),Yt.bindFramebuffer(nt.DRAW_FRAMEBUFFER,fn.__webglFramebuffer);for(let Rn=0;Rn<re;Rn++)vi&&(nt.framebufferTextureLayer(nt.READ_FRAMEBUFFER,nt.COLOR_ATTACHMENT0,te.get(R).__webglTexture,mt,Xe+Rn),nt.framebufferTextureLayer(nt.DRAW_FRAMEBUFFER,nt.COLOR_ATTACHMENT0,te.get(j).__webglTexture,Xt,bn+Rn)),nt.blitFramebuffer(ge,Ce,ge+me,Ce+Jt,_e,qe,_e+me,qe+Jt,nt.DEPTH_BUFFER_BIT,nt.NEAREST);Yt.bindFramebuffer(nt.READ_FRAMEBUFFER,null),Yt.bindFramebuffer(nt.DRAW_FRAMEBUFFER,null)}else if(mt!==0||R.isRenderTargetTexture||te.has(R)){let Je=te.get(R),Sn=te.get(j);Yt.bindFramebuffer(nt.READ_FRAMEBUFFER,J),Yt.bindFramebuffer(nt.DRAW_FRAMEBUFFER,dt);for(let hi=0;hi<re;hi++)vi?nt.framebufferTextureLayer(nt.READ_FRAMEBUFFER,nt.COLOR_ATTACHMENT0,Je.__webglTexture,mt,Xe+hi):nt.framebufferTexture2D(nt.READ_FRAMEBUFFER,nt.COLOR_ATTACHMENT0,nt.TEXTURE_2D,Je.__webglTexture,mt),Mi?nt.framebufferTextureLayer(nt.DRAW_FRAMEBUFFER,nt.COLOR_ATTACHMENT0,Sn.__webglTexture,Xt,bn+hi):nt.framebufferTexture2D(nt.DRAW_FRAMEBUFFER,nt.COLOR_ATTACHMENT0,nt.TEXTURE_2D,Sn.__webglTexture,Xt),mt!==0?nt.blitFramebuffer(ge,Ce,ge+me,Ce+Jt,_e,qe,_e+me,qe+Jt,nt.COLOR_BUFFER_BIT,nt.NEAREST):Mi?nt.copyTexSubImage3D(ee,Xt,_e,qe,bn+hi,ge,Ce,me,Jt):nt.copyTexSubImage2D(ee,Xt,_e,qe,ge,Ce,me,Jt);Yt.bindFramebuffer(nt.READ_FRAMEBUFFER,null),Yt.bindFramebuffer(nt.DRAW_FRAMEBUFFER,null)}else Mi?R.isDataTexture||R.isData3DTexture?nt.texSubImage3D(ee,Xt,_e,qe,bn,me,Jt,re,Ke,dn,je.data):j.isCompressedArrayTexture?nt.compressedTexSubImage3D(ee,Xt,_e,qe,bn,me,Jt,re,Ke,je.data):nt.texSubImage3D(ee,Xt,_e,qe,bn,me,Jt,re,Ke,dn,je):R.isDataTexture?nt.texSubImage2D(nt.TEXTURE_2D,Xt,_e,qe,me,Jt,Ke,dn,je.data):R.isCompressedTexture?nt.compressedTexSubImage2D(nt.TEXTURE_2D,Xt,_e,qe,je.width,je.height,Ke,je.data):nt.texSubImage2D(nt.TEXTURE_2D,Xt,_e,qe,me,Jt,Ke,dn,je);Yt.pixelStorei(nt.UNPACK_ROW_LENGTH,Pn),Yt.pixelStorei(nt.UNPACK_IMAGE_HEIGHT,tn),Yt.pixelStorei(nt.UNPACK_SKIP_PIXELS,On),Yt.pixelStorei(nt.UNPACK_SKIP_ROWS,In),Yt.pixelStorei(nt.UNPACK_SKIP_IMAGES,yr),Xt===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0&&nt.generateMipmap(ee),Yt.unbindTexture()},this.initRenderTarget=function(R){te.get(R).__webglFramebuffer===void 0&&Pe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Pe.setTextureCube(R,0):R.isData3DTexture?Pe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Pe.setTexture2DArray(R,0):Pe.setTexture2D(R,0),Yt.unbindTexture()},this.resetState=function(){_t=0,ft=0,Pt=null,Yt.reset(),Ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(t),e.unpackColorSpace=$e._getUnpackColorSpace()}};var Um={type:"change"},Pd={type:"start"},Bm={type:"end"},Th=new hr,Om=new Ei,H1=Math.cos(70*fd.DEG2RAD),Vn=new Y,yi=2*Math.PI,on={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Cd=1e-6,Ah=class extends Go{constructor(t,e=null){super(t,e),this.state=on.NONE,this.target=new Y,this.cursor=new Y,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:mr.ROTATE,MIDDLE:mr.DOLLY,RIGHT:mr.PAN},this.touches={ONE:gr.ROTATE,TWO:gr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new Y,this._lastQuaternion=new Ti,this._lastTargetPosition=new Y,this._quat=new Ti().setFromUnitVectors(t.up,new Y(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ia,this._sphericalDelta=new Ia,this._scale=1,this._panOffset=new Y,this._rotateStart=new he,this._rotateEnd=new he,this._rotateDelta=new he,this._panStart=new he,this._panEnd=new he,this._panDelta=new he,this._dollyStart=new he,this._dollyEnd=new he,this._dollyDelta=new he,this._dollyDirection=new Y,this._mouse=new he,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=G1.bind(this),this._onPointerDown=z1.bind(this),this._onPointerUp=V1.bind(this),this._onContextMenu=J1.bind(this),this._onMouseWheel=q1.bind(this),this._onKeyDown=Y1.bind(this),this._onTouchStart=Z1.bind(this),this._onTouchMove=K1.bind(this),this._onMouseDown=W1.bind(this),this._onMouseMove=X1.bind(this),this._interceptControlDown=$1.bind(this),this._interceptControlUp=j1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=on.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Um),this.update(),this.state=on.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Vn.copy(e).sub(this.target),Vn.applyQuaternion(this._quat),this._spherical.setFromVector3(Vn),this.autoRotate&&this.state===on.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=yi:n>Math.PI&&(n-=yi),s<-Math.PI?s+=yi:s>Math.PI&&(s-=yi),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Vn.setFromSpherical(this._spherical),Vn.applyQuaternion(this._quatInverse),e.copy(this.target).add(Vn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let l=Vn.length();o=this._clampDistance(l*this._scale);let h=l-o;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),r=!!h}else if(this.object.isOrthographicCamera){let l=new Y(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=h!==this.object.zoom;let u=new Y(this._mouse.x,this._mouse.y,0);u.unproject(this.object),this.object.position.sub(u).add(l),this.object.updateMatrixWorld(),o=Vn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Th.origin.copy(this.object.position),Th.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Th.direction))<H1?this.object.lookAt(this.target):(Om.setFromNormalAndCoplanarPoint(this.object.up,this.target),Th.intersectPlane(Om,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Cd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Cd||this._lastTargetPosition.distanceToSquared(this.target)>Cd?(this.dispatchEvent(Um),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?yi/60*this.autoRotateSpeed*t:yi/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Vn.setFromMatrixColumn(e,0),Vn.multiplyScalar(-t),this._panOffset.add(Vn)}_panUp(t,e){this.screenSpacePanning===!0?Vn.setFromMatrixColumn(e,1):(Vn.setFromMatrixColumn(e,0),Vn.crossVectors(this.object.up,Vn)),Vn.multiplyScalar(t),this._panOffset.add(Vn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Vn.copy(s).sub(this.target);let r=Vn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,l=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(yi*this._rotateDelta.x/e.clientHeight),this._rotateUp(yi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(yi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-yi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(yi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-yi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(yi*this._rotateDelta.x/e.clientHeight),this._rotateUp(yi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,l=(t.pageY+e.y)*.5;this._updateZoomParameters(o,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new he,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function z1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function G1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function V1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Bm),this.state=on.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function W1(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case mr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=on.DOLLY;break;case mr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=on.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=on.ROTATE}break;case mr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=on.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=on.PAN}break;default:this.state=on.NONE}this.state!==on.NONE&&this.dispatchEvent(Pd)}function X1(i){switch(this.state){case on.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case on.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case on.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function q1(i){this.enabled===!1||this.enableZoom===!1||this.state!==on.NONE||(i.preventDefault(),this.dispatchEvent(Pd),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Bm))}function Y1(i){this.enabled!==!1&&this._handleKeyDown(i)}function Z1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case gr.ROTATE:if(this.enableRotate===!1){this.state=on.NONE;break}this._handleTouchStartRotate(i),this.state=on.TOUCH_ROTATE;break;case gr.PAN:if(this.enablePan===!1){this.state=on.NONE;break}this._handleTouchStartPan(i),this.state=on.TOUCH_PAN;break;default:this.state=on.NONE}break;case 2:switch(this.touches.TWO){case gr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=on.TOUCH_DOLLY_PAN;break;case gr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=on.TOUCH_DOLLY_ROTATE;break;default:this.state=on.NONE}break;default:this.state=on.NONE}this.state!==on.NONE&&this.dispatchEvent(Pd)}function K1(i){switch(this._trackPointer(i),this.state){case on.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case on.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case on.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case on.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=on.NONE}}function J1(i){this.enabled!==!1&&i.preventDefault()}function $1(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function j1(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Q1=`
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
.grleg .grlf>summary{cursor:pointer;font-size:12.5px;color:#666;text-decoration:underline;margin:2px 0}`;function le(i,t){let e=i*374761393+t*668265263;return e=(e^e>>>13)*1274126177,((e^e>>>16)>>>0)/4294967295}function pi(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),l=r*r*(3-2*r),h=le(e,n),u=le(e+1,n),f=le(e,n+1),g=le(e+1,n+1);return h+(u-h)*o+(f-h)*l+(h-u-f+g)*o*l}function hn(i,t,e=5){let n=0,s=.5,r=1;for(let o=0;o<e;o++)n+=s*pi(i*r,t*r),r*=2.03,s*=.5;return n}function Id(i,t,e=4){let n=0,s=.5,r=1;for(let o=0;o<e;o++){let l=1-Math.abs(pi(i*r,t*r)*2-1);n+=s*l*l,r*=2.1,s*=.5}return n}var Qt=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},Fn=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e];function tM(i,t){let[e,n,s]=i.map(y=>y/255),r=Math.max(e,n,s),o=Math.min(e,n,s),l=(r+o)/2,h=0,u=0,f=r-o;f>1e-6&&(h=l>.5?f/(2-r-o):f/(r+o),u=r===e?(n-s)/f+(n<s?6:0):r===n?(s-e)/f+2:(e-n)/f+4,u/=6),h=Math.min(1,h*1.5+.08),l=t?Math.min(.36,Math.max(.24,l)):Math.min(.62,Math.max(.42,l));let g=l<.5?l*(1+h):l+h-l*h,m=2*l-g,d=y=>(y=(y+1)%1,y<1/6?m+(g-m)*6*y:y<.5?g:y<2/3?m+(g-m)*(2/3-y)*6:m);return[d(u+1/3)*255,d(u)*255,d(u-1/3)*255]}var el=new Map;function eM(i){let t=0;for(let e=0;e<i.hn.length;e+=97)t+=i.hn[e]*(e+1);return(i.dataView&&i.place?"dv|":i.plain&&i.place?"pl|":"")+(i.place&&window.gsmNoRef?"nr|":"")+i.VX+","+i.VY+","+i.notes.length+","+t.toFixed(4)+","+i.notes.map(e=>e.k+":"+e.e+":"+Math.round(e.x)+":"+Math.round(e.y)).join(";")}async function Hm(i,t){let e=window.__T,n=window.__OPT||{};if(!document.getElementById("gsm-relcss")){let a=document.createElement("style");a.id="gsm-relcss",a.textContent=Q1,document.head.appendChild(a)}let s=t.VX,r=t.VY,o=t.CX,l=t.CY,h=(s-1)*o,u=(r-1)*l,f=58,g=.45,m=t.place||null,d=m&&!t.dataView?m:null,y=!!(m&&!d),S=document.createElement("div");S.className="grel pnet",i.appendChild(S);let _=document.createElement("div");_.className="lbs",S.appendChild(_);let x=document.createElement("div");x.className="attr",x.style.display="none",x.textContent="Imagery \xA9 Esri, Maxar, Earthstar Geographics, and the GIS User Community \xB7 Powered by Esri",S.appendChild(x);let T=document.createElement("div");T.className="busy",T.textContent="Building the landscape\u2026",S.appendChild(T);let O=document.createElement("div");O.className="grbrand",O.innerHTML="<b>THE BEAR CANYON METHOD</b> \xB7 BY OPERATIONAL COHERENCE",i.appendChild(O);let A=document.createElement("div");A.className="grleg",i.appendChild(A);function z(a,c,p){let M=Math.max(0,Math.min(s-1.001,c/o)),b=Math.max(0,Math.min(r-1.001,p/l)),E=M|0,P=b|0,L=M-E,N=b-P,I=(D,B)=>a[B*s+D];return I(E,P)*(1-L)*(1-N)+I(E+1,P)*L*(1-N)+I(E,P+1)*(1-L)*N+I(E+1,P+1)*L*N}let k=12,v=28,C=24,K=65,X=(t.notes||[]).filter(a=>a.e!=null),et=(a,c)=>{let p=1e9;for(let M of X){let b=(M.x-a)**2+(M.y-c)**2;b<p&&(p=b)}return Math.sqrt(p)},$=220,rt=Math.max(2,Math.round($*u/h)),J=new Float32Array($*rt);if(!d&&X.length)for(let a=0;a<rt;a++)for(let c=0;c<$;c++)J[a*$+c]=et(c/($-1)*h,a/(rt-1)*u);let dt=(a,c)=>{let p=Math.max(0,Math.min($-1.001,a/h*($-1))),M=Math.max(0,Math.min(rt-1.001,c/u*(rt-1))),b=p|0,E=M|0,P=p-b,L=M-E,N=(I,D)=>J[D*$+I];return N(b,E)*(1-P)*(1-L)+N(b+1,E)*P*(1-L)+N(b,E+1)*(1-P)*L+N(b+1,E+1)*P*L},_t=(a,c)=>d||!X.length?1:1-Qt(k,v,dt(a,c)),ft=(a,c)=>d||!X.length?1:1-Qt(C,K,dt(a,c)),Pt=0;if(!d)if(t.__hneu!=null)Pt=t.__hneu;else{let a=Array.from(t.hn).sort((c,p)=>c-p);Pt=a[a.length>>1]}let pt=(a,c)=>{let p=z(t.hn,a,c)*f;if(d)return p;let M=ft(a,c);return M>.999?p:p*M+(Pt*f+(hn(a*.02+40,c*.02-9,3)-.5)*9)*(1-M)},wt=d?156543.03392*Math.cos(Math.atan(Math.sinh(Math.PI*(1-2*(d.Y0+u/2/d.k)/256))))/d.k:1,Ct=d&&d.elev&&d.elev.hi>d.elev.lo?(d.elev.hi-d.elev.lo)/wt:0,ie=Ct?Math.max(1,Math.min(2.5,140/Ct)):2.5,we=ie>1.05?"with heights exaggerated "+Math.round(ie*10)/10+"\xD7 so its slopes and benches show":"true to scale";function vt(a,c){let p=Math.floor(a),M=Math.floor(c),b=9,E=9,P=0;for(let L=-1;L<=1;L++)for(let N=-1;N<=1;N++){let I=p+L,D=M+N,B=I+le(I,D)-a,H=D+le(D+71,I+13)-c,G=B*B+H*H;G<b?(E=b,b=G,P=le(I+5,D+3)):G<E&&(E=G)}return[Math.sqrt(b),Math.sqrt(E),P]}let Wt=6,ne=(a,c,p)=>{let M=p/Wt+a*.025-c*.012+(hn(a*.05+11,c*.05,3)-.5)*1.8,b=(hn(a*.13+3,c*.13+8,4)-.5)*1.3,E=vt(a*.13+b*.5,c*.16)[2]-.5,P=vt(a*.34+9,c*.34+b)[2]-.5;return M+.3*Math.sin(M*2.1+1.3)+b+E*.6+P*.12},fe=(a,c,p)=>{let M=p/Wt+a*.025-c*.012+(hn(a*.05+11,c*.05,3)-.5)*1.8;return M+.3*Math.sin(M*2.1+1.3)+.12*Math.sin(M*4.7)};function qt(a,c){if(d)return d.elev?d.elev(a,c)/wt*ie:0;let p=.6,M=(pt(a+p,c)-pt(a-p,c))/(2*p),b=(pt(a,c+p)-pt(a,c-p))/(2*p),E=Math.hypot(M,b),P=Qt(.25,1.1,E),L=E>1e-4?-b/E:1,N=E>1e-4?M/E:0,I=a*L+c*N,D=(a*M+c*b)/(E||1),B=(Id(I*.18+pi(a*.04,c*.04)*2,D*.025,3)-.4)*1.6*P,H=pt(a,c),G=fe(a,c,H),V=Math.floor(G),Z=G-V,F=.2+.8*Qt(.55,.7,le(V+77,31)*.6+pi(a*.035+V*1.7,c*.035-V*.9)*.7),it=Qt(.5,1.25,E)*Qt(.2,.45,hn(I*.07+V*3.7,D*.05+5,3)),tt=(Qt(.68,.9,Z)-Z+.29)*Wt*.95*it*F;return H+B*(1-.5*it)+tt+(hn(a*.08+3,c*.08+7,4)-.5)*1.1*(1-.8*it)+(hn(a*.35,c*.35,3)-.5)*.3*(1-.6*it)}let St=t.emo.length,Gt=t.emo.map(a=>/accept/i.test(a[0])?0:/indiff/i.test(a[0])?1:/distrust/i.test(a[0])?2:/aggress/i.test(a[0])?3:4),$t=Gt.indexOf(4),Se=t.notes.filter(a=>a.e!=null),Ae=t.emo.map((a,c)=>tM(a[1],c===$t)),se=Gt.indexOf(1),We=[];if(se>=0&&!d){let a=Se.filter(b=>b.e===se),c=a.map((b,E)=>E),p=b=>c[b]===b?b:c[b]=p(c[b]),M=[];for(let b=0;b<a.length;b++)for(let E=b+1;E<a.length;E++)M.push([Math.hypot(a[b].x-a[E].x,a[b].y-a[E].y),b,E]);M.sort((b,E)=>b[0]-E[0]).forEach(([b,E,P])=>{b>95||p(E)===p(P)||(c[p(E)]=p(P),We.push([a[E].x,a[E].y,a[P].x,a[P].y]))})}let rn=(a,c)=>{let p=0;return We.forEach(([M,b,E,P])=>{let L=E-M,N=P-b,I=Math.max(0,Math.min(1,((a-M)*L+(c-b)*N)/(L*L+N*N||1))),D=(M+I*L-a)**2+(b+I*N-c)**2;p+=2.4*Math.exp(-D/(2*8*8))}),p};await e("land",0);let Ft={w:150};Ft.h=Math.round(Ft.w*u/h),Ft.a=new Float32Array(Ft.w*Ft.h*(St+3));for(let a=0;a<Ft.h;a++,await e("land",.1*a/Ft.h))for(let c=0;c<Ft.w;c++){let p=c/(Ft.w-1)*h,M=a/(Ft.h-1)*u,b=new Float32Array(St),E=(a*Ft.w+c)*(St+3);Se.forEach(Z=>{b[Z.e]+=Math.exp(-((Z.x-p)**2+(Z.y-M)**2)/(2*26*26))}),We.length&&(b[se]+=rn(p,M));let P=0,L=0;for(let Z=0;Z<St;Z++){let F=(b[Z]*(Z===$t?1.6:1))**2.2;Ft.a[E+Z]=F,L+=F,P+=b[Z]}for(let Z=0;Z<St;Z++)Ft.a[E+Z]/=L||1;Ft.a[E+St]=Qt(.04,.5,P),Ft.a[E+St+2]=We.length?Qt(.9,2,rn(p,M)):0;let N=[...b.keys()].sort((Z,F)=>b[F]-b[Z]),I=N[0],D=N[1],B=b[I],H=b[D];Ft.a[E+St+1]=Math.abs(Gt[I]-Gt[D])<2||Gt[I]===1||Gt[D]===1||H<.03?0:Qt(.22,.42,H/(B+H));let G=-1,V=0;if(Se.forEach(Z=>{let F=Math.exp(-((Z.x-p)**2+(Z.y-M)**2)/128);F>V&&(V=F,G=Z.e)}),G>=0){let Z=Qt(.25,.7,V)*(1-Ft.a[E+G]);if(Z>.001){for(let F=0;F<St;F++)Ft.a[E+F]=Ft.a[E+F]*(1-Z)+(F===G?Z:0);Ft.a[E+St+1]*=1-Z,G!==se&&(Ft.a[E+St+2]*=1-Z),Ft.a[E+St]=Math.max(Ft.a[E+St],Z)}}{let Z=_t(p,M);Ft.a[E+St]*=Z,Ft.a[E+St+1]*=Z}}function Ze(a,c){let p=Math.min(Ft.w-1.001,a/h*(Ft.w-1)),M=Math.min(Ft.h-1.001,c/u*(Ft.h-1)),b=p|0,E=M|0,P=p-b,L=M-E,N=(B,H,G)=>Ft.a[(H*Ft.w+B)*(St+3)+G],I=B=>N(b,E,B)*(1-P)*(1-L)+N(b+1,E,B)*P*(1-L)+N(b,E+1,B)*(1-P)*L+N(b+1,E+1,B)*P*L,D=[0,0,0];for(let B=0;B<St;B++){let H=I(B);D=[D[0]+Ae[B][0]*H,D[1]+Ae[B][1]*H,D[2]+Ae[B][2]*H]}return[D,I(St),I(St+1),I(St+2)]}let ni=(a,c)=>{if(d)return 0;let[,p,M,b]=Ze(a,c);return(1-Qt(.04,.3,p))*(1-Qt(.02,.15,Math.max(M,b)))},vn=(a,c)=>{if(d)return 0;let[,p,M,b]=Ze(a,c);return(1-Qt(.3,.8,p))*(1-Qt(.02,.15,M))*(1-Qt(.05,.4,b))},Cn=(a,c)=>{let p=Math.min(Ft.w-1,Math.round(a/h*(Ft.w-1))),M=Math.min(Ft.h-1,Math.round(c/u*(Ft.h-1))),b=[];for(let E=0;E<St;E++){let P=(L,N)=>Ft.a[(Math.max(0,Math.min(Ft.h-1,N))*Ft.w+Math.max(0,Math.min(Ft.w-1,L)))*(St+3)+E];b.push((2*P(p,M)+P(p-1,M)+P(p+1,M)+P(p,M-1)+P(p,M+1))/6)}return b},An=(a,c)=>{if(d||se<0)return 0;let[,p,M,b]=Ze(a,c),E=Cn(a,c),P=E[se],L=0;E.forEach((D,B)=>{B!==se&&D>L&&(L=D)});let N=Gt.indexOf(0),I=Qt(.3,.6,p);return Qt(.12,.28,P)*(1-Qt(.15,.6,b))*(1-Qt(.02,.15,M))*(1-Qt(.9,.98,P)*Qt(.7,.95,p))*(1-Qt(.52,.7,L)*I)*(1-(N<0?0:Qt(.2,.4,E[N]))*I)*Qt(7,12,dt(a,c))},Wn=0;function nt(a,c){if(d){if(!d.elev)return 0;let yt=0,Lt=0;for(let It=-2;It<=2;It++)for(let ce=-2;ce<=2;ce++){let xe=Math.exp(-(It*It+ce*ce)/2.4);yt+=xe*d.elev(Math.max(0,Math.min(h,a+It*.36)),Math.max(0,Math.min(u,c+ce*.36))),Lt+=xe}return yt/Lt/wt*ie}let p=.6,M=(pt(a+p,c)-pt(a-p,c))/(2*p),b=(pt(a,c+p)-pt(a,c-p))/(2*p),E=Math.hypot(M,b),P=Qt(.25,1.1,E),L=E>1e-4?-b/E:1,N=E>1e-4?M/E:0,I=a*L+c*N,D=(a*M+c*b)/(E||1),B=(Id(I*.18+pi(a*.04,c*.04)*2,D*.025,3)-.4)*1.6*P,H=pt(a,c),G=ne(a,c,H),V=Math.floor(G),Z=G-V,F=.2+.8*Qt(.55,.7,le(V+77,31)*.6+pi(a*.035+V*1.7,c*.035-V*.9)*.7),it=Qt(.5,1.25,E)*Qt(.2,.45,hn(a*.07+V*3.7,c*.07+5,3)),tt=ni(a,c),ht=(.8+.2*_t(a,c))*(1-.92*tt)*(1-.8*An(a,c)),W=(Qt(.62,.86,Z)-Z+.29)*Wt*1*it*F*ht,at=a+(hn(a*.3,c*.3,3)-.5)*5,st=c+(hn(a*.3+50,c*.3,3)-.5)*5,lt=Qt(.3,1.2,E),gt=vt(at*.24,st*.24),Tt=vt(at*.6+4,st*.6),Et=(-(1-Qt(0,.13,gt[1]-gt[0]))*.3+(gt[2]-.5)*.9-(1-Qt(0,.14,Tt[1]-Tt[0]))*.05+(Tt[2]-.5)*.16)*lt*ht+(()=>{let yt=Qt(.62,1.05,E)*_t(a,c)*(1-tt)*(1-An(a,c))*Qt(.32,.5,hn(a*.045+70,c*.045,2));if(yt<.01)return 0;let Lt=(It,ce,xe)=>{let zt=(a*.82+c*.57)/It+(hn(a*.05+xe,c*.05,3)-.5)*2.2,Nt=Math.floor((a*-.57+c*.82)/(It*2.1)+le(Math.floor(zt)+xe,9)*3),ve=Math.floor(zt+le(Nt,xe)*.5),Ie=zt+le(Nt,xe)*.5-ve;return(Ie<.84?Ie/.84:1-Qt(.84,1,Ie))*ce*(.35+.95*le(ve*7+xe,Nt*5))-ce*.4};return(Lt(9.5,6.6,3)+Lt(3.8,1.5,17))*yt})()+(Id(at*.07,st*.07,3)-.45)*2.2*lt+(hn(a*.9,c*.9,4)-.5)*.32*(.25+lt);return Wn=W+Et,H+B*.12*(1-.5*it)+Wn*.3+(hn(a*.08+3,c*.08+7,4)-.5)*1.1*(1-.8*it)+(hn(a*.35,c*.35,3)-.5)*.3*(1-.6*it)}let Un=d?5:window.__RS||6,Ut=Un*(s-1)+1,pe=Un*(r-1)+1,Yt=eM(t),pn=el.has(Yt),te=el.get(Yt)||{},Pe=!te.hGrid,U=te.hGrid||new Float32Array(Ut*pe),w=1e9,ct=new Float32Array(Ut*pe),Ot=window.__LAND={by:"JavaScript"},At=!d&&n.lander!=="js",kt=performance.now(),Vt=a=>{let c=performance.now();Ot[a]=c-kt,kt=c},Mt=0;if(!te.hGrid&&At&&(Object.assign(Ot,await Lf({W:h,H:u,K:St,VX:s,VY:r,CX:o,CY:l,MX:Ut,MY:pe,NDW:$,NDH:rt,EW:Ft.w,EH:Ft.h,EA:Ft.a,NDG:J,hn:t.hn,HNEU:Pt,IND:se,ACC:Gt.indexOf(0),KN:X.length},U,ct,a=>e("land",.1+.65*a))),Mt=1),!te.hGrid&&!Mt)for(let a=0;a<pe;a++,await e("land",.1+.65*a/pe))for(let c=0;c<Ut;c++){let p=nt(c/(Ut-1)*h,a/(pe-1)*u);U[a*Ut+c]=p,ct[a*Ut+c]=Wn}Vt("heights"),window.__GL&&window.__GL({pre:U});let bt=te.flow||new Float32Array(Ut*pe);if(te.flow=bt,!d&&Pe){let a=U.slice(),c=U,p=h/(Ut-1),M=12345,b=()=>(M=M*1664525+1013904223>>>0,M/4294967296),E=[],P=3,L=0;for(let B=-P;B<=P;B++)for(let H=-P;H<=P;H++){let G=Math.max(0,P-Math.hypot(H,B));G>0&&(E.push([B*Ut+H,G]),L+=G)}E.forEach(B=>B[1]/=L);let N=Math.round(Ut*pe*.26);if(At)await Nf(c,a,bt,Ut,pe,E,M,N,B=>e("land",.75+.2*B));else for(let B=0;B<N;B++,B&1023||await e("land",.75+.2*B/N)){let H=5+b()*(Ut-11),G=5+b()*(pe-11),V=0,Z=0,F=1,it=1,tt=0;for(let ht=0;ht<70;ht++){let W=H|0,at=G|0,st=H-W,lt=G-at,gt=at*Ut+W,Tt=c[gt],Et=c[gt+1],yt=c[gt+Ut],Lt=c[gt+Ut+1],It=(Et-Tt)*(1-lt)+(Lt-yt)*lt,ce=(yt-Tt)*(1-st)+(Lt-Et)*st,xe=Tt*(1-st)*(1-lt)+Et*st*(1-lt)+yt*(1-st)*lt+Lt*st*lt;V=V*.25-It*.75,Z=Z*.25-ce*.75;let zt=Math.hypot(V,Z);if(zt<1e-6||(V/=zt,Z/=zt,H+=V,G+=Z,H<5||G<5||H>Ut-6||G>pe-6))break;let Nt=H|0,ve=G|0,Ie=H-Nt,Ye=G-ve,be=ve*Ut+Nt,Le=c[be]*(1-Ie)*(1-Ye)+c[be+1]*Ie*(1-Ye)+c[be+Ut]*(1-Ie)*Ye+c[be+Ut+1]*Ie*Ye-xe,Ue=Math.max(-Le,.01)*F*it*3.2;if(bt[gt]+=it,tt>Ue||Le>0){let ln=Le>0?Math.min(Le,tt):(tt-Ue)*.25;tt-=ln,c[gt]+=ln*(1-st)*(1-lt),c[gt+1]+=ln*st*(1-lt),c[gt+Ut]+=ln*(1-st)*lt,c[gt+Ut+1]+=ln*st*lt}else{let ln=Math.min((Ue-tt)*.22,-Le);for(let[ii,xi]of E){let Ln=2.6+(c[gt+ii]-a[gt+ii]);c[gt+ii]-=ln*xi*Math.max(0,Math.min(1,Ln))}tt+=ln}F=Math.sqrt(Math.max(.05,F*F-Le*3)),F>3&&(F=3),it*=.975}}Vt("weather");let I=new Float32Array(c.length),D=new Float32Array(c.length);for(let B=0;B<c.length;B++)I[B]=c[B]-a[B];for(let B=0;B<3;B++,await e("land",.96))if(At)Df(I,D,Ut,pe);else{for(let H=0;H<pe;H++)for(let G=0;G<Ut;G++){let V=H*Ut+G,Z=G>1?2:G,F=G<Ut-2?2:Ut-1-G;D[V]=(I[V-Z]+2*I[V-(Z&&1)]+3*I[V]+2*I[V+(F&&1)]+I[V+F])/9}for(let H=0;H<pe;H++)for(let G=0;G<Ut;G++){let V=H*Ut+G,Z=H>1?2:H,F=H<pe-2?2:pe-1-H;I[V]=(D[V-Z*Ut]+2*D[V-(Z&&1)*Ut]+3*D[V]+2*D[V+(F&&1)*Ut]+D[V+F*Ut])/9}}for(let B=0;B<c.length;B++)c[B]=a[B]+I[B]*1.15+ct[B]*.85*(1-Math.min(.6,bt[B]/60))}if(!d&&Pe){let c=new Float32Array(U.length),p=new Float32Array(U.length);for(let M=0;M<2;M++,await e("land",.98)){if(At)Ff(U,c,p,Ut,pe,6);else{for(let b=0;b<pe;b++)for(let E=0;E<Ut;E++){let P=0;for(let L=-6;L<=6;L++)P+=U[b*Ut+Math.max(0,Math.min(Ut-1,E+L))];c[b*Ut+E]=P/(2*6+1)}for(let b=0;b<pe;b++)for(let E=0;E<Ut;E++){let P=0;for(let L=-6;L<=6;L++)P+=c[Math.max(0,Math.min(pe-1,b+L))*Ut+E];p[b*Ut+E]=P/(2*6+1)}}for(let b=0;b<U.length;b++){let E=U[b]-p[b];E>1.5&&(U[b]=p[b]+1.5+(E-1.5)*.3)}}}Vt("smooth"),window.__GL&&window.__GL({hGrid:U,FLOW:bt,raw:ct});let Zt=(a,c)=>bt[Math.min(pe-1,Math.round(c/u*(pe-1)))*Ut+Math.min(Ut-1,Math.round(a/h*(Ut-1)))];for(let a=0;a<U.length;a++)U[a]<w&&(w=U[a]);te.hGrid=U,el.set(Yt,te);let q=w-7;function Q(a,c){let p=Math.max(0,Math.min(Ut-1.001,a/h*(Ut-1))),M=Math.max(0,Math.min(pe-1.001,c/u*(pe-1))),b=p|0,E=M|0,P=p-b,L=M-E,N=(I,D)=>U[D*Ut+I];return N(b,E)*(1-P)*(1-L)+N(b+1,E)*P*(1-L)+N(b,E+1)*(1-P)*L+N(b+1,E+1)*P*L}await e("paint",0);let ot=d?4096:window.__TW||4096,Rt=Math.round(ot*u/h),Dt=t.__into||null,Ht=Dt?Dt.tcv:te.tcv||document.createElement("canvas");!Dt&&!te.tcv&&(Ht.width=ot,Ht.height=Rt);let Kt=d?null:Dt?Dt.ncv:te.ncv||document.createElement("canvas");Kt&&!Dt&&!te.ncv&&(Kt.width=ot,Kt.height=Rt);let Te=d?null:Dt?Dt.mcv:te.mcv||document.createElement("canvas");Te&&!Dt&&!te.mcv&&(Te.width=ot,Te.height=Rt);let Bt=Un,ye=Math.floor((Ut-1)/Bt)+1,De=Math.floor((pe-1)/Bt)+1,jt=te.hao||new Float32Array(ye*De);if(!d&&!te.hao)for(let a=0;a<De;a++,await e("paint",.03*a/De))for(let c=0;c<ye;c++){let p=Math.min(h,c*Bt/(Ut-1)*h),M=Math.min(u,a*Bt/(pe-1)*u),b=Q(p,M),E=0;for(let P=0;P<8;P++){let L=P*Math.PI/4+.3,N=Math.cos(L),I=Math.sin(L),D=0;for(let B of[1.5,3,5,8,12,17,24]){let H=p+N*B,G=M+I*B;if(H<0||G<0||H>h||G>u)break;D=Math.max(D,(Q(H,G)-b)/B)}E+=D/Math.sqrt(1+D*D)}jt[a*ye+c]=E/8}d||(te.hao=jt);let an=(a,c)=>{let p=Math.max(0,Math.min(ye-1.001,a/h*(Ut-1)/Bt)),M=Math.max(0,Math.min(De-1.001,c/u*(pe-1)/Bt)),b=p|0,E=M|0,P=p-b,L=M-E,N=(I,D)=>jt[D*ye+I];return N(b,E)*(1-P)*(1-L)+N(b+1,E)*P*(1-L)+N(b,E+1)*(1-P)*L+N(b+1,E+1)*P*L};async function Mn(a,c,p){c=c||[[0,0,ot,Rt]],p=p||{};let M=Ht.getContext("2d"),b=p.img||(p.img=M.createImageData(ot,Rt)),E=b.data,P=a&&a.data,L=Kt?p.DT||(p.DT=new Float32Array(ot*Rt)):null,N=Kt?p.RW||(p.RW=new Uint8Array(ot*Rt)):null,I=p.SWA||(p.SWA=new Uint8Array(ot*Rt)),D=p.EMA||(p.EMA=new Uint8Array(ot*Rt)),B=[98,108,62],H=[140,134,86],G=[124,96,66],V=[86,68,50],Z=[122,118,112],F=[168,160,148],it=It=>.3*It[0]+.59*It[1]+.11*It[2],tt=[184,170,150],ht=[176,144,126],W=[150,146,140],at=[158,156,108],st=[104,96,88],lt=[150,138,94],gt=[100,112,64],Tt=[66,80,50],Et=[142,98,70],yt=[100,74,56],Lt=[170,156,138];for(let It of c)for(let ce=It[1];ce<It[3];ce++,await e("paint",.03+.9*ce/Rt))for(let xe=It[0];xe<It[2];xe++){let zt=xe/(ot-1)*h,Nt=ce/(Rt-1)*u,ve=h/ot*1.5,Ie=Q(zt,Nt),Ye=(Q(zt+ve,Nt)-Q(zt-ve,Nt))/(2*ve),be=(Q(zt,Nt+ve)-Q(zt,Nt-ve))/(2*ve),Le=Math.hypot(Ye,be),Ue=d?ve:.55,ln=(Q(zt+Ue,Nt)-Q(zt-Ue,Nt))/(2*Ue),ii=(Q(zt,Nt+Ue)-Q(zt,Nt-Ue))/(2*Ue),xi=Math.hypot(ln,ii),Ln=Math.min(1,Zt(zt,Nt)/26),Qn=Q(zt+3*ve,Nt)+Q(zt-3*ve,Nt)+Q(zt,Nt+3*ve)+Q(zt,Nt-3*ve)-4*Ie,Gi=hn(zt*.08,Nt*.08,4),Cr=pi(zt*1.7,Nt*1.7),rs=le(xe,ce),ia=hn(zt*.05+9,Nt*.05,4),no=Qt(.55,1.15,xi+(Gi-.5)*.5)*(1-Ln*.45),gf=An(zt,Nt),io=Math.max(vn(zt,Nt),gf),xf=d?1:_t(zt,Nt)*(1-io),vs=no*xf,jh=(1-.6*io)*Math.min(1,Qt(.25,.55,xi+Ln*.2+(Gi-.5)*.6)*(1-vs)+no*(1-xf)*.85),[Qh,_f,Pr,tu]=Ze(zt,Nt);d&&(Pr=0);let nr,yl,so,yf=0,eu=0;if(d)nr=Fn(B,H,Qt(.35,.75,ia)),yl=Fn(G,V,Qt(-.2,-.9,Ie/f)*.8),so=Fn(Z,F,Cr*.7).map(Tn=>Tn*(.92+.08*pi(zt*.6,Nt*.6)));else{let Tn=Math.max(vs,Pr),Ms=Math.min(1,jh+Qt(-.4,-1,Ie/f)*.5*(1-.75*io)*(1-vs));if(so=yl=nr=[0,0,0],Tn>.003){let ir=Le>1e-4?-be/Le:1,bs=Le>1e-4?Ye/Le:0,Ir=zt*ir+Nt*bs,ao=(zt*Ye+Nt*be)/(Le||1),sa=ne(zt,Nt,pt(zt,Nt)),Lr=sa*3,Vi=Math.floor(sa),Mf=Lr-Math.floor(Lr),bf=le(Vi+300,17),L0=Qt(.45,.6,sa-Vi)*(1-Qt(.9,.97,sa-Vi)),N0=bf<.42?Fn(tt,W,le(Vi+9,4)*.5):bf<.75?Fn(ht,tt,le(Vi+2,8)*.6):Fn(W,ht,le(Vi+5,1)*.4),Sf=Qt(.78,.98,Mf),Ef=1-Qt(0,.07,Mf),[D0,F0]=vt(zt*.4+Lr*.2,Nt*.4+Lr*.6),iu=1-Qt(.015,.09,F0-D0),wf=(1-Qt(0,.06,Math.abs(Math.sin(Ir*.55+(pi(zt*.2,Nt*.2)-.5)*4))))*Qt(.55,.75,le(Vi+40,2)),U0=Qt(.62,.72,hn(zt*.22+40,Nt*.22,3))*(1-iu)*.4,O0=0,Tf=hn(zt*2.2,Nt*2.2,3)-.5;so=Fn(Fn(N0,at,U0),st,Math.max(O0,iu*.2,wf*.15,Sf*.2,L0*.22)).map(B0=>B0*(1+Tf*.1)*(1+Ef*.04)),yf=(-.32*Sf+.08*Ef-.45*iu-.25*wf+.36*Tf)*.08}if(Ms>.003&&vs<.997){let[ir,,bs]=vt(zt*1.6,Nt*1.6),Ir=Qt(.3,.16,ir)*Qt(.62,.75,bs);yl=Fn(Fn(Et,yt,Qt(-.2,-.9,Ie/f)*.8+(pi(zt*.3,Nt*.3)-.5)*.5),Lt.map(ao=>ao*(.8+.25*bs)),0)}if(Ms<.997&&vs<.997){let ir=pi(zt*6.5,Nt*6.5)*.65+pi(zt*13.1,Nt*13.1)*.35,bs=hn(zt*.6+7,Nt*.6-3,2);nr=Fn(Fn(gt,lt,Qt(.3,.7,ia)),Tt,Qt(.55,.85,bs)*.3).map(Vi=>Vi*(.94+.12*ir)),eu+=(.06*(ir-.5)+.08*(bs-.5))*(1-Ms);let Ir=pi(zt*22+pi(zt*3,Nt*3)*2,Nt*5.5)-.5,ao=Qt(.62,.74,hn(zt*.18-13,Nt*.18+5,3))*(1-Qt(.4,.75,ia)),sa=Qt(.5,.72,hn(zt*.035+21,Nt*.035-4,3)),Lr=Qt(.55,.8,le(xe*3+1,ce*7+2));nr=Fn(nr.map(Vi=>Vi*(1+Ir*.14)),Fn(Et,Lt,.35+Lr*.35),ao*.7),nr=Fn(nr,[92,78,58],sa*.35*(.6+.4*pi(zt*2.5,Nt*2.5))),eu+=(Ir*.05+Lr*ao*.08)*(1-Ms)}}let nu=(ce*ot+xe)*4,si=P?[P[nu],P[nu+1],P[nu+2]]:Fn(Fn(nr,yl,jh+Qt(-.4,-1,Ie/f)*.5*(1-.75*io)*(1-vs)),so,vs),P0=P?1:d?.93+.14*rs:.96+.08*rs;si=si.map(Tn=>Tn*P0);let ro=Math.max(-.28,Math.min(.18,-Qn*(d?.5:.11)));if(!d){ro=Math.max(-.3,ro*.5-an(zt,Nt)*.12);let Tn=Q(zt+ve,Nt)+Q(zt-ve,Nt)+Q(zt,Nt+ve)+Q(zt,Nt-ve)-4*Ie;ro+=Math.min(.1,Math.max(0,-Tn-.02)*.6)*Qt(.15,.5,Le)}if(si=si.map(Tn=>Tn*(1+ro)),d){let Tn=(Q(zt+ve,Nt)-Q(zt-ve,Nt))/(2*ve),Ms=(Q(zt,Nt+ve)-Q(zt,Nt-ve))/(2*ve),ir=Math.hypot(Tn,Ms,1),bs=((Tn+Ms)*.7071+1)*.7071/ir/.7071-1;si=si.map(Ir=>Math.min(255,Ir*(1+Math.max(-.2,Math.min(.12,bs*.3)))))}Pr>.01&&(si=Fn(si,so.map(Tn=>Tn*(1+ro)),Pr*.85));let vf=it(si),I0=it(Qh)||1;if(si=Fn(si,d?Qh:Qh.map(Tn=>Math.min(255,Tn*vf/I0*1.05)),(d?t.plain?0:.42:g)*_f*(1-Pr)),tu>.01&&!(d&&t.plain)){let Tn=Math.max(.72,Math.min(1.12,.45+.55*vf/122));si=Fn(si,Ae[se].map(Ms=>Ms*Tn),.8*tu)}let vl=(ce*ot+xe)*4;if(E[vl]=si[0],E[vl+1]=si[1],E[vl+2]=si[2],E[vl+3]=255,L){let Tn=Math.max(vs,Pr);L[ce*ot+xe]=eu*(1-Tn)+yf*Tn,N[ce*ot+xe]=Tn*255,I[ce*ot+xe]=255*Math.min(1,jh+Qt(-.4,-1,Ie/f)*.5*(1-.75*io)*(1-vs)),D[ce*ot+xe]=255*Math.min(1,Math.max(_f*(1-Pr)*(1-.5*gf),tu))}}if(c.forEach(It=>M.putImageData(b,0,0,It[0],It[1],It[2]-It[0],It[3]-It[1])),L){let It=Kt.getContext("2d"),ce=p.ni||(p.ni=It.createImageData(ot,Rt)),xe=ce.data,zt=.5/(h/ot),Nt=c.map(be=>[be[0]?be[0]+1:0,be[1]?be[1]+1:0,be[2]<ot?be[2]-1:ot,be[3]<Rt?be[3]-1:Rt]);for(let be of Nt)for(let Le=be[1];Le<be[3];Le++,await e("paint",.93+.05*Le/Rt))for(let Ue=be[0];Ue<be[2];Ue++){let ln=L[Le*ot+Math.max(0,Ue-1)],ii=L[Le*ot+Math.min(ot-1,Ue+1)],xi=L[Math.max(0,Le-1)*ot+Ue],Ln=L[Math.min(Rt-1,Le+1)*ot+Ue],Qn=-(ii-ln)/2*zt,Gi=(Ln-xi)/2*zt,Cr=Math.hypot(Qn,Gi,1),rs=(Le*ot+Ue)*4;xe[rs]=(Qn/Cr*.5+.5)*255,xe[rs+1]=(Gi/Cr*.5+.5)*255,xe[rs+2]=(1/Cr*.5+.5)*255,xe[rs+3]=255}Nt.forEach(be=>It.putImageData(ce,0,0,be[0],be[1],be[2]-be[0],be[3]-be[1]));let ve=Te.getContext("2d"),Ie=p.mi||(p.mi=ve.createImageData(ot,Rt)),Ye=Ie.data;for(let be of c)for(let Le=be[1];Le<be[3];Le++)for(let Ue=be[0];Ue<be[2];Ue++){let ln=Le*ot+Ue;Ye[4*ln]=N[ln],Ye[4*ln+1]=I[ln],Ye[4*ln+2]=D[ln],Ye[4*ln+3]=255}c.forEach(be=>ve.putImageData(Ie,0,0,be[0],be[1],be[2]-be[0],be[3]-be[1]))}}function ts(a){let c=!a||!a.hGrid||a.hGrid.length!==U.length||!a.EF,p=new Float32Array((Ut+1)*(pe+1)),M=St+3,b=Ft.w,E=Ft.h,P=!c&&a.EF.a&&a.EF.a.length===Ft.a.length;if(!c)for(let G=0;G<pe;G++)for(let V=0;V<Ut;V++){let Z=G*Ut+V,F=Math.abs(U[Z]-a.hGrid[Z])>.12?1:0;if(!F)if(!P)F=1;else{let it=(Math.round(G/(pe-1)*(E-1))*b+Math.round(V/(Ut-1)*(b-1)))*M;for(let tt=0;tt<M;tt++)if(Math.abs(Ft.a[it+tt]-a.EF.a[it+tt])>.02){F=1;break}}p[(G+1)*(Ut+1)+V+1]=F+p[G*(Ut+1)+V+1]+p[(G+1)*(Ut+1)+V]-p[G*(Ut+1)+V]}let L=(G,V,Z,F)=>p[(F+1)*(Ut+1)+Z+1]-p[V*(Ut+1)+Z+1]-p[(F+1)*(Ut+1)+G]+p[V*(Ut+1)+G],N=48,I=26,D=[],B=G=>Math.max(0,Math.min(Ut-1,Math.floor(G/h*(Ut-1)))),H=G=>Math.max(0,Math.min(pe-1,Math.floor(G/u*(pe-1))));for(let G=0;G<Rt;G+=N)for(let V=0;V<ot;V+=N){let Z=V/(ot-1)*h-I,F=Math.min(ot,V+N)/(ot-1)*h+I,it=G/(Rt-1)*u-I,tt=Math.min(Rt,G+N)/(Rt-1)*u+I;if(!c&&L(B(Z),H(it),Math.min(Ut-1,B(F)+1),Math.min(pe-1,H(tt)+1))<=0)continue;let ht=[Math.max(0,V-2),Math.max(0,G-2),Math.min(ot,V+N+2),Math.min(Rt,G+N+2)];ht.k=V+","+G,ht.x=(V+N/2)/(ot-1)*h,ht.y=(G+N/2)/(Rt-1)*u,D.push(ht)}return D}let Ha=null,za={};if(Dt)Ha=ts(t.__prev);else if(!te.tcv){let a=0,c=window.__PAINT={by:"JavaScript"};if(!d&&n.painter!=="js")try{Object.assign(c,await Uf({TW:ot,TH:Rt,W:h,H:u,K:St,VX:s,VY:r,MX:Ut,MY:pe,AOW:ye,AOH:De,NDW:$,NDH:rt,EF:Ft,hGrid:U,FLOW:bt,HAO:jt,NDG:J,hn:t.hn,HNEU:Pt,IND:se,ACC:Gt.indexOf(0),KN:X.length,EMOC:Ae,tcv:Ht,ncv:Kt,mcv:Te,hash:le},p=>e("paint",.03+.97*p)),{by:"graphics chip"}),a=1}catch(p){let M=String(p&&p.message||p);if(M==="stopped"||M==="lost")throw p;c.why=M}a||await Mn(null),n.grab&&await n.grab({tcv:Ht,ncv:Kt,mcv:Te,js:()=>Mn(null)})}if(await e("scene",0),Dt||(te.tcv=Ht,Kt&&(te.ncv=Kt,te.mcv=Te)),t.__ground)return pn||el.delete(Yt),{hGrid:U,tcv:Ht,ncv:Kt,mcv:Te,EF:Ft,tiles:Ha||[],paintTiles:a=>Mn(null,a,za)};function Ld(){if(!d)return;if(te.placed){x.style.display="";return}let a=h/d.k,c=Math.max(1,Math.min(18,Math.round(Math.log2(ot*1.3/a)))),p,M,b,E,P=()=>{let H=2**c;p=Math.floor(d.X0*H/256),M=Math.floor((d.X0+a)*H/256),b=Math.floor(d.Y0*H/256),E=Math.floor((d.Y0+u/d.k)*H/256)};for(P();(M-p+1)*(E-b+1)>64&&c>1;)c--,P();let L=2**c,N=ot/(a*L),I=Rt/(u/d.k*L),D=(H,G)=>new Promise(V=>{let Z=document.createElement("canvas");Z.width=ot,Z.height=Rt;let F=Z.getContext("2d");G&&(F.fillStyle="#c9c4b8",F.fillRect(0,0,ot,Rt));let it=(M-p+1)*(E-b+1),tt=0,ht=()=>{--it===0&&V(tt?Z:null)};setTimeout(()=>{it=1,ht()},2e4);for(let W=p;W<=M;W++)for(let at=b;at<=E;at++){let st=new Image;st.crossOrigin="anonymous",st.onload=()=>{try{F.drawImage(st,(W*256-d.X0*L)*N,(at*256-d.Y0*L)*I,256*N+1,256*I+1),tt++}catch{}ht()},st.onerror=ht,st.src=H.replace("{z}",c).replace("{y}",at).replace("{x}",W)}}),B="https://server.arcgisonline.com/ArcGIS/rest/services/";Promise.all([D(B+"World_Imagery/MapServer/tile/{z}/{y}/{x}",1),D(B+"Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}"),D(B+"Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}")]).then(([H,G,V])=>{if(!Ar)return;let Z=null;try{Z=H&&H.getContext("2d").getImageData(0,0,ot,Rt)}catch{Z=null}Z&&Mn(Z);let F=Ht.getContext("2d");(t.plain||window.gsmNoRef?[]:[G,V]).forEach(it=>{if(it)try{F.drawImage(it,0,0)}catch{}}),(t.plain?[]:d.areas||[]).forEach(it=>{if(!it.pts||it.pts.length<3)return;F.beginPath(),it.pts.forEach((ht,W)=>F[W?"lineTo":"moveTo"](ht[0]/h*ot,ht[1]/u*Rt)),F.closePath();let tt=it.e==null?[255,255,255]:Ae[it.e];F.fillStyle=`rgba(${tt.map(ht=>ht|0).join(",")},0.5)`,F.fill(),F.lineJoin="round",F.lineWidth=10,F.strokeStyle="rgba(255,255,255,0.9)",F.stroke(),F.lineWidth=5,F.strokeStyle=`rgb(${tt.map(ht=>ht*.7|0).join(",")})`,F.stroke()}),Z&&(te.placed=1,x.style.display=""),ps.needsUpdate=!0,Qe=!0})}let Ee=new Sh({antialias:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"});window.__R=Ee;let il=()=>{let a=Ee.getContext();a.readPixels(0,0,1,1,a.RGBA,a.UNSIGNED_BYTE,new Uint8Array(4))};Ee.setPixelRatio(1),Ee.domElement.addEventListener("webglcontextlost",()=>{Ar&&(window.gsmFine.lost=1)}),Ee.shadowMap.enabled=!0,Ee.shadowMap.type=d?zr:Nc,Ee.outputColorSpace=en,Ee.toneMapping=Vo,Ee.toneMappingExposure=1.3,S.insertBefore(Ee.domElement,_),T.remove();let ue=new Ra;ue.background=new Ne("#ffffff");let oe=new ui(30,1.6,1,5e3),Be=new Ah(oe,Ee.domElement);Be.enableDamping=!0,Be.maxPolarAngle=Math.PI*.47,Be.minDistance=120,Be.maxDistance=1400,ue.add(d?new kr(16777215,10130308,1):new kr(14871541,9403494,.85));let Xn=new Hr(d?16774890:16773340,3.3);d?Xn.position.set(-260,260,-160):Xn.position.set(-290,215,-175),Xn.castShadow=!0,Xn.shadow.mapSize.set(n.shadow||4096,n.shadow||4096),Xn.shadow.bias=-6e-4,Xn.shadow.normalBias=.6,Object.assign(Xn.shadow.camera,{left:-260,right:260,top:200,bottom:-200,near:10,far:900}),ue.add(Xn);let _r=new Hr(16777215,.9);if(_r.position.set(120,90,400),ue.add(_r),!d){let a=new Ra,c=new Os(10,32,16),p=new Fi({side:Zn,vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec3 d; void main(){ float y = normalize(d).y; vec3 c = y > 0.0 ? mix(vec3(0.95, 0.93, 0.88), vec3(0.55, 0.68, 0.88), pow(y, 0.6)) : mix(vec3(0.62, 0.52, 0.42), vec3(0.32, 0.27, 0.22), -y); gl_FragColor = vec4(c * 1.4, 1.0); }"});a.add(new Me(c,p));let M=new Ba(Ee);ue.environment=M.fromScene(a,.02).texture,ue.environmentIntensity=.3,M.dispose()}let Ui={n:{value:1e5},f:{value:2e5}},Yr=!1,es=()=>{if(!d&&Yr)Ui.n.value=1e5,Ui.f.value=2e5;else if(!d){let a=oe.position.distanceTo(Be.target);Ui.n.value=a*.9,Ui.f.value=a*1.5}Ee.render(ue,oe)},ze=a=>a-h/2,ke=a=>a-u/2,ci=new Us(h,u,Ut-1,pe-1);ci.rotateX(-Math.PI/2);let Ga=ci.attributes.position;for(let a=0;a<Ut*pe;a++)Ga.setY(a,U[a]);ci.computeVertexNormals();let ps=new Ai(Ht);ps.colorSpace=en,ps.anisotropy=8;let Jn=new sn({map:ps,roughness:.95});if(Kt){let a=new Ai(Kt);a.anisotropy=8,Jn.normalMap=a,Jn.normalScale.set(1,1)}await e("bounce",0);let zs=null;if(Te){let a=ye,c=De,p=document.createElement("canvas");p.width=a,p.height=c;let M=p.getContext("2d");M.imageSmoothingQuality="high",M.drawImage(Ht,0,0,a,c);let b=M.getImageData(0,0,a,c).data,E=new Float32Array(a*c),P=new Float32Array(a*c*3),L=h/(a-1),N=u/(c-1);for(let tt=0;tt<c;tt++)for(let ht=0;ht<a;ht++)E[tt*a+ht]=Q(ht*L,tt*N);let I=Math.hypot(290,175),D=-290/I,B=-175/I,H=215/I,G=Math.hypot(290,215,175),V=(tt,ht)=>{let W=Math.round(tt/L),at=Math.round(ht/N);return W<0||at<0||W>=a||at>=c?-1:at*a+W};for(let tt=0;tt<c;tt++)for(let ht=0;ht<a;ht++){let W=tt*a+ht,at=ht*L,st=tt*N,lt=1;for(let It=2;It<110;It+=1.5){let ce=V(at+D*It,st+B*It);if(ce<0)break;if(E[ce]>E[W]+H*It+.6){lt=0;break}}let gt=(E[tt*a+Math.min(a-1,ht+1)]-E[tt*a+Math.max(0,ht-1)])/(2*L),Tt=(E[Math.min(c-1,tt+1)*a+ht]-E[Math.max(0,tt-1)*a+ht])/(2*N),Et=Math.hypot(gt,1,Tt),yt=Math.max(0,(gt*290+215+Tt*175)/G/Et),Lt=[4.1*yt*lt+1.2,3.85*yt*lt+1.25,3.4*yt*lt+1.35];for(let It=0;It<3;It++)P[W*3+It]=Lt[It]*Math.pow(b[W*4+It]/255,2.2)/Math.PI}let Z=new Float32Array(a*c*4),F=20;for(let tt=0;tt<c;tt++,await e("bounce",tt/c))for(let ht=0;ht<a;ht++){let W=tt*a+ht,at=((c-1-tt)*a+ht)*4;Z[at+3]=1;for(let st=0;st<F;st++){let lt=(st+le(ht,tt))/F*6.28318,gt=Math.cos(lt),Tt=Math.sin(lt),Et=0;for(let yt=1.6;yt<90;yt*=1.16){let Lt=V(ht*L+gt*yt,tt*N+Tt*yt);if(Lt<0)break;let It=(E[Lt]-E[W])/yt;if(It<=0)continue;let ce=It*It/(1+It*It);if(ce>Et){let xe=.5*(ce-Et)*6.28318/F;for(let zt=0;zt<3;zt++)Z[at+zt]+=P[Lt*3+zt]*xe;Et=ce}}}}let it=new Float32Array(Z.length);for(let tt=0;tt<c;tt++)for(let ht=0;ht<a;ht++)for(let W=0;W<4;W++){let at=0,st=0;for(let lt=-1;lt<=1;lt++)for(let gt=-1;gt<=1;gt++){let Tt=ht+gt,Et=tt+lt;Tt<0||Et<0||Tt>=a||Et>=c||(at+=Z[(Et*a+Tt)*4+W],st++)}it[(tt*a+ht)*4+W]=at/st}zs=new Or(it,a,c,Ii,fi),zs.minFilter=zs.magFilter=ti,zs.needsUpdate=!0}let R={};if(["cliff","slab","soil","grass","talus"].forEach(a=>{let c=new ei(window.__TEX[a]);c.wrapS=c.wrapT=Ma,c.colorSpace=en,c.anisotropy=8,c.needsUpdate=!0,R[a]=c}),Te){let a=new Ai(Te);Jn.userData.mt=a,Jn.onBeforeCompile=c=>{c.uniforms.rockMask={value:a},c.uniforms.bncM={value:zs},["cliff","slab","soil","grass","talus"].forEach(p=>{c.uniforms["p_"+p]={value:R[p]}}),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vWP = (modelMatrix * vec4(transformed, 1.0)).xyz;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; uniform sampler2D rockMask;
float h3(vec3 p){ p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
float rockH(vec3 p, float fw, out float tone){
  float s = p.y * 1.7 + p.x * 0.06 + (n3(p * 0.25) - 0.5) * 3.4 + (n3(p * 0.09) - 0.5) * 5.0, lay = floor(s), b = s - lay;
  tone = h3(vec3(lay, 3.0, 7.0));
  float h = smoothstep(0.62, 0.9, b) * 0.26 * smoothstep(0.35, 0.65, n3(vec3(p.x * 0.16, lay * 1.7, p.z * 0.16))) * smoothstep(0.5, 0.18, fw * 1.7);
  float a = 0.55, f = 1.1;
  for (int k = 0; k < 5; k++) { h += a * (n3(p * f + float(k) * 7.1) - 0.5) * smoothstep(0.45, 0.15, fw * f); f *= 2.15; a *= 0.5; }
  return h; }
vec3 bumpN(vec3 sp, vec3 n, float h){ vec3 dx = dFdx(sp), dy = dFdy(sp), r1 = cross(dy, n), r2 = cross(n, dx); float det = dot(dx, r1);
  vec3 g = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2); return normalize(abs(det) * n - g); }
float rkM; float rkH; float rkT; uniform sampler2D p_cliff, p_slab, p_soil, p_grass, p_talus, bncM; vec3 gwn;
vec3 two(sampler2D t, vec2 uv, float w){ return mix(texture2D(t, uv).rgb, texture2D(t, vec2(-uv.x, uv.y) * 0.83 + vec2(0.37, 0.61)).rgb, w); }
vec3 tri(sampler2D t, vec3 p, float s, float w){ vec3 a = pow(abs(gwn), vec3(5.0)); a /= a.x + a.y + a.z; p *= s; return two(t, p.zy, w) * a.x + two(t, p.xz, w) * a.y + two(t, p.xy, w) * a.z; }
float twoL(sampler2D t, vec2 uv, float w, float l){ return dot(mix(textureLod(t, uv, l).rgb, textureLod(t, vec2(-uv.x, uv.y) * 0.83 + vec2(0.37, 0.61), l).rgb, w), vec3(0.333)); }
float triL(sampler2D t, vec3 p, float s, float w, float l){ vec3 a = pow(abs(gwn), vec3(5.0)); a /= a.x + a.y + a.z; p *= s; return twoL(t, p.zy, w, l) * a.x + twoL(t, p.xz, w, l) * a.y + twoL(t, p.xy, w, l) * a.z; }
float phH(vec3 p, float w, float l){ return triL(p_cliff, p, 0.0235, w, l) * 3.4 + triL(p_slab, p, 0.1, w, l + 2.0) * 0.5; }`).replace("#include <map_fragment>",`#include <map_fragment>
rkM = texture2D(rockMask, vMapUv).r; { float fw = length(fwidth(vWP)); rkH = rockH(vWP, fw, rkT); }
vec4 mk = texture2D(rockMask, vMapUv); gwn = normalize((vec4(normalize(vNormal), 0.0) * viewMatrix).xyz); float wb = smoothstep(0.38, 0.62, n3(vWP * 0.07)), wc = smoothstep(0.4, 0.6, n3(vWP * 0.11 + 9.0));
vec3 pc = tri(p_cliff, vWP, 0.0235, wb), ps = tri(p_slab, vWP, 0.1, wc) / vec3(0.4591,0.3412,0.1771), pso = two(p_soil, vWP.xz * 0.062, wc), pg = two(p_grass, vWP.xz * 0.055, wb);
float tl = smoothstep(0.93, 0.8, gwn.y) * smoothstep(0.45, 0.6, n3(vWP * vec3(0.09, 0.02, 0.09) + 4.0)) * smoothstep(0.03, 0.35, mk.r), wd = (1.0 - smoothstep(0.35, 0.9, mk.b)) * (1.0 - smoothstep(0.05, 0.4, mk.r)), gm = mix(1.0, 0.36, wd) * mk.g * mix(1.0, smoothstep(0.42, 0.62, n3(vWP * 0.055 + 2.0) * 0.7 + n3(vWP * 0.3) * 0.3), 0.92); pso = mix(pso / vec3(0.4191,0.3080,0.2822), tri(p_talus, vWP, 0.06, wc) / vec3(0.4064,0.2994,0.2742) * 1.15, tl) * vec3(0.4191,0.3080,0.2822); vec3 rR = pc / vec3(0.1512,0.1700,0.1737) * mix(vec3(1.0), ps, 0.7), rS = max(pso / vec3(0.4191,0.3080,0.2822), vec3(0.55)), rG = max(pg / vec3(0.6241,0.4630,0.2883), vec3(0.5)); vec3 dt = mix(mix(rG, rS, mk.g), rR, mk.r), pa = mix(mix(rG * mix(vec3(0.56, 0.435, 0.22), vec3(0.34, 0.315, 0.145), smoothstep(0.45 - 0.17 * wd, 0.65 - 0.05 * wd, n3(vWP * 0.04 + 7.0))), rS * mix(vec3(0.36, 0.225, 0.14), vec3(0.4, 0.3, 0.24), tl), gm), rR * vec3(0.4, 0.315, 0.245), mk.r);
float dl = dot(dt, vec3(0.3, 0.59, 0.11)); vec3 b0 = diffuseColor.rgb * mix(dt, vec3(dl), 0.75 * mk.b); diffuseColor.rgb = mix(b0, pa * mix(1.0, clamp(dot(diffuseColor.rgb, vec3(0.333)) / 0.16, 0.6, 1.3), 0.4), (1.0 - smoothstep(0.0, 1.0, mk.b)) * 0.78);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{ float fw = length(fwidth(vWP)), ep = max(0.06, fw * 0.7), t0; vec3 gr = vec3(rockH(vWP + vec3(ep,0,0), fw, t0), rockH(vWP + vec3(0,ep,0), fw, t0), rockH(vWP + vec3(0,0,ep), fw, t0)) - rkH; gr = mat3(viewMatrix) * (gr / ep); gr -= normal * dot(gr, normal); normal = normalize(normal - gr * rkM * 0.16);
if (rkM > 0.02) { float e2 = max(0.09, fw), l = max(0.0, log2(fw * 24.0) + 0.5), w2 = smoothstep(0.38, 0.62, n3(vWP * 0.07)), h0 = phH(vWP, w2, l); vec3 g2 = vec3(phH(vWP + vec3(e2,0,0), w2, l), phH(vWP + vec3(0,e2,0), w2, l), phH(vWP + vec3(0,0,e2), w2, l)) - h0; g2 = mat3(viewMatrix) * (g2 / e2); g2 -= normal * dot(g2, normal); normal = normalize(normal - g2 * rkM * 0.55); } }`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.indirectDiffuse += texture2D(bncM, vMapUv).rgb * diffuseColor.rgb * 0.31831;`).replace("#include <fog_fragment>",`#include <fog_fragment>
{ float hz = clamp((length(vViewPosition) - hazeN) / max(1.0, hazeF - hazeN), 0.0, 1.0); gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.86, 0.89, 0.93), hz * 0.2); }`).replace("uniform sampler2D rockMask;","uniform sampler2D rockMask; uniform float hazeN; uniform float hazeF;"),c.uniforms.hazeN=Ui.n,c.uniforms.hazeF=Ui.f}}let j=new Me(ci,Jn);j.castShadow=j.receiveShadow=!0,j.userData.fix=1,ue.add(j);let xt=null,ut=null;if(y){let a=window.gsmNoRef?null:m.ref,c=document.createElement("canvas");c.width=a?a.width:1600,c.height=a?a.height:Math.round(1600*u/h);let p=c.getContext("2d");if(a)try{p.drawImage(a,0,0)}catch{}try{let E=p.getImageData(0,0,c.width,c.height).data,P=new Uint8Array(c.width*c.height),L=0;for(let N=0;N<P.length;N++)P[N]=E[4*N+3],P[N]>60&&(L=1);L&&(xt={A:P,w:c.width,h:c.height})}catch{}(m.areas||[]).forEach(E=>{if(!E.pts||E.pts.length<3)return;let P=c.width/h,L=c.height/u;p.beginPath(),E.pts.forEach((I,D)=>p[D?"lineTo":"moveTo"](I[0]*P,I[1]*L)),p.closePath();let N=E.e==null?[255,255,255]:Ae[E.e];p.lineJoin="round",p.lineWidth=6,p.strokeStyle="rgba(255,255,255,0.9)",p.stroke(),p.lineWidth=3,p.strokeStyle=`rgb(${N.map(I=>I*.7|0).join(",")})`,p.setLineDash([10,6]),p.stroke(),p.setLineDash([])});let M=new Ai(c);M.colorSpace=en,M.anisotropy=8;let b=new Me(ci,new sn({map:M,transparent:!0,roughness:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));b.renderOrder=1,b.receiveShadow=!0,ue.add(b),ut=b,x.textContent="Roads and place names \xA9 Esri, HERE, Garmin, \xA9 OpenStreetMap contributors, and the GIS User Community \xB7 Powered by Esri",a&&(x.style.display="")}let mt=[],Xt=(a,c)=>{if(!xt)return 0;let p=Math.max(0,Math.min(xt.w-1,Math.round(a/h*(xt.w-1)))),M=Math.max(0,Math.min(xt.h-1,Math.round(c/u*(xt.h-1))));return xt.A[M*xt.w+p]/255};if(!d){await e("plants",0);let a=[],c=[],p=2,M=[];(t.routes||[]).forEach(P=>P.pts.forEach((L,N)=>{N%3===0&&M.push(L)}));for(let P=3;P<u-3;P+=p,await e("plants",.4*P/u))for(let L=3;L<h-3;L+=p){let N=L+(le(L*7|0,P*13|0)-.5)*p,I=P+(le(P*11|0,L*5|0)-.5)*p,[,D,B,H]=Ze(N,I);if(B>.03||H>.03||xt&&Math.max(Xt(N,I),Xt(N+1.5,I),Xt(N-1.5,I),Xt(N,I+1.5),Xt(N,I-1.5))>.2)continue;let G=1e9;for(let gt of t.notes||[]){let Tt=Math.hypot(gt.x-N,gt.y-I);Tt<G&&(G=Tt)}let V=0;if(D>.34||Math.hypot(N-t.GOAL.x,I-t.GOAL.y)<24||Math.hypot(N-t.START.x,I-t.START.y)<12||M.some(gt=>Math.hypot(gt[0]-N,gt[1]-I)<7))continue;let Z=.8,F=Math.hypot(qt(N+Z,I)-qt(N-Z,I),qt(N,I+Z)-qt(N,I-Z))/(2*Z),it=2.4,tt=Math.hypot(pt(N+it,I)-pt(N-it,I),pt(N,I+it)-pt(N,I-it))/(2*it),ht=F>.55;if(ht&&tt>1.35)continue;let W=ht?1-Qt(.55,1,tt):1,at=hn(N*.035+21,I*.035-4,3),st=le(N*31|0,I*17|0),lt=Math.max(1-Qt(.04,.34,D),V);st<Math.min(.95,Qt(.28,.58,at)*1.05+.16+.42*Qt(.46,.6,hn(N*.075+80,I*.075+33,3)))*lt*(ht?W*.85:1)?a.push([N,I,.75+.5*le(I*3|0,N*9|0),le(N|0,I*29|0)]):st>1-(.16+Qt(.3,.6,at)*.12)*lt*(ht?.35+.65*W:1)?a.push([N,I,.4+.25*le(N*5|0,I*3|0),le(I*7|0,N|0)]):st>1-.85*lt*(1-.6*Qt(.55,.75,at))&&c.push([N,I,.95+.55*le(N*3|0,I*19|0),le(I*23|0,N*3|0)])}for(let P=0;P<85e3;P++,P&255||await e("plants",.4+.3*P/85e3)){let L=2+le(P,1201)*(h-4),N=2+le(P,1213)*(u-4),[,I,D,B]=Ze(L,N),H=An(L,N)>.55&&B<.3;if(D>.03||!H&&(I>.34||B>.03)||le(P,1217)>(H?.8:1-Qt(.1,.34,I))*(.35+.65*Qt(.36,.52,hn(L*.06+14,N*.06+3,3)))||Math.hypot(L-t.GOAL.x,N-t.GOAL.y)<24||Math.hypot(L-t.START.x,N-t.START.y)<12||M.some(Z=>Math.hypot(Z[0]-L,Z[1]-N)<7)||xt&&Xt(L,N)>.2)continue;let G=1.6;Math.hypot(Q(L+G,N)-Q(L-G,N),Q(L,N+G)-Q(L,N-G))/(2*G)>(H?2.3:1.5)||c.push([L,N,.7+.6*le(P,1223),le(P,1229)])}{let P=(L,N,I)=>{if(!(N<1))return;let D=0;L.forEach((B,H)=>{le(H,I)<N&&(L[D++]=B)}),L.length=D};P(a,n.trees,7001),P(c,n.grass,7013)}let b=new Hn,E=(P,L,N)=>{L.forEach((I,D)=>{N(I),b.updateMatrix(),P.setMatrixAt(D,b.matrix)}),P.instanceMatrix.needsUpdate=!0,P.castShadow=!0,P.receiveShadow=!0,ue.add(P)};if(a.forEach(P=>mt.push([P[0],P[1]])),window.__CNT={trees:a.length,grass:c.length,treeAt:a.map(P=>[P[0],P[1]])},a.length){let L=Array.from({length:11},()=>[]);a.forEach((F,it)=>{let tt=le(it,5),ht=le(it,91),W=hn(F[0]*.02+5,F[1]*.02,2);L[tt>.965?9:tt>.945?10:ht<Qt(.3,.62,W)*.8+.12?le(it,7)*5|0:5+(le(it,7)*4|0)].push(F)});let N=F=>{let it=[],tt=[],ht=[],W=(Lt,It)=>le(Lt*17+F*131,It*11+F*3),at=6.6+1.5*W(1,1),st=at*(.24+.16*W(1,2)),lt=(st+at)/2,gt=(Lt,It,ce,xe)=>{[Lt,It,ce].forEach((zt,Nt)=>{it.push(...zt);let ve=zt[0]*.55,Ie=(zt[1]-lt)*.28+.75,Ye=zt[2]*.55,be=Math.hypot(ve,Ie,Ye);ht.push(ve/be,Ie/be,Ye/be),tt.push(xe[Nt],xe[Nt],xe[Nt]*.94)})},Tt=(Lt,It,ce,xe,zt)=>{let Nt=Math.min(1,Math.hypot(Lt,ce)/1.2),ve=.5+.35*Nt+.3*(It-st)/(at-st);for(let Ie=0;Ie<15;Ie++){let Ye=W(zt*31+Ie,1)*6.283,be=W(zt*31+Ie,2)*1.5-.5,Le=Math.sqrt(Math.max(0,1-be*be)),Ue=xe*(.75+.5*W(zt*31+Ie,3)),ln=Le*Math.cos(Ye),ii=be,xi=Le*Math.sin(Ye),Ln=-Math.sin(Ye)*.1,Qn=Math.cos(Ye)*.1;gt([Lt+ln*Ue*.15-Ln,It+ii*Ue*.15,ce+xi*Ue*.15-Qn],[Lt+ln*Ue*.15+Ln,It+ii*Ue*.15,ce+xi*Ue*.15+Qn],[Lt+ln*Ue,It+ii*Ue,ce+xi*Ue],[ve*.6,ve*.6,ve*1.25])}},Et=24;for(let Lt=0;Lt<Et;Lt++){let It=Math.pow(Lt/(Et-1),.85),ce=st+(at-st)*It*.95,xe=Lt*2.399+W(Lt,4),zt=(.55+.75*Math.sin(Math.min(1,It*1.05+.18)*2.9))*(.65+.7*W(Lt,5)),Nt=Math.max(.25,zt*1.35),ve=Math.cos(xe),Ie=Math.sin(xe),Ye=.12+.3*W(Lt,6)*(.4+It);gt([0,ce-.05,0],[0,ce+.06,0],[ve*Nt,ce+Ye*Nt,Ie*Nt],[.35,.35,.35]);let be=Nt>.9?3:2;for(let Le=0;Le<be;Le++){let Ue=1-Le*.32,ln=(W(Lt*5+Le,8)-.5)*.5*(Le?1:.2);Tt(ve*Nt*Ue-Ie*ln,ce+Ye*Nt*Ue+.05,Ie*Nt*Ue+ve*ln,.5+.16*W(Lt*5+Le,9),Lt*5+Le)}}Tt(0,at,0,.5,900),Tt(.08,at-.45,.05,.55,901);let yt=new En;return yt.setAttribute("position",new He(it,3)),yt.setAttribute("normal",new He(ht,3)),yt.setAttribute("color",new He(tt,3)),yt},I=()=>{let F=[],it=[],tt=[];for(let W=0;W<22;W++){let at=1.6+W*.22,st=W*2.399,lt=(.9-W*.03)*(.5+le(W,3)),gt=Math.cos(st),Tt=Math.sin(st);[[0,at-.04,0],[0,at+.04,0],[gt*lt,at+(le(W,9)-.3)*.4,Tt*lt]].forEach(Et=>{F.push(...Et),it.push(0,1,0),tt.push(1,1,1)})}let ht=new En;return ht.setAttribute("position",new He(F,3)),ht.setAttribute("normal",new He(it,3)),ht.setAttribute("color",new He(tt,3)),ht},D=F=>{let it=[],tt=[],ht=[],W=(Et,yt)=>le(Et*13+F*101,yt*7+F),at=7+W(1,1)*.9,st=F%3===0,lt=(Et,yt)=>{for(let Lt=0;Lt<3;Lt++){it.push(...Et[Lt]);let It=Et[Lt],ce=Math.hypot(It[0],It[2])||1,xe=It[0]/ce*.75,zt=It[2]/ce*.75,Nt=Math.hypot(xe,.8,zt);ht.push(xe/Nt,.8/Nt,zt/Nt),tt.push(...yt[Lt])}},gt=17;for(let Et=0;Et<gt;Et++){let yt=Et/(gt-1),Lt=1.15+(at-1.15)*Math.pow(yt,.92),It=(st?1.45*Math.sqrt(Math.max(0,1-yt*yt*.97))*(.7+.3*yt):1.6*Math.pow(1-yt,.82)+.07)*(.82+.36*W(Et,2)),ce=Math.max(4,Math.round(9-4*yt));for(let xe=0;xe<ce;xe++){if(W(Et*9+xe,77)<.08)continue;let zt=(xe+W(Et,xe+20)*.7+Et*.38)/ce*6.2832,Nt=It*(.75+.45*W(Et*5+xe,9)),ve=(.18+.32*(1-yt))*Nt,Ie=Math.cos(zt),Ye=Math.sin(zt),be=.2*Nt+.1,Le=(Ln,Qn,Gi)=>[Ie*Ln-Ye*Qn,Lt-ve*(Ln/Nt)*(Ln/Nt)+Gi,Ye*Ln+Ie*Qn],Ue=Ln=>{let Qn=Ln*(.88+.24*W(Et*3+xe,31));return[Qn,Qn*1,Qn*.95]},ln=Ue(.42),ii=Ue(.85),xi=Ue(1.25);lt([Le(0,0,.1),Le(Nt*.55,be*.35,.02),Le(Nt,0,0)],[ln,ii,xi]),lt([Le(0,0,.1),Le(Nt,0,0),Le(Nt*.55,-be*.35,.02)],[ln,xi,ii]);for(let Ln of[.35,.6,.82])for(let Qn of[1,-1]){let Gi=Nt*Ln,Cr=be*(1.35-Ln*.7)*(.8+.5*W(Et*7+xe,Ln*50|0)),rs=Le(Gi-.1*Nt,0,.05),ia=Le(Gi+.12*Nt,0,.05),no=Le(Gi+.2*Nt,Qn*Cr,-.07);lt(Qn>0?[rs,no,ia]:[rs,ia,no],[ii,xi,ii])}}}let Tt=new En;return Tt.setAttribute("position",new He(it,3)),Tt.setAttribute("normal",new He(ht,3)),Tt.setAttribute("color",new He(tt,3)),Tt},B=new ji(.04,.2,6.6,6);B.translate(0,3.3,0);let H=new sn({color:16777215,roughness:.8,vertexColors:!0,side:hs,shadowSide:Kn}),G=new sn({color:7031348,roughness:.95}),V=new Ne;H.side=Kn,H.onBeforeCompile=F=>{F.fragmentShader=F.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;")};let Z=F=>{b.position.set(ze(F[0]),Q(F[0],F[1])-.2,ke(F[1])),b.rotation.set((F[3]-.5)*.08,F[3]*6.28,(F[2]-1)*.1),b.scale.set(F[2]*(.85+.3*F[3]),F[2]*(.9+.25*le(F[0]*5|0,F[1]*5|0)),F[2]*(.85+.3*F[3]))};L.forEach((F,it)=>{if(!F.length)return;let tt=new Ds(it<5?N(it):it===9?I():D(it),H,F.length);E(tt,F,Z),F.forEach((ht,W)=>{let at=le(ht[0]*9|0,ht[1]*3|0),st=le(ht[1]*9|0,ht[0]*3|0)>.8?.05:0;it===9?V.setRGB(.5+.1*at,.47+.1*at,.43+.1*at,en):it===10?V.setRGB(.4+.06*at,.32+.05*at,.24,en):it<5?V.setRGB(.4+.1*at,.46+.08*at,.27+.05*ht[3],en):V.setRGB(.3+.1*at+st,.4+.08*at+st*.6,.27+.05*ht[3],en),tt.setColorAt(W,V)})}),G.color.set(16777215);{let F=new Ds(B,G,a.length),it=0,tt=[];L.forEach((ht,W)=>ht.forEach(at=>{tt.push(at),W<5?V.setRGB(.55,.36,.25,en):W===9?V.setRGB(.62,.59,.55,en):V.setRGB(.34,.28,.23,en),F.setColorAt(it++,V)})),E(F,tt,Z)}}{let P=[[],[]];for(let L=0;L<2e4;L++,L&255||await e("plants",.75+.1*L/2e4)){let N=2+le(L,811)*(h-4),I=2+le(L,823)*(u-4),[,D,B,H]=Ze(N,I),G=An(N,I)>.55&&H<.3;if(B>.03||!G&&(D>.3||H>.03)||Math.hypot(N-t.GOAL.x,I-t.GOAL.y)<24||Math.hypot(N-t.START.x,I-t.START.y)<8)continue;let V=1.6,Z=Math.hypot(Q(N+V,I)-Q(N-V,I),Q(N,I+V)-Q(N,I-V))/(2*V);Z>(G?2.3:1.5)||le(L,829)>(G?.12:0)+(.05+.5*Qt(.42,.62,hn(N*.07+30,I*.07+12,3)))*(.6+.6*Qt(.4,.8,Z))||M.some(F=>Math.hypot(F[0]-N,F[1]-I)<5)||P[L%3?1:0].push([N,I,.6+.75*le(L,839),le(L,853)])}P.forEach((L,N)=>{if(!L.length)return;let I=[],D=[],B=[];for(let F=0;F<210;F++){let it=F%4,tt=it*1.571+N,ht=it?Math.cos(tt)*.42:0,W=it?Math.sin(tt)*.42:0,at=it?.55+.15*le(it,N):.72,st=le(F,3+N)*6.283,lt=-.1+1.1*le(F,5+N),gt=Math.sqrt(Math.max(0,1-lt*lt)),Tt=at*(.72+.33*le(F,9+N)),Et=ht+gt*Math.cos(st)*Tt,yt=.12+Math.max(0,lt*Tt*.95+(it?.1:.22)),Lt=W+gt*Math.sin(st)*Tt,It=.13+.06*le(F,21),ce=.5+.6*Math.min(1,yt),xe=le(F,31)*6.283,zt=le(F,37)*1.2-.6;for(let Nt=0;Nt<3;Nt++){let ve=xe+Nt*2.094;I.push(Et+Math.cos(ve)*It,yt+Math.sin(ve)*It*.8+zt*.05,Lt+Math.sin(ve+zt*2)*It);let Ie=Math.hypot(Et,yt+.5,Lt);D.push(Et/Ie,(yt+.5)/Ie,Lt/Ie);let Ye=ce*(.9+.2*le(F,41));B.push(Ye,Ye,Ye*.96)}}let H=new En;H.setAttribute("position",new He(I,3)),H.setAttribute("normal",new He(D,3)),H.setAttribute("color",new He(B,3));let G=new sn({color:16777215,roughness:.95,vertexColors:!0,side:Kn});G.onBeforeCompile=F=>{F.fragmentShader=F.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;")};let V=new Ds(H,G,L.length),Z=new Ne;E(V,L,F=>{b.position.set(ze(F[0]),Q(F[0],F[1])-.05,ke(F[1])),b.rotation.set(0,F[3]*6.28,0),b.scale.setScalar(F[2])}),L.forEach((F,it)=>{let tt=F[3];N?Z.setRGB(.46+.08*tt,.48+.07*tt,.25,en):Z.setRGB(.54+.08*tt,.51+.06*tt,.33,en),V.setColorAt(it,Z)})})}{let P=[[],[],[]];for(let I=0;I<26e3;I++,I&255||await e("plants",.85+.1*I/26e3)){let D=2+le(I,201)*(h-4),B=2+le(I,307)*(u-4),[,H,G,V]=Ze(D,B);if(V>.03||Math.hypot(D-t.GOAL.x,B-t.GOAL.y)<24||Math.hypot(D-t.START.x,B-t.START.y)<6)continue;let Z=1.6,F=(Q(D+Z,B)-Q(D-Z,B))/(2*Z),it=(Q(D,B+Z)-Q(D,B-Z))/(2*Z),tt=Math.hypot(F,it);if(tt>1.3)continue;let ht=D+F/(tt||1)*6,W=B+it/(tt||1)*6,at=Math.hypot(Q(ht+Z,W)-Q(ht-Z,W),Q(ht,W+Z)-Q(ht,W-Z))/(2*Z),st=hn(D*.09+60,B*.09,3),lt=Math.max(G,Ze(Math.max(0,Math.min(h,ht)),Math.max(0,Math.min(u,W)))[2])>.15,gt=H<.34&&!(G>.15)?.012+(lt?.6*Qt(.7,1.3,at)*Qt(.4,.6,st):0):G>.15?.3*Qt(.4,.6,st):0;le(I,411)>gt||P[I%3].push([D,B,.2+(lt?1.15:.35)*Math.pow(le(I,503),3.4),le(I,607)])}let L=new sn({map:R.slab,roughness:.95,flatShading:!0}),N=new Ne;P.forEach((I,D)=>{if(!I.length)return;let B=new Uo(1,1),H=B.attributes.position;for(let V=0;V<H.count;V++){let Z=H.getX(V),F=H.getY(V),it=H.getZ(V),tt=.72+.55*le(Math.round(Z*90)+D*7,Math.round(F*90)*3+Math.round(it*90));H.setXYZ(V,Z*tt*1.15,Math.max(-.4,F*tt*.72),it*tt)}B.computeVertexNormals();let G=new Ds(B,L,I.length);E(G,I,V=>{b.position.set(ze(V[0]),Q(V[0],V[1])+V[2]*.15,ke(V[1])),b.rotation.set((V[3]-.5)*.7,V[3]*40,(le(V[0]*9|0,4)-.5)*.7),b.scale.setScalar(V[2])}),I.forEach((V,Z)=>{let F=.85+.3*V[3];N.setRGB(.95*F,.93*F,1.05*F),G.setColorAt(Z,N)})})}if(c.length){let P=[];for(let B=0;B<20;B++){let H=B*2.399+le(B,3)*.6,G=.25+.35*le(B,7),V=1.1+.9*le(B,11),Z=.055,F=Math.cos(H)*(.1+.4*le(B,17)),it=Math.sin(H)*(.1+.4*le(B,17)),tt=F+Math.cos(H)*G,ht=it+Math.sin(H)*G,W=-Math.sin(H)*Z,at=Math.cos(H)*Z;P.push(F-W,0,it-at,F+W,0,it+at,tt,V,ht)}let N=new En;N.setAttribute("position",new He(P,3)),N.computeVertexNormals();for(let B=0;B<N.attributes.normal.count;B++)N.attributes.normal.setXYZ(B,0,1,0);let I=new Ds(N,(()=>{let B=new sn({color:16777215,roughness:1,side:Kn});return B.onBeforeCompile=H=>{H.fragmentShader=H.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;")},B})(),c.length),D=new Ne;E(I,c,B=>{b.position.set(ze(B[0]),Q(B[0],B[1])-.05,ke(B[1])),b.rotation.set(0,B[3]*6.28,0),b.scale.set(B[2]*.85,B[2]*.75*(.9+.4*B[3]),B[2]*.85)}),c.forEach((B,H)=>{let G=B[3];{let V=Qt(.4,.62,hn(B[0]*.04+7,B[1]*.04+2,2));D.setRGB(.68-.12*G-.14*V,.6-.08*G-.05*V,.38-.08*G-.06*V,en)}I.setColorAt(H,D)}),I.castShadow=!1}}function me(a){let c=new En,p=[],M=[];a.forEach(b=>{p.push(ze(b[0]),Q(b[0],b[1]),ke(b[1]),ze(b[0]),q,ke(b[1]))});for(let b=0;b<a.length-1;b++){let E=2*b;M.push(E,E+1,E+2,E+2,E+1,E+3)}return c.setAttribute("position",new He(p,3)),c.setIndex(M),c.computeVertexNormals(),c}let Jt=new sn({color:m?1710359:3354925,roughness:1,side:Kn}),re=200,ge={s:[],n:[],w:[],e:[]};for(let a=0;a<=re;a++){let c=a/re;ge.s.push([c*h,u]),ge.n.push([h-c*h,0]),ge.w.push([0,c*u]),ge.e.push([h,u-c*u])}Object.values(ge).forEach(a=>{let c=new Me(me(a),Jt);c.receiveShadow=!0,c.userData.wall=a,ue.add(c)});{let a=1e9;ge.s.forEach(p=>{a=Math.min(a,Q(p[0],p[1]))});let c=a-q;if(c>1.5){let p=document.createElement("canvas");p.width=2048,p.height=96;let M=p.getContext("2d");M.fillStyle="#d8d4cc",M.textAlign="center",M.textBaseline="middle",M.font="600 52px Helvetica, Arial, sans-serif";let b="The Bear Canyon Method by Operational Coherence";"letterSpacing"in M&&(M.letterSpacing="4px"),M.fillText(b,1024,50);let E=Math.min(2040,M.measureText(b).width+40),P=Math.min(c*.42,9),L=P*p.width/p.height*.98,N=new Ai(p);N.colorSpace=en,N.anisotropy=8;let I=new Me(new Us(Math.min(L,h*.9),P),new oi({map:N,transparent:!0,opacity:.85,depthWrite:!1}));L>h*.9&&(I.scale.y=h*.9/L),I.userData.fix=1,I.position.set(0,q+c*.5,u/2+.25),P>=4&&ue.add(I)}if(!(c>1.5)||Math.min(c*.42,9)<4){let p=document.createElement("canvas");p.width=2048,p.height=96;let M=p.getContext("2d");M.fillStyle="#55524c",M.textAlign="center",M.textBaseline="middle",M.font="600 52px Helvetica, Arial, sans-serif","letterSpacing"in M&&(M.letterSpacing="4px"),M.fillText("The Bear Canyon Method by Operational Coherence",1024,50);let b=new Ai(p);b.colorSpace=en,b.anisotropy=8;let E=7,P=Math.min(E*p.width/p.height*.98,h*.9),L=new oi({map:b,transparent:!0,opacity:.85,depthWrite:!1}),N=new Me(new Us(P,E*P/(E*p.width/p.height*.98)),L);N.rotation.x=-Math.PI/2,N.userData.fix=1,N.position.set(0,q+.05,u/2+8),ue.add(N)}}let Ce=new Me(new $i(h+30,4,u+30),new sn({color:15658732,roughness:.9}));Ce.position.y=q-2,Ce.receiveShadow=!0,Ce.userData.fix=1,Ce.visible=!1,ue.add(Ce);let Xe=t.notes.map(a=>[a.x,a.y]).concat([[t.GOAL.x,t.GOAL.y],[t.START.x,t.START.y]]),_e=[0,Math.PI,.35,Math.PI-.35,-.35,Math.PI+.35,.8,Math.PI-.8,-.8,Math.PI+.8,Math.PI/2,-Math.PI/2];function qe(a,c){let M=(E,P)=>E>=3&&E<=h-3&&P>=3&&P<=u-3&&Xe.every(L=>Math.hypot(L[0]-E,L[1]-P)>=15),b=[a,c];if(!M(a,c))t:for(let E=4;E<=40;E+=4)for(let P of _e){let L=a+Math.cos(P)*E,N=c+Math.sin(P)*E;if(M(L,N)){b=[L,N];break t}}return Xe.push(b),b}let bn=(t.qpos||[]).map(a=>{if(!a)return a;let c=qe(a.x,a.y);return Object.assign({},a,{x:c[0],y:c[1]})}),je=(t.read||[]).map(a=>a.at?qe(a.at[0],a.at[1]):a.at),Ke=[],dn=new sn({color:1118481,roughness:.6});function ee(a,c,p,M,b,E,P,L,N){let I=document.createElement("div");I.className="lb "+c+(N?" hit":""),I.textContent=a,_.appendChild(I);let D={el:I,v:new Y(ze(p),Q(p,M)+b,ke(M)),pri:E,ax:P||0,ay:L||0,info:N};return Ke.push(D),N&&(I.addEventListener("mouseenter",B=>{un||Gs(D,B)}),I.addEventListener("mouseleave",()=>{un||ns()}),I.addEventListener("click",B=>{B.stopPropagation(),un=un===D?null:D,un?Gs(D,B):ns()})),D}let Pn=[],tn=new Ca({color:2236962,transparent:!0,opacity:.55}),On=t.clusters||null,In={},yr=[];On&&On.list.forEach((a,c)=>a.ks.forEach(p=>{In[p]=c}));let vi={},Mi=[];On&&(t.read||[]).forEach((a,c)=>((a.text||"")+" "+(a.title||"")+" "+(a.cap||"")).replace(new RegExp("\\b"+(t.np||"N")+"(\\d+)\\b","g"),(p,M)=>((vi[+M]=vi[+M]||{})[c]=1,p)));function Je(a){Mi.forEach(c=>{c.hid=!(a!=null&&c.rds[a]),c.hid&&(c.el.style.display="none")}),Qe=!0}let Sn=!!t.card;t.notes.forEach(a=>{if(Sn)return;let c=Q(a.x,a.y);if(On){let L=In[a.k],N=L!=null,I=a.e==null?16777215:new Ne(`rgb(${t.emo[a.e][1].join(",")})`),D=new sn({color:I,roughness:.5,transparent:!0,opacity:N?1:.5}),B=new Me(new Os(N?2.4:1.5,14,10),D);B.position.set(ze(a.x),c+(N?7:4.5),ke(a.y)),N&&(B.castShadow=!0),ue.add(B);let H=new oi({color:16777215,side:Zn,transparent:!0,opacity:N?1:.5}),G=new Me(new Os(N?3.1:1.9,14,10),H);G.position.copy(B.position),ue.add(G);let V=null;N&&(V=new Me(new ji(.3,.3,7,6),dn),V.position.set(ze(a.x),c+3.5,ke(a.y)),ue.add(V)),yr.push({ci:N?L:-1,m:D,rm:H,st:V,base:N?1:.5});let Z={el:document.createElement("div")};vi[a.k]&&(Z=ee((t.np||"N")+a.k,"nl",a.x,a.y,N?7:4.5,1,6,-8,{head:(t.np||"N")+a.k+" \xB7 "+(a.e==null?"no emotion marked":t.emo[a.e][0].toUpperCase())+(a.q?" \xB7 Q."+a.q:""),body:a.t||""}),Z.head=B.position,Z.isN=1,Z.rds=vi[a.k],Z.hid=!0,Z.el.style.display="none",Mi.push(Z)),Pn.push({q:a.q,st:G,hd:B,lo:Z,sp:null}),V&&Pn.push({q:a.q,st:V,hd:B,lo:{el:document.createElement("div")},sp:null});return}let p=new Me(new ji(.4,.4,10,6),dn);p.position.set(ze(a.x),c+5,ke(a.y)),p.castShadow=!0,ue.add(p);let M=!String(a.t||"").trim(),b=new Me(new Os(M?2.2:2.8,18,12),new sn({color:a.e==null?16777215:new Ne(`rgb(${t.emo[a.e][1].join(",")})`),roughness:.5}));b.position.set(ze(a.x),c+11,ke(a.y)),b.castShadow=!0,ue.add(b);let E=M?ee("","nl nw",a.x,a.y,11,0,6,-8,{head:(t.np||"N")+a.k+" \xB7 "+(a.e==null?"no emotion marked":t.emo[a.e][0].toUpperCase())+(a.q?" \xB7 Q."+a.q:""),body:"No words on this note."}):ee((t.np||"N")+a.k,"nl",a.x,a.y,11,1,6,-8,{head:(t.np||"N")+a.k+" \xB7 "+(a.e==null?"no emotion marked":t.emo[a.e][0].toUpperCase())+(a.q?" \xB7 Q."+a.q:""),body:a.t||""});M&&(E.hid=!0);let P=null;if(t.spokes&&a.q){let L=bn.find(N=>N&&N.q===a.q);if(L){let N=[];for(let I=0;I<=24;I++){let D=I/24,B=L.x+(a.x-L.x)*D,H=L.y+(a.y-L.y)*D;N.push(new Y(ze(B),Q(B,H)+1.4,ke(H)))}P=new Po(new En().setFromPoints(N),tn),ue.add(P)}}E.head=b.position,E.isN=1,Pn.push({q:a.q,st:p,hd:b,lo:E,sp:P})});let hi=[];bn.forEach(a=>{if(!a||Sn)return;let c=Q(a.x,a.y),p=new Me(new ji(.55,.55,18,6),dn);p.position.set(ze(a.x),c+9,ke(a.y)),p.castShadow=!0,ue.add(p);let M=new Me(new $i(7,4.2,.6),dn);M.position.set(ze(a.x)+3.2,c+16.4,ke(a.y)),M.castShadow=!0,ue.add(M),hi.push(p,M),ee("Q."+a.q,"ql",a.x,a.y,16.4,2,-4,-10,{head:"Q."+a.q+(a.title?" \xB7 "+a.title:""),body:a.ans||"No answer written yet.",sm:a.n?"Placed at the middle of its "+a.n+" note"+(a.n>1?"s":"")+".":"No notes yet; placed on the line between present and goal."})});{let a=t.START,c=Q(a.x,a.y),p=new Me(new ji(.6,.6,22,6),dn);p.position.set(ze(a.x),c+11,ke(a.y)),p.castShadow=!0,ue.add(p);let M=new Me(new $i(.5,7,11),new sn({color:3054405,roughness:.55}));M.position.set(ze(a.x),c+18.5,ke(a.y)+5.5),M.castShadow=!0,ue.add(M),ee("START","pl",a.x,a.y,24,3,-30,-24,m?{head:"START",body:"The note farthest from the goal. The ways run from here to the goal."}:{head:"START",body:"Where things stand now. The landscape runs from here toward the goal."})}let fn=(a,c,p)=>{let M=[];for(let b=0;b<=64;b++){let E=b/64*Math.PI*2,P=a+Math.cos(E)*p,L=c+Math.sin(E)*p;M.push(new Y(ze(P),Q(P,L)+.5,ke(L)))}return M},Rn=[];[22,14,6].forEach(a=>{let c=fn(t.GOAL.x,t.GOAL.y,a);for(let p=0;p<64;p+=a>10?2:4)Rn.push(c[p])}),[22,14,6].forEach(a=>{let c=new Ri(fn(t.GOAL.x,t.GOAL.y,a),!0);ue.add(new Me(new cs(c,80,1,6,!0),new sn({color:16777215}))),ue.add(new Me(new cs(c,80,.5,6,!0),dn))});{let a=t.GOAL,c=Q(a.x,a.y),p=new Me(new ji(.6,.6,16,6),dn);p.position.set(ze(a.x),c+8,ke(a.y)),ue.add(p),p.scale.y=1.5,p.position.y=c+12;let M=document.createElement("canvas");M.width=96,M.height=64;{let P=M.getContext("2d");for(let L=0;L<6;L++)for(let N=0;N<4;N++)P.fillStyle=(L+N)%2?"#111111":"#ffffff",P.fillRect(L*16,N*16,16,16)}let b=new Ai(M);b.colorSpace=en,b.magFilter=Dn;let E=new Me(new $i(.5,8,12),new sn({map:b,roughness:.6}));E.position.set(ze(a.x),c+20,ke(a.y)+6),E.castShadow=!0,ue.add(E),ee("GOAL","pl",a.x,a.y,25,3,-22,-22,{head:"GOAL",body:t.goalText||"No goal written yet."})}if(!m){let a=-1e9;for(let E=0;E<=60;E++)a=Math.max(a,Q(0,E/60*20));let c=ee("\u2191 HELP","side",0,2,0,4,-104,-10);c.rt=1,c.v.set(ze(-6),a+4,ke(2));let p=ee("\u2193 HINDER","side hd",0,u-2,0,4,-128,-10);p.rt=1,p.v.set(ze(-6),(Q(0,u-2)+q)/2,ke(u)),ee("\u2190 PRESENT","side ax",0,u,0,4,0,10).v.set(ze(0),q,ke(u)+4);let b=ee("FUTURE \u2192","side ax",h,u,0,4,-120,10);b.rt=1,b.v.set(ze(h),q,ke(u)+4)}let qn=(t.read||[]).map((a,c)=>{let p=ee(String(c+1),"rdm",je[c][0],je[c][1],21,5,-11,-11,{head:c+1+" \xB7 "+(a.title||""),body:a.text||"",rd:c}),M=Q(je[c][0],je[c][1]),b=new Me(new ji(.35,.35,20,6),dn);b.position.set(ze(je[c][0]),M+10,ke(je[c][1])),b.castShadow=!0,ue.add(b);let E=new Me(new Os(2.6,16,12),dn);E.position.set(ze(je[c][0]),M+21,ke(je[c][1])),E.castShadow=!0,ue.add(E);let P=new Me(new Br(2.7,.35,6,24),new sn({color:16777215}));return P.position.copy(E.position),ue.add(P),hi.push(b,E,P),p.rim=P,p.head=E.position,p}),Bn=document.createElement("div");Bn.className="tip",S.appendChild(Bn);let un=null;function Gs(a,c){if(wn&&wn.paused==null)return;Bn.innerHTML="";let p=document.createElement("b");p.textContent=a.info.head,Bn.appendChild(p);let M=String(a.info.body||"");if(Bn.appendChild(document.createTextNode(M.length>(a.info.long?900:420)?M.slice(0,400).replace(/\s+\S*$/,"")+"\u2026":M)),a.info.sm){let L=document.createElement("div");L.className="sm",L.textContent=a.info.sm,Bn.appendChild(L)}Qa=!0,Bn.style.display="block";let b=S.getBoundingClientRect(),E=(c?c.clientX:b.left)-b.left,P=(c?c.clientY:b.top)-b.top;Bn.style.left=Math.max(4+(parseFloat(_.style.left)||0),Math.min(b.width-Bn.offsetWidth-4,E+12))+"px",Bn.style.top=Math.max(4,P-10-Bn.offsetHeight)+"px",qn.forEach((L,N)=>L.el.classList.toggle("on",N===a.info.rd)),Mi.length&&Je(a.info.rd),t.onHL&&t.onHL(a.info.rd==null?null:a.info.rd),a.info.way&&gs(a.info.way)}function ns(){Qa=!0,un||gs(null),Bn.style.display="none",qn.forEach(a=>a.el.classList.remove("on")),Mi.length&&Je(null),t.onHL&&t.onHL(null)}function Nd(a){let c=Ee.domElement.getBoundingClientRect(),p=a.clientX-c.left,M=a.clientY-c.top,b=null,E=20;return Ke.forEach(P=>{if(!P.info||P.sx==null||P.off)return;let L=Math.hypot(P.sx-p,P.sy-M);L<E&&(E=L,b=P)}),b}let Dd=a=>{un&&!S.contains(a.target)&&(un=null,gs(null),ns())};document.addEventListener("click",Dd,!0);let sl=null,Rh=0,Fd=()=>{Rh=0};["pointerup","pointercancel"].forEach(a=>window.addEventListener(a,Fd,!0)),Ee.domElement.addEventListener("pointerdown",()=>{Rh=1,pl()},!0),Ee.domElement.addEventListener("pointermove",a=>{if(a.buttons||un)return;let c=Nd(a);if(c){Gs(c,a);return}let p=Hd(a);if(gs(p),p){let M=t.routes.find(b=>b.key===p);Gs({info:{head:p+" \xB7 "+M.name,body:M.text||""}},a)}else Bn.style.display!=="none"&&ns()}),Ee.domElement.addEventListener("pointerdown",a=>{sl=[a.clientX,a.clientY]}),Ee.domElement.addEventListener("pointerup",a=>{if(!sl||Math.hypot(a.clientX-sl[0],a.clientY-sl[1])>5)return;let c=Nd(a);if(c){un=c,Gs(c,a);return}let p=Hd(a);if(p){let M=t.routes.find(b=>b.key===p);un={info:{head:p+" \xB7 "+M.name,body:M.text||""}},gs(p),Gs(un,a)}else{let M=t.onGround&&Ym(a),b=M&&t.onGround(M[0],M[1]);b?(un={info:b},gs(null),Gs(un,a)):(un=null,gs(null),ns())}}),Ee.domElement.addEventListener("pointerleave",()=>{un||(gs(null),Bn.style.display!=="none"&&ns())});let Zr={A:"#111111",B:"#f4f4f4",C:"#e0007a"},ms={},Ch=[];function Oi(a,c,p,M,b,E,P){b=b||0,E=E??1,M=M||Math.max(60,Math.min(1400,Math.ceil(a.getLength()*(E-b)/.7)));let L=[],N=[],I=[];for(let H=0;H<=M;H++)L.push(a.getPointAt(b+(E-b)*H/M));let D=(H,G)=>Q(H+h/2,G+u/2);for(let H=0;H<=M;H++){let G=L[Math.max(0,H-1)],V=L[Math.min(M,H+1)],Z=V.x-G.x,F=V.z-G.z,it=Math.hypot(Z,F)||1,tt=-F/it,ht=Z/it,W=P?c*(1-H/M):c,at=D(L[H].x,L[H].z);for(let st of[-1,1]){let lt=L[H].x+tt*W/2*st,gt=L[H].z+ht*W/2*st;N.push(lt,Math.max(D(lt,gt),at,D((lt+L[H].x)/2,(gt+L[H].z)/2))+p,gt)}}for(let H=0;H<M;H++){let G=2*H;I.push(G,G+1,G+2,G+1,G+3,G+2)}let B=new En;return B.setAttribute("position",new He(N,3)),B.setIndex(I),B.computeVertexNormals(),B}let Bi=(a,c)=>(a.side=Kn,a.transparent=!0,a.depthWrite=!1,a.polygonOffset=!0,a.polygonOffsetFactor=-c,a.polygonOffsetUnits=-c*2,a),Ud=[];On&&On.list.forEach((a,c)=>{let p=t.notes.filter(F=>In[F.k]===c);if(!p.length)return;let M=p.reduce((F,it)=>F+it.x,0)/p.length,b=p.reduce((F,it)=>F+it.y,0)/p.length,E=Math.max(8,Math.min(60,Math.max(...p.map(F=>Math.abs(F.x-M)))+6)),P=Math.max(8,Math.min(45,Math.max(...p.map(F=>Math.abs(F.y-b)))+6)),L=[];for(let F=0;F<72;F++){let it=F/72*Math.PI*2,tt=Math.max(1,Math.min(h-1,M+Math.cos(it)*E)),ht=Math.max(1,Math.min(u-1,b+Math.sin(it)*P));L.push(new Y(ze(tt),Q(tt,ht),ke(ht)))}let N=new Ri(L,!0),I=new Ne(`rgb(${t.emo[a.e][1].join(",")})`),D=Bi(new sn({color:I,roughness:.8,opacity:1}),5),B=Bi(new sn({color:16777215,roughness:.9,opacity:.85}),4),H=Math.max(14,Math.round(N.getLength()/7));for(let F=0;F<H;F++){let it=F/H,tt=(F+.55)/H,ht=new Me(Oi(N,3.4,3.2,12,it,tt),B);ht.renderOrder=4,ue.add(ht);let W=new Me(Oi(N,2,3.4,12,it,tt),D);W.renderOrder=5,ue.add(W)}let G=Math.max(2,b-P),V=ee("","clt",M,G,3,4,0,-30,{head:a.head,body:a.body,long:1});V.cen=1,V.el.textContent="";let Z=document.createElement("i");Z.textContent=String(a.k),Z.style.background=`rgb(${t.emo[a.e][1].join(",")})`,Z.style.color=a.ink||"#fff",V.el.appendChild(Z),V.el.appendChild(document.createTextNode(a.tag)),V.el.addEventListener("click",()=>{t.onCluster&&t.onCluster(a.k)}),Ud.push({k:a.k,mat:D,wm:B,tg:V})});function zm(a){let c=On?On.list.findIndex(p=>p.k===a):-1;Ud.forEach((p,M)=>{let b=c<0||On.list[c]&&On.list[c].k===p.k;p.mat.opacity=b?1:.25,p.wm.opacity=b?.85:.2,p.tg.el.style.opacity=b?"":"0.3"}),yr.forEach(p=>{let M=c<0?p.base:p.ci===c?1:p.ci<0?.15:.22;p.m.opacity=M,p.rm.opacity=M,p.st&&(p.st.visible=c<0||p.ci===c)}),Qe=!0}let Gm=(t.routes||[]).length,Od=[],Bd=(a,c,p)=>{let M=1e9;return(t.routes||[]).forEach((b,E)=>{if(E!==p)for(let P=0;P<b.pts.length;P+=2)M=Math.min(M,Math.hypot(b.pts[P][0]-a,b.pts[P][1]-c))}),M};(t.routes||[]).forEach((a,c)=>{let p=(c-(Gm-1)/2)*2.6,M=a.pts.map((st,lt,gt)=>{let Tt=gt[Math.max(0,lt-2)],Et=gt[Math.min(gt.length-1,lt+2)],yt=Et[0]-Tt[0],Lt=Et[1]-Tt[1],It=Math.hypot(yt,Lt)||1;return Bd(st[0],st[1],c)<4?[st[0]-Lt/It*p,st[1]+yt/It*p]:st}),b=M.filter((st,lt)=>lt%2===0||lt===M.length-1).map(st=>new Y(ze(st[0]),Q(st[0],st[1])+1.6+c*.4,ke(st[1])));if(b.length<2)return;let E=new Ri(b),P=new sn({color:Zr[a.key]||"#111",roughness:.45,emissive:a.key==="B"?"#ffffff":"#000000",emissiveIntensity:a.key==="B"?.35:0,transparent:!0});P.roughness=.8,Bi(P,4+c);let L=new Me(Oi(E,3.4,1.1+c*.2),P);L.receiveShadow=!0,L.renderOrder=3+c*2,ue.add(L);let N=new Me(Oi(E,4.6,.9+c*.2),Bi(new sn({color:a.key==="B"?"#222":"#f3efe6",roughness:.9,transparent:!0,opacity:.8}),3+c));N.receiveShadow=!0,N.renderOrder=2+c*2,ue.add(N);let I=new Me(new cs(E,200,5,6),new oi({transparent:!0,opacity:0,depthWrite:!1}));I.userData.key=a.key,ue.add(I),Ch.push(I);let D={head:a.key+" \xB7 "+a.name,body:a.text||"",way:a.key},B=Math.floor(M.length/2),H=-1;for(let st=.2;st<=.8;st+=.04){let lt=Math.floor(M.length*st),gt=M[lt],Tt=Math.min(Bd(gt[0],gt[1],c),40)+Math.min(40,...Od.map(Et=>Math.hypot(Et[0]-gt[0],Et[1]-gt[1])),40)-Math.abs(st-.5)*10;Tt>H&&(H=Tt,B=lt)}Od.push(M[B]);let G=[M[B]].map(st=>{let lt=ee(a.key,"wl",st[0],st[1],5,6,-13,-13,D);return lt.el.style.background=Zr[a.key],lt.el.style.color=a.key==="B"?"#111":"#fff",lt.el.style.borderColor=a.key==="B"?"#111":"#fff",lt}),V=Bi(new oi({color:a.key==="B"?"#222222":"#ffffff",transparent:!0,opacity:.95}),3+c),Z=[],F=E.getLength(),it=Math.max(2,Math.min(14,Math.round(F/42))),tt=new Y(0,1,0),ht=new Y(ze(M[B][0]),0,ke(M[B][1]));for(let st=0;st<it;st++){let lt=(st+.5)/it,gt=E.getPointAt(lt),Tt=E.getTangentAt(lt).normalize();if(Math.hypot(gt.x-ht.x,gt.z-ht.z)<9)continue;let Et=11/F,yt=Math.max(0,lt-Et*.4),Lt=Math.min(1,lt+Et*.6),It=new Me(Oi(E,9,1.5+c*.2,16,yt,Lt,!0),P);It.renderOrder=4+c*2,ue.add(It),Z.push(It);let ce=new Me(Oi(E,12.5,1.5+c*.2,16,Math.max(0,yt-Et*.12),Math.min(1,Lt+Et*.12),!0),V);ce.renderOrder=3+c*2,ue.add(ce),Z.push(ce)}let W=[],at=null;(Sn&&(a.stops||[]).length>14?[]:(a.stops||[]).slice(1,-1)).forEach(st=>{if(at&&Math.hypot(st[0]-at[0],st[1]-at[1])<3)return;at=st;let lt=0,gt=1e9;M.forEach((Et,yt)=>{let Lt=Math.hypot(Et[0]-st[0],Et[1]-st[1]);Lt<gt&&(gt=Lt,lt=yt)});let Tt=ee(String(W.length+1),"wn",M[lt][0],M[lt][1],4,7,-9,-9,null);Tt.el.style.background=Zr[a.key],Tt.el.style.color=a.key==="B"?"#111":"#fff",Tt.el.style.borderColor=a.key==="B"?"#111":"#fff",Tt.hid=a.key!=="A",W.push(Tt)}),ms[a.key]={tube:L,edge:N,badges:G,mat:P,arrows:Z,shell:V,nums:W,rp:M,ri:c,stops:a.stops||null,name:a.name}});let Va=new wi;ue.add(Va);let kd="",Vm=new sn({color:3809036,roughness:.5,emissive:2757125,emissiveIntensity:.4}),Wm=new sn({color:16777215,roughness:.8});function Xm(a){let c=(a||[]).map(p=>p.w).join("|");if(c!==kd){for(kd=c;Va.children.length;)Va.children.pop().geometry.dispose();(a||[]).forEach(p=>(p.lines||[]).forEach(M=>{if(!M||M.length<2)return;let b=M.map(L=>new Y(ze(L[0]),Q(L[0],L[1])+1.2,ke(L[1]))),E=new Ri(b),P=Math.max(24,b.length*3);Va.add(new Me(new cs(E,P,1.05,6),Wm)),Va.add(new Me(new cs(E,P,.9,6),Vm))})),Qe=!0}}let rl=new wi;ue.add(rl);let Ph=0;function qm(a){for(;rl.children.length;){let c=rl.children.pop();c.geometry.dispose(),c.material.dispose()}if(Ph=0,a&&a.pts&&a.pts.length>1){let c=a.pts,p=!!a.ask;for(let M=1;M<c.length;M++){let b=c[M-1],E=c[M],P=Math.max(8,Math.ceil(Math.hypot(E[0]-b[0],E[1]-b[1])/3)),L=[];for(let D=0;D<=P;D++){let B=D/P,H=b[0]+(E[0]-b[0])*B,G=b[1]+(E[1]-b[1])*B;L.push(new Y(ze(H),Q(H,G)+2+Math.sin(Math.PI*B)*4,ke(G)))}let N=new Ri(L),I=p?Math.max(4,Math.round(N.getLength()/6)):1;for(let D=0;D<I;D+=p?2:1){let B=[];for(let H=0;H<=8;H++)B.push(N.getPoint((D+H/8)/I));rl.add(new Me(new cs(new Ri(B),p?8:P*4,.85,6),new sn({color:p?"#b3261e":"#111111",roughness:.5,emissive:p?"#5a0d08":"#000000",emissiveIntensity:p?.35:0})))}Ph++}}Qe=!0}let Wa=null,Ih=null;function Lh(){if(typeof mn<"u"&&mn)return;let a=Ih||Wa;Object.keys(ms).forEach(c=>{let p=ms[c],M=!a||c===a;p.mat.opacity=M?1:.15,p.edge&&(p.edge.material.opacity=M?.9:.1),p.shell&&(p.shell.opacity=M?.95:.12),(p.nums||[]).forEach(b=>{b.hid=!(a?c===a:c==="A")}),p.badges.forEach(b=>{b.el.style.opacity=M?1:.25})}),Qe=!0}let al=new zo,ol=new he;function Hd(a){if(!Ch.length)return null;let c=Ee.domElement.getBoundingClientRect();ol.set((a.clientX-c.left)/c.width*2-1,-(a.clientY-c.top)/c.height*2+1),al.setFromCamera(ol,oe);let p=al.intersectObjects(Ch,!1)[0];return p?p.object.userData.key:null}function Ym(a){let c=Ee.domElement.getBoundingClientRect();ol.set((a.clientX-c.left)/c.width*2-1,-(a.clientY-c.top)/c.height*2+1),al.setFromCamera(ol,oe);let p=al.intersectObject(j,!1)[0];return p?[p.point.x+h/2,p.point.z+u/2]:null}function gs(a){a!==Ih&&(Ih=a,Lh(),t.onWay&&t.onWay(a))}let Zm=a=>`rgb(${a.map(c=>c|0).join(",")})`,Km=[[0,"the highest ground"],[1,"a ridge"],[2,"low ground"],[3,"lower ground"],[4,"the lowest ground"]];A.innerHTML="<b>LEGEND</b>"+Km.map(([a,c])=>{let p=Gt.indexOf(a);return p<0?"":`<div class="r"><i style="background:${Zm(Ae[p])}"></i><span>${t.emo[p][0]}${d?"":": "+c}</span></div>`}).join("")+(d?'<div class="r"><i style="background:linear-gradient(#cfc8b8,#7d7566)"></i><span>The ground is the real terrain, '+we+". Emotion shows only as color.</span></div>":y?'<div class="r"><i style="background:linear-gradient(90deg,rgb(42,157,143),rgb(233,196,106),rgb(178,34,34))"></i><span>Your landscape: the land is built from your notes\u2019 emotions, not from the real land. Each note stays where you pinned it. Roads and place names are kept so you can find your way. Choose Real land to see the ground as it is.</span></div>':"")+(d?'<div class="r"><i style="background:rgba(120,160,120,.45);border:2px solid #2a9d8f"></i><span>Shaded patches: areas you drew on the place map, in their emotion\u2019s color.</span></div><div class="r"><i style="background:#8a8577"></i><span>The hinterlands: satellite image without color. No notes are near, so there is no information here.</span></div>':'<div class="r"><i style="background:rgb(140,135,127)"></i><span>Bare rock face: two distant emotions meet with no ridge of indifference between them, so getting across is a climb. A big move takes energy either way; most moves go through indifference.</span></div><div class="r"><i style="background:linear-gradient(90deg,rgb(42,157,143),rgb(27,42,143))"></i><span>How high or deep a note\u2019s ground goes follows its own words: strong ones (\u201Cnever\u201D, \u201Cfurious\u201D, \u201Ceveryone\u201D) go further, soft ones (\u201Ca little\u201D, \u201Csome\u201D, \u201Cfor now\u201D) less. Each emotion keeps its place in the order above.</span></div><div class="r"><i style="background:rgb(116,122,74)"></i><span>The hinterlands: trees, tall grass, and soil with no color. Your questions and notes are the data set that drives this landscape; no notes are near here, so the data set says nothing about this land.</span></div>')+(t.routes&&t.routes.length?t.routes.map(a=>`<div class="r"><i style="background:${Zr[a.key]};border-color:#111;height:6px;margin-top:5px"></i><span><b style="display:inline;letter-spacing:0;font-size:12.5px">${a.key}</b> \xB7 ${a.name.replace(/[<>&]/g,"")}</span></div>`).join(""):"")+(t.spokes?'<div class="r"><i style="background:#222;height:2px;margin-top:7px"></i><span>Thin lines: from each question\u2019s flag to its notes.</span></div>':"")+((t.read||[]).length?'<div class="r"><i style="background:#111;border-radius:50%"></i><span>Numbered: what the landscape says'+(t.spokes?" (from Pattern Synthesis). Hover or tap a number to read it.":", read above the map.")+'</span></div><div class="r"><i style="background:#3a1f0c;height:6px;margin-top:5px;border:1px solid #fff;box-shadow:0 0 0 1px #bbb"></i><span>A brown line: a pattern you ticked under PATTERNS THAT RUN THROUGH IT.</span></div>':"")+(Sn?'<div class="r"><span>Notes and questions are left off this map: the landscape and the ways only. The green flag is '+(m?"the start":"the present")+"; the checkered flag is the goal. Walk a pathway stop by stop to see what may change along it.</span></div>":m?'<div class="r"><i style="background:#111;border-radius:50%"></i><span>Pins are notes in their emotion\u2019s color, where you placed them; black flags are questions.'+((t.notes||[]).some(a=>!String(a.t||"").trim())?" A pin with no number is a note with an emotion and no words; hover or tap it to see its number and emotion.":"")+" The green flag (START) is the note farthest from the goal; the checkered flag is the goal, at "+(m.name?m.name.replace(/[<>&]/g,""):"your location")+". North is at the back.</span></div>":'<div class="r"><i style="background:#111;border-radius:50%"></i><span>Pins are notes in their emotion\u2019s color; black flags are questions.'+((t.notes||[]).some(a=>!String(a.t||"").trim())?" A pin with no number is a note with an emotion and no words; hover or tap it to see which.":"")+" The green flag is the present; the checkered flag is the goal. \u2190 PRESENT and FUTURE \u2192 run along the front; \u2191 HELP and \u2193 HINDER run back to front.</span></div>")+(On?'<div class="r"><i style="background:#fff;border:2px dashed #111;border-radius:50%"></i><span>A dashed ring: a cluster, notes from three or more people with the same emotion about the same thing. A faint dot: a note in no cluster. Tap a tag to read it; the list is under the map.</span></div>':"")+'<div class="r"><span style="color:#666">Drag to turn, scroll or pinch to zoom. '+(Sn?"Hover or tap the goal or a way to read it.":"Hover or tap a note, question, the goal, a number, or a way to read it.")+"</span></div>",(t.card||t.bare)&&(A.innerHTML='<details class="grlf"><summary>Legend</summary>'+A.innerHTML.replace("<b>LEGEND</b>","")+"</details>");let $n=document.createElement("div");$n.className="grfs fsleg";let ki=document.createElement("button");ki.type="button",ki.className="grfs fslb",ki.textContent="Hide legend";let Nh=document.createElement("div");Nh.className="grfs brand",Nh.innerHTML="<b>THE BEAR CANYON METHOD</b> \xB7 BY OPERATIONAL COHERENCE",ki.onclick=a=>{a.stopPropagation();let c=!$n.classList.contains("shut");$n.classList.toggle("shut",c),ki.textContent=c?"Legend":"Hide legend",gi=!1,kn()},[$n,ki,Nh].forEach(a=>S.appendChild(a));let Dh=()=>{$n.innerHTML="";let a=A.cloneNode(!0);a.style.display="",a.querySelectorAll("details").forEach(c=>{c.open=!0}),$n.appendChild(a)},ll=document.createElement("button"),mi=document.createElement("button");ll.className=mi.className="bt",ll.textContent="Reset view",mi.textContent="Full screen";let jn=document.createElement("button");jn.className="bt tpb",jn.textContent="Play the tour",jn.dataset.st="play";let Kr=document.createElement("button");Kr.className="bt tpe",Kr.textContent="End tour";let vr=document.createElement("button"),Mr=document.createElement("button");vr.className=Mr.className="bt tpn",vr.textContent="\u2039 Back",Mr.textContent="Next \u203A",vr.title="The stop before",Mr.title="The next stop";let is=document.createElement("div");is.className="tourbar",is.appendChild(vr),is.appendChild(jn),is.appendChild(Mr),is.appendChild(Kr),S.appendChild(is);let Vs=(t.intro||[]).concat(t.read||[]),Xa=(t.intro||[]).length,xs=document.createElement("div");xs.style.cssText="position:absolute;top:8px;right:8px;display:flex;gap:6px;z-index:3",[ll,mi].forEach(a=>{a.style.position="static",xs.appendChild(a)});let iM=xs;if(xs.classList.add("rbar"),t.__tog){let a=document.createElement("div");a.className="bt rtog",a.style.position="static",a.setAttribute("role","group"),a.setAttribute("aria-label","Which land to show"),[["Real land",!1],["Your landscape",!0]].forEach(([c,p])=>{let M=document.createElement("button");M.type="button",M.textContent=c;let b=p===y;M.className=b?"on":"",M.setAttribute("aria-pressed",b?"true":"false"),M.title=p?"The land your notes build: their emotions shape it, as on a problem map. Your pins stay where you put them.":"The real ground at this place, with your notes pinned on it.",M.onclick=E=>{E.stopPropagation(),b||t.__tog(p)},a.appendChild(M)}),xs.insertBefore(a,xs.firstChild)}(t.card||Vs.length<2)&&(is.style.display="none"),t.card&&(mi.style.display="none"),S.appendChild(xs);let Jr=document.createElement("button");Jr.type="button",Jr.className="bt",Jr.textContent="Download",Jr.style.position="static",xs.insertBefore(Jr,xs.firstChild);let Jm=!t.card&&Vs.length>=2&&!!window.MediaRecorder&&!!HTMLCanvasElement.prototype.captureStream,_s=document.createElement("div");_s.className="dlm",_s.style.display="none",_s.innerHTML='<div class="dlh">DOWNLOAD, WITH THE LEGEND</div><button type="button" data-k="png">Picture of this view (PNG)</button>'+(Jm?'<button type="button" data-k="vid">Video of the tour</button>':""),S.appendChild(_s);let Fh=document.createElement("div");Fh.className="recb",Fh.textContent="\u25CF RECORDING \xB7 the video downloads when the tour ends",S.appendChild(Fh),Jr.onclick=a=>{a.stopPropagation(),_s.style.display=_s.style.display==="none"?"flex":"none"},S.addEventListener("pointerdown",a=>{a.target.closest&&a.target.closest(".dlm,.bt")||(_s.style.display="none")}),_s.onclick=a=>{let c=a.target.closest("button");c&&(a.stopPropagation(),_s.style.display="none",c.dataset.k==="png"?jm():Qm())};let Uh=()=>{if(t.title)return t.title;let a=P=>{let L=P.cloneNode(!0);return L.querySelectorAll("span,button,i,a,.psum,.chev").forEach(N=>N.remove()),L.textContent.replace(/[+\u2212\u25BE\u25B8]\s*$/,"").replace(/\s+/g," ").trim()},c=i.closest&&i.closest(".secb"),p=c&&c.previousElementSibling;if(p&&/plab/.test(p.className)&&a(p))return a(p);let M=i.closest&&i.closest(".coa"),b=M&&M.querySelector(".hd b");if(b&&b.textContent.trim())return b.textContent.trim();let E=i;for(let P=0;P<30&&E;P++){let L=E.previousElementSibling;for(;L;){let N=L.matches&&L.matches(".plab,.gsec,h2,h3")?[L]:L.querySelectorAll?[].slice.call(L.querySelectorAll(".plab,h2,h3")):[],I=B=>!(B.style&&B.style.display==="none")&&getComputedStyle(B).display!=="none",D=N.filter(I)[N.filter(I).length-1];if(D){let B=D.cloneNode(!0);B.querySelectorAll(".psum,.chev,button").forEach(G=>G.remove());let H=B.textContent.replace(/[+\u2212\u25BE\u25B8]\s*$/,"").replace(/\s+/g," ").trim();if(H)return H}L=L.previousElementSibling}E=E.parentElement}return"The landscape"},$m=()=>[].slice.call(A.querySelectorAll(".r")).map(a=>{let c=a.querySelector("i"),p=a.textContent.replace(/\s+/g," ").trim();if(!p||/^Drag to turn/.test(p))return null;let M=null;if(c){let b=getComputedStyle(c);M={bg:b.backgroundColor,img:b.backgroundImage,br:b.borderTopColor,bw:parseFloat(b.borderTopWidth)||0,round:parseFloat(b.borderTopLeftRadius)>4,h:Math.min(12,c.offsetHeight||12)}}return{c:M,t:p}}).filter(Boolean);function cl(a,c,p){let M=String(c).split(/\s+/),b=[],E="";return M.forEach(P=>{let L=E?E+" "+P:P;a.measureText(L).width>p&&E?(b.push(E),E=P):E=L}),E&&b.push(E),b}function hl(a,c,p,M){let b=18*c,E=p>760*c?2:1,P=(p-b*2-(E-1)*24*c)/E,L=$m(),N=0;a.font=`${12.5*c}px Helvetica,Arial,sans-serif`;let I=L.map(Z=>({r:Z,L:cl(a,Z.t,P-36*c)})),D=16*c,B=Math.ceil(I.length/E),H=[0,0];I.forEach((Z,F)=>{let it=E===2&&F>=B?1:0,tt=b+it*(P+24*c),ht=H[it]+30*c;if(M){if(Z.r.c){let W=Z.r.c;a.save();let at=tt,st=ht+2*c,lt=26*c,gt=W.h*c;if(/gradient/.test(W.img)){let Tt=a.createLinearGradient(0,st,0,st+gt);Tt.addColorStop(0,"#cfc8b8"),Tt.addColorStop(1,"#7d7566"),a.fillStyle=Tt}else a.fillStyle=W.bg&&!/rgba\(0, 0, 0, 0\)/.test(W.bg)?W.bg:"#ccc";a.beginPath(),W.round?a.arc(at+gt/2,st+gt/2,gt/2,0,7):a.rect(at,st,lt,gt),a.fill(),W.bw&&(a.lineWidth=W.bw*c,a.strokeStyle=W.br,a.stroke()),a.restore()}a.fillStyle="#333",a.textBaseline="top",a.font=`${12.5*c}px Helvetica,Arial,sans-serif`,Z.L.forEach((W,at)=>a.fillText(W,tt+(Z.r.c?36*c:0),ht+at*D))}H[it]+=Z.L.length*D+6*c}),N=Math.max(H[0],H[1])+30*c;let G=[(m?x.textContent+". ":"")+"Landscape after Vigneaux (2026) and Juarrero (2023).","The Bear Canyon Method is free to use; attribution to Operational Coherence is required. operationalcoherence.com/bcm \xB7 "+new Date().toISOString().slice(0,10)];a.font=`${11*c}px Helvetica,Arial,sans-serif`;let V=[];return G.forEach(Z=>cl(a,Z,p-b*2).forEach(F=>V.push(F))),M&&(a.fillStyle="#222",a.font=`bold ${11*c}px Helvetica,Arial,sans-serif`,a.textBaseline="top",a.fillText("LEGEND",b,10*c),a.fillStyle="#666",a.font=`${11*c}px Helvetica,Arial,sans-serif`,V.forEach((Z,F)=>a.fillText(Z,b,N+F*15*c))),N+V.length*15*c+14*c}function zd(a,c,p,M,b,E,P,L){let N=Ee.domElement;a.drawImage(N,p,M,b*c,E*c);let I=_.getBoundingClientRect();if(a.save(),a.beginPath(),a.rect(p,M,b*c,E*c),a.clip(),[].slice.call(_.children).forEach(D=>{let B=getComputedStyle(D);if(B.display==="none"||B.visibility==="hidden"||+B.opacity<.05)return;if(D.classList.contains("ldr")){let lt=/translate\(([-\d.]+)px,\s*([-\d.]+)px\)\s*rotate\(([-\d.]+)rad\)/.exec(D.style.transform||"");if(!lt)return;let gt=+lt[1],Tt=+lt[2],Et=+lt[3],yt=parseFloat(D.style.width)||0;a.strokeStyle="rgba(255,255,255,.7)",a.lineWidth=3*c,a.beginPath(),a.moveTo(p+gt*c,M+Tt*c),a.lineTo(p+(gt+Math.cos(Et)*yt)*c,M+(Tt+Math.sin(Et)*yt)*c),a.stroke(),a.strokeStyle="rgba(20,20,20,.8)",a.lineWidth=1*c,a.stroke();return}let H=D.getBoundingClientRect();if(!H.width)return;let G=p+(H.left-I.left)*c,V=M+(H.top-I.top)*c,Z=H.width*c,F=H.height*c,it=D.textContent.trim();if(!it)return;let tt=/opacity\(([\d.]+)\)/.exec(D.style.filter||"");a.globalAlpha=(+B.opacity||1)*(tt?+tt[1]:1);let ht=B.backgroundColor,W=ht&&!/rgba\(0, 0, 0, 0\)|transparent/.test(ht),at=Math.min(F/2,(parseFloat(B.borderTopLeftRadius)||0)*c);if(W){a.fillStyle=ht,a.beginPath(),a.roundRect?a.roundRect(G,V,Z,F,at):a.rect(G,V,Z,F),a.fill();let lt=parseFloat(B.borderTopWidth)||0;lt&&(a.lineWidth=lt*c,a.strokeStyle=B.borderTopColor,a.stroke())}a.font=`${B.fontWeight} ${parseFloat(B.fontSize)*c}px ${B.fontFamily}`,a.textBaseline="middle",a.textAlign="center";let st=parseFloat(B.letterSpacing)||0;try{a.letterSpacing=st*c+"px"}catch{}W||(a.strokeStyle="rgba(255,255,255,.95)",a.lineWidth=3.5*c,a.lineJoin="round",a.strokeText(it,G+Z/2,V+F/2+.5*c)),a.fillStyle=B.color,a.fillText(it,G+Z/2,V+F/2+.5*c);try{a.letterSpacing="0px"}catch{}a.textAlign="left",a.globalAlpha=1}),P&&de.style.display==="block"){let D=(de.querySelector(".tt")||{}).textContent||"",B=(de.querySelector(".tx")||{}).textContent||"",H=Math.min(620,b*.62)*c,G=14*c;a.font=`bold ${17*c}px Helvetica,Arial,sans-serif`;let V=D?cl(a,D,H-G*2):[];a.font=`${15*c}px Helvetica,Arial,sans-serif`;let Z=B?cl(a,B,H-G*2):[],F=G*2+V.length*22*c+Z.length*20*c+(V.length&&Z.length?6*c:0),it=p+12*c,tt=M+14*c;a.fillStyle="rgba(255,255,255,.96)",a.fillRect(it,tt,H,F),a.strokeStyle="#222",a.lineWidth=c,a.strokeRect(it,tt,H,F),a.fillStyle="#111",a.textBaseline="top";let ht=tt+G;a.font=`bold ${17*c}px Helvetica,Arial,sans-serif`,V.forEach(W=>{a.fillText(W,it+G,ht),ht+=22*c}),V.length&&(ht+=6*c),a.font=`${15*c}px Helvetica,Arial,sans-serif`,a.fillStyle="#333",Z.forEach(W=>{a.fillText(W,it+G,ht),ht+=20*c})}L||Oh(a,c,p,M,b,E),a.restore()}function Gd(a,c,p){a.save(),a.font=`bold ${12*c}px Helvetica,Arial,sans-serif`;try{a.letterSpacing="0px"}catch{}let M=a.measureText("THE BEAR CANYON METHOD \xB7 BY OPERATIONAL COHERENCE").width+48*1.4*c;return a.restore(),M<=p*c-36*c}function Oh(a,c,p,M,b,E){a.save();let P="THE BEAR CANYON METHOD \xB7 BY OPERATIONAL COHERENCE";a.font=`bold ${12*c}px Helvetica,Arial,sans-serif`;try{a.letterSpacing=1.4*c+"px"}catch{}let L=a.measureText(P).width;if(Gd(a,c,b))a.fillStyle="rgba(255,255,255,.78)",a.fillRect(p+b*c-L-26*c,M+8*c,L+16*c,22*c),a.fillStyle="#222",a.textBaseline="middle",a.fillText(P,p+b*c-L-18*c,M+19*c);else{let N=["THE BEAR CANYON METHOD","BY OPERATIONAL COHERENCE"],I=Math.max.apply(null,N.map(B=>a.measureText(B).width)),D=p+b*c/2;a.fillStyle="rgba(255,255,255,.78)",a.fillRect(D-I/2-8*c,M+8*c,I+16*c,38*c),a.fillStyle="#222",a.textBaseline="middle",a.textAlign="center",N.forEach((B,H)=>a.fillText(B,D+.7*c,M+(19+16*H)*c)),a.textAlign="left"}try{a.letterSpacing="0px"}catch{}if(!E){a.restore();return}a.globalAlpha=.09,a.translate(p+b*c/2,M+E*c/2),a.rotate(-.32),a.font=`bold ${Math.max(28,b/17)*c}px Helvetica,Arial,sans-serif`,a.textAlign="center",a.fillStyle="#fff",a.fillText("THE BEAR CANYON METHOD",0,0),a.restore()}function Vd(a,c,p,M){a.fillStyle="#111";let b=15,E=M.toUpperCase();for(;b>9;b-=.5){a.font=`bold ${b*c}px Helvetica,Arial,sans-serif`;try{a.letterSpacing="0px"}catch{}if(a.measureText(E).width+E.length*1.6*c*b/15<=p-36*c)break}try{a.letterSpacing=1.6*c*b/15+"px"}catch{}a.textBaseline="middle",a.fillText(M.toUpperCase(),18*c,24*c);try{a.letterSpacing="0px"}catch{}a.strokeStyle="#222",a.lineWidth=c,a.beginPath(),a.moveTo(18*c,44*c),a.lineTo(p-18*c,44*c),a.stroke()}let Wd=a=>"bcm-"+Uh().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,48)+"-"+new Date().toISOString().slice(0,10)+"."+a;function Xd(a,c){let p=document.createElement("a");p.href=URL.createObjectURL(a),p.download=c,document.body.appendChild(p),p.click(),setTimeout(()=>{URL.revokeObjectURL(p.href),p.remove()},4e3)}function jm(){let a=Ee.getPixelRatio(),c=Math.max(2,a);Ee.setPixelRatio(c),kn(),es(),xl();let p=Ee.domElement,M=p.clientWidth,b=p.clientHeight,E=p.width/M,P=Uh(),L=document.createElement("canvas").getContext("2d"),N=hl(L,E,M*E,!1),I=52*E,D=document.createElement("canvas");D.width=Math.round(M*E),D.height=Math.round(b*E);let B=D.getContext("2d");B.fillStyle="#fff",B.fillRect(0,0,D.width,D.height),zd(B,E,0,0,M,b,!0,!0);let H=0,G=D.height;try{let at=B.getImageData(0,0,D.width,D.height).data,st=D.width*4,lt=gt=>{for(let Tt=gt*st;Tt<gt*st+st;Tt+=4)if(at[Tt]<238||at[Tt+1]<238||at[Tt+2]<238)return!0;return!1};for(;H<D.height&&!lt(H);)H++;for(;G>H&&!lt(G-1);)G--;G<=H&&(H=0,G=D.height)}catch{}let V=Gd(L,E,M),Z=V?0:44*E,F=14*E;H=Math.max(0,H-F-(V?34*E:0)),G=Math.min(D.height,G+F);let it=G-H,tt=it/E,ht=document.createElement("canvas");ht.width=Math.round(M*E),ht.height=Math.round(I+Z+it+N);let W=ht.getContext("2d");W.fillStyle="#fff",W.fillRect(0,0,ht.width,ht.height),Vd(W,E,ht.width,P),W.drawImage(D,0,H,D.width,it,0,I+Z,D.width,it),V?Oh(W,E,0,I,M,tt):(Oh(W,E,0,I-4*E,M,0),W.save(),W.globalAlpha=.09,W.translate(M*E/2,I+Z+it/2),W.rotate(-.32),W.font=`bold ${Math.max(28,M/17)*E}px Helvetica,Arial,sans-serif`,W.textAlign="center",W.fillStyle="#fff",W.fillText("THE BEAR CANYON METHOD",0,0),W.restore()),W.save(),W.translate(0,I+Z+it),hl(W,E,ht.width,!0),W.restore(),Ee.setPixelRatio(a),kn(),Qe=!0;try{ht.toBlob(at=>{at&&Xd(at,Wd("png"))},"image/png")}catch{alert("This picture could not be saved: the map imagery would not allow it.")}}var $r=null;function Qm(){if($r)return;wn&&Sr(),kh();let a=!$n.classList.contains("shut");a&&ki.onclick({stopPropagation(){}});let c=Ee.domElement,p=c.clientWidth,M=c.clientHeight,b=c.width/p,E=Uh(),P=document.createElement("canvas").getContext("2d"),L=hl(P,b,p*b,!1),N=52*b,I=document.createElement("canvas");I.width=Math.round(p*b)&-2,I.height=Math.round(N+M*b+L)&-2;let D=document.createElement("canvas");D.width=I.width,D.height=Math.ceil(L),hl(D.getContext("2d"),b,I.width,!0);let B=["video/mp4;codecs=avc1","video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"],H=B.find(F=>MediaRecorder.isTypeSupported(F))||"",G=I.captureStream(30),V=new MediaRecorder(G,H?{mimeType:H,videoBitsPerSecond:8e6}:void 0),Z=[];V.ondataavailable=F=>{F.data&&F.data.size&&Z.push(F.data)},V.onstop=()=>{let F=V.mimeType||H||"video/webm";Xd(new Blob(Z,{type:F}),Wd(/mp4/.test(F)?"mp4":"webm"))},$r={cv:I,c:I.getContext("2d"),s:b,vw:p,h:M,TOP:N,bandCv:D,title:E,mr:V,legOpen:a,t0:performance.now()},S.classList.add("recording"),V.start(500)}function t0(){let a=$r;if(!wn){$r=null,S.classList.remove("recording");try{a.mr.stop()}catch{}a.legOpen&&$n.classList.contains("shut")&&ki.onclick({stopPropagation(){}});return}let c=Ee.domElement;if(c.clientWidth!==a.vw||c.clientHeight!==a.h)return;let p=a.c;p.fillStyle="#fff",p.fillRect(0,0,a.cv.width,a.cv.height),Vd(p,a.s,a.cv.width,a.title),zd(p,a.s,0,a.TOP,a.vw,a.h,!0),p.drawImage(a.bandCv,0,a.TOP+a.h*a.s)}let Ws=-1e9;for(let a=0;a<U.length;a++)U[a]>Ws&&(Ws=U[a]);let ul=[];[-h/2-16,h/2].forEach(a=>[q-30,Ws+14].forEach(c=>[-u/2,u/2].forEach(p=>ul.push(new Y(a,c,p)))));function br(){let a=new Y(0,(q+Ws)/2-6,8),c=new Y(0,290,330).normalize(),p=440;for(let B=0;B<6;B++){oe.position.copy(a).addScaledVector(c,p),oe.lookAt(a),oe.updateMatrixWorld();let H=0;ul.forEach(G=>{let V=G.clone().project(oe);H=Math.max(H,Math.abs(V.x),Math.abs(V.y))}),p*=H/.99}oe.position.copy(a).addScaledVector(c,p),oe.lookAt(a),oe.updateMatrixWorld();let M=1,b=-1,E=1,P=-1;ul.forEach(B=>{let H=B.clone().project(oe);M=Math.min(M,H.y),b=Math.max(b,H.y),E=Math.min(E,H.x),P=Math.max(P,H.x)});let L=new Y(0,1,0).applyQuaternion(oe.quaternion),N=new Y(1,0,0).applyQuaternion(oe.quaternion),I=Math.tan(oe.fov*Math.PI/360)*p,D=L.multiplyScalar((M+b)/2*I).add(N.multiplyScalar((E+P)/2*I*oe.aspect));a.add(D),oe.position.copy(a).addScaledVector(c,p),Be.target.copy(a),Be.update(),Qe=!0}let de=document.createElement("div");de.className="tourcap",de.setAttribute("aria-live","polite"),S.appendChild(de);let wn=null,e0=new oi({color:"#ffffff",transparent:!0,opacity:.95,depthTest:!1,depthWrite:!1}),qd=new oi({color:"#ffffff",transparent:!0,opacity:.3,depthTest:!1,depthWrite:!1}),Xs=new wi,n0=new Me(new Br(16,.9,8,72),e0),i0=new Me(new Br(16,3.4,8,72),qd);[n0,i0].forEach(a=>{a.rotation.x=-Math.PI/2,a.renderOrder=999,Xs.add(a)}),Xs.visible=!1,ue.add(Xs);function qa(a){if(Ke.forEach(p=>p.el.classList.remove("tfoc")),!a||!a.at){Xs.visible=!1,Qe=!0;return}Xs.position.set(ze(a.at[0]),Q(a.at[0],a.at[1])+2,ke(a.at[1])),Xs.visible=!0;let c={};(((a.title||"")+" "+(a.cap||a.text||"")).match(/\b[NP]\d+\b/g)||[]).forEach(p=>{c[p]=1}),Ke.forEach(p=>{/\bnl\b/.test(p.el.className)&&c[p.el.textContent.trim()]&&p.el.classList.add("tfoc")}),Qe=!0}function s0(a){if(!Xs.visible)return;let c=Math.sin(a/280);Xs.scale.setScalar(1+.07*c),qd.opacity=.26+.14*c}let Yd=a=>a<.5?2*a*a:1-Math.pow(-2*a+2,2)/2;function r0(){let a=oe.position.clone(),c=Be.target.clone();br();let p=oe.position.clone(),M=Be.target.clone();return oe.position.copy(a),Be.target.copy(c),oe.lookAt(c),[p,M]}function Zd(a){let c=Vs[a];if(a<Xa||!c||c.grp==null||!t.actMean)return"";let p=Vs[a-1];return(a===Xa||!p||p.grp!==c.grp)&&t.actMean[c.grp]||""}function a0(a){let c=Vs[a],p=t.groups||[];de.innerHTML='<div class="ta"></div><div class="tm"></div><div class="tt"></div><div class="tx"></div><div class="tp"><i></i></div>';let M=Zd(a);de.querySelector(".tm").textContent=M,de.querySelector(".tm").style.display=M?"":"none",de.querySelector(".ta").textContent=c.act||p[c.grp]||"",de.querySelector(".tt").textContent=(a<Xa?"":a-Xa+1+" \xB7 ")+(c.title||""),de.querySelector(".tx").textContent=String(c.cap||c.text||"").replace(/\s*\(\s*(?:after\s+)?Vigneaux,?\s*2026\s*\)/g,"").replace(/\s+in Vigneaux \(2026\)/g,"")}let Bh=!1;function Sr(){wn&&(wn=null,qa(null),S.classList.remove("touring"),Be.enabled=!0,de.style.display="none",jn.textContent="Play the tour",jn.dataset.st="play",jn.title="",Kr.style.display=vr.style.display=Mr.style.display="none",Bh&&(Bh=!1,S.classList.contains("fs")&&mi.onclick()),qn.forEach(a=>a.el.classList.remove("on")),t.onHL&&t.onHL(null),gi=!1,br(),Qe=!0)}function Kd(){let a=wn;!a||a.paused!=null||(a.paused=(performance.now()-a.start)/1e3,Be.enabled=!0,jn.textContent="Play",jn.dataset.st="play",Qe=!0)}function o0(){let a=wn;if(!a||a.paused==null)return;let c=a.legs[0];for(let p of a.legs)a.paused>=p.t0&&(c=p);c.a=[oe.position.clone(),Be.target.clone()],a.start=performance.now()-c.t0*1e3,a.paused=null,Be.enabled=!1,jn.textContent="Pause",jn.dataset.st="pause",un=null,ns(),Qe=!0}function kh(){if(wn)return wn.paused!=null?o0():Kd();!t.card&&!S.classList.contains("fs")&&(Bh=!0,mi.onclick());let[a,c]=r0(),p=a.distanceTo(c),M=Vs.length,b=+window.gsmTourSlow||1,E=1.2*b,P=[],L=(D,B)=>(Math.max(2.4,Math.min(6,((D.title||"")+" "+(D.cap||D.text||"")).split(/\s+/).length/3.3))+Math.min(5,Zd(B).split(/\s+/).filter(Boolean).length/3.6))*b,N=[oe.position.clone(),Be.target.clone()];Vs.forEach((D,B)=>{if(!D.at){P.push({i:B,a:N,b:[a.clone(),c.clone()],fly:E,hold:L(D,B)}),N=[a.clone(),c.clone()];return}let H=new Y(ze(D.at[0]),Q(D.at[0],D.at[1]),ke(D.at[1])),G=-.55+1.1*(M>1?B/(M-1):.5),V=.74,Z=Math.max(Be.minDistance+10,p*.55),F=H.clone().add(new Y(Math.sin(V)*Math.sin(G),Math.cos(V),Math.sin(V)*Math.cos(G)).multiplyScalar(Z)),it=H.clone().add(new Y(0,Z*.08,0));P.push({i:B,a:N,b:[F,it],fly:E,hold:L(D,B)}),N=[F,it]}),P.push({i:-1,a:N,b:[a,c],fly:1.4*b,hold:0});let I=0;P.forEach(D=>{D.t0=I,I+=D.fly+D.hold}),S.classList.add("touring"),wn={legs:P,start:performance.now(),total:I,cur:-2,paused:null},Be.enabled=!1,de.style.display="block",jn.textContent="Pause",jn.dataset.st="pause",jn.title="Escape also ends the tour",Kr.style.display=vr.style.display=Mr.style.display="inline-block",un=null,ns(),Qe=!0}function Jd(a){let c=wn;if(!c)return;let p=c.legs.findIndex(E=>E.i===c.cur);p<0&&(p=0);let M=Math.max(0,Math.min(c.legs.length-1,p+a));if(M===c.legs.length-1&&a>0&&p===c.legs.length-2){Sr();return}let b=c.legs[M];b.a=[oe.position.clone(),Be.target.clone()],c.start=performance.now()-b.t0*1e3,c.paused=null,c.cur=-2,Be.enabled=!1,jn.textContent="Pause",jn.dataset.st="pause",un=null,ns(),Qe=!0}vr.onclick=a=>{a.stopPropagation(),Jd(-1)},Mr.onclick=a=>{a.stopPropagation(),Jd(1)};function l0(a){let c=wn;if(c.paused!=null){Be.update();return}let p=(a-c.start)/1e3;if(p>=c.total){Sr();return}let M=c.legs[0];for(let P of c.legs)p>=P.t0&&(M=P);if(s0(a),M.i!==c.cur)if(c.cur=M.i,qa(M.i>=0?Vs[M.i]:null),M.i>=0){a0(M.i);let P=M.i-Xa;qn.forEach((L,N)=>L.el.classList.toggle("on",N===P)),t.onHL&&t.onHL(P>=0?P:null)}else de.style.display="none",qn.forEach(P=>P.el.classList.remove("on")),t.onHL&&t.onHL(null);let b=Yd(Math.min(1,(p-M.t0)/M.fly));oe.position.lerpVectors(M.a[0],M.b[0],b),Be.target.lerpVectors(M.a[1],M.b[1],b),oe.lookAt(Be.target);let E=de.querySelector(".tp i");E&&(E.style.width=(100*p/c.total).toFixed(1)+"%"),Qe=!0}var mn=null;let Hi=new wi;ue.add(Hi);let Ya=new sn({color:"#f2b400",roughness:.4,emissive:"#5a3c00",emissiveIntensity:.35}),Za=new oi({color:"#111111"});Bi(Ya,9),Bi(Za,8);let Hh=new oi({color:"#f2b400",transparent:!0,opacity:.5,depthTest:!1,depthWrite:!1,side:Kn}),$d=(a,c,p)=>{if(c===0)return"START";if(c===p-1)return"GOAL";let M=null,b=4.5;return t.notes.forEach(E=>{let P=Math.hypot(E.x-a[0],E.y-a[1]);P<b&&(b=P,M=E)}),M?{k:(t.np||"N")+M.k,n:M}:{k:"a turn",n:null}};function jd(a){let c=ms[a];if(!c||!c.stops||c.stops.length<3)return null;let p=c.rp,M=[],b=[],E=0,P={};c.stops.forEach((I,D)=>{if(D&&Math.hypot(I[0]-c.stops[D-1][0],I[1]-c.stops[D-1][1])<3&&D<c.stops.length-1){(P[M.length-1]=P[M.length-1]||[]).push(I);return}let B=-1,H=1e9;for(let G=E;G<p.length;G++){let V=Math.hypot(p[G][0]-I[0],p[G][1]-I[1]);if(V<4.5){B=G;break}V<H&&(H=V,B=G)}D===c.stops.length-1&&(B=p.length-1),D===0&&(B=0),E=B,M.push(I),b.push(B)});let L=M.map((I,D)=>{let B=$d(I,D,M.length);if(typeof B=="string"||!P[D])return B;let H=[B.k];return P[D].forEach(G=>{let V=$d(G,1,3);typeof V!="string"&&V.n&&H.indexOf(V.k)<0&&H.push(V.k)}),{k:H.join(" + "),n:B.n,all:H}}),N=M.length-2;if(N>9){let I=Math.min(7,Math.max(3,Math.round(N/7))),D=tt=>typeof L[tt]=="string"||!L[tt].n?null:L[tt].n.e,B=[];for(let tt=1;tt<N;tt++)B.push({at:tt,s:Math.hypot(M[tt+1][0]-M[tt][0],M[tt+1][1]-M[tt][1])+(D(tt)!==D(tt+1)?14:0)});let H=B.sort((tt,ht)=>ht.s-tt.s).slice(0,I-1).map(tt=>tt.at).sort((tt,ht)=>tt-ht),G=[],V=1;H.concat([N]).forEach(tt=>{let ht=[];for(let W=V;W<=tt;W++)ht.push(W);ht.length&&G.push(ht),V=tt+1});let Z=[M[0]],F=[0],it=[L[0]];return G.forEach((tt,ht)=>{let W=tt.reduce((Et,yt)=>Et+M[yt][0],0)/tt.length,at=tt.reduce((Et,yt)=>Et+M[yt][1],0)/tt.length,st=[],lt={},gt=null,Tt=1e9;tt.forEach(Et=>{let yt=L[Et];if(typeof yt=="string"||!yt.n)return;(yt.all||[yt.k]).forEach(It=>{st.indexOf(It)<0&&st.push(It)}),yt.n.e!=null&&(lt[yt.n.e]=(lt[yt.n.e]||0)+(yt.all?yt.all.length:1));let Lt=Math.hypot(yt.n.x-W,yt.n.y-at);Lt<Tt&&(Tt=Lt,gt=yt.n)}),Z.push([W,at]),F.push(b[tt[tt.length-1]]),it.push({k:"Cluster "+(ht+1),n:gt,cl:{i:ht+1,ids:st,E:lt,pts:tt.map(Et=>M[Et]),cx:W,cy:at}})}),Z.push(M[M.length-1]),F.push(b[b.length-1]),it.push(L[L.length-1]),{k:a,w:c,st:Z,idx:F,names:it,ncl:G.length,nstops:N}}return{k:a,w:c,st:M,idx:b,names:L}}let qs=new wi;ue.add(qs);let jr=[];function c0(a){for(;qs.children.length;)qs.children.pop().geometry.dispose();jr.forEach(c=>{c.hid=!0,c.el.style.display="none"}),jr=[],a.names.forEach(c=>{if(typeof c=="string"||!c.cl)return;let p=c.cl,M=Object.keys(p.E).sort((G,V)=>p.E[V]-p.E[G])[0],b=M!=null?`rgb(${t.emo[M][1].join(",")})`:"#555",E=Math.max(7,Math.min(60,Math.max(...p.pts.map(G=>Math.abs(G[0]-p.cx)))+6)),P=Math.max(7,Math.min(45,Math.max(...p.pts.map(G=>Math.abs(G[1]-p.cy)))+6)),L=[];for(let G=0;G<72;G++){let V=G/72*Math.PI*2,Z=Math.max(1,Math.min(h-1,p.cx+Math.cos(V)*E)),F=Math.max(1,Math.min(u-1,p.cy+Math.sin(V)*P));L.push(new Y(ze(Z),Q(Z,F),ke(F)))}let N=new Ri(L,!0),I=Bi(new sn({color:new Ne(b),roughness:.8,opacity:1}),10),D=Bi(new sn({color:16777215,roughness:.9,opacity:.9}),9),B=Math.max(14,Math.round(N.getLength()/7));for(let G=0;G<B;G++){let V=G/B,Z=(G+.55)/B,F=new Me(Oi(N,3.6,3.4,12,V,Z),D);F.renderOrder=23,F.userData.cl=p.i,qs.add(F);let it=new Me(Oi(N,2.2,3.6,12,V,Z),I);it.renderOrder=24,it.userData.cl=p.i,qs.add(it)}let H=ee(String(p.i),"wl",p.cx,Math.max(2,p.cy-P),4,7,-13,-13);H.el.style.background=b,H.el.style.color="#fff",H.el.style.borderColor="#fff",H.cl=p.i,jr.push(H)})}function Qd(a){qs.children.forEach(c=>{let p=c.userData.cl===a;c.material=c.material,c.visible=!0,c.material.opacity=p?1:.35}),jr.forEach(c=>{c.el.style.opacity=c.cl===a?"1":"0.45"})}let dl=(a,c,p)=>{let M=a.filter((E,P)=>P%2===0||P===a.length-1).map(E=>new Y(ze(E[0]),Q(E[0],E[1])+2+c*.4,ke(E[1])));if(M.length<2)return null;M.length===2&&M.splice(1,0,M[0].clone().lerp(M[1],.5));let b=new Ri(M);return{c:b,g:Oi(b,p*2.4,p>2.5?1.6:p>1.5?1.8:1.6)}};function zh(){for(;Hi.children.length;){let a=Hi.children.pop();a.geometry.dispose(),a.material!==Ya&&a.material!==Za&&a.material!==Hh&&a.material.dispose()}}let tf=0;function ef(a){let c=window.gsmNav;if(!c)return;let p=tf;tf=a,!(c.busy()||a===p)&&(!p&&a?c.push("walk",()=>ys(),{h:i}):a?a>p?c.push("walkstep",()=>Ys(p-1),{h:i,f:p}):c.dropWhile(M=>M.k==="walkstep"&&M.x&&M.x.h===i&&M.x.f>=a):c.dropLast(M=>M.k==="walk"&&M.x&&M.x.h===i))}let h0=a=>{let c=String(a).slice((t.np||"N").length);return t.notes.find(p=>String(p.k)===c)||null};function Gh(a,c){let p=a.names[c],M=a.st.length-1,b={i:c,n:M,k:a.k,goal:c===M,x:a.st[c]?a.st[c][0]:null,y:a.st[c]?a.st[c][1]:null,name:typeof p=="string"?p:p.k,ks:[],E:{},cl:!1};if(typeof p!="string"){let E=p.cl?p.cl.ids:p.n?p.all||[p.k]:[];b.cl=!!p.cl,b.nt=[],E.forEach(P=>{let L=h0(P);L&&(b.ks.push(+L.k),b.nt.push({id:(t.np||"N")+L.k,t:String(L.t||""),e:L.e,emo:L.e!=null&&t.emo[L.e]?t.emo[L.e][0].toLowerCase():null,rgb:L.e!=null&&t.emo[L.e]?"rgb("+t.emo[L.e][1].join(",")+")":null}),L.e!=null&&(b.E[L.e]=(b.E[L.e]||0)+1))})}return b}let Er=document.createElement("div");Er.className="wnp",S.appendChild(Er);let Vh=a=>String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");function u0(a){Er.innerHTML='<div class="wnph">THE NOTES HERE</div>'+a.ks.map(c=>{let p=t.notes.find(M=>String(M.k)===String(c));return p?'<div class="wnr"><b>'+Vh((t.np||"N")+p.k)+"</b>"+(p.e!=null?' <span class="wne" style="background:rgb('+t.emo[p.e][1].join(",")+')"></span>'+t.emo[p.e][0].toLowerCase():"")+" \xB7 "+Vh(String(p.t||"").replace(/\s+/g," "))+"</div>":""}).join("")}function nf(a,c,p,M){let b=de.querySelector(".wk"),E=a.names,P=L=>typeof L=="string"?L:L.k;if(E.forEach((L,N)=>{if(N){let D=document.createElement("i");D.textContent="\u203A",b.appendChild(D)}let I=document.createElement("span");I.textContent=P(L),I.className=p?"dn":N===c?"at":N===c-1?"fr":N<c?"dn":"",I.title=N?"Go to stop "+N:"The start",I.onclick=D=>{D.stopPropagation(),Ys(N)},b.appendChild(I)}),t.onAhead){let L=document.createElement("i");L.textContent="\u203A",b.appendChild(L);let N=document.createElement("span");N.textContent="LOOKING AHEAD",N.className=p?M&&M.names&&M.names.length>1?"dn":"at":"",N.title="What the landscape may be disposed to do, if this pathway is followed to the end",N.onclick=I=>{I.stopPropagation(),Qr(0)},b.appendChild(N),p&&M&&M.names&&M.names.length>1&&M.names.forEach((I,D)=>{let B=document.createElement("i");B.textContent="\u203A",b.appendChild(B);let H=document.createElement("span");H.textContent=I,H.className=D===M.step?"at":D<M.step?"dn":"",H.onclick=G=>{G.stopPropagation(),Qr(D)},b.appendChild(H)})}}function Ys(a){let c=mn;if(!c)return;let p=c.st.length;a=Math.max(0,Math.min(p-1,a)),c.i=a,c.ah=null,ef(a+1),zh();let M=c.w.ri,b=c.idx[Math.max(0,a-1)],E=c.idx[a];if(a&&b>0){let H=dl(c.w.rp.slice(0,b+1),M,.9);H&&Hi.add(new Me(H.g,Bi(new sn({color:c.k==="B"?"#666666":Zr[c.k]||"#111",roughness:.8}),7)))}let P=a?dl(c.w.rp.slice(b,Math.max(b+2,E+1)),M,2.1):null;if(P){Hi.add(new Me(P.g,Ya)),Hi.add(new Me(P.g.clone(),Hh));let H=dl(c.w.rp.slice(b,Math.max(b+2,E+1)),M,3.6);H&&Hi.add(new Me(H.g,Za));let G=P.c.getLength(),V=Math.max(0,1-13/G);Hi.add(new Me(Oi(P.c,11,1.9,16,V,1,!0),Ya)),Hi.add(new Me(Oi(P.c,14.5,1.8,16,Math.max(0,V-1.5/G),1,!0),Za))}Hi.children.forEach(H=>{H.renderOrder=H.material===Ya?22:H.material===Za?21:H.material===Hh?19:20});let L=c.names,N=L[a],I=L[Math.max(0,a-1)];qa({at:c.st[a],title:(a?[I,N]:[N]).map(H=>typeof H=="string"?"":H.k).join(" ")}),c.ncl&&Qd(N&&N.cl?N.cl.i:-1);let D=Gh(c,a),B=null;if(t.onStop)try{B=t.onStop(D)}catch{B=null}else if(t.onWalk)try{t.onWalk(a,p-1)}catch{}sf(c,a,D,B),de.scrollTop=0,Zs.disabled=a<=0,Ks.textContent=a>=p-1?t.onAhead?"Look ahead \u203A":"Done":"Next \u203A",of(a),Xh(),Qe=!0}function sf(a,c,p,M){let b=a.st.length,E=a.names[c];if(lf(!1),nf(a,c,!1),de.querySelector(".ta").textContent="PATHWAY "+a.k+(c?" \xB7 STOP "+c+" OF "+(b-1)+" \xB7 "+(p.goal?"THE GOAL":String(p.name).toUpperCase()):" \xB7 START \xB7 THE LANDSCAPE AS IT IS NOW"),M)de.querySelector(".tx").innerHTML=M.story||"",de.querySelector(".wbk").innerHTML=(M.blocks||[]).map(P=>'<div class="wb1"><span class="wbl">'+Vh(P.lab)+"</span> "+P.html+"</div>").join("");else{let P=typeof E=="string"?null:E.n;de.querySelector(".tx").textContent=E==="GOAL"?t.goalText||"The goal.":P?String(P.t||"").slice(0,220):""}Er.classList.remove("on"),Js.classList.toggle("off",!p.ks.length||!!(M&&M.said)),Js.textContent="The notes here",u0(p)}function Qr(a){let c=mn;if(!c||!t.onAhead)return;let p=null;try{p=t.onAhead(a)}catch{p=null}if(!p){ys();return}c.ah=p,zh(),qa(null),c.ncl&&Qd(-1);let M=dl(c.w.rp,c.w.ri,1.2);if(M){let b=new Me(M.g,Bi(new sn({color:c.k==="B"?"#666666":Zr[c.k]||"#111",roughness:.8}),7));b.renderOrder=20,Hi.add(b)}rf(c,p),de.scrollTop=0,Zs.disabled=!1,Ks.textContent=p.max&&p.step<p.max?"Next \u203A":"Done",of(c.st.length+(p.step||0)),Xh(),Qe=!0}function rf(a,c){lf(!0),nf(a,-1,!0,c),de.querySelector(".ta").textContent="PATHWAY "+a.k+" \xB7 LOOKING AHEAD, IF THIS PATHWAY IS FOLLOWED TO THE END"+(c.label?" \xB7 "+c.label:c.max?" \xB7 STEP "+c.step+" OF "+c.max:""),de.querySelector(".tx").innerHTML=c.story||"",de.querySelector(".wbk").innerHTML=c.side||"",Er.classList.remove("on"),Js.classList.add("off")}function d0(a){if(!t.card)return;de.style.removeProperty("height"),de.style.removeProperty("overflow-y");let c=0,p=()=>{c=Math.max(c,de.offsetHeight)};for(let b=0;b<a.st.length;b++){let E=Gh(a,b),P=null;if(t.onStop)try{P=t.onStop(E)}catch{P=null}sf(a,b,E,P),p()}for(let b=0;b<(a.na||0);b++){let E=null;try{E=t.onAhead(b,"text")}catch{E=null}E&&(rf(a,E),p())}let M=Math.max(160,Math.round(window.innerHeight*.45));c=Math.min(M,c||M),a.capH=c,de.style.setProperty("height",c+"px","important"),de.style.setProperty("overflow-y","auto","important")}function f0(){de.style.removeProperty("height"),de.style.removeProperty("overflow-y")}let Wh=new Y;function Xh(){let a=mn;if(!a)return;if(S.classList.contains("capdock")){de.style.top="",(S.classList.contains("fs")||S.classList.contains("cfs"))&&Math.abs(de.offsetHeight+16-(S._capH||0))>2&&kn();return}let c=Ee.domElement.clientWidth,p=Ee.domElement.clientHeight,M=parseFloat(Ee.domElement.style.marginLeft)||0,b=a.idx[Math.max(0,a.i-1)],E=a.idx[a.i],P=[];for(let F=b;F<=E;F+=Math.max(1,Math.floor((E-b)/12)))P.push(a.w.rp[F]);P.push(a.w.rp[E]);let L=P.map(F=>(Wh.set(ze(F[0]),Q(F[0],F[1])+2,ke(F[1])).project(oe),[M+(Wh.x*.5+.5)*c,(-Wh.y*.5+.5)*p])),N=de.offsetWidth,I=de.offsetHeight,D=S.clientWidth,B=S.clientHeight,H=18,G=[[M+12,44],[M+12,B-I-12],[D-N-12,B-I-12],[D-N-12,44]],V=G[0],Z=1e9;G.forEach(([F,it])=>{let tt=L.filter(([ht,W])=>ht>F-H&&ht<F+N+H&&W>it-H&&W<it+I+H).length;tt<Z&&(Z=tt,V=[F,it])}),de.style.left=Math.max(M+4,V[0])+"px",de.style.right="auto",de.style.top=Math.max(4,V[1])+"px"}let ta=null;function p0(){!t.card||ta||(ta={fs:!S.classList.contains("fs"),leg:!$n.classList.contains("shut"),z:Be.enableZoom,p:Be.enablePan},ta.fs&&(Dh(),S.classList.add("fs"),document.documentElement.style.overflow="hidden"),S.classList.add("console"),$n.classList.add("shut"),ki.textContent="Legend",Be.enableZoom=!1,Be.enablePan=!1,gi=!1,kn())}function m0(){if(!ta)return;let a=ta;ta=null,S.classList.remove("console"),Be.enableZoom=a.z,Be.enablePan=a.p,Er.classList.remove("on"),a.leg&&($n.classList.remove("shut"),ki.textContent="Hide legend"),a.fs&&(S.classList.remove("fs"),document.documentElement.style.overflow="",mi.textContent="Full screen"),gi=!1,kn()}function af(a){wn&&Sr(),a=a||Wa||"A";let c=jd(a);if(!c)return;if(t.onWalkStart)try{t.onWalkStart(a,c.names.map((b,E)=>E?Gh(c,E):null))}catch{}let p=jd(a)||c;mn=p,S.classList.add("walking"),un=null,ns(),p0(),Object.keys(ms).forEach(b=>{let E=ms[b];E.mat.opacity=b===p.k?.22:.06,E.edge&&(E.edge.material.opacity=b===p.k?.15:.05),E.shell&&(E.shell.opacity=.05),(E.nums||[]).forEach(P=>{P.hid=!0}),E.badges.forEach(P=>{P.el.style.opacity=.2})}),p.ncl&&c0(p);let M=0;if(t.onAhead)try{let b=t.onAhead(0,!0);M=b?b.names&&b.names.length?b.names.length:1:0}catch{M=0}p.na=M,xn.min=0,xn.max=String(p.st.length-1+M),d0(p),kn(),Ys(0)}Be.addEventListener("end",()=>{mn&&Xh()});function ys(){if(mn){for(fl(!1),mn=null,ef(0),zh();qs.children.length;)qs.children.pop().geometry.dispose();if(jr.forEach(a=>{a.hid=!0,a.el.style.display="none"}),jr=[],qa(null),S.classList.remove("walking"),de.style.display="none",f0(),de.innerHTML="",de.style.top="",de.style.right="",Lh(),Zh(),t.onWalk)try{t.onWalk(null)}catch{}m0(),Qe=!0}}let Ka=document.createElement("div");Ka.className="walkbar";let Ja=document.createElement("button"),Zs=document.createElement("button"),Ks=document.createElement("button"),ea=document.createElement("button"),Js=document.createElement("button");Ja.className="bt wpl",Zs.className="bt",ea.className="bt wend",Ks.className="bt wnx",Js.className="bt wnts",Zs.textContent="\u2039 Back",Ks.textContent="Next \u203A",ea.textContent="\u2715",ea.title="End the walk (Esc)",ea.setAttribute("aria-label","End the walk"),Js.textContent="The notes here",[Zs,Ks,ea,Js].forEach(a=>{a.type="button",Ka.appendChild(a)}),Ja.type="button";let xn=document.createElement("input");xn.type="range",xn.className="wsld",xn.step="1",xn.min="0",xn.max="2",xn.value="0",xn.setAttribute("aria-label","Move along the pathway"),Ka.insertBefore(xn,Zs);let qh=0,Yh=!1;function of(a){Yh=!0,xn.value=String(a);let c=(a-+xn.min)/Math.max(1,+xn.max-+xn.min);xn.style.setProperty("--p",(100*c).toFixed(1)+"%"),Yh=!1}function g0(){qh=0;let a=mn;if(!a)return;let c=+xn.value,p=a.st.length;if(c<=p-1)(a.ah||a.i!==c)&&Ys(c);else{let M=c-p;(!a.ah||a.ah.step!==M)&&Qr(M)}}xn.addEventListener("input",a=>{a.stopPropagation(),!Yh&&(xn.style.setProperty("--p",(100*(+xn.value-+xn.min)/Math.max(1,+xn.max-+xn.min)).toFixed(1)+"%"),qh||(qh=requestAnimationFrame(g0)))}),["pointerdown","click","keydown"].forEach(a=>xn.addEventListener(a,c=>c.stopPropagation()));function lf(a){(Ka.parentNode!==de||!de.querySelector(":scope > .wrow"))&&(de.innerHTML='<div class="wk"></div><div class="ta"></div><div class="wrow"><div class="tx"></div><div class="wbk"></div></div>',de.appendChild(Ka)),de.querySelector(".wk").innerHTML="",de.querySelector(".ta").textContent="",de.querySelector(".tx").innerHTML="",de.querySelector(".wbk").innerHTML="",de.querySelectorAll(".tx, .wbk").forEach(c=>c.classList.toggle("wah",a))}let $s=!1,$a=null,wr=document.createElement("div");wr.className="wplb",wr.innerHTML="<i></i>";function cf(a){let c=wr.firstChild;if(c.style.transition="none",c.style.width="0%",!a){wr.style.display="none";return}wr.parentNode!==de&&de.appendChild(wr),wr.style.display="block",c.offsetWidth,c.style.transition="width "+a+"ms linear",c.style.width="100%"}function fl(a){$s=!!a,clearTimeout($a),$a=null,cf(0),Ja.textContent=$s?"\u275A\u275A Pause":"\u25B6 Play",Ja.title=$s?"Pause the walk":"Play the walk on its own",S.classList.toggle("wplaying",$s)}function x0(){if(clearTimeout($a),$a=null,!$s||!mn)return;let a=mn;if(a.ah&&!(a.ah.max&&a.ah.step<a.ah.max)){fl(!1);return}let c=de.querySelector(".tx"),p=c?c.textContent.length:300,M=Math.min(14e3,5e3+p*12);cf(M),$a=setTimeout(()=>{$s&&mn===a&&Ks.onclick({stopPropagation(){}})},M)}Ja.onclick=a=>{a.stopPropagation(),mn&&(fl(!$s),$s&&x0())},fl(!1),Zs.onclick=a=>{a.stopPropagation();let c=mn;c&&(c.ah?c.ah.max&&c.ah.step>c.ah.min?Qr(c.ah.step-1):Ys(c.st.length-1):Ys(c.i-1))},Ks.onclick=a=>{a.stopPropagation();let c=mn;c&&(c.ah?c.ah.max&&c.ah.step<c.ah.max?Qr(c.ah.step+1):ys():c.i>=c.st.length-1?t.onAhead?Qr(0):ys():Ys(c.i+1))},ea.onclick=a=>{a.stopPropagation(),ys()},Js.onclick=a=>{a.stopPropagation();let c=Er.classList.toggle("on");Js.textContent=c?"Hide the notes":"The notes here"};let ja=document.createElement("div");ja.className="wad",ja.innerHTML='<span class="wadt">See the dynamics of change in action</span>',S.appendChild(ja);let Tr=document.createElement("button");Tr.type="button",Tr.className="bt wgo",Tr.style.position="static",Tr.textContent="Walk through it and look ahead",ja.appendChild(Tr);function Zh(){let a=Wa||"A",c=ms[a]&&ms[a].stops&&ms[a].stops.length>=3;ja.style.display=t.card&&c?"":"none",Tr.title="Pathway "+a+", stop by stop, then what the landscape may be disposed to do if it is followed to the end"}Tr.onclick=a=>{a.stopPropagation(),mn?ys():af()},document.addEventListener("keydown",a=>{!mn||!i.isConnected||a.target!==xn&&(a.key==="ArrowRight"?(a.preventDefault(),Ks.onclick(a)):a.key==="ArrowLeft"?(a.preventDefault(),Zs.onclick(a)):a.key==="Escape"&&ys())}),Zh(),jn.onclick=a=>{a.stopPropagation(),kh()},Kr.onclick=a=>{a.stopPropagation(),Sr()},S.addEventListener("pointerdown",a=>{wn&&!(a.target.closest&&a.target.closest(".bt,.grfs"))&&Kd()}),ll.onclick=()=>{wn&&Sr(),gi=!1,br()},mi.onclick=()=>{let a=!S.classList.contains("fs");a&&Dh(),gi=!1,S.classList.toggle("fs",a),t.onFs&&t.onFs(a,S),mi.textContent=a?"Close full screen":"Full screen",document.documentElement.style.overflow=a?"hidden":"",kn()};let hf=a=>{if(a.key!=="Escape")return;wn?Sr():S.classList.contains("fs")&&mi.onclick();let c=S.classList.contains("fs");mi.textContent==="Close full screen"!==c&&(mi.textContent=c?"Close full screen":"Full screen",c||(document.documentElement.style.overflow=""),gi=!1,kn())};document.addEventListener("keydown",hf);let Qe=!0,Ar=!0,uf=0,Kh=!1;var Qa=!1,df=0,zi=null;function pl(){zi&&(zi.el.remove(),zi=null)}function kn(){let a=S.classList.contains("fs"),c=a?window.innerWidth:S.clientWidth;if(!c)return;let p=t.card&&i.closest(".gtfs-on"),M=(a||p)&&S.classList.contains("capdock"),b=a?window.innerHeight:Math.round(p?Math.max(M?520:420,window.innerHeight*(M?1:.78)-(M?72:0)):Math.max(c<480&&!t.card?240:300,Math.min(t.card?520:620,c*(t.card?.62:.56))));S.classList.toggle("cfs",!!p),p&&Dh(),A.style.display=O.style.display=p?"none":"";let E=(a||p)&&!$n.classList.contains("shut")?Math.min(340,Math.round(c*.86)):0,P=Math.max(200,c-E);typeof de<"u"&&(de.style.right=M?"12px":de.style.right);let L=M&&typeof de<"u"?de.offsetHeight+16:0,N=Math.max(240,b-L-(L&&Ee.domElement.offsetTop||0));S._capH=L,S.style.height=a?"":b+"px",Ee.setSize(P,N),Ee.domElement.style.marginLeft=E+"px",_.style.left=E+"px",x.style.left=E+6+"px",typeof de<"u"&&(de.style.left=E+12+"px"),typeof is<"u"&&(is.style.left=E+P/2+"px",is.style.bottom=L?L+14+"px":"");let I=S.querySelector(".fslay");I&&(I.style.left=E+12+"px",I.style.maxWidth=Math.max(220,P*.62)+"px"),oe.aspect=P/N,oe.fov=30,oe.updateProjectionMatrix(),uf=c,typeof br=="function"&&!gi&&br(),Qe=!0}let ml=window.ResizeObserver?new ResizeObserver(kn):null;ml&&ml.observe(S),window.addEventListener("resize",kn);let gi=!1;Be.addEventListener("start",()=>{gi=!0,pl()}),Be.addEventListener("change",()=>{Qe=!0,un||(Bn.style.display="none")});let gl=new Y,ss=new Y,Jh=new Y;function xl(){let a=Ee.domElement.clientWidth,c=Ee.domElement.clientHeight,p=[],M=[],b=new Y(0,1,0).applyQuaternion(oe.quaternion);Ke.forEach(I=>{if(!I.head||I.hid||I.off||(ss.copy(I.head).project(oe),ss.z>1))return;Jh.copy(I.head).addScaledVector(b,2.8).project(oe);let D=1.5*Math.max(3,Math.hypot((Jh.x-ss.x)*.5*a,(Jh.y-ss.y)*.5*c));M.push({o:I,x:(ss.x*.5+.5)*a,y:(-ss.y*.5+.5)*c,r:D})});let E=[];Rn.forEach(I=>{ss.copy(I).project(oe),ss.z<=1&&E.push([(ss.x*.5+.5)*a,(-ss.y*.5+.5)*c])});let P=(I,D,B,H,G)=>{if(I.el.textContent==="GOAL")return 0;let V=0;for(let Z of E)Z[0]>D-3&&Z[0]<D+H+3&&Z[1]>B-3&&Z[1]<B+G+3&&(V+=30);return V},L=(I,D,B,H)=>{let G=0;for(let V of p)I<V[0]+V[2]&&I+B>V[0]&&D<V[1]+V[3]&&D+H>V[1]&&(G+=Math.min(I+B,V[0]+V[2])-Math.max(I,V[0])+1);return G},N=(I,D,B,H,G)=>{let V=0;if(!I.isN)return 0;for(let Z of M){if(Z.o===I)continue;let F=Math.max(D,Math.min(Z.x,D+H)),it=Math.max(B,Math.min(Z.y,B+G));(F-Z.x)**2+(it-Z.y)**2<(Z.r+1)**2&&(V+=40+Z.r)}return V};Ke.map(I=>(gl.copy(I.v).project(oe),I.sx=(gl.x*.5+.5)*a,I.sy=(-gl.y*.5+.5)*c,{o:I,x:I.sx+(I.rt&&a<560?-(I.el.offsetWidth||0)-6:I.ax)-(I.cen?(I.el.offsetWidth||0)/2:0),y:I.sy+I.ay,off:gl.z>1})).sort((I,D)=>D.o.pri-I.o.pri||I.o.sy-D.o.sy).forEach(I=>{let D=I.o,B=/\bside\b/.test(D.el.className);if(D.hid||I.off||!B&&(I.x<-24||I.x>a+24||I.y<-24||I.y>c+24)){D.el.style.display="none",D.ld&&(D.ld.style.display="none");return}D.el.style.display="";let H=D.el.offsetWidth||30,G=D.el.offsetHeight||16,V=I.x,Z=I.y;if(!/\bside\b/.test(D.el.className)&&(L(V,Z,H,G)||N(D,V,Z,H,G)||P(D,V,Z,H,G))){let W=D.sx,at=D.sy,st=4,lt=[];[0,1,2,3].forEach(Et=>{let yt=Et*(G+2);lt.push([I.x,I.y-yt-0],[W+st+yt,at-G/2],[W-st-H-yt,at-G/2],[W-H/2,at-st-G-yt],[W-H/2,at+st+yt],[W+st+yt*.7,at-st-G-yt*.7],[W-st-H-yt*.7,at-st-G-yt*.7],[W+st+yt*.7,at+st+yt*.7],[W-st-H-yt*.7,at+st+yt*.7])});let gt=null,Tt=1e9;for(let Et=0;Et<lt.length;Et++){let[yt,Lt]=lt[Et];if(yt<2||yt+H>a-2||Lt<2||Lt+G>c-2)continue;let It=L(yt,Lt,H,G)*20+N(D,yt,Lt,H,G)*20+P(D,yt,Lt,H,G)*20+Et;if(It<Tt&&(Tt=It,gt=lt[Et]),It===Et)break}gt&&(V=gt[0],Z=gt[1])}if(D.isN){let W=oe.position.distanceTo(D.v),at=oe.position.distanceTo(Be.target),st=Math.max(0,Math.min(1,(W-at*.95)/(at*.4))),lt=(1-.35*st).toFixed(2);D.el.style.filter=lt==="1.00"?"":"opacity("+lt+")"}V=Math.max(2,Math.min(a-H-2,V)),B&&(Z=Math.max(2,Math.min(c-G-2-0,Z))),B&&a<560?p.push([V-8,Z-6,H+16,G+12]):p.push([V,Z,H,G]),D.el.style.transform=`translate(${V.toFixed(1)}px,${Z.toFixed(1)}px)`;let F=Math.max(V,Math.min(D.sx,V+H)),it=Math.max(Z,Math.min(D.sy,Z+G)),tt=Math.hypot(F-D.sx,it-D.sy);if(Math.hypot(V-I.x,Z-I.y)>3&&tt>7&&!B){D.ld||(D.ld=document.createElement("div"),D.ld.className="ldr",_.insertBefore(D.ld,_.firstChild));let W=3.5,at=tt-W;D.ld.style.display="block",D.ld.style.width=at.toFixed(1)+"px";let st=Math.atan2(it-D.sy,F-D.sx);D.ld.style.transform=`translate(${(D.sx+Math.cos(st)*W).toFixed(1)}px,${(D.sy+Math.sin(st)*W).toFixed(1)}px) rotate(${st.toFixed(3)}rad)`,D.ld.style.opacity=D.el.style.opacity||""}else D.ld&&(D.ld.style.display="none")})}let js=null,Rr=null,Qs=null,$h={};t.notes.forEach(a=>{$h[a.k]=a.e});let tr=[];function _0(){if(Ar){if(!i.isConnected){ff();return}{let a=performance.now();Be.dampingFactor=Math.min(.6,1-Math.pow(.95,Math.min(400,a-(df||a))/16.7))||.05,df=a}wn?l0(performance.now()):Be.update(),Rr&&pf(performance.now()),Qs&&b0(performance.now()),tr.fade&&tr.fade(performance.now()),!!(t.card&&i.closest(".gtfs-on"))!==Kh&&(Qe=!0);{let a=de.style.display==="block"||S.classList.contains("walking");if(a!==S.classList.contains("capdock")&&(S.classList.toggle("capdock",a),de.style.top=de.style.right="",kn(),a&&kn(),Qe=!0),a&&(S.classList.contains("fs")||S.classList.contains("cfs"))&&Math.abs(de.offsetHeight+16-(S._capH||0))>2&&(kn(),Qe=!0),a){let c=de.querySelector(".wk .at"),p=de.querySelector(".wk");c&&p&&p._at!==c&&(p._at=c,p.scrollLeft=Math.max(0,c.offsetLeft-p.clientWidth/2))}}if(Qe&&S.clientWidth){if(qn.forEach(a=>a.rim&&a.rim.quaternion.copy(oe.quaternion)),(S.clientWidth!==uf||!!(t.card&&i.closest(".gtfs-on"))!==Kh)&&!S.classList.contains("fs")&&(Kh=!!(t.card&&i.closest(".gtfs-on")),kn()),es(),xl(),Qe=Qa=!1,zi){let a=performance.now();zi.t?++zi.n>4&&a>zi.t&&pl():zi.t=a+700}}else Qa&&(Qa=!1,xl());$r&&t0(),requestAnimationFrame(_0)}}function ff(){if(Ar){Ar=!1,ml&&ml.disconnect(),window.removeEventListener("resize",kn),["pointerup","pointercancel"].forEach(a=>window.removeEventListener(a,Fd,!0)),document.removeEventListener("keydown",hf),document.removeEventListener("click",Dd,!0),Ee.dispose();try{Ee.forceContextLoss()}catch{}}}await e("rest",0),kn(),br(),await e("done",1);let er=null;function y0(a){if(er&&(ue.remove(er),er.material.alphaMap.dispose(),er.material.dispose(),er=null),Qe=!0,a==null||a<0||a>=St)return;let c=document.createElement("canvas");c.width=Ft.w,c.height=Ft.h;let p=c.getContext("2d"),M=p.createImageData(Ft.w,Ft.h);for(let P=0;P<Ft.h;P++)for(let L=0;L<Ft.w;L++){let N=(P*Ft.w+L)*(St+3),I=Qt(.2,.5,Ft.a[N+a])*Qt(.1,.4,Ft.a[N+St])+(a===se?Ft.a[N+St+2]:0),D=(P*Ft.w+L)*4;M.data[D]=M.data[D+1]=M.data[D+2]=Math.round(255*(1-Math.min(1,I))),M.data[D+3]=255}p.putImageData(M,0,0);let b=new Ai(c),E=new oi({color:855309,transparent:!0,opacity:.62,alphaMap:b,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});er=new Me(ci,E),er.renderOrder=1,ue.add(er)}let _l=(a,c,p)=>{let M=Math.max(0,Math.min(Ut-1.001,c/h*(Ut-1))),b=Math.max(0,Math.min(pe-1.001,p/u*(pe-1))),E=M|0,P=b|0,L=M-E,N=b-P,I=(D,B)=>a[B*Ut+D];return I(E,P)*(1-L)*(1-N)+I(E+1,P)*L*(1-N)+I(E,P+1)*(1-L)*N+I(E+1,P+1)*L*N};function pf(a){let c=Rr;if(!c)return;let p=c.dur?Yd(Math.min(1,(a-c.t0)/c.dur)):1,M=p-c.f;c.f=p;for(let b=0;b<Ut*pe;b++)Ga.setY(b,c.old[b]+(U[b]-c.old[b])*p);Ga.needsUpdate=!0,ci.computeVertexNormals(),c.ops.forEach(b=>b(M)),Qe=!0,p>=1&&(Rr=null,ci.computeBoundingSphere(),ci.computeBoundingBox(),c.walls.forEach(b=>{b.geometry.dispose(),b.geometry=me(b.userData.wall)}),c.done())}function v0(a){if(tr.splice(0).forEach(G=>{ue.remove(G),G.material.alphaMap.dispose(),G.material.dispose()}),!a)return;let c=240,p=Math.max(2,Math.round(c*u/h)),M=new Float32Array(c*p);for(let G=0;G<p;G++)for(let V=0;V<c;V++)M[G*c+V]=a(V/(c-1)*h,G/(p-1)*u);let b=new Float32Array(M.length);for(let G=0;G<p;G++)for(let V=0;V<c;V++){let Z=0,F=0;for(let it=-2;it<=2;it++)for(let tt=-2;tt<=2;tt++){let ht=V+tt,W=G+it;ht>=0&&W>=0&&ht<c&&W<p&&(Z+=M[W*c+ht],F++)}b[G*c+V]=Z/F}let E=!1,P=G=>{let V=document.createElement("canvas");V.width=c,V.height=p;let Z=V.getContext("2d"),F=Z.createImageData(c,p);for(let it=0;it<b.length;it++){let tt=Math.round(255*Math.max(0,Math.min(1,G(b[it]))));F.data[4*it]=F.data[4*it+1]=F.data[4*it+2]=tt,F.data[4*it+3]=255,b[it]>.5&&(E=!0)}return Z.putImageData(F,0,0),new Ai(V)},L=P(G=>1-Qt(.3,.55,G)),N=P(G=>1-Math.min(1,Math.abs(G-.45)/.07));if(!E){L.dispose(),N.dispose();return}let I=(G,V,Z)=>new oi({color:G,transparent:!0,opacity:0,alphaMap:V,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-Z,polygonOffsetUnits:-Z*2}),D=new Me(ci,I(855309,L,3)),B=new Me(ci,I(16777215,N,4));D.renderOrder=2,B.renderOrder=3,ue.add(D),ue.add(B),tr.push(D,B);let H=performance.now();tr.fade=G=>{let V=(G-H)/1e3,Z=V<.35?V/.35:V<2.2?1:Math.max(0,1-(V-2.2)/1.2);D.material.opacity=.5*Z,B.material.opacity=.95*Z,Qe=!0,Z<=0&&V>1&&(tr.fade=null,tr.splice(0).forEach(F=>{ue.remove(F),F.material.alphaMap.dispose(),F.material.dispose()}))}}function M0(a,c,p){Rr&&(Rr.dur=0,pf(performance.now()));let M=U,b=U,E=Ft.a;U=a.hGrid,a.EF&&a.EF.a.length===Ft.a.length&&(Ft.a=a.EF.a);let P=(F,it)=>_l(U,F+h/2,it+u/2)-_l(b,F+h/2,it+u/2),L=new Set,N=new nn,I=[],D=[];ue.traverse(F=>{if(!(F.isMesh||F.isLine||F.isPoints)||F.userData.fix||F.geometry===ci)return;if(F.userData.wall){D.push(F);return}if(F.isInstancedMesh){let W=[];for(let at=0;at<F.count;at++)F.getMatrixAt(at,N),W.push(P(N.elements[12],N.elements[14]));I.push(at=>{for(let st=0;st<F.count;st++)F.getMatrixAt(st,N),N.elements[13]+=W[st]*at,F.setMatrixAt(st,N);F.instanceMatrix.needsUpdate=!0});return}let it=F.position;if(F.geometry&&F.geometry.attributes.position&&it.lengthSq()<1e-9&&F.parent&&F.parent.position.lengthSq()<1e-9){if(L.has(F.geometry))return;L.add(F.geometry);let W=F.geometry.attributes.position,at=new Float32Array(W.count),st=!1;for(let lt=0;lt<W.count;lt++)at[lt]=P(W.getX(lt),W.getZ(lt)),Math.abs(at[lt])>1e-4&&(st=!0);st&&I.push(lt=>{for(let gt=0;gt<W.count;gt++)W.setY(gt,W.getY(gt)+at[gt]*lt);W.needsUpdate=!0,F.geometry.computeBoundingSphere()});return}let ht=P(it.x,it.z);Math.abs(ht)>1e-4&&I.push(W=>{it.y+=ht*W})}),Ke.forEach(F=>{if(F.el.classList.contains("side"))return;let it=P(F.v.x,F.v.z);Math.abs(it)>1e-4&&I.push(tt=>{F.v.y+=it*tt})});let B=[];(c.notes||[]).forEach(F=>{F.e!=null&&$h[F.k]!==F.e&&B.push(F),$h[F.k]=F.e}),Rr={t0:performance.now(),dur:700,f:0,old:M,ops:I,walls:D,done:()=>v0(p||!B.length?null:(F,it)=>{let tt=St+3,ht=(Math.round(it/u*(Ft.h-1))*Ft.w+Math.round(F/h*(Ft.w-1)))*tt,W=0;if(E!==Ft.a)for(let at=0;at<St;at++)W=Math.max(W,Math.abs(Ft.a[ht+at]-E[ht+at]));return Math.min(1,Math.abs(_l(U,F,it)-_l(b,F,it))/1.5+W*4)})},Qe=!0;let H={},G=[];(a.tiles||[]).concat(Qs?Qs.list.slice(Qs.i):[]).forEach(F=>{H[F.k]||(H[F.k]=1,G.push(F))});let V=B.length?B:c.notes.filter(F=>F.e!=null),Z=F=>{let it=1e9;return V.forEach(tt=>{it=Math.min(it,Math.hypot(tt.x-F.x,tt.y-F.y))}),it};G.forEach(F=>{F.d=Z(F)}),G.sort((F,it)=>F.d-it.d),Qs=G.length?{G:a,list:G,i:0,up:0}:null}function b0(a){let c=Qs;if(!c)return;let p=performance.now(),M=Math.min(400,Math.max(14,c.last?(a-c.last)*.6:14));for(c.last=a;c.i<c.list.length&&performance.now()-p<M;){try{c.G.paintTiles([c.list[c.i]])}catch{}c.i++}let b=c.i>=c.list.length;(b||a-c.up>140)&&(c.up=a,ps.needsUpdate=!0,Jn.normalMap&&(Jn.normalMap.needsUpdate=!0),Jn.userData.mt&&(Jn.userData.mt.needsUpdate=!0),Qe=!0),b&&(Qs=null)}function S0(a){return d||!Ar||!a?Promise.resolve(!1):new Promise(c=>{setTimeout(()=>{if(!Ar)return c(!1);let M=null;if(!js){let b=E=>{if(!E)return null;let P=document.createElement("canvas");return P.width=E.width,P.height=E.height,P.getContext("2d").drawImage(E,0,0),P};js={tcv:b(ps.image),ncv:Jn.normalMap?b(Jn.normalMap.image):null,mcv:Jn.userData.mt?b(Jn.userData.mt.image):null},ps.image=js.tcv,js.ncv&&(Jn.normalMap.image=js.ncv),js.mcv&&(Jn.userData.mt.image=js.mcv)}try{M=Hm(document.createElement("div"),Object.assign({},a,{dataView:t.dataView,__ground:1,__into:js,__prev:{hGrid:U,EF:Ft},__hneu:Pt}))}catch{M=null}if(!M||!M.hGrid||M.hGrid.length!==U.length)return c(!1);M0(M,a,a.__quick),c(!0)},30)})}function E0(a){Pn.forEach(c=>{let p=!a||c.q===a;c.st.visible=c.hd.visible=p,c.sp&&(c.sp.visible=p),c.lo.off=!p,c.lo.el.style.opacity=p?"":"0",c.lo.el.style.pointerEvents=p?"":"none"}),Qe=!0}let na=null,to=null;function w0(a){a&&a.print&&to==null?(to=$n.classList.contains("shut")?1:0,$n.classList.add("shut"),gi=!0,kn()):!a&&to!=null&&(to||$n.classList.remove("shut"),to=null,kn()),hi.forEach(P=>{P.visible=!(a&&a.print)}),Ce.visible=!1,ut&&(ut.visible=!(a&&a.noref));{let P=a&&a.zoom||1;oe.zoom!==P&&(oe.zoom=P,oe.updateProjectionMatrix())}if(!a){na&&(ue.background=na,na=null),Yr=!1,br(),gi=!1;return}gi=!0,Yr=!!a.bg,na=na||ue.background,ue.background=a.bg?new Ne(a.bg):na;let c=(a.az||0)*Math.PI/180,p=(a.el||41.3)*Math.PI/180,M=new Y(Math.sin(c)*Math.cos(p),Math.sin(p),Math.cos(c)*Math.cos(p)),b=Math.tan(oe.fov*Math.PI/360),E=(P,L)=>{oe.position.copy(P).addScaledVector(M,L),Be.target.copy(P),oe.lookAt(P),oe.updateMatrixWorld()};if(a.at){let P=a.at[0],L=a.at[1];E(new Y(ze(P),Q(P,L),ke(L)),Math.max(Be.minDistance,(a.span||190)/2/(b*oe.aspect)))}else{let P=new Y(0,(q+Ws)/2,0),L=440,N=a.bg?[]:ul.slice();if(a.bg&&a.band){[-h/2,h/2].forEach(I=>[-u/2,u/2].forEach(D=>N.push(new Y(I,q,D))));for(let I=0;I<=12;I++)[[I/12*h,0],[I/12*h,u],[0,I/12*u],[h,I/12*u]].forEach(D=>N.push(new Y(ze(D[0]),Q(D[0],D[1])+11,ke(D[1]))));[t.START,t.GOAL].forEach(I=>N.push(new Y(ze(I.x),Q(I.x,I.y)+40,ke(I.y))))}if(a.bg)for(let I=0;I<=12;I++)[[I/12*h,0],[I/12*h,u/2],[I/12*h,u],[0,I/12*u],[h,I/12*u]].forEach(D=>N.push(new Y(ze(D[0]),Q(D[0],D[1])+(D[1]?0:10),ke(D[1]))));for(let I=1;I<16;I++)for(let D=1;D<12;D++){let B=I/16*h,H=D/12*u;N.push(new Y(ze(B),Q(B,H),ke(H)))}for(let I=0;I<8;I++){E(P,L);let D=9,B=-9,H=9,G=-9;N.forEach(F=>{let it=F.clone().project(oe);D=Math.min(D,it.x),B=Math.max(B,it.x),H=Math.min(H,it.y),G=Math.max(G,it.y)});let V=new Y(0,1,0).applyQuaternion(oe.quaternion),Z=new Y(1,0,0).applyQuaternion(oe.quaternion);P.add(V.multiplyScalar((H+G)/2*b*L)).add(Z.multiplyScalar((D+B)/2*b*L*oe.aspect)),L*=Math.max(B-D,(G-H)/(a.band||1))/2/.96}E(P,L)}Be.update(),Qe=!0}function T0(){let a=t.notes.map(E=>[E.x,E.y,1]).concat([[t.GOAL.x,t.GOAL.y,Math.max(4,t.notes.length/5)]]),c=null,p=46*Math.PI/180,M=Math.tan(p),b=Math.max(1,Ws-w);for(let E=0;E<360;E+=15){if(Math.abs(Math.sin(E*Math.PI/180))>.51)continue;let P=E*Math.PI/180,L=Math.sin(P),N=Math.cos(P),I=0,D=0,B=0,H=0;a.forEach(V=>{D+=V[2];let Z=Q(V[0],V[1])+5;for(let F=4;F<420;F+=4){let it=V[0]+L*F,tt=V[1]+N*F;if(it<0||tt<0||it>h||tt>u)break;if(Q(it,tt)>Z+F*M)return}I+=V[2]});for(let V=-1;V<=1;V+=.05){let Z=h/2+N*V*h/2,F=u/2-L*V*u/2;for(;Z>=0&&F>=0&&Z<=h&&F<=u;Z+=L*3,F+=N*3);B+=Q(Math.max(0,Math.min(h,Z)),Math.max(0,Math.min(u,F)))-w,H++}let G=I/D-.75*B/H/b-.4*Math.abs(L)-4e-4*Math.min(E,360-E);(!c||G>c.sc)&&(c={sc:G,az:E,seen:I/D})}return c}function A0(){if(d)return[];let a=4,c=oe.position.x+h/2,p=oe.position.z+u/2,M=oe.position.y,b=(W,at)=>{let st=Math.max(0,Math.min(Ft.w-1,Math.round(W/h*(Ft.w-1)))),lt=Math.max(0,Math.min(Ft.h-1,Math.round(at/u*(Ft.h-1)))),gt=(lt*Ft.w+st)*(St+3);return{p:Tt=>Ft.a[gt+Tt],st:Ft.a[gt+St],gap:Ft.a[gt+St+1],rb:Ft.a[gt+St+2]}},E=(W,at)=>Math.hypot(Q(W+2,at)-Q(W-2,at),Q(W,at+2)-Q(W,at-2))/4,P=(W,at)=>{let st=0,lt=0;for(let gt=-1;gt<=1;gt++)for(let Tt=-1;Tt<=1;Tt++)st+=Q(W+gt*5,at+Tt*5),lt++;return st/lt},L=(W,at)=>{let st=Q(W,at)+1.2,lt=c-W,gt=p-at,Tt=Math.hypot(lt,gt),Et=lt/Tt,yt=gt/Tt,Lt=(M-st)/Tt;if((Q(W+Et*3,at+yt*3)-Q(W,at))/3>Lt*.8)return 0;for(let It=3;It<Tt;It+=3){let ce=W+Et*It,xe=at+yt*It;if(ce<0||xe<0||ce>h||xe>u)return 1;if(Q(ce,xe)>st+It*Lt)return 0}return 1},N=(W,at,st,lt)=>{let gt=0,Tt=0;for(let Et=-2;Et<=2;Et++)for(let yt=-2;yt<=2;yt++){let Lt=W+Et*st/2,It=at+yt*st/2;if(Lt<0||It<0||Lt>h||It>u){Tt++;continue}gt+=lt(Lt,It),Tt++}return gt/Tt},I=Math.max(1,Ws-w),D=[],B=[[t.GOAL.x,t.GOAL.y,34],[t.START.x,t.START.y,20]],H=(W,at)=>{let st=Math.hypot(c-W,p-at),lt=(c-W)/st,gt=(p-at)/st;return!mt.some(Tt=>{let Et=Tt[0]-W,yt=Tt[1]-at,Lt=Et*lt+yt*gt;return Lt>-4&&Lt<15&&Math.abs(Et*gt-yt*lt)<4.5})},G=(W,at,st,lt)=>{let gt=D.length;W!=="hinter"&&V(W,(Tt,Et)=>{let yt=at(Tt,Et);return yt>st&&H(Tt,Et)?yt:0},st,lt),D.length===gt&&V(W,at,st,lt)},V=(W,at,st,lt)=>{let gt=null;for(let Tt=14;Tt<=u-12;Tt+=a)for(let Et=14;Et<=h-14;Et+=a){if(B.some(It=>Math.hypot(It[0]-Et,It[1]-Tt)<It[2]))continue;let yt=at(Et,Tt);if(!(yt>st))continue;let Lt=yt*(.3+.7*Qt(8,40,Math.min(Et,Tt,h-Et,u-Tt)));gt&&Lt<=gt.v||L(Et,Tt)&&N(Et,Tt,lt||8,L)>(lt?.75:.6)&&(gt={v:Lt,x:Et,y:Tt})}gt&&(D.push({k:W,at:[gt.x,gt.y],v:gt.v}),B.push([gt.x,gt.y,24]))},Z=W=>Gt.indexOf(W),F=(W,at,st)=>{let lt=b(W,at);return lt.p(st)>.6&&lt.st>.35?1:0},it=(W,at,st,lt)=>{let gt=Z(W);return gt<0?()=>0:(Tt,Et)=>F(Tt,Et,gt)&&N(Tt,Et,lt||9,(yt,Lt)=>F(yt,Lt,gt))>=(st||.55)?(at?(Ws-P(Tt,Et))/I:(P(Tt,Et)-w)/I)+.2:0},tt=(W,at,st)=>{for(let lt of[1,0])for(let[gt,Tt]of[[.9,16],[.95,9],[.75,9],[.55,9]]){let Et=at(gt,Tt);if(G(W,(yt,Lt)=>!lt||yt>34&&Lt>30&&yt<h-34&&Lt<u-36?Et(yt,Lt):0,.2,st),D.some(yt=>yt.k===W))return}},ht=(W,at)=>{let st=P(W,at),lt=0;for(let gt=0;gt<8;gt++){let Tt=W+Math.cos(gt*Math.PI/4)*20,Et=at+Math.sin(gt*Math.PI/4)*20;Tt>0&&Et>0&&Tt<h&&Et<u&&Q(Tt,Et)>st+2&&lt++}return lt/8};G("rock",(W,at)=>N(W,at,6,(st,lt)=>b(st,lt).gap>.5?1:0),.3),se>=0&&G("ridge",(W,at)=>{let st=N(W,at,6,(lt,gt)=>b(lt,gt).rb>.6?1:0);return st>=.6?st+(P(W,at)-w)/I*.2:0},.5),se>=0&&!D.some(W=>W.k==="ridge")&&G("ridge",it(1,0),.2),tt("hole",(W,at)=>it(4,1,W,at),12),tt("raised",(W,at)=>it(0,0,W,at)),tt("hollow",(W,at)=>{let st=it(2,1,W,at),lt=it(3,1,W,at);return(gt,Tt)=>{let Et=Math.max(st(gt,Tt),lt(gt,Tt));return Et?Et*(.4+.6*ht(gt,Tt)):0}},16),G("canyon",(W,at)=>{let st=P(W,at),lt=0;for(let gt=0;gt<8;gt++){let Tt=gt*Math.PI/8,Et=Math.cos(Tt),yt=Math.sin(Tt),Lt=zt=>{let Nt=-1e9;for(let ve=8;ve<=24;ve+=4){let Ie=W+Et*ve*zt,Ye=at+yt*ve*zt;if(Ie<0||Ye<0||Ie>h||Ye>u)break;Nt=Math.max(Nt,Q(Ie,Ye))}return Nt-st},It=Math.min(Lt(1),Lt(-1));if(It<5)continue;let ce=0,xe=0;for(let zt of[-28,-21,-14,-7,7,14,21,28]){let Nt=W-yt*zt,ve=at+Et*zt,Ie=Nt<0||ve<0||Nt>h||ve>u?12:Q(Nt,ve)-st;ce=Math.max(ce,Ie),xe=Math.max(xe,-Ie)}lt=Math.max(lt,It-ce*1.2-Math.max(0,xe-16)*.8)}return lt},7);{let W=lt=>(gt,Tt)=>N(gt,Tt,8,(Et,yt)=>{let Lt=b(Et,yt),It=E(Et,yt);return Lt.st<lt&&Lt.gap<.1&&Lt.rb<.1&&It>(lt>.22?.45:.55)?1:0}),at=B[0][2],st=(lt,gt)=>{let Tt=(Et,yt)=>H(Et,yt)?lt(Et,yt):0;D.some(Et=>Et.k==="scree")||V("scree",Tt,gt)};st(W(.22),.5),B[0][2]=25,st(W(.22),.35),st(W(.34),.5),st(W(.34),.3),B[0][2]=at,D.some(lt=>lt.k==="scree")||V("scree",W(.22),.5)}return G("hinter",(W,at)=>{let st=N(W,at,14,(lt,gt)=>b(lt,gt).st<.04&&dt(lt,gt)>v&&E(lt,gt)<.5?1:0);return st>=.7?st+Math.min(1,dt(W,at)/80)*.5:0},.6),D.forEach(W=>{let at=/hole|hollow|canyon/.test(W.k),st=(lt,gt,Tt)=>Math.max(gt,Math.min(Tt,lt));W.el=W.k==="canyon"?58:at?46:36,W.aim=[st(W.at[0],48,h-48),st(W.at[1],at?40:44,u-(at?44:50))]}),D}function R0(a){return oe.updateMatrixWorld(),a.map(c=>{let p=new Y(ze(c[0]),Q(c[0],c[1])+(c[2]||0),ke(c[1])).project(oe);return[(p.x+1)/2,(1-p.y)/2]})}let eo=null;function mf(a,c,p){if(!eo){let tt=[];ue.traverse(at=>{at.isLight&&at!==Xn&&tt.push(at)}),tt.forEach(at=>{at.visible=!1}),ue.environment=null;let ht=new kr(14673646,11569768,.24);ue.add(ht);let W=eo=new Hr(16777215,1);W.castShadow=!0,W.shadow.mapSize.set(2048,2048),Object.assign(W.shadow.camera,{left:-230,right:230,top:230,bottom:-230,near:10,far:1e3}),W.shadow.bias=-8e-4,W.shadow.normalBias=.35,ue.add(W),Xn.shadow.bias=-4e-4,Xn.shadow.normalBias=.14,Xn.intensity=window.__SUN||4.1,eo.S0=Xn.position.clone()}let M=eo,b=eo.S0,E=Ee.getContext(),P=!(E.getExtension("EXT_color_buffer_float")&&E.getExtension("EXT_float_blend")),L=P?new Float32Array(65536):null;if(P)for(let tt=0;tt<65536;tt++)L[tt]=To.fromHalfFloat(tt);let N=P?new Uint16Array(4):new Float32Array(4),I=new di(a,c,{type:P?Pi:fi,samples:0}),D=P?new Uint16Array(a*c*4):new Float32Array(a*c*4),B=new Float32Array(a*c*4),H=ue.background;ue.background=null,Ee.setClearColor(0,0);let G=oe.aspect,V=H&&H.isColor?H.getHex(en):16777215,Z=[V>>16,V>>8&255,V&255];oe.aspect=a/c,oe.updateProjectionMatrix(),Ui.n.value=1e5,Ui.f.value=2e5;let F=tt=>{let ht=0,W=.5;for(;tt;)ht+=W*(tt&1),tt>>=1,W/=2;return ht},it=tt=>{let ht=0,W=1/3;for(;tt;)ht+=W*(tt%3),tt=tt/3|0,W/=3;return ht};window.__st={i:0,N:p,half:P,step(){let tt=performance.now(),ht=this.i++,W=(ht+.5)/p,at=F(ht)*6.28318,st=Math.sqrt(W),lt=Math.sqrt(1-W);M.position.set(st*Math.cos(at)*500,Math.max(.06,lt)*500,st*Math.sin(at)*500);let gt=Math.pow(lt,.7);M.color.setRGB(.98-.36*gt,.96-.2*gt,.92+.08*gt),M.intensity=(window.__SKY||1.35)*1.5*1.2;let Tt=it(ht+1)*6.28318,Et=Math.sqrt(F(ht+1))*9;Xn.position.set(b.x+Math.cos(Tt)*Et,b.y+Math.sin(Tt)*Et,b.z-Math.sin(Tt)*Et*.6),oe.setViewOffset(a,c,F(ht+1)-.5,it(ht+1)-.5,a,c),Ee.setRenderTarget(I),Ee.clear(),Ee.render(ue,oe),Ee.readRenderTargetPixels(I,0,0,1,1,N);let yt=performance.now();if(Ee.readRenderTargetPixels(I,0,0,a,c,D),Ee.setRenderTarget(null),P)for(let Lt=0;Lt<D.length;Lt++)B[Lt]+=L[D[Lt]];else for(let Lt=0;Lt<D.length;Lt++)B[Lt]+=D[Lt];return[yt-tt,performance.now()-yt]},end(){Xn.position.copy(b),oe.clearViewOffset(),oe.aspect=G,oe.updateProjectionMatrix(),ue.background=H,I.dispose()},async png(){let tt=this.i,ht=document.createElement("canvas");ht.width=a,ht.height=c;let W=ht.getContext("2d"),at=W.createImageData(a,c),st=at.data,lt=(window.__EX||1.3)/.6,gt=yt=>(yt*(yt+.0245786)-90537e-9)/(yt*(.983729*yt+.432951)+.238081),Tt=yt=>yt<=.0031308?yt*12.92:1.055*Math.pow(yt,1/2.4)-.055,Et=yt=>Math.max(0,Math.min(1,yt));for(let yt=0;yt<c;yt++,await e("finish",yt/c))for(let Lt=0;Lt<a;Lt++){let It=(yt*a+Lt)*4,ce=((c-1-yt)*a+Lt)*4,xe=Math.min(1,B[It+3]/tt);if(xe<=0){st[ce]=Z[0],st[ce+1]=Z[1],st[ce+2]=Z[2],st[ce+3]=255;continue}let zt=B[It]/tt/xe*lt,Nt=B[It+1]/tt/xe*lt,ve=B[It+2]/tt/xe*lt,Ie=gt(.59719*zt+.35458*Nt+.04823*ve),Ye=gt(.076*zt+.90834*Nt+.01566*ve),be=gt(.0284*zt+.13383*Nt+.83777*ve),Le=[1.60475*Ie-.53108*Ye-.07367*be,-.10208*Ie+1.10813*Ye-.00605*be,-.00327*Ie-.07276*Ye+1.07602*be];for(let Ue=0;Ue<3;Ue++)st[ce+Ue]=255*Tt(Et(Le[Ue]))*xe+Z[Ue]*(1-xe);st[ce+3]=255}return W.putImageData(at,0,0),new Promise((yt,Lt)=>ht.toBlob(It=>It?yt(It):Lt(new Error("The picture could not be saved.")),"image/jpeg",.94))}}}async function C0(a,c){Be.update(),qn.forEach(P=>P.rim&&P.rim.quaternion.copy(oe.quaternion)),oe.updateMatrixWorld(),xl();let p=Ee.domElement,M=Math.round(a*p.clientHeight/p.clientWidth);mf(a,M,c);let b=window.__st,E=[];try{for(let L=0;L<c;L++){let[N,I]=b.step();E.push(N+I),await e("still",(L+1)/c)}let P=URL.createObjectURL(await b.png());return E.sort((L,N)=>L-N),{url:P,w:a,h:M,pass:E[E.length>>1]}}finally{b.end(),window.__st=null}}return{pic:C0,_still:mf,_frame(){es(),il()},_info(){return{tris:Ee.info.render.triangles,w:Ee.domElement.width,h:Ee.domElement.height,grid:[Ut,pe],tex:[ot,Rt]}},emo:y0,cluster:zm,loops:Xm,hoses:qm,_pose:w0,_best:T0,_marks:A0,_see:R0,_spots(){return{n:t.notes.map(a=>[a.x,a.y,a.e]),start:[t.START.x,t.START.y],goal:[t.GOAL.x,t.GOAL.y]}},hoseCount(){return Ph},focusQ:E0,tour:kh,touring(){return!!wn},paused(){return!!wn&&wn.paused!=null},hl(a){un||(qn.forEach((c,p)=>c.el.classList.toggle("on",p===a)),Mi.length&&Je(a))},setWay(a){a!==Wa&&(Wa=a,mn&&ys(),Lh(),Zh())},walk(a){af(a)},walking(){return mn?{k:mn.k,i:mn.i,n:mn.st.length-1,names:mn.names.map(a=>typeof a=="string"?a:a.k)}:null},walkStep(a){Ys(a)},walkEnd(){ys()},hoverWay(a){gs(a)},_els(){return[S,O,A]},_busy(){return!!(mn||wn||$r||Rh||Rr||Qs||tr.length)},_view(){let a=A.querySelector("details"),c=Bn.getBoundingClientRect(),p=S.getBoundingClientRect();return{p:oe.position.toArray(),t:Be.target.toArray(),moved:gi,leg:a?a.open:null,shut:$n.classList.contains("shut"),tip:un?{i:Ke.indexOf(un),info:un.info,x:c.left-p.left-12,y:c.bottom-p.top+10}:null,w:Ee.domElement.clientWidth,h:Ee.domElement.clientHeight}},_setView(a){let c=A.querySelector("details");if(c&&a.leg!=null&&(c.open=a.leg),a.shut!==$n.classList.contains("shut")&&S.classList.contains("fs")&&ki.onclick({stopPropagation(){}}),a.moved&&(oe.position.fromArray(a.p),Be.target.fromArray(a.t),oe.lookAt(Be.target),Be.update(),gi=!0),a.tip){let p=S.getBoundingClientRect();un=a.tip.i>=0?Ke[a.tip.i]:{info:a.tip.info},un&&Gs(un,{clientX:p.left+a.tip.x,clientY:p.top+a.tip.y})}Qe=!0},_cover(a){pl();let c=Ee.domElement,p=document.createElement("img");p.alt="",p.src=a,p.className="gcov",p.style.cssText="position:absolute;top:0;left:"+(c.style.marginLeft||0)+";width:"+c.clientWidth+"px;height:"+c.clientHeight+"px;pointer-events:none",S.insertBefore(p,_),zi={el:p,t:0,n:0}},_covered(){return zi?zi.el.src:""},_shot(){let a=Ee.domElement,c=document.createElement("canvas");return c.width=a.width,c.height=a.height,c.getContext("2d").drawImage(a,0,0),c.style.cssText="position:absolute;top:0;left:"+(a.style.marginLeft||0)+";width:"+a.clientWidth+"px;height:"+a.clientHeight+"px;pointer-events:none;transition:opacity .5s",c},_fade(a){S.insertBefore(a,_),requestAnimationFrame(()=>requestAnimationFrame(()=>{a.style.opacity="0"})),setTimeout(()=>a.remove(),700)},_isFs(){return S.classList.contains("fs")},_fsClose(){S.classList.contains("fs")&&mi.onclick()},_fsOpen(){S.classList.contains("fs")||mi.click()},repaint:S0,snap(){return es(),Ee.domElement.toDataURL("image/jpeg",.85)},height(){return S.offsetHeight},dispose:ff}}var nl=null,km=["cliff","slab","soil","grass","talus"];async function nM(i,t,e,n){window.gsmFine.lost=0;let s=0,r=new MessageChannel,o=[];r.port1.onmessage=()=>o.shift()(),window.__T=async(h,u)=>{if(window.gsmFine.lost)throw new Error("lost");performance.now()-s<60&&u<1||(n&&n(h,u),await new Promise(g=>{o.push(g),r.port2.postMessage(0)}),s=performance.now())},window.__RS=e.rs,window.__TW=e.tw,window.__EX=1.5,window.__OPT={trees:e.trees,grass:e.grass,shadow:e.shadow},nl=nl||Promise.all(km.map(h=>new Promise((u,f)=>{let g=new Image;g.crossOrigin="anonymous",g.onload=()=>u(g),g.onerror=()=>f(new Error("no photo "+h)),g.src=e.photos+h+".jpg"}))).catch(h=>{throw nl=null,h});let l=await nl;return window.__TEX={},km.forEach((h,u)=>{window.__TEX[h]=l[u]}),Hm(i,t)}window.gsmFine={open:nM,clear(){el.clear(),nl=null,window.__TEX=window.__T=window.__R=null},version:7};})();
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
