(()=>{var Ep=`(()=>{function j(r,e){let a=r*374761393+e*668265263;return a=(a^a>>>13)*1274126177,((a^a>>>16)>>>0)/4294967295}function Z(r,e){let a=Math.floor(r),s=Math.floor(e),o=r-a,h=e-s,i=o*o*(3-2*o),f=h*h*(3-2*h),m=j(a,s),d=j(a+1,s),p=j(a,s+1),u=j(a+1,s+1);return m+(d-m)*i+(p-m)*f+(m-d-p+u)*i*f}function k(r,e,a){let s=0,o=.5,h=1;for(let i=0;i<a;i++)s+=o*Z(r*h,e*h),h*=2.03,o*=.5;return s}function j0(r,e,a){let s=0,o=.5,h=1;for(let i=0;i<a;i++){let f=1-Math.abs(Z(r*h,e*h)*2-1);s+=o*f*f,h*=2.1,o*=.5}return s}function c(r,e,a){let s=(a-r)/(e-r),o=s>0?s<1?s:1:0;return o*o*(3-2*o)}var x=0,y=0,T=0;function _(r,e){let a=Math.floor(r),s=Math.floor(e),o=9,h=9,i=0,f=0;for(let m=-1;m<=1;m++)for(let d=-1;d<=1;d++){let p=a+m,u=s+d,L=p+j(p,u)-r,g=u+j(u+71,p+13)-e,R=L*L+g*g;R<o?(h=o,o=R,i=p,f=u):R<h&&(h=R)}x=Math.sqrt(o),y=Math.sqrt(h),T=j(i+5,f+3)}var w0=6;function I0(r,e,a){let s=a/w0+r*.025-e*.012+(k(r*.05+11,e*.05,3)-.5)*1.8,o=(k(r*.13+3,e*.13+8,4)-.5)*1.3;_(r*.13+o*.5,e*.16);let h=T-.5;_(r*.34+9,e*.34+o);let i=T-.5;return s+.3*Math.sin(s*2.1+1.3)+o+h*.6+i*.12}function p0(r,e,a,s,o){let h=(r*.82+e*.57)/a+(k(r*.05+o,e*.05,3)-.5)*2.2,i=Math.floor((r*-.57+e*.82)/(a*2.1)+j(Math.floor(h)+o,9)*3),f=j(i,o)*.5,m=Math.floor(h+f),d=h+f-m;return(d<.84?d/.84:1-c(.84,1,d))*s*(.35+.95*j(m*7+o,i*5))-s*.4}function v0({W:r,H:e,K:a,VX:s,VY:o,CX:h,CY:i,MX:f,MY:m,NDW:d,NDH:p,EW:u,EH:L,EA:g,NDG:R,hn:F0,HNEU:L0,IND:$,ACC:n0,KN:r0}){let B=a+3,G=new Float64Array(a);function o0(t,n,v,M,q){M=Math.max(0,Math.min(n-1.001,M)),q=Math.max(0,Math.min(v-1.001,q));let l=M|0,F=q|0,S=M-l,C=q-F,z=F*n+l;return t[z]*(1-S)*(1-C)+t[z+1]*S*(1-C)+t[z+n]*(1-S)*C+t[z+n+1]*S*C}function e0(t,n){return o0(R,d,p,t/r*(d-1),n/e*(p-1))}function J(t,n){let v=o0(F0,s,o,t/h,n/i)*58,M=r0?1-c(24,65,e0(t,n)):1;return M>.999?v:v*M+(L0*58+(k(t*.02+40,n*.02-9,3)-.5)*9)*(1-M)}let K=0;function S0(t,n){let M=(J(t+.6,n)-J(t-.6,n))/1.2,q=(J(t,n+.6)-J(t,n-.6))/(2*.6),l=Math.hypot(M,q),F=e0(t,n),S=r0?1-c(12,28,F):1,C=c(.25,1.1,l),z=l>1e-4?-q/l:1,R0=l>1e-4?M/l:0,C0=t*z+n*R0,z0=(t*M+n*q)/(l||1),B0=(j0(C0*.18+Z(t*.04,n*.04)*2,z0*.025,3)-.4)*1.6*C,a0=J(t,n),s0=Math.min(u-1.001,t/r*(u-1)),h0=Math.min(L-1.001,n/e*(L-1)),c0=s0|0,i0=h0|0,U=s0-c0,V=h0-i0,I=(i0*u+c0)*B+a,l0=u*B,X=w=>g[w]*(1-U)*(1-V)+g[w+B]*U*(1-V)+g[w+l0]*(1-U)*V+g[w+l0+B]*U*V,A=X(I),f0=X(I+1),u0=X(I+2),D=0;if($>=0){let w=Math.min(u-1,Math.round(t/r*(u-1))),P=Math.min(L-1,Math.round(n/e*(L-1))),Q=(b,K0)=>(Math.max(0,Math.min(L-1,K0))*u+Math.max(0,Math.min(u-1,b)))*B,V0=Q(w,P),Y0=Q(w-1,P),Z0=Q(w+1,P),_0=Q(w,P-1),$0=Q(w,P+1),E=0;for(let b=0;b<a;b++)G[b]=(2*g[V0+b]+g[Y0+b]+g[Z0+b]+g[_0+b]+g[$0+b])/6,b!==$&&G[b]>E&&(E=G[b]);let q0=G[$],k0=c(.3,.6,A);D=c(.12,.28,q0)*(1-c(.15,.6,u0))*(1-c(.02,.15,f0))*(1-c(.9,.98,q0)*c(.7,.95,A))*(1-c(.52,.7,E)*k0)*(1-(n0<0?0:c(.2,.4,G[n0]))*k0)*c(7,12,F)}let M0=I0(t,n,a0),O=Math.floor(M0),m0=M0-O,G0=.2+.8*c(.55,.7,j(O+77,31)*.6+Z(t*.035+O*1.7,n*.035-O*.9)*.7),Y=c(.5,1.25,l)*c(.2,.45,k(t*.07+O*3.7,n*.07+5,3)),d0=(1-c(.04,.3,A))*(1-c(.02,.15,Math.max(f0,u0))),b0=(.8+.2*S)*(1-.92*d0)*(1-.8*D),J0=(c(.62,.86,m0)-m0+.29)*w0*1*Y*G0*b0,H=t+(k(t*.3,n*.3,3)-.5)*5,N=n+(k(t*.3+50,n*.3,3)-.5)*5,W=c(.3,1.2,l);_(H*.24,N*.24);let O0=x,P0=y,Q0=T;_(H*.6+4,N*.6);let g0=c(.62,1.05,l)*S*(1-d0)*(1-D)*c(.32,.5,k(t*.045+70,n*.045,2)),T0=g0<.01?0:(p0(t,n,9.5,6.6,3)+p0(t,n,3.8,1.5,17))*g0,U0=(-(1-c(0,.13,P0-O0))*.3+(Q0-.5)*.9-(1-c(0,.14,y-x))*.05+(T-.5)*.16)*W*b0+T0+(j0(H*.07,N*.07,3)-.45)*2.2*W+(k(t*.9,n*.9,4)-.5)*.32*(.25+W);return K=J0+U0,a0+B0*.12*(1-.5*Y)+K*.3+(k(t*.08+3,n*.08+7,4)-.5)*1.1*(1-.8*Y)+(k(t*.35,n*.35,3)-.5)*.3*(1-.6*Y)}return(t,n)=>{let v=new Float32Array((n-t)*f),M=new Float32Array(v.length);for(let q=t,l=0;q<n;q++)for(let F=0;F<f;F++,l++)v[l]=S0(F/(f-1)*r,q/(m-1)*e),M[l]=K;return[v,M]}}var t0=null;onmessage=r=>{if(!t0){t0=v0(r.data);return}let[e,a]=r.data,[s,o]=t0(e,a);postMessage([e,s,o],[s.buffer,o.buffer])};})();
`;function Yi(i,t){let e=i*374761393+t*668265263;return e=(e^e>>>13)*1274126177,((e^e>>>16)>>>0)/4294967295}function Vl(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),l=r*r*(3-2*r),u=Yi(e,n),h=Yi(e+1,n),d=Yi(e,n+1),_=Yi(e+1,n+1);return u+(h-u)*o+(d-u)*l+(u-h-d+_)*o*l}function qi(i,t,e){let n=0,s=.5,r=1;for(let o=0;o<e;o++)n+=s*Vl(i*r,t*r),r*=2.03,s*=.5;return n}function wp(i,t,e){let n=0,s=.5,r=1;for(let o=0;o<e;o++){let l=1-Math.abs(Vl(i*r,t*r)*2-1);n+=s*l*l,r*=2.1,s*=.5}return n}function vn(i,t,e){let n=(e-i)/(t-i),s=n>0?n<1?n:1:0;return s*s*(3-2*s)}var Ou=0,Bu=0,To=0;function Wl(i,t){let e=Math.floor(i),n=Math.floor(t),s=9,r=9,o=0,l=0;for(let u=-1;u<=1;u++)for(let h=-1;h<=1;h++){let d=e+u,_=n+h,m=d+Yi(d,_)-i,g=_+Yi(_+71,d+13)-t,x=m*m+g*g;x<s?(r=s,s=x,o=d,l=_):x<r&&(r=x)}Ou=Math.sqrt(s),Bu=Math.sqrt(r),To=Yi(o+5,l+3)}var Ap=6;function Wg(i,t,e){let n=e/Ap+i*.025-t*.012+(qi(i*.05+11,t*.05,3)-.5)*1.8,s=(qi(i*.13+3,t*.13+8,4)-.5)*1.3;Wl(i*.13+s*.5,t*.16);let r=To-.5;Wl(i*.34+9,t*.34+s);let o=To-.5;return n+.3*Math.sin(n*2.1+1.3)+s+r*.6+o*.12}function Tp(i,t,e,n,s){let r=(i*.82+t*.57)/e+(qi(i*.05+s,t*.05,3)-.5)*2.2,o=Math.floor((i*-.57+t*.82)/(e*2.1)+Yi(Math.floor(r)+s,9)*3),l=Yi(o,s)*.5,u=Math.floor(r+l),h=r+l-u;return(h<.84?h/.84:1-vn(.84,1,h))*n*(.35+.95*Yi(u*7+s,o*5))-n*.4}function Rp({W:i,H:t,K:e,VX:n,VY:s,CX:r,CY:o,MX:l,MY:u,NDW:h,NDH:d,EW:_,EH:m,EA:g,NDG:x,hn:I,HNEU:p,IND:y,ACC:E,KN:D}){let G=e+3,k=new Float64Array(e);function M($,it,Y,ut,pt){ut=Math.max(0,Math.min(it-1.001,ut)),pt=Math.max(0,Math.min(Y-1.001,pt));let ct=ut|0,Ft=pt|0,mt=ut-ct,St=pt-Ft,wt=Ft*it+ct;return $[wt]*(1-mt)*(1-St)+$[wt+1]*mt*(1-St)+$[wt+it]*(1-mt)*St+$[wt+it+1]*mt*St}function C($,it){return M(x,h,d,$/i*(h-1),it/t*(d-1))}function Z($,it){let Y=M(I,n,s,$/r,it/o)*58,ut=D?1-vn(24,65,C($,it)):1;return ut>.999?Y:Y*ut+(p*58+(qi($*.02+40,it*.02-9,3)-.5)*9)*(1-ut)}let q=0;function tt($,it){let ut=(Z($+.6,it)-Z($-.6,it))/1.2,pt=(Z($,it+.6)-Z($,it-.6))/(2*.6),ct=Math.hypot(ut,pt),Ft=C($,it),mt=D?1-vn(12,28,Ft):1,St=vn(.25,1.1,ct),wt=ct>1e-4?-pt/ct:1,re=ct>1e-4?ut/ct:0,Se=$*wt+it*re,_t=($*ut+it*pt)/(ct||1),Kt=(wp(Se*.18+Vl($*.04,it*.04)*2,_t*.025,3)-.4)*1.6*St,ne=Z($,it),ce=Math.min(_-1.001,$/i*(_-1)),$t=Math.min(m-1.001,it/t*(m-1)),Ht=ce|0,Qt=$t|0,Nt=ce-Ht,pe=$t-Qt,Le=(Qt*_+Ht)*G+e,me=_*G,ke=Bt=>g[Bt]*(1-Nt)*(1-pe)+g[Bt+G]*Nt*(1-pe)+g[Bt+me]*(1-Nt)*pe+g[Bt+me+G]*Nt*pe,ze=ke(Le),fn=ke(Le+1),rn=ke(Le+2),Vt=0;if(y>=0){let Bt=Math.min(_-1,Math.round($/i*(_-1))),zt=Math.min(m-1,Math.round(it/t*(m-1))),yt=(te,Tt)=>(Math.max(0,Math.min(m-1,Tt))*_+Math.max(0,Math.min(_-1,te)))*G,At=yt(Bt,zt),Yt=yt(Bt-1,zt),K=yt(Bt+1,zt),Ct=yt(Bt,zt-1),vt=yt(Bt,zt+1),Xt=0;for(let te=0;te<e;te++)k[te]=(2*g[At+te]+g[Yt+te]+g[K+te]+g[Ct+te]+g[vt+te])/6,te!==y&&k[te]>Xt&&(Xt=k[te]);let kt=k[y],qt=vn(.3,.6,ze);Vt=vn(.12,.28,kt)*(1-vn(.15,.6,rn))*(1-vn(.02,.15,fn))*(1-vn(.9,.98,kt)*vn(.7,.95,ze))*(1-vn(.52,.7,Xt)*qt)*(1-(E<0?0:vn(.2,.4,k[E]))*qt)*vn(7,12,Ft)}let an=Wg($,it,ne),Pn=Math.floor(an),Xn=an-Pn,Qn=.2+.8*vn(.55,.7,Yi(Pn+77,31)*.6+Vl($*.035+Pn*1.7,it*.035-Pn*.9)*.7),Q=vn(.5,1.25,ct)*vn(.2,.45,qi($*.07+Pn*3.7,it*.07+5,3)),Un=(1-vn(.04,.3,ze))*(1-vn(.02,.15,Math.max(fn,rn))),un=(.8+.2*mt)*(1-.92*Un)*(1-.8*Vt),tn=(vn(.62,.86,Xn)-Xn+.29)*Ap*1*Q*Qn*un,at=$+(qi($*.3,it*.3,3)-.5)*5,le=it+(qi($*.3+50,it*.3,3)-.5)*5,ve=vn(.3,1.2,ct);Wl(at*.24,le*.24);let Pe=Ou,B=Bu,T=To;Wl(at*.6+4,le*.6);let ot=vn(.62,1.05,ct)*mt*(1-Un)*(1-Vt)*vn(.32,.5,qi($*.045+70,it*.045,2)),bt=ot<.01?0:(Tp($,it,9.5,6.6,3)+Tp($,it,3.8,1.5,17))*ot,Rt=(-(1-vn(0,.13,B-Pe))*.3+(T-.5)*.9-(1-vn(0,.14,Bu-Ou))*.05+(To-.5)*.16)*ve*un+bt+(wp(at*.07,le*.07,3)-.45)*2.2*ve+(qi($*.9,it*.9,4)-.5)*.32*(.25+ve);return q=tn+Rt,ne+Kt*.12*(1-.5*Q)+q*.3+(qi($*.08+3,it*.08+7,4)-.5)*1.1*(1-.8*Q)+(qi($*.35,it*.35,3)-.5)*.3*(1-.6*Q)}return($,it)=>{let Y=new Float32Array((it-$)*l),ut=new Float32Array(Y.length);for(let pt=$,ct=0;pt<it;pt++)for(let Ft=0;Ft<l;Ft++,ct++)Y[ct]=tt(Ft/(l-1)*i,pt/(u-1)*t),ut[ct]=q;return[Y,ut]}}async function Cp(i,t,e,n){let{MX:s,MY:r}=i,o=12,l=navigator.hardwareConcurrency||4,u=Math.min(10,l>4?l-1:l),h=[];for(let E=0;E<r;E+=o)h.push(E);let d=h.length,_=0,m="",g=[],x=(E,D,R)=>{t.set(D,E*s),e.set(R,E*s),_++},I=()=>{g.forEach(E=>E.terminate()),g=[]},p=null;try{if(u>1){p=URL.createObjectURL(new Blob([Ep],{type:"text/javascript"}));let E=null,D=new Map,R=C=>{if(!h.length)return;let Z=h.shift();D.set(C,Z),C.postMessage([Z,Math.min(r,Z+o)])},G=(C,Z)=>{m=String(Z||"refused"),C.terminate(),g=g.filter(q=>q!==C),D.has(C)&&h.push(D.get(C)),D.delete(C),E&&E()};for(let C=0;C<u;C++){let Z=new Worker(p);g.push(Z),Z.onerror=q=>{q.preventDefault(),G(Z,q.message)},Z.onmessage=q=>{let[tt,$,it]=q.data;D.delete(Z),x(tt,$,it),R(Z),E&&E()},Z.postMessage(i),R(Z)}let k=_,M=performance.now();for(;_<d&&g.length;)await new Promise(C=>{E=C,setTimeout(C,200)}),E=null,await n(_/d),!D.size&&h.length&&g.forEach(R),_>k?(k=_,M=performance.now()):performance.now()-M>15e3&&[...g].forEach(C=>G(C,"no answer"))}}catch(E){if(/^(stopped|lost)$/.test(E&&E.message))throw I(),E;m=String(E&&E.message||E)}finally{I(),p&&URL.revokeObjectURL(p)}let y=_;if(_<d){let E=Rp(i),D=new Set(h);if(y+D.size<d){D.clear();for(let R=0;R<r;R+=o)D.add(R);_=0}for(let R of D)x(R,...E(R,Math.min(r,R+o))),await n(_/d)}return{by:y===d?u+" cores":"one core",why:y===d?"":m}}function Xg(i,t){i=Math.abs(i),t=Math.abs(t);let e=i>t?i:t;if(e===0)return 0;let n=i/e,s=n*n,r=0,o=s;s=0+o,r=s-0-o,n=t/e;let l=n*n-r,u=s+l;return Math.sqrt(u)*e}function qg(i,t,e,n,s,r,o,l,u){let h=l[0],d=r.length,_=n-6,m=s-6;for(let g=0;g<u;g++){h=h*1664525+1013904223>>>0;let x=5+h/4294967296*(n-11);h=h*1664525+1013904223>>>0;let I=5+h/4294967296*(s-11),p=0,y=0,E=1,D=1,R=0,G=x|0,k=I|0,M=x-G,C=I-k,Z=k*n+G;for(let q=0;q<70;q++){let tt=i[Z],$=i[Z+1],it=i[Z+n],Y=i[Z+n+1],ut=($-tt)*(1-C)+(Y-it)*C,pt=(it-tt)*(1-M)+(Y-$)*M,ct=tt*(1-M)*(1-C)+$*M*(1-C)+it*(1-M)*C+Y*M*C;p=p*.25-ut*.75,y=y*.25-pt*.75;let Ft=Xg(p,y);if(Ft<1e-6||(p/=Ft,y/=Ft,x+=p,I+=y,x<5||I<5||x>_||I>m))break;let mt=x|0,St=I|0,wt=x-mt,re=I-St,Se=St*n+mt,_t=i[Se]*(1-wt)*(1-re)+i[Se+1]*wt*(1-re)+i[Se+n]*(1-wt)*re+i[Se+n+1]*wt*re-ct,Kt=(-_t>.01?-_t:.01)*E*D*3.2;if(e[Z]+=D,R>Kt||_t>0){let ce=_t>0?_t<R?_t:R:(R-Kt)*.25;R-=ce,i[Z]+=ce*(1-M)*(1-C),i[Z+1]+=ce*M*(1-C),i[Z+n]+=ce*(1-M)*C,i[Z+n+1]+=ce*M*C}else{let ce=(Kt-R)*.22,$t=ce<-_t?ce:-_t;for(let Ht=0;Ht<d;Ht++){let Qt=Z+r[Ht],Nt=i[Qt],pe=2.6+(Nt-t[Qt]);i[Qt]=Nt-$t*o[Ht]*(pe>1?1:pe>0?pe:0)}R+=$t}let ne=E*E-_t*3;E=Math.sqrt(ne>.05?ne:.05),E>3&&(E=3),D*=.975,G=mt,k=St,M=wt,C=re,Z=Se}}l[0]=h}async function Pp(i,t,e,n,s,r,o,l,u){let h=Int32Array.from(r,g=>g[0]),d=Float64Array.from(r,g=>g[1]),_=new Float64Array([o]),m=4096;for(let g=0;g<l;g+=m)qg(i,t,e,n,s,h,d,_,Math.min(m,l-g)),await u(Math.min(1,(g+m)/l))}function Ip(i,t,e,n){for(let s=0;s<n;s++)for(let r=0,o=s*e;r<e;r++,o++){let l=r>1?2:r,u=r<e-2?2:e-1-r;t[o]=(i[o-l]+2*i[o-(l?1:0)]+3*i[o]+2*i[o+(u?1:0)]+i[o+u])/9}for(let s=0;s<n;s++){let r=s>1?2:s,o=s<n-2?2:n-1-s,l=r*e,u=r?e:0,h=o?e:0,d=o*e;for(let _=0,m=s*e;_<e;_++,m++)i[m]=(t[m-l]+2*t[m-u]+3*t[m]+2*t[m+h]+t[m+d])/9}}function Lp(i,t,e,n,s,r){let o=2*r+1,l=new Float64Array(n);for(let u=0;u<s;u++){let h=u*n;for(let d=0;d<n;d++){let _=0;if(d>=r&&d<n-r)for(let m=h+d-r,g=h+d+r;m<=g;m++)_+=i[m];else for(let m=-r;m<=r;m++)_+=i[h+Math.max(0,Math.min(n-1,d+m))];t[h+d]=_/o}}for(let u=0;u<s;u++){l.fill(0);for(let d=-r;d<=r;d++){let _=Math.max(0,Math.min(s-1,u+d))*n;for(let m=0;m<n;m++)l[m]+=t[_+m]}let h=u*n;for(let d=0;d<n;d++)e[h+d]=l[d]/o}}var Yg=`#version 300 es
void main(){ vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }`,ku=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uvec4 hashU(ivec4 x, ivec4 y){ uvec4 a = uvec4(x) * 374761393u + uvec4(y) * 668265263u; a ^= a >> 13;
  uvec4 neg = a >> 31, m = (a ^ (0u - neg)) + neg, al = m & 65535u, ah = m >> 16;
  uvec4 ll = al * 40801u, lh = al * 19441u, hl = ah * 40801u, mid = (ll >> 16) + (lh & 65535u) + (hl & 65535u);
  uvec4 lo = m * 1274126177u, hi = ah * 19441u + (lh >> 16) + (hl >> 16) + (mid >> 16), v = hi >> 21;
  uvec4 k = uvec4(max(ivec4(0), (floatBitsToInt(vec4(v)) >> 23) - 126)), one = uvec4(1u) << k, r = lo & (one - 1u), h2 = r << 1;
  lo -= r; uvec4 odd = (lo >> k) & 1u; lo += one * uvec4(greaterThan(h2 + odd, one)); lo = (lo ^ (0u - neg)) + neg; return lo ^ (lo >> 16); }
vec4 hash4(ivec4 x, ivec4 y){ return vec4(hashU(x, y)) / 4294967295.0; }
float hash(int x, int y){ return hash4(ivec4(x), ivec4(y)).x; }
`,Zg=ku+`uniform highp isampler2D XY; out vec4 o;
void main(){ ivec4 q = texelFetch(XY, ivec2(gl_FragCoord.xy), 0); uint h = hashU(ivec4(q.x), ivec4(q.y)).x; o = vec4(uvec4(h, h >> 8, h >> 16, h >> 24) & 255u) / 255.0; }`,Kg=ku+`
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
  uint D = uint(clamp(mix(dG, dR, rw) + 0.5, 0.0, 1.0) * 16777215.0 + 0.5); oD = vec4(uvec4(D, D >> 8, D >> 16, 255u) & 255u) / 255.0; }`,Jg=ku.split("uvec4 hashU")[0]+`uniform sampler2D DT; uniform ivec2 T; uniform float KS; uniform int Y0, Y1; out vec4 o;
float d(int x, int y){ y = clamp(y, 0, T.y - 1) - Y1; x = clamp(x, 0, T.x - 1); return dot(floor(texelFetch(DT, ivec2(x, y), 0).xyz * 255.0 + 0.5), vec3(1.0, 256.0, 65536.0)) / 16777215.0; }
void main(){ ivec2 P = ivec2(gl_FragCoord.xy) + ivec2(0, Y0); o = vec4(normalize(vec3(-(d(P.x + 1, P.y) - d(P.x - 1, P.y)) * 0.5 * KS, (d(P.x, P.y + 1) - d(P.x, P.y - 1)) * 0.5 * KS, 1.0)) * 0.5 + 0.5, 1.0); }`;async function Np(i,t){let e=()=>performance.now(),n=e(),{TW:s,TH:r}=i,o=document.createElement("canvas");o.width=o.height=1;let l=o.getContext("webgl2",{antialias:!1,depth:!1,stencil:!1,alpha:!1,powerPreference:"high-performance",failIfMajorPerformanceCaveat:!1});if(!l)throw new Error("no WebGL 2");try{if(i.K>5)throw new Error("more than five emotions");if(l.getParameter(l.MAX_TEXTURE_SIZE)<s)throw new Error("pictures too large");let u=l.getExtension("KHR_parallel_shader_compile"),h=Ht=>{let Qt=l.createProgram();for(let[Nt,pe]of[[l.VERTEX_SHADER,Yg],[l.FRAGMENT_SHADER,Ht]]){let Le=l.createShader(Nt);l.shaderSource(Le,pe),l.compileShader(Le),l.attachShader(Qt,Le),(Qt.sh=Qt.sh||[]).push(Le)}return l.linkProgram(Qt),Qt},d=[h(Zg),h(Kg),h(Jg)];if(u)for(let Ht of d)for(;!l.getProgramParameter(Ht,u.COMPLETION_STATUS_KHR)&&!l.isContextLost();)await t(0),await new Promise(Qt=>setTimeout(Qt,15));for(let Ht of d)if(!l.getProgramParameter(Ht,l.LINK_STATUS))throw new Error("shader: "+(l.getProgramInfoLog(Ht)||Ht.sh.map(Qt=>l.getShaderInfoLog(Qt)).join(" ")||"did not build").slice(0,300));let[_,m,g]=d,x=(Ht,Qt)=>l.getUniformLocation(Ht,Qt),I=(Ht,Qt,Nt,pe,Le,me,ke)=>{let ze=l.createTexture();l.activeTexture(l.TEXTURE0+Ht),l.bindTexture(l.TEXTURE_2D,ze),l.pixelStorei(l.UNPACK_ALIGNMENT,1),l.texImage2D(l.TEXTURE_2D,0,Qt,Nt,pe,0,Le,me,ke);for(let fn of[l.TEXTURE_MIN_FILTER,l.TEXTURE_MAG_FILTER])l.texParameteri(l.TEXTURE_2D,fn,l.NEAREST);for(let fn of[l.TEXTURE_WRAP_S,l.TEXTURE_WRAP_T])l.texParameteri(l.TEXTURE_2D,fn,l.CLAMP_TO_EDGE);return ze},p=Ht=>{let Qt=l.createFramebuffer();if(l.bindFramebuffer(l.FRAMEBUFFER,Qt),Ht.forEach((Nt,pe)=>l.framebufferTexture2D(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+pe,l.TEXTURE_2D,Nt,0)),l.drawBuffers(Ht.map((Nt,pe)=>l.COLOR_ATTACHMENT0+pe)),l.checkFramebufferStatus(l.FRAMEBUFFER)!==l.FRAMEBUFFER_COMPLETE)throw new Error("drawing target");return Qt},y=(Ht,Qt,Nt)=>I(Ht,l.RGBA8,Qt,Nt,l.RGBA,l.UNSIGNED_BYTE,null);l.disable(l.DITHER),l.disable(l.BLEND),l.bindVertexArray(l.createVertexArray());{let Qt=new Int32Array(8192),Nt=new Uint8Array(64*64*4);for(let me=0;me<64*64;me++){let ke=me&3;Qt[2*me]=ke?Math.floor(i.hash(me,1)*[0,400,12289,4e4][ke])-(ke===3?2e4:9):(me>>2)%300,Qt[2*me+1]=ke?Math.floor(i.hash(me,2)*[0,400,19400,4e4][ke])-(ke===3?2e4:9):(me>>2)/300|0}I(0,l.RG32I,64,64,l.RG_INTEGER,l.INT,Qt),l.useProgram(_),l.uniform1i(x(_,"XY"),0),p([y(1,64,64)]),l.viewport(0,0,64,64),l.drawArrays(l.TRIANGLES,0,3),l.readPixels(0,0,64,64,l.RGBA,l.UNSIGNED_BYTE,Nt);let pe=0,Le=new Uint32Array(Nt.buffer);for(let me=0;me<64*64;me++)Le[me]!==Math.round(i.hash(Qt[2*me],Qt[2*me+1])*4294967295)&&pe++;if(pe)throw new Error("hash differs in "+pe+" of "+64*64)}let E=e(),D=(Ht,Qt,Nt,pe)=>I(Ht,l.R32F,Nt,pe,l.RED,l.FLOAT,Qt),R=i.EF.w,G=i.EF.h,k=i.K+3,M=new Float32Array(R*G*4),C=new Float32Array(R*G*4);for(let Ht=0;Ht<R*G;Ht++){for(let Qt=0;Qt<i.K;Qt++)(Qt<4?M:C)[4*Ht+(Qt&3)]=i.EF.a[Ht*k+Qt];for(let Qt=0;Qt<3;Qt++)C[4*Ht+1+Qt]=i.EF.a[Ht*k+i.K+Qt]}D(0,i.hGrid,i.MX,i.MY),D(1,i.FLOW,i.MX,i.MY),D(2,i.HAO,i.AOW,i.AOH),D(3,i.hn instanceof Float32Array?i.hn:new Float32Array(i.hn),i.VX,i.VY),D(4,i.NDG,i.NDW,i.NDH),I(5,l.RGBA32F,R,G,l.RGBA,l.FLOAT,M),I(6,l.RGBA32F,R,G,l.RGBA,l.FLOAT,C);let Z=Math.min(256,r),q=y(7,s,Z+2),tt=y(8,s,Z+2),$=y(9,s,Z+2),it=y(10,s,Z),Y=p([q,tt,$]),ut=p([it]);l.useProgram(m),["HG","FL","AO","HN","ND","E0","E1"].forEach((Ht,Qt)=>l.uniform1i(x(m,Ht),Qt)),[["T",s,r],["M",i.MX,i.MY],["AS",i.AOW,i.AOH],["VS",i.VX,i.VY],["NS",i.NDW,i.NDH],["ES",R,G]].forEach(([Ht,Qt,Nt])=>l.uniform2i(x(m,Ht),Qt,Nt)),l.uniform2f(x(m,"S"),i.W,i.H),l.uniform1f(x(m,"HNEU"),i.HNEU),l.uniform1i(x(m,"IND"),i.IND),l.uniform1i(x(m,"ACC"),i.ACC),l.uniform1i(x(m,"KN"),i.KN);let pt=new Float32Array(15);i.EMOC.forEach((Ht,Qt)=>pt.set(Ht,3*Qt)),l.uniform3fv(x(m,"EC"),pt),l.useProgram(g),l.uniform1i(x(g,"DT"),9),l.uniform2i(x(g,"T"),s,r),l.uniform1f(x(g,"KS"),.5/(i.W/s));let ct=x(m,"Y0"),Ft=x(g,"Y0"),mt=x(g,"Y1"),St=[i.tcv,i.mcv,i.ncv].map(Ht=>Ht.getContext("2d")),wt=new Uint8Array(4),re=Math.min(16,Z),Se=0,_t=0,Kt=0,ne=null,ce=0;for(let Ht=0;Ht<r;){let Qt=Math.min(re,r-Ht),Nt=Math.max(0,Ht-1),pe=Math.min(r,Ht+Qt+1),Le=e();l.bindFramebuffer(l.FRAMEBUFFER,Y),l.viewport(0,0,s,pe-Nt),l.useProgram(m),l.uniform1i(ct,Nt),l.drawArrays(l.TRIANGLES,0,3),l.bindFramebuffer(l.FRAMEBUFFER,ut),l.viewport(0,0,s,Qt),l.useProgram(g),l.uniform1i(Ft,Ht),l.uniform1i(mt,Nt),l.drawArrays(l.TRIANGLES,0,3),l.readPixels(0,0,1,1,l.RGBA,l.UNSIGNED_BYTE,wt);let me=e();(!ne||ne.height!==Qt)&&(ne=new ImageData(s,Qt));let ke=(fn,rn)=>{l.readPixels(0,rn,s,Qt,l.RGBA,l.UNSIGNED_BYTE,ne.data),fn.putImageData(ne,0,Ht)};ke(St[2],0),l.bindFramebuffer(l.FRAMEBUFFER,Y),l.readBuffer(l.COLOR_ATTACHMENT0),ke(St[0],Ht-Nt),l.readBuffer(l.COLOR_ATTACHMENT1),ke(St[1],Ht-Nt);let ze=e();if(Se+=me-Le,_t+=ze-me,Kt++||(ce=me-Le),Ht+=Qt,Kt>1&&(re=Math.max(4,Math.min(Z,Math.round(Qt*Math.max(.25,Math.min(3,60/Math.max(1,me-Le))))))),l.isContextLost())throw new Error("the graphics chip stopped");await t(Ht/r)}let $t=l.getError();if($t)throw new Error("graphics error "+$t);return{prep:E-n,first:ce,draw:Se,copy:_t,bands:Kt}}finally{let u=l.getExtension("WEBGL_lose_context");u&&u.loseContext()}}var Qc="187",Mr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},br={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},fm=0,_d=1,pm=2;var qr=1,th=2,Xa=3,fs=0,jn=1,kn=2,Yr=0,qa=1,yd=2,vd=3,Md=4,eh=5;var Zr=100,mm=101,gm=102,xm=103,_m=104,ym=200,Kr=201,vm=202,Mm=203,rl=204,al=205,bm=206,Sm=207,Em=208,wm=209,Tm=210,Am=211,Rm=212,Cm=213,Pm=214,gc=0,xc=1,_c=2,Pa=3,yc=4,vc=5,Mc=6,bc=7,bd=0,Im=1,Lm=2,ps=0,Sd=1,Ed=2,wd=3,ol=4,Td=5,Ad=6,Rd=7;var Cd=300,Jr=301,Ya=302,nh=303,ih=304,Ia=1e3,hs=1001,Sc=1002,Tn=1003,Nm=1004;var ll=1005;var Jn=1006,sh=1007;var Vs=1008;var vi=1009,Pd=1010,Id=1011,Za=1012,rh=1013,ts=1014,pi=1015,Mi=1016,ah=1017,oh=1018,$r=1020,Ld=35902,Nd=35899,Dd=1021,Fd=1022,Ii=1023,Us=1026,Ws=1027,lh=1028,ch=1029,Sr=1030,hh=1031;var uh=1033,cl=33776,hl=33777,ul=33778,dl=33779,dh=35840,fh=35841,ph=35842,mh=35843,gh=36196,xh=37492,_h=37496,yh=37488,vh=37489,fl=37490,Mh=37491,bh=37808,Sh=37809,Eh=37810,wh=37811,Th=37812,Ah=37813,Rh=37814,Ch=37815,Ph=37816,Ih=37817,Lh=37818,Nh=37819,Dh=37820,Fh=37821,Uh=36492,Oh=36494,Bh=36495,kh=36283,Hh=36284,pl=36285,zh=36286;var ko=2300,Ec=2301,pc=2302,hd=2303,ud=2400,dd=2401,fd=2402;var Dm=3200;var Gh=0,Fm=1,Xs="",en="srgb",Ho="srgb-linear",zo="linear",hn="srgb";var mc=7680;var Um=519,Om=512,Bm=513,km=514,Ud=515,Hm=516,zm=517,Od=518,Bd=519,Gm=35044;var ml="300 es",Di=2e3,La=2001;function $g(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function jg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Go(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vm(){let i=Go("canvas");return i.style.display="block",i}var Dp={},Na=null;function kd(...i){let t="THREE."+i.shift();Na?Na("log",t,...i):console.log(t,...i)}function Wm(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Re(...i){i=Wm(i);let t="THREE."+i.shift();if(Na)Na("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ie(...i){i=Wm(i);let t="THREE."+i.shift();if(Na)Na("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Do(...i){let t=i.join(" ");t in Dp||(Dp[t]=!0,Re(...i))}function Xm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var qm={[gc]:gc,[_c]:Mc,[yc]:yc,[Pa]:vc,[xc]:xc,[Mc]:_c,[bc]:bc,[vc]:Pa},$i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},si=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fp=1234567,Fo=Math.PI/180,Da=180/Math.PI;function Ka(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(si[i&255]+si[i>>8&255]+si[i>>16&255]+si[i>>24&255]+"-"+si[t&255]+si[t>>8&255]+"-"+si[t>>16&15|64]+si[t>>24&255]+"-"+si[e&63|128]+si[e>>8&255]+"-"+si[e>>16&255]+si[e>>24&255]+si[n&255]+si[n>>8&255]+si[n>>16&255]+si[n>>24&255]).toLowerCase()}function Xe(i,t,e){return Math.max(t,Math.min(e,i))}function Hd(i,t){return(i%t+t)%t}function Qg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function tx(i,t,e){return i!==t?(e-i)/(t-i):0}function Uo(i,t,e){return(1-e)*i+e*t}function ex(i,t,e,n){return Uo(i,t,1-Math.exp(-e*n))}function nx(i,t=1){return t-Math.abs(Hd(i,t*2)-t)}function ix(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function sx(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function rx(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ax(i,t){return i+Math.random()*(t-i)}function ox(i){return i*(.5-Math.random())}function lx(i){i!==void 0&&(Fp=i);let t=Fp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function cx(i){return i*Fo}function hx(i){return i*Da}function ux(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function dx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function zd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function fx(i,t,e,n,s){let r=Math.cos,o=Math.sin,l=r(e/2),u=o(e/2),h=r((t+n)/2),d=o((t+n)/2),_=r((t-n)/2),m=o((t-n)/2),g=r((n-t)/2),x=o((n-t)/2);switch(s){case"XYX":i.set(l*d,u*_,u*m,l*h);break;case"YZY":i.set(u*m,l*d,u*_,l*h);break;case"ZXZ":i.set(u*_,u*m,l*d,l*h);break;case"XZX":i.set(l*d,u*x,u*g,l*h);break;case"YXY":i.set(u*g,l*d,u*x,l*h);break;case"ZYZ":i.set(u*x,u*g,l*d,l*h);break;default:Re("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Gd(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ym(i,t){if(t.constructor===Float32Array)return i;let e=Gd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Zm(i,t){if(t.constructor===Float32Array)return i;let e=Gd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Vd={DEG2RAD:Fo,RAD2DEG:Da,generateUUID:Ka,clamp:Xe,euclideanModulo:Hd,mapLinear:Qg,inverseLerp:tx,lerp:Uo,damp:ex,pingpong:nx,smoothstep:ix,smootherstep:sx,randInt:rx,randFloat:ax,randFloatSpread:ox,seededRandom:lx,degToRad:cx,radToDeg:hx,isPowerOfTwo:ux,ceilPowerOfTwo:dx,floorPowerOfTwo:zd,setQuaternionFromProperEuler:fx,normalize:Zm,denormalize:Ym},ue=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xe(this.x,t.x,e.x),this.y=Xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xe(this.x,t,e),this.y=Xe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ai=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,l){let u=n[s+0],h=n[s+1],d=n[s+2],_=n[s+3],m=r[o+0],g=r[o+1],x=r[o+2],I=r[o+3];if(_!==I||u!==m||h!==g||d!==x){let p=u*m+h*g+d*x+_*I;p<0&&(m=-m,g=-g,x=-x,I=-I,p=-p);let y=1-l;if(p<.9995){let E=Math.acos(p),D=Math.sin(E);y=Math.sin(y*E)/D,l=Math.sin(l*E)/D,u=u*y+m*l,h=h*y+g*l,d=d*y+x*l,_=_*y+I*l}else{u=u*y+m*l,h=h*y+g*l,d=d*y+x*l,_=_*y+I*l;let E=1/Math.sqrt(u*u+h*h+d*d+_*_);u*=E,h*=E,d*=E,_*=E}}t[e]=u,t[e+1]=h,t[e+2]=d,t[e+3]=_}static multiplyQuaternionsFlat(t,e,n,s,r,o){let l=n[s],u=n[s+1],h=n[s+2],d=n[s+3],_=r[o],m=r[o+1],g=r[o+2],x=r[o+3];return t[e]=l*x+d*_+u*g-h*m,t[e+1]=u*x+d*m+h*_-l*g,t[e+2]=h*x+d*g+l*m-u*_,t[e+3]=d*x-l*_-u*m-h*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,l=Math.cos,u=Math.sin,h=l(n/2),d=l(s/2),_=l(r/2),m=u(n/2),g=u(s/2),x=u(r/2);switch(o){case"XYZ":this._x=m*d*_+h*g*x,this._y=h*g*_-m*d*x,this._z=h*d*x+m*g*_,this._w=h*d*_-m*g*x;break;case"YXZ":this._x=m*d*_+h*g*x,this._y=h*g*_-m*d*x,this._z=h*d*x-m*g*_,this._w=h*d*_+m*g*x;break;case"ZXY":this._x=m*d*_-h*g*x,this._y=h*g*_+m*d*x,this._z=h*d*x+m*g*_,this._w=h*d*_-m*g*x;break;case"ZYX":this._x=m*d*_-h*g*x,this._y=h*g*_+m*d*x,this._z=h*d*x-m*g*_,this._w=h*d*_+m*g*x;break;case"YZX":this._x=m*d*_+h*g*x,this._y=h*g*_+m*d*x,this._z=h*d*x-m*g*_,this._w=h*d*_-m*g*x;break;case"XZY":this._x=m*d*_-h*g*x,this._y=h*g*_-m*d*x,this._z=h*d*x+m*g*_,this._w=h*d*_+m*g*x;break;default:Re("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],l=e[5],u=e[9],h=e[2],d=e[6],_=e[10],m=n+l+_;if(m>0){let g=.5/Math.sqrt(m+1);this._w=.25/g,this._x=(d-u)*g,this._y=(r-h)*g,this._z=(o-s)*g}else if(n>l&&n>_){let g=2*Math.sqrt(1+n-l-_);this._w=(d-u)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+h)/g}else if(l>_){let g=2*Math.sqrt(1+l-n-_);this._w=(r-h)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(u+d)/g}else{let g=2*Math.sqrt(1+_-n-l);this._w=(o-s)/g,this._x=(r+h)/g,this._y=(u+d)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=e._x,u=e._y,h=e._z,d=e._w;return this._x=n*d+o*l+s*h-r*u,this._y=s*d+o*u+r*l-n*h,this._z=r*d+o*h+n*u-s*l,this._w=o*d-n*l-s*u-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let u=1-e;if(l<.9995){let h=Math.acos(l),d=Math.sin(h);u=Math.sin(u*h)/d,e=Math.sin(e*h)/d,this._x=this._x*u+n*e,this._y=this._y*u+s*e,this._z=this._z*u+r*e,this._w=this._w*u+o*e,this._onChangeCallback()}else this._x=this._x*u+n*e,this._y=this._y*u+s*e,this._z=this._z*u+r*e,this._w=this._w*u+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Up.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Up.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,l=t.z,u=t.w,h=2*(o*s-l*n),d=2*(l*e-r*s),_=2*(r*n-o*e);return this.x=e+u*h+o*_-l*d,this.y=n+u*d+l*h-r*_,this.z=s+u*_+r*d-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xe(this.x,t.x,e.x),this.y=Xe(this.y,t.y,e.y),this.z=Xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xe(this.x,t,e),this.y=Xe(this.y,t,e),this.z=Xe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,l=e.y,u=e.z;return this.x=s*u-r*l,this.y=r*o-n*u,this.z=n*l-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Hu.copy(this).projectOnVector(t),this.sub(Hu)}reflect(t){return this.sub(Hu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hu=new X,Up=new Ai,Ue=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,l,u,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,u,h)}set(t,e,n,s,r,o,l,u,h){let d=this.elements;return d[0]=t,d[1]=s,d[2]=l,d[3]=e,d[4]=r,d[5]=u,d[6]=n,d[7]=o,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[3],u=n[6],h=n[1],d=n[4],_=n[7],m=n[2],g=n[5],x=n[8],I=s[0],p=s[3],y=s[6],E=s[1],D=s[4],R=s[7],G=s[2],k=s[5],M=s[8];return r[0]=o*I+l*E+u*G,r[3]=o*p+l*D+u*k,r[6]=o*y+l*R+u*M,r[1]=h*I+d*E+_*G,r[4]=h*p+d*D+_*k,r[7]=h*y+d*R+_*M,r[2]=m*I+g*E+x*G,r[5]=m*p+g*D+x*k,r[8]=m*y+g*R+x*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],u=t[6],h=t[7],d=t[8];return e*o*d-e*l*h-n*r*d+n*l*u+s*r*h-s*o*u}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],u=t[6],h=t[7],d=t[8],_=d*o-l*h,m=l*u-d*r,g=h*r-o*u,x=e*_+n*m+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let I=1/x;return t[0]=_*I,t[1]=(s*h-d*n)*I,t[2]=(l*n-s*o)*I,t[3]=m*I,t[4]=(d*e-s*u)*I,t[5]=(s*r-l*e)*I,t[6]=g*I,t[7]=(n*u-h*e)*I,t[8]=(o*e-n*r)*I,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,l){let u=Math.cos(r),h=Math.sin(r);return this.set(n*u,n*h,-n*(u*o+h*l)+o+t,-s*h,s*u,-s*(-h*o+u*l)+l+e,0,0,1),this}scale(t,e){return Do("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zu.makeScale(t,e)),this}rotate(t){return Do("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zu.makeRotation(-t)),this}translate(t,e){return Do("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},zu=new Ue,Op=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bp=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function px(){let i={enabled:!0,workingColorSpace:Ho,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===hn&&(s.r=Fs(s.r),s.g=Fs(s.g),s.b=Fs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===hn&&(s.r=Ca(s.r),s.g=Ca(s.g),s.b=Ca(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xs?zo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ho]:{primaries:t,whitePoint:n,transfer:zo,toXYZ:Op,fromXYZ:Bp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:t,whitePoint:n,transfer:hn,toXYZ:Op,fromXYZ:Bp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}var $e=px();function Fs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ca(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ma,wc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ma===void 0&&(ma=Go("canvas")),ma.width=t.width,ma.height=t.height;let s=ma.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ma}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Go("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Fs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fs(e[n]/255)*255):e[n]=Fs(e[n]);return{data:e,width:t.width,height:t.height}}else return Re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},mx=0,Fa=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mx++}),this.uuid=Ka(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(Gu(s[o].image)):r.push(Gu(s[o]))}else r=Gu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Gu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Re("Texture: Unable to serialize Texture."),{})}var gx=0,Vu=new X,$n=class i extends $i{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=hs,s=hs,r=Jn,o=Vs,l=Ii,u=vi,h=i.DEFAULT_ANISOTROPY,d=Xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gx++}),this.uuid=Ka(),this.name="",this.source=new Fa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=u,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vu).x}get height(){return this.source.getSize(Vu).y}get depth(){return this.source.getSize(Vu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Re(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Re(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ia:t.x=t.x-Math.floor(t.x);break;case hs:t.x=t.x<0?0:1;break;case Sc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ia:t.y=t.y-Math.floor(t.y);break;case hs:t.y=t.y<0?0:1;break;case Sc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=Cd;$n.DEFAULT_ANISOTROPY=1;var Mn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,u=t.elements,h=u[0],d=u[4],_=u[8],m=u[1],g=u[5],x=u[9],I=u[2],p=u[6],y=u[10];if(Math.abs(d-m)<.01&&Math.abs(_-I)<.01&&Math.abs(x-p)<.01){if(Math.abs(d+m)<.1&&Math.abs(_+I)<.1&&Math.abs(x+p)<.1&&Math.abs(h+g+y-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let D=(h+1)/2,R=(g+1)/2,G=(y+1)/2,k=(d+m)/4,M=(_+I)/4,C=(x+p)/4;return D>R&&D>G?D<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(D),s=k/n,r=M/n):R>G?R<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(R),n=k/s,r=C/s):G<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(G),n=M/r,s=C/r),this.set(n,s,r,e),this}let E=Math.sqrt((p-x)*(p-x)+(_-I)*(_-I)+(m-d)*(m-d));return Math.abs(E)<.001&&(E=1),this.x=(p-x)/E,this.y=(_-I)/E,this.z=(m-d)/E,this.w=Math.acos((h+g+y-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xe(this.x,t.x,e.x),this.y=Xe(this.y,t.y,e.y),this.z=Xe(this.z,t.z,e.z),this.w=Xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xe(this.x,t,e),this.y=Xe(this.y,t,e),this.z=Xe(this.z,t,e),this.w=Xe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tc=class extends $i{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Mn(0,0,t,e),this.scissorTest=!1,this.viewport=new Mn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new $n({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Jn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Fa(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ai=class extends Tc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Vo=class extends $n{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ac=class extends $n{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var nn=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,l,u,h,d,_,m,g,x,I,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,u,h,d,_,m,g,x,I,p)}set(t,e,n,s,r,o,l,u,h,d,_,m,g,x,I,p){let y=this.elements;return y[0]=t,y[4]=e,y[8]=n,y[12]=s,y[1]=r,y[5]=o,y[9]=l,y[13]=u,y[2]=h,y[6]=d,y[10]=_,y[14]=m,y[3]=g,y[7]=x,y[11]=I,y[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ga.setFromMatrixColumn(t,0).length(),r=1/ga.setFromMatrixColumn(t,1).length(),o=1/ga.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),l=Math.sin(n),u=Math.cos(s),h=Math.sin(s),d=Math.cos(r),_=Math.sin(r);if(t.order==="XYZ"){let m=o*d,g=o*_,x=l*d,I=l*_;e[0]=u*d,e[4]=-u*_,e[8]=h,e[1]=g+x*h,e[5]=m-I*h,e[9]=-l*u,e[2]=I-m*h,e[6]=x+g*h,e[10]=o*u}else if(t.order==="YXZ"){let m=u*d,g=u*_,x=h*d,I=h*_;e[0]=m+I*l,e[4]=x*l-g,e[8]=o*h,e[1]=o*_,e[5]=o*d,e[9]=-l,e[2]=g*l-x,e[6]=I+m*l,e[10]=o*u}else if(t.order==="ZXY"){let m=u*d,g=u*_,x=h*d,I=h*_;e[0]=m-I*l,e[4]=-o*_,e[8]=x+g*l,e[1]=g+x*l,e[5]=o*d,e[9]=I-m*l,e[2]=-o*h,e[6]=l,e[10]=o*u}else if(t.order==="ZYX"){let m=o*d,g=o*_,x=l*d,I=l*_;e[0]=u*d,e[4]=x*h-g,e[8]=m*h+I,e[1]=u*_,e[5]=I*h+m,e[9]=g*h-x,e[2]=-h,e[6]=l*u,e[10]=o*u}else if(t.order==="YZX"){let m=o*u,g=o*h,x=l*u,I=l*h;e[0]=u*d,e[4]=I-m*_,e[8]=x*_+g,e[1]=_,e[5]=o*d,e[9]=-l*d,e[2]=-h*d,e[6]=g*_+x,e[10]=m-I*_}else if(t.order==="XZY"){let m=o*u,g=o*h,x=l*u,I=l*h;e[0]=u*d,e[4]=-_,e[8]=h*d,e[1]=m*_+I,e[5]=o*d,e[9]=g*_-x,e[2]=x*_-g,e[6]=l*d,e[10]=I*_+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xx,t,_x)}lookAt(t,e,n){let s=this.elements;return Si.subVectors(t,e),Si.lengthSq()===0&&(Si.z=1),Si.normalize(),cr.crossVectors(n,Si),cr.lengthSq()===0&&(Math.abs(n.z)===1?Si.x+=1e-4:Si.z+=1e-4,Si.normalize(),cr.crossVectors(n,Si)),cr.normalize(),Xl.crossVectors(Si,cr),s[0]=cr.x,s[4]=Xl.x,s[8]=Si.x,s[1]=cr.y,s[5]=Xl.y,s[9]=Si.y,s[2]=cr.z,s[6]=Xl.z,s[10]=Si.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[4],u=n[8],h=n[12],d=n[1],_=n[5],m=n[9],g=n[13],x=n[2],I=n[6],p=n[10],y=n[14],E=n[3],D=n[7],R=n[11],G=n[15],k=s[0],M=s[4],C=s[8],Z=s[12],q=s[1],tt=s[5],$=s[9],it=s[13],Y=s[2],ut=s[6],pt=s[10],ct=s[14],Ft=s[3],mt=s[7],St=s[11],wt=s[15];return r[0]=o*k+l*q+u*Y+h*Ft,r[4]=o*M+l*tt+u*ut+h*mt,r[8]=o*C+l*$+u*pt+h*St,r[12]=o*Z+l*it+u*ct+h*wt,r[1]=d*k+_*q+m*Y+g*Ft,r[5]=d*M+_*tt+m*ut+g*mt,r[9]=d*C+_*$+m*pt+g*St,r[13]=d*Z+_*it+m*ct+g*wt,r[2]=x*k+I*q+p*Y+y*Ft,r[6]=x*M+I*tt+p*ut+y*mt,r[10]=x*C+I*$+p*pt+y*St,r[14]=x*Z+I*it+p*ct+y*wt,r[3]=E*k+D*q+R*Y+G*Ft,r[7]=E*M+D*tt+R*ut+G*mt,r[11]=E*C+D*$+R*pt+G*St,r[15]=E*Z+D*it+R*ct+G*wt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],l=t[5],u=t[9],h=t[13],d=t[2],_=t[6],m=t[10],g=t[14],x=t[3],I=t[7],p=t[11],y=t[15],E=u*g-h*m,D=l*g-h*_,R=l*m-u*_,G=o*g-h*d,k=o*m-u*d,M=o*_-l*d;return e*(I*E-p*D+y*R)-n*(x*E-p*G+y*k)+s*(x*D-I*G+y*M)-r*(x*R-I*k+p*M)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],l=t[9],u=t[2],h=t[6],d=t[10];return e*(o*d-l*h)-n*(r*d-l*u)+s*(r*h-o*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],u=t[6],h=t[7],d=t[8],_=t[9],m=t[10],g=t[11],x=t[12],I=t[13],p=t[14],y=t[15],E=e*l-n*o,D=e*u-s*o,R=e*h-r*o,G=n*u-s*l,k=n*h-r*l,M=s*h-r*u,C=d*I-_*x,Z=d*p-m*x,q=d*y-g*x,tt=_*p-m*I,$=_*y-g*I,it=m*y-g*p,Y=E*it-D*$+R*tt+G*q-k*Z+M*C;if(Y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ut=1/Y;return t[0]=(l*it-u*$+h*tt)*ut,t[1]=(s*$-n*it-r*tt)*ut,t[2]=(I*M-p*k+y*G)*ut,t[3]=(m*k-_*M-g*G)*ut,t[4]=(u*q-o*it-h*Z)*ut,t[5]=(e*it-s*q+r*Z)*ut,t[6]=(p*R-x*M-y*D)*ut,t[7]=(d*M-m*R+g*D)*ut,t[8]=(o*$-l*q+h*C)*ut,t[9]=(n*q-e*$-r*C)*ut,t[10]=(x*k-I*R+y*E)*ut,t[11]=(_*R-d*k-g*E)*ut,t[12]=(l*Z-o*tt-u*C)*ut,t[13]=(e*tt-n*Z+s*C)*ut,t[14]=(I*D-x*G-p*E)*ut,t[15]=(d*G-_*D+m*E)*ut,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,l=t.y,u=t.z,h=r*o,d=r*l;return this.set(h*o+n,h*l-s*u,h*u+s*l,0,h*l+s*u,d*l+n,d*u-s*o,0,h*u-s*l,d*u+s*o,r*u*u+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,l=e._z,u=e._w,h=r+r,d=o+o,_=l+l,m=r*h,g=r*d,x=r*_,I=o*d,p=o*_,y=l*_,E=u*h,D=u*d,R=u*_,G=n.x,k=n.y,M=n.z;return s[0]=(1-(I+y))*G,s[1]=(g+R)*G,s[2]=(x-D)*G,s[3]=0,s[4]=(g-R)*k,s[5]=(1-(m+y))*k,s[6]=(p+E)*k,s[7]=0,s[8]=(x+D)*M,s[9]=(p-E)*M,s[10]=(1-(m+I))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=ga.set(s[0],s[1],s[2]).length(),l=ga.set(s[4],s[5],s[6]).length(),u=ga.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Zi.copy(this);let h=1/o,d=1/l,_=1/u;return Zi.elements[0]*=h,Zi.elements[1]*=h,Zi.elements[2]*=h,Zi.elements[4]*=d,Zi.elements[5]*=d,Zi.elements[6]*=d,Zi.elements[8]*=_,Zi.elements[9]*=_,Zi.elements[10]*=_,e.setFromRotationMatrix(Zi),n.x=o,n.y=l,n.z=u,this}makePerspective(t,e,n,s,r,o,l=Di,u=!1){let h=this.elements,d=2*r/(e-t),_=2*r/(n-s),m=(e+t)/(e-t),g=(n+s)/(n-s),x,I;if(u)x=r/(o-r),I=o*r/(o-r);else if(l===Di)x=-(o+r)/(o-r),I=-2*o*r/(o-r);else if(l===La)x=-o/(o-r),I=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=d,h[4]=0,h[8]=m,h[12]=0,h[1]=0,h[5]=_,h[9]=g,h[13]=0,h[2]=0,h[6]=0,h[10]=x,h[14]=I,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,o,l=Di,u=!1){let h=this.elements,d=2/(e-t),_=2/(n-s),m=-(e+t)/(e-t),g=-(n+s)/(n-s),x,I;if(u)x=1/(o-r),I=o/(o-r);else if(l===Di)x=-2/(o-r),I=-(o+r)/(o-r);else if(l===La)x=-1/(o-r),I=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=d,h[4]=0,h[8]=0,h[12]=m,h[1]=0,h[5]=_,h[9]=0,h[13]=g,h[2]=0,h[6]=0,h[10]=x,h[14]=I,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ga=new X,Zi=new nn,xx=new X(0,0,0),_x=new X(1,1,1),cr=new X,Xl=new X,Si=new X,kp=new nn,Hp=new Ai,Os=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],l=s[8],u=s[1],h=s[5],d=s[9],_=s[2],m=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,g),this._z=Math.atan2(u,h)):(this._y=Math.atan2(-_,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-_,g),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(u,r));break;case"ZYX":this._y=Math.asin(-Xe(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(m,g),this._z=Math.atan2(u,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-_,r)):(this._x=0,this._y=Math.atan2(l,g));break;case"XZY":this._z=Math.asin(-Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,h),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-d,g),this._y=0);break;default:Re("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return kp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hp.setFromEuler(this),this.setFromQuaternion(Hp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Os.DEFAULT_ORDER="XYZ";var Ua=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},yx=0,zp=new X,xa=new Ai,Ps=new nn,ql=new X,Ao=new X,vx=new X,Mx=new Ai,Gp=new X(1,0,0),Vp=new X(0,1,0),Wp=new X(0,0,1),Xp={type:"added"},bx={type:"removed"},_a={type:"childadded",child:null},Wu={type:"childremoved",child:null},Bn=class i extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yx++}),this.uuid=Ka(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new Os,n=new Ai,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nn},normalMatrix:{value:new Ue}}),this.matrix=new nn,this.matrixWorld=new nn,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xa.setFromAxisAngle(t,e),this.quaternion.multiply(xa),this}rotateOnWorldAxis(t,e){return xa.setFromAxisAngle(t,e),this.quaternion.premultiply(xa),this}rotateX(t){return this.rotateOnAxis(Gp,t)}rotateY(t){return this.rotateOnAxis(Vp,t)}rotateZ(t){return this.rotateOnAxis(Wp,t)}translateOnAxis(t,e){return zp.copy(t).applyQuaternion(this.quaternion),this.position.add(zp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gp,t)}translateY(t){return this.translateOnAxis(Vp,t)}translateZ(t){return this.translateOnAxis(Wp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ps.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ql.copy(t):ql.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ps.lookAt(Ao,ql,this.up):Ps.lookAt(ql,Ao,this.up),this.quaternion.setFromRotationMatrix(Ps),s&&(Ps.extractRotation(s.matrixWorld),xa.setFromRotationMatrix(Ps),this.quaternion.premultiply(xa.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ie("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xp),_a.child=t,this.dispatchEvent(_a),_a.child=null):Ie("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bx),Wu.child=t,this.dispatchEvent(Wu),Wu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ps.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ps.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ps),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xp),_a.child=t,this.dispatchEvent(_a),_a.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,t,vx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,Mx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,u){return l[u.uuid]===void 0&&(l[u.uuid]=u.toJSON(t)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let u=l.shapes;if(Array.isArray(u))for(let h=0,d=u.length;h<d;h++){let _=u[h];r(t.shapes,_)}else r(t.shapes,u)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let u=0,h=this.material.length;u<h;u++)l.push(r(t.materials,this.material[u]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let u=this.animations[l];s.animations.push(r(t.animations,u))}}if(e){let l=o(t.geometries),u=o(t.materials),h=o(t.textures),d=o(t.images),_=o(t.shapes),m=o(t.skeletons),g=o(t.animations),x=o(t.nodes);l.length>0&&(n.geometries=l),u.length>0&&(n.materials=u),h.length>0&&(n.textures=h),d.length>0&&(n.images=d),_.length>0&&(n.shapes=_),m.length>0&&(n.skeletons=m),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(l){let u=[];for(let h in l){let d=l[h];delete d.metadata,u.push(d)}return u}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Bn.DEFAULT_UP=new X(0,1,0);Bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ti=class extends Bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sx={type:"move"},Oa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,l=this._targetRay,u=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let I of t.hand.values()){let p=e.getJointPose(I,n),y=this._getHandJoint(h,I);p!==null&&(y.matrix.fromArray(p.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=p.radius),y.visible=p!==null}let d=h.joints["index-finger-tip"],_=h.joints["thumb-tip"],m=d.position.distanceTo(_.position),g=.02,x=.005;h.inputState.pinching&&m>g+x?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&m<=g-x&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else u!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(u.matrix.fromArray(r.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,r.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(r.linearVelocity)):u.hasLinearVelocity=!1,r.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(r.angularVelocity)):u.hasAngularVelocity=!1,u.eventsEnabled&&u.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Sx)))}return l!==null&&(l.visible=s!==null),u!==null&&(u.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ti;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Km={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hr={h:0,s:0,l:0},Yl={h:0,s:0,l:0};function Xu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ce=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$e.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=$e.workingColorSpace){return this.r=t,this.g=e,this.b=n,$e.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=$e.workingColorSpace){if(t=Hd(t,1),e=Xe(e,0,1),n=Xe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Xu(o,r,t+1/3),this.g=Xu(o,r,t),this.b=Xu(o,r,t-1/3)}return $e.colorSpaceToWorking(this,s),this}setStyle(t,e=en){function n(r){r!==void 0&&parseFloat(r)<1&&Re("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Re("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Re("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let n=Km[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Re("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fs(t.r),this.g=Fs(t.g),this.b=Fs(t.b),this}copyLinearToSRGB(t){return this.r=Ca(t.r),this.g=Ca(t.g),this.b=Ca(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return $e.workingToColorSpace(ri.copy(this),t),Math.round(Xe(ri.r*255,0,255))*65536+Math.round(Xe(ri.g*255,0,255))*256+Math.round(Xe(ri.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$e.workingColorSpace){$e.workingToColorSpace(ri.copy(this),e);let n=ri.r,s=ri.g,r=ri.b,o=Math.max(n,s,r),l=Math.min(n,s,r),u,h,d=(l+o)/2;if(l===o)u=0,h=0;else{let _=o-l;switch(h=d<=.5?_/(o+l):_/(2-o-l),o){case n:u=(s-r)/_+(s<r?6:0);break;case s:u=(r-n)/_+2;break;case r:u=(n-s)/_+4;break}u/=6}return t.h=u,t.s=h,t.l=d,t}getRGB(t,e=$e.workingColorSpace){return $e.workingToColorSpace(ri.copy(this),e),t.r=ri.r,t.g=ri.g,t.b=ri.b,t}getStyle(t=en){$e.workingToColorSpace(ri.copy(this),t);let e=ri.r,n=ri.g,s=ri.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(hr),this.setHSL(hr.h+t,hr.s+e,hr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(hr),t.getHSL(Yl);let n=Uo(hr.h,Yl.h,e),s=Uo(hr.s,Yl.s,e),r=Uo(hr.l,Yl.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ri=new Ce;Ce.NAMES=Km;var Ba=class extends Bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Os,this.environmentIntensity=1,this.environmentRotation=new Os,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ki=new X,Is=new X,qu=new X,Ls=new X,ya=new X,va=new X,qp=new X,Yu=new X,Zu=new X,Ku=new X,Ju=new Mn,$u=new Mn,ju=new Mn,pr=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ki.subVectors(t,e),s.cross(Ki);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ki.subVectors(s,e),Is.subVectors(n,e),qu.subVectors(t,e);let o=Ki.dot(Ki),l=Ki.dot(Is),u=Ki.dot(qu),h=Is.dot(Is),d=Is.dot(qu),_=o*h-l*l;if(_===0)return r.set(0,0,0),null;let m=1/_,g=(h*u-l*d)*m,x=(o*d-l*u)*m;return r.set(1-g-x,x,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ls)===null?!1:Ls.x>=0&&Ls.y>=0&&Ls.x+Ls.y<=1}static getInterpolation(t,e,n,s,r,o,l,u){return this.getBarycoord(t,e,n,s,Ls)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(r,Ls.x),u.addScaledVector(o,Ls.y),u.addScaledVector(l,Ls.z),u)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ju.setScalar(0),$u.setScalar(0),ju.setScalar(0),Ju.fromBufferAttribute(t,e),$u.fromBufferAttribute(t,n),ju.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ju,r.x),o.addScaledVector($u,r.y),o.addScaledVector(ju,r.z),o}static isFrontFacing(t,e,n,s){return Ki.subVectors(n,e),Is.subVectors(t,e),Ki.cross(Is).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ki.subVectors(this.c,this.b),Is.subVectors(this.a,this.b),Ki.cross(Is).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,l;ya.subVectors(s,n),va.subVectors(r,n),Yu.subVectors(t,n);let u=ya.dot(Yu),h=va.dot(Yu);if(u<=0&&h<=0)return e.copy(n);Zu.subVectors(t,s);let d=ya.dot(Zu),_=va.dot(Zu);if(d>=0&&_<=d)return e.copy(s);let m=u*_-d*h;if(m<=0&&u>=0&&d<=0&&u-d>0)return o=u/(u-d),e.copy(n).addScaledVector(ya,o);Ku.subVectors(t,r);let g=ya.dot(Ku),x=va.dot(Ku);if(x>=0&&g<=x)return e.copy(r);let I=g*h-u*x;if(I<=0&&h>=0&&x<=0)return l=h/(h-x),e.copy(n).addScaledVector(va,l);let p=d*x-g*_;if(p<=0&&_-d>=0&&g-x>=0)return qp.subVectors(r,s),l=(_-d)/(_-d+(g-x)),e.copy(s).addScaledVector(qp,l);let y=1/(p+I+m);return o=I*y,l=m*y,e.copy(n).addScaledVector(ya,o).addScaledVector(va,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},us=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ji.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ji.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ji.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,Ji):Ji.fromBufferAttribute(r,o),Ji.applyMatrix4(t.matrixWorld),this.expandByPoint(Ji);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zl.copy(n.boundingBox)),Zl.applyMatrix4(t.matrixWorld),this.union(Zl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ji),Ji.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ro),Kl.subVectors(this.max,Ro),Ma.subVectors(t.a,Ro),ba.subVectors(t.b,Ro),Sa.subVectors(t.c,Ro),ur.subVectors(ba,Ma),dr.subVectors(Sa,ba),kr.subVectors(Ma,Sa);let e=[0,-ur.z,ur.y,0,-dr.z,dr.y,0,-kr.z,kr.y,ur.z,0,-ur.x,dr.z,0,-dr.x,kr.z,0,-kr.x,-ur.y,ur.x,0,-dr.y,dr.x,0,-kr.y,kr.x,0];return!Qu(e,Ma,ba,Sa,Kl)||(e=[1,0,0,0,1,0,0,0,1],!Qu(e,Ma,ba,Sa,Kl))?!1:(Jl.crossVectors(ur,dr),e=[Jl.x,Jl.y,Jl.z],Qu(e,Ma,ba,Sa,Kl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ji).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ji).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ns),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ns=[new X,new X,new X,new X,new X,new X,new X,new X],Ji=new X,Zl=new us,Ma=new X,ba=new X,Sa=new X,ur=new X,dr=new X,kr=new X,Ro=new X,Kl=new X,Jl=new X,Hr=new X;function Qu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Hr.fromArray(i,r);let l=s.x*Math.abs(Hr.x)+s.y*Math.abs(Hr.y)+s.z*Math.abs(Hr.z),u=t.dot(Hr),h=e.dot(Hr),d=n.dot(Hr);if(Math.max(-Math.max(u,h,d),Math.min(u,h,d))>l)return!1}return!0}var Dn=new X,$l=new ue,Ex=0,fi=class extends $i{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ex++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Gm,this.updateRanges=[],this.gpuType=pi,this.version=0,this._normalizationScale=t!==void 0?Gd(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)$l.fromBufferAttribute(this,e),$l.applyMatrix3(t),this.setXY(e,$l.x,$l.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.applyMatrix3(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.applyMatrix4(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.applyNormalMatrix(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.transformDirection(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ym(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Zm(t,this.array)}};var Wo=class extends fi{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Xo=class extends fi{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Be=class extends fi{constructor(t,e,n){super(new Float32Array(t),e,n)}},wx=new us,Co=new X,td=new X,Bs=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):wx.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Co.subVectors(t,this.center);let e=Co.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Co,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(td.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Co.copy(t.center).add(td)),this.expandByPoint(Co.copy(t.center).sub(td))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Tx=0,Ni=new nn,ed=new Bn,Ea=new X,Ei=new us,Po=new us,Wn=new X,bn=class i extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tx++}),this.uuid=Ka(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($g(t)?Xo:Wo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ue().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ni.makeRotationFromQuaternion(t),this.applyMatrix4(Ni),this}rotateX(t){return Ni.makeRotationX(t),this.applyMatrix4(Ni),this}rotateY(t){return Ni.makeRotationY(t),this.applyMatrix4(Ni),this}rotateZ(t){return Ni.makeRotationZ(t),this.applyMatrix4(Ni),this}translate(t,e,n){return Ni.makeTranslation(t,e,n),this.applyMatrix4(Ni),this}scale(t,e,n){return Ni.makeScale(t,e,n),this.applyMatrix4(Ni),this}lookAt(t){return ed.lookAt(t),ed.updateMatrix(),this.applyMatrix4(ed.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ea).negate(),this.translate(Ea.x,Ea.y,Ea.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Be(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new us);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ei.setFromBufferAttribute(r),this.morphTargetsRelative?(Wn.addVectors(this.boundingBox.min,Ei.min),this.boundingBox.expandByPoint(Wn),Wn.addVectors(this.boundingBox.max,Ei.max),this.boundingBox.expandByPoint(Wn)):(this.boundingBox.expandByPoint(Ei.min),this.boundingBox.expandByPoint(Ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(Ei.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let l=e[r];Po.setFromBufferAttribute(l),this.morphTargetsRelative?(Wn.addVectors(Ei.min,Po.min),Ei.expandByPoint(Wn),Wn.addVectors(Ei.max,Po.max),Ei.expandByPoint(Wn)):(Ei.expandByPoint(Po.min),Ei.expandByPoint(Po.max))}Ei.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Wn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Wn));if(e)for(let r=0,o=e.length;r<o;r++){let l=e[r],u=this.morphTargetsRelative;for(let h=0,d=l.count;h<d;h++)Wn.fromBufferAttribute(l,h),u&&(Ea.fromBufferAttribute(t,h),Wn.add(Ea)),s=Math.max(s,n.distanceToSquared(Wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new fi(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],u=[],h=new Uint8Array(n.count);for(let Z=0;Z<n.count;Z++)l[Z]=new X,u[Z]=new X;let d=new X,_=new X,m=new X,g=new ue,x=new ue,I=new ue,p=new X,y=new X;function E(Z,q,tt){h[Z]=h[q]=h[tt]=1,d.fromBufferAttribute(n,Z),_.fromBufferAttribute(n,q),m.fromBufferAttribute(n,tt),g.fromBufferAttribute(r,Z),x.fromBufferAttribute(r,q),I.fromBufferAttribute(r,tt),_.sub(d),m.sub(d),x.sub(g),I.sub(g);let $=1/(x.x*I.y-I.x*x.y);isFinite($)&&(p.copy(_).multiplyScalar(I.y).addScaledVector(m,-x.y).multiplyScalar($),y.copy(m).multiplyScalar(x.x).addScaledVector(_,-I.x).multiplyScalar($),l[Z].add(p),l[q].add(p),l[tt].add(p),u[Z].add(y),u[q].add(y),u[tt].add(y))}let D=this.groups;D.length===0&&(D=[{start:0,count:t.count}]);for(let Z=0,q=D.length;Z<q;++Z){let tt=D[Z],$=tt.start,it=tt.count;for(let Y=$,ut=$+it;Y<ut;Y+=3)E(t.getX(Y+0),t.getX(Y+1),t.getX(Y+2))}let R=new X,G=new X,k=new X,M=new X;function C(Z){k.fromBufferAttribute(s,Z),M.copy(k);let q=l[Z];R.copy(q),R.sub(k.multiplyScalar(k.dot(q))).normalize(),G.crossVectors(M,q);let $=G.dot(u[Z])<0?-1:1;o.setXYZW(Z,R.x,R.y,R.z,$)}for(let Z=0,q=n.count;Z<q;++Z)h[Z]&&C(Z);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new fi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,g=n.count;m<g;m++)n.setXYZ(m,0,0,0);let s=new X,r=new X,o=new X,l=new X,u=new X,h=new X,d=new X,_=new X;if(t)for(let m=0,g=t.count;m<g;m+=3){let x=t.getX(m+0),I=t.getX(m+1),p=t.getX(m+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,I),o.fromBufferAttribute(e,p),d.subVectors(o,r),_.subVectors(s,r),d.cross(_),l.fromBufferAttribute(n,x),u.fromBufferAttribute(n,I),h.fromBufferAttribute(n,p),l.add(d),u.add(d),h.add(d),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(I,u.x,u.y,u.z),n.setXYZ(p,h.x,h.y,h.z)}else for(let m=0,g=e.count;m<g;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),o.fromBufferAttribute(e,m+2),d.subVectors(o,r),_.subVectors(s,r),d.cross(_),n.setXYZ(m+0,d.x,d.y,d.z),n.setXYZ(m+1,d.x,d.y,d.z),n.setXYZ(m+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Wn.fromBufferAttribute(t,e),Wn.normalize(),t.setXYZ(e,Wn.x,Wn.y,Wn.z)}toNonIndexed(){function t(l,u){let h=l.array,d=l.itemSize,_=l.normalized,m=new h.constructor(u.length*d),g=0,x=0;for(let I=0,p=u.length;I<p;I++){l.isInterleavedBufferAttribute?g=u[I]*l.data.stride+l.offset:g=u[I]*d;for(let y=0;y<d;y++)m[x++]=h[g++]}return new fi(m,d,_)}if(this.index===null)return Re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let u=s[l],h=t(u,n);e.setAttribute(l,h)}let r=this.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,_=h.length;d<_;d++){let m=h[d],g=t(m,n);u.push(g)}e.morphAttributes[l]=u}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let u=this.parameters;for(let h in u)u[h]!==void 0&&(t[h]=u[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let u in n){let h=n[u];t.data.attributes[u]=h.toJSON(t.data)}let s={},r=!1;for(let u in this.morphAttributes){let h=this.morphAttributes[u],d=[];for(let _=0,m=h.length;_<m;_++){let g=h[_];d.push(g.toJSON(t.data))}d.length>0&&(s[u]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let d=s[h];this.setAttribute(h,d.clone(e))}let r=t.morphAttributes;for(let h in r){let d=[],_=r[h];for(let m=0,g=_.length;m<g;m++)d.push(_[m].clone(e));this.morphAttributes[h]=d}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,d=o.length;h<d;h++){let _=o[h];this.addGroup(_.start,_.count,_.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let u=t.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var nd=new X,Ax=new X,Rx=new Ue,wi=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=nd.subVectors(n,e).cross(Ax.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(nd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Rx.getNormalMatrix(t),s=this.coplanarPoint(nd).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Cx=0,ks=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cx++}),this.uuid=Ka(),this.name="",this.type="Material",this.blending=qa,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rl,this.blendDst=al,this.blendEquation=Zr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=Pa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Um,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mc,this.stencilZFail=mc,this.stencilZPass=mc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Re(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Re(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let u=r[l];delete u.metadata,o.push(u)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ce().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new wi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ue().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ds=new X,id=new X,jl=new X,Ql=new X,mr=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ds)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ds.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ds.copy(this.origin).addScaledVector(this.direction,e),Ds.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){id.copy(t).add(e).multiplyScalar(.5),jl.copy(e).sub(t).normalize(),Ql.copy(this.origin).sub(id);let r=t.distanceTo(e)*.5,o=-this.direction.dot(jl),l=Ql.dot(this.direction),u=-Ql.dot(jl),h=Ql.lengthSq(),d=Math.abs(1-o*o),_,m,g,x;if(d>0)if(_=o*u-l,m=o*l-u,x=r*d,_>=0)if(m>=-x)if(m<=x){let I=1/d;_*=I,m*=I,g=_*(_+o*m+2*l)+m*(o*_+m+2*u)+h}else m=r,_=Math.max(0,-(o*m+l)),g=-_*_+m*(m+2*u)+h;else m=-r,_=Math.max(0,-(o*m+l)),g=-_*_+m*(m+2*u)+h;else m<=-x?(_=Math.max(0,-(-o*r+l)),m=_>0?-r:Math.min(Math.max(-r,-u),r),g=-_*_+m*(m+2*u)+h):m<=x?(_=0,m=Math.min(Math.max(-r,-u),r),g=m*(m+2*u)+h):(_=Math.max(0,-(o*r+l)),m=_>0?r:Math.min(Math.max(-r,-u),r),g=-_*_+m*(m+2*u)+h);else m=o>0?-r:r,_=Math.max(0,-(o*m+l)),g=-_*_+m*(m+2*u)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,_),s&&s.copy(id).addScaledVector(jl,m),g}intersectSphere(t,e){if(t.radius<0)return null;Ds.subVectors(t.center,this.origin);let n=Ds.dot(this.direction),s=Ds.dot(Ds)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,u=n+o;return u<0?null:l<0?this.at(u,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,l,u,h=1/this.direction.x,d=1/this.direction.y,_=1/this.direction.z,m=this.origin;return h>=0?(n=(t.min.x-m.x)*h,s=(t.max.x-m.x)*h):(n=(t.max.x-m.x)*h,s=(t.min.x-m.x)*h),d>=0?(r=(t.min.y-m.y)*d,o=(t.max.y-m.y)*d):(r=(t.max.y-m.y)*d,o=(t.min.y-m.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),_>=0?(l=(t.min.z-m.z)*_,u=(t.max.z-m.z)*_):(l=(t.max.z-m.z)*_,u=(t.min.z-m.z)*_),n>u||l>s)||((l>n||n!==n)&&(n=l),(u<s||s!==s)&&(s=u),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ds)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,l=this.direction,u=l.x,h=l.y,d=l.z,_=t.x-o.x,m=t.y-o.y,g=t.z-o.z,x=e.x-o.x,I=e.y-o.y,p=e.z-o.z,y=n.x-o.x,E=n.y-o.y,D=n.z-o.z,R=Math.abs(u),G=Math.abs(h),k=Math.abs(d),M,C,Z,q,tt,$,it,Y,ut,pt,ct,Ft;if(R>=G&&R>=k?(Z=u,$=_,ut=x,Ft=y,u>=0?(M=h,C=d,q=m,tt=g,it=I,Y=p,pt=E,ct=D):(M=d,C=h,q=g,tt=m,it=p,Y=I,pt=D,ct=E)):G>=k?(Z=h,$=m,ut=I,Ft=E,h>=0?(M=d,C=u,q=g,tt=_,it=p,Y=x,pt=D,ct=y):(M=u,C=d,q=_,tt=g,it=x,Y=p,pt=y,ct=D)):(Z=d,$=g,ut=p,Ft=D,d>=0?(M=u,C=h,q=_,tt=m,it=x,Y=I,pt=y,ct=E):(M=h,C=u,q=m,tt=_,it=I,Y=x,pt=E,ct=y)),Z===0)return null;let mt=M/Z,St=C/Z,wt=1/Z,re=q-mt*$,Se=tt-St*$,_t=it-mt*ut,Kt=Y-St*ut,ne=pt-mt*Ft,ce=ct-St*Ft,$t=ne*Kt-ce*_t,Ht=re*ce-Se*ne,Qt=_t*Se-Kt*re;if(s){if($t<0||Ht<0||Qt<0)return null}else if(($t<0||Ht<0||Qt<0)&&($t>0||Ht>0||Qt>0))return null;let Nt=$t+Ht+Qt;if(Nt===0)return null;let pe=wt*($t*$+Ht*ut+Qt*Ft);return(Nt>0?pe<0:pe>0)?null:this.at(pe/Nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oi=class extends ks{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Os,this.combine=bd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Yp=new nn,zr=new mr,tc=new Bs,Zp=new X,ec=new X,nc=new X,ic=new X,sd=new X,sc=new X,Kp=new X,rc=new X,be=class extends Bn{constructor(t=new bn,e=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(r&&l){sc.set(0,0,0);for(let u=0,h=r.length;u<h;u++){let d=l[u],_=r[u];d!==0&&(sd.fromBufferAttribute(_,t),o?sc.addScaledVector(sd,d):sc.addScaledVector(sd.sub(e),d))}e.add(sc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tc.copy(n.boundingSphere),tc.applyMatrix4(r),zr.copy(t.ray).recast(t.near),!(tc.containsPoint(zr.origin)===!1&&(zr.intersectSphere(tc,Zp)===null||zr.origin.distanceToSquared(Zp)>(t.far-t.near)**2))&&(Yp.copy(r).invert(),zr.copy(t.ray).applyMatrix4(Yp),!(n.boundingBox!==null&&zr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,l=r.index,u=r.attributes.position,h=r.attributes.uv,d=r.attributes.uv1,_=r.attributes.normal,m=r.groups,g=r.drawRange;if(l!==null)if(Array.isArray(o))for(let x=0,I=m.length;x<I;x++){let p=m[x],y=o[p.materialIndex],E=Math.max(p.start,g.start),D=Math.min(l.count,Math.min(p.start+p.count,g.start+g.count));for(let R=E,G=D;R<G;R+=3){let k=l.getX(R),M=l.getX(R+1),C=l.getX(R+2);s=ac(this,y,t,n,h,d,_,k,M,C),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),I=Math.min(l.count,g.start+g.count);for(let p=x,y=I;p<y;p+=3){let E=l.getX(p),D=l.getX(p+1),R=l.getX(p+2);s=ac(this,o,t,n,h,d,_,E,D,R),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(u!==void 0)if(Array.isArray(o))for(let x=0,I=m.length;x<I;x++){let p=m[x],y=o[p.materialIndex],E=Math.max(p.start,g.start),D=Math.min(u.count,Math.min(p.start+p.count,g.start+g.count));for(let R=E,G=D;R<G;R+=3){let k=R,M=R+1,C=R+2;s=ac(this,y,t,n,h,d,_,k,M,C),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),I=Math.min(u.count,g.start+g.count);for(let p=x,y=I;p<y;p+=3){let E=p,D=p+1,R=p+2;s=ac(this,o,t,n,h,d,_,E,D,R),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Px(i,t,e,n,s,r,o,l){let u;if(t.side===jn?u=n.intersectTriangle(o,r,s,!0,l):u=n.intersectTriangle(s,r,o,t.side===fs,l),u===null)return null;rc.copy(l),rc.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(rc);return h<e.near||h>e.far?null:{distance:h,point:rc.clone(),object:i}}function ac(i,t,e,n,s,r,o,l,u,h){i.getVertexPosition(l,ec),i.getVertexPosition(u,nc),i.getVertexPosition(h,ic);let d=Px(i,t,e,n,ec,nc,ic,Kp);if(d){let _=new X;pr.getBarycoord(Kp,ec,nc,ic,_),s&&(d.uv=pr.getInterpolatedAttribute(s,l,u,h,_,new ue)),r&&(d.uv1=pr.getInterpolatedAttribute(r,l,u,h,_,new ue)),o&&(d.normal=pr.getInterpolatedAttribute(o,l,u,h,_,new X),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let m={a:l,b:u,c:h,normal:new X,materialIndex:0};pr.getNormal(ec,nc,ic,m.normal),d.face=m,d.barycoord=_}return d}var Vr=class extends $n{constructor(t=null,e=1,n=1,s,r,o,l,u,h=Tn,d=Tn,_,m){super(null,o,l,u,h,d,s,r,_,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qo=class extends fi{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},wa=new nn,Jp=new nn,oc=[],$p=new us,Ix=new nn,Io=new be,Lo=new Bs,Hs=class extends be{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ix)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new us),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wa),$p.copy(t.boundingBox).applyMatrix4(wa),this.boundingBox.union($p)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wa),Lo.copy(t.boundingSphere).applyMatrix4(wa),this.boundingSphere.union(Lo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Io.geometry=this.geometry,Io.material=this.material,Io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lo.copy(this.boundingSphere),Lo.applyMatrix4(n),t.ray.intersectsSphere(Lo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,wa),Jp.multiplyMatrices(n,wa),Io.matrixWorld=Jp,Io.raycast(t,oc);for(let o=0,l=oc.length;o<l;o++){let u=oc[o];u.instanceId=r,u.object=this,e.push(u)}oc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new qo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vr(new Float32Array(s*this.count),s,this.count,lh,pi));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let l=this.geometry.morphTargetsRelative?1:1-o,u=s*t;return r[u]=l,r.set(n,u+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Gr=new Bs,Lx=new ue(.5,.5),lc=new X,gr=class{constructor(t=new wi,e=new wi,n=new wi,s=new wi,r=new wi,o=new wi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Di,n=!1){let s=this.planes,r=t.elements,o=r[0],l=r[1],u=r[2],h=r[3],d=r[4],_=r[5],m=r[6],g=r[7],x=r[8],I=r[9],p=r[10],y=r[11],E=r[12],D=r[13],R=r[14],G=r[15];if(s[0].setComponents(h-o,g-d,y-x,G-E).normalize(),s[1].setComponents(h+o,g+d,y+x,G+E).normalize(),s[2].setComponents(h+l,g+_,y+I,G+D).normalize(),s[3].setComponents(h-l,g-_,y-I,G-D).normalize(),n)s[4].setComponents(u,m,p,R).normalize(),s[5].setComponents(h-u,g-m,y-p,G-R).normalize();else if(s[4].setComponents(h-u,g-m,y-p,G-R).normalize(),e===Di)s[5].setComponents(h+u,g+m,y+p,G+R).normalize();else if(e===La)s[5].setComponents(u,m,p,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gr)}intersectsSprite(t){Gr.center.set(0,0,0);let e=Lx.distanceTo(t.center);return Gr.radius=.7071067811865476+e,Gr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(lc.x=s.normal.x>0?t.max.x:t.min.x,lc.y=s.normal.y>0?t.max.y:t.min.y,lc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(lc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},jp=new nn,Rc=class i{constructor(){this.coordinateSystem=Di,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];jp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new gr),n[s].setFromProjectionMatrix(jp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new gr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ka=class extends ks{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Cc=new X,Pc=new X,Qp=new nn,No=new mr,cc=new Bs,rd=new X,tm=new X,Yo=class extends Bn{constructor(t=new bn,e=new ka){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Cc.fromBufferAttribute(e,s-1),Pc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Cc.distanceTo(Pc);t.setAttribute("lineDistance",new Be(n,1))}else Re("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cc.copy(n.boundingSphere),cc.applyMatrix4(s),cc.radius+=r,t.ray.intersectsSphere(cc)===!1)return;Qp.copy(s).invert(),No.copy(t.ray).applyMatrix4(Qp);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),u=l*l,h=this.isLineSegments?2:1,d=n.index,m=n.attributes.position;if(d!==null){let g=Math.max(0,o.start),x=Math.min(d.count,o.start+o.count);for(let I=g,p=x-1;I<p;I+=h){let y=d.getX(I),E=d.getX(I+1),D=hc(this,t,No,u,y,E,I);D&&e.push(D)}if(this.isLineLoop){let I=d.getX(x-1),p=d.getX(g),y=hc(this,t,No,u,I,p,x-1);y&&e.push(y)}}else{let g=Math.max(0,o.start),x=Math.min(m.count,o.start+o.count);for(let I=g,p=x-1;I<p;I+=h){let y=hc(this,t,No,u,I,I+1,I);y&&e.push(y)}if(this.isLineLoop){let I=hc(this,t,No,u,x-1,g,x-1);I&&e.push(I)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function hc(i,t,e,n,s,r,o){let l=i.geometry.attributes.position;if(Cc.fromBufferAttribute(l,s),Pc.fromBufferAttribute(l,r),e.distanceSqToSegment(Cc,Pc,rd,tm)>n)return;rd.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(rd);if(!(h<t.near||h>t.far))return{distance:h,point:tm.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Zo=class extends $n{constructor(t=[],e=Jr,n,s,r,o,l,u,h,d){super(t,e,n,s,r,o,l,u,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ri=class extends $n{constructor(t,e,n,s,r,o,l,u,h){super(t,e,n,s,r,o,l,u,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zs=class extends $n{constructor(t,e,n=ts,s,r,o,l=Tn,u=Tn,h,d=Us,_=1){if(d!==Us&&d!==Ws)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:_};super(m,s,r,o,l,u,d,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ko=class extends zs{constructor(t,e=ts,n=Jr,s,r,o=Tn,l=Tn,u,h=Us){let d={width:t,height:t,depth:1},_=[d,d,d,d,d,d];super(t,t,e,n,s,r,o,l,u,h),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Jo=class extends $n{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ji=class i extends bn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let u=[],h=[],d=[],_=[],m=0,g=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(u),this.setAttribute("position",new Be(h,3)),this.setAttribute("normal",new Be(d,3)),this.setAttribute("uv",new Be(_,2));function x(I,p,y,E,D,R,G,k,M,C,Z){let q=R/M,tt=G/C,$=R/2,it=G/2,Y=k/2,ut=M+1,pt=C+1,ct=0,Ft=0,mt=new X;for(let St=0;St<pt;St++){let wt=St*tt-it;for(let re=0;re<ut;re++){let Se=re*q-$;mt[I]=Se*E,mt[p]=wt*D,mt[y]=Y,h.push(mt.x,mt.y,mt.z),mt[I]=0,mt[p]=0,mt[y]=k>0?1:-1,d.push(mt.x,mt.y,mt.z),_.push(re/M),_.push(1-St/C),ct+=1}}for(let St=0;St<C;St++)for(let wt=0;wt<M;wt++){let re=m+wt+ut*St,Se=m+wt+ut*(St+1),_t=m+(wt+1)+ut*(St+1),Kt=m+(wt+1)+ut*St;u.push(re,Se,Kt),u.push(Se,_t,Kt),Ft+=6}l.addGroup(g,Ft,Z),g+=Ft,m+=ct}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Qi=class i extends bn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,l=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:u};let h=this;s=Math.floor(s),r=Math.floor(r);let d=[],_=[],m=[],g=[],x=0,I=[],p=n/2,y=0;E(),o===!1&&(t>0&&D(!0),e>0&&D(!1)),this.setIndex(d),this.setAttribute("position",new Be(_,3)),this.setAttribute("normal",new Be(m,3)),this.setAttribute("uv",new Be(g,2));function E(){let R=new X,G=new X,k=0,M=(e-t)/n;for(let C=0;C<=r;C++){let Z=[],q=C/r,tt=q*(e-t)+t;for(let $=0;$<=s;$++){let it=$/s,Y=it*u+l,ut=Math.sin(Y),pt=Math.cos(Y);G.x=tt*ut,G.y=-q*n+p,G.z=tt*pt,_.push(G.x,G.y,G.z),R.set(ut,M,pt).normalize(),m.push(R.x,R.y,R.z),g.push(it,1-q),Z.push(x++)}I.push(Z)}for(let C=0;C<s;C++)for(let Z=0;Z<r;Z++){let q=I[Z][C],tt=I[Z+1][C],$=I[Z+1][C+1],it=I[Z][C+1];(t>0||Z!==0)&&(d.push(q,tt,it),k+=3),(e>0||Z!==r-1)&&(d.push(tt,$,it),k+=3)}h.addGroup(y,k,0),y+=k}function D(R){let G=x,k=new ue,M=new X,C=0,Z=R===!0?t:e,q=R===!0?1:-1;for(let $=1;$<=s;$++)_.push(0,p*q,0),m.push(0,q,0),g.push(.5,.5),x++;let tt=x;for(let $=0;$<=s;$++){let Y=$/s*u+l,ut=Math.cos(Y),pt=Math.sin(Y);M.x=Z*pt,M.y=p*q,M.z=Z*ut,_.push(M.x,M.y,M.z),m.push(0,q,0),k.x=ut*.5+.5,k.y=pt*.5*q+.5,g.push(k.x,k.y),x++}for(let $=0;$<s;$++){let it=G+$,Y=tt+$;R===!0?d.push(Y,Y+1,it):d.push(Y+1,Y,it),C+=3}h.addGroup(y,C,R===!0?1:2),y+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ic=class i extends bn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];l(s),h(n),d(),this.setAttribute("position",new Be(r,3)),this.setAttribute("normal",new Be(r.slice(),3)),this.setAttribute("uv",new Be(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(E){let D=new X,R=new X,G=new X;for(let k=0;k<e.length;k+=3)g(e[k+0],D),g(e[k+1],R),g(e[k+2],G),u(D,R,G,E)}function u(E,D,R,G){let k=G+1,M=[];for(let C=0;C<=k;C++){M[C]=[];let Z=E.clone().lerp(R,C/k),q=D.clone().lerp(R,C/k),tt=k-C;for(let $=0;$<=tt;$++)$===0&&C===k?M[C][$]=Z:M[C][$]=Z.clone().lerp(q,$/tt)}for(let C=0;C<k;C++)for(let Z=0;Z<2*(k-C)-1;Z++){let q=Math.floor(Z/2);Z%2===0?(m(M[C][q+1]),m(M[C+1][q]),m(M[C][q])):(m(M[C][q+1]),m(M[C+1][q+1]),m(M[C+1][q]))}}function h(E){let D=new X;for(let R=0;R<r.length;R+=3)D.x=r[R+0],D.y=r[R+1],D.z=r[R+2],D.normalize().multiplyScalar(E),r[R+0]=D.x,r[R+1]=D.y,r[R+2]=D.z}function d(){let E=new X;for(let D=0;D<r.length;D+=3){E.x=r[D+0],E.y=r[D+1],E.z=r[D+2];let R=p(E)/2/Math.PI+.5,G=y(E)/Math.PI+.5;o.push(R,1-G)}x(),_()}function _(){for(let E=0;E<o.length;E+=6){let D=o[E+0],R=o[E+2],G=o[E+4],k=Math.max(D,R,G),M=Math.min(D,R,G);k>.9&&M<.1&&(D<.2&&(o[E+0]+=1),R<.2&&(o[E+2]+=1),G<.2&&(o[E+4]+=1))}}function m(E){r.push(E.x,E.y,E.z)}function g(E,D){let R=E*3;D.x=t[R+0],D.y=t[R+1],D.z=t[R+2]}function x(){let E=new X,D=new X,R=new X,G=new X,k=new ue,M=new ue,C=new ue;for(let Z=0,q=0;Z<r.length;Z+=9,q+=6){E.set(r[Z+0],r[Z+1],r[Z+2]),D.set(r[Z+3],r[Z+4],r[Z+5]),R.set(r[Z+6],r[Z+7],r[Z+8]),k.set(o[q+0],o[q+1]),M.set(o[q+2],o[q+3]),C.set(o[q+4],o[q+5]),G.copy(E).add(D).add(R).divideScalar(3);let tt=p(G);I(k,q+0,E,tt),I(M,q+2,D,tt),I(C,q+4,R,tt)}}function I(E,D,R,G){G<0&&E.x===1&&(o[D]=E.x-1),R.x===0&&R.z===0&&(o[D]=G/2/Math.PI+.5)}function p(E){return Math.atan2(E.z,-E.x)}function y(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Fi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Re("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let l=0,u=r-1,h;for(;l<=u;)if(s=Math.floor(l+(u-l)/2),h=n[s]-o,h<0)l=s+1;else if(h>0)u=s-1;else{u=s;break}if(s=u,n[s]===o)return s/(r-1);let d=n[s],m=n[s+1]-d,g=(o-d)/m;return(s+g)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),l=this.getPoint(r),u=e||(o.isVector2?new ue:new X);return u.copy(l).sub(o).normalize(),u}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new X,s=[],r=[],o=[],l=new X,u=new nn;for(let g=0;g<=t;g++){let x=g/t;s[g]=this.getTangentAt(x,new X)}r[0]=new X,o[0]=new X;let h=Number.MAX_VALUE,d=Math.abs(s[0].x),_=Math.abs(s[0].y),m=Math.abs(s[0].z);d<=h&&(h=d,n.set(1,0,0)),_<=h&&(h=_,n.set(0,1,0)),m<=h&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),o[0].crossVectors(s[0],r[0]);for(let g=1;g<=t;g++){if(r[g]=r[g-1].clone(),o[g]=o[g-1].clone(),l.crossVectors(s[g-1],s[g]),l.length()>Number.EPSILON){l.normalize();let x=Math.acos(Xe(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(u.makeRotationAxis(l,x))}o[g].crossVectors(s[g],r[g])}if(e===!0){let g=Math.acos(Xe(r[0].dot(r[t]),-1,1));g/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(g=-g);for(let x=1;x<=t;x++)r[x].applyMatrix4(u.makeRotationAxis(s[x],g*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},$o=class extends Fi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,l=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=l,this.aRotation=u}getPoint(t,e=new ue){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,u=this.aX+this.xRadius*Math.cos(l),h=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let d=Math.cos(this.aRotation),_=Math.sin(this.aRotation),m=u-this.aX,g=h-this.aY;u=m*d-g*_+this.aX,h=m*_+g*d+this.aY}return n.set(u,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Lc=class extends $o{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Wd(){let i=0,t=0,e=0,n=0;function s(r,o,l,u){i=r,t=l,e=-3*r+3*o-2*l-u,n=2*r-2*o+l+u}return{initCatmullRom:function(r,o,l,u,h){s(o,l,h*(l-r),h*(u-o))},initNonuniformCatmullRom:function(r,o,l,u,h,d,_){let m=(o-r)/h-(l-r)/(h+d)+(l-o)/d,g=(l-o)/d-(u-o)/(d+_)+(u-l)/_;m*=d,g*=d,s(o,l,m,g)},calc:function(r){let o=r*r,l=o*r;return i+t*r+e*o+n*l}}}var em=new X,nm=new X,ad=new Wd,od=new Wd,ld=new Wd,Ci=class extends Fi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new X){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,l=Math.floor(o),u=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:u===0&&l===r-1&&(l=r-2,u=1);let h,d;this.closed||l>0?h=s[(l-1)%r]:(nm.subVectors(s[0],s[1]).add(s[0]),h=nm);let _=s[l%r],m=s[(l+1)%r];if(this.closed||l+2<r?d=s[(l+2)%r]:(em.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=em),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,x=Math.pow(h.distanceToSquared(_),g),I=Math.pow(_.distanceToSquared(m),g),p=Math.pow(m.distanceToSquared(d),g);I<1e-4&&(I=1),x<1e-4&&(x=I),p<1e-4&&(p=I),ad.initNonuniformCatmullRom(h.x,_.x,m.x,d.x,x,I,p),od.initNonuniformCatmullRom(h.y,_.y,m.y,d.y,x,I,p),ld.initNonuniformCatmullRom(h.z,_.z,m.z,d.z,x,I,p)}else this.curveType==="catmullrom"&&(ad.initCatmullRom(h.x,_.x,m.x,d.x,this.tension),od.initCatmullRom(h.y,_.y,m.y,d.y,this.tension),ld.initCatmullRom(h.z,_.z,m.z,d.z,this.tension));return n.set(ad.calc(u),od.calc(u),ld.calc(u)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function im(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,l=i*i,u=i*l;return(2*e-2*n+r+o)*u+(-3*e+3*n-2*r-o)*l+r*i+e}function Nx(i,t){let e=1-i;return e*e*t}function Dx(i,t){return 2*(1-i)*i*t}function Fx(i,t){return i*i*t}function Oo(i,t,e,n){return Nx(i,t)+Dx(i,e)+Fx(i,n)}function Ux(i,t){let e=1-i;return e*e*e*t}function Ox(i,t){let e=1-i;return 3*e*e*i*t}function Bx(i,t){return 3*(1-i)*i*i*t}function kx(i,t){return i*i*i*t}function Bo(i,t,e,n,s){return Ux(i,t)+Ox(i,e)+Bx(i,n)+kx(i,s)}var Nc=class extends Fi{constructor(t=new ue,e=new ue,n=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ue){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(Bo(t,s.x,r.x,o.x,l.x),Bo(t,s.y,r.y,o.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Dc=class extends Fi{constructor(t=new X,e=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(Bo(t,s.x,r.x,o.x,l.x),Bo(t,s.y,r.y,o.y,l.y),Bo(t,s.z,r.z,o.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fc=class extends Fi{constructor(t=new ue,e=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ue){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ue){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uc=class extends Fi{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oc=class extends Fi{constructor(t=new ue,e=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ue){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Oo(t,s.x,r.x,o.x),Oo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jo=class extends Fi{constructor(t=new X,e=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Oo(t,s.x,r.x,o.x),Oo(t,s.y,r.y,o.y),Oo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bc=class extends Fi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ue){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),l=r-o,u=s[o===0?o:o-1],h=s[o],d=s[o>s.length-2?s.length-1:o+1],_=s[o>s.length-3?s.length-1:o+2];return n.set(im(l,u.x,h.x,d.x,_.x),im(l,u.y,h.y,d.y,_.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ue().fromArray(s))}return this}},Hx=Object.freeze({__proto__:null,ArcCurve:Lc,CatmullRomCurve3:Ci,CubicBezierCurve:Nc,CubicBezierCurve3:Dc,EllipseCurve:$o,LineCurve:Fc,LineCurve3:Uc,QuadraticBezierCurve:Oc,QuadraticBezierCurve3:jo,SplineCurve:Bc});var Qo=class i extends Ic{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Gs=class i extends bn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,l=Math.floor(n),u=Math.floor(s),h=l+1,d=u+1,_=t/l,m=e/u,g=[],x=[],I=[],p=[];for(let y=0;y<d;y++){let E=y*m-o;for(let D=0;D<h;D++){let R=D*_-r;x.push(R,-E,0),I.push(0,0,1),p.push(D/l),p.push(1-y/u)}}for(let y=0;y<u;y++)for(let E=0;E<l;E++){let D=E+h*y,R=E+h*(y+1),G=E+1+h*(y+1),k=E+1+h*y;g.push(D,R,k),g.push(R,G,k)}this.setIndex(g),this.setAttribute("position",new Be(x,3)),this.setAttribute("normal",new Be(I,3)),this.setAttribute("uv",new Be(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var xr=class i extends bn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let u=Math.min(o+l,Math.PI),h=0,d=[],_=new X,m=new X,g=[],x=[],I=[],p=[];for(let y=0;y<=n;y++){let E=[],D=y/n,R=o+D*l,G=t*Math.cos(R),k=Math.sqrt(t*t-G*G),M=0;y===0&&o===0?M=.5/e:y===n&&u===Math.PI&&(M=-.5/e);for(let C=0;C<=e;C++){let Z=C/e,q=s+Z*r;_.x=-k*Math.cos(q),_.y=G,_.z=k*Math.sin(q),x.push(_.x,_.y,_.z),m.copy(_).normalize(),I.push(m.x,m.y,m.z),p.push(Z+M,1-D),E.push(h++)}d.push(E)}for(let y=0;y<n;y++)for(let E=0;E<e;E++){let D=d[y][E+1],R=d[y][E],G=d[y+1][E],k=d[y+1][E+1];(y!==0||o>0)&&g.push(D,R,k),(y!==n-1||u<Math.PI)&&g.push(R,G,k)}this.setIndex(g),this.setAttribute("position",new Be(x,3)),this.setAttribute("normal",new Be(I,3)),this.setAttribute("uv",new Be(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Wr=class i extends bn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let u=[],h=[],d=[],_=[],m=new X,g=new X,x=new X;for(let I=0;I<=n;I++){let p=o+I/n*l;for(let y=0;y<=s;y++){let E=y/s*r;g.x=(t+e*Math.cos(p))*Math.cos(E),g.y=(t+e*Math.cos(p))*Math.sin(E),g.z=e*Math.sin(p),h.push(g.x,g.y,g.z),m.x=t*Math.cos(E),m.y=t*Math.sin(E),x.subVectors(g,m).normalize(),d.push(x.x,x.y,x.z),_.push(y/s),_.push(I/n)}}for(let I=1;I<=n;I++)for(let p=1;p<=s;p++){let y=(s+1)*I+p-1,E=(s+1)*(I-1)+p-1,D=(s+1)*(I-1)+p,R=(s+1)*I+p;u.push(y,E,R),u.push(E,D,R)}this.setIndex(u),this.setAttribute("position",new Be(h,3)),this.setAttribute("normal",new Be(d,3)),this.setAttribute("uv",new Be(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ds=class i extends bn{constructor(t=new jo(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let l=new X,u=new X,h=new ue,d=new X,_=[],m=[],g=[],x=[];I(),this.setIndex(x),this.setAttribute("position",new Be(_,3)),this.setAttribute("normal",new Be(m,3)),this.setAttribute("uv",new Be(g,2));function I(){for(let D=0;D<e;D++)p(D);p(r===!1?e:0),E(),y()}function p(D){d=t.getPointAt(D/e,d);let R=o.normals[D],G=o.binormals[D];for(let k=0;k<=s;k++){let M=k/s*Math.PI*2,C=Math.sin(M),Z=-Math.cos(M);u.x=Z*R.x+C*G.x,u.y=Z*R.y+C*G.y,u.z=Z*R.z+C*G.z,u.normalize(),m.push(u.x,u.y,u.z),l.x=d.x+n*u.x,l.y=d.y+n*u.y,l.z=d.z+n*u.z,_.push(l.x,l.y,l.z)}}function y(){for(let D=1;D<=e;D++)for(let R=1;R<=s;R++){let G=(s+1)*(D-1)+(R-1),k=(s+1)*D+(R-1),M=(s+1)*D+R,C=(s+1)*(D-1)+R;x.push(G,k,C),x.push(k,M,C)}}function E(){for(let D=0;D<=e;D++)for(let R=0;R<=s;R++)h.x=D/e,h.y=R/s,g.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Hx[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function jr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(sm(s))s.isRenderTargetTexture?(Re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(sm(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function li(i){let t={};for(let e=0;e<i.length;e++){let n=jr(i[e]);for(let s in n)t[s]=n[s]}return t}function sm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function zx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Xd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$e.workingColorSpace}var Jm={clone:jr,merge:li},Gx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ui=class extends ks{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gx,this.fragmentShader=Vx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=jr(t.uniforms),this.uniformsGroups=zx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ce().setHex(s.value);break;case"v2":this.uniforms[n].value=new ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Mn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ue().fromArray(s.value);break;case"m4":this.uniforms[n].value=new nn().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},kc=class extends Ui{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},sn=class extends ks{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gh,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Os,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ha=class extends ks{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Hc=class extends ks{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ta(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function uc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var _r=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let u=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zc=class extends _r{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ud,endingEnd:ud}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,l=s[r],u=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case dd:r=t,l=2*e-n;break;case fd:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(u===void 0)switch(this.getSettings_().endingEnd){case dd:o=t,u=2*n-e;break;case fd:o=1,u=n+s[1]-s[0];break;default:o=t-1,u=e}let h=(n-e)*.5,d=this.valueSize;this._weightPrev=h/(e-l),this._weightNext=h/(u-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,u=t*l,h=u-l,d=this._offsetPrev,_=this._offsetNext,m=this._weightPrev,g=this._weightNext,x=(n-e)/(s-e),I=x*x,p=I*x,y=-m*p+2*m*I-m*x,E=(1+m)*p+(-1.5-2*m)*I+(-.5+m)*x+1,D=(-1-g)*p+(1.5+g)*I+.5*x,R=g*p-g*I;for(let G=0;G!==l;++G)r[G]=y*o[d+G]+E*o[h+G]+D*o[u+G]+R*o[_+G];return r}},Gc=class extends _r{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,u=t*l,h=u-l,d=(n-e)/(s-e),_=1-d;for(let m=0;m!==l;++m)r[m]=o[h+m]*_+o[u+m]*d;return r}},Vc=class extends _r{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Wc=class extends _r{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,u=t*l,h=u-l,d=this.inTangents,_=this.outTangents;if(!d||!_){let x=(n-e)/(s-e),I=1-x;for(let p=0;p!==l;++p)r[p]=o[h+p]*I+o[u+p]*x;return r}let m=l*2,g=t-1;for(let x=0;x!==l;++x){let I=o[h+x],p=o[u+x],y=g*m+x*2,E=_[y],D=_[y+1],R=t*m+x*2,G=d[R],k=d[R+1],M=Xx(n,e,E,G,s);r[x]=$m(M,I,D,k,p)}return r}};function $m(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Wx(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Xx(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let l=$m(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let u=Wx(r,t,e,n,s);if(Math.abs(u)<1e-10)break;r=Math.max(0,Math.min(1,r-l/u))}return r}var Pi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ta(e,this.TimeBufferType),this.values=Ta(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ta(t.times,Array),values:Ta(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),uc(t.settings)&&(n.settings={inTangents:Ta(t.settings.inTangents,Array),outTangents:Ta(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Vc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new zc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Wc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ko:e=this.InterpolantFactoryMethodDiscrete;break;case Ec:e=this.InterpolantFactoryMethodLinear;break;case pc:e=this.InterpolantFactoryMethodSmooth;break;case hd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Re("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ko;case this.InterpolantFactoryMethodLinear:return Ec;case this.InterpolantFactoryMethodSmooth:return pc;case this.InterpolantFactoryMethodBezier:return hd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;uc(this.settings)&&(rm(this.settings.inTangents,t),rm(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;uc(this.settings)&&(am(this.settings.inTangents,t),am(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ie("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ie("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==r;l++){let u=n[l];if(typeof u=="number"&&isNaN(u)){Ie("KeyframeTrack: Time is not a valid number.",this,l,u),t=!1;break}if(o!==null&&o>u){Ie("KeyframeTrack: Out of order keys.",this,l,u,o),t=!1;break}o=u}if(s!==void 0&&jg(s))for(let l=0,u=s.length;l!==u;++l){let h=s[l];if(isNaN(h)){Ie("KeyframeTrack: Value is not a valid number.",this,l,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===pc,r=t.length-1,o=1;for(let l=1;l<r;++l){let u=!1,h=t[l],d=t[l+1];if(h!==d&&(l!==1||h!==t[0]))if(s)u=!0;else{let _=l*n,m=_-n,g=_+n;for(let x=0;x!==n;++x){let I=e[_+x];if(I!==e[m+x]||I!==e[g+x]){u=!0;break}}}if(u){if(l!==o){t[o]=t[l];let _=l*n,m=o*n;for(let g=0;g!==n;++g)e[m+g]=e[_+g]}++o}}if(r>0){t[o]=t[r];for(let l=r*n,u=o*n,h=0;h!==n;++h)e[u+h]=e[l+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,uc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function rm(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function am(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Pi.prototype.ValueTypeName="";Pi.prototype.TimeBufferType=Float32Array;Pi.prototype.ValueBufferType=Float32Array;Pi.prototype.DefaultInterpolation=Ec;var yr=class extends Pi{constructor(t,e,n){super(t,e,n)}};yr.prototype.ValueTypeName="bool";yr.prototype.ValueBufferType=Array;yr.prototype.DefaultInterpolation=ko;yr.prototype.InterpolantFactoryMethodLinear=void 0;yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Xc=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}};Xc.prototype.ValueTypeName="color";var qc=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}};qc.prototype.ValueTypeName="number";var Yc=class extends _r{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,u=(n-e)/(s-e),h=t*l;for(let d=h+l;h!==d;h+=4)Ai.slerpFlat(r,0,o,h-l,o,h,u);return r}},tl=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Yc(this.times,this.values,this.getValueSize(),t)}};tl.prototype.ValueTypeName="quaternion";tl.prototype.InterpolantFactoryMethodSmooth=void 0;var vr=class extends Pi{constructor(t,e,n){super(t,e,n)}};vr.prototype.ValueTypeName="string";vr.prototype.ValueBufferType=Array;vr.prototype.DefaultInterpolation=ko;vr.prototype.InterpolantFactoryMethodLinear=void 0;vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Zc=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}};Zc.prototype.ValueTypeName="vector";var Kc=class{constructor(t,e,n){let s=this,r=!1,o=0,l=0,u,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(d){l++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,l),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),u?u(d):d},this.setURLModifier=function(d){return u=d,this},this.addHandler=function(d,_){return h.push(d,_),this},this.removeHandler=function(d){let _=h.indexOf(d);return _!==-1&&h.splice(_,2),this},this.getHandler=function(d){for(let _=0,m=h.length;_<m;_+=2){let g=h[_],x=h[_+1];if(g.global&&(g.lastIndex=0),g.test(d))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jm=new Kc,Jc=class{constructor(t){this.manager=t!==void 0?t:jm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Jc.DEFAULT_MATERIAL_NAME="__DEFAULT";var el=class extends Bn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},za=class extends el{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},cd=new nn,om=new X,lm=new X,$c=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=vi,this.map=null,this.mapPass=null,this.matrix=new nn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gr,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Mn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;om.setFromMatrixPosition(t.matrixWorld),e.position.copy(om),lm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(lm),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){cd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(cd,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,l=s?s.w/r.y:1,u=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===La||t.reversedDepth?e.set(.5*o,0,0,.5*o+u,0,.5*l,0,.5*l+h,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+u,0,.5*l,0,.5*l+h,0,0,.5,.5,0,0,0,1),e.multiply(cd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},dc=new X,fc=new Ai,cs=new X,nl=class extends Bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nn,this.projectionMatrix=new nn,this.projectionMatrixInverse=new nn,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(dc,fc,cs),cs.x===1&&cs.y===1&&cs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dc,fc,cs.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(dc,fc,cs),cs.x===1&&cs.y===1&&cs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dc,fc,cs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},fr=new X,cm=new ue,hm=new ue,di=class extends nl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Da*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Da*2*Math.atan(Math.tan(Fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){fr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fr.x,fr.y).multiplyScalar(-t/fr.z),fr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fr.x,fr.y).multiplyScalar(-t/fr.z)}getViewSize(t,e){return this.getViewBounds(t,cm,hm),e.subVectors(hm,cm)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let u=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/u,e-=o.offsetY*n/h,s*=o.width/u,n*=o.height/h}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Xr=class extends nl{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,l=s+e,u=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,l-=d*this.view.offsetY,u=l-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},pd=class extends $c{constructor(){super(new Xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ga=class extends el{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bn.DEFAULT_UP),this.updateMatrix(),this.target=new Bn,this.shadow=new pd}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Aa=-90,Ra=1,Va=class extends Bn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new di(Aa,Ra,t,e);s.layers=this.layers,this.add(s);let r=new di(Aa,Ra,t,e);r.layers=this.layers,this.add(r);let o=new di(Aa,Ra,t,e);o.layers=this.layers,this.add(o);let l=new di(Aa,Ra,t,e);l.layers=this.layers,this.add(l);let u=new di(Aa,Ra,t,e);u.layers=this.layers,this.add(u);let h=new di(Aa,Ra,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,l,u]=e;for(let h of e)this.remove(h);if(t===Di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(t===La)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,u,h,d]=this.children,_=t.getRenderTarget(),m=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let I=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=I,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(_,m,g),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},jc=class extends di{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var qd="\\[\\]\\.:\\/",qx=new RegExp("["+qd+"]","g"),Yd="[^"+qd+"]",Yx="[^"+qd.replace("\\.","")+"]",Zx=/((?:WC+[\/:])*)/.source.replace("WC",Yd),Kx=/(WCOD+)?/.source.replace("WCOD",Yx),Jx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yd),$x=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yd),jx=new RegExp("^"+Zx+Kx+Jx+$x+"$"),Qx=["material","materials","bones","map"],md=class{constructor(t,e,n){let s=n||_n.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_n=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(qx,"")}static parseTrackName(t){let e=jx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Qx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===e||l.uuid===e)return l;let u=n(l.children);if(u)return u}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Re("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){Ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===h){h=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){Ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;Ie("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}u=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(u=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_n.Composite=md;_n.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_n.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_n.prototype.GetterByBindingType=[_n.prototype._getValue_direct,_n.prototype._getValue_array,_n.prototype._getValue_arrayElement,_n.prototype._getValue_toArray];_n.prototype.SetterByBindingTypeAndVersioning=[[_n.prototype._setValue_direct,_n.prototype._setValue_direct_setNeedsUpdate,_n.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_array,_n.prototype._setValue_array_setNeedsUpdate,_n.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_arrayElement,_n.prototype._setValue_arrayElement_setNeedsUpdate,_n.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_fromArray,_n.prototype._setValue_fromArray_setNeedsUpdate,_n.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ub=new Float32Array(1);var um=new nn,il=class{constructor(t,e,n=0,s=1/0){this.ray=new mr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ua,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ie("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return um.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(um),this}intersectObject(t,e=!0,n=[]){return gd(t,this,n,e),n.sort(dm),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)gd(t[s],this,n,e);return n.sort(dm),n}};function dm(i,t){return i.distance-t.distance}function gd(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,l=r.length;o<l;o++)gd(r[o],t,e,!0)}}var Wa=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Xe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Xe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var xd=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var sl=class extends $i{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Zd(i,t,e,n){let s=t_(n);switch(e){case Dd:return i*t;case lh:return i*t/s.components*s.byteLength;case ch:return i*t/s.components*s.byteLength;case Sr:return i*t*2/s.components*s.byteLength;case hh:return i*t*2/s.components*s.byteLength;case Fd:return i*t*3/s.components*s.byteLength;case Ii:return i*t*4/s.components*s.byteLength;case uh:return i*t*4/s.components*s.byteLength;case cl:case hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ul:case dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fh:case mh:return Math.max(i,16)*Math.max(t,8)/4;case dh:case ph:return Math.max(i,8)*Math.max(t,8)/2;case gh:case xh:case yh:case vh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _h:case fl:case Mh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Eh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case wh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Th:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ah:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Rh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ch:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ph:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ih:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Lh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Nh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Dh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Fh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Uh:case Oh:case Bh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case kh:case Hh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case pl:case zh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function t_(i){switch(i){case vi:case Pd:return{byteLength:1,components:1};case Za:case Id:case Mi:return{byteLength:2,components:1};case ah:case oh:return{byteLength:2,components:4};case ts:case rh:case pi:return{byteLength:4,components:1};case Ld:case Nd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qc}}));typeof window<"u"&&(window.__THREE__?Re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qc);function v0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function e_(i){let t=new WeakMap;function e(l,u){let h=l.array,d=l.usage,_=h.byteLength,m=i.createBuffer();i.bindBuffer(u,m),i.bufferData(u,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)l.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:_}}function n(l,u,h){let d=u.array,_=u.updateRanges;if(i.bindBuffer(h,l),_.length===0)i.bufferSubData(h,0,d);else{_.sort((g,x)=>g.start-x.start);let m=0;for(let g=1;g<_.length;g++){let x=_[m],I=_[g];I.start<=x.start+x.count+1?x.count=Math.max(x.count,I.start+I.count-x.start):(++m,_[m]=I)}_.length=m+1;for(let g=0,x=_.length;g<x;g++){let I=_[g];i.bufferSubData(h,I.start*d.BYTES_PER_ELEMENT,d,I.start,I.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let u=t.get(l);u&&(i.deleteBuffer(u.buffer),t.delete(l))}function o(l,u){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,u));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,u),h.version=l.version}}return{get:s,remove:r,update:o}}var n_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,i_=`#ifdef USE_ALPHAHASH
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
#endif`,s_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,r_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,a_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,o_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,l_=`#ifdef USE_AOMAP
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
#endif`,c_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,h_=`#ifdef USE_BATCHING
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
#endif`,u_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,d_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,f_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,p_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,m_=`#ifdef USE_IRIDESCENCE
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
#endif`,g_=`#ifdef USE_BUMPMAP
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
#endif`,x_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,__=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,y_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,v_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,M_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,b_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,S_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,E_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,w_=`#define PI 3.141592653589793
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
} // validated`,T_=`vec3 transformedNormal = objectNormal;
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
#endif`,A_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,R_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,C_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,P_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,I_="gl_FragColor = linearToOutputTexel( gl_FragColor );",L_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,N_=`#ifdef USE_ENVMAP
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
#endif`,D_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,F_=`#ifdef USE_ENVMAP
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
#endif`,U_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,O_=`#ifdef USE_ENVMAP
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
#endif`,B_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,k_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,H_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,z_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,G_=`#ifdef USE_GRADIENTMAP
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
}`,V_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,W_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,X_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,q_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Y_=`#ifdef USE_ENVMAP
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
#endif`,Z_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,K_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,J_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,j_=`PhysicalMaterial material;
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
#endif`,Q_=`uniform sampler2D dfgLUT;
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
}`,ty=`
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
#endif`,ey=`#if defined( RE_IndirectDiffuse )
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
#endif`,ny=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,sy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ry=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ay=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ly=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uy=`#if defined( USE_POINTS_UV )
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
#endif`,dy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,py=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,my=`#if defined( USE_MORPHCOLORS )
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
#endif`,gy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xy=`#ifdef USE_MORPHTARGETS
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
#endif`,_y=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,My=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,by=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ey=`#ifdef USE_NORMALMAP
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
#endif`,wy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ty=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ay=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ry=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Py=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Iy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ly=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ny=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Uy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Oy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,By=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ky=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hy=`float getShadowMask() {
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
}`,zy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gy=`#ifdef USE_SKINNING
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
#endif`,Vy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wy=`#ifdef USE_SKINNING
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
#endif`,Xy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ky=`#ifdef USE_TRANSMISSION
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
#endif`,Jy=`#ifdef USE_TRANSMISSION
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
#endif`,$y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ev=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nv=`uniform sampler2D t2D;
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
}`,iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sv=`uniform float backgroundBlurriness;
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
}`,rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,av=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ov=`#include <common>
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
}`,lv=`#if DEPTH_PACKING == 3200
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
}`,cv=`#define DISTANCE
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
}`,hv=`#define DISTANCE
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
}`,uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fv=`uniform float scale;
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
}`,pv=`uniform vec3 diffuse;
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
}`,mv=`#include <common>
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
}`,gv=`uniform vec3 diffuse;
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
}`,xv=`#define LAMBERT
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
}`,_v=`#define LAMBERT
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
}`,yv=`#define MATCAP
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
}`,vv=`#define MATCAP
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
}`,Mv=`#define NORMAL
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
}`,bv=`#define NORMAL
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
}`,Sv=`#define PHONG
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
}`,Ev=`#define PHONG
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
}`,wv=`#define STANDARD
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
}`,Tv=`#define STANDARD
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
}`,Av=`#define TOON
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
}`,Rv=`#define TOON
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
}`,Cv=`uniform float size;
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
}`,Pv=`uniform vec3 diffuse;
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
}`,Iv=`#include <common>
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
}`,Lv=`uniform vec3 color;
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
}`,Nv=`uniform float rotation;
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
}`,Dv=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:n_,alphahash_pars_fragment:i_,alphamap_fragment:s_,alphamap_pars_fragment:r_,alphatest_fragment:a_,alphatest_pars_fragment:o_,aomap_fragment:l_,aomap_pars_fragment:c_,batching_pars_vertex:h_,batching_vertex:u_,begin_vertex:d_,beginnormal_vertex:f_,bsdfs:p_,iridescence_fragment:m_,bumpmap_pars_fragment:g_,clipping_planes_fragment:x_,clipping_planes_pars_fragment:__,clipping_planes_pars_vertex:y_,clipping_planes_vertex:v_,color_fragment:M_,color_pars_fragment:b_,color_pars_vertex:S_,color_vertex:E_,common:w_,defaultnormal_vertex:T_,displacementmap_pars_vertex:A_,displacementmap_vertex:R_,emissivemap_fragment:C_,emissivemap_pars_fragment:P_,colorspace_fragment:I_,colorspace_pars_fragment:L_,envmap_fragment:N_,envmap_common_pars_fragment:D_,envmap_pars_fragment:F_,envmap_pars_vertex:U_,envmap_physical_pars_fragment:Y_,envmap_vertex:O_,fog_vertex:B_,fog_pars_vertex:k_,fog_fragment:H_,fog_pars_fragment:z_,gradientmap_pars_fragment:G_,lightmap_pars_fragment:V_,lights_lambert_fragment:W_,lights_lambert_pars_fragment:X_,lights_pars_begin:q_,lights_toon_fragment:Z_,lights_toon_pars_fragment:K_,lights_phong_fragment:J_,lights_phong_pars_fragment:$_,lights_physical_fragment:j_,lights_physical_pars_fragment:Q_,lights_fragment_begin:ty,lights_fragment_maps:ey,lights_fragment_end:ny,lightprobes_pars_fragment:iy,logdepthbuf_fragment:sy,logdepthbuf_pars_fragment:ry,logdepthbuf_pars_vertex:ay,logdepthbuf_vertex:oy,map_fragment:ly,map_pars_fragment:cy,map_particle_fragment:hy,map_particle_pars_fragment:uy,metalnessmap_fragment:dy,metalnessmap_pars_fragment:fy,morphinstance_vertex:py,morphcolor_vertex:my,morphnormal_vertex:gy,morphtarget_pars_vertex:xy,morphtarget_vertex:_y,normal_fragment_begin:yy,normal_fragment_maps:vy,normal_pars_fragment:My,normal_pars_vertex:by,normal_vertex:Sy,normalmap_pars_fragment:Ey,clearcoat_normal_fragment_begin:wy,clearcoat_normal_fragment_maps:Ty,clearcoat_pars_fragment:Ay,iridescence_pars_fragment:Ry,opaque_fragment:Cy,packing:Py,premultiplied_alpha_fragment:Iy,project_vertex:Ly,dithering_fragment:Ny,dithering_pars_fragment:Dy,roughnessmap_fragment:Fy,roughnessmap_pars_fragment:Uy,shadowmap_pars_fragment:Oy,shadowmap_pars_vertex:By,shadowmap_vertex:ky,shadowmask_pars_fragment:Hy,skinbase_vertex:zy,skinning_pars_vertex:Gy,skinning_vertex:Vy,skinnormal_vertex:Wy,specularmap_fragment:Xy,specularmap_pars_fragment:qy,tonemapping_fragment:Yy,tonemapping_pars_fragment:Zy,transmission_fragment:Ky,transmission_pars_fragment:Jy,uv_pars_fragment:$y,uv_pars_vertex:jy,uv_vertex:Qy,worldpos_vertex:tv,background_vert:ev,background_frag:nv,backgroundCube_vert:iv,backgroundCube_frag:sv,cube_vert:rv,cube_frag:av,depth_vert:ov,depth_frag:lv,distance_vert:cv,distance_frag:hv,equirect_vert:uv,equirect_frag:dv,linedashed_vert:fv,linedashed_frag:pv,meshbasic_vert:mv,meshbasic_frag:gv,meshlambert_vert:xv,meshlambert_frag:_v,meshmatcap_vert:yv,meshmatcap_frag:vv,meshnormal_vert:Mv,meshnormal_frag:bv,meshphong_vert:Sv,meshphong_frag:Ev,meshphysical_vert:wv,meshphysical_frag:Tv,meshtoon_vert:Av,meshtoon_frag:Rv,points_vert:Cv,points_frag:Pv,shadow_vert:Iv,shadow_frag:Lv,sprite_vert:Nv,sprite_frag:Dv},ae={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},gs={basic:{uniforms:li([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:li([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Ce(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:li([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:li([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:li([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new Ce(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:li([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:li([ae.points,ae.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:li([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:li([ae.common,ae.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:li([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:li([ae.sprite,ae.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:li([ae.common,ae.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:li([ae.lights,ae.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};gs.physical={uniforms:li([gs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var Vh={r:0,b:0,g:0},Fv=new nn,M0=new Ue;M0.set(-1,0,0,0,1,0,0,0,1);function Uv(i,t,e,n,s,r){let o=new Ce(0),l=s===!0?0:1,u,h,d=null,_=0,m=null;function g(E){let D=E.isScene===!0?E.background:null;if(D&&D.isTexture){let R=E.backgroundBlurriness>0;D=t.get(D,R)}return D}function x(E){let D=!1,R=g(E);R===null?p(o,l):R&&R.isColor&&(p(R,1),D=!0);let G=i.xr.getEnvironmentBlendMode();G==="additive"?e.buffers.color.setClear(0,0,0,1,r):G==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||D)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function I(E,D){let R=g(D);R&&R.isCubeTexture?(h===void 0&&(h=new be(new ji(1,1,1),new Ui({name:"BackgroundCubeMaterial",uniforms:jr(gs.backgroundCube.uniforms),vertexShader:gs.backgroundCube.vertexShader,fragmentShader:gs.backgroundCube.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(G,k,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=R,h.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Fv.makeRotationFromEuler(D.backgroundRotation)).transpose(),R.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(M0),h.material.toneMapped=$e.getTransfer(R.colorSpace)!==hn,(d!==R||_!==R.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,d=R,_=R.version,m=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(u===void 0&&(u=new be(new Gs(2,2),new Ui({name:"BackgroundMaterial",uniforms:jr(gs.background.uniforms),vertexShader:gs.background.vertexShader,fragmentShader:gs.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(u)),u.material.uniforms.t2D.value=R,u.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,u.material.toneMapped=$e.getTransfer(R.colorSpace)!==hn,R.matrixAutoUpdate===!0&&R.updateMatrix(),u.material.uniforms.uvTransform.value.copy(R.matrix),(d!==R||_!==R.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,d=R,_=R.version,m=i.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null))}function p(E,D){E.getRGB(Vh,Xd(i)),e.buffers.color.setClear(Vh.r,Vh.g,Vh.b,D,r)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,D=1){o.set(E),l=D,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,p(o,l)},render:x,addToRenderList:I,dispose:y}}function Ov(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,o=!1;function l(tt,$,it,Y,ut){let pt=!1,ct=_(tt,Y,it,$);r!==ct&&(r=ct,h(r.object)),pt=g(tt,Y,it,ut),pt&&x(tt,Y,it,ut),ut!==null&&t.update(ut,i.ELEMENT_ARRAY_BUFFER),(pt||o)&&(o=!1,R(tt,$,it,Y),ut!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(ut).buffer))}function u(){return i.createVertexArray()}function h(tt){return i.bindVertexArray(tt)}function d(tt){return i.deleteVertexArray(tt)}function _(tt,$,it,Y){let ut=Y.wireframe===!0,pt=n[$.id];pt===void 0&&(pt={},n[$.id]=pt);let ct=tt.isInstancedMesh===!0?tt.id:0,Ft=pt[ct];Ft===void 0&&(Ft={},pt[ct]=Ft);let mt=Ft[it.id];mt===void 0&&(mt={},Ft[it.id]=mt);let St=mt[ut];return St===void 0&&(St=m(u()),mt[ut]=St),St}function m(tt){let $=[],it=[],Y=[];for(let ut=0;ut<e;ut++)$[ut]=0,it[ut]=0,Y[ut]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:it,attributeDivisors:Y,object:tt,attributes:{},index:null}}function g(tt,$,it,Y){let ut=r.attributes,pt=$.attributes,ct=0,Ft=it.getAttributes();for(let mt in Ft)if(Ft[mt].location>=0){let wt=ut[mt],re=pt[mt];if(re===void 0&&(mt==="instanceMatrix"&&tt.instanceMatrix&&(re=tt.instanceMatrix),mt==="instanceColor"&&tt.instanceColor&&(re=tt.instanceColor)),wt===void 0||wt.attribute!==re||re&&wt.data!==re.data)return!0;ct++}return r.attributesNum!==ct||r.index!==Y}function x(tt,$,it,Y){let ut={},pt=$.attributes,ct=0,Ft=it.getAttributes();for(let mt in Ft)if(Ft[mt].location>=0){let wt=pt[mt];wt===void 0&&(mt==="instanceMatrix"&&tt.instanceMatrix&&(wt=tt.instanceMatrix),mt==="instanceColor"&&tt.instanceColor&&(wt=tt.instanceColor));let re={};re.attribute=wt,wt&&wt.data&&(re.data=wt.data),ut[mt]=re,ct++}r.attributes=ut,r.attributesNum=ct,r.index=Y}function I(){let tt=r.newAttributes;for(let $=0,it=tt.length;$<it;$++)tt[$]=0}function p(tt){y(tt,0)}function y(tt,$){let it=r.newAttributes,Y=r.enabledAttributes,ut=r.attributeDivisors;it[tt]=1,Y[tt]===0&&(i.enableVertexAttribArray(tt),Y[tt]=1),ut[tt]!==$&&(i.vertexAttribDivisor(tt,$),ut[tt]=$)}function E(){let tt=r.newAttributes,$=r.enabledAttributes;for(let it=0,Y=$.length;it<Y;it++)$[it]!==tt[it]&&(i.disableVertexAttribArray(it),$[it]=0)}function D(tt,$,it,Y,ut,pt,ct){ct===!0?i.vertexAttribIPointer(tt,$,it,ut,pt):i.vertexAttribPointer(tt,$,it,Y,ut,pt)}function R(tt,$,it,Y){I();let ut=Y.attributes,pt=it.getAttributes(),ct=$.defaultAttributeValues;for(let Ft in pt){let mt=pt[Ft];if(mt.location>=0){let St=ut[Ft];if(St===void 0&&(Ft==="instanceMatrix"&&tt.instanceMatrix&&(St=tt.instanceMatrix),Ft==="instanceColor"&&tt.instanceColor&&(St=tt.instanceColor)),St!==void 0){let wt=St.normalized,re=St.itemSize,Se=t.get(St);if(Se===void 0)continue;let _t=Se.buffer,Kt=Se.type,ne=Se.bytesPerElement,ce=Kt===i.INT||Kt===i.UNSIGNED_INT||St.gpuType===rh;if(St.isInterleavedBufferAttribute){let $t=St.data,Ht=$t.isInterleavedBuffer===!0?$t.stride:$t.itemSize,Qt=St.offset;if($t.isInstancedInterleavedBuffer||$t.isInstancedBufferAttribute){for(let Nt=0;Nt<mt.locationSize;Nt++)y(mt.location+Nt,$t.meshPerAttribute);tt.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=$t.meshPerAttribute*$t.count)}else for(let Nt=0;Nt<mt.locationSize;Nt++)p(mt.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,_t);for(let Nt=0;Nt<mt.locationSize;Nt++)D(mt.location+Nt,re/mt.locationSize,Kt,wt,Ht*ne,(Qt+re/mt.locationSize*Nt)*ne,ce)}else{if(St.isInstancedBufferAttribute){for(let $t=0;$t<mt.locationSize;$t++)y(mt.location+$t,St.meshPerAttribute);tt.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let $t=0;$t<mt.locationSize;$t++)p(mt.location+$t);i.bindBuffer(i.ARRAY_BUFFER,_t);for(let $t=0;$t<mt.locationSize;$t++)D(mt.location+$t,re/mt.locationSize,Kt,wt,re*ne,re/mt.locationSize*$t*ne,ce)}}else if(ct!==void 0){let wt=ct[Ft];if(wt!==void 0)switch(wt.length){case 2:i.vertexAttrib2fv(mt.location,wt);break;case 3:i.vertexAttrib3fv(mt.location,wt);break;case 4:i.vertexAttrib4fv(mt.location,wt);break;default:i.vertexAttrib1fv(mt.location,wt)}}}}E()}function G(){Z();for(let tt in n){let $=n[tt];for(let it in $){let Y=$[it];for(let ut in Y){let pt=Y[ut];for(let ct in pt)d(pt[ct].object),delete pt[ct];delete Y[ut]}}delete n[tt]}}function k(tt){if(n[tt.id]===void 0)return;let $=n[tt.id];for(let it in $){let Y=$[it];for(let ut in Y){let pt=Y[ut];for(let ct in pt)d(pt[ct].object),delete pt[ct];delete Y[ut]}}delete n[tt.id]}function M(tt){for(let $ in n){let it=n[$];for(let Y in it){let ut=it[Y];if(ut[tt.id]===void 0)continue;let pt=ut[tt.id];for(let ct in pt)d(pt[ct].object),delete pt[ct];delete ut[tt.id]}}}function C(tt){for(let $ in n){let it=n[$],Y=tt.isInstancedMesh===!0?tt.id:0,ut=it[Y];if(ut!==void 0){for(let pt in ut){let ct=ut[pt];for(let Ft in ct)d(ct[Ft].object),delete ct[Ft];delete ut[pt]}delete it[Y],Object.keys(it).length===0&&delete n[$]}}}function Z(){q(),o=!0,r!==s&&(r=s,h(r.object))}function q(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:Z,resetDefaultState:q,dispose:G,releaseStatesOfGeometry:k,releaseStatesOfObject:C,releaseStatesOfProgram:M,initAttributes:I,enableAttribute:p,disableUnusedAttributes:E}}function Bv(i,t,e){let n;function s(u){n=u}function r(u,h){i.drawArrays(n,u,h),e.update(h,n,1)}function o(u,h,d){d!==0&&(i.drawArraysInstanced(n,u,h,d),e.update(h,n,d))}function l(u,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,h,0,d);let m=0;for(let g=0;g<d;g++)m+=h[g];e.update(m,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function kv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(M){return!(M!==Ii&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(M){let C=M===Mi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==vi&&M!==pi&&!C&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function u(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",d=u(h);d!==h&&(Re("WebGLRenderer:",h,"not supported, using",d,"instead."),h=d);let _=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.logarithmicDepthBuffer===!0&&_===!1;e.reversedDepthBuffer===!0&&_===!1&&Re("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&_===!0&&Re("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),I=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),D=i.getParameter(i.MAX_VARYING_VECTORS),R=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),G=i.getParameter(i.MAX_SAMPLES),k=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:u,textureFormatReadable:o,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:m,reversedDepthBuffer:_,maxTextures:g,maxVertexTextures:x,maxTextureSize:I,maxCubemapSize:p,maxAttributes:y,maxVertexUniforms:E,maxVaryings:D,maxFragmentUniforms:R,maxSamples:G,samples:k}}function Hv(i){let t=this,e=null,n=0,s=!1,r=!1,o=new wi,l=new Ue,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(_,m){let g=_.length!==0||m||n!==0||s;return s=m,n=_.length,g},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(_,m){e=d(_,m,0)},this.setState=function(_,m,g){let x=_.clippingPlanes,I=_.clipIntersection,p=_.clipShadows,y=i.get(_);if(!s||x===null||x.length===0||r&&!p)r?d(null):h();else{let E=r?0:n,D=E*4,R=y.clippingState||null;u.value=R,R=d(x,m,D,g);for(let G=0;G!==D;++G)R[G]=e[G];y.clippingState=R,this.numIntersection=I?this.numPlanes:0,this.numPlanes+=E}};function h(){u.value!==e&&(u.value=e,u.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(_,m,g,x){let I=_!==null?_.length:0,p=null;if(I!==0){if(p=u.value,x!==!0||p===null){let y=g+I*4,E=m.matrixWorldInverse;l.getNormalMatrix(E),(p===null||p.length<y)&&(p=new Float32Array(y));for(let D=0,R=g;D!==I;++D,R+=4)o.copy(_[D]).applyMatrix4(E,l),o.normal.toArray(p,R),p[R+3]=o.constant}u.value=p,u.needsUpdate=!0}return t.numPlanes=I,t.numIntersection=0,p}}var _l=class extends ai{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Zo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ji(5,5,5),r=new Ui({name:"CubemapFromEquirect",uniforms:jr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jn,blending:Yr});r.uniforms.tEquirect.value=e;let o=new be(s,r),l=e.minFilter;return e.minFilter===Vs&&(e.minFilter=Jn),new Va(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Qm=256,zv=3,Gv=20,b0=256,S0=16,Vv=3,Wv=new X,Xv=new Ce,Xh=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Va(1,10,null),this._boxMesh=new be(new ji(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:l=Wv}=r,u=this._renderer;this._setSize(o);let h=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let _=u.autoClear,m=u.autoClearColor,g=u.autoClearDepth,x=u.autoClearStencil,I=t.background;u.autoClear=!0,u.autoClearColor=!0,u.autoClearDepth=!0,u.autoClearStencil=!0,I===null&&(t.background=u.getClearColor(Xv));let p=new Va(n,s,d);return p.position.copy(l),p.update(u,t),u.autoClear=_,u.autoClearColor=m,u.autoClearDepth=g,u.autoClearStencil=x,t.background=I,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=n0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=e0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Qm,zd(t))}_fromTexture(t,e){t.mapping===Jr||t.mapping===Ya?this._setSize(t.image.length===0?Qm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=t0(t,!1,!1),n=Math.log2(t)-zv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=t0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Jr||t.mapping===Ya?(this._cubemapMaterial===null&&(this._cubemapMaterial=n0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=e0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=qv(),this._integrationMaterial=Yv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/S0);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-Vv)r.roughness.value=l,this._renderCube(t,o,this._integrationMaterial);else{let u=l>0?Math.log2(e)+.5*Math.log2(6/(b0*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=u,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Zv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function t0(i,t,e){return new _l(i,{minFilter:Vs,generateMipmaps:t,type:Mi,colorSpace:Ho,depthBuffer:e})}function yl(i,t,e){return new Ui({name:i,uniforms:t,vertexShader:qe.cube_vert,fragmentShader:e,side:jn,blending:Yr,depthTest:!1,depthWrite:!1})}function qv(){return yl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${b0}u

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
	`)}function Yv(){return yl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:S0}},`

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
	`)}function Zv(){return yl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Gv}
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
	`)}function e0(){return yl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function n0(){return yl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Kv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(m,g=!1){return m==null?null:g?o(m):r(m)}function r(m){if(m&&m.isTexture){let g=m.mapping;if(g===nh||g===ih)if(t.has(m)){let x=t.get(m).texture;return l(x,m.mapping)}else{let x=m.image;if(x&&x.height>0){let I=new _l(x.height);return I.fromEquirectangularTexture(i,m),t.set(m,I),m.addEventListener("dispose",h),l(I.texture,m.mapping)}else return null}}return m}function o(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let g=m.mapping,x=g===nh||g===ih,I=g===Jr||g===Ya;if(x||I){let p=e.get(m),y=p!==void 0?p.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==y)return n===null&&(n=new Xh(i)),p=x?n.fromEquirectangular(m,p):n.fromCubemap(m,p),p.texture.pmremVersion=m.pmremVersion,e.set(m,p),p.texture;if(p!==void 0)return p.texture;{let E=m.image;return x&&E&&E.height>0||I&&E&&u(E)?(n===null&&(n=new Xh(i)),p=x?n.fromEquirectangular(m):n.fromCubemap(m),p.texture.pmremVersion=m.pmremVersion,e.set(m,p),m.addEventListener("dispose",d),p.texture):null}}}return m}function l(m,g){return g===nh?m.mapping=Jr:g===ih&&(m.mapping=Ya),m}function u(m){let g=0,x=6;for(let I=0;I<x;I++)m[I]!==void 0&&g++;return g===x}function h(m){let g=m.target;g.removeEventListener("dispose",h);let x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function d(m){let g=m.target;g.removeEventListener("dispose",d);let x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function _(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:_}}function Jv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Do("WebGLRenderer: "+n+" extension not supported."),s}}}function $v(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function l(x){u(x.target)}function u(x){x.index!==null&&t.remove(x.index);for(let p in x.attributes)t.remove(x.attributes[p]);x.removeEventListener("dispose",l),delete s[x.id],o.unregister(x);let I=r.get(x);I&&(t.remove(I),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function h(x,I){return s[I.id]!==void 0||(I.addEventListener("dispose",l),s[I.id]=new WeakRef(I),o.register(I,I.id,I),e.memory.geometries++),I}function d(x){let I=x.attributes;for(let p in I)t.update(I[p],i.ARRAY_BUFFER)}function _(x){let I=x.index,p=x.attributes.position,y=0;if(p===void 0)return;let E=I!==null?I.array.length:p.array.length/3-1,D=p.count>=65535?Xo:Wo,R=new D(Math.ceil(E/3)*6,1),G=R.array;if(I!==null){let M=I.array;y=I.version;for(let C=0,Z=0;C<E;C+=3){let q=M[C+0],tt=M[C+1],$=M[C+2];G[Z++]=q,G[Z++]=tt,G[Z++]=tt,G[Z++]=$,G[Z++]=$,G[Z++]=q}}else{y=p.version;for(let M=0,C=0;M<E;M+=3){let Z=M+0,q=M+1,tt=M+2;G[C++]=Z,G[C++]=q,G[C++]=q,G[C++]=tt,G[C++]=tt,G[C++]=Z}}R.version=y;let k=r.get(x);k&&t.remove(k),r.set(x,R)}function m(x){let I=r.get(x);if(I){let p=x.index;p!==null&&I.version<p.version&&_(x)}else _(x);return r.get(x)}function g(){for(let x in s){let I=s[x].deref();I!==void 0&&u(I)}}return{get:h,update:d,getWireframeAttribute:m,dispose:g}}function jv(i,t,e){let n;function s(_){n=_}let r,o;function l(_){r=_.type,o=_.bytesPerElement}function u(_,m){i.drawElements(n,m,r,_*o),e.update(m,n,1)}function h(_,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,_*o,g),e.update(m,n,g))}function d(_,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,_,0,g);let I=0;for(let p=0;p<g;p++)I+=m[p];e.update(I,n,1)}this.setMode=s,this.setIndex=l,this.render=u,this.renderInstances=h,this.renderMultiDraw=d}function Qv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:Ie("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function t1(i,t,e){let n=new WeakMap,s=new Mn;function r(o,l,u){let h=o.morphTargetInfluences,d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,_=d!==void 0?d.length:0,m=n.get(l);if(m===void 0||m.count!==_){let Z=function(){M.dispose(),n.delete(l),l.removeEventListener("dispose",Z)};m!==void 0&&m.texture.dispose();let g=l.morphAttributes.position!==void 0,x=l.morphAttributes.normal!==void 0,I=l.morphAttributes.color!==void 0,p=l.morphAttributes.position||[],y=l.morphAttributes.normal||[],E=l.morphAttributes.color||[],D=0;g===!0&&(D=1),x===!0&&(D=2),I===!0&&(D=3);let R=l.attributes.position.count*D,G=1;R>t.maxTextureSize&&(G=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);let k=new Float32Array(R*G*4*_),M=new Vo(k,R,G,_);M.type=pi,M.needsUpdate=!0;let C=D*4;for(let q=0;q<_;q++){let tt=p[q],$=y[q],it=E[q],Y=R*G*4*q;for(let ut=0;ut<tt.count;ut++){let pt=ut*C;g===!0&&(s.fromBufferAttribute(tt,ut),k[Y+pt+0]=s.x,k[Y+pt+1]=s.y,k[Y+pt+2]=s.z,k[Y+pt+3]=0),x===!0&&(s.fromBufferAttribute($,ut),k[Y+pt+4]=s.x,k[Y+pt+5]=s.y,k[Y+pt+6]=s.z,k[Y+pt+7]=0),I===!0&&(s.fromBufferAttribute(it,ut),k[Y+pt+8]=s.x,k[Y+pt+9]=s.y,k[Y+pt+10]=s.z,k[Y+pt+11]=it.itemSize===4?s.w:1)}}m={count:_,texture:M,size:new ue(R,G)},n.set(l,m),l.addEventListener("dispose",Z)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let I=0;I<h.length;I++)g+=h[I];let x=l.morphTargetsRelative?1:1-g;u.getUniforms().setValue(i,"morphTargetBaseInfluence",x),u.getUniforms().setValue(i,"morphTargetInfluences",h)}u.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function e1(i,t,e,n,s){let r=new WeakMap;function o(h){let d=s.render.frame,_=h.geometry,m=t.get(h,_);if(r.get(m)!==d&&(t.update(m),r.set(m,d)),h.isInstancedMesh&&(h.hasEventListener("dispose",u)===!1&&h.addEventListener("dispose",u),r.get(h)!==d&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,d))),h.isSkinnedMesh){let g=h.skeleton;r.get(g)!==d&&(g.update(),r.set(g,d))}return m}function l(){r=new WeakMap}function u(h){let d=h.target;d.removeEventListener("dispose",u),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:o,dispose:l}}var n1={[Sd]:"LINEAR_TONE_MAPPING",[Ed]:"REINHARD_TONE_MAPPING",[wd]:"CINEON_TONE_MAPPING",[ol]:"ACES_FILMIC_TONE_MAPPING",[Ad]:"AGX_TONE_MAPPING",[Rd]:"NEUTRAL_TONE_MAPPING",[Td]:"CUSTOM_TONE_MAPPING"};function i1(i,t,e,n,s,r){let o=new ai(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,u=null,h=null,d=new bn;d.setAttribute("position",new Be([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Be([0,2,0,0,2,0],2));let _=new kc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new be(d,_),g=new Xr(-1,1,1,-1,0,1),x=null,I=null,p=!1,y,E=null,D=[],R=!1;this.setSize=function(G,k){o.setSize(G,k),l!==null&&l.setSize(G,k),u!==null&&u.setSize(G,k);for(let M=0;M<D.length;M++){let C=D[M];C.setSize&&C.setSize(G,k)}},this.setEffects=function(G){D=G,R=D.length>0&&D[0].isRenderPass===!0;let k=o.width,M=o.height;D.length>0&&l===null&&(l=new ai(k,M,{type:Mi,depthBuffer:!1,stencilBuffer:!1}),u=new ai(k,M,{type:Mi,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&D.some(Z=>Z.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&h===null&&(h=new zs(k,M),r===!0&&(h.format=Ws,h.type=$r)),o.dispose(),o.depthTexture=C?h:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let Z=0;Z<D.length;Z++){let q=D[Z];q.setSize&&q.setSize(k,M),C&&q.needsDepthTexture===!0&&q.setDepthTexture&&q.setDepthTexture(h)}},this.begin=function(G,k){if(p||G.toneMapping===ps&&D.length===0)return!1;if(E=k,k!==null){let M=k.width,C=k.height;(o.width!==M||o.height!==C)&&this.setSize(M,C)}return R===!1&&G.setRenderTarget(o),y=G.toneMapping,G.toneMapping=ps,!0},this.hasRenderPass=function(){return R},this.end=function(G,k){G.toneMapping=y,p=!0;let M=o,C=l;for(let Z=0;Z<D.length;Z++){let q=D[Z];q.enabled!==!1&&(q.render(G,C,M,k),q.needsSwap!==!1&&(M=C,C=C===l?u:l))}if(x!==G.outputColorSpace||I!==G.toneMapping){x=G.outputColorSpace,I=G.toneMapping,_.defines={},$e.getTransfer(x)===hn&&(_.defines.SRGB_TRANSFER="");let Z=n1[I];Z&&(_.defines[Z]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=M.texture,G.setRenderTarget(E),G.render(m,g),E=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),d.dispose(),_.dispose()}}var E0=new $n,w0=new zs(1,1),T0=new Ko(1),A0=new Vo,R0=new Ac,C0=new Zo,i0=[],s0=[],r0=new Float32Array(16),a0=new Float32Array(9),o0=new Float32Array(4);function $a(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=i0[s];if(r===void 0&&(r=new Float32Array(s),i0[s]=r),t!==0){n.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(r,l)}return r}function Hn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function zn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Yh(i,t){let e=s0[t];e===void 0&&(e=new Int32Array(t),s0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function s1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function r1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Hn(e,t))return;i.uniform2fv(this.addr,t),zn(e,t)}}function a1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Hn(e,t))return;i.uniform3fv(this.addr,t),zn(e,t)}}function o1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Hn(e,t))return;i.uniform4fv(this.addr,t),zn(e,t)}}function l1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Hn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),zn(e,t)}else{if(Hn(e,n))return;o0.set(n),i.uniformMatrix2fv(this.addr,!1,o0),zn(e,n)}}function c1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Hn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),zn(e,t)}else{if(Hn(e,n))return;a0.set(n),i.uniformMatrix3fv(this.addr,!1,a0),zn(e,n)}}function h1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Hn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),zn(e,t)}else{if(Hn(e,n))return;r0.set(n),i.uniformMatrix4fv(this.addr,!1,r0),zn(e,n)}}function u1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function d1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Hn(e,t))return;i.uniform2iv(this.addr,t),zn(e,t)}}function f1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Hn(e,t))return;i.uniform3iv(this.addr,t),zn(e,t)}}function p1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Hn(e,t))return;i.uniform4iv(this.addr,t),zn(e,t)}}function m1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function g1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Hn(e,t))return;i.uniform2uiv(this.addr,t),zn(e,t)}}function x1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Hn(e,t))return;i.uniform3uiv(this.addr,t),zn(e,t)}}function _1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Hn(e,t))return;i.uniform4uiv(this.addr,t),zn(e,t)}}function Zh(i){return i.version===0&&(i.compareFunction=Bd,i.needsUpdate=!0),i}function y1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Zh(w0):r=E0,e.setTexture2D(t||r,s)}function v1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||R0,s)}function M1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Zh(T0):r=C0,e.setTextureCube(t||r,s)}function b1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||A0,s)}function S1(i){switch(i){case 5126:return s1;case 35664:return r1;case 35665:return a1;case 35666:return o1;case 35674:return l1;case 35675:return c1;case 35676:return h1;case 5124:case 35670:return u1;case 35667:case 35671:return d1;case 35668:case 35672:return f1;case 35669:case 35673:return p1;case 5125:return m1;case 36294:return g1;case 36295:return x1;case 36296:return _1;case 35678:case 36198:case 36298:case 36306:case 35682:return y1;case 35679:case 36299:case 36307:return v1;case 35680:case 36300:case 36308:case 36293:return M1;case 36289:case 36303:case 36311:case 36292:return b1}}function E1(i,t){i.uniform1fv(this.addr,t)}function w1(i,t){let e=$a(t,this.size,2);i.uniform2fv(this.addr,e)}function T1(i,t){let e=$a(t,this.size,3);i.uniform3fv(this.addr,e)}function A1(i,t){let e=$a(t,this.size,4);i.uniform4fv(this.addr,e)}function R1(i,t){let e=$a(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function C1(i,t){let e=$a(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function P1(i,t){let e=$a(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function I1(i,t){i.uniform1iv(this.addr,t)}function L1(i,t){i.uniform2iv(this.addr,t)}function N1(i,t){i.uniform3iv(this.addr,t)}function D1(i,t){i.uniform4iv(this.addr,t)}function F1(i,t){i.uniform1uiv(this.addr,t)}function U1(i,t){i.uniform2uiv(this.addr,t)}function O1(i,t){i.uniform3uiv(this.addr,t)}function B1(i,t){i.uniform4uiv(this.addr,t)}function k1(i,t,e){let n=this.cache,s=t.length,r=Yh(e,s);Hn(n,r)||(i.uniform1iv(this.addr,r),zn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Zh(w0):o=E0;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||o,r[l])}function H1(i,t,e){let n=this.cache,s=t.length,r=Yh(e,s);Hn(n,r)||(i.uniform1iv(this.addr,r),zn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||R0,r[o])}function z1(i,t,e){let n=this.cache,s=t.length,r=Yh(e,s);Hn(n,r)||(i.uniform1iv(this.addr,r),zn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Zh(T0):o=C0;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||o,r[l])}function G1(i,t,e){let n=this.cache,s=t.length,r=Yh(e,s);Hn(n,r)||(i.uniform1iv(this.addr,r),zn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||A0,r[o])}function V1(i){switch(i){case 5126:return E1;case 35664:return w1;case 35665:return T1;case 35666:return A1;case 35674:return R1;case 35675:return C1;case 35676:return P1;case 5124:case 35670:return I1;case 35667:case 35671:return L1;case 35668:case 35672:return N1;case 35669:case 35673:return D1;case 5125:return F1;case 36294:return U1;case 36295:return O1;case 36296:return B1;case 35678:case 36198:case 36298:case 36306:case 35682:return k1;case 35679:case 36299:case 36307:return H1;case 35680:case 36300:case 36308:case 36293:return z1;case 36289:case 36303:case 36311:case 36292:return G1}}var $d=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=S1(e.type)}},jd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=V1(e.type)}},Qd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Kd=/(\w+)(\])?(\[|\.)?/g;function l0(i,t){i.seq.push(t),i.map[t.id]=t}function W1(i,t,e){let n=i.name,s=n.length;for(Kd.lastIndex=0;;){let r=Kd.exec(n),o=Kd.lastIndex,l=r[1],u=r[2]==="]",h=r[3];if(u&&(l=l|0),h===void 0||h==="["&&o+2===s){l0(e,h===void 0?new $d(l,i,t):new jd(l,i,t));break}else{let _=e.map[l];_===void 0&&(_=new Qd(l),l0(e,_)),e=_}}}var Ja=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=t.getActiveUniform(e,o),u=t.getUniformLocation(e,l.name);W1(l,u,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let l=e[r],u=n[l.id];u.needsUpdate!==!1&&l.setValue(t,u.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function c0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var X1=37297,q1=0;function Y1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}var h0=new Ue;function Z1(i){$e._getMatrix(h0,$e.workingColorSpace,i);let t=`mat3( ${h0.elements.map(e=>e.toFixed(4))} )`;switch($e.getTransfer(i)){case zo:return[t,"LinearTransferOETF"];case hn:return[t,"sRGBTransferOETF"];default:return Re("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function u0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Y1(i.getShaderSource(t),l)}else return r}function K1(i,t){let e=Z1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var J1={[Sd]:"Linear",[Ed]:"Reinhard",[wd]:"Cineon",[ol]:"ACESFilmic",[Ad]:"AgX",[Rd]:"Neutral",[Td]:"Custom"};function $1(i,t){let e=J1[t];return e===void 0?(Re("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Wh=new X;function j1(){$e.getLuminanceCoefficients(Wh);let i=Wh.x.toFixed(4),t=Wh.y.toFixed(4),e=Wh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xl).join(`
`)}function tM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function eM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function xl(i){return i!==""}function d0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function f0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var nM=/^[ \t]*#include +<([\w\d./]+)>/gm;function tf(i){return i.replace(nM,iM)}function iM(i,t){let e=qe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return tf(e)}var sM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function p0(i){return i.replace(sM,rM)}function rM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function m0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var aM={[qr]:"SHADOWMAP_TYPE_PCF",[Xa]:"SHADOWMAP_TYPE_VSM"};function oM(i){return aM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var lM={[Ya]:"ENVMAP_MODE_REFRACTION"};function cM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":lM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var hM={[bd]:"ENVMAP_BLENDING_MULTIPLY",[Im]:"ENVMAP_BLENDING_MIX",[Lm]:"ENVMAP_BLENDING_ADD"};function uM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":hM[i.combine]||"ENVMAP_BLENDING_NONE"}function dM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,l=e.fragmentShader,u=oM(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=cM(e),_=uM(e),m=Q1(e),g=tM(r),x=s.createProgram(),I,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(I=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(xl).join(`
`),I.length>0&&(I+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(xl).join(`
`),p.length>0&&(p+=`
`)):(I=[m0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xl).join(`
`),p=[m0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMap?"#define "+_:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ps?"#define TONE_MAPPING":"",e.toneMapping!==ps?qe.tonemapping_pars_fragment:"",e.toneMapping!==ps?$1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,K1("linearToOutputTexel",e.outputColorSpace),j1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xl).join(`
`)),o=tf(o),o=d0(o,e),o=f0(o,e),l=tf(l),l=d0(l,e),l=f0(l,e),o=p0(o),l=p0(l),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,I=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+I,p=["#define varying in",e.glslVersion===ml?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ml?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let E=y+I+o,D=y+p+l,R=c0(s,s.VERTEX_SHADER,E),G=c0(s,s.FRAGMENT_SHADER,D);s.attachShader(x,R),s.attachShader(x,G),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function k(q){if(i.debug.checkShaderErrors){let tt=s.getProgramInfoLog(x)||"",$=s.getShaderInfoLog(R)||"",it=s.getShaderInfoLog(G)||"",Y=tt.trim(),ut=$.trim(),pt=it.trim(),ct=!0,Ft=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(ct=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,R,G);else{let mt=u0(s,R,"vertex"),St=u0(s,G,"fragment");Ie("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+q.name+`
Material Type: `+q.type+`

Program Info Log: `+Y+`
`+mt+`
`+St)}else Y!==""?Re("WebGLProgram: Program Info Log:",Y):(ut===""||pt==="")&&(Ft=!1);Ft&&(q.diagnostics={runnable:ct,programLog:Y,vertexShader:{log:ut,prefix:I},fragmentShader:{log:pt,prefix:p}})}s.deleteShader(R),s.deleteShader(G),M=new Ja(s,x),C=eM(s,x)}let M;this.getUniforms=function(){return M===void 0&&k(this),M};let C;this.getAttributes=function(){return C===void 0&&k(this),C};let Z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Z===!1&&(Z=s.getProgramParameter(x,X1)),Z},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=q1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=G,this}var fM=0,ef=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new nf(t),e.set(t,n)),n}},nf=class{constructor(t){this.id=fM++,this.code=t,this.usedTimes=0}};function pM(i){return i===Sr||i===fl||i===pl}function mM(i,t,e,n,s,r){let o=new Ua,l=new ef,u=new Set,h=[],d=new Map,_=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return u.add(M),M===0?"uv":`uv${M}`}function x(M,C,Z,q,tt,$){let it=q.fog,Y=tt.geometry,ut=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?q.environment:null,pt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,ct=t.get(M.envMap||ut,pt),Ft=m[M.type],mt=n.precision;M.precision!==null&&(mt=n.getMaxPrecision(M.precision),mt!==M.precision&&Re("WebGLProgram.getParameters:",M.precision,"not supported, using",mt,"instead."));let St=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,wt=St!==void 0?St.length:0,re=0;Y.morphAttributes.position!==void 0&&(re=1),Y.morphAttributes.normal!==void 0&&(re=2),Y.morphAttributes.color!==void 0&&(re=3);let Se,_t,Kt,ne;if(Ft){let Zt=gs[Ft];Se=Zt.vertexShader,_t=Zt.fragmentShader}else{Se=M.vertexShader,_t=M.fragmentShader;let Zt=l.getVertexShaderStage(M),He=l.getFragmentShaderStage(M);l.update(M,Zt,He),Kt=Zt.id,ne=He.id}let ce=i.getRenderTarget(),$t=i.state.buffers.depth.getReversed(),Ht=tt.isInstancedMesh===!0,Qt=tt.isBatchedMesh===!0,Nt=!!M.map,pe=!!M.matcap,Le=!!ct,me=Le&&ct.isPMREMTexture===!0,ke=!!M.aoMap,ze=!!M.lightMap,fn=!!M.bumpMap&&M.wireframe===!1,rn=!!M.normalMap,Vt=!!M.displacementMap,an=!!M.emissiveMap,Pn=!!M.metalnessMap,Xn=!!M.roughnessMap,Qn=M.anisotropy>0,Q=M.clearcoat>0,Un=M.diffuseRoughness>0,un=M.dispersion>0,tn=M.retroreflectivity>0,at=M.iridescence>0,le=M.sheen>0,ve=M.transmission>0,Pe=Qn&&!!M.anisotropyMap,B=Q&&!!M.clearcoatMap,T=Q&&!!M.clearcoatNormalMap,ot=Q&&!!M.clearcoatRoughnessMap,bt=Un&&!!M.diffuseRoughnessMap,Rt=at&&!!M.iridescenceMap,Bt=at&&!!M.iridescenceThicknessMap,zt=le&&!!M.sheenColorMap,yt=le&&!!M.sheenRoughnessMap,At=!!M.specularMap,Yt=!!M.specularColorMap,K=!!M.specularIntensityMap,Ct=ve&&!!M.transmissionMap,vt=ve&&!!M.thicknessMap,Xt=!!M.gradientMap,kt=!!M.alphaMap,qt=M.alphaTest>0,te=!!M.alphaHash,Tt=!!M.extensions,Mt=ps;M.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(Mt=i.toneMapping);let jt=me?ct.isCompressedCubeTexture?ct.image[0].mipmaps:ct.mipmaps:null,Ae={shaderID:Ft,shaderType:M.type,shaderName:M.name,vertexShader:Se,fragmentShader:_t,defines:M.defines,customVertexShaderID:Kt,customFragmentShaderID:ne,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:mt,batching:Qt,batchingColor:Qt&&tt._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&tt.instanceColor!==null,instancingMorph:Ht&&tt.morphTexture!==null,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:$e.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Nt,matcap:pe,envMap:Le,envMapMode:Le&&ct.mapping,envMapPMREM:me,envMapMaxLod:me?jt.length-1:null,envMapSize:me?jt[0].width:null,aoMap:ke,lightMap:ze,bumpMap:fn,normalMap:rn,displacementMap:Vt,emissiveMap:an,normalMapObjectSpace:rn&&M.normalMapType===Fm,normalMapTangentSpace:rn&&M.normalMapType===Gh,packedNormalMap:rn&&M.normalMapType===Gh&&pM(M.normalMap.format),metalnessMap:Pn,roughnessMap:Xn,anisotropy:Qn,anisotropyMap:Pe,clearcoat:Q,clearcoatMap:B,clearcoatNormalMap:T,clearcoatRoughnessMap:ot,diffuseRoughness:Un,diffuseRoughnessMap:bt,dispersion:un,retroreflection:tn,iridescence:at,iridescenceMap:Rt,iridescenceThicknessMap:Bt,sheen:le,sheenColorMap:zt,sheenRoughnessMap:yt,specularMap:At,specularColorMap:Yt,specularIntensityMap:K,transmission:ve,transmissionMap:Ct,thicknessMap:vt,gradientMap:Xt,opaque:M.transparent===!1&&M.blending===qa&&M.alphaToCoverage===!1,alphaMap:kt,alphaTest:qt,alphaHash:te,combine:M.combine,mapUv:Nt&&g(M.map.channel),aoMapUv:ke&&g(M.aoMap.channel),lightMapUv:ze&&g(M.lightMap.channel),bumpMapUv:fn&&g(M.bumpMap.channel),normalMapUv:rn&&g(M.normalMap.channel),displacementMapUv:Vt&&g(M.displacementMap.channel),emissiveMapUv:an&&g(M.emissiveMap.channel),metalnessMapUv:Pn&&g(M.metalnessMap.channel),roughnessMapUv:Xn&&g(M.roughnessMap.channel),anisotropyMapUv:Pe&&g(M.anisotropyMap.channel),clearcoatMapUv:B&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:T&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&g(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:bt&&g(M.diffuseRoughnessMap.channel),iridescenceMapUv:Rt&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:yt&&g(M.sheenRoughnessMap.channel),specularMapUv:At&&g(M.specularMap.channel),specularColorMapUv:Yt&&g(M.specularColorMap.channel),specularIntensityMapUv:K&&g(M.specularIntensityMap.channel),transmissionMapUv:Ct&&g(M.transmissionMap.channel),thicknessMapUv:vt&&g(M.thicknessMap.channel),alphaMapUv:kt&&g(M.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(rn||Qn),vertexNormals:!!Y.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:tt.isPoints===!0&&!!Y.attributes.uv&&(Nt||kt),fog:!!it,useFog:M.fog===!0,fogExp2:!!it&&it.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||Y.attributes.normal===void 0&&rn===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:$t,skinning:tt.isSkinnedMesh===!0,hasPositionAttribute:Y.attributes.position!==void 0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:re,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:$.filter(Zt=>Zt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&Z.length>0,shadowMapType:i.shadowMap.type,toneMapping:Mt,decodeVideoTexture:Nt&&M.map.isVideoTexture===!0&&$e.getTransfer(M.map.colorSpace)===hn,decodeVideoTextureEmissive:an&&M.emissiveMap.isVideoTexture===!0&&$e.getTransfer(M.emissiveMap.colorSpace)===hn,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===kn,flipSided:M.side===jn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Tt&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tt&&M.extensions.multiDraw===!0||Qt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ae.vertexUv1s=u.has(1),Ae.vertexUv2s=u.has(2),Ae.vertexUv3s=u.has(3),u.clear(),Ae}function I(M){let C=[];if(M.shaderID?C.push(M.shaderID):(C.push(M.customVertexShaderID),C.push(M.customFragmentShaderID)),M.defines!==void 0)for(let Z in M.defines)C.push(Z),C.push(M.defines[Z]);return M.isRawShaderMaterial===!1&&(p(C,M),y(C,M),C.push(i.outputColorSpace)),C.push(M.customProgramCacheKey),C.join()}function p(M,C){M.push(C.precision),M.push(C.outputColorSpace),M.push(C.envMapMode),M.push(C.envMapPMREM),M.push(C.envMapMaxLod),M.push(C.envMapSize),M.push(C.mapUv),M.push(C.alphaMapUv),M.push(C.lightMapUv),M.push(C.aoMapUv),M.push(C.bumpMapUv),M.push(C.normalMapUv),M.push(C.displacementMapUv),M.push(C.emissiveMapUv),M.push(C.metalnessMapUv),M.push(C.roughnessMapUv),M.push(C.anisotropyMapUv),M.push(C.clearcoatMapUv),M.push(C.clearcoatNormalMapUv),M.push(C.clearcoatRoughnessMapUv),M.push(C.diffuseRoughnessMapUv),M.push(C.iridescenceMapUv),M.push(C.iridescenceThicknessMapUv),M.push(C.sheenColorMapUv),M.push(C.sheenRoughnessMapUv),M.push(C.specularMapUv),M.push(C.specularColorMapUv),M.push(C.specularIntensityMapUv),M.push(C.transmissionMapUv),M.push(C.thicknessMapUv),M.push(C.combine),M.push(C.fogExp2),M.push(C.sizeAttenuation),M.push(C.morphTargetsCount),M.push(C.numSunLights),M.push(C.numDirLights),M.push(C.numPointLights),M.push(C.numSpotLights),M.push(C.numSpotLightMaps),M.push(C.numHemiLights),M.push(C.numRectAreaLights),M.push(C.numSunLightShadows),M.push(C.numDirLightShadows),M.push(C.numPointLightShadows),M.push(C.numSpotLightShadows),M.push(C.numSpotLightShadowsWithMaps),M.push(C.numLightProbes),M.push(C.numLightProbeGrids),M.push(C.shadowMapType),M.push(C.toneMapping),M.push(C.numClippingPlanes),M.push(C.numClipIntersection),M.push(C.depthPacking)}function y(M,C){o.disableAll(),C.instancing&&o.enable(0),C.instancingColor&&o.enable(1),C.instancingMorph&&o.enable(2),C.matcap&&o.enable(3),C.envMap&&o.enable(4),C.normalMapObjectSpace&&o.enable(5),C.normalMapTangentSpace&&o.enable(6),C.clearcoat&&o.enable(7),C.iridescence&&o.enable(8),C.alphaTest&&o.enable(9),C.vertexColors&&o.enable(10),C.vertexAlphas&&o.enable(11),C.vertexUv1s&&o.enable(12),C.vertexUv2s&&o.enable(13),C.vertexUv3s&&o.enable(14),C.vertexTangents&&o.enable(15),C.anisotropy&&o.enable(16),C.alphaHash&&o.enable(17),C.batching&&o.enable(18),C.dispersion&&o.enable(19),C.retroreflection&&o.enable(24),C.diffuseRoughness&&o.enable(25),C.batchingColor&&o.enable(20),C.gradientMap&&o.enable(21),C.packedNormalMap&&o.enable(22),C.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),C.fog&&o.enable(0),C.useFog&&o.enable(1),C.flatShading&&o.enable(2),C.logarithmicDepthBuffer&&o.enable(3),C.reversedDepthBuffer&&o.enable(4),C.skinning&&o.enable(5),C.morphTargets&&o.enable(6),C.morphNormals&&o.enable(7),C.morphColors&&o.enable(8),C.premultipliedAlpha&&o.enable(9),C.shadowMapEnabled&&o.enable(10),C.doubleSided&&o.enable(11),C.flipSided&&o.enable(12),C.useDepthPacking&&o.enable(13),C.dithering&&o.enable(14),C.transmission&&o.enable(15),C.sheen&&o.enable(16),C.opaque&&o.enable(17),C.pointsUvs&&o.enable(18),C.decodeVideoTexture&&o.enable(19),C.decodeVideoTextureEmissive&&o.enable(20),C.alphaToCoverage&&o.enable(21),C.numLightProbeGrids>0&&o.enable(22),C.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function E(M){let C=m[M.type],Z;if(C){let q=gs[C];Z=Jm.clone(q.uniforms)}else Z=M.uniforms;return Z}function D(M,C){let Z=d.get(C);return Z!==void 0?++Z.usedTimes:(Z=new dM(i,C,M,s),h.push(Z),d.set(C,Z)),Z}function R(M){if(--M.usedTimes===0){let C=h.indexOf(M);h[C]=h[h.length-1],h.pop(),d.delete(M.cacheKey),M.destroy()}}function G(M){l.remove(M)}function k(){l.dispose()}return{getParameters:x,getProgramCacheKey:I,getUniforms:E,acquireProgram:D,releaseProgram:R,releaseShaderCache:G,programs:h,dispose:k}}function gM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,u){i.get(o)[l]=u}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function xM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function g0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function x0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(m){let g=0;return m.isInstancedMesh&&(g+=2),m.isSkinnedMesh&&(g+=1),g}function l(m,g,x,I,p,y){let E=i[t];return E===void 0?(E={id:m.id,object:m,geometry:g,material:x,materialVariant:o(m),groupOrder:I,renderOrder:m.renderOrder,z:p,group:y},i[t]=E):(E.id=m.id,E.object=m,E.geometry=g,E.material=x,E.materialVariant=o(m),E.groupOrder=I,E.renderOrder=m.renderOrder,E.z=p,E.group=y),t++,E}function u(m,g,x,I,p,y,E){E.reversedDepth===!0&&(p=-p);let D=l(m,g,x,I,p,y);x.transmission>0?n.push(D):x.transparent===!0?s.push(D):e.push(D)}function h(m,g,x,I,p,y){let E=l(m,g,x,I,p,y);x.transmission>0?n.unshift(E):x.transparent===!0?s.unshift(E):e.unshift(E)}function d(m,g){e.length>1&&e.sort(m||xM),n.length>1&&n.sort(g||g0),s.length>1&&s.sort(g||g0)}function _(){for(let m=t,g=i.length;m<g;m++){let x=i[m];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:u,unshift:h,finish:_,sort:d}}function _M(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new x0,i.set(n,[o])):s>=r.length?(o=new x0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function yM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new Ce};break;case"SpotLight":e={position:new X,direction:new X,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":e={color:new Ce,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function vM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var MM=0;function bM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function SM(i){let t=new yM,e=vM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new X);let s=new X,r=new nn,o=new nn;function l(h){let d=0,_=0,m=0;for(let $=0;$<9;$++)n.probe[$].set(0,0,0);let g=0,x=0,I=0,p=0,y=0,E=0,D=0,R=0,G=0,k=0,M=0,C=0,Z=0,q=0;h.sort(bM);for(let $=0,it=h.length;$<it;$++){let Y=h[$],ut=Y.color,pt=Y.intensity,ct=Y.distance,Ft=null;if(Y.shadow&&Y.shadow.map&&(Y.shadow.map.texture.format===Sr?Ft=Y.shadow.map.texture:Ft=Y.shadow.map.depthTexture||Y.shadow.map.texture),Y.isAmbientLight)d+=ut.r*pt,_+=ut.g*pt,m+=ut.b*pt;else if(Y.isLightProbe){for(let mt=0;mt<9;mt++)n.probe[mt].addScaledVector(Y.sh.coefficients[mt],pt);q++}else if(Y.isSunLight){let mt=t.get(Y);if(mt.color.copy(Y.color).multiplyScalar(Y.intensity),Y.castShadow){let St=Y.shadow,wt=e.get(Y);wt.shadowIntensity=St.intensity,wt.shadowBias=St.bias,wt.shadowNormalBias=St.normalBias,wt.shadowRadius=St.radius,wt.shadowMapSize.copy(St.mapSize).multiply(St.getFrameExtents()),n.sunShadow[x]=wt,n.sunShadowMap[x]=Ft;let re=St.getViewportCount();for(let Se=0;Se<re;Se++)n.sunShadowMatrix[I+Se]=St.getMatrix(Se),n.sunShadowCascade[I+Se]=St._cascadeData[Se];I+=re,x++}n.sun[g]=mt,g++}else if(Y.isDirectionalLight){let mt=t.get(Y);if(mt.color.copy(Y.color).multiplyScalar(Y.intensity),Y.castShadow){let St=Y.shadow,wt=e.get(Y);wt.shadowIntensity=St.intensity,wt.shadowBias=St.bias,wt.shadowNormalBias=St.normalBias,wt.shadowRadius=St.radius,wt.shadowMapSize=St.mapSize,n.directionalShadow[p]=wt,n.directionalShadowMap[p]=Ft,n.directionalShadowMatrix[p]=Y.shadow.matrix,G++}n.directional[p]=mt,p++}else if(Y.isSpotLight){let mt=t.get(Y);mt.position.setFromMatrixPosition(Y.matrixWorld),mt.color.copy(ut).multiplyScalar(pt),mt.distance=ct,mt.coneCos=Math.cos(Y.angle),mt.penumbraCos=Math.cos(Y.angle*(1-Y.penumbra)),mt.decay=Y.decay,n.spot[E]=mt;let St=Y.shadow;if(Y.map&&(n.spotLightMap[C]=Y.map,C++,St.updateMatrices(Y),Y.castShadow&&Z++),n.spotLightMatrix[E]=St.matrix,Y.castShadow){let wt=e.get(Y);wt.shadowIntensity=St.intensity,wt.shadowBias=St.bias,wt.shadowNormalBias=St.normalBias,wt.shadowRadius=St.radius,wt.shadowMapSize=St.mapSize,n.spotShadow[E]=wt,n.spotShadowMap[E]=Ft,M++}E++}else if(Y.isRectAreaLight){let mt=t.get(Y);mt.color.copy(ut).multiplyScalar(pt),mt.halfWidth.set(Y.width*.5,0,0),mt.halfHeight.set(0,Y.height*.5,0),n.rectArea[D]=mt,D++}else if(Y.isPointLight){let mt=t.get(Y);if(mt.color.copy(Y.color).multiplyScalar(Y.intensity),mt.distance=Y.distance,mt.decay=Y.decay,Y.castShadow){let St=Y.shadow,wt=e.get(Y);wt.shadowIntensity=St.intensity,wt.shadowBias=St.bias,wt.shadowNormalBias=St.normalBias,wt.shadowRadius=St.radius,wt.shadowMapSize=St.mapSize,wt.shadowCameraNear=St.camera.near,wt.shadowCameraFar=St.camera.far,n.pointShadow[y]=wt,n.pointShadowMap[y]=Ft,n.pointShadowMatrix[y]=Y.shadow.matrix,k++}n.point[y]=mt,y++}else if(Y.isHemisphereLight){let mt=t.get(Y);mt.skyColor.copy(Y.color).multiplyScalar(pt),mt.groundColor.copy(Y.groundColor).multiplyScalar(pt),n.hemi[R]=mt,R++}}D>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ae.LTC_FLOAT_1,n.rectAreaLTC2=ae.LTC_FLOAT_2):(n.rectAreaLTC1=ae.LTC_HALF_1,n.rectAreaLTC2=ae.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=_,n.ambient[2]=m;let tt=n.hash;(tt.sunLength!==g||tt.directionalLength!==p||tt.pointLength!==y||tt.spotLength!==E||tt.rectAreaLength!==D||tt.hemiLength!==R||tt.numSunShadows!==x||tt.numDirectionalShadows!==G||tt.numPointShadows!==k||tt.numSpotShadows!==M||tt.numSpotMaps!==C||tt.numLightProbes!==q)&&(n.sun.length=g,n.directional.length=p,n.spot.length=E,n.rectArea.length=D,n.point.length=y,n.hemi.length=R,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=I,n.sunShadowCascade.length=I,n.directionalShadow.length=G,n.directionalShadowMap.length=G,n.directionalShadowMatrix.length=G,n.pointShadow.length=k,n.pointShadowMap.length=k,n.pointShadowMatrix.length=k,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+C-Z,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=Z,n.numLightProbes=q,tt.sunLength=g,tt.directionalLength=p,tt.pointLength=y,tt.spotLength=E,tt.rectAreaLength=D,tt.hemiLength=R,tt.numSunShadows=x,tt.numDirectionalShadows=G,tt.numPointShadows=k,tt.numSpotShadows=M,tt.numSpotMaps=C,tt.numLightProbes=q,n.version=MM++)}function u(h,d){let _=0,m=0,g=0,x=0,I=0,p=0,y=d.matrixWorldInverse;for(let E=0,D=h.length;E<D;E++){let R=h[E];if(R.isSunLight){let G=n.sun[_];G.direction.setFromMatrixPosition(R.matrixWorld),G.direction.transformDirection(y),_++}else if(R.isDirectionalLight){let G=n.directional[m];G.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),G.direction.sub(s),G.direction.transformDirection(y),m++}else if(R.isSpotLight){let G=n.spot[x];G.position.setFromMatrixPosition(R.matrixWorld),G.position.applyMatrix4(y),G.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),G.direction.sub(s),G.direction.transformDirection(y),x++}else if(R.isRectAreaLight){let G=n.rectArea[I];G.position.setFromMatrixPosition(R.matrixWorld),G.position.applyMatrix4(y),o.identity(),r.copy(R.matrixWorld),r.premultiply(y),o.extractRotation(r),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),G.halfWidth.applyMatrix4(o),G.halfHeight.applyMatrix4(o),I++}else if(R.isPointLight){let G=n.point[g];G.position.setFromMatrixPosition(R.matrixWorld),G.position.applyMatrix4(y),g++}else if(R.isHemisphereLight){let G=n.hemi[p];G.direction.setFromMatrixPosition(R.matrixWorld),G.direction.transformDirection(y),p++}}}return{setup:l,setupView:u,state:n}}function _0(i){let t=new SM(i),e=[],n=[],s=[];function r(_){d.camera=_,e.length=0,n.length=0,s.length=0}function o(_){_.isLightProbeGrid?s.push(_):e.push(_)}function l(_){n.push(_)}function u(){t.setup(e),s.sort((_,m)=>_.priority-m.priority||_.id-m.id)}function h(_){t.setupView(e,_)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:u,setupLightsView:h,pushLight:o,pushShadow:l}}function EM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),l;return o===void 0?(l=new _0(i),t.set(s,[l])):r>=o.length?(l=new _0(i),o.push(l)):l=o[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var wM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,TM=`uniform sampler2D shadow_pass;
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
}`,AM=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],RM=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],y0=new nn,gl=new X,Jd=new X;function CM(i,t,e){let n=new gr,s=new ue,r=new ue,o=new Mn,l=new Ha,u=new Hc,h={},d=e.maxTextureSize,_={[fs]:jn,[jn]:fs,[kn]:kn},m=new Ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:wM,fragmentShader:TM}),g=m.clone();g.defines.HORIZONTAL_PASS=1;let x=new bn;x.setAttribute("position",new fi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let I=new be(x,m),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qr;let y=this.type;this.render=function(k,M,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||k.length===0)return;this.type===th&&(Re("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qr);let Z=i.getRenderTarget(),q=i.getActiveCubeFace(),tt=i.getActiveMipmapLevel(),$=i.state;$.setBlending(Yr),$.buffers.depth.getReversed()===!0?$.buffers.color.setClear(0,0,0,0):$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let it=y!==this.type;it&&M.traverse(function(Y){Y.material&&(Array.isArray(Y.material)?Y.material.forEach(ut=>ut.needsUpdate=!0):Y.material.needsUpdate=!0)});for(let Y=0,ut=k.length;Y<ut;Y++){let pt=k[Y],ct=pt.shadow;if(ct===void 0){Re("WebGLShadowMap:",pt,"has no shadow.");continue}if(ct.autoUpdate===!1&&ct.needsUpdate===!1)continue;s.copy(ct.mapSize);let Ft=ct.getFrameExtents();s.multiply(Ft),r.copy(ct.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/Ft.x),s.x=r.x*Ft.x,ct.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/Ft.y),s.y=r.y*Ft.y,ct.mapSize.y=r.y));let mt=i.state.buffers.depth.getReversed();if(ct.camera._reversedDepth=mt,ct.map===null||it===!0){if(ct.map!==null&&(ct.map.depthTexture!==null&&(ct.map.depthTexture.dispose(),ct.map.depthTexture=null),ct.map.dispose()),this.type===Xa){if(pt.isPointLight){Re("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}ct.map=new ai(s.x,s.y,{format:Sr,type:Mi,minFilter:Jn,magFilter:Jn,generateMipmaps:!1}),ct.map.texture.name=pt.name+".shadowMap",ct.map.depthTexture=new zs(s.x,s.y,pi),ct.map.depthTexture.name=pt.name+".shadowMapDepth",ct.map.depthTexture.format=Us,ct.map.depthTexture.compareFunction=null,ct.map.depthTexture.minFilter=Tn,ct.map.depthTexture.magFilter=Tn}else pt.isPointLight?(ct.map=new _l(s.x),ct.map.depthTexture=new Ko(s.x,ts)):(ct.map=new ai(s.x,s.y),ct.map.depthTexture=new zs(s.x,s.y,ts)),ct.map.depthTexture.name=pt.name+".shadowMap",ct.map.depthTexture.format=Us,this.type===qr?(ct.map.depthTexture.compareFunction=mt?Od:Ud,ct.map.depthTexture.minFilter=Jn,ct.map.depthTexture.magFilter=Jn):(ct.map.depthTexture.compareFunction=null,ct.map.depthTexture.minFilter=Tn,ct.map.depthTexture.magFilter=Tn);ct.camera.updateProjectionMatrix()}ct.map.isWebGLCubeRenderTarget!==!0&&(ct.map.width!==s.x||ct.map.height!==s.y)&&ct.map.setSize(s.x,s.y);let St=ct.map.isWebGLCubeRenderTarget?6:ct.getViewportCount();pt.isPointLight!==!0&&ct.updateMatrices(pt,C);let wt=ct.camera.layers.mask&4294967294?ct.camera.layers:C.layers;for(let re=0;re<St;re++){let Se=ct.getCamera(re);if(pt.isPointLight){let _t=ct.camera,Kt=ct.matrix,ne=pt.distance||_t.far;ne!==_t.far&&(_t.far=ne,_t.updateProjectionMatrix()),gl.setFromMatrixPosition(pt.matrixWorld),_t.position.copy(gl),Jd.copy(_t.position),Jd.add(AM[re]),_t.up.copy(RM[re]),_t.lookAt(Jd),_t.updateMatrixWorld(),Kt.makeTranslation(-gl.x,-gl.y,-gl.z),y0.multiplyMatrices(_t.projectionMatrix,_t.matrixWorldInverse),ct._frustum.setFromProjectionMatrix(y0,_t.coordinateSystem,_t.reversedDepth)}if(ct.map.isWebGLCubeRenderTarget)i.setRenderTarget(ct.map,re),i.clear();else{re===0&&(i.setRenderTarget(ct.map),i.clear());let _t=ct.getViewport(re);o.set(r.x*_t.x,r.y*_t.y,r.x*_t.z,r.y*_t.w),$.viewport(o)}n=ct.getFrustum(re),R(M,C,Se,pt,wt,this.type)}ct.isPointLightShadow!==!0&&this.type===Xa&&E(ct,C),ct.needsUpdate=!1}y=this.type,p.needsUpdate=!1,i.setRenderTarget(Z,q,tt)};function E(k,M){let C=t.update(I);m.defines.VSM_SAMPLES!==k.blurSamples&&(m.defines.VSM_SAMPLES=k.blurSamples,g.defines.VSM_SAMPLES=k.blurSamples,m.needsUpdate=!0,g.needsUpdate=!0),k.mapPass===null?k.mapPass=new ai(s.x,s.y,{format:Sr,type:Mi}):(k.mapPass.width!==k.map.width||k.mapPass.height!==k.map.height)&&k.mapPass.setSize(k.map.width,k.map.height),m.uniforms.shadow_pass.value=k.map.depthTexture,m.uniforms.resolution.value.set(k.map.width,k.map.height),m.uniforms.radius.value=k.radius,i.setRenderTarget(k.mapPass),i.clear(),i.renderBufferDirect(M,null,C,m,I,null),g.uniforms.shadow_pass.value=k.mapPass.texture,g.uniforms.resolution.value.set(k.map.width,k.map.height),g.uniforms.radius.value=k.radius,i.setRenderTarget(k.map),i.clear(),i.renderBufferDirect(M,null,C,g,I,null)}function D(k,M,C,Z){let q=null,tt=C.isPointLight===!0?k.customDistanceMaterial:k.customDepthMaterial;if(tt!==void 0)q=tt;else if(q=C.isPointLight===!0?u:l,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let $=q.uuid,it=M.uuid,Y=h[$];Y===void 0&&(Y={},h[$]=Y);let ut=Y[it];ut===void 0&&(ut=q.clone(),Y[it]=ut,M.addEventListener("dispose",G)),q=ut}if(q.visible=M.visible,q.wireframe=M.wireframe,Z===Xa?q.side=M.shadowSide!==null?M.shadowSide:M.side:q.side=M.shadowSide!==null?M.shadowSide:_[M.side],q.alphaMap=M.alphaMap,q.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,q.map=M.map,q.clipShadows=M.clipShadows,q.clippingPlanes=M.clippingPlanes,q.clipIntersection=M.clipIntersection,q.displacementMap=M.displacementMap,q.displacementScale=M.displacementScale,q.displacementBias=M.displacementBias,q.wireframeLinewidth=M.wireframeLinewidth,q.linewidth=M.linewidth,C.isPointLight===!0&&q.isMeshDistanceMaterial===!0){let $=i.properties.get(q);$.light=C}return q}function R(k,M,C,Z,q,tt){if(k.visible===!1)return;if(k.layers.test(q)&&(k.isMesh||k.isLine||k.isPoints)&&(k.castShadow||k.receiveShadow&&tt===Xa)&&(!k.frustumCulled||k.intersectsFrustum(n))){k.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,k.matrixWorld);let Y=t.update(k),ut=k.material;if(Array.isArray(ut)){let pt=Y.groups;for(let ct=0,Ft=pt.length;ct<Ft;ct++){let mt=pt[ct],St=ut[mt.materialIndex];if(St&&St.visible){let wt=D(k,St,Z,tt);k.onBeforeShadow(i,k,M,C,Y,wt,mt),i.renderBufferDirect(C,null,Y,wt,k,mt),k.onAfterShadow(i,k,M,C,Y,wt,mt)}}}else if(ut.visible){let pt=D(k,ut,Z,tt);k.onBeforeShadow(i,k,M,C,Y,pt,null),i.renderBufferDirect(C,null,Y,pt,k,null),k.onAfterShadow(i,k,M,C,Y,pt,null)}}let it=k.children;for(let Y=0,ut=it.length;Y<ut;Y++)R(it[Y],M,C,Z,q,tt)}function G(k){k.target.removeEventListener("dispose",G);for(let C in h){let Z=h[C],q=k.target.uuid;q in Z&&(Z[q].dispose(),delete Z[q])}}}function PM(i,t){function e(){let K=!1,Ct=new Mn,vt=null,Xt=new Mn(0,0,0,0);return{setMask:function(kt){vt!==kt&&!K&&(i.colorMask(kt,kt,kt,kt),vt=kt)},setLocked:function(kt){K=kt},setClear:function(kt,qt,te,Tt,Mt){Mt===!0&&(kt*=Tt,qt*=Tt,te*=Tt),Ct.set(kt,qt,te,Tt),Xt.equals(Ct)===!1&&(i.clearColor(kt,qt,te,Tt),Xt.copy(Ct))},reset:function(){K=!1,vt=null,Xt.set(-1,0,0,0)}}}function n(){let K=!1,Ct=!1,vt=null,Xt=null,kt=null;return{setReversed:function(qt){if(Ct!==qt){let te=t.get("EXT_clip_control");qt?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),Ct=qt;let Tt=kt;kt=null,this.setClear(Tt)}},getReversed:function(){return Ct},setTest:function(qt){qt?$t(i.DEPTH_TEST):Ht(i.DEPTH_TEST)},setMask:function(qt){vt!==qt&&!K&&(i.depthMask(qt),vt=qt)},setFunc:function(qt){if(Ct&&(qt=qm[qt]),Xt!==qt){switch(qt){case gc:i.depthFunc(i.NEVER);break;case xc:i.depthFunc(i.ALWAYS);break;case _c:i.depthFunc(i.LESS);break;case Pa:i.depthFunc(i.LEQUAL);break;case yc:i.depthFunc(i.EQUAL);break;case vc:i.depthFunc(i.GEQUAL);break;case Mc:i.depthFunc(i.GREATER);break;case bc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Xt=qt}},setLocked:function(qt){K=qt},setClear:function(qt){kt!==qt&&(kt=qt,Ct&&(qt=1-qt),i.clearDepth(qt))},reset:function(){K=!1,vt=null,Xt=null,kt=null,Ct=!1}}}function s(){let K=!1,Ct=null,vt=null,Xt=null,kt=null,qt=null,te=null,Tt=null,Mt=null;return{setTest:function(jt){K||(jt?$t(i.STENCIL_TEST):Ht(i.STENCIL_TEST))},setMask:function(jt){Ct!==jt&&!K&&(i.stencilMask(jt),Ct=jt)},setFunc:function(jt,Ae,Zt){(vt!==jt||Xt!==Ae||kt!==Zt)&&(i.stencilFunc(jt,Ae,Zt),vt=jt,Xt=Ae,kt=Zt)},setOp:function(jt,Ae,Zt){(qt!==jt||te!==Ae||Tt!==Zt)&&(i.stencilOp(jt,Ae,Zt),qt=jt,te=Ae,Tt=Zt)},setLocked:function(jt){K=jt},setClear:function(jt){Mt!==jt&&(i.clearStencil(jt),Mt=jt)},reset:function(){K=!1,Ct=null,vt=null,Xt=null,kt=null,qt=null,te=null,Tt=null,Mt=null}}}let r=new e,o=new n,l=new s,u={},h=new WeakMap,d={},_={},m={},g=new WeakMap,x=[],I=null,p=!1,y=null,E=null,D=null,R=null,G=null,k=null,M=null,C=new Ce(0,0,0),Z=0,q=!1,tt=null,$=null,it=null,Y=null,ut=null,pt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ct=!1,Ft=0,mt=i.getParameter(i.VERSION);mt.indexOf("WebGL")!==-1?(Ft=parseFloat(/^WebGL (\d)/.exec(mt)[1]),ct=Ft>=1):mt.indexOf("OpenGL ES")!==-1&&(Ft=parseFloat(/^OpenGL ES (\d)/.exec(mt)[1]),ct=Ft>=2);let St=null,wt={},re=i.getParameter(i.SCISSOR_BOX),Se=i.getParameter(i.VIEWPORT),_t=new Mn().fromArray(re),Kt=new Mn().fromArray(Se);function ne(K,Ct,vt,Xt){let kt=new Uint8Array(4),qt=i.createTexture();i.bindTexture(K,qt),i.texParameteri(K,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(K,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let te=0;te<vt;te++)K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?i.texImage3D(Ct,0,i.RGBA,1,1,Xt,0,i.RGBA,i.UNSIGNED_BYTE,kt):i.texImage2D(Ct+te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,kt);return qt}let ce={};ce[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),ce[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ce[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),$t(i.DEPTH_TEST),o.setFunc(Pa),fn(!1),rn(_d),$t(i.CULL_FACE),ke(Yr);function $t(K){d[K]!==!0&&(i.enable(K),d[K]=!0)}function Ht(K){d[K]!==!1&&(i.disable(K),d[K]=!1)}function Qt(K,Ct){return m[K]!==Ct?(i.bindFramebuffer(K,Ct),m[K]=Ct,K===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=Ct),K===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=Ct),!0):!1}function Nt(K,Ct){let vt=x,Xt=!1;if(K){vt=g.get(Ct),vt===void 0&&(vt=[],g.set(Ct,vt));let kt=K.textures;if(vt.length!==kt.length||vt[0]!==i.COLOR_ATTACHMENT0){for(let qt=0,te=kt.length;qt<te;qt++)vt[qt]=i.COLOR_ATTACHMENT0+qt;vt.length=kt.length,Xt=!0}}else vt[0]!==i.BACK&&(vt[0]=i.BACK,Xt=!0);Xt&&i.drawBuffers(vt)}function pe(K){return I!==K?(i.useProgram(K),I=K,!0):!1}let Le={[Zr]:i.FUNC_ADD,[mm]:i.FUNC_SUBTRACT,[gm]:i.FUNC_REVERSE_SUBTRACT};Le[xm]=i.MIN,Le[_m]=i.MAX;let me={[ym]:i.ZERO,[Kr]:i.ONE,[vm]:i.SRC_COLOR,[rl]:i.SRC_ALPHA,[Tm]:i.SRC_ALPHA_SATURATE,[Em]:i.DST_COLOR,[bm]:i.DST_ALPHA,[Mm]:i.ONE_MINUS_SRC_COLOR,[al]:i.ONE_MINUS_SRC_ALPHA,[wm]:i.ONE_MINUS_DST_COLOR,[Sm]:i.ONE_MINUS_DST_ALPHA,[Am]:i.CONSTANT_COLOR,[Rm]:i.ONE_MINUS_CONSTANT_COLOR,[Cm]:i.CONSTANT_ALPHA,[Pm]:i.ONE_MINUS_CONSTANT_ALPHA};function ke(K,Ct,vt,Xt,kt,qt,te,Tt,Mt,jt){if(K===Yr){p===!0&&(Ht(i.BLEND),p=!1);return}if(p===!1&&($t(i.BLEND),p=!0),K!==eh){if(K!==y||jt!==q){if((E!==Zr||G!==Zr)&&(i.blendEquation(i.FUNC_ADD),E=Zr,G=Zr),jt)switch(K){case qa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yd:i.blendFunc(i.ONE,i.ONE);break;case vd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Md:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ie("WebGLState: Invalid blending: ",K);break}else switch(K){case qa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yd:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vd:Ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Md:Ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ie("WebGLState: Invalid blending: ",K);break}D=null,R=null,k=null,M=null,C.set(0,0,0),Z=0,y=K,q=jt}return}kt=kt||Ct,qt=qt||vt,te=te||Xt,(Ct!==E||kt!==G)&&(i.blendEquationSeparate(Le[Ct],Le[kt]),E=Ct,G=kt),(vt!==D||Xt!==R||qt!==k||te!==M)&&(i.blendFuncSeparate(me[vt],me[Xt],me[qt],me[te]),D=vt,R=Xt,k=qt,M=te),(Tt.equals(C)===!1||Mt!==Z)&&(i.blendColor(Tt.r,Tt.g,Tt.b,Mt),C.copy(Tt),Z=Mt),y=K,q=!1}function ze(K,Ct){K.side===kn?Ht(i.CULL_FACE):$t(i.CULL_FACE);let vt=K.side===jn;Ct&&(vt=!vt),fn(vt),K.blending===qa&&K.transparent===!1?ke(Yr):ke(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),o.setFunc(K.depthFunc),o.setTest(K.depthTest),o.setMask(K.depthWrite),r.setMask(K.colorWrite);let Xt=K.stencilWrite;l.setTest(Xt),Xt&&(l.setMask(K.stencilWriteMask),l.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),l.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),an(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?$t(i.SAMPLE_ALPHA_TO_COVERAGE):Ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function fn(K){tt!==K&&(K?i.frontFace(i.CW):i.frontFace(i.CCW),tt=K)}function rn(K){K!==fm?($t(i.CULL_FACE),K!==$&&(K===_d?i.cullFace(i.BACK):K===pm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ht(i.CULL_FACE),$=K}function Vt(K){K!==it&&(ct&&i.lineWidth(K),it=K)}function an(K,Ct,vt){K?($t(i.POLYGON_OFFSET_FILL),(Y!==Ct||ut!==vt)&&(Y=Ct,ut=vt,o.getReversed()&&(Ct=-Ct,vt=-vt),i.polygonOffset(Ct,vt))):Ht(i.POLYGON_OFFSET_FILL)}function Pn(K){K?$t(i.SCISSOR_TEST):Ht(i.SCISSOR_TEST)}function Xn(K){K===void 0&&(K=i.TEXTURE0+pt-1),St!==K&&(i.activeTexture(K),St=K)}function Qn(K,Ct,vt){vt===void 0&&(St===null?vt=i.TEXTURE0+pt-1:vt=St);let Xt=wt[vt];Xt===void 0&&(Xt={type:void 0,texture:void 0},wt[vt]=Xt),(Xt.type!==K||Xt.texture!==Ct)&&(St!==vt&&(i.activeTexture(vt),St=vt),i.bindTexture(K,Ct||ce[K]),Xt.type=K,Xt.texture=Ct)}function Q(){let K=wt[St];K!==void 0&&K.type!==void 0&&(i.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function Un(){try{i.compressedTexImage2D(...arguments)}catch(K){Ie("WebGLState:",K)}}function un(){try{i.compressedTexImage3D(...arguments)}catch(K){Ie("WebGLState:",K)}}function tn(){try{i.texSubImage2D(...arguments)}catch(K){Ie("WebGLState:",K)}}function at(){try{i.texSubImage3D(...arguments)}catch(K){Ie("WebGLState:",K)}}function le(){try{i.compressedTexSubImage2D(...arguments)}catch(K){Ie("WebGLState:",K)}}function ve(){try{i.compressedTexSubImage3D(...arguments)}catch(K){Ie("WebGLState:",K)}}function Pe(){try{i.texStorage2D(...arguments)}catch(K){Ie("WebGLState:",K)}}function B(){try{i.texStorage3D(...arguments)}catch(K){Ie("WebGLState:",K)}}function T(){try{i.texImage2D(...arguments)}catch(K){Ie("WebGLState:",K)}}function ot(){try{i.texImage3D(...arguments)}catch(K){Ie("WebGLState:",K)}}function bt(K){return _[K]!==void 0?_[K]:i.getParameter(K)}function Rt(K,Ct){_[K]!==Ct&&(i.pixelStorei(K,Ct),_[K]=Ct)}function Bt(K){_t.equals(K)===!1&&(i.scissor(K.x,K.y,K.z,K.w),_t.copy(K))}function zt(K){Kt.equals(K)===!1&&(i.viewport(K.x,K.y,K.z,K.w),Kt.copy(K))}function yt(K,Ct){let vt=h.get(Ct);vt===void 0&&(vt=new WeakMap,h.set(Ct,vt));let Xt=vt.get(K);Xt===void 0&&(Xt=i.getUniformBlockIndex(Ct,K.name),i.uniformBlockBinding(Ct,Xt,Xt),vt.set(K,Xt))}function At(K,Ct,vt){let kt=h.get(Ct).get(K);u[kt]!==vt&&(i.bindBufferBase(i.UNIFORM_BUFFER,kt,vt),u[kt]=vt)}function Yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},_={},St=null,wt={},m={},u={},g=new WeakMap,x=[],I=null,p=!1,y=null,E=null,D=null,R=null,G=null,k=null,M=null,C=new Ce(0,0,0),Z=0,q=!1,tt=null,$=null,it=null,Y=null,ut=null,_t.set(0,0,i.canvas.width,i.canvas.height),Kt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:$t,disable:Ht,bindFramebuffer:Qt,drawBuffers:Nt,useProgram:pe,setBlending:ke,setMaterial:ze,setFlipSided:fn,setCullFace:rn,setLineWidth:Vt,setPolygonOffset:an,setScissorTest:Pn,activeTexture:Xn,bindTexture:Qn,unbindTexture:Q,compressedTexImage2D:Un,compressedTexImage3D:un,texImage2D:T,texImage3D:ot,pixelStorei:Rt,getParameter:bt,updateUBOMapping:yt,uniformBlockBinding:At,texStorage2D:Pe,texStorage3D:B,texSubImage2D:tn,texSubImage3D:at,compressedTexSubImage2D:le,compressedTexSubImage3D:ve,scissor:Bt,viewport:zt,reset:Yt}}function IM(i,t,e,n,s,r,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ue,d=new WeakMap,_=new Set,m,g=new WeakMap,x=new Set,I=new FinalizationRegistry(B=>x.delete(B)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(B,T){return p?new OffscreenCanvas(B,T):Go("canvas")}function E(B,T,ot){let bt=1,Rt=Pe(B);if((Rt.width>ot||Rt.height>ot)&&(bt=ot/Math.max(Rt.width,Rt.height)),bt<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let Bt=Math.floor(bt*Rt.width),zt=Math.floor(bt*Rt.height);m===void 0&&(m=y(Bt,zt));let yt=T?y(Bt,zt):m;return yt.width=Bt,yt.height=zt,yt.getContext("2d").drawImage(B,0,0,Bt,zt),Re("WebGLRenderer: Texture has been resized from ("+Rt.width+"x"+Rt.height+") to ("+Bt+"x"+zt+")."),yt}else return"data"in B&&Re("WebGLRenderer: Image in DataTexture is too big ("+Rt.width+"x"+Rt.height+")."),B;return B}function D(B){return B.generateMipmaps}function R(B){i.generateMipmap(B)}function G(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function k(B,T,ot,bt,Rt,Bt=!1){if(B!==null){if(i[B]!==void 0)return i[B];Re("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let zt;bt&&(zt=t.get("EXT_texture_norm16"),zt||Re("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let yt=T;if(T===i.RED&&(ot===i.FLOAT&&(yt=i.R32F),ot===i.HALF_FLOAT&&(yt=i.R16F),ot===i.UNSIGNED_BYTE&&(yt=i.R8),ot===i.UNSIGNED_SHORT&&zt&&(yt=zt.R16_EXT),ot===i.SHORT&&zt&&(yt=zt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(ot===i.UNSIGNED_BYTE&&(yt=i.R8UI),ot===i.UNSIGNED_SHORT&&(yt=i.R16UI),ot===i.UNSIGNED_INT&&(yt=i.R32UI),ot===i.BYTE&&(yt=i.R8I),ot===i.SHORT&&(yt=i.R16I),ot===i.INT&&(yt=i.R32I)),T===i.RG&&(ot===i.FLOAT&&(yt=i.RG32F),ot===i.HALF_FLOAT&&(yt=i.RG16F),ot===i.UNSIGNED_BYTE&&(yt=i.RG8),ot===i.UNSIGNED_SHORT&&zt&&(yt=zt.RG16_EXT),ot===i.SHORT&&zt&&(yt=zt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(ot===i.UNSIGNED_BYTE&&(yt=i.RG8UI),ot===i.UNSIGNED_SHORT&&(yt=i.RG16UI),ot===i.UNSIGNED_INT&&(yt=i.RG32UI),ot===i.BYTE&&(yt=i.RG8I),ot===i.SHORT&&(yt=i.RG16I),ot===i.INT&&(yt=i.RG32I)),T===i.RGB_INTEGER&&(ot===i.UNSIGNED_BYTE&&(yt=i.RGB8UI),ot===i.UNSIGNED_SHORT&&(yt=i.RGB16UI),ot===i.UNSIGNED_INT&&(yt=i.RGB32UI),ot===i.BYTE&&(yt=i.RGB8I),ot===i.SHORT&&(yt=i.RGB16I),ot===i.INT&&(yt=i.RGB32I)),T===i.RGBA_INTEGER&&(ot===i.UNSIGNED_BYTE&&(yt=i.RGBA8UI),ot===i.UNSIGNED_SHORT&&(yt=i.RGBA16UI),ot===i.UNSIGNED_INT&&(yt=i.RGBA32UI),ot===i.BYTE&&(yt=i.RGBA8I),ot===i.SHORT&&(yt=i.RGBA16I),ot===i.INT&&(yt=i.RGBA32I)),T===i.RGB&&(ot===i.UNSIGNED_SHORT&&zt&&(yt=zt.RGB16_EXT),ot===i.SHORT&&zt&&(yt=zt.RGB16_SNORM_EXT),ot===i.UNSIGNED_INT_5_9_9_9_REV&&(yt=i.RGB9_E5),ot===i.UNSIGNED_INT_10F_11F_11F_REV&&(yt=i.R11F_G11F_B10F)),T===i.RGBA){let At=Bt?zo:$e.getTransfer(Rt);ot===i.FLOAT&&(yt=i.RGBA32F),ot===i.HALF_FLOAT&&(yt=i.RGBA16F),ot===i.UNSIGNED_BYTE&&(yt=At===hn?i.SRGB8_ALPHA8:i.RGBA8),ot===i.UNSIGNED_SHORT&&zt&&(yt=zt.RGBA16_EXT),ot===i.SHORT&&zt&&(yt=zt.RGBA16_SNORM_EXT),ot===i.UNSIGNED_SHORT_4_4_4_4&&(yt=i.RGBA4),ot===i.UNSIGNED_SHORT_5_5_5_1&&(yt=i.RGB5_A1)}return(yt===i.R16F||yt===i.R32F||yt===i.RG16F||yt===i.RG32F||yt===i.RGBA16F||yt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),yt}function M(B,T){let ot;return B?T===null||T===ts||T===$r?ot=i.DEPTH24_STENCIL8:T===pi?ot=i.DEPTH32F_STENCIL8:T===Za&&(ot=i.DEPTH24_STENCIL8,Re("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ts||T===$r?ot=i.DEPTH_COMPONENT24:T===pi?ot=i.DEPTH_COMPONENT32F:T===Za&&(ot=i.DEPTH_COMPONENT16),ot}function C(B,T){return D(B)===!0||B.isFramebufferTexture&&B.minFilter!==Tn&&B.minFilter!==Jn?Math.log2(Math.max(T.width,T.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?T.mipmaps.length:1}function Z(B){let T=new WeakRef(B);n.get(B).__ref=T,x.add(T),I.register(B,T,T)}function q(B){let T=n.get(B).__ref;T!==void 0&&(x.delete(T),I.unregister(T))}function tt(B){it(B.target)}function $(B){Y(B.target)}function it(B){B.removeEventListener("dispose",tt),q(B),pt(B),B.isVideoTexture&&d.delete(B),B.isHTMLTexture&&_.delete(B)}function Y(B){B.removeEventListener("dispose",$),q(B),Ft(B)}function ut(){for(let B of x){let T=B.deref();T!==void 0&&(T.isRenderTarget===!0?Y(T):it(T))}x.clear(),_.clear()}function pt(B){let T=n.get(B);if(T.__webglInit===void 0)return;let ot=B.source,bt=g.get(ot);if(bt){let Rt=bt[T.__cacheKey];Rt.usedTimes--,Rt.usedTimes===0&&ct(B),Object.keys(bt).length===0&&g.delete(ot)}n.remove(B)}function ct(B){let T=n.get(B);i.deleteTexture(T.__webglTexture);let ot=B.source,bt=g.get(ot);delete bt[T.__cacheKey],o.memory.textures--}function Ft(B){let T=n.get(B);T.__depthDisposeCallback&&T.__depthDisposeCallback();let ot=B.depthTexture;if(ot&&ot.renderTarget===B&&it(ot),B.isWebGLCubeRenderTarget)for(let Rt=0;Rt<6;Rt++){if(Array.isArray(T.__webglFramebuffer[Rt]))for(let Bt=0;Bt<T.__webglFramebuffer[Rt].length;Bt++)i.deleteFramebuffer(T.__webglFramebuffer[Rt][Bt]);else i.deleteFramebuffer(T.__webglFramebuffer[Rt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[Rt])}else{if(Array.isArray(T.__webglFramebuffer))for(let Rt=0;Rt<T.__webglFramebuffer.length;Rt++)i.deleteFramebuffer(T.__webglFramebuffer[Rt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Rt=0;Rt<T.__webglColorRenderbuffer.length;Rt++)T.__webglColorRenderbuffer[Rt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[Rt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let bt=B.textures;for(let Rt=0,Bt=bt.length;Rt<Bt;Rt++){let zt=n.get(bt[Rt]);zt.__webglTexture&&(i.deleteTexture(zt.__webglTexture),o.memory.textures--),n.remove(bt[Rt])}n.remove(B)}let mt=0;function St(){mt=0}function wt(){return mt}function re(B){mt=B}function Se(){let B=mt;return B>=s.maxTextures&&Re("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+s.maxTextures),mt+=1,B}function _t(B){let T=[];return T.push(B.wrapS),T.push(B.wrapT),T.push(B.wrapR||0),T.push(B.magFilter),T.push(B.minFilter),T.push(B.anisotropy),T.push(B.internalFormat),T.push(B.format),T.push(B.type),T.push(B.generateMipmaps),T.push(B.mipmapsAutoUpdate),T.push(B.premultiplyAlpha),T.push(B.flipY),T.push(B.unpackAlignment),T.push(B.colorSpace),T.join()}function Kt(B,T){let ot=n.get(B);if(B.isVideoTexture&&le(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&ot.__version!==B.version){let bt=B.image;if(bt===null)Re("WebGLRenderer: Texture marked for update but no image data found.");else if(bt.complete===!1)Re("WebGLRenderer: Texture marked for update but image is incomplete");else{ze(ot,B,T);return}}else B.isExternalTexture&&(ot.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture,i.TEXTURE0+T)}function ne(B,T){let ot=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&ot.__version!==B.version){ze(ot,B,T);return}else B.isExternalTexture&&(ot.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,ot.__webglTexture,i.TEXTURE0+T)}function ce(B,T){let ot=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&ot.__version!==B.version){ze(ot,B,T);return}e.bindTexture(i.TEXTURE_3D,ot.__webglTexture,i.TEXTURE0+T)}function $t(B,T){let ot=n.get(B);if(B.version>0&&ot.__version!==B.version){fn(ot,B,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture,i.TEXTURE0+T)}let Ht={[Ia]:i.REPEAT,[hs]:i.CLAMP_TO_EDGE,[Sc]:i.MIRRORED_REPEAT},Qt={[Tn]:i.NEAREST,[Nm]:i.NEAREST_MIPMAP_NEAREST,[ll]:i.NEAREST_MIPMAP_LINEAR,[Jn]:i.LINEAR,[sh]:i.LINEAR_MIPMAP_NEAREST,[Vs]:i.LINEAR_MIPMAP_LINEAR},Nt={[Om]:i.NEVER,[Bd]:i.ALWAYS,[Bm]:i.LESS,[Ud]:i.LEQUAL,[km]:i.EQUAL,[Od]:i.GEQUAL,[Hm]:i.GREATER,[zm]:i.NOTEQUAL};function pe(B,T){if(T.type===pi&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Jn||T.magFilter===sh||T.magFilter===ll||T.magFilter===Vs||T.minFilter===Jn||T.minFilter===sh||T.minFilter===ll||T.minFilter===Vs)&&Re("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,Ht[T.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,Ht[T.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,Ht[T.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,Qt[T.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,Qt[T.minFilter]),T.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,Nt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Tn||T.minFilter!==ll&&T.minFilter!==Vs||T.type===pi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let ot=t.get("EXT_texture_filter_anisotropic");i.texParameterf(B,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Le(B,T){let ot=!1;B.__webglInit===void 0&&(B.__webglInit=!0,T.addEventListener("dispose",tt),Z(T));let bt=T.source,Rt=g.get(bt);Rt===void 0&&(Rt={},g.set(bt,Rt));let Bt=_t(T);if(Bt!==B.__cacheKey){Rt[Bt]===void 0&&(Rt[Bt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ot=!0),Rt[Bt].usedTimes++;let zt=Rt[B.__cacheKey];zt!==void 0&&(Rt[B.__cacheKey].usedTimes--,zt.usedTimes===0&&ct(T)),B.__cacheKey=Bt,B.__webglTexture=Rt[Bt].texture}return ot}function me(B,T,ot){return Math.floor(Math.floor(B/ot)/T)}function ke(B,T,ot,bt){let Bt=B.updateRanges;if(Bt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,ot,bt,T.data);else{Bt.sort((K,Ct)=>K.start-Ct.start);let zt=0;for(let K=1;K<Bt.length;K++){let Ct=Bt[zt],vt=Bt[K],Xt=Ct.start+Ct.count,kt=me(vt.start,T.width,4),qt=me(Ct.start,T.width,4);vt.start<=Xt+1&&kt===qt&&me(vt.start+vt.count-1,T.width,4)===kt?Ct.count=Math.max(Ct.count,vt.start+vt.count-Ct.start):(++zt,Bt[zt]=vt)}Bt.length=zt+1;let yt=e.getParameter(i.UNPACK_ROW_LENGTH),At=e.getParameter(i.UNPACK_SKIP_PIXELS),Yt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let K=0,Ct=Bt.length;K<Ct;K++){let vt=Bt[K],Xt=Math.floor(vt.start/4),kt=Math.ceil(vt.count/4),qt=Xt%T.width,te=Math.floor(Xt/T.width),Tt=kt,Mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,qt),e.pixelStorei(i.UNPACK_SKIP_ROWS,te),e.texSubImage2D(i.TEXTURE_2D,0,qt,te,Tt,Mt,ot,bt,T.data)}B.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,yt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,At),e.pixelStorei(i.UNPACK_SKIP_ROWS,Yt)}}function ze(B,T,ot){let bt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(bt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(bt=i.TEXTURE_3D);let Rt=Le(B,T),Bt=T.source;e.bindTexture(bt,B.__webglTexture,i.TEXTURE0+ot);let zt=n.get(Bt);if(Bt.version!==zt.__version||Rt===!0){if(e.activeTexture(i.TEXTURE0+ot),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Mt=$e.getPrimaries($e.workingColorSpace),jt=T.colorSpace===Xs?null:$e.getPrimaries(T.colorSpace),Ae=T.colorSpace===Xs||Mt===jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let At=E(T.image,!1,s.maxTextureSize);At=ve(T,At);let Yt=r.convert(T.format,T.colorSpace),K=r.convert(T.type),Ct=k(T.internalFormat,Yt,K,T.normalized,T.colorSpace,T.isVideoTexture);pe(bt,T);let vt,Xt=T.mipmaps,kt=T.isVideoTexture!==!0,qt=zt.__version===void 0||Rt===!0,te=Bt.dataReady,Tt=C(T,At);if(T.isDepthTexture)Ct=M(T.format===Ws,T.type),qt&&(kt?e.texStorage2D(i.TEXTURE_2D,1,Ct,At.width,At.height):e.texImage2D(i.TEXTURE_2D,0,Ct,At.width,At.height,0,Yt,K,null));else if(T.isDataTexture)if(Xt.length>0){kt&&qt&&e.texStorage2D(i.TEXTURE_2D,Tt,Ct,Xt[0].width,Xt[0].height);for(let Mt=0,jt=Xt.length;Mt<jt;Mt++)vt=Xt[Mt],kt?te&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,vt.width,vt.height,Yt,K,vt.data):e.texImage2D(i.TEXTURE_2D,Mt,Ct,vt.width,vt.height,0,Yt,K,vt.data);T.generateMipmaps=!1}else kt?(qt&&e.texStorage2D(i.TEXTURE_2D,Tt,Ct,At.width,At.height),te&&ke(T,At,Yt,K)):e.texImage2D(i.TEXTURE_2D,0,Ct,At.width,At.height,0,Yt,K,At.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){kt&&qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,Ct,Xt[0].width,Xt[0].height,At.depth);for(let Mt=0,jt=Xt.length;Mt<jt;Mt++)if(vt=Xt[Mt],T.format!==Ii)if(Yt!==null)if(kt){if(te)if(T.layerUpdates.size>0){let Ae=Zd(vt.width,vt.height,T.format,T.type);for(let Zt of T.layerUpdates){let He=vt.data.subarray(Zt*Ae/vt.data.BYTES_PER_ELEMENT,(Zt+1)*Ae/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,Zt,vt.width,vt.height,1,Yt,He)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,vt.width,vt.height,At.depth,Yt,vt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Mt,Ct,vt.width,vt.height,At.depth,0,vt.data,0,0);else Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?te&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,vt.width,vt.height,At.depth,Yt,K,vt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Mt,Ct,vt.width,vt.height,At.depth,0,Yt,K,vt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{kt&&qt&&e.texStorage2D(i.TEXTURE_2D,Tt,Ct,Xt[0].width,Xt[0].height);for(let Mt=0,jt=Xt.length;Mt<jt;Mt++)vt=Xt[Mt],T.format!==Ii?Yt!==null?kt?te&&e.compressedTexSubImage2D(i.TEXTURE_2D,Mt,0,0,vt.width,vt.height,Yt,vt.data):e.compressedTexImage2D(i.TEXTURE_2D,Mt,Ct,vt.width,vt.height,0,vt.data):Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?te&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,vt.width,vt.height,Yt,K,vt.data):e.texImage2D(i.TEXTURE_2D,Mt,Ct,vt.width,vt.height,0,Yt,K,vt.data)}else if(T.isDataArrayTexture)if(kt){if(qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,Ct,At.width,At.height,At.depth),te)if(T.layerUpdates.size>0){let Mt=Zd(At.width,At.height,T.format,T.type);for(let jt of T.layerUpdates){let Ae=At.data.subarray(jt*Mt/At.data.BYTES_PER_ELEMENT,(jt+1)*Mt/At.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,jt,At.width,At.height,1,Yt,K,Ae)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,Yt,K,At.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ct,At.width,At.height,At.depth,0,Yt,K,At.data);else if(T.isData3DTexture)kt?(qt&&e.texStorage3D(i.TEXTURE_3D,Tt,Ct,At.width,At.height,At.depth),te&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,Yt,K,At.data)):e.texImage3D(i.TEXTURE_3D,0,Ct,At.width,At.height,At.depth,0,Yt,K,At.data);else if(T.isFramebufferTexture){if(qt)if(kt)e.texStorage2D(i.TEXTURE_2D,Tt,Ct,At.width,At.height);else{let Mt=At.width,jt=At.height;for(let Ae=0;Ae<Tt;Ae++)e.texImage2D(i.TEXTURE_2D,Ae,Ct,Mt,jt,0,Yt,K,null),Mt>>=1,jt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let Mt=i.canvas;if(Mt.hasAttribute("layoutsubtree")||Mt.setAttribute("layoutsubtree","true"),At.parentNode!==Mt){Mt.appendChild(At),_.add(T),Mt.onpaint=jt=>{let Ae=jt.changedElements;for(let Zt of _)Ae.includes(Zt.image)&&(Zt.needsUpdate=!0)},Mt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,At);else{let Ae=i.RGBA,Zt=i.RGBA,He=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ae,Zt,He,At)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Xt.length>0){if(kt&&qt){let Mt=Pe(Xt[0]);e.texStorage2D(i.TEXTURE_2D,Tt,Ct,Mt.width,Mt.height)}for(let Mt=0,jt=Xt.length;Mt<jt;Mt++)vt=Xt[Mt],kt?te&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,Yt,K,vt):e.texImage2D(i.TEXTURE_2D,Mt,Ct,Yt,K,vt);T.generateMipmaps=!1}else if(kt){if(qt){let Mt=Pe(At);e.texStorage2D(i.TEXTURE_2D,Tt,Ct,Mt.width,Mt.height)}te&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Yt,K,At)}else e.texImage2D(i.TEXTURE_2D,0,Ct,Yt,K,At);D(T)&&T.mipmapsAutoUpdate===!0&&R(bt),zt.__version=Bt.version,T.onUpdate&&T.onUpdate(T)}B.__version=T.version}function fn(B,T,ot){if(T.image.length!==6)return;let bt=Le(B,T),Rt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+ot);let Bt=n.get(Rt);if(Rt.version!==Bt.__version||bt===!0){e.activeTexture(i.TEXTURE0+ot);let zt=$e.getPrimaries($e.workingColorSpace),yt=T.colorSpace===Xs?null:$e.getPrimaries(T.colorSpace),At=T.colorSpace===Xs||zt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let Yt=T.isCompressedTexture||T.image[0].isCompressedTexture,K=T.image[0]&&T.image[0].isDataTexture,Ct=[];for(let Zt=0;Zt<6;Zt++)!Yt&&!K?Ct[Zt]=E(T.image[Zt],!0,s.maxCubemapSize):Ct[Zt]=K?T.image[Zt].image:T.image[Zt],Ct[Zt]=ve(T,Ct[Zt]);let vt=Ct[0],Xt=r.convert(T.format,T.colorSpace),kt=r.convert(T.type),qt=k(T.internalFormat,Xt,kt,T.normalized,T.colorSpace),te=T.isVideoTexture!==!0,Tt=Bt.__version===void 0||bt===!0,Mt=Rt.dataReady,jt=C(T,vt);pe(i.TEXTURE_CUBE_MAP,T);let Ae;if(T.isDepthTexture){if(qt=M(T.format===Ws,T.type),Tt)if(te)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,qt,vt.width,vt.height);else for(let Zt=0;Zt<6;Zt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,qt,vt.width,vt.height,0,Xt,kt,null)}else if(Yt){te&&Tt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,jt,qt,vt.width,vt.height);for(let Zt=0;Zt<6;Zt++){Ae=Ct[Zt].mipmaps;for(let He=0;He<Ae.length;He++){let ln=Ae[He];T.format!==Ii?Xt!==null?te?Mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,He,0,0,ln.width,ln.height,Xt,ln.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,He,qt,ln.width,ln.height,0,ln.data):Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,He,0,0,ln.width,ln.height,Xt,kt,ln.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,He,qt,ln.width,ln.height,0,Xt,kt,ln.data)}}}else{if(Ae=T.mipmaps,te&&Tt){Ae.length>0&&jt++;let Zt=Pe(Ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,jt,qt,Zt.width,Zt.height)}for(let Zt=0;Zt<6;Zt++)if(K){te?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,0,0,Ct[Zt].width,Ct[Zt].height,Xt,kt,Ct[Zt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,qt,Ct[Zt].width,Ct[Zt].height,0,Xt,kt,Ct[Zt].data);for(let He=0;He<Ae.length;He++){let ci=Ae[He].image[Zt].image;te?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,He+1,0,0,ci.width,ci.height,Xt,kt,ci.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,He+1,qt,ci.width,ci.height,0,Xt,kt,ci.data)}}else{te?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,0,0,Xt,kt,Ct[Zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,qt,Xt,kt,Ct[Zt]);for(let He=0;He<Ae.length;He++){let ln=Ae[He];te?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,He+1,0,0,Xt,kt,ln.image[Zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,He+1,qt,Xt,kt,ln.image[Zt])}}}D(T)&&T.mipmapsAutoUpdate===!0&&R(i.TEXTURE_CUBE_MAP),Bt.__version=Rt.version,T.onUpdate&&T.onUpdate(T)}B.__version=T.version}function rn(B,T,ot,bt,Rt,Bt){let zt=r.convert(ot.format,ot.colorSpace),yt=r.convert(ot.type),At=k(ot.internalFormat,zt,yt,ot.normalized,ot.colorSpace),Yt=n.get(T),K=n.get(ot);if(K.__renderTarget=T,!Yt.__hasExternalTextures){let Ct=Math.max(1,T.width>>Bt),vt=Math.max(1,T.height>>Bt);Rt===i.TEXTURE_3D||Rt===i.TEXTURE_2D_ARRAY?e.texImage3D(Rt,Bt,At,Ct,vt,T.depth,0,zt,yt,null):e.texImage2D(Rt,Bt,At,Ct,vt,0,zt,yt,null)}e.bindFramebuffer(i.FRAMEBUFFER,B),at(T)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,Rt,K.__webglTexture,0,tn(T)):(Rt===i.TEXTURE_2D||Rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,bt,Rt,K.__webglTexture,Bt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(B,T,ot){if(i.bindRenderbuffer(i.RENDERBUFFER,B),T.depthBuffer){let bt=T.depthTexture,Rt=bt&&bt.isDepthTexture?bt.type:null,Bt=M(T.stencilBuffer,Rt),zt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;at(T)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tn(T),Bt,T.width,T.height):ot?i.renderbufferStorageMultisample(i.RENDERBUFFER,tn(T),Bt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Bt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,zt,i.RENDERBUFFER,B)}else{let bt=T.textures;for(let Rt=0;Rt<bt.length;Rt++){let Bt=bt[Rt],zt=r.convert(Bt.format,Bt.colorSpace),yt=r.convert(Bt.type),At=k(Bt.internalFormat,zt,yt,Bt.normalized,Bt.colorSpace);at(T)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tn(T),At,T.width,T.height):ot?i.renderbufferStorageMultisample(i.RENDERBUFFER,tn(T),At,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,At,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function an(B,T,ot){let bt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,B),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Rt=n.get(T.depthTexture);Rt.__renderTarget=T;let Bt=bt?T.depthTexture.image[0]:T.depthTexture.image;(!Rt.__webglTexture||Bt.width!==T.width||Bt.height!==T.height)&&(Bt.width=T.width,Bt.height=T.height,T.depthTexture.needsUpdate=!0),bt?$t(T.depthTexture,0):Kt(T.depthTexture,0);let zt=Rt.__webglTexture,yt=tn(T),At=bt?i.TEXTURE_CUBE_MAP_POSITIVE_X+ot:i.TEXTURE_2D,Yt=T.depthTexture.format===Ws?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Us)at(T)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Yt,At,zt,0,yt):i.framebufferTexture2D(i.FRAMEBUFFER,Yt,At,zt,0);else if(T.depthTexture.format===Ws)at(T)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Yt,At,zt,0,yt):i.framebufferTexture2D(i.FRAMEBUFFER,Yt,At,zt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Pn(B){let T=n.get(B),ot=B.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==B.depthTexture){let bt=B.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),bt){let Rt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,bt.removeEventListener("dispose",Rt)};bt.addEventListener("dispose",Rt),T.__depthDisposeCallback=Rt}T.__boundDepthTexture=bt}if(B.depthTexture&&!T.__autoAllocateDepthBuffer)if(ot)for(let bt=0;bt<6;bt++)an(T.__webglFramebuffer[bt],B,bt);else B.texture.mipmaps.length>0?an(T.__webglFramebuffer[0],B,0):an(T.__webglFramebuffer,B,0);else if(ot){T.__webglDepthbuffer=[];for(let bt=0;bt<6;bt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[bt]),T.__webglDepthbuffer[bt]===void 0)T.__webglDepthbuffer[bt]=i.createRenderbuffer(),Vt(T.__webglDepthbuffer[bt],B,!1);else{let Rt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=T.__webglDepthbuffer[bt];i.bindRenderbuffer(i.RENDERBUFFER,Bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,Bt)}}else if(B.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Vt(T.__webglDepthbuffer,B,!1);else{let Rt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,Bt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xn(B,T,ot){let bt=n.get(B);T!==void 0&&rn(bt.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ot!==void 0&&Pn(B)}function Qn(B){let T=B.texture,ot=n.get(B),bt=n.get(T);B.addEventListener("dispose",$),Z(B);let Rt=B.textures,Bt=B.isWebGLCubeRenderTarget===!0,zt=Rt.length>1;if(zt||(bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture()),bt.__version=T.version,o.memory.textures++),Bt){ot.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(T.mipmaps.length>0){ot.__webglFramebuffer[yt]=[];for(let At=0;At<T.mipmaps.length;At++)ot.__webglFramebuffer[yt][At]=i.createFramebuffer()}else ot.__webglFramebuffer[yt]=i.createFramebuffer()}else{if(T.mipmaps.length>0){ot.__webglFramebuffer=[];for(let yt=0;yt<T.mipmaps.length;yt++)ot.__webglFramebuffer[yt]=i.createFramebuffer()}else ot.__webglFramebuffer=i.createFramebuffer();if(zt)for(let yt=0,At=Rt.length;yt<At;yt++){let Yt=n.get(Rt[yt]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=i.createTexture(),o.memory.textures++)}if(B.samples>0&&at(B)===!1){ot.__webglMultisampledFramebuffer=i.createFramebuffer(),ot.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let yt=0;yt<Rt.length;yt++){let At=Rt[yt];ot.__webglColorRenderbuffer[yt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ot.__webglColorRenderbuffer[yt]);let Yt=r.convert(At.format,At.colorSpace),K=r.convert(At.type),Ct=k(At.internalFormat,Yt,K,At.normalized,At.colorSpace,B.isXRRenderTarget===!0),vt=tn(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,Ct,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,ot.__webglColorRenderbuffer[yt])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(ot.__webglDepthRenderbuffer=i.createRenderbuffer(),Vt(ot.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Bt){e.bindTexture(i.TEXTURE_CUBE_MAP,bt.__webglTexture),pe(i.TEXTURE_CUBE_MAP,T);for(let yt=0;yt<6;yt++)if(T.mipmaps.length>0)for(let At=0;At<T.mipmaps.length;At++)rn(ot.__webglFramebuffer[yt][At],B,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,At);else rn(ot.__webglFramebuffer[yt],B,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);D(T)?R(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(zt){for(let yt=0,At=Rt.length;yt<At;yt++){let Yt=Rt[yt],K=n.get(Yt),Ct=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Ct=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ct,K.__webglTexture),pe(Ct,Yt),rn(ot.__webglFramebuffer,B,Yt,i.COLOR_ATTACHMENT0+yt,Ct,0),D(Yt)&&R(Ct)}e.unbindTexture()}else{let yt=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(yt=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,bt.__webglTexture),pe(yt,T),T.mipmaps.length>0)for(let At=0;At<T.mipmaps.length;At++)rn(ot.__webglFramebuffer[At],B,T,i.COLOR_ATTACHMENT0,yt,At);else rn(ot.__webglFramebuffer,B,T,i.COLOR_ATTACHMENT0,yt,0);D(T)?R(yt):T.mipmaps.length>0&&i.texParameteri(yt,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}B.depthBuffer&&Pn(B)}function Q(B){let T=B.textures;for(let ot=0,bt=T.length;ot<bt;ot++){let Rt=T[ot];if(D(Rt)&&Rt.mipmapsAutoUpdate===!0){let Bt=G(B),zt=n.get(Rt).__webglTexture;e.bindTexture(Bt,zt),R(Bt),e.unbindTexture()}}}let Un=[];function un(B){if(B.samples>0){if(at(B)===!1){let T=B.textures,ot=B.width,bt=B.height,Rt=i.COLOR_BUFFER_BIT,Bt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=n.get(B),yt=T.length>1;if(yt)for(let Yt=0;Yt<T.length;Yt++)e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Yt=0;Yt<T.length;Yt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(Rt|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(Rt|=i.STENCIL_BUFFER_BIT)),yt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,zt.__webglColorRenderbuffer[Yt]);let K=n.get(T[Yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,K,0)}i.blitFramebuffer(0,0,ot,bt,0,0,ot,bt,Rt,i.NEAREST),u===!0&&(Un.length=0,Un.push(i.COLOR_ATTACHMENT0+Yt),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&Un.push(Bt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Un))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),yt)for(let Yt=0;Yt<T.length;Yt++){e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.RENDERBUFFER,zt.__webglColorRenderbuffer[Yt]);let K=n.get(T[Yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.TEXTURE_2D,K,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&u){let T=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function tn(B){return Math.min(s.maxSamples,B.samples)}function at(B){let T=n.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function le(B){let T=o.render.frame;d.get(B)!==T&&(d.set(B,T),B.update())}function ve(B,T){let ot=B.colorSpace,bt=B.format,Rt=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||ot!==Ho&&ot!==Xs&&($e.getTransfer(ot)===hn?(bt!==Ii||Rt!==vi)&&Re("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ie("WebGLTextures: Unsupported texture color space:",ot)),T}function Pe(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(h.width=B.naturalWidth||B.width,h.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(h.width=B.displayWidth,h.height=B.displayHeight):(h.width=B.width,h.height=B.height),h}this.allocateTextureUnit=Se,this.resetTextureUnits=St,this.getTextureUnits=wt,this.setTextureUnits=re,this.setTexture2D=Kt,this.setTexture2DArray=ne,this.setTexture3D=ce,this.setTextureCube=$t,this.rebindTextures=Xn,this.setupRenderTarget=Qn,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=un,this.setupDepthRenderbuffer=Pn,this.setupFrameBufferTexture=rn,this.useMultisampledRTT=at,this.dispose=ut}function LM(i,t){function e(n,s=Xs){let r,o=$e.getTransfer(s);if(n===vi)return i.UNSIGNED_BYTE;if(n===ah)return i.UNSIGNED_SHORT_4_4_4_4;if(n===oh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ld)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Pd)return i.BYTE;if(n===Id)return i.SHORT;if(n===Za)return i.UNSIGNED_SHORT;if(n===rh)return i.INT;if(n===ts)return i.UNSIGNED_INT;if(n===pi)return i.FLOAT;if(n===Mi)return i.HALF_FLOAT;if(n===Dd)return i.ALPHA;if(n===Fd)return i.RGB;if(n===Ii)return i.RGBA;if(n===Us)return i.DEPTH_COMPONENT;if(n===Ws)return i.DEPTH_STENCIL;if(n===lh)return i.RED;if(n===ch)return i.RED_INTEGER;if(n===Sr)return i.RG;if(n===hh)return i.RG_INTEGER;if(n===uh)return i.RGBA_INTEGER;if(n===cl||n===hl||n===ul||n===dl)if(o===hn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===cl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===hl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ul)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===dl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===cl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===hl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ul)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===dl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dh||n===fh||n===ph||n===mh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===dh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ph)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gh||n===xh||n===_h||n===yh||n===vh||n===fl||n===Mh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===gh||n===xh)return o===hn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_h)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===yh)return r.COMPRESSED_R11_EAC;if(n===vh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===fl)return r.COMPRESSED_RG11_EAC;if(n===Mh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===bh||n===Sh||n===Eh||n===wh||n===Th||n===Ah||n===Rh||n===Ch||n===Ph||n===Ih||n===Lh||n===Nh||n===Dh||n===Fh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bh)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sh)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Eh)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wh)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Th)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ah)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rh)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ch)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ph)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ih)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Lh)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nh)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dh)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fh)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Uh||n===Oh||n===Bh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Uh)return o===hn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kh||n===Hh||n===pl||n===zh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===kh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$r?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var NM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,DM=`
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

}`,sf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Jo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ui({vertexShader:NM,fragmentShader:DM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new Gs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rf=class extends $i{constructor(t,e){super();let n=this,s=null,r=1,o=null,l="local-floor",u=1,h=null,d=null,_=null,m=null,g=null,x=null,I=typeof XRWebGLBinding<"u",p=new sf,y={},E=e.getContextAttributes(),D=null,R=null,G=[],k=[],M=new ue,C=null,Z=null,q=new di;q.viewport=new Mn;let tt=new di;tt.viewport=new Mn;let $=[q,tt],it=new jc,Y=null,ut=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(_t){let Kt=G[_t];return Kt===void 0&&(Kt=new Oa,G[_t]=Kt),Kt.getTargetRaySpace()},this.getControllerGrip=function(_t){let Kt=G[_t];return Kt===void 0&&(Kt=new Oa,G[_t]=Kt),Kt.getGripSpace()},this.getHand=function(_t){let Kt=G[_t];return Kt===void 0&&(Kt=new Oa,G[_t]=Kt),Kt.getHandSpace()};function pt(_t){let Kt=k.indexOf(_t.inputSource);if(Kt===-1)return;let ne=G[Kt];ne!==void 0&&(ne.update(_t.inputSource,_t.frame,h||o),ne.dispatchEvent({type:_t.type,data:_t.inputSource}))}function ct(){s.removeEventListener("select",pt),s.removeEventListener("selectstart",pt),s.removeEventListener("selectend",pt),s.removeEventListener("squeeze",pt),s.removeEventListener("squeezestart",pt),s.removeEventListener("squeezeend",pt),s.removeEventListener("end",ct),s.removeEventListener("inputsourceschange",Ft);for(let _t=0;_t<G.length;_t++){let Kt=k[_t];Kt!==null&&(k[_t]=null,G[_t].disconnect(Kt))}Y=null,ut=null,p.reset();for(let _t in y)delete y[_t];if(t.setRenderTarget(D),g=null,m=null,_=null,s=null,R=null,Se.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(M.width,M.height,!1),Z!==null){let _t=Z.camera;_t.fov=Z.fov,_t.zoom=Z.zoom,_t.updateProjectionMatrix(),Z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(_t){r=_t,n.isPresenting===!0&&Re("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(_t){l=_t,n.isPresenting===!0&&Re("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(_t){h=_t},this.getBaseLayer=function(){return m!==null?m:g},this.getBinding=function(){return _===null&&I&&(_=new XRWebGLBinding(s,e)),_},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(_t){if(s=_t,s!==null){if(D=t.getRenderTarget(),s.addEventListener("select",pt),s.addEventListener("selectstart",pt),s.addEventListener("selectend",pt),s.addEventListener("squeeze",pt),s.addEventListener("squeezestart",pt),s.addEventListener("squeezeend",pt),s.addEventListener("end",ct),s.addEventListener("inputsourceschange",Ft),E.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(M),I&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,ce=null,$t=null;E.depth&&($t=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ne=E.stencil?Ws:Us,ce=E.stencil?$r:ts);let Ht={colorFormat:e.RGBA8,depthFormat:$t,scaleFactor:r};_=this.getBinding(),m=_.createProjectionLayer(Ht),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),R=new ai(m.textureWidth,m.textureHeight,{format:Ii,type:vi,depthTexture:new zs(m.textureWidth,m.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let ne={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,ne),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),R=new ai(g.framebufferWidth,g.framebufferHeight,{format:Ii,type:vi,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(u),h=null,o=await s.requestReferenceSpace(l),Se.setContext(s),Se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Ft(_t){for(let Kt=0;Kt<_t.removed.length;Kt++){let ne=_t.removed[Kt],ce=k.indexOf(ne);ce>=0&&(k[ce]=null,G[ce].disconnect(ne))}for(let Kt=0;Kt<_t.added.length;Kt++){let ne=_t.added[Kt],ce=k.indexOf(ne);if(ce===-1){for(let Ht=0;Ht<G.length;Ht++)if(Ht>=k.length){k.push(ne),ce=Ht;break}else if(k[Ht]===null){k[Ht]=ne,ce=Ht;break}if(ce===-1)break}let $t=G[ce];$t&&$t.connect(ne)}}function mt(_t,Kt){Kt===null?_t.matrixWorld.copy(_t.matrix):_t.matrixWorld.multiplyMatrices(Kt.matrixWorld,_t.matrix),_t.matrixWorldInverse.copy(_t.matrixWorld).invert()}this.updateCamera=function(_t){if(s===null)return;let Kt=_t.near,ne=_t.far;p.texture!==null&&(p.depthNear>0&&(Kt=p.depthNear),p.depthFar>0&&(ne=p.depthFar)),it.near=tt.near=q.near=Kt,it.far=tt.far=q.far=ne,(Y!==it.near||ut!==it.far)&&(s.updateRenderState({depthNear:it.near,depthFar:it.far}),Y=it.near,ut=it.far),it.layers.mask=_t.layers.mask|6,q.layers.mask=it.layers.mask&-5,tt.layers.mask=it.layers.mask&-3;let ce=_t.parent,$t=it.cameras;mt(it,ce);for(let Ht=0;Ht<$t.length;Ht++)mt($t[Ht],ce);it.projectionMatrix.copy(q.projectionMatrix),it.projectionMatrixInverse.copy(q.projectionMatrixInverse),Z===null&&_t.isPerspectiveCamera&&(Z={camera:_t,fov:_t.fov,zoom:_t.zoom}),St(_t,it,ce)};function St(_t,Kt,ne){ne===null?_t.matrix.copy(Kt.matrixWorld):(_t.matrix.copy(ne.matrixWorld),_t.matrix.invert(),_t.matrix.multiply(Kt.matrixWorld)),_t.matrix.decompose(_t.position,_t.quaternion,_t.scale),_t.updateMatrixWorld(!0),_t.projectionMatrix.copy(Kt.projectionMatrix),_t.projectionMatrixInverse.copy(Kt.projectionMatrixInverse),_t.isPerspectiveCamera&&(_t.fov=Da*2*Math.atan(1/_t.projectionMatrix.elements[5]),_t.zoom=1)}this.getCamera=function(){return it},this.getFoveation=function(){if(!(m===null&&g===null))return u},this.setFoveation=function(_t){u=_t,m!==null&&(m.fixedFoveation=_t),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=_t)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(it)},this.getCameraTexture=function(_t){return y[_t]};let wt=null;function re(_t,Kt){if(d=Kt.getViewerPose(h||o),x=Kt,d!==null){let ne=d.views;g!==null&&(t.setRenderTargetFramebuffer(R,g.framebuffer),t.setRenderTarget(R));let ce=!1;ne.length!==it.cameras.length&&(it.cameras.length=0,ce=!0);for(let Nt=0;Nt<ne.length;Nt++){let pe=ne[Nt],Le=null;if(g!==null)Le=g.getViewport(pe);else{let ke=_.getViewSubImage(m,pe);Le=ke.viewport,Nt===0&&(t.setRenderTargetTextures(R,ke.colorTexture,ke.depthStencilTexture),t.setRenderTarget(R))}let me=$[Nt];me===void 0&&(me=new di,me.layers.enable(Nt),me.viewport=new Mn,$[Nt]=me),me.matrix.fromArray(pe.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(pe.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(Le.x,Le.y,Le.width,Le.height),Nt===0&&(it.matrix.copy(me.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale)),ce===!0&&it.cameras.push(me)}let $t=s.enabledFeatures;if($t&&$t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&I){_=n.getBinding();let Nt=_.getDepthInformation(ne[0]);Nt&&Nt.isValid&&Nt.texture&&p.init(Nt,s.renderState)}if($t&&$t.includes("camera-access")&&I){t.state.unbindTexture(),_=n.getBinding();for(let Nt=0;Nt<ne.length;Nt++){let pe=ne[Nt].camera;if(pe){let Le=y[pe];Le||(Le=new Jo,y[pe]=Le);let me=_.getCameraImage(pe);Le.sourceTexture=me}}}}for(let ne=0;ne<G.length;ne++){let ce=k[ne],$t=G[ne];ce!==null&&$t!==void 0&&$t.update(ce,Kt,h||o)}wt&&wt(_t,Kt),Kt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Kt}),x=null}let Se=new v0;Se.setAnimationLoop(re),this.setAnimationLoop=function(_t){wt=_t},this.dispose=function(){}}},FM=new nn,P0=new Ue;P0.set(-1,0,0,0,1,0,0,0,1);function UM(i,t){function e(p,y){p.matrixAutoUpdate===!0&&p.updateMatrix(),y.value.copy(p.matrix)}function n(p,y){y.color.getRGB(p.fogColor.value,Xd(i)),y.isFog?(p.fogNear.value=y.near,p.fogFar.value=y.far):y.isFogExp2&&(p.fogDensity.value=y.density)}function s(p,y,E,D,R){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?r(p,y):y.isMeshLambertMaterial?(r(p,y),y.envMap&&(p.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(r(p,y),_(p,y)):y.isMeshPhongMaterial?(r(p,y),d(p,y),y.envMap&&(p.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(r(p,y),m(p,y),y.isMeshPhysicalMaterial&&g(p,y,R)):y.isMeshMatcapMaterial?(r(p,y),x(p,y)):y.isMeshDepthMaterial?r(p,y):y.isMeshDistanceMaterial?(r(p,y),I(p,y)):y.isMeshNormalMaterial?r(p,y):y.isLineBasicMaterial?(o(p,y),y.isLineDashedMaterial&&l(p,y)):y.isPointsMaterial?u(p,y,E,D):y.isSpriteMaterial?h(p,y):y.isShadowMaterial?(p.color.value.copy(y.color),p.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function r(p,y){p.opacity.value=y.opacity,y.color&&p.diffuse.value.copy(y.color),y.emissive&&p.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(p.map.value=y.map,e(y.map,p.mapTransform)),y.alphaMap&&(p.alphaMap.value=y.alphaMap,e(y.alphaMap,p.alphaMapTransform)),y.bumpMap&&(p.bumpMap.value=y.bumpMap,e(y.bumpMap,p.bumpMapTransform),p.bumpScale.value=y.bumpScale,y.side===jn&&(p.bumpScale.value*=-1)),y.normalMap&&(p.normalMap.value=y.normalMap,e(y.normalMap,p.normalMapTransform),p.normalScale.value.copy(y.normalScale),y.side===jn&&p.normalScale.value.negate()),y.displacementMap&&(p.displacementMap.value=y.displacementMap,e(y.displacementMap,p.displacementMapTransform),p.displacementScale.value=y.displacementScale,p.displacementBias.value=y.displacementBias),y.emissiveMap&&(p.emissiveMap.value=y.emissiveMap,e(y.emissiveMap,p.emissiveMapTransform)),y.specularMap&&(p.specularMap.value=y.specularMap,e(y.specularMap,p.specularMapTransform)),y.alphaTest>0&&(p.alphaTest.value=y.alphaTest);let E=t.get(y),D=E.envMap,R=E.envMapRotation;D&&(p.envMap.value=D,p.envMapRotation.value.setFromMatrix4(FM.makeRotationFromEuler(R)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(P0),p.reflectivity.value=y.reflectivity,p.ior.value=y.ior,p.refractionRatio.value=y.refractionRatio),y.lightMap&&(p.lightMap.value=y.lightMap,p.lightMapIntensity.value=y.lightMapIntensity,e(y.lightMap,p.lightMapTransform)),y.aoMap&&(p.aoMap.value=y.aoMap,p.aoMapIntensity.value=y.aoMapIntensity,e(y.aoMap,p.aoMapTransform))}function o(p,y){p.diffuse.value.copy(y.color),p.opacity.value=y.opacity,y.map&&(p.map.value=y.map,e(y.map,p.mapTransform))}function l(p,y){p.dashSize.value=y.dashSize,p.totalSize.value=y.dashSize+y.gapSize,p.scale.value=y.scale}function u(p,y,E,D){p.diffuse.value.copy(y.color),p.opacity.value=y.opacity,p.size.value=y.size*E,p.scale.value=D*.5,y.map&&(p.map.value=y.map,e(y.map,p.uvTransform)),y.alphaMap&&(p.alphaMap.value=y.alphaMap,e(y.alphaMap,p.alphaMapTransform)),y.alphaTest>0&&(p.alphaTest.value=y.alphaTest)}function h(p,y){p.diffuse.value.copy(y.color),p.opacity.value=y.opacity,p.rotation.value=y.rotation,y.map&&(p.map.value=y.map,e(y.map,p.mapTransform)),y.alphaMap&&(p.alphaMap.value=y.alphaMap,e(y.alphaMap,p.alphaMapTransform)),y.alphaTest>0&&(p.alphaTest.value=y.alphaTest)}function d(p,y){p.specular.value.copy(y.specular),p.shininess.value=Math.max(y.shininess,1e-4)}function _(p,y){y.gradientMap&&(p.gradientMap.value=y.gradientMap)}function m(p,y){p.metalness.value=y.metalness,y.metalnessMap&&(p.metalnessMap.value=y.metalnessMap,e(y.metalnessMap,p.metalnessMapTransform)),p.roughness.value=y.roughness,y.roughnessMap&&(p.roughnessMap.value=y.roughnessMap,e(y.roughnessMap,p.roughnessMapTransform)),y.envMap&&(p.envMapIntensity.value=y.envMapIntensity)}function g(p,y,E){p.ior.value=y.ior,y.diffuseRoughness>0&&(p.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=y.diffuseRoughnessMap,e(y.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),y.sheen>0&&(p.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),p.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(p.sheenColorMap.value=y.sheenColorMap,e(y.sheenColorMap,p.sheenColorMapTransform)),y.sheenRoughnessMap&&(p.sheenRoughnessMap.value=y.sheenRoughnessMap,e(y.sheenRoughnessMap,p.sheenRoughnessMapTransform))),y.clearcoat>0&&(p.clearcoat.value=y.clearcoat,p.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(p.clearcoatMap.value=y.clearcoatMap,e(y.clearcoatMap,p.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,e(y.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(p.clearcoatNormalMap.value=y.clearcoatNormalMap,e(y.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===jn&&p.clearcoatNormalScale.value.negate())),y.dispersion>0&&(p.dispersion.value=y.dispersion),y.retroreflectivity>0&&(p.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(p.iridescence.value=y.iridescence,p.iridescenceIOR.value=y.iridescenceIOR,p.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(p.iridescenceMap.value=y.iridescenceMap,e(y.iridescenceMap,p.iridescenceMapTransform)),y.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=y.iridescenceThicknessMap,e(y.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),y.transmission>0&&(p.transmission.value=y.transmission,p.transmissionSamplerMap.value=E.texture,p.transmissionSamplerSize.value.set(E.width,E.height),y.transmissionMap&&(p.transmissionMap.value=y.transmissionMap,e(y.transmissionMap,p.transmissionMapTransform)),p.thickness.value=y.thickness,y.thicknessMap&&(p.thicknessMap.value=y.thicknessMap,e(y.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=y.attenuationDistance,p.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(p.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(p.anisotropyMap.value=y.anisotropyMap,e(y.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=y.specularIntensity,p.specularColor.value.copy(y.specularColor),y.specularColorMap&&(p.specularColorMap.value=y.specularColorMap,e(y.specularColorMap,p.specularColorMapTransform)),y.specularIntensityMap&&(p.specularIntensityMap.value=y.specularIntensityMap,e(y.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,y){y.matcap&&(p.matcap.value=y.matcap)}function I(p,y){let E=t.get(y).light;p.referencePosition.value.setFromMatrixPosition(E.matrixWorld),p.nearDistance.value=E.shadow.camera.near,p.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function OM(i,t,e,n){let s={},r={};function o(E,D){let R=D.program;n.uniformBlockBinding(E,R,s[E.id])}function l(E,D){let R=s[E.id];R===void 0&&(x(E),R=u(E),s[E.id]=R,E.addEventListener("dispose",p));let G=D.program;n.updateUBOMapping(E,G);let k=t.render.frame;r[E.id]!==k&&(h(E),r[E.id]=k)}function u(E){let D=i.createBuffer(),R=E.__size,G=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,D),i.bufferData(i.UNIFORM_BUFFER,R,G),i.bindBuffer(i.UNIFORM_BUFFER,null),D}function h(E){let D=s[E.id],R=E.uniforms,G=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,D);for(let k=0,M=R.length;k<M;k++){let C=R[k];if(Array.isArray(C))for(let Z=0,q=C.length;Z<q;Z++)d(C[Z],k,Z,G);else d(C,k,0,G)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(E,D,R,G){if(m(E,D,R,G)===!0){let k=E.__offset,M=E.value;if(Array.isArray(M)){let C=0;for(let Z=0;Z<M.length;Z++){let q=M[Z],tt=I(q,!0);_(q,E.__data,C),C+=tt.storage/Float32Array.BYTES_PER_ELEMENT}}else _(M,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,k,E.__data)}}function _(E,D,R){typeof E=="number"||typeof E=="boolean"?D[R]=E:E.isMatrix3?(D[R]=E.elements[0],D[R+1]=E.elements[1],D[R+2]=E.elements[2],D[R+3]=0,D[R+4]=E.elements[3],D[R+5]=E.elements[4],D[R+6]=E.elements[5],D[R+7]=0,D[R+8]=E.elements[6],D[R+9]=E.elements[7],D[R+10]=E.elements[8],D[R+11]=0):ArrayBuffer.isView(E)?D.set(E.subarray(0,D.length-R),R):E.toArray(D,R)}function m(E,D,R,G){let k=E.value,M=D+"_"+R;if(Array.isArray(k)){G[M]===void 0&&(G[M]=[]);let C=G[M],Z=!1;for(let q=0;q<k.length;q++)g(k[q],C,q)===!0&&(Z=!0);return Z}return g(k,G,M)}function g(E,D,R){if(D[R]===void 0)return typeof E=="number"||typeof E=="boolean"?D[R]=E:ArrayBuffer.isView(E)?D[R]=E.slice():D[R]=E.clone(),!0;{let G=D[R];if(typeof E=="number"||typeof E=="boolean"){if(G!==E)return D[R]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(G.equals(E)===!1)return G.copy(E),!0}}return!1}function x(E){let D=E.uniforms,R=0,G=16;for(let M=0,C=D.length;M<C;M++){let Z=Array.isArray(D[M])?D[M]:[D[M]];for(let q=0,tt=Z.length;q<tt;q++){let $=Z[q],it=Array.isArray($.value)?$.value:[$.value],Y=Array.isArray(D[M])||Array.isArray($.value),ut=R;for(let ct=0,Ft=it.length;ct<Ft;ct++){let mt=it[ct],St=I(mt,Y),wt=R%G,re=wt%St.boundary,Se=wt+re;R+=re,Se!==0&&G-Se<St.storage&&(R+=G-Se),ct===0&&(ut=R),R+=St.storage}let pt=$.type==="int"?Int32Array:$.type==="uint"?Uint32Array:Float32Array;$.__data=new pt((R-ut)/Float32Array.BYTES_PER_ELEMENT),$.__offset=ut}}let k=R%G;return k>0&&(R+=G-k),E.__size=R,E.__cache={},this}function I(E,D){let R={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(R.boundary=4,R.storage=4):E.isVector2?(R.boundary=8,R.storage=8):E.isVector3||E.isColor?(R.boundary=16,R.storage=12):E.isVector4?(R.boundary=16,R.storage=16):E.isMatrix3?(R.boundary=16,R.storage=48):E.isMatrix4?(R.boundary=16,R.storage=64):E.isTexture?Re("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(R.boundary=16,R.storage=E.byteLength):Re("WebGLRenderer: Unsupported uniform value type.",E),D===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function p(E){let D=E.target;D.removeEventListener("dispose",p),i.deleteBuffer(s[D.id]),delete s[D.id],delete r[D.id]}function y(){for(let E in s)i.deleteBuffer(s[E]);s={},r={}}return{bind:o,update:l,dispose:y}}var BM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ms=null;function kM(){return ms===null&&(ms=new Vr(BM,16,16,Sr,Mi),ms.name="DFG_LUT",ms.minFilter=Jn,ms.magFilter=Jn,ms.wrapS=hs,ms.wrapT=hs,ms.generateMipmaps=!1,ms.needsUpdate=!0),ms}var qh=class{constructor(t={}){let{canvas:e=Vm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:m=!1,outputBufferType:g=vi}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let I=g,p=new Set([uh,hh,ch]),y=new Set([vi,ts,Za,$r,ah,oh]),E=new Uint32Array(4),D=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[]},G=null,k=null,M=[],C=[],Z=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ps,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let q=this,tt=!1,$=null,it=null,Y=null,ut=null;this._outputColorSpace=en;let pt=0,ct=0,Ft=null,mt=-1,St=null,wt=new Mn,re=new Mn,Se=null,_t=new Ce(0),Kt=0,ne=e.width,ce=e.height,$t=1,Ht=null,Qt=null,Nt=new Mn(0,0,ne,ce),pe=new Mn(0,0,ne,ce),Le=!1,me=new gr,ke=new Rc,ze=!1,fn=!1,rn=new nn,Vt=new X,an=new Mn,Pn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xn=!1;function Qn(){return Ft===null?$t:1}let Q=n;function Un(A,j){return e.getContext(A,j)}let un,tn,at,le,ve,Pe,B,T,ot,bt,Rt,Bt,zt,yt,At,Yt,K,Ct,vt,Xt,kt,qt,te;try{let A={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:u,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:_};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Qc}`),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",Ae,!1),e.addEventListener("webglcontextcreationerror",Zt,!1),Q===null){let j="webgl2";if(Q=Un(j,A),Q===null)throw Un(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Tt()}catch(A){throw e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Ae,!1),e.removeEventListener("webglcontextcreationerror",Zt,!1),Ie("WebGLRenderer: "+A.message),A}function Tt(){un=new Jv(Q),un.init(),kt=new LM(Q,un),tn=new kv(Q,un,t,kt),at=new PM(Q,un),tn.reversedDepthBuffer&&m&&at.buffers.depth.setReversed(!0),it=Q.createFramebuffer(),Y=Q.createFramebuffer(),ut=Q.createFramebuffer(),le=new Qv(Q),ve=new gM,Pe=new IM(Q,un,at,ve,tn,kt,le),B=new Kv(q),T=new e_(Q),qt=new Ov(Q,T),ot=new $v(Q,T,le,qt),bt=new e1(Q,ot,T,qt,le),Ct=new t1(Q,tn,Pe),At=new Hv(ve),Rt=new mM(q,B,un,tn,qt,At),Bt=new UM(q,ve),zt=new _M,yt=new EM(un),K=new Uv(q,B,at,bt,x,u),Yt=new CM(q,bt,tn),te=new OM(Q,le,tn,at),vt=new Bv(Q,un,le),Xt=new jv(Q,un,le),le.programs=Rt.programs,q.capabilities=tn,q.extensions=un,q.properties=ve,q.renderLists=zt,q.shadowMap=Yt,q.state=at,q.info=le}I!==vi&&(Z=new i1(I,e.width,e.height,l,s,r));let Mt=new rf(q,Q);this.xr=Mt,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){let A=un.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=un.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return $t},this.setPixelRatio=function(A){A!==void 0&&($t=A,this.setSize(ne,ce,!1))},this.getSize=function(A){return A.set(ne,ce)},this.setSize=function(A,j,ft=!0){if(Mt.isPresenting){Re("WebGLRenderer: Can't change size while VR device is presenting.");return}ne=A,ce=j,e.width=Math.floor(A*$t),e.height=Math.floor(j*$t),ft===!0&&(e.style.width=A+"px",e.style.height=j+"px"),Z!==null&&Z.setSize(e.width,e.height),this.setViewport(0,0,A,j)},this.getDrawingBufferSize=function(A){return A.set(ne*$t,ce*$t).floor()},this.setDrawingBufferSize=function(A,j,ft){ne=A,ce=j,$t=ft,e.width=Math.floor(A*ft),e.height=Math.floor(j*ft),this.setViewport(0,0,A,j)},this.setEffects=function(A){if(I===vi){Ie("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let j=0;j<A.length;j++)if(A[j].isOutputPass===!0){Re("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Z.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(wt)},this.getViewport=function(A){return A.copy(Nt)},this.setViewport=function(A,j,ft,lt){A.isVector4?Nt.set(A.x,A.y,A.z,A.w):Nt.set(A,j,ft,lt),at.viewport(wt.copy(Nt).multiplyScalar(Qn()).round())},this.getScissor=function(A){return A.copy(pe)},this.setScissor=function(A,j,ft,lt){A.isVector4?pe.set(A.x,A.y,A.z,A.w):pe.set(A,j,ft,lt),at.scissor(re.copy(pe).multiplyScalar(Qn()).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(A){at.setScissorTest(Le=A)},this.setOpaqueSort=function(A){Ht=A},this.setTransparentSort=function(A){Qt=A},this.getClearColor=function(A){return A.copy(K.getClearColor())},this.setClearColor=function(){K.setClearColor(...arguments)},this.getClearAlpha=function(){return K.getClearAlpha()},this.setClearAlpha=function(){K.setClearAlpha(...arguments)},this.clear=function(A=!0,j=!0,ft=!0){let lt=0;if(A){let ht=!1;if(Ft!==null){let ee=Ft.texture.format;ht=p.has(ee)}if(ht){let ee=Ft.texture.type,he=y.has(ee),Pt=K.getClearColor(),Dt=K.getClearAlpha(),ye=Pt.r,Ne=Pt.g,Ge=Pt.b;he?(E[0]=ye,E[1]=Ne,E[2]=Ge,E[3]=Dt,Q.clearBufferuiv(Q.COLOR,0,E)):(D[0]=ye,D[1]=Ne,D[2]=Ge,D[3]=Dt,Q.clearBufferiv(Q.COLOR,0,D))}else lt|=Q.COLOR_BUFFER_BIT}j&&(lt|=Q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ft&&(lt|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),lt!==0&&Q.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),$=A},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Ae,!1),e.removeEventListener("webglcontextcreationerror",Zt,!1),K.dispose(),zt.dispose(),yt.dispose(),Pe.dispose(),ve.dispose(),B.dispose(),bt.dispose(),ot.dispose(),qt.dispose(),te.dispose(),Rt.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",Ml),Mt.removeEventListener("sessionend",Qa),qs.stop()};function jt(A){A.preventDefault(),kd("WebGLRenderer: Context Lost."),tt=!0}function Ae(){kd("WebGLRenderer: Context Restored."),tt=!1;let A=le.autoReset,j=Yt.enabled,ft=Yt.autoUpdate,lt=Yt.needsUpdate,ht=Yt.type;Tt(),le.autoReset=A,Yt.enabled=j,Yt.autoUpdate=ft,Yt.needsUpdate=lt,Yt.type=ht}function Zt(A){Ie("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function He(A){let j=A.target;j.removeEventListener("dispose",He),ln(j)}function ln(A){ci(A),ve.remove(A)}function ci(A){let j=ve.get(A).programs;j!==void 0&&(j.forEach(function(ft){Rt.releaseProgram(ft)}),A.isShaderMaterial&&Rt.releaseShaderCache(A))}this.renderBufferDirect=function(A,j,ft,lt,ht,ee){j===null&&(j=Pn);let he=ht.isMesh&&ht.matrixWorld.determinantAffine()<0,Pt=na(A,j,ft,lt,ht);at.setMaterial(lt,he);let Dt=ft.index,ye=1;if(lt.wireframe===!0){if(Dt=ot.getWireframeAttribute(ft),Dt===void 0)return;ye=2}let Ne=ft.drawRange,Ge=ft.attributes.position,Jt=Ne.start*ye,Ve=(Ne.start+Ne.count)*ye;ee!==null&&(Jt=Math.max(Jt,ee.start*ye),Ve=Math.min(Ve,(ee.start+ee.count)*ye)),Dt!==null?(Jt=Math.max(Jt,0),Ve=Math.min(Ve,Dt.count)):Ge!=null&&(Jt=Math.max(Jt,0),Ve=Math.min(Ve,Ge.count));let mn=Ve-Jt;if(mn<0||mn===1/0)return;qt.setup(ht,lt,Pt,ft,Dt);let Ze,Qe=vt;if(Dt!==null&&(Ze=T.get(Dt),Qe=Xt,Qe.setIndex(Ze)),ht.isMesh)lt.wireframe===!0?(at.setLineWidth(lt.wireframeLinewidth*Qn()),Qe.setMode(Q.LINES)):Qe.setMode(Q.TRIANGLES);else if(ht.isLine){let An=lt.linewidth;An===void 0&&(An=1),at.setLineWidth(An*Qn()),ht.isLineSegments?Qe.setMode(Q.LINES):ht.isLineLoop?Qe.setMode(Q.LINE_LOOP):Qe.setMode(Q.LINE_STRIP)}else ht.isPoints?Qe.setMode(Q.POINTS):ht.isSprite&&Qe.setMode(Q.TRIANGLES);if(ht.isBatchedMesh)if(un.get("WEBGL_multi_draw"))Qe.renderMultiDraw(ht._multiDrawStarts,ht._multiDrawCounts,ht._multiDrawCount);else{let An=ht._multiDrawStarts,xe=ht._multiDrawCounts,qn=ht._multiDrawCount,Ye=Dt?T.get(Dt).bytesPerElement:1,Vn=ve.get(lt).currentProgram.getUniforms();for(let In=0;In<qn;In++)Vn.setValue(Q,"_gl_DrawID",In),Qe.render(An[In]/Ye,xe[In])}else if(ht.isInstancedMesh)Qe.renderInstances(Jt,mn,ht.count);else if(ft.isInstancedBufferGeometry){let An=ft._maxInstanceCount!==void 0?ft._maxInstanceCount:1/0,xe=Math.min(ft.instanceCount,An);Qe.renderInstances(Jt,mn,xe)}else Qe.render(Jt,mn)};function es(A,j,ft,lt){$!==null&&A.isNodeMaterial&&$.setObject(lt,A),ze===!0&&At.setState(A,ft,!1),A.transparent===!0&&A.side===kn&&A.forceSinglePass===!1?(A.side=jn,A.needsUpdate=!0,ge(A,j,lt),A.side=fs,A.needsUpdate=!0,ge(A,j,lt),A.side=kn):ge(A,j,lt)}this.compile=function(A,j,ft=null){ft===null&&(ft=A),$!==null&&$.renderStart(A,j,ft),k=yt.get(ft),k.init(j),C.push(k),ft.traverseVisible(function(ht){ht.isLight&&ht.layers.test(j.layers)&&(k.pushLight(ht),ht.castShadow&&k.pushShadow(ht))}),A!==ft&&A.traverseVisible(function(ht){ht.isLight&&ht.layers.test(j.layers)&&(k.pushLight(ht),ht.castShadow&&k.pushShadow(ht))}),k.setupLights(),$!==null&&$.updateLights(k.state.lightsArray),fn=this.localClippingEnabled,ze=At.init(this.clippingPlanes,fn),ze===!0&&At.setGlobalState(this.clippingPlanes,j),$!==null&&Yt.render(k.state.shadowsArray,ft,j);let lt=new Set;return A.traverse(function(ht){if(!(ht.isMesh||ht.isPoints||ht.isLine||ht.isSprite))return;let ee=ht.material;if(ee)if(Array.isArray(ee))for(let he=0;he<ee.length;he++){let Pt=ee[he];es(Pt,ft,j,ht),lt.add(Pt)}else es(ee,ft,j,ht),lt.add(ee)}),k=C.pop(),$!==null&&$.renderEnd(),lt},this.compileAsync=function(A,j,ft=null){let lt=this.compile(A,j,ft);return new Promise(ht=>{function ee(){if(lt.forEach(function(he){let Dt=ve.get(he).currentProgram;(Dt===void 0||Dt.isReady())&&lt.delete(he)}),lt.size===0){ht(A);return}setTimeout(ee,10)}un.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let ns=null;function Qr(A){ns&&ns(A)}function Ml(){qs.stop()}function Qa(){qs.start()}let qs=new v0;qs.setAnimationLoop(Qr),typeof self<"u"&&qs.setContext(self),this.setAnimationLoop=function(A){ns=A,Mt.setAnimationLoop(A),A===null?qs.stop():qs.start()},Mt.addEventListener("sessionstart",Ml),Mt.addEventListener("sessionend",Qa),this.render=function(A,j){if(j!==void 0&&j.isCamera!==!0){Ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(tt===!0)return;$!==null&&$.renderStart(A,j);let ft=Mt.enabled===!0&&Mt.isPresenting===!0,lt=Z!==null&&(Ft===null||ft)&&Z.begin(q,Ft);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(Z===null||Z.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(j),j=Mt.getCamera()),A.isScene===!0&&A.onBeforeRender(q,A,j,Ft),k=yt.get(A,C.length),k.init(j),k.state.textureUnits=Pe.getTextureUnits(),C.push(k),rn.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera?ke.setFromArrayCamera(j):me.setFromProjectionMatrix(rn,Di,j.reversedDepth),fn=this.localClippingEnabled,ze=At.init(this.clippingPlanes,fn),G=zt.get(A,M.length),G.init(),M.push(G),this.info.render.frame++,Mt.enabled===!0&&Mt.isPresenting===!0){let he=q.xr.getDepthSensingMesh();he!==null&&bl(he,j,-1/0,q.sortObjects)}bl(A,j,0,q.sortObjects),G.finish(),$!==null&&$.updateLights(k.state.lightsArray),q.sortObjects===!0&&G.sort(Ht,Qt),Xn=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,Xn&&K.addToRenderList(G,A),this.info.autoReset===!0&&this.info.reset(),ze===!0&&At.beginShadows();let ht=k.state.shadowsArray;if(Yt.render(ht,A,j),ze===!0&&At.endShadows(),(lt&&Z.hasRenderPass())===!1){let he=G.opaque,Pt=G.transmissive;if(k.setupLights(),j.isArrayCamera){let Dt=j.cameras;if(Pt.length>0)for(let ye=0,Ne=Dt.length;ye<Ne;ye++){let Ge=Dt[ye];jh(he,Pt,A,Ge)}Xn&&K.render(A);for(let ye=0,Ne=Dt.length;ye<Ne;ye++){let Ge=Dt[ye];$h(G,A,Ge,Ge.viewport)}}else Pt.length>0&&jh(he,Pt,A,j),Xn&&K.render(A),$h(G,A,j)}Ft!==null&&ct===0&&(Pe.updateMultisampleRenderTarget(Ft),Pe.updateRenderTargetMipmap(Ft)),lt&&Z.end(q),A.isScene===!0&&A.onAfterRender(q,A,j),qt.resetDefaultState(),mt=-1,St=null,C.pop(),C.length>0?(k=C[C.length-1],Pe.setTextureUnits(k.state.textureUnits),ze===!0&&At.setGlobalState(q.clippingPlanes,k.state.camera)):k=null,M.pop(),M.length>0?G=M[M.length-1]:G=null,$!==null&&$.renderEnd()};function bl(A,j,ft,lt){if(A.visible===!1)return;if(A.layers.test(j.layers)){if(A.isGroup)ft=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(j);else if(A.isLight)k.pushLight(A),A.castShadow&&k.pushShadow(A);else if(A.isSprite){let he=j.isArrayCamera?ke:me;if(!A.frustumCulled||A.intersectsFrustum(he)){lt&&an.setFromMatrixPosition(A.matrixWorld).applyMatrix4(rn);let Pt=bt.update(A),Dt=A.material;Dt.visible&&G.push(A,Pt,Dt,ft,an.z,null,j)}}else if(A.isMesh||A.isLine||A.isPoints){let he=j.isArrayCamera?ke:me;if(!A.frustumCulled||A.intersectsFrustum(he)){let Pt=bt.update(A),Dt=A.material;if(lt&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),an.copy(A.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),an.copy(Pt.boundingSphere.center)),an.applyMatrix4(A.matrixWorld).applyMatrix4(rn)),Array.isArray(Dt)){let ye=Pt.groups;for(let Ne=0,Ge=ye.length;Ne<Ge;Ne++){let Jt=ye[Ne],Ve=Dt[Jt.materialIndex];Ve&&Ve.visible&&G.push(A,Pt,Ve,ft,an.z,Jt,j)}}else Dt.visible&&G.push(A,Pt,Dt,ft,an.z,null,j)}}}let ee=A.children;for(let he=0,Pt=ee.length;he<Pt;he++)bl(ee[he],j,ft,lt)}function $h(A,j,ft,lt){let{opaque:ht,transmissive:ee,transparent:he}=A;k.setupLightsView(ft),ze===!0&&At.setGlobalState(q.clippingPlanes,ft),lt&&at.viewport(wt.copy(lt)),ht.length>0&&ie(ht,j,ft),ee.length>0&&ie(ee,j,ft),he.length>0&&ie(he,j,ft),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function jh(A,j,ft,lt){if((ft.isScene===!0?ft.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[lt.id]===void 0){let Jt=un.has("EXT_color_buffer_half_float")||un.has("EXT_color_buffer_float");k.state.transmissionRenderTarget[lt.id]=new ai(1,1,{generateMipmaps:!0,type:Jt?Mi:vi,minFilter:Vs,samples:Math.max(4,tn.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$e.workingColorSpace})}let ee=k.state.transmissionRenderTarget[lt.id],he=lt.viewport||wt;ee.setSize(he.z*q.transmissionResolutionScale,he.w*q.transmissionResolutionScale);let Pt=q.getRenderTarget(),Dt=q.getActiveCubeFace(),ye=q.getActiveMipmapLevel();q.setRenderTarget(ee),q.getClearColor(_t),Kt=q.getClearAlpha(),Kt<1&&q.setClearColor(16777215,.5),q.clear(),Xn&&K.render(ft);let Ne=q.toneMapping;q.toneMapping=ps;let Ge=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),k.setupLightsView(lt),ze===!0&&At.setGlobalState(q.clippingPlanes,lt),ie(A,ft,lt),Pe.updateMultisampleRenderTarget(ee),Pe.updateRenderTargetMipmap(ee),un.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Ve=0,mn=j.length;Ve<mn;Ve++){let Ze=j[Ve],{object:Qe,geometry:An,material:xe,group:qn}=Ze;if(xe.side===kn&&Qe.layers.test(lt.layers)){let Ye=xe.side;xe.side=jn,xe.needsUpdate=!0,ta(Qe,ft,lt,An,xe,qn),xe.side=Ye,xe.needsUpdate=!0,Jt=!0}}Jt===!0&&(Pe.updateMultisampleRenderTarget(ee),Pe.updateRenderTargetMipmap(ee))}q.setRenderTarget(Pt,Dt,ye),q.setClearColor(_t,Kt),Ge!==void 0&&(lt.viewport=Ge),q.toneMapping=Ne}function ie(A,j,ft){let lt=j.isScene===!0?j.overrideMaterial:null;for(let ht=0,ee=A.length;ht<ee;ht++){let he=A[ht],{object:Pt,geometry:Dt,group:ye}=he,Ne=he.material;Ne.allowOverride===!0&&lt!==null&&(Ne=lt),Pt.layers.test(ft.layers)&&ta(Pt,j,ft,Dt,Ne,ye)}}function ta(A,j,ft,lt,ht,ee){$!==null&&ht.isNodeMaterial&&$.setObject(A,ht),A.onBeforeRender(q,j,ft,lt,ht,ee),A.modelViewMatrix.multiplyMatrices(ft.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ht.onBeforeRender(q,j,ft,lt,A,ee),ht.transparent===!0&&ht.side===kn&&ht.forceSinglePass===!1?(ht.side=jn,ht.needsUpdate=!0,q.renderBufferDirect(ft,j,lt,ht,A,ee),ht.side=fs,ht.needsUpdate=!0,q.renderBufferDirect(ft,j,lt,ht,A,ee),ht.side=kn):q.renderBufferDirect(ft,j,lt,ht,A,ee),A.onAfterRender(q,j,ft,lt,ht,ee)}function ea(A){let j=0;for(let ft of A)ft.texture!==null&&j++;return j}function ge(A,j,ft){j.isScene!==!0&&(j=Pn);let lt=ve.get(A),ht=k.state.lights,ee=k.state.shadowsArray,he=ht.state.version,Pt=Rt.getParameters(A,ht.state,ee,j,ft,k.state.lightProbeGridArray),Dt=Rt.getProgramCacheKey(Pt),ye=lt.programs;lt.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?j.environment:null,lt.fog=j.fog;let Ne=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;lt.envMap=B.get(A.envMap||lt.environment,Ne),lt.envMapRotation=lt.environment!==null&&A.envMap===null?j.environmentRotation:A.envMapRotation,ye===void 0&&(A.addEventListener("dispose",He),ye=new Map,lt.programs=ye,lt.programVariants=new Map);let Ge=ye.get(Dt);if(Ge!==void 0){if(lt.currentProgram===Ge&&lt.lightsStateVersion===he)return Er(A,Pt),Ge}else Pt.uniforms=Rt.getUniforms(A),$!==null&&A.isNodeMaterial&&$.build(A,ft,Pt),A.onBeforeCompile(Pt,q),Ge=Rt.acquireProgram(Pt,Dt),ye.set(Dt,Ge),lt.uniforms=Pt.uniforms;let Jt=lt.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Jt.clippingPlanes=At.uniform),Er(A,Pt),lt.needsLights=ia(A),lt.lightsStateVersion=he,lt.needsLights&&(Jt.ambientLightColor.value=ht.state.ambient,Jt.lightProbe.value=ht.state.probe,Jt.sunLights.value=ht.state.sun,Jt.sunLightShadows.value=ht.state.sunShadow,Jt.directionalLights.value=ht.state.directional,Jt.directionalLightShadows.value=ht.state.directionalShadow,Jt.spotLights.value=ht.state.spot,Jt.spotLightShadows.value=ht.state.spotShadow,Jt.rectAreaLights.value=ht.state.rectArea,Jt.ltc_1.value=ht.state.rectAreaLTC1,Jt.ltc_2.value=ht.state.rectAreaLTC2,Jt.pointLights.value=ht.state.point,Jt.pointLightShadows.value=ht.state.pointShadow,Jt.hemisphereLights.value=ht.state.hemi,Jt.sunShadowMatrix.value=ht.state.sunShadowMatrix,Jt.sunShadowCascade.value=ht.state.sunShadowCascade,Jt.directionalShadowMatrix.value=ht.state.directionalShadowMatrix,Jt.spotLightMatrix.value=ht.state.spotLightMatrix,Jt.spotLightMap.value=ht.state.spotLightMap,Jt.pointShadowMatrix.value=ht.state.pointShadowMatrix),lt.numLightProbeGrids=ea(k.state.lightProbeGridArray),lt.currentProgram=Ge,lt.uniformsList=null,Ge}function de(A,j,ft,lt,ht){let ee=ve.get(A),he=ee.currentProgram.id+","+lt+","+ht,Pt=ee.programVariants.get(he);return Pt===void 0?(Pt=ge(A,j,ft),ee.programVariants.set(he,Pt)):(ee.currentProgram=Pt,ee.uniformsList=null,ee.outputColorSpace=lt,ee.toneMapping=ht),Pt}function Oe(A){if(A.uniformsList===null){let j=A.currentProgram.getUniforms();A.uniformsList=Ja.seqWithValue(j.seq,A.uniforms)}return A.uniformsList}function Er(A,j){let ft=ve.get(A);ft.outputColorSpace=j.outputColorSpace,ft.batching=j.batching,ft.batchingColor=j.batchingColor,ft.instancing=j.instancing,ft.instancingColor=j.instancingColor,ft.instancingMorph=j.instancingMorph,ft.skinning=j.skinning,ft.morphTargets=j.morphTargets,ft.morphNormals=j.morphNormals,ft.morphColors=j.morphColors,ft.morphTargetsCount=j.morphTargetsCount,ft.numClippingPlanes=j.numClippingPlanes,ft.numIntersection=j.numClipIntersection,ft.vertexAlphas=j.vertexAlphas,ft.vertexTangents=j.vertexTangents,ft.toneMapping=j.toneMapping}function na(A,j,ft,lt,ht){j.isScene!==!0&&(j=Pn),Pe.resetTextureUnits();let ee=j.fog,he=lt.isMeshStandardMaterial||lt.isMeshLambertMaterial||lt.isMeshPhongMaterial?j.environment:null,Pt=Ft===null?q.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:$e.workingColorSpace,Dt=lt.isMeshStandardMaterial||lt.isMeshLambertMaterial&&!lt.envMap||lt.isMeshPhongMaterial&&!lt.envMap,ye=B.get(lt.envMap||he,Dt),Ne=lt.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,Ge=!!ft.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Jt=!!ft.morphAttributes.position,Ve=!!ft.morphAttributes.normal,mn=!!ft.morphAttributes.color,Ze=ps;lt.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(Ze=q.toneMapping);let Qe=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,An=Qe!==void 0?Qe.length:0,xe=ve.get(lt),qn=k.state.lights;if(ze===!0&&(fn===!0||A!==St)){let gn=A===St&&lt.id===mt;At.setState(lt,A,gn)}let Ye=!1,Vn=!1;lt.version===xe.__version?xe.needsLights&&xe.lightsStateVersion!==qn.state.version||ht.isBatchedMesh&&xe.batching===!1||!ht.isBatchedMesh&&xe.batching===!0||ht.isBatchedMesh&&xe.batchingColor===!0&&ht._colorsTexture===null||ht.isBatchedMesh&&xe.batchingColor===!1&&ht._colorsTexture!==null||ht.isInstancedMesh&&xe.instancing===!1||!ht.isInstancedMesh&&xe.instancing===!0||ht.isSkinnedMesh&&xe.skinning===!1||!ht.isSkinnedMesh&&xe.skinning===!0||ht.isInstancedMesh&&xe.instancingColor===!0&&ht.instanceColor===null||ht.isInstancedMesh&&xe.instancingColor===!1&&ht.instanceColor!==null||ht.isInstancedMesh&&xe.instancingMorph===!0&&ht.morphTexture===null||ht.isInstancedMesh&&xe.instancingMorph===!1&&ht.morphTexture!==null||xe.envMap!==ye||lt.fog===!0&&xe.fog!==ee||xe.numClippingPlanes!==void 0&&(xe.numClippingPlanes!==At.numPlanes||xe.numIntersection!==At.numIntersection)||xe.vertexAlphas!==Ne||xe.vertexTangents!==Ge||xe.morphTargets!==Jt||xe.morphNormals!==Ve||xe.morphColors!==mn||xe.morphTargetsCount!==An||xe.numLightProbeGrids!==ea(k.state.lightProbeGridArray)?Ye=!0:(xe.outputColorSpace!==Pt||xe.toneMapping!==Ze)&&(Vn=!0):(Ye=!0,xe.__version=lt.version);let In=xe.currentProgram;(Ye===!0||Vn===!0)&&(In=Vn===!0?de(lt,j,ht,Pt,Ze):ge(lt,j,ht),$&&lt.isNodeMaterial&&$.onUpdateProgram(lt,In,xe));let wr=!1,hi=!1,is=!1,Ke=In.getUniforms(),On=xe.uniforms;if(at.useProgram(In.program)&&(wr=!0,hi=!0,is=!0),lt.id!==mt&&(mt=lt.id,hi=!0),wr||St!==A){at.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ke.setValue(Q,"projectionMatrix",A.projectionMatrix),Ke.setValue(Q,"viewMatrix",A.matrixWorldInverse);let Rn=Ke.map.cameraPosition;Rn!==void 0&&Rn.setValue(Q,Vt.setFromMatrixPosition(A.matrixWorld)),tn.logarithmicDepthBuffer&&Ke.setValue(Q,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&Ke.setValue(Q,"isOrthographic",A.isOrthographicCamera===!0),St!==A&&(St=A,hi=!0,is=!0)}if(xe.needsLights&&(qn.state.sunShadowMap.length>0&&Ke.setValue(Q,"sunShadowMap",qn.state.sunShadowMap,Pe),qn.state.directionalShadowMap.length>0&&Ke.setValue(Q,"directionalShadowMap",qn.state.directionalShadowMap,Pe),qn.state.spotShadowMap.length>0&&Ke.setValue(Q,"spotShadowMap",qn.state.spotShadowMap,Pe),qn.state.pointShadowMap.length>0&&Ke.setValue(Q,"pointShadowMap",qn.state.pointShadowMap,Pe)),ht.isSkinnedMesh){Ke.setOptional(Q,ht,"bindMatrix"),Ke.setOptional(Q,ht,"bindMatrixInverse");let gn=ht.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),Ke.setValue(Q,"boneTexture",gn.boneTexture,Pe))}ht.isBatchedMesh&&(Ke.setOptional(Q,ht,"batchingTexture"),Ke.setValue(Q,"batchingTexture",ht._matricesTexture,Pe),Ke.setOptional(Q,ht,"batchingIdTexture"),Ke.setValue(Q,"batchingIdTexture",ht._indirectTexture,Pe),Ke.setOptional(Q,ht,"batchingColorTexture"),ht._colorsTexture!==null&&Ke.setValue(Q,"batchingColorTexture",ht._colorsTexture,Pe));let gi=ft.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&Ct.update(ht,ft,In),(hi||xe.receiveShadow!==ht.receiveShadow)&&(xe.receiveShadow=ht.receiveShadow,Ke.setValue(Q,"receiveShadow",ht.receiveShadow)),(lt.isMeshStandardMaterial||lt.isMeshLambertMaterial||lt.isMeshPhongMaterial)&&lt.envMap===null&&j.environment!==null&&(On.envMapIntensity.value=j.environmentIntensity),On.dfgLUT!==void 0&&(On.dfgLUT.value=kM()),hi){if(Ke.setValue(Q,"toneMappingExposure",q.toneMappingExposure),xe.needsLights&&Sl(On,is),ee&&lt.fog===!0&&Bt.refreshFogUniforms(On,ee),Bt.refreshMaterialUniforms(On,lt,$t,ce,k.state.transmissionRenderTarget[A.id]),xe.needsLights&&xe.numLightProbeGrids>0){let gn=R,Rn=0;for(let ti of k.state.lightProbeGridArray)ti.texture!==null&&(gn.textures[Rn]=ti.texture,gn.min[Rn]=ti.boundingBox.min,gn.max[Rn]=ti.boundingBox.max,gn.resolution[Rn]=ti.resolution,Rn++);for(let ti in gn)gn[ti].length=Rn;On.probesSH.value=gn.textures,On.probesMin.value=gn.min,On.probesMax.value=gn.max,On.probesResolution.value=gn.resolution}Ja.upload(Q,Oe(xe),On,Pe)}if(lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(Ja.upload(Q,Oe(xe),On,Pe),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&Ke.setValue(Q,"center",ht.center),Ke.setValue(Q,"modelViewMatrix",ht.modelViewMatrix),Ke.setValue(Q,"normalMatrix",ht.normalMatrix),Ke.setValue(Q,"modelMatrix",ht.matrixWorld),lt.uniformsGroups!==void 0){let gn=lt.uniformsGroups;for(let Rn=0,ti=gn.length;Rn<ti;Rn++){let Ys=gn[Rn];te.update(Ys,In),te.bind(Ys,In)}}return In}function Sl(A,j){A.ambientLightColor.needsUpdate=j,A.lightProbe.needsUpdate=j,A.sunLights.needsUpdate=j,A.sunLightShadows.needsUpdate=j,A.directionalLights.needsUpdate=j,A.directionalLightShadows.needsUpdate=j,A.pointLights.needsUpdate=j,A.pointLightShadows.needsUpdate=j,A.spotLights.needsUpdate=j,A.spotLightShadows.needsUpdate=j,A.rectAreaLights.needsUpdate=j,A.hemisphereLights.needsUpdate=j}function ia(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return pt},this.getActiveMipmapLevel=function(){return ct},this.getRenderTarget=function(){return Ft},this.setRenderTargetTextures=function(A,j,ft){let lt=ve.get(A);lt.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),ve.get(A.texture).__webglTexture=j,ve.get(A.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:ft,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,j){let ft=ve.get(A);ft.__webglFramebuffer=j,ft.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(A,j=0,ft=0){Ft=A,pt=j,ct=ft;let lt=null,ht=!1,ee=!1;if(A){let Pt=ve.get(A);if(Pt.__useDefaultFramebuffer!==void 0){at.bindFramebuffer(Q.FRAMEBUFFER,Pt.__webglFramebuffer),wt.copy(A.viewport),re.copy(A.scissor),Se=A.scissorTest,at.viewport(wt),at.scissor(re),at.setScissorTest(Se),mt=-1;return}else if(Pt.__webglFramebuffer===void 0)Pe.setupRenderTarget(A);else if(Pt.__hasExternalTextures)Pe.rebindTextures(A,ve.get(A.texture).__webglTexture,ve.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ne=A.depthTexture;if(Pt.__boundDepthTexture!==Ne){if(Ne!==null&&ve.has(Ne)&&(A.width!==Ne.image.width||A.height!==Ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(A)}}let Dt=A.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(ee=!0);let ye=ve.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ye[j])?lt=ye[j][ft]:lt=ye[j],ht=!0):A.samples>0&&Pe.useMultisampledRTT(A)===!1?lt=ve.get(A).__webglMultisampledFramebuffer:Array.isArray(ye)?lt=ye[ft]:lt=ye,wt.copy(A.viewport),re.copy(A.scissor),Se=A.scissorTest}else wt.copy(Nt).multiplyScalar($t).floor(),re.copy(pe).multiplyScalar($t).floor(),Se=Le;if(ft!==0&&(lt=it),at.bindFramebuffer(Q.FRAMEBUFFER,lt)&&at.drawBuffers(A,lt),at.viewport(wt),at.scissor(re),at.setScissorTest(Se),ht){let Pt=ve.get(A.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+j,Pt.__webglTexture,ft)}else if(ee){let Pt=j;for(let Dt=0;Dt<A.textures.length;Dt++){let ye=ve.get(A.textures[Dt]);Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+Dt,ye.__webglTexture,ft,Pt)}}else if(A!==null&&ft!==0){let Pt=ve.get(A.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Pt.__webglTexture,ft)}mt=-1};function xs(A){let j=ve.get(A);return(j.__readFormat!==A.format||j.__readType!==A.type)&&(j.__readFormat=A.format,j.__readType=A.type,j.__formatReadable=tn.textureFormatReadable(A.format),j.__typeReadable=tn.textureTypeReadable(A.type)),j}this.readRenderTargetPixels=function(A,j,ft,lt,ht,ee,he,Pt=0){if(!(A&&A.isWebGLRenderTarget)){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=ve.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&he!==void 0&&(Dt=Dt[he],Array.isArray(Dt)&&(Dt=Dt[0])),Dt){at.bindFramebuffer(Q.FRAMEBUFFER,Dt);try{let ye=A.textures[Pt],Ne=ye.format,Ge=ye.type;A.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Pt);let Jt=xs(ye);if(Jt.__formatReadable===!1){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Jt.__typeReadable===!1){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=A.width-lt&&ft>=0&&ft<=A.height-ht&&Q.readPixels(j,ft,lt,ht,kt.convert(Ne),kt.convert(Ge),ee)}finally{let ye=Ft!==null?ve.get(Ft).__webglFramebuffer:null;at.bindFramebuffer(Q.FRAMEBUFFER,ye)}}},this.readRenderTargetPixelsAsync=async function(A,j,ft,lt,ht,ee,he,Pt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=ve.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&he!==void 0&&(Dt=Dt[he],Array.isArray(Dt)&&(Dt=Dt[0])),Dt)if(j>=0&&j<=A.width-lt&&ft>=0&&ft<=A.height-ht){at.bindFramebuffer(Q.FRAMEBUFFER,Dt);let ye=A.textures[Pt],Ne=ye.format,Ge=ye.type;A.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Pt);let Jt=xs(ye);if(Jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Ve),Q.bufferData(Q.PIXEL_PACK_BUFFER,ee.byteLength,Q.STREAM_READ),Q.readPixels(j,ft,lt,ht,kt.convert(Ne),kt.convert(Ge),0),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null);let mn=Ft!==null?ve.get(Ft).__webglFramebuffer:null;at.bindFramebuffer(Q.FRAMEBUFFER,mn);let Ze=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await Xm(Q,Ze,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Ve),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,ee),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Q.deleteBuffer(Ve),Q.deleteSync(Ze),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,j=null,ft=0){let lt=Math.pow(2,-ft),ht=Math.floor(A.image.width*lt),ee=Math.floor(A.image.height*lt),he=j!==null?j.x:0,Pt=j!==null?j.y:0;Pe.setTexture2D(A,0),Q.copyTexSubImage2D(Q.TEXTURE_2D,ft,0,0,he,Pt,ht,ee),at.unbindTexture()},this.copyTextureToTexture=function(A,j,ft=null,lt=null,ht=0,ee=0){let he,Pt,Dt,ye,Ne,Ge,Jt,Ve,mn,Ze=A.isCompressedTexture?A.mipmaps[ee]:A.image;if(ft!==null)he=ft.max.x-ft.min.x,Pt=ft.max.y-ft.min.y,Dt=ft.isBox3?ft.max.z-ft.min.z:1,ye=ft.min.x,Ne=ft.min.y,Ge=ft.isBox3?ft.min.z:0;else{let Ke=Math.pow(2,-ht);he=Math.floor(Ze.width*Ke),Pt=Math.floor(Ze.height*Ke),A.isDataArrayTexture?Dt=Ze.depth:A.isData3DTexture?Dt=Math.floor(Ze.depth*Ke):Dt=1,ye=0,Ne=0,Ge=0}lt!==null?(Jt=lt.x,Ve=lt.y,mn=lt.z):(Jt=0,Ve=0,mn=0);let Qe=kt.convert(j.format),An=kt.convert(j.type),xe;j.isData3DTexture?(Pe.setTexture3D(j,0),xe=Q.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(Pe.setTexture2DArray(j,0),xe=Q.TEXTURE_2D_ARRAY):(Pe.setTexture2D(j,0),xe=Q.TEXTURE_2D),at.activeTexture(Q.TEXTURE0),at.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,j.flipY),at.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),at.pixelStorei(Q.UNPACK_ALIGNMENT,j.unpackAlignment);let qn=at.getParameter(Q.UNPACK_ROW_LENGTH),Ye=at.getParameter(Q.UNPACK_IMAGE_HEIGHT),Vn=at.getParameter(Q.UNPACK_SKIP_PIXELS),In=at.getParameter(Q.UNPACK_SKIP_ROWS),wr=at.getParameter(Q.UNPACK_SKIP_IMAGES);at.pixelStorei(Q.UNPACK_ROW_LENGTH,Ze.width),at.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Ze.height),at.pixelStorei(Q.UNPACK_SKIP_PIXELS,ye),at.pixelStorei(Q.UNPACK_SKIP_ROWS,Ne),at.pixelStorei(Q.UNPACK_SKIP_IMAGES,Ge);let hi=A.isDataArrayTexture||A.isData3DTexture,is=j.isDataArrayTexture||j.isData3DTexture;if(A.isDepthTexture){let Ke=ve.get(A),On=ve.get(j),gi=ve.get(Ke.__renderTarget),gn=ve.get(On.__renderTarget);at.bindFramebuffer(Q.READ_FRAMEBUFFER,gi.__webglFramebuffer),at.bindFramebuffer(Q.DRAW_FRAMEBUFFER,gn.__webglFramebuffer);for(let Rn=0;Rn<Dt;Rn++)hi&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,ve.get(A).__webglTexture,ht,Ge+Rn),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,ve.get(j).__webglTexture,ee,mn+Rn)),Q.blitFramebuffer(ye,Ne,ye+he,Ne+Pt,Jt,Ve,Jt+he,Ve+Pt,Q.DEPTH_BUFFER_BIT,Q.NEAREST);at.bindFramebuffer(Q.READ_FRAMEBUFFER,null),at.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(ht!==0||A.isRenderTargetTexture||ve.has(A)){let Ke=ve.get(A),On=ve.get(j);at.bindFramebuffer(Q.READ_FRAMEBUFFER,Y),at.bindFramebuffer(Q.DRAW_FRAMEBUFFER,ut);for(let gi=0;gi<Dt;gi++)hi?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Ke.__webglTexture,ht,Ge+gi):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Ke.__webglTexture,ht),is?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,On.__webglTexture,ee,mn+gi):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,On.__webglTexture,ee),ht!==0?Q.blitFramebuffer(ye,Ne,ye+he,Ne+Pt,Jt,Ve,Jt+he,Ve+Pt,Q.COLOR_BUFFER_BIT,Q.NEAREST):is?Q.copyTexSubImage3D(xe,ee,Jt,Ve,mn+gi,ye,Ne,he,Pt):Q.copyTexSubImage2D(xe,ee,Jt,Ve,ye,Ne,he,Pt);at.bindFramebuffer(Q.READ_FRAMEBUFFER,null),at.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else is?A.isDataTexture||A.isData3DTexture?Q.texSubImage3D(xe,ee,Jt,Ve,mn,he,Pt,Dt,Qe,An,Ze.data):j.isCompressedArrayTexture?Q.compressedTexSubImage3D(xe,ee,Jt,Ve,mn,he,Pt,Dt,Qe,Ze.data):Q.texSubImage3D(xe,ee,Jt,Ve,mn,he,Pt,Dt,Qe,An,Ze):A.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,ee,Jt,Ve,he,Pt,Qe,An,Ze.data):A.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,ee,Jt,Ve,Ze.width,Ze.height,Qe,Ze.data):Q.texSubImage2D(Q.TEXTURE_2D,ee,Jt,Ve,he,Pt,Qe,An,Ze);at.pixelStorei(Q.UNPACK_ROW_LENGTH,qn),at.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Ye),at.pixelStorei(Q.UNPACK_SKIP_PIXELS,Vn),at.pixelStorei(Q.UNPACK_SKIP_ROWS,In),at.pixelStorei(Q.UNPACK_SKIP_IMAGES,wr),ee===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0&&Q.generateMipmap(xe),at.unbindTexture()},this.initRenderTarget=function(A){ve.get(A).__webglFramebuffer===void 0&&Pe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Pe.setTextureCube(A,0):A.isData3DTexture?Pe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Pe.setTexture2DArray(A,0):Pe.setTexture2D(A,0),at.unbindTexture()},this.resetState=function(){pt=0,ct=0,Ft=null,at.reset(),qt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(t),e.unpackColorSpace=$e._getUnpackColorSpace()}};var I0={type:"change"},of={type:"start"},N0={type:"end"},Kh=new mr,L0=new wi,zM=Math.cos(70*Vd.DEG2RAD),Gn=new X,bi=2*Math.PI,on={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},af=1e-6,Jh=class extends sl{constructor(t,e=null){super(t,e),this.state=on.NONE,this.target=new X,this.cursor=new X,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Mr.ROTATE,MIDDLE:Mr.DOLLY,RIGHT:Mr.PAN},this.touches={ONE:br.ROTATE,TWO:br.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new X,this._lastQuaternion=new Ai,this._lastTargetPosition=new X,this._quat=new Ai().setFromUnitVectors(t.up,new X(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Wa,this._sphericalDelta=new Wa,this._scale=1,this._panOffset=new X,this._rotateStart=new ue,this._rotateEnd=new ue,this._rotateDelta=new ue,this._panStart=new ue,this._panEnd=new ue,this._panDelta=new ue,this._dollyStart=new ue,this._dollyEnd=new ue,this._dollyDelta=new ue,this._dollyDirection=new X,this._mouse=new ue,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=VM.bind(this),this._onPointerDown=GM.bind(this),this._onPointerUp=WM.bind(this),this._onContextMenu=$M.bind(this),this._onMouseWheel=YM.bind(this),this._onKeyDown=ZM.bind(this),this._onTouchStart=KM.bind(this),this._onTouchMove=JM.bind(this),this._onMouseDown=XM.bind(this),this._onMouseMove=qM.bind(this),this._interceptControlDown=jM.bind(this),this._interceptControlUp=QM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=on.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(I0),this.update(),this.state=on.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Gn.copy(e).sub(this.target),Gn.applyQuaternion(this._quat),this._spherical.setFromVector3(Gn),this.autoRotate&&this.state===on.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=bi:n>Math.PI&&(n-=bi),s<-Math.PI?s+=bi:s>Math.PI&&(s-=bi),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Gn.setFromSpherical(this._spherical),Gn.applyQuaternion(this._quatInverse),e.copy(this.target).add(Gn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let l=Gn.length();o=this._clampDistance(l*this._scale);let u=l-o;this.object.position.addScaledVector(this._dollyDirection,u),this.object.updateMatrixWorld(),r=!!u}else if(this.object.isOrthographicCamera){let l=new X(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=u!==this.object.zoom;let h=new X(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(l),this.object.updateMatrixWorld(),o=Gn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Kh.origin.copy(this.object.position),Kh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Kh.direction))<zM?this.object.lookAt(this.target):(L0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Kh.intersectPlane(L0,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>af||8*(1-this._lastQuaternion.dot(this.object.quaternion))>af||this._lastTargetPosition.distanceToSquared(this.target)>af?(this.dispatchEvent(I0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?bi/60*this.autoRotateSpeed*t:bi/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Gn.setFromMatrixColumn(e,0),Gn.multiplyScalar(-t),this._panOffset.add(Gn)}_panUp(t,e){this.screenSpacePanning===!0?Gn.setFromMatrixColumn(e,1):(Gn.setFromMatrixColumn(e,0),Gn.crossVectors(this.object.up,Gn)),Gn.multiplyScalar(t),this._panOffset.add(Gn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Gn.copy(s).sub(this.target);let r=Gn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,l=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(bi*this._rotateDelta.x/e.clientHeight),this._rotateUp(bi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(bi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-bi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(bi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-bi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(bi*this._rotateDelta.x/e.clientHeight),this._rotateUp(bi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,l=(t.pageY+e.y)*.5;this._updateZoomParameters(o,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ue,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function GM(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function VM(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function WM(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(N0),this.state=on.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function XM(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Mr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=on.DOLLY;break;case Mr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=on.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=on.ROTATE}break;case Mr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=on.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=on.PAN}break;default:this.state=on.NONE}this.state!==on.NONE&&this.dispatchEvent(of)}function qM(i){switch(this.state){case on.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case on.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case on.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function YM(i){this.enabled===!1||this.enableZoom===!1||this.state!==on.NONE||(i.preventDefault(),this.dispatchEvent(of),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(N0))}function ZM(i){this.enabled!==!1&&this._handleKeyDown(i)}function KM(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case br.ROTATE:if(this.enableRotate===!1){this.state=on.NONE;break}this._handleTouchStartRotate(i),this.state=on.TOUCH_ROTATE;break;case br.PAN:if(this.enablePan===!1){this.state=on.NONE;break}this._handleTouchStartPan(i),this.state=on.TOUCH_PAN;break;default:this.state=on.NONE}break;case 2:switch(this.touches.TWO){case br.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=on.TOUCH_DOLLY_PAN;break;case br.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=on.TOUCH_DOLLY_ROTATE;break;default:this.state=on.NONE}break;default:this.state=on.NONE}this.state!==on.NONE&&this.dispatchEvent(of)}function JM(i){switch(this._trackPointer(i),this.state){case on.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case on.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case on.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case on.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=on.NONE}}function $M(i){this.enabled!==!1&&i.preventDefault()}function jM(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function QM(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ee={q:null,live:0,fell:{},pc:{}},tb=`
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
.grleg .grlf>summary{cursor:pointer;font-size:12.5px;color:#666;text-decoration:underline;margin:2px 0}`;function oe(i,t){let e=i*374761393+t*668265263;return e=(e^e>>>13)*1274126177,((e^e>>>16)>>>0)/4294967295}function mi(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),l=r*r*(3-2*r),u=oe(e,n),h=oe(e+1,n),d=oe(e,n+1),_=oe(e+1,n+1);return u+(h-u)*o+(d-u)*l+(u-h-d+_)*o*l}function dn(i,t,e=5){let n=0,s=.5,r=1;for(let o=0;o<e;o++)n+=s*mi(i*r,t*r),r*=2.03,s*=.5;return n}function lf(i,t,e=4){let n=0,s=.5,r=1;for(let o=0;o<e;o++){let l=1-Math.abs(mi(i*r,t*r)*2-1);n+=s*l*l,r*=2.1,s*=.5}return n}var se=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},Fn=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e];function eb(i,t){let[e,n,s]=i.map(x=>x/255),r=Math.max(e,n,s),o=Math.min(e,n,s),l=(r+o)/2,u=0,h=0,d=r-o;d>1e-6&&(u=l>.5?d/(2-r-o):d/(r+o),h=r===e?(n-s)/d+(n<s?6:0):r===n?(s-e)/d+2:(e-n)/d+4,h/=6),u=Math.min(1,u*1.5+.08),l=t?Math.min(.36,Math.max(.24,l)):Math.min(.62,Math.max(.42,l));let _=l<.5?l*(1+u):l+u-l*u,m=2*l-_,g=x=>(x=(x+1)%1,x<1/6?m+(_-m)*6*x:x<.5?_:x<2/3?m+(_-m)*(2/3-x)*6:m);return[g(h+1/3)*255,g(h)*255,g(h-1/3)*255]}var ja=new Map;function nb(i){let t=0;for(let e=0;e<i.hn.length;e+=97)t+=i.hn[e]*(e+1);return(i.dataView&&i.place?"dv|":i.plain&&i.place?"pl|":"")+(i.place&&window.gsmNoRef?"nr|":"")+i.VX+","+i.VY+","+i.notes.length+","+t.toFixed(4)+","+i.notes.map(e=>e.k+":"+e.e+":"+Math.round(e.x)+":"+Math.round(e.y)).join(";")}async function F0(i,t){let e=t.__T||Ee.T,n=Ee.OPT||{},s=n.touch;if(!document.getElementById("gsm-relcss")){let a=document.createElement("style");a.id="gsm-relcss",a.textContent=tb,document.head.appendChild(a)}let r=t.VX,o=t.VY,l=t.CX,u=t.CY,h=(r-1)*l,d=(o-1)*u,_=58,m=.45,g=t.place||null,x=g&&!t.dataView?g:null,I=!!(g&&!x),p=document.createElement("div");p.className="grel pnet";{let a=i.querySelector(".grel");p.style.cssText="position:fixed;left:0;top:0;z-index:-1;visibility:hidden;pointer-events:none;box-sizing:content-box;width:"+(a&&a.clientWidth||i.clientWidth)+"px"}let y=!0;i.appendChild(p);let E=document.createElement("div");E.className="lbs",p.appendChild(E);let D=document.createElement("div");D.className="attr",D.style.display="none",D.textContent="Imagery \xA9 Esri, Maxar, Earthstar Geographics, and the GIS User Community \xB7 Powered by Esri",p.appendChild(D);let R=document.createElement("div");R.className="busy",R.textContent="Building the landscape\u2026",p.appendChild(R);let G=document.createElement("div");G.className="grbrand",G.innerHTML="<b>THE BEAR CANYON METHOD</b> \xB7 BY OPERATIONAL COHERENCE",G.style.display="none",i.appendChild(G);let k=document.createElement("div");k.className="grleg",k.style.display="none",i.appendChild(k);function M(a,c,f){let v=Math.max(0,Math.min(r-1.001,c/l)),b=Math.max(0,Math.min(o-1.001,f/u)),S=v|0,w=b|0,L=v-S,N=b-w,P=(F,U)=>a[U*r+F];return P(S,w)*(1-L)*(1-N)+P(S+1,w)*L*(1-N)+P(S,w+1)*(1-L)*N+P(S+1,w+1)*L*N}let C=12,Z=28,q=24,tt=65,$=(t.notes||[]).filter(a=>a.e!=null),it=(a,c)=>{let f=1e9;for(let v of $){let b=(v.x-a)**2+(v.y-c)**2;b<f&&(f=b)}return Math.sqrt(f)},Y=220,ut=Math.max(2,Math.round(Y*d/h)),pt=new Float32Array(Y*ut);if(!x&&$.length)for(let a=0;a<ut;a++)for(let c=0;c<Y;c++)pt[a*Y+c]=it(c/(Y-1)*h,a/(ut-1)*d);let ct=(a,c)=>{let f=Math.max(0,Math.min(Y-1.001,a/h*(Y-1))),v=Math.max(0,Math.min(ut-1.001,c/d*(ut-1))),b=f|0,S=v|0,w=f-b,L=v-S,N=(P,F)=>pt[F*Y+P];return N(b,S)*(1-w)*(1-L)+N(b+1,S)*w*(1-L)+N(b,S+1)*(1-w)*L+N(b+1,S+1)*w*L},Ft=(a,c)=>x||!$.length?1:1-se(C,Z,ct(a,c)),mt=(a,c)=>x||!$.length?1:1-se(q,tt,ct(a,c)),St=0;if(!x)if(t.__hneu!=null)St=t.__hneu;else{let a=Array.from(t.hn).sort((c,f)=>c-f);St=a[a.length>>1]}let wt=(a,c)=>{let f=M(t.hn,a,c)*_;if(x)return f;let v=mt(a,c);return v>.999?f:f*v+(St*_+(dn(a*.02+40,c*.02-9,3)-.5)*9)*(1-v)},re=x?156543.03392*Math.cos(Math.atan(Math.sinh(Math.PI*(1-2*(x.Y0+d/2/x.k)/256))))/x.k:1,Se=x&&x.elev&&x.elev.hi>x.elev.lo?(x.elev.hi-x.elev.lo)/re:0,_t=Se?Math.max(1,Math.min(2.5,140/Se)):2.5,Kt=_t>1.05?"with heights exaggerated "+Math.round(_t*10)/10+"\xD7 so its slopes and benches show":"true to scale";function ne(a,c){let f=Math.floor(a),v=Math.floor(c),b=9,S=9,w=0;for(let L=-1;L<=1;L++)for(let N=-1;N<=1;N++){let P=f+L,F=v+N,U=P+oe(P,F)-a,H=F+oe(F+71,P+13)-c,z=U*U+H*H;z<b?(S=b,b=z,w=oe(P+5,F+3)):z<S&&(S=z)}return[Math.sqrt(b),Math.sqrt(S),w]}let ce=6,$t=(a,c,f)=>{let v=f/ce+a*.025-c*.012+(dn(a*.05+11,c*.05,3)-.5)*1.8,b=(dn(a*.13+3,c*.13+8,4)-.5)*1.3,S=ne(a*.13+b*.5,c*.16)[2]-.5,w=ne(a*.34+9,c*.34+b)[2]-.5;return v+.3*Math.sin(v*2.1+1.3)+b+S*.6+w*.12},Ht=(a,c,f)=>{let v=f/ce+a*.025-c*.012+(dn(a*.05+11,c*.05,3)-.5)*1.8;return v+.3*Math.sin(v*2.1+1.3)+.12*Math.sin(v*4.7)};function Qt(a,c){if(x)return x.elev?x.elev(a,c)/re*_t:0;let f=.6,v=(wt(a+f,c)-wt(a-f,c))/(2*f),b=(wt(a,c+f)-wt(a,c-f))/(2*f),S=Math.hypot(v,b),w=se(.25,1.1,S),L=S>1e-4?-b/S:1,N=S>1e-4?v/S:0,P=a*L+c*N,F=(a*v+c*b)/(S||1),U=(lf(P*.18+mi(a*.04,c*.04)*2,F*.025,3)-.4)*1.6*w,H=wt(a,c),z=Ht(a,c,H),O=Math.floor(z),W=z-O,V=.2+.8*se(.55,.7,oe(O+77,31)*.6+mi(a*.035+O*1.7,c*.035-O*.9)*.7),rt=se(.5,1.25,S)*se(.2,.45,dn(P*.07+O*3.7,F*.05+5,3)),et=(se(.68,.9,W)-W+.29)*ce*.95*rt*V;return H+U*(1-.5*rt)+et+(dn(a*.08+3,c*.08+7,4)-.5)*1.1*(1-.8*rt)+(dn(a*.35,c*.35,3)-.5)*.3*(1-.6*rt)}let Nt=t.emo.length,pe=t.emo.map(a=>/accept/i.test(a[0])?0:/indiff/i.test(a[0])?1:/distrust/i.test(a[0])?2:/aggress/i.test(a[0])?3:4),Le=pe.indexOf(4),me=t.notes.filter(a=>a.e!=null),ke=t.emo.map((a,c)=>eb(a[1],c===Le)),ze=pe.indexOf(1),fn=[];if(ze>=0&&!x){let a=me.filter(b=>b.e===ze),c=a.map((b,S)=>S),f=b=>c[b]===b?b:c[b]=f(c[b]),v=[];for(let b=0;b<a.length;b++)for(let S=b+1;S<a.length;S++)v.push([Math.hypot(a[b].x-a[S].x,a[b].y-a[S].y),b,S]);v.sort((b,S)=>b[0]-S[0]).forEach(([b,S,w])=>{b>95||f(S)===f(w)||(c[f(S)]=f(w),fn.push([a[S].x,a[S].y,a[w].x,a[w].y]))})}let rn=(a,c)=>{let f=0;return fn.forEach(([v,b,S,w])=>{let L=S-v,N=w-b,P=Math.max(0,Math.min(1,((a-v)*L+(c-b)*N)/(L*L+N*N||1))),F=(v+P*L-a)**2+(b+P*N-c)**2;f+=2.4*Math.exp(-F/(2*8*8))}),f};await e("land",0);let Vt={w:150};Vt.h=Math.round(Vt.w*d/h),Vt.a=new Float32Array(Vt.w*Vt.h*(Nt+3));for(let a=0;a<Vt.h;a++,await e("land",.1*a/Vt.h))for(let c=0;c<Vt.w;c++){let f=c/(Vt.w-1)*h,v=a/(Vt.h-1)*d,b=new Float32Array(Nt),S=(a*Vt.w+c)*(Nt+3);me.forEach(W=>{b[W.e]+=Math.exp(-((W.x-f)**2+(W.y-v)**2)/(2*26*26))}),fn.length&&(b[ze]+=rn(f,v));let w=0,L=0;for(let W=0;W<Nt;W++){let V=(b[W]*(W===Le?1.6:1))**2.2;Vt.a[S+W]=V,L+=V,w+=b[W]}for(let W=0;W<Nt;W++)Vt.a[S+W]/=L||1;Vt.a[S+Nt]=se(.04,.5,w),Vt.a[S+Nt+2]=fn.length?se(.9,2,rn(f,v)):0;let N=[...b.keys()].sort((W,V)=>b[V]-b[W]),P=N[0],F=N[1],U=b[P],H=b[F];Vt.a[S+Nt+1]=Math.abs(pe[P]-pe[F])<2||pe[P]===1||pe[F]===1||H<.03?0:se(.22,.42,H/(U+H));let z=-1,O=0;if(me.forEach(W=>{let V=Math.exp(-((W.x-f)**2+(W.y-v)**2)/128);V>O&&(O=V,z=W.e)}),z>=0){let W=se(.25,.7,O)*(1-Vt.a[S+z]);if(W>.001){for(let V=0;V<Nt;V++)Vt.a[S+V]=Vt.a[S+V]*(1-W)+(V===z?W:0);Vt.a[S+Nt+1]*=1-W,z!==ze&&(Vt.a[S+Nt+2]*=1-W),Vt.a[S+Nt]=Math.max(Vt.a[S+Nt],W)}}{let W=Ft(f,v);Vt.a[S+Nt]*=W,Vt.a[S+Nt+1]*=W}}function an(a,c){let f=Math.min(Vt.w-1.001,a/h*(Vt.w-1)),v=Math.min(Vt.h-1.001,c/d*(Vt.h-1)),b=f|0,S=v|0,w=f-b,L=v-S,N=(U,H,z)=>Vt.a[(H*Vt.w+U)*(Nt+3)+z],P=U=>N(b,S,U)*(1-w)*(1-L)+N(b+1,S,U)*w*(1-L)+N(b,S+1,U)*(1-w)*L+N(b+1,S+1,U)*w*L,F=[0,0,0];for(let U=0;U<Nt;U++){let H=P(U);F=[F[0]+ke[U][0]*H,F[1]+ke[U][1]*H,F[2]+ke[U][2]*H]}return[F,P(Nt),P(Nt+1),P(Nt+2)]}let Pn=(a,c)=>{if(x)return 0;let[,f,v,b]=an(a,c);return(1-se(.04,.3,f))*(1-se(.02,.15,Math.max(v,b)))},Xn=(a,c)=>{if(x)return 0;let[,f,v,b]=an(a,c);return(1-se(.3,.8,f))*(1-se(.02,.15,v))*(1-se(.05,.4,b))},Qn=(a,c)=>{let f=Math.min(Vt.w-1,Math.round(a/h*(Vt.w-1))),v=Math.min(Vt.h-1,Math.round(c/d*(Vt.h-1))),b=[];for(let S=0;S<Nt;S++){let w=(L,N)=>Vt.a[(Math.max(0,Math.min(Vt.h-1,N))*Vt.w+Math.max(0,Math.min(Vt.w-1,L)))*(Nt+3)+S];b.push((2*w(f,v)+w(f-1,v)+w(f+1,v)+w(f,v-1)+w(f,v+1))/6)}return b},Q=(a,c)=>{if(x||ze<0)return 0;let[,f,v,b]=an(a,c),S=Qn(a,c),w=S[ze],L=0;S.forEach((F,U)=>{U!==ze&&F>L&&(L=F)});let N=pe.indexOf(0),P=se(.3,.6,f);return se(.12,.28,w)*(1-se(.15,.6,b))*(1-se(.02,.15,v))*(1-se(.9,.98,w)*se(.7,.95,f))*(1-se(.52,.7,L)*P)*(1-(N<0?0:se(.2,.4,S[N]))*P)*se(7,12,ct(a,c))},Un=0;function un(a,c){if(x){if(!x.elev)return 0;let It=0,Gt=0;for(let Ut=-2;Ut<=2;Ut++)for(let _e=-2;_e<=2;_e++){let Me=Math.exp(-(Ut*Ut+_e*_e)/2.4);It+=Me*x.elev(Math.max(0,Math.min(h,a+Ut*.36)),Math.max(0,Math.min(d,c+_e*.36))),Gt+=Me}return It/Gt/re*_t}let f=.6,v=(wt(a+f,c)-wt(a-f,c))/(2*f),b=(wt(a,c+f)-wt(a,c-f))/(2*f),S=Math.hypot(v,b),w=se(.25,1.1,S),L=S>1e-4?-b/S:1,N=S>1e-4?v/S:0,P=a*L+c*N,F=(a*v+c*b)/(S||1),U=(lf(P*.18+mi(a*.04,c*.04)*2,F*.025,3)-.4)*1.6*w,H=wt(a,c),z=$t(a,c,H),O=Math.floor(z),W=z-O,V=.2+.8*se(.55,.7,oe(O+77,31)*.6+mi(a*.035+O*1.7,c*.035-O*.9)*.7),rt=se(.5,1.25,S)*se(.2,.45,dn(a*.07+O*3.7,c*.07+5,3)),et=Pn(a,c),gt=(.8+.2*Ft(a,c))*(1-.92*et)*(1-.8*Q(a,c)),J=(se(.62,.86,W)-W+.29)*ce*1*rt*V*gt,st=a+(dn(a*.3,c*.3,3)-.5)*5,nt=c+(dn(a*.3+50,c*.3,3)-.5)*5,dt=se(.3,1.2,S),xt=ne(st*.24,nt*.24),Lt=ne(st*.6+4,nt*.6),Et=(-(1-se(0,.13,xt[1]-xt[0]))*.3+(xt[2]-.5)*.9-(1-se(0,.14,Lt[1]-Lt[0]))*.05+(Lt[2]-.5)*.16)*dt*gt+(()=>{let It=se(.62,1.05,S)*Ft(a,c)*(1-et)*(1-Q(a,c))*se(.32,.5,dn(a*.045+70,c*.045,2));if(It<.01)return 0;let Gt=(Ut,_e,Me)=>{let Wt=(a*.82+c*.57)/Ut+(dn(a*.05+Me,c*.05,3)-.5)*2.2,Ot=Math.floor((a*-.57+c*.82)/(Ut*2.1)+oe(Math.floor(Wt)+Me,9)*3),we=Math.floor(Wt+oe(Ot,Me)*.5),Fe=Wt+oe(Ot,Me)*.5-we;return(Fe<.84?Fe/.84:1-se(.84,1,Fe))*_e*(.35+.95*oe(we*7+Me,Ot*5))-_e*.4};return(Gt(9.5,6.6,3)+Gt(3.8,1.5,17))*It})()+(lf(st*.07,nt*.07,3)-.45)*2.2*dt+(dn(a*.9,c*.9,4)-.5)*.32*(.25+dt);return Un=J+Et,H+U*.12*(1-.5*rt)+Un*.3+(dn(a*.08+3,c*.08+7,4)-.5)*1.1*(1-.8*rt)+(dn(a*.35,c*.35,3)-.5)*.3*(1-.6*rt)}let tn=x?5:Ee.RS||6,at=tn*(r-1)+1,le=tn*(o-1)+1,ve=nb(t),Pe=ja.has(ve),B=ja.get(ve)||{},T=!B.hGrid&&!t.__ground,ot=!!t.__ground,bt=B.hGrid||new Float32Array(at*le),Rt=1e9,Bt=new Float32Array(at*le),zt=2*(r-1)+1,yt=2*(o-1)+1,At=()=>{let a=new Float32Array(zt*yt);for(let c=0;c<yt;c++)for(let f=0;f<zt;f++)a[c*zt+f]=wt(f/(zt-1)*h,c/(yt-1)*d);return a};if(ot){let a=t.__base,c=At(),f=new Float32Array(at*le),v=(zt-1)/(at-1),b=(yt-1)/(le-1);for(let S=0;S<c.length;S++)c[S]-=a.r[S];for(let S=0;S<le;S++){let w=Math.min(yt-1.001,S*b),L=w|0,N=w-L;for(let P=0;P<at;P++){let F=Math.min(zt-1.001,P*v),U=F|0,H=F-U,z=L*zt+U;f[S*at+P]=a.h[S*at+P]+(c[z]*(1-H)+c[z+1]*H)*(1-N)+(c[z+zt]*(1-H)+c[z+zt+1]*H)*N}}bt=f,B.hGrid=f,B.flow=a.flow}let Yt=Ee.LAND={by:"JavaScript"},K=!x&&n.lander!=="js",Ct=performance.now(),vt=a=>{let c=performance.now();Yt[a]=c-Ct,Ct=c},Xt=0;if(!B.hGrid&&K&&(Object.assign(Yt,await Cp({W:h,H:d,K:Nt,VX:r,VY:o,CX:l,CY:u,MX:at,MY:le,NDW:Y,NDH:ut,EW:Vt.w,EH:Vt.h,EA:Vt.a,NDG:pt,hn:t.hn,HNEU:St,IND:ze,ACC:pe.indexOf(0),KN:$.length},bt,Bt,a=>e("land",.1+.65*a))),Xt=1),!B.hGrid&&!Xt)for(let a=0;a<le;a++,await e("land",.1+.65*a/le))for(let c=0;c<at;c++){let f=un(c/(at-1)*h,a/(le-1)*d);bt[a*at+c]=f,Bt[a*at+c]=Un}vt("heights"),Ee.GL&&Ee.GL({pre:bt});let kt=B.flow||new Float32Array(at*le);if(B.flow=kt,!x&&T){let a=bt.slice(),c=bt,f=h/(at-1),v=12345,b=()=>(v=v*1664525+1013904223>>>0,v/4294967296),S=[],w=3,L=0;for(let U=-w;U<=w;U++)for(let H=-w;H<=w;H++){let z=Math.max(0,w-Math.hypot(H,U));z>0&&(S.push([U*at+H,z]),L+=z)}S.forEach(U=>U[1]/=L);let N=Math.round(at*le*.26);if(K)await Pp(c,a,kt,at,le,S,v,N,U=>e("land",.75+.2*U));else for(let U=0;U<N;U++,U&1023||await e("land",.75+.2*U/N)){let H=5+b()*(at-11),z=5+b()*(le-11),O=0,W=0,V=1,rt=1,et=0;for(let gt=0;gt<70;gt++){let J=H|0,st=z|0,nt=H-J,dt=z-st,xt=st*at+J,Lt=c[xt],Et=c[xt+1],It=c[xt+at],Gt=c[xt+at+1],Ut=(Et-Lt)*(1-dt)+(Gt-It)*dt,_e=(It-Lt)*(1-nt)+(Gt-Et)*nt,Me=Lt*(1-nt)*(1-dt)+Et*nt*(1-dt)+It*(1-nt)*dt+Gt*nt*dt;O=O*.25-Ut*.75,W=W*.25-_e*.75;let Wt=Math.hypot(O,W);if(Wt<1e-6||(O/=Wt,W/=Wt,H+=O,z+=W,H<5||z<5||H>at-6||z>le-6))break;let Ot=H|0,we=z|0,Fe=H-Ot,je=z-we,Te=we*at+Ot,De=c[Te]*(1-Fe)*(1-je)+c[Te+1]*Fe*(1-je)+c[Te+at]*(1-Fe)*je+c[Te+at+1]*Fe*je-Me,We=Math.max(-De,.01)*V*rt*3.2;if(kt[xt]+=rt,et>We||De>0){let cn=De>0?Math.min(De,et):(et-We)*.25;et-=cn,c[xt]+=cn*(1-nt)*(1-dt),c[xt+1]+=cn*nt*(1-dt),c[xt+at]+=cn*(1-nt)*dt,c[xt+at+1]+=cn*nt*dt}else{let cn=Math.min((We-et)*.22,-De);for(let[ni,yi]of S){let Nn=2.6+(c[xt+ni]-a[xt+ni]);c[xt+ni]-=cn*yi*Math.max(0,Math.min(1,Nn))}et+=cn}V=Math.sqrt(Math.max(.05,V*V-De*3)),V>3&&(V=3),rt*=.975}}vt("weather");let P=new Float32Array(c.length),F=new Float32Array(c.length);for(let U=0;U<c.length;U++)P[U]=c[U]-a[U];for(let U=0;U<3;U++,await e("land",.96))if(K)Ip(P,F,at,le);else{for(let H=0;H<le;H++)for(let z=0;z<at;z++){let O=H*at+z,W=z>1?2:z,V=z<at-2?2:at-1-z;F[O]=(P[O-W]+2*P[O-(W&&1)]+3*P[O]+2*P[O+(V&&1)]+P[O+V])/9}for(let H=0;H<le;H++)for(let z=0;z<at;z++){let O=H*at+z,W=H>1?2:H,V=H<le-2?2:le-1-H;P[O]=(F[O-W*at]+2*F[O-(W&&1)*at]+3*F[O]+2*F[O+(V&&1)*at]+F[O+V*at])/9}}for(let U=0;U<c.length;U++)c[U]=a[U]+P[U]*1.15+Bt[U]*.85*(1-Math.min(.6,kt[U]/60))}if(!x&&T){let c=new Float32Array(bt.length),f=new Float32Array(bt.length);for(let v=0;v<2;v++,await e("land",.98)){if(K)Lp(bt,c,f,at,le,6);else{for(let b=0;b<le;b++)for(let S=0;S<at;S++){let w=0;for(let L=-6;L<=6;L++)w+=bt[b*at+Math.max(0,Math.min(at-1,S+L))];c[b*at+S]=w/(2*6+1)}for(let b=0;b<le;b++)for(let S=0;S<at;S++){let w=0;for(let L=-6;L<=6;L++)w+=c[Math.max(0,Math.min(le-1,b+L))*at+S];f[b*at+S]=w/(2*6+1)}}for(let b=0;b<bt.length;b++){let S=bt[b]-f[b];S>1.5&&(bt[b]=f[b]+1.5+(S-1.5)*.3)}}}vt("smooth"),Ee.GL&&Ee.GL({hGrid:bt,FLOW:kt,raw:Bt});let qt=(a,c)=>kt[Math.min(le-1,Math.round(c/d*(le-1)))*at+Math.min(at-1,Math.round(a/h*(at-1)))];for(let a=0;a<bt.length;a++)bt[a]<Rt&&(Rt=bt[a]);if(B.hGrid=bt,ot)t.__land({hGrid:bt,EF:Vt});else{B.raw||(B.raw=At());for(let a of[...ja.keys()])a!==ve&&ja.delete(a);ja.set(ve,B)}let te=Rt-7;function Tt(a,c){let f=Math.max(0,Math.min(at-1.001,a/h*(at-1))),v=Math.max(0,Math.min(le-1.001,c/d*(le-1))),b=f|0,S=v|0,w=f-b,L=v-S,N=(P,F)=>bt[F*at+P];return N(b,S)*(1-w)*(1-L)+N(b+1,S)*w*(1-L)+N(b,S+1)*(1-w)*L+N(b+1,S+1)*w*L}await e("paint",0);let Mt=x?4096:Ee.TW||4096,jt=Math.round(Mt*d/h),Ae=t.__into||null,Zt=Ae?Ae.tcv:B.tcv||document.createElement("canvas");!Ae&&!B.tcv&&(Zt.width=Mt,Zt.height=jt);let He=x?null:Ae?Ae.ncv:B.ncv||document.createElement("canvas");He&&!Ae&&!B.ncv&&(He.width=Mt,He.height=jt);let ln=x?null:Ae?Ae.mcv:B.mcv||document.createElement("canvas");ln&&!Ae&&!B.mcv&&(ln.width=Mt,ln.height=jt);let ci=tn,es=Math.floor((at-1)/ci)+1,ns=Math.floor((le-1)/ci)+1,Qr=B.hao||new Float32Array(es*ns);if(!x&&!B.hao)for(let a=0;a<ns;a++,await e("paint",.03*a/ns))for(let c=0;c<es;c++){let f=Math.min(h,c*ci/(at-1)*h),v=Math.min(d,a*ci/(le-1)*d),b=Tt(f,v),S=0;for(let w=0;w<8;w++){let L=w*Math.PI/4+.3,N=Math.cos(L),P=Math.sin(L),F=0;for(let U of[1.5,3,5,8,12,17,24]){let H=f+N*U,z=v+P*U;if(H<0||z<0||H>h||z>d)break;F=Math.max(F,(Tt(H,z)-b)/U)}S+=F/Math.sqrt(1+F*F)}Qr[a*es+c]=S/8}x||(B.hao=Qr);let Ml=(a,c)=>{let f=Math.max(0,Math.min(es-1.001,a/h*(at-1)/ci)),v=Math.max(0,Math.min(ns-1.001,c/d*(le-1)/ci)),b=f|0,S=v|0,w=f-b,L=v-S,N=(P,F)=>Qr[F*es+P];return N(b,S)*(1-w)*(1-L)+N(b+1,S)*w*(1-L)+N(b,S+1)*(1-w)*L+N(b+1,S+1)*w*L};async function Qa(a,c,f){c=c||[[0,0,Mt,jt]],f=f||{};let v=Zt.getContext("2d"),b=f.img||(f.img=v.createImageData(Mt,jt)),S=b.data,w=a&&a.data,L=He?f.DT||(f.DT=new Float32Array(Mt*jt)):null,N=He?f.RW||(f.RW=new Uint8Array(Mt*jt)):null,P=f.SWA||(f.SWA=new Uint8Array(Mt*jt)),F=f.EMA||(f.EMA=new Uint8Array(Mt*jt)),U=[98,108,62],H=[140,134,86],z=[124,96,66],O=[86,68,50],W=[122,118,112],V=[168,160,148],rt=Ut=>.3*Ut[0]+.59*Ut[1]+.11*Ut[2],et=[184,170,150],gt=[176,144,126],J=[150,146,140],st=[158,156,108],nt=[104,96,88],dt=[150,138,94],xt=[100,112,64],Lt=[66,80,50],Et=[142,98,70],It=[100,74,56],Gt=[170,156,138];for(let Ut of c)for(let _e=Ut[1];_e<Ut[3];_e++,await e("paint",.03+.9*_e/jt))for(let Me=Ut[0];Me<Ut[2];Me++){let Wt=Me/(Mt-1)*h,Ot=_e/(jt-1)*d,we=h/Mt*1.5,Fe=Tt(Wt,Ot),je=(Tt(Wt+we,Ot)-Tt(Wt-we,Ot))/(2*we),Te=(Tt(Wt,Ot+we)-Tt(Wt,Ot-we))/(2*we),De=Math.hypot(je,Te),We=x?we:.55,cn=(Tt(Wt+We,Ot)-Tt(Wt-We,Ot))/(2*We),ni=(Tt(Wt,Ot+We)-Tt(Wt,Ot-We))/(2*We),yi=Math.hypot(cn,ni),Nn=Math.min(1,qt(Wt,Ot)/26),Kn=Tt(Wt+3*we,Ot)+Tt(Wt-3*we,Ot)+Tt(Wt,Ot+3*we)+Tt(Wt,Ot-3*we)-4*Fe,Wi=dn(Wt*.08,Ot*.08,4),Fr=mi(Wt*1.7,Ot*1.7),ls=oe(Me,_e),fa=dn(Wt*.05+9,Ot*.05,4),Mo=se(.55,1.15,yi+(Wi-.5)*.5)*(1-Nn*.45),fp=Q(Wt,Ot),bo=Math.max(Xn(Wt,Ot),fp),pp=x?1:Ft(Wt,Ot)*(1-bo),As=Mo*pp,Iu=(1-.6*bo)*Math.min(1,se(.25,.55,yi+Nn*.2+(Wi-.5)*.6)*(1-As)+Mo*(1-pp)*.85),[Lu,mp,Ur,Nu]=an(Wt,Ot);x&&(Ur=0);let or,zl,So,gp=0,Du=0;if(x)or=Fn(U,H,se(.35,.75,fa)),zl=Fn(z,O,se(-.2,-.9,Fe/_)*.8),So=Fn(W,V,Fr*.7).map(wn=>wn*(.92+.08*mi(Wt*.6,Ot*.6)));else{let wn=Math.max(As,Ur),Rs=Math.min(1,Iu+se(-.4,-1,Fe/_)*.5*(1-.75*bo)*(1-As));if(So=zl=or=[0,0,0],wn>.003){let lr=De>1e-4?-Te/De:1,Cs=De>1e-4?je/De:0,Or=Wt*lr+Ot*Cs,wo=(Wt*je+Ot*Te)/(De||1),pa=$t(Wt,Ot,wt(Wt,Ot)),Br=pa*3,Xi=Math.floor(pa),_p=Br-Math.floor(Br),yp=oe(Xi+300,17),Ug=se(.45,.6,pa-Xi)*(1-se(.9,.97,pa-Xi)),Og=yp<.42?Fn(et,J,oe(Xi+9,4)*.5):yp<.75?Fn(gt,et,oe(Xi+2,8)*.6):Fn(J,gt,oe(Xi+5,1)*.4),vp=se(.78,.98,_p),Mp=1-se(0,.07,_p),[Bg,kg]=ne(Wt*.4+Br*.2,Ot*.4+Br*.6),Uu=1-se(.015,.09,kg-Bg),bp=(1-se(0,.06,Math.abs(Math.sin(Or*.55+(mi(Wt*.2,Ot*.2)-.5)*4))))*se(.55,.75,oe(Xi+40,2)),Hg=se(.62,.72,dn(Wt*.22+40,Ot*.22,3))*(1-Uu)*.4,zg=0,Sp=dn(Wt*2.2,Ot*2.2,3)-.5;So=Fn(Fn(Og,st,Hg),nt,Math.max(zg,Uu*.2,bp*.15,vp*.2,Ug*.22)).map(Gg=>Gg*(1+Sp*.1)*(1+Mp*.04)),gp=(-.32*vp+.08*Mp-.45*Uu-.25*bp+.36*Sp)*.08}if(Rs>.003&&As<.997){let[lr,,Cs]=ne(Wt*1.6,Ot*1.6),Or=se(.3,.16,lr)*se(.62,.75,Cs);zl=Fn(Fn(Et,It,se(-.2,-.9,Fe/_)*.8+(mi(Wt*.3,Ot*.3)-.5)*.5),Gt.map(wo=>wo*(.8+.25*Cs)),0)}if(Rs<.997&&As<.997){let lr=mi(Wt*6.5,Ot*6.5)*.65+mi(Wt*13.1,Ot*13.1)*.35,Cs=dn(Wt*.6+7,Ot*.6-3,2);or=Fn(Fn(xt,dt,se(.3,.7,fa)),Lt,se(.55,.85,Cs)*.3).map(Xi=>Xi*(.94+.12*lr)),Du+=(.06*(lr-.5)+.08*(Cs-.5))*(1-Rs);let Or=mi(Wt*22+mi(Wt*3,Ot*3)*2,Ot*5.5)-.5,wo=se(.62,.74,dn(Wt*.18-13,Ot*.18+5,3))*(1-se(.4,.75,fa)),pa=se(.5,.72,dn(Wt*.035+21,Ot*.035-4,3)),Br=se(.55,.8,oe(Me*3+1,_e*7+2));or=Fn(or.map(Xi=>Xi*(1+Or*.14)),Fn(Et,Gt,.35+Br*.35),wo*.7),or=Fn(or,[92,78,58],pa*.35*(.6+.4*mi(Wt*2.5,Ot*2.5))),Du+=(Or*.05+Br*wo*.08)*(1-Rs)}}let Fu=(_e*Mt+Me)*4,ii=w?[w[Fu],w[Fu+1],w[Fu+2]]:Fn(Fn(or,zl,Iu+se(-.4,-1,Fe/_)*.5*(1-.75*bo)*(1-As)),So,As),Dg=w?1:x?.93+.14*ls:.96+.08*ls;ii=ii.map(wn=>wn*Dg);let Eo=Math.max(-.28,Math.min(.18,-Kn*(x?.5:.11)));if(!x){Eo=Math.max(-.3,Eo*.5-Ml(Wt,Ot)*.12);let wn=Tt(Wt+we,Ot)+Tt(Wt-we,Ot)+Tt(Wt,Ot+we)+Tt(Wt,Ot-we)-4*Fe;Eo+=Math.min(.1,Math.max(0,-wn-.02)*.6)*se(.15,.5,De)}if(ii=ii.map(wn=>wn*(1+Eo)),x){let wn=(Tt(Wt+we,Ot)-Tt(Wt-we,Ot))/(2*we),Rs=(Tt(Wt,Ot+we)-Tt(Wt,Ot-we))/(2*we),lr=Math.hypot(wn,Rs,1),Cs=((wn+Rs)*.7071+1)*.7071/lr/.7071-1;ii=ii.map(Or=>Math.min(255,Or*(1+Math.max(-.2,Math.min(.12,Cs*.3)))))}Ur>.01&&(ii=Fn(ii,So.map(wn=>wn*(1+Eo)),Ur*.85));let xp=rt(ii),Fg=rt(Lu)||1;if(ii=Fn(ii,x?Lu:Lu.map(wn=>Math.min(255,wn*xp/Fg*1.05)),(x?t.plain?0:.42:m)*mp*(1-Ur)),Nu>.01&&!(x&&t.plain)){let wn=Math.max(.72,Math.min(1.12,.45+.55*xp/122));ii=Fn(ii,ke[ze].map(Rs=>Rs*wn),.8*Nu)}let Gl=(_e*Mt+Me)*4;if(S[Gl]=ii[0],S[Gl+1]=ii[1],S[Gl+2]=ii[2],S[Gl+3]=255,L){let wn=Math.max(As,Ur);L[_e*Mt+Me]=Du*(1-wn)+gp*wn,N[_e*Mt+Me]=wn*255,P[_e*Mt+Me]=255*Math.min(1,Iu+se(-.4,-1,Fe/_)*.5*(1-.75*bo)*(1-As)),F[_e*Mt+Me]=255*Math.min(1,Math.max(mp*(1-Ur)*(1-.5*fp),Nu))}}if(c.forEach(Ut=>v.putImageData(b,0,0,Ut[0],Ut[1],Ut[2]-Ut[0],Ut[3]-Ut[1])),L){let Ut=He.getContext("2d"),_e=f.ni||(f.ni=Ut.createImageData(Mt,jt)),Me=_e.data,Wt=.5/(h/Mt),Ot=c.map(Te=>[Te[0]?Te[0]+1:0,Te[1]?Te[1]+1:0,Te[2]<Mt?Te[2]-1:Mt,Te[3]<jt?Te[3]-1:jt]);for(let Te of Ot)for(let De=Te[1];De<Te[3];De++,await e("paint",.93+.05*De/jt))for(let We=Te[0];We<Te[2];We++){let cn=L[De*Mt+Math.max(0,We-1)],ni=L[De*Mt+Math.min(Mt-1,We+1)],yi=L[Math.max(0,De-1)*Mt+We],Nn=L[Math.min(jt-1,De+1)*Mt+We],Kn=-(ni-cn)/2*Wt,Wi=(Nn-yi)/2*Wt,Fr=Math.hypot(Kn,Wi,1),ls=(De*Mt+We)*4;Me[ls]=(Kn/Fr*.5+.5)*255,Me[ls+1]=(Wi/Fr*.5+.5)*255,Me[ls+2]=(1/Fr*.5+.5)*255,Me[ls+3]=255}Ot.forEach(Te=>Ut.putImageData(_e,0,0,Te[0],Te[1],Te[2]-Te[0],Te[3]-Te[1]));let we=ln.getContext("2d"),Fe=f.mi||(f.mi=we.createImageData(Mt,jt)),je=Fe.data;for(let Te of c)for(let De=Te[1];De<Te[3];De++)for(let We=Te[0];We<Te[2];We++){let cn=De*Mt+We;je[4*cn]=N[cn],je[4*cn+1]=P[cn],je[4*cn+2]=F[cn],je[4*cn+3]=255}c.forEach(Te=>we.putImageData(Fe,0,0,Te[0],Te[1],Te[2]-Te[0],Te[3]-Te[1]))}}function qs(a){let c=!a||!a.hGrid||a.hGrid.length!==bt.length||!a.EF,f=new Float32Array((at+1)*(le+1)),v=Nt+3,b=Vt.w,S=Vt.h,w=!c&&a.EF.a&&a.EF.a.length===Vt.a.length;if(!c)for(let z=0;z<le;z++)for(let O=0;O<at;O++){let W=z*at+O,V=Math.abs(bt[W]-a.hGrid[W])>.12?1:0;if(!V)if(!w)V=1;else{let rt=(Math.round(z/(le-1)*(S-1))*b+Math.round(O/(at-1)*(b-1)))*v;for(let et=0;et<v;et++)if(Math.abs(Vt.a[rt+et]-a.EF.a[rt+et])>.02){V=1;break}}f[(z+1)*(at+1)+O+1]=V+f[z*(at+1)+O+1]+f[(z+1)*(at+1)+O]-f[z*(at+1)+O]}let L=(z,O,W,V)=>f[(V+1)*(at+1)+W+1]-f[O*(at+1)+W+1]-f[(V+1)*(at+1)+z]+f[O*(at+1)+z],N=48,P=26,F=[],U=z=>Math.max(0,Math.min(at-1,Math.floor(z/h*(at-1)))),H=z=>Math.max(0,Math.min(le-1,Math.floor(z/d*(le-1))));for(let z=0;z<jt;z+=N)for(let O=0;O<Mt;O+=N){let W=O/(Mt-1)*h-P,V=Math.min(Mt,O+N)/(Mt-1)*h+P,rt=z/(jt-1)*d-P,et=Math.min(jt,z+N)/(jt-1)*d+P;if(!c&&L(U(W),H(rt),Math.min(at-1,U(V)+1),Math.min(le-1,H(et)+1))<=0)continue;let gt=[Math.max(0,O-2),Math.max(0,z-2),Math.min(Mt,O+N+2),Math.min(jt,z+N+2)];gt.k=O+","+z,gt.x=(O+N/2)/(Mt-1)*h,gt.y=(z+N/2)/(jt-1)*d,F.push(gt)}return F}let bl=null,$h={};if(Ae||!B.tcv){let a=0,c=Ee.PAINT={by:"JavaScript"};if(!x&&n.painter!=="js")try{Object.assign(c,await Np({TW:Mt,TH:jt,W:h,H:d,K:Nt,VX:r,VY:o,MX:at,MY:le,AOW:es,AOH:ns,NDW:Y,NDH:ut,EF:Vt,hGrid:bt,FLOW:kt,HAO:Qr,NDG:pt,hn:t.hn,HNEU:St,IND:ze,ACC:pe.indexOf(0),KN:$.length,EMOC:ke,tcv:Zt,ncv:He,mcv:ln,hash:oe},f=>e("paint",.03+.97*f)),{by:"graphics chip"}),a=1}catch(f){let v=String(f&&f.message||f);if(v==="stopped"||v==="lost")throw f;c.why=v}if(!a)throw new Error("the graphics chip could not paint the ground: "+c.why);n.grab&&await n.grab({tcv:Zt,ncv:He,mcv:ln,js:()=>Qa(null)})}if(await e("scene",0),Ae||(B.tcv=Zt,He&&(B.ncv=He,B.mcv=ln)),ot)return{hGrid:bt,EF:Vt};function jh(){if(!x)return;if(B.placed){D.style.display="";return}let a=h/x.k,c=Math.max(1,Math.min(18,Math.round(Math.log2(Mt*1.3/a)))),f,v,b,S,w=()=>{let H=2**c;f=Math.floor(x.X0*H/256),v=Math.floor((x.X0+a)*H/256),b=Math.floor(x.Y0*H/256),S=Math.floor((x.Y0+d/x.k)*H/256)};for(w();(v-f+1)*(S-b+1)>64&&c>1;)c--,w();let L=2**c,N=Mt/(a*L),P=jt/(d/x.k*L),F=(H,z)=>new Promise(O=>{let W=document.createElement("canvas");W.width=Mt,W.height=jt;let V=W.getContext("2d");z&&(V.fillStyle="#c9c4b8",V.fillRect(0,0,Mt,jt));let rt=(v-f+1)*(S-b+1),et=0,gt=()=>{--rt===0&&O(et?W:null)};setTimeout(()=>{rt=1,gt()},2e4);for(let J=f;J<=v;J++)for(let st=b;st<=S;st++){let nt=new Image;nt.crossOrigin="anonymous",nt.onload=()=>{try{V.drawImage(nt,(J*256-x.X0*L)*N,(st*256-x.Y0*L)*P,256*N+1,256*P+1),et++}catch{}gt()},nt.onerror=gt,nt.src=H.replace("{z}",c).replace("{y}",st).replace("{x}",J)}}),U="https://server.arcgisonline.com/ArcGIS/rest/services/";Promise.all([F(U+"World_Imagery/MapServer/tile/{z}/{y}/{x}",1),F(U+"Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}"),F(U+"Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}")]).then(([H,z,O])=>{if(!Li)return;let W=null;try{W=H&&H.getContext("2d").getImageData(0,0,Mt,jt)}catch{W=null}W&&Qa(W);let V=Zt.getContext("2d");(t.plain||window.gsmNoRef?[]:[z,O]).forEach(rt=>{if(rt)try{V.drawImage(rt,0,0)}catch{}}),(t.plain?[]:x.areas||[]).forEach(rt=>{if(!rt.pts||rt.pts.length<3)return;V.beginPath(),rt.pts.forEach((gt,J)=>V[J?"lineTo":"moveTo"](gt[0]/h*Mt,gt[1]/d*jt)),V.closePath();let et=rt.e==null?[255,255,255]:ke[rt.e];V.fillStyle=`rgba(${et.map(gt=>gt|0).join(",")},0.5)`,V.fill(),V.lineJoin="round",V.lineWidth=10,V.strokeStyle="rgba(255,255,255,0.9)",V.stroke(),V.lineWidth=5,V.strokeStyle=`rgb(${et.map(gt=>gt*.7|0).join(",")})`,V.stroke()}),W&&(B.placed=1,D.style.display=""),mn.needsUpdate=!0,Je=!0})}let ie=new qh({antialias:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"});Ee.R=ie;let ta=()=>{let a=ie.getContext();a.readPixels(0,0,1,1,a.RGBA,a.UNSIGNED_BYTE,new Uint8Array(4))};ie.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),ie.shadowMap.enabled=!0,ie.shadowMap.type=x?qr:th,ie.outputColorSpace=en,ie.toneMapping=ol,ie.toneMappingExposure=1.5;let ea=Math.min(2,window.devicePixelRatio||1);ie.domElement.addEventListener("webglcontextlost",()=>{Li&&Ee.lost&&Ee.lost()}),p.insertBefore(ie.domElement,E),R.remove();let ge=new Ba;ge.background=new Ce("#ffffff");let de=new di(30,1.6,1,5e3),Oe=new Jh(de,ie.domElement);Oe.enableDamping=!0,Oe.maxPolarAngle=Math.PI*.47,Oe.minDistance=120,Oe.maxDistance=1400;let Er=new za(16777215,16777215,1);Er.color.setRGB(1.05,1.2,1.44),Er.groundColor.setRGB(.16,.12,.08),ge.add(Er);let na=new X(-290,215,-175),Sl=a=>{let c=new Ga(16773340,4.1);return c.position.copy(na),c.castShadow=!0,c.shadow.mapSize.set(a,a),c.shadow.bias=-4e-4,c.shadow.normalBias=.14,Object.assign(c.shadow.camera,{left:-260,right:260,top:200,bottom:-200,near:10,far:900}),ge.add(c),c},ia=Sl(n.shadow);ia.shadow.autoUpdate=!1,ia.shadow.needsUpdate=!0;let xs=!0,A=Sl(n.shadow),j=new za(14673646,11569768,.24),ft=new Ga(16777215,1);A.shadow.autoUpdate=!1,ge.add(j),ft.castShadow=!0,ft.shadow.mapSize.set(2048,2048),Object.assign(ft.shadow.camera,{left:-230,right:230,top:230,bottom:-230,near:10,far:1e3}),ft.shadow.bias=-8e-4,ft.shadow.normalBias=.35,ge.add(ft);let lt=a=>{ia.visible=Er.visible=!a,A.visible=j.visible=ft.visible=!!a};lt(!1);let ht={n:{value:1e5},f:{value:2e5}},ee=!0,he=()=>{if(!x&&ee)ht.n.value=1e5,ht.f.value=2e5;else if(!x){let a=de.position.distanceTo(Oe.target);ht.n.value=a*.9,ht.f.value=a*1.5}ie.render(ge,de)},Pt=a=>a-h/2,Dt=a=>a-d/2,ye={value:0},Ne=a=>{a.uniforms.uMz=ye,a.vertexShader=`attribute float dh; attribute vec3 nn; uniform float uMz;
`+a.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
if (uMz > 0.0) objectNormal = normalize(mix(objectNormal, nn, uMz));`).replace("#include <begin_vertex>",`#include <begin_vertex>
if (uMz > 0.0) transformed.y += dh * uMz;`)},Ge=a=>(a.onBeforeCompile=Ne,a),Jt=new Gs(h,d,at-1,le-1);Jt.rotateX(-Math.PI/2);let Ve=Jt.attributes.position;for(let a=0;a<at*le;a++)Ve.setY(a,bt[a]);Jt.computeVertexNormals();let mn=new Ri(Zt);mn.colorSpace=en,mn.anisotropy=8;let Ze=new sn({map:mn,roughness:.95});if(He){let a=new Ri(He);a.anisotropy=8,Ze.normalMap=a,Ze.normalScale.set(1,1)}await e("bounce",0);let Qe=null;if(ln){let a=es,c=ns,f=document.createElement("canvas");f.width=a,f.height=c;let v=f.getContext("2d");v.imageSmoothingQuality="high",v.drawImage(Zt,0,0,a,c);let b=v.getImageData(0,0,a,c).data,S=new Float32Array(a*c),w=new Float32Array(a*c*3),L=h/(a-1),N=d/(c-1);for(let et=0;et<c;et++)for(let gt=0;gt<a;gt++)S[et*a+gt]=Tt(gt*L,et*N);let P=Math.hypot(290,175),F=-290/P,U=-175/P,H=215/P,z=Math.hypot(290,215,175),O=(et,gt)=>{let J=Math.round(et/L),st=Math.round(gt/N);return J<0||st<0||J>=a||st>=c?-1:st*a+J};for(let et=0;et<c;et++)for(let gt=0;gt<a;gt++){let J=et*a+gt,st=gt*L,nt=et*N,dt=1;for(let Ut=2;Ut<110;Ut+=1.5){let _e=O(st+F*Ut,nt+U*Ut);if(_e<0)break;if(S[_e]>S[J]+H*Ut+.6){dt=0;break}}let xt=(S[et*a+Math.min(a-1,gt+1)]-S[et*a+Math.max(0,gt-1)])/(2*L),Lt=(S[Math.min(c-1,et+1)*a+gt]-S[Math.max(0,et-1)*a+gt])/(2*N),Et=Math.hypot(xt,1,Lt),It=Math.max(0,(xt*290+215+Lt*175)/z/Et),Gt=[4.1*It*dt+1.2,3.85*It*dt+1.25,3.4*It*dt+1.35];for(let Ut=0;Ut<3;Ut++)w[J*3+Ut]=Gt[Ut]*Math.pow(b[J*4+Ut]/255,2.2)/Math.PI}let W=new Float32Array(a*c*4),V=20;for(let et=0;et<c;et++,await e("bounce",et/c))for(let gt=0;gt<a;gt++){let J=et*a+gt,st=((c-1-et)*a+gt)*4;W[st+3]=1;for(let nt=0;nt<V;nt++){let dt=(nt+oe(gt,et))/V*6.28318,xt=Math.cos(dt),Lt=Math.sin(dt),Et=0;for(let It=1.6;It<90;It*=1.16){let Gt=O(gt*L+xt*It,et*N+Lt*It);if(Gt<0)break;let Ut=(S[Gt]-S[J])/It;if(Ut<=0)continue;let _e=Ut*Ut/(1+Ut*Ut);if(_e>Et){let Me=.5*(_e-Et)*6.28318/V;for(let Wt=0;Wt<3;Wt++)W[st+Wt]+=w[Gt*3+Wt]*Me;Et=_e}}}}let rt=new Float32Array(W.length);for(let et=0;et<c;et++)for(let gt=0;gt<a;gt++)for(let J=0;J<4;J++){let st=0,nt=0;for(let dt=-1;dt<=1;dt++)for(let xt=-1;xt<=1;xt++){let Lt=gt+xt,Et=et+dt;Lt<0||Et<0||Lt>=a||Et>=c||(st+=W[(Et*a+Lt)*4+J],nt++)}rt[(et*a+gt)*4+J]=st/nt}Qe=new Vr(rt,a,c,Ii,pi),Qe.minFilter=Qe.magFilter=Jn,Qe.needsUpdate=!0}let An={};if(["cliff","slab","soil","grass","talus"].forEach(a=>{let c=new $n(Ee.TEX[a]);c.wrapS=c.wrapT=Ia,c.colorSpace=en,c.anisotropy=8,c.needsUpdate=!0,An[a]=c}),ln){let a=new Ri(ln);Ze.userData.mt=a,Ze.onBeforeCompile=c=>{Ne(c),c.uniforms.rockMask={value:a},c.uniforms.bncM={value:Qe},["cliff","slab","soil","grass","talus"].forEach(f=>{c.uniforms["p_"+f]={value:An[f]}}),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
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
{ float hz = clamp((length(vViewPosition) - hazeN) / max(1.0, hazeF - hazeN), 0.0, 1.0); gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.86, 0.89, 0.93), hz * 0.2); }`).replace("uniform sampler2D rockMask;","uniform sampler2D rockMask; uniform float hazeN; uniform float hazeF;"),c.uniforms.hazeN=ht.n,c.uniforms.hazeF=ht.f}}let xe=Jt.index,qn=(()=>{let a=tn%2?tn===3?3:1:2,c=[];if(a===1)return xe;for(let f=0;f+a<le;f+=a)for(let v=0;v+a<at;v+=a){let b=f*at+v,S=b+a*at,w=b+a,L=S+a;c.push(b,S,w,S,L,w)}return new fi(new Uint32Array(c),1)})(),Ye=new be(Jt,Ze);Ye.customDepthMaterial=Ge(new Ha({side:kn})),Ye.castShadow=Ye.receiveShadow=!0,Ye.userData.fix=1,ge.add(Ye);let Vn=null,In=null;if(I){let a=window.gsmNoRef?null:g.ref,c=document.createElement("canvas");c.width=a?a.width:1600,c.height=a?a.height:Math.round(1600*d/h);let f=c.getContext("2d");if(a)try{f.drawImage(a,0,0)}catch{}try{let S=f.getImageData(0,0,c.width,c.height).data,w=new Uint8Array(c.width*c.height),L=0;for(let N=0;N<w.length;N++)w[N]=S[4*N+3],w[N]>60&&(L=1);L&&(Vn={A:w,w:c.width,h:c.height})}catch{}(g.areas||[]).forEach(S=>{if(!S.pts||S.pts.length<3)return;let w=c.width/h,L=c.height/d;f.beginPath(),S.pts.forEach((P,F)=>f[F?"lineTo":"moveTo"](P[0]*w,P[1]*L)),f.closePath();let N=S.e==null?[255,255,255]:ke[S.e];f.lineJoin="round",f.lineWidth=6,f.strokeStyle="rgba(255,255,255,0.9)",f.stroke(),f.lineWidth=3,f.strokeStyle=`rgb(${N.map(P=>P*.7|0).join(",")})`,f.setLineDash([10,6]),f.stroke(),f.setLineDash([])});let v=new Ri(c);v.colorSpace=en,v.anisotropy=8;let b=new be(Jt,Ge(new sn({map:v,transparent:!0,roughness:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4})));b.renderOrder=1,b.receiveShadow=!0,ge.add(b),In=b,D.textContent="Roads and place names \xA9 Esri, HERE, Garmin, \xA9 OpenStreetMap contributors, and the GIS User Community \xB7 Powered by Esri",a&&(D.style.display="")}let wr=[],hi=(a,c)=>{if(!Vn)return 0;let f=Math.max(0,Math.min(Vn.w-1,Math.round(a/h*(Vn.w-1)))),v=Math.max(0,Math.min(Vn.h-1,Math.round(c/d*(Vn.h-1))));return Vn.A[v*Vn.w+f]/255},is=[],Ke=[];if(!x){await e("plants",0);let a=[],c=[],f=2,v=[];(t.routes||[]).forEach(w=>w.pts.forEach((L,N)=>{N%3===0&&v.push(L)}));for(let w=3;w<d-3;w+=f,await e("plants",.4*w/d))for(let L=3;L<h-3;L+=f){let N=L+(oe(L*7|0,w*13|0)-.5)*f,P=w+(oe(w*11|0,L*5|0)-.5)*f,[,F,U,H]=an(N,P);if(U>.03||H>.03||Vn&&Math.max(hi(N,P),hi(N+1.5,P),hi(N-1.5,P),hi(N,P+1.5),hi(N,P-1.5))>.2)continue;let z=1e9;for(let xt of t.notes||[]){let Lt=Math.hypot(xt.x-N,xt.y-P);Lt<z&&(z=Lt)}let O=0;if(F>.34||Math.hypot(N-t.GOAL.x,P-t.GOAL.y)<24||Math.hypot(N-t.START.x,P-t.START.y)<12||v.some(xt=>Math.hypot(xt[0]-N,xt[1]-P)<7))continue;let W=.8,V=Math.hypot(Qt(N+W,P)-Qt(N-W,P),Qt(N,P+W)-Qt(N,P-W))/(2*W),rt=2.4,et=Math.hypot(wt(N+rt,P)-wt(N-rt,P),wt(N,P+rt)-wt(N,P-rt))/(2*rt),gt=V>.55;if(gt&&et>1.35)continue;let J=gt?1-se(.55,1,et):1,st=dn(N*.035+21,P*.035-4,3),nt=oe(N*31|0,P*17|0),dt=Math.max(1-se(.04,.34,F),O);nt<Math.min(.95,se(.28,.58,st)*1.05+.16+.42*se(.46,.6,dn(N*.075+80,P*.075+33,3)))*dt*(gt?J*.85:1)?a.push([N,P,.75+.5*oe(P*3|0,N*9|0),oe(N|0,P*29|0)]):nt>1-(.16+se(.3,.6,st)*.12)*dt*(gt?.35+.65*J:1)?a.push([N,P,.4+.25*oe(N*5|0,P*3|0),oe(P*7|0,N|0)]):nt>1-.85*dt*(1-.6*se(.55,.75,st))&&c.push([N,P,.95+.55*oe(N*3|0,P*19|0),oe(P*23|0,N*3|0)])}for(let w=0;w<85e3;w++,w&255||await e("plants",.4+.3*w/85e3)){let L=2+oe(w,1201)*(h-4),N=2+oe(w,1213)*(d-4),[,P,F,U]=an(L,N),H=Q(L,N)>.55&&U<.3;if(F>.03||!H&&(P>.34||U>.03)||oe(w,1217)>(H?.8:1-se(.1,.34,P))*(.35+.65*se(.36,.52,dn(L*.06+14,N*.06+3,3)))||Math.hypot(L-t.GOAL.x,N-t.GOAL.y)<24||Math.hypot(L-t.START.x,N-t.START.y)<12||v.some(W=>Math.hypot(W[0]-L,W[1]-N)<7)||Vn&&hi(L,N)>.2)continue;let z=1.6;Math.hypot(Tt(L+z,N)-Tt(L-z,N),Tt(L,N+z)-Tt(L,N-z))/(2*z)>(H?2.3:1.5)||c.push([L,N,.7+.6*oe(w,1223),oe(w,1229)])}{let w=(L,N,P)=>{if(!(N<1))return;let F=0;L.forEach((U,H)=>{oe(H,P)<N&&(L[F++]=U)}),L.length=F};w(a,n.trees,7001),w(c,n.grass,7013);for(let L=c.length-1;L>0;L--){let N=Math.floor(oe(L,7027)*(L+1)),P=c[L];c[L]=c[N],c[N]=P}}let b=new Bn,S=(w,L,N)=>{L.forEach((P,F)=>{N(P),b.updateMatrix(),w.setMatrixAt(F,b.matrix)}),w.instanceMatrix.needsUpdate=!0,w.castShadow=!0,w.receiveShadow=!0,ge.add(w)};if(a.forEach(w=>wr.push([w[0],w[1]])),Ee.CNT={trees:a.length,grass:c.length,treeAt:a.map(w=>[w[0],w[1]])},a.length){let L=Array.from({length:11},()=>[]);a.forEach((V,rt)=>{let et=oe(rt,5),gt=oe(rt,91),J=dn(V[0]*.02+5,V[1]*.02,2);L[et>.965?9:et>.945?10:gt<se(.3,.62,J)*.8+.12?oe(rt,7)*5|0:5+(oe(rt,7)*4|0)].push(V)});let N=V=>{let rt=[],et=[],gt=[],J=(Gt,Ut)=>oe(Gt*17+V*131,Ut*11+V*3),st=6.6+1.5*J(1,1),nt=st*(.24+.16*J(1,2)),dt=(nt+st)/2,xt=(Gt,Ut,_e,Me)=>{[Gt,Ut,_e].forEach((Wt,Ot)=>{rt.push(...Wt);let we=Wt[0]*.55,Fe=(Wt[1]-dt)*.28+.75,je=Wt[2]*.55,Te=Math.hypot(we,Fe,je);gt.push(we/Te,Fe/Te,je/Te),et.push(Me[Ot],Me[Ot],Me[Ot]*.94)})},Lt=(Gt,Ut,_e,Me,Wt)=>{let Ot=Math.min(1,Math.hypot(Gt,_e)/1.2),we=.5+.35*Ot+.3*(Ut-nt)/(st-nt);for(let Fe=0;Fe<15;Fe++){let je=J(Wt*31+Fe,1)*6.283,Te=J(Wt*31+Fe,2)*1.5-.5,De=Math.sqrt(Math.max(0,1-Te*Te)),We=Me*(.75+.5*J(Wt*31+Fe,3)),cn=De*Math.cos(je),ni=Te,yi=De*Math.sin(je),Nn=-Math.sin(je)*.1,Kn=Math.cos(je)*.1;xt([Gt+cn*We*.15-Nn,Ut+ni*We*.15,_e+yi*We*.15-Kn],[Gt+cn*We*.15+Nn,Ut+ni*We*.15,_e+yi*We*.15+Kn],[Gt+cn*We,Ut+ni*We,_e+yi*We],[we*.6,we*.6,we*1.25])}},Et=24;for(let Gt=0;Gt<Et;Gt++){let Ut=Math.pow(Gt/(Et-1),.85),_e=nt+(st-nt)*Ut*.95,Me=Gt*2.399+J(Gt,4),Wt=(.55+.75*Math.sin(Math.min(1,Ut*1.05+.18)*2.9))*(.65+.7*J(Gt,5)),Ot=Math.max(.25,Wt*1.35),we=Math.cos(Me),Fe=Math.sin(Me),je=.12+.3*J(Gt,6)*(.4+Ut);xt([0,_e-.05,0],[0,_e+.06,0],[we*Ot,_e+je*Ot,Fe*Ot],[.35,.35,.35]);let Te=Ot>.9?3:2;for(let De=0;De<Te;De++){let We=1-De*.32,cn=(J(Gt*5+De,8)-.5)*.5*(De?1:.2);Lt(we*Ot*We-Fe*cn,_e+je*Ot*We+.05,Fe*Ot*We+we*cn,.5+.16*J(Gt*5+De,9),Gt*5+De)}}Lt(0,st,0,.5,900),Lt(.08,st-.45,.05,.55,901);let It=new bn;return It.setAttribute("position",new Be(rt,3)),It.setAttribute("normal",new Be(gt,3)),It.setAttribute("color",new Be(et,3)),It},P=()=>{let V=[],rt=[],et=[];for(let J=0;J<22;J++){let st=1.6+J*.22,nt=J*2.399,dt=(.9-J*.03)*(.5+oe(J,3)),xt=Math.cos(nt),Lt=Math.sin(nt);[[0,st-.04,0],[0,st+.04,0],[xt*dt,st+(oe(J,9)-.3)*.4,Lt*dt]].forEach(Et=>{V.push(...Et),rt.push(0,1,0),et.push(1,1,1)})}let gt=new bn;return gt.setAttribute("position",new Be(V,3)),gt.setAttribute("normal",new Be(rt,3)),gt.setAttribute("color",new Be(et,3)),gt},F=V=>{let rt=[],et=[],gt=[],J=(Et,It)=>oe(Et*13+V*101,It*7+V),st=7+J(1,1)*.9,nt=V%3===0,dt=(Et,It)=>{for(let Gt=0;Gt<3;Gt++){rt.push(...Et[Gt]);let Ut=Et[Gt],_e=Math.hypot(Ut[0],Ut[2])||1,Me=Ut[0]/_e*.75,Wt=Ut[2]/_e*.75,Ot=Math.hypot(Me,.8,Wt);gt.push(Me/Ot,.8/Ot,Wt/Ot),et.push(...It[Gt])}},xt=17;for(let Et=0;Et<xt;Et++){let It=Et/(xt-1),Gt=1.15+(st-1.15)*Math.pow(It,.92),Ut=(nt?1.45*Math.sqrt(Math.max(0,1-It*It*.97))*(.7+.3*It):1.6*Math.pow(1-It,.82)+.07)*(.82+.36*J(Et,2)),_e=Math.max(4,Math.round(9-4*It));for(let Me=0;Me<_e;Me++){if(J(Et*9+Me,77)<.08)continue;let Wt=(Me+J(Et,Me+20)*.7+Et*.38)/_e*6.2832,Ot=Ut*(.75+.45*J(Et*5+Me,9)),we=(.18+.32*(1-It))*Ot,Fe=Math.cos(Wt),je=Math.sin(Wt),Te=.2*Ot+.1,De=(Nn,Kn,Wi)=>[Fe*Nn-je*Kn,Gt-we*(Nn/Ot)*(Nn/Ot)+Wi,je*Nn+Fe*Kn],We=Nn=>{let Kn=Nn*(.88+.24*J(Et*3+Me,31));return[Kn,Kn*1,Kn*.95]},cn=We(.42),ni=We(.85),yi=We(1.25);dt([De(0,0,.1),De(Ot*.55,Te*.35,.02),De(Ot,0,0)],[cn,ni,yi]),dt([De(0,0,.1),De(Ot,0,0),De(Ot*.55,-Te*.35,.02)],[cn,yi,ni]);for(let Nn of[.35,.6,.82])for(let Kn of[1,-1]){let Wi=Ot*Nn,Fr=Te*(1.35-Nn*.7)*(.8+.5*J(Et*7+Me,Nn*50|0)),ls=De(Wi-.1*Ot,0,.05),fa=De(Wi+.12*Ot,0,.05),Mo=De(Wi+.2*Ot,Kn*Fr,-.07);dt(Kn>0?[ls,Mo,fa]:[ls,fa,Mo],[ni,yi,ni])}}}let Lt=new bn;return Lt.setAttribute("position",new Be(rt,3)),Lt.setAttribute("normal",new Be(gt,3)),Lt.setAttribute("color",new Be(et,3)),Lt},U=new Qi(.04,.2,6.6,6);U.translate(0,3.3,0);let H=new sn({color:16777215,roughness:.8,vertexColors:!0,side:fs,shadowSide:kn}),z=new sn({color:7031348,roughness:.95}),O=new Ce;H.side=kn,H.onBeforeCompile=V=>{V.fragmentShader=V.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;")};let W=V=>{b.position.set(Pt(V[0]),Tt(V[0],V[1])-.2,Dt(V[1])),b.rotation.set((V[3]-.5)*.08,V[3]*6.28,(V[2]-1)*.1),b.scale.set(V[2]*(.85+.3*V[3]),V[2]*(.9+.25*oe(V[0]*5|0,V[1]*5|0)),V[2]*(.85+.3*V[3]))};L.forEach((V,rt)=>{if(!V.length)return;let et=rt<5?N(rt):rt===9?P():F(rt);rt!==9&&(On(et),Ke.push([et,et.attributes.position.count]));let gt=new Hs(et,H,V.length);S(gt,V,W),V.forEach((J,st)=>{let nt=oe(J[0]*9|0,J[1]*3|0),dt=oe(J[1]*9|0,J[0]*3|0)>.8?.05:0;rt===9?O.setRGB(.5+.1*nt,.47+.1*nt,.43+.1*nt,en):rt===10?O.setRGB(.4+.06*nt,.32+.05*nt,.24,en):rt<5?O.setRGB(.4+.1*nt,.46+.08*nt,.27+.05*J[3],en):O.setRGB(.3+.1*nt+dt,.4+.08*nt+dt*.6,.27+.05*J[3],en),gt.setColorAt(st,O)})}),z.color.set(16777215);{let V=new Hs(U,z,a.length),rt=0,et=[];L.forEach((gt,J)=>gt.forEach(st=>{et.push(st),J<5?O.setRGB(.55,.36,.25,en):J===9?O.setRGB(.62,.59,.55,en):O.setRGB(.34,.28,.23,en),V.setColorAt(rt++,O)})),S(V,et,W)}}{let w=[[],[]];for(let L=0;L<2e4;L++,L&255||await e("plants",.75+.1*L/2e4)){let N=2+oe(L,811)*(h-4),P=2+oe(L,823)*(d-4),[,F,U,H]=an(N,P),z=Q(N,P)>.55&&H<.3;if(U>.03||!z&&(F>.3||H>.03)||Math.hypot(N-t.GOAL.x,P-t.GOAL.y)<24||Math.hypot(N-t.START.x,P-t.START.y)<8)continue;let O=1.6,W=Math.hypot(Tt(N+O,P)-Tt(N-O,P),Tt(N,P+O)-Tt(N,P-O))/(2*O);W>(z?2.3:1.5)||oe(L,829)>(z?.12:0)+(.05+.5*se(.42,.62,dn(N*.07+30,P*.07+12,3)))*(.6+.6*se(.4,.8,W))||v.some(V=>Math.hypot(V[0]-N,V[1]-P)<5)||w[L%3?1:0].push([N,P,.6+.75*oe(L,839),oe(L,853)])}w.forEach((L,N)=>{if(!L.length)return;let P=[],F=[],U=[];for(let V=0;V<210;V++){let rt=V%4,et=rt*1.571+N,gt=rt?Math.cos(et)*.42:0,J=rt?Math.sin(et)*.42:0,st=rt?.55+.15*oe(rt,N):.72,nt=oe(V,3+N)*6.283,dt=-.1+1.1*oe(V,5+N),xt=Math.sqrt(Math.max(0,1-dt*dt)),Lt=st*(.72+.33*oe(V,9+N)),Et=gt+xt*Math.cos(nt)*Lt,It=.12+Math.max(0,dt*Lt*.95+(rt?.1:.22)),Gt=J+xt*Math.sin(nt)*Lt,Ut=.13+.06*oe(V,21),_e=.5+.6*Math.min(1,It),Me=oe(V,31)*6.283,Wt=oe(V,37)*1.2-.6;for(let Ot=0;Ot<3;Ot++){let we=Me+Ot*2.094;P.push(Et+Math.cos(we)*Ut,It+Math.sin(we)*Ut*.8+Wt*.05,Gt+Math.sin(we+Wt*2)*Ut);let Fe=Math.hypot(Et,It+.5,Gt);F.push(Et/Fe,(It+.5)/Fe,Gt/Fe);let je=_e*(.9+.2*oe(V,41));U.push(je,je,je*.96)}}let H=new bn;H.setAttribute("position",new Be(P,3)),H.setAttribute("normal",new Be(F,3)),H.setAttribute("color",new Be(U,3));let z=new sn({color:16777215,roughness:.95,vertexColors:!0,side:kn});z.onBeforeCompile=V=>{V.fragmentShader=V.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;")};let O=new Hs(H,z,L.length),W=new Ce;S(O,L,V=>{b.position.set(Pt(V[0]),Tt(V[0],V[1])-.05,Dt(V[1])),b.rotation.set(0,V[3]*6.28,0),b.scale.setScalar(V[2])}),L.forEach((V,rt)=>{let et=V[3];N?W.setRGB(.46+.08*et,.48+.07*et,.25,en):W.setRGB(.54+.08*et,.51+.06*et,.33,en),O.setColorAt(rt,W)})})}{let w=[[],[],[]];for(let P=0;P<26e3;P++,P&255||await e("plants",.85+.1*P/26e3)){let F=2+oe(P,201)*(h-4),U=2+oe(P,307)*(d-4),[,H,z,O]=an(F,U);if(O>.03||Math.hypot(F-t.GOAL.x,U-t.GOAL.y)<24||Math.hypot(F-t.START.x,U-t.START.y)<6)continue;let W=1.6,V=(Tt(F+W,U)-Tt(F-W,U))/(2*W),rt=(Tt(F,U+W)-Tt(F,U-W))/(2*W),et=Math.hypot(V,rt);if(et>1.3)continue;let gt=F+V/(et||1)*6,J=U+rt/(et||1)*6,st=Math.hypot(Tt(gt+W,J)-Tt(gt-W,J),Tt(gt,J+W)-Tt(gt,J-W))/(2*W),nt=dn(F*.09+60,U*.09,3),dt=Math.max(z,an(Math.max(0,Math.min(h,gt)),Math.max(0,Math.min(d,J)))[2])>.15,xt=H<.34&&!(z>.15)?.012+(dt?.6*se(.7,1.3,st)*se(.4,.6,nt):0):z>.15?.3*se(.4,.6,nt):0;oe(P,411)>xt||w[P%3].push([F,U,.2+(dt?1.15:.35)*Math.pow(oe(P,503),3.4),oe(P,607)])}let L=new sn({map:An.slab,roughness:.95,flatShading:!0}),N=new Ce;w.forEach((P,F)=>{if(!P.length)return;let U=new Qo(1,1),H=U.attributes.position;for(let O=0;O<H.count;O++){let W=H.getX(O),V=H.getY(O),rt=H.getZ(O),et=.72+.55*oe(Math.round(W*90)+F*7,Math.round(V*90)*3+Math.round(rt*90));H.setXYZ(O,W*et*1.15,Math.max(-.4,V*et*.72),rt*et)}U.computeVertexNormals();let z=new Hs(U,L,P.length);S(z,P,O=>{b.position.set(Pt(O[0]),Tt(O[0],O[1])+O[2]*.15,Dt(O[1])),b.rotation.set((O[3]-.5)*.7,O[3]*40,(oe(O[0]*9|0,4)-.5)*.7),b.scale.setScalar(O[2])}),P.forEach((O,W)=>{let V=.85+.3*O[3];N.setRGB(.95*V,.93*V,1.05*V),z.setColorAt(W,N)})})}if(c.length){let w=[];for(let U=0;U<20;U++){let H=U*2.399+oe(U,3)*.6,z=.25+.35*oe(U,7),O=1.1+.9*oe(U,11),W=.055,V=Math.cos(H)*(.1+.4*oe(U,17)),rt=Math.sin(H)*(.1+.4*oe(U,17)),et=V+Math.cos(H)*z,gt=rt+Math.sin(H)*z,J=-Math.sin(H)*W,st=Math.cos(H)*W;w.push(V-J,0,rt-st,V+J,0,rt+st,et,O,gt)}let N=new bn;N.setAttribute("position",new Be(w,3)),N.computeVertexNormals();for(let U=0;U<N.attributes.normal.count;U++)N.attributes.normal.setXYZ(U,0,1,0);let P=new Hs(N,(()=>{let U=new sn({color:16777215,roughness:1,side:kn});return U.onBeforeCompile=H=>{H.fragmentShader=H.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;")},U})(),c.length),F=new Ce;S(P,c,U=>{b.position.set(Pt(U[0]),Tt(U[0],U[1])-.05,Dt(U[1])),b.rotation.set(0,U[3]*6.28,0),b.scale.set(U[2]*.85,U[2]*.75*(.9+.4*U[3]),U[2]*.85)}),c.forEach((U,H)=>{let z=U[3];{let O=se(.4,.62,dn(U[0]*.04+7,U[1]*.04+2,2));F.setRGB(.68-.12*z-.14*O,.6-.08*z-.05*O,.38-.08*z-.06*O,en)}P.setColorAt(H,F)}),P.castShadow=!1,is.push(P)}}function On(a){let c=a.attributes.position.count/3,f=Array.from({length:c},(v,b)=>b);for(let v=c-1;v>0;v--){let b=Math.floor(oe(v,7039)*(v+1)),S=f[v];f[v]=f[b],f[b]=S}["position","normal","color"].forEach(v=>{let b=a.attributes[v].array,S=new Float32Array(b.length);f.forEach((w,L)=>{for(let N=0;N<9;N++)S[9*L+N]=b[9*w+N]}),a.attributes[v].array.set(S)})}function gi(a){let c=new bn,f=[],v=[];a.forEach(b=>{f.push(Pt(b[0]),Tt(b[0],b[1]),Dt(b[1]),Pt(b[0]),te,Dt(b[1]))});for(let b=0;b<a.length-1;b++){let S=2*b;v.push(S,S+1,S+2,S+2,S+1,S+3)}return c.setAttribute("position",new Be(f,3)),c.setIndex(v),c.computeVertexNormals(),c}let gn=new sn({color:g?1710359:3354925,roughness:1,side:kn}),Rn=200,ti={s:[],n:[],w:[],e:[]};for(let a=0;a<=Rn;a++){let c=a/Rn;ti.s.push([c*h,d]),ti.n.push([h-c*h,0]),ti.w.push([0,c*d]),ti.e.push([h,d-c*d])}Object.values(ti).forEach(a=>{let c=new be(gi(a),gn);c.receiveShadow=!0,c.userData.wall=a,ge.add(c)});{let a=1e9;ti.s.forEach(f=>{a=Math.min(a,Tt(f[0],f[1]))});let c=a-te;if(c>1.5){let f=document.createElement("canvas");f.width=2048,f.height=96;let v=f.getContext("2d");v.fillStyle="#d8d4cc",v.textAlign="center",v.textBaseline="middle",v.font="600 52px Helvetica, Arial, sans-serif";let b="The Bear Canyon Method by Operational Coherence";"letterSpacing"in v&&(v.letterSpacing="4px"),v.fillText(b,1024,50);let S=Math.min(2040,v.measureText(b).width+40),w=Math.min(c*.42,9),L=w*f.width/f.height*.98,N=new Ri(f);N.colorSpace=en,N.anisotropy=8;let P=new be(new Gs(Math.min(L,h*.9),w),new oi({map:N,transparent:!0,opacity:.85,depthWrite:!1}));L>h*.9&&(P.scale.y=h*.9/L),P.userData.fix=1,P.position.set(0,te+c*.5,d/2+.25),w>=4&&ge.add(P)}if(!(c>1.5)||Math.min(c*.42,9)<4){let f=document.createElement("canvas");f.width=2048,f.height=96;let v=f.getContext("2d");v.fillStyle="#55524c",v.textAlign="center",v.textBaseline="middle",v.font="600 52px Helvetica, Arial, sans-serif","letterSpacing"in v&&(v.letterSpacing="4px"),v.fillText("The Bear Canyon Method by Operational Coherence",1024,50);let b=new Ri(f);b.colorSpace=en,b.anisotropy=8;let S=7,w=Math.min(S*f.width/f.height*.98,h*.9),L=new oi({map:b,transparent:!0,opacity:.85,depthWrite:!1}),N=new be(new Gs(w,S*w/(S*f.width/f.height*.98)),L);N.rotation.x=-Math.PI/2,N.userData.fix=1,N.position.set(0,te+.05,d/2+8),ge.add(N)}}let Ys=new be(new ji(h+30,4,d+30),new sn({color:15658732,roughness:.9}));Ys.position.y=te-2,Ys.receiveShadow=!0,Ys.userData.fix=1,ge.add(Ys);let cf=t.notes.map(a=>[a.x,a.y]).concat([[t.GOAL.x,t.GOAL.y],[t.START.x,t.START.y]]),U0=[0,Math.PI,.35,Math.PI-.35,-.35,Math.PI+.35,.8,Math.PI-.8,-.8,Math.PI+.8,Math.PI/2,-Math.PI/2];function hf(a,c){let v=(S,w)=>S>=3&&S<=h-3&&w>=3&&w<=d-3&&cf.every(L=>Math.hypot(L[0]-S,L[1]-w)>=15),b=[a,c];if(!v(a,c))t:for(let S=4;S<=40;S+=4)for(let w of U0){let L=a+Math.cos(w)*S,N=c+Math.sin(w)*S;if(v(L,N)){b=[L,N];break t}}return cf.push(b),b}let uf=(t.qpos||[]).map(a=>{if(!a)return a;let c=hf(a.x,a.y);return Object.assign({},a,{x:c[0],y:c[1]})}),Zs=(t.read||[]).map(a=>a.at?hf(a.at[0],a.at[1]):a.at),_s=[],ys=new sn({color:1118481,roughness:.6});function ui(a,c,f,v,b,S,w,L,N){let P=document.createElement("div");P.className="lb "+c+(N?" hit":""),P.textContent=a,E.appendChild(P);let F={el:P,v:new X(Pt(f),Tt(f,v)+b,Dt(v)),pri:S,ax:w||0,ay:L||0,info:N};return _s.push(F),N&&(P.addEventListener("mouseenter",U=>{pn||Js(F,U)}),P.addEventListener("mouseleave",()=>{pn||ss()}),P.addEventListener("click",U=>{U.stopPropagation(),pn=pn===F?null:F,pn?Js(F,U):ss()})),F}let El=[],O0=new ka({color:2236962,transparent:!0,opacity:.55}),Oi=t.clusters||null,Qh={},df=[];Oi&&Oi.list.forEach((a,c)=>a.ks.forEach(f=>{Qh[f]=c}));let wl={},to=[];Oi&&(t.read||[]).forEach((a,c)=>((a.text||"")+" "+(a.title||"")+" "+(a.cap||"")).replace(new RegExp("\\b"+(t.np||"N")+"(\\d+)\\b","g"),(f,v)=>((wl[+v]=wl[+v]||{})[c]=1,f)));function tu(a){to.forEach(c=>{c.hid=!(a!=null&&c.rds[a]),c.hid&&(c.el.style.display="none")}),Je=!0}let eo=!!t.card;t.notes.forEach(a=>{if(eo)return;let c=Tt(a.x,a.y);if(Oi){let L=Qh[a.k],N=L!=null,P=a.e==null?16777215:new Ce(`rgb(${t.emo[a.e][1].join(",")})`),F=new sn({color:P,roughness:.5,transparent:!0,opacity:N?1:.5}),U=new be(new xr(N?2.4:1.5,14,10),F);U.position.set(Pt(a.x),c+(N?7:4.5),Dt(a.y)),N&&(U.castShadow=!0),ge.add(U);let H=new oi({color:16777215,side:jn,transparent:!0,opacity:N?1:.5}),z=new be(new xr(N?3.1:1.9,14,10),H);z.position.copy(U.position),ge.add(z);let O=null;N&&(O=new be(new Qi(.3,.3,7,6),ys),O.position.set(Pt(a.x),c+3.5,Dt(a.y)),ge.add(O)),df.push({ci:N?L:-1,m:F,rm:H,st:O,base:N?1:.5});let W={el:document.createElement("div")};wl[a.k]&&(W=ui((t.np||"N")+a.k,"nl",a.x,a.y,N?7:4.5,1,6,-8,{head:(t.np||"N")+a.k+" \xB7 "+(a.e==null?"no emotion marked":t.emo[a.e][0].toUpperCase())+(a.q?" \xB7 Q."+a.q:""),body:a.t||""}),W.head=U.position,W.isN=1,W.rds=wl[a.k],W.hid=!0,W.el.style.display="none",to.push(W)),El.push({q:a.q,st:z,hd:U,lo:W,sp:null}),O&&El.push({q:a.q,st:O,hd:U,lo:{el:document.createElement("div")},sp:null});return}let f=new be(new Qi(.4,.4,10,6),ys);f.position.set(Pt(a.x),c+5,Dt(a.y)),f.castShadow=!0,ge.add(f);let v=!String(a.t||"").trim(),b=new be(new xr(v?2.2:2.8,18,12),new sn({color:a.e==null?16777215:new Ce(`rgb(${t.emo[a.e][1].join(",")})`),roughness:.5}));b.position.set(Pt(a.x),c+11,Dt(a.y)),b.castShadow=!0,ge.add(b);let S=v?ui("","nl nw",a.x,a.y,11,0,6,-8,{head:(t.np||"N")+a.k+" \xB7 "+(a.e==null?"no emotion marked":t.emo[a.e][0].toUpperCase())+(a.q?" \xB7 Q."+a.q:""),body:"No words on this note."}):ui((t.np||"N")+a.k,"nl",a.x,a.y,11,1,6,-8,{head:(t.np||"N")+a.k+" \xB7 "+(a.e==null?"no emotion marked":t.emo[a.e][0].toUpperCase())+(a.q?" \xB7 Q."+a.q:""),body:a.t||""});v&&(S.hid=!0);let w=null;if(t.spokes&&a.q){let L=uf.find(N=>N&&N.q===a.q);if(L){let N=[];for(let P=0;P<=24;P++){let F=P/24,U=L.x+(a.x-L.x)*F,H=L.y+(a.y-L.y)*F;N.push(new X(Pt(U),Tt(U,H)+1.4,Dt(H)))}w=new Yo(new bn().setFromPoints(N),O0),ge.add(w)}}S.head=b.position,S.isN=1,El.push({q:a.q,st:f,hd:b,lo:S,sp:w})});let eu=[];uf.forEach(a=>{if(!a||eo)return;let c=Tt(a.x,a.y),f=new be(new Qi(.55,.55,18,6),ys);f.position.set(Pt(a.x),c+9,Dt(a.y)),f.castShadow=!0,ge.add(f);let v=new be(new ji(7,4.2,.6),ys);v.position.set(Pt(a.x)+3.2,c+16.4,Dt(a.y)),v.castShadow=!0,ge.add(v),eu.push(f,v),ui("Q."+a.q,"ql",a.x,a.y,16.4,2,-4,-10,{head:"Q."+a.q+(a.title?" \xB7 "+a.title:""),body:a.ans||"No answer written yet.",sm:a.n?"Placed at the middle of its "+a.n+" note"+(a.n>1?"s":"")+".":"No notes yet; placed on the line between present and goal."})});{let a=t.START,c=Tt(a.x,a.y),f=new be(new Qi(.6,.6,22,6),ys);f.position.set(Pt(a.x),c+11,Dt(a.y)),f.castShadow=!0,ge.add(f);let v=new be(new ji(.5,7,11),new sn({color:3054405,roughness:.55}));v.position.set(Pt(a.x),c+18.5,Dt(a.y)+5.5),v.castShadow=!0,ge.add(v),ui("START","pl",a.x,a.y,24,3,-30,-24,g?{head:"START",body:"The note farthest from the goal. The ways run from here to the goal."}:{head:"START",body:"Where things stand now. The landscape runs from here toward the goal."})}let ff=(a,c,f)=>{let v=[];for(let b=0;b<=64;b++){let S=b/64*Math.PI*2,w=a+Math.cos(S)*f,L=c+Math.sin(S)*f;v.push(new X(Pt(w),Tt(w,L)+.5,Dt(L)))}return v},pf=[];[22,14,6].forEach(a=>{let c=ff(t.GOAL.x,t.GOAL.y,a);for(let f=0;f<64;f+=a>10?2:4)pf.push(c[f])}),[22,14,6].forEach(a=>{let c=new Ci(ff(t.GOAL.x,t.GOAL.y,a),!0);ge.add(new be(new ds(c,80,1,6,!0),new sn({color:16777215}))),ge.add(new be(new ds(c,80,.5,6,!0),ys))});{let a=t.GOAL,c=Tt(a.x,a.y),f=new be(new Qi(.6,.6,16,6),ys);f.position.set(Pt(a.x),c+8,Dt(a.y)),ge.add(f),f.scale.y=1.5,f.position.y=c+12;let v=document.createElement("canvas");v.width=96,v.height=64;{let w=v.getContext("2d");for(let L=0;L<6;L++)for(let N=0;N<4;N++)w.fillStyle=(L+N)%2?"#111111":"#ffffff",w.fillRect(L*16,N*16,16,16)}let b=new Ri(v);b.colorSpace=en,b.magFilter=Tn;let S=new be(new ji(.5,8,12),new sn({map:b,roughness:.6}));S.position.set(Pt(a.x),c+20,Dt(a.y)+6),S.castShadow=!0,ge.add(S),ui("GOAL","pl",a.x,a.y,25,3,-22,-22,{head:"GOAL",body:t.goalText||"No goal written yet."})}if(!g){let a=-1e9;for(let S=0;S<=60;S++)a=Math.max(a,Tt(0,S/60*20));let c=ui("\u2191 HELP","side",0,2,0,4,-104,-10);c.rt=1,c.v.set(Pt(-6),a+4,Dt(2));let f=ui("\u2193 HINDER","side hd",0,d-2,0,4,-128,-10);f.rt=1,f.v.set(Pt(-6),(Tt(0,d-2)+te)/2,Dt(d)),ui("\u2190 PRESENT","side ax",0,d,0,4,0,10).v.set(Pt(0),te,Dt(d)+4);let b=ui("FUTURE \u2192","side ax",h,d,0,4,-120,10);b.rt=1,b.v.set(Pt(h),te,Dt(d)+4)}let Ks=(t.read||[]).map((a,c)=>{let f=ui(String(c+1),"rdm",Zs[c][0],Zs[c][1],21,5,-11,-11,{head:c+1+" \xB7 "+(a.title||""),body:a.text||"",rd:c}),v=Tt(Zs[c][0],Zs[c][1]),b=new be(new Qi(.35,.35,20,6),ys);b.position.set(Pt(Zs[c][0]),v+10,Dt(Zs[c][1])),b.castShadow=!0,ge.add(b);let S=new be(new xr(2.6,16,12),ys);S.position.set(Pt(Zs[c][0]),v+21,Dt(Zs[c][1])),S.castShadow=!0,ge.add(S);let w=new be(new Wr(2.7,.35,6,24),new sn({color:16777215}));return w.position.copy(S.position),ge.add(w),eu.push(b,S,w),f.rim=w,f.head=S.position,f}),ei=document.createElement("div");ei.className="tip",p.appendChild(ei);let pn=null;function Js(a,c){if(Sn&&Sn.paused==null)return;ei.innerHTML="";let f=document.createElement("b");f.textContent=a.info.head,ei.appendChild(f);let v=String(a.info.body||"");if(ei.appendChild(document.createTextNode(v.length>(a.info.long?900:420)?v.slice(0,400).replace(/\s+\S*$/,"")+"\u2026":v)),a.info.sm){let L=document.createElement("div");L.className="sm",L.textContent=a.info.sm,ei.appendChild(L)}po=!0,ei.style.display="block";let b=p.getBoundingClientRect(),S=(c?c.clientX:b.left)-b.left,w=(c?c.clientY:b.top)-b.top;ei.style.left=Math.max(4+(parseFloat(E.style.left)||0),Math.min(b.width-ei.offsetWidth-4,S+12))+"px",ei.style.top=Math.max(4,w-10-ei.offsetHeight)+"px",Ks.forEach((L,N)=>L.el.classList.toggle("on",N===a.info.rd)),to.length&&tu(a.info.rd),t.onHL&&t.onHL(a.info.rd==null?null:a.info.rd),a.info.way&&Ms(a.info.way)}function ss(){po=!0,pn||Ms(null),ei.style.display="none",Ks.forEach(a=>a.el.classList.remove("on")),to.length&&tu(null),t.onHL&&t.onHL(null)}function mf(a){let c=ie.domElement.getBoundingClientRect(),f=a.clientX-c.left,v=a.clientY-c.top,b=null,S=20;return _s.forEach(w=>{if(!w.info||w.sx==null||w.off)return;let L=Math.hypot(w.sx-f,w.sy-v);L<S&&(S=L,b=w)}),b}let gf=a=>{pn&&!p.contains(a.target)&&(pn=null,Ms(null),ss())};document.addEventListener("click",gf,!0);let Tl=null,no=0,xf=()=>{no=0};["pointerup","pointercancel"].forEach(a=>window.addEventListener(a,xf,!0)),ie.domElement.addEventListener("pointerdown",()=>{no=1,Ol()},!0),ie.domElement.addEventListener("pointermove",a=>{if(a.buttons||pn)return;let c=mf(a);if(c){Js(c,a);return}let f=bf(a);if(Ms(f),f){let v=t.routes.find(b=>b.key===f);Js({info:{head:f+" \xB7 "+v.name,body:v.text||""}},a)}else ei.style.display!=="none"&&ss()}),ie.domElement.addEventListener("pointerdown",a=>{Tl=[a.clientX,a.clientY]}),ie.domElement.addEventListener("pointerup",a=>{if(!Tl||Math.hypot(a.clientX-Tl[0],a.clientY-Tl[1])>5)return;let c=mf(a);if(c){pn=c,Js(c,a);return}let f=bf(a);if(f){let v=t.routes.find(b=>b.key===f);pn={info:{head:f+" \xB7 "+v.name,body:v.text||""}},Ms(f),Js(pn,a)}else{let v=t.onGround&&W0(a),b=v&&t.onGround(v[0],v[1]);b?(pn={info:b},Ms(null),Js(pn,a)):(pn=null,Ms(null),ss())}}),ie.domElement.addEventListener("pointerleave",()=>{pn||(Ms(null),ei.style.display!=="none"&&ss())});let sa={A:"#111111",B:"#f4f4f4",C:"#e0007a"},vs={},nu=[];function Bi(a,c,f,v,b,S,w){b=b||0,S=S??1,v=v||Math.max(60,Math.min(1400,Math.ceil(a.getLength()*(S-b)/.7)));let L=[],N=[],P=[];for(let H=0;H<=v;H++)L.push(a.getPointAt(b+(S-b)*H/v));let F=(H,z)=>Tt(H+h/2,z+d/2);for(let H=0;H<=v;H++){let z=L[Math.max(0,H-1)],O=L[Math.min(v,H+1)],W=O.x-z.x,V=O.z-z.z,rt=Math.hypot(W,V)||1,et=-V/rt,gt=W/rt,J=w?c*(1-H/v):c,st=F(L[H].x,L[H].z);for(let nt of[-1,1]){let dt=L[H].x+et*J/2*nt,xt=L[H].z+gt*J/2*nt;N.push(dt,Math.max(F(dt,xt),st,F((dt+L[H].x)/2,(xt+L[H].z)/2))+f,xt)}}for(let H=0;H<v;H++){let z=2*H;P.push(z,z+1,z+2,z+1,z+3,z+2)}let U=new bn;return U.setAttribute("position",new Be(N,3)),U.setIndex(P),U.computeVertexNormals(),U}let ki=(a,c)=>(a.side=kn,a.transparent=!0,a.depthWrite=!1,a.polygonOffset=!0,a.polygonOffsetFactor=-c,a.polygonOffsetUnits=-c*2,a),_f=[];Oi&&Oi.list.forEach((a,c)=>{let f=t.notes.filter(V=>Qh[V.k]===c);if(!f.length)return;let v=f.reduce((V,rt)=>V+rt.x,0)/f.length,b=f.reduce((V,rt)=>V+rt.y,0)/f.length,S=Math.max(8,Math.min(60,Math.max(...f.map(V=>Math.abs(V.x-v)))+6)),w=Math.max(8,Math.min(45,Math.max(...f.map(V=>Math.abs(V.y-b)))+6)),L=[];for(let V=0;V<72;V++){let rt=V/72*Math.PI*2,et=Math.max(1,Math.min(h-1,v+Math.cos(rt)*S)),gt=Math.max(1,Math.min(d-1,b+Math.sin(rt)*w));L.push(new X(Pt(et),Tt(et,gt),Dt(gt)))}let N=new Ci(L,!0),P=new Ce(`rgb(${t.emo[a.e][1].join(",")})`),F=ki(new sn({color:P,roughness:.8,opacity:1}),5),U=ki(new sn({color:16777215,roughness:.9,opacity:.85}),4),H=Math.max(14,Math.round(N.getLength()/7));for(let V=0;V<H;V++){let rt=V/H,et=(V+.55)/H,gt=new be(Bi(N,3.4,3.2,12,rt,et),U);gt.renderOrder=4,ge.add(gt);let J=new be(Bi(N,2,3.4,12,rt,et),F);J.renderOrder=5,ge.add(J)}let z=Math.max(2,b-w),O=ui("","clt",v,z,3,4,0,-30,{head:a.head,body:a.body,long:1});O.cen=1,O.el.textContent="";let W=document.createElement("i");W.textContent=String(a.k),W.style.background=`rgb(${t.emo[a.e][1].join(",")})`,W.style.color=a.ink||"#fff",O.el.appendChild(W),O.el.appendChild(document.createTextNode(a.tag)),O.el.addEventListener("click",()=>{t.onCluster&&t.onCluster(a.k)}),_f.push({k:a.k,mat:F,wm:U,tg:O})});function B0(a){let c=Oi?Oi.list.findIndex(f=>f.k===a):-1;_f.forEach((f,v)=>{let b=c<0||Oi.list[c]&&Oi.list[c].k===f.k;f.mat.opacity=b?1:.25,f.wm.opacity=b?.85:.2,f.tg.el.style.opacity=b?"":"0.3"}),df.forEach(f=>{let v=c<0?f.base:f.ci===c?1:f.ci<0?.15:.22;f.m.opacity=v,f.rm.opacity=v,f.st&&(f.st.visible=c<0||f.ci===c)}),xs=Je=!0}let k0=(t.routes||[]).length,yf=[],vf=(a,c,f)=>{let v=1e9;return(t.routes||[]).forEach((b,S)=>{if(S!==f)for(let w=0;w<b.pts.length;w+=2)v=Math.min(v,Math.hypot(b.pts[w][0]-a,b.pts[w][1]-c))}),v};(t.routes||[]).forEach((a,c)=>{let f=(c-(k0-1)/2)*2.6,v=a.pts.map((nt,dt,xt)=>{let Lt=xt[Math.max(0,dt-2)],Et=xt[Math.min(xt.length-1,dt+2)],It=Et[0]-Lt[0],Gt=Et[1]-Lt[1],Ut=Math.hypot(It,Gt)||1;return vf(nt[0],nt[1],c)<4?[nt[0]-Gt/Ut*f,nt[1]+It/Ut*f]:nt}),b=v.filter((nt,dt)=>dt%2===0||dt===v.length-1).map(nt=>new X(Pt(nt[0]),Tt(nt[0],nt[1])+1.6+c*.4,Dt(nt[1])));if(b.length<2)return;let S=new Ci(b),w=new sn({color:sa[a.key]||"#111",roughness:.45,emissive:a.key==="B"?"#ffffff":"#000000",emissiveIntensity:a.key==="B"?.35:0,transparent:!0});w.roughness=.8,ki(w,4+c);let L=new be(Bi(S,3.4,1.1+c*.2),w);L.receiveShadow=!0,L.renderOrder=3+c*2,ge.add(L);let N=new be(Bi(S,4.6,.9+c*.2),ki(new sn({color:a.key==="B"?"#222":"#f3efe6",roughness:.9,transparent:!0,opacity:.8}),3+c));N.receiveShadow=!0,N.renderOrder=2+c*2,ge.add(N);let P=new be(new ds(S,200,5,6),new oi({transparent:!0,opacity:0,depthWrite:!1}));P.userData.key=a.key,ge.add(P),nu.push(P);let F={head:a.key+" \xB7 "+a.name,body:a.text||"",way:a.key},U=Math.floor(v.length/2),H=-1;for(let nt=.2;nt<=.8;nt+=.04){let dt=Math.floor(v.length*nt),xt=v[dt],Lt=Math.min(vf(xt[0],xt[1],c),40)+Math.min(40,...yf.map(Et=>Math.hypot(Et[0]-xt[0],Et[1]-xt[1])),40)-Math.abs(nt-.5)*10;Lt>H&&(H=Lt,U=dt)}yf.push(v[U]);let z=[v[U]].map(nt=>{let dt=ui(a.key,"wl",nt[0],nt[1],5,6,-13,-13,F);return dt.el.style.background=sa[a.key],dt.el.style.color=a.key==="B"?"#111":"#fff",dt.el.style.borderColor=a.key==="B"?"#111":"#fff",dt}),O=ki(new oi({color:a.key==="B"?"#222222":"#ffffff",transparent:!0,opacity:.95}),3+c),W=[],V=S.getLength(),rt=Math.max(2,Math.min(14,Math.round(V/42))),et=new X(0,1,0),gt=new X(Pt(v[U][0]),0,Dt(v[U][1]));for(let nt=0;nt<rt;nt++){let dt=(nt+.5)/rt,xt=S.getPointAt(dt),Lt=S.getTangentAt(dt).normalize();if(Math.hypot(xt.x-gt.x,xt.z-gt.z)<9)continue;let Et=11/V,It=Math.max(0,dt-Et*.4),Gt=Math.min(1,dt+Et*.6),Ut=new be(Bi(S,9,1.5+c*.2,16,It,Gt,!0),w);Ut.renderOrder=4+c*2,ge.add(Ut),W.push(Ut);let _e=new be(Bi(S,12.5,1.5+c*.2,16,Math.max(0,It-Et*.12),Math.min(1,Gt+Et*.12),!0),O);_e.renderOrder=3+c*2,ge.add(_e),W.push(_e)}let J=[],st=null;(eo&&(a.stops||[]).length>14?[]:(a.stops||[]).slice(1,-1)).forEach(nt=>{if(st&&Math.hypot(nt[0]-st[0],nt[1]-st[1])<3)return;st=nt;let dt=0,xt=1e9;v.forEach((Et,It)=>{let Gt=Math.hypot(Et[0]-nt[0],Et[1]-nt[1]);Gt<xt&&(xt=Gt,dt=It)});let Lt=ui(String(J.length+1),"wn",v[dt][0],v[dt][1],4,7,-9,-9,null);Lt.el.style.background=sa[a.key],Lt.el.style.color=a.key==="B"?"#111":"#fff",Lt.el.style.borderColor=a.key==="B"?"#111":"#fff",Lt.hid=a.key!=="A",J.push(Lt)}),vs[a.key]={tube:L,edge:N,badges:z,mat:w,arrows:W,shell:O,nums:J,rp:v,ri:c,stops:a.stops||null,name:a.name}});let io=new Ti;ge.add(io);let Mf="",H0=new sn({color:3809036,roughness:.5,emissive:2757125,emissiveIntensity:.4}),z0=new sn({color:16777215,roughness:.8});function G0(a){let c=(a||[]).map(f=>f.w).join("|");if(c!==Mf){for(Mf=c;io.children.length;)io.children.pop().geometry.dispose();(a||[]).forEach(f=>(f.lines||[]).forEach(v=>{if(!v||v.length<2)return;let b=v.map(L=>new X(Pt(L[0]),Tt(L[0],L[1])+1.2,Dt(L[1]))),S=new Ci(b),w=Math.max(24,b.length*3);io.add(new be(new ds(S,w,1.05,6),z0)),io.add(new be(new ds(S,w,.9,6),H0))})),Je=!0}}let Al=new Ti;ge.add(Al);let iu=0;function V0(a){for(;Al.children.length;){let c=Al.children.pop();c.geometry.dispose(),c.material.dispose()}if(iu=0,a&&a.pts&&a.pts.length>1){let c=a.pts,f=!!a.ask;for(let v=1;v<c.length;v++){let b=c[v-1],S=c[v],w=Math.max(8,Math.ceil(Math.hypot(S[0]-b[0],S[1]-b[1])/3)),L=[];for(let F=0;F<=w;F++){let U=F/w,H=b[0]+(S[0]-b[0])*U,z=b[1]+(S[1]-b[1])*U;L.push(new X(Pt(H),Tt(H,z)+2+Math.sin(Math.PI*U)*4,Dt(z)))}let N=new Ci(L),P=f?Math.max(4,Math.round(N.getLength()/6)):1;for(let F=0;F<P;F+=f?2:1){let U=[];for(let H=0;H<=8;H++)U.push(N.getPoint((F+H/8)/P));Al.add(new be(new ds(new Ci(U),f?8:w*4,.85,6),new sn({color:f?"#b3261e":"#111111",roughness:.5,emissive:f?"#5a0d08":"#000000",emissiveIntensity:f?.35:0})))}iu++}}Je=!0}let so=null,su=null;function ru(){if(typeof xn<"u"&&xn)return;let a=su||so;Object.keys(vs).forEach(c=>{let f=vs[c],v=!a||c===a;f.mat.opacity=v?1:.15,f.edge&&(f.edge.material.opacity=v?.9:.1),f.shell&&(f.shell.opacity=v?.95:.12),(f.nums||[]).forEach(b=>{b.hid=!(a?c===a:c==="A")}),f.badges.forEach(b=>{b.el.style.opacity=v?1:.25})}),Je=!0}let Rl=new il,Cl=new ue;function bf(a){if(!nu.length)return null;let c=ie.domElement.getBoundingClientRect();Cl.set((a.clientX-c.left)/c.width*2-1,-(a.clientY-c.top)/c.height*2+1),Rl.setFromCamera(Cl,de);let f=Rl.intersectObjects(nu,!1)[0];return f?f.object.userData.key:null}function W0(a){let c=ie.domElement.getBoundingClientRect();Cl.set((a.clientX-c.left)/c.width*2-1,-(a.clientY-c.top)/c.height*2+1),Rl.setFromCamera(Cl,de);let f=Rl.intersectObject(Ye,!1)[0];return f?[f.point.x+h/2,f.point.z+d/2]:null}function Ms(a){a!==su&&(su=a,ru(),t.onWay&&t.onWay(a))}let X0=a=>`rgb(${a.map(c=>c|0).join(",")})`,q0=[[0,"the highest ground"],[1,"a ridge"],[2,"low ground"],[3,"lower ground"],[4,"the lowest ground"]];k.innerHTML="<b>LEGEND</b>"+q0.map(([a,c])=>{let f=pe.indexOf(a);return f<0?"":`<div class="r"><i style="background:${X0(ke[f])}"></i><span>${t.emo[f][0]}${x?"":": "+c}</span></div>`}).join("")+(x?'<div class="r"><i style="background:linear-gradient(#cfc8b8,#7d7566)"></i><span>The ground is the real terrain, '+Kt+". Emotion shows only as color.</span></div>":I?'<div class="r"><i style="background:linear-gradient(90deg,rgb(42,157,143),rgb(233,196,106),rgb(178,34,34))"></i><span>Your landscape: the land is built from your notes\u2019 emotions, not from the real land. Each note stays where you pinned it. Roads and place names are kept so you can find your way. Choose Real land to see the ground as it is.</span></div>':"")+(x?'<div class="r"><i style="background:rgba(120,160,120,.45);border:2px solid #2a9d8f"></i><span>Shaded patches: areas you drew on the place map, in their emotion\u2019s color.</span></div><div class="r"><i style="background:#8a8577"></i><span>The hinterlands: satellite image without color. No notes are near, so there is no information here.</span></div>':'<div class="r"><i style="background:rgb(140,135,127)"></i><span>Bare rock face: two distant emotions meet with no ridge of indifference between them, so getting across is a climb. A big move takes energy either way; most moves go through indifference.</span></div><div class="r"><i style="background:linear-gradient(90deg,rgb(42,157,143),rgb(27,42,143))"></i><span>How high or deep a note\u2019s ground goes follows its own words: strong ones (\u201Cnever\u201D, \u201Cfurious\u201D, \u201Ceveryone\u201D) go further, soft ones (\u201Ca little\u201D, \u201Csome\u201D, \u201Cfor now\u201D) less. Each emotion keeps its place in the order above.</span></div><div class="r"><i style="background:rgb(116,122,74)"></i><span>The hinterlands: trees, tall grass, and soil with no color. Your questions and notes are the data set that drives this landscape; no notes are near here, so the data set says nothing about this land.</span></div>')+(t.routes&&t.routes.length?t.routes.map(a=>`<div class="r"><i style="background:${sa[a.key]};border-color:#111;height:6px;margin-top:5px"></i><span><b style="display:inline;letter-spacing:0;font-size:12.5px">${a.key}</b> \xB7 ${a.name.replace(/[<>&]/g,"")}</span></div>`).join(""):"")+(t.spokes?'<div class="r"><i style="background:#222;height:2px;margin-top:7px"></i><span>Thin lines: from each question\u2019s flag to its notes.</span></div>':"")+((t.read||[]).length?'<div class="r"><i style="background:#111;border-radius:50%"></i><span>Numbered: what the landscape says'+(t.spokes?" (from Pattern Synthesis). Hover or tap a number to read it.":", read above the map.")+'</span></div><div class="r"><i style="background:#3a1f0c;height:6px;margin-top:5px;border:1px solid #fff;box-shadow:0 0 0 1px #bbb"></i><span>A brown line: a pattern you ticked under PATTERNS THAT RUN THROUGH IT.</span></div>':"")+(eo?'<div class="r"><span>Notes and questions are left off this map: the landscape and the ways only. The green flag is '+(g?"the start":"the present")+"; the checkered flag is the goal. Walk a pathway stop by stop to see what may change along it.</span></div>":g?'<div class="r"><i style="background:#111;border-radius:50%"></i><span>Pins are notes in their emotion\u2019s color, where you placed them; black flags are questions.'+((t.notes||[]).some(a=>!String(a.t||"").trim())?" A pin with no number is a note with an emotion and no words; hover or tap it to see its number and emotion.":"")+" The green flag (START) is the note farthest from the goal; the checkered flag is the goal, at "+(g.name?g.name.replace(/[<>&]/g,""):"your location")+". North is at the back.</span></div>":'<div class="r"><i style="background:#111;border-radius:50%"></i><span>Pins are notes in their emotion\u2019s color; black flags are questions.'+((t.notes||[]).some(a=>!String(a.t||"").trim())?" A pin with no number is a note with an emotion and no words; hover or tap it to see which.":"")+" The green flag is the present; the checkered flag is the goal. \u2190 PRESENT and FUTURE \u2192 run along the front; \u2191 HELP and \u2193 HINDER run back to front.</span></div>")+(Oi?'<div class="r"><i style="background:#fff;border:2px dashed #111;border-radius:50%"></i><span>A dashed ring: a cluster, notes from three or more people with the same emotion about the same thing. A faint dot: a note in no cluster. Tap a tag to read it; the list is under the map.</span></div>':"")+'<div class="r"><span style="color:#666">Drag to turn, scroll or pinch to zoom. '+(eo?"Hover or tap the goal or a way to read it.":"Hover or tap a note, question, the goal, a number, or a way to read it.")+"</span></div>",(t.card||t.bare)&&(k.innerHTML='<details class="grlf"><summary>Legend</summary>'+k.innerHTML.replace("<b>LEGEND</b>","")+"</details>");let Yn=document.createElement("div");Yn.className="grfs fsleg";let Hi=document.createElement("button");Hi.type="button",Hi.className="grfs fslb",Hi.textContent="Hide legend";let au=document.createElement("div");au.className="grfs brand",au.innerHTML="<b>THE BEAR CANYON METHOD</b> \xB7 BY OPERATIONAL COHERENCE",Hi.onclick=a=>{a.stopPropagation();let c=!Yn.classList.contains("shut");Yn.classList.toggle("shut",c),Hi.textContent=c?"Legend":"Hide legend",_i=!1,Cn()},[Yn,Hi,au].forEach(a=>p.appendChild(a));let ou=()=>{Yn.innerHTML="";let a=k.cloneNode(!0);a.style.display="",a.querySelectorAll("details").forEach(c=>{c.open=!0}),Yn.appendChild(a)},Pl=document.createElement("button"),xi=document.createElement("button");Pl.className=xi.className="bt",Pl.textContent="Reset view",xi.textContent="Full screen";let Zn=document.createElement("button");Zn.className="bt tpb",Zn.textContent="Play the tour",Zn.dataset.st="play";let ra=document.createElement("button");ra.className="bt tpe",ra.textContent="End tour";let Tr=document.createElement("button"),Ar=document.createElement("button");Tr.className=Ar.className="bt tpn",Tr.textContent="\u2039 Back",Ar.textContent="Next \u203A",Tr.title="The stop before",Ar.title="The next stop";let rs=document.createElement("div");rs.className="tourbar",rs.appendChild(Tr),rs.appendChild(Zn),rs.appendChild(Ar),rs.appendChild(ra),p.appendChild(rs);let $s=(t.intro||[]).concat(t.read||[]),ro=(t.intro||[]).length,bs=document.createElement("div");bs.style.cssText="position:absolute;top:8px;right:8px;display:flex;gap:6px;z-index:3",[Pl,xi].forEach(a=>{a.style.position="static",bs.appendChild(a)});let sb=bs;if(bs.classList.add("rbar"),t.__tog){let a=document.createElement("div");a.className="bt rtog",a.style.position="static",a.setAttribute("role","group"),a.setAttribute("aria-label","Which land to show"),[["Real land",!1],["Your landscape",!0]].forEach(([c,f])=>{let v=document.createElement("button");v.type="button",v.textContent=c;let b=f===I;v.className=b?"on":"",v.setAttribute("aria-pressed",b?"true":"false"),v.title=f?"The land your notes build: their emotions shape it, as on a problem map. Your pins stay where you put them.":"The real ground at this place, with your notes pinned on it.",v.onclick=S=>{S.stopPropagation(),b||t.__tog(f)},a.appendChild(v)}),bs.insertBefore(a,bs.firstChild)}(t.card||$s.length<2)&&(rs.style.display="none"),t.card&&(xi.style.display="none"),p.appendChild(bs);let Ss=document.createElement("button");Ss.type="button",Ss.className="bt",Ss.textContent="Download",Ss.style.position="static",bs.insertBefore(Ss,bs.firstChild);let Y0=!t.card&&$s.length>=2&&!!window.MediaRecorder&&!!HTMLCanvasElement.prototype.captureStream,Es=document.createElement("div");Es.className="dlm",Es.style.display="none",Es.innerHTML='<div class="dlh">DOWNLOAD, WITH THE LEGEND</div><button type="button" data-k="png">Picture of this view (PNG)</button>'+(Y0?'<button type="button" data-k="vid">Video of the tour</button>':""),p.appendChild(Es);let lu=document.createElement("div");lu.className="recb",lu.textContent="\u25CF RECORDING \xB7 the video downloads when the tour ends",p.appendChild(lu),Ss.onclick=a=>{a.stopPropagation(),Es.style.display=Es.style.display==="none"?"flex":"none"},p.addEventListener("pointerdown",a=>{a.target.closest&&a.target.closest(".dlm,.bt")||(Es.style.display="none")}),Es.onclick=a=>{let c=a.target.closest("button");c&&(a.stopPropagation(),Es.style.display="none",c.dataset.k==="png"?K0():J0())};let cu=()=>{if(t.title)return t.title;let a=w=>{let L=w.cloneNode(!0);return L.querySelectorAll("span,button,i,a,.psum,.chev").forEach(N=>N.remove()),L.textContent.replace(/[+\u2212\u25BE\u25B8]\s*$/,"").replace(/\s+/g," ").trim()},c=i.closest&&i.closest(".secb"),f=c&&c.previousElementSibling;if(f&&/plab/.test(f.className)&&a(f))return a(f);let v=i.closest&&i.closest(".coa"),b=v&&v.querySelector(".hd b");if(b&&b.textContent.trim())return b.textContent.trim();let S=i;for(let w=0;w<30&&S;w++){let L=S.previousElementSibling;for(;L;){let N=L.matches&&L.matches(".plab,.gsec,h2,h3")?[L]:L.querySelectorAll?[].slice.call(L.querySelectorAll(".plab,h2,h3")):[],P=U=>!(U.style&&U.style.display==="none")&&getComputedStyle(U).display!=="none",F=N.filter(P)[N.filter(P).length-1];if(F){let U=F.cloneNode(!0);U.querySelectorAll(".psum,.chev,button").forEach(z=>z.remove());let H=U.textContent.replace(/[+\u2212\u25BE\u25B8]\s*$/,"").replace(/\s+/g," ").trim();if(H)return H}L=L.previousElementSibling}S=S.parentElement}return"The landscape"},Z0=()=>[].slice.call(k.querySelectorAll(".r")).map(a=>{let c=a.querySelector("i"),f=a.textContent.replace(/\s+/g," ").trim();if(!f||/^Drag to turn/.test(f))return null;let v=null;if(c){let b=getComputedStyle(c);v={bg:b.backgroundColor,img:b.backgroundImage,br:b.borderTopColor,bw:parseFloat(b.borderTopWidth)||0,round:parseFloat(b.borderTopLeftRadius)>4,h:Math.min(12,c.offsetHeight||12)}}return{c:v,t:f}}).filter(Boolean);function Il(a,c,f){let v=String(c).split(/\s+/),b=[],S="";return v.forEach(w=>{let L=S?S+" "+w:w;a.measureText(L).width>f&&S?(b.push(S),S=w):S=L}),S&&b.push(S),b}function Ll(a,c,f,v){let b=18*c,S=f>760*c?2:1,w=(f-b*2-(S-1)*24*c)/S,L=Z0(),N=0;a.font=`${12.5*c}px Helvetica,Arial,sans-serif`;let P=L.map(W=>({r:W,L:Il(a,W.t,w-36*c)})),F=16*c,U=Math.ceil(P.length/S),H=[0,0];P.forEach((W,V)=>{let rt=S===2&&V>=U?1:0,et=b+rt*(w+24*c),gt=H[rt]+30*c;if(v){if(W.r.c){let J=W.r.c;a.save();let st=et,nt=gt+2*c,dt=26*c,xt=J.h*c;if(/gradient/.test(J.img)){let Lt=a.createLinearGradient(0,nt,0,nt+xt);Lt.addColorStop(0,"#cfc8b8"),Lt.addColorStop(1,"#7d7566"),a.fillStyle=Lt}else a.fillStyle=J.bg&&!/rgba\(0, 0, 0, 0\)/.test(J.bg)?J.bg:"#ccc";a.beginPath(),J.round?a.arc(st+xt/2,nt+xt/2,xt/2,0,7):a.rect(st,nt,dt,xt),a.fill(),J.bw&&(a.lineWidth=J.bw*c,a.strokeStyle=J.br,a.stroke()),a.restore()}a.fillStyle="#333",a.textBaseline="top",a.font=`${12.5*c}px Helvetica,Arial,sans-serif`,W.L.forEach((J,st)=>a.fillText(J,et+(W.r.c?36*c:0),gt+st*F))}H[rt]+=W.L.length*F+6*c}),N=Math.max(H[0],H[1])+30*c;let z=[(g?D.textContent+". ":"")+"Landscape after Vigneaux (2026) and Juarrero (2023).","The Bear Canyon Method is free to use; attribution to Operational Coherence is required. operationalcoherence.com/bcm \xB7 "+new Date().toISOString().slice(0,10)];a.font=`${11*c}px Helvetica,Arial,sans-serif`;let O=[];return z.forEach(W=>Il(a,W,f-b*2).forEach(V=>O.push(V))),v&&(a.fillStyle="#222",a.font=`bold ${11*c}px Helvetica,Arial,sans-serif`,a.textBaseline="top",a.fillText("LEGEND",b,10*c),a.fillStyle="#666",a.font=`${11*c}px Helvetica,Arial,sans-serif`,O.forEach((W,V)=>a.fillText(W,b,N+V*15*c))),N+O.length*15*c+14*c}function Sf(a,c,f,v,b,S,w,L){let N=ie.domElement;a.drawImage(N,f,v,b*c,S*c);let P=E.getBoundingClientRect();if(a.save(),a.beginPath(),a.rect(f,v,b*c,S*c),a.clip(),[].slice.call(E.children).forEach(F=>{let U=getComputedStyle(F);if(U.display==="none"||U.visibility==="hidden"||+U.opacity<.05)return;if(F.classList.contains("ldr")){let dt=/translate\(([-\d.]+)px,\s*([-\d.]+)px\)\s*rotate\(([-\d.]+)rad\)/.exec(F.style.transform||"");if(!dt)return;let xt=+dt[1],Lt=+dt[2],Et=+dt[3],It=parseFloat(F.style.width)||0;a.strokeStyle="rgba(255,255,255,.7)",a.lineWidth=3*c,a.beginPath(),a.moveTo(f+xt*c,v+Lt*c),a.lineTo(f+(xt+Math.cos(Et)*It)*c,v+(Lt+Math.sin(Et)*It)*c),a.stroke(),a.strokeStyle="rgba(20,20,20,.8)",a.lineWidth=1*c,a.stroke();return}let H=F.getBoundingClientRect();if(!H.width)return;let z=f+(H.left-P.left)*c,O=v+(H.top-P.top)*c,W=H.width*c,V=H.height*c,rt=F.textContent.trim();if(!rt)return;let et=/opacity\(([\d.]+)\)/.exec(F.style.filter||"");a.globalAlpha=(+U.opacity||1)*(et?+et[1]:1);let gt=U.backgroundColor,J=gt&&!/rgba\(0, 0, 0, 0\)|transparent/.test(gt),st=Math.min(V/2,(parseFloat(U.borderTopLeftRadius)||0)*c);if(J){a.fillStyle=gt,a.beginPath(),a.roundRect?a.roundRect(z,O,W,V,st):a.rect(z,O,W,V),a.fill();let dt=parseFloat(U.borderTopWidth)||0;dt&&(a.lineWidth=dt*c,a.strokeStyle=U.borderTopColor,a.stroke())}a.font=`${U.fontWeight} ${parseFloat(U.fontSize)*c}px ${U.fontFamily}`,a.textBaseline="middle",a.textAlign="center";let nt=parseFloat(U.letterSpacing)||0;try{a.letterSpacing=nt*c+"px"}catch{}J||(a.strokeStyle="rgba(255,255,255,.95)",a.lineWidth=3.5*c,a.lineJoin="round",a.strokeText(rt,z+W/2,O+V/2+.5*c)),a.fillStyle=U.color,a.fillText(rt,z+W/2,O+V/2+.5*c);try{a.letterSpacing="0px"}catch{}a.textAlign="left",a.globalAlpha=1}),w&&fe.style.display==="block"){let F=(fe.querySelector(".tt")||{}).textContent||"",U=(fe.querySelector(".tx")||{}).textContent||"",H=Math.min(620,b*.62)*c,z=14*c;a.font=`bold ${17*c}px Helvetica,Arial,sans-serif`;let O=F?Il(a,F,H-z*2):[];a.font=`${15*c}px Helvetica,Arial,sans-serif`;let W=U?Il(a,U,H-z*2):[],V=z*2+O.length*22*c+W.length*20*c+(O.length&&W.length?6*c:0),rt=f+12*c,et=v+14*c;a.fillStyle="rgba(255,255,255,.96)",a.fillRect(rt,et,H,V),a.strokeStyle="#222",a.lineWidth=c,a.strokeRect(rt,et,H,V),a.fillStyle="#111",a.textBaseline="top";let gt=et+z;a.font=`bold ${17*c}px Helvetica,Arial,sans-serif`,O.forEach(J=>{a.fillText(J,rt+z,gt),gt+=22*c}),O.length&&(gt+=6*c),a.font=`${15*c}px Helvetica,Arial,sans-serif`,a.fillStyle="#333",W.forEach(J=>{a.fillText(J,rt+z,gt),gt+=20*c})}L||hu(a,c,f,v,b,S),a.restore()}function Ef(a,c,f){a.save(),a.font=`bold ${12*c}px Helvetica,Arial,sans-serif`;try{a.letterSpacing="0px"}catch{}let v=a.measureText("THE BEAR CANYON METHOD \xB7 BY OPERATIONAL COHERENCE").width+48*1.4*c;return a.restore(),v<=f*c-36*c}function hu(a,c,f,v,b,S){a.save();let w="THE BEAR CANYON METHOD \xB7 BY OPERATIONAL COHERENCE";a.font=`bold ${12*c}px Helvetica,Arial,sans-serif`;try{a.letterSpacing=1.4*c+"px"}catch{}let L=a.measureText(w).width;if(Ef(a,c,b))a.fillStyle="rgba(255,255,255,.78)",a.fillRect(f+b*c-L-26*c,v+8*c,L+16*c,22*c),a.fillStyle="#222",a.textBaseline="middle",a.fillText(w,f+b*c-L-18*c,v+19*c);else{let N=["THE BEAR CANYON METHOD","BY OPERATIONAL COHERENCE"],P=Math.max.apply(null,N.map(U=>a.measureText(U).width)),F=f+b*c/2;a.fillStyle="rgba(255,255,255,.78)",a.fillRect(F-P/2-8*c,v+8*c,P+16*c,38*c),a.fillStyle="#222",a.textBaseline="middle",a.textAlign="center",N.forEach((U,H)=>a.fillText(U,F+.7*c,v+(19+16*H)*c)),a.textAlign="left"}try{a.letterSpacing="0px"}catch{}if(!S){a.restore();return}a.globalAlpha=.09,a.translate(f+b*c/2,v+S*c/2),a.rotate(-.32),a.font=`bold ${Math.max(28,b/17)*c}px Helvetica,Arial,sans-serif`,a.textAlign="center",a.fillStyle="#fff",a.fillText("THE BEAR CANYON METHOD",0,0),a.restore()}function wf(a,c,f,v){a.fillStyle="#111";let b=15,S=v.toUpperCase();for(;b>9;b-=.5){a.font=`bold ${b*c}px Helvetica,Arial,sans-serif`;try{a.letterSpacing="0px"}catch{}if(a.measureText(S).width+S.length*1.6*c*b/15<=f-36*c)break}try{a.letterSpacing=1.6*c*b/15+"px"}catch{}a.textBaseline="middle",a.fillText(v.toUpperCase(),18*c,24*c);try{a.letterSpacing="0px"}catch{}a.strokeStyle="#222",a.lineWidth=c,a.beginPath(),a.moveTo(18*c,44*c),a.lineTo(f-18*c,44*c),a.stroke()}let Tf=a=>"bcm-"+cu().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,48)+"-"+new Date().toISOString().slice(0,10)+"."+a;function Af(a,c){let f=document.createElement("a");f.href=URL.createObjectURL(a),f.download=c,document.body.appendChild(f),f.click(),setTimeout(()=>{URL.revokeObjectURL(f.href),f.remove()},4e3)}async function K0(){let a=ea,c=Math.max(2,a);if(yo)return;yo=!0;let f=Ss.textContent;Ss.textContent="Making it\u2026",ha(0),ie.setPixelRatio(c),Cn(),he(),go=!0,mo();try{await hp()}catch{}if(Ss.textContent=f,!Li)return;yo=!1;let v=ie.domElement,b=v.clientWidth,S=v.clientHeight,w=v.width/b,L=cu(),N=document.createElement("canvas").getContext("2d"),P=Ll(N,w,b*w,!1),F=52*w,U=document.createElement("canvas");U.width=Math.round(b*w),U.height=Math.round(S*w);let H=U.getContext("2d");H.fillStyle="#fff",H.fillRect(0,0,U.width,U.height),Sf(H,w,0,0,b,S,!0,!0);let z=0,O=U.height;try{let nt=H.getImageData(0,0,U.width,U.height).data,dt=U.width*4,xt=Lt=>{for(let Et=Lt*dt;Et<Lt*dt+dt;Et+=4)if(nt[Et]<238||nt[Et+1]<238||nt[Et+2]<238)return!0;return!1};for(;z<U.height&&!xt(z);)z++;for(;O>z&&!xt(O-1);)O--;O<=z&&(z=0,O=U.height)}catch{}let W=Ef(N,w,b),V=W?0:44*w,rt=14*w;z=Math.max(0,z-rt-(W?34*w:0)),O=Math.min(U.height,O+rt);let et=O-z,gt=et/w,J=document.createElement("canvas");J.width=Math.round(b*w),J.height=Math.round(F+V+et+P);let st=J.getContext("2d");st.fillStyle="#fff",st.fillRect(0,0,J.width,J.height),wf(st,w,J.width,L),st.drawImage(U,0,z,U.width,et,0,F+V,U.width,et),W?hu(st,w,0,F,b,gt):(hu(st,w,0,F-4*w,b,0),st.save(),st.globalAlpha=.09,st.translate(b*w/2,F+V+et/2),st.rotate(-.32),st.font=`bold ${Math.max(28,b/17)*w}px Helvetica,Arial,sans-serif`,st.textAlign="center",st.fillStyle="#fff",st.fillText("THE BEAR CANYON METHOD",0,0),st.restore()),st.save(),st.translate(0,F+V+et),Ll(st,w,J.width,!0),st.restore(),ie.setPixelRatio(a),Cn(),Je=!0;try{J.toBlob(nt=>{nt&&Af(nt,Tf("png"))},"image/png")}catch{alert("This picture could not be saved: the map imagery would not allow it.")}}var Rr=null;function J0(){if(Rr)return;Sn&&Pr(),du();let a=!Yn.classList.contains("shut");a&&Hi.onclick({stopPropagation(){}});let c=ie.domElement,f=c.clientWidth,v=c.clientHeight,b=c.width/f,S=cu(),w=document.createElement("canvas").getContext("2d"),L=Ll(w,b,f*b,!1),N=52*b,P=document.createElement("canvas");P.width=Math.round(f*b)&-2,P.height=Math.round(N+v*b+L)&-2;let F=document.createElement("canvas");F.width=P.width,F.height=Math.ceil(L),Ll(F.getContext("2d"),b,P.width,!0);let U=["video/mp4;codecs=avc1","video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"],H=U.find(V=>MediaRecorder.isTypeSupported(V))||"",z=P.captureStream(30),O=new MediaRecorder(z,H?{mimeType:H,videoBitsPerSecond:8e6}:void 0),W=[];O.ondataavailable=V=>{V.data&&V.data.size&&W.push(V.data)},O.onstop=()=>{let V=O.mimeType||H||"video/webm";Af(new Blob(W,{type:V}),Tf(/mp4/.test(V)?"mp4":"webm"))},Rr={cv:P,c:P.getContext("2d"),s:b,vw:f,h:v,TOP:N,bandCv:F,title:S,mr:O,legOpen:a,t0:performance.now()},p.classList.add("recording"),O.start(500)}function $0(){let a=Rr;if(!Sn){Rr=null,p.classList.remove("recording");try{a.mr.stop()}catch{}a.legOpen&&Yn.classList.contains("shut")&&Hi.onclick({stopPropagation(){}});return}let c=ie.domElement;if(c.clientWidth!==a.vw||c.clientHeight!==a.h)return;let f=a.c;f.fillStyle="#fff",f.fillRect(0,0,a.cv.width,a.cv.height),wf(f,a.s,a.cv.width,a.title),Sf(f,a.s,0,a.TOP,a.vw,a.h,!0),f.drawImage(a.bandCv,0,a.TOP+a.h*a.s)}let js=-1e9;for(let a=0;a<bt.length;a++)bt[a]>js&&(js=bt[a]);let Nl=[];[-h/2-16,h/2].forEach(a=>[te-30,js+14].forEach(c=>[-d/2,d/2].forEach(f=>Nl.push(new X(a,c,f)))));function Cr(){let a=new X(0,(te+js)/2-6,8),c=new X(0,290,330).normalize(),f=440;for(let U=0;U<6;U++){de.position.copy(a).addScaledVector(c,f),de.lookAt(a),de.updateMatrixWorld();let H=0;Nl.forEach(z=>{let O=z.clone().project(de);H=Math.max(H,Math.abs(O.x),Math.abs(O.y))}),f*=H/.99}de.position.copy(a).addScaledVector(c,f),de.lookAt(a),de.updateMatrixWorld();let v=1,b=-1,S=1,w=-1;Nl.forEach(U=>{let H=U.clone().project(de);v=Math.min(v,H.y),b=Math.max(b,H.y),S=Math.min(S,H.x),w=Math.max(w,H.x)});let L=new X(0,1,0).applyQuaternion(de.quaternion),N=new X(1,0,0).applyQuaternion(de.quaternion),P=Math.tan(de.fov*Math.PI/360)*f,F=L.multiplyScalar((v+b)/2*P).add(N.multiplyScalar((S+w)/2*P*de.aspect));a.add(F),de.position.copy(a).addScaledVector(c,f),Oe.target.copy(a),Oe.update(),Je=!0}let fe=document.createElement("div");fe.className="tourcap",fe.setAttribute("aria-live","polite"),p.appendChild(fe);let Sn=null,j0=new oi({color:"#ffffff",transparent:!0,opacity:.95,depthTest:!1,depthWrite:!1}),Rf=new oi({color:"#ffffff",transparent:!0,opacity:.3,depthTest:!1,depthWrite:!1}),Qs=new Ti,Q0=new be(new Wr(16,.9,8,72),j0),tg=new be(new Wr(16,3.4,8,72),Rf);[Q0,tg].forEach(a=>{a.rotation.x=-Math.PI/2,a.renderOrder=999,Qs.add(a)}),Qs.visible=!1,ge.add(Qs);function ao(a){if(_s.forEach(f=>f.el.classList.remove("tfoc")),!a||!a.at){Qs.visible=!1,Je=!0;return}Qs.position.set(Pt(a.at[0]),Tt(a.at[0],a.at[1])+2,Dt(a.at[1])),Qs.visible=!0;let c={};(((a.title||"")+" "+(a.cap||a.text||"")).match(/\b[NP]\d+\b/g)||[]).forEach(f=>{c[f]=1}),_s.forEach(f=>{/\bnl\b/.test(f.el.className)&&c[f.el.textContent.trim()]&&f.el.classList.add("tfoc")}),Je=!0}function eg(a){if(!Qs.visible)return;let c=Math.sin(a/280);Qs.scale.setScalar(1+.07*c),Rf.opacity=.26+.14*c}let Cf=a=>a<.5?2*a*a:1-Math.pow(-2*a+2,2)/2;function ng(){let a=de.position.clone(),c=Oe.target.clone();Cr();let f=de.position.clone(),v=Oe.target.clone();return de.position.copy(a),Oe.target.copy(c),de.lookAt(c),[f,v]}function Pf(a){let c=$s[a];if(a<ro||!c||c.grp==null||!t.actMean)return"";let f=$s[a-1];return(a===ro||!f||f.grp!==c.grp)&&t.actMean[c.grp]||""}function ig(a){let c=$s[a],f=t.groups||[];fe.innerHTML='<div class="ta"></div><div class="tm"></div><div class="tt"></div><div class="tx"></div><div class="tp"><i></i></div>';let v=Pf(a);fe.querySelector(".tm").textContent=v,fe.querySelector(".tm").style.display=v?"":"none",fe.querySelector(".ta").textContent=c.act||f[c.grp]||"",fe.querySelector(".tt").textContent=(a<ro?"":a-ro+1+" \xB7 ")+(c.title||""),fe.querySelector(".tx").textContent=String(c.cap||c.text||"").replace(/\s*\(\s*(?:after\s+)?Vigneaux,?\s*2026\s*\)/g,"").replace(/\s+in Vigneaux \(2026\)/g,"")}let uu=!1;function Pr(){Sn&&(Sn=null,ao(null),p.classList.remove("touring"),Oe.enabled=!0,fe.style.display="none",Zn.textContent="Play the tour",Zn.dataset.st="play",Zn.title="",ra.style.display=Tr.style.display=Ar.style.display="none",uu&&(uu=!1,p.classList.contains("fs")&&xi.onclick()),Ks.forEach(a=>a.el.classList.remove("on")),t.onHL&&t.onHL(null),_i=!1,Cr(),Je=!0)}function If(){let a=Sn;!a||a.paused!=null||(a.paused=(performance.now()-a.start)/1e3,Oe.enabled=!0,Zn.textContent="Play",Zn.dataset.st="play",Je=!0)}function sg(){let a=Sn;if(!a||a.paused==null)return;let c=a.legs[0];for(let f of a.legs)a.paused>=f.t0&&(c=f);c.a=[de.position.clone(),Oe.target.clone()],a.start=performance.now()-c.t0*1e3,a.paused=null,Oe.enabled=!1,Zn.textContent="Pause",Zn.dataset.st="pause",pn=null,ss(),Je=!0}function du(){if(Sn)return Sn.paused!=null?sg():If();!t.card&&!p.classList.contains("fs")&&(uu=!0,xi.onclick());let[a,c]=ng(),f=a.distanceTo(c),v=$s.length,b=+window.gsmTourSlow||1,S=1.2*b,w=[],L=(F,U)=>(Math.max(2.4,Math.min(6,((F.title||"")+" "+(F.cap||F.text||"")).split(/\s+/).length/3.3))+Math.min(5,Pf(U).split(/\s+/).filter(Boolean).length/3.6))*b,N=[de.position.clone(),Oe.target.clone()];$s.forEach((F,U)=>{if(!F.at){w.push({i:U,a:N,b:[a.clone(),c.clone()],fly:S,hold:L(F,U)}),N=[a.clone(),c.clone()];return}let H=new X(Pt(F.at[0]),Tt(F.at[0],F.at[1]),Dt(F.at[1])),z=-.55+1.1*(v>1?U/(v-1):.5),O=.74,W=Math.max(Oe.minDistance+10,f*.55),V=H.clone().add(new X(Math.sin(O)*Math.sin(z),Math.cos(O),Math.sin(O)*Math.cos(z)).multiplyScalar(W)),rt=H.clone().add(new X(0,W*.08,0));w.push({i:U,a:N,b:[V,rt],fly:S,hold:L(F,U)}),N=[V,rt]}),w.push({i:-1,a:N,b:[a,c],fly:1.4*b,hold:0});let P=0;w.forEach(F=>{F.t0=P,P+=F.fly+F.hold}),p.classList.add("touring"),Sn={legs:w,start:performance.now(),total:P,cur:-2,paused:null},Oe.enabled=!1,fe.style.display="block",Zn.textContent="Pause",Zn.dataset.st="pause",Zn.title="Escape also ends the tour",ra.style.display=Tr.style.display=Ar.style.display="inline-block",pn=null,ss(),Je=!0}function Lf(a){let c=Sn;if(!c)return;let f=c.legs.findIndex(S=>S.i===c.cur);f<0&&(f=0);let v=Math.max(0,Math.min(c.legs.length-1,f+a));if(v===c.legs.length-1&&a>0&&f===c.legs.length-2){Pr();return}let b=c.legs[v];b.a=[de.position.clone(),Oe.target.clone()],c.start=performance.now()-b.t0*1e3,c.paused=null,c.cur=-2,Oe.enabled=!1,Zn.textContent="Pause",Zn.dataset.st="pause",pn=null,ss(),Je=!0}Tr.onclick=a=>{a.stopPropagation(),Lf(-1)},Ar.onclick=a=>{a.stopPropagation(),Lf(1)};function rg(a){let c=Sn;if(c.paused!=null){Oe.update();return}let f=(a-c.start)/1e3;if(f>=c.total){Pr();return}let v=c.legs[0];for(let w of c.legs)f>=w.t0&&(v=w);if(eg(a),v.i!==c.cur)if(c.cur=v.i,ao(v.i>=0?$s[v.i]:null),v.i>=0){ig(v.i);let w=v.i-ro;Ks.forEach((L,N)=>L.el.classList.toggle("on",N===w)),t.onHL&&t.onHL(w>=0?w:null)}else fe.style.display="none",Ks.forEach(w=>w.el.classList.remove("on")),t.onHL&&t.onHL(null);let b=Cf(Math.min(1,(f-v.t0)/v.fly));de.position.lerpVectors(v.a[0],v.b[0],b),Oe.target.lerpVectors(v.a[1],v.b[1],b),de.lookAt(Oe.target);let S=fe.querySelector(".tp i");S&&(S.style.width=(100*f/c.total).toFixed(1)+"%"),Je=!0}var xn=null;let zi=new Ti;ge.add(zi);let oo=new sn({color:"#f2b400",roughness:.4,emissive:"#5a3c00",emissiveIntensity:.35}),lo=new oi({color:"#111111"});ki(oo,9),ki(lo,8);let fu=new oi({color:"#f2b400",transparent:!0,opacity:.5,depthTest:!1,depthWrite:!1,side:kn}),Nf=(a,c,f)=>{if(c===0)return"START";if(c===f-1)return"GOAL";let v=null,b=4.5;return t.notes.forEach(S=>{let w=Math.hypot(S.x-a[0],S.y-a[1]);w<b&&(b=w,v=S)}),v?{k:(t.np||"N")+v.k,n:v}:{k:"a turn",n:null}};function Df(a){let c=vs[a];if(!c||!c.stops||c.stops.length<3)return null;let f=c.rp,v=[],b=[],S=0,w={};c.stops.forEach((P,F)=>{if(F&&Math.hypot(P[0]-c.stops[F-1][0],P[1]-c.stops[F-1][1])<3&&F<c.stops.length-1){(w[v.length-1]=w[v.length-1]||[]).push(P);return}let U=-1,H=1e9;for(let z=S;z<f.length;z++){let O=Math.hypot(f[z][0]-P[0],f[z][1]-P[1]);if(O<4.5){U=z;break}O<H&&(H=O,U=z)}F===c.stops.length-1&&(U=f.length-1),F===0&&(U=0),S=U,v.push(P),b.push(U)});let L=v.map((P,F)=>{let U=Nf(P,F,v.length);if(typeof U=="string"||!w[F])return U;let H=[U.k];return w[F].forEach(z=>{let O=Nf(z,1,3);typeof O!="string"&&O.n&&H.indexOf(O.k)<0&&H.push(O.k)}),{k:H.join(" + "),n:U.n,all:H}}),N=v.length-2;if(N>9){let P=Math.min(7,Math.max(3,Math.round(N/7))),F=et=>typeof L[et]=="string"||!L[et].n?null:L[et].n.e,U=[];for(let et=1;et<N;et++)U.push({at:et,s:Math.hypot(v[et+1][0]-v[et][0],v[et+1][1]-v[et][1])+(F(et)!==F(et+1)?14:0)});let H=U.sort((et,gt)=>gt.s-et.s).slice(0,P-1).map(et=>et.at).sort((et,gt)=>et-gt),z=[],O=1;H.concat([N]).forEach(et=>{let gt=[];for(let J=O;J<=et;J++)gt.push(J);gt.length&&z.push(gt),O=et+1});let W=[v[0]],V=[0],rt=[L[0]];return z.forEach((et,gt)=>{let J=et.reduce((Et,It)=>Et+v[It][0],0)/et.length,st=et.reduce((Et,It)=>Et+v[It][1],0)/et.length,nt=[],dt={},xt=null,Lt=1e9;et.forEach(Et=>{let It=L[Et];if(typeof It=="string"||!It.n)return;(It.all||[It.k]).forEach(Ut=>{nt.indexOf(Ut)<0&&nt.push(Ut)}),It.n.e!=null&&(dt[It.n.e]=(dt[It.n.e]||0)+(It.all?It.all.length:1));let Gt=Math.hypot(It.n.x-J,It.n.y-st);Gt<Lt&&(Lt=Gt,xt=It.n)}),W.push([J,st]),V.push(b[et[et.length-1]]),rt.push({k:"Cluster "+(gt+1),n:xt,cl:{i:gt+1,ids:nt,E:dt,pts:et.map(Et=>v[Et]),cx:J,cy:st}})}),W.push(v[v.length-1]),V.push(b[b.length-1]),rt.push(L[L.length-1]),{k:a,w:c,st:W,idx:V,names:rt,ncl:z.length,nstops:N}}return{k:a,w:c,st:v,idx:b,names:L}}let tr=new Ti;ge.add(tr);let aa=[];function ag(a){for(;tr.children.length;)tr.children.pop().geometry.dispose();aa.forEach(c=>{c.hid=!0,c.el.style.display="none"}),aa=[],a.names.forEach(c=>{if(typeof c=="string"||!c.cl)return;let f=c.cl,v=Object.keys(f.E).sort((z,O)=>f.E[O]-f.E[z])[0],b=v!=null?`rgb(${t.emo[v][1].join(",")})`:"#555",S=Math.max(7,Math.min(60,Math.max(...f.pts.map(z=>Math.abs(z[0]-f.cx)))+6)),w=Math.max(7,Math.min(45,Math.max(...f.pts.map(z=>Math.abs(z[1]-f.cy)))+6)),L=[];for(let z=0;z<72;z++){let O=z/72*Math.PI*2,W=Math.max(1,Math.min(h-1,f.cx+Math.cos(O)*S)),V=Math.max(1,Math.min(d-1,f.cy+Math.sin(O)*w));L.push(new X(Pt(W),Tt(W,V),Dt(V)))}let N=new Ci(L,!0),P=ki(new sn({color:new Ce(b),roughness:.8,opacity:1}),10),F=ki(new sn({color:16777215,roughness:.9,opacity:.9}),9),U=Math.max(14,Math.round(N.getLength()/7));for(let z=0;z<U;z++){let O=z/U,W=(z+.55)/U,V=new be(Bi(N,3.6,3.4,12,O,W),F);V.renderOrder=23,V.userData.cl=f.i,tr.add(V);let rt=new be(Bi(N,2.2,3.6,12,O,W),P);rt.renderOrder=24,rt.userData.cl=f.i,tr.add(rt)}let H=ui(String(f.i),"wl",f.cx,Math.max(2,f.cy-w),4,7,-13,-13);H.el.style.background=b,H.el.style.color="#fff",H.el.style.borderColor="#fff",H.cl=f.i,aa.push(H)})}function Ff(a){tr.children.forEach(c=>{let f=c.userData.cl===a;c.material=c.material,c.visible=!0,c.material.opacity=f?1:.35}),aa.forEach(c=>{c.el.style.opacity=c.cl===a?"1":"0.45"})}let Dl=(a,c,f)=>{let v=a.filter((S,w)=>w%2===0||w===a.length-1).map(S=>new X(Pt(S[0]),Tt(S[0],S[1])+2+c*.4,Dt(S[1])));if(v.length<2)return null;v.length===2&&v.splice(1,0,v[0].clone().lerp(v[1],.5));let b=new Ci(v);return{c:b,g:Bi(b,f*2.4,f>2.5?1.6:f>1.5?1.8:1.6)}};function pu(){for(;zi.children.length;){let a=zi.children.pop();a.geometry.dispose(),a.material!==oo&&a.material!==lo&&a.material!==fu&&a.material.dispose()}}let Uf=0;function Of(a){let c=window.gsmNav;if(!c)return;let f=Uf;Uf=a,!(c.busy()||a===f)&&(!f&&a?c.push("walk",()=>ws(),{h:i}):a?a>f?c.push("walkstep",()=>er(f-1),{h:i,f}):c.dropWhile(v=>v.k==="walkstep"&&v.x&&v.x.h===i&&v.x.f>=a):c.dropLast(v=>v.k==="walk"&&v.x&&v.x.h===i))}let og=a=>{let c=String(a).slice((t.np||"N").length);return t.notes.find(f=>String(f.k)===c)||null};function mu(a,c){let f=a.names[c],v=a.st.length-1,b={i:c,n:v,k:a.k,goal:c===v,x:a.st[c]?a.st[c][0]:null,y:a.st[c]?a.st[c][1]:null,name:typeof f=="string"?f:f.k,ks:[],E:{},cl:!1};if(typeof f!="string"){let S=f.cl?f.cl.ids:f.n?f.all||[f.k]:[];b.cl=!!f.cl,b.nt=[],S.forEach(w=>{let L=og(w);L&&(b.ks.push(+L.k),b.nt.push({id:(t.np||"N")+L.k,t:String(L.t||""),e:L.e,emo:L.e!=null&&t.emo[L.e]?t.emo[L.e][0].toLowerCase():null,rgb:L.e!=null&&t.emo[L.e]?"rgb("+t.emo[L.e][1].join(",")+")":null}),L.e!=null&&(b.E[L.e]=(b.E[L.e]||0)+1))})}return b}let Ir=document.createElement("div");Ir.className="wnp",p.appendChild(Ir);let gu=a=>String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");function lg(a){Ir.innerHTML='<div class="wnph">THE NOTES HERE</div>'+a.ks.map(c=>{let f=t.notes.find(v=>String(v.k)===String(c));return f?'<div class="wnr"><b>'+gu((t.np||"N")+f.k)+"</b>"+(f.e!=null?' <span class="wne" style="background:rgb('+t.emo[f.e][1].join(",")+')"></span>'+t.emo[f.e][0].toLowerCase():"")+" \xB7 "+gu(String(f.t||"").replace(/\s+/g," "))+"</div>":""}).join("")}function Bf(a,c,f,v){let b=fe.querySelector(".wk"),S=a.names,w=L=>typeof L=="string"?L:L.k;if(S.forEach((L,N)=>{if(N){let F=document.createElement("i");F.textContent="\u203A",b.appendChild(F)}let P=document.createElement("span");P.textContent=w(L),P.className=f?"dn":N===c?"at":N===c-1?"fr":N<c?"dn":"",P.title=N?"Go to stop "+N:"The start",P.onclick=F=>{F.stopPropagation(),er(N)},b.appendChild(P)}),t.onAhead){let L=document.createElement("i");L.textContent="\u203A",b.appendChild(L);let N=document.createElement("span");N.textContent="LOOKING AHEAD",N.className=f?v&&v.names&&v.names.length>1?"dn":"at":"",N.title="What the landscape may be disposed to do, if this pathway is followed to the end",N.onclick=P=>{P.stopPropagation(),oa(0)},b.appendChild(N),f&&v&&v.names&&v.names.length>1&&v.names.forEach((P,F)=>{let U=document.createElement("i");U.textContent="\u203A",b.appendChild(U);let H=document.createElement("span");H.textContent=P,H.className=F===v.step?"at":F<v.step?"dn":"",H.onclick=z=>{z.stopPropagation(),oa(F)},b.appendChild(H)})}}function er(a){let c=xn;if(!c)return;let f=c.st.length;a=Math.max(0,Math.min(f-1,a)),c.i=a,c.ah=null,Of(a+1),pu();let v=c.w.ri,b=c.idx[Math.max(0,a-1)],S=c.idx[a];if(a&&b>0){let H=Dl(c.w.rp.slice(0,b+1),v,.9);H&&zi.add(new be(H.g,ki(new sn({color:c.k==="B"?"#666666":sa[c.k]||"#111",roughness:.8}),7)))}let w=a?Dl(c.w.rp.slice(b,Math.max(b+2,S+1)),v,2.1):null;if(w){zi.add(new be(w.g,oo)),zi.add(new be(w.g.clone(),fu));let H=Dl(c.w.rp.slice(b,Math.max(b+2,S+1)),v,3.6);H&&zi.add(new be(H.g,lo));let z=w.c.getLength(),O=Math.max(0,1-13/z);zi.add(new be(Bi(w.c,11,1.9,16,O,1,!0),oo)),zi.add(new be(Bi(w.c,14.5,1.8,16,Math.max(0,O-1.5/z),1,!0),lo))}zi.children.forEach(H=>{H.renderOrder=H.material===oo?22:H.material===lo?21:H.material===fu?19:20});let L=c.names,N=L[a],P=L[Math.max(0,a-1)];ao({at:c.st[a],title:(a?[P,N]:[N]).map(H=>typeof H=="string"?"":H.k).join(" ")}),c.ncl&&Ff(N&&N.cl?N.cl.i:-1);let F=mu(c,a),U=null;if(t.onStop)try{U=t.onStop(F)}catch{U=null}else if(t.onWalk)try{t.onWalk(a,f-1)}catch{}kf(c,a,F,U),fe.scrollTop=0,nr.disabled=a<=0,ir.textContent=a>=f-1?t.onAhead?"Look ahead \u203A":"Done":"Next \u203A",Gf(a),_u(),Je=!0}function kf(a,c,f,v){let b=a.st.length,S=a.names[c];if(Vf(!1),Bf(a,c,!1),fe.querySelector(".ta").textContent="PATHWAY "+a.k+(c?" \xB7 STOP "+c+" OF "+(b-1)+" \xB7 "+(f.goal?"THE GOAL":String(f.name).toUpperCase()):" \xB7 START \xB7 THE LANDSCAPE AS IT IS NOW"),v)fe.querySelector(".tx").innerHTML=v.story||"",fe.querySelector(".wbk").innerHTML=(v.blocks||[]).map(w=>'<div class="wb1"><span class="wbl">'+gu(w.lab)+"</span> "+w.html+"</div>").join("");else{let w=typeof S=="string"?null:S.n;fe.querySelector(".tx").textContent=S==="GOAL"?t.goalText||"The goal.":w?String(w.t||"").slice(0,220):""}Ir.classList.remove("on"),sr.classList.toggle("off",!f.ks.length||!!(v&&v.said)),sr.textContent="The notes here",lg(f)}function oa(a){let c=xn;if(!c||!t.onAhead)return;let f=null;try{f=t.onAhead(a)}catch{f=null}if(!f){ws();return}c.ah=f,pu(),ao(null),c.ncl&&Ff(-1);let v=Dl(c.w.rp,c.w.ri,1.2);if(v){let b=new be(v.g,ki(new sn({color:c.k==="B"?"#666666":sa[c.k]||"#111",roughness:.8}),7));b.renderOrder=20,zi.add(b)}Hf(c,f),fe.scrollTop=0,nr.disabled=!1,ir.textContent=f.max&&f.step<f.max?"Next \u203A":"Done",Gf(c.st.length+(f.step||0)),_u(),Je=!0}function Hf(a,c){Vf(!0),Bf(a,-1,!0,c),fe.querySelector(".ta").textContent="PATHWAY "+a.k+" \xB7 LOOKING AHEAD, IF THIS PATHWAY IS FOLLOWED TO THE END"+(c.label?" \xB7 "+c.label:c.max?" \xB7 STEP "+c.step+" OF "+c.max:""),fe.querySelector(".tx").innerHTML=c.story||"",fe.querySelector(".wbk").innerHTML=c.side||"",Ir.classList.remove("on"),sr.classList.add("off")}function cg(a){if(!t.card)return;fe.style.removeProperty("height"),fe.style.removeProperty("overflow-y");let c=0,f=()=>{c=Math.max(c,fe.offsetHeight)};for(let b=0;b<a.st.length;b++){let S=mu(a,b),w=null;if(t.onStop)try{w=t.onStop(S)}catch{w=null}kf(a,b,S,w),f()}for(let b=0;b<(a.na||0);b++){let S=null;try{S=t.onAhead(b,"text")}catch{S=null}S&&(Hf(a,S),f())}let v=Math.max(160,Math.round(window.innerHeight*.45));c=Math.min(v,c||v),a.capH=c,fe.style.setProperty("height",c+"px","important"),fe.style.setProperty("overflow-y","auto","important")}function hg(){fe.style.removeProperty("height"),fe.style.removeProperty("overflow-y")}let xu=new X;function _u(){let a=xn;if(!a)return;if(p.classList.contains("capdock")){fe.style.top="",(p.classList.contains("fs")||p.classList.contains("cfs"))&&Math.abs(fe.offsetHeight+16-(p._capH||0))>2&&Cn();return}let c=ie.domElement.clientWidth,f=ie.domElement.clientHeight,v=parseFloat(ie.domElement.style.marginLeft)||0,b=a.idx[Math.max(0,a.i-1)],S=a.idx[a.i],w=[];for(let V=b;V<=S;V+=Math.max(1,Math.floor((S-b)/12)))w.push(a.w.rp[V]);w.push(a.w.rp[S]);let L=w.map(V=>(xu.set(Pt(V[0]),Tt(V[0],V[1])+2,Dt(V[1])).project(de),[v+(xu.x*.5+.5)*c,(-xu.y*.5+.5)*f])),N=fe.offsetWidth,P=fe.offsetHeight,F=p.clientWidth,U=p.clientHeight,H=18,z=[[v+12,44],[v+12,U-P-12],[F-N-12,U-P-12],[F-N-12,44]],O=z[0],W=1e9;z.forEach(([V,rt])=>{let et=L.filter(([gt,J])=>gt>V-H&&gt<V+N+H&&J>rt-H&&J<rt+P+H).length;et<W&&(W=et,O=[V,rt])}),fe.style.left=Math.max(v+4,O[0])+"px",fe.style.right="auto",fe.style.top=Math.max(4,O[1])+"px"}let la=null;function ug(){!t.card||la||(la={fs:!p.classList.contains("fs"),leg:!Yn.classList.contains("shut"),z:Oe.enableZoom,p:Oe.enablePan},la.fs&&(ou(),p.classList.add("fs"),document.documentElement.style.overflow="hidden"),p.classList.add("console"),Yn.classList.add("shut"),Hi.textContent="Legend",Oe.enableZoom=!1,Oe.enablePan=!1,_i=!1,Cn())}function dg(){if(!la)return;let a=la;la=null,p.classList.remove("console"),Oe.enableZoom=a.z,Oe.enablePan=a.p,Ir.classList.remove("on"),a.leg&&(Yn.classList.remove("shut"),Hi.textContent="Hide legend"),a.fs&&(p.classList.remove("fs"),document.documentElement.style.overflow="",xi.textContent="Full screen"),_i=!1,Cn()}function zf(a){Sn&&Pr(),a=a||so||"A";let c=Df(a);if(!c)return;if(t.onWalkStart)try{t.onWalkStart(a,c.names.map((b,S)=>S?mu(c,S):null))}catch{}let f=Df(a)||c;xn=f,p.classList.add("walking"),pn=null,ss(),ug(),Object.keys(vs).forEach(b=>{let S=vs[b];S.mat.opacity=b===f.k?.22:.06,S.edge&&(S.edge.material.opacity=b===f.k?.15:.05),S.shell&&(S.shell.opacity=.05),(S.nums||[]).forEach(w=>{w.hid=!0}),S.badges.forEach(w=>{w.el.style.opacity=.2})}),f.ncl&&ag(f);let v=0;if(t.onAhead)try{let b=t.onAhead(0,!0);v=b?b.names&&b.names.length?b.names.length:1:0}catch{v=0}f.na=v,yn.min=0,yn.max=String(f.st.length-1+v),cg(f),Cn(),er(0)}Oe.addEventListener("end",()=>{xn&&_u()});function ws(){if(xn){for(Fl(!1),xn=null,Of(0),pu();tr.children.length;)tr.children.pop().geometry.dispose();if(aa.forEach(a=>{a.hid=!0,a.el.style.display="none"}),aa=[],ao(null),p.classList.remove("walking"),fe.style.display="none",hg(),fe.innerHTML="",fe.style.top="",fe.style.right="",ru(),Mu(),t.onWalk)try{t.onWalk(null)}catch{}dg(),Je=!0}}let co=document.createElement("div");co.className="walkbar";let ho=document.createElement("button"),nr=document.createElement("button"),ir=document.createElement("button"),ca=document.createElement("button"),sr=document.createElement("button");ho.className="bt wpl",nr.className="bt",ca.className="bt wend",ir.className="bt wnx",sr.className="bt wnts",nr.textContent="\u2039 Back",ir.textContent="Next \u203A",ca.textContent="\u2715",ca.title="End the walk (Esc)",ca.setAttribute("aria-label","End the walk"),sr.textContent="The notes here",[nr,ir,ca,sr].forEach(a=>{a.type="button",co.appendChild(a)}),ho.type="button";let yn=document.createElement("input");yn.type="range",yn.className="wsld",yn.step="1",yn.min="0",yn.max="2",yn.value="0",yn.setAttribute("aria-label","Move along the pathway"),co.insertBefore(yn,nr);let yu=0,vu=!1;function Gf(a){vu=!0,yn.value=String(a);let c=(a-+yn.min)/Math.max(1,+yn.max-+yn.min);yn.style.setProperty("--p",(100*c).toFixed(1)+"%"),vu=!1}function fg(){yu=0;let a=xn;if(!a)return;let c=+yn.value,f=a.st.length;if(c<=f-1)(a.ah||a.i!==c)&&er(c);else{let v=c-f;(!a.ah||a.ah.step!==v)&&oa(v)}}yn.addEventListener("input",a=>{a.stopPropagation(),!vu&&(yn.style.setProperty("--p",(100*(+yn.value-+yn.min)/Math.max(1,+yn.max-+yn.min)).toFixed(1)+"%"),yu||(yu=requestAnimationFrame(fg)))}),["pointerdown","click","keydown"].forEach(a=>yn.addEventListener(a,c=>c.stopPropagation()));function Vf(a){(co.parentNode!==fe||!fe.querySelector(":scope > .wrow"))&&(fe.innerHTML='<div class="wk"></div><div class="ta"></div><div class="wrow"><div class="tx"></div><div class="wbk"></div></div>',fe.appendChild(co)),fe.querySelector(".wk").innerHTML="",fe.querySelector(".ta").textContent="",fe.querySelector(".tx").innerHTML="",fe.querySelector(".wbk").innerHTML="",fe.querySelectorAll(".tx, .wbk").forEach(c=>c.classList.toggle("wah",a))}let rr=!1,uo=null,Lr=document.createElement("div");Lr.className="wplb",Lr.innerHTML="<i></i>";function Wf(a){let c=Lr.firstChild;if(c.style.transition="none",c.style.width="0%",!a){Lr.style.display="none";return}Lr.parentNode!==fe&&fe.appendChild(Lr),Lr.style.display="block",c.offsetWidth,c.style.transition="width "+a+"ms linear",c.style.width="100%"}function Fl(a){rr=!!a,clearTimeout(uo),uo=null,Wf(0),ho.textContent=rr?"\u275A\u275A Pause":"\u25B6 Play",ho.title=rr?"Pause the walk":"Play the walk on its own",p.classList.toggle("wplaying",rr)}function pg(){if(clearTimeout(uo),uo=null,!rr||!xn)return;let a=xn;if(a.ah&&!(a.ah.max&&a.ah.step<a.ah.max)){Fl(!1);return}let c=fe.querySelector(".tx"),f=c?c.textContent.length:300,v=Math.min(14e3,5e3+f*12);Wf(v),uo=setTimeout(()=>{rr&&xn===a&&ir.onclick({stopPropagation(){}})},v)}ho.onclick=a=>{a.stopPropagation(),xn&&(Fl(!rr),rr&&pg())},Fl(!1),nr.onclick=a=>{a.stopPropagation();let c=xn;c&&(c.ah?c.ah.max&&c.ah.step>c.ah.min?oa(c.ah.step-1):er(c.st.length-1):er(c.i-1))},ir.onclick=a=>{a.stopPropagation();let c=xn;c&&(c.ah?c.ah.max&&c.ah.step<c.ah.max?oa(c.ah.step+1):ws():c.i>=c.st.length-1?t.onAhead?oa(0):ws():er(c.i+1))},ca.onclick=a=>{a.stopPropagation(),ws()},sr.onclick=a=>{a.stopPropagation();let c=Ir.classList.toggle("on");sr.textContent=c?"Hide the notes":"The notes here"};let fo=document.createElement("div");fo.className="wad",fo.innerHTML='<span class="wadt">See the dynamics of change in action</span>',p.appendChild(fo);let Nr=document.createElement("button");Nr.type="button",Nr.className="bt wgo",Nr.style.position="static",Nr.textContent="Walk through it and look ahead",fo.appendChild(Nr);function Mu(){let a=so||"A",c=vs[a]&&vs[a].stops&&vs[a].stops.length>=3;fo.style.display=t.card&&c?"":"none",Nr.title="Pathway "+a+", stop by stop, then what the landscape may be disposed to do if it is followed to the end"}Nr.onclick=a=>{a.stopPropagation(),xn?ws():zf()},document.addEventListener("keydown",a=>{!xn||!i.isConnected||a.target!==yn&&(a.key==="ArrowRight"?(a.preventDefault(),ir.onclick(a)):a.key==="ArrowLeft"?(a.preventDefault(),nr.onclick(a)):a.key==="Escape"&&ws())}),Mu(),Zn.onclick=a=>{a.stopPropagation(),du()},ra.onclick=a=>{a.stopPropagation(),Pr()},p.addEventListener("pointerdown",a=>{Sn&&!(a.target.closest&&a.target.closest(".bt,.grfs"))&&If()}),Pl.onclick=()=>{Sn&&Pr(),_i=!1,Cr()},xi.onclick=()=>{let a=!p.classList.contains("fs");a&&ou(),_i=!1,p.classList.toggle("fs",a),t.onFs&&t.onFs(a,p),xi.textContent=a?"Close full screen":"Full screen",document.documentElement.style.overflow=a?"hidden":"",Cn()};let Xf=a=>{if(a.key!=="Escape")return;Sn?Pr():p.classList.contains("fs")&&xi.onclick();let c=p.classList.contains("fs");xi.textContent==="Close full screen"!==c&&(xi.textContent=c?"Close full screen":"Full screen",c||(document.documentElement.style.overflow=""),_i=!1,Cn())};document.addEventListener("keydown",Xf);let Je=!0,Li=!0,Ul=0,bu=!1;var po=!1,qf=0,Gi=null;function Ol(){Gi&&(Gi.el.remove(),Gi=null)}function Cn(){let a=p.classList.contains("fs"),c=a?window.innerWidth:p.clientWidth;if(!c)return;let f=t.card&&i.closest(".gtfs-on"),v=(a||f)&&p.classList.contains("capdock"),b=a?window.innerHeight:Math.round(f?Math.max(v?520:420,window.innerHeight*(v?1:.78)-(v?72:0)):Math.max(c<480&&!t.card?240:300,Math.min(t.card?520:620,c*(t.card?.62:.56))));p.classList.toggle("cfs",!!f),f&&ou(),k.style.display=G.style.display=f||y?"none":"";let S=(a||f)&&!Yn.classList.contains("shut")?Math.min(340,Math.round(c*.86)):0,w=Math.max(200,c-S);typeof fe<"u"&&(fe.style.right=v?"12px":fe.style.right);let L=v&&typeof fe<"u"?fe.offsetHeight+16:0,N=Math.max(240,b-L-(L&&ie.domElement.offsetTop||0));p._capH=L,p.style.height=a?"":b+"px",ie.setSize(w,N),ie.domElement.style.marginLeft=S+"px",E.style.left=S+"px",D.style.left=S+6+"px",typeof fe<"u"&&(fe.style.left=S+12+"px"),typeof rs<"u"&&(rs.style.left=S+w/2+"px",rs.style.bottom=L?L+14+"px":"");let P=p.querySelector(".fslay");P&&(P.style.left=S+12+"px",P.style.maxWidth=Math.max(220,w*.62)+"px"),de.aspect=w/N,de.fov=30,de.updateProjectionMatrix(),Ul=c,typeof Cr=="function"&&!_i&&Cr(),Je=!0}let Bl=window.ResizeObserver?new ResizeObserver(Cn):null;Bl&&Bl.observe(p),window.addEventListener("resize",Cn);let _i=!1;Oe.addEventListener("start",()=>{_i=!0,Ol()}),Oe.addEventListener("change",()=>{Je=!0,pn||(ei.style.display="none")});let kl=new X,as=new X,Su=new X;function mo(){let a=ie.domElement.clientWidth,c=ie.domElement.clientHeight,f=[],v=[],b=new X(0,1,0).applyQuaternion(de.quaternion);_s.forEach(P=>{if(!P.head||P.hid||P.off||(as.copy(P.head).project(de),as.z>1))return;Su.copy(P.head).addScaledVector(b,2.8).project(de);let F=1.5*Math.max(3,Math.hypot((Su.x-as.x)*.5*a,(Su.y-as.y)*.5*c));v.push({o:P,x:(as.x*.5+.5)*a,y:(-as.y*.5+.5)*c,r:F})});let S=[];pf.forEach(P=>{as.copy(P).project(de),as.z<=1&&S.push([(as.x*.5+.5)*a,(-as.y*.5+.5)*c])});let w=(P,F,U,H,z)=>{if(P.el.textContent==="GOAL")return 0;let O=0;for(let W of S)W[0]>F-3&&W[0]<F+H+3&&W[1]>U-3&&W[1]<U+z+3&&(O+=30);return O},L=(P,F,U,H)=>{let z=0;for(let O of f)P<O[0]+O[2]&&P+U>O[0]&&F<O[1]+O[3]&&F+H>O[1]&&(z+=Math.min(P+U,O[0]+O[2])-Math.max(P,O[0])+1);return z},N=(P,F,U,H,z)=>{let O=0;if(!P.isN)return 0;for(let W of v){if(W.o===P)continue;let V=Math.max(F,Math.min(W.x,F+H)),rt=Math.max(U,Math.min(W.y,U+z));(V-W.x)**2+(rt-W.y)**2<(W.r+1)**2&&(O+=40+W.r)}return O};_s.map(P=>(kl.copy(P.v).project(de),P.sx=(kl.x*.5+.5)*a,P.sy=(-kl.y*.5+.5)*c,{o:P,x:P.sx+(P.rt&&a<560?-(P.el.offsetWidth||0)-6:P.ax)-(P.cen?(P.el.offsetWidth||0)/2:0),y:P.sy+P.ay,off:kl.z>1})).sort((P,F)=>F.o.pri-P.o.pri||P.o.sy-F.o.sy).forEach(P=>{let F=P.o,U=/\bside\b/.test(F.el.className);if(F.hid||P.off||!U&&(P.x<-24||P.x>a+24||P.y<-24||P.y>c+24)){F.el.style.display="none",F.ld&&(F.ld.style.display="none");return}F.el.style.display="";let H=F.el.offsetWidth||30,z=F.el.offsetHeight||16,O=P.x,W=P.y;if(!/\bside\b/.test(F.el.className)&&(L(O,W,H,z)||N(F,O,W,H,z)||w(F,O,W,H,z))){let J=F.sx,st=F.sy,nt=4,dt=[];[0,1,2,3].forEach(Et=>{let It=Et*(z+2);dt.push([P.x,P.y-It-0],[J+nt+It,st-z/2],[J-nt-H-It,st-z/2],[J-H/2,st-nt-z-It],[J-H/2,st+nt+It],[J+nt+It*.7,st-nt-z-It*.7],[J-nt-H-It*.7,st-nt-z-It*.7],[J+nt+It*.7,st+nt+It*.7],[J-nt-H-It*.7,st+nt+It*.7])});let xt=null,Lt=1e9;for(let Et=0;Et<dt.length;Et++){let[It,Gt]=dt[Et];if(It<2||It+H>a-2||Gt<2||Gt+z>c-2)continue;let Ut=L(It,Gt,H,z)*20+N(F,It,Gt,H,z)*20+w(F,It,Gt,H,z)*20+Et;if(Ut<Lt&&(Lt=Ut,xt=dt[Et]),Ut===Et)break}xt&&(O=xt[0],W=xt[1])}if(F.isN){let J=de.position.distanceTo(F.v),st=de.position.distanceTo(Oe.target),nt=Math.max(0,Math.min(1,(J-st*.95)/(st*.4))),dt=(1-.35*nt).toFixed(2);F.el.style.filter=dt==="1.00"?"":"opacity("+dt+")"}O=Math.max(2,Math.min(a-H-2,O)),U&&(W=Math.max(2,Math.min(c-z-2-0,W))),U&&a<560?f.push([O-8,W-6,H+16,z+12]):f.push([O,W,H,z]),F.el.style.transform=`translate(${O.toFixed(1)}px,${W.toFixed(1)}px)`;let V=Math.max(O,Math.min(F.sx,O+H)),rt=Math.max(W,Math.min(F.sy,W+z)),et=Math.hypot(V-F.sx,rt-F.sy);if(Math.hypot(O-P.x,W-P.y)>3&&et>7&&!U){F.ld||(F.ld=document.createElement("div"),F.ld.className="ldr",E.insertBefore(F.ld,E.firstChild));let J=3.5,st=et-J;F.ld.style.display="block",F.ld.style.width=st.toFixed(1)+"px";let nt=Math.atan2(rt-F.sy,V-F.sx);F.ld.style.transform=`translate(${(F.sx+Math.cos(nt)*J).toFixed(1)}px,${(F.sy+Math.sin(nt)*J).toFixed(1)}px) rotate(${nt.toFixed(3)}rad)`,F.ld.style.opacity=F.el.style.opacity||""}else F.ld&&(F.ld.style.display="none")})}let Eu=null,os=null,wu={};t.notes.forEach(a=>{wu[a.k]=a.e});let Ts=[],mg=[[1,1,0,1],[.6,.7,1,1],[.42,.4,1,.8],[.3,.2,1,.6]];Ee.q==null&&(Ee.q=s?1:0);let Yf=-1;function ha(a){if(a===Yf)return;Yf=a;let[c,f,v,b]=mg[a];Ke.forEach(([S,w])=>S.setDrawRange(0,c<1?Math.floor(w/3*c)*3:1/0)),is.forEach(S=>{S._n=S._n||S.count,S.count=Math.floor(S._n*f)}),Jt.setIndex(v?qn:xe),ie.getPixelRatio()!==ea*b&&ie.setPixelRatio(ea*b)}let Ln={n:0,ms:0,run:0,w:[]},gg=()=>{let a=Ln.w.slice().sort((v,b)=>v-b),c=a.length-3,f=0;for(let v=0;v<c;v++)f+=a[v];return f/c},Dr=0,go=!1,xo=!1,Tu=140;function _o(a){ip(),xs&&(xs=!1,ha(0),ia.shadow.needsUpdate=!0,ie.shadowMap.needsUpdate=!0),ha(a),he(),go=a===0}function Zf(a){if(Ln.run++,Ln.run<=3)return;Ln.n++,Ln.ms+=a,Ln.w.push(a),Ln.w.length>20&&Ln.w.shift();let c=Ln.run>17?gg():30,f=c>38&&Ee.q<3?1:Ln.run>34&&c<26&&Ee.q>0&&(Ee.fell[Ee.q-1]||0)<2?-1:0;f&&!os&&(f>0&&(Ee.fell[Ee.q]=(Ee.fell[Ee.q]||0)+1,Ee.pc[Ee.q]=Math.round(c)),Ee.q+=f,Ln.run=0,Ln.w=[],Ln.n=Ln.ms=0)}function xg(a){let c=a-Dr,f=xo||no&&c<1500;xo&&!y?Zf(c):(!f||y)&&(Ln.run=0,Ln.w=[]),xo=!0,f&&(Tu=Math.max(140,Math.min(1500,c*2.5))),_o(f||os?Ee.q:0),Dr=a}let En=null,Vi=null,ua=null,Kf=n.passes,Au=a=>{let c=0,f=.5;for(;a;)c+=f*(a&1),a>>=1,f/=2;return c},Jf=a=>{let c=0,f=1/3;for(;a;)c+=f*(a%3),a=a/3|0,f/=3;return c},$f=new Ba,_g=new Xr(-1,1,1,-1,0,1),yg="void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",jf=new bn;jf.setAttribute("position",new Be([-1,-1,0,3,-1,0,-1,3,0],3));let Qf=(a,c)=>new Ui(Object.assign({glslVersion:ml,vertexShader:yg,fragmentShader:a,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0,blending:eh},c)),Ru=Qf("uniform sampler2D t; out highp vec4 o; void main(){ o = texelFetch(t, ivec2(gl_FragCoord.xy), 0); }",{uniforms:{t:{value:null}},blendSrc:Kr,blendDst:Kr,blendSrcAlpha:Kr,blendDstAlpha:Kr}),tp=Qf(`uniform highp sampler2D t; uniform highp float n, al; uniform vec3 bg; out highp vec4 o; precision highp float;
void main(){ vec4 s = texelFetch(t, ivec2(gl_FragCoord.xy), 0) / n; float a = min(1.0, s.a); vec3 c = a > 0.0 ? s.rgb / a * 2.5 : vec3(0.0);
  c = mat3(0.59719, 0.076, 0.0284, 0.35458, 0.90834, 0.13383, 0.04823, 0.01566, 0.83777) * c; c = (c * (c + 0.0245786) - 0.000090537) / (c * (0.983729 * c + 0.4329510) + 0.238081);
  c = clamp(mat3(1.60475, -0.10208, -0.00327, -0.53108, 1.10813, -0.07276, -0.07367, -0.00605, 1.07602) * c, 0.0, 1.0);
  c = mix(1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, c * 12.92, vec3(lessThanEqual(c, vec3(0.0031308)))); o = vec4(mix(bg, c, a), al); }`,{uniforms:{t:{value:null},n:{value:1},al:{value:1},bg:{value:new X(1,1,1)}},blendSrc:rl,blendDst:al}),Cu=new be(jf,Ru);Cu.frustumCulled=!1,$f.add(Cu);let ep=(a,c)=>{Cu.material=a,ie.setRenderTarget(c);let f=ie.autoClear,v=ie.shadowMap.enabled;ie.autoClear=!1,ie.render($f,_g),ie.autoClear=f,ie.setRenderTarget(null)},np=(()=>{let a=ie.getContext();return!!(a.getExtension("EXT_color_buffer_float")&&a.getExtension("EXT_float_blend"))})();function ip(){if(En){if(En.f)try{ie.getContext().deleteSync(En.f)}catch{}En=null,lt(!1),de.clearViewOffset()}}function sp(){ip(),Vi&&(Vi.dispose(),ua.dispose(),Vi=ua=null)}function rp(a){let c=ge.background;lt(!0),ge.background=null,ie.setClearColor(0,0);try{return a()}finally{ge.background=c,lt(!1),de.clearViewOffset()}}function ap(){let a=ie.domElement,c=a.width,f=a.height;if(Vi&&(Vi.width!==c||Vi.height!==f)&&sp(),Vi||(Vi=new ai(c,f,{type:Mi,samples:0}),ua=new ai(c,f,{type:np?pi:Mi,depthBuffer:!1,samples:0,minFilter:Tn,magFilter:Tn})),En={i:0,N:np?Kf:Math.min(12,Kf),w:c,h:f,f:null,ready:Ee.warm===ie,done:!1,t0:performance.now()},ie.setRenderTarget(ua),ie.setClearColor(0,0),ie.clear(),ie.setRenderTarget(null),!En.ready){let v=En;rp(()=>{ie.setRenderTarget(Vi);let b=ie.compileAsync(ge,de);ie.setRenderTarget(null),b.then(()=>{Ee.warm=ie,v.ready=!0},()=>{v.ready=!0})})}}function op(a){let c=En,f=ie.getContext();if(!c.ready)return;if(c.f){if(!a&&f.clientWaitSync(c.f,0,0)===f.TIMEOUT_EXPIRED)return;f.deleteSync(c.f),c.f=null}let v=c.i++,b=c.N,S=v*7%b,w=(S+.5)/b,L=Au(S)*6.28318,N=Math.sqrt(w),P=Math.sqrt(1-w),F=Math.pow(P,.7);if(ft.position.set(N*Math.cos(L)*500,Math.max(.06,P)*500,N*Math.sin(L)*500),ft.color.setRGB(.98-.36*F,.96-.2*F,.92+.08*F),ft.intensity=2.43,v%3===0){let U=Jf(v+1)*6.28318,H=Math.sqrt(Au(v+1))*9;A.position.set(na.x+Math.cos(U)*H,na.y+Math.sin(U)*H,na.z-Math.sin(U)*H*.6),A.shadow.needsUpdate=!0}if(rp(()=>{de.setViewOffset(c.w,c.h,Au(v+1)-.5,Jf(v+1)-.5,c.w,c.h),ie.setRenderTarget(Vi),ie.render(ge,de),ie.setRenderTarget(null)}),Ru.uniforms.t.value=Vi.texture,ep(Ru,ua),c.done=c.i>=b,c.i>3||c.done){let U=tp.uniforms;if(U.t.value=ua.texture,U.n.value=c.i,U.al.value=c.done?1:.3,ge.background){let H=ge.background.getHex(en);U.bg.value.set((H>>16)/255,(H>>8&255)/255,(H&255)/255)}ep(tp,null)}c.done?Ee.still||(Ee.still=performance.now()-c.t0):(c.f=f.fenceSync(f.SYNC_GPU_COMMANDS_COMPLETE,0),f.flush())}let vg=()=>{let a=p.getBoundingClientRect();return a.bottom>40&&a.top<window.innerHeight-40&&!document.hidden},lp=0,cp=()=>{lp=performance.now()};["scroll","wheel","touchmove"].forEach(a=>window.addEventListener(a,cp,{passive:!0,capture:!0}));let yo=!1;function Mg(a){if(xo&&!y&&Zf(a-Dr),xo=!1,!(y||yo||no||Rr||os||Ts.length||!p.clientWidth)){if(!go&&a-Dr>Tu){_o(0);return}En&&En.done||a-Dr<Math.max(500,Tu)||a-lp<400||!vg()||(En||ap(),op())}}async function hp(){if(!(En&&En.done))for(go||_o(0),En||ap();Li&&En&&!En.done;)op(!0),await new Promise(a=>setTimeout(a,0))}function up(){if(Li){if(!i.isConnected){Pu();return}{let a=performance.now();Oe.dampingFactor=Math.min(.6,1-Math.pow(.95,Math.min(400,a-(qf||a))/16.7))||.05,qf=a}Sn?rg(performance.now()):Oe.update(),os&&dp(performance.now()),Ts.fade&&Ts.fade(performance.now()),!!(t.card&&i.closest(".gtfs-on"))!==bu&&(Je=!0);{let a=fe.style.display==="block"||p.classList.contains("walking");if(a!==p.classList.contains("capdock")&&(p.classList.toggle("capdock",a),fe.style.top=fe.style.right="",Cn(),a&&Cn(),Je=!0),a&&(p.classList.contains("fs")||p.classList.contains("cfs"))&&Math.abs(fe.offsetHeight+16-(p._capH||0))>2&&(Cn(),Je=!0),a){let c=fe.querySelector(".wk .at"),f=fe.querySelector(".wk");c&&f&&f._at!==c&&(f._at=c,f.scrollLeft=Math.max(0,c.offsetLeft-f.clientWidth/2))}}if(Je&&p.clientWidth){if(Ks.forEach(a=>a.rim&&a.rim.quaternion.copy(de.quaternion)),(p.clientWidth!==Ul||!!(t.card&&i.closest(".gtfs-on"))!==bu)&&!p.classList.contains("fs")&&(bu=!!(t.card&&i.closest(".gtfs-on")),Cn()),xg(performance.now()),mo(),Je=po=!1,Gi){let a=performance.now();Gi.t?++Gi.n>4&&a>Gi.t&&Ol():Gi.t=a+700}}else po&&(po=!1,mo()),Mg(performance.now());Rr&&$0(),requestAnimationFrame(up)}}function Pu(){if(Li){try{sp()}catch{}Li=!1,["scroll","wheel","touchmove"].forEach(a=>window.removeEventListener(a,cp,{capture:!0})),Bl&&Bl.disconnect(),window.removeEventListener("resize",Cn),["pointerup","pointercancel"].forEach(a=>window.removeEventListener(a,xf,!0)),document.removeEventListener("keydown",Xf),document.removeEventListener("click",gf,!0),ie.dispose();try{ie.forceContextLoss()}catch{}}}await e("rest",0),Cn(),Cr(),ie.shadowMap.autoUpdate=!0;for(let a of[mn,Ze.normalMap,Ze.userData.mt,...Object.values(An)])a&&(ie.initTexture(a),await e("rest",.2));await ie.compileAsync(ge,de),await e("first",0),he(),ta(),xs=!1,await e("first",.5);{let a=0;for(;;){ha(Ee.q),he(),ta();let c=performance.now();if(he(),ta(),a=performance.now()-c,await e("first",.8),a<70||Ee.q>=3)break;Ee.q++}if(Ee.one=a,a>220&&!n.force)throw Pu(),new Error("too slow to turn ("+Math.round(a)+" ms a picture)")}ha(0),he(),go=!0,mo(),Je=!1,up(),await e("done",1);let ar=null;function bg(a){if(ar&&(ge.remove(ar),ar.material.alphaMap.dispose(),ar.material.dispose(),ar=null),Je=!0,a==null||a<0||a>=Nt)return;let c=document.createElement("canvas");c.width=Vt.w,c.height=Vt.h;let f=c.getContext("2d"),v=f.createImageData(Vt.w,Vt.h);for(let w=0;w<Vt.h;w++)for(let L=0;L<Vt.w;L++){let N=(w*Vt.w+L)*(Nt+3),P=se(.2,.5,Vt.a[N+a])*se(.1,.4,Vt.a[N+Nt])+(a===ze?Vt.a[N+Nt+2]:0),F=(w*Vt.w+L)*4;v.data[F]=v.data[F+1]=v.data[F+2]=Math.round(255*(1-Math.min(1,P))),v.data[F+3]=255}f.putImageData(v,0,0);let b=new Ri(c),S=new oi({color:855309,transparent:!0,opacity:.62,alphaMap:b,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});Ge(S),ar=new be(Jt,S),ar.renderOrder=1,ge.add(ar)}let Hl=(a,c,f)=>{let v=Math.max(0,Math.min(at-1.001,c/h*(at-1))),b=Math.max(0,Math.min(le-1.001,f/d*(le-1))),S=v|0,w=b|0,L=v-S,N=b-w,P=(F,U)=>a[U*at+F];return P(S,w)*(1-L)*(1-N)+P(S+1,w)*L*(1-N)+P(S,w+1)*(1-L)*N+P(S+1,w+1)*L*N};function Sg(a){let c=new Float32Array(at*le*3),f=h/(at-1),v=d/(le-1),b=f*v,S=(w,L,N)=>{c[3*w]+=L,c[3*w+1]+=b,c[3*w+2]+=N};for(let w=0;w<le-1;w++)for(let L=0;L<at-1;L++){let N=w*at+L,P=N+at,F=P+1,U=N+1,H=-(a[U]-a[N])*v,z=-(a[P]-a[N])*f;S(N,H,z),S(P,H,z),S(U,H,z),H=-(a[F]-a[P])*v,z=-(a[F]-a[U])*f,S(P,H,z),S(F,H,z),S(U,H,z)}for(let w=0;w<c.length;w+=3){let L=Math.sqrt(c[w]*c[w]+c[w+1]*c[w+1]+c[w+2]*c[w+2])||1;c[w]/=L,c[w+1]/=L,c[w+2]/=L}return c}function dp(a){let c=os;if(!c)return;let f=c.dur?Cf(Math.min(1,(a-c.t0)/c.dur)):1,v=f-c.f;if(c.f=f,ye.value=f,xs=!0,c.ops.forEach(b=>b(v)),Je=!0,f>=1){os=null,ye.value=0;for(let b=0;b<at*le;b++)Ve.setY(b,bt[b]);Ve.needsUpdate=!0,Jt.attributes.normal.array.set(c.nn),Jt.attributes.normal.needsUpdate=!0,Jt.computeBoundingSphere(),Jt.computeBoundingBox(),c.walls.forEach(b=>{b.geometry.dispose(),b.geometry=gi(b.userData.wall)}),c.done()}}function Eg(a){if(Ts.splice(0).forEach(z=>{ge.remove(z),z.material.alphaMap.dispose(),z.material.dispose()}),!a)return;let c=240,f=Math.max(2,Math.round(c*d/h)),v=new Float32Array(c*f);for(let z=0;z<f;z++)for(let O=0;O<c;O++)v[z*c+O]=a(O/(c-1)*h,z/(f-1)*d);let b=new Float32Array(v.length);for(let z=0;z<f;z++)for(let O=0;O<c;O++){let W=0,V=0;for(let rt=-2;rt<=2;rt++)for(let et=-2;et<=2;et++){let gt=O+et,J=z+rt;gt>=0&&J>=0&&gt<c&&J<f&&(W+=v[J*c+gt],V++)}b[z*c+O]=W/V}let S=!1,w=z=>{let O=document.createElement("canvas");O.width=c,O.height=f;let W=O.getContext("2d"),V=W.createImageData(c,f);for(let rt=0;rt<b.length;rt++){let et=Math.round(255*Math.max(0,Math.min(1,z(b[rt]))));V.data[4*rt]=V.data[4*rt+1]=V.data[4*rt+2]=et,V.data[4*rt+3]=255,b[rt]>.5&&(S=!0)}return W.putImageData(V,0,0),new Ri(O)},L=w(z=>1-se(.3,.55,z)),N=w(z=>1-Math.min(1,Math.abs(z-.45)/.07));if(!S){L.dispose(),N.dispose();return}let P=(z,O,W)=>Ge(new oi({color:z,transparent:!0,opacity:0,alphaMap:O,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-W,polygonOffsetUnits:-W*2})),F=new be(Jt,P(855309,L,3)),U=new be(Jt,P(16777215,N,4));F.renderOrder=2,U.renderOrder=3,ge.add(F),ge.add(U),Ts.push(F,U);let H=performance.now();Ts.fade=z=>{let O=(z-H)/1e3,W=O<.35?O/.35:O<2.2?1:Math.max(0,1-(O-2.2)/1.2);F.material.opacity=.5*W,U.material.opacity=.95*W,Je=!0,W<=0&&O>1&&(Ts.fade=null,Ts.splice(0).forEach(V=>{ge.remove(V),V.material.alphaMap.dispose(),V.material.dispose()}))}}function wg(a,c,f){os&&(os.dur=0,dp(performance.now()));let v=bt,b=bt,S=Vt.a;bt=a.hGrid,a.EF&&a.EF.a.length===Vt.a.length&&(Vt.a=a.EF.a);let w=(O,W)=>Hl(bt,O+h/2,W+d/2)-Hl(b,O+h/2,W+d/2),L=new Set,N=new nn,P=[],F=[];ge.traverse(O=>{if(!(O.isMesh||O.isLine||O.isPoints)||O.userData.fix||O.geometry===Jt)return;if(O.userData.wall){F.push(O);return}if(O.isInstancedMesh){let et=[];for(let gt=0;gt<O.count;gt++)O.getMatrixAt(gt,N),et.push(w(N.elements[12],N.elements[14]));P.push(gt=>{for(let J=0;J<O.count;J++)O.getMatrixAt(J,N),N.elements[13]+=et[J]*gt,O.setMatrixAt(J,N);O.instanceMatrix.needsUpdate=!0});return}let W=O.position;if(O.geometry&&O.geometry.attributes.position&&W.lengthSq()<1e-9&&O.parent&&O.parent.position.lengthSq()<1e-9){if(L.has(O.geometry))return;L.add(O.geometry);let et=O.geometry.attributes.position,gt=new Float32Array(et.count),J=!1;for(let st=0;st<et.count;st++)gt[st]=w(et.getX(st),et.getZ(st)),Math.abs(gt[st])>1e-4&&(J=!0);J&&P.push(st=>{for(let nt=0;nt<et.count;nt++)et.setY(nt,et.getY(nt)+gt[nt]*st);et.needsUpdate=!0,O.geometry.computeBoundingSphere()});return}let rt=w(W.x,W.z);Math.abs(rt)>1e-4&&P.push(et=>{W.y+=rt*et})}),_s.forEach(O=>{if(O.el.classList.contains("side"))return;let W=w(O.v.x,O.v.z);Math.abs(W)>1e-4&&P.push(V=>{O.v.y+=W*V})});let U=[];(c.notes||[]).forEach(O=>{O.e!=null&&wu[O.k]!==O.e&&U.push(O),wu[O.k]=O.e});let H=Sg(bt),z=new Float32Array(at*le);for(let O=0;O<z.length;O++)z[O]=bt[O]-v[O];Jt.attributes.dh?(Jt.attributes.dh.array.set(z),Jt.attributes.nn.array.set(H),Jt.attributes.dh.needsUpdate=Jt.attributes.nn.needsUpdate=!0):(Jt.setAttribute("dh",new fi(z,1)),Jt.setAttribute("nn",new fi(new Float32Array(H),3))),os={t0:performance.now(),dur:700,f:0,nn:H,ops:P,walls:F,done:()=>Eg(f||!U.length?null:(O,W)=>{let V=Nt+3,rt=(Math.round(W/d*(Vt.h-1))*Vt.w+Math.round(O/h*(Vt.w-1)))*V,et=0;if(S!==Vt.a)for(let gt=0;gt<Nt;gt++)et=Math.max(et,Math.abs(Vt.a[rt+gt]-S[rt+gt]));return Math.min(1,Math.abs(Hl(bt,O,W)-Hl(b,O,W))/1.5+et*4)})},Je=!0}let Tg={h:bt.slice(),flow:kt,r:B.raw};async function Ag(a){if(x||!Li||!a)return!1;let c=performance.now(),f=async()=>{if(!Li)throw new Error("stopped");if(!(performance.now()-c<30)&&(await new Promise(v=>setTimeout(v,0)),c=performance.now(),!Li))throw new Error("stopped")};try{await new Promise(v=>setTimeout(v,30)),await f(),Eu||(Eu={tcv:Zt,ncv:He,mcv:ln},B.tcv===Zt&&(B.tcv=B.ncv=B.mcv=null)),await F0(document.createElement("div"),Object.assign({},a,{dataView:t.dataView,__ground:1,__into:Eu,__hneu:St,__base:Tg,__T:f,__land:v=>{if(!Li)throw new Error("stopped");wg(v,a,a.__quick)}}));for(let v of[mn,Ze.normalMap,Ze.userData.mt])v&&(v.needsUpdate=!0,ie.initTexture(v),await f());return Je=!0,!0}catch(v){return Li&&window.console&&console.warn("walk:",v&&v.message||v),!1}}function Rg(a){El.forEach(c=>{let f=!a||c.q===a;c.st.visible=c.hd.visible=f,c.sp&&(c.sp.visible=f),c.lo.off=!f,c.lo.el.style.opacity=f?"":"0",c.lo.el.style.pointerEvents=f?"":"none"}),xs=Je=!0}let da=null,vo=null;function Cg(a){a&&a.print&&vo==null?(vo=Yn.classList.contains("shut")?1:0,Yn.classList.add("shut"),_i=!0,Cn()):!a&&vo!=null&&(vo||Yn.classList.remove("shut"),vo=null,Cn()),eu.forEach(w=>{w.visible=!(a&&a.print)}),Ys.visible=!(a&&a.bg),In&&(In.visible=!(a&&a.noref));{let w=a&&a.zoom||1;de.zoom!==w&&(de.zoom=w,de.updateProjectionMatrix())}if(!a){da&&(ge.background=da,da=null),Cr(),_i=!1;return}_i=!0,da=da||ge.background,ge.background=a.bg?new Ce(a.bg):da;let c=(a.az||0)*Math.PI/180,f=(a.el||41.3)*Math.PI/180,v=new X(Math.sin(c)*Math.cos(f),Math.sin(f),Math.cos(c)*Math.cos(f)),b=Math.tan(de.fov*Math.PI/360),S=(w,L)=>{de.position.copy(w).addScaledVector(v,L),Oe.target.copy(w),de.lookAt(w),de.updateMatrixWorld()};if(a.at){let w=a.at[0],L=a.at[1];S(new X(Pt(w),Tt(w,L),Dt(L)),Math.max(Oe.minDistance,(a.span||190)/2/(b*de.aspect)))}else{let w=new X(0,(te+js)/2,0),L=440,N=a.bg?[]:Nl.slice();if(a.bg&&a.band){[-h/2,h/2].forEach(P=>[-d/2,d/2].forEach(F=>N.push(new X(P,te,F))));for(let P=0;P<=12;P++)[[P/12*h,0],[P/12*h,d],[0,P/12*d],[h,P/12*d]].forEach(F=>N.push(new X(Pt(F[0]),Tt(F[0],F[1])+11,Dt(F[1]))));[t.START,t.GOAL].forEach(P=>N.push(new X(Pt(P.x),Tt(P.x,P.y)+40,Dt(P.y))))}if(a.bg)for(let P=0;P<=12;P++)[[P/12*h,0],[P/12*h,d/2],[P/12*h,d],[0,P/12*d],[h,P/12*d]].forEach(F=>N.push(new X(Pt(F[0]),Tt(F[0],F[1])+(F[1]?0:10),Dt(F[1]))));for(let P=1;P<16;P++)for(let F=1;F<12;F++){let U=P/16*h,H=F/12*d;N.push(new X(Pt(U),Tt(U,H),Dt(H)))}for(let P=0;P<8;P++){S(w,L);let F=9,U=-9,H=9,z=-9;N.forEach(V=>{let rt=V.clone().project(de);F=Math.min(F,rt.x),U=Math.max(U,rt.x),H=Math.min(H,rt.y),z=Math.max(z,rt.y)});let O=new X(0,1,0).applyQuaternion(de.quaternion),W=new X(1,0,0).applyQuaternion(de.quaternion);w.add(O.multiplyScalar((H+z)/2*b*L)).add(W.multiplyScalar((F+U)/2*b*L*de.aspect)),L*=Math.max(U-F,(z-H)/(a.band||1))/2/.96}S(w,L)}Oe.update(),Je=!0}function Pg(){let a=t.notes.map(S=>[S.x,S.y,1]).concat([[t.GOAL.x,t.GOAL.y,Math.max(4,t.notes.length/5)]]),c=null,f=46*Math.PI/180,v=Math.tan(f),b=Math.max(1,js-Rt);for(let S=0;S<360;S+=15){if(Math.abs(Math.sin(S*Math.PI/180))>.51)continue;let w=S*Math.PI/180,L=Math.sin(w),N=Math.cos(w),P=0,F=0,U=0,H=0;a.forEach(O=>{F+=O[2];let W=Tt(O[0],O[1])+5;for(let V=4;V<420;V+=4){let rt=O[0]+L*V,et=O[1]+N*V;if(rt<0||et<0||rt>h||et>d)break;if(Tt(rt,et)>W+V*v)return}P+=O[2]});for(let O=-1;O<=1;O+=.05){let W=h/2+N*O*h/2,V=d/2-L*O*d/2;for(;W>=0&&V>=0&&W<=h&&V<=d;W+=L*3,V+=N*3);U+=Tt(Math.max(0,Math.min(h,W)),Math.max(0,Math.min(d,V)))-Rt,H++}let z=P/F-.75*U/H/b-.4*Math.abs(L)-4e-4*Math.min(S,360-S);(!c||z>c.sc)&&(c={sc:z,az:S,seen:P/F})}return c}function Ig(){if(x)return[];let a=4,c=de.position.x+h/2,f=de.position.z+d/2,v=de.position.y,b=(J,st)=>{let nt=Math.max(0,Math.min(Vt.w-1,Math.round(J/h*(Vt.w-1)))),dt=Math.max(0,Math.min(Vt.h-1,Math.round(st/d*(Vt.h-1)))),xt=(dt*Vt.w+nt)*(Nt+3);return{p:Lt=>Vt.a[xt+Lt],st:Vt.a[xt+Nt],gap:Vt.a[xt+Nt+1],rb:Vt.a[xt+Nt+2]}},S=(J,st)=>Math.hypot(Tt(J+2,st)-Tt(J-2,st),Tt(J,st+2)-Tt(J,st-2))/4,w=(J,st)=>{let nt=0,dt=0;for(let xt=-1;xt<=1;xt++)for(let Lt=-1;Lt<=1;Lt++)nt+=Tt(J+xt*5,st+Lt*5),dt++;return nt/dt},L=(J,st)=>{let nt=Tt(J,st)+1.2,dt=c-J,xt=f-st,Lt=Math.hypot(dt,xt),Et=dt/Lt,It=xt/Lt,Gt=(v-nt)/Lt;if((Tt(J+Et*3,st+It*3)-Tt(J,st))/3>Gt*.8)return 0;for(let Ut=3;Ut<Lt;Ut+=3){let _e=J+Et*Ut,Me=st+It*Ut;if(_e<0||Me<0||_e>h||Me>d)return 1;if(Tt(_e,Me)>nt+Ut*Gt)return 0}return 1},N=(J,st,nt,dt)=>{let xt=0,Lt=0;for(let Et=-2;Et<=2;Et++)for(let It=-2;It<=2;It++){let Gt=J+Et*nt/2,Ut=st+It*nt/2;if(Gt<0||Ut<0||Gt>h||Ut>d){Lt++;continue}xt+=dt(Gt,Ut),Lt++}return xt/Lt},P=Math.max(1,js-Rt),F=[],U=[[t.GOAL.x,t.GOAL.y,34],[t.START.x,t.START.y,20]],H=(J,st)=>{let nt=Math.hypot(c-J,f-st),dt=(c-J)/nt,xt=(f-st)/nt;return!wr.some(Lt=>{let Et=Lt[0]-J,It=Lt[1]-st,Gt=Et*dt+It*xt;return Gt>-4&&Gt<15&&Math.abs(Et*xt-It*dt)<4.5})},z=(J,st,nt,dt)=>{let xt=F.length;J!=="hinter"&&O(J,(Lt,Et)=>{let It=st(Lt,Et);return It>nt&&H(Lt,Et)?It:0},nt,dt),F.length===xt&&O(J,st,nt,dt)},O=(J,st,nt,dt)=>{let xt=null;for(let Lt=14;Lt<=d-12;Lt+=a)for(let Et=14;Et<=h-14;Et+=a){if(U.some(Ut=>Math.hypot(Ut[0]-Et,Ut[1]-Lt)<Ut[2]))continue;let It=st(Et,Lt);if(!(It>nt))continue;let Gt=It*(.3+.7*se(8,40,Math.min(Et,Lt,h-Et,d-Lt)));xt&&Gt<=xt.v||L(Et,Lt)&&N(Et,Lt,dt||8,L)>(dt?.75:.6)&&(xt={v:Gt,x:Et,y:Lt})}xt&&(F.push({k:J,at:[xt.x,xt.y],v:xt.v}),U.push([xt.x,xt.y,24]))},W=J=>pe.indexOf(J),V=(J,st,nt)=>{let dt=b(J,st);return dt.p(nt)>.6&&dt.st>.35?1:0},rt=(J,st,nt,dt)=>{let xt=W(J);return xt<0?()=>0:(Lt,Et)=>V(Lt,Et,xt)&&N(Lt,Et,dt||9,(It,Gt)=>V(It,Gt,xt))>=(nt||.55)?(st?(js-w(Lt,Et))/P:(w(Lt,Et)-Rt)/P)+.2:0},et=(J,st,nt)=>{for(let dt of[1,0])for(let[xt,Lt]of[[.9,16],[.95,9],[.75,9],[.55,9]]){let Et=st(xt,Lt);if(z(J,(It,Gt)=>!dt||It>34&&Gt>30&&It<h-34&&Gt<d-36?Et(It,Gt):0,.2,nt),F.some(It=>It.k===J))return}},gt=(J,st)=>{let nt=w(J,st),dt=0;for(let xt=0;xt<8;xt++){let Lt=J+Math.cos(xt*Math.PI/4)*20,Et=st+Math.sin(xt*Math.PI/4)*20;Lt>0&&Et>0&&Lt<h&&Et<d&&Tt(Lt,Et)>nt+2&&dt++}return dt/8};z("rock",(J,st)=>N(J,st,6,(nt,dt)=>b(nt,dt).gap>.5?1:0),.3),ze>=0&&z("ridge",(J,st)=>{let nt=N(J,st,6,(dt,xt)=>b(dt,xt).rb>.6?1:0);return nt>=.6?nt+(w(J,st)-Rt)/P*.2:0},.5),ze>=0&&!F.some(J=>J.k==="ridge")&&z("ridge",rt(1,0),.2),et("hole",(J,st)=>rt(4,1,J,st),12),et("raised",(J,st)=>rt(0,0,J,st)),et("hollow",(J,st)=>{let nt=rt(2,1,J,st),dt=rt(3,1,J,st);return(xt,Lt)=>{let Et=Math.max(nt(xt,Lt),dt(xt,Lt));return Et?Et*(.4+.6*gt(xt,Lt)):0}},16),z("canyon",(J,st)=>{let nt=w(J,st),dt=0;for(let xt=0;xt<8;xt++){let Lt=xt*Math.PI/8,Et=Math.cos(Lt),It=Math.sin(Lt),Gt=Wt=>{let Ot=-1e9;for(let we=8;we<=24;we+=4){let Fe=J+Et*we*Wt,je=st+It*we*Wt;if(Fe<0||je<0||Fe>h||je>d)break;Ot=Math.max(Ot,Tt(Fe,je))}return Ot-nt},Ut=Math.min(Gt(1),Gt(-1));if(Ut<5)continue;let _e=0,Me=0;for(let Wt of[-28,-21,-14,-7,7,14,21,28]){let Ot=J-It*Wt,we=st+Et*Wt,Fe=Ot<0||we<0||Ot>h||we>d?12:Tt(Ot,we)-nt;_e=Math.max(_e,Fe),Me=Math.max(Me,-Fe)}dt=Math.max(dt,Ut-_e*1.2-Math.max(0,Me-16)*.8)}return dt},7);{let J=dt=>(xt,Lt)=>N(xt,Lt,8,(Et,It)=>{let Gt=b(Et,It),Ut=S(Et,It);return Gt.st<dt&&Gt.gap<.1&&Gt.rb<.1&&Ut>(dt>.22?.45:.55)?1:0}),st=U[0][2],nt=(dt,xt)=>{let Lt=(Et,It)=>H(Et,It)?dt(Et,It):0;F.some(Et=>Et.k==="scree")||O("scree",Lt,xt)};nt(J(.22),.5),U[0][2]=25,nt(J(.22),.35),nt(J(.34),.5),nt(J(.34),.3),U[0][2]=st,F.some(dt=>dt.k==="scree")||O("scree",J(.22),.5)}return z("hinter",(J,st)=>{let nt=N(J,st,14,(dt,xt)=>b(dt,xt).st<.04&&ct(dt,xt)>Z&&S(dt,xt)<.5?1:0);return nt>=.7?nt+Math.min(1,ct(J,st)/80)*.5:0},.6),F.forEach(J=>{let st=/hole|hollow|canyon/.test(J.k),nt=(dt,xt,Lt)=>Math.max(xt,Math.min(Lt,dt));J.el=J.k==="canyon"?58:st?46:36,J.aim=[nt(J.at[0],48,h-48),nt(J.at[1],st?40:44,d-(st?44:50))]}),F}function Lg(a){return de.updateMatrixWorld(),a.map(c=>{let f=new X(Pt(c[0]),Tt(c[0],c[1])+(c[2]||0),Dt(c[1])).project(de);return[(f.x+1)/2,(1-f.y)/2]})}function Ng(){y=!1,p.style.cssText="",G.style.display=k.style.display="",Ul=0,Cn()}return{_show:Ng,_now(){Oe.update(),p.clientWidth!==Ul&&Cn(),Ks.forEach(a=>a.rim&&a.rim.quaternion.copy(de.quaternion)),de.updateMatrixWorld(),_o(0),mo(),Je=!1,Dr=performance.now()},_finish:hp,_info(){return{q:Ee.q,fell:Ee.fell,pc:Ee.pc,one:Ee.one,frames:Ln.n,ms:Ln.n?Ln.ms/Ln.n:0,still:En?{i:En.i,n:En.N,done:En.done}:null,stillMs:Ee.still||0,tris:ie.info.render.triangles,w:ie.domElement.width,h:ie.domElement.height,grid:[at,le],tex:[Mt,jt],paint:Ee.PAINT,land:Ee.LAND,painting:null}},emo:bg,cluster:B0,loops:G0,hoses:V0,_pose:Cg,_best:Pg,_marks:Ig,_see:Lg,_spots(){return{n:t.notes.map(a=>[a.x,a.y,a.e]),start:[t.START.x,t.START.y],goal:[t.GOAL.x,t.GOAL.y]}},hoseCount(){return iu},focusQ:Rg,tour:du,touring(){return!!Sn},paused(){return!!Sn&&Sn.paused!=null},hl(a){pn||(Ks.forEach((c,f)=>c.el.classList.toggle("on",f===a)),to.length&&tu(a))},setWay(a){a!==so&&(so=a,xn&&ws(),ru(),Mu())},walk(a){zf(a)},walking(){return xn?{k:xn.k,i:xn.i,n:xn.st.length-1,names:xn.names.map(a=>typeof a=="string"?a:a.k)}:null},walkStep(a){er(a)},walkEnd(){ws()},hoverWay(a){Ms(a)},_els(){return[p,G,k]},_busy(){return!!(xn||Sn||Rr||no||os||Ts.length)},_view(){let a=k.querySelector("details"),c=ei.getBoundingClientRect(),f=p.getBoundingClientRect();return{p:de.position.toArray(),t:Oe.target.toArray(),moved:_i,leg:a?a.open:null,shut:Yn.classList.contains("shut"),tip:pn?{i:_s.indexOf(pn),info:pn.info,x:c.left-f.left-12,y:c.bottom-f.top+10}:null,w:ie.domElement.clientWidth,h:ie.domElement.clientHeight}},_setView(a){let c=k.querySelector("details");if(c&&a.leg!=null&&(c.open=a.leg),a.shut!==Yn.classList.contains("shut")&&p.classList.contains("fs")&&Hi.onclick({stopPropagation(){}}),a.moved&&(de.position.fromArray(a.p),Oe.target.fromArray(a.t),de.lookAt(Oe.target),Oe.update(),_i=!0),a.tip){let f=p.getBoundingClientRect();pn=a.tip.i>=0?_s[a.tip.i]:{info:a.tip.info},pn&&Js(pn,{clientX:f.left+a.tip.x,clientY:f.top+a.tip.y})}Je=!0},_cover(a){Ol();let c=ie.domElement,f=document.createElement("img");f.alt="",f.src=a,f.className="gcov",f.style.cssText="position:absolute;top:0;left:"+(c.style.marginLeft||0)+";width:"+c.clientWidth+"px;height:"+c.clientHeight+"px;pointer-events:none",p.insertBefore(f,E),Gi={el:f,t:0,n:0}},_covered(){return Gi?Gi.el.src:""},_shot(){let a=ie.domElement,c=document.createElement("canvas");return c.width=a.width,c.height=a.height,c.getContext("2d").drawImage(a,0,0),c.style.cssText="position:absolute;top:0;left:"+(a.style.marginLeft||0)+";width:"+a.clientWidth+"px;height:"+a.clientHeight+"px;pointer-events:none;transition:opacity .5s",c},_fade(a){p.insertBefore(a,E),requestAnimationFrame(()=>requestAnimationFrame(()=>{a.style.opacity="0"})),setTimeout(()=>a.remove(),700)},_isFs(){return p.classList.contains("fs")},_fsClose(){p.classList.contains("fs")&&xi.onclick()},_fsOpen(){p.classList.contains("fs")||xi.click()},repaint:Ag,snap(){return!(En&&En.i>3)&&!yo&&(ha(0),_o(0),Dr=performance.now()),ie.domElement.toDataURL("image/jpeg",.85)},height(){return p.offsetHeight},dispose:Pu}}var vl=null,D0=["cliff","slab","soil","grass","talus"];async function ib(i,t,e,n){let{stop:s,rest:r,log:o}=n,l=performance.now(),u=l,h="photos",d=e.S,_=new MessageChannel,m=[];_.port1.onmessage=()=>m.shift()(),o.steps={},Ee.T=async p=>{let y=performance.now();if(p!==h&&(o.steps[h]=(o.steps[h]||0)+y-u,u=y,h=Ee.at=p),!(y-l<24&&p!=="done")){if(s(),await new Promise(E=>{m.push(E),_.port2.postMessage(0)}),r()){let E=performance.now();for(;r();)await new Promise(R=>setTimeout(R,120)),s();let D=performance.now()-E;o.wait+=D,u+=D}l=performance.now(),s()}},Ee.RS=d.rs,Ee.TW=d.tw,Ee.lost=n.lost,Ee.OPT=d,vl=vl||Promise.all(D0.map(p=>new Promise((y,E)=>{let D=new Image;D.crossOrigin="anonymous",D.onload=()=>y(D),D.onerror=()=>E(new Error("no photo "+p)),D.src=e.photos+p+".jpg"}))).catch(p=>{throw vl=null,p});let g=await vl;s(),Ee.TEX={},D0.forEach((p,y)=>{Ee.TEX[p]=g[y]}),await Ee.T("land");let x=new Set(i.children),I;try{I=await F0(i,t)}catch(p){throw[...i.children].forEach(y=>{if(x.has(y))return;let E=y.querySelector&&y.querySelector("canvas");if(E)try{E.getContext("webgl2").getExtension("WEBGL_lose_context").loseContext()}catch{}y.remove()}),p}return o.paint=Ee.PAINT.by,o.one=Ee.one,o.q=Ee.q,I}window.gsmLive={open:ib,clear(){ja.clear(),vl=null},LV:Ee,version:1};})();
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
