(()=>{var Up=`(()=>{function j(r,e){let a=r*374761393+e*668265263;return a=(a^a>>>13)*1274126177,((a^a>>>16)>>>0)/4294967295}function Z(r,e){let a=Math.floor(r),s=Math.floor(e),o=r-a,h=e-s,i=o*o*(3-2*o),f=h*h*(3-2*h),m=j(a,s),d=j(a+1,s),p=j(a,s+1),u=j(a+1,s+1);return m+(d-m)*i+(p-m)*f+(m-d-p+u)*i*f}function k(r,e,a){let s=0,o=.5,h=1;for(let i=0;i<a;i++)s+=o*Z(r*h,e*h),h*=2.03,o*=.5;return s}function j0(r,e,a){let s=0,o=.5,h=1;for(let i=0;i<a;i++){let f=1-Math.abs(Z(r*h,e*h)*2-1);s+=o*f*f,h*=2.1,o*=.5}return s}function c(r,e,a){let s=(a-r)/(e-r),o=s>0?s<1?s:1:0;return o*o*(3-2*o)}var x=0,y=0,T=0;function _(r,e){let a=Math.floor(r),s=Math.floor(e),o=9,h=9,i=0,f=0;for(let m=-1;m<=1;m++)for(let d=-1;d<=1;d++){let p=a+m,u=s+d,L=p+j(p,u)-r,g=u+j(u+71,p+13)-e,R=L*L+g*g;R<o?(h=o,o=R,i=p,f=u):R<h&&(h=R)}x=Math.sqrt(o),y=Math.sqrt(h),T=j(i+5,f+3)}var w0=6;function I0(r,e,a){let s=a/w0+r*.025-e*.012+(k(r*.05+11,e*.05,3)-.5)*1.8,o=(k(r*.13+3,e*.13+8,4)-.5)*1.3;_(r*.13+o*.5,e*.16);let h=T-.5;_(r*.34+9,e*.34+o);let i=T-.5;return s+.3*Math.sin(s*2.1+1.3)+o+h*.6+i*.12}function p0(r,e,a,s,o){let h=(r*.82+e*.57)/a+(k(r*.05+o,e*.05,3)-.5)*2.2,i=Math.floor((r*-.57+e*.82)/(a*2.1)+j(Math.floor(h)+o,9)*3),f=j(i,o)*.5,m=Math.floor(h+f),d=h+f-m;return(d<.84?d/.84:1-c(.84,1,d))*s*(.35+.95*j(m*7+o,i*5))-s*.4}function v0({W:r,H:e,K:a,VX:s,VY:o,CX:h,CY:i,MX:f,MY:m,NDW:d,NDH:p,EW:u,EH:L,EA:g,NDG:R,hn:F0,HNEU:L0,IND:$,ACC:n0,KN:r0}){let B=a+3,G=new Float64Array(a);function o0(t,n,v,M,q){M=Math.max(0,Math.min(n-1.001,M)),q=Math.max(0,Math.min(v-1.001,q));let l=M|0,F=q|0,S=M-l,C=q-F,z=F*n+l;return t[z]*(1-S)*(1-C)+t[z+1]*S*(1-C)+t[z+n]*(1-S)*C+t[z+n+1]*S*C}function e0(t,n){return o0(R,d,p,t/r*(d-1),n/e*(p-1))}function J(t,n){let v=o0(F0,s,o,t/h,n/i)*58,M=r0?1-c(24,65,e0(t,n)):1;return M>.999?v:v*M+(L0*58+(k(t*.02+40,n*.02-9,3)-.5)*9)*(1-M)}let K=0;function S0(t,n){let M=(J(t+.6,n)-J(t-.6,n))/1.2,q=(J(t,n+.6)-J(t,n-.6))/(2*.6),l=Math.hypot(M,q),F=e0(t,n),S=r0?1-c(12,28,F):1,C=c(.25,1.1,l),z=l>1e-4?-q/l:1,R0=l>1e-4?M/l:0,C0=t*z+n*R0,z0=(t*M+n*q)/(l||1),B0=(j0(C0*.18+Z(t*.04,n*.04)*2,z0*.025,3)-.4)*1.6*C,a0=J(t,n),s0=Math.min(u-1.001,t/r*(u-1)),h0=Math.min(L-1.001,n/e*(L-1)),c0=s0|0,i0=h0|0,U=s0-c0,V=h0-i0,I=(i0*u+c0)*B+a,l0=u*B,X=w=>g[w]*(1-U)*(1-V)+g[w+B]*U*(1-V)+g[w+l0]*(1-U)*V+g[w+l0+B]*U*V,A=X(I),f0=X(I+1),u0=X(I+2),D=0;if($>=0){let w=Math.min(u-1,Math.round(t/r*(u-1))),P=Math.min(L-1,Math.round(n/e*(L-1))),Q=(b,K0)=>(Math.max(0,Math.min(L-1,K0))*u+Math.max(0,Math.min(u-1,b)))*B,V0=Q(w,P),Y0=Q(w-1,P),Z0=Q(w+1,P),_0=Q(w,P-1),$0=Q(w,P+1),E=0;for(let b=0;b<a;b++)G[b]=(2*g[V0+b]+g[Y0+b]+g[Z0+b]+g[_0+b]+g[$0+b])/6,b!==$&&G[b]>E&&(E=G[b]);let q0=G[$],k0=c(.3,.6,A);D=c(.12,.28,q0)*(1-c(.15,.6,u0))*(1-c(.02,.15,f0))*(1-c(.9,.98,q0)*c(.7,.95,A))*(1-c(.52,.7,E)*k0)*(1-(n0<0?0:c(.2,.4,G[n0]))*k0)*c(7,12,F)}let M0=I0(t,n,a0),O=Math.floor(M0),m0=M0-O,G0=.2+.8*c(.55,.7,j(O+77,31)*.6+Z(t*.035+O*1.7,n*.035-O*.9)*.7),Y=c(.5,1.25,l)*c(.2,.45,k(t*.07+O*3.7,n*.07+5,3)),d0=(1-c(.04,.3,A))*(1-c(.02,.15,Math.max(f0,u0))),b0=(.8+.2*S)*(1-.92*d0)*(1-.8*D),J0=(c(.62,.86,m0)-m0+.29)*w0*1*Y*G0*b0,H=t+(k(t*.3,n*.3,3)-.5)*5,N=n+(k(t*.3+50,n*.3,3)-.5)*5,W=c(.3,1.2,l);_(H*.24,N*.24);let O0=x,P0=y,Q0=T;_(H*.6+4,N*.6);let g0=c(.62,1.05,l)*S*(1-d0)*(1-D)*c(.32,.5,k(t*.045+70,n*.045,2)),T0=g0<.01?0:(p0(t,n,9.5,6.6,3)+p0(t,n,3.8,1.5,17))*g0,U0=(-(1-c(0,.13,P0-O0))*.3+(Q0-.5)*.9-(1-c(0,.14,y-x))*.05+(T-.5)*.16)*W*b0+T0+(j0(H*.07,N*.07,3)-.45)*2.2*W+(k(t*.9,n*.9,4)-.5)*.32*(.25+W);return K=J0+U0,a0+B0*.12*(1-.5*Y)+K*.3+(k(t*.08+3,n*.08+7,4)-.5)*1.1*(1-.8*Y)+(k(t*.35,n*.35,3)-.5)*.3*(1-.6*Y)}return(t,n)=>{let v=new Float32Array((n-t)*f),M=new Float32Array(v.length);for(let q=t,l=0;q<n;q++)for(let F=0;F<f;F++,l++)v[l]=S0(F/(f-1)*r,q/(m-1)*e),M[l]=K;return[v,M]}}var t0=null;onmessage=r=>{if(!t0){t0=v0(r.data);return}let[e,a]=r.data,[s,o]=t0(e,a);postMessage([e,s,o],[s.buffer,o.buffer])};})();
`;function Qi(i,t){let e=i*374761393+t*668265263;return e=(e^e>>>13)*1274126177,((e^e>>>16)>>>0)/4294967295}function ql(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),l=r*r*(3-2*r),u=Qi(e,n),h=Qi(e+1,n),d=Qi(e,n+1),x=Qi(e+1,n+1);return u+(h-u)*o+(d-u)*l+(u-h-d+x)*o*l}function ji(i,t,e){let n=0,s=.5,r=1;for(let o=0;o<e;o++)n+=s*ql(i*r,t*r),r*=2.03,s*=.5;return n}function Op(i,t,e){let n=0,s=.5,r=1;for(let o=0;o<e;o++){let l=1-Math.abs(ql(i*r,t*r)*2-1);n+=s*l*l,r*=2.1,s*=.5}return n}function wn(i,t,e){let n=(e-i)/(t-i),s=n>0?n<1?n:1:0;return s*s*(3-2*s)}var Yu=0,Zu=0,Lo=0;function Yl(i,t){let e=Math.floor(i),n=Math.floor(t),s=9,r=9,o=0,l=0;for(let u=-1;u<=1;u++)for(let h=-1;h<=1;h++){let d=e+u,x=n+h,p=d+Qi(d,x)-i,g=x+Qi(x+71,d+13)-t,_=p*p+g*g;_<s?(r=s,s=_,o=d,l=x):_<r&&(r=_)}Yu=Math.sqrt(s),Zu=Math.sqrt(r),Lo=Qi(o+5,l+3)}var kp=6;function lx(i,t,e){let n=e/kp+i*.025-t*.012+(ji(i*.05+11,t*.05,3)-.5)*1.8,s=(ji(i*.13+3,t*.13+8,4)-.5)*1.3;Yl(i*.13+s*.5,t*.16);let r=Lo-.5;Yl(i*.34+9,t*.34+s);let o=Lo-.5;return n+.3*Math.sin(n*2.1+1.3)+s+r*.6+o*.12}function Bp(i,t,e,n,s){let r=(i*.82+t*.57)/e+(ji(i*.05+s,t*.05,3)-.5)*2.2,o=Math.floor((i*-.57+t*.82)/(e*2.1)+Qi(Math.floor(r)+s,9)*3),l=Qi(o,s)*.5,u=Math.floor(r+l),h=r+l-u;return(h<.84?h/.84:1-wn(.84,1,h))*n*(.35+.95*Qi(u*7+s,o*5))-n*.4}function Hp({W:i,H:t,K:e,VX:n,VY:s,CX:r,CY:o,MX:l,MY:u,NDW:h,NDH:d,EW:x,EH:p,EA:g,NDG:_,hn:D,HNEU:m,IND:y,ACC:T,KN:F}){let G=e+3,H=new Float64Array(e);function b($,st,Y,ht,mt){ht=Math.max(0,Math.min(st-1.001,ht)),mt=Math.max(0,Math.min(Y-1.001,mt));let lt=ht|0,Pt=mt|0,xt=ht-lt,bt=mt-Pt,St=Pt*st+lt;return $[St]*(1-xt)*(1-bt)+$[St+1]*xt*(1-bt)+$[St+st]*(1-xt)*bt+$[St+st+1]*xt*bt}function P($,st){return b(_,h,d,$/i*(h-1),st/t*(d-1))}function Z($,st){let Y=b(D,n,s,$/r,st/o)*58,ht=F?1-wn(24,65,P($,st)):1;return ht>.999?Y:Y*ht+(m*58+(ji($*.02+40,st*.02-9,3)-.5)*9)*(1-ht)}let X=0;function et($,st){let ht=(Z($+.6,st)-Z($-.6,st))/1.2,mt=(Z($,st+.6)-Z($,st-.6))/(2*.6),lt=Math.hypot(ht,mt),Pt=P($,st),xt=F?1-wn(12,28,Pt):1,bt=wn(.25,1.1,lt),St=lt>1e-4?-mt/lt:1,re=lt>1e-4?ht/lt:0,Ee=$*St+st*re,yt=($*ht+st*mt)/(lt||1),Kt=(Op(Ee*.18+ql($*.04,st*.04)*2,yt*.025,3)-.4)*1.6*bt,ee=Z($,st),he=Math.min(x-1.001,$/i*(x-1)),$t=Math.min(p-1.001,st/t*(p-1)),Ft=he|0,Qt=$t|0,Ct=he-Ft,me=$t-Qt,De=(Qt*x+Ft)*G+e,ge=x*G,He=Nt=>g[Nt]*(1-Ct)*(1-me)+g[Nt+G]*Ct*(1-me)+g[Nt+ge]*(1-Ct)*me+g[Nt+ge+G]*Ct*me,Ge=He(De),dn=He(De+1),nn=He(De+2),Tn=0;if(y>=0){let Nt=Math.min(x-1,Math.round($/i*(x-1))),zt=Math.min(p-1,Math.round(st/t*(p-1))),rt=(ae,ke)=>(Math.max(0,Math.min(p-1,ke))*x+Math.max(0,Math.min(x-1,ae)))*G,Mt=rt(Nt,zt),Gt=rt(Nt-1,zt),K=rt(Nt+1,zt),wt=rt(Nt,zt-1),vt=rt(Nt,zt+1),Vt=0;for(let ae=0;ae<e;ae++)H[ae]=(2*g[Mt+ae]+g[Gt+ae]+g[K+ae]+g[wt+ae]+g[vt+ae])/6,ae!==y&&H[ae]>Vt&&(Vt=H[ae]);let Ot=H[y],Wt=wn(.3,.6,Ge);Tn=wn(.12,.28,Ot)*(1-wn(.15,.6,nn))*(1-wn(.02,.15,dn))*(1-wn(.9,.98,Ot)*wn(.7,.95,Ge))*(1-wn(.52,.7,Vt)*Wt)*(1-(T<0?0:wn(.2,.4,H[T]))*Wt)*wn(7,12,Pt)}let An=lx($,st,ee),cn=Math.floor(An),Dn=An-cn,Bt=.2+.8*wn(.55,.7,Qi(cn+77,31)*.6+ql($*.035+cn*1.7,st*.035-cn*.9)*.7),tt=wn(.5,1.25,lt)*wn(.2,.45,ji($*.07+cn*3.7,st*.07+5,3)),qn=(1-wn(.04,.3,Ge))*(1-wn(.02,.15,Math.max(dn,nn))),hn=(.8+.2*xt)*(1-.92*qn)*(1-.8*Tn),fn=(wn(.62,.86,Dn)-Dn+.29)*kp*1*tt*Bt*hn,Yt=$+(ji($*.3,st*.3,3)-.5)*5,gn=st+(ji($*.3+50,st*.3,3)-.5)*5,Te=wn(.3,1.2,lt);Yl(Yt*.24,gn*.24);let Ce=Yu,C=Zu,S=Lo;Yl(Yt*.6+4,gn*.6);let ot=wn(.62,1.05,lt)*xt*(1-qn)*(1-Tn)*wn(.32,.5,ji($*.045+70,st*.045,2)),Ut=ot<.01?0:(Bp($,st,9.5,6.6,3)+Bp($,st,3.8,1.5,17))*ot,ft=(-(1-wn(0,.13,C-Ce))*.3+(S-.5)*.9-(1-wn(0,.14,Zu-Yu))*.05+(Lo-.5)*.16)*Te*hn+Ut+(Op(Yt*.07,gn*.07,3)-.45)*2.2*Te+(ji($*.9,st*.9,4)-.5)*.32*(.25+Te);return X=fn+ft,ee+Kt*.12*(1-.5*tt)+X*.3+(ji($*.08+3,st*.08+7,4)-.5)*1.1*(1-.8*tt)+(ji($*.35,st*.35,3)-.5)*.3*(1-.6*tt)}return($,st)=>{let Y=new Float32Array((st-$)*l),ht=new Float32Array(Y.length);for(let mt=$,lt=0;mt<st;mt++)for(let Pt=0;Pt<l;Pt++,lt++)Y[lt]=et(Pt/(l-1)*i,mt/(u-1)*t),ht[lt]=X;return[Y,ht]}}var zp=`(()=>{function Y(t,f){t=Math.abs(t),f=Math.abs(f);let r=t>f?t:f;if(r===0)return 0;let e=t/r,l=e*e,n=0,c=l;l=0+c,n=l-0-c,e=f/r;let i=e*e-n,h=l+i;return Math.sqrt(h)*r}function M(t,f,r,e,l,n,c,i,h){let p=i[0],s=n.length,m=e-6,a=l-6;for(let o=0;o<h;o++){p=p*1664525+1013904223>>>0;let u=5+p/4294967296*(e-11);p=p*1664525+1013904223>>>0;let w=5+p/4294967296*(l-11),x=0,j=0,A=1,z=1,F=0,E=u|0,I=w|0,d=u-E,g=w-I,y=I*e+E;for(let U=0;U<70;U++){let K=t[y],N=t[y+1],O=t[y+e],W=t[y+e+1],T=(N-K)*(1-g)+(W-O)*g,D=(O-K)*(1-d)+(W-N)*d,R=K*(1-d)*(1-g)+N*d*(1-g)+O*(1-d)*g+W*d*g;x=x*.25-T*.75,j=j*.25-D*.75;let C=Y(x,j);if(C<1e-6||(x/=C,j/=C,u+=x,w+=j,u<5||w<5||u>m||w>a))break;let H=u|0,J=w|0,k=u-H,v=w-J,B=J*e+H,q=t[B]*(1-k)*(1-v)+t[B+1]*k*(1-v)+t[B+e]*(1-k)*v+t[B+e+1]*k*v-R,P=(-q>.01?-q:.01)*A*z*3.2;if(r[y]+=z,F>P||q>0){let b=q>0?q<F?q:F:(F-P)*.25;F-=b,t[y]+=b*(1-d)*(1-g),t[y+1]+=b*d*(1-g),t[y+e]+=b*(1-d)*g,t[y+e+1]+=b*d*g}else{let b=(P-F)*.22,Z=b<-q?b:-q;for(let L=0;L<s;L++){let Q=y+n[L],_=t[Q],S=2.6+(_-f[Q]);t[Q]=_-Z*c[L]*(S>1?1:S>0?S:0)}F+=Z}let V=A*A-q*3;A=Math.sqrt(V>.05?V:.05),A>3&&(A=3),z*=.975,E=H,I=J,d=k,g=v,y=B}}i[0]=p}async function G(t,f,r,e,l,n,c,i,h){let p=Int32Array.from(n,o=>o[0]),s=Float64Array.from(n,o=>o[1]),m=new Float64Array([c]),a=1024;for(let o=0;o<i;o+=a)M(t,f,r,e,l,p,s,m,Math.min(a,i-o)),await h(Math.min(1,(o+a)/i))}function X(t,f,r,e){for(let l=0;l<e;l++)for(let n=0,c=l*r;n<r;n++,c++){let i=n>1?2:n,h=n<r-2?2:r-1-n;f[c]=(t[c-i]+2*t[c-(i?1:0)]+3*t[c]+2*t[c+(h?1:0)]+t[c+h])/9}for(let l=0;l<e;l++){let n=l>1?2:l,c=l<e-2?2:e-1-l,i=n*r,h=n?r:0,p=c?r:0,s=c*r;for(let m=0,a=l*r;m<r;m++,a++)t[a]=(f[a-i]+2*f[a-h]+3*f[a]+2*f[a+p]+f[a+s])/9}}function tt(t,f,r,e,l,n){let c=2*n+1,i=new Float64Array(e);for(let h=0;h<l;h++){let p=h*e;for(let s=0;s<e;s++){let m=0;if(s>=n&&s<e-n)for(let a=p+s-n,o=p+s+n;a<=o;a++)m+=t[a];else for(let a=-n;a<=n;a++)m+=t[p+Math.max(0,Math.min(e-1,s+a))];f[p+s]=m/c}}for(let h=0;h<l;h++){i.fill(0);for(let s=-n;s<=n;s++){let m=Math.max(0,Math.min(l-1,h+s))*e;for(let a=0;a<e;a++)i[a]+=f[m+a]}let p=h*e;for(let s=0;s<e;s++)r[p+s]=i[s]/c}}async function $(t,f,r,e){let l=t.slice(),n=new Float32Array(r*e),c=[],i=3,h=0;for(let o=-i;o<=i;o++)for(let u=-i;u<=i;u++){let w=Math.max(0,i-Math.hypot(u,o));w>0&&(c.push([o*r+u,w]),h+=w)}c.forEach(o=>o[1]/=h),await G(t,l,n,r,e,c,12345,Math.round(r*e*.26),()=>{});let p=new Float32Array(t.length),s=new Float32Array(t.length);for(let o=0;o<t.length;o++)p[o]=t[o]-l[o];for(let o=0;o<3;o++)X(p,s,r,e);for(let o=0;o<t.length;o++)t[o]=l[o]+p[o]*1.15+f[o]*.85*(1-Math.min(.6,n[o]/60));let m=new Float32Array(t.length),a=new Float32Array(t.length);for(let o=0;o<2;o++){tt(t,m,a,r,e,6);for(let u=0;u<t.length;u++){let w=t[u]-a[u];w>1.5&&(t[u]=a[u]+1.5+(w-1.5)*.3)}}return[t,n]}onmessage=async t=>{let[f,r]=await $(...t.data);postMessage([f,r],[f.buffer,r.buffer])};})();
`;async function Gp(i,t,e,n){let{MX:s,MY:r}=i,o=12,l=navigator.hardwareConcurrency||4,u=i.soft?Math.max(2,Math.min(6,l-2)):Math.min(10,l>4?l-1:l),h=[];for(let T=0;T<r;T+=o)h.push(T);let d=h.length,x=0,p="",g=[],_=(T,F,R)=>{t.set(F,T*s),e.set(R,T*s),x++},D=()=>{g.forEach(T=>T.terminate()),g=[]},m=null;try{if(u>1){m=URL.createObjectURL(new Blob([Up],{type:"text/javascript"}));let T=null,F=new Map,R=P=>{if(!h.length)return;let Z=h.shift();F.set(P,Z),P.postMessage([Z,Math.min(r,Z+o)])},G=(P,Z)=>{p=String(Z||"refused"),P.terminate(),g=g.filter(X=>X!==P),F.has(P)&&h.push(F.get(P)),F.delete(P),T&&T()};for(let P=0;P<u;P++){let Z=new Worker(m);g.push(Z),Z.onerror=X=>{X.preventDefault(),G(Z,X.message)},Z.onmessage=X=>{let[et,$,st]=X.data;F.delete(Z),_(et,$,st),R(Z),T&&T()},Z.postMessage(i),R(Z)}let H=x,b=performance.now();for(;x<d&&g.length;)await new Promise(P=>{T=P,setTimeout(P,200)}),T=null,await n(x/d),!F.size&&h.length&&g.forEach(R),x>H?(H=x,b=performance.now()):performance.now()-b>15e3&&[...g].forEach(P=>G(P,"no answer"))}}catch(T){if(/^(stopped|lost)$/.test(T&&T.message))throw D(),T;p=String(T&&T.message||T)}finally{D(),m&&URL.revokeObjectURL(m)}let y=x;if(x<d){let T=Hp(i),F=new Set(h);if(y+F.size<d){F.clear();for(let R=0;R<r;R+=o)F.add(R);x=0}for(let R of F)_(R,...T(R,Math.min(r,R+o))),await n(x/d)}return{by:y===d?u+" cores":"one core",why:y===d?"":p}}function hx(i,t){i=Math.abs(i),t=Math.abs(t);let e=i>t?i:t;if(e===0)return 0;let n=i/e,s=n*n,r=0,o=s;s=0+o,r=s-0-o,n=t/e;let l=n*n-r,u=s+l;return Math.sqrt(u)*e}function ux(i,t,e,n,s,r,o,l,u){let h=l[0],d=r.length,x=n-6,p=s-6;for(let g=0;g<u;g++){h=h*1664525+1013904223>>>0;let _=5+h/4294967296*(n-11);h=h*1664525+1013904223>>>0;let D=5+h/4294967296*(s-11),m=0,y=0,T=1,F=1,R=0,G=_|0,H=D|0,b=_-G,P=D-H,Z=H*n+G;for(let X=0;X<70;X++){let et=i[Z],$=i[Z+1],st=i[Z+n],Y=i[Z+n+1],ht=($-et)*(1-P)+(Y-st)*P,mt=(st-et)*(1-b)+(Y-$)*b,lt=et*(1-b)*(1-P)+$*b*(1-P)+st*(1-b)*P+Y*b*P;m=m*.25-ht*.75,y=y*.25-mt*.75;let Pt=hx(m,y);if(Pt<1e-6||(m/=Pt,y/=Pt,_+=m,D+=y,_<5||D<5||_>x||D>p))break;let xt=_|0,bt=D|0,St=_-xt,re=D-bt,Ee=bt*n+xt,yt=i[Ee]*(1-St)*(1-re)+i[Ee+1]*St*(1-re)+i[Ee+n]*(1-St)*re+i[Ee+n+1]*St*re-lt,Kt=(-yt>.01?-yt:.01)*T*F*3.2;if(e[Z]+=F,R>Kt||yt>0){let he=yt>0?yt<R?yt:R:(R-Kt)*.25;R-=he,i[Z]+=he*(1-b)*(1-P),i[Z+1]+=he*b*(1-P),i[Z+n]+=he*(1-b)*P,i[Z+n+1]+=he*b*P}else{let he=(Kt-R)*.22,$t=he<-yt?he:-yt;for(let Ft=0;Ft<d;Ft++){let Qt=Z+r[Ft],Ct=i[Qt],me=2.6+(Ct-t[Qt]);i[Qt]=Ct-$t*o[Ft]*(me>1?1:me>0?me:0)}R+=$t}let ee=T*T-yt*3;T=Math.sqrt(ee>.05?ee:.05),T>3&&(T=3),F*=.975,G=xt,H=bt,b=St,P=re,Z=Ee}}l[0]=h}async function Vp(i,t,e,n,s,r,o,l,u){let h=Int32Array.from(r,g=>g[0]),d=Float64Array.from(r,g=>g[1]),x=new Float64Array([o]),p=1024;for(let g=0;g<l;g+=p)ux(i,t,e,n,s,h,d,x,Math.min(p,l-g)),await u(Math.min(1,(g+p)/l))}function Wp(i,t,e,n){for(let s=0;s<n;s++)for(let r=0,o=s*e;r<e;r++,o++){let l=r>1?2:r,u=r<e-2?2:e-1-r;t[o]=(i[o-l]+2*i[o-(l?1:0)]+3*i[o]+2*i[o+(u?1:0)]+i[o+u])/9}for(let s=0;s<n;s++){let r=s>1?2:s,o=s<n-2?2:n-1-s,l=r*e,u=r?e:0,h=o?e:0,d=o*e;for(let x=0,p=s*e;x<e;x++,p++)i[p]=(t[p-l]+2*t[p-u]+3*t[p]+2*t[p+h]+t[p+d])/9}}function Xp(i,t,e,n,s,r){let o=2*r+1,l=new Float64Array(n);for(let u=0;u<s;u++){let h=u*n;for(let d=0;d<n;d++){let x=0;if(d>=r&&d<n-r)for(let p=h+d-r,g=h+d+r;p<=g;p++)x+=i[p];else for(let p=-r;p<=r;p++)x+=i[h+Math.max(0,Math.min(n-1,d+p))];t[h+d]=x/o}}for(let u=0;u<s;u++){l.fill(0);for(let d=-r;d<=r;d++){let x=Math.max(0,Math.min(s-1,u+d))*n;for(let p=0;p<n;p++)l[p]+=t[x+p]}let h=u*n;for(let d=0;d<n;d++)e[h+d]=l[d]/o}}async function qp(i,t,e,n,s){let r=null,o=null,l,u=null;try{o=URL.createObjectURL(new Blob([zp],{type:"text/javascript"})),r=new Worker(o);let h=x=>{l=x,u&&u()};r.onmessage=x=>h(x.data),r.onerror=x=>{x.preventDefault(),h(null)},r.postMessage([i,t,e,n]);let d=performance.now();for(;l===void 0;)await new Promise(x=>{u=x,setTimeout(x,100)}),u=null,await s(.5),performance.now()-d>6e4&&(l=null);return l&&l[0].length===i.length?l:null}catch(h){if(/^(stopped|lost)$/.test(h&&h.message))throw h;return null}finally{r&&r.terminate(),o&&URL.revokeObjectURL(o)}}var dx=`#version 300 es
void main(){ vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }`,Ku=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uvec4 hashU(ivec4 x, ivec4 y){ uvec4 a = uvec4(x) * 374761393u + uvec4(y) * 668265263u; a ^= a >> 13;
  uvec4 neg = a >> 31, m = (a ^ (0u - neg)) + neg, al = m & 65535u, ah = m >> 16;
  uvec4 ll = al * 40801u, lh = al * 19441u, hl = ah * 40801u, mid = (ll >> 16) + (lh & 65535u) + (hl & 65535u);
  uvec4 lo = m * 1274126177u, hi = ah * 19441u + (lh >> 16) + (hl >> 16) + (mid >> 16), v = hi >> 21;
  uvec4 k = uvec4(max(ivec4(0), (floatBitsToInt(vec4(v)) >> 23) - 126)), one = uvec4(1u) << k, r = lo & (one - 1u), h2 = r << 1;
  lo -= r; uvec4 odd = (lo >> k) & 1u; lo += one * uvec4(greaterThan(h2 + odd, one)); lo = (lo ^ (0u - neg)) + neg; return lo ^ (lo >> 16); }
vec4 hash4(ivec4 x, ivec4 y){ return vec4(hashU(x, y)) / 4294967295.0; }
float hash(int x, int y){ return hash4(ivec4(x), ivec4(y)).x; }
`,fx=Ku+`uniform highp isampler2D XY; out vec4 o;
void main(){ ivec4 q = texelFetch(XY, ivec2(gl_FragCoord.xy), 0); uint h = hashU(ivec4(q.x), ivec4(q.y)).x; o = vec4(uvec4(h, h >> 8, h >> 16, h >> 24) & 255u) / 255.0; }`,px=Ku+`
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
  uint D = uint(clamp(mix(dG, dR, rw) + 0.5, 0.0, 1.0) * 16777215.0 + 0.5); oD = vec4(uvec4(D, D >> 8, D >> 16, 255u) & 255u) / 255.0; }`,mx=Ku.split("uvec4 hashU")[0]+`uniform sampler2D DT; uniform ivec2 T; uniform float KS; uniform int Y0, Y1; out vec4 o;
float d(int x, int y){ y = clamp(y, 0, T.y - 1) - Y1; x = clamp(x, 0, T.x - 1); return dot(floor(texelFetch(DT, ivec2(x, y), 0).xyz * 255.0 + 0.5), vec3(1.0, 256.0, 65536.0)) / 16777215.0; }
void main(){ ivec2 P = ivec2(gl_FragCoord.xy) + ivec2(0, Y0); o = vec4(normalize(vec3(-(d(P.x + 1, P.y) - d(P.x - 1, P.y)) * 0.5 * KS, (d(P.x, P.y + 1) - d(P.x, P.y - 1)) * 0.5 * KS, 1.0)) * 0.5 + 0.5, 1.0); }`;async function Yp(i,t){let e=()=>performance.now(),n=e(),{TW:s,TH:r}=i,o=document.createElement("canvas");o.width=o.height=1;let l=o.getContext("webgl2",{antialias:!1,depth:!1,stencil:!1,alpha:!1,powerPreference:"high-performance",failIfMajorPerformanceCaveat:!1});if(!l)throw new Error("no WebGL 2");try{if(i.K>5)throw new Error("more than five emotions");if(l.getParameter(l.MAX_TEXTURE_SIZE)<s)throw new Error("pictures too large");let u=l.getExtension("KHR_parallel_shader_compile"),h=Ft=>{let Qt=l.createProgram();for(let[Ct,me]of[[l.VERTEX_SHADER,dx],[l.FRAGMENT_SHADER,Ft]]){let De=l.createShader(Ct);l.shaderSource(De,me),l.compileShader(De),l.attachShader(Qt,De),(Qt.sh=Qt.sh||[]).push(De)}return l.linkProgram(Qt),Qt},d=[h(fx),h(px),h(mx)];if(u)for(let Ft of d)for(;!l.getProgramParameter(Ft,u.COMPLETION_STATUS_KHR)&&!l.isContextLost();)await t(0),await new Promise(Qt=>setTimeout(Qt,15));for(let Ft of d)if(!l.getProgramParameter(Ft,l.LINK_STATUS))throw new Error("shader: "+(l.getProgramInfoLog(Ft)||Ft.sh.map(Qt=>l.getShaderInfoLog(Qt)).join(" ")||"did not build").slice(0,300));let[x,p,g]=d,_=(Ft,Qt)=>l.getUniformLocation(Ft,Qt),D=(Ft,Qt,Ct,me,De,ge,He)=>{let Ge=l.createTexture();l.activeTexture(l.TEXTURE0+Ft),l.bindTexture(l.TEXTURE_2D,Ge),l.pixelStorei(l.UNPACK_ALIGNMENT,1),l.texImage2D(l.TEXTURE_2D,0,Qt,Ct,me,0,De,ge,He);for(let dn of[l.TEXTURE_MIN_FILTER,l.TEXTURE_MAG_FILTER])l.texParameteri(l.TEXTURE_2D,dn,l.NEAREST);for(let dn of[l.TEXTURE_WRAP_S,l.TEXTURE_WRAP_T])l.texParameteri(l.TEXTURE_2D,dn,l.CLAMP_TO_EDGE);return Ge},m=Ft=>{let Qt=l.createFramebuffer();if(l.bindFramebuffer(l.FRAMEBUFFER,Qt),Ft.forEach((Ct,me)=>l.framebufferTexture2D(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+me,l.TEXTURE_2D,Ct,0)),l.drawBuffers(Ft.map((Ct,me)=>l.COLOR_ATTACHMENT0+me)),l.checkFramebufferStatus(l.FRAMEBUFFER)!==l.FRAMEBUFFER_COMPLETE)throw new Error("drawing target");return Qt},y=(Ft,Qt,Ct)=>D(Ft,l.RGBA8,Qt,Ct,l.RGBA,l.UNSIGNED_BYTE,null);l.disable(l.DITHER),l.disable(l.BLEND),l.bindVertexArray(l.createVertexArray());{let Qt=new Int32Array(8192),Ct=new Uint8Array(64*64*4);for(let ge=0;ge<64*64;ge++){let He=ge&3;Qt[2*ge]=He?Math.floor(i.hash(ge,1)*[0,400,12289,4e4][He])-(He===3?2e4:9):(ge>>2)%300,Qt[2*ge+1]=He?Math.floor(i.hash(ge,2)*[0,400,19400,4e4][He])-(He===3?2e4:9):(ge>>2)/300|0}D(0,l.RG32I,64,64,l.RG_INTEGER,l.INT,Qt),l.useProgram(x),l.uniform1i(_(x,"XY"),0),m([y(1,64,64)]),l.viewport(0,0,64,64),l.drawArrays(l.TRIANGLES,0,3),l.readPixels(0,0,64,64,l.RGBA,l.UNSIGNED_BYTE,Ct);let me=0,De=new Uint32Array(Ct.buffer);for(let ge=0;ge<64*64;ge++)De[ge]!==Math.round(i.hash(Qt[2*ge],Qt[2*ge+1])*4294967295)&&me++;if(me)throw new Error("hash differs in "+me+" of "+64*64)}let T=e(),F=(Ft,Qt,Ct,me)=>D(Ft,l.R32F,Ct,me,l.RED,l.FLOAT,Qt),R=i.EF.w,G=i.EF.h,H=i.K+3,b=new Float32Array(R*G*4),P=new Float32Array(R*G*4);for(let Ft=0;Ft<R*G;Ft++){for(let Qt=0;Qt<i.K;Qt++)(Qt<4?b:P)[4*Ft+(Qt&3)]=i.EF.a[Ft*H+Qt];for(let Qt=0;Qt<3;Qt++)P[4*Ft+1+Qt]=i.EF.a[Ft*H+i.K+Qt]}F(0,i.hGrid,i.MX,i.MY),F(1,i.FLOW,i.MX,i.MY),F(2,i.HAO,i.AOW,i.AOH),F(3,i.hn instanceof Float32Array?i.hn:new Float32Array(i.hn),i.VX,i.VY),F(4,i.NDG,i.NDW,i.NDH),D(5,l.RGBA32F,R,G,l.RGBA,l.FLOAT,b),D(6,l.RGBA32F,R,G,l.RGBA,l.FLOAT,P);let Z=Math.min(256,r),X=y(7,s,Z+2),et=y(8,s,Z+2),$=y(9,s,Z+2),st=y(10,s,Z),Y=m([X,et,$]),ht=m([st]);l.useProgram(p),["HG","FL","AO","HN","ND","E0","E1"].forEach((Ft,Qt)=>l.uniform1i(_(p,Ft),Qt)),[["T",s,r],["M",i.MX,i.MY],["AS",i.AOW,i.AOH],["VS",i.VX,i.VY],["NS",i.NDW,i.NDH],["ES",R,G]].forEach(([Ft,Qt,Ct])=>l.uniform2i(_(p,Ft),Qt,Ct)),l.uniform2f(_(p,"S"),i.W,i.H),l.uniform1f(_(p,"HNEU"),i.HNEU),l.uniform1i(_(p,"IND"),i.IND),l.uniform1i(_(p,"ACC"),i.ACC),l.uniform1i(_(p,"KN"),i.KN);let mt=new Float32Array(15);i.EMOC.forEach((Ft,Qt)=>mt.set(Ft,3*Qt)),l.uniform3fv(_(p,"EC"),mt),l.useProgram(g),l.uniform1i(_(g,"DT"),9),l.uniform2i(_(g,"T"),s,r),l.uniform1f(_(g,"KS"),.5/(i.W/s));let lt=_(p,"Y0"),Pt=_(g,"Y0"),xt=_(g,"Y1"),bt=[i.tcv,i.mcv,i.ncv].map(Ft=>Ft.getContext("2d")),St=new Uint8Array(4),re=Math.min(16,Z),Ee=0,yt=0,Kt=0,ee=null,he=0;for(let Ft=0;Ft<r;){let Qt=Math.min(re,r-Ft),Ct=Math.max(0,Ft-1),me=Math.min(r,Ft+Qt+1),De=e();l.bindFramebuffer(l.FRAMEBUFFER,Y),l.viewport(0,0,s,me-Ct),l.useProgram(p),l.uniform1i(lt,Ct),l.drawArrays(l.TRIANGLES,0,3),l.bindFramebuffer(l.FRAMEBUFFER,ht),l.viewport(0,0,s,Qt),l.useProgram(g),l.uniform1i(Pt,Ft),l.uniform1i(xt,Ct),l.drawArrays(l.TRIANGLES,0,3),l.readPixels(0,0,1,1,l.RGBA,l.UNSIGNED_BYTE,St);let ge=e();(!ee||ee.height!==Qt)&&(ee=new ImageData(s,Qt));let He=(dn,nn)=>{l.readPixels(0,nn,s,Qt,l.RGBA,l.UNSIGNED_BYTE,ee.data),dn.putImageData(ee,0,Ft)};He(bt[2],0),l.bindFramebuffer(l.FRAMEBUFFER,Y),l.readBuffer(l.COLOR_ATTACHMENT0),He(bt[0],Ft-Ct),l.readBuffer(l.COLOR_ATTACHMENT1),He(bt[1],Ft-Ct);let Ge=e();if(Ee+=ge-De,yt+=Ge-ge,Kt++||(he=ge-De),Ft+=Qt,Kt>1&&(re=Math.max(4,Math.min(Z,Math.round(Qt*Math.max(.25,Math.min(3,60/Math.max(1,ge-De))))))),l.isContextLost())throw new Error("the graphics chip stopped");await t(Ft/r)}let $t=l.getError();if($t)throw new Error("graphics error "+$t);return{prep:T-n,first:he,draw:Ee,copy:yt,bands:Kt}}finally{let u=l.getExtension("WEBGL_lose_context");u&&u.loseContext()}}var nh="187",Tr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ar={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Am=0,Rd=1,Rm=2;var ta=1,ih=2,ja=3,gs=0,ti=1,zn=2,Ks=0,Qa=1,Cd=2,Pd=3,Id=4,sh=5;var ea=100,Cm=101,Pm=102,Im=103,Lm=104,Nm=200,Rr=201,Dm=202,Fm=203,ul=204,to=205,Um=206,Om=207,Bm=208,km=209,Hm=210,zm=211,Gm=212,Vm=213,Wm=214,yc=0,vc=1,Mc=2,Oa=3,bc=4,Sc=5,wc=6,Ec=7,Ld=0,Xm=1,qm=2,xs=0,Nd=1,Dd=2,Fd=3,dl=4,Ud=5,Od=6,Bd=7;var kd=300,na=301,eo=302,rh=303,ah=304,Ba=1e3,ps=1001,Tc=1002,In=1003,Ym=1004;var fl=1005;var $n=1006,oh=1007;var Js=1008;var bi=1009,Hd=1010,zd=1011,no=1012,lh=1013,as=1014,gi=1015,Si=1016,ch=1017,hh=1018,ia=1020,Gd=35902,Vd=35899,Wd=1021,Xd=1022,Di=1023,Gs=1026,$s=1027,uh=1028,dh=1029,Cr=1030,fh=1031;var ph=1033,pl=33776,ml=33777,gl=33778,xl=33779,mh=35840,gh=35841,xh=35842,_h=35843,yh=36196,vh=37492,Mh=37496,bh=37488,Sh=37489,_l=37490,wh=37491,Eh=37808,Th=37809,Ah=37810,Rh=37811,Ch=37812,Ph=37813,Ih=37814,Lh=37815,Nh=37816,Dh=37817,Fh=37818,Uh=37819,Oh=37820,Bh=37821,kh=36492,Hh=36494,zh=36495,Gh=36283,Vh=36284,yl=36285,Wh=36286;var Xo=2300,Ac=2301,xc=2302,vd=2303,Md=2400,bd=2401,Sd=2402;var Zm=3200;var Xh=0,Km=1,js="",Qe="srgb",qo="srgb-linear",Yo="linear",ln="srgb";var _c=7680;var Jm=519,$m=512,jm=513,Qm=514,qd=515,t0=516,e0=517,Yd=518,Zd=519,n0=35044;var vl="300 es",Oi=2e3,ka=2001;function gx(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function xx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Zo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function i0(){let i=Zo("canvas");return i.style.display="block",i}var Zp={},Ha=null;function Kd(...i){let t="THREE."+i.shift();Ha?Ha("log",t,...i):console.log(t,...i)}function s0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Pe(...i){i=s0(i);let t="THREE."+i.shift();if(Ha)Ha("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ne(...i){i=s0(i);let t="THREE."+i.shift();if(Ha)Ha("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ho(...i){let t=i.join(" ");t in Zp||(Zp[t]=!0,Pe(...i))}function r0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var a0={[yc]:yc,[Mc]:wc,[bc]:bc,[Oa]:Sc,[vc]:vc,[wc]:Mc,[Ec]:Ec,[Sc]:Oa},is=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ri=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kp=1234567,zo=Math.PI/180,za=180/Math.PI;function io(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ri[i&255]+ri[i>>8&255]+ri[i>>16&255]+ri[i>>24&255]+"-"+ri[t&255]+ri[t>>8&255]+"-"+ri[t>>16&15|64]+ri[t>>24&255]+"-"+ri[e&63|128]+ri[e>>8&255]+"-"+ri[e>>16&255]+ri[e>>24&255]+ri[n&255]+ri[n>>8&255]+ri[n>>16&255]+ri[n>>24&255]).toLowerCase()}function Xe(i,t,e){return Math.max(t,Math.min(e,i))}function Jd(i,t){return(i%t+t)%t}function _x(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function yx(i,t,e){return i!==t?(e-i)/(t-i):0}function Go(i,t,e){return(1-e)*i+e*t}function vx(i,t,e,n){return Go(i,t,1-Math.exp(-e*n))}function Mx(i,t=1){return t-Math.abs(Jd(i,t*2)-t)}function bx(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Sx(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function wx(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ex(i,t){return i+Math.random()*(t-i)}function Tx(i){return i*(.5-Math.random())}function Ax(i){i!==void 0&&(Kp=i);let t=Kp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Rx(i){return i*zo}function Cx(i){return i*za}function Px(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Ix(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function $d(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Lx(i,t,e,n,s){let r=Math.cos,o=Math.sin,l=r(e/2),u=o(e/2),h=r((t+n)/2),d=o((t+n)/2),x=r((t-n)/2),p=o((t-n)/2),g=r((n-t)/2),_=o((n-t)/2);switch(s){case"XYX":i.set(l*d,u*x,u*p,l*h);break;case"YZY":i.set(u*p,l*d,u*x,l*h);break;case"ZXZ":i.set(u*x,u*p,l*d,l*h);break;case"XZX":i.set(l*d,u*_,u*g,l*h);break;case"YXY":i.set(u*g,l*d,u*_,l*h);break;case"ZYZ":i.set(u*_,u*g,l*d,l*h);break;default:Pe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function jd(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function o0(i,t){if(t.constructor===Float32Array)return i;let e=jd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function l0(i,t){if(t.constructor===Float32Array)return i;let e=jd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Qd={DEG2RAD:zo,RAD2DEG:za,generateUUID:io,clamp:Xe,euclideanModulo:Jd,mapLinear:_x,inverseLerp:yx,lerp:Go,damp:vx,pingpong:Mx,smoothstep:bx,smootherstep:Sx,randInt:wx,randFloat:Ex,randFloatSpread:Tx,seededRandom:Ax,degToRad:Rx,radToDeg:Cx,isPowerOfTwo:Px,ceilPowerOfTwo:Ix,floorPowerOfTwo:$d,setQuaternionFromProperEuler:Lx,normalize:l0,denormalize:o0},ue=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xe(this.x,t.x,e.x),this.y=Xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xe(this.x,t,e),this.y=Xe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,l){let u=n[s+0],h=n[s+1],d=n[s+2],x=n[s+3],p=r[o+0],g=r[o+1],_=r[o+2],D=r[o+3];if(x!==D||u!==p||h!==g||d!==_){let m=u*p+h*g+d*_+x*D;m<0&&(p=-p,g=-g,_=-_,D=-D,m=-m);let y=1-l;if(m<.9995){let T=Math.acos(m),F=Math.sin(T);y=Math.sin(y*T)/F,l=Math.sin(l*T)/F,u=u*y+p*l,h=h*y+g*l,d=d*y+_*l,x=x*y+D*l}else{u=u*y+p*l,h=h*y+g*l,d=d*y+_*l,x=x*y+D*l;let T=1/Math.sqrt(u*u+h*h+d*d+x*x);u*=T,h*=T,d*=T,x*=T}}t[e]=u,t[e+1]=h,t[e+2]=d,t[e+3]=x}static multiplyQuaternionsFlat(t,e,n,s,r,o){let l=n[s],u=n[s+1],h=n[s+2],d=n[s+3],x=r[o],p=r[o+1],g=r[o+2],_=r[o+3];return t[e]=l*_+d*x+u*g-h*p,t[e+1]=u*_+d*p+h*x-l*g,t[e+2]=h*_+d*g+l*p-u*x,t[e+3]=d*_-l*x-u*p-h*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,l=Math.cos,u=Math.sin,h=l(n/2),d=l(s/2),x=l(r/2),p=u(n/2),g=u(s/2),_=u(r/2);switch(o){case"XYZ":this._x=p*d*x+h*g*_,this._y=h*g*x-p*d*_,this._z=h*d*_+p*g*x,this._w=h*d*x-p*g*_;break;case"YXZ":this._x=p*d*x+h*g*_,this._y=h*g*x-p*d*_,this._z=h*d*_-p*g*x,this._w=h*d*x+p*g*_;break;case"ZXY":this._x=p*d*x-h*g*_,this._y=h*g*x+p*d*_,this._z=h*d*_+p*g*x,this._w=h*d*x-p*g*_;break;case"ZYX":this._x=p*d*x-h*g*_,this._y=h*g*x+p*d*_,this._z=h*d*_-p*g*x,this._w=h*d*x+p*g*_;break;case"YZX":this._x=p*d*x+h*g*_,this._y=h*g*x+p*d*_,this._z=h*d*_-p*g*x,this._w=h*d*x-p*g*_;break;case"XZY":this._x=p*d*x-h*g*_,this._y=h*g*x-p*d*_,this._z=h*d*_+p*g*x,this._w=h*d*x+p*g*_;break;default:Pe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],l=e[5],u=e[9],h=e[2],d=e[6],x=e[10],p=n+l+x;if(p>0){let g=.5/Math.sqrt(p+1);this._w=.25/g,this._x=(d-u)*g,this._y=(r-h)*g,this._z=(o-s)*g}else if(n>l&&n>x){let g=2*Math.sqrt(1+n-l-x);this._w=(d-u)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+h)/g}else if(l>x){let g=2*Math.sqrt(1+l-n-x);this._w=(r-h)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(u+d)/g}else{let g=2*Math.sqrt(1+x-n-l);this._w=(o-s)/g,this._x=(r+h)/g,this._y=(u+d)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=e._x,u=e._y,h=e._z,d=e._w;return this._x=n*d+o*l+s*h-r*u,this._y=s*d+o*u+r*l-n*h,this._z=r*d+o*h+n*u-s*l,this._w=o*d-n*l-s*u-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let u=1-e;if(l<.9995){let h=Math.acos(l),d=Math.sin(h);u=Math.sin(u*h)/d,e=Math.sin(e*h)/d,this._x=this._x*u+n*e,this._y=this._y*u+s*e,this._z=this._z*u+r*e,this._w=this._w*u+o*e,this._onChangeCallback()}else this._x=this._x*u+n*e,this._y=this._y*u+s*e,this._z=this._z*u+r*e,this._w=this._w*u+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,l=t.z,u=t.w,h=2*(o*s-l*n),d=2*(l*e-r*s),x=2*(r*n-o*e);return this.x=e+u*h+o*x-l*d,this.y=n+u*d+l*h-r*x,this.z=s+u*x+r*d-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xe(this.x,t.x,e.x),this.y=Xe(this.y,t.y,e.y),this.z=Xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xe(this.x,t,e),this.y=Xe(this.y,t,e),this.z=Xe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,l=e.y,u=e.z;return this.x=s*u-r*l,this.y=r*o-n*u,this.z=n*l-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ju.copy(this).projectOnVector(t),this.sub(Ju)}reflect(t){return this.sub(Ju.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ju=new q,Jp=new Pi,Be=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,l,u,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,u,h)}set(t,e,n,s,r,o,l,u,h){let d=this.elements;return d[0]=t,d[1]=s,d[2]=l,d[3]=e,d[4]=r,d[5]=u,d[6]=n,d[7]=o,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[3],u=n[6],h=n[1],d=n[4],x=n[7],p=n[2],g=n[5],_=n[8],D=s[0],m=s[3],y=s[6],T=s[1],F=s[4],R=s[7],G=s[2],H=s[5],b=s[8];return r[0]=o*D+l*T+u*G,r[3]=o*m+l*F+u*H,r[6]=o*y+l*R+u*b,r[1]=h*D+d*T+x*G,r[4]=h*m+d*F+x*H,r[7]=h*y+d*R+x*b,r[2]=p*D+g*T+_*G,r[5]=p*m+g*F+_*H,r[8]=p*y+g*R+_*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],u=t[6],h=t[7],d=t[8];return e*o*d-e*l*h-n*r*d+n*l*u+s*r*h-s*o*u}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],u=t[6],h=t[7],d=t[8],x=d*o-l*h,p=l*u-d*r,g=h*r-o*u,_=e*x+n*p+s*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let D=1/_;return t[0]=x*D,t[1]=(s*h-d*n)*D,t[2]=(l*n-s*o)*D,t[3]=p*D,t[4]=(d*e-s*u)*D,t[5]=(s*r-l*e)*D,t[6]=g*D,t[7]=(n*u-h*e)*D,t[8]=(o*e-n*r)*D,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,l){let u=Math.cos(r),h=Math.sin(r);return this.set(n*u,n*h,-n*(u*o+h*l)+o+t,-s*h,s*u,-s*(-h*o+u*l)+l+e,0,0,1),this}scale(t,e){return Ho("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($u.makeScale(t,e)),this}rotate(t){return Ho("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($u.makeRotation(-t)),this}translate(t,e){return Ho("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($u.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},$u=new Be,$p=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jp=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nx(){let i={enabled:!0,workingColorSpace:qo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ln&&(s.r=zs(s.r),s.g=zs(s.g),s.b=zs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ln&&(s.r=Ua(s.r),s.g=Ua(s.g),s.b=Ua(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===js?Yo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qo]:{primaries:t,whitePoint:n,transfer:Yo,toXYZ:$p,fromXYZ:jp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:t,whitePoint:n,transfer:ln,toXYZ:$p,fromXYZ:jp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}}),i}var $e=Nx();function zs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ua(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ba,Rc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ba===void 0&&(ba=Zo("canvas")),ba.width=t.width,ba.height=t.height;let s=ba.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ba}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Zo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zs(e[n]/255)*255):e[n]=zs(e[n]);return{data:e,width:t.width,height:t.height}}else return Pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Dx=0,Ga=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Dx++}),this.uuid=io(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(ju(s[o].image)):r.push(ju(s[o]))}else r=ju(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ju(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Rc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Pe("Texture: Unable to serialize Texture."),{})}var Fx=0,Qu=new q,jn=class i extends is{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ps,s=ps,r=$n,o=Js,l=Di,u=bi,h=i.DEFAULT_ANISOTROPY,d=js){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fx++}),this.uuid=io(),this.name="",this.source=new Ga(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=u,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qu).x}get height(){return this.source.getSize(Qu).y}get depth(){return this.source.getSize(Qu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Pe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Pe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ba:t.x=t.x-Math.floor(t.x);break;case ps:t.x=t.x<0?0:1;break;case Tc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ba:t.y=t.y-Math.floor(t.y);break;case ps:t.y=t.y<0?0:1;break;case Tc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=kd;jn.DEFAULT_ANISOTROPY=1;var En=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,u=t.elements,h=u[0],d=u[4],x=u[8],p=u[1],g=u[5],_=u[9],D=u[2],m=u[6],y=u[10];if(Math.abs(d-p)<.01&&Math.abs(x-D)<.01&&Math.abs(_-m)<.01){if(Math.abs(d+p)<.1&&Math.abs(x+D)<.1&&Math.abs(_+m)<.1&&Math.abs(h+g+y-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let F=(h+1)/2,R=(g+1)/2,G=(y+1)/2,H=(d+p)/4,b=(x+D)/4,P=(_+m)/4;return F>R&&F>G?F<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(F),s=H/n,r=b/n):R>G?R<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(R),n=H/s,r=P/s):G<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(G),n=b/r,s=P/r),this.set(n,s,r,e),this}let T=Math.sqrt((m-_)*(m-_)+(x-D)*(x-D)+(p-d)*(p-d));return Math.abs(T)<.001&&(T=1),this.x=(m-_)/T,this.y=(x-D)/T,this.z=(p-d)/T,this.w=Math.acos((h+g+y-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xe(this.x,t.x,e.x),this.y=Xe(this.y,t.y,e.y),this.z=Xe(this.z,t.z,e.z),this.w=Xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xe(this.x,t,e),this.y=Xe(this.y,t,e),this.z=Xe(this.z,t,e),this.w=Xe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cc=class extends is{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new En(0,0,t,e),this.scissorTest=!1,this.viewport=new En(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new jn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:$n,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ga(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qn=class extends Cc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ko=class extends jn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pc=class extends jn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var tn=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,l,u,h,d,x,p,g,_,D,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,u,h,d,x,p,g,_,D,m)}set(t,e,n,s,r,o,l,u,h,d,x,p,g,_,D,m){let y=this.elements;return y[0]=t,y[4]=e,y[8]=n,y[12]=s,y[1]=r,y[5]=o,y[9]=l,y[13]=u,y[2]=h,y[6]=d,y[10]=x,y[14]=p,y[3]=g,y[7]=_,y[11]=D,y[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Sa.setFromMatrixColumn(t,0).length(),r=1/Sa.setFromMatrixColumn(t,1).length(),o=1/Sa.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),l=Math.sin(n),u=Math.cos(s),h=Math.sin(s),d=Math.cos(r),x=Math.sin(r);if(t.order==="XYZ"){let p=o*d,g=o*x,_=l*d,D=l*x;e[0]=u*d,e[4]=-u*x,e[8]=h,e[1]=g+_*h,e[5]=p-D*h,e[9]=-l*u,e[2]=D-p*h,e[6]=_+g*h,e[10]=o*u}else if(t.order==="YXZ"){let p=u*d,g=u*x,_=h*d,D=h*x;e[0]=p+D*l,e[4]=_*l-g,e[8]=o*h,e[1]=o*x,e[5]=o*d,e[9]=-l,e[2]=g*l-_,e[6]=D+p*l,e[10]=o*u}else if(t.order==="ZXY"){let p=u*d,g=u*x,_=h*d,D=h*x;e[0]=p-D*l,e[4]=-o*x,e[8]=_+g*l,e[1]=g+_*l,e[5]=o*d,e[9]=D-p*l,e[2]=-o*h,e[6]=l,e[10]=o*u}else if(t.order==="ZYX"){let p=o*d,g=o*x,_=l*d,D=l*x;e[0]=u*d,e[4]=_*h-g,e[8]=p*h+D,e[1]=u*x,e[5]=D*h+p,e[9]=g*h-_,e[2]=-h,e[6]=l*u,e[10]=o*u}else if(t.order==="YZX"){let p=o*u,g=o*h,_=l*u,D=l*h;e[0]=u*d,e[4]=D-p*x,e[8]=_*x+g,e[1]=x,e[5]=o*d,e[9]=-l*d,e[2]=-h*d,e[6]=g*x+_,e[10]=p-D*x}else if(t.order==="XZY"){let p=o*u,g=o*h,_=l*u,D=l*h;e[0]=u*d,e[4]=-x,e[8]=h*d,e[1]=p*x+D,e[5]=o*d,e[9]=g*x-_,e[2]=_*x-g,e[6]=l*d,e[10]=D*x+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ux,t,Ox)}lookAt(t,e,n){let s=this.elements;return Ti.subVectors(t,e),Ti.lengthSq()===0&&(Ti.z=1),Ti.normalize(),pr.crossVectors(n,Ti),pr.lengthSq()===0&&(Math.abs(n.z)===1?Ti.x+=1e-4:Ti.z+=1e-4,Ti.normalize(),pr.crossVectors(n,Ti)),pr.normalize(),Zl.crossVectors(Ti,pr),s[0]=pr.x,s[4]=Zl.x,s[8]=Ti.x,s[1]=pr.y,s[5]=Zl.y,s[9]=Ti.y,s[2]=pr.z,s[6]=Zl.z,s[10]=Ti.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[4],u=n[8],h=n[12],d=n[1],x=n[5],p=n[9],g=n[13],_=n[2],D=n[6],m=n[10],y=n[14],T=n[3],F=n[7],R=n[11],G=n[15],H=s[0],b=s[4],P=s[8],Z=s[12],X=s[1],et=s[5],$=s[9],st=s[13],Y=s[2],ht=s[6],mt=s[10],lt=s[14],Pt=s[3],xt=s[7],bt=s[11],St=s[15];return r[0]=o*H+l*X+u*Y+h*Pt,r[4]=o*b+l*et+u*ht+h*xt,r[8]=o*P+l*$+u*mt+h*bt,r[12]=o*Z+l*st+u*lt+h*St,r[1]=d*H+x*X+p*Y+g*Pt,r[5]=d*b+x*et+p*ht+g*xt,r[9]=d*P+x*$+p*mt+g*bt,r[13]=d*Z+x*st+p*lt+g*St,r[2]=_*H+D*X+m*Y+y*Pt,r[6]=_*b+D*et+m*ht+y*xt,r[10]=_*P+D*$+m*mt+y*bt,r[14]=_*Z+D*st+m*lt+y*St,r[3]=T*H+F*X+R*Y+G*Pt,r[7]=T*b+F*et+R*ht+G*xt,r[11]=T*P+F*$+R*mt+G*bt,r[15]=T*Z+F*st+R*lt+G*St,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],l=t[5],u=t[9],h=t[13],d=t[2],x=t[6],p=t[10],g=t[14],_=t[3],D=t[7],m=t[11],y=t[15],T=u*g-h*p,F=l*g-h*x,R=l*p-u*x,G=o*g-h*d,H=o*p-u*d,b=o*x-l*d;return e*(D*T-m*F+y*R)-n*(_*T-m*G+y*H)+s*(_*F-D*G+y*b)-r*(_*R-D*H+m*b)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],l=t[9],u=t[2],h=t[6],d=t[10];return e*(o*d-l*h)-n*(r*d-l*u)+s*(r*h-o*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],u=t[6],h=t[7],d=t[8],x=t[9],p=t[10],g=t[11],_=t[12],D=t[13],m=t[14],y=t[15],T=e*l-n*o,F=e*u-s*o,R=e*h-r*o,G=n*u-s*l,H=n*h-r*l,b=s*h-r*u,P=d*D-x*_,Z=d*m-p*_,X=d*y-g*_,et=x*m-p*D,$=x*y-g*D,st=p*y-g*m,Y=T*st-F*$+R*et+G*X-H*Z+b*P;if(Y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ht=1/Y;return t[0]=(l*st-u*$+h*et)*ht,t[1]=(s*$-n*st-r*et)*ht,t[2]=(D*b-m*H+y*G)*ht,t[3]=(p*H-x*b-g*G)*ht,t[4]=(u*X-o*st-h*Z)*ht,t[5]=(e*st-s*X+r*Z)*ht,t[6]=(m*R-_*b-y*F)*ht,t[7]=(d*b-p*R+g*F)*ht,t[8]=(o*$-l*X+h*P)*ht,t[9]=(n*X-e*$-r*P)*ht,t[10]=(_*H-D*R+y*T)*ht,t[11]=(x*R-d*H-g*T)*ht,t[12]=(l*Z-o*et-u*P)*ht,t[13]=(e*et-n*Z+s*P)*ht,t[14]=(D*F-_*G-m*T)*ht,t[15]=(d*G-x*F+p*T)*ht,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,l=t.y,u=t.z,h=r*o,d=r*l;return this.set(h*o+n,h*l-s*u,h*u+s*l,0,h*l+s*u,d*l+n,d*u-s*o,0,h*u-s*l,d*u+s*o,r*u*u+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,l=e._z,u=e._w,h=r+r,d=o+o,x=l+l,p=r*h,g=r*d,_=r*x,D=o*d,m=o*x,y=l*x,T=u*h,F=u*d,R=u*x,G=n.x,H=n.y,b=n.z;return s[0]=(1-(D+y))*G,s[1]=(g+R)*G,s[2]=(_-F)*G,s[3]=0,s[4]=(g-R)*H,s[5]=(1-(p+y))*H,s[6]=(m+T)*H,s[7]=0,s[8]=(_+F)*b,s[9]=(m-T)*b,s[10]=(1-(p+D))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Sa.set(s[0],s[1],s[2]).length(),l=Sa.set(s[4],s[5],s[6]).length(),u=Sa.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ts.copy(this);let h=1/o,d=1/l,x=1/u;return ts.elements[0]*=h,ts.elements[1]*=h,ts.elements[2]*=h,ts.elements[4]*=d,ts.elements[5]*=d,ts.elements[6]*=d,ts.elements[8]*=x,ts.elements[9]*=x,ts.elements[10]*=x,e.setFromRotationMatrix(ts),n.x=o,n.y=l,n.z=u,this}makePerspective(t,e,n,s,r,o,l=Oi,u=!1){let h=this.elements,d=2*r/(e-t),x=2*r/(n-s),p=(e+t)/(e-t),g=(n+s)/(n-s),_,D;if(u)_=r/(o-r),D=o*r/(o-r);else if(l===Oi)_=-(o+r)/(o-r),D=-2*o*r/(o-r);else if(l===ka)_=-o/(o-r),D=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=d,h[4]=0,h[8]=p,h[12]=0,h[1]=0,h[5]=x,h[9]=g,h[13]=0,h[2]=0,h[6]=0,h[10]=_,h[14]=D,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,o,l=Oi,u=!1){let h=this.elements,d=2/(e-t),x=2/(n-s),p=-(e+t)/(e-t),g=-(n+s)/(n-s),_,D;if(u)_=1/(o-r),D=o/(o-r);else if(l===Oi)_=-2/(o-r),D=-(o+r)/(o-r);else if(l===ka)_=-1/(o-r),D=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=d,h[4]=0,h[8]=0,h[12]=p,h[1]=0,h[5]=x,h[9]=0,h[13]=g,h[2]=0,h[6]=0,h[10]=_,h[14]=D,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Sa=new q,ts=new tn,Ux=new q(0,0,0),Ox=new q(1,1,1),pr=new q,Zl=new q,Ti=new q,Qp=new tn,tm=new Pi,Vs=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],l=s[8],u=s[1],h=s[5],d=s[9],x=s[2],p=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,g),this._z=Math.atan2(u,h)):(this._y=Math.atan2(-x,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-x,g),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(u,r));break;case"ZYX":this._y=Math.asin(-Xe(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(p,g),this._z=Math.atan2(u,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-x,r)):(this._x=0,this._y=Math.atan2(l,g));break;case"XZY":this._z=Math.asin(-Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-d,g),this._y=0);break;default:Pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Qp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tm.setFromEuler(this),this.setFromQuaternion(tm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vs.DEFAULT_ORDER="XYZ";var Va=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Bx=0,em=new q,wa=new Pi,Us=new tn,Kl=new q,No=new q,kx=new q,Hx=new Pi,nm=new q(1,0,0),im=new q(0,1,0),sm=new q(0,0,1),rm={type:"added"},zx={type:"removed"},Ea={type:"childadded",child:null},td={type:"childremoved",child:null},Hn=class i extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bx++}),this.uuid=io(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new q,e=new Vs,n=new Pi,s=new q(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tn},normalMatrix:{value:new Be}}),this.matrix=new tn,this.matrixWorld=new tn,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Va,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return wa.setFromAxisAngle(t,e),this.quaternion.multiply(wa),this}rotateOnWorldAxis(t,e){return wa.setFromAxisAngle(t,e),this.quaternion.premultiply(wa),this}rotateX(t){return this.rotateOnAxis(nm,t)}rotateY(t){return this.rotateOnAxis(im,t)}rotateZ(t){return this.rotateOnAxis(sm,t)}translateOnAxis(t,e){return em.copy(t).applyQuaternion(this.quaternion),this.position.add(em.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nm,t)}translateY(t){return this.translateOnAxis(im,t)}translateZ(t){return this.translateOnAxis(sm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Us.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Kl.copy(t):Kl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),No.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Us.lookAt(No,Kl,this.up):Us.lookAt(Kl,No,this.up),this.quaternion.setFromRotationMatrix(Us),s&&(Us.extractRotation(s.matrixWorld),wa.setFromRotationMatrix(Us),this.quaternion.premultiply(wa.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(rm),Ea.child=t,this.dispatchEvent(Ea),Ea.child=null):Ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zx),td.child=t,this.dispatchEvent(td),td.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Us.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Us.multiply(t.parent.matrixWorld)),t.applyMatrix4(Us),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(rm),Ea.child=t,this.dispatchEvent(Ea),Ea.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,t,kx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,Hx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,u){return l[u.uuid]===void 0&&(l[u.uuid]=u.toJSON(t)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let u=l.shapes;if(Array.isArray(u))for(let h=0,d=u.length;h<d;h++){let x=u[h];r(t.shapes,x)}else r(t.shapes,u)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let u=0,h=this.material.length;u<h;u++)l.push(r(t.materials,this.material[u]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let u=this.animations[l];s.animations.push(r(t.animations,u))}}if(e){let l=o(t.geometries),u=o(t.materials),h=o(t.textures),d=o(t.images),x=o(t.shapes),p=o(t.skeletons),g=o(t.animations),_=o(t.nodes);l.length>0&&(n.geometries=l),u.length>0&&(n.materials=u),h.length>0&&(n.textures=h),d.length>0&&(n.images=d),x.length>0&&(n.shapes=x),p.length>0&&(n.skeletons=p),g.length>0&&(n.animations=g),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(l){let u=[];for(let h in l){let d=l[h];delete d.metadata,u.push(d)}return u}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Hn.DEFAULT_UP=new q(0,1,0);Hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ci=class extends Hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gx={type:"move"},Wa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,l=this._targetRay,u=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let D of t.hand.values()){let m=e.getJointPose(D,n),y=this._getHandJoint(h,D);m!==null&&(y.matrix.fromArray(m.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=m.radius),y.visible=m!==null}let d=h.joints["index-finger-tip"],x=h.joints["thumb-tip"],p=d.position.distanceTo(x.position),g=.02,_=.005;h.inputState.pinching&&p>g+_?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&p<=g-_&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else u!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(u.matrix.fromArray(r.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,r.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(r.linearVelocity)):u.hasLinearVelocity=!1,r.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(r.angularVelocity)):u.hasAngularVelocity=!1,u.eventsEnabled&&u.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Gx)))}return l!==null&&(l.visible=s!==null),u!==null&&(u.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ci;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},c0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mr={h:0,s:0,l:0},Jl={h:0,s:0,l:0};function ed(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Le=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$e.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=$e.workingColorSpace){return this.r=t,this.g=e,this.b=n,$e.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=$e.workingColorSpace){if(t=Jd(t,1),e=Xe(e,0,1),n=Xe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ed(o,r,t+1/3),this.g=ed(o,r,t),this.b=ed(o,r,t-1/3)}return $e.colorSpaceToWorking(this,s),this}setStyle(t,e=Qe){function n(r){r!==void 0&&parseFloat(r)<1&&Pe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Pe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Pe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){let n=c0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Pe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zs(t.r),this.g=zs(t.g),this.b=zs(t.b),this}copyLinearToSRGB(t){return this.r=Ua(t.r),this.g=Ua(t.g),this.b=Ua(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return $e.workingToColorSpace(ai.copy(this),t),Math.round(Xe(ai.r*255,0,255))*65536+Math.round(Xe(ai.g*255,0,255))*256+Math.round(Xe(ai.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$e.workingColorSpace){$e.workingToColorSpace(ai.copy(this),e);let n=ai.r,s=ai.g,r=ai.b,o=Math.max(n,s,r),l=Math.min(n,s,r),u,h,d=(l+o)/2;if(l===o)u=0,h=0;else{let x=o-l;switch(h=d<=.5?x/(o+l):x/(2-o-l),o){case n:u=(s-r)/x+(s<r?6:0);break;case s:u=(r-n)/x+2;break;case r:u=(n-s)/x+4;break}u/=6}return t.h=u,t.s=h,t.l=d,t}getRGB(t,e=$e.workingColorSpace){return $e.workingToColorSpace(ai.copy(this),e),t.r=ai.r,t.g=ai.g,t.b=ai.b,t}getStyle(t=Qe){$e.workingToColorSpace(ai.copy(this),t);let e=ai.r,n=ai.g,s=ai.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(mr),this.setHSL(mr.h+t,mr.s+e,mr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(mr),t.getHSL(Jl);let n=Go(mr.h,Jl.h,e),s=Go(mr.s,Jl.s,e),r=Go(mr.l,Jl.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ai=new Le;Le.NAMES=c0;var Xa=class extends Hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vs,this.environmentIntensity=1,this.environmentRotation=new Vs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},es=new q,Os=new q,nd=new q,Bs=new q,Ta=new q,Aa=new q,am=new q,id=new q,sd=new q,rd=new q,ad=new En,od=new En,ld=new En,yr=class i{constructor(t=new q,e=new q,n=new q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),es.subVectors(t,e),s.cross(es);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){es.subVectors(s,e),Os.subVectors(n,e),nd.subVectors(t,e);let o=es.dot(es),l=es.dot(Os),u=es.dot(nd),h=Os.dot(Os),d=Os.dot(nd),x=o*h-l*l;if(x===0)return r.set(0,0,0),null;let p=1/x,g=(h*u-l*d)*p,_=(o*d-l*u)*p;return r.set(1-g-_,_,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Bs)===null?!1:Bs.x>=0&&Bs.y>=0&&Bs.x+Bs.y<=1}static getInterpolation(t,e,n,s,r,o,l,u){return this.getBarycoord(t,e,n,s,Bs)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(r,Bs.x),u.addScaledVector(o,Bs.y),u.addScaledVector(l,Bs.z),u)}static getInterpolatedAttribute(t,e,n,s,r,o){return ad.setScalar(0),od.setScalar(0),ld.setScalar(0),ad.fromBufferAttribute(t,e),od.fromBufferAttribute(t,n),ld.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ad,r.x),o.addScaledVector(od,r.y),o.addScaledVector(ld,r.z),o}static isFrontFacing(t,e,n,s){return es.subVectors(n,e),Os.subVectors(t,e),es.cross(Os).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return es.subVectors(this.c,this.b),Os.subVectors(this.a,this.b),es.cross(Os).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,l;Ta.subVectors(s,n),Aa.subVectors(r,n),id.subVectors(t,n);let u=Ta.dot(id),h=Aa.dot(id);if(u<=0&&h<=0)return e.copy(n);sd.subVectors(t,s);let d=Ta.dot(sd),x=Aa.dot(sd);if(d>=0&&x<=d)return e.copy(s);let p=u*x-d*h;if(p<=0&&u>=0&&d<=0&&u-d>0)return o=u/(u-d),e.copy(n).addScaledVector(Ta,o);rd.subVectors(t,r);let g=Ta.dot(rd),_=Aa.dot(rd);if(_>=0&&g<=_)return e.copy(r);let D=g*h-u*_;if(D<=0&&h>=0&&_<=0)return l=h/(h-_),e.copy(n).addScaledVector(Aa,l);let m=d*_-g*x;if(m<=0&&x-d>=0&&g-_>=0)return am.subVectors(r,s),l=(x-d)/(x-d+(g-_)),e.copy(s).addScaledVector(am,l);let y=1/(m+D+p);return o=D*y,l=p*y,e.copy(n).addScaledVector(Ta,o).addScaledVector(Aa,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bi=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ns.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ns.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ns.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,ns):ns.fromBufferAttribute(r,o),ns.applyMatrix4(t.matrixWorld),this.expandByPoint(ns);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$l.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$l.copy(n.boundingBox)),$l.applyMatrix4(t.matrixWorld),this.union($l)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ns),ns.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Do),jl.subVectors(this.max,Do),Ra.subVectors(t.a,Do),Ca.subVectors(t.b,Do),Pa.subVectors(t.c,Do),gr.subVectors(Ca,Ra),xr.subVectors(Pa,Ca),Yr.subVectors(Ra,Pa);let e=[0,-gr.z,gr.y,0,-xr.z,xr.y,0,-Yr.z,Yr.y,gr.z,0,-gr.x,xr.z,0,-xr.x,Yr.z,0,-Yr.x,-gr.y,gr.x,0,-xr.y,xr.x,0,-Yr.y,Yr.x,0];return!cd(e,Ra,Ca,Pa,jl)||(e=[1,0,0,0,1,0,0,0,1],!cd(e,Ra,Ca,Pa,jl))?!1:(Ql.crossVectors(gr,xr),e=[Ql.x,Ql.y,Ql.z],cd(e,Ra,Ca,Pa,jl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ns).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ns).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ks[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ks[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ks[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ks[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ks[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ks[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ks[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ks[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ks),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ks=[new q,new q,new q,new q,new q,new q,new q,new q],ns=new q,$l=new Bi,Ra=new q,Ca=new q,Pa=new q,gr=new q,xr=new q,Yr=new q,Do=new q,jl=new q,Ql=new q,Zr=new q;function cd(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Zr.fromArray(i,r);let l=s.x*Math.abs(Zr.x)+s.y*Math.abs(Zr.y)+s.z*Math.abs(Zr.z),u=t.dot(Zr),h=e.dot(Zr),d=n.dot(Zr);if(Math.max(-Math.max(u,h,d),Math.min(u,h,d))>l)return!1}return!0}var On=new q,tc=new ue,Vx=0,mi=class extends is{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=n0,this.updateRanges=[],this.gpuType=gi,this.version=0,this._normalizationScale=t!==void 0?jd(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)tc.fromBufferAttribute(this,e),tc.applyMatrix3(t),this.setXY(e,tc.x,tc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)On.fromBufferAttribute(this,e),On.applyMatrix3(t),this.setXYZ(e,On.x,On.y,On.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)On.fromBufferAttribute(this,e),On.applyMatrix4(t),this.setXYZ(e,On.x,On.y,On.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)On.fromBufferAttribute(this,e),On.applyNormalMatrix(t),this.setXYZ(e,On.x,On.y,On.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)On.fromBufferAttribute(this,e),On.transformDirection(t),this.setXYZ(e,On.x,On.y,On.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):o0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):l0(t,this.array)}};var Jo=class extends mi{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var $o=class extends mi{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Oe=class extends mi{constructor(t,e,n){super(new Float32Array(t),e,n)}},Wx=new Bi,Fo=new q,hd=new q,Ws=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Wx.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fo.subVectors(t,this.center);let e=Fo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Fo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fo.copy(t.center).add(hd)),this.expandByPoint(Fo.copy(t.center).sub(hd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Xx=0,Ui=new tn,ud=new Hn,Ia=new q,Ai=new Bi,Uo=new Bi,Xn=new q,bn=class i extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xx++}),this.uuid=io(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gx(t)?$o:Jo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Be().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ui.makeRotationFromQuaternion(t),this.applyMatrix4(Ui),this}rotateX(t){return Ui.makeRotationX(t),this.applyMatrix4(Ui),this}rotateY(t){return Ui.makeRotationY(t),this.applyMatrix4(Ui),this}rotateZ(t){return Ui.makeRotationZ(t),this.applyMatrix4(Ui),this}translate(t,e,n){return Ui.makeTranslation(t,e,n),this.applyMatrix4(Ui),this}scale(t,e,n){return Ui.makeScale(t,e,n),this.applyMatrix4(Ui),this}lookAt(t){return ud.lookAt(t),ud.updateMatrix(),this.applyMatrix4(ud.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ia).negate(),this.translate(Ia.x,Ia.y,Ia.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Oe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ai.setFromBufferAttribute(r),this.morphTargetsRelative?(Xn.addVectors(this.boundingBox.min,Ai.min),this.boundingBox.expandByPoint(Xn),Xn.addVectors(this.boundingBox.max,Ai.max),this.boundingBox.expandByPoint(Xn)):(this.boundingBox.expandByPoint(Ai.min),this.boundingBox.expandByPoint(Ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ws);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let n=this.boundingSphere.center;if(Ai.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let l=e[r];Uo.setFromBufferAttribute(l),this.morphTargetsRelative?(Xn.addVectors(Ai.min,Uo.min),Ai.expandByPoint(Xn),Xn.addVectors(Ai.max,Uo.max),Ai.expandByPoint(Xn)):(Ai.expandByPoint(Uo.min),Ai.expandByPoint(Uo.max))}Ai.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Xn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Xn));if(e)for(let r=0,o=e.length;r<o;r++){let l=e[r],u=this.morphTargetsRelative;for(let h=0,d=l.count;h<d;h++)Xn.fromBufferAttribute(l,h),u&&(Ia.fromBufferAttribute(t,h),Xn.add(Ia)),s=Math.max(s,n.distanceToSquared(Xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new mi(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],u=[],h=new Uint8Array(n.count);for(let Z=0;Z<n.count;Z++)l[Z]=new q,u[Z]=new q;let d=new q,x=new q,p=new q,g=new ue,_=new ue,D=new ue,m=new q,y=new q;function T(Z,X,et){h[Z]=h[X]=h[et]=1,d.fromBufferAttribute(n,Z),x.fromBufferAttribute(n,X),p.fromBufferAttribute(n,et),g.fromBufferAttribute(r,Z),_.fromBufferAttribute(r,X),D.fromBufferAttribute(r,et),x.sub(d),p.sub(d),_.sub(g),D.sub(g);let $=1/(_.x*D.y-D.x*_.y);isFinite($)&&(m.copy(x).multiplyScalar(D.y).addScaledVector(p,-_.y).multiplyScalar($),y.copy(p).multiplyScalar(_.x).addScaledVector(x,-D.x).multiplyScalar($),l[Z].add(m),l[X].add(m),l[et].add(m),u[Z].add(y),u[X].add(y),u[et].add(y))}let F=this.groups;F.length===0&&(F=[{start:0,count:t.count}]);for(let Z=0,X=F.length;Z<X;++Z){let et=F[Z],$=et.start,st=et.count;for(let Y=$,ht=$+st;Y<ht;Y+=3)T(t.getX(Y+0),t.getX(Y+1),t.getX(Y+2))}let R=new q,G=new q,H=new q,b=new q;function P(Z){H.fromBufferAttribute(s,Z),b.copy(H);let X=l[Z];R.copy(X),R.sub(H.multiplyScalar(H.dot(X))).normalize(),G.crossVectors(b,X);let $=G.dot(u[Z])<0?-1:1;o.setXYZW(Z,R.x,R.y,R.z,$)}for(let Z=0,X=n.count;Z<X;++Z)h[Z]&&P(Z);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new mi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,g=n.count;p<g;p++)n.setXYZ(p,0,0,0);let s=new q,r=new q,o=new q,l=new q,u=new q,h=new q,d=new q,x=new q;if(t)for(let p=0,g=t.count;p<g;p+=3){let _=t.getX(p+0),D=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,D),o.fromBufferAttribute(e,m),d.subVectors(o,r),x.subVectors(s,r),d.cross(x),l.fromBufferAttribute(n,_),u.fromBufferAttribute(n,D),h.fromBufferAttribute(n,m),l.add(d),u.add(d),h.add(d),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(D,u.x,u.y,u.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let p=0,g=e.count;p<g;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),d.subVectors(o,r),x.subVectors(s,r),d.cross(x),n.setXYZ(p+0,d.x,d.y,d.z),n.setXYZ(p+1,d.x,d.y,d.z),n.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xn.fromBufferAttribute(t,e),Xn.normalize(),t.setXYZ(e,Xn.x,Xn.y,Xn.z)}toNonIndexed(){function t(l,u){let h=l.array,d=l.itemSize,x=l.normalized,p=new h.constructor(u.length*d),g=0,_=0;for(let D=0,m=u.length;D<m;D++){l.isInterleavedBufferAttribute?g=u[D]*l.data.stride+l.offset:g=u[D]*d;for(let y=0;y<d;y++)p[_++]=h[g++]}return new mi(p,d,x)}if(this.index===null)return Pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let u=s[l],h=t(u,n);e.setAttribute(l,h)}let r=this.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,x=h.length;d<x;d++){let p=h[d],g=t(p,n);u.push(g)}e.morphAttributes[l]=u}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let u=this.parameters;for(let h in u)u[h]!==void 0&&(t[h]=u[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let u in n){let h=n[u];t.data.attributes[u]=h.toJSON(t.data)}let s={},r=!1;for(let u in this.morphAttributes){let h=this.morphAttributes[u],d=[];for(let x=0,p=h.length;x<p;x++){let g=h[x];d.push(g.toJSON(t.data))}d.length>0&&(s[u]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let d=s[h];this.setAttribute(h,d.clone(e))}let r=t.morphAttributes;for(let h in r){let d=[],x=r[h];for(let p=0,g=x.length;p<g;p++)d.push(x[p].clone(e));this.morphAttributes[h]=d}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,d=o.length;h<d;h++){let x=o[h];this.addGroup(x.start,x.count,x.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let u=t.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var dd=new q,qx=new q,Yx=new Be,Ri=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=dd.subVectors(n,e).cross(qx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(dd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Yx.getNormalMatrix(t),s=this.coplanarPoint(dd).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Zx=0,Xs=class extends is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zx++}),this.uuid=io(),this.name="",this.type="Material",this.blending=Qa,this.side=gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ul,this.blendDst=to,this.blendEquation=ea,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=Oa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_c,this.stencilZFail=_c,this.stencilZPass=_c,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Pe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Pe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let u=r[l];delete u.metadata,o.push(u)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Le().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ri().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ue().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Hs=new q,fd=new q,ec=new q,nc=new q,vr=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hs.copy(this.origin).addScaledVector(this.direction,e),Hs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){fd.copy(t).add(e).multiplyScalar(.5),ec.copy(e).sub(t).normalize(),nc.copy(this.origin).sub(fd);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ec),l=nc.dot(this.direction),u=-nc.dot(ec),h=nc.lengthSq(),d=Math.abs(1-o*o),x,p,g,_;if(d>0)if(x=o*u-l,p=o*l-u,_=r*d,x>=0)if(p>=-_)if(p<=_){let D=1/d;x*=D,p*=D,g=x*(x+o*p+2*l)+p*(o*x+p+2*u)+h}else p=r,x=Math.max(0,-(o*p+l)),g=-x*x+p*(p+2*u)+h;else p=-r,x=Math.max(0,-(o*p+l)),g=-x*x+p*(p+2*u)+h;else p<=-_?(x=Math.max(0,-(-o*r+l)),p=x>0?-r:Math.min(Math.max(-r,-u),r),g=-x*x+p*(p+2*u)+h):p<=_?(x=0,p=Math.min(Math.max(-r,-u),r),g=p*(p+2*u)+h):(x=Math.max(0,-(o*r+l)),p=x>0?r:Math.min(Math.max(-r,-u),r),g=-x*x+p*(p+2*u)+h);else p=o>0?-r:r,x=Math.max(0,-(o*p+l)),g=-x*x+p*(p+2*u)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,x),s&&s.copy(fd).addScaledVector(ec,p),g}intersectSphere(t,e){if(t.radius<0)return null;Hs.subVectors(t.center,this.origin);let n=Hs.dot(this.direction),s=Hs.dot(Hs)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,u=n+o;return u<0?null:l<0?this.at(u,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,l,u,h=1/this.direction.x,d=1/this.direction.y,x=1/this.direction.z,p=this.origin;return h>=0?(n=(t.min.x-p.x)*h,s=(t.max.x-p.x)*h):(n=(t.max.x-p.x)*h,s=(t.min.x-p.x)*h),d>=0?(r=(t.min.y-p.y)*d,o=(t.max.y-p.y)*d):(r=(t.max.y-p.y)*d,o=(t.min.y-p.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),x>=0?(l=(t.min.z-p.z)*x,u=(t.max.z-p.z)*x):(l=(t.max.z-p.z)*x,u=(t.min.z-p.z)*x),n>u||l>s)||((l>n||n!==n)&&(n=l),(u<s||s!==s)&&(s=u),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Hs)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,l=this.direction,u=l.x,h=l.y,d=l.z,x=t.x-o.x,p=t.y-o.y,g=t.z-o.z,_=e.x-o.x,D=e.y-o.y,m=e.z-o.z,y=n.x-o.x,T=n.y-o.y,F=n.z-o.z,R=Math.abs(u),G=Math.abs(h),H=Math.abs(d),b,P,Z,X,et,$,st,Y,ht,mt,lt,Pt;if(R>=G&&R>=H?(Z=u,$=x,ht=_,Pt=y,u>=0?(b=h,P=d,X=p,et=g,st=D,Y=m,mt=T,lt=F):(b=d,P=h,X=g,et=p,st=m,Y=D,mt=F,lt=T)):G>=H?(Z=h,$=p,ht=D,Pt=T,h>=0?(b=d,P=u,X=g,et=x,st=m,Y=_,mt=F,lt=y):(b=u,P=d,X=x,et=g,st=_,Y=m,mt=y,lt=F)):(Z=d,$=g,ht=m,Pt=F,d>=0?(b=u,P=h,X=x,et=p,st=_,Y=D,mt=y,lt=T):(b=h,P=u,X=p,et=x,st=D,Y=_,mt=T,lt=y)),Z===0)return null;let xt=b/Z,bt=P/Z,St=1/Z,re=X-xt*$,Ee=et-bt*$,yt=st-xt*ht,Kt=Y-bt*ht,ee=mt-xt*Pt,he=lt-bt*Pt,$t=ee*Kt-he*yt,Ft=re*he-Ee*ee,Qt=yt*Ee-Kt*re;if(s){if($t<0||Ft<0||Qt<0)return null}else if(($t<0||Ft<0||Qt<0)&&($t>0||Ft>0||Qt>0))return null;let Ct=$t+Ft+Qt;if(Ct===0)return null;let me=St*($t*$+Ft*ht+Qt*Pt);return(Ct>0?me<0:me>0)?null:this.at(me/Ct,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oi=class extends Xs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vs,this.combine=Ld,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},om=new tn,Kr=new vr,ic=new Ws,lm=new q,sc=new q,rc=new q,ac=new q,pd=new q,oc=new q,cm=new q,lc=new q,Se=class extends Hn{constructor(t=new bn,e=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(r&&l){oc.set(0,0,0);for(let u=0,h=r.length;u<h;u++){let d=l[u],x=r[u];d!==0&&(pd.fromBufferAttribute(x,t),o?oc.addScaledVector(pd,d):oc.addScaledVector(pd.sub(e),d))}e.add(oc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ic.copy(n.boundingSphere),ic.applyMatrix4(r),Kr.copy(t.ray).recast(t.near),!(ic.containsPoint(Kr.origin)===!1&&(Kr.intersectSphere(ic,lm)===null||Kr.origin.distanceToSquared(lm)>(t.far-t.near)**2))&&(om.copy(r).invert(),Kr.copy(t.ray).applyMatrix4(om),!(n.boundingBox!==null&&Kr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Kr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,l=r.index,u=r.attributes.position,h=r.attributes.uv,d=r.attributes.uv1,x=r.attributes.normal,p=r.groups,g=r.drawRange;if(l!==null)if(Array.isArray(o))for(let _=0,D=p.length;_<D;_++){let m=p[_],y=o[m.materialIndex],T=Math.max(m.start,g.start),F=Math.min(l.count,Math.min(m.start+m.count,g.start+g.count));for(let R=T,G=F;R<G;R+=3){let H=l.getX(R),b=l.getX(R+1),P=l.getX(R+2);s=cc(this,y,t,n,h,d,x,H,b,P),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,g.start),D=Math.min(l.count,g.start+g.count);for(let m=_,y=D;m<y;m+=3){let T=l.getX(m),F=l.getX(m+1),R=l.getX(m+2);s=cc(this,o,t,n,h,d,x,T,F,R),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(u!==void 0)if(Array.isArray(o))for(let _=0,D=p.length;_<D;_++){let m=p[_],y=o[m.materialIndex],T=Math.max(m.start,g.start),F=Math.min(u.count,Math.min(m.start+m.count,g.start+g.count));for(let R=T,G=F;R<G;R+=3){let H=R,b=R+1,P=R+2;s=cc(this,y,t,n,h,d,x,H,b,P),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,g.start),D=Math.min(u.count,g.start+g.count);for(let m=_,y=D;m<y;m+=3){let T=m,F=m+1,R=m+2;s=cc(this,o,t,n,h,d,x,T,F,R),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Kx(i,t,e,n,s,r,o,l){let u;if(t.side===ti?u=n.intersectTriangle(o,r,s,!0,l):u=n.intersectTriangle(s,r,o,t.side===gs,l),u===null)return null;lc.copy(l),lc.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(lc);return h<e.near||h>e.far?null:{distance:h,point:lc.clone(),object:i}}function cc(i,t,e,n,s,r,o,l,u,h){i.getVertexPosition(l,sc),i.getVertexPosition(u,rc),i.getVertexPosition(h,ac);let d=Kx(i,t,e,n,sc,rc,ac,cm);if(d){let x=new q;yr.getBarycoord(cm,sc,rc,ac,x),s&&(d.uv=yr.getInterpolatedAttribute(s,l,u,h,x,new ue)),r&&(d.uv1=yr.getInterpolatedAttribute(r,l,u,h,x,new ue)),o&&(d.normal=yr.getInterpolatedAttribute(o,l,u,h,x,new q),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let p={a:l,b:u,c:h,normal:new q,materialIndex:0};yr.getNormal(sc,rc,ac,p.normal),d.face=p,d.barycoord=x}return d}var $r=class extends jn{constructor(t=null,e=1,n=1,s,r,o,l,u,h=In,d=In,x,p){super(null,o,l,u,h,d,s,r,x,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jo=class extends mi{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},La=new tn,hm=new tn,hc=[],um=new Bi,Jx=new tn,Oo=new Se,Bo=new Ws,qs=class extends Se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new jo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Jx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,La),um.copy(t.boundingBox).applyMatrix4(La),this.boundingBox.union(um)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ws),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,La),Bo.copy(t.boundingSphere).applyMatrix4(La),this.boundingSphere.union(Bo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Oo.geometry=this.geometry,Oo.material=this.material,Oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bo.copy(this.boundingSphere),Bo.applyMatrix4(n),t.ray.intersectsSphere(Bo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,La),hm.multiplyMatrices(n,La),Oo.matrixWorld=hm,Oo.raycast(t,hc);for(let o=0,l=hc.length;o<l;o++){let u=hc[o];u.instanceId=r,u.object=this,e.push(u)}hc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new jo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new $r(new Float32Array(s*this.count),s,this.count,uh,gi));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let l=this.geometry.morphTargetsRelative?1:1-o,u=s*t;return r[u]=l,r.set(n,u+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Jr=new Ws,$x=new ue(.5,.5),uc=new q,Mr=class{constructor(t=new Ri,e=new Ri,n=new Ri,s=new Ri,r=new Ri,o=new Ri){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Oi,n=!1){let s=this.planes,r=t.elements,o=r[0],l=r[1],u=r[2],h=r[3],d=r[4],x=r[5],p=r[6],g=r[7],_=r[8],D=r[9],m=r[10],y=r[11],T=r[12],F=r[13],R=r[14],G=r[15];if(s[0].setComponents(h-o,g-d,y-_,G-T).normalize(),s[1].setComponents(h+o,g+d,y+_,G+T).normalize(),s[2].setComponents(h+l,g+x,y+D,G+F).normalize(),s[3].setComponents(h-l,g-x,y-D,G-F).normalize(),n)s[4].setComponents(u,p,m,R).normalize(),s[5].setComponents(h-u,g-p,y-m,G-R).normalize();else if(s[4].setComponents(h-u,g-p,y-m,G-R).normalize(),e===Oi)s[5].setComponents(h+u,g+p,y+m,G+R).normalize();else if(e===ka)s[5].setComponents(u,p,m,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Jr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Jr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Jr)}intersectsSprite(t){Jr.center.set(0,0,0);let e=$x.distanceTo(t.center);return Jr.radius=.7071067811865476+e,Jr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Jr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(uc.x=s.normal.x>0?t.max.x:t.min.x,uc.y=s.normal.y>0?t.max.y:t.min.y,uc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(uc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},dm=new tn,Ic=class i{constructor(){this.coordinateSystem=Oi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];dm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Mr),n[s].setFromProjectionMatrix(dm,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Mr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var qa=class extends Xs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Lc=new q,Nc=new q,fm=new tn,ko=new vr,dc=new Ws,md=new q,pm=new q,Qo=class extends Hn{constructor(t=new bn,e=new qa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Lc.fromBufferAttribute(e,s-1),Nc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Lc.distanceTo(Nc);t.setAttribute("lineDistance",new Oe(n,1))}else Pe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dc.copy(n.boundingSphere),dc.applyMatrix4(s),dc.radius+=r,t.ray.intersectsSphere(dc)===!1)return;fm.copy(s).invert(),ko.copy(t.ray).applyMatrix4(fm);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),u=l*l,h=this.isLineSegments?2:1,d=n.index,p=n.attributes.position;if(d!==null){let g=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let D=g,m=_-1;D<m;D+=h){let y=d.getX(D),T=d.getX(D+1),F=fc(this,t,ko,u,y,T,D);F&&e.push(F)}if(this.isLineLoop){let D=d.getX(_-1),m=d.getX(g),y=fc(this,t,ko,u,D,m,_-1);y&&e.push(y)}}else{let g=Math.max(0,o.start),_=Math.min(p.count,o.start+o.count);for(let D=g,m=_-1;D<m;D+=h){let y=fc(this,t,ko,u,D,D+1,D);y&&e.push(y)}if(this.isLineLoop){let D=fc(this,t,ko,u,_-1,g,_-1);D&&e.push(D)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function fc(i,t,e,n,s,r,o){let l=i.geometry.attributes.position;if(Lc.fromBufferAttribute(l,s),Nc.fromBufferAttribute(l,r),e.distanceSqToSegment(Lc,Nc,md,pm)>n)return;md.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(md);if(!(h<t.near||h>t.far))return{distance:h,point:pm.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var tl=class extends jn{constructor(t=[],e=na,n,s,r,o,l,u,h,d){super(t,e,n,s,r,o,l,u,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ii=class extends jn{constructor(t,e,n,s,r,o,l,u,h){super(t,e,n,s,r,o,l,u,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ys=class extends jn{constructor(t,e,n=as,s,r,o,l=In,u=In,h,d=Gs,x=1){if(d!==Gs&&d!==$s)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:x};super(p,s,r,o,l,u,d,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ga(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},el=class extends Ys{constructor(t,e=as,n=na,s,r,o=In,l=In,u,h=Gs){let d={width:t,height:t,depth:1},x=[d,d,d,d,d,d];super(t,t,e,n,s,r,o,l,u,h),this.image=x,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},nl=class extends jn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ss=class i extends bn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let u=[],h=[],d=[],x=[],p=0,g=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(u),this.setAttribute("position",new Oe(h,3)),this.setAttribute("normal",new Oe(d,3)),this.setAttribute("uv",new Oe(x,2));function _(D,m,y,T,F,R,G,H,b,P,Z){let X=R/b,et=G/P,$=R/2,st=G/2,Y=H/2,ht=b+1,mt=P+1,lt=0,Pt=0,xt=new q;for(let bt=0;bt<mt;bt++){let St=bt*et-st;for(let re=0;re<ht;re++){let Ee=re*X-$;xt[D]=Ee*T,xt[m]=St*F,xt[y]=Y,h.push(xt.x,xt.y,xt.z),xt[D]=0,xt[m]=0,xt[y]=H>0?1:-1,d.push(xt.x,xt.y,xt.z),x.push(re/b),x.push(1-bt/P),lt+=1}}for(let bt=0;bt<P;bt++)for(let St=0;St<b;St++){let re=p+St+ht*bt,Ee=p+St+ht*(bt+1),yt=p+(St+1)+ht*(bt+1),Kt=p+(St+1)+ht*bt;u.push(re,Ee,Kt),u.push(Ee,yt,Kt),Pt+=6}l.addGroup(g,Pt,Z),g+=Pt,p+=lt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var rs=class i extends bn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,l=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:u};let h=this;s=Math.floor(s),r=Math.floor(r);let d=[],x=[],p=[],g=[],_=0,D=[],m=n/2,y=0;T(),o===!1&&(t>0&&F(!0),e>0&&F(!1)),this.setIndex(d),this.setAttribute("position",new Oe(x,3)),this.setAttribute("normal",new Oe(p,3)),this.setAttribute("uv",new Oe(g,2));function T(){let R=new q,G=new q,H=0,b=(e-t)/n;for(let P=0;P<=r;P++){let Z=[],X=P/r,et=X*(e-t)+t;for(let $=0;$<=s;$++){let st=$/s,Y=st*u+l,ht=Math.sin(Y),mt=Math.cos(Y);G.x=et*ht,G.y=-X*n+m,G.z=et*mt,x.push(G.x,G.y,G.z),R.set(ht,b,mt).normalize(),p.push(R.x,R.y,R.z),g.push(st,1-X),Z.push(_++)}D.push(Z)}for(let P=0;P<s;P++)for(let Z=0;Z<r;Z++){let X=D[Z][P],et=D[Z+1][P],$=D[Z+1][P+1],st=D[Z][P+1];(t>0||Z!==0)&&(d.push(X,et,st),H+=3),(e>0||Z!==r-1)&&(d.push(et,$,st),H+=3)}h.addGroup(y,H,0),y+=H}function F(R){let G=_,H=new ue,b=new q,P=0,Z=R===!0?t:e,X=R===!0?1:-1;for(let $=1;$<=s;$++)x.push(0,m*X,0),p.push(0,X,0),g.push(.5,.5),_++;let et=_;for(let $=0;$<=s;$++){let Y=$/s*u+l,ht=Math.cos(Y),mt=Math.sin(Y);b.x=Z*mt,b.y=m*X,b.z=Z*ht,x.push(b.x,b.y,b.z),p.push(0,X,0),H.x=ht*.5+.5,H.y=mt*.5*X+.5,g.push(H.x,H.y),_++}for(let $=0;$<s;$++){let st=G+$,Y=et+$;R===!0?d.push(Y,Y+1,st):d.push(Y+1,Y,st),P+=3}h.addGroup(y,P,R===!0?1:2),y+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Dc=class i extends bn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];l(s),h(n),d(),this.setAttribute("position",new Oe(r,3)),this.setAttribute("normal",new Oe(r.slice(),3)),this.setAttribute("uv",new Oe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(T){let F=new q,R=new q,G=new q;for(let H=0;H<e.length;H+=3)g(e[H+0],F),g(e[H+1],R),g(e[H+2],G),u(F,R,G,T)}function u(T,F,R,G){let H=G+1,b=[];for(let P=0;P<=H;P++){b[P]=[];let Z=T.clone().lerp(R,P/H),X=F.clone().lerp(R,P/H),et=H-P;for(let $=0;$<=et;$++)$===0&&P===H?b[P][$]=Z:b[P][$]=Z.clone().lerp(X,$/et)}for(let P=0;P<H;P++)for(let Z=0;Z<2*(H-P)-1;Z++){let X=Math.floor(Z/2);Z%2===0?(p(b[P][X+1]),p(b[P+1][X]),p(b[P][X])):(p(b[P][X+1]),p(b[P+1][X+1]),p(b[P+1][X]))}}function h(T){let F=new q;for(let R=0;R<r.length;R+=3)F.x=r[R+0],F.y=r[R+1],F.z=r[R+2],F.normalize().multiplyScalar(T),r[R+0]=F.x,r[R+1]=F.y,r[R+2]=F.z}function d(){let T=new q;for(let F=0;F<r.length;F+=3){T.x=r[F+0],T.y=r[F+1],T.z=r[F+2];let R=m(T)/2/Math.PI+.5,G=y(T)/Math.PI+.5;o.push(R,1-G)}_(),x()}function x(){for(let T=0;T<o.length;T+=6){let F=o[T+0],R=o[T+2],G=o[T+4],H=Math.max(F,R,G),b=Math.min(F,R,G);H>.9&&b<.1&&(F<.2&&(o[T+0]+=1),R<.2&&(o[T+2]+=1),G<.2&&(o[T+4]+=1))}}function p(T){r.push(T.x,T.y,T.z)}function g(T,F){let R=T*3;F.x=t[R+0],F.y=t[R+1],F.z=t[R+2]}function _(){let T=new q,F=new q,R=new q,G=new q,H=new ue,b=new ue,P=new ue;for(let Z=0,X=0;Z<r.length;Z+=9,X+=6){T.set(r[Z+0],r[Z+1],r[Z+2]),F.set(r[Z+3],r[Z+4],r[Z+5]),R.set(r[Z+6],r[Z+7],r[Z+8]),H.set(o[X+0],o[X+1]),b.set(o[X+2],o[X+3]),P.set(o[X+4],o[X+5]),G.copy(T).add(F).add(R).divideScalar(3);let et=m(G);D(H,X+0,T,et),D(b,X+2,F,et),D(P,X+4,R,et)}}function D(T,F,R,G){G<0&&T.x===1&&(o[F]=T.x-1),R.x===0&&R.z===0&&(o[F]=G/2/Math.PI+.5)}function m(T){return Math.atan2(T.z,-T.x)}function y(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var ki=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Pe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let l=0,u=r-1,h;for(;l<=u;)if(s=Math.floor(l+(u-l)/2),h=n[s]-o,h<0)l=s+1;else if(h>0)u=s-1;else{u=s;break}if(s=u,n[s]===o)return s/(r-1);let d=n[s],p=n[s+1]-d,g=(o-d)/p;return(s+g)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),l=this.getPoint(r),u=e||(o.isVector2?new ue:new q);return u.copy(l).sub(o).normalize(),u}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new q,s=[],r=[],o=[],l=new q,u=new tn;for(let g=0;g<=t;g++){let _=g/t;s[g]=this.getTangentAt(_,new q)}r[0]=new q,o[0]=new q;let h=Number.MAX_VALUE,d=Math.abs(s[0].x),x=Math.abs(s[0].y),p=Math.abs(s[0].z);d<=h&&(h=d,n.set(1,0,0)),x<=h&&(h=x,n.set(0,1,0)),p<=h&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),o[0].crossVectors(s[0],r[0]);for(let g=1;g<=t;g++){if(r[g]=r[g-1].clone(),o[g]=o[g-1].clone(),l.crossVectors(s[g-1],s[g]),l.length()>Number.EPSILON){l.normalize();let _=Math.acos(Xe(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(u.makeRotationAxis(l,_))}o[g].crossVectors(s[g],r[g])}if(e===!0){let g=Math.acos(Xe(r[0].dot(r[t]),-1,1));g/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(g=-g);for(let _=1;_<=t;_++)r[_].applyMatrix4(u.makeRotationAxis(s[_],g*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},il=class extends ki{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,l=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=l,this.aRotation=u}getPoint(t,e=new ue){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,u=this.aX+this.xRadius*Math.cos(l),h=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let d=Math.cos(this.aRotation),x=Math.sin(this.aRotation),p=u-this.aX,g=h-this.aY;u=p*d-g*x+this.aX,h=p*x+g*d+this.aY}return n.set(u,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Fc=class extends il{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function tf(){let i=0,t=0,e=0,n=0;function s(r,o,l,u){i=r,t=l,e=-3*r+3*o-2*l-u,n=2*r-2*o+l+u}return{initCatmullRom:function(r,o,l,u,h){s(o,l,h*(l-r),h*(u-o))},initNonuniformCatmullRom:function(r,o,l,u,h,d,x){let p=(o-r)/h-(l-r)/(h+d)+(l-o)/d,g=(l-o)/d-(u-o)/(d+x)+(u-l)/x;p*=d,g*=d,s(o,l,p,g)},calc:function(r){let o=r*r,l=o*r;return i+t*r+e*o+n*l}}}var mm=new q,gm=new q,gd=new tf,xd=new tf,_d=new tf,Li=class extends ki{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new q){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,l=Math.floor(o),u=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:u===0&&l===r-1&&(l=r-2,u=1);let h,d;this.closed||l>0?h=s[(l-1)%r]:(gm.subVectors(s[0],s[1]).add(s[0]),h=gm);let x=s[l%r],p=s[(l+1)%r];if(this.closed||l+2<r?d=s[(l+2)%r]:(mm.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=mm),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,_=Math.pow(h.distanceToSquared(x),g),D=Math.pow(x.distanceToSquared(p),g),m=Math.pow(p.distanceToSquared(d),g);D<1e-4&&(D=1),_<1e-4&&(_=D),m<1e-4&&(m=D),gd.initNonuniformCatmullRom(h.x,x.x,p.x,d.x,_,D,m),xd.initNonuniformCatmullRom(h.y,x.y,p.y,d.y,_,D,m),_d.initNonuniformCatmullRom(h.z,x.z,p.z,d.z,_,D,m)}else this.curveType==="catmullrom"&&(gd.initCatmullRom(h.x,x.x,p.x,d.x,this.tension),xd.initCatmullRom(h.y,x.y,p.y,d.y,this.tension),_d.initCatmullRom(h.z,x.z,p.z,d.z,this.tension));return n.set(gd.calc(u),xd.calc(u),_d.calc(u)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function xm(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,l=i*i,u=i*l;return(2*e-2*n+r+o)*u+(-3*e+3*n-2*r-o)*l+r*i+e}function jx(i,t){let e=1-i;return e*e*t}function Qx(i,t){return 2*(1-i)*i*t}function t_(i,t){return i*i*t}function Vo(i,t,e,n){return jx(i,t)+Qx(i,e)+t_(i,n)}function e_(i,t){let e=1-i;return e*e*e*t}function n_(i,t){let e=1-i;return 3*e*e*i*t}function i_(i,t){return 3*(1-i)*i*i*t}function s_(i,t){return i*i*i*t}function Wo(i,t,e,n,s){return e_(i,t)+n_(i,e)+i_(i,n)+s_(i,s)}var Uc=class extends ki{constructor(t=new ue,e=new ue,n=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ue){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(Wo(t,s.x,r.x,o.x,l.x),Wo(t,s.y,r.y,o.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Oc=class extends ki{constructor(t=new q,e=new q,n=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new q){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(Wo(t,s.x,r.x,o.x,l.x),Wo(t,s.y,r.y,o.y,l.y),Wo(t,s.z,r.z,o.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Bc=class extends ki{constructor(t=new ue,e=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ue){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ue){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kc=class extends ki{constructor(t=new q,e=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new q){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hc=class extends ki{constructor(t=new ue,e=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ue){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Vo(t,s.x,r.x,o.x),Vo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sl=class extends ki{constructor(t=new q,e=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new q){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Vo(t,s.x,r.x,o.x),Vo(t,s.y,r.y,o.y),Vo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zc=class extends ki{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ue){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),l=r-o,u=s[o===0?o:o-1],h=s[o],d=s[o>s.length-2?s.length-1:o+1],x=s[o>s.length-3?s.length-1:o+2];return n.set(xm(l,u.x,h.x,d.x,x.x),xm(l,u.y,h.y,d.y,x.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ue().fromArray(s))}return this}},r_=Object.freeze({__proto__:null,ArcCurve:Fc,CatmullRomCurve3:Li,CubicBezierCurve:Uc,CubicBezierCurve3:Oc,EllipseCurve:il,LineCurve:Bc,LineCurve3:kc,QuadraticBezierCurve:Hc,QuadraticBezierCurve3:sl,SplineCurve:zc});var rl=class i extends Dc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Zs=class i extends bn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,l=Math.floor(n),u=Math.floor(s),h=l+1,d=u+1,x=t/l,p=e/u,g=[],_=[],D=[],m=[];for(let y=0;y<d;y++){let T=y*p-o;for(let F=0;F<h;F++){let R=F*x-r;_.push(R,-T,0),D.push(0,0,1),m.push(F/l),m.push(1-y/u)}}for(let y=0;y<u;y++)for(let T=0;T<l;T++){let F=T+h*y,R=T+h*(y+1),G=T+1+h*(y+1),H=T+1+h*y;g.push(F,R,H),g.push(R,G,H)}this.setIndex(g),this.setAttribute("position",new Oe(_,3)),this.setAttribute("normal",new Oe(D,3)),this.setAttribute("uv",new Oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var br=class i extends bn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let u=Math.min(o+l,Math.PI),h=0,d=[],x=new q,p=new q,g=[],_=[],D=[],m=[];for(let y=0;y<=n;y++){let T=[],F=y/n,R=o+F*l,G=t*Math.cos(R),H=Math.sqrt(t*t-G*G),b=0;y===0&&o===0?b=.5/e:y===n&&u===Math.PI&&(b=-.5/e);for(let P=0;P<=e;P++){let Z=P/e,X=s+Z*r;x.x=-H*Math.cos(X),x.y=G,x.z=H*Math.sin(X),_.push(x.x,x.y,x.z),p.copy(x).normalize(),D.push(p.x,p.y,p.z),m.push(Z+b,1-F),T.push(h++)}d.push(T)}for(let y=0;y<n;y++)for(let T=0;T<e;T++){let F=d[y][T+1],R=d[y][T],G=d[y+1][T],H=d[y+1][T+1];(y!==0||o>0)&&g.push(F,R,H),(y!==n-1||u<Math.PI)&&g.push(R,G,H)}this.setIndex(g),this.setAttribute("position",new Oe(_,3)),this.setAttribute("normal",new Oe(D,3)),this.setAttribute("uv",new Oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var jr=class i extends bn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let u=[],h=[],d=[],x=[],p=new q,g=new q,_=new q;for(let D=0;D<=n;D++){let m=o+D/n*l;for(let y=0;y<=s;y++){let T=y/s*r;g.x=(t+e*Math.cos(m))*Math.cos(T),g.y=(t+e*Math.cos(m))*Math.sin(T),g.z=e*Math.sin(m),h.push(g.x,g.y,g.z),p.x=t*Math.cos(T),p.y=t*Math.sin(T),_.subVectors(g,p).normalize(),d.push(_.x,_.y,_.z),x.push(y/s),x.push(D/n)}}for(let D=1;D<=n;D++)for(let m=1;m<=s;m++){let y=(s+1)*D+m-1,T=(s+1)*(D-1)+m-1,F=(s+1)*(D-1)+m,R=(s+1)*D+m;u.push(y,T,R),u.push(T,F,R)}this.setIndex(u),this.setAttribute("position",new Oe(h,3)),this.setAttribute("normal",new Oe(d,3)),this.setAttribute("uv",new Oe(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ms=class i extends bn{constructor(t=new sl(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let l=new q,u=new q,h=new ue,d=new q,x=[],p=[],g=[],_=[];D(),this.setIndex(_),this.setAttribute("position",new Oe(x,3)),this.setAttribute("normal",new Oe(p,3)),this.setAttribute("uv",new Oe(g,2));function D(){for(let F=0;F<e;F++)m(F);m(r===!1?e:0),T(),y()}function m(F){d=t.getPointAt(F/e,d);let R=o.normals[F],G=o.binormals[F];for(let H=0;H<=s;H++){let b=H/s*Math.PI*2,P=Math.sin(b),Z=-Math.cos(b);u.x=Z*R.x+P*G.x,u.y=Z*R.y+P*G.y,u.z=Z*R.z+P*G.z,u.normalize(),p.push(u.x,u.y,u.z),l.x=d.x+n*u.x,l.y=d.y+n*u.y,l.z=d.z+n*u.z,x.push(l.x,l.y,l.z)}}function y(){for(let F=1;F<=e;F++)for(let R=1;R<=s;R++){let G=(s+1)*(F-1)+(R-1),H=(s+1)*F+(R-1),b=(s+1)*F+R,P=(s+1)*(F-1)+R;_.push(G,H,P),_.push(H,b,P)}}function T(){for(let F=0;F<=e;F++)for(let R=0;R<=s;R++)h.x=F/e,h.y=R/s,g.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new r_[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function sa(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(_m(s))s.isRenderTargetTexture?(Pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(_m(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function li(i){let t={};for(let e=0;e<i.length;e++){let n=sa(i[e]);for(let s in n)t[s]=n[s]}return t}function _m(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function a_(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ef(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$e.workingColorSpace}var h0={clone:sa,merge:li},o_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,l_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Hi=class extends Xs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=o_,this.fragmentShader=l_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=sa(t.uniforms),this.uniformsGroups=a_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Le().setHex(s.value);break;case"v2":this.uniforms[n].value=new ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new q().fromArray(s.value);break;case"v4":this.uniforms[n].value=new En().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Be().fromArray(s.value);break;case"m4":this.uniforms[n].value=new tn().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Gc=class extends Hi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},en=class extends Xs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xh,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ya=class extends Xs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vc=class extends Xs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Na(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function pc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Sr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let u=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wc=class extends Sr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Md,endingEnd:Md}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,l=s[r],u=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case bd:r=t,l=2*e-n;break;case Sd:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(u===void 0)switch(this.getSettings_().endingEnd){case bd:o=t,u=2*n-e;break;case Sd:o=1,u=n+s[1]-s[0];break;default:o=t-1,u=e}let h=(n-e)*.5,d=this.valueSize;this._weightPrev=h/(e-l),this._weightNext=h/(u-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,u=t*l,h=u-l,d=this._offsetPrev,x=this._offsetNext,p=this._weightPrev,g=this._weightNext,_=(n-e)/(s-e),D=_*_,m=D*_,y=-p*m+2*p*D-p*_,T=(1+p)*m+(-1.5-2*p)*D+(-.5+p)*_+1,F=(-1-g)*m+(1.5+g)*D+.5*_,R=g*m-g*D;for(let G=0;G!==l;++G)r[G]=y*o[d+G]+T*o[h+G]+F*o[u+G]+R*o[x+G];return r}},Xc=class extends Sr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,u=t*l,h=u-l,d=(n-e)/(s-e),x=1-d;for(let p=0;p!==l;++p)r[p]=o[h+p]*x+o[u+p]*d;return r}},qc=class extends Sr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Yc=class extends Sr{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,u=t*l,h=u-l,d=this.inTangents,x=this.outTangents;if(!d||!x){let _=(n-e)/(s-e),D=1-_;for(let m=0;m!==l;++m)r[m]=o[h+m]*D+o[u+m]*_;return r}let p=l*2,g=t-1;for(let _=0;_!==l;++_){let D=o[h+_],m=o[u+_],y=g*p+_*2,T=x[y],F=x[y+1],R=t*p+_*2,G=d[R],H=d[R+1],b=h_(n,e,T,G,s);r[_]=u0(b,D,F,H,m)}return r}};function u0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function c_(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function h_(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let l=u0(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let u=c_(r,t,e,n,s);if(Math.abs(u)<1e-10)break;r=Math.max(0,Math.min(1,r-l/u))}return r}var Ni=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Na(e,this.TimeBufferType),this.values=Na(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Na(t.times,Array),values:Na(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),pc(t.settings)&&(n.settings={inTangents:Na(t.settings.inTangents,Array),outTangents:Na(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Yc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Xo:e=this.InterpolantFactoryMethodDiscrete;break;case Ac:e=this.InterpolantFactoryMethodLinear;break;case xc:e=this.InterpolantFactoryMethodSmooth;break;case vd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Pe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xo;case this.InterpolantFactoryMethodLinear:return Ac;case this.InterpolantFactoryMethodSmooth:return xc;case this.InterpolantFactoryMethodBezier:return vd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;pc(this.settings)&&(ym(this.settings.inTangents,t),ym(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;pc(this.settings)&&(vm(this.settings.inTangents,t),vm(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ne("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ne("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==r;l++){let u=n[l];if(typeof u=="number"&&isNaN(u)){Ne("KeyframeTrack: Time is not a valid number.",this,l,u),t=!1;break}if(o!==null&&o>u){Ne("KeyframeTrack: Out of order keys.",this,l,u,o),t=!1;break}o=u}if(s!==void 0&&xx(s))for(let l=0,u=s.length;l!==u;++l){let h=s[l];if(isNaN(h)){Ne("KeyframeTrack: Value is not a valid number.",this,l,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xc,r=t.length-1,o=1;for(let l=1;l<r;++l){let u=!1,h=t[l],d=t[l+1];if(h!==d&&(l!==1||h!==t[0]))if(s)u=!0;else{let x=l*n,p=x-n,g=x+n;for(let _=0;_!==n;++_){let D=e[x+_];if(D!==e[p+_]||D!==e[g+_]){u=!0;break}}}if(u){if(l!==o){t[o]=t[l];let x=l*n,p=o*n;for(let g=0;g!==n;++g)e[p+g]=e[x+g]}++o}}if(r>0){t[o]=t[r];for(let l=r*n,u=o*n,h=0;h!==n;++h)e[u+h]=e[l+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,pc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ym(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function vm(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ni.prototype.ValueTypeName="";Ni.prototype.TimeBufferType=Float32Array;Ni.prototype.ValueBufferType=Float32Array;Ni.prototype.DefaultInterpolation=Ac;var wr=class extends Ni{constructor(t,e,n){super(t,e,n)}};wr.prototype.ValueTypeName="bool";wr.prototype.ValueBufferType=Array;wr.prototype.DefaultInterpolation=Xo;wr.prototype.InterpolantFactoryMethodLinear=void 0;wr.prototype.InterpolantFactoryMethodSmooth=void 0;var Zc=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}};Zc.prototype.ValueTypeName="color";var Kc=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}};Kc.prototype.ValueTypeName="number";var Jc=class extends Sr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,u=(n-e)/(s-e),h=t*l;for(let d=h+l;h!==d;h+=4)Pi.slerpFlat(r,0,o,h-l,o,h,u);return r}},al=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Jc(this.times,this.values,this.getValueSize(),t)}};al.prototype.ValueTypeName="quaternion";al.prototype.InterpolantFactoryMethodSmooth=void 0;var Er=class extends Ni{constructor(t,e,n){super(t,e,n)}};Er.prototype.ValueTypeName="string";Er.prototype.ValueBufferType=Array;Er.prototype.DefaultInterpolation=Xo;Er.prototype.InterpolantFactoryMethodLinear=void 0;Er.prototype.InterpolantFactoryMethodSmooth=void 0;var $c=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}};$c.prototype.ValueTypeName="vector";var jc=class{constructor(t,e,n){let s=this,r=!1,o=0,l=0,u,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(d){l++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,l),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),u?u(d):d},this.setURLModifier=function(d){return u=d,this},this.addHandler=function(d,x){return h.push(d,x),this},this.removeHandler=function(d){let x=h.indexOf(d);return x!==-1&&h.splice(x,2),this},this.getHandler=function(d){for(let x=0,p=h.length;x<p;x+=2){let g=h[x],_=h[x+1];if(g.global&&(g.lastIndex=0),g.test(d))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},d0=new jc,Qc=class{constructor(t){this.manager=t!==void 0?t:d0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Qc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ol=class extends Hn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Za=class extends ol{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},yd=new tn,Mm=new q,bm=new q,th=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=bi,this.map=null,this.mapPass=null,this.matrix=new tn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mr,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new En(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Mm.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mm),bm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bm),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){yd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(yd,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,l=s?s.w/r.y:1,u=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===ka||t.reversedDepth?e.set(.5*o,0,0,.5*o+u,0,.5*l,0,.5*l+h,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+u,0,.5*l,0,.5*l+h,0,0,.5,.5,0,0,0,1),e.multiply(yd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},mc=new q,gc=new Pi,fs=new q,ll=class extends Hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tn,this.projectionMatrix=new tn,this.projectionMatrixInverse=new tn,this.coordinateSystem=Oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(mc,gc,fs),fs.x===1&&fs.y===1&&fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mc,gc,fs.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(mc,gc,fs),fs.x===1&&fs.y===1&&fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mc,gc,fs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},_r=new q,Sm=new ue,wm=new ue,pi=class extends ll{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=za*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return za*2*Math.atan(Math.tan(zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){_r.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_r.x,_r.y).multiplyScalar(-t/_r.z),_r.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_r.x,_r.y).multiplyScalar(-t/_r.z)}getViewSize(t,e){return this.getViewBounds(t,Sm,wm),e.subVectors(wm,Sm)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let u=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/u,e-=o.offsetY*n/h,s*=o.width/u,n*=o.height/h}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Qr=class extends ll{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,l=s+e,u=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,l-=d*this.view.offsetY,u=l-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},wd=class extends th{constructor(){super(new Qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ka=class extends ol{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.target=new Hn,this.shadow=new wd}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Da=-90,Fa=1,Ja=class extends Hn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pi(Da,Fa,t,e);s.layers=this.layers,this.add(s);let r=new pi(Da,Fa,t,e);r.layers=this.layers,this.add(r);let o=new pi(Da,Fa,t,e);o.layers=this.layers,this.add(o);let l=new pi(Da,Fa,t,e);l.layers=this.layers,this.add(l);let u=new pi(Da,Fa,t,e);u.layers=this.layers,this.add(u);let h=new pi(Da,Fa,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,l,u]=e;for(let h of e)this.remove(h);if(t===Oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(t===ka)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,u,h,d]=this.children,x=t.getRenderTarget(),p=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let D=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=D,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(x,p,g),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},eh=class extends pi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var nf="\\[\\]\\.:\\/",u_=new RegExp("["+nf+"]","g"),sf="[^"+nf+"]",d_="[^"+nf.replace("\\.","")+"]",f_=/((?:WC+[\/:])*)/.source.replace("WC",sf),p_=/(WCOD+)?/.source.replace("WCOD",d_),m_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sf),g_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sf),x_=new RegExp("^"+f_+p_+m_+g_+"$"),__=["material","materials","bones","map"],Ed=class{constructor(t,e,n){let s=n||Mn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Mn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(u_,"")}static parseTrackName(t){let e=x_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);__.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===e||l.uuid===e)return l;let u=n(l.children);if(u)return u}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Pe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===h){h=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){Ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;Ne("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}u=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(u=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mn.Composite=Ed;Mn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mn.prototype.GetterByBindingType=[Mn.prototype._getValue_direct,Mn.prototype._getValue_array,Mn.prototype._getValue_arrayElement,Mn.prototype._getValue_toArray];Mn.prototype.SetterByBindingTypeAndVersioning=[[Mn.prototype._setValue_direct,Mn.prototype._setValue_direct_setNeedsUpdate,Mn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mn.prototype._setValue_array,Mn.prototype._setValue_array_setNeedsUpdate,Mn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mn.prototype._setValue_arrayElement,Mn.prototype._setValue_arrayElement_setNeedsUpdate,Mn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mn.prototype._setValue_fromArray,Mn.prototype._setValue_fromArray_setNeedsUpdate,Mn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Db=new Float32Array(1);var Em=new tn,cl=class{constructor(t,e,n=0,s=1/0){this.ray=new vr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Va,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ne("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Em.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Em),this}intersectObject(t,e=!0,n=[]){return Td(t,this,n,e),n.sort(Tm),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Td(t[s],this,n,e);return n.sort(Tm),n}};function Tm(i,t){return i.distance-t.distance}function Td(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,l=r.length;o<l;o++)Td(r[o],t,e,!0)}}var $a=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Xe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Xe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ad=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var hl=class extends is{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function rf(i,t,e,n){let s=y_(n);switch(e){case Wd:return i*t;case uh:return i*t/s.components*s.byteLength;case dh:return i*t/s.components*s.byteLength;case Cr:return i*t*2/s.components*s.byteLength;case fh:return i*t*2/s.components*s.byteLength;case Xd:return i*t*3/s.components*s.byteLength;case Di:return i*t*4/s.components*s.byteLength;case ph:return i*t*4/s.components*s.byteLength;case pl:case ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case gl:case xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gh:case _h:return Math.max(i,16)*Math.max(t,8)/4;case mh:case xh:return Math.max(i,8)*Math.max(t,8)/2;case yh:case vh:case bh:case Sh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Mh:case _l:case wh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Eh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Th:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ah:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Rh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ch:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ph:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ih:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Lh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Nh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Dh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Fh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Uh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Oh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Bh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case kh:case Hh:case zh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Gh:case Vh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case yl:case Wh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function y_(i){switch(i){case bi:case Hd:return{byteLength:1,components:1};case no:case zd:case Si:return{byteLength:2,components:1};case ch:case hh:return{byteLength:2,components:4};case as:case lh:case gi:return{byteLength:4,components:1};case Gd:case Vd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:nh}}));typeof window<"u"&&(window.__THREE__?Pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=nh);function D0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function v_(i){let t=new WeakMap;function e(l,u){let h=l.array,d=l.usage,x=h.byteLength,p=i.createBuffer();i.bindBuffer(u,p),i.bufferData(u,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)l.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:x}}function n(l,u,h){let d=u.array,x=u.updateRanges;if(i.bindBuffer(h,l),x.length===0)i.bufferSubData(h,0,d);else{x.sort((g,_)=>g.start-_.start);let p=0;for(let g=1;g<x.length;g++){let _=x[p],D=x[g];D.start<=_.start+_.count+1?_.count=Math.max(_.count,D.start+D.count-_.start):(++p,x[p]=D)}x.length=p+1;for(let g=0,_=x.length;g<_;g++){let D=x[g];i.bufferSubData(h,D.start*d.BYTES_PER_ELEMENT,d,D.start,D.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let u=t.get(l);u&&(i.deleteBuffer(u.buffer),t.delete(l))}function o(l,u){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,u));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,u),h.version=l.version}}return{get:s,remove:r,update:o}}var M_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,b_=`#ifdef USE_ALPHAHASH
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
#endif`,S_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,w_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,E_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,T_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,A_=`#ifdef USE_AOMAP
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
#endif`,R_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,C_=`#ifdef USE_BATCHING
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
#endif`,P_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,I_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,L_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,N_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,D_=`#ifdef USE_IRIDESCENCE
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
#endif`,F_=`#ifdef USE_BUMPMAP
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
#endif`,U_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,O_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,B_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,k_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,H_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,z_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,G_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,V_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,W_=`#define PI 3.141592653589793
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
} // validated`,X_=`vec3 transformedNormal = objectNormal;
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
#endif`,q_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Z_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,K_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,J_="gl_FragColor = linearToOutputTexel( gl_FragColor );",$_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,j_=`#ifdef USE_ENVMAP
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
#endif`,Q_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ty=`#ifdef USE_ENVMAP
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
#endif`,ey=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ny=`#ifdef USE_ENVMAP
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
#endif`,iy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ry=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ay=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,oy=`#ifdef USE_GRADIENTMAP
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
}`,ly=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,uy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,dy=`#ifdef USE_ENVMAP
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
#endif`,fy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,py=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,my=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xy=`PhysicalMaterial material;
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
#endif`,_y=`uniform sampler2D dfgLUT;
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
}`,yy=`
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
#endif`,vy=`#if defined( RE_IndirectDiffuse )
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
#endif`,My=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,by=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Sy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ey=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ty=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ay=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ry=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Py=`#if defined( USE_POINTS_UV )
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
#endif`,Iy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ly=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ny=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dy=`#if defined( USE_MORPHCOLORS )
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
#endif`,Fy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uy=`#ifdef USE_MORPHTARGETS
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
#endif`,Oy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,By=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ky=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vy=`#ifdef USE_NORMALMAP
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
#endif`,Wy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ky=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$y=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ev=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rv=`float getShadowMask() {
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
}`,av=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ov=`#ifdef USE_SKINNING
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
#endif`,lv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cv=`#ifdef USE_SKINNING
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
#endif`,hv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pv=`#ifdef USE_TRANSMISSION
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
#endif`,mv=`#ifdef USE_TRANSMISSION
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
#endif`,gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mv=`uniform sampler2D t2D;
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
}`,bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sv=`uniform float backgroundBlurriness;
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
}`,wv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ev=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tv=`#include <common>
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
}`,Av=`#if DEPTH_PACKING == 3200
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
}`,Rv=`#define DISTANCE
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
}`,Cv=`#define DISTANCE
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
}`,Pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Iv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lv=`uniform float scale;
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
}`,Nv=`uniform vec3 diffuse;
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
}`,Dv=`#include <common>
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
}`,Fv=`uniform vec3 diffuse;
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
}`,Uv=`#define LAMBERT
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
}`,Ov=`#define LAMBERT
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
}`,Bv=`#define MATCAP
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
}`,kv=`#define MATCAP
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
}`,Hv=`#define NORMAL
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
}`,zv=`#define NORMAL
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
}`,Gv=`#define PHONG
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
}`,Vv=`#define PHONG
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
}`,Wv=`#define STANDARD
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
}`,Xv=`#define STANDARD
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
}`,qv=`#define TOON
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
}`,Yv=`#define TOON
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
}`,Zv=`uniform float size;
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
}`,Kv=`uniform vec3 diffuse;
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
}`,Jv=`#include <common>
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
}`,$v=`uniform vec3 color;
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
}`,jv=`uniform float rotation;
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
}`,Qv=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:M_,alphahash_pars_fragment:b_,alphamap_fragment:S_,alphamap_pars_fragment:w_,alphatest_fragment:E_,alphatest_pars_fragment:T_,aomap_fragment:A_,aomap_pars_fragment:R_,batching_pars_vertex:C_,batching_vertex:P_,begin_vertex:I_,beginnormal_vertex:L_,bsdfs:N_,iridescence_fragment:D_,bumpmap_pars_fragment:F_,clipping_planes_fragment:U_,clipping_planes_pars_fragment:O_,clipping_planes_pars_vertex:B_,clipping_planes_vertex:k_,color_fragment:H_,color_pars_fragment:z_,color_pars_vertex:G_,color_vertex:V_,common:W_,defaultnormal_vertex:X_,displacementmap_pars_vertex:q_,displacementmap_vertex:Y_,emissivemap_fragment:Z_,emissivemap_pars_fragment:K_,colorspace_fragment:J_,colorspace_pars_fragment:$_,envmap_fragment:j_,envmap_common_pars_fragment:Q_,envmap_pars_fragment:ty,envmap_pars_vertex:ey,envmap_physical_pars_fragment:dy,envmap_vertex:ny,fog_vertex:iy,fog_pars_vertex:sy,fog_fragment:ry,fog_pars_fragment:ay,gradientmap_pars_fragment:oy,lightmap_pars_fragment:ly,lights_lambert_fragment:cy,lights_lambert_pars_fragment:hy,lights_pars_begin:uy,lights_toon_fragment:fy,lights_toon_pars_fragment:py,lights_phong_fragment:my,lights_phong_pars_fragment:gy,lights_physical_fragment:xy,lights_physical_pars_fragment:_y,lights_fragment_begin:yy,lights_fragment_maps:vy,lights_fragment_end:My,lightprobes_pars_fragment:by,logdepthbuf_fragment:Sy,logdepthbuf_pars_fragment:wy,logdepthbuf_pars_vertex:Ey,logdepthbuf_vertex:Ty,map_fragment:Ay,map_pars_fragment:Ry,map_particle_fragment:Cy,map_particle_pars_fragment:Py,metalnessmap_fragment:Iy,metalnessmap_pars_fragment:Ly,morphinstance_vertex:Ny,morphcolor_vertex:Dy,morphnormal_vertex:Fy,morphtarget_pars_vertex:Uy,morphtarget_vertex:Oy,normal_fragment_begin:By,normal_fragment_maps:ky,normal_pars_fragment:Hy,normal_pars_vertex:zy,normal_vertex:Gy,normalmap_pars_fragment:Vy,clearcoat_normal_fragment_begin:Wy,clearcoat_normal_fragment_maps:Xy,clearcoat_pars_fragment:qy,iridescence_pars_fragment:Yy,opaque_fragment:Zy,packing:Ky,premultiplied_alpha_fragment:Jy,project_vertex:$y,dithering_fragment:jy,dithering_pars_fragment:Qy,roughnessmap_fragment:tv,roughnessmap_pars_fragment:ev,shadowmap_pars_fragment:nv,shadowmap_pars_vertex:iv,shadowmap_vertex:sv,shadowmask_pars_fragment:rv,skinbase_vertex:av,skinning_pars_vertex:ov,skinning_vertex:lv,skinnormal_vertex:cv,specularmap_fragment:hv,specularmap_pars_fragment:uv,tonemapping_fragment:dv,tonemapping_pars_fragment:fv,transmission_fragment:pv,transmission_pars_fragment:mv,uv_pars_fragment:gv,uv_pars_vertex:xv,uv_vertex:_v,worldpos_vertex:yv,background_vert:vv,background_frag:Mv,backgroundCube_vert:bv,backgroundCube_frag:Sv,cube_vert:wv,cube_frag:Ev,depth_vert:Tv,depth_frag:Av,distance_vert:Rv,distance_frag:Cv,equirect_vert:Pv,equirect_frag:Iv,linedashed_vert:Lv,linedashed_frag:Nv,meshbasic_vert:Dv,meshbasic_frag:Fv,meshlambert_vert:Uv,meshlambert_frag:Ov,meshmatcap_vert:Bv,meshmatcap_frag:kv,meshnormal_vert:Hv,meshnormal_frag:zv,meshphong_vert:Gv,meshphong_frag:Vv,meshphysical_vert:Wv,meshphysical_frag:Xv,meshtoon_vert:qv,meshtoon_frag:Yv,points_vert:Zv,points_frag:Kv,shadow_vert:Jv,shadow_frag:$v,sprite_vert:jv,sprite_frag:Qv},oe={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},ys={basic:{uniforms:li([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:li([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Le(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:li([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:li([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:li([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new Le(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:li([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:li([oe.points,oe.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:li([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:li([oe.common,oe.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:li([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:li([oe.sprite,oe.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:li([oe.common,oe.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:li([oe.lights,oe.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};ys.physical={uniforms:li([ys.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var qh={r:0,b:0,g:0},t1=new tn,F0=new Be;F0.set(-1,0,0,0,1,0,0,0,1);function e1(i,t,e,n,s,r){let o=new Le(0),l=s===!0?0:1,u,h,d=null,x=0,p=null;function g(T){let F=T.isScene===!0?T.background:null;if(F&&F.isTexture){let R=T.backgroundBlurriness>0;F=t.get(F,R)}return F}function _(T){let F=!1,R=g(T);R===null?m(o,l):R&&R.isColor&&(m(R,1),F=!0);let G=i.xr.getEnvironmentBlendMode();G==="additive"?e.buffers.color.setClear(0,0,0,1,r):G==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||F)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function D(T,F){let R=g(F);R&&R.isCubeTexture?(h===void 0&&(h=new Se(new ss(1,1,1),new Hi({name:"BackgroundCubeMaterial",uniforms:sa(ys.backgroundCube.uniforms),vertexShader:ys.backgroundCube.vertexShader,fragmentShader:ys.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(G,H,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=R,h.material.uniforms.backgroundBlurriness.value=F.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(t1.makeRotationFromEuler(F.backgroundRotation)).transpose(),R.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(F0),h.material.toneMapped=$e.getTransfer(R.colorSpace)!==ln,(d!==R||x!==R.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=R,x=R.version,p=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(u===void 0&&(u=new Se(new Zs(2,2),new Hi({name:"BackgroundMaterial",uniforms:sa(ys.background.uniforms),vertexShader:ys.background.vertexShader,fragmentShader:ys.background.fragmentShader,side:gs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(u)),u.material.uniforms.t2D.value=R,u.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,u.material.toneMapped=$e.getTransfer(R.colorSpace)!==ln,R.matrixAutoUpdate===!0&&R.updateMatrix(),u.material.uniforms.uvTransform.value.copy(R.matrix),(d!==R||x!==R.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,d=R,x=R.version,p=i.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null))}function m(T,F){T.getRGB(qh,ef(i)),e.buffers.color.setClear(qh.r,qh.g,qh.b,F,r)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return o},setClearColor:function(T,F=1){o.set(T),l=F,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,m(o,l)},render:_,addToRenderList:D,dispose:y}}function n1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function l(et,$,st,Y,ht){let mt=!1,lt=x(et,Y,st,$);r!==lt&&(r=lt,h(r.object)),mt=g(et,Y,st,ht),mt&&_(et,Y,st,ht),ht!==null&&t.update(ht,i.ELEMENT_ARRAY_BUFFER),(mt||o)&&(o=!1,R(et,$,st,Y),ht!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(ht).buffer))}function u(){return i.createVertexArray()}function h(et){return i.bindVertexArray(et)}function d(et){return i.deleteVertexArray(et)}function x(et,$,st,Y){let ht=Y.wireframe===!0,mt=n[$.id];mt===void 0&&(mt={},n[$.id]=mt);let lt=et.isInstancedMesh===!0?et.id:0,Pt=mt[lt];Pt===void 0&&(Pt={},mt[lt]=Pt);let xt=Pt[st.id];xt===void 0&&(xt={},Pt[st.id]=xt);let bt=xt[ht];return bt===void 0&&(bt=p(u()),xt[ht]=bt),bt}function p(et){let $=[],st=[],Y=[];for(let ht=0;ht<e;ht++)$[ht]=0,st[ht]=0,Y[ht]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:st,attributeDivisors:Y,object:et,attributes:{},index:null}}function g(et,$,st,Y){let ht=r.attributes,mt=$.attributes,lt=0,Pt=st.getAttributes();for(let xt in Pt)if(Pt[xt].location>=0){let St=ht[xt],re=mt[xt];if(re===void 0&&(xt==="instanceMatrix"&&et.instanceMatrix&&(re=et.instanceMatrix),xt==="instanceColor"&&et.instanceColor&&(re=et.instanceColor)),St===void 0||St.attribute!==re||re&&St.data!==re.data)return!0;lt++}return r.attributesNum!==lt||r.index!==Y}function _(et,$,st,Y){let ht={},mt=$.attributes,lt=0,Pt=st.getAttributes();for(let xt in Pt)if(Pt[xt].location>=0){let St=mt[xt];St===void 0&&(xt==="instanceMatrix"&&et.instanceMatrix&&(St=et.instanceMatrix),xt==="instanceColor"&&et.instanceColor&&(St=et.instanceColor));let re={};re.attribute=St,St&&St.data&&(re.data=St.data),ht[xt]=re,lt++}r.attributes=ht,r.attributesNum=lt,r.index=Y}function D(){let et=r.newAttributes;for(let $=0,st=et.length;$<st;$++)et[$]=0}function m(et){y(et,0)}function y(et,$){let st=r.newAttributes,Y=r.enabledAttributes,ht=r.attributeDivisors;st[et]=1,Y[et]===0&&(i.enableVertexAttribArray(et),Y[et]=1),ht[et]!==$&&(i.vertexAttribDivisor(et,$),ht[et]=$)}function T(){let et=r.newAttributes,$=r.enabledAttributes;for(let st=0,Y=$.length;st<Y;st++)$[st]!==et[st]&&(i.disableVertexAttribArray(st),$[st]=0)}function F(et,$,st,Y,ht,mt,lt){lt===!0?i.vertexAttribIPointer(et,$,st,ht,mt):i.vertexAttribPointer(et,$,st,Y,ht,mt)}function R(et,$,st,Y){D();let ht=Y.attributes,mt=st.getAttributes(),lt=$.defaultAttributeValues;for(let Pt in mt){let xt=mt[Pt];if(xt.location>=0){let bt=ht[Pt];if(bt===void 0&&(Pt==="instanceMatrix"&&et.instanceMatrix&&(bt=et.instanceMatrix),Pt==="instanceColor"&&et.instanceColor&&(bt=et.instanceColor)),bt!==void 0){let St=bt.normalized,re=bt.itemSize,Ee=t.get(bt);if(Ee===void 0)continue;let yt=Ee.buffer,Kt=Ee.type,ee=Ee.bytesPerElement,he=Kt===i.INT||Kt===i.UNSIGNED_INT||bt.gpuType===lh;if(bt.isInterleavedBufferAttribute){let $t=bt.data,Ft=$t.isInterleavedBuffer===!0?$t.stride:$t.itemSize,Qt=bt.offset;if($t.isInstancedInterleavedBuffer||$t.isInstancedBufferAttribute){for(let Ct=0;Ct<xt.locationSize;Ct++)y(xt.location+Ct,$t.meshPerAttribute);et.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=$t.meshPerAttribute*$t.count)}else for(let Ct=0;Ct<xt.locationSize;Ct++)m(xt.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,yt);for(let Ct=0;Ct<xt.locationSize;Ct++)F(xt.location+Ct,re/xt.locationSize,Kt,St,Ft*ee,(Qt+re/xt.locationSize*Ct)*ee,he)}else{if(bt.isInstancedBufferAttribute){for(let $t=0;$t<xt.locationSize;$t++)y(xt.location+$t,bt.meshPerAttribute);et.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let $t=0;$t<xt.locationSize;$t++)m(xt.location+$t);i.bindBuffer(i.ARRAY_BUFFER,yt);for(let $t=0;$t<xt.locationSize;$t++)F(xt.location+$t,re/xt.locationSize,Kt,St,re*ee,re/xt.locationSize*$t*ee,he)}}else if(lt!==void 0){let St=lt[Pt];if(St!==void 0)switch(St.length){case 2:i.vertexAttrib2fv(xt.location,St);break;case 3:i.vertexAttrib3fv(xt.location,St);break;case 4:i.vertexAttrib4fv(xt.location,St);break;default:i.vertexAttrib1fv(xt.location,St)}}}}T()}function G(){Z();for(let et in n){let $=n[et];for(let st in $){let Y=$[st];for(let ht in Y){let mt=Y[ht];for(let lt in mt)d(mt[lt].object),delete mt[lt];delete Y[ht]}}delete n[et]}}function H(et){if(n[et.id]===void 0)return;let $=n[et.id];for(let st in $){let Y=$[st];for(let ht in Y){let mt=Y[ht];for(let lt in mt)d(mt[lt].object),delete mt[lt];delete Y[ht]}}delete n[et.id]}function b(et){for(let $ in n){let st=n[$];for(let Y in st){let ht=st[Y];if(ht[et.id]===void 0)continue;let mt=ht[et.id];for(let lt in mt)d(mt[lt].object),delete mt[lt];delete ht[et.id]}}}function P(et){for(let $ in n){let st=n[$],Y=et.isInstancedMesh===!0?et.id:0,ht=st[Y];if(ht!==void 0){for(let mt in ht){let lt=ht[mt];for(let Pt in lt)d(lt[Pt].object),delete lt[Pt];delete ht[mt]}delete st[Y],Object.keys(st).length===0&&delete n[$]}}}function Z(){X(),o=!0,r!==s&&(r=s,h(r.object))}function X(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:Z,resetDefaultState:X,dispose:G,releaseStatesOfGeometry:H,releaseStatesOfObject:P,releaseStatesOfProgram:b,initAttributes:D,enableAttribute:m,disableUnusedAttributes:T}}function i1(i,t,e){let n;function s(u){n=u}function r(u,h){i.drawArrays(n,u,h),e.update(h,n,1)}function o(u,h,d){d!==0&&(i.drawArraysInstanced(n,u,h,d),e.update(h,n,d))}function l(u,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];e.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function s1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==Di&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(b){let P=b===Si&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==bi&&b!==gi&&!P&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function u(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",d=u(h);d!==h&&(Pe("WebGLRenderer:",h,"not supported, using",d,"instead."),h=d);let x=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&x===!1;e.reversedDepthBuffer===!0&&x===!1&&Pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&x===!0&&Pe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),D=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),F=i.getParameter(i.MAX_VARYING_VECTORS),R=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),G=i.getParameter(i.MAX_SAMPLES),H=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:u,textureFormatReadable:o,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:p,reversedDepthBuffer:x,maxTextures:g,maxVertexTextures:_,maxTextureSize:D,maxCubemapSize:m,maxAttributes:y,maxVertexUniforms:T,maxVaryings:F,maxFragmentUniforms:R,maxSamples:G,samples:H}}function r1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ri,l=new Be,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(x,p){let g=x.length!==0||p||n!==0||s;return s=p,n=x.length,g},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(x,p){e=d(x,p,0)},this.setState=function(x,p,g){let _=x.clippingPlanes,D=x.clipIntersection,m=x.clipShadows,y=i.get(x);if(!s||_===null||_.length===0||r&&!m)r?d(null):h();else{let T=r?0:n,F=T*4,R=y.clippingState||null;u.value=R,R=d(_,p,F,g);for(let G=0;G!==F;++G)R[G]=e[G];y.clippingState=R,this.numIntersection=D?this.numPlanes:0,this.numPlanes+=T}};function h(){u.value!==e&&(u.value=e,u.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(x,p,g,_){let D=x!==null?x.length:0,m=null;if(D!==0){if(m=u.value,_!==!0||m===null){let y=g+D*4,T=p.matrixWorldInverse;l.getNormalMatrix(T),(m===null||m.length<y)&&(m=new Float32Array(y));for(let F=0,R=g;F!==D;++F,R+=4)o.copy(x[F]).applyMatrix4(T,l),o.normal.toArray(m,R),m[R+3]=o.constant}u.value=m,u.needsUpdate=!0}return t.numPlanes=D,t.numIntersection=0,m}}var Sl=class extends Qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new tl(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ss(5,5,5),r=new Hi({name:"CubemapFromEquirect",uniforms:sa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ti,blending:Ks});r.uniforms.tEquirect.value=e;let o=new Se(s,r),l=e.minFilter;return e.minFilter===Js&&(e.minFilter=$n),new Ja(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},f0=256,a1=3,o1=20,U0=256,O0=16,l1=3,c1=new q,h1=new Le,Zh=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ja(1,10,null),this._boxMesh=new Se(new ss(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:l=c1}=r,u=this._renderer;this._setSize(o);let h=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let x=u.autoClear,p=u.autoClearColor,g=u.autoClearDepth,_=u.autoClearStencil,D=t.background;u.autoClear=!0,u.autoClearColor=!0,u.autoClearDepth=!0,u.autoClearStencil=!0,D===null&&(t.background=u.getClearColor(h1));let m=new Ja(n,s,d);return m.position.copy(l),m.update(u,t),u.autoClear=x,u.autoClearColor=p,u.autoClearDepth=g,u.autoClearStencil=_,t.background=D,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=g0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=m0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(f0,$d(t))}_fromTexture(t,e){t.mapping===na||t.mapping===eo?this._setSize(t.image.length===0?f0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=p0(t,!1,!1),n=Math.log2(t)-a1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=p0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===na||t.mapping===eo?(this._cubemapMaterial===null&&(this._cubemapMaterial=g0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=m0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=u1(),this._integrationMaterial=d1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/O0);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-l1)r.roughness.value=l,this._renderCube(t,o,this._integrationMaterial);else{let u=l>0?Math.log2(e)+.5*Math.log2(6/(U0*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=u,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=f1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function p0(i,t,e){return new Sl(i,{minFilter:Js,generateMipmaps:t,type:Si,colorSpace:qo,depthBuffer:e})}function wl(i,t,e){return new Hi({name:i,uniforms:t,vertexShader:qe.cube_vert,fragmentShader:e,side:ti,blending:Ks,depthTest:!1,depthWrite:!1})}function u1(){return wl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${U0}u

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
	`)}function d1(){return wl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:O0}},`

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
	`)}function f1(){return wl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${o1}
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
	`)}function m0(){return wl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function g0(){return wl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function p1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(p,g=!1){return p==null?null:g?o(p):r(p)}function r(p){if(p&&p.isTexture){let g=p.mapping;if(g===rh||g===ah)if(t.has(p)){let _=t.get(p).texture;return l(_,p.mapping)}else{let _=p.image;if(_&&_.height>0){let D=new Sl(_.height);return D.fromEquirectangularTexture(i,p),t.set(p,D),p.addEventListener("dispose",h),l(D.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let g=p.mapping,_=g===rh||g===ah,D=g===na||g===eo;if(_||D){let m=e.get(p),y=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==y)return n===null&&(n=new Zh(i)),m=_?n.fromEquirectangular(p,m):n.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),m.texture;if(m!==void 0)return m.texture;{let T=p.image;return _&&T&&T.height>0||D&&T&&u(T)?(n===null&&(n=new Zh(i)),m=_?n.fromEquirectangular(p):n.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),p.addEventListener("dispose",d),m.texture):null}}}return p}function l(p,g){return g===rh?p.mapping=na:g===ah&&(p.mapping=eo),p}function u(p){let g=0,_=6;for(let D=0;D<_;D++)p[D]!==void 0&&g++;return g===_}function h(p){let g=p.target;g.removeEventListener("dispose",h);let _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function d(p){let g=p.target;g.removeEventListener("dispose",d);let _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function x(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:x}}function m1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ho("WebGLRenderer: "+n+" extension not supported."),s}}}function g1(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(_=>delete s[_]);function l(_){u(_.target)}function u(_){_.index!==null&&t.remove(_.index);for(let m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",l),delete s[_.id],o.unregister(_);let D=r.get(_);D&&(t.remove(D),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function h(_,D){return s[D.id]!==void 0||(D.addEventListener("dispose",l),s[D.id]=new WeakRef(D),o.register(D,D.id,D),e.memory.geometries++),D}function d(_){let D=_.attributes;for(let m in D)t.update(D[m],i.ARRAY_BUFFER)}function x(_){let D=_.index,m=_.attributes.position,y=0;if(m===void 0)return;let T=D!==null?D.array.length:m.array.length/3-1,F=m.count>=65535?$o:Jo,R=new F(Math.ceil(T/3)*6,1),G=R.array;if(D!==null){let b=D.array;y=D.version;for(let P=0,Z=0;P<T;P+=3){let X=b[P+0],et=b[P+1],$=b[P+2];G[Z++]=X,G[Z++]=et,G[Z++]=et,G[Z++]=$,G[Z++]=$,G[Z++]=X}}else{y=m.version;for(let b=0,P=0;b<T;b+=3){let Z=b+0,X=b+1,et=b+2;G[P++]=Z,G[P++]=X,G[P++]=X,G[P++]=et,G[P++]=et,G[P++]=Z}}R.version=y;let H=r.get(_);H&&t.remove(H),r.set(_,R)}function p(_){let D=r.get(_);if(D){let m=_.index;m!==null&&D.version<m.version&&x(_)}else x(_);return r.get(_)}function g(){for(let _ in s){let D=s[_].deref();D!==void 0&&u(D)}}return{get:h,update:d,getWireframeAttribute:p,dispose:g}}function x1(i,t,e){let n;function s(x){n=x}let r,o;function l(x){r=x.type,o=x.bytesPerElement}function u(x,p){i.drawElements(n,p,r,x*o),e.update(p,n,1)}function h(x,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,x*o,g),e.update(p,n,g))}function d(x,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,x,0,g);let D=0;for(let m=0;m<g;m++)D+=p[m];e.update(D,n,1)}this.setMode=s,this.setIndex=l,this.render=u,this.renderInstances=h,this.renderMultiDraw=d}function _1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:Ne("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function y1(i,t,e){let n=new WeakMap,s=new En;function r(o,l,u){let h=o.morphTargetInfluences,d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,x=d!==void 0?d.length:0,p=n.get(l);if(p===void 0||p.count!==x){let Z=function(){b.dispose(),n.delete(l),l.removeEventListener("dispose",Z)};p!==void 0&&p.texture.dispose();let g=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,D=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],y=l.morphAttributes.normal||[],T=l.morphAttributes.color||[],F=0;g===!0&&(F=1),_===!0&&(F=2),D===!0&&(F=3);let R=l.attributes.position.count*F,G=1;R>t.maxTextureSize&&(G=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);let H=new Float32Array(R*G*4*x),b=new Ko(H,R,G,x);b.type=gi,b.needsUpdate=!0;let P=F*4;for(let X=0;X<x;X++){let et=m[X],$=y[X],st=T[X],Y=R*G*4*X;for(let ht=0;ht<et.count;ht++){let mt=ht*P;g===!0&&(s.fromBufferAttribute(et,ht),H[Y+mt+0]=s.x,H[Y+mt+1]=s.y,H[Y+mt+2]=s.z,H[Y+mt+3]=0),_===!0&&(s.fromBufferAttribute($,ht),H[Y+mt+4]=s.x,H[Y+mt+5]=s.y,H[Y+mt+6]=s.z,H[Y+mt+7]=0),D===!0&&(s.fromBufferAttribute(st,ht),H[Y+mt+8]=s.x,H[Y+mt+9]=s.y,H[Y+mt+10]=s.z,H[Y+mt+11]=st.itemSize===4?s.w:1)}}p={count:x,texture:b,size:new ue(R,G)},n.set(l,p),l.addEventListener("dispose",Z)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let D=0;D<h.length;D++)g+=h[D];let _=l.morphTargetsRelative?1:1-g;u.getUniforms().setValue(i,"morphTargetBaseInfluence",_),u.getUniforms().setValue(i,"morphTargetInfluences",h)}u.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function v1(i,t,e,n,s){let r=new WeakMap;function o(h){let d=s.render.frame,x=h.geometry,p=t.get(h,x);if(r.get(p)!==d&&(t.update(p),r.set(p,d)),h.isInstancedMesh&&(h.hasEventListener("dispose",u)===!1&&h.addEventListener("dispose",u),r.get(h)!==d&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,d))),h.isSkinnedMesh){let g=h.skeleton;r.get(g)!==d&&(g.update(),r.set(g,d))}return p}function l(){r=new WeakMap}function u(h){let d=h.target;d.removeEventListener("dispose",u),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:o,dispose:l}}var M1={[Nd]:"LINEAR_TONE_MAPPING",[Dd]:"REINHARD_TONE_MAPPING",[Fd]:"CINEON_TONE_MAPPING",[dl]:"ACES_FILMIC_TONE_MAPPING",[Od]:"AGX_TONE_MAPPING",[Bd]:"NEUTRAL_TONE_MAPPING",[Ud]:"CUSTOM_TONE_MAPPING"};function b1(i,t,e,n,s,r){let o=new Qn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,u=null,h=null,d=new bn;d.setAttribute("position",new Oe([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Oe([0,2,0,0,2,0],2));let x=new Gc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Se(d,x),g=new Qr(-1,1,1,-1,0,1),_=null,D=null,m=!1,y,T=null,F=[],R=!1;this.setSize=function(G,H){o.setSize(G,H),l!==null&&l.setSize(G,H),u!==null&&u.setSize(G,H);for(let b=0;b<F.length;b++){let P=F[b];P.setSize&&P.setSize(G,H)}},this.setEffects=function(G){F=G,R=F.length>0&&F[0].isRenderPass===!0;let H=o.width,b=o.height;F.length>0&&l===null&&(l=new Qn(H,b,{type:Si,depthBuffer:!1,stencilBuffer:!1}),u=new Qn(H,b,{type:Si,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&F.some(Z=>Z.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&h===null&&(h=new Ys(H,b),r===!0&&(h.format=$s,h.type=ia)),o.dispose(),o.depthTexture=P?h:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let Z=0;Z<F.length;Z++){let X=F[Z];X.setSize&&X.setSize(H,b),P&&X.needsDepthTexture===!0&&X.setDepthTexture&&X.setDepthTexture(h)}},this.begin=function(G,H){if(m||G.toneMapping===xs&&F.length===0)return!1;if(T=H,H!==null){let b=H.width,P=H.height;(o.width!==b||o.height!==P)&&this.setSize(b,P)}return R===!1&&G.setRenderTarget(o),y=G.toneMapping,G.toneMapping=xs,!0},this.hasRenderPass=function(){return R},this.end=function(G,H){G.toneMapping=y,m=!0;let b=o,P=l;for(let Z=0;Z<F.length;Z++){let X=F[Z];X.enabled!==!1&&(X.render(G,P,b,H),X.needsSwap!==!1&&(b=P,P=P===l?u:l))}if(_!==G.outputColorSpace||D!==G.toneMapping){_=G.outputColorSpace,D=G.toneMapping,x.defines={},$e.getTransfer(_)===ln&&(x.defines.SRGB_TRANSFER="");let Z=M1[D];Z&&(x.defines[Z]=""),x.needsUpdate=!0}x.uniforms.tDiffuse.value=b.texture,G.setRenderTarget(T),G.render(p,g),T=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),d.dispose(),x.dispose()}}var B0=new jn,k0=new Ys(1,1),H0=new el(1),z0=new Ko,G0=new Pc,V0=new tl,x0=[],_0=[],y0=new Float32Array(16),v0=new Float32Array(9),M0=new Float32Array(4);function ro(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=x0[s];if(r===void 0&&(r=new Float32Array(s),x0[s]=r),t!==0){n.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(r,l)}return r}function Gn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Vn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Jh(i,t){let e=_0[t];e===void 0&&(e=new Int32Array(t),_0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function S1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function w1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Gn(e,t))return;i.uniform2fv(this.addr,t),Vn(e,t)}}function E1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Gn(e,t))return;i.uniform3fv(this.addr,t),Vn(e,t)}}function T1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Gn(e,t))return;i.uniform4fv(this.addr,t),Vn(e,t)}}function A1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Gn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Vn(e,t)}else{if(Gn(e,n))return;M0.set(n),i.uniformMatrix2fv(this.addr,!1,M0),Vn(e,n)}}function R1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Gn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Vn(e,t)}else{if(Gn(e,n))return;v0.set(n),i.uniformMatrix3fv(this.addr,!1,v0),Vn(e,n)}}function C1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Gn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Vn(e,t)}else{if(Gn(e,n))return;y0.set(n),i.uniformMatrix4fv(this.addr,!1,y0),Vn(e,n)}}function P1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function I1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Gn(e,t))return;i.uniform2iv(this.addr,t),Vn(e,t)}}function L1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Gn(e,t))return;i.uniform3iv(this.addr,t),Vn(e,t)}}function N1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Gn(e,t))return;i.uniform4iv(this.addr,t),Vn(e,t)}}function D1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function F1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Gn(e,t))return;i.uniform2uiv(this.addr,t),Vn(e,t)}}function U1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Gn(e,t))return;i.uniform3uiv(this.addr,t),Vn(e,t)}}function O1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Gn(e,t))return;i.uniform4uiv(this.addr,t),Vn(e,t)}}function $h(i){return i.version===0&&(i.compareFunction=Zd,i.needsUpdate=!0),i}function B1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=$h(k0):r=B0,e.setTexture2D(t||r,s)}function k1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||G0,s)}function H1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=$h(H0):r=V0,e.setTextureCube(t||r,s)}function z1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||z0,s)}function G1(i){switch(i){case 5126:return S1;case 35664:return w1;case 35665:return E1;case 35666:return T1;case 35674:return A1;case 35675:return R1;case 35676:return C1;case 5124:case 35670:return P1;case 35667:case 35671:return I1;case 35668:case 35672:return L1;case 35669:case 35673:return N1;case 5125:return D1;case 36294:return F1;case 36295:return U1;case 36296:return O1;case 35678:case 36198:case 36298:case 36306:case 35682:return B1;case 35679:case 36299:case 36307:return k1;case 35680:case 36300:case 36308:case 36293:return H1;case 36289:case 36303:case 36311:case 36292:return z1}}function V1(i,t){i.uniform1fv(this.addr,t)}function W1(i,t){let e=ro(t,this.size,2);i.uniform2fv(this.addr,e)}function X1(i,t){let e=ro(t,this.size,3);i.uniform3fv(this.addr,e)}function q1(i,t){let e=ro(t,this.size,4);i.uniform4fv(this.addr,e)}function Y1(i,t){let e=ro(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Z1(i,t){let e=ro(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function K1(i,t){let e=ro(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function J1(i,t){i.uniform1iv(this.addr,t)}function $1(i,t){i.uniform2iv(this.addr,t)}function j1(i,t){i.uniform3iv(this.addr,t)}function Q1(i,t){i.uniform4iv(this.addr,t)}function tM(i,t){i.uniform1uiv(this.addr,t)}function eM(i,t){i.uniform2uiv(this.addr,t)}function nM(i,t){i.uniform3uiv(this.addr,t)}function iM(i,t){i.uniform4uiv(this.addr,t)}function sM(i,t,e){let n=this.cache,s=t.length,r=Jh(e,s);Gn(n,r)||(i.uniform1iv(this.addr,r),Vn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=$h(k0):o=B0;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||o,r[l])}function rM(i,t,e){let n=this.cache,s=t.length,r=Jh(e,s);Gn(n,r)||(i.uniform1iv(this.addr,r),Vn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||G0,r[o])}function aM(i,t,e){let n=this.cache,s=t.length,r=Jh(e,s);Gn(n,r)||(i.uniform1iv(this.addr,r),Vn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=$h(H0):o=V0;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||o,r[l])}function oM(i,t,e){let n=this.cache,s=t.length,r=Jh(e,s);Gn(n,r)||(i.uniform1iv(this.addr,r),Vn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||z0,r[o])}function lM(i){switch(i){case 5126:return V1;case 35664:return W1;case 35665:return X1;case 35666:return q1;case 35674:return Y1;case 35675:return Z1;case 35676:return K1;case 5124:case 35670:return J1;case 35667:case 35671:return $1;case 35668:case 35672:return j1;case 35669:case 35673:return Q1;case 5125:return tM;case 36294:return eM;case 36295:return nM;case 36296:return iM;case 35678:case 36198:case 36298:case 36306:case 35682:return sM;case 35679:case 36299:case 36307:return rM;case 35680:case 36300:case 36308:case 36293:return aM;case 36289:case 36303:case 36311:case 36292:return oM}}var lf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=G1(e.type)}},cf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=lM(e.type)}},hf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},af=/(\w+)(\])?(\[|\.)?/g;function b0(i,t){i.seq.push(t),i.map[t.id]=t}function cM(i,t,e){let n=i.name,s=n.length;for(af.lastIndex=0;;){let r=af.exec(n),o=af.lastIndex,l=r[1],u=r[2]==="]",h=r[3];if(u&&(l=l|0),h===void 0||h==="["&&o+2===s){b0(e,h===void 0?new lf(l,i,t):new cf(l,i,t));break}else{let x=e.map[l];x===void 0&&(x=new hf(l),b0(e,x)),e=x}}}var so=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=t.getActiveUniform(e,o),u=t.getUniformLocation(e,l.name);cM(l,u,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let l=e[r],u=n[l.id];u.needsUpdate!==!1&&l.setValue(t,u.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function S0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var hM=37297,uM=0;function dM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}var w0=new Be;function fM(i){$e._getMatrix(w0,$e.workingColorSpace,i);let t=`mat3( ${w0.elements.map(e=>e.toFixed(4))} )`;switch($e.getTransfer(i)){case Yo:return[t,"LinearTransferOETF"];case ln:return[t,"sRGBTransferOETF"];default:return Pe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function E0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+dM(i.getShaderSource(t),l)}else return r}function pM(i,t){let e=fM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var mM={[Nd]:"Linear",[Dd]:"Reinhard",[Fd]:"Cineon",[dl]:"ACESFilmic",[Od]:"AgX",[Bd]:"Neutral",[Ud]:"Custom"};function gM(i,t){let e=mM[t];return e===void 0?(Pe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Yh=new q;function xM(){$e.getLuminanceCoefficients(Yh);let i=Yh.x.toFixed(4),t=Yh.y.toFixed(4),e=Yh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _M(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bl).join(`
`)}function yM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function bl(i){return i!==""}function T0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function A0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var MM=/^[ \t]*#include +<([\w\d./]+)>/gm;function uf(i){return i.replace(MM,bM)}function bM(i,t){let e=qe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return uf(e)}var SM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function R0(i){return i.replace(SM,wM)}function wM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function C0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var EM={[ta]:"SHADOWMAP_TYPE_PCF",[ja]:"SHADOWMAP_TYPE_VSM"};function TM(i){return EM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var AM={[eo]:"ENVMAP_MODE_REFRACTION"};function RM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":AM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var CM={[Ld]:"ENVMAP_BLENDING_MULTIPLY",[Xm]:"ENVMAP_BLENDING_MIX",[qm]:"ENVMAP_BLENDING_ADD"};function PM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":CM[i.combine]||"ENVMAP_BLENDING_NONE"}function IM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,l=e.fragmentShader,u=TM(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=RM(e),x=PM(e),p=_M(e),g=yM(r),_=s.createProgram(),D,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(D=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(bl).join(`
`),D.length>0&&(D+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(bl).join(`
`),m.length>0&&(m+=`
`)):(D=[C0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bl).join(`
`),m=[C0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMap?"#define "+x:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xs?"#define TONE_MAPPING":"",e.toneMapping!==xs?qe.tonemapping_pars_fragment:"",e.toneMapping!==xs?gM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,pM("linearToOutputTexel",e.outputColorSpace),xM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(bl).join(`
`)),o=uf(o),o=T0(o,e),o=A0(o,e),l=uf(l),l=T0(l,e),l=A0(l,e),o=R0(o),l=R0(l),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,D=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+D,m=["#define varying in",e.glslVersion===vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let T=y+D+o,F=y+m+l,R=S0(s,s.VERTEX_SHADER,T),G=S0(s,s.FRAGMENT_SHADER,F);s.attachShader(_,R),s.attachShader(_,G),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function H(X){if(i.debug.checkShaderErrors){let et=s.getProgramInfoLog(_)||"",$=s.getShaderInfoLog(R)||"",st=s.getShaderInfoLog(G)||"",Y=et.trim(),ht=$.trim(),mt=st.trim(),lt=!0,Pt=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(lt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,R,G);else{let xt=E0(s,R,"vertex"),bt=E0(s,G,"fragment");Ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+X.name+`
Material Type: `+X.type+`

Program Info Log: `+Y+`
`+xt+`
`+bt)}else Y!==""?Pe("WebGLProgram: Program Info Log:",Y):(ht===""||mt==="")&&(Pt=!1);Pt&&(X.diagnostics={runnable:lt,programLog:Y,vertexShader:{log:ht,prefix:D},fragmentShader:{log:mt,prefix:m}})}s.deleteShader(R),s.deleteShader(G),b=new so(s,_),P=vM(s,_)}let b;this.getUniforms=function(){return b===void 0&&H(this),b};let P;this.getAttributes=function(){return P===void 0&&H(this),P};let Z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Z===!1&&(Z=s.getProgramParameter(_,hM)),Z},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=uM++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=G,this}var LM=0,df=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ff(t),e.set(t,n)),n}},ff=class{constructor(t){this.id=LM++,this.code=t,this.usedTimes=0}};function NM(i){return i===Cr||i===_l||i===yl}function DM(i,t,e,n,s,r){let o=new Va,l=new df,u=new Set,h=[],d=new Map,x=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return u.add(b),b===0?"uv":`uv${b}`}function _(b,P,Z,X,et,$){let st=X.fog,Y=et.geometry,ht=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?X.environment:null,mt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,lt=t.get(b.envMap||ht,mt),Pt=p[b.type],xt=n.precision;b.precision!==null&&(xt=n.getMaxPrecision(b.precision),xt!==b.precision&&Pe("WebGLProgram.getParameters:",b.precision,"not supported, using",xt,"instead."));let bt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,St=bt!==void 0?bt.length:0,re=0;Y.morphAttributes.position!==void 0&&(re=1),Y.morphAttributes.normal!==void 0&&(re=2),Y.morphAttributes.color!==void 0&&(re=3);let Ee,yt,Kt,ee;if(Pt){let Xt=ys[Pt];Ee=Xt.vertexShader,yt=Xt.fragmentShader}else{Ee=b.vertexShader,yt=b.fragmentShader;let Xt=l.getVertexShaderStage(b),Rt=l.getFragmentShaderStage(b);l.update(b,Xt,Rt),Kt=Xt.id,ee=Rt.id}let he=i.getRenderTarget(),$t=i.state.buffers.depth.getReversed(),Ft=et.isInstancedMesh===!0,Qt=et.isBatchedMesh===!0,Ct=!!b.map,me=!!b.matcap,De=!!lt,ge=De&&lt.isPMREMTexture===!0,He=!!b.aoMap,Ge=!!b.lightMap,dn=!!b.bumpMap&&b.wireframe===!1,nn=!!b.normalMap,Tn=!!b.displacementMap,An=!!b.emissiveMap,cn=!!b.metalnessMap,Dn=!!b.roughnessMap,Bt=b.anisotropy>0,tt=b.clearcoat>0,qn=b.diffuseRoughness>0,hn=b.dispersion>0,fn=b.retroreflectivity>0,Yt=b.iridescence>0,gn=b.sheen>0,Te=b.transmission>0,Ce=Bt&&!!b.anisotropyMap,C=tt&&!!b.clearcoatMap,S=tt&&!!b.clearcoatNormalMap,ot=tt&&!!b.clearcoatRoughnessMap,Ut=qn&&!!b.diffuseRoughnessMap,ft=Yt&&!!b.iridescenceMap,Nt=Yt&&!!b.iridescenceThicknessMap,zt=gn&&!!b.sheenColorMap,rt=gn&&!!b.sheenRoughnessMap,Mt=!!b.specularMap,Gt=!!b.specularColorMap,K=!!b.specularIntensityMap,wt=Te&&!!b.transmissionMap,vt=Te&&!!b.thicknessMap,Vt=!!b.gradientMap,Ot=!!b.alphaMap,Wt=b.alphaTest>0,ae=!!b.alphaHash,ke=!!b.extensions,It=xs;b.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(It=i.toneMapping);let we=ge?lt.isCompressedCubeTexture?lt.image[0].mipmaps:lt.mipmaps:null,ze={shaderID:Pt,shaderType:b.type,shaderName:b.name,vertexShader:Ee,fragmentShader:yt,defines:b.defines,customVertexShaderID:Kt,customFragmentShaderID:ee,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:xt,batching:Qt,batchingColor:Qt&&et._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&et.instanceColor!==null,instancingMorph:Ft&&et.morphTexture!==null,outputColorSpace:he===null?i.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:$e.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Ct,matcap:me,envMap:De,envMapMode:De&&lt.mapping,envMapPMREM:ge,envMapMaxLod:ge?we.length-1:null,envMapSize:ge?we[0].width:null,aoMap:He,lightMap:Ge,bumpMap:dn,normalMap:nn,displacementMap:Tn,emissiveMap:An,normalMapObjectSpace:nn&&b.normalMapType===Km,normalMapTangentSpace:nn&&b.normalMapType===Xh,packedNormalMap:nn&&b.normalMapType===Xh&&NM(b.normalMap.format),metalnessMap:cn,roughnessMap:Dn,anisotropy:Bt,anisotropyMap:Ce,clearcoat:tt,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:ot,diffuseRoughness:qn,diffuseRoughnessMap:Ut,dispersion:hn,retroreflection:fn,iridescence:Yt,iridescenceMap:ft,iridescenceThicknessMap:Nt,sheen:gn,sheenColorMap:zt,sheenRoughnessMap:rt,specularMap:Mt,specularColorMap:Gt,specularIntensityMap:K,transmission:Te,transmissionMap:wt,thicknessMap:vt,gradientMap:Vt,opaque:b.transparent===!1&&b.blending===Qa&&b.alphaToCoverage===!1,alphaMap:Ot,alphaTest:Wt,alphaHash:ae,combine:b.combine,mapUv:Ct&&g(b.map.channel),aoMapUv:He&&g(b.aoMap.channel),lightMapUv:Ge&&g(b.lightMap.channel),bumpMapUv:dn&&g(b.bumpMap.channel),normalMapUv:nn&&g(b.normalMap.channel),displacementMapUv:Tn&&g(b.displacementMap.channel),emissiveMapUv:An&&g(b.emissiveMap.channel),metalnessMapUv:cn&&g(b.metalnessMap.channel),roughnessMapUv:Dn&&g(b.roughnessMap.channel),anisotropyMapUv:Ce&&g(b.anisotropyMap.channel),clearcoatMapUv:C&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:S&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&g(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ut&&g(b.diffuseRoughnessMap.channel),iridescenceMapUv:ft&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:rt&&g(b.sheenRoughnessMap.channel),specularMapUv:Mt&&g(b.specularMap.channel),specularColorMapUv:Gt&&g(b.specularColorMap.channel),specularIntensityMapUv:K&&g(b.specularIntensityMap.channel),transmissionMapUv:wt&&g(b.transmissionMap.channel),thicknessMapUv:vt&&g(b.thicknessMap.channel),alphaMapUv:Ot&&g(b.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(nn||Bt),vertexNormals:!!Y.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:et.isPoints===!0&&!!Y.attributes.uv&&(Ct||Ot),fog:!!st,useFog:b.fog===!0,fogExp2:!!st&&st.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||Y.attributes.normal===void 0&&nn===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:x,reversedDepthBuffer:$t,skinning:et.isSkinnedMesh===!0,hasPositionAttribute:Y.attributes.position!==void 0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:re,numSunLights:P.sun.length,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numSunLightShadows:P.sunShadowMap.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numLightProbeGrids:$.filter(Xt=>Xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&Z.length>0,shadowMapType:i.shadowMap.type,toneMapping:It,decodeVideoTexture:Ct&&b.map.isVideoTexture===!0&&$e.getTransfer(b.map.colorSpace)===ln,decodeVideoTextureEmissive:An&&b.emissiveMap.isVideoTexture===!0&&$e.getTransfer(b.emissiveMap.colorSpace)===ln,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===zn,flipSided:b.side===ti,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ke&&b.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&b.extensions.multiDraw===!0||Qt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ze.vertexUv1s=u.has(1),ze.vertexUv2s=u.has(2),ze.vertexUv3s=u.has(3),u.clear(),ze}function D(b){let P=[];if(b.shaderID?P.push(b.shaderID):(P.push(b.customVertexShaderID),P.push(b.customFragmentShaderID)),b.defines!==void 0)for(let Z in b.defines)P.push(Z),P.push(b.defines[Z]);return b.isRawShaderMaterial===!1&&(m(P,b),y(P,b),P.push(i.outputColorSpace)),P.push(b.customProgramCacheKey),P.join()}function m(b,P){b.push(P.precision),b.push(P.outputColorSpace),b.push(P.envMapMode),b.push(P.envMapPMREM),b.push(P.envMapMaxLod),b.push(P.envMapSize),b.push(P.mapUv),b.push(P.alphaMapUv),b.push(P.lightMapUv),b.push(P.aoMapUv),b.push(P.bumpMapUv),b.push(P.normalMapUv),b.push(P.displacementMapUv),b.push(P.emissiveMapUv),b.push(P.metalnessMapUv),b.push(P.roughnessMapUv),b.push(P.anisotropyMapUv),b.push(P.clearcoatMapUv),b.push(P.clearcoatNormalMapUv),b.push(P.clearcoatRoughnessMapUv),b.push(P.diffuseRoughnessMapUv),b.push(P.iridescenceMapUv),b.push(P.iridescenceThicknessMapUv),b.push(P.sheenColorMapUv),b.push(P.sheenRoughnessMapUv),b.push(P.specularMapUv),b.push(P.specularColorMapUv),b.push(P.specularIntensityMapUv),b.push(P.transmissionMapUv),b.push(P.thicknessMapUv),b.push(P.combine),b.push(P.fogExp2),b.push(P.sizeAttenuation),b.push(P.morphTargetsCount),b.push(P.numSunLights),b.push(P.numDirLights),b.push(P.numPointLights),b.push(P.numSpotLights),b.push(P.numSpotLightMaps),b.push(P.numHemiLights),b.push(P.numRectAreaLights),b.push(P.numSunLightShadows),b.push(P.numDirLightShadows),b.push(P.numPointLightShadows),b.push(P.numSpotLightShadows),b.push(P.numSpotLightShadowsWithMaps),b.push(P.numLightProbes),b.push(P.numLightProbeGrids),b.push(P.shadowMapType),b.push(P.toneMapping),b.push(P.numClippingPlanes),b.push(P.numClipIntersection),b.push(P.depthPacking)}function y(b,P){o.disableAll(),P.instancing&&o.enable(0),P.instancingColor&&o.enable(1),P.instancingMorph&&o.enable(2),P.matcap&&o.enable(3),P.envMap&&o.enable(4),P.normalMapObjectSpace&&o.enable(5),P.normalMapTangentSpace&&o.enable(6),P.clearcoat&&o.enable(7),P.iridescence&&o.enable(8),P.alphaTest&&o.enable(9),P.vertexColors&&o.enable(10),P.vertexAlphas&&o.enable(11),P.vertexUv1s&&o.enable(12),P.vertexUv2s&&o.enable(13),P.vertexUv3s&&o.enable(14),P.vertexTangents&&o.enable(15),P.anisotropy&&o.enable(16),P.alphaHash&&o.enable(17),P.batching&&o.enable(18),P.dispersion&&o.enable(19),P.retroreflection&&o.enable(24),P.diffuseRoughness&&o.enable(25),P.batchingColor&&o.enable(20),P.gradientMap&&o.enable(21),P.packedNormalMap&&o.enable(22),P.vertexNormals&&o.enable(23),b.push(o.mask),o.disableAll(),P.fog&&o.enable(0),P.useFog&&o.enable(1),P.flatShading&&o.enable(2),P.logarithmicDepthBuffer&&o.enable(3),P.reversedDepthBuffer&&o.enable(4),P.skinning&&o.enable(5),P.morphTargets&&o.enable(6),P.morphNormals&&o.enable(7),P.morphColors&&o.enable(8),P.premultipliedAlpha&&o.enable(9),P.shadowMapEnabled&&o.enable(10),P.doubleSided&&o.enable(11),P.flipSided&&o.enable(12),P.useDepthPacking&&o.enable(13),P.dithering&&o.enable(14),P.transmission&&o.enable(15),P.sheen&&o.enable(16),P.opaque&&o.enable(17),P.pointsUvs&&o.enable(18),P.decodeVideoTexture&&o.enable(19),P.decodeVideoTextureEmissive&&o.enable(20),P.alphaToCoverage&&o.enable(21),P.numLightProbeGrids>0&&o.enable(22),P.hasPositionAttribute&&o.enable(23),b.push(o.mask)}function T(b){let P=p[b.type],Z;if(P){let X=ys[P];Z=h0.clone(X.uniforms)}else Z=b.uniforms;return Z}function F(b,P){let Z=d.get(P);return Z!==void 0?++Z.usedTimes:(Z=new IM(i,P,b,s),h.push(Z),d.set(P,Z)),Z}function R(b){if(--b.usedTimes===0){let P=h.indexOf(b);h[P]=h[h.length-1],h.pop(),d.delete(b.cacheKey),b.destroy()}}function G(b){l.remove(b)}function H(){l.dispose()}return{getParameters:_,getProgramCacheKey:D,getUniforms:T,acquireProgram:F,releaseProgram:R,releaseShaderCache:G,programs:h,dispose:H}}function FM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,u){i.get(o)[l]=u}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function UM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function P0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function I0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(p){let g=0;return p.isInstancedMesh&&(g+=2),p.isSkinnedMesh&&(g+=1),g}function l(p,g,_,D,m,y){let T=i[t];return T===void 0?(T={id:p.id,object:p,geometry:g,material:_,materialVariant:o(p),groupOrder:D,renderOrder:p.renderOrder,z:m,group:y},i[t]=T):(T.id=p.id,T.object=p,T.geometry=g,T.material=_,T.materialVariant=o(p),T.groupOrder=D,T.renderOrder=p.renderOrder,T.z=m,T.group=y),t++,T}function u(p,g,_,D,m,y,T){T.reversedDepth===!0&&(m=-m);let F=l(p,g,_,D,m,y);_.transmission>0?n.push(F):_.transparent===!0?s.push(F):e.push(F)}function h(p,g,_,D,m,y){let T=l(p,g,_,D,m,y);_.transmission>0?n.unshift(T):_.transparent===!0?s.unshift(T):e.unshift(T)}function d(p,g){e.length>1&&e.sort(p||UM),n.length>1&&n.sort(g||P0),s.length>1&&s.sort(g||P0)}function x(){for(let p=t,g=i.length;p<g;p++){let _=i[p];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:u,unshift:h,finish:x,sort:d}}function OM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new I0,i.set(n,[o])):s>=r.length?(o=new I0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function BM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new q,color:new Le};break;case"SpotLight":e={position:new q,direction:new q,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new Le,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":e={color:new Le,position:new q,halfWidth:new q,halfHeight:new q};break}return i[t.id]=e,e}}}function kM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var HM=0;function zM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function GM(i){let t=new BM,e=kM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new q);let s=new q,r=new tn,o=new tn;function l(h){let d=0,x=0,p=0;for(let $=0;$<9;$++)n.probe[$].set(0,0,0);let g=0,_=0,D=0,m=0,y=0,T=0,F=0,R=0,G=0,H=0,b=0,P=0,Z=0,X=0;h.sort(zM);for(let $=0,st=h.length;$<st;$++){let Y=h[$],ht=Y.color,mt=Y.intensity,lt=Y.distance,Pt=null;if(Y.shadow&&Y.shadow.map&&(Y.shadow.map.texture.format===Cr?Pt=Y.shadow.map.texture:Pt=Y.shadow.map.depthTexture||Y.shadow.map.texture),Y.isAmbientLight)d+=ht.r*mt,x+=ht.g*mt,p+=ht.b*mt;else if(Y.isLightProbe){for(let xt=0;xt<9;xt++)n.probe[xt].addScaledVector(Y.sh.coefficients[xt],mt);X++}else if(Y.isSunLight){let xt=t.get(Y);if(xt.color.copy(Y.color).multiplyScalar(Y.intensity),Y.castShadow){let bt=Y.shadow,St=e.get(Y);St.shadowIntensity=bt.intensity,St.shadowBias=bt.bias,St.shadowNormalBias=bt.normalBias,St.shadowRadius=bt.radius,St.shadowMapSize.copy(bt.mapSize).multiply(bt.getFrameExtents()),n.sunShadow[_]=St,n.sunShadowMap[_]=Pt;let re=bt.getViewportCount();for(let Ee=0;Ee<re;Ee++)n.sunShadowMatrix[D+Ee]=bt.getMatrix(Ee),n.sunShadowCascade[D+Ee]=bt._cascadeData[Ee];D+=re,_++}n.sun[g]=xt,g++}else if(Y.isDirectionalLight){let xt=t.get(Y);if(xt.color.copy(Y.color).multiplyScalar(Y.intensity),Y.castShadow){let bt=Y.shadow,St=e.get(Y);St.shadowIntensity=bt.intensity,St.shadowBias=bt.bias,St.shadowNormalBias=bt.normalBias,St.shadowRadius=bt.radius,St.shadowMapSize=bt.mapSize,n.directionalShadow[m]=St,n.directionalShadowMap[m]=Pt,n.directionalShadowMatrix[m]=Y.shadow.matrix,G++}n.directional[m]=xt,m++}else if(Y.isSpotLight){let xt=t.get(Y);xt.position.setFromMatrixPosition(Y.matrixWorld),xt.color.copy(ht).multiplyScalar(mt),xt.distance=lt,xt.coneCos=Math.cos(Y.angle),xt.penumbraCos=Math.cos(Y.angle*(1-Y.penumbra)),xt.decay=Y.decay,n.spot[T]=xt;let bt=Y.shadow;if(Y.map&&(n.spotLightMap[P]=Y.map,P++,bt.updateMatrices(Y),Y.castShadow&&Z++),n.spotLightMatrix[T]=bt.matrix,Y.castShadow){let St=e.get(Y);St.shadowIntensity=bt.intensity,St.shadowBias=bt.bias,St.shadowNormalBias=bt.normalBias,St.shadowRadius=bt.radius,St.shadowMapSize=bt.mapSize,n.spotShadow[T]=St,n.spotShadowMap[T]=Pt,b++}T++}else if(Y.isRectAreaLight){let xt=t.get(Y);xt.color.copy(ht).multiplyScalar(mt),xt.halfWidth.set(Y.width*.5,0,0),xt.halfHeight.set(0,Y.height*.5,0),n.rectArea[F]=xt,F++}else if(Y.isPointLight){let xt=t.get(Y);if(xt.color.copy(Y.color).multiplyScalar(Y.intensity),xt.distance=Y.distance,xt.decay=Y.decay,Y.castShadow){let bt=Y.shadow,St=e.get(Y);St.shadowIntensity=bt.intensity,St.shadowBias=bt.bias,St.shadowNormalBias=bt.normalBias,St.shadowRadius=bt.radius,St.shadowMapSize=bt.mapSize,St.shadowCameraNear=bt.camera.near,St.shadowCameraFar=bt.camera.far,n.pointShadow[y]=St,n.pointShadowMap[y]=Pt,n.pointShadowMatrix[y]=Y.shadow.matrix,H++}n.point[y]=xt,y++}else if(Y.isHemisphereLight){let xt=t.get(Y);xt.skyColor.copy(Y.color).multiplyScalar(mt),xt.groundColor.copy(Y.groundColor).multiplyScalar(mt),n.hemi[R]=xt,R++}}F>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=oe.LTC_FLOAT_1,n.rectAreaLTC2=oe.LTC_FLOAT_2):(n.rectAreaLTC1=oe.LTC_HALF_1,n.rectAreaLTC2=oe.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=x,n.ambient[2]=p;let et=n.hash;(et.sunLength!==g||et.directionalLength!==m||et.pointLength!==y||et.spotLength!==T||et.rectAreaLength!==F||et.hemiLength!==R||et.numSunShadows!==_||et.numDirectionalShadows!==G||et.numPointShadows!==H||et.numSpotShadows!==b||et.numSpotMaps!==P||et.numLightProbes!==X)&&(n.sun.length=g,n.directional.length=m,n.spot.length=T,n.rectArea.length=F,n.point.length=y,n.hemi.length=R,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=D,n.sunShadowCascade.length=D,n.directionalShadow.length=G,n.directionalShadowMap.length=G,n.directionalShadowMatrix.length=G,n.pointShadow.length=H,n.pointShadowMap.length=H,n.pointShadowMatrix.length=H,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+P-Z,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=Z,n.numLightProbes=X,et.sunLength=g,et.directionalLength=m,et.pointLength=y,et.spotLength=T,et.rectAreaLength=F,et.hemiLength=R,et.numSunShadows=_,et.numDirectionalShadows=G,et.numPointShadows=H,et.numSpotShadows=b,et.numSpotMaps=P,et.numLightProbes=X,n.version=HM++)}function u(h,d){let x=0,p=0,g=0,_=0,D=0,m=0,y=d.matrixWorldInverse;for(let T=0,F=h.length;T<F;T++){let R=h[T];if(R.isSunLight){let G=n.sun[x];G.direction.setFromMatrixPosition(R.matrixWorld),G.direction.transformDirection(y),x++}else if(R.isDirectionalLight){let G=n.directional[p];G.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),G.direction.sub(s),G.direction.transformDirection(y),p++}else if(R.isSpotLight){let G=n.spot[_];G.position.setFromMatrixPosition(R.matrixWorld),G.position.applyMatrix4(y),G.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),G.direction.sub(s),G.direction.transformDirection(y),_++}else if(R.isRectAreaLight){let G=n.rectArea[D];G.position.setFromMatrixPosition(R.matrixWorld),G.position.applyMatrix4(y),o.identity(),r.copy(R.matrixWorld),r.premultiply(y),o.extractRotation(r),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),G.halfWidth.applyMatrix4(o),G.halfHeight.applyMatrix4(o),D++}else if(R.isPointLight){let G=n.point[g];G.position.setFromMatrixPosition(R.matrixWorld),G.position.applyMatrix4(y),g++}else if(R.isHemisphereLight){let G=n.hemi[m];G.direction.setFromMatrixPosition(R.matrixWorld),G.direction.transformDirection(y),m++}}}return{setup:l,setupView:u,state:n}}function L0(i){let t=new GM(i),e=[],n=[],s=[];function r(x){d.camera=x,e.length=0,n.length=0,s.length=0}function o(x){x.isLightProbeGrid?s.push(x):e.push(x)}function l(x){n.push(x)}function u(){t.setup(e),s.sort((x,p)=>x.priority-p.priority||x.id-p.id)}function h(x){t.setupView(e,x)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:u,setupLightsView:h,pushLight:o,pushShadow:l}}function VM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),l;return o===void 0?(l=new L0(i),t.set(s,[l])):r>=o.length?(l=new L0(i),o.push(l)):l=o[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var WM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,XM=`uniform sampler2D shadow_pass;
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
}`,qM=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],YM=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],N0=new tn,Ml=new q,of=new q;function ZM(i,t,e){let n=new Mr,s=new ue,r=new ue,o=new En,l=new Ya,u=new Vc,h={},d=e.maxTextureSize,x={[gs]:ti,[ti]:gs,[zn]:zn},p=new Hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:WM,fragmentShader:XM}),g=p.clone();g.defines.HORIZONTAL_PASS=1;let _=new bn;_.setAttribute("position",new mi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let D=new Se(_,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ta;let y=this.type;this.render=function(H,b,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||H.length===0)return;this.type===ih&&(Pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ta);let Z=i.getRenderTarget(),X=i.getActiveCubeFace(),et=i.getActiveMipmapLevel(),$=i.state;$.setBlending(Ks),$.buffers.depth.getReversed()===!0?$.buffers.color.setClear(0,0,0,0):$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let st=y!==this.type;st&&b.traverse(function(Y){Y.material&&(Array.isArray(Y.material)?Y.material.forEach(ht=>ht.needsUpdate=!0):Y.material.needsUpdate=!0)});for(let Y=0,ht=H.length;Y<ht;Y++){let mt=H[Y],lt=mt.shadow;if(lt===void 0){Pe("WebGLShadowMap:",mt,"has no shadow.");continue}if(lt.autoUpdate===!1&&lt.needsUpdate===!1)continue;s.copy(lt.mapSize);let Pt=lt.getFrameExtents();s.multiply(Pt),r.copy(lt.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/Pt.x),s.x=r.x*Pt.x,lt.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/Pt.y),s.y=r.y*Pt.y,lt.mapSize.y=r.y));let xt=i.state.buffers.depth.getReversed();if(lt.camera._reversedDepth=xt,lt.map===null||st===!0){if(lt.map!==null&&(lt.map.depthTexture!==null&&(lt.map.depthTexture.dispose(),lt.map.depthTexture=null),lt.map.dispose()),this.type===ja){if(mt.isPointLight){Pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}lt.map=new Qn(s.x,s.y,{format:Cr,type:Si,minFilter:$n,magFilter:$n,generateMipmaps:!1}),lt.map.texture.name=mt.name+".shadowMap",lt.map.depthTexture=new Ys(s.x,s.y,gi),lt.map.depthTexture.name=mt.name+".shadowMapDepth",lt.map.depthTexture.format=Gs,lt.map.depthTexture.compareFunction=null,lt.map.depthTexture.minFilter=In,lt.map.depthTexture.magFilter=In}else mt.isPointLight?(lt.map=new Sl(s.x),lt.map.depthTexture=new el(s.x,as)):(lt.map=new Qn(s.x,s.y),lt.map.depthTexture=new Ys(s.x,s.y,as)),lt.map.depthTexture.name=mt.name+".shadowMap",lt.map.depthTexture.format=Gs,this.type===ta?(lt.map.depthTexture.compareFunction=xt?Yd:qd,lt.map.depthTexture.minFilter=$n,lt.map.depthTexture.magFilter=$n):(lt.map.depthTexture.compareFunction=null,lt.map.depthTexture.minFilter=In,lt.map.depthTexture.magFilter=In);lt.camera.updateProjectionMatrix()}lt.map.isWebGLCubeRenderTarget!==!0&&(lt.map.width!==s.x||lt.map.height!==s.y)&&lt.map.setSize(s.x,s.y);let bt=lt.map.isWebGLCubeRenderTarget?6:lt.getViewportCount();mt.isPointLight!==!0&&lt.updateMatrices(mt,P);let St=lt.camera.layers.mask&4294967294?lt.camera.layers:P.layers;for(let re=0;re<bt;re++){let Ee=lt.getCamera(re);if(mt.isPointLight){let yt=lt.camera,Kt=lt.matrix,ee=mt.distance||yt.far;ee!==yt.far&&(yt.far=ee,yt.updateProjectionMatrix()),Ml.setFromMatrixPosition(mt.matrixWorld),yt.position.copy(Ml),of.copy(yt.position),of.add(qM[re]),yt.up.copy(YM[re]),yt.lookAt(of),yt.updateMatrixWorld(),Kt.makeTranslation(-Ml.x,-Ml.y,-Ml.z),N0.multiplyMatrices(yt.projectionMatrix,yt.matrixWorldInverse),lt._frustum.setFromProjectionMatrix(N0,yt.coordinateSystem,yt.reversedDepth)}if(lt.map.isWebGLCubeRenderTarget)i.setRenderTarget(lt.map,re),i.clear();else{re===0&&(i.setRenderTarget(lt.map),i.clear());let yt=lt.getViewport(re);o.set(r.x*yt.x,r.y*yt.y,r.x*yt.z,r.y*yt.w),$.viewport(o)}n=lt.getFrustum(re),R(b,P,Ee,mt,St,this.type)}lt.isPointLightShadow!==!0&&this.type===ja&&T(lt,P),lt.needsUpdate=!1}y=this.type,m.needsUpdate=!1,i.setRenderTarget(Z,X,et)};function T(H,b){let P=t.update(D);p.defines.VSM_SAMPLES!==H.blurSamples&&(p.defines.VSM_SAMPLES=H.blurSamples,g.defines.VSM_SAMPLES=H.blurSamples,p.needsUpdate=!0,g.needsUpdate=!0),H.mapPass===null?H.mapPass=new Qn(s.x,s.y,{format:Cr,type:Si}):(H.mapPass.width!==H.map.width||H.mapPass.height!==H.map.height)&&H.mapPass.setSize(H.map.width,H.map.height),p.uniforms.shadow_pass.value=H.map.depthTexture,p.uniforms.resolution.value.set(H.map.width,H.map.height),p.uniforms.radius.value=H.radius,i.setRenderTarget(H.mapPass),i.clear(),i.renderBufferDirect(b,null,P,p,D,null),g.uniforms.shadow_pass.value=H.mapPass.texture,g.uniforms.resolution.value.set(H.map.width,H.map.height),g.uniforms.radius.value=H.radius,i.setRenderTarget(H.map),i.clear(),i.renderBufferDirect(b,null,P,g,D,null)}function F(H,b,P,Z){let X=null,et=P.isPointLight===!0?H.customDistanceMaterial:H.customDepthMaterial;if(et!==void 0)X=et;else if(X=P.isPointLight===!0?u:l,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let $=X.uuid,st=b.uuid,Y=h[$];Y===void 0&&(Y={},h[$]=Y);let ht=Y[st];ht===void 0&&(ht=X.clone(),Y[st]=ht,b.addEventListener("dispose",G)),X=ht}if(X.visible=b.visible,X.wireframe=b.wireframe,Z===ja?X.side=b.shadowSide!==null?b.shadowSide:b.side:X.side=b.shadowSide!==null?b.shadowSide:x[b.side],X.alphaMap=b.alphaMap,X.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,X.map=b.map,X.clipShadows=b.clipShadows,X.clippingPlanes=b.clippingPlanes,X.clipIntersection=b.clipIntersection,X.displacementMap=b.displacementMap,X.displacementScale=b.displacementScale,X.displacementBias=b.displacementBias,X.wireframeLinewidth=b.wireframeLinewidth,X.linewidth=b.linewidth,P.isPointLight===!0&&X.isMeshDistanceMaterial===!0){let $=i.properties.get(X);$.light=P}return X}function R(H,b,P,Z,X,et){if(H.visible===!1)return;if(H.layers.test(X)&&(H.isMesh||H.isLine||H.isPoints)&&(H.castShadow||H.receiveShadow&&et===ja)&&(!H.frustumCulled||H.intersectsFrustum(n))){H.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,H.matrixWorld);let Y=t.update(H),ht=H.material;if(Array.isArray(ht)){let mt=Y.groups;for(let lt=0,Pt=mt.length;lt<Pt;lt++){let xt=mt[lt],bt=ht[xt.materialIndex];if(bt&&bt.visible){let St=F(H,bt,Z,et);H.onBeforeShadow(i,H,b,P,Y,St,xt),i.renderBufferDirect(P,null,Y,St,H,xt),H.onAfterShadow(i,H,b,P,Y,St,xt)}}}else if(ht.visible){let mt=F(H,ht,Z,et);H.onBeforeShadow(i,H,b,P,Y,mt,null),i.renderBufferDirect(P,null,Y,mt,H,null),H.onAfterShadow(i,H,b,P,Y,mt,null)}}let st=H.children;for(let Y=0,ht=st.length;Y<ht;Y++)R(st[Y],b,P,Z,X,et)}function G(H){H.target.removeEventListener("dispose",G);for(let P in h){let Z=h[P],X=H.target.uuid;X in Z&&(Z[X].dispose(),delete Z[X])}}}function KM(i,t){function e(){let K=!1,wt=new En,vt=null,Vt=new En(0,0,0,0);return{setMask:function(Ot){vt!==Ot&&!K&&(i.colorMask(Ot,Ot,Ot,Ot),vt=Ot)},setLocked:function(Ot){K=Ot},setClear:function(Ot,Wt,ae,ke,It){It===!0&&(Ot*=ke,Wt*=ke,ae*=ke),wt.set(Ot,Wt,ae,ke),Vt.equals(wt)===!1&&(i.clearColor(Ot,Wt,ae,ke),Vt.copy(wt))},reset:function(){K=!1,vt=null,Vt.set(-1,0,0,0)}}}function n(){let K=!1,wt=!1,vt=null,Vt=null,Ot=null;return{setReversed:function(Wt){if(wt!==Wt){let ae=t.get("EXT_clip_control");Wt?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT),wt=Wt;let ke=Ot;Ot=null,this.setClear(ke)}},getReversed:function(){return wt},setTest:function(Wt){Wt?$t(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(Wt){vt!==Wt&&!K&&(i.depthMask(Wt),vt=Wt)},setFunc:function(Wt){if(wt&&(Wt=a0[Wt]),Vt!==Wt){switch(Wt){case yc:i.depthFunc(i.NEVER);break;case vc:i.depthFunc(i.ALWAYS);break;case Mc:i.depthFunc(i.LESS);break;case Oa:i.depthFunc(i.LEQUAL);break;case bc:i.depthFunc(i.EQUAL);break;case Sc:i.depthFunc(i.GEQUAL);break;case wc:i.depthFunc(i.GREATER);break;case Ec:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Vt=Wt}},setLocked:function(Wt){K=Wt},setClear:function(Wt){Ot!==Wt&&(Ot=Wt,wt&&(Wt=1-Wt),i.clearDepth(Wt))},reset:function(){K=!1,vt=null,Vt=null,Ot=null,wt=!1}}}function s(){let K=!1,wt=null,vt=null,Vt=null,Ot=null,Wt=null,ae=null,ke=null,It=null;return{setTest:function(we){K||(we?$t(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(we){wt!==we&&!K&&(i.stencilMask(we),wt=we)},setFunc:function(we,ze,Xt){(vt!==we||Vt!==ze||Ot!==Xt)&&(i.stencilFunc(we,ze,Xt),vt=we,Vt=ze,Ot=Xt)},setOp:function(we,ze,Xt){(Wt!==we||ae!==ze||ke!==Xt)&&(i.stencilOp(we,ze,Xt),Wt=we,ae=ze,ke=Xt)},setLocked:function(we){K=we},setClear:function(we){It!==we&&(i.clearStencil(we),It=we)},reset:function(){K=!1,wt=null,vt=null,Vt=null,Ot=null,Wt=null,ae=null,ke=null,It=null}}}let r=new e,o=new n,l=new s,u={},h=new WeakMap,d={},x={},p={},g=new WeakMap,_=[],D=null,m=!1,y=null,T=null,F=null,R=null,G=null,H=null,b=null,P=new Le(0,0,0),Z=0,X=!1,et=null,$=null,st=null,Y=null,ht=null,mt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),lt=!1,Pt=0,xt=i.getParameter(i.VERSION);xt.indexOf("WebGL")!==-1?(Pt=parseFloat(/^WebGL (\d)/.exec(xt)[1]),lt=Pt>=1):xt.indexOf("OpenGL ES")!==-1&&(Pt=parseFloat(/^OpenGL ES (\d)/.exec(xt)[1]),lt=Pt>=2);let bt=null,St={},re=i.getParameter(i.SCISSOR_BOX),Ee=i.getParameter(i.VIEWPORT),yt=new En().fromArray(re),Kt=new En().fromArray(Ee);function ee(K,wt,vt,Vt){let Ot=new Uint8Array(4),Wt=i.createTexture();i.bindTexture(K,Wt),i.texParameteri(K,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(K,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ae=0;ae<vt;ae++)K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?i.texImage3D(wt,0,i.RGBA,1,1,Vt,0,i.RGBA,i.UNSIGNED_BYTE,Ot):i.texImage2D(wt+ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ot);return Wt}let he={};he[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),he[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),he[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),$t(i.DEPTH_TEST),o.setFunc(Oa),dn(!1),nn(Rd),$t(i.CULL_FACE),He(Ks);function $t(K){d[K]!==!0&&(i.enable(K),d[K]=!0)}function Ft(K){d[K]!==!1&&(i.disable(K),d[K]=!1)}function Qt(K,wt){return p[K]!==wt?(i.bindFramebuffer(K,wt),p[K]=wt,K===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=wt),K===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=wt),!0):!1}function Ct(K,wt){let vt=_,Vt=!1;if(K){vt=g.get(wt),vt===void 0&&(vt=[],g.set(wt,vt));let Ot=K.textures;if(vt.length!==Ot.length||vt[0]!==i.COLOR_ATTACHMENT0){for(let Wt=0,ae=Ot.length;Wt<ae;Wt++)vt[Wt]=i.COLOR_ATTACHMENT0+Wt;vt.length=Ot.length,Vt=!0}}else vt[0]!==i.BACK&&(vt[0]=i.BACK,Vt=!0);Vt&&i.drawBuffers(vt)}function me(K){return D!==K?(i.useProgram(K),D=K,!0):!1}let De={[ea]:i.FUNC_ADD,[Cm]:i.FUNC_SUBTRACT,[Pm]:i.FUNC_REVERSE_SUBTRACT};De[Im]=i.MIN,De[Lm]=i.MAX;let ge={[Nm]:i.ZERO,[Rr]:i.ONE,[Dm]:i.SRC_COLOR,[ul]:i.SRC_ALPHA,[Hm]:i.SRC_ALPHA_SATURATE,[Bm]:i.DST_COLOR,[Um]:i.DST_ALPHA,[Fm]:i.ONE_MINUS_SRC_COLOR,[to]:i.ONE_MINUS_SRC_ALPHA,[km]:i.ONE_MINUS_DST_COLOR,[Om]:i.ONE_MINUS_DST_ALPHA,[zm]:i.CONSTANT_COLOR,[Gm]:i.ONE_MINUS_CONSTANT_COLOR,[Vm]:i.CONSTANT_ALPHA,[Wm]:i.ONE_MINUS_CONSTANT_ALPHA};function He(K,wt,vt,Vt,Ot,Wt,ae,ke,It,we){if(K===Ks){m===!0&&(Ft(i.BLEND),m=!1);return}if(m===!1&&($t(i.BLEND),m=!0),K!==sh){if(K!==y||we!==X){if((T!==ea||G!==ea)&&(i.blendEquation(i.FUNC_ADD),T=ea,G=ea),we)switch(K){case Qa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cd:i.blendFunc(i.ONE,i.ONE);break;case Pd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Id:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ne("WebGLState: Invalid blending: ",K);break}else switch(K){case Qa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cd:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Pd:Ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Id:Ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ne("WebGLState: Invalid blending: ",K);break}F=null,R=null,H=null,b=null,P.set(0,0,0),Z=0,y=K,X=we}return}Ot=Ot||wt,Wt=Wt||vt,ae=ae||Vt,(wt!==T||Ot!==G)&&(i.blendEquationSeparate(De[wt],De[Ot]),T=wt,G=Ot),(vt!==F||Vt!==R||Wt!==H||ae!==b)&&(i.blendFuncSeparate(ge[vt],ge[Vt],ge[Wt],ge[ae]),F=vt,R=Vt,H=Wt,b=ae),(ke.equals(P)===!1||It!==Z)&&(i.blendColor(ke.r,ke.g,ke.b,It),P.copy(ke),Z=It),y=K,X=!1}function Ge(K,wt){K.side===zn?Ft(i.CULL_FACE):$t(i.CULL_FACE);let vt=K.side===ti;wt&&(vt=!vt),dn(vt),K.blending===Qa&&K.transparent===!1?He(Ks):He(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),o.setFunc(K.depthFunc),o.setTest(K.depthTest),o.setMask(K.depthWrite),r.setMask(K.colorWrite);let Vt=K.stencilWrite;l.setTest(Vt),Vt&&(l.setMask(K.stencilWriteMask),l.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),l.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),An(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?$t(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function dn(K){et!==K&&(K?i.frontFace(i.CW):i.frontFace(i.CCW),et=K)}function nn(K){K!==Am?($t(i.CULL_FACE),K!==$&&(K===Rd?i.cullFace(i.BACK):K===Rm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),$=K}function Tn(K){K!==st&&(lt&&i.lineWidth(K),st=K)}function An(K,wt,vt){K?($t(i.POLYGON_OFFSET_FILL),(Y!==wt||ht!==vt)&&(Y=wt,ht=vt,o.getReversed()&&(wt=-wt,vt=-vt),i.polygonOffset(wt,vt))):Ft(i.POLYGON_OFFSET_FILL)}function cn(K){K?$t(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function Dn(K){K===void 0&&(K=i.TEXTURE0+mt-1),bt!==K&&(i.activeTexture(K),bt=K)}function Bt(K,wt,vt){vt===void 0&&(bt===null?vt=i.TEXTURE0+mt-1:vt=bt);let Vt=St[vt];Vt===void 0&&(Vt={type:void 0,texture:void 0},St[vt]=Vt),(Vt.type!==K||Vt.texture!==wt)&&(bt!==vt&&(i.activeTexture(vt),bt=vt),i.bindTexture(K,wt||he[K]),Vt.type=K,Vt.texture=wt)}function tt(){let K=St[bt];K!==void 0&&K.type!==void 0&&(i.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function qn(){try{i.compressedTexImage2D(...arguments)}catch(K){Ne("WebGLState:",K)}}function hn(){try{i.compressedTexImage3D(...arguments)}catch(K){Ne("WebGLState:",K)}}function fn(){try{i.texSubImage2D(...arguments)}catch(K){Ne("WebGLState:",K)}}function Yt(){try{i.texSubImage3D(...arguments)}catch(K){Ne("WebGLState:",K)}}function gn(){try{i.compressedTexSubImage2D(...arguments)}catch(K){Ne("WebGLState:",K)}}function Te(){try{i.compressedTexSubImage3D(...arguments)}catch(K){Ne("WebGLState:",K)}}function Ce(){try{i.texStorage2D(...arguments)}catch(K){Ne("WebGLState:",K)}}function C(){try{i.texStorage3D(...arguments)}catch(K){Ne("WebGLState:",K)}}function S(){try{i.texImage2D(...arguments)}catch(K){Ne("WebGLState:",K)}}function ot(){try{i.texImage3D(...arguments)}catch(K){Ne("WebGLState:",K)}}function Ut(K){return x[K]!==void 0?x[K]:i.getParameter(K)}function ft(K,wt){x[K]!==wt&&(i.pixelStorei(K,wt),x[K]=wt)}function Nt(K){yt.equals(K)===!1&&(i.scissor(K.x,K.y,K.z,K.w),yt.copy(K))}function zt(K){Kt.equals(K)===!1&&(i.viewport(K.x,K.y,K.z,K.w),Kt.copy(K))}function rt(K,wt){let vt=h.get(wt);vt===void 0&&(vt=new WeakMap,h.set(wt,vt));let Vt=vt.get(K);Vt===void 0&&(Vt=i.getUniformBlockIndex(wt,K.name),i.uniformBlockBinding(wt,Vt,Vt),vt.set(K,Vt))}function Mt(K,wt,vt){let Ot=h.get(wt).get(K);u[Ot]!==vt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ot,vt),u[Ot]=vt)}function Gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},x={},bt=null,St={},p={},u={},g=new WeakMap,_=[],D=null,m=!1,y=null,T=null,F=null,R=null,G=null,H=null,b=null,P=new Le(0,0,0),Z=0,X=!1,et=null,$=null,st=null,Y=null,ht=null,yt.set(0,0,i.canvas.width,i.canvas.height),Kt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:$t,disable:Ft,bindFramebuffer:Qt,drawBuffers:Ct,useProgram:me,setBlending:He,setMaterial:Ge,setFlipSided:dn,setCullFace:nn,setLineWidth:Tn,setPolygonOffset:An,setScissorTest:cn,activeTexture:Dn,bindTexture:Bt,unbindTexture:tt,compressedTexImage2D:qn,compressedTexImage3D:hn,texImage2D:S,texImage3D:ot,pixelStorei:ft,getParameter:Ut,updateUBOMapping:rt,uniformBlockBinding:Mt,texStorage2D:Ce,texStorage3D:C,texSubImage2D:fn,texSubImage3D:Yt,compressedTexSubImage2D:gn,compressedTexSubImage3D:Te,scissor:Nt,viewport:zt,reset:Gt}}function JM(i,t,e,n,s,r,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ue,d=new WeakMap,x=new Set,p,g=new WeakMap,_=new Set,D=new FinalizationRegistry(C=>_.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(C,S){return m?new OffscreenCanvas(C,S):Zo("canvas")}function T(C,S,ot){let Ut=1,ft=Ce(C);if((ft.width>ot||ft.height>ot)&&(Ut=ot/Math.max(ft.width,ft.height)),Ut<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Nt=Math.floor(Ut*ft.width),zt=Math.floor(Ut*ft.height);p===void 0&&(p=y(Nt,zt));let rt=S?y(Nt,zt):p;return rt.width=Nt,rt.height=zt,rt.getContext("2d").drawImage(C,0,0,Nt,zt),Pe("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+Nt+"x"+zt+")."),rt}else return"data"in C&&Pe("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),C;return C}function F(C){return C.generateMipmaps}function R(C){i.generateMipmap(C)}function G(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function H(C,S,ot,Ut,ft,Nt=!1){if(C!==null){if(i[C]!==void 0)return i[C];Pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let zt;Ut&&(zt=t.get("EXT_texture_norm16"),zt||Pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let rt=S;if(S===i.RED&&(ot===i.FLOAT&&(rt=i.R32F),ot===i.HALF_FLOAT&&(rt=i.R16F),ot===i.UNSIGNED_BYTE&&(rt=i.R8),ot===i.UNSIGNED_SHORT&&zt&&(rt=zt.R16_EXT),ot===i.SHORT&&zt&&(rt=zt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(ot===i.UNSIGNED_BYTE&&(rt=i.R8UI),ot===i.UNSIGNED_SHORT&&(rt=i.R16UI),ot===i.UNSIGNED_INT&&(rt=i.R32UI),ot===i.BYTE&&(rt=i.R8I),ot===i.SHORT&&(rt=i.R16I),ot===i.INT&&(rt=i.R32I)),S===i.RG&&(ot===i.FLOAT&&(rt=i.RG32F),ot===i.HALF_FLOAT&&(rt=i.RG16F),ot===i.UNSIGNED_BYTE&&(rt=i.RG8),ot===i.UNSIGNED_SHORT&&zt&&(rt=zt.RG16_EXT),ot===i.SHORT&&zt&&(rt=zt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(ot===i.UNSIGNED_BYTE&&(rt=i.RG8UI),ot===i.UNSIGNED_SHORT&&(rt=i.RG16UI),ot===i.UNSIGNED_INT&&(rt=i.RG32UI),ot===i.BYTE&&(rt=i.RG8I),ot===i.SHORT&&(rt=i.RG16I),ot===i.INT&&(rt=i.RG32I)),S===i.RGB_INTEGER&&(ot===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),ot===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),ot===i.UNSIGNED_INT&&(rt=i.RGB32UI),ot===i.BYTE&&(rt=i.RGB8I),ot===i.SHORT&&(rt=i.RGB16I),ot===i.INT&&(rt=i.RGB32I)),S===i.RGBA_INTEGER&&(ot===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),ot===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),ot===i.UNSIGNED_INT&&(rt=i.RGBA32UI),ot===i.BYTE&&(rt=i.RGBA8I),ot===i.SHORT&&(rt=i.RGBA16I),ot===i.INT&&(rt=i.RGBA32I)),S===i.RGB&&(ot===i.UNSIGNED_SHORT&&zt&&(rt=zt.RGB16_EXT),ot===i.SHORT&&zt&&(rt=zt.RGB16_SNORM_EXT),ot===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),ot===i.UNSIGNED_INT_10F_11F_11F_REV&&(rt=i.R11F_G11F_B10F)),S===i.RGBA){let Mt=Nt?Yo:$e.getTransfer(ft);ot===i.FLOAT&&(rt=i.RGBA32F),ot===i.HALF_FLOAT&&(rt=i.RGBA16F),ot===i.UNSIGNED_BYTE&&(rt=Mt===ln?i.SRGB8_ALPHA8:i.RGBA8),ot===i.UNSIGNED_SHORT&&zt&&(rt=zt.RGBA16_EXT),ot===i.SHORT&&zt&&(rt=zt.RGBA16_SNORM_EXT),ot===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),ot===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function b(C,S){let ot;return C?S===null||S===as||S===ia?ot=i.DEPTH24_STENCIL8:S===gi?ot=i.DEPTH32F_STENCIL8:S===no&&(ot=i.DEPTH24_STENCIL8,Pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===as||S===ia?ot=i.DEPTH_COMPONENT24:S===gi?ot=i.DEPTH_COMPONENT32F:S===no&&(ot=i.DEPTH_COMPONENT16),ot}function P(C,S){return F(C)===!0||C.isFramebufferTexture&&C.minFilter!==In&&C.minFilter!==$n?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function Z(C){let S=new WeakRef(C);n.get(C).__ref=S,_.add(S),D.register(C,S,S)}function X(C){let S=n.get(C).__ref;S!==void 0&&(_.delete(S),D.unregister(S))}function et(C){st(C.target)}function $(C){Y(C.target)}function st(C){C.removeEventListener("dispose",et),X(C),mt(C),C.isVideoTexture&&d.delete(C),C.isHTMLTexture&&x.delete(C)}function Y(C){C.removeEventListener("dispose",$),X(C),Pt(C)}function ht(){for(let C of _){let S=C.deref();S!==void 0&&(S.isRenderTarget===!0?Y(S):st(S))}_.clear(),x.clear()}function mt(C){let S=n.get(C);if(S.__webglInit===void 0)return;let ot=C.source,Ut=g.get(ot);if(Ut){let ft=Ut[S.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&lt(C),Object.keys(Ut).length===0&&g.delete(ot)}n.remove(C)}function lt(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let ot=C.source,Ut=g.get(ot);delete Ut[S.__cacheKey],o.memory.textures--}function Pt(C){let S=n.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();let ot=C.depthTexture;if(ot&&ot.renderTarget===C&&st(ot),C.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(S.__webglFramebuffer[ft]))for(let Nt=0;Nt<S.__webglFramebuffer[ft].length;Nt++)i.deleteFramebuffer(S.__webglFramebuffer[ft][Nt]);else i.deleteFramebuffer(S.__webglFramebuffer[ft]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ft])}else{if(Array.isArray(S.__webglFramebuffer))for(let ft=0;ft<S.__webglFramebuffer.length;ft++)i.deleteFramebuffer(S.__webglFramebuffer[ft]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ft=0;ft<S.__webglColorRenderbuffer.length;ft++)S.__webglColorRenderbuffer[ft]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ft]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let Ut=C.textures;for(let ft=0,Nt=Ut.length;ft<Nt;ft++){let zt=n.get(Ut[ft]);zt.__webglTexture&&(i.deleteTexture(zt.__webglTexture),o.memory.textures--),n.remove(Ut[ft])}n.remove(C)}let xt=0;function bt(){xt=0}function St(){return xt}function re(C){xt=C}function Ee(){let C=xt;return C>=s.maxTextures&&Pe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),xt+=1,C}function yt(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function Kt(C,S){let ot=n.get(C);if(C.isVideoTexture&&gn(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&ot.__version!==C.version){let Ut=C.image;if(Ut===null)Pe("WebGLRenderer: Texture marked for update but no image data found.");else if(Ut.complete===!1)Pe("WebGLRenderer: Texture marked for update but image is incomplete");else{Ge(ot,C,S);return}}else C.isExternalTexture&&(ot.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture,i.TEXTURE0+S)}function ee(C,S){let ot=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&ot.__version!==C.version){Ge(ot,C,S);return}else C.isExternalTexture&&(ot.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,ot.__webglTexture,i.TEXTURE0+S)}function he(C,S){let ot=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&ot.__version!==C.version){Ge(ot,C,S);return}e.bindTexture(i.TEXTURE_3D,ot.__webglTexture,i.TEXTURE0+S)}function $t(C,S){let ot=n.get(C);if(C.version>0&&ot.__version!==C.version){dn(ot,C,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture,i.TEXTURE0+S)}let Ft={[Ba]:i.REPEAT,[ps]:i.CLAMP_TO_EDGE,[Tc]:i.MIRRORED_REPEAT},Qt={[In]:i.NEAREST,[Ym]:i.NEAREST_MIPMAP_NEAREST,[fl]:i.NEAREST_MIPMAP_LINEAR,[$n]:i.LINEAR,[oh]:i.LINEAR_MIPMAP_NEAREST,[Js]:i.LINEAR_MIPMAP_LINEAR},Ct={[$m]:i.NEVER,[Zd]:i.ALWAYS,[jm]:i.LESS,[qd]:i.LEQUAL,[Qm]:i.EQUAL,[Yd]:i.GEQUAL,[t0]:i.GREATER,[e0]:i.NOTEQUAL};function me(C,S){if(S.type===gi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===$n||S.magFilter===oh||S.magFilter===fl||S.magFilter===Js||S.minFilter===$n||S.minFilter===oh||S.minFilter===fl||S.minFilter===Js)&&Pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Ft[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Ft[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Ft[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Qt[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Qt[S.minFilter]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Ct[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===In||S.minFilter!==fl&&S.minFilter!==Js||S.type===gi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let ot=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function De(C,S){let ot=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",et),Z(S));let Ut=S.source,ft=g.get(Ut);ft===void 0&&(ft={},g.set(Ut,ft));let Nt=yt(S);if(Nt!==C.__cacheKey){ft[Nt]===void 0&&(ft[Nt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ot=!0),ft[Nt].usedTimes++;let zt=ft[C.__cacheKey];zt!==void 0&&(ft[C.__cacheKey].usedTimes--,zt.usedTimes===0&&lt(S)),C.__cacheKey=Nt,C.__webglTexture=ft[Nt].texture}return ot}function ge(C,S,ot){return Math.floor(Math.floor(C/ot)/S)}function He(C,S,ot,Ut){let Nt=C.updateRanges;if(Nt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,ot,Ut,S.data);else{Nt.sort((K,wt)=>K.start-wt.start);let zt=0;for(let K=1;K<Nt.length;K++){let wt=Nt[zt],vt=Nt[K],Vt=wt.start+wt.count,Ot=ge(vt.start,S.width,4),Wt=ge(wt.start,S.width,4);vt.start<=Vt+1&&Ot===Wt&&ge(vt.start+vt.count-1,S.width,4)===Ot?wt.count=Math.max(wt.count,vt.start+vt.count-wt.start):(++zt,Nt[zt]=vt)}Nt.length=zt+1;let rt=e.getParameter(i.UNPACK_ROW_LENGTH),Mt=e.getParameter(i.UNPACK_SKIP_PIXELS),Gt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let K=0,wt=Nt.length;K<wt;K++){let vt=Nt[K],Vt=Math.floor(vt.start/4),Ot=Math.ceil(vt.count/4),Wt=Vt%S.width,ae=Math.floor(Vt/S.width),ke=Ot,It=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,ae),e.texSubImage2D(i.TEXTURE_2D,0,Wt,ae,ke,It,ot,Ut,S.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,rt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Gt)}}function Ge(C,S,ot){let Ut=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Ut=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Ut=i.TEXTURE_3D);let ft=De(C,S),Nt=S.source;e.bindTexture(Ut,C.__webglTexture,i.TEXTURE0+ot);let zt=n.get(Nt);if(Nt.version!==zt.__version||ft===!0){if(e.activeTexture(i.TEXTURE0+ot),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let It=$e.getPrimaries($e.workingColorSpace),we=S.colorSpace===js?null:$e.getPrimaries(S.colorSpace),ze=S.colorSpace===js||It===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let Mt=T(S.image,!1,s.maxTextureSize);Mt=Te(S,Mt);let Gt=r.convert(S.format,S.colorSpace),K=r.convert(S.type),wt=H(S.internalFormat,Gt,K,S.normalized,S.colorSpace,S.isVideoTexture);me(Ut,S);let vt,Vt=S.mipmaps,Ot=S.isVideoTexture!==!0,Wt=zt.__version===void 0||ft===!0,ae=Nt.dataReady,ke=P(S,Mt);if(S.isDepthTexture)wt=b(S.format===$s,S.type),Wt&&(Ot?e.texStorage2D(i.TEXTURE_2D,1,wt,Mt.width,Mt.height):e.texImage2D(i.TEXTURE_2D,0,wt,Mt.width,Mt.height,0,Gt,K,null));else if(S.isDataTexture)if(Vt.length>0){Ot&&Wt&&e.texStorage2D(i.TEXTURE_2D,ke,wt,Vt[0].width,Vt[0].height);for(let It=0,we=Vt.length;It<we;It++)vt=Vt[It],Ot?ae&&e.texSubImage2D(i.TEXTURE_2D,It,0,0,vt.width,vt.height,Gt,K,vt.data):e.texImage2D(i.TEXTURE_2D,It,wt,vt.width,vt.height,0,Gt,K,vt.data);S.generateMipmaps=!1}else Ot?(Wt&&e.texStorage2D(i.TEXTURE_2D,ke,wt,Mt.width,Mt.height),ae&&He(S,Mt,Gt,K)):e.texImage2D(i.TEXTURE_2D,0,wt,Mt.width,Mt.height,0,Gt,K,Mt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ot&&Wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ke,wt,Vt[0].width,Vt[0].height,Mt.depth);for(let It=0,we=Vt.length;It<we;It++)if(vt=Vt[It],S.format!==Di)if(Gt!==null)if(Ot){if(ae)if(S.layerUpdates.size>0){let ze=rf(vt.width,vt.height,S.format,S.type);for(let Xt of S.layerUpdates){let Rt=vt.data.subarray(Xt*ze/vt.data.BYTES_PER_ELEMENT,(Xt+1)*ze/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,It,0,0,Xt,vt.width,vt.height,1,Gt,Rt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,It,0,0,0,vt.width,vt.height,Mt.depth,Gt,vt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,It,wt,vt.width,vt.height,Mt.depth,0,vt.data,0,0);else Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?ae&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,It,0,0,0,vt.width,vt.height,Mt.depth,Gt,K,vt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,It,wt,vt.width,vt.height,Mt.depth,0,Gt,K,vt.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Ot&&Wt&&e.texStorage2D(i.TEXTURE_2D,ke,wt,Vt[0].width,Vt[0].height);for(let It=0,we=Vt.length;It<we;It++)vt=Vt[It],S.format!==Di?Gt!==null?Ot?ae&&e.compressedTexSubImage2D(i.TEXTURE_2D,It,0,0,vt.width,vt.height,Gt,vt.data):e.compressedTexImage2D(i.TEXTURE_2D,It,wt,vt.width,vt.height,0,vt.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?ae&&e.texSubImage2D(i.TEXTURE_2D,It,0,0,vt.width,vt.height,Gt,K,vt.data):e.texImage2D(i.TEXTURE_2D,It,wt,vt.width,vt.height,0,Gt,K,vt.data)}else if(S.isDataArrayTexture)if(Ot){if(Wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ke,wt,Mt.width,Mt.height,Mt.depth),ae)if(S.layerUpdates.size>0){let It=rf(Mt.width,Mt.height,S.format,S.type);for(let we of S.layerUpdates){let ze=Mt.data.subarray(we*It/Mt.data.BYTES_PER_ELEMENT,(we+1)*It/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,we,Mt.width,Mt.height,1,Gt,K,ze)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Gt,K,Mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,wt,Mt.width,Mt.height,Mt.depth,0,Gt,K,Mt.data);else if(S.isData3DTexture)Ot?(Wt&&e.texStorage3D(i.TEXTURE_3D,ke,wt,Mt.width,Mt.height,Mt.depth),ae&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Gt,K,Mt.data)):e.texImage3D(i.TEXTURE_3D,0,wt,Mt.width,Mt.height,Mt.depth,0,Gt,K,Mt.data);else if(S.isFramebufferTexture){if(Wt)if(Ot)e.texStorage2D(i.TEXTURE_2D,ke,wt,Mt.width,Mt.height);else{let It=Mt.width,we=Mt.height;for(let ze=0;ze<ke;ze++)e.texImage2D(i.TEXTURE_2D,ze,wt,It,we,0,Gt,K,null),It>>=1,we>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let It=i.canvas;if(It.hasAttribute("layoutsubtree")||It.setAttribute("layoutsubtree","true"),Mt.parentNode!==It){It.appendChild(Mt),x.add(S),It.onpaint=we=>{let ze=we.changedElements;for(let Xt of x)ze.includes(Xt.image)&&(Xt.needsUpdate=!0)},It.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Mt);else{let ze=i.RGBA,Xt=i.RGBA,Rt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ze,Xt,Rt,Mt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Vt.length>0){if(Ot&&Wt){let It=Ce(Vt[0]);e.texStorage2D(i.TEXTURE_2D,ke,wt,It.width,It.height)}for(let It=0,we=Vt.length;It<we;It++)vt=Vt[It],Ot?ae&&e.texSubImage2D(i.TEXTURE_2D,It,0,0,Gt,K,vt):e.texImage2D(i.TEXTURE_2D,It,wt,Gt,K,vt);S.generateMipmaps=!1}else if(Ot){if(Wt){let It=Ce(Mt);e.texStorage2D(i.TEXTURE_2D,ke,wt,It.width,It.height)}ae&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Gt,K,Mt)}else e.texImage2D(i.TEXTURE_2D,0,wt,Gt,K,Mt);F(S)&&S.mipmapsAutoUpdate===!0&&R(Ut),zt.__version=Nt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function dn(C,S,ot){if(S.image.length!==6)return;let Ut=De(C,S),ft=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+ot);let Nt=n.get(ft);if(ft.version!==Nt.__version||Ut===!0){e.activeTexture(i.TEXTURE0+ot);let zt=$e.getPrimaries($e.workingColorSpace),rt=S.colorSpace===js?null:$e.getPrimaries(S.colorSpace),Mt=S.colorSpace===js||zt===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let Gt=S.isCompressedTexture||S.image[0].isCompressedTexture,K=S.image[0]&&S.image[0].isDataTexture,wt=[];for(let Xt=0;Xt<6;Xt++)!Gt&&!K?wt[Xt]=T(S.image[Xt],!0,s.maxCubemapSize):wt[Xt]=K?S.image[Xt].image:S.image[Xt],wt[Xt]=Te(S,wt[Xt]);let vt=wt[0],Vt=r.convert(S.format,S.colorSpace),Ot=r.convert(S.type),Wt=H(S.internalFormat,Vt,Ot,S.normalized,S.colorSpace),ae=S.isVideoTexture!==!0,ke=Nt.__version===void 0||Ut===!0,It=ft.dataReady,we=P(S,vt);me(i.TEXTURE_CUBE_MAP,S);let ze;if(S.isDepthTexture){if(Wt=b(S.format===$s,S.type),ke)if(ae)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Wt,vt.width,vt.height);else for(let Xt=0;Xt<6;Xt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,Wt,vt.width,vt.height,0,Vt,Ot,null)}else if(Gt){ae&&ke&&e.texStorage2D(i.TEXTURE_CUBE_MAP,we,Wt,vt.width,vt.height);for(let Xt=0;Xt<6;Xt++){ze=wt[Xt].mipmaps;for(let Rt=0;Rt<ze.length;Rt++){let ve=ze[Rt];S.format!==Di?Vt!==null?ae?It&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Rt,0,0,ve.width,ve.height,Vt,ve.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Rt,Wt,ve.width,ve.height,0,ve.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ae?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Rt,0,0,ve.width,ve.height,Vt,Ot,ve.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Rt,Wt,ve.width,ve.height,0,Vt,Ot,ve.data)}}}else{if(ze=S.mipmaps,ae&&ke){ze.length>0&&we++;let Xt=Ce(wt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,we,Wt,Xt.width,Xt.height)}for(let Xt=0;Xt<6;Xt++)if(K){ae?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,0,0,wt[Xt].width,wt[Xt].height,Vt,Ot,wt[Xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,Wt,wt[Xt].width,wt[Xt].height,0,Vt,Ot,wt[Xt].data);for(let Rt=0;Rt<ze.length;Rt++){let Ye=ze[Rt].image[Xt].image;ae?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Rt+1,0,0,Ye.width,Ye.height,Vt,Ot,Ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Rt+1,Wt,Ye.width,Ye.height,0,Vt,Ot,Ye.data)}}else{ae?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,0,0,Vt,Ot,wt[Xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,Wt,Vt,Ot,wt[Xt]);for(let Rt=0;Rt<ze.length;Rt++){let ve=ze[Rt];ae?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Rt+1,0,0,Vt,Ot,ve.image[Xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Rt+1,Wt,Vt,Ot,ve.image[Xt])}}}F(S)&&S.mipmapsAutoUpdate===!0&&R(i.TEXTURE_CUBE_MAP),Nt.__version=ft.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function nn(C,S,ot,Ut,ft,Nt){let zt=r.convert(ot.format,ot.colorSpace),rt=r.convert(ot.type),Mt=H(ot.internalFormat,zt,rt,ot.normalized,ot.colorSpace),Gt=n.get(S),K=n.get(ot);if(K.__renderTarget=S,!Gt.__hasExternalTextures){let wt=Math.max(1,S.width>>Nt),vt=Math.max(1,S.height>>Nt);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,Nt,Mt,wt,vt,S.depth,0,zt,rt,null):e.texImage2D(ft,Nt,Mt,wt,vt,0,zt,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Yt(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ut,ft,K.__webglTexture,0,fn(S)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ut,ft,K.__webglTexture,Nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tn(C,S,ot){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){let Ut=S.depthTexture,ft=Ut&&Ut.isDepthTexture?Ut.type:null,Nt=b(S.stencilBuffer,ft),zt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Yt(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fn(S),Nt,S.width,S.height):ot?i.renderbufferStorageMultisample(i.RENDERBUFFER,fn(S),Nt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Nt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,zt,i.RENDERBUFFER,C)}else{let Ut=S.textures;for(let ft=0;ft<Ut.length;ft++){let Nt=Ut[ft],zt=r.convert(Nt.format,Nt.colorSpace),rt=r.convert(Nt.type),Mt=H(Nt.internalFormat,zt,rt,Nt.normalized,Nt.colorSpace);Yt(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fn(S),Mt,S.width,S.height):ot?i.renderbufferStorageMultisample(i.RENDERBUFFER,fn(S),Mt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function An(C,S,ot){let Ut=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ft=n.get(S.depthTexture);ft.__renderTarget=S;let Nt=Ut?S.depthTexture.image[0]:S.depthTexture.image;(!ft.__webglTexture||Nt.width!==S.width||Nt.height!==S.height)&&(Nt.width=S.width,Nt.height=S.height,S.depthTexture.needsUpdate=!0),Ut?$t(S.depthTexture,0):Kt(S.depthTexture,0);let zt=ft.__webglTexture,rt=fn(S),Mt=Ut?i.TEXTURE_CUBE_MAP_POSITIVE_X+ot:i.TEXTURE_2D,Gt=S.depthTexture.format===$s?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Gs)Yt(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Gt,Mt,zt,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,Gt,Mt,zt,0);else if(S.depthTexture.format===$s)Yt(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Gt,Mt,zt,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,Gt,Mt,zt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function cn(C){let S=n.get(C),ot=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let Ut=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Ut){let ft=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Ut.removeEventListener("dispose",ft)};Ut.addEventListener("dispose",ft),S.__depthDisposeCallback=ft}S.__boundDepthTexture=Ut}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(ot)for(let Ut=0;Ut<6;Ut++)An(S.__webglFramebuffer[Ut],C,Ut);else C.texture.mipmaps.length>0?An(S.__webglFramebuffer[0],C,0):An(S.__webglFramebuffer,C,0);else if(ot){S.__webglDepthbuffer=[];for(let Ut=0;Ut<6;Ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Ut]),S.__webglDepthbuffer[Ut]===void 0)S.__webglDepthbuffer[Ut]=i.createRenderbuffer(),Tn(S.__webglDepthbuffer[Ut],C,!1);else{let ft=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=S.__webglDepthbuffer[Ut];i.bindRenderbuffer(i.RENDERBUFFER,Nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,Nt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Tn(S.__webglDepthbuffer,C,!1);else{let ft=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,Nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dn(C,S,ot){let Ut=n.get(C);S!==void 0&&nn(Ut.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ot!==void 0&&cn(C)}function Bt(C){let S=C.texture,ot=n.get(C),Ut=n.get(S);C.addEventListener("dispose",$),Z(C);let ft=C.textures,Nt=C.isWebGLCubeRenderTarget===!0,zt=ft.length>1;if(zt||(Ut.__webglTexture===void 0&&(Ut.__webglTexture=i.createTexture()),Ut.__version=S.version,o.memory.textures++),Nt){ot.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(S.mipmaps.length>0){ot.__webglFramebuffer[rt]=[];for(let Mt=0;Mt<S.mipmaps.length;Mt++)ot.__webglFramebuffer[rt][Mt]=i.createFramebuffer()}else ot.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(S.mipmaps.length>0){ot.__webglFramebuffer=[];for(let rt=0;rt<S.mipmaps.length;rt++)ot.__webglFramebuffer[rt]=i.createFramebuffer()}else ot.__webglFramebuffer=i.createFramebuffer();if(zt)for(let rt=0,Mt=ft.length;rt<Mt;rt++){let Gt=n.get(ft[rt]);Gt.__webglTexture===void 0&&(Gt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&Yt(C)===!1){ot.__webglMultisampledFramebuffer=i.createFramebuffer(),ot.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let rt=0;rt<ft.length;rt++){let Mt=ft[rt];ot.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ot.__webglColorRenderbuffer[rt]);let Gt=r.convert(Mt.format,Mt.colorSpace),K=r.convert(Mt.type),wt=H(Mt.internalFormat,Gt,K,Mt.normalized,Mt.colorSpace,C.isXRRenderTarget===!0),vt=fn(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,wt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,ot.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(ot.__webglDepthRenderbuffer=i.createRenderbuffer(),Tn(ot.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Nt){e.bindTexture(i.TEXTURE_CUBE_MAP,Ut.__webglTexture),me(i.TEXTURE_CUBE_MAP,S);for(let rt=0;rt<6;rt++)if(S.mipmaps.length>0)for(let Mt=0;Mt<S.mipmaps.length;Mt++)nn(ot.__webglFramebuffer[rt][Mt],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Mt);else nn(ot.__webglFramebuffer[rt],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);F(S)?R(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(zt){for(let rt=0,Mt=ft.length;rt<Mt;rt++){let Gt=ft[rt],K=n.get(Gt),wt=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(wt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(wt,K.__webglTexture),me(wt,Gt),nn(ot.__webglFramebuffer,C,Gt,i.COLOR_ATTACHMENT0+rt,wt,0),F(Gt)&&R(wt)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(rt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,Ut.__webglTexture),me(rt,S),S.mipmaps.length>0)for(let Mt=0;Mt<S.mipmaps.length;Mt++)nn(ot.__webglFramebuffer[Mt],C,S,i.COLOR_ATTACHMENT0,rt,Mt);else nn(ot.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,rt,0);F(S)?R(rt):S.mipmaps.length>0&&i.texParameteri(rt,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&cn(C)}function tt(C){let S=C.textures;for(let ot=0,Ut=S.length;ot<Ut;ot++){let ft=S[ot];if(F(ft)&&ft.mipmapsAutoUpdate===!0){let Nt=G(C),zt=n.get(ft).__webglTexture;e.bindTexture(Nt,zt),R(Nt),e.unbindTexture()}}}let qn=[];function hn(C){if(C.samples>0){if(Yt(C)===!1){let S=C.textures,ot=C.width,Ut=C.height,ft=i.COLOR_BUFFER_BIT,Nt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=n.get(C),rt=S.length>1;if(rt)for(let Gt=0;Gt<S.length;Gt++)e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Gt=0;Gt<S.length;Gt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,zt.__webglColorRenderbuffer[Gt]);let K=n.get(S[Gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,K,0)}i.blitFramebuffer(0,0,ot,Ut,0,0,ot,Ut,ft,i.NEAREST),u===!0&&(qn.length=0,qn.push(i.COLOR_ATTACHMENT0+Gt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&qn.push(Nt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let Gt=0;Gt<S.length;Gt++){e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Gt,i.RENDERBUFFER,zt.__webglColorRenderbuffer[Gt]);let K=n.get(S[Gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Gt,i.TEXTURE_2D,K,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&u){let S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function fn(C){return Math.min(s.maxSamples,C.samples)}function Yt(C){let S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function gn(C){let S=o.render.frame;d.get(C)!==S&&(d.set(C,S),C.update())}function Te(C,S){let ot=C.colorSpace,Ut=C.format,ft=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||ot!==qo&&ot!==js&&($e.getTransfer(ot)===ln?(Ut!==Di||ft!==bi)&&Pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ne("WebGLTextures: Unsupported texture color space:",ot)),S}function Ce(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=Ee,this.resetTextureUnits=bt,this.getTextureUnits=St,this.setTextureUnits=re,this.setTexture2D=Kt,this.setTexture2DArray=ee,this.setTexture3D=he,this.setTextureCube=$t,this.rebindTextures=Dn,this.setupRenderTarget=Bt,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=hn,this.setupDepthRenderbuffer=cn,this.setupFrameBufferTexture=nn,this.useMultisampledRTT=Yt,this.dispose=ht}function $M(i,t){function e(n,s=js){let r,o=$e.getTransfer(s);if(n===bi)return i.UNSIGNED_BYTE;if(n===ch)return i.UNSIGNED_SHORT_4_4_4_4;if(n===hh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Gd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hd)return i.BYTE;if(n===zd)return i.SHORT;if(n===no)return i.UNSIGNED_SHORT;if(n===lh)return i.INT;if(n===as)return i.UNSIGNED_INT;if(n===gi)return i.FLOAT;if(n===Si)return i.HALF_FLOAT;if(n===Wd)return i.ALPHA;if(n===Xd)return i.RGB;if(n===Di)return i.RGBA;if(n===Gs)return i.DEPTH_COMPONENT;if(n===$s)return i.DEPTH_STENCIL;if(n===uh)return i.RED;if(n===dh)return i.RED_INTEGER;if(n===Cr)return i.RG;if(n===fh)return i.RG_INTEGER;if(n===ph)return i.RGBA_INTEGER;if(n===pl||n===ml||n===gl||n===xl)if(o===ln)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===gl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ml)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===gl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===mh||n===gh||n===xh||n===_h)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===mh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_h)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yh||n===vh||n===Mh||n===bh||n===Sh||n===_l||n===wh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yh||n===vh)return o===ln?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Mh)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===bh)return r.COMPRESSED_R11_EAC;if(n===Sh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===_l)return r.COMPRESSED_RG11_EAC;if(n===wh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Eh||n===Th||n===Ah||n===Rh||n===Ch||n===Ph||n===Ih||n===Lh||n===Nh||n===Dh||n===Fh||n===Uh||n===Oh||n===Bh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Eh)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Th)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ah)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rh)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ch)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ph)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ih)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lh)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nh)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dh)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fh)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Uh)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oh)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bh)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kh||n===Hh||n===zh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===kh)return o===ln?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gh||n===Vh||n===yl||n===Wh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Gh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ia?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var jM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,QM=`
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

}`,pf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new nl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Hi({vertexShader:jM,fragmentShader:QM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Se(new Zs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mf=class extends is{constructor(t,e){super();let n=this,s=null,r=1,o=null,l="local-floor",u=1,h=null,d=null,x=null,p=null,g=null,_=null,D=typeof XRWebGLBinding<"u",m=new pf,y={},T=e.getContextAttributes(),F=null,R=null,G=[],H=[],b=new ue,P=null,Z=null,X=new pi;X.viewport=new En;let et=new pi;et.viewport=new En;let $=[X,et],st=new eh,Y=null,ht=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(yt){let Kt=G[yt];return Kt===void 0&&(Kt=new Wa,G[yt]=Kt),Kt.getTargetRaySpace()},this.getControllerGrip=function(yt){let Kt=G[yt];return Kt===void 0&&(Kt=new Wa,G[yt]=Kt),Kt.getGripSpace()},this.getHand=function(yt){let Kt=G[yt];return Kt===void 0&&(Kt=new Wa,G[yt]=Kt),Kt.getHandSpace()};function mt(yt){let Kt=H.indexOf(yt.inputSource);if(Kt===-1)return;let ee=G[Kt];ee!==void 0&&(ee.update(yt.inputSource,yt.frame,h||o),ee.dispatchEvent({type:yt.type,data:yt.inputSource}))}function lt(){s.removeEventListener("select",mt),s.removeEventListener("selectstart",mt),s.removeEventListener("selectend",mt),s.removeEventListener("squeeze",mt),s.removeEventListener("squeezestart",mt),s.removeEventListener("squeezeend",mt),s.removeEventListener("end",lt),s.removeEventListener("inputsourceschange",Pt);for(let yt=0;yt<G.length;yt++){let Kt=H[yt];Kt!==null&&(H[yt]=null,G[yt].disconnect(Kt))}Y=null,ht=null,m.reset();for(let yt in y)delete y[yt];if(t.setRenderTarget(F),g=null,p=null,x=null,s=null,R=null,Ee.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(b.width,b.height,!1),Z!==null){let yt=Z.camera;yt.fov=Z.fov,yt.zoom=Z.zoom,yt.updateProjectionMatrix(),Z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(yt){r=yt,n.isPresenting===!0&&Pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(yt){l=yt,n.isPresenting===!0&&Pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(yt){h=yt},this.getBaseLayer=function(){return p!==null?p:g},this.getBinding=function(){return x===null&&D&&(x=new XRWebGLBinding(s,e)),x},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(yt){if(s=yt,s!==null){if(F=t.getRenderTarget(),s.addEventListener("select",mt),s.addEventListener("selectstart",mt),s.addEventListener("selectend",mt),s.addEventListener("squeeze",mt),s.addEventListener("squeezestart",mt),s.addEventListener("squeezeend",mt),s.addEventListener("end",lt),s.addEventListener("inputsourceschange",Pt),T.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(b),D&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,he=null,$t=null;T.depth&&($t=T.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ee=T.stencil?$s:Gs,he=T.stencil?ia:as);let Ft={colorFormat:e.RGBA8,depthFormat:$t,scaleFactor:r};x=this.getBinding(),p=x.createProjectionLayer(Ft),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),R=new Qn(p.textureWidth,p.textureHeight,{format:Di,type:bi,depthTexture:new Ys(p.textureWidth,p.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let ee={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,ee),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),R=new Qn(g.framebufferWidth,g.framebufferHeight,{format:Di,type:bi,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(u),h=null,o=await s.requestReferenceSpace(l),Ee.setContext(s),Ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Pt(yt){for(let Kt=0;Kt<yt.removed.length;Kt++){let ee=yt.removed[Kt],he=H.indexOf(ee);he>=0&&(H[he]=null,G[he].disconnect(ee))}for(let Kt=0;Kt<yt.added.length;Kt++){let ee=yt.added[Kt],he=H.indexOf(ee);if(he===-1){for(let Ft=0;Ft<G.length;Ft++)if(Ft>=H.length){H.push(ee),he=Ft;break}else if(H[Ft]===null){H[Ft]=ee,he=Ft;break}if(he===-1)break}let $t=G[he];$t&&$t.connect(ee)}}function xt(yt,Kt){Kt===null?yt.matrixWorld.copy(yt.matrix):yt.matrixWorld.multiplyMatrices(Kt.matrixWorld,yt.matrix),yt.matrixWorldInverse.copy(yt.matrixWorld).invert()}this.updateCamera=function(yt){if(s===null)return;let Kt=yt.near,ee=yt.far;m.texture!==null&&(m.depthNear>0&&(Kt=m.depthNear),m.depthFar>0&&(ee=m.depthFar)),st.near=et.near=X.near=Kt,st.far=et.far=X.far=ee,(Y!==st.near||ht!==st.far)&&(s.updateRenderState({depthNear:st.near,depthFar:st.far}),Y=st.near,ht=st.far),st.layers.mask=yt.layers.mask|6,X.layers.mask=st.layers.mask&-5,et.layers.mask=st.layers.mask&-3;let he=yt.parent,$t=st.cameras;xt(st,he);for(let Ft=0;Ft<$t.length;Ft++)xt($t[Ft],he);st.projectionMatrix.copy(X.projectionMatrix),st.projectionMatrixInverse.copy(X.projectionMatrixInverse),Z===null&&yt.isPerspectiveCamera&&(Z={camera:yt,fov:yt.fov,zoom:yt.zoom}),bt(yt,st,he)};function bt(yt,Kt,ee){ee===null?yt.matrix.copy(Kt.matrixWorld):(yt.matrix.copy(ee.matrixWorld),yt.matrix.invert(),yt.matrix.multiply(Kt.matrixWorld)),yt.matrix.decompose(yt.position,yt.quaternion,yt.scale),yt.updateMatrixWorld(!0),yt.projectionMatrix.copy(Kt.projectionMatrix),yt.projectionMatrixInverse.copy(Kt.projectionMatrixInverse),yt.isPerspectiveCamera&&(yt.fov=za*2*Math.atan(1/yt.projectionMatrix.elements[5]),yt.zoom=1)}this.getCamera=function(){return st},this.getFoveation=function(){if(!(p===null&&g===null))return u},this.setFoveation=function(yt){u=yt,p!==null&&(p.fixedFoveation=yt),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=yt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(st)},this.getCameraTexture=function(yt){return y[yt]};let St=null;function re(yt,Kt){if(d=Kt.getViewerPose(h||o),_=Kt,d!==null){let ee=d.views;g!==null&&(t.setRenderTargetFramebuffer(R,g.framebuffer),t.setRenderTarget(R));let he=!1;ee.length!==st.cameras.length&&(st.cameras.length=0,he=!0);for(let Ct=0;Ct<ee.length;Ct++){let me=ee[Ct],De=null;if(g!==null)De=g.getViewport(me);else{let He=x.getViewSubImage(p,me);De=He.viewport,Ct===0&&(t.setRenderTargetTextures(R,He.colorTexture,He.depthStencilTexture),t.setRenderTarget(R))}let ge=$[Ct];ge===void 0&&(ge=new pi,ge.layers.enable(Ct),ge.viewport=new En,$[Ct]=ge),ge.matrix.fromArray(me.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(me.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(De.x,De.y,De.width,De.height),Ct===0&&(st.matrix.copy(ge.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale)),he===!0&&st.cameras.push(ge)}let $t=s.enabledFeatures;if($t&&$t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&D){x=n.getBinding();let Ct=x.getDepthInformation(ee[0]);Ct&&Ct.isValid&&Ct.texture&&m.init(Ct,s.renderState)}if($t&&$t.includes("camera-access")&&D){t.state.unbindTexture(),x=n.getBinding();for(let Ct=0;Ct<ee.length;Ct++){let me=ee[Ct].camera;if(me){let De=y[me];De||(De=new nl,y[me]=De);let ge=x.getCameraImage(me);De.sourceTexture=ge}}}}for(let ee=0;ee<G.length;ee++){let he=H[ee],$t=G[ee];he!==null&&$t!==void 0&&$t.update(he,Kt,h||o)}St&&St(yt,Kt),Kt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Kt}),_=null}let Ee=new D0;Ee.setAnimationLoop(re),this.setAnimationLoop=function(yt){St=yt},this.dispose=function(){}}},tb=new tn,W0=new Be;W0.set(-1,0,0,0,1,0,0,0,1);function eb(i,t){function e(m,y){m.matrixAutoUpdate===!0&&m.updateMatrix(),y.value.copy(m.matrix)}function n(m,y){y.color.getRGB(m.fogColor.value,ef(i)),y.isFog?(m.fogNear.value=y.near,m.fogFar.value=y.far):y.isFogExp2&&(m.fogDensity.value=y.density)}function s(m,y,T,F,R){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?r(m,y):y.isMeshLambertMaterial?(r(m,y),y.envMap&&(m.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(r(m,y),x(m,y)):y.isMeshPhongMaterial?(r(m,y),d(m,y),y.envMap&&(m.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(r(m,y),p(m,y),y.isMeshPhysicalMaterial&&g(m,y,R)):y.isMeshMatcapMaterial?(r(m,y),_(m,y)):y.isMeshDepthMaterial?r(m,y):y.isMeshDistanceMaterial?(r(m,y),D(m,y)):y.isMeshNormalMaterial?r(m,y):y.isLineBasicMaterial?(o(m,y),y.isLineDashedMaterial&&l(m,y)):y.isPointsMaterial?u(m,y,T,F):y.isSpriteMaterial?h(m,y):y.isShadowMaterial?(m.color.value.copy(y.color),m.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function r(m,y){m.opacity.value=y.opacity,y.color&&m.diffuse.value.copy(y.color),y.emissive&&m.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(m.map.value=y.map,e(y.map,m.mapTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,e(y.alphaMap,m.alphaMapTransform)),y.bumpMap&&(m.bumpMap.value=y.bumpMap,e(y.bumpMap,m.bumpMapTransform),m.bumpScale.value=y.bumpScale,y.side===ti&&(m.bumpScale.value*=-1)),y.normalMap&&(m.normalMap.value=y.normalMap,e(y.normalMap,m.normalMapTransform),m.normalScale.value.copy(y.normalScale),y.side===ti&&m.normalScale.value.negate()),y.displacementMap&&(m.displacementMap.value=y.displacementMap,e(y.displacementMap,m.displacementMapTransform),m.displacementScale.value=y.displacementScale,m.displacementBias.value=y.displacementBias),y.emissiveMap&&(m.emissiveMap.value=y.emissiveMap,e(y.emissiveMap,m.emissiveMapTransform)),y.specularMap&&(m.specularMap.value=y.specularMap,e(y.specularMap,m.specularMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest);let T=t.get(y),F=T.envMap,R=T.envMapRotation;F&&(m.envMap.value=F,m.envMapRotation.value.setFromMatrix4(tb.makeRotationFromEuler(R)).transpose(),F.isCubeTexture&&F.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(W0),m.reflectivity.value=y.reflectivity,m.ior.value=y.ior,m.refractionRatio.value=y.refractionRatio),y.lightMap&&(m.lightMap.value=y.lightMap,m.lightMapIntensity.value=y.lightMapIntensity,e(y.lightMap,m.lightMapTransform)),y.aoMap&&(m.aoMap.value=y.aoMap,m.aoMapIntensity.value=y.aoMapIntensity,e(y.aoMap,m.aoMapTransform))}function o(m,y){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,y.map&&(m.map.value=y.map,e(y.map,m.mapTransform))}function l(m,y){m.dashSize.value=y.dashSize,m.totalSize.value=y.dashSize+y.gapSize,m.scale.value=y.scale}function u(m,y,T,F){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,m.size.value=y.size*T,m.scale.value=F*.5,y.map&&(m.map.value=y.map,e(y.map,m.uvTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,e(y.alphaMap,m.alphaMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest)}function h(m,y){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,m.rotation.value=y.rotation,y.map&&(m.map.value=y.map,e(y.map,m.mapTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,e(y.alphaMap,m.alphaMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest)}function d(m,y){m.specular.value.copy(y.specular),m.shininess.value=Math.max(y.shininess,1e-4)}function x(m,y){y.gradientMap&&(m.gradientMap.value=y.gradientMap)}function p(m,y){m.metalness.value=y.metalness,y.metalnessMap&&(m.metalnessMap.value=y.metalnessMap,e(y.metalnessMap,m.metalnessMapTransform)),m.roughness.value=y.roughness,y.roughnessMap&&(m.roughnessMap.value=y.roughnessMap,e(y.roughnessMap,m.roughnessMapTransform)),y.envMap&&(m.envMapIntensity.value=y.envMapIntensity)}function g(m,y,T){m.ior.value=y.ior,y.diffuseRoughness>0&&(m.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=y.diffuseRoughnessMap,e(y.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),y.sheen>0&&(m.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),m.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(m.sheenColorMap.value=y.sheenColorMap,e(y.sheenColorMap,m.sheenColorMapTransform)),y.sheenRoughnessMap&&(m.sheenRoughnessMap.value=y.sheenRoughnessMap,e(y.sheenRoughnessMap,m.sheenRoughnessMapTransform))),y.clearcoat>0&&(m.clearcoat.value=y.clearcoat,m.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(m.clearcoatMap.value=y.clearcoatMap,e(y.clearcoatMap,m.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,e(y.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(m.clearcoatNormalMap.value=y.clearcoatNormalMap,e(y.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===ti&&m.clearcoatNormalScale.value.negate())),y.dispersion>0&&(m.dispersion.value=y.dispersion),y.retroreflectivity>0&&(m.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(m.iridescence.value=y.iridescence,m.iridescenceIOR.value=y.iridescenceIOR,m.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(m.iridescenceMap.value=y.iridescenceMap,e(y.iridescenceMap,m.iridescenceMapTransform)),y.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=y.iridescenceThicknessMap,e(y.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),y.transmission>0&&(m.transmission.value=y.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),y.transmissionMap&&(m.transmissionMap.value=y.transmissionMap,e(y.transmissionMap,m.transmissionMapTransform)),m.thickness.value=y.thickness,y.thicknessMap&&(m.thicknessMap.value=y.thicknessMap,e(y.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=y.attenuationDistance,m.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(m.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(m.anisotropyMap.value=y.anisotropyMap,e(y.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=y.specularIntensity,m.specularColor.value.copy(y.specularColor),y.specularColorMap&&(m.specularColorMap.value=y.specularColorMap,e(y.specularColorMap,m.specularColorMapTransform)),y.specularIntensityMap&&(m.specularIntensityMap.value=y.specularIntensityMap,e(y.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,y){y.matcap&&(m.matcap.value=y.matcap)}function D(m,y){let T=t.get(y).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function nb(i,t,e,n){let s={},r={};function o(T,F){let R=F.program;n.uniformBlockBinding(T,R,s[T.id])}function l(T,F){let R=s[T.id];R===void 0&&(_(T),R=u(T),s[T.id]=R,T.addEventListener("dispose",m));let G=F.program;n.updateUBOMapping(T,G);let H=t.render.frame;r[T.id]!==H&&(h(T),r[T.id]=H)}function u(T){let F=i.createBuffer(),R=T.__size,G=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,F),i.bufferData(i.UNIFORM_BUFFER,R,G),i.bindBuffer(i.UNIFORM_BUFFER,null),F}function h(T){let F=s[T.id],R=T.uniforms,G=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,F);for(let H=0,b=R.length;H<b;H++){let P=R[H];if(Array.isArray(P))for(let Z=0,X=P.length;Z<X;Z++)d(P[Z],H,Z,G);else d(P,H,0,G)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(T,F,R,G){if(p(T,F,R,G)===!0){let H=T.__offset,b=T.value;if(Array.isArray(b)){let P=0;for(let Z=0;Z<b.length;Z++){let X=b[Z],et=D(X,!0);x(X,T.__data,P),P+=et.storage/Float32Array.BYTES_PER_ELEMENT}}else x(b,T.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,H,T.__data)}}function x(T,F,R){typeof T=="number"||typeof T=="boolean"?F[R]=T:T.isMatrix3?(F[R]=T.elements[0],F[R+1]=T.elements[1],F[R+2]=T.elements[2],F[R+3]=0,F[R+4]=T.elements[3],F[R+5]=T.elements[4],F[R+6]=T.elements[5],F[R+7]=0,F[R+8]=T.elements[6],F[R+9]=T.elements[7],F[R+10]=T.elements[8],F[R+11]=0):ArrayBuffer.isView(T)?F.set(T.subarray(0,F.length-R),R):T.toArray(F,R)}function p(T,F,R,G){let H=T.value,b=F+"_"+R;if(Array.isArray(H)){G[b]===void 0&&(G[b]=[]);let P=G[b],Z=!1;for(let X=0;X<H.length;X++)g(H[X],P,X)===!0&&(Z=!0);return Z}return g(H,G,b)}function g(T,F,R){if(F[R]===void 0)return typeof T=="number"||typeof T=="boolean"?F[R]=T:ArrayBuffer.isView(T)?F[R]=T.slice():F[R]=T.clone(),!0;{let G=F[R];if(typeof T=="number"||typeof T=="boolean"){if(G!==T)return F[R]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(G.equals(T)===!1)return G.copy(T),!0}}return!1}function _(T){let F=T.uniforms,R=0,G=16;for(let b=0,P=F.length;b<P;b++){let Z=Array.isArray(F[b])?F[b]:[F[b]];for(let X=0,et=Z.length;X<et;X++){let $=Z[X],st=Array.isArray($.value)?$.value:[$.value],Y=Array.isArray(F[b])||Array.isArray($.value),ht=R;for(let lt=0,Pt=st.length;lt<Pt;lt++){let xt=st[lt],bt=D(xt,Y),St=R%G,re=St%bt.boundary,Ee=St+re;R+=re,Ee!==0&&G-Ee<bt.storage&&(R+=G-Ee),lt===0&&(ht=R),R+=bt.storage}let mt=$.type==="int"?Int32Array:$.type==="uint"?Uint32Array:Float32Array;$.__data=new mt((R-ht)/Float32Array.BYTES_PER_ELEMENT),$.__offset=ht}}let H=R%G;return H>0&&(R+=G-H),T.__size=R,T.__cache={},this}function D(T,F){let R={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(R.boundary=4,R.storage=4):T.isVector2?(R.boundary=8,R.storage=8):T.isVector3||T.isColor?(R.boundary=16,R.storage=12):T.isVector4?(R.boundary=16,R.storage=16):T.isMatrix3?(R.boundary=16,R.storage=48):T.isMatrix4?(R.boundary=16,R.storage=64):T.isTexture?Pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(R.boundary=16,R.storage=T.byteLength):Pe("WebGLRenderer: Unsupported uniform value type.",T),F===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function m(T){let F=T.target;F.removeEventListener("dispose",m),i.deleteBuffer(s[F.id]),delete s[F.id],delete r[F.id]}function y(){for(let T in s)i.deleteBuffer(s[T]);s={},r={}}return{bind:o,update:l,dispose:y}}var ib=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_s=null;function sb(){return _s===null&&(_s=new $r(ib,16,16,Cr,Si),_s.name="DFG_LUT",_s.minFilter=$n,_s.magFilter=$n,_s.wrapS=ps,_s.wrapT=ps,_s.generateMipmaps=!1,_s.needsUpdate=!0),_s}var Kh=class{constructor(t={}){let{canvas:e=i0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:x=!1,reversedDepthBuffer:p=!1,outputBufferType:g=bi}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;let D=g,m=new Set([ph,fh,dh]),y=new Set([bi,as,no,ia,ch,hh]),T=new Uint32Array(4),F=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[]},G=null,H=null,b=[],P=[],Z=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let X=this,et=!1,$=null,st=null,Y=null,ht=null;this._outputColorSpace=Qe;let mt=0,lt=0,Pt=null,xt=-1,bt=null,St=new En,re=new En,Ee=null,yt=new Le(0),Kt=0,ee=e.width,he=e.height,$t=1,Ft=null,Qt=null,Ct=new En(0,0,ee,he),me=new En(0,0,ee,he),De=!1,ge=new Mr,He=new Ic,Ge=!1,dn=!1,nn=new tn,Tn=new q,An=new En,cn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Dn=!1;function Bt(){return Pt===null?$t:1}let tt=n;function qn(E,j){return e.getContext(E,j)}let hn,fn,Yt,gn,Te,Ce,C,S,ot,Ut,ft,Nt,zt,rt,Mt,Gt,K,wt,vt,Vt,Ot,Wt,ae;try{let E={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:u,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:x};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${nh}`),e.addEventListener("webglcontextlost",we,!1),e.addEventListener("webglcontextrestored",ze,!1),e.addEventListener("webglcontextcreationerror",Xt,!1),tt===null){let j="webgl2";if(tt=qn(j,E),tt===null)throw qn(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ke()}catch(E){throw e.removeEventListener("webglcontextlost",we,!1),e.removeEventListener("webglcontextrestored",ze,!1),e.removeEventListener("webglcontextcreationerror",Xt,!1),Ne("WebGLRenderer: "+E.message),E}function ke(){hn=new m1(tt),hn.init(),Ot=new $M(tt,hn),fn=new s1(tt,hn,t,Ot),Yt=new KM(tt,hn),fn.reversedDepthBuffer&&p&&Yt.buffers.depth.setReversed(!0),st=tt.createFramebuffer(),Y=tt.createFramebuffer(),ht=tt.createFramebuffer(),gn=new _1(tt),Te=new FM,Ce=new JM(tt,hn,Yt,Te,fn,Ot,gn),C=new p1(X),S=new v_(tt),Wt=new n1(tt,S),ot=new g1(tt,S,gn,Wt),Ut=new v1(tt,ot,S,Wt,gn),wt=new y1(tt,fn,Ce),Mt=new r1(Te),ft=new DM(X,C,hn,fn,Wt,Mt),Nt=new eb(X,Te),zt=new OM,rt=new VM(hn),K=new e1(X,C,Yt,Ut,_,u),Gt=new ZM(X,Ut,fn),ae=new nb(tt,gn,fn,Yt),vt=new i1(tt,hn,gn),Vt=new x1(tt,hn,gn),gn.programs=ft.programs,X.capabilities=fn,X.extensions=hn,X.properties=Te,X.renderLists=zt,X.shadowMap=Gt,X.state=Yt,X.info=gn}D!==bi&&(Z=new b1(D,e.width,e.height,l,s,r));let It=new mf(X,tt);this.xr=It,this.getContext=function(){return tt},this.getContextAttributes=function(){return tt.getContextAttributes()},this.forceContextLoss=function(){let E=hn.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=hn.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return $t},this.setPixelRatio=function(E){E!==void 0&&($t=E,this.setSize(ee,he,!1))},this.getSize=function(E){return E.set(ee,he)},this.setSize=function(E,j,gt=!0){if(It.isPresenting){Pe("WebGLRenderer: Can't change size while VR device is presenting.");return}ee=E,he=j,e.width=Math.floor(E*$t),e.height=Math.floor(j*$t),gt===!0&&(e.style.width=E+"px",e.style.height=j+"px"),Z!==null&&Z.setSize(e.width,e.height),this.setViewport(0,0,E,j)},this.getDrawingBufferSize=function(E){return E.set(ee*$t,he*$t).floor()},this.setDrawingBufferSize=function(E,j,gt){ee=E,he=j,$t=gt,e.width=Math.floor(E*gt),e.height=Math.floor(j*gt),this.setViewport(0,0,E,j)},this.setEffects=function(E){if(D===bi){Ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let j=0;j<E.length;j++)if(E[j].isOutputPass===!0){Pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Z.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(St)},this.getViewport=function(E){return E.copy(Ct)},this.setViewport=function(E,j,gt,ct){E.isVector4?Ct.set(E.x,E.y,E.z,E.w):Ct.set(E,j,gt,ct),Yt.viewport(St.copy(Ct).multiplyScalar(Bt()).round())},this.getScissor=function(E){return E.copy(me)},this.setScissor=function(E,j,gt,ct){E.isVector4?me.set(E.x,E.y,E.z,E.w):me.set(E,j,gt,ct),Yt.scissor(re.copy(me).multiplyScalar(Bt()).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(E){Yt.setScissorTest(De=E)},this.setOpaqueSort=function(E){Ft=E},this.setTransparentSort=function(E){Qt=E},this.getClearColor=function(E){return E.copy(K.getClearColor())},this.setClearColor=function(){K.setClearColor(...arguments)},this.getClearAlpha=function(){return K.getClearAlpha()},this.setClearAlpha=function(){K.setClearAlpha(...arguments)},this.clear=function(E=!0,j=!0,gt=!0){let ct=0;if(E){let ut=!1;if(Pt!==null){let qt=Pt.texture.format;ut=m.has(qt)}if(ut){let qt=Pt.texture.type,fe=y.has(qt),jt=K.getClearColor(),te=K.getClearAlpha(),xe=jt.r,Ie=jt.g,Ze=jt.b;fe?(T[0]=xe,T[1]=Ie,T[2]=Ze,T[3]=te,tt.clearBufferuiv(tt.COLOR,0,T)):(F[0]=xe,F[1]=Ie,F[2]=Ze,F[3]=te,tt.clearBufferiv(tt.COLOR,0,F))}else ct|=tt.COLOR_BUFFER_BIT}j&&(ct|=tt.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),gt&&(ct|=tt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ct!==0&&tt.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),$=E},this.dispose=function(){e.removeEventListener("webglcontextlost",we,!1),e.removeEventListener("webglcontextrestored",ze,!1),e.removeEventListener("webglcontextcreationerror",Xt,!1),K.dispose(),zt.dispose(),rt.dispose(),Ce.dispose(),Te.dispose(),C.dispose(),Ut.dispose(),ot.dispose(),Wt.dispose(),ae.dispose(),ft.dispose(),It.dispose(),It.removeEventListener("sessionstart",_i),It.removeEventListener("sessionend",bs),ei.stop()};function we(E){E.preventDefault(),Kd("WebGLRenderer: Context Lost."),et=!0}function ze(){Kd("WebGLRenderer: Context Restored."),et=!1;let E=gn.autoReset,j=Gt.enabled,gt=Gt.autoUpdate,ct=Gt.needsUpdate,ut=Gt.type;ke(),gn.autoReset=E,Gt.enabled=j,Gt.autoUpdate=gt,Gt.needsUpdate=ct,Gt.type=ut}function Xt(E){Ne("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Rt(E){let j=E.target;j.removeEventListener("dispose",Rt),ve(j)}function ve(E){Ye(E),Te.remove(E)}function Ye(E){let j=Te.get(E).programs;j!==void 0&&(j.forEach(function(gt){ft.releaseProgram(gt)}),E.isShaderMaterial&&ft.releaseShaderCache(E))}this.renderBufferDirect=function(E,j,gt,ct,ut,qt){j===null&&(j=cn);let fe=ut.isMesh&&ut.matrixWorld.determinantAffine()<0,jt=ao(E,j,gt,ct,ut);Yt.setMaterial(ct,fe);let te=gt.index,xe=1;if(ct.wireframe===!0){if(te=ot.getWireframeAttribute(gt),te===void 0)return;xe=2}let Ie=gt.drawRange,Ze=gt.attributes.position,de=Ie.start*xe,ie=(Ie.start+Ie.count)*xe;qt!==null&&(de=Math.max(de,qt.start*xe),ie=Math.min(ie,(qt.start+qt.count)*xe)),te!==null?(de=Math.max(de,0),ie=Math.min(ie,te.count)):Ze!=null&&(de=Math.max(de,0),ie=Math.min(ie,Ze.count));let be=ie-de;if(be<0||be===1/0)return;Wt.setup(ut,ct,jt,gt,te);let rn,an=vt;if(te!==null&&(rn=S.get(te),an=Vt,an.setIndex(rn)),ut.isMesh)ct.wireframe===!0?(Yt.setLineWidth(ct.wireframeLinewidth*Bt()),an.setMode(tt.LINES)):an.setMode(tt.TRIANGLES);else if(ut.isLine){let Ln=ct.linewidth;Ln===void 0&&(Ln=1),Yt.setLineWidth(Ln*Bt()),ut.isLineSegments?an.setMode(tt.LINES):ut.isLineLoop?an.setMode(tt.LINE_LOOP):an.setMode(tt.LINE_STRIP)}else ut.isPoints?an.setMode(tt.POINTS):ut.isSprite&&an.setMode(tt.TRIANGLES);if(ut.isBatchedMesh)if(hn.get("WEBGL_multi_draw"))an.renderMultiDraw(ut._multiDrawStarts,ut._multiDrawCounts,ut._multiDrawCount);else{let Ln=ut._multiDrawStarts,Jt=ut._multiDrawCounts,kn=ut._multiDrawCount,Ke=te?S.get(te).bytesPerElement:1,Yn=Te.get(ct).currentProgram.getUniforms();for(let Rn=0;Rn<kn;Rn++)Yn.setValue(tt,"_gl_DrawID",Rn),an.render(Ln[Rn]/Ke,Jt[Rn])}else if(ut.isInstancedMesh)an.renderInstances(de,be,ut.count);else if(gt.isInstancedBufferGeometry){let Ln=gt._maxInstanceCount!==void 0?gt._maxInstanceCount:1/0,Jt=Math.min(gt.instanceCount,Ln);an.renderInstances(de,be,Jt)}else an.render(de,be)};function ci(E,j,gt,ct){$!==null&&E.isNodeMaterial&&$.setObject(ct,E),Ge===!0&&Mt.setState(E,gt,!1),E.transparent===!0&&E.side===zn&&E.forceSinglePass===!1?(E.side=ti,E.needsUpdate=!0,ra(E,j,ct),E.side=gs,E.needsUpdate=!0,ra(E,j,ct),E.side=zn):ra(E,j,ct)}this.compile=function(E,j,gt=null){gt===null&&(gt=E),$!==null&&$.renderStart(E,j,gt),H=rt.get(gt),H.init(j),P.push(H),gt.traverseVisible(function(ut){ut.isLight&&ut.layers.test(j.layers)&&(H.pushLight(ut),ut.castShadow&&H.pushShadow(ut))}),E!==gt&&E.traverseVisible(function(ut){ut.isLight&&ut.layers.test(j.layers)&&(H.pushLight(ut),ut.castShadow&&H.pushShadow(ut))}),H.setupLights(),$!==null&&$.updateLights(H.state.lightsArray),dn=this.localClippingEnabled,Ge=Mt.init(this.clippingPlanes,dn),Ge===!0&&Mt.setGlobalState(this.clippingPlanes,j),$!==null&&Gt.render(H.state.shadowsArray,gt,j);let ct=new Set;return E.traverse(function(ut){if(!(ut.isMesh||ut.isPoints||ut.isLine||ut.isSprite))return;let qt=ut.material;if(qt)if(Array.isArray(qt))for(let fe=0;fe<qt.length;fe++){let jt=qt[fe];ci(jt,gt,j,ut),ct.add(jt)}else ci(qt,gt,j,ut),ct.add(qt)}),H=P.pop(),$!==null&&$.renderEnd(),ct},this.compileAsync=function(E,j,gt=null){let ct=this.compile(E,j,gt);return new Promise(ut=>{function qt(){if(ct.forEach(function(fe){let te=Te.get(fe).currentProgram;(te===void 0||te.isReady())&&ct.delete(fe)}),ct.size===0){ut(E);return}setTimeout(qt,10)}hn.get("KHR_parallel_shader_compile")!==null?qt():setTimeout(qt,10)})};let hi=null;function ui(E){hi&&hi(E)}function _i(){ei.stop()}function bs(){ei.start()}let ei=new D0;ei.setAnimationLoop(ui),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(E){hi=E,It.setAnimationLoop(E),E===null?ei.stop():ei.start()},It.addEventListener("sessionstart",_i),It.addEventListener("sessionend",bs),this.render=function(E,j){if(j!==void 0&&j.isCamera!==!0){Ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(et===!0)return;$!==null&&$.renderStart(E,j);let gt=It.enabled===!0&&It.isPresenting===!0,ct=Z!==null&&(Pt===null||gt)&&Z.begin(X,Pt);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),It.enabled===!0&&It.isPresenting===!0&&(Z===null||Z.isCompositing()===!1)&&(It.cameraAutoUpdate===!0&&It.updateCamera(j),j=It.getCamera()),E.isScene===!0&&E.onBeforeRender(X,E,j,Pt),H=rt.get(E,P.length),H.init(j),H.state.textureUnits=Ce.getTextureUnits(),P.push(H),nn.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera?He.setFromArrayCamera(j):ge.setFromProjectionMatrix(nn,Oi,j.reversedDepth),dn=this.localClippingEnabled,Ge=Mt.init(this.clippingPlanes,dn),G=zt.get(E,b.length),G.init(),b.push(G),this.info.render.frame++,It.enabled===!0&&It.isPresenting===!0){let fe=X.xr.getDepthSensingMesh();fe!==null&&zi(fe,j,-1/0,X.sortObjects)}zi(E,j,0,X.sortObjects),G.finish(),$!==null&&$.updateLights(H.state.lightsArray),X.sortObjects===!0&&G.sort(Ft,Qt),Dn=It.enabled===!1||It.isPresenting===!1||It.hasDepthSensing()===!1,Dn&&K.addToRenderList(G,E),this.info.autoReset===!0&&this.info.reset(),Ge===!0&&Mt.beginShadows();let ut=H.state.shadowsArray;if(Gt.render(ut,E,j),Ge===!0&&Mt.endShadows(),(ct&&Z.hasRenderPass())===!1){let fe=G.opaque,jt=G.transmissive;if(H.setupLights(),j.isArrayCamera){let te=j.cameras;if(jt.length>0)for(let xe=0,Ie=te.length;xe<Ie;xe++){let Ze=te[xe];Tl(fe,jt,E,Ze)}Dn&&K.render(E);for(let xe=0,Ie=te.length;xe<Ie;xe++){let Ze=te[xe];Pr(G,E,Ze,Ze.viewport)}}else jt.length>0&&Tl(fe,jt,E,j),Dn&&K.render(E),Pr(G,E,j)}Pt!==null&&lt===0&&(Ce.updateMultisampleRenderTarget(Pt),Ce.updateRenderTargetMipmap(Pt)),ct&&Z.end(X),E.isScene===!0&&E.onAfterRender(X,E,j),Wt.resetDefaultState(),xt=-1,bt=null,P.pop(),P.length>0?(H=P[P.length-1],Ce.setTextureUnits(H.state.textureUnits),Ge===!0&&Mt.setGlobalState(X.clippingPlanes,H.state.camera)):H=null,b.pop(),b.length>0?G=b[b.length-1]:G=null,$!==null&&$.renderEnd()};function zi(E,j,gt,ct){if(E.visible===!1)return;if(E.layers.test(j.layers)){if(E.isGroup)gt=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(j);else if(E.isLight)H.pushLight(E),E.castShadow&&H.pushShadow(E);else if(E.isSprite){let fe=j.isArrayCamera?He:ge;if(!E.frustumCulled||E.intersectsFrustum(fe)){ct&&An.setFromMatrixPosition(E.matrixWorld).applyMatrix4(nn);let jt=Ut.update(E),te=E.material;te.visible&&G.push(E,jt,te,gt,An.z,null,j)}}else if(E.isMesh||E.isLine||E.isPoints){let fe=j.isArrayCamera?He:ge;if(!E.frustumCulled||E.intersectsFrustum(fe)){let jt=Ut.update(E),te=E.material;if(ct&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),An.copy(E.boundingSphere.center)):(jt.boundingSphere===null&&jt.computeBoundingSphere(),An.copy(jt.boundingSphere.center)),An.applyMatrix4(E.matrixWorld).applyMatrix4(nn)),Array.isArray(te)){let xe=jt.groups;for(let Ie=0,Ze=xe.length;Ie<Ze;Ie++){let de=xe[Ie],ie=te[de.materialIndex];ie&&ie.visible&&G.push(E,jt,ie,gt,An.z,de,j)}}else te.visible&&G.push(E,jt,te,gt,An.z,null,j)}}}let qt=E.children;for(let fe=0,jt=qt.length;fe<jt;fe++)zi(qt[fe],j,gt,ct)}function Pr(E,j,gt,ct){let{opaque:ut,transmissive:qt,transparent:fe}=E;H.setupLightsView(gt),Ge===!0&&Mt.setGlobalState(X.clippingPlanes,gt),ct&&Yt.viewport(St.copy(ct)),ut.length>0&&Ir(ut,j,gt),qt.length>0&&Ir(qt,j,gt),fe.length>0&&Ir(fe,j,gt),Yt.buffers.depth.setTest(!0),Yt.buffers.depth.setMask(!0),Yt.buffers.color.setMask(!0),Yt.setPolygonOffset(!1)}function Tl(E,j,gt,ct){if((gt.isScene===!0?gt.overrideMaterial:null)!==null)return;if(H.state.transmissionRenderTarget[ct.id]===void 0){let de=hn.has("EXT_color_buffer_half_float")||hn.has("EXT_color_buffer_float");H.state.transmissionRenderTarget[ct.id]=new Qn(1,1,{generateMipmaps:!0,type:de?Si:bi,minFilter:Js,samples:Math.max(4,fn.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$e.workingColorSpace})}let qt=H.state.transmissionRenderTarget[ct.id],fe=ct.viewport||St;qt.setSize(fe.z*X.transmissionResolutionScale,fe.w*X.transmissionResolutionScale);let jt=X.getRenderTarget(),te=X.getActiveCubeFace(),xe=X.getActiveMipmapLevel();X.setRenderTarget(qt),X.getClearColor(yt),Kt=X.getClearAlpha(),Kt<1&&X.setClearColor(16777215,.5),X.clear(),Dn&&K.render(gt);let Ie=X.toneMapping;X.toneMapping=xs;let Ze=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),H.setupLightsView(ct),Ge===!0&&Mt.setGlobalState(X.clippingPlanes,ct),Ir(E,gt,ct),Ce.updateMultisampleRenderTarget(qt),Ce.updateRenderTargetMipmap(qt),hn.has("WEBGL_multisampled_render_to_texture")===!1){let de=!1;for(let ie=0,be=j.length;ie<be;ie++){let rn=j[ie],{object:an,geometry:Ln,material:Jt,group:kn}=rn;if(Jt.side===zn&&an.layers.test(ct.layers)){let Ke=Jt.side;Jt.side=ti,Jt.needsUpdate=!0,eu(an,gt,ct,Ln,Jt,kn),Jt.side=Ke,Jt.needsUpdate=!0,de=!0}}de===!0&&(Ce.updateMultisampleRenderTarget(qt),Ce.updateRenderTargetMipmap(qt))}X.setRenderTarget(jt,te,xe),X.setClearColor(yt,Kt),Ze!==void 0&&(ct.viewport=Ze),X.toneMapping=Ie}function Ir(E,j,gt){let ct=j.isScene===!0?j.overrideMaterial:null;for(let ut=0,qt=E.length;ut<qt;ut++){let fe=E[ut],{object:jt,geometry:te,group:xe}=fe,Ie=fe.material;Ie.allowOverride===!0&&ct!==null&&(Ie=ct),jt.layers.test(gt.layers)&&eu(jt,j,gt,te,Ie,xe)}}function eu(E,j,gt,ct,ut,qt){$!==null&&ut.isNodeMaterial&&$.setObject(E,ut),E.onBeforeRender(X,j,gt,ct,ut,qt),E.modelViewMatrix.multiplyMatrices(gt.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),ut.onBeforeRender(X,j,gt,ct,E,qt),ut.transparent===!0&&ut.side===zn&&ut.forceSinglePass===!1?(ut.side=ti,ut.needsUpdate=!0,X.renderBufferDirect(gt,j,ct,ut,E,qt),ut.side=gs,ut.needsUpdate=!0,X.renderBufferDirect(gt,j,ct,ut,E,qt),ut.side=zn):X.renderBufferDirect(gt,j,ct,ut,E,qt),E.onAfterRender(X,j,gt,ct,ut,qt)}function nu(E){let j=0;for(let gt of E)gt.texture!==null&&j++;return j}function ra(E,j,gt){j.isScene!==!0&&(j=cn);let ct=Te.get(E),ut=H.state.lights,qt=H.state.shadowsArray,fe=ut.state.version,jt=ft.getParameters(E,ut.state,qt,j,gt,H.state.lightProbeGridArray),te=ft.getProgramCacheKey(jt),xe=ct.programs;ct.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?j.environment:null,ct.fog=j.fog;let Ie=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;ct.envMap=C.get(E.envMap||ct.environment,Ie),ct.envMapRotation=ct.environment!==null&&E.envMap===null?j.environmentRotation:E.envMapRotation,xe===void 0&&(E.addEventListener("dispose",Rt),xe=new Map,ct.programs=xe,ct.programVariants=new Map);let Ze=xe.get(te);if(Ze!==void 0){if(ct.currentProgram===Ze&&ct.lightsStateVersion===fe)return Zt(E,jt),Ze}else jt.uniforms=ft.getUniforms(E),$!==null&&E.isNodeMaterial&&$.build(E,gt,jt),E.onBeforeCompile(jt,X),Ze=ft.acquireProgram(jt,te),xe.set(te,Ze),ct.uniforms=jt.uniforms;let de=ct.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(de.clippingPlanes=Mt.uniform),Zt(E,jt),ct.needsLights=Me(E),ct.lightsStateVersion=fe,ct.needsLights&&(de.ambientLightColor.value=ut.state.ambient,de.lightProbe.value=ut.state.probe,de.sunLights.value=ut.state.sun,de.sunLightShadows.value=ut.state.sunShadow,de.directionalLights.value=ut.state.directional,de.directionalLightShadows.value=ut.state.directionalShadow,de.spotLights.value=ut.state.spot,de.spotLightShadows.value=ut.state.spotShadow,de.rectAreaLights.value=ut.state.rectArea,de.ltc_1.value=ut.state.rectAreaLTC1,de.ltc_2.value=ut.state.rectAreaLTC2,de.pointLights.value=ut.state.point,de.pointLightShadows.value=ut.state.pointShadow,de.hemisphereLights.value=ut.state.hemi,de.sunShadowMatrix.value=ut.state.sunShadowMatrix,de.sunShadowCascade.value=ut.state.sunShadowCascade,de.directionalShadowMatrix.value=ut.state.directionalShadowMatrix,de.spotLightMatrix.value=ut.state.spotLightMatrix,de.spotLightMap.value=ut.state.spotLightMap,de.pointShadowMatrix.value=ut.state.pointShadowMatrix),ct.numLightProbeGrids=nu(H.state.lightProbeGridArray),ct.currentProgram=Ze,ct.uniformsList=null,Ze}function aa(E,j,gt,ct,ut){let qt=Te.get(E),fe=qt.currentProgram.id+","+ct+","+ut,jt=qt.programVariants.get(fe);return jt===void 0?(jt=ra(E,j,gt),qt.programVariants.set(fe,jt)):(qt.currentProgram=jt,qt.uniformsList=null,qt.outputColorSpace=ct,qt.toneMapping=ut),jt}function iu(E){if(E.uniformsList===null){let j=E.currentProgram.getUniforms();E.uniformsList=so.seqWithValue(j.seq,E.uniforms)}return E.uniformsList}function Zt(E,j){let gt=Te.get(E);gt.outputColorSpace=j.outputColorSpace,gt.batching=j.batching,gt.batchingColor=j.batchingColor,gt.instancing=j.instancing,gt.instancingColor=j.instancingColor,gt.instancingMorph=j.instancingMorph,gt.skinning=j.skinning,gt.morphTargets=j.morphTargets,gt.morphNormals=j.morphNormals,gt.morphColors=j.morphColors,gt.morphTargetsCount=j.morphTargetsCount,gt.numClippingPlanes=j.numClippingPlanes,gt.numIntersection=j.numClipIntersection,gt.vertexAlphas=j.vertexAlphas,gt.vertexTangents=j.vertexTangents,gt.toneMapping=j.toneMapping}function ao(E,j,gt,ct,ut){j.isScene!==!0&&(j=cn),Ce.resetTextureUnits();let qt=j.fog,fe=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial?j.environment:null,jt=Pt===null?X.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:$e.workingColorSpace,te=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial&&!ct.envMap||ct.isMeshPhongMaterial&&!ct.envMap,xe=C.get(ct.envMap||fe,te),Ie=ct.vertexColors===!0&&!!gt.attributes.color&&gt.attributes.color.itemSize===4,Ze=!!gt.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),de=!!gt.morphAttributes.position,ie=!!gt.morphAttributes.normal,be=!!gt.morphAttributes.color,rn=xs;ct.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(rn=X.toneMapping);let an=gt.morphAttributes.position||gt.morphAttributes.normal||gt.morphAttributes.color,Ln=an!==void 0?an.length:0,Jt=Te.get(ct),kn=H.state.lights;if(Ge===!0&&(dn===!0||E!==bt)){let xn=E===bt&&ct.id===xt;Mt.setState(ct,E,xn)}let Ke=!1,Yn=!1;ct.version===Jt.__version?Jt.needsLights&&Jt.lightsStateVersion!==kn.state.version||ut.isBatchedMesh&&Jt.batching===!1||!ut.isBatchedMesh&&Jt.batching===!0||ut.isBatchedMesh&&Jt.batchingColor===!0&&ut._colorsTexture===null||ut.isBatchedMesh&&Jt.batchingColor===!1&&ut._colorsTexture!==null||ut.isInstancedMesh&&Jt.instancing===!1||!ut.isInstancedMesh&&Jt.instancing===!0||ut.isSkinnedMesh&&Jt.skinning===!1||!ut.isSkinnedMesh&&Jt.skinning===!0||ut.isInstancedMesh&&Jt.instancingColor===!0&&ut.instanceColor===null||ut.isInstancedMesh&&Jt.instancingColor===!1&&ut.instanceColor!==null||ut.isInstancedMesh&&Jt.instancingMorph===!0&&ut.morphTexture===null||ut.isInstancedMesh&&Jt.instancingMorph===!1&&ut.morphTexture!==null||Jt.envMap!==xe||ct.fog===!0&&Jt.fog!==qt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==Mt.numPlanes||Jt.numIntersection!==Mt.numIntersection)||Jt.vertexAlphas!==Ie||Jt.vertexTangents!==Ze||Jt.morphTargets!==de||Jt.morphNormals!==ie||Jt.morphColors!==be||Jt.morphTargetsCount!==Ln||Jt.numLightProbeGrids!==nu(H.state.lightProbeGridArray)?Ke=!0:(Jt.outputColorSpace!==jt||Jt.toneMapping!==rn)&&(Yn=!0):(Ke=!0,Jt.__version=ct.version);let Rn=Jt.currentProgram;(Ke===!0||Yn===!0)&&(Rn=Yn===!0?aa(ct,j,ut,jt,rn):ra(ct,j,ut),$&&ct.isNodeMaterial&&$.onUpdateProgram(ct,Rn,Jt));let Ss=!1,Gi=!1,ws=!1,Ve=Rn.getUniforms(),pn=Jt.uniforms;if(Yt.useProgram(Rn.program)&&(Ss=!0,Gi=!0,ws=!0),ct.id!==xt&&(xt=ct.id,Gi=!0),Ss||bt!==E){Yt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ve.setValue(tt,"projectionMatrix",E.projectionMatrix),Ve.setValue(tt,"viewMatrix",E.matrixWorldInverse);let yn=Ve.map.cameraPosition;yn!==void 0&&yn.setValue(tt,Tn.setFromMatrixPosition(E.matrixWorld)),fn.logarithmicDepthBuffer&&Ve.setValue(tt,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&Ve.setValue(tt,"isOrthographic",E.isOrthographicCamera===!0),bt!==E&&(bt=E,Gi=!0,ws=!0)}if(Jt.needsLights&&(kn.state.sunShadowMap.length>0&&Ve.setValue(tt,"sunShadowMap",kn.state.sunShadowMap,Ce),kn.state.directionalShadowMap.length>0&&Ve.setValue(tt,"directionalShadowMap",kn.state.directionalShadowMap,Ce),kn.state.spotShadowMap.length>0&&Ve.setValue(tt,"spotShadowMap",kn.state.spotShadowMap,Ce),kn.state.pointShadowMap.length>0&&Ve.setValue(tt,"pointShadowMap",kn.state.pointShadowMap,Ce)),ut.isSkinnedMesh){Ve.setOptional(tt,ut,"bindMatrix"),Ve.setOptional(tt,ut,"bindMatrixInverse");let xn=ut.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),Ve.setValue(tt,"boneTexture",xn.boneTexture,Ce))}ut.isBatchedMesh&&(Ve.setOptional(tt,ut,"batchingTexture"),Ve.setValue(tt,"batchingTexture",ut._matricesTexture,Ce),Ve.setOptional(tt,ut,"batchingIdTexture"),Ve.setValue(tt,"batchingIdTexture",ut._indirectTexture,Ce),Ve.setOptional(tt,ut,"batchingColorTexture"),ut._colorsTexture!==null&&Ve.setValue(tt,"batchingColorTexture",ut._colorsTexture,Ce));let di=gt.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&wt.update(ut,gt,Rn),(Gi||Jt.receiveShadow!==ut.receiveShadow)&&(Jt.receiveShadow=ut.receiveShadow,Ve.setValue(tt,"receiveShadow",ut.receiveShadow)),(ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial)&&ct.envMap===null&&j.environment!==null&&(pn.envMapIntensity.value=j.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=sb()),Gi){if(Ve.setValue(tt,"toneMappingExposure",X.toneMappingExposure),Jt.needsLights&&oo(pn,ws),qt&&ct.fog===!0&&Nt.refreshFogUniforms(pn,qt),Nt.refreshMaterialUniforms(pn,ct,$t,he,H.state.transmissionRenderTarget[E.id]),Jt.needsLights&&Jt.numLightProbeGrids>0){let xn=R,yn=0;for(let Fi of H.state.lightProbeGridArray)Fi.texture!==null&&(xn.textures[yn]=Fi.texture,xn.min[yn]=Fi.boundingBox.min,xn.max[yn]=Fi.boundingBox.max,xn.resolution[yn]=Fi.resolution,yn++);for(let Fi in xn)xn[Fi].length=yn;pn.probesSH.value=xn.textures,pn.probesMin.value=xn.min,pn.probesMax.value=xn.max,pn.probesResolution.value=xn.resolution}so.upload(tt,iu(Jt),pn,Ce)}if(ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(so.upload(tt,iu(Jt),pn,Ce),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&Ve.setValue(tt,"center",ut.center),Ve.setValue(tt,"modelViewMatrix",ut.modelViewMatrix),Ve.setValue(tt,"normalMatrix",ut.normalMatrix),Ve.setValue(tt,"modelMatrix",ut.matrixWorld),ct.uniformsGroups!==void 0){let xn=ct.uniformsGroups;for(let yn=0,Fi=xn.length;yn<Fi;yn++){let lo=xn[yn];ae.update(lo,Rn),ae.bind(lo,Rn)}}return Rn}function oo(E,j){E.ambientLightColor.needsUpdate=j,E.lightProbe.needsUpdate=j,E.sunLights.needsUpdate=j,E.sunLightShadows.needsUpdate=j,E.directionalLights.needsUpdate=j,E.directionalLightShadows.needsUpdate=j,E.pointLights.needsUpdate=j,E.pointLightShadows.needsUpdate=j,E.spotLights.needsUpdate=j,E.spotLightShadows.needsUpdate=j,E.rectAreaLights.needsUpdate=j,E.hemisphereLights.needsUpdate=j}function Me(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return mt},this.getActiveMipmapLevel=function(){return lt},this.getRenderTarget=function(){return Pt},this.setRenderTargetTextures=function(E,j,gt){let ct=Te.get(E);ct.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,ct.__autoAllocateDepthBuffer===!1&&(ct.__useRenderToTexture=!1),Te.get(E.texture).__webglTexture=j,Te.get(E.depthTexture).__webglTexture=ct.__autoAllocateDepthBuffer?void 0:gt,ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,j){let gt=Te.get(E);gt.__webglFramebuffer=j,gt.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(E,j=0,gt=0){Pt=E,mt=j,lt=gt;let ct=null,ut=!1,qt=!1;if(E){let jt=Te.get(E);if(jt.__useDefaultFramebuffer!==void 0){Yt.bindFramebuffer(tt.FRAMEBUFFER,jt.__webglFramebuffer),St.copy(E.viewport),re.copy(E.scissor),Ee=E.scissorTest,Yt.viewport(St),Yt.scissor(re),Yt.setScissorTest(Ee),xt=-1;return}else if(jt.__webglFramebuffer===void 0)Ce.setupRenderTarget(E);else if(jt.__hasExternalTextures)Ce.rebindTextures(E,Te.get(E.texture).__webglTexture,Te.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ie=E.depthTexture;if(jt.__boundDepthTexture!==Ie){if(Ie!==null&&Te.has(Ie)&&(E.width!==Ie.image.width||E.height!==Ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(E)}}let te=E.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(qt=!0);let xe=Te.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(xe[j])?ct=xe[j][gt]:ct=xe[j],ut=!0):E.samples>0&&Ce.useMultisampledRTT(E)===!1?ct=Te.get(E).__webglMultisampledFramebuffer:Array.isArray(xe)?ct=xe[gt]:ct=xe,St.copy(E.viewport),re.copy(E.scissor),Ee=E.scissorTest}else St.copy(Ct).multiplyScalar($t).floor(),re.copy(me).multiplyScalar($t).floor(),Ee=De;if(gt!==0&&(ct=st),Yt.bindFramebuffer(tt.FRAMEBUFFER,ct)&&Yt.drawBuffers(E,ct),Yt.viewport(St),Yt.scissor(re),Yt.setScissorTest(Ee),ut){let jt=Te.get(E.texture);tt.framebufferTexture2D(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_CUBE_MAP_POSITIVE_X+j,jt.__webglTexture,gt)}else if(qt){let jt=j;for(let te=0;te<E.textures.length;te++){let xe=Te.get(E.textures[te]);tt.framebufferTextureLayer(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0+te,xe.__webglTexture,gt,jt)}}else if(E!==null&&gt!==0){let jt=Te.get(E.texture);tt.framebufferTexture2D(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,jt.__webglTexture,gt)}xt=-1};function se(E){let j=Te.get(E);return(j.__readFormat!==E.format||j.__readType!==E.type)&&(j.__readFormat=E.format,j.__readType=E.type,j.__formatReadable=fn.textureFormatReadable(E.format),j.__typeReadable=fn.textureTypeReadable(E.type)),j}this.readRenderTargetPixels=function(E,j,gt,ct,ut,qt,fe,jt=0){if(!(E&&E.isWebGLRenderTarget)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let te=Te.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&fe!==void 0&&(te=te[fe],Array.isArray(te)&&(te=te[0])),te){Yt.bindFramebuffer(tt.FRAMEBUFFER,te);try{let xe=E.textures[jt],Ie=xe.format,Ze=xe.type;E.textures.length>1&&tt.readBuffer(tt.COLOR_ATTACHMENT0+jt);let de=se(xe);if(de.__formatReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(de.__typeReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=E.width-ct&&gt>=0&&gt<=E.height-ut&&tt.readPixels(j,gt,ct,ut,Ot.convert(Ie),Ot.convert(Ze),qt)}finally{let xe=Pt!==null?Te.get(Pt).__webglFramebuffer:null;Yt.bindFramebuffer(tt.FRAMEBUFFER,xe)}}},this.readRenderTargetPixelsAsync=async function(E,j,gt,ct,ut,qt,fe,jt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let te=Te.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&fe!==void 0&&(te=te[fe],Array.isArray(te)&&(te=te[0])),te)if(j>=0&&j<=E.width-ct&&gt>=0&&gt<=E.height-ut){Yt.bindFramebuffer(tt.FRAMEBUFFER,te);let xe=E.textures[jt],Ie=xe.format,Ze=xe.type;E.textures.length>1&&tt.readBuffer(tt.COLOR_ATTACHMENT0+jt);let de=se(xe);if(de.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(de.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ie=tt.createBuffer();tt.bindBuffer(tt.PIXEL_PACK_BUFFER,ie),tt.bufferData(tt.PIXEL_PACK_BUFFER,qt.byteLength,tt.STREAM_READ),tt.readPixels(j,gt,ct,ut,Ot.convert(Ie),Ot.convert(Ze),0),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,null);let be=Pt!==null?Te.get(Pt).__webglFramebuffer:null;Yt.bindFramebuffer(tt.FRAMEBUFFER,be);let rn=tt.fenceSync(tt.SYNC_GPU_COMMANDS_COMPLETE,0);return tt.flush(),await r0(tt,rn,4),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,ie),tt.getBufferSubData(tt.PIXEL_PACK_BUFFER,0,qt),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,null),tt.deleteBuffer(ie),tt.deleteSync(rn),qt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,j=null,gt=0){let ct=Math.pow(2,-gt),ut=Math.floor(E.image.width*ct),qt=Math.floor(E.image.height*ct),fe=j!==null?j.x:0,jt=j!==null?j.y:0;Ce.setTexture2D(E,0),tt.copyTexSubImage2D(tt.TEXTURE_2D,gt,0,0,fe,jt,ut,qt),Yt.unbindTexture()},this.copyTextureToTexture=function(E,j,gt=null,ct=null,ut=0,qt=0){let fe,jt,te,xe,Ie,Ze,de,ie,be,rn=E.isCompressedTexture?E.mipmaps[qt]:E.image;if(gt!==null)fe=gt.max.x-gt.min.x,jt=gt.max.y-gt.min.y,te=gt.isBox3?gt.max.z-gt.min.z:1,xe=gt.min.x,Ie=gt.min.y,Ze=gt.isBox3?gt.min.z:0;else{let Ve=Math.pow(2,-ut);fe=Math.floor(rn.width*Ve),jt=Math.floor(rn.height*Ve),E.isDataArrayTexture?te=rn.depth:E.isData3DTexture?te=Math.floor(rn.depth*Ve):te=1,xe=0,Ie=0,Ze=0}ct!==null?(de=ct.x,ie=ct.y,be=ct.z):(de=0,ie=0,be=0);let an=Ot.convert(j.format),Ln=Ot.convert(j.type),Jt;j.isData3DTexture?(Ce.setTexture3D(j,0),Jt=tt.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(Ce.setTexture2DArray(j,0),Jt=tt.TEXTURE_2D_ARRAY):(Ce.setTexture2D(j,0),Jt=tt.TEXTURE_2D),Yt.activeTexture(tt.TEXTURE0),Yt.pixelStorei(tt.UNPACK_FLIP_Y_WEBGL,j.flipY),Yt.pixelStorei(tt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),Yt.pixelStorei(tt.UNPACK_ALIGNMENT,j.unpackAlignment);let kn=Yt.getParameter(tt.UNPACK_ROW_LENGTH),Ke=Yt.getParameter(tt.UNPACK_IMAGE_HEIGHT),Yn=Yt.getParameter(tt.UNPACK_SKIP_PIXELS),Rn=Yt.getParameter(tt.UNPACK_SKIP_ROWS),Ss=Yt.getParameter(tt.UNPACK_SKIP_IMAGES);Yt.pixelStorei(tt.UNPACK_ROW_LENGTH,rn.width),Yt.pixelStorei(tt.UNPACK_IMAGE_HEIGHT,rn.height),Yt.pixelStorei(tt.UNPACK_SKIP_PIXELS,xe),Yt.pixelStorei(tt.UNPACK_SKIP_ROWS,Ie),Yt.pixelStorei(tt.UNPACK_SKIP_IMAGES,Ze);let Gi=E.isDataArrayTexture||E.isData3DTexture,ws=j.isDataArrayTexture||j.isData3DTexture;if(E.isDepthTexture){let Ve=Te.get(E),pn=Te.get(j),di=Te.get(Ve.__renderTarget),xn=Te.get(pn.__renderTarget);Yt.bindFramebuffer(tt.READ_FRAMEBUFFER,di.__webglFramebuffer),Yt.bindFramebuffer(tt.DRAW_FRAMEBUFFER,xn.__webglFramebuffer);for(let yn=0;yn<te;yn++)Gi&&(tt.framebufferTextureLayer(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,Te.get(E).__webglTexture,ut,Ze+yn),tt.framebufferTextureLayer(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,Te.get(j).__webglTexture,qt,be+yn)),tt.blitFramebuffer(xe,Ie,xe+fe,Ie+jt,de,ie,de+fe,ie+jt,tt.DEPTH_BUFFER_BIT,tt.NEAREST);Yt.bindFramebuffer(tt.READ_FRAMEBUFFER,null),Yt.bindFramebuffer(tt.DRAW_FRAMEBUFFER,null)}else if(ut!==0||E.isRenderTargetTexture||Te.has(E)){let Ve=Te.get(E),pn=Te.get(j);Yt.bindFramebuffer(tt.READ_FRAMEBUFFER,Y),Yt.bindFramebuffer(tt.DRAW_FRAMEBUFFER,ht);for(let di=0;di<te;di++)Gi?tt.framebufferTextureLayer(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,Ve.__webglTexture,ut,Ze+di):tt.framebufferTexture2D(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,Ve.__webglTexture,ut),ws?tt.framebufferTextureLayer(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,pn.__webglTexture,qt,be+di):tt.framebufferTexture2D(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,pn.__webglTexture,qt),ut!==0?tt.blitFramebuffer(xe,Ie,xe+fe,Ie+jt,de,ie,de+fe,ie+jt,tt.COLOR_BUFFER_BIT,tt.NEAREST):ws?tt.copyTexSubImage3D(Jt,qt,de,ie,be+di,xe,Ie,fe,jt):tt.copyTexSubImage2D(Jt,qt,de,ie,xe,Ie,fe,jt);Yt.bindFramebuffer(tt.READ_FRAMEBUFFER,null),Yt.bindFramebuffer(tt.DRAW_FRAMEBUFFER,null)}else ws?E.isDataTexture||E.isData3DTexture?tt.texSubImage3D(Jt,qt,de,ie,be,fe,jt,te,an,Ln,rn.data):j.isCompressedArrayTexture?tt.compressedTexSubImage3D(Jt,qt,de,ie,be,fe,jt,te,an,rn.data):tt.texSubImage3D(Jt,qt,de,ie,be,fe,jt,te,an,Ln,rn):E.isDataTexture?tt.texSubImage2D(tt.TEXTURE_2D,qt,de,ie,fe,jt,an,Ln,rn.data):E.isCompressedTexture?tt.compressedTexSubImage2D(tt.TEXTURE_2D,qt,de,ie,rn.width,rn.height,an,rn.data):tt.texSubImage2D(tt.TEXTURE_2D,qt,de,ie,fe,jt,an,Ln,rn);Yt.pixelStorei(tt.UNPACK_ROW_LENGTH,kn),Yt.pixelStorei(tt.UNPACK_IMAGE_HEIGHT,Ke),Yt.pixelStorei(tt.UNPACK_SKIP_PIXELS,Yn),Yt.pixelStorei(tt.UNPACK_SKIP_ROWS,Rn),Yt.pixelStorei(tt.UNPACK_SKIP_IMAGES,Ss),qt===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0&&tt.generateMipmap(Jt),Yt.unbindTexture()},this.initRenderTarget=function(E){Te.get(E).__webglFramebuffer===void 0&&Ce.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ce.setTextureCube(E,0):E.isData3DTexture?Ce.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ce.setTexture2DArray(E,0):Ce.setTexture2D(E,0),Yt.unbindTexture()},this.resetState=function(){mt=0,lt=0,Pt=null,Yt.reset(),Wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(t),e.unpackColorSpace=$e._getUnpackColorSpace()}};var X0={type:"change"},xf={type:"start"},Y0={type:"end"},jh=new vr,q0=new Ri,ab=Math.cos(70*Qd.DEG2RAD),Wn=new q,wi=2*Math.PI,sn={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},gf=1e-6,Qh=class extends hl{constructor(t,e=null){super(t,e),this.state=sn.NONE,this.target=new q,this.cursor=new q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Tr.ROTATE,MIDDLE:Tr.DOLLY,RIGHT:Tr.PAN},this.touches={ONE:Ar.ROTATE,TWO:Ar.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new q,this._lastQuaternion=new Pi,this._lastTargetPosition=new q,this._quat=new Pi().setFromUnitVectors(t.up,new q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new $a,this._sphericalDelta=new $a,this._scale=1,this._panOffset=new q,this._rotateStart=new ue,this._rotateEnd=new ue,this._rotateDelta=new ue,this._panStart=new ue,this._panEnd=new ue,this._panDelta=new ue,this._dollyStart=new ue,this._dollyEnd=new ue,this._dollyDelta=new ue,this._dollyDirection=new q,this._mouse=new ue,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=lb.bind(this),this._onPointerDown=ob.bind(this),this._onPointerUp=cb.bind(this),this._onContextMenu=gb.bind(this),this._onMouseWheel=db.bind(this),this._onKeyDown=fb.bind(this),this._onTouchStart=pb.bind(this),this._onTouchMove=mb.bind(this),this._onMouseDown=hb.bind(this),this._onMouseMove=ub.bind(this),this._interceptControlDown=xb.bind(this),this._interceptControlUp=_b.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=sn.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(X0),this.update(),this.state=sn.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Wn.copy(e).sub(this.target),Wn.applyQuaternion(this._quat),this._spherical.setFromVector3(Wn),this.autoRotate&&this.state===sn.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=wi:n>Math.PI&&(n-=wi),s<-Math.PI?s+=wi:s>Math.PI&&(s-=wi),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Wn.setFromSpherical(this._spherical),Wn.applyQuaternion(this._quatInverse),e.copy(this.target).add(Wn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let l=Wn.length();o=this._clampDistance(l*this._scale);let u=l-o;this.object.position.addScaledVector(this._dollyDirection,u),this.object.updateMatrixWorld(),r=!!u}else if(this.object.isOrthographicCamera){let l=new q(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=u!==this.object.zoom;let h=new q(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(l),this.object.updateMatrixWorld(),o=Wn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(jh.origin.copy(this.object.position),jh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(jh.direction))<ab?this.object.lookAt(this.target):(q0.setFromNormalAndCoplanarPoint(this.object.up,this.target),jh.intersectPlane(q0,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>gf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>gf||this._lastTargetPosition.distanceToSquared(this.target)>gf?(this.dispatchEvent(X0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?wi/60*this.autoRotateSpeed*t:wi/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Wn.setFromMatrixColumn(e,0),Wn.multiplyScalar(-t),this._panOffset.add(Wn)}_panUp(t,e){this.screenSpacePanning===!0?Wn.setFromMatrixColumn(e,1):(Wn.setFromMatrixColumn(e,0),Wn.crossVectors(this.object.up,Wn)),Wn.multiplyScalar(t),this._panOffset.add(Wn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Wn.copy(s).sub(this.target);let r=Wn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,l=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(wi*this._rotateDelta.x/e.clientHeight),this._rotateUp(wi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(wi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-wi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(wi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-wi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(wi*this._rotateDelta.x/e.clientHeight),this._rotateUp(wi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,l=(t.pageY+e.y)*.5;this._updateZoomParameters(o,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ue,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function ob(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function lb(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function cb(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Y0),this.state=sn.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function hb(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Tr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=sn.DOLLY;break;case Tr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=sn.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=sn.ROTATE}break;case Tr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=sn.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=sn.PAN}break;default:this.state=sn.NONE}this.state!==sn.NONE&&this.dispatchEvent(xf)}function ub(i){switch(this.state){case sn.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case sn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case sn.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function db(i){this.enabled===!1||this.enableZoom===!1||this.state!==sn.NONE||(i.preventDefault(),this.dispatchEvent(xf),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Y0))}function fb(i){this.enabled!==!1&&this._handleKeyDown(i)}function pb(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ar.ROTATE:if(this.enableRotate===!1){this.state=sn.NONE;break}this._handleTouchStartRotate(i),this.state=sn.TOUCH_ROTATE;break;case Ar.PAN:if(this.enablePan===!1){this.state=sn.NONE;break}this._handleTouchStartPan(i),this.state=sn.TOUCH_PAN;break;default:this.state=sn.NONE}break;case 2:switch(this.touches.TWO){case Ar.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=sn.TOUCH_DOLLY_PAN;break;case Ar.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=sn.TOUCH_DOLLY_ROTATE;break;default:this.state=sn.NONE}break;default:this.state=sn.NONE}this.state!==sn.NONE&&this.dispatchEvent(xf)}function mb(i){switch(this._trackPointer(i),this.state){case sn.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case sn.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case sn.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case sn.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=sn.NONE}}function gb(i){this.enabled!==!1&&i.preventDefault()}function xb(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function _b(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ce={q:null,live:0,fell:{},pc:{}},yb=`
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
.grleg .grlf>summary{cursor:pointer;font-size:12.5px;color:#666;text-decoration:underline;margin:2px 0}`;function le(i,t){let e=i*374761393+t*668265263;return e=(e^e>>>13)*1274126177,((e^e>>>16)>>>0)/4294967295}function xi(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),l=r*r*(3-2*r),u=le(e,n),h=le(e+1,n),d=le(e,n+1),x=le(e+1,n+1);return u+(h-u)*o+(d-u)*l+(u-h-d+x)*o*l}function un(i,t,e=5){let n=0,s=.5,r=1;for(let o=0;o<e;o++)n+=s*xi(i*r,t*r),r*=2.03,s*=.5;return n}function _f(i,t,e=4){let n=0,s=.5,r=1;for(let o=0;o<e;o++){let l=1-Math.abs(xi(i*r,t*r)*2-1);n+=s*l*l,r*=2.1,s*=.5}return n}var ne=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},Bn=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e];function vb(i,t){let[e,n,s]=i.map(_=>_/255),r=Math.max(e,n,s),o=Math.min(e,n,s),l=(r+o)/2,u=0,h=0,d=r-o;d>1e-6&&(u=l>.5?d/(2-r-o):d/(r+o),h=r===e?(n-s)/d+(n<s?6:0):r===n?(s-e)/d+2:(e-n)/d+4,h/=6),u=Math.min(1,u*1.5+.08),l=t?Math.min(.36,Math.max(.24,l)):Math.min(.62,Math.max(.42,l));let x=l<.5?l*(1+u):l+u-l*u,p=2*l-x,g=_=>(_=(_+1)%1,_<1/6?p+(x-p)*6*_:_<.5?x:_<2/3?p+(x-p)*(2/3-_)*6:p);return[g(h+1/3)*255,g(h)*255,g(h-1/3)*255]}var vs=new Map;function tu(i){let t=0;for(let e=0;e<i.hn.length;e+=97)t+=i.hn[e]*(e+1);return(i.dataView&&i.place?"dv|":i.plain&&i.place?"pl|":"")+(i.place&&window.gsmNoRef?"nr|":"")+i.VX+","+i.VY+","+i.notes.length+","+t.toFixed(4)+","+i.notes.map(e=>e.k+":"+e.e+":"+Math.round(e.x)+":"+Math.round(e.y)).join(";")}async function K0(i,t){let e=t.__T||ce.T,n=ce.OPT||{},s=n.touch;if(!document.getElementById("gsm-relcss")){let a=document.createElement("style");a.id="gsm-relcss",a.textContent=yb,document.head.appendChild(a)}let r=t.VX,o=t.VY,l=t.CX,u=t.CY,h=(r-1)*l,d=(o-1)*u,x=58,p=.45,g=t.place||null,_=g&&!t.dataView?g:null,D=!!(g&&!_),m=document.createElement("div");m.className="grel pnet";{let a=i.querySelector(".grel");m.style.cssText="position:fixed;left:0;top:0;z-index:-1;visibility:hidden;pointer-events:none;box-sizing:content-box;width:"+(a&&a.clientWidth||i.clientWidth)+"px"}let y=!0;m._of=t,i.appendChild(m);let T=document.createElement("div");T.className="lbs",m.appendChild(T);let F=document.createElement("div");F.className="attr",F.style.display="none",F.textContent="Imagery \xA9 Esri, Maxar, Earthstar Geographics, and the GIS User Community \xB7 Powered by Esri",m.appendChild(F);let R=document.createElement("div");R.className="busy",R.textContent="Building the landscape\u2026",m.appendChild(R);let G=document.createElement("div");G.className="grbrand",G.innerHTML="<b>THE BEAR CANYON METHOD</b> \xB7 BY OPERATIONAL COHERENCE",G.style.display="none",G._of=t,i.appendChild(G);let H=document.createElement("div");H.className="grleg",H.style.display="none",H._of=t,i.appendChild(H);function b(a,c,f){let v=Math.max(0,Math.min(r-1.001,c/l)),M=Math.max(0,Math.min(o-1.001,f/u)),w=v|0,A=M|0,L=v-w,N=M-A,I=(U,O)=>a[O*r+U];return I(w,A)*(1-L)*(1-N)+I(w+1,A)*L*(1-N)+I(w,A+1)*(1-L)*N+I(w+1,A+1)*L*N}let P=12,Z=28,X=24,et=65,$=(t.notes||[]).filter(a=>a.e!=null),st=(a,c)=>{let f=1e9;for(let v of $){let M=(v.x-a)**2+(v.y-c)**2;M<f&&(f=M)}return Math.sqrt(f)},Y=220,ht=Math.max(2,Math.round(Y*d/h)),mt=new Float32Array(Y*ht);if(!_&&$.length)for(let a=0;a<ht;a++)for(let c=0;c<Y;c++)mt[a*Y+c]=st(c/(Y-1)*h,a/(ht-1)*d);let lt=(a,c)=>{let f=Math.max(0,Math.min(Y-1.001,a/h*(Y-1))),v=Math.max(0,Math.min(ht-1.001,c/d*(ht-1))),M=f|0,w=v|0,A=f-M,L=v-w,N=(I,U)=>mt[U*Y+I];return N(M,w)*(1-A)*(1-L)+N(M+1,w)*A*(1-L)+N(M,w+1)*(1-A)*L+N(M+1,w+1)*A*L},Pt=(a,c)=>_||!$.length?1:1-ne(P,Z,lt(a,c)),xt=(a,c)=>_||!$.length?1:1-ne(X,et,lt(a,c)),bt=0;if(!_)if(t.__hneu!=null)bt=t.__hneu;else{let a=Array.from(t.hn).sort((c,f)=>c-f);bt=a[a.length>>1]}let St=(a,c)=>{let f=b(t.hn,a,c)*x;if(_)return f;let v=xt(a,c);return v>.999?f:f*v+(bt*x+(un(a*.02+40,c*.02-9,3)-.5)*9)*(1-v)},re=_?156543.03392*Math.cos(Math.atan(Math.sinh(Math.PI*(1-2*(_.Y0+d/2/_.k)/256))))/_.k:1,Ee=_&&_.elev&&_.elev.hi>_.elev.lo?(_.elev.hi-_.elev.lo)/re:0,yt=Ee?Math.max(1,Math.min(2.5,140/Ee)):2.5,Kt=yt>1.05?"with heights exaggerated "+Math.round(yt*10)/10+"\xD7 so its slopes and benches show":"true to scale";function ee(a,c){let f=Math.floor(a),v=Math.floor(c),M=9,w=9,A=0;for(let L=-1;L<=1;L++)for(let N=-1;N<=1;N++){let I=f+L,U=v+N,O=I+le(I,U)-a,B=U+le(U+71,I+13)-c,z=O*O+B*B;z<M?(w=M,M=z,A=le(I+5,U+3)):z<w&&(w=z)}return[Math.sqrt(M),Math.sqrt(w),A]}let he=6,$t=(a,c,f)=>{let v=f/he+a*.025-c*.012+(un(a*.05+11,c*.05,3)-.5)*1.8,M=(un(a*.13+3,c*.13+8,4)-.5)*1.3,w=ee(a*.13+M*.5,c*.16)[2]-.5,A=ee(a*.34+9,c*.34+M)[2]-.5;return v+.3*Math.sin(v*2.1+1.3)+M+w*.6+A*.12},Ft=(a,c,f)=>{let v=f/he+a*.025-c*.012+(un(a*.05+11,c*.05,3)-.5)*1.8;return v+.3*Math.sin(v*2.1+1.3)+.12*Math.sin(v*4.7)};function Qt(a,c){if(_)return _.elev?_.elev(a,c)/re*yt:0;let f=.6,v=(St(a+f,c)-St(a-f,c))/(2*f),M=(St(a,c+f)-St(a,c-f))/(2*f),w=Math.hypot(v,M),A=ne(.25,1.1,w),L=w>1e-4?-M/w:1,N=w>1e-4?v/w:0,I=a*L+c*N,U=(a*v+c*M)/(w||1),O=(_f(I*.18+xi(a*.04,c*.04)*2,U*.025,3)-.4)*1.6*A,B=St(a,c),z=Ft(a,c,B),k=Math.floor(z),W=z-k,V=.2+.8*ne(.55,.7,le(k+77,31)*.6+xi(a*.035+k*1.7,c*.035-k*.9)*.7),at=ne(.5,1.25,w)*ne(.2,.45,un(I*.07+k*3.7,U*.05+5,3)),nt=(ne(.68,.9,W)-W+.29)*he*.95*at*V;return B+O*(1-.5*at)+nt+(un(a*.08+3,c*.08+7,4)-.5)*1.1*(1-.8*at)+(un(a*.35,c*.35,3)-.5)*.3*(1-.6*at)}let Ct=t.emo.length,me=t.emo.map(a=>/accept/i.test(a[0])?0:/indiff/i.test(a[0])?1:/distrust/i.test(a[0])?2:/aggress/i.test(a[0])?3:4),De=me.indexOf(4),ge=t.notes.filter(a=>a.e!=null),He=t.emo.map((a,c)=>vb(a[1],c===De)),Ge=me.indexOf(1),dn=[];if(Ge>=0&&!_){let a=ge.filter(M=>M.e===Ge),c=a.map((M,w)=>w),f=M=>c[M]===M?M:c[M]=f(c[M]),v=[];for(let M=0;M<a.length;M++)for(let w=M+1;w<a.length;w++)v.push([Math.hypot(a[M].x-a[w].x,a[M].y-a[w].y),M,w]);v.sort((M,w)=>M[0]-w[0]).forEach(([M,w,A])=>{M>95||f(w)===f(A)||(c[f(w)]=f(A),dn.push([a[w].x,a[w].y,a[A].x,a[A].y]))})}let nn=(a,c)=>{let f=0;return dn.forEach(([v,M,w,A])=>{let L=w-v,N=A-M,I=Math.max(0,Math.min(1,((a-v)*L+(c-M)*N)/(L*L+N*N||1))),U=(v+I*L-a)**2+(M+I*N-c)**2;f+=2.4*Math.exp(-U/(2*8*8))}),f};await e("land",0);let Tn=_||t.__ground?"":bb([ce.RS||6,n.lander==="js"?1:0,r,o,l,u,h,d,bt,Ct,...me,$.length,...$.flatMap(a=>[a.x,a.y,a.e])],t.hn),An=window.gsmLandGen||0,cn=Tn?(vs.get(tu(t)+Tn)||{}).hGrid?null:await Ms.get(Tn):null,Dn=Tn?cn?cn.ef:(vs.get(tu(t)+Tn)||{}).ef:null;t.__ground||(ce.FROM=cn?"saved":Dn?"kept":"fresh"),await e("land",.02);let Bt={w:150};if(Bt.h=Math.round(Bt.w*d/h),Bt.a=new Float32Array(Bt.w*Bt.h*(Ct+3)),Dn&&Dn.length===Bt.a.length)Bt.a.set(Dn);else for(let a=0;a<Bt.h;a++,await e("land",.1*a/Bt.h))for(let c=0;c<Bt.w;c++){let f=c/(Bt.w-1)*h,v=a/(Bt.h-1)*d,M=new Float32Array(Ct),w=(a*Bt.w+c)*(Ct+3);ge.forEach(W=>{M[W.e]+=Math.exp(-((W.x-f)**2+(W.y-v)**2)/(2*26*26))}),dn.length&&(M[Ge]+=nn(f,v));let A=0,L=0;for(let W=0;W<Ct;W++){let V=(M[W]*(W===De?1.6:1))**2.2;Bt.a[w+W]=V,L+=V,A+=M[W]}for(let W=0;W<Ct;W++)Bt.a[w+W]/=L||1;Bt.a[w+Ct]=ne(.04,.5,A),Bt.a[w+Ct+2]=dn.length?ne(.9,2,nn(f,v)):0;let N=[...M.keys()].sort((W,V)=>M[V]-M[W]),I=N[0],U=N[1],O=M[I],B=M[U];Bt.a[w+Ct+1]=Math.abs(me[I]-me[U])<2||me[I]===1||me[U]===1||B<.03?0:ne(.22,.42,B/(O+B));let z=-1,k=0;if(ge.forEach(W=>{let V=Math.exp(-((W.x-f)**2+(W.y-v)**2)/128);V>k&&(k=V,z=W.e)}),z>=0){let W=ne(.25,.7,k)*(1-Bt.a[w+z]);if(W>.001){for(let V=0;V<Ct;V++)Bt.a[w+V]=Bt.a[w+V]*(1-W)+(V===z?W:0);Bt.a[w+Ct+1]*=1-W,z!==Ge&&(Bt.a[w+Ct+2]*=1-W),Bt.a[w+Ct]=Math.max(Bt.a[w+Ct],W)}}{let W=Pt(f,v);Bt.a[w+Ct]*=W,Bt.a[w+Ct+1]*=W}}function tt(a,c){let f=Math.min(Bt.w-1.001,a/h*(Bt.w-1)),v=Math.min(Bt.h-1.001,c/d*(Bt.h-1)),M=f|0,w=v|0,A=f-M,L=v-w,N=(O,B,z)=>Bt.a[(B*Bt.w+O)*(Ct+3)+z],I=O=>N(M,w,O)*(1-A)*(1-L)+N(M+1,w,O)*A*(1-L)+N(M,w+1,O)*(1-A)*L+N(M+1,w+1,O)*A*L,U=[0,0,0];for(let O=0;O<Ct;O++){let B=I(O);U=[U[0]+He[O][0]*B,U[1]+He[O][1]*B,U[2]+He[O][2]*B]}return[U,I(Ct),I(Ct+1),I(Ct+2)]}let qn=(a,c)=>{if(_)return 0;let[,f,v,M]=tt(a,c);return(1-ne(.04,.3,f))*(1-ne(.02,.15,Math.max(v,M)))},hn=(a,c)=>{if(_)return 0;let[,f,v,M]=tt(a,c);return(1-ne(.3,.8,f))*(1-ne(.02,.15,v))*(1-ne(.05,.4,M))},fn=(a,c)=>{let f=Math.min(Bt.w-1,Math.round(a/h*(Bt.w-1))),v=Math.min(Bt.h-1,Math.round(c/d*(Bt.h-1))),M=[];for(let w=0;w<Ct;w++){let A=(L,N)=>Bt.a[(Math.max(0,Math.min(Bt.h-1,N))*Bt.w+Math.max(0,Math.min(Bt.w-1,L)))*(Ct+3)+w];M.push((2*A(f,v)+A(f-1,v)+A(f+1,v)+A(f,v-1)+A(f,v+1))/6)}return M},Yt=(a,c)=>{if(_||Ge<0)return 0;let[,f,v,M]=tt(a,c),w=fn(a,c),A=w[Ge],L=0;w.forEach((U,O)=>{O!==Ge&&U>L&&(L=U)});let N=me.indexOf(0),I=ne(.3,.6,f);return ne(.12,.28,A)*(1-ne(.15,.6,M))*(1-ne(.02,.15,v))*(1-ne(.9,.98,A)*ne(.7,.95,f))*(1-ne(.52,.7,L)*I)*(1-(N<0?0:ne(.2,.4,w[N]))*I)*ne(7,12,lt(a,c))},gn=0;function Te(a,c){if(_){if(!_.elev)return 0;let At=0,Ht=0;for(let Dt=-2;Dt<=2;Dt++)for(let _e=-2;_e<=2;_e++){let ye=Math.exp(-(Dt*Dt+_e*_e)/2.4);At+=ye*_.elev(Math.max(0,Math.min(h,a+Dt*.36)),Math.max(0,Math.min(d,c+_e*.36))),Ht+=ye}return At/Ht/re*yt}let f=.6,v=(St(a+f,c)-St(a-f,c))/(2*f),M=(St(a,c+f)-St(a,c-f))/(2*f),w=Math.hypot(v,M),A=ne(.25,1.1,w),L=w>1e-4?-M/w:1,N=w>1e-4?v/w:0,I=a*L+c*N,U=(a*v+c*M)/(w||1),O=(_f(I*.18+xi(a*.04,c*.04)*2,U*.025,3)-.4)*1.6*A,B=St(a,c),z=$t(a,c,B),k=Math.floor(z),W=z-k,V=.2+.8*ne(.55,.7,le(k+77,31)*.6+xi(a*.035+k*1.7,c*.035-k*.9)*.7),at=ne(.5,1.25,w)*ne(.2,.45,un(a*.07+k*3.7,c*.07+5,3)),nt=qn(a,c),_t=(.8+.2*Pt(a,c))*(1-.92*nt)*(1-.8*Yt(a,c)),J=(ne(.62,.86,W)-W+.29)*he*1*at*V*_t,Q=a+(un(a*.3,c*.3,3)-.5)*5,it=c+(un(a*.3+50,c*.3,3)-.5)*5,dt=ne(.3,1.2,w),pt=ee(Q*.24,it*.24),Tt=ee(Q*.6+4,it*.6),Et=(-(1-ne(0,.13,pt[1]-pt[0]))*.3+(pt[2]-.5)*.9-(1-ne(0,.14,Tt[1]-Tt[0]))*.05+(Tt[2]-.5)*.16)*dt*_t+(()=>{let At=ne(.62,1.05,w)*Pt(a,c)*(1-nt)*(1-Yt(a,c))*ne(.32,.5,un(a*.045+70,c*.045,2));if(At<.01)return 0;let Ht=(Dt,_e,ye)=>{let kt=(a*.82+c*.57)/Dt+(un(a*.05+ye,c*.05,3)-.5)*2.2,Lt=Math.floor((a*-.57+c*.82)/(Dt*2.1)+le(Math.floor(kt)+ye,9)*3),Ae=Math.floor(kt+le(Lt,ye)*.5),Ue=kt+le(Lt,ye)*.5-Ae;return(Ue<.84?Ue/.84:1-ne(.84,1,Ue))*_e*(.35+.95*le(Ae*7+ye,Lt*5))-_e*.4};return(Ht(9.5,6.6,3)+Ht(3.8,1.5,17))*At})()+(_f(Q*.07,it*.07,3)-.45)*2.2*dt+(un(a*.9,c*.9,4)-.5)*.32*(.25+dt);return gn=J+Et,B+O*.12*(1-.5*at)+gn*.3+(un(a*.08+3,c*.08+7,4)-.5)*1.1*(1-.8*at)+(un(a*.35,c*.35,3)-.5)*.3*(1-.6*at)}let Ce=_?5:ce.RS||6,C=Ce*(r-1)+1,S=Ce*(o-1)+1,ot=tu(t)+Tn,Ut=vs.has(ot),ft=vs.get(ot)||(cn&&cn.h.length===C*S&&cn.f.length===C*S&&cn.ef.length===Bt.a.length?{hGrid:cn.h,flow:cn.f,raw:cn.r}:{}),Nt=!ft.hGrid&&!t.__ground,zt=!!t.__ground,rt=ft.hGrid||new Float32Array(C*S),Mt=1e9,Gt=new Float32Array(C*S),K=2*(r-1)+1,wt=2*(o-1)+1,vt=()=>{let a=new Float32Array(K*wt);for(let c=0;c<wt;c++)for(let f=0;f<K;f++)a[c*K+f]=St(f/(K-1)*h,c/(wt-1)*d);return a};if(zt){let a=t.__base,c=vt(),f=new Float32Array(C*S),v=(K-1)/(C-1),M=(wt-1)/(S-1);for(let w=0;w<c.length;w++)c[w]-=a.r[w];for(let w=0;w<S;w++){let A=Math.min(wt-1.001,w*M),L=A|0,N=A-L;for(let I=0;I<C;I++){let U=Math.min(K-1.001,I*v),O=U|0,B=U-O,z=L*K+O;f[w*C+I]=a.h[w*C+I]+(c[z]*(1-B)+c[z+1]*B)*(1-N)+(c[z+K]*(1-B)+c[z+K+1]*B)*N}}rt=f,ft.hGrid=f,ft.flow=a.flow}let Vt=ce.LAND={by:"JavaScript"},Ot=!_&&n.lander!=="js",Wt=performance.now(),ae=a=>{let c=performance.now();Vt[a]=c-Wt,Wt=c},ke=0;if(!ft.hGrid&&Ot&&(Object.assign(Vt,await Gp({W:h,H:d,K:Ct,VX:r,VY:o,CX:l,CY:u,MX:C,MY:S,NDW:Y,NDH:ht,EW:Bt.w,EH:Bt.h,EA:Bt.a,NDG:mt,hn:t.hn,HNEU:bt,IND:Ge,ACC:me.indexOf(0),KN:$.length,soft:ce.soft},rt,Gt,a=>e("land",.1+.65*a))),ke=1),!ft.hGrid&&!ke)for(let a=0;a<S;a++,await e("land",.1+.65*a/S))for(let c=0;c<C;c++){let f=Te(c/(C-1)*h,a/(S-1)*d);rt[a*C+c]=f,Gt[a*C+c]=gn}ae("heights"),ce.GL&&ce.GL({pre:rt});let It=ft.flow||new Float32Array(C*S);ft.flow=It;let we=!1;if(Ot&&Nt){let a=await qp(rt,Gt,C,S,c=>e("land",.75+.2*c));a&&(rt.set(a[0]),It.set(a[1]),we=!0),Vt.shape=we?"worker":"page"}if(!_&&Nt&&!we){let a=rt.slice(),c=rt,f=h/(C-1),v=12345,M=()=>(v=v*1664525+1013904223>>>0,v/4294967296),w=[],A=3,L=0;for(let O=-A;O<=A;O++)for(let B=-A;B<=A;B++){let z=Math.max(0,A-Math.hypot(B,O));z>0&&(w.push([O*C+B,z]),L+=z)}w.forEach(O=>O[1]/=L);let N=Math.round(C*S*.26);if(Ot)await Vp(c,a,It,C,S,w,v,N,O=>e("land",.75+.2*O));else for(let O=0;O<N;O++,O&1023||await e("land",.75+.2*O/N)){let B=5+M()*(C-11),z=5+M()*(S-11),k=0,W=0,V=1,at=1,nt=0;for(let _t=0;_t<70;_t++){let J=B|0,Q=z|0,it=B-J,dt=z-Q,pt=Q*C+J,Tt=c[pt],Et=c[pt+1],At=c[pt+C],Ht=c[pt+C+1],Dt=(Et-Tt)*(1-dt)+(Ht-At)*dt,_e=(At-Tt)*(1-it)+(Ht-Et)*it,ye=Tt*(1-it)*(1-dt)+Et*it*(1-dt)+At*(1-it)*dt+Ht*it*dt;k=k*.25-Dt*.75,W=W*.25-_e*.75;let kt=Math.hypot(k,W);if(kt<1e-6||(k/=kt,W/=kt,B+=k,z+=W,B<5||z<5||B>C-6||z>S-6))break;let Lt=B|0,Ae=z|0,Ue=B-Lt,je=z-Ae,Re=Ae*C+Lt,Fe=c[Re]*(1-Ue)*(1-je)+c[Re+1]*Ue*(1-je)+c[Re+C]*(1-Ue)*je+c[Re+C+1]*Ue*je-ye,We=Math.max(-Fe,.01)*V*at*3.2;if(It[pt]+=at,nt>We||Fe>0){let on=Fe>0?Math.min(Fe,nt):(nt-We)*.25;nt-=on,c[pt]+=on*(1-it)*(1-dt),c[pt+1]+=on*it*(1-dt),c[pt+C]+=on*(1-it)*dt,c[pt+C+1]+=on*it*dt}else{let on=Math.min((We-nt)*.22,-Fe);for(let[ii,Mi]of w){let Un=2.6+(c[pt+ii]-a[pt+ii]);c[pt+ii]-=on*Mi*Math.max(0,Math.min(1,Un))}nt+=on}V=Math.sqrt(Math.max(.05,V*V-Fe*3)),V>3&&(V=3),at*=.975}}ae("weather");let I=new Float32Array(c.length),U=new Float32Array(c.length);for(let O=0;O<c.length;O++)I[O]=c[O]-a[O];for(let O=0;O<3;O++,await e("land",.96))if(Ot)Wp(I,U,C,S);else{for(let B=0;B<S;B++)for(let z=0;z<C;z++){let k=B*C+z,W=z>1?2:z,V=z<C-2?2:C-1-z;U[k]=(I[k-W]+2*I[k-(W&&1)]+3*I[k]+2*I[k+(V&&1)]+I[k+V])/9}for(let B=0;B<S;B++)for(let z=0;z<C;z++){let k=B*C+z,W=B>1?2:B,V=B<S-2?2:S-1-B;I[k]=(U[k-W*C]+2*U[k-(W&&1)*C]+3*U[k]+2*U[k+(V&&1)*C]+U[k+V*C])/9}}for(let O=0;O<c.length;O++)c[O]=a[O]+I[O]*1.15+Gt[O]*.85*(1-Math.min(.6,It[O]/60))}if(!_&&Nt&&!we){let c=new Float32Array(rt.length),f=new Float32Array(rt.length);for(let v=0;v<2;v++,await e("land",.98)){if(Ot)Xp(rt,c,f,C,S,6);else{for(let M=0;M<S;M++)for(let w=0;w<C;w++){let A=0;for(let L=-6;L<=6;L++)A+=rt[M*C+Math.max(0,Math.min(C-1,w+L))];c[M*C+w]=A/(2*6+1)}for(let M=0;M<S;M++)for(let w=0;w<C;w++){let A=0;for(let L=-6;L<=6;L++)A+=c[Math.max(0,Math.min(S-1,M+L))*C+w];f[M*C+w]=A/(2*6+1)}}for(let M=0;M<rt.length;M++){let w=rt[M]-f[M];w>1.5&&(rt[M]=f[M]+1.5+(w-1.5)*.3)}}}ae("smooth"),ce.GL&&ce.GL({hGrid:rt,FLOW:It,raw:Gt});let ze=(a,c)=>It[Math.min(S-1,Math.round(c/d*(S-1)))*C+Math.min(C-1,Math.round(a/h*(C-1)))];for(let a=0;a<rt.length;a++)rt[a]<Mt&&(Mt=rt[a]);if(ft.hGrid=rt,zt)t.__land({hGrid:rt,EF:Bt});else{ft.raw||(ft.raw=vt()),ft.ef=ft.ef||Bt.a.slice(),ce.SIG=vf(t),Nt&&Tn&&Ms.put(Tn,{ef:ft.ef,h:rt,f:It,r:ft.raw},An);for(let a of[...vs.keys()])a!==ot&&vs.delete(a);vs.set(ot,ft)}let Xt=Mt-7;function Rt(a,c){let f=Math.max(0,Math.min(C-1.001,a/h*(C-1))),v=Math.max(0,Math.min(S-1.001,c/d*(S-1))),M=f|0,w=v|0,A=f-M,L=v-w,N=(I,U)=>rt[U*C+I];return N(M,w)*(1-A)*(1-L)+N(M+1,w)*A*(1-L)+N(M,w+1)*(1-A)*L+N(M+1,w+1)*A*L}await e("paint",0);let ve=_?4096:ce.TW||4096,Ye=Math.round(ve*d/h),ci=t.__into||null,hi=ci?ci.tcv:ft.tcv||document.createElement("canvas");!ci&&!ft.tcv&&(hi.width=ve,hi.height=Ye);let ui=_?null:ci?ci.ncv:ft.ncv||document.createElement("canvas");ui&&!ci&&!ft.ncv&&(ui.width=ve,ui.height=Ye);let _i=_?null:ci?ci.mcv:ft.mcv||document.createElement("canvas");_i&&!ci&&!ft.mcv&&(_i.width=ve,_i.height=Ye);let bs=Ce,ei=Math.floor((C-1)/bs)+1,zi=Math.floor((S-1)/bs)+1,Pr=ft.hao||new Float32Array(ei*zi);if(!_&&!ft.hao)for(let a=0;a<zi;a++,await e("paint",.03*a/zi))for(let c=0;c<ei;c++){let f=Math.min(h,c*bs/(C-1)*h),v=Math.min(d,a*bs/(S-1)*d),M=Rt(f,v),w=0;for(let A=0;A<8;A++){let L=A*Math.PI/4+.3,N=Math.cos(L),I=Math.sin(L),U=0;for(let O of[1.5,3,5,8,12,17,24]){let B=f+N*O,z=v+I*O;if(B<0||z<0||B>h||z>d)break;U=Math.max(U,(Rt(B,z)-M)/O)}w+=U/Math.sqrt(1+U*U)}Pr[a*ei+c]=w/8}_||(ft.hao=Pr);let Tl=(a,c)=>{let f=Math.max(0,Math.min(ei-1.001,a/h*(C-1)/bs)),v=Math.max(0,Math.min(zi-1.001,c/d*(S-1)/bs)),M=f|0,w=v|0,A=f-M,L=v-w,N=(I,U)=>Pr[U*ei+I];return N(M,w)*(1-A)*(1-L)+N(M+1,w)*A*(1-L)+N(M,w+1)*(1-A)*L+N(M+1,w+1)*A*L};async function Ir(a,c,f){c=c||[[0,0,ve,Ye]],f=f||{};let v=hi.getContext("2d"),M=f.img||(f.img=v.createImageData(ve,Ye)),w=M.data,A=a&&a.data,L=ui?f.DT||(f.DT=new Float32Array(ve*Ye)):null,N=ui?f.RW||(f.RW=new Uint8Array(ve*Ye)):null,I=f.SWA||(f.SWA=new Uint8Array(ve*Ye)),U=f.EMA||(f.EMA=new Uint8Array(ve*Ye)),O=[98,108,62],B=[140,134,86],z=[124,96,66],k=[86,68,50],W=[122,118,112],V=[168,160,148],at=Dt=>.3*Dt[0]+.59*Dt[1]+.11*Dt[2],nt=[184,170,150],_t=[176,144,126],J=[150,146,140],Q=[158,156,108],it=[104,96,88],dt=[150,138,94],pt=[100,112,64],Tt=[66,80,50],Et=[142,98,70],At=[100,74,56],Ht=[170,156,138];for(let Dt of c)for(let _e=Dt[1];_e<Dt[3];_e++,await e("paint",.03+.9*_e/Ye))for(let ye=Dt[0];ye<Dt[2];ye++){let kt=ye/(ve-1)*h,Lt=_e/(Ye-1)*d,Ae=h/ve*1.5,Ue=Rt(kt,Lt),je=(Rt(kt+Ae,Lt)-Rt(kt-Ae,Lt))/(2*Ae),Re=(Rt(kt,Lt+Ae)-Rt(kt,Lt-Ae))/(2*Ae),Fe=Math.hypot(je,Re),We=_?Ae:.55,on=(Rt(kt+We,Lt)-Rt(kt-We,Lt))/(2*We),ii=(Rt(kt,Lt+We)-Rt(kt,Lt-We))/(2*We),Mi=Math.hypot(on,ii),Un=Math.min(1,ze(kt,Lt)/26),Jn=Rt(kt+3*Ae,Lt)+Rt(kt-3*Ae,Lt)+Rt(kt,Lt+3*Ae)+Rt(kt,Lt-3*Ae)-4*Ue,Ji=un(kt*.08,Lt*.08,4),Vr=xi(kt*1.7,Lt*1.7),ds=le(ye,_e),va=un(kt*.05+9,Lt*.05,4),Ao=ne(.55,1.15,Mi+(Ji-.5)*.5)*(1-Un*.45),Ep=Yt(kt,Lt),Ro=Math.max(hn(kt,Lt),Ep),Tp=_?1:Pt(kt,Lt)*(1-Ro),Ns=Ao*Tp,zu=(1-.6*Ro)*Math.min(1,ne(.25,.55,Mi+Un*.2+(Ji-.5)*.6)*(1-Ns)+Ao*(1-Tp)*.85),[Gu,Ap,Wr,Vu]=tt(kt,Lt);_&&(Wr=0);let dr,Wl,Co,Rp=0,Wu=0;if(_)dr=Bn(O,B,ne(.35,.75,va)),Wl=Bn(z,k,ne(-.2,-.9,Ue/x)*.8),Co=Bn(W,V,Vr*.7).map(Pn=>Pn*(.92+.08*xi(kt*.6,Lt*.6)));else{let Pn=Math.max(Ns,Wr),Ds=Math.min(1,zu+ne(-.4,-1,Ue/x)*.5*(1-.75*Ro)*(1-Ns));if(Co=Wl=dr=[0,0,0],Pn>.003){let fr=Fe>1e-4?-Re/Fe:1,Fs=Fe>1e-4?je/Fe:0,Xr=kt*fr+Lt*Fs,Io=(kt*je+Lt*Re)/(Fe||1),Ma=$t(kt,Lt,St(kt,Lt)),qr=Ma*3,$i=Math.floor(Ma),Pp=qr-Math.floor(qr),Ip=le($i+300,17),tx=ne(.45,.6,Ma-$i)*(1-ne(.9,.97,Ma-$i)),ex=Ip<.42?Bn(nt,J,le($i+9,4)*.5):Ip<.75?Bn(_t,nt,le($i+2,8)*.6):Bn(J,_t,le($i+5,1)*.4),Lp=ne(.78,.98,Pp),Np=1-ne(0,.07,Pp),[nx,ix]=ee(kt*.4+qr*.2,Lt*.4+qr*.6),qu=1-ne(.015,.09,ix-nx),Dp=(1-ne(0,.06,Math.abs(Math.sin(Xr*.55+(xi(kt*.2,Lt*.2)-.5)*4))))*ne(.55,.75,le($i+40,2)),sx=ne(.62,.72,un(kt*.22+40,Lt*.22,3))*(1-qu)*.4,rx=0,Fp=un(kt*2.2,Lt*2.2,3)-.5;Co=Bn(Bn(ex,Q,sx),it,Math.max(rx,qu*.2,Dp*.15,Lp*.2,tx*.22)).map(ax=>ax*(1+Fp*.1)*(1+Np*.04)),Rp=(-.32*Lp+.08*Np-.45*qu-.25*Dp+.36*Fp)*.08}if(Ds>.003&&Ns<.997){let[fr,,Fs]=ee(kt*1.6,Lt*1.6),Xr=ne(.3,.16,fr)*ne(.62,.75,Fs);Wl=Bn(Bn(Et,At,ne(-.2,-.9,Ue/x)*.8+(xi(kt*.3,Lt*.3)-.5)*.5),Ht.map(Io=>Io*(.8+.25*Fs)),0)}if(Ds<.997&&Ns<.997){let fr=xi(kt*6.5,Lt*6.5)*.65+xi(kt*13.1,Lt*13.1)*.35,Fs=un(kt*.6+7,Lt*.6-3,2);dr=Bn(Bn(pt,dt,ne(.3,.7,va)),Tt,ne(.55,.85,Fs)*.3).map($i=>$i*(.94+.12*fr)),Wu+=(.06*(fr-.5)+.08*(Fs-.5))*(1-Ds);let Xr=xi(kt*22+xi(kt*3,Lt*3)*2,Lt*5.5)-.5,Io=ne(.62,.74,un(kt*.18-13,Lt*.18+5,3))*(1-ne(.4,.75,va)),Ma=ne(.5,.72,un(kt*.035+21,Lt*.035-4,3)),qr=ne(.55,.8,le(ye*3+1,_e*7+2));dr=Bn(dr.map($i=>$i*(1+Xr*.14)),Bn(Et,Ht,.35+qr*.35),Io*.7),dr=Bn(dr,[92,78,58],Ma*.35*(.6+.4*xi(kt*2.5,Lt*2.5))),Wu+=(Xr*.05+qr*Io*.08)*(1-Ds)}}let Xu=(_e*ve+ye)*4,si=A?[A[Xu],A[Xu+1],A[Xu+2]]:Bn(Bn(dr,Wl,zu+ne(-.4,-1,Ue/x)*.5*(1-.75*Ro)*(1-Ns)),Co,Ns),jg=A?1:_?.93+.14*ds:.96+.08*ds;si=si.map(Pn=>Pn*jg);let Po=Math.max(-.28,Math.min(.18,-Jn*(_?.5:.11)));if(!_){Po=Math.max(-.3,Po*.5-Tl(kt,Lt)*.12);let Pn=Rt(kt+Ae,Lt)+Rt(kt-Ae,Lt)+Rt(kt,Lt+Ae)+Rt(kt,Lt-Ae)-4*Ue;Po+=Math.min(.1,Math.max(0,-Pn-.02)*.6)*ne(.15,.5,Fe)}if(si=si.map(Pn=>Pn*(1+Po)),_){let Pn=(Rt(kt+Ae,Lt)-Rt(kt-Ae,Lt))/(2*Ae),Ds=(Rt(kt,Lt+Ae)-Rt(kt,Lt-Ae))/(2*Ae),fr=Math.hypot(Pn,Ds,1),Fs=((Pn+Ds)*.7071+1)*.7071/fr/.7071-1;si=si.map(Xr=>Math.min(255,Xr*(1+Math.max(-.2,Math.min(.12,Fs*.3)))))}Wr>.01&&(si=Bn(si,Co.map(Pn=>Pn*(1+Po)),Wr*.85));let Cp=at(si),Qg=at(Gu)||1;if(si=Bn(si,_?Gu:Gu.map(Pn=>Math.min(255,Pn*Cp/Qg*1.05)),(_?t.plain?0:.42:p)*Ap*(1-Wr)),Vu>.01&&!(_&&t.plain)){let Pn=Math.max(.72,Math.min(1.12,.45+.55*Cp/122));si=Bn(si,He[Ge].map(Ds=>Ds*Pn),.8*Vu)}let Xl=(_e*ve+ye)*4;if(w[Xl]=si[0],w[Xl+1]=si[1],w[Xl+2]=si[2],w[Xl+3]=255,L){let Pn=Math.max(Ns,Wr);L[_e*ve+ye]=Wu*(1-Pn)+Rp*Pn,N[_e*ve+ye]=Pn*255,I[_e*ve+ye]=255*Math.min(1,zu+ne(-.4,-1,Ue/x)*.5*(1-.75*Ro)*(1-Ns)),U[_e*ve+ye]=255*Math.min(1,Math.max(Ap*(1-Wr)*(1-.5*Ep),Vu))}}if(c.forEach(Dt=>v.putImageData(M,0,0,Dt[0],Dt[1],Dt[2]-Dt[0],Dt[3]-Dt[1])),L){let Dt=ui.getContext("2d"),_e=f.ni||(f.ni=Dt.createImageData(ve,Ye)),ye=_e.data,kt=.5/(h/ve),Lt=c.map(Re=>[Re[0]?Re[0]+1:0,Re[1]?Re[1]+1:0,Re[2]<ve?Re[2]-1:ve,Re[3]<Ye?Re[3]-1:Ye]);for(let Re of Lt)for(let Fe=Re[1];Fe<Re[3];Fe++,await e("paint",.93+.05*Fe/Ye))for(let We=Re[0];We<Re[2];We++){let on=L[Fe*ve+Math.max(0,We-1)],ii=L[Fe*ve+Math.min(ve-1,We+1)],Mi=L[Math.max(0,Fe-1)*ve+We],Un=L[Math.min(Ye-1,Fe+1)*ve+We],Jn=-(ii-on)/2*kt,Ji=(Un-Mi)/2*kt,Vr=Math.hypot(Jn,Ji,1),ds=(Fe*ve+We)*4;ye[ds]=(Jn/Vr*.5+.5)*255,ye[ds+1]=(Ji/Vr*.5+.5)*255,ye[ds+2]=(1/Vr*.5+.5)*255,ye[ds+3]=255}Lt.forEach(Re=>Dt.putImageData(_e,0,0,Re[0],Re[1],Re[2]-Re[0],Re[3]-Re[1]));let Ae=_i.getContext("2d"),Ue=f.mi||(f.mi=Ae.createImageData(ve,Ye)),je=Ue.data;for(let Re of c)for(let Fe=Re[1];Fe<Re[3];Fe++)for(let We=Re[0];We<Re[2];We++){let on=Fe*ve+We;je[4*on]=N[on],je[4*on+1]=I[on],je[4*on+2]=U[on],je[4*on+3]=255}c.forEach(Re=>Ae.putImageData(Ue,0,0,Re[0],Re[1],Re[2]-Re[0],Re[3]-Re[1]))}}function eu(a){let c=!a||!a.hGrid||a.hGrid.length!==rt.length||!a.EF,f=new Float32Array((C+1)*(S+1)),v=Ct+3,M=Bt.w,w=Bt.h,A=!c&&a.EF.a&&a.EF.a.length===Bt.a.length;if(!c)for(let z=0;z<S;z++)for(let k=0;k<C;k++){let W=z*C+k,V=Math.abs(rt[W]-a.hGrid[W])>.12?1:0;if(!V)if(!A)V=1;else{let at=(Math.round(z/(S-1)*(w-1))*M+Math.round(k/(C-1)*(M-1)))*v;for(let nt=0;nt<v;nt++)if(Math.abs(Bt.a[at+nt]-a.EF.a[at+nt])>.02){V=1;break}}f[(z+1)*(C+1)+k+1]=V+f[z*(C+1)+k+1]+f[(z+1)*(C+1)+k]-f[z*(C+1)+k]}let L=(z,k,W,V)=>f[(V+1)*(C+1)+W+1]-f[k*(C+1)+W+1]-f[(V+1)*(C+1)+z]+f[k*(C+1)+z],N=48,I=26,U=[],O=z=>Math.max(0,Math.min(C-1,Math.floor(z/h*(C-1)))),B=z=>Math.max(0,Math.min(S-1,Math.floor(z/d*(S-1))));for(let z=0;z<Ye;z+=N)for(let k=0;k<ve;k+=N){let W=k/(ve-1)*h-I,V=Math.min(ve,k+N)/(ve-1)*h+I,at=z/(Ye-1)*d-I,nt=Math.min(Ye,z+N)/(Ye-1)*d+I;if(!c&&L(O(W),B(at),Math.min(C-1,O(V)+1),Math.min(S-1,B(nt)+1))<=0)continue;let _t=[Math.max(0,k-2),Math.max(0,z-2),Math.min(ve,k+N+2),Math.min(Ye,z+N+2)];_t.k=k+","+z,_t.x=(k+N/2)/(ve-1)*h,_t.y=(z+N/2)/(Ye-1)*d,U.push(_t)}return U}let nu=null,ra={};if(ci||!ft.tcv){let a=0,c=ce.PAINT={by:"JavaScript"};if(!_&&n.painter!=="js")try{Object.assign(c,await Yp({TW:ve,TH:Ye,W:h,H:d,K:Ct,VX:r,VY:o,MX:C,MY:S,AOW:ei,AOH:zi,NDW:Y,NDH:ht,EF:Bt,hGrid:rt,FLOW:It,HAO:Pr,NDG:mt,hn:t.hn,HNEU:bt,IND:Ge,ACC:me.indexOf(0),KN:$.length,EMOC:He,tcv:hi,ncv:ui,mcv:_i,hash:le},f=>e("paint",.03+.97*f)),{by:"graphics chip"}),a=1}catch(f){let v=String(f&&f.message||f);if(v==="stopped"||v==="lost")throw f;c.why=v}if(!a)throw new Error("the graphics chip could not paint the ground: "+c.why);n.grab&&await n.grab({tcv:hi,ncv:ui,mcv:_i,js:()=>Ir(null)})}if(ci||(ft.tcv=hi,ui&&(ft.ncv=ui,ft.mcv=_i)),zt)return{hGrid:rt,EF:Bt};await e("bounce",0);let aa=ft.bnc||null;if(_i&&!aa){let a=ei,c=zi,f=document.createElement("canvas");f.width=a,f.height=c;let v=f.getContext("2d");v.imageSmoothingQuality="high",v.drawImage(hi,0,0,a,c);let M=v.getImageData(0,0,a,c).data,w=new Float32Array(a*c),A=new Float32Array(a*c*3),L=h/(a-1),N=d/(c-1);for(let nt=0;nt<c;nt++)for(let _t=0;_t<a;_t++)w[nt*a+_t]=Rt(_t*L,nt*N);let I=Math.hypot(290,175),U=-290/I,O=-175/I,B=215/I,z=Math.hypot(290,215,175),k=(nt,_t)=>{let J=Math.round(nt/L),Q=Math.round(_t/N);return J<0||Q<0||J>=a||Q>=c?-1:Q*a+J};for(let nt=0;nt<c;nt++,await e("bounce",0))for(let _t=0;_t<a;_t++){let J=nt*a+_t,Q=_t*L,it=nt*N,dt=1;for(let Dt=2;Dt<110;Dt+=1.5){let _e=k(Q+U*Dt,it+O*Dt);if(_e<0)break;if(w[_e]>w[J]+B*Dt+.6){dt=0;break}}let pt=(w[nt*a+Math.min(a-1,_t+1)]-w[nt*a+Math.max(0,_t-1)])/(2*L),Tt=(w[Math.min(c-1,nt+1)*a+_t]-w[Math.max(0,nt-1)*a+_t])/(2*N),Et=Math.hypot(pt,1,Tt),At=Math.max(0,(pt*290+215+Tt*175)/z/Et),Ht=[4.1*At*dt+1.2,3.85*At*dt+1.25,3.4*At*dt+1.35];for(let Dt=0;Dt<3;Dt++)A[J*3+Dt]=Ht[Dt]*Math.pow(M[J*4+Dt]/255,2.2)/Math.PI}let W=new Float32Array(a*c*4),V=20;for(let nt=0;nt<c;nt++,await e("bounce",nt/c))for(let _t=0;_t<a;_t++){let J=nt*a+_t,Q=((c-1-nt)*a+_t)*4;W[Q+3]=1;for(let it=0;it<V;it++){let dt=(it+le(_t,nt))/V*6.28318,pt=Math.cos(dt),Tt=Math.sin(dt),Et=0;for(let At=1.6;At<90;At*=1.16){let Ht=k(_t*L+pt*At,nt*N+Tt*At);if(Ht<0)break;let Dt=(w[Ht]-w[J])/At;if(Dt<=0)continue;let _e=Dt*Dt/(1+Dt*Dt);if(_e>Et){let ye=.5*(_e-Et)*6.28318/V;for(let kt=0;kt<3;kt++)W[Q+kt]+=A[Ht*3+kt]*ye;Et=_e}}}}let at=new Float32Array(W.length);for(let nt=0;nt<c;nt++)for(let _t=0;_t<a;_t++)for(let J=0;J<4;J++){let Q=0,it=0;for(let dt=-1;dt<=1;dt++)for(let pt=-1;pt<=1;pt++){let Tt=_t+pt,Et=nt+dt;Tt<0||Et<0||Tt>=a||Et>=c||(Q+=W[(Et*a+Tt)*4+J],it++)}at[(nt*a+_t)*4+J]=Q/it}aa=at,ci||(ft.bnc=at)}await e("scene",0);function iu(){if(!_)return;if(ft.placed){F.style.display="";return}let a=h/_.k,c=Math.max(1,Math.min(18,Math.round(Math.log2(ve*1.3/a)))),f,v,M,w,A=()=>{let B=2**c;f=Math.floor(_.X0*B/256),v=Math.floor((_.X0+a)*B/256),M=Math.floor(_.Y0*B/256),w=Math.floor((_.Y0+d/_.k)*B/256)};for(A();(v-f+1)*(w-M+1)>64&&c>1;)c--,A();let L=2**c,N=ve/(a*L),I=Ye/(d/_.k*L),U=(B,z)=>new Promise(k=>{let W=document.createElement("canvas");W.width=ve,W.height=Ye;let V=W.getContext("2d");z&&(V.fillStyle="#c9c4b8",V.fillRect(0,0,ve,Ye));let at=(v-f+1)*(w-M+1),nt=0,_t=()=>{--at===0&&k(nt?W:null)};setTimeout(()=>{at=1,_t()},2e4);for(let J=f;J<=v;J++)for(let Q=M;Q<=w;Q++){let it=new Image;it.crossOrigin="anonymous",it.onload=()=>{try{V.drawImage(it,(J*256-_.X0*L)*N,(Q*256-_.Y0*L)*I,256*N+1,256*I+1),nt++}catch{}_t()},it.onerror=_t,it.src=B.replace("{z}",c).replace("{y}",Q).replace("{x}",J)}}),O="https://server.arcgisonline.com/ArcGIS/rest/services/";Promise.all([U(O+"World_Imagery/MapServer/tile/{z}/{y}/{x}",1),U(O+"Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}"),U(O+"Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}")]).then(([B,z,k])=>{if(!Ei)return;let W=null;try{W=B&&B.getContext("2d").getImageData(0,0,ve,Ye)}catch{W=null}W&&Ir(W);let V=hi.getContext("2d");(t.plain||window.gsmNoRef?[]:[z,k]).forEach(at=>{if(at)try{V.drawImage(at,0,0)}catch{}}),(t.plain?[]:_.areas||[]).forEach(at=>{if(!at.pts||at.pts.length<3)return;V.beginPath(),at.pts.forEach((_t,J)=>V[J?"lineTo":"moveTo"](_t[0]/h*ve,_t[1]/d*Ye)),V.closePath();let nt=at.e==null?[255,255,255]:He[at.e];V.fillStyle=`rgba(${nt.map(_t=>_t|0).join(",")},0.5)`,V.fill(),V.lineJoin="round",V.lineWidth=10,V.strokeStyle="rgba(255,255,255,0.9)",V.stroke(),V.lineWidth=5,V.strokeStyle=`rgb(${nt.map(_t=>_t*.7|0).join(",")})`,V.stroke()}),W&&(ft.placed=1,F.style.display=""),Ke.needsUpdate=!0,Je=!0})}let Zt=new Kh({antialias:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"});ce.R=Zt;let ao=()=>{let a=Zt.getContext();a.readPixels(0,0,1,1,a.RGBA,a.UNSIGNED_BYTE,new Uint8Array(4))};Zt.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),Zt.shadowMap.enabled=!0,Zt.shadowMap.type=_?ta:ih,Zt.outputColorSpace=Qe,Zt.toneMapping=dl,Zt.toneMappingExposure=1.5;let oo=Math.min(2,window.devicePixelRatio||1);Zt.domElement.addEventListener("webglcontextlost",()=>{let a=!0;try{a=Ei}catch{}a&&Zt.domElement.isConnected&&ce.lost&&ce.lost()}),m.insertBefore(Zt.domElement,T),R.remove();let Me=new Xa;Me.background=new Le("#ffffff");let se=new pi(30,1.6,1,5e3),E=new Qh(se,Zt.domElement);E.enableDamping=!0,E.maxPolarAngle=Math.PI*(t.tall?.29:.47),E.minDistance=120,E.maxDistance=1400;let j=new Za(16777215,16777215,1);j.color.setRGB(1.05,1.2,1.44),j.groundColor.setRGB(.16,.12,.08),Me.add(j);let gt=new q(-290,215,-175),ct=a=>{let c=new Ka(16773340,4.1);return c.position.copy(gt),c.castShadow=!0,c.shadow.mapSize.set(a,a),c.shadow.bias=-4e-4,c.shadow.normalBias=.14,Object.assign(c.shadow.camera,{left:-260,right:260,top:200,bottom:-200,near:10,far:900}),Me.add(c),c},ut=ct(n.shadow);ut.shadow.autoUpdate=!1,ut.shadow.needsUpdate=!0;let qt=!0,fe=ct(n.shadow),jt=new Za(14673646,11569768,.24),te=new Ka(16777215,1);fe.shadow.autoUpdate=!1,Me.add(jt),te.castShadow=!0,te.shadow.mapSize.set(2048,2048),Object.assign(te.shadow.camera,{left:-230,right:230,top:230,bottom:-230,near:10,far:1e3}),te.shadow.bias=-8e-4,te.shadow.normalBias=.35,Me.add(te);let xe=a=>{ut.visible=j.visible=!a,fe.visible=jt.visible=te.visible=!!a};xe(!1);let Ie={n:{value:1e5},f:{value:2e5}},Ze=!0,de=()=>{if(!_&&Ze)Ie.n.value=1e5,Ie.f.value=2e5;else if(!_){let a=se.position.distanceTo(E.target);Ie.n.value=a*.9,Ie.f.value=a*1.5}Zt.render(Me,se)},ie=a=>a-h/2,be=a=>a-d/2,rn={value:0},an=a=>{a.uniforms.uMz=rn,a.vertexShader=`attribute float dh; attribute vec3 nn; uniform float uMz;
`+a.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
if (uMz > 0.0) objectNormal = normalize(mix(objectNormal, nn, uMz));`).replace("#include <begin_vertex>",`#include <begin_vertex>
if (uMz > 0.0) transformed.y += dh * uMz;`)},Ln=a=>(a.onBeforeCompile=an,a),Jt=new Zs(h,d,C-1,S-1);Jt.rotateX(-Math.PI/2);let kn=Jt.attributes.position;for(let a=0;a<C*S;a++)kn.setY(a,rt[a]);Jt.computeVertexNormals();let Ke=new Ii(hi);Ke.colorSpace=Qe,Ke.anisotropy=8;let Yn=new en({map:Ke,roughness:.95});if(ui){let a=new Ii(ui);a.anisotropy=8,Yn.normalMap=a,Yn.normalScale.set(1,1)}let Rn=null;aa&&(Rn=new $r(aa,ei,zi,Di,gi),Rn.minFilter=Rn.magFilter=$n,Rn.needsUpdate=!0);let Ss={};if(["cliff","slab","soil","grass","talus"].forEach(a=>{let c=new jn(ce.TEX[a]);c.wrapS=c.wrapT=Ba,c.colorSpace=Qe,c.anisotropy=8,c.needsUpdate=!0,Ss[a]=c}),_i){let a=new Ii(_i);Yn.userData.mt=a,Yn.onBeforeCompile=c=>{an(c),c.uniforms.rockMask={value:a},c.uniforms.bncM={value:Rn},["cliff","slab","soil","grass","talus"].forEach(f=>{c.uniforms["p_"+f]={value:Ss[f]}}),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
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
{ float hz = clamp((length(vViewPosition) - hazeN) / max(1.0, hazeF - hazeN), 0.0, 1.0); gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.86, 0.89, 0.93), hz * 0.2); }`).replace("uniform sampler2D rockMask;","uniform sampler2D rockMask; uniform float hazeN; uniform float hazeF;"),c.uniforms.hazeN=Ie.n,c.uniforms.hazeF=Ie.f}}let Gi=Jt.index,ws=(()=>{let a=Ce%2?Ce===3?3:1:2,c=[];if(a===1)return Gi;for(let f=0;f+a<S;f+=a)for(let v=0;v+a<C;v+=a){let M=f*C+v,w=M+a*C,A=M+a,L=w+a;c.push(M,w,A,w,L,A)}return new mi(new Uint32Array(c),1)})(),Ve=new Se(Jt,Yn);Ve.customDepthMaterial=Ln(new Ya({side:zn})),Ve.castShadow=Ve.receiveShadow=!0,Ve.userData.fix=1,Me.add(Ve);let pn=null,di=null;if(D){let a=window.gsmNoRef?null:g.ref,c=document.createElement("canvas");c.width=a?a.width:1600,c.height=a?a.height:Math.round(1600*d/h);let f=c.getContext("2d");if(a)try{f.drawImage(a,0,0)}catch{}try{let w=f.getImageData(0,0,c.width,c.height).data,A=new Uint8Array(c.width*c.height),L=0;for(let N=0;N<A.length;N++)A[N]=w[4*N+3],A[N]>60&&(L=1);L&&(pn={A,w:c.width,h:c.height})}catch{}(g.areas||[]).forEach(w=>{if(!w.pts||w.pts.length<3)return;let A=c.width/h,L=c.height/d;f.beginPath(),w.pts.forEach((I,U)=>f[U?"lineTo":"moveTo"](I[0]*A,I[1]*L)),f.closePath();let N=w.e==null?[255,255,255]:He[w.e];f.lineJoin="round",f.lineWidth=6,f.strokeStyle="rgba(255,255,255,0.9)",f.stroke(),f.lineWidth=3,f.strokeStyle=`rgb(${N.map(I=>I*.7|0).join(",")})`,f.setLineDash([10,6]),f.stroke(),f.setLineDash([])});let v=new Ii(c);v.colorSpace=Qe,v.anisotropy=8;let M=new Se(Jt,Ln(new en({map:v,transparent:!0,roughness:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4})));M.renderOrder=1,M.receiveShadow=!0,Me.add(M),di=M,F.textContent="Roads and place names \xA9 Esri, HERE, Garmin, \xA9 OpenStreetMap contributors, and the GIS User Community \xB7 Powered by Esri",a&&(F.style.display="")}let xn=[],yn=(a,c)=>{if(!pn)return 0;let f=Math.max(0,Math.min(pn.w-1,Math.round(a/h*(pn.w-1)))),v=Math.max(0,Math.min(pn.h-1,Math.round(c/d*(pn.h-1))));return pn.A[v*pn.w+f]/255},Fi=[],lo=[];if(!_){await e("plants",0);let a=[],c=[],f=2,v=[];(t.routes||[]).forEach(A=>A.pts.forEach((L,N)=>{N%3===0&&v.push(L)}));for(let A=3;A<d-3;A+=f,await e("plants",.4*A/d))for(let L=3;L<h-3;L+=f){let N=L+(le(L*7|0,A*13|0)-.5)*f,I=A+(le(A*11|0,L*5|0)-.5)*f,[,U,O,B]=tt(N,I);if(O>.03||B>.03||pn&&Math.max(yn(N,I),yn(N+1.5,I),yn(N-1.5,I),yn(N,I+1.5),yn(N,I-1.5))>.2)continue;let z=1e9;for(let pt of t.notes||[]){let Tt=Math.hypot(pt.x-N,pt.y-I);Tt<z&&(z=Tt)}let k=0;if(U>.34||Math.hypot(N-t.GOAL.x,I-t.GOAL.y)<24||Math.hypot(N-t.START.x,I-t.START.y)<12||v.some(pt=>Math.hypot(pt[0]-N,pt[1]-I)<7))continue;let W=.8,V=Math.hypot(Qt(N+W,I)-Qt(N-W,I),Qt(N,I+W)-Qt(N,I-W))/(2*W),at=2.4,nt=Math.hypot(St(N+at,I)-St(N-at,I),St(N,I+at)-St(N,I-at))/(2*at),_t=V>.55;if(_t&&nt>1.35)continue;let J=_t?1-ne(.55,1,nt):1,Q=un(N*.035+21,I*.035-4,3),it=le(N*31|0,I*17|0),dt=Math.max(1-ne(.04,.34,U),k);it<Math.min(.95,ne(.28,.58,Q)*1.05+.16+.42*ne(.46,.6,un(N*.075+80,I*.075+33,3)))*dt*(_t?J*.85:1)?a.push([N,I,.75+.5*le(I*3|0,N*9|0),le(N|0,I*29|0)]):it>1-(.16+ne(.3,.6,Q)*.12)*dt*(_t?.35+.65*J:1)?a.push([N,I,.4+.25*le(N*5|0,I*3|0),le(I*7|0,N|0)]):it>1-.85*dt*(1-.6*ne(.55,.75,Q))&&c.push([N,I,.95+.55*le(N*3|0,I*19|0),le(I*23|0,N*3|0)])}for(let A=0;A<85e3;A++,A&255||await e("plants",.4+.3*A/85e3)){let L=2+le(A,1201)*(h-4),N=2+le(A,1213)*(d-4),[,I,U,O]=tt(L,N),B=Yt(L,N)>.55&&O<.3;if(U>.03||!B&&(I>.34||O>.03)||le(A,1217)>(B?.8:1-ne(.1,.34,I))*(.35+.65*ne(.36,.52,un(L*.06+14,N*.06+3,3)))||Math.hypot(L-t.GOAL.x,N-t.GOAL.y)<24||Math.hypot(L-t.START.x,N-t.START.y)<12||v.some(W=>Math.hypot(W[0]-L,W[1]-N)<7)||pn&&yn(L,N)>.2)continue;let z=1.6;Math.hypot(Rt(L+z,N)-Rt(L-z,N),Rt(L,N+z)-Rt(L,N-z))/(2*z)>(B?2.3:1.5)||c.push([L,N,.7+.6*le(A,1223),le(A,1229)])}{let A=(L,N,I)=>{if(!(N<1))return;let U=0;L.forEach((O,B)=>{le(B,I)<N&&(L[U++]=O)}),L.length=U};A(a,n.trees,7001),A(c,n.grass,7013);for(let L=c.length-1;L>0;L--){let N=Math.floor(le(L,7027)*(L+1)),I=c[L];c[L]=c[N],c[N]=I}}let M=new Hn,w=(A,L,N)=>{L.forEach((I,U)=>{N(I),M.updateMatrix(),A.setMatrixAt(U,M.matrix)}),A.instanceMatrix.needsUpdate=!0,A.castShadow=!0,A.receiveShadow=!0,Me.add(A)};if(a.forEach(A=>xn.push([A[0],A[1]])),ce.CNT={trees:a.length,grass:c.length,treeAt:a.map(A=>[A[0],A[1]])},a.length){let L=Array.from({length:11},()=>[]);a.forEach((V,at)=>{let nt=le(at,5),_t=le(at,91),J=un(V[0]*.02+5,V[1]*.02,2);L[nt>.965?9:nt>.945?10:_t<ne(.3,.62,J)*.8+.12?le(at,7)*5|0:5+(le(at,7)*4|0)].push(V)});let N=V=>{let at=[],nt=[],_t=[],J=(Ht,Dt)=>le(Ht*17+V*131,Dt*11+V*3),Q=6.6+1.5*J(1,1),it=Q*(.24+.16*J(1,2)),dt=(it+Q)/2,pt=(Ht,Dt,_e,ye)=>{[Ht,Dt,_e].forEach((kt,Lt)=>{at.push(...kt);let Ae=kt[0]*.55,Ue=(kt[1]-dt)*.28+.75,je=kt[2]*.55,Re=Math.hypot(Ae,Ue,je);_t.push(Ae/Re,Ue/Re,je/Re),nt.push(ye[Lt],ye[Lt],ye[Lt]*.94)})},Tt=(Ht,Dt,_e,ye,kt)=>{let Lt=Math.min(1,Math.hypot(Ht,_e)/1.2),Ae=.5+.35*Lt+.3*(Dt-it)/(Q-it);for(let Ue=0;Ue<15;Ue++){let je=J(kt*31+Ue,1)*6.283,Re=J(kt*31+Ue,2)*1.5-.5,Fe=Math.sqrt(Math.max(0,1-Re*Re)),We=ye*(.75+.5*J(kt*31+Ue,3)),on=Fe*Math.cos(je),ii=Re,Mi=Fe*Math.sin(je),Un=-Math.sin(je)*.1,Jn=Math.cos(je)*.1;pt([Ht+on*We*.15-Un,Dt+ii*We*.15,_e+Mi*We*.15-Jn],[Ht+on*We*.15+Un,Dt+ii*We*.15,_e+Mi*We*.15+Jn],[Ht+on*We,Dt+ii*We,_e+Mi*We],[Ae*.6,Ae*.6,Ae*1.25])}},Et=24;for(let Ht=0;Ht<Et;Ht++){let Dt=Math.pow(Ht/(Et-1),.85),_e=it+(Q-it)*Dt*.95,ye=Ht*2.399+J(Ht,4),kt=(.55+.75*Math.sin(Math.min(1,Dt*1.05+.18)*2.9))*(.65+.7*J(Ht,5)),Lt=Math.max(.25,kt*1.35),Ae=Math.cos(ye),Ue=Math.sin(ye),je=.12+.3*J(Ht,6)*(.4+Dt);pt([0,_e-.05,0],[0,_e+.06,0],[Ae*Lt,_e+je*Lt,Ue*Lt],[.35,.35,.35]);let Re=Lt>.9?3:2;for(let Fe=0;Fe<Re;Fe++){let We=1-Fe*.32,on=(J(Ht*5+Fe,8)-.5)*.5*(Fe?1:.2);Tt(Ae*Lt*We-Ue*on,_e+je*Lt*We+.05,Ue*Lt*We+Ae*on,.5+.16*J(Ht*5+Fe,9),Ht*5+Fe)}}Tt(0,Q,0,.5,900),Tt(.08,Q-.45,.05,.55,901);let At=new bn;return At.setAttribute("position",new Oe(at,3)),At.setAttribute("normal",new Oe(_t,3)),At.setAttribute("color",new Oe(nt,3)),At},I=()=>{let V=[],at=[],nt=[];for(let J=0;J<22;J++){let Q=1.6+J*.22,it=J*2.399,dt=(.9-J*.03)*(.5+le(J,3)),pt=Math.cos(it),Tt=Math.sin(it);[[0,Q-.04,0],[0,Q+.04,0],[pt*dt,Q+(le(J,9)-.3)*.4,Tt*dt]].forEach(Et=>{V.push(...Et),at.push(0,1,0),nt.push(1,1,1)})}let _t=new bn;return _t.setAttribute("position",new Oe(V,3)),_t.setAttribute("normal",new Oe(at,3)),_t.setAttribute("color",new Oe(nt,3)),_t},U=V=>{let at=[],nt=[],_t=[],J=(Et,At)=>le(Et*13+V*101,At*7+V),Q=7+J(1,1)*.9,it=V%3===0,dt=(Et,At)=>{for(let Ht=0;Ht<3;Ht++){at.push(...Et[Ht]);let Dt=Et[Ht],_e=Math.hypot(Dt[0],Dt[2])||1,ye=Dt[0]/_e*.75,kt=Dt[2]/_e*.75,Lt=Math.hypot(ye,.8,kt);_t.push(ye/Lt,.8/Lt,kt/Lt),nt.push(...At[Ht])}},pt=17;for(let Et=0;Et<pt;Et++){let At=Et/(pt-1),Ht=1.15+(Q-1.15)*Math.pow(At,.92),Dt=(it?1.45*Math.sqrt(Math.max(0,1-At*At*.97))*(.7+.3*At):1.6*Math.pow(1-At,.82)+.07)*(.82+.36*J(Et,2)),_e=Math.max(4,Math.round(9-4*At));for(let ye=0;ye<_e;ye++){if(J(Et*9+ye,77)<.08)continue;let kt=(ye+J(Et,ye+20)*.7+Et*.38)/_e*6.2832,Lt=Dt*(.75+.45*J(Et*5+ye,9)),Ae=(.18+.32*(1-At))*Lt,Ue=Math.cos(kt),je=Math.sin(kt),Re=.2*Lt+.1,Fe=(Un,Jn,Ji)=>[Ue*Un-je*Jn,Ht-Ae*(Un/Lt)*(Un/Lt)+Ji,je*Un+Ue*Jn],We=Un=>{let Jn=Un*(.88+.24*J(Et*3+ye,31));return[Jn,Jn*1,Jn*.95]},on=We(.42),ii=We(.85),Mi=We(1.25);dt([Fe(0,0,.1),Fe(Lt*.55,Re*.35,.02),Fe(Lt,0,0)],[on,ii,Mi]),dt([Fe(0,0,.1),Fe(Lt,0,0),Fe(Lt*.55,-Re*.35,.02)],[on,Mi,ii]);for(let Un of[.35,.6,.82])for(let Jn of[1,-1]){let Ji=Lt*Un,Vr=Re*(1.35-Un*.7)*(.8+.5*J(Et*7+ye,Un*50|0)),ds=Fe(Ji-.1*Lt,0,.05),va=Fe(Ji+.12*Lt,0,.05),Ao=Fe(Ji+.2*Lt,Jn*Vr,-.07);dt(Jn>0?[ds,Ao,va]:[ds,va,Ao],[ii,Mi,ii])}}}let Tt=new bn;return Tt.setAttribute("position",new Oe(at,3)),Tt.setAttribute("normal",new Oe(_t,3)),Tt.setAttribute("color",new Oe(nt,3)),Tt},O=new rs(.04,.2,6.6,6);O.translate(0,3.3,0);let B=new en({color:16777215,roughness:.8,vertexColors:!0,side:gs,shadowSide:zn}),z=new en({color:7031348,roughness:.95}),k=new Le;B.side=zn,B.onBeforeCompile=V=>{V.fragmentShader=V.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;")};let W=V=>{M.position.set(ie(V[0]),Rt(V[0],V[1])-.2,be(V[1])),M.rotation.set((V[3]-.5)*.08,V[3]*6.28,(V[2]-1)*.1),M.scale.set(V[2]*(.85+.3*V[3]),V[2]*(.9+.25*le(V[0]*5|0,V[1]*5|0)),V[2]*(.85+.3*V[3]))};L.forEach((V,at)=>{if(!V.length)return;let nt=at<5?N(at):at===9?I():U(at);at!==9&&($0(nt),lo.push([nt,nt.attributes.position.count]));let _t=new qs(nt,B,V.length);w(_t,V,W),V.forEach((J,Q)=>{let it=le(J[0]*9|0,J[1]*3|0),dt=le(J[1]*9|0,J[0]*3|0)>.8?.05:0;at===9?k.setRGB(.5+.1*it,.47+.1*it,.43+.1*it,Qe):at===10?k.setRGB(.4+.06*it,.32+.05*it,.24,Qe):at<5?k.setRGB(.4+.1*it,.46+.08*it,.27+.05*J[3],Qe):k.setRGB(.3+.1*it+dt,.4+.08*it+dt*.6,.27+.05*J[3],Qe),_t.setColorAt(Q,k)})}),z.color.set(16777215);{let V=new qs(O,z,a.length),at=0,nt=[];L.forEach((_t,J)=>_t.forEach(Q=>{nt.push(Q),J<5?k.setRGB(.55,.36,.25,Qe):J===9?k.setRGB(.62,.59,.55,Qe):k.setRGB(.34,.28,.23,Qe),V.setColorAt(at++,k)})),w(V,nt,W)}}{let A=[[],[]];for(let L=0;L<2e4;L++,L&255||await e("plants",.75+.1*L/2e4)){let N=2+le(L,811)*(h-4),I=2+le(L,823)*(d-4),[,U,O,B]=tt(N,I),z=Yt(N,I)>.55&&B<.3;if(O>.03||!z&&(U>.3||B>.03)||Math.hypot(N-t.GOAL.x,I-t.GOAL.y)<24||Math.hypot(N-t.START.x,I-t.START.y)<8)continue;let k=1.6,W=Math.hypot(Rt(N+k,I)-Rt(N-k,I),Rt(N,I+k)-Rt(N,I-k))/(2*k);W>(z?2.3:1.5)||le(L,829)>(z?.12:0)+(.05+.5*ne(.42,.62,un(N*.07+30,I*.07+12,3)))*(.6+.6*ne(.4,.8,W))||v.some(V=>Math.hypot(V[0]-N,V[1]-I)<5)||A[L%3?1:0].push([N,I,.6+.75*le(L,839),le(L,853)])}A.forEach((L,N)=>{if(!L.length)return;let I=[],U=[],O=[];for(let V=0;V<210;V++){let at=V%4,nt=at*1.571+N,_t=at?Math.cos(nt)*.42:0,J=at?Math.sin(nt)*.42:0,Q=at?.55+.15*le(at,N):.72,it=le(V,3+N)*6.283,dt=-.1+1.1*le(V,5+N),pt=Math.sqrt(Math.max(0,1-dt*dt)),Tt=Q*(.72+.33*le(V,9+N)),Et=_t+pt*Math.cos(it)*Tt,At=.12+Math.max(0,dt*Tt*.95+(at?.1:.22)),Ht=J+pt*Math.sin(it)*Tt,Dt=.13+.06*le(V,21),_e=.5+.6*Math.min(1,At),ye=le(V,31)*6.283,kt=le(V,37)*1.2-.6;for(let Lt=0;Lt<3;Lt++){let Ae=ye+Lt*2.094;I.push(Et+Math.cos(Ae)*Dt,At+Math.sin(Ae)*Dt*.8+kt*.05,Ht+Math.sin(Ae+kt*2)*Dt);let Ue=Math.hypot(Et,At+.5,Ht);U.push(Et/Ue,(At+.5)/Ue,Ht/Ue);let je=_e*(.9+.2*le(V,41));O.push(je,je,je*.96)}}let B=new bn;B.setAttribute("position",new Oe(I,3)),B.setAttribute("normal",new Oe(U,3)),B.setAttribute("color",new Oe(O,3));let z=new en({color:16777215,roughness:.95,vertexColors:!0,side:zn});z.onBeforeCompile=V=>{V.fragmentShader=V.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;")};let k=new qs(B,z,L.length),W=new Le;w(k,L,V=>{M.position.set(ie(V[0]),Rt(V[0],V[1])-.05,be(V[1])),M.rotation.set(0,V[3]*6.28,0),M.scale.setScalar(V[2])}),L.forEach((V,at)=>{let nt=V[3];N?W.setRGB(.46+.08*nt,.48+.07*nt,.25,Qe):W.setRGB(.54+.08*nt,.51+.06*nt,.33,Qe),k.setColorAt(at,W)})})}{let A=[[],[],[]];for(let I=0;I<26e3;I++,I&255||await e("plants",.85+.1*I/26e3)){let U=2+le(I,201)*(h-4),O=2+le(I,307)*(d-4),[,B,z,k]=tt(U,O);if(k>.03||Math.hypot(U-t.GOAL.x,O-t.GOAL.y)<24||Math.hypot(U-t.START.x,O-t.START.y)<6)continue;let W=1.6,V=(Rt(U+W,O)-Rt(U-W,O))/(2*W),at=(Rt(U,O+W)-Rt(U,O-W))/(2*W),nt=Math.hypot(V,at);if(nt>1.3)continue;let _t=U+V/(nt||1)*6,J=O+at/(nt||1)*6,Q=Math.hypot(Rt(_t+W,J)-Rt(_t-W,J),Rt(_t,J+W)-Rt(_t,J-W))/(2*W),it=un(U*.09+60,O*.09,3),dt=Math.max(z,tt(Math.max(0,Math.min(h,_t)),Math.max(0,Math.min(d,J)))[2])>.15,pt=B<.34&&!(z>.15)?.012+(dt?.6*ne(.7,1.3,Q)*ne(.4,.6,it):0):z>.15?.3*ne(.4,.6,it):0;le(I,411)>pt||A[I%3].push([U,O,.2+(dt?1.15:.35)*Math.pow(le(I,503),3.4),le(I,607)])}let L=new en({map:Ss.slab,roughness:.95,flatShading:!0}),N=new Le;A.forEach((I,U)=>{if(!I.length)return;let O=new rl(1,1),B=O.attributes.position;for(let k=0;k<B.count;k++){let W=B.getX(k),V=B.getY(k),at=B.getZ(k),nt=.72+.55*le(Math.round(W*90)+U*7,Math.round(V*90)*3+Math.round(at*90));B.setXYZ(k,W*nt*1.15,Math.max(-.4,V*nt*.72),at*nt)}O.computeVertexNormals();let z=new qs(O,L,I.length);w(z,I,k=>{M.position.set(ie(k[0]),Rt(k[0],k[1])+k[2]*.15,be(k[1])),M.rotation.set((k[3]-.5)*.7,k[3]*40,(le(k[0]*9|0,4)-.5)*.7),M.scale.setScalar(k[2])}),I.forEach((k,W)=>{let V=.85+.3*k[3];N.setRGB(.95*V,.93*V,1.05*V),z.setColorAt(W,N)})})}if(c.length){let A=[];for(let O=0;O<20;O++){let B=O*2.399+le(O,3)*.6,z=.25+.35*le(O,7),k=1.1+.9*le(O,11),W=.055,V=Math.cos(B)*(.1+.4*le(O,17)),at=Math.sin(B)*(.1+.4*le(O,17)),nt=V+Math.cos(B)*z,_t=at+Math.sin(B)*z,J=-Math.sin(B)*W,Q=Math.cos(B)*W;A.push(V-J,0,at-Q,V+J,0,at+Q,nt,k,_t)}let N=new bn;N.setAttribute("position",new Oe(A,3)),N.computeVertexNormals();for(let O=0;O<N.attributes.normal.count;O++)N.attributes.normal.setXYZ(O,0,1,0);let I=new qs(N,(()=>{let O=new en({color:16777215,roughness:1,side:zn});return O.onBeforeCompile=B=>{B.fragmentShader=B.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;")},O})(),c.length),U=new Le;w(I,c,O=>{M.position.set(ie(O[0]),Rt(O[0],O[1])-.05,be(O[1])),M.rotation.set(0,O[3]*6.28,0),M.scale.set(O[2]*.85,O[2]*.75*(.9+.4*O[3]),O[2]*.85)}),c.forEach((O,B)=>{let z=O[3];{let k=ne(.4,.62,un(O[0]*.04+7,O[1]*.04+2,2));U.setRGB(.68-.12*z-.14*k,.6-.08*z-.05*k,.38-.08*z-.06*k,Qe)}I.setColorAt(B,U)}),I.castShadow=!1,Fi.push(I)}}function $0(a){let c=a.attributes.position.count/3,f=Array.from({length:c},(v,M)=>M);for(let v=c-1;v>0;v--){let M=Math.floor(le(v,7039)*(v+1)),w=f[v];f[v]=f[M],f[M]=w}["position","normal","color"].forEach(v=>{let M=a.attributes[v].array,w=new Float32Array(M.length);f.forEach((A,L)=>{for(let N=0;N<9;N++)w[9*L+N]=M[9*A+N]}),a.attributes[v].array.set(w)})}function Mf(a){let c=new bn,f=[],v=[];a.forEach(M=>{f.push(ie(M[0]),Rt(M[0],M[1]),be(M[1]),ie(M[0]),Xt,be(M[1]))});for(let M=0;M<a.length-1;M++){let w=2*M;v.push(w,w+1,w+2,w+2,w+1,w+3)}return c.setAttribute("position",new Oe(f,3)),c.setIndex(v),c.computeVertexNormals(),c}let j0=new en({color:g?1710359:3354925,roughness:1,side:zn}),bf=200,oa={s:[],n:[],w:[],e:[]};for(let a=0;a<=bf;a++){let c=a/bf;oa.s.push([c*h,d]),oa.n.push([h-c*h,0]),oa.w.push([0,c*d]),oa.e.push([h,d-c*d])}Object.values(oa).forEach(a=>{let c=new Se(Mf(a),j0);c.receiveShadow=!0,c.userData.wall=a,Me.add(c)});{let a=1e9;oa.s.forEach(f=>{a=Math.min(a,Rt(f[0],f[1]))});let c=a-Xt;if(c>1.5){let f=document.createElement("canvas");f.width=2048,f.height=96;let v=f.getContext("2d");v.fillStyle="#d8d4cc",v.textAlign="center",v.textBaseline="middle",v.font="600 52px Helvetica, Arial, sans-serif";let M="The Bear Canyon Method by Operational Coherence";"letterSpacing"in v&&(v.letterSpacing="4px"),v.fillText(M,1024,50);let w=Math.min(2040,v.measureText(M).width+40),A=Math.min(c*.42,9),L=A*f.width/f.height*.98,N=new Ii(f);N.colorSpace=Qe,N.anisotropy=8;let I=new Se(new Zs(Math.min(L,h*.9),A),new oi({map:N,transparent:!0,opacity:.85,depthWrite:!1}));L>h*.9&&(I.scale.y=h*.9/L),I.userData.fix=1,I.position.set(0,Xt+c*.5,d/2+.25),A>=4&&Me.add(I)}if(!(c>1.5)||Math.min(c*.42,9)<4){let f=document.createElement("canvas");f.width=2048,f.height=96;let v=f.getContext("2d");v.fillStyle="#55524c",v.textAlign="center",v.textBaseline="middle",v.font="600 52px Helvetica, Arial, sans-serif","letterSpacing"in v&&(v.letterSpacing="4px"),v.fillText("The Bear Canyon Method by Operational Coherence",1024,50);let M=new Ii(f);M.colorSpace=Qe,M.anisotropy=8;let w=7,A=Math.min(w*f.width/f.height*.98,h*.9),L=new oi({map:M,transparent:!0,opacity:.85,depthWrite:!1}),N=new Se(new Zs(A,w*A/(w*f.width/f.height*.98)),L);N.rotation.x=-Math.PI/2,N.userData.fix=1,N.position.set(0,Xt+.05,d/2+8),Me.add(N)}}let co=new Se(new ss(h+30,4,d+30),new en({color:15658732,roughness:.9}));co.position.y=Xt-2,co.receiveShadow=!0,co.userData.fix=1,Me.add(co);let Sf=t.notes.map(a=>[a.x,a.y]).concat([[t.GOAL.x,t.GOAL.y],[t.START.x,t.START.y]]),Q0=[0,Math.PI,.35,Math.PI-.35,-.35,Math.PI+.35,.8,Math.PI-.8,-.8,Math.PI+.8,Math.PI/2,-Math.PI/2];function wf(a,c){let v=(w,A)=>w>=3&&w<=h-3&&A>=3&&A<=d-3&&Sf.every(L=>Math.hypot(L[0]-w,L[1]-A)>=15),M=[a,c];if(!v(a,c))t:for(let w=4;w<=40;w+=4)for(let A of Q0){let L=a+Math.cos(A)*w,N=c+Math.sin(A)*w;if(v(L,N)){M=[L,N];break t}}return Sf.push(M),M}let Ef=(t.qpos||[]).map(a=>{if(!a)return a;let c=wf(a.x,a.y);return Object.assign({},a,{x:c[0],y:c[1]})}),Qs=(t.read||[]).map(a=>a.at?wf(a.at[0],a.at[1]):a.at),Es=[],Ts=new en({color:1118481,roughness:.6});function fi(a,c,f,v,M,w,A,L,N){let I=document.createElement("div");I.className="lb "+c+(N?" hit":""),I.textContent=a,T.appendChild(I);let U={el:I,v:new q(ie(f),Rt(f,v)+M,be(v)),pri:w,ax:A||0,ay:L||0,info:N};return Es.push(U),N&&(I.addEventListener("mouseenter",O=>{mn||er(U,O)}),I.addEventListener("mouseleave",()=>{mn||os()}),I.addEventListener("click",O=>{O.stopPropagation(),mn=mn===U?null:U,mn?er(U,O):os()})),U}let Al=[],tg=new qa({color:2236962,transparent:!0,opacity:.55}),Vi=t.clusters||null,su={},Tf=[];Vi&&Vi.list.forEach((a,c)=>a.ks.forEach(f=>{su[f]=c}));let Rl={},ho=[];Vi&&(t.read||[]).forEach((a,c)=>((a.text||"")+" "+(a.title||"")+" "+(a.cap||"")).replace(new RegExp("\\b"+(t.np||"N")+"(\\d+)\\b","g"),(f,v)=>((Rl[+v]=Rl[+v]||{})[c]=1,f)));function ru(a){ho.forEach(c=>{c.hid=!(a!=null&&c.rds[a]),c.hid&&(c.el.style.display="none")}),Je=!0}let uo=!!t.card;t.notes.forEach(a=>{if(uo)return;let c=Rt(a.x,a.y);if(Vi){let L=su[a.k],N=L!=null,I=a.e==null?16777215:new Le(`rgb(${t.emo[a.e][1].join(",")})`),U=new en({color:I,roughness:.5,transparent:!0,opacity:N?1:.5}),O=new Se(new br(N?2.4:1.5,14,10),U);O.position.set(ie(a.x),c+(N?7:4.5),be(a.y)),N&&(O.castShadow=!0),Me.add(O);let B=new oi({color:16777215,side:ti,transparent:!0,opacity:N?1:.5}),z=new Se(new br(N?3.1:1.9,14,10),B);z.position.copy(O.position),Me.add(z);let k=null;N&&(k=new Se(new rs(.3,.3,7,6),Ts),k.position.set(ie(a.x),c+3.5,be(a.y)),Me.add(k)),Tf.push({ci:N?L:-1,m:U,rm:B,st:k,base:N?1:.5});let W={el:document.createElement("div")};Rl[a.k]&&(W=fi((t.np||"N")+a.k,"nl",a.x,a.y,N?7:4.5,1,6,-8,{head:(t.np||"N")+a.k+" \xB7 "+(a.e==null?"no emotion marked":t.emo[a.e][0].toUpperCase())+(a.q?" \xB7 Q."+a.q:""),body:a.t||""}),W.head=O.position,W.isN=1,W.rds=Rl[a.k],W.hid=!0,W.el.style.display="none",ho.push(W)),Al.push({q:a.q,st:z,hd:O,lo:W,sp:null}),k&&Al.push({q:a.q,st:k,hd:O,lo:{el:document.createElement("div")},sp:null});return}let f=new Se(new rs(.4,.4,10,6),Ts);f.position.set(ie(a.x),c+5,be(a.y)),f.castShadow=!0,Me.add(f);let v=!String(a.t||"").trim(),M=new Se(new br(v?2.2:2.8,18,12),new en({color:a.e==null?16777215:new Le(`rgb(${t.emo[a.e][1].join(",")})`),roughness:.5}));M.position.set(ie(a.x),c+11,be(a.y)),M.castShadow=!0,Me.add(M);let w=v?fi("","nl nw",a.x,a.y,11,0,6,-8,{head:(t.np||"N")+a.k+" \xB7 "+(a.e==null?"no emotion marked":t.emo[a.e][0].toUpperCase())+(a.q?" \xB7 Q."+a.q:""),body:"No words on this note."}):fi((t.np||"N")+a.k,"nl",a.x,a.y,11,1,6,-8,{head:(t.np||"N")+a.k+" \xB7 "+(a.e==null?"no emotion marked":t.emo[a.e][0].toUpperCase())+(a.q?" \xB7 Q."+a.q:""),body:a.t||""});v&&(w.hid=!0);let A=null;if(t.spokes&&a.q){let L=Ef.find(N=>N&&N.q===a.q);if(L){let N=[];for(let I=0;I<=24;I++){let U=I/24,O=L.x+(a.x-L.x)*U,B=L.y+(a.y-L.y)*U;N.push(new q(ie(O),Rt(O,B)+1.4,be(B)))}A=new Qo(new bn().setFromPoints(N),tg),Me.add(A)}}w.head=M.position,w.isN=1,Al.push({q:a.q,st:f,hd:M,lo:w,sp:A})});let au=[];Ef.forEach(a=>{if(!a||uo)return;let c=Rt(a.x,a.y),f=new Se(new rs(.55,.55,18,6),Ts);f.position.set(ie(a.x),c+9,be(a.y)),f.castShadow=!0,Me.add(f);let v=new Se(new ss(7,4.2,.6),Ts);v.position.set(ie(a.x)+3.2,c+16.4,be(a.y)),v.castShadow=!0,Me.add(v),au.push(f,v),fi("Q."+a.q,"ql",a.x,a.y,16.4,2,-4,-10,{head:"Q."+a.q+(a.title?" \xB7 "+a.title:""),body:a.ans||"No answer written yet.",sm:a.n?"Placed at the middle of its "+a.n+" note"+(a.n>1?"s":"")+".":"No notes yet; placed on the line between present and goal."})});{let a=t.START,c=Rt(a.x,a.y),f=new Se(new rs(.6,.6,22,6),Ts);f.position.set(ie(a.x),c+11,be(a.y)),f.castShadow=!0,Me.add(f);let v=new Se(new ss(.5,7,11),new en({color:3054405,roughness:.55}));v.position.set(ie(a.x),c+18.5,be(a.y)+5.5),v.castShadow=!0,Me.add(v),fi("START","pl",a.x,a.y,24,3,-30,-24,g?{head:"START",body:"The note farthest from the goal. The ways run from here to the goal."}:{head:"START",body:"Where things stand now. The landscape runs from here toward the goal."})}let Af=(a,c,f)=>{let v=[];for(let M=0;M<=64;M++){let w=M/64*Math.PI*2,A=a+Math.cos(w)*f,L=c+Math.sin(w)*f;v.push(new q(ie(A),Rt(A,L)+.5,be(L)))}return v},Rf=[];[22,14,6].forEach(a=>{let c=Af(t.GOAL.x,t.GOAL.y,a);for(let f=0;f<64;f+=a>10?2:4)Rf.push(c[f])}),[22,14,6].forEach(a=>{let c=new Li(Af(t.GOAL.x,t.GOAL.y,a),!0);Me.add(new Se(new ms(c,80,1,6,!0),new en({color:16777215}))),Me.add(new Se(new ms(c,80,.5,6,!0),Ts))});{let a=t.GOAL,c=Rt(a.x,a.y),f=new Se(new rs(.6,.6,16,6),Ts);f.position.set(ie(a.x),c+8,be(a.y)),Me.add(f),f.scale.y=1.5,f.position.y=c+12;let v=document.createElement("canvas");v.width=96,v.height=64;{let A=v.getContext("2d");for(let L=0;L<6;L++)for(let N=0;N<4;N++)A.fillStyle=(L+N)%2?"#111111":"#ffffff",A.fillRect(L*16,N*16,16,16)}let M=new Ii(v);M.colorSpace=Qe,M.magFilter=In;let w=new Se(new ss(.5,8,12),new en({map:M,roughness:.6}));w.position.set(ie(a.x),c+20,be(a.y)+6),w.castShadow=!0,Me.add(w),fi("GOAL","pl",a.x,a.y,25,3,-22,-22,{head:"GOAL",body:t.goalText||"No goal written yet."})}if(!g){let a=-1e9;for(let w=0;w<=60;w++)a=Math.max(a,Rt(0,w/60*20));let c=fi("\u2191 HELP","side",0,2,0,4,-104,-10);c.rt=1,c.v.set(ie(-6),a+4,be(2));let f=fi("\u2193 HINDER","side hd",0,d-2,0,4,-128,-10);f.rt=1,f.v.set(ie(-6),(Rt(0,d-2)+Xt)/2,be(d)),fi("\u2190 PRESENT","side ax",0,d,0,4,0,10).v.set(ie(0),Xt,be(d)+4);let M=fi("FUTURE \u2192","side ax",h,d,0,4,-120,10);M.rt=1,M.v.set(ie(h),Xt,be(d)+4)}let tr=(t.read||[]).map((a,c)=>{let f=fi(String(c+1),"rdm",Qs[c][0],Qs[c][1],21,5,-11,-11,{head:c+1+" \xB7 "+(a.title||""),body:a.text||"",rd:c}),v=Rt(Qs[c][0],Qs[c][1]),M=new Se(new rs(.35,.35,20,6),Ts);M.position.set(ie(Qs[c][0]),v+10,be(Qs[c][1])),M.castShadow=!0,Me.add(M);let w=new Se(new br(2.6,16,12),Ts);w.position.set(ie(Qs[c][0]),v+21,be(Qs[c][1])),w.castShadow=!0,Me.add(w);let A=new Se(new jr(2.7,.35,6,24),new en({color:16777215}));return A.position.copy(w.position),Me.add(A),au.push(M,w,A),f.rim=A,f.head=w.position,f}),ni=document.createElement("div");ni.className="tip",m.appendChild(ni);let mn=null;function er(a,c){if(Cn&&Cn.paused==null)return;ni.innerHTML="";let f=document.createElement("b");f.textContent=a.info.head,ni.appendChild(f);let v=String(a.info.body||"");if(ni.appendChild(document.createTextNode(v.length>(a.info.long?900:420)?v.slice(0,400).replace(/\s+\S*$/,"")+"\u2026":v)),a.info.sm){let L=document.createElement("div");L.className="sm",L.textContent=a.info.sm,ni.appendChild(L)}ma=!0,ni.style.display="block";let M=m.getBoundingClientRect(),w=(c?c.clientX:M.left)-M.left,A=(c?c.clientY:M.top)-M.top;ni.style.left=Math.max(4+(parseFloat(T.style.left)||0),Math.min(M.width-ni.offsetWidth-4,w+12))+"px",ni.style.top=Math.max(4,A-10-ni.offsetHeight)+"px",tr.forEach((L,N)=>L.el.classList.toggle("on",N===a.info.rd)),ho.length&&ru(a.info.rd),t.onHL&&t.onHL(a.info.rd==null?null:a.info.rd),a.info.way&&As(a.info.way)}function os(){ma=!0,mn||As(null),ni.style.display="none",tr.forEach(a=>a.el.classList.remove("on")),ho.length&&ru(null),t.onHL&&t.onHL(null)}function Cf(a){let c=Zt.domElement.getBoundingClientRect(),f=a.clientX-c.left,v=a.clientY-c.top,M=null,w=20;return Es.forEach(A=>{if(!A.info||A.sx==null||A.off)return;let L=Math.hypot(A.sx-f,A.sy-v);L<w&&(w=L,M=A)}),M}let Pf=a=>{mn&&!m.contains(a.target)&&(mn=null,As(null),os())};document.addEventListener("click",Pf,!0);let Cl=null,la=0,If=()=>{la=0};["pointerup","pointercancel"].forEach(a=>window.addEventListener(a,If,!0)),Zt.domElement.addEventListener("pointerdown",()=>{la=1,Hl()},!0),Zt.domElement.addEventListener("pointermove",a=>{if(a.buttons||mn)return;let c=Cf(a);if(c){er(c,a);return}let f=Uf(a);if(As(f),f){let v=t.routes.find(M=>M.key===f);er({info:{head:f+" \xB7 "+v.name,body:v.text||""}},a)}else ni.style.display!=="none"&&os()}),Zt.domElement.addEventListener("pointerdown",a=>{Cl=[a.clientX,a.clientY]}),Zt.domElement.addEventListener("pointerup",a=>{if(!Cl||Math.hypot(a.clientX-Cl[0],a.clientY-Cl[1])>5)return;let c=Cf(a);if(c){mn=c,er(c,a);return}let f=Uf(a);if(f){let v=t.routes.find(M=>M.key===f);mn={info:{head:f+" \xB7 "+v.name,body:v.text||""}},As(f),er(mn,a)}else{let v=t.onGround&&lg(a),M=v&&t.onGround(v[0],v[1]);M?(mn={info:M},As(null),er(mn,a)):(mn=null,As(null),os())}}),Zt.domElement.addEventListener("pointerleave",()=>{mn||(As(null),ni.style.display!=="none"&&os())});let Pl=(t.routes&&t.routes[0]||{}).key||"A",ca={A:"#111111",B:"#f4f4f4",C:"#e0007a"},ls={},ou=[];function Wi(a,c,f,v,M,w,A){M=M||0,w=w??1,v=v||Math.max(60,Math.min(1400,Math.ceil(a.getLength()*(w-M)/.7)));let L=[],N=[],I=[];for(let B=0;B<=v;B++)L.push(a.getPointAt(M+(w-M)*B/v));let U=(B,z)=>Rt(B+h/2,z+d/2);for(let B=0;B<=v;B++){let z=L[Math.max(0,B-1)],k=L[Math.min(v,B+1)],W=k.x-z.x,V=k.z-z.z,at=Math.hypot(W,V)||1,nt=-V/at,_t=W/at,J=A?c*(1-B/v):c,Q=U(L[B].x,L[B].z);for(let it of[-1,1]){let dt=L[B].x+nt*J/2*it,pt=L[B].z+_t*J/2*it;N.push(dt,Math.max(U(dt,pt),Q,U((dt+L[B].x)/2,(pt+L[B].z)/2))+f,pt)}}for(let B=0;B<v;B++){let z=2*B;I.push(z,z+1,z+2,z+1,z+3,z+2)}let O=new bn;return O.setAttribute("position",new Oe(N,3)),O.setIndex(I),O.computeVertexNormals(),O}let eg=a=>{let c=[],f=[];a.forEach(M=>{let w=c.length/3,A=M.attributes.position.array,L=M.index.array;for(let N=0;N<A.length;N++)c.push(A[N]);for(let N=0;N<L.length;N++)f.push(L[N]+w);M.dispose()});let v=new bn;return v.setAttribute("position",new Oe(c,3)),v.setIndex(f),v.computeVertexNormals(),v},Xi=(a,c)=>(a.side=zn,a.transparent=!0,a.depthWrite=!1,a.polygonOffset=!0,a.polygonOffsetFactor=-c,a.polygonOffsetUnits=-c*2,a),Lf=[];Vi&&Vi.list.forEach((a,c)=>{let f=t.notes.filter(V=>su[V.k]===c);if(!f.length)return;let v=f.reduce((V,at)=>V+at.x,0)/f.length,M=f.reduce((V,at)=>V+at.y,0)/f.length,w=Math.max(8,Math.min(60,Math.max(...f.map(V=>Math.abs(V.x-v)))+6)),A=Math.max(8,Math.min(45,Math.max(...f.map(V=>Math.abs(V.y-M)))+6)),L=[];for(let V=0;V<72;V++){let at=V/72*Math.PI*2,nt=Math.max(1,Math.min(h-1,v+Math.cos(at)*w)),_t=Math.max(1,Math.min(d-1,M+Math.sin(at)*A));L.push(new q(ie(nt),Rt(nt,_t),be(_t)))}let N=new Li(L,!0),I=new Le(`rgb(${t.emo[a.e][1].join(",")})`),U=Xi(new en({color:I,roughness:.8,opacity:1}),5),O=Xi(new en({color:16777215,roughness:.9,opacity:.85}),4),B=Math.max(14,Math.round(N.getLength()/7));for(let V=0;V<B;V++){let at=V/B,nt=(V+.55)/B,_t=new Se(Wi(N,3.4,3.2,12,at,nt),O);_t.renderOrder=4,Me.add(_t);let J=new Se(Wi(N,2,3.4,12,at,nt),U);J.renderOrder=5,Me.add(J)}let z=Math.max(2,M-A),k=fi("","clt",v,z,3,4,0,-30,{head:a.head,body:a.body,long:1});k.cen=1,k.el.textContent="";let W=document.createElement("i");W.textContent=String(a.k),W.style.background=`rgb(${t.emo[a.e][1].join(",")})`,W.style.color=a.ink||"#fff",k.el.appendChild(W),k.el.appendChild(document.createTextNode(a.tag)),k.el.addEventListener("click",()=>{t.onCluster&&t.onCluster(a.k)}),Lf.push({k:a.k,mat:U,wm:O,tg:k})});function ng(a){let c=Vi?Vi.list.findIndex(f=>f.k===a):-1;Lf.forEach((f,v)=>{let M=c<0||Vi.list[c]&&Vi.list[c].k===f.k;f.mat.opacity=M?1:.25,f.wm.opacity=M?.85:.2,f.tg.el.style.opacity=M?"":"0.3"}),Tf.forEach(f=>{let v=c<0?f.base:f.ci===c?1:f.ci<0?.15:.22;f.m.opacity=v,f.rm.opacity=v,f.st&&(f.st.visible=c<0||f.ci===c)}),qt=Je=!0}let ig=(t.routes||[]).length,Nf=[],Df=(a,c,f)=>{let v=1e9;return(t.routes||[]).forEach((M,w)=>{if(w!==f)for(let A=0;A<M.pts.length;A+=2)v=Math.min(v,Math.hypot(M.pts[A][0]-a,M.pts[A][1]-c))}),v};(t.routes||[]).forEach((a,c)=>{let f=(c-(ig-1)/2)*2.6,v=a.pts.map((Q,it,dt)=>{let pt=dt[Math.max(0,it-2)],Tt=dt[Math.min(dt.length-1,it+2)],Et=Tt[0]-pt[0],At=Tt[1]-pt[1],Ht=Math.hypot(Et,At)||1;return!a.segs&&Df(Q[0],Q[1],c)<4?[Q[0]-At/Ht*f,Q[1]+Et/Ht*f]:Q}),M=a.segs||[[0,v.length-1]],w=M.map(([Q,it])=>v.slice(Q,it+1).filter((dt,pt,Tt)=>a.segs||pt%2===0||pt===Tt.length-1).map(dt=>new q(ie(dt[0]),Rt(dt[0],dt[1])+1.6+c*.4,be(dt[1])))).filter(Q=>Q.length>1).map(Q=>new Li(Q));if(!w.length)return;let A=w[0],L=new en({color:ca[a.key]||"#111",roughness:.45,emissive:a.key==="B"?"#ffffff":"#000000",emissiveIntensity:a.key==="B"?.35:0,transparent:!0});L.roughness=.8,Xi(L,4+c);let N=(Q,it)=>w.length<2?Wi(A,Q,it):eg(w.map(dt=>Wi(dt,Q,it))),I=new Se(N(3.4,1.1+c*.2),L);I.receiveShadow=!0,I.renderOrder=3+c*2,Me.add(I);let U=new Se(N(4.6,.9+c*.2),Xi(new en({color:a.key==="B"?"#222":"#f3efe6",roughness:.9,transparent:!0,opacity:.8}),3+c));U.receiveShadow=!0,U.renderOrder=2+c*2,Me.add(U),w.forEach(Q=>{let it=new Se(new ms(Q,200,5,6),new oi({transparent:!0,opacity:0,depthWrite:!1}));it.userData.key=a.key,Me.add(it),ou.push(it)});let O={head:a.key+" \xB7 "+a.name,body:a.text||"",way:a.key},B=Math.floor(v.length/2),z=-1;for(let Q=.2;Q<=.8;Q+=.04){let it=Math.floor(v.length*Q),dt=v[it],pt=Math.min(Df(dt[0],dt[1],c),40)+Math.min(40,...Nf.map(Tt=>Math.hypot(Tt[0]-dt[0],Tt[1]-dt[1])),40)-Math.abs(Q-.5)*10;pt>z&&(z=pt,B=it)}Nf.push(v[B]);let k=[v[B]].map(Q=>{let it=fi(a.key,"wl",Q[0],Q[1],5,6,-13,-13,O);return it.el.style.background=ca[a.key],it.el.style.color=a.key==="B"?"#111":"#fff",it.el.style.borderColor=a.key==="B"?"#111":"#fff",it}),W=Xi(new oi({color:a.key==="B"?"#222222":"#ffffff",transparent:!0,opacity:.95}),3+c),V=[],at=new q(0,1,0),nt=new q(ie(v[B][0]),0,be(v[B][1]));w.forEach(Q=>{let it=Q.getLength(),dt=Math.max(a.segs?1:2,Math.min(14,Math.round(it/42)));for(let pt=0;pt<dt;pt++){let Tt=(pt+.5)/dt,Et=Q.getPointAt(Tt),At=Q.getTangentAt(Tt).normalize();if(Math.hypot(Et.x-nt.x,Et.z-nt.z)<9)continue;let Ht=11/it,Dt=Math.max(0,Tt-Ht*.4),_e=Math.min(1,Tt+Ht*.6),ye=new Se(Wi(Q,9,1.5+c*.2,16,Dt,_e,!0),L);ye.renderOrder=4+c*2,Me.add(ye),V.push(ye);let kt=new Se(Wi(Q,12.5,1.5+c*.2,16,Math.max(0,Dt-Ht*.12),Math.min(1,_e+Ht*.12),!0),W);kt.renderOrder=3+c*2,Me.add(kt),V.push(kt)}});let _t=[],J=null;(uo&&(a.stops||[]).length>14?[]:(a.stops||[]).slice(1,-1)).forEach(Q=>{if(J&&Math.hypot(Q[0]-J[0],Q[1]-J[1])<3)return;J=Q;let it=0,dt=1e9;v.forEach((Tt,Et)=>{let At=Math.hypot(Tt[0]-Q[0],Tt[1]-Q[1]);At<dt&&(dt=At,it=Et)});let pt=fi(String(_t.length+1),"wn",v[it][0],v[it][1],4,7,-9,-9,null);pt.el.style.background=ca[a.key],pt.el.style.color=a.key==="B"?"#111":"#fff",pt.el.style.borderColor=a.key==="B"?"#111":"#fff",pt.hid=a.key!==Pl,_t.push(pt)}),ls[a.key]={tube:I,edge:U,badges:k,mat:L,arrows:V,shell:W,nums:_t,rp:v,ri:c,stops:a.stops||null,name:a.name,end:a.end||null}});let fo=new Ci;Me.add(fo);let Ff="",sg=new en({color:3809036,roughness:.5,emissive:2757125,emissiveIntensity:.4}),rg=new en({color:16777215,roughness:.8});function ag(a){let c=(a||[]).map(f=>f.w).join("|");if(c!==Ff){for(Ff=c;fo.children.length;)fo.children.pop().geometry.dispose();(a||[]).forEach(f=>(f.lines||[]).forEach(v=>{if(!v||v.length<2)return;let M=v.map(L=>new q(ie(L[0]),Rt(L[0],L[1])+1.2,be(L[1]))),w=new Li(M),A=Math.max(24,M.length*3);fo.add(new Se(new ms(w,A,1.05,6),rg)),fo.add(new Se(new ms(w,A,.9,6),sg))})),Je=!0}}let Il=new Ci;Me.add(Il);let lu=0;function og(a){for(;Il.children.length;){let c=Il.children.pop();c.geometry.dispose(),c.material.dispose()}if(lu=0,a&&a.pts&&a.pts.length>1){let c=a.pts,f=!!a.ask;for(let v=1;v<c.length;v++){let M=c[v-1],w=c[v],A=Math.max(8,Math.ceil(Math.hypot(w[0]-M[0],w[1]-M[1])/3)),L=[];for(let U=0;U<=A;U++){let O=U/A,B=M[0]+(w[0]-M[0])*O,z=M[1]+(w[1]-M[1])*O;L.push(new q(ie(B),Rt(B,z)+2+Math.sin(Math.PI*O)*4,be(z)))}let N=new Li(L),I=f?Math.max(4,Math.round(N.getLength()/6)):1;for(let U=0;U<I;U+=f?2:1){let O=[];for(let B=0;B<=8;B++)O.push(N.getPoint((U+B/8)/I));Il.add(new Se(new ms(new Li(O),f?8:A*4,.85,6),new en({color:f?"#b3261e":"#111111",roughness:.5,emissive:f?"#5a0d08":"#000000",emissiveIntensity:f?.35:0})))}lu++}}Je=!0}let po=null,cu=null;function hu(){if(typeof vn<"u"&&vn)return;let a=cu||po;Object.keys(ls).forEach(c=>{let f=ls[c],v=!a||c===a;f.mat.opacity=v?1:.15,f.edge&&(f.edge.material.opacity=v?.9:.1),f.shell&&(f.shell.opacity=v?.95:.12),(f.nums||[]).forEach(M=>{M.hid=!(a?c===a:c===Pl)}),f.badges.forEach(M=>{M.el.style.opacity=v?1:.25})}),Je=!0}let Ll=new cl,Nl=new ue;function Uf(a){if(!ou.length)return null;let c=Zt.domElement.getBoundingClientRect();Nl.set((a.clientX-c.left)/c.width*2-1,-(a.clientY-c.top)/c.height*2+1),Ll.setFromCamera(Nl,se);let f=Ll.intersectObjects(ou,!1)[0];return f?f.object.userData.key:null}function lg(a){let c=Zt.domElement.getBoundingClientRect();Nl.set((a.clientX-c.left)/c.width*2-1,-(a.clientY-c.top)/c.height*2+1),Ll.setFromCamera(Nl,se);let f=Ll.intersectObject(Ve,!1)[0];return f?[f.point.x+h/2,f.point.z+d/2]:null}function As(a){a!==cu&&(cu=a,hu(),t.onWay&&t.onWay(a))}let cg=a=>`rgb(${a.map(c=>c|0).join(",")})`,hg=[[0,"the highest ground"],[1,"a ridge"],[2,"low ground"],[3,"lower ground"],[4,"the lowest ground"]];H.innerHTML="<b>LEGEND</b>"+hg.map(([a,c])=>{let f=me.indexOf(a);return f<0?"":`<div class="r"><i style="background:${cg(He[f])}"></i><span>${t.emo[f][0]}${_?"":": "+c}</span></div>`}).join("")+(_?'<div class="r"><i style="background:linear-gradient(#cfc8b8,#7d7566)"></i><span>The ground is the real terrain, '+Kt+". Emotion shows only as color.</span></div>":D?'<div class="r"><i style="background:linear-gradient(90deg,rgb(42,157,143),rgb(233,196,106),rgb(178,34,34))"></i><span>Your landscape: the land is built from your notes\u2019 emotions, not from the real land. Each note stays where you pinned it. Roads and place names are kept so you can find your way. Choose Real land to see the ground as it is.</span></div>':"")+(_?'<div class="r"><i style="background:rgba(120,160,120,.45);border:2px solid #2a9d8f"></i><span>Shaded patches: areas you drew on the place map, in their emotion\u2019s color.</span></div><div class="r"><i style="background:#8a8577"></i><span>The hinterlands: satellite image without color. No notes are near, so there is no information here.</span></div>':'<div class="r"><i style="background:rgb(140,135,127)"></i><span>Bare rock face: two distant emotions meet with no ridge of indifference between them, so getting across is a climb. A big move takes energy either way; most moves go through indifference.</span></div><div class="r"><i style="background:linear-gradient(90deg,rgb(42,157,143),rgb(27,42,143))"></i><span>How high or deep a note\u2019s ground goes follows its own words: strong ones (\u201Cnever\u201D, \u201Cfurious\u201D, \u201Ceveryone\u201D) go further, soft ones (\u201Ca little\u201D, \u201Csome\u201D, \u201Cfor now\u201D) less. Each emotion keeps its place in the order above.</span></div><div class="r"><i style="background:rgb(116,122,74)"></i><span>The hinterlands: trees, tall grass, and soil with no color. Your questions and notes are the data set that drives this landscape; no notes are near here, so the data set says nothing about this land.</span></div>')+(t.routes&&t.routes.length?t.routes.map(a=>`<div class="r"><i style="background:${ca[a.key]};border-color:#111;height:6px;margin-top:5px"></i><span><b style="display:inline;letter-spacing:0;font-size:12.5px">${a.key}</b> \xB7 ${a.name.replace(/[<>&]/g,"")}</span></div>`).join(""):"")+(t.spokes?'<div class="r"><i style="background:#222;height:2px;margin-top:7px"></i><span>Thin lines: from each question\u2019s flag to its notes.</span></div>':"")+((t.read||[]).length?'<div class="r"><i style="background:#111;border-radius:50%"></i><span>Numbered: what the landscape says'+(t.spokes?" (from Pattern Synthesis). Hover or tap a number to read it.":", read above the map.")+'</span></div><div class="r"><i style="background:#3a1f0c;height:6px;margin-top:5px;border:1px solid #fff;box-shadow:0 0 0 1px #bbb"></i><span>A brown line: a pattern you ticked under PATTERNS THAT RUN THROUGH IT.</span></div>':"")+(uo?'<div class="r"><span>Notes and questions are left off this map: the landscape and the ways only. The green flag is '+(g?"the start":"the present")+"; the checkered flag is the goal. Walk a pathway stop by stop to see what may change along it.</span></div>":g?'<div class="r"><i style="background:#111;border-radius:50%"></i><span>Pins are notes in their emotion\u2019s color, where you placed them; black flags are questions.'+((t.notes||[]).some(a=>!String(a.t||"").trim())?" A pin with no number is a note with an emotion and no words; hover or tap it to see its number and emotion.":"")+" The green flag (START) is the note farthest from the goal; the checkered flag is the goal, at "+(g.name?g.name.replace(/[<>&]/g,""):"your location")+". North is at the back.</span></div>":'<div class="r"><i style="background:#111;border-radius:50%"></i><span>Pins are notes in their emotion\u2019s color; black flags are questions.'+((t.notes||[]).some(a=>!String(a.t||"").trim())?" A pin with no number is a note with an emotion and no words; hover or tap it to see which.":"")+" The green flag is the present; the checkered flag is the goal. \u2190 PRESENT and FUTURE \u2192 run along the front; \u2191 HELP and \u2193 HINDER run back to front.</span></div>")+(Vi?'<div class="r"><i style="background:#fff;border:2px dashed #111;border-radius:50%"></i><span>A dashed ring: a cluster, notes from three or more people with the same emotion about the same thing. A faint dot: a note in no cluster. Tap a tag to read it; the list is under the map.</span></div>':"")+'<div class="r"><span style="color:#666">Drag to turn, scroll or pinch to zoom. '+(uo?"Hover or tap the goal or a way to read it.":"Hover or tap a note, question, the goal, a number, or a way to read it.")+"</span></div>",(t.card||t.bare)&&(H.innerHTML='<details class="grlf"><summary>Legend</summary>'+H.innerHTML.replace("<b>LEGEND</b>","")+"</details>");let Zn=document.createElement("div");Zn.className="grfs fsleg";let qi=document.createElement("button");qi.type="button",qi.className="grfs fslb",qi.textContent="Hide legend";let uu=document.createElement("div");uu.className="grfs brand",uu.innerHTML="<b>THE BEAR CANYON METHOD</b> \xB7 BY OPERATIONAL COHERENCE",qi.onclick=a=>{a.stopPropagation();let c=!Zn.classList.contains("shut");Zn.classList.toggle("shut",c),qi.textContent=c?"Legend":"Hide legend",vi=!1,Nn()},[Zn,qi,uu].forEach(a=>m.appendChild(a));let du=()=>{Zn.innerHTML="";let a=H.cloneNode(!0);a.style.display="",a.querySelectorAll("details").forEach(c=>{c.open=!0}),Zn.appendChild(a)},Dl=document.createElement("button"),yi=document.createElement("button");Dl.className=yi.className="bt",Dl.textContent="Reset view",yi.textContent="Full screen";let Kn=document.createElement("button");Kn.className="bt tpb",Kn.textContent="Play the tour",Kn.dataset.st="play";let ha=document.createElement("button");ha.className="bt tpe",ha.textContent="End tour";let Lr=document.createElement("button"),Nr=document.createElement("button");Lr.className=Nr.className="bt tpn",Lr.textContent="\u2039 Back",Nr.textContent="Next \u203A",Lr.title="The stop before",Nr.title="The next stop";let cs=document.createElement("div");cs.className="tourbar",cs.appendChild(Lr),cs.appendChild(Kn),cs.appendChild(Nr),cs.appendChild(ha),m.appendChild(cs);let nr=(t.intro||[]).concat(t.read||[]),mo=(t.intro||[]).length,Rs=document.createElement("div");Rs.style.cssText="position:absolute;top:8px;right:8px;display:flex;gap:6px;z-index:3",[Dl,yi].forEach(a=>{a.style.position="static",Rs.appendChild(a)});let Eb=Rs;if(Rs.classList.add("rbar"),t.__tog){let a=document.createElement("div");a.className="bt rtog",a.style.position="static",a.setAttribute("role","group"),a.setAttribute("aria-label","Which land to show"),[["Real land",!1],["Your landscape",!0]].forEach(([c,f])=>{let v=document.createElement("button");v.type="button",v.textContent=c;let M=f===D;v.className=M?"on":"",v.setAttribute("aria-pressed",M?"true":"false"),v.title=f?"The land your notes build: their emotions shape it, as on a problem map. Your pins stay where you put them.":"The real ground at this place, with your notes pinned on it.",v.onclick=w=>{w.stopPropagation(),M||t.__tog(f)},a.appendChild(v)}),Rs.insertBefore(a,Rs.firstChild)}(t.card||nr.length<2)&&(cs.style.display="none"),t.card&&(yi.style.display="none"),m.appendChild(Rs);let Cs=document.createElement("button");Cs.type="button",Cs.className="bt",Cs.textContent="Download",Cs.style.position="static",Rs.insertBefore(Cs,Rs.firstChild);let ug=!t.card&&nr.length>=2&&!!window.MediaRecorder&&!!HTMLCanvasElement.prototype.captureStream,Ps=document.createElement("div");Ps.className="dlm",Ps.style.display="none",Ps.innerHTML='<div class="dlh">DOWNLOAD, WITH THE LEGEND</div><button type="button" data-k="png">Picture of this view (PNG)</button>'+(ug?'<button type="button" data-k="vid">Video of the tour</button>':""),m.appendChild(Ps);let fu=document.createElement("div");fu.className="recb",fu.textContent="\u25CF RECORDING \xB7 the video downloads when the tour ends",m.appendChild(fu),Cs.onclick=a=>{a.stopPropagation(),Ps.style.display=Ps.style.display==="none"?"flex":"none"},m.addEventListener("pointerdown",a=>{a.target.closest&&a.target.closest(".dlm,.bt")||(Ps.style.display="none")}),Ps.onclick=a=>{let c=a.target.closest("button");c&&(a.stopPropagation(),Ps.style.display="none",c.dataset.k==="png"?fg():pg())};let pu=()=>{if(t.title)return t.title;let a=A=>{let L=A.cloneNode(!0);return L.querySelectorAll("span,button,i,a,.psum,.chev").forEach(N=>N.remove()),L.textContent.replace(/[+\u2212\u25BE\u25B8]\s*$/,"").replace(/\s+/g," ").trim()},c=i.closest&&i.closest(".secb"),f=c&&c.previousElementSibling;if(f&&/plab/.test(f.className)&&a(f))return a(f);let v=i.closest&&i.closest(".coa"),M=v&&v.querySelector(".hd b");if(M&&M.textContent.trim())return M.textContent.trim();let w=i;for(let A=0;A<30&&w;A++){let L=w.previousElementSibling;for(;L;){let N=L.matches&&L.matches(".plab,.gsec,h2,h3")?[L]:L.querySelectorAll?[].slice.call(L.querySelectorAll(".plab,h2,h3")):[],I=O=>!(O.style&&O.style.display==="none")&&getComputedStyle(O).display!=="none",U=N.filter(I)[N.filter(I).length-1];if(U){let O=U.cloneNode(!0);O.querySelectorAll(".psum,.chev,button").forEach(z=>z.remove());let B=O.textContent.replace(/[+\u2212\u25BE\u25B8]\s*$/,"").replace(/\s+/g," ").trim();if(B)return B}L=L.previousElementSibling}w=w.parentElement}return"The landscape"},dg=()=>[].slice.call(H.querySelectorAll(".r")).map(a=>{let c=a.querySelector("i"),f=a.textContent.replace(/\s+/g," ").trim();if(!f||/^Drag to turn/.test(f))return null;let v=null;if(c){let M=getComputedStyle(c);v={bg:M.backgroundColor,img:M.backgroundImage,br:M.borderTopColor,bw:parseFloat(M.borderTopWidth)||0,round:parseFloat(M.borderTopLeftRadius)>4,h:Math.min(12,c.offsetHeight||12)}}return{c:v,t:f}}).filter(Boolean);function Fl(a,c,f){let v=String(c).split(/\s+/),M=[],w="";return v.forEach(A=>{let L=w?w+" "+A:A;a.measureText(L).width>f&&w?(M.push(w),w=A):w=L}),w&&M.push(w),M}function Ul(a,c,f,v){let M=18*c,w=f>760*c?2:1,A=(f-M*2-(w-1)*24*c)/w,L=dg(),N=0;a.font=`${12.5*c}px Helvetica,Arial,sans-serif`;let I=L.map(W=>({r:W,L:Fl(a,W.t,A-36*c)})),U=16*c,O=Math.ceil(I.length/w),B=[0,0];I.forEach((W,V)=>{let at=w===2&&V>=O?1:0,nt=M+at*(A+24*c),_t=B[at]+30*c;if(v){if(W.r.c){let J=W.r.c;a.save();let Q=nt,it=_t+2*c,dt=26*c,pt=J.h*c;if(/gradient/.test(J.img)){let Tt=a.createLinearGradient(0,it,0,it+pt);Tt.addColorStop(0,"#cfc8b8"),Tt.addColorStop(1,"#7d7566"),a.fillStyle=Tt}else a.fillStyle=J.bg&&!/rgba\(0, 0, 0, 0\)/.test(J.bg)?J.bg:"#ccc";a.beginPath(),J.round?a.arc(Q+pt/2,it+pt/2,pt/2,0,7):a.rect(Q,it,dt,pt),a.fill(),J.bw&&(a.lineWidth=J.bw*c,a.strokeStyle=J.br,a.stroke()),a.restore()}a.fillStyle="#333",a.textBaseline="top",a.font=`${12.5*c}px Helvetica,Arial,sans-serif`,W.L.forEach((J,Q)=>a.fillText(J,nt+(W.r.c?36*c:0),_t+Q*U))}B[at]+=W.L.length*U+6*c}),N=Math.max(B[0],B[1])+30*c;let z=[(g?F.textContent+". ":"")+"Landscape after Vigneaux (2026) and Juarrero (2023).","The Bear Canyon Method is free to use; attribution to Operational Coherence is required. operationalcoherence.com/bcm \xB7 "+new Date().toISOString().slice(0,10)];a.font=`${11*c}px Helvetica,Arial,sans-serif`;let k=[];return z.forEach(W=>Fl(a,W,f-M*2).forEach(V=>k.push(V))),v&&(a.fillStyle="#222",a.font=`bold ${11*c}px Helvetica,Arial,sans-serif`,a.textBaseline="top",a.fillText("LEGEND",M,10*c),a.fillStyle="#666",a.font=`${11*c}px Helvetica,Arial,sans-serif`,k.forEach((W,V)=>a.fillText(W,M,N+V*15*c))),N+k.length*15*c+14*c}function Of(a,c,f,v,M,w,A,L){let N=Zt.domElement;a.drawImage(N,f,v,M*c,w*c);let I=T.getBoundingClientRect();if(a.save(),a.beginPath(),a.rect(f,v,M*c,w*c),a.clip(),[].slice.call(T.children).forEach(U=>{let O=getComputedStyle(U);if(O.display==="none"||O.visibility==="hidden"||+O.opacity<.05)return;if(U.classList.contains("ldr")){let dt=/translate\(([-\d.]+)px,\s*([-\d.]+)px\)\s*rotate\(([-\d.]+)rad\)/.exec(U.style.transform||"");if(!dt)return;let pt=+dt[1],Tt=+dt[2],Et=+dt[3],At=parseFloat(U.style.width)||0;a.strokeStyle="rgba(255,255,255,.7)",a.lineWidth=3*c,a.beginPath(),a.moveTo(f+pt*c,v+Tt*c),a.lineTo(f+(pt+Math.cos(Et)*At)*c,v+(Tt+Math.sin(Et)*At)*c),a.stroke(),a.strokeStyle="rgba(20,20,20,.8)",a.lineWidth=1*c,a.stroke();return}let B=U.getBoundingClientRect();if(!B.width)return;let z=f+(B.left-I.left)*c,k=v+(B.top-I.top)*c,W=B.width*c,V=B.height*c,at=U.textContent.trim();if(!at)return;let nt=/opacity\(([\d.]+)\)/.exec(U.style.filter||"");a.globalAlpha=(+O.opacity||1)*(nt?+nt[1]:1);let _t=O.backgroundColor,J=_t&&!/rgba\(0, 0, 0, 0\)|transparent/.test(_t),Q=Math.min(V/2,(parseFloat(O.borderTopLeftRadius)||0)*c);if(J){a.fillStyle=_t,a.beginPath(),a.roundRect?a.roundRect(z,k,W,V,Q):a.rect(z,k,W,V),a.fill();let dt=parseFloat(O.borderTopWidth)||0;dt&&(a.lineWidth=dt*c,a.strokeStyle=O.borderTopColor,a.stroke())}a.font=`${O.fontWeight} ${parseFloat(O.fontSize)*c}px ${O.fontFamily}`,a.textBaseline="middle",a.textAlign="center";let it=parseFloat(O.letterSpacing)||0;try{a.letterSpacing=it*c+"px"}catch{}J||(a.strokeStyle="rgba(255,255,255,.95)",a.lineWidth=3.5*c,a.lineJoin="round",a.strokeText(at,z+W/2,k+V/2+.5*c)),a.fillStyle=O.color,a.fillText(at,z+W/2,k+V/2+.5*c);try{a.letterSpacing="0px"}catch{}a.textAlign="left",a.globalAlpha=1}),A&&pe.style.display==="block"){let U=(pe.querySelector(".tt")||{}).textContent||"",O=(pe.querySelector(".tx")||{}).textContent||"",B=Math.min(620,M*.62)*c,z=14*c;a.font=`bold ${17*c}px Helvetica,Arial,sans-serif`;let k=U?Fl(a,U,B-z*2):[];a.font=`${15*c}px Helvetica,Arial,sans-serif`;let W=O?Fl(a,O,B-z*2):[],V=z*2+k.length*22*c+W.length*20*c+(k.length&&W.length?6*c:0),at=f+12*c,nt=v+14*c;a.fillStyle="rgba(255,255,255,.96)",a.fillRect(at,nt,B,V),a.strokeStyle="#222",a.lineWidth=c,a.strokeRect(at,nt,B,V),a.fillStyle="#111",a.textBaseline="top";let _t=nt+z;a.font=`bold ${17*c}px Helvetica,Arial,sans-serif`,k.forEach(J=>{a.fillText(J,at+z,_t),_t+=22*c}),k.length&&(_t+=6*c),a.font=`${15*c}px Helvetica,Arial,sans-serif`,a.fillStyle="#333",W.forEach(J=>{a.fillText(J,at+z,_t),_t+=20*c})}L||mu(a,c,f,v,M,w),a.restore()}function Bf(a,c,f){a.save(),a.font=`bold ${12*c}px Helvetica,Arial,sans-serif`;try{a.letterSpacing="0px"}catch{}let v=a.measureText("THE BEAR CANYON METHOD \xB7 BY OPERATIONAL COHERENCE").width+48*1.4*c;return a.restore(),v<=f*c-36*c}function mu(a,c,f,v,M,w){a.save();let A="THE BEAR CANYON METHOD \xB7 BY OPERATIONAL COHERENCE";a.font=`bold ${12*c}px Helvetica,Arial,sans-serif`;try{a.letterSpacing=1.4*c+"px"}catch{}let L=a.measureText(A).width;if(Bf(a,c,M))a.fillStyle="rgba(255,255,255,.78)",a.fillRect(f+M*c-L-26*c,v+8*c,L+16*c,22*c),a.fillStyle="#222",a.textBaseline="middle",a.fillText(A,f+M*c-L-18*c,v+19*c);else{let N=["THE BEAR CANYON METHOD","BY OPERATIONAL COHERENCE"],I=Math.max.apply(null,N.map(O=>a.measureText(O).width)),U=f+M*c/2;a.fillStyle="rgba(255,255,255,.78)",a.fillRect(U-I/2-8*c,v+8*c,I+16*c,38*c),a.fillStyle="#222",a.textBaseline="middle",a.textAlign="center",N.forEach((O,B)=>a.fillText(O,U+.7*c,v+(19+16*B)*c)),a.textAlign="left"}try{a.letterSpacing="0px"}catch{}if(!w){a.restore();return}a.globalAlpha=.09,a.translate(f+M*c/2,v+w*c/2),a.rotate(-.32),a.font=`bold ${Math.max(28,M/17)*c}px Helvetica,Arial,sans-serif`,a.textAlign="center",a.fillStyle="#fff",a.fillText("THE BEAR CANYON METHOD",0,0),a.restore()}function kf(a,c,f,v){a.fillStyle="#111";let M=15,w=v.toUpperCase();for(;M>9;M-=.5){a.font=`bold ${M*c}px Helvetica,Arial,sans-serif`;try{a.letterSpacing="0px"}catch{}if(a.measureText(w).width+w.length*1.6*c*M/15<=f-36*c)break}try{a.letterSpacing=1.6*c*M/15+"px"}catch{}a.textBaseline="middle",a.fillText(v.toUpperCase(),18*c,24*c);try{a.letterSpacing="0px"}catch{}a.strokeStyle="#222",a.lineWidth=c,a.beginPath(),a.moveTo(18*c,44*c),a.lineTo(f-18*c,44*c),a.stroke()}let Hf=a=>"bcm-"+pu().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,48)+"-"+new Date().toISOString().slice(0,10)+"."+a;function zf(a,c){let f=document.createElement("a");f.href=URL.createObjectURL(a),f.download=c,document.body.appendChild(f),f.click(),setTimeout(()=>{URL.revokeObjectURL(f.href),f.remove()},4e3)}async function fg(){let a=oo,c=Math.max(2,a);if(_a)return;_a=!0;let f=Cs.textContent;Cs.textContent="Making it\u2026",Hr(0),Zt.setPixelRatio(c),Nn(),de(),Eo=!0,wo();try{await vp()}catch{}if(Cs.textContent=f,!Ei)return;_a=!1;let v=Zt.domElement,M=v.clientWidth,w=v.clientHeight,A=v.width/M,L=pu(),N=document.createElement("canvas").getContext("2d"),I=Ul(N,A,M*A,!1),U=52*A,O=document.createElement("canvas");O.width=Math.round(M*A),O.height=Math.round(w*A);let B=O.getContext("2d");B.fillStyle="#fff",B.fillRect(0,0,O.width,O.height),Of(B,A,0,0,M,w,!0,!0);let z=0,k=O.height;try{let it=B.getImageData(0,0,O.width,O.height).data,dt=O.width*4,pt=Tt=>{for(let Et=Tt*dt;Et<Tt*dt+dt;Et+=4)if(it[Et]<238||it[Et+1]<238||it[Et+2]<238)return!0;return!1};for(;z<O.height&&!pt(z);)z++;for(;k>z&&!pt(k-1);)k--;k<=z&&(z=0,k=O.height)}catch{}let W=Bf(N,A,M),V=W?0:44*A,at=14*A;z=Math.max(0,z-at-(W?34*A:0)),k=Math.min(O.height,k+at);let nt=k-z,_t=nt/A,J=document.createElement("canvas");J.width=Math.round(M*A),J.height=Math.round(U+V+nt+I);let Q=J.getContext("2d");Q.fillStyle="#fff",Q.fillRect(0,0,J.width,J.height),kf(Q,A,J.width,L),Q.drawImage(O,0,z,O.width,nt,0,U+V,O.width,nt),W?mu(Q,A,0,U,M,_t):(mu(Q,A,0,U-4*A,M,0),Q.save(),Q.globalAlpha=.09,Q.translate(M*A/2,U+V+nt/2),Q.rotate(-.32),Q.font=`bold ${Math.max(28,M/17)*A}px Helvetica,Arial,sans-serif`,Q.textAlign="center",Q.fillStyle="#fff",Q.fillText("THE BEAR CANYON METHOD",0,0),Q.restore()),Q.save(),Q.translate(0,U+V+nt),Ul(Q,A,J.width,!0),Q.restore(),Zt.setPixelRatio(a),Nn(),Je=!0;try{J.toBlob(it=>{it&&zf(it,Hf("png"))},"image/png")}catch{alert("This picture could not be saved: the map imagery would not allow it.")}}var Dr=null;function pg(){if(Dr)return;Cn&&Ur(),xu();let a=!Zn.classList.contains("shut");a&&qi.onclick({stopPropagation(){}});let c=Zt.domElement,f=c.clientWidth,v=c.clientHeight,M=c.width/f,w=pu(),A=document.createElement("canvas").getContext("2d"),L=Ul(A,M,f*M,!1),N=52*M,I=document.createElement("canvas");I.width=Math.round(f*M)&-2,I.height=Math.round(N+v*M+L)&-2;let U=document.createElement("canvas");U.width=I.width,U.height=Math.ceil(L),Ul(U.getContext("2d"),M,I.width,!0);let O=["video/mp4;codecs=avc1","video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"],B=O.find(V=>MediaRecorder.isTypeSupported(V))||"",z=I.captureStream(30),k=new MediaRecorder(z,B?{mimeType:B,videoBitsPerSecond:8e6}:void 0),W=[];k.ondataavailable=V=>{V.data&&V.data.size&&W.push(V.data)},k.onstop=()=>{let V=k.mimeType||B||"video/webm";zf(new Blob(W,{type:V}),Hf(/mp4/.test(V)?"mp4":"webm"))},Dr={cv:I,c:I.getContext("2d"),s:M,vw:f,h:v,TOP:N,bandCv:U,title:w,mr:k,legOpen:a,t0:performance.now()},m.classList.add("recording"),k.start(500)}function mg(){let a=Dr;if(!Cn){Dr=null,m.classList.remove("recording");try{a.mr.stop()}catch{}a.legOpen&&Zn.classList.contains("shut")&&qi.onclick({stopPropagation(){}});return}let c=Zt.domElement;if(c.clientWidth!==a.vw||c.clientHeight!==a.h)return;let f=a.c;f.fillStyle="#fff",f.fillRect(0,0,a.cv.width,a.cv.height),kf(f,a.s,a.cv.width,a.title),Of(f,a.s,0,a.TOP,a.vw,a.h,!0),f.drawImage(a.bandCv,0,a.TOP+a.h*a.s)}let ir=-1e9;for(let a=0;a<rt.length;a++)rt[a]>ir&&(ir=rt[a]);let Ol=[];[-h/2-16,h/2].forEach(a=>[Xt-30,ir+14].forEach(c=>[-d/2,d/2].forEach(f=>Ol.push(new q(a,c,f)))));function Fr(){let a=new q(0,(Xt+ir)/2-6,8),c=new q(0,290,330).normalize(),f=440;for(let O=0;O<6;O++){se.position.copy(a).addScaledVector(c,f),se.lookAt(a),se.updateMatrixWorld();let B=0;Ol.forEach(z=>{let k=z.clone().project(se);B=Math.max(B,Math.abs(k.x),Math.abs(k.y))}),f*=B/.99}se.position.copy(a).addScaledVector(c,f),se.lookAt(a),se.updateMatrixWorld();let v=1,M=-1,w=1,A=-1;Ol.forEach(O=>{let B=O.clone().project(se);v=Math.min(v,B.y),M=Math.max(M,B.y),w=Math.min(w,B.x),A=Math.max(A,B.x)});let L=new q(0,1,0).applyQuaternion(se.quaternion),N=new q(1,0,0).applyQuaternion(se.quaternion),I=Math.tan(se.fov*Math.PI/360)*f,U=L.multiplyScalar((v+M)/2*I).add(N.multiplyScalar((w+A)/2*I*se.aspect));a.add(U),se.position.copy(a).addScaledVector(c,f),E.target.copy(a),E.update(),Je=!0}let pe=document.createElement("div");pe.className="tourcap",pe.setAttribute("aria-live","polite"),m.appendChild(pe);let Cn=null,gg=new oi({color:"#ffffff",transparent:!0,opacity:.95,depthTest:!1,depthWrite:!1}),Gf=new oi({color:"#ffffff",transparent:!0,opacity:.3,depthTest:!1,depthWrite:!1}),sr=new Ci,xg=new Se(new jr(16,.9,8,72),gg),_g=new Se(new jr(16,3.4,8,72),Gf);[xg,_g].forEach(a=>{a.rotation.x=-Math.PI/2,a.renderOrder=999,sr.add(a)}),sr.visible=!1,Me.add(sr);function go(a){if(Es.forEach(f=>f.el.classList.remove("tfoc")),!a||!a.at){sr.visible=!1,Je=!0;return}sr.position.set(ie(a.at[0]),Rt(a.at[0],a.at[1])+2,be(a.at[1])),sr.visible=!0;let c={};(((a.title||"")+" "+(a.cap||a.text||"")).match(/\b[NP]\d+\b/g)||[]).forEach(f=>{c[f]=1}),Es.forEach(f=>{/\bnl\b/.test(f.el.className)&&c[f.el.textContent.trim()]&&f.el.classList.add("tfoc")}),Je=!0}function yg(a){if(!sr.visible)return;let c=Math.sin(a/280);sr.scale.setScalar(1+.07*c),Gf.opacity=.26+.14*c}let Vf=a=>a<.5?2*a*a:1-Math.pow(-2*a+2,2)/2;function vg(){let a=se.position.clone(),c=E.target.clone();Fr();let f=se.position.clone(),v=E.target.clone();return se.position.copy(a),E.target.copy(c),se.lookAt(c),[f,v]}function Wf(a){let c=nr[a];if(a<mo||!c||c.grp==null||!t.actMean)return"";let f=nr[a-1];return(a===mo||!f||f.grp!==c.grp)&&t.actMean[c.grp]||""}function Mg(a){let c=nr[a],f=t.groups||[];pe.innerHTML='<div class="ta"></div><div class="tm"></div><div class="tt"></div><div class="tx"></div><div class="tp"><i></i></div>';let v=Wf(a);pe.querySelector(".tm").textContent=v,pe.querySelector(".tm").style.display=v?"":"none",pe.querySelector(".ta").textContent=c.act||f[c.grp]||"",pe.querySelector(".tt").textContent=(a<mo?"":a-mo+1+" \xB7 ")+(c.title||""),pe.querySelector(".tx").textContent=String(c.cap||c.text||"").replace(/\s*\(\s*(?:after\s+)?Vigneaux,?\s*2026\s*\)/g,"").replace(/\s+in Vigneaux \(2026\)/g,"")}let gu=!1;function Ur(){Cn&&(Cn=null,go(null),m.classList.remove("touring"),E.enabled=!0,pe.style.display="none",Kn.textContent="Play the tour",Kn.dataset.st="play",Kn.title="",ha.style.display=Lr.style.display=Nr.style.display="none",gu&&(gu=!1,m.classList.contains("fs")&&yi.onclick()),tr.forEach(a=>a.el.classList.remove("on")),t.onHL&&t.onHL(null),vi=!1,Fr(),Je=!0)}function Xf(){let a=Cn;!a||a.paused!=null||(a.paused=(performance.now()-a.start)/1e3,E.enabled=!0,Kn.textContent="Play",Kn.dataset.st="play",Je=!0)}function bg(){let a=Cn;if(!a||a.paused==null)return;let c=a.legs[0];for(let f of a.legs)a.paused>=f.t0&&(c=f);c.a=[se.position.clone(),E.target.clone()],a.start=performance.now()-c.t0*1e3,a.paused=null,E.enabled=!1,Kn.textContent="Pause",Kn.dataset.st="pause",mn=null,os(),Je=!0}function xu(){if(Cn)return Cn.paused!=null?bg():Xf();!t.card&&!m.classList.contains("fs")&&(gu=!0,yi.onclick());let[a,c]=vg(),f=a.distanceTo(c),v=nr.length,M=+window.gsmTourSlow||1,w=1.2*M,A=[],L=(U,O)=>(Math.max(2.4,Math.min(6,((U.title||"")+" "+(U.cap||U.text||"")).split(/\s+/).length/3.3))+Math.min(5,Wf(O).split(/\s+/).filter(Boolean).length/3.6))*M,N=[se.position.clone(),E.target.clone()];nr.forEach((U,O)=>{if(!U.at){A.push({i:O,a:N,b:[a.clone(),c.clone()],fly:w,hold:L(U,O)}),N=[a.clone(),c.clone()];return}let B=new q(ie(U.at[0]),Rt(U.at[0],U.at[1]),be(U.at[1])),z=-.55+1.1*(v>1?O/(v-1):.5),k=.74,W=Math.max(E.minDistance+10,f*.55),V=B.clone().add(new q(Math.sin(k)*Math.sin(z),Math.cos(k),Math.sin(k)*Math.cos(z)).multiplyScalar(W)),at=B.clone().add(new q(0,W*.08,0));A.push({i:O,a:N,b:[V,at],fly:w,hold:L(U,O)}),N=[V,at]}),A.push({i:-1,a:N,b:[a,c],fly:1.4*M,hold:0});let I=0;A.forEach(U=>{U.t0=I,I+=U.fly+U.hold}),m.classList.add("touring"),Cn={legs:A,start:performance.now(),total:I,cur:-2,paused:null},E.enabled=!1,pe.style.display="block",Kn.textContent="Pause",Kn.dataset.st="pause",Kn.title="Escape also ends the tour",ha.style.display=Lr.style.display=Nr.style.display="inline-block",mn=null,os(),Je=!0}function qf(a){let c=Cn;if(!c)return;let f=c.legs.findIndex(w=>w.i===c.cur);f<0&&(f=0);let v=Math.max(0,Math.min(c.legs.length-1,f+a));if(v===c.legs.length-1&&a>0&&f===c.legs.length-2){Ur();return}let M=c.legs[v];M.a=[se.position.clone(),E.target.clone()],c.start=performance.now()-M.t0*1e3,c.paused=null,c.cur=-2,E.enabled=!1,Kn.textContent="Pause",Kn.dataset.st="pause",mn=null,os(),Je=!0}Lr.onclick=a=>{a.stopPropagation(),qf(-1)},Nr.onclick=a=>{a.stopPropagation(),qf(1)};function Sg(a){let c=Cn;if(c.paused!=null){E.update();return}let f=(a-c.start)/1e3;if(f>=c.total){Ur();return}let v=c.legs[0];for(let A of c.legs)f>=A.t0&&(v=A);if(yg(a),v.i!==c.cur)if(c.cur=v.i,go(v.i>=0?nr[v.i]:null),v.i>=0){Mg(v.i);let A=v.i-mo;tr.forEach((L,N)=>L.el.classList.toggle("on",N===A)),t.onHL&&t.onHL(A>=0?A:null)}else pe.style.display="none",tr.forEach(A=>A.el.classList.remove("on")),t.onHL&&t.onHL(null);let M=Vf(Math.min(1,(f-v.t0)/v.fly));se.position.lerpVectors(v.a[0],v.b[0],M),E.target.lerpVectors(v.a[1],v.b[1],M),se.lookAt(E.target);let w=pe.querySelector(".tp i");w&&(w.style.width=(100*f/c.total).toFixed(1)+"%"),Je=!0}var vn=null;let Yi=new Ci;Me.add(Yi);let xo=new en({color:"#f2b400",roughness:.4,emissive:"#5a3c00",emissiveIntensity:.35}),_o=new oi({color:"#111111"});Xi(xo,9),Xi(_o,8);let _u=new oi({color:"#f2b400",transparent:!0,opacity:.5,depthTest:!1,depthWrite:!1,side:zn}),Yf=(a,c,f)=>{if(c===0)return"START";if(c===f-1)return"GOAL";let v=null,M=4.5;return t.notes.forEach(w=>{let A=Math.hypot(w.x-a[0],w.y-a[1]);A<M&&(M=A,v=w)}),v?{k:(t.np||"N")+v.k,n:v}:{k:"a turn",n:null}};function Zf(a){let c=ls[a];if(!c||!c.stops||c.stops.length<3)return null;let f=c.rp,v=[],M=[],w=0,A={};c.stops.forEach((I,U)=>{if(U&&Math.hypot(I[0]-c.stops[U-1][0],I[1]-c.stops[U-1][1])<3&&U<c.stops.length-1){(A[v.length-1]=A[v.length-1]||[]).push(I);return}let O=-1,B=1e9;for(let z=w;z<f.length;z++){let k=Math.hypot(f[z][0]-I[0],f[z][1]-I[1]);if(k<4.5){O=z;break}k<B&&(B=k,O=z)}U===c.stops.length-1&&(O=f.length-1),U===0&&(O=0),w=O,v.push(I),M.push(O)});let L=v.map((I,U)=>{let O=U===v.length-1&&c.end?c.end:Yf(I,U,v.length);if(typeof O=="string"||!A[U])return O;let B=[O.k];return A[U].forEach(z=>{let k=Yf(z,1,3);typeof k!="string"&&k.n&&B.indexOf(k.k)<0&&B.push(k.k)}),{k:B.join(" + "),n:O.n,all:B}}),N=v.length-2;if(N>9){let I=Math.min(7,Math.max(3,Math.round(N/7))),U=nt=>typeof L[nt]=="string"||!L[nt].n?null:L[nt].n.e,O=[];for(let nt=1;nt<N;nt++)O.push({at:nt,s:Math.hypot(v[nt+1][0]-v[nt][0],v[nt+1][1]-v[nt][1])+(U(nt)!==U(nt+1)?14:0)});let B=O.sort((nt,_t)=>_t.s-nt.s).slice(0,I-1).map(nt=>nt.at).sort((nt,_t)=>nt-_t),z=[],k=1;B.concat([N]).forEach(nt=>{let _t=[];for(let J=k;J<=nt;J++)_t.push(J);_t.length&&z.push(_t),k=nt+1});let W=[v[0]],V=[0],at=[L[0]];return z.forEach((nt,_t)=>{let J=nt.reduce((Et,At)=>Et+v[At][0],0)/nt.length,Q=nt.reduce((Et,At)=>Et+v[At][1],0)/nt.length,it=[],dt={},pt=null,Tt=1e9;nt.forEach(Et=>{let At=L[Et];if(typeof At=="string"||!At.n)return;(At.all||[At.k]).forEach(Dt=>{it.indexOf(Dt)<0&&it.push(Dt)}),At.n.e!=null&&(dt[At.n.e]=(dt[At.n.e]||0)+(At.all?At.all.length:1));let Ht=Math.hypot(At.n.x-J,At.n.y-Q);Ht<Tt&&(Tt=Ht,pt=At.n)}),W.push([J,Q]),V.push(M[nt[nt.length-1]]),at.push({k:"Cluster "+(_t+1),n:pt,cl:{i:_t+1,ids:it,E:dt,pts:nt.map(Et=>v[Et]),cx:J,cy:Q}})}),W.push(v[v.length-1]),V.push(M[M.length-1]),at.push(L[L.length-1]),{k:a,w:c,st:W,idx:V,names:at,ncl:z.length,nstops:N}}return{k:a,w:c,st:v,idx:M,names:L}}let rr=new Ci;Me.add(rr);let ua=[];function wg(a){for(;rr.children.length;)rr.children.pop().geometry.dispose();ua.forEach(c=>{c.hid=!0,c.el.style.display="none"}),ua=[],a.names.forEach(c=>{if(typeof c=="string"||!c.cl)return;let f=c.cl,v=Object.keys(f.E).sort((z,k)=>f.E[k]-f.E[z])[0],M=v!=null?`rgb(${t.emo[v][1].join(",")})`:"#555",w=Math.max(7,Math.min(60,Math.max(...f.pts.map(z=>Math.abs(z[0]-f.cx)))+6)),A=Math.max(7,Math.min(45,Math.max(...f.pts.map(z=>Math.abs(z[1]-f.cy)))+6)),L=[];for(let z=0;z<72;z++){let k=z/72*Math.PI*2,W=Math.max(1,Math.min(h-1,f.cx+Math.cos(k)*w)),V=Math.max(1,Math.min(d-1,f.cy+Math.sin(k)*A));L.push(new q(ie(W),Rt(W,V),be(V)))}let N=new Li(L,!0),I=Xi(new en({color:new Le(M),roughness:.8,opacity:1}),10),U=Xi(new en({color:16777215,roughness:.9,opacity:.9}),9),O=Math.max(14,Math.round(N.getLength()/7));for(let z=0;z<O;z++){let k=z/O,W=(z+.55)/O,V=new Se(Wi(N,3.6,3.4,12,k,W),U);V.renderOrder=23,V.userData.cl=f.i,rr.add(V);let at=new Se(Wi(N,2.2,3.6,12,k,W),I);at.renderOrder=24,at.userData.cl=f.i,rr.add(at)}let B=fi(String(f.i),"wl",f.cx,Math.max(2,f.cy-A),4,7,-13,-13);B.el.style.background=M,B.el.style.color="#fff",B.el.style.borderColor="#fff",B.cl=f.i,ua.push(B)})}function Kf(a){rr.children.forEach(c=>{let f=c.userData.cl===a;c.material=c.material,c.visible=!0,c.material.opacity=f?1:.35}),ua.forEach(c=>{c.el.style.opacity=c.cl===a?"1":"0.45"})}let Bl=(a,c,f)=>{let v=a.filter((w,A)=>A%2===0||A===a.length-1).map(w=>new q(ie(w[0]),Rt(w[0],w[1])+2+c*.4,be(w[1])));if(v.length<2)return null;v.length===2&&v.splice(1,0,v[0].clone().lerp(v[1],.5));let M=new Li(v);return{c:M,g:Wi(M,f*2.4,f>2.5?1.6:f>1.5?1.8:1.6)}};function yu(){for(;Yi.children.length;){let a=Yi.children.pop();a.geometry.dispose(),a.material!==xo&&a.material!==_o&&a.material!==_u&&a.material.dispose()}}let Jf=0;function $f(a){let c=window.gsmNav;if(!c)return;let f=Jf;Jf=a,!(c.busy()||a===f)&&(!f&&a?c.push("walk",()=>Is(),{h:i}):a?a>f?c.push("walkstep",()=>ar(f-1),{h:i,f}):c.dropWhile(v=>v.k==="walkstep"&&v.x&&v.x.h===i&&v.x.f>=a):c.dropLast(v=>v.k==="walk"&&v.x&&v.x.h===i))}let Eg=a=>{let c=String(a).slice((t.np||"N").length);return t.notes.find(f=>String(f.k)===c)||null};function vu(a,c){let f=a.names[c],v=a.st.length-1,M={i:c,n:v,k:a.k,goal:c===v,end:(c===v||!c)&&(ls[a.k]||{}).end||null,x:a.st[c]?a.st[c][0]:null,y:a.st[c]?a.st[c][1]:null,name:typeof f=="string"?f:f.k,ks:[],E:{},cl:!1};if(typeof f!="string"){let w=f.cl?f.cl.ids:f.n?f.all||[f.k]:[];M.cl=!!f.cl,M.nt=[],w.forEach(A=>{let L=Eg(A);L&&(M.ks.push(+L.k),M.nt.push({id:(t.np||"N")+L.k,t:String(L.t||""),e:L.e,emo:L.e!=null&&t.emo[L.e]?t.emo[L.e][0].toLowerCase():null,rgb:L.e!=null&&t.emo[L.e]?"rgb("+t.emo[L.e][1].join(",")+")":null}),L.e!=null&&(M.E[L.e]=(M.E[L.e]||0)+1))})}return M}let Or=document.createElement("div");Or.className="wnp",m.appendChild(Or);let Mu=a=>String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");function Tg(a){Or.innerHTML='<div class="wnph">THE NOTES HERE</div>'+a.ks.map(c=>{let f=t.notes.find(v=>String(v.k)===String(c));return f?'<div class="wnr"><b>'+Mu((t.np||"N")+f.k)+"</b>"+(f.e!=null?' <span class="wne" style="background:rgb('+t.emo[f.e][1].join(",")+')"></span>'+t.emo[f.e][0].toLowerCase():"")+" \xB7 "+Mu(String(f.t||"").replace(/\s+/g," "))+"</div>":""}).join("")}function jf(a,c,f,v){let M=pe.querySelector(".wk"),w=a.names,A=L=>typeof L=="string"?L:L.k;if(w.forEach((L,N)=>{if(N){let U=document.createElement("i");U.textContent="\u203A",M.appendChild(U)}let I=document.createElement("span");I.textContent=A(L),I.className=f?"dn":N===c?"at":N===c-1?"fr":N<c?"dn":"",I.title=N?"Go to stop "+N:"The start",I.onclick=U=>{U.stopPropagation(),ar(N)},M.appendChild(I)}),t.onAhead){let L=document.createElement("i");L.textContent="\u203A",M.appendChild(L);let N=document.createElement("span");N.textContent="LOOKING AHEAD",N.className=f?v&&v.names&&v.names.length>1?"dn":"at":"",N.title="What the landscape may be disposed to do, if this pathway is followed to the end",N.onclick=I=>{I.stopPropagation(),da(0)},M.appendChild(N),f&&v&&v.names&&v.names.length>1&&v.names.forEach((I,U)=>{let O=document.createElement("i");O.textContent="\u203A",M.appendChild(O);let B=document.createElement("span");B.textContent=I,B.className=U===v.step?"at":U<v.step?"dn":"",B.onclick=z=>{z.stopPropagation(),da(U)},M.appendChild(B)})}}function ar(a){let c=vn;if(!c)return;let f=c.st.length;a=Math.max(0,Math.min(f-1,a)),c.i=a,c.ah=null,$f(a+1),yu();let v=c.w.ri,M=c.idx[Math.max(0,a-1)],w=c.idx[a];if(a&&M>0){let B=Bl(c.w.rp.slice(0,M+1),v,.9);B&&Yi.add(new Se(B.g,Xi(new en({color:c.k==="B"?"#666666":ca[c.k]||"#111",roughness:.8}),7)))}let A=a?Bl(c.w.rp.slice(M,Math.max(M+2,w+1)),v,2.1):null;if(A){Yi.add(new Se(A.g,xo)),Yi.add(new Se(A.g.clone(),_u));let B=Bl(c.w.rp.slice(M,Math.max(M+2,w+1)),v,3.6);B&&Yi.add(new Se(B.g,_o));let z=A.c.getLength(),k=Math.max(0,1-13/z);Yi.add(new Se(Wi(A.c,11,1.9,16,k,1,!0),xo)),Yi.add(new Se(Wi(A.c,14.5,1.8,16,Math.max(0,k-1.5/z),1,!0),_o))}Yi.children.forEach(B=>{B.renderOrder=B.material===xo?22:B.material===_o?21:B.material===_u?19:20});let L=c.names,N=L[a],I=L[Math.max(0,a-1)];go({at:c.st[a],title:(a?[I,N]:[N]).map(B=>typeof B=="string"?"":B.k).join(" ")}),c.ncl&&Kf(N&&N.cl?N.cl.i:-1);let U=vu(c,a),O=null;if(t.onStop)try{O=t.onStop(U)}catch{O=null}else if(t.onWalk)try{t.onWalk(a,f-1)}catch{}Qf(c,a,U,O),pe.scrollTop=0,or.disabled=a<=0,lr.textContent=a>=f-1?t.onAhead?"Look ahead \u203A":"Done":"Next \u203A",np(a),Su(),Je=!0}function Qf(a,c,f,v){let M=a.st.length,w=a.names[c];if(ip(!1),jf(a,c,!1),pe.querySelector(".ta").textContent="PATHWAY "+a.k+(c?" \xB7 STOP "+c+" OF "+(M-1)+" \xB7 "+(f.goal?f.end||"THE GOAL":String(f.name).toUpperCase()):" \xB7 START \xB7 THE LANDSCAPE AS IT IS NOW"),v)pe.querySelector(".tx").innerHTML=v.story||"",pe.querySelector(".wbk").innerHTML=(v.blocks||[]).map(A=>'<div class="wb1"><span class="wbl">'+Mu(A.lab)+"</span> "+A.html+"</div>").join("");else{let A=typeof w=="string"?null:w.n;pe.querySelector(".tx").textContent=w==="GOAL"?t.goalText||"The goal.":A?String(A.t||"").slice(0,220):""}Or.classList.remove("on"),cr.classList.toggle("off",!f.ks.length||!!(v&&v.said)),cr.textContent="The notes here",Tg(f)}function da(a){let c=vn;if(!c||!t.onAhead)return;let f=null;try{f=t.onAhead(a)}catch{f=null}if(!f){Is();return}c.ah=f,yu(),go(null),c.ncl&&Kf(-1);let v=Bl(c.w.rp,c.w.ri,1.2);if(v){let M=new Se(v.g,Xi(new en({color:c.k==="B"?"#666666":ca[c.k]||"#111",roughness:.8}),7));M.renderOrder=20,Yi.add(M)}tp(c,f),pe.scrollTop=0,or.disabled=!1,lr.textContent=f.max&&f.step<f.max?"Next \u203A":"Done",np(c.st.length+(f.step||0)),Su(),Je=!0}function tp(a,c){ip(!0),jf(a,-1,!0,c),pe.querySelector(".ta").textContent="PATHWAY "+a.k+" \xB7 LOOKING AHEAD, IF THIS PATHWAY IS FOLLOWED TO THE END"+(c.label?" \xB7 "+c.label:c.max?" \xB7 STEP "+c.step+" OF "+c.max:""),pe.querySelector(".tx").innerHTML=c.story||"",pe.querySelector(".wbk").innerHTML=c.side||"",Or.classList.remove("on"),cr.classList.add("off")}function Ag(a){if(!t.card)return;pe.style.removeProperty("height"),pe.style.removeProperty("overflow-y");let c=0,f=()=>{c=Math.max(c,pe.offsetHeight)};for(let M=0;M<a.st.length;M++){let w=vu(a,M),A=null;if(t.onStop)try{A=t.onStop(w)}catch{A=null}Qf(a,M,w,A),f()}for(let M=0;M<(a.na||0);M++){let w=null;try{w=t.onAhead(M,"text")}catch{w=null}w&&(tp(a,w),f())}let v=Math.max(160,Math.round(window.innerHeight*.45));c=Math.min(v,c||v),a.capH=c,pe.style.setProperty("height",c+"px","important"),pe.style.setProperty("overflow-y","auto","important")}function Rg(){pe.style.removeProperty("height"),pe.style.removeProperty("overflow-y")}let bu=new q;function Su(){let a=vn;if(!a)return;if(m.classList.contains("capdock")){pe.style.top="",(m.classList.contains("fs")||m.classList.contains("cfs"))&&Math.abs(pe.offsetHeight+16-(m._capH||0))>2&&Nn();return}let c=Zt.domElement.clientWidth,f=Zt.domElement.clientHeight,v=parseFloat(Zt.domElement.style.marginLeft)||0,M=a.idx[Math.max(0,a.i-1)],w=a.idx[a.i],A=[];for(let V=M;V<=w;V+=Math.max(1,Math.floor((w-M)/12)))A.push(a.w.rp[V]);A.push(a.w.rp[w]);let L=A.map(V=>(bu.set(ie(V[0]),Rt(V[0],V[1])+2,be(V[1])).project(se),[v+(bu.x*.5+.5)*c,(-bu.y*.5+.5)*f])),N=pe.offsetWidth,I=pe.offsetHeight,U=m.clientWidth,O=m.clientHeight,B=18,z=[[v+12,44],[v+12,O-I-12],[U-N-12,O-I-12],[U-N-12,44]],k=z[0],W=1e9;z.forEach(([V,at])=>{let nt=L.filter(([_t,J])=>_t>V-B&&_t<V+N+B&&J>at-B&&J<at+I+B).length;nt<W&&(W=nt,k=[V,at])}),pe.style.left=Math.max(v+4,k[0])+"px",pe.style.right="auto",pe.style.top=Math.max(4,k[1])+"px"}let fa=null;function Cg(){!t.card||fa||(fa={fs:!m.classList.contains("fs"),leg:!Zn.classList.contains("shut"),z:E.enableZoom,p:E.enablePan},fa.fs&&(du(),m.classList.add("fs"),document.documentElement.style.overflow="hidden"),m.classList.add("console"),Zn.classList.add("shut"),qi.textContent="Legend",E.enableZoom=!1,E.enablePan=!1,vi=!1,Nn())}function Pg(){if(!fa)return;let a=fa;fa=null,m.classList.remove("console"),E.enableZoom=a.z,E.enablePan=a.p,Or.classList.remove("on"),a.leg&&(Zn.classList.remove("shut"),qi.textContent="Hide legend"),a.fs&&(m.classList.remove("fs"),document.documentElement.style.overflow="",yi.textContent="Full screen"),vi=!1,Nn()}function ep(a){Cn&&Ur(),a=a||po||Pl;let c=Zf(a);if(!c)return;if(t.onWalkStart)try{t.onWalkStart(a,c.names.map((M,w)=>w?vu(c,w):null))}catch{}let f=Zf(a)||c;vn=f,m.classList.add("walking"),mn=null,os(),Cg(),Object.keys(ls).forEach(M=>{let w=ls[M];w.mat.opacity=M===f.k?.22:.06,w.edge&&(w.edge.material.opacity=M===f.k?.15:.05),w.shell&&(w.shell.opacity=.05),(w.nums||[]).forEach(A=>{A.hid=!0}),w.badges.forEach(A=>{A.el.style.opacity=.2})}),f.ncl&&wg(f);let v=0;if(t.onAhead)try{let M=t.onAhead(0,!0);v=M?M.names&&M.names.length?M.names.length:1:0}catch{v=0}f.na=v,Sn.min=0,Sn.max=String(f.st.length-1+v),Ag(f),Nn(),ar(0)}E.addEventListener("end",()=>{vn&&Su()});function Is(){if(vn){for(kl(!1),vn=null,$f(0),yu();rr.children.length;)rr.children.pop().geometry.dispose();if(ua.forEach(a=>{a.hid=!0,a.el.style.display="none"}),ua=[],go(null),m.classList.remove("walking"),pe.style.display="none",Rg(),pe.innerHTML="",pe.style.top="",pe.style.right="",hu(),Tu(),t.onWalk)try{t.onWalk(null)}catch{}Pg(),Je=!0}}let yo=document.createElement("div");yo.className="walkbar";let vo=document.createElement("button"),or=document.createElement("button"),lr=document.createElement("button"),pa=document.createElement("button"),cr=document.createElement("button");vo.className="bt wpl",or.className="bt",pa.className="bt wend",lr.className="bt wnx",cr.className="bt wnts",or.textContent="\u2039 Back",lr.textContent="Next \u203A",pa.textContent="\u2715",pa.title="End the walk (Esc)",pa.setAttribute("aria-label","End the walk"),cr.textContent="The notes here",[or,lr,pa,cr].forEach(a=>{a.type="button",yo.appendChild(a)}),vo.type="button";let Sn=document.createElement("input");Sn.type="range",Sn.className="wsld",Sn.step="1",Sn.min="0",Sn.max="2",Sn.value="0",Sn.setAttribute("aria-label","Move along the pathway"),yo.insertBefore(Sn,or);let wu=0,Eu=!1;function np(a){Eu=!0,Sn.value=String(a);let c=(a-+Sn.min)/Math.max(1,+Sn.max-+Sn.min);Sn.style.setProperty("--p",(100*c).toFixed(1)+"%"),Eu=!1}function Ig(){wu=0;let a=vn;if(!a)return;let c=+Sn.value,f=a.st.length;if(c<=f-1)(a.ah||a.i!==c)&&ar(c);else{let v=c-f;(!a.ah||a.ah.step!==v)&&da(v)}}Sn.addEventListener("input",a=>{a.stopPropagation(),!Eu&&(Sn.style.setProperty("--p",(100*(+Sn.value-+Sn.min)/Math.max(1,+Sn.max-+Sn.min)).toFixed(1)+"%"),wu||(wu=requestAnimationFrame(Ig)))}),["pointerdown","click","keydown"].forEach(a=>Sn.addEventListener(a,c=>c.stopPropagation()));function ip(a){(yo.parentNode!==pe||!pe.querySelector(":scope > .wrow"))&&(pe.innerHTML='<div class="wk"></div><div class="ta"></div><div class="wrow"><div class="tx"></div><div class="wbk"></div></div>',pe.appendChild(yo)),pe.querySelector(".wk").innerHTML="",pe.querySelector(".ta").textContent="",pe.querySelector(".tx").innerHTML="",pe.querySelector(".wbk").innerHTML="",pe.querySelectorAll(".tx, .wbk").forEach(c=>c.classList.toggle("wah",a))}let hr=!1,Mo=null,Br=document.createElement("div");Br.className="wplb",Br.innerHTML="<i></i>";function sp(a){let c=Br.firstChild;if(c.style.transition="none",c.style.width="0%",!a){Br.style.display="none";return}Br.parentNode!==pe&&pe.appendChild(Br),Br.style.display="block",c.offsetWidth,c.style.transition="width "+a+"ms linear",c.style.width="100%"}function kl(a){hr=!!a,clearTimeout(Mo),Mo=null,sp(0),vo.textContent=hr?"\u275A\u275A Pause":"\u25B6 Play",vo.title=hr?"Pause the walk":"Play the walk on its own",m.classList.toggle("wplaying",hr)}function Lg(){if(clearTimeout(Mo),Mo=null,!hr||!vn)return;let a=vn;if(a.ah&&!(a.ah.max&&a.ah.step<a.ah.max)){kl(!1);return}let c=pe.querySelector(".tx"),f=c?c.textContent.length:300,v=Math.min(14e3,5e3+f*12);sp(v),Mo=setTimeout(()=>{hr&&vn===a&&lr.onclick({stopPropagation(){}})},v)}vo.onclick=a=>{a.stopPropagation(),vn&&(kl(!hr),hr&&Lg())},kl(!1),or.onclick=a=>{a.stopPropagation();let c=vn;c&&(c.ah?c.ah.max&&c.ah.step>c.ah.min?da(c.ah.step-1):ar(c.st.length-1):ar(c.i-1))},lr.onclick=a=>{a.stopPropagation();let c=vn;c&&(c.ah?c.ah.max&&c.ah.step<c.ah.max?da(c.ah.step+1):Is():c.i>=c.st.length-1?t.onAhead?da(0):Is():ar(c.i+1))},pa.onclick=a=>{a.stopPropagation(),Is()},cr.onclick=a=>{a.stopPropagation();let c=Or.classList.toggle("on");cr.textContent=c?"Hide the notes":"The notes here"};let bo=document.createElement("div");bo.className="wad",bo.innerHTML='<span class="wadt">See the dynamics of change in action</span>',m.appendChild(bo);let kr=document.createElement("button");kr.type="button",kr.className="bt wgo",kr.style.position="static",kr.textContent="Walk through it and look ahead",bo.appendChild(kr);function Tu(){let a=po||Pl,c=ls[a]&&ls[a].stops&&ls[a].stops.length>=3;bo.style.display=t.card&&c?"":"none",kr.title="Pathway "+a+", stop by stop, then what the landscape may be disposed to do if it is followed to the end"}kr.onclick=a=>{a.stopPropagation(),vn?Is():ep()},document.addEventListener("keydown",a=>{!vn||!i.isConnected||a.target!==Sn&&(a.key==="ArrowRight"?(a.preventDefault(),lr.onclick(a)):a.key==="ArrowLeft"?(a.preventDefault(),or.onclick(a)):a.key==="Escape"&&Is())}),Tu(),Kn.onclick=a=>{a.stopPropagation(),xu()},ha.onclick=a=>{a.stopPropagation(),Ur()},m.addEventListener("pointerdown",a=>{Cn&&!(a.target.closest&&a.target.closest(".bt,.grfs"))&&Xf()}),Dl.onclick=()=>{Cn&&Ur(),vi=!1,Fr()},yi.onclick=()=>{let a=!m.classList.contains("fs");a&&du(),vi=!1,m.classList.toggle("fs",a),t.onFs&&t.onFs(a,m),yi.textContent=a?"Close full screen":"Full screen",document.documentElement.style.overflow=a?"hidden":"",Nn()};let rp=a=>{if(a.key!=="Escape")return;Cn?Ur():m.classList.contains("fs")&&yi.onclick();let c=m.classList.contains("fs");yi.textContent==="Close full screen"!==c&&(yi.textContent=c?"Close full screen":"Full screen",c||(document.documentElement.style.overflow=""),vi=!1,Nn())};document.addEventListener("keydown",rp);let Je=!0,Ei=!0,So=0,Au=!1;var ma=!1,ap=0,Zi=null;function Hl(){Zi&&(Zi.el.remove(),Zi=null)}function Nn(){let a=m.classList.contains("fs"),c=a?window.innerWidth:m.clientWidth;if(!c)return;let f=t.card&&i.closest(".gtfs-on"),v=(a||f)&&m.classList.contains("capdock"),M=a?window.innerHeight:f?Math.round(Math.max(v?520:420,window.innerHeight*(v?1:.78)-(v?72:0))):t.tall?Math.round(c*t.tall):Math.round(Math.max(c<480&&!t.card?240:300,Math.min(t.card?520:620,c*(t.card?.62:.56))));m.classList.toggle("cfs",!!f),f&&du(),H.style.display=G.style.display=f||y?"none":"";let w=(a||f)&&!Zn.classList.contains("shut")?Math.min(340,Math.round(c*.86)):0,A=Math.max(200,c-w);typeof pe<"u"&&(pe.style.right=v?"12px":pe.style.right);let L=v&&typeof pe<"u"?pe.offsetHeight+16:0,N=Math.max(240,M-L-(L&&Zt.domElement.offsetTop||0));m._capH=L,m.style.height=a?"":M+"px",Zt.setSize(A,N),Zt.domElement.style.marginLeft=w+"px",T.style.left=w+"px",F.style.left=w+6+"px",typeof pe<"u"&&(pe.style.left=w+12+"px"),typeof cs<"u"&&(cs.style.left=w+A/2+"px",cs.style.bottom=L?L+14+"px":"");let I=m.querySelector(".fslay");I&&(I.style.left=w+12+"px",I.style.maxWidth=Math.max(220,A*.62)+"px"),se.aspect=A/N,se.fov=30,se.updateProjectionMatrix(),So=c,typeof Fr=="function"&&!vi&&Fr(),Je=!0}let zl=window.ResizeObserver?new ResizeObserver(Nn):null;zl&&zl.observe(m),window.addEventListener("resize",Nn);let vi=!1;E.addEventListener("start",()=>{vi=!0,Hl()}),E.addEventListener("change",()=>{Je=!0,mn||(ni.style.display="none")});let Gl=new q,hs=new q,Ru=new q;function wo(){let a=Zt.domElement.clientWidth,c=Zt.domElement.clientHeight,f=[],v=[],M=new q(0,1,0).applyQuaternion(se.quaternion);Es.forEach(I=>{if(!I.head||I.hid||I.off||(hs.copy(I.head).project(se),hs.z>1))return;Ru.copy(I.head).addScaledVector(M,2.8).project(se);let U=1.5*Math.max(3,Math.hypot((Ru.x-hs.x)*.5*a,(Ru.y-hs.y)*.5*c));v.push({o:I,x:(hs.x*.5+.5)*a,y:(-hs.y*.5+.5)*c,r:U})});let w=[];Rf.forEach(I=>{hs.copy(I).project(se),hs.z<=1&&w.push([(hs.x*.5+.5)*a,(-hs.y*.5+.5)*c])});let A=(I,U,O,B,z)=>{if(I.el.textContent==="GOAL")return 0;let k=0;for(let W of w)W[0]>U-3&&W[0]<U+B+3&&W[1]>O-3&&W[1]<O+z+3&&(k+=30);return k},L=(I,U,O,B)=>{let z=0;for(let k of f)I<k[0]+k[2]&&I+O>k[0]&&U<k[1]+k[3]&&U+B>k[1]&&(z+=Math.min(I+O,k[0]+k[2])-Math.max(I,k[0])+1);return z},N=(I,U,O,B,z)=>{let k=0;if(!I.isN)return 0;for(let W of v){if(W.o===I)continue;let V=Math.max(U,Math.min(W.x,U+B)),at=Math.max(O,Math.min(W.y,O+z));(V-W.x)**2+(at-W.y)**2<(W.r+1)**2&&(k+=40+W.r)}return k};Es.map(I=>(Gl.copy(I.v).project(se),I.sx=(Gl.x*.5+.5)*a,I.sy=(-Gl.y*.5+.5)*c,{o:I,x:I.sx+(I.rt&&a<560?-(I.el.offsetWidth||0)-6:I.ax)-(I.cen?(I.el.offsetWidth||0)/2:0),y:I.sy+I.ay,off:Gl.z>1})).sort((I,U)=>U.o.pri-I.o.pri||I.o.sy-U.o.sy).forEach(I=>{let U=I.o,O=/\bside\b/.test(U.el.className);if(U.hid||I.off||!O&&(I.x<-24||I.x>a+24||I.y<-24||I.y>c+24)){U.el.style.display="none",U.ld&&(U.ld.style.display="none");return}U.el.style.display="";let B=U.el.offsetWidth||30,z=U.el.offsetHeight||16,k=I.x,W=I.y;if(!/\bside\b/.test(U.el.className)&&(L(k,W,B,z)||N(U,k,W,B,z)||A(U,k,W,B,z))){let J=U.sx,Q=U.sy,it=4,dt=[];[0,1,2,3].forEach(Et=>{let At=Et*(z+2);dt.push([I.x,I.y-At-0],[J+it+At,Q-z/2],[J-it-B-At,Q-z/2],[J-B/2,Q-it-z-At],[J-B/2,Q+it+At],[J+it+At*.7,Q-it-z-At*.7],[J-it-B-At*.7,Q-it-z-At*.7],[J+it+At*.7,Q+it+At*.7],[J-it-B-At*.7,Q+it+At*.7])});let pt=null,Tt=1e9;for(let Et=0;Et<dt.length;Et++){let[At,Ht]=dt[Et];if(At<2||At+B>a-2||Ht<2||Ht+z>c-2)continue;let Dt=L(At,Ht,B,z)*20+N(U,At,Ht,B,z)*20+A(U,At,Ht,B,z)*20+Et;if(Dt<Tt&&(Tt=Dt,pt=dt[Et]),Dt===Et)break}pt&&(k=pt[0],W=pt[1])}if(U.isN){let J=se.position.distanceTo(U.v),Q=se.position.distanceTo(E.target),it=Math.max(0,Math.min(1,(J-Q*.95)/(Q*.4))),dt=(1-.35*it).toFixed(2);U.el.style.filter=dt==="1.00"?"":"opacity("+dt+")"}k=Math.max(2,Math.min(a-B-2,k)),O&&(W=Math.max(2,Math.min(c-z-2-0,W))),O&&a<560?f.push([k-8,W-6,B+16,z+12]):f.push([k,W,B,z]),U.el.style.transform=`translate(${k.toFixed(1)}px,${W.toFixed(1)}px)`;let V=Math.max(k,Math.min(U.sx,k+B)),at=Math.max(W,Math.min(U.sy,W+z)),nt=Math.hypot(V-U.sx,at-U.sy);if(Math.hypot(k-I.x,W-I.y)>3&&nt>7&&!O){U.ld||(U.ld=document.createElement("div"),U.ld.className="ldr",T.insertBefore(U.ld,T.firstChild));let J=3.5,Q=nt-J;U.ld.style.display="block",U.ld.style.width=Q.toFixed(1)+"px";let it=Math.atan2(at-U.sy,V-U.sx);U.ld.style.transform=`translate(${(U.sx+Math.cos(it)*J).toFixed(1)}px,${(U.sy+Math.sin(it)*J).toFixed(1)}px) rotate(${it.toFixed(3)}rad)`,U.ld.style.opacity=U.el.style.opacity||""}else U.ld&&(U.ld.style.display="none")})}let Cu=null,us=null,Pu={};t.notes.forEach(a=>{Pu[a.k]=a.e});let Ls=[],Ng=[[1,1,0,1],[.6,.7,1,1],[.42,.4,1,.8],[.3,.2,1,.6]];ce.q==null&&(ce.q=s?1:0);let op=-1;function Hr(a){if(a===op)return;op=a;let[c,f,v,M]=Ng[a];lo.forEach(([w,A])=>w.setDrawRange(0,c<1?Math.floor(A/3*c)*3:1/0)),Fi.forEach(w=>{w._n=w._n||w.count,w.count=Math.floor(w._n*f)}),Jt.setIndex(v?ws:Gi),Zt.getPixelRatio()!==oo*M&&Zt.setPixelRatio(oo*M)}let Fn={n:0,ms:0,run:0,w:[]},Dg=()=>{let a=Fn.w.slice().sort((v,M)=>v-M),c=a.length-3,f=0;for(let v=0;v<c;v++)f+=a[v];return f/c},zr=0,Eo=!1,ga=!1,Iu=140,lp=0;function xa(a){mp(),qt&&(qt=!1,Hr(0),ut.shadow.needsUpdate=!0,Zt.shadowMap.needsUpdate=!0),Hr(a),de(),Eo=a===0}function cp(a){if(Fn.run++,Fn.run<=3)return;Fn.n++,Fn.ms+=a,Fn.w.push(a),Fn.w.length>20&&Fn.w.shift();let c=Fn.run>17?Dg():30,f=c>38&&ce.q<3?1:Fn.run>34&&c<26&&ce.q>0&&(ce.fell[ce.q-1]||0)<2?-1:0;f&&!us&&(f>0&&(ce.fell[ce.q]=(ce.fell[ce.q]||0)+1,ce.pc[ce.q]=Math.round(c)),ce.q+=f,Fn.run=0,Fn.w=[],Fn.n=Fn.ms=0)}function Fg(a){let c=a-zr,f=ga&&(la||--lp<0)||la&&c<1500;ga&&!y?cp(c):(!f||y)&&(Fn.run=0,Fn.w=[]),ga=!0,f&&(Iu=Math.max(140,Math.min(1500,c*2.5))),xa(f||us?ce.q:0),zr=a}let _n=null,Ki=null,Gr=null,hp=n.passes,Lu=a=>{let c=0,f=.5;for(;a;)c+=f*(a&1),a>>=1,f/=2;return c},up=a=>{let c=0,f=1/3;for(;a;)c+=f*(a%3),a=a/3|0,f/=3;return c},dp=new Xa,Ug=new Qr(-1,1,1,-1,0,1),Og="void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fp=new bn;fp.setAttribute("position",new Oe([-1,-1,0,3,-1,0,-1,3,0],3));let Nu=(a,c)=>new Hi(Object.assign({glslVersion:vl,vertexShader:Og,fragmentShader:a,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0,blending:sh},c)),Du=Nu("uniform sampler2D t; out highp vec4 o; void main(){ o = texelFetch(t, ivec2(gl_FragCoord.xy), 0); }",{uniforms:{t:{value:null}},blendSrc:Rr,blendDst:Rr,blendSrcAlpha:Rr,blendDstAlpha:Rr}),Fu=Nu(`uniform highp sampler2D t; uniform highp float n, al; uniform vec3 bg; out highp vec4 o; precision highp float;
void main(){ vec4 s = texelFetch(t, ivec2(gl_FragCoord.xy), 0) / n; float a = min(1.0, s.a); vec3 c = a > 0.0 ? s.rgb / a * 2.5 : vec3(0.0);
  c = mat3(0.59719, 0.076, 0.0284, 0.35458, 0.90834, 0.13383, 0.04823, 0.01566, 0.83777) * c; c = (c * (c + 0.0245786) - 0.000090537) / (c * (0.983729 * c + 0.4329510) + 0.238081);
  c = clamp(mat3(1.60475, -0.10208, -0.00327, -0.53108, 1.10813, -0.07276, -0.07367, -0.00605, 1.07602) * c, 0.0, 1.0);
  c = mix(1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, c * 12.92, vec3(lessThanEqual(c, vec3(0.0031308)))); o = vec4(mix(bg, c, a), al); }`,{uniforms:{t:{value:null},n:{value:1},al:{value:1},bg:{value:new q(1,1,1)}},blendSrc:ul,blendDst:to,blendSrcAlpha:Rr,blendDstAlpha:to}),Uu=new Se(fp,Du);Uu.frustumCulled=!1,dp.add(Uu);let Ou=(a,c)=>{Uu.material=a,Zt.setRenderTarget(c);let f=Zt.autoClear,v=Zt.shadowMap.enabled;Zt.autoClear=!1,Zt.render(dp,Ug),Zt.autoClear=f,Zt.setRenderTarget(null)},pp=(()=>{let a=Zt.getContext();return!!(a.getExtension("EXT_color_buffer_float")&&a.getExtension("EXT_float_blend"))})();function mp(){if(_n){if(_n.f)try{Zt.getContext().deleteSync(_n.f)}catch{}_n=null,xe(!1),se.clearViewOffset()}}function gp(){mp(),Ki&&(Ki.dispose(),Gr.dispose(),Ki=Gr=null)}function xp(a){let c=Me.background;xe(!0),Me.background=null,Zt.setClearColor(0,0);try{return a()}finally{Me.background=c,xe(!1),se.clearViewOffset()}}function Bu(){let a=Zt.domElement,c=a.width,f=a.height;if(Ki&&(Ki.width!==c||Ki.height!==f)&&gp(),Ki||(Ki=new Qn(c,f,{type:Si,samples:0}),Gr=new Qn(c,f,{type:pp?gi:Si,depthBuffer:!1,samples:0,minFilter:In,magFilter:In})),_n={i:0,N:pp?hp:Math.min(12,hp),w:c,h:f,f:null,ready:ce.warm===Zt,done:!1,t0:performance.now()},Zt.setRenderTarget(Gr),Zt.setClearColor(0,0),Zt.clear(),Zt.setRenderTarget(null),!_n.ready){let v=_n;xp(()=>{Zt.setRenderTarget(Ki);let M=Zt.compileAsync(Me,se);Zt.setRenderTarget(null),M.then(()=>{ce.warm=Zt,v.ready=!0},()=>{v.ready=!0})})}}function ku(a){let c=_n,f=Zt.getContext();if(!c.ready)return;if(c.f){if(!a&&f.clientWaitSync(c.f,0,0)===f.TIMEOUT_EXPIRED)return;f.deleteSync(c.f),c.f=null}let v=c.i++,M=c.N,w=v*7%M,A=(w+.5)/M,L=Lu(w)*6.28318,N=Math.sqrt(A),I=Math.sqrt(1-A),U=Math.pow(I,.7);if(te.position.set(N*Math.cos(L)*500,Math.max(.06,I)*500,N*Math.sin(L)*500),te.color.setRGB(.98-.36*U,.96-.2*U,.92+.08*U),te.intensity=2.43,v%3===0){let O=up(v+1)*6.28318,B=Math.sqrt(Lu(v+1))*9;fe.position.set(gt.x+Math.cos(O)*B,gt.y+Math.sin(O)*B,gt.z-Math.sin(O)*B*.6),fe.shadow.needsUpdate=!0}if(xp(()=>{se.setViewOffset(c.w,c.h,Lu(v+1)-.5,up(v+1)-.5,c.w,c.h),Zt.setRenderTarget(Ki),Zt.render(Me,se),Zt.setRenderTarget(null)}),Du.uniforms.t.value=Ki.texture,Ou(Du,Gr),c.done=c.i>=M,c.i>3||c.done){let O=Fu.uniforms;if(O.t.value=Gr.texture,O.n.value=c.i,O.al.value=c.done?1:.3,Me.background){let B=Me.background.getHex(Qe);O.bg.value.set((B>>16)/255,(B>>8&255)/255,(B&255)/255)}Ou(Fu,null)}c.done?ce.still||(ce.still=performance.now()-c.t0):(c.f=f.fenceSync(f.SYNC_GPU_COMMANDS_COMPLETE,0),f.flush())}let Bg=()=>{let a=m.getBoundingClientRect();return a.bottom>40&&a.top<window.innerHeight-40&&!document.hidden},_p=0,yp=()=>{_p=performance.now()};["scroll","wheel","touchmove"].forEach(a=>window.addEventListener(a,yp,{passive:!0,capture:!0}));let _a=!1;function kg(a){if(ga&&!y&&cp(a-zr),ga=!1,!(y||_a||la||Dr||us||Ls.length||!m.clientWidth)){if(!Eo&&a-zr>Iu){xa(0);return}_n&&_n.done||a-zr<Math.max(500,Iu)||a-_p<400||!Bg()||(_n||Bu(),ku())}}async function vp(){if(!(_n&&_n.done))for(Eo||xa(0),_n||Bu();Ei&&_n&&!_n.done;)ku(!0),await new Promise(a=>setTimeout(a,0))}function Mp(){if(Ei){if(!i.isConnected){Hu();return}{let a=performance.now();E.dampingFactor=Math.min(.6,1-Math.pow(.95,Math.min(400,a-(ap||a))/16.7))||.05,ap=a}Cn?Sg(performance.now()):E.update(),us&&bp(performance.now()),Ls.fade&&Ls.fade(performance.now()),!!(t.card&&i.closest(".gtfs-on"))!==Au&&(Je=!0);{let a=pe.style.display==="block"||m.classList.contains("walking");if(a!==m.classList.contains("capdock")&&(m.classList.toggle("capdock",a),pe.style.top=pe.style.right="",Nn(),a&&Nn(),Je=!0),a&&(m.classList.contains("fs")||m.classList.contains("cfs"))&&Math.abs(pe.offsetHeight+16-(m._capH||0))>2&&(Nn(),Je=!0),a){let c=pe.querySelector(".wk .at"),f=pe.querySelector(".wk");c&&f&&f._at!==c&&(f._at=c,f.scrollLeft=Math.max(0,c.offsetLeft-f.clientWidth/2))}}if(Je&&m.clientWidth){if(tr.forEach(a=>a.rim&&a.rim.quaternion.copy(se.quaternion)),(m.clientWidth!==So||!!(t.card&&i.closest(".gtfs-on"))!==Au)&&!m.classList.contains("fs")&&(Au=!!(t.card&&i.closest(".gtfs-on")),Nn()),Fg(performance.now()),wo(),Je=ma=!1,Zi){let a=performance.now();Zi.t?++Zi.n>4&&a>Zi.t&&Hl():Zi.t=a+700}}else ma&&(ma=!1,wo()),kg(performance.now());Dr&&mg(),requestAnimationFrame(Mp)}}function Hu(){if(Ei){try{gp()}catch{}Ei=!1,["scroll","wheel","touchmove"].forEach(a=>window.removeEventListener(a,yp,{capture:!0})),zl&&zl.disconnect(),window.removeEventListener("resize",Nn),["pointerup","pointercancel"].forEach(a=>window.removeEventListener(a,If,!0)),document.removeEventListener("keydown",rp),document.removeEventListener("click",Pf,!0),Zt.dispose();try{Zt.forceContextLoss()}catch{}}}await e("rest",0),Nn(),Fr(),Zt.shadowMap.autoUpdate=!0;for(let a of[Ke,Yn.normalMap,Yn.userData.mt,...Object.values(Ss)])a&&(Zt.initTexture(a),await e("rest",.2));await Zt.compileAsync(Me,se),await e("first",0),de(),ao(),qt=!1,await e("first",.5);{let a=0;for(;;){Hr(ce.q),de(),ao();let c=performance.now();if(de(),ao(),a=performance.now()-c,await e("first",.8),a<70||ce.q>=3)break;ce.q++}if(ce.one=a,a>220&&!n.force)throw Hu(),new Error("too slow to turn ("+Math.round(a)+" ms a picture)")}Hr(0),de(),Eo=!0,wo(),Je=!1,Mp(),await e("done",1);let ur=null;function Hg(a){if(ur&&(Me.remove(ur),ur.material.alphaMap.dispose(),ur.material.dispose(),ur=null),Je=!0,a==null||a<0||a>=Ct)return;let c=document.createElement("canvas");c.width=Bt.w,c.height=Bt.h;let f=c.getContext("2d"),v=f.createImageData(Bt.w,Bt.h);for(let A=0;A<Bt.h;A++)for(let L=0;L<Bt.w;L++){let N=(A*Bt.w+L)*(Ct+3),I=ne(.2,.5,Bt.a[N+a])*ne(.1,.4,Bt.a[N+Ct])+(a===Ge?Bt.a[N+Ct+2]:0),U=(A*Bt.w+L)*4;v.data[U]=v.data[U+1]=v.data[U+2]=Math.round(255*(1-Math.min(1,I))),v.data[U+3]=255}f.putImageData(v,0,0);let M=new Ii(c),w=new oi({color:855309,transparent:!0,opacity:.62,alphaMap:M,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});Ln(w),ur=new Se(Jt,w),ur.renderOrder=1,Me.add(ur)}let Vl=(a,c,f)=>{let v=Math.max(0,Math.min(C-1.001,c/h*(C-1))),M=Math.max(0,Math.min(S-1.001,f/d*(S-1))),w=v|0,A=M|0,L=v-w,N=M-A,I=(U,O)=>a[O*C+U];return I(w,A)*(1-L)*(1-N)+I(w+1,A)*L*(1-N)+I(w,A+1)*(1-L)*N+I(w+1,A+1)*L*N};function zg(a){let c=new Float32Array(C*S*3),f=h/(C-1),v=d/(S-1),M=f*v,w=(A,L,N)=>{c[3*A]+=L,c[3*A+1]+=M,c[3*A+2]+=N};for(let A=0;A<S-1;A++)for(let L=0;L<C-1;L++){let N=A*C+L,I=N+C,U=I+1,O=N+1,B=-(a[O]-a[N])*v,z=-(a[I]-a[N])*f;w(N,B,z),w(I,B,z),w(O,B,z),B=-(a[U]-a[I])*v,z=-(a[U]-a[O])*f,w(I,B,z),w(U,B,z),w(O,B,z)}for(let A=0;A<c.length;A+=3){let L=Math.sqrt(c[A]*c[A]+c[A+1]*c[A+1]+c[A+2]*c[A+2])||1;c[A]/=L,c[A+1]/=L,c[A+2]/=L}return c}function bp(a){let c=us;if(!c)return;let f=c.dur?Vf(Math.min(1,(a-c.t0)/c.dur)):1,v=f-c.f;if(c.f=f,rn.value=f,qt=!0,c.ops.forEach(M=>M(v)),Je=!0,f>=1){us=null,rn.value=0;for(let M=0;M<C*S;M++)kn.setY(M,rt[M]);kn.needsUpdate=!0,Jt.attributes.normal.array.set(c.nn),Jt.attributes.normal.needsUpdate=!0,Jt.computeBoundingSphere(),Jt.computeBoundingBox(),c.walls.forEach(M=>{M.geometry.dispose(),M.geometry=Mf(M.userData.wall)}),c.done()}}function Gg(a){if(Ls.splice(0).forEach(z=>{Me.remove(z),z.material.alphaMap.dispose(),z.material.dispose()}),!a)return;let c=240,f=Math.max(2,Math.round(c*d/h)),v=new Float32Array(c*f);for(let z=0;z<f;z++)for(let k=0;k<c;k++)v[z*c+k]=a(k/(c-1)*h,z/(f-1)*d);let M=new Float32Array(v.length);for(let z=0;z<f;z++)for(let k=0;k<c;k++){let W=0,V=0;for(let at=-2;at<=2;at++)for(let nt=-2;nt<=2;nt++){let _t=k+nt,J=z+at;_t>=0&&J>=0&&_t<c&&J<f&&(W+=v[J*c+_t],V++)}M[z*c+k]=W/V}let w=!1,A=z=>{let k=document.createElement("canvas");k.width=c,k.height=f;let W=k.getContext("2d"),V=W.createImageData(c,f);for(let at=0;at<M.length;at++){let nt=Math.round(255*Math.max(0,Math.min(1,z(M[at]))));V.data[4*at]=V.data[4*at+1]=V.data[4*at+2]=nt,V.data[4*at+3]=255,M[at]>.5&&(w=!0)}return W.putImageData(V,0,0),new Ii(k)},L=A(z=>1-ne(.3,.55,z)),N=A(z=>1-Math.min(1,Math.abs(z-.45)/.07));if(!w){L.dispose(),N.dispose();return}let I=(z,k,W)=>Ln(new oi({color:z,transparent:!0,opacity:0,alphaMap:k,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-W,polygonOffsetUnits:-W*2})),U=new Se(Jt,I(855309,L,3)),O=new Se(Jt,I(16777215,N,4));U.renderOrder=2,O.renderOrder=3,Me.add(U),Me.add(O),Ls.push(U,O);let B=performance.now();Ls.fade=z=>{let k=(z-B)/1e3,W=k<.35?k/.35:k<2.2?1:Math.max(0,1-(k-2.2)/1.2);U.material.opacity=.5*W,O.material.opacity=.95*W,Je=!0,W<=0&&k>1&&(Ls.fade=null,Ls.splice(0).forEach(V=>{Me.remove(V),V.material.alphaMap.dispose(),V.material.dispose()}))}}function Vg(a,c,f){us&&(us.dur=0,bp(performance.now()));let v=rt,M=rt,w=Bt.a;rt=a.hGrid,a.EF&&a.EF.a.length===Bt.a.length&&(Bt.a=a.EF.a);let A=(k,W)=>Vl(rt,k+h/2,W+d/2)-Vl(M,k+h/2,W+d/2),L=new Set,N=new tn,I=[],U=[];Me.traverse(k=>{if(!(k.isMesh||k.isLine||k.isPoints)||k.userData.fix||k.geometry===Jt)return;if(k.userData.wall){U.push(k);return}if(k.isInstancedMesh){let nt=[];for(let _t=0;_t<k.count;_t++)k.getMatrixAt(_t,N),nt.push(A(N.elements[12],N.elements[14]));I.push(_t=>{for(let J=0;J<k.count;J++)k.getMatrixAt(J,N),N.elements[13]+=nt[J]*_t,k.setMatrixAt(J,N);k.instanceMatrix.needsUpdate=!0});return}let W=k.position;if(k.geometry&&k.geometry.attributes.position&&W.lengthSq()<1e-9&&k.parent&&k.parent.position.lengthSq()<1e-9){if(L.has(k.geometry))return;L.add(k.geometry);let nt=k.geometry.attributes.position,_t=new Float32Array(nt.count),J=!1;for(let Q=0;Q<nt.count;Q++)_t[Q]=A(nt.getX(Q),nt.getZ(Q)),Math.abs(_t[Q])>1e-4&&(J=!0);J&&I.push(Q=>{for(let it=0;it<nt.count;it++)nt.setY(it,nt.getY(it)+_t[it]*Q);nt.needsUpdate=!0,k.geometry.computeBoundingSphere()});return}let at=A(W.x,W.z);Math.abs(at)>1e-4&&I.push(nt=>{W.y+=at*nt})}),Es.forEach(k=>{if(k.el.classList.contains("side"))return;let W=A(k.v.x,k.v.z);Math.abs(W)>1e-4&&I.push(V=>{k.v.y+=W*V})});let O=[];(c.notes||[]).forEach(k=>{k.e!=null&&Pu[k.k]!==k.e&&O.push(k),Pu[k.k]=k.e});let B=zg(rt),z=new Float32Array(C*S);for(let k=0;k<z.length;k++)z[k]=rt[k]-v[k];Jt.attributes.dh?(Jt.attributes.dh.array.set(z),Jt.attributes.nn.array.set(B),Jt.attributes.dh.needsUpdate=Jt.attributes.nn.needsUpdate=!0):(Jt.setAttribute("dh",new mi(z,1)),Jt.setAttribute("nn",new mi(new Float32Array(B),3))),us={t0:performance.now(),dur:700,f:0,nn:B,ops:I,walls:U,done:()=>Gg(f||!O.length?null:(k,W)=>{let V=Ct+3,at=(Math.round(W/d*(Bt.h-1))*Bt.w+Math.round(k/h*(Bt.w-1)))*V,nt=0;if(w!==Bt.a)for(let _t=0;_t<Ct;_t++)nt=Math.max(nt,Math.abs(Bt.a[at+_t]-w[at+_t]));return Math.min(1,Math.abs(Vl(rt,k,W)-Vl(M,k,W))/1.5+nt*4)})},Je=!0}let Wg={h:rt.slice(),flow:It,r:ft.raw};async function Xg(a){if(_||!Ei||!a)return!1;let c=performance.now(),f=async()=>{if(!Ei)throw new Error("stopped");if(!(performance.now()-c<30)&&(await new Promise(v=>setTimeout(v,0)),c=performance.now(),!Ei))throw new Error("stopped")};try{await new Promise(v=>setTimeout(v,30)),await f(),Cu||(Cu={tcv:hi,ncv:ui,mcv:_i},ft.tcv===hi&&(ft.tcv=ft.ncv=ft.mcv=null)),await K0(document.createElement("div"),Object.assign({},a,{dataView:t.dataView,__ground:1,__into:Cu,__hneu:bt,__base:Wg,__T:f,__land:v=>{if(!Ei)throw new Error("stopped");Vg(v,a,a.__quick)}}));for(let v of[Ke,Yn.normalMap,Yn.userData.mt])v&&(v.needsUpdate=!0,Zt.initTexture(v),await f());return Je=!0,!0}catch(v){return Ei&&window.console&&console.warn("walk:",v&&v.message||v),!1}}function Sp(a){Al.forEach(c=>{let f=!a||c.q===a;c.st.visible=c.hd.visible=f,c.sp&&(c.sp.visible=f),c.lo.off=!f,c.lo.el.style.opacity=f?"":"0",c.lo.el.style.pointerEvents=f?"":"none"}),qt=Je=!0}let ya=null,To=null;function wp(a){a&&a.print&&To==null?(To=Zn.classList.contains("shut")?1:0,Zn.classList.add("shut"),vi=!0,Nn()):!a&&To!=null&&(To||Zn.classList.remove("shut"),To=null,Nn()),au.forEach(A=>{A.visible=!(a&&a.print)}),co.visible=!(a&&a.bg),di&&(di.visible=!(a&&a.noref));{let A=a&&a.zoom||1;se.zoom!==A&&(se.zoom=A,se.updateProjectionMatrix())}if(!a){ya&&(Me.background=ya,ya=null),Fr(),vi=!1;return}vi=!0,ya=ya||Me.background,Me.background=a.bg?new Le(a.bg):ya;let c=(a.az||0)*Math.PI/180,f=(a.el||41.3)*Math.PI/180,v=new q(Math.sin(c)*Math.cos(f),Math.sin(f),Math.cos(c)*Math.cos(f)),M=Math.tan(se.fov*Math.PI/360),w=(A,L)=>{se.position.copy(A).addScaledVector(v,L),E.target.copy(A),se.lookAt(A),se.updateMatrixWorld()};if(a.at){let A=a.at[0],L=a.at[1];w(new q(ie(A),Rt(A,L),be(L)),Math.max(E.minDistance,(a.span||190)/2/(M*se.aspect)))}else{let A=new q(0,(Xt+ir)/2,0),L=440,N=a.bg?[]:Ol.slice();if(a.bg&&a.band){[-h/2,h/2].forEach(I=>[-d/2,d/2].forEach(U=>N.push(new q(I,Xt,U))));for(let I=0;I<=12;I++)[[I/12*h,0],[I/12*h,d],[0,I/12*d],[h,I/12*d]].forEach(U=>N.push(new q(ie(U[0]),Rt(U[0],U[1])+11,be(U[1]))));[t.START,t.GOAL].forEach(I=>N.push(new q(ie(I.x),Rt(I.x,I.y)+40,be(I.y))))}if(a.bg)for(let I=0;I<=12;I++)[[I/12*h,0],[I/12*h,d/2],[I/12*h,d],[0,I/12*d],[h,I/12*d]].forEach(U=>N.push(new q(ie(U[0]),Rt(U[0],U[1])+(U[1]?0:10),be(U[1]))));for(let I=1;I<16;I++)for(let U=1;U<12;U++){let O=I/16*h,B=U/12*d;N.push(new q(ie(O),Rt(O,B),be(B)))}for(let I=0;I<8;I++){w(A,L);let U=9,O=-9,B=9,z=-9;N.forEach(V=>{let at=V.clone().project(se);U=Math.min(U,at.x),O=Math.max(O,at.x),B=Math.min(B,at.y),z=Math.max(z,at.y)});let k=new q(0,1,0).applyQuaternion(se.quaternion),W=new q(1,0,0).applyQuaternion(se.quaternion);A.add(k.multiplyScalar((B+z)/2*M*L)).add(W.multiplyScalar((U+O)/2*M*L*se.aspect)),L*=Math.max(O-U,(z-B)/(a.band||1))/2/.96}w(A,L)}E.update(),Je=!0}function qg(){let a=t.notes.map(w=>[w.x,w.y,1]).concat([[t.GOAL.x,t.GOAL.y,Math.max(4,t.notes.length/5)]]),c=null,f=46*Math.PI/180,v=Math.tan(f),M=Math.max(1,ir-Mt);for(let w=0;w<360;w+=15){if(Math.abs(Math.sin(w*Math.PI/180))>.51)continue;let A=w*Math.PI/180,L=Math.sin(A),N=Math.cos(A),I=0,U=0,O=0,B=0;a.forEach(k=>{U+=k[2];let W=Rt(k[0],k[1])+5;for(let V=4;V<420;V+=4){let at=k[0]+L*V,nt=k[1]+N*V;if(at<0||nt<0||at>h||nt>d)break;if(Rt(at,nt)>W+V*v)return}I+=k[2]});for(let k=-1;k<=1;k+=.05){let W=h/2+N*k*h/2,V=d/2-L*k*d/2;for(;W>=0&&V>=0&&W<=h&&V<=d;W+=L*3,V+=N*3);O+=Rt(Math.max(0,Math.min(h,W)),Math.max(0,Math.min(d,V)))-Mt,B++}let z=I/U-.75*O/B/M-.4*Math.abs(L)-4e-4*Math.min(w,360-w);(!c||z>c.sc)&&(c={sc:z,az:w,seen:I/U})}return c}function Yg(){if(_)return[];let a=4,c=se.position.x+h/2,f=se.position.z+d/2,v=se.position.y,M=(J,Q)=>{let it=Math.max(0,Math.min(Bt.w-1,Math.round(J/h*(Bt.w-1)))),dt=Math.max(0,Math.min(Bt.h-1,Math.round(Q/d*(Bt.h-1)))),pt=(dt*Bt.w+it)*(Ct+3);return{p:Tt=>Bt.a[pt+Tt],st:Bt.a[pt+Ct],gap:Bt.a[pt+Ct+1],rb:Bt.a[pt+Ct+2]}},w=(J,Q)=>Math.hypot(Rt(J+2,Q)-Rt(J-2,Q),Rt(J,Q+2)-Rt(J,Q-2))/4,A=(J,Q)=>{let it=0,dt=0;for(let pt=-1;pt<=1;pt++)for(let Tt=-1;Tt<=1;Tt++)it+=Rt(J+pt*5,Q+Tt*5),dt++;return it/dt},L=(J,Q)=>{let it=Rt(J,Q)+1.2,dt=c-J,pt=f-Q,Tt=Math.hypot(dt,pt),Et=dt/Tt,At=pt/Tt,Ht=(v-it)/Tt;if((Rt(J+Et*3,Q+At*3)-Rt(J,Q))/3>Ht*.8)return 0;for(let Dt=3;Dt<Tt;Dt+=3){let _e=J+Et*Dt,ye=Q+At*Dt;if(_e<0||ye<0||_e>h||ye>d)return 1;if(Rt(_e,ye)>it+Dt*Ht)return 0}return 1},N=(J,Q,it,dt)=>{let pt=0,Tt=0;for(let Et=-2;Et<=2;Et++)for(let At=-2;At<=2;At++){let Ht=J+Et*it/2,Dt=Q+At*it/2;if(Ht<0||Dt<0||Ht>h||Dt>d){Tt++;continue}pt+=dt(Ht,Dt),Tt++}return pt/Tt},I=Math.max(1,ir-Mt),U=[],O=[[t.GOAL.x,t.GOAL.y,34],[t.START.x,t.START.y,20]],B=(J,Q)=>{let it=Math.hypot(c-J,f-Q),dt=(c-J)/it,pt=(f-Q)/it;return!xn.some(Tt=>{let Et=Tt[0]-J,At=Tt[1]-Q,Ht=Et*dt+At*pt;return Ht>-4&&Ht<15&&Math.abs(Et*pt-At*dt)<4.5})},z=(J,Q,it,dt)=>{let pt=U.length;J!=="hinter"&&k(J,(Tt,Et)=>{let At=Q(Tt,Et);return At>it&&B(Tt,Et)?At:0},it,dt),U.length===pt&&k(J,Q,it,dt)},k=(J,Q,it,dt)=>{let pt=null;for(let Tt=14;Tt<=d-12;Tt+=a)for(let Et=14;Et<=h-14;Et+=a){if(O.some(Dt=>Math.hypot(Dt[0]-Et,Dt[1]-Tt)<Dt[2]))continue;let At=Q(Et,Tt);if(!(At>it))continue;let Ht=At*(.3+.7*ne(8,40,Math.min(Et,Tt,h-Et,d-Tt)));pt&&Ht<=pt.v||L(Et,Tt)&&N(Et,Tt,dt||8,L)>(dt?.75:.6)&&(pt={v:Ht,x:Et,y:Tt})}pt&&(U.push({k:J,at:[pt.x,pt.y],v:pt.v}),O.push([pt.x,pt.y,24]))},W=J=>me.indexOf(J),V=(J,Q,it)=>{let dt=M(J,Q);return dt.p(it)>.6&&dt.st>.35?1:0},at=(J,Q,it,dt)=>{let pt=W(J);return pt<0?()=>0:(Tt,Et)=>V(Tt,Et,pt)&&N(Tt,Et,dt||9,(At,Ht)=>V(At,Ht,pt))>=(it||.55)?(Q?(ir-A(Tt,Et))/I:(A(Tt,Et)-Mt)/I)+.2:0},nt=(J,Q,it)=>{for(let dt of[1,0])for(let[pt,Tt]of[[.9,16],[.95,9],[.75,9],[.55,9]]){let Et=Q(pt,Tt);if(z(J,(At,Ht)=>!dt||At>34&&Ht>30&&At<h-34&&Ht<d-36?Et(At,Ht):0,.2,it),U.some(At=>At.k===J))return}},_t=(J,Q)=>{let it=A(J,Q),dt=0;for(let pt=0;pt<8;pt++){let Tt=J+Math.cos(pt*Math.PI/4)*20,Et=Q+Math.sin(pt*Math.PI/4)*20;Tt>0&&Et>0&&Tt<h&&Et<d&&Rt(Tt,Et)>it+2&&dt++}return dt/8};z("rock",(J,Q)=>N(J,Q,6,(it,dt)=>M(it,dt).gap>.5?1:0),.3),Ge>=0&&z("ridge",(J,Q)=>{let it=N(J,Q,6,(dt,pt)=>M(dt,pt).rb>.6?1:0);return it>=.6?it+(A(J,Q)-Mt)/I*.2:0},.5),Ge>=0&&!U.some(J=>J.k==="ridge")&&z("ridge",at(1,0),.2),nt("hole",(J,Q)=>at(4,1,J,Q),12),nt("raised",(J,Q)=>at(0,0,J,Q)),nt("hollow",(J,Q)=>{let it=at(2,1,J,Q),dt=at(3,1,J,Q);return(pt,Tt)=>{let Et=Math.max(it(pt,Tt),dt(pt,Tt));return Et?Et*(.4+.6*_t(pt,Tt)):0}},16),z("canyon",(J,Q)=>{let it=A(J,Q),dt=0;for(let pt=0;pt<8;pt++){let Tt=pt*Math.PI/8,Et=Math.cos(Tt),At=Math.sin(Tt),Ht=kt=>{let Lt=-1e9;for(let Ae=8;Ae<=24;Ae+=4){let Ue=J+Et*Ae*kt,je=Q+At*Ae*kt;if(Ue<0||je<0||Ue>h||je>d)break;Lt=Math.max(Lt,Rt(Ue,je))}return Lt-it},Dt=Math.min(Ht(1),Ht(-1));if(Dt<5)continue;let _e=0,ye=0;for(let kt of[-28,-21,-14,-7,7,14,21,28]){let Lt=J-At*kt,Ae=Q+Et*kt,Ue=Lt<0||Ae<0||Lt>h||Ae>d?12:Rt(Lt,Ae)-it;_e=Math.max(_e,Ue),ye=Math.max(ye,-Ue)}dt=Math.max(dt,Dt-_e*1.2-Math.max(0,ye-16)*.8)}return dt},7);{let J=dt=>(pt,Tt)=>N(pt,Tt,8,(Et,At)=>{let Ht=M(Et,At),Dt=w(Et,At);return Ht.st<dt&&Ht.gap<.1&&Ht.rb<.1&&Dt>(dt>.22?.45:.55)?1:0}),Q=O[0][2],it=(dt,pt)=>{let Tt=(Et,At)=>B(Et,At)?dt(Et,At):0;U.some(Et=>Et.k==="scree")||k("scree",Tt,pt)};it(J(.22),.5),O[0][2]=25,it(J(.22),.35),it(J(.34),.5),it(J(.34),.3),O[0][2]=Q,U.some(dt=>dt.k==="scree")||k("scree",J(.22),.5)}return z("hinter",(J,Q)=>{let it=N(J,Q,14,(dt,pt)=>M(dt,pt).st<.04&&lt(dt,pt)>Z&&w(dt,pt)<.5?1:0);return it>=.7?it+Math.min(1,lt(J,Q)/80)*.5:0},.6),U.forEach(J=>{let Q=/hole|hollow|canyon/.test(J.k),it=(dt,pt,Tt)=>Math.max(pt,Math.min(Tt,dt));J.el=J.k==="canyon"?58:Q?46:36,J.aim=[it(J.at[0],48,h-48),it(J.at[1],Q?40:44,d-(Q?44:50))]}),U}function Zg(a){return se.updateMatrixWorld(),a.map(c=>{let f=new q(ie(c[0]),Rt(c[0],c[1])+(c[2]||0),be(c[1])).project(se);return[(f.x+1)/2,(1-f.y)/2]})}function Kg(){y=!1,m.style.cssText="",G.style.display=H.style.display="",So=0,Nn()}async function Jg(a,c){_a=!0,Sp(99),wp({bg:"#161615",print:1,noref:1,at:[h/2,d/2]}),E.enabled=!1,E.enableDamping=!1,Hr(0);let f=new Bi,v=[t.START,t.GOAL].map(B=>[ie(B.x),be(B.y),Rt(B.x,B.y)]);Me.children.forEach(B=>{if(!B.isMesh||B.isInstancedMesh||!B.geometry)return;f.setFromObject(B);let z=Math.max(f.max.x-f.min.x,f.max.z-f.min.z),k=f.max.y-f.min.y;z<22&&v.some(W=>Math.abs((f.max.x+f.min.x)/2-W[0])<12&&Math.abs((f.max.z+f.min.z)/2-W[1])<9&&f.max.y>W[2]+6)&&B.geometry.type!=="TubeGeometry"&&(B.visible=!1)}),qt=!0,Zt.setPixelRatio(1),Zt.setSize(a.w,a.h,!1);let M=a.cam(Rt,h,d,Xt);se.zoom=1,se.aspect=a.w/a.h,E.target.set(...M.at),se.position.set(...M.pos),se.lookAt(E.target),se.updateProjectionMatrix(),se.updateMatrixWorld(),E.update(),So=m.clientWidth,xa(0),Bu();let w=_n;for(let B=0;!_n.done;B++){if(Je=ma=!1,ku(!0),await new Promise(z=>setTimeout(z,0)),c&&c(),!Ei||_n!==w)throw new Error("stopped");if(B>4e3)throw new Error("too slow")}let A=Nu(Fu.fragmentShader.replace("o = vec4(mix(bg, c, a), al);","o = vec4(c, a);"),{uniforms:{t:{value:Gr.texture},n:{value:_n.i},al:{value:1},bg:{value:new q}},blending:Ks,transparent:!1}),L=new Qn(a.w,a.h,{depthBuffer:!1,samples:0}),N=new Uint8Array(a.w*a.h*4);Zt.setRenderTarget(L),Zt.setClearColor(0,0),Zt.clear(),Zt.setRenderTarget(null),Ou(A,L),Zt.readRenderTargetPixels(L,0,0,a.w,a.h,N),L.dispose(),A.dispose();let I=Math.round(h/2)+1,U=Math.round(d/2)+1,O=new Float32Array(I*U);for(let B=0;B<U;B++)for(let z=0;z<I;z++)O[B*I+z]=Rt(Math.min(h,z*2),Math.min(d,B*2));return{px:N,w:a.w,h:a.h,g:O,nx:I,ny:U,W:h,H:d,base:Xt,cam:M}}function $g(a){i=a,[m,G,H].forEach(c=>a.appendChild(c))}return{_show:Kg,_adopt:$g,_cut:Jg,_now(){E.update(),m.clientWidth!==So&&Nn(),tr.forEach(a=>a.rim&&a.rim.quaternion.copy(se.quaternion)),se.updateMatrixWorld(),xa(0),wo(),Je=!1,ga=!1,zr=performance.now(),lp=6},_finish:vp,_info(){return{q:ce.q,fell:ce.fell,pc:ce.pc,one:ce.one,frames:Fn.n,ms:Fn.n?Fn.ms/Fn.n:0,still:_n?{i:_n.i,n:_n.N,done:_n.done}:null,stillMs:ce.still||0,tris:Zt.info.render.triangles,w:Zt.domElement.width,h:Zt.domElement.height,grid:[C,S],tex:[ve,Ye],paint:ce.PAINT,land:ce.LAND,painting:null}},emo:Hg,cluster:ng,loops:ag,hoses:og,_pose:wp,_best:qg,_marks:Yg,_see:Zg,_spots(){return{n:t.notes.map(a=>[a.x,a.y,a.e]),start:[t.START.x,t.START.y],goal:[t.GOAL.x,t.GOAL.y]}},hoseCount(){return lu},focusQ:Sp,tour:xu,touring(){return!!Cn},paused(){return!!Cn&&Cn.paused!=null},hl(a){mn||(tr.forEach((c,f)=>c.el.classList.toggle("on",f===a)),ho.length&&ru(a))},setWay(a){a!==po&&(po=a,vn&&Is(),hu(),Tu())},walk(a){ep(a)},walking(){return vn?{k:vn.k,i:vn.i,n:vn.st.length-1,names:vn.names.map(a=>typeof a=="string"?a:a.k)}:null},walkStep(a){ar(a)},walkEnd(){Is()},hoverWay(a){As(a)},_els(){return[m,G,H]},_busy(){return!!(vn||Cn||Dr||la||us||Ls.length)},_view(){let a=H.querySelector("details"),c=ni.getBoundingClientRect(),f=m.getBoundingClientRect();return{p:se.position.toArray(),t:E.target.toArray(),moved:vi,leg:a?a.open:null,shut:Zn.classList.contains("shut"),tip:mn?{i:Es.indexOf(mn),info:mn.info,x:c.left-f.left-12,y:c.bottom-f.top+10}:null,w:Zt.domElement.clientWidth,h:Zt.domElement.clientHeight}},_setView(a){let c=H.querySelector("details");if(c&&a.leg!=null&&(c.open=a.leg),a.shut!==Zn.classList.contains("shut")&&m.classList.contains("fs")&&qi.onclick({stopPropagation(){}}),a.moved&&(se.position.fromArray(a.p),E.target.fromArray(a.t),se.lookAt(E.target),E.update(),vi=!0),a.tip){let f=m.getBoundingClientRect();mn=a.tip.i>=0?Es[a.tip.i]:{info:a.tip.info},mn&&er(mn,{clientX:f.left+a.tip.x,clientY:f.top+a.tip.y})}Je=!0},_cover(a){Hl();let c=Zt.domElement,f=document.createElement("img");f.alt="",f.src=a,f.className="gcov",f.style.cssText="position:absolute;top:0;left:"+(c.style.marginLeft||0)+";width:"+c.clientWidth+"px;height:"+c.clientHeight+"px;pointer-events:none",m.insertBefore(f,T),Zi={el:f,t:0,n:0}},_covered(){return Zi?Zi.el.src:""},_shot(){let a=Zt.domElement,c=document.createElement("canvas");return c.width=a.width,c.height=a.height,c.getContext("2d").drawImage(a,0,0),c.style.cssText="position:absolute;top:0;left:"+(a.style.marginLeft||0)+";width:"+a.clientWidth+"px;height:"+a.clientHeight+"px;pointer-events:none;transition:opacity .5s",c},_fade(a,c){a.style.width=Zt.domElement.clientWidth+"px",a.style.height=Zt.domElement.clientHeight+"px",m.insertBefore(a,T),setTimeout(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{a.style.opacity="0"})),c||0),setTimeout(()=>a.remove(),700+(c||0))},_isFs(){return m.classList.contains("fs")},_fsClose(){m.classList.contains("fs")&&yi.onclick()},_fsOpen(){m.classList.contains("fs")||yi.click()},repaint:Xg,snap(){return!(_n&&_n.i>3)&&!_a&&(Hr(0),xa(0),zr=performance.now()),Zt.domElement.toDataURL("image/jpeg",.85)},height(){return m.offsetHeight},dispose:Hu}}var Mb="8fa699e8f0dfc8ef";function yf(i){let t=2654435769,e=608135816,n=3084996962,s=3735928559;for(let r of i){let o=r.byteLength>>2,l=r.byteOffset%4?new Uint32Array(r.slice().buffer,0,o):new Uint32Array(r.buffer,r.byteOffset,o);t^=o;for(let u=0;u<o;u++){let h=l[u];t=Math.imul(t^h,597399067),t^=t>>>15,e=Math.imul(e^h,2869860233),e^=e>>>13,n=Math.imul(n+h^t,951274213),n^=n>>>16,s=Math.imul(s^h+e,2716044179),s^=s>>>14}}return[t,e,n,s].map(r=>(r>>>0).toString(36)).join("-")}function vf(i){return tu(i)+"|"+i.notes.map(t=>[t.x,t.y,t.e]).join(";")}function bb(i,t){let e=Mb+"|"+navigator.userAgent;return yf([Float64Array.from(i,n=>n==null?-1:+n),Float64Array.from(t),Float64Array.from(e,n=>n.charCodeAt(0))])}var Ms={KEEP:4,ok(){return!window.gsmPeek&&!window.gsmRead&&!!window.indexedDB},open(){return new Promise((i,t)=>{let e=indexedDB.open("bcm-land",1);e.onupgradeneeded=()=>e.result.createObjectStore("land",{keyPath:"k"}),e.onerror=()=>t(e.error),e.onblocked=()=>t(new Error("blocked")),e.onsuccess=()=>{let n=e.result;n.onversionchange=()=>n.close(),i(n)}})},async get(i){let t=null;try{if(!Ms.ok())return null;let e=(async()=>(t=await Ms.open(),new Promise((s,r)=>{let o=t.transaction("land").objectStore("land").get(i);o.onsuccess=()=>s(o.result),o.onerror=()=>r(o.error)})))();e.catch(()=>{}).then(()=>{try{t&&t.close()}catch{}});let n=await Promise.race([e,new Promise(s=>setTimeout(s,900))]);return!n||![n.ef,n.h,n.f,n.r].every(s=>s instanceof Float32Array)?null:yf([n.ef,n.h,n.f,n.r])===n.s?n:null}catch{return null}},async put(i,t,e){let n=null;try{if(!Ms.ok())return;let s={k:i,at:Date.now(),ef:t.ef.slice(),h:t.h.slice(),f:t.f.slice(),r:t.r.slice()};if(await new Promise(r=>setTimeout(r,50)),s.s=yf([s.ef,s.h,s.f,s.r]),n=await Ms.open(),(window.gsmLandGen||0)!==e)return;await new Promise((r,o)=>{let l=n.transaction("land","readwrite"),u=l.objectStore("land");l.oncomplete=r,l.onerror=l.onabort=()=>o(l.error),u.put(s);let h=[],d=u.openCursor();d.onsuccess=()=>{let x=d.result;x?(h.push([x.value.at,x.key]),x.continue()):h.sort((p,g)=>g[0]-p[0]).slice(Ms.KEEP).forEach(p=>u.delete(p[1]))}}),Ms.saved=(Ms.saved||0)+1}catch{}finally{try{n&&n.close()}catch{}}}},El=null,Z0=["cliff","slab","soil","grass","talus"],Sb=1e3;async function J0(i,t,e,n){let{stop:s,rest:r,log:o}=n;n.calm=0;let l=performance.now(),u=l,h="photos",d=e.S,x=new MessageChannel,p=[];x.port1.onmessage=()=>p.shift()(),o.steps={};let g=()=>new Promise(y=>{p.push(y),x.port2.postMessage(0)}),_=()=>new Promise(y=>{let T=setTimeout(y,60);requestAnimationFrame(()=>{clearTimeout(T),setTimeout(y,0)})});ce.T=async y=>{let T=performance.now(),F=y!==h;F&&(o.steps[h]=(o.steps[h]||0)+T-u,u=T,h=ce.at=y);let R=!!(n.soft&&n.soft()),G=R&&n.moving();if(ce.soft=R,ce.tick&&ce.tick(y,T-l),!(R&&F)&&T-l<(G?6:R?12:24)&&y!=="done")return;s(),await g(),G&&await _();let H=R?/^(scene|rest|first)$/.test(y):!0,b=performance.now(),P=()=>n.busy&&n.busy()||r&&r()||H&&n.moving&&n.moving()&&(n.patient&&n.patient()||n.calm+performance.now()-b<Sb);if(P()){let Z=performance.now();for(;P();)await new Promise(et=>setTimeout(et,120)),s();let X=performance.now()-Z;o.wait+=X,u+=X,n.calm+=X}l=performance.now(),s()},ce.at="photos",ce.FROM="",ce.RS=d.rs,ce.TW=d.tw,ce.lost=n.lost,ce.OPT=d,El=El||Promise.all(Z0.map(y=>new Promise((T,F)=>{let R=new Image;R.crossOrigin="anonymous",R.onload=()=>T(R),R.onerror=()=>F(new Error("no photo "+y)),R.src=e.photos+y+".jpg"}))).catch(y=>{throw El=null,y});let D=await El;s(),ce.TEX={},Z0.forEach((y,T)=>{ce.TEX[y]=D[T]}),await ce.T("land");let m;try{m=await K0(i,t)}catch(y){throw[...i.children].forEach(T=>{if(T._of!==t)return;let F=T.querySelector&&T.querySelector("canvas");if(F)try{F.getContext("webgl2").getExtension("WEBGL_lose_context").loseContext()}catch{}T.remove()}),y}return o.land=ce.FROM,o.paint=ce.PAINT.by,o.one=ce.one,o.q=ce.q,m}async function wb(i,t,e,n){let s=n.stop,r=!1;n.stop=()=>{if(s(),ce.at==="scene")throw r=!0,new Error("stopped")};try{await J0(i,t,e,n)}catch(o){if(!r)throw o}return ce.SIGW=ce.SIG,!0}window.gsmLive={open:J0,warm:wb,clear(){vs.clear(),El=null},LV:ce,LAND:Ms,known:i=>vs.size>0&&ce.SIG===vf(i),warmed:i=>vs.size>0&&ce.SIGW===ce.SIG&&ce.SIG===vf(i),version:4};})();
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
