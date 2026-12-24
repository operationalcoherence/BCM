(()=>{var Ip=`(()=>{function j(r,e){let a=r*374761393+e*668265263;return a=(a^a>>>13)*1274126177,((a^a>>>16)>>>0)/4294967295}function Z(r,e){let a=Math.floor(r),s=Math.floor(e),o=r-a,h=e-s,i=o*o*(3-2*o),f=h*h*(3-2*h),m=j(a,s),d=j(a+1,s),p=j(a,s+1),u=j(a+1,s+1);return m+(d-m)*i+(p-m)*f+(m-d-p+u)*i*f}function k(r,e,a){let s=0,o=.5,h=1;for(let i=0;i<a;i++)s+=o*Z(r*h,e*h),h*=2.03,o*=.5;return s}function j0(r,e,a){let s=0,o=.5,h=1;for(let i=0;i<a;i++){let f=1-Math.abs(Z(r*h,e*h)*2-1);s+=o*f*f,h*=2.1,o*=.5}return s}function c(r,e,a){let s=(a-r)/(e-r),o=s>0?s<1?s:1:0;return o*o*(3-2*o)}var x=0,y=0,T=0;function _(r,e){let a=Math.floor(r),s=Math.floor(e),o=9,h=9,i=0,f=0;for(let m=-1;m<=1;m++)for(let d=-1;d<=1;d++){let p=a+m,u=s+d,L=p+j(p,u)-r,g=u+j(u+71,p+13)-e,R=L*L+g*g;R<o?(h=o,o=R,i=p,f=u):R<h&&(h=R)}x=Math.sqrt(o),y=Math.sqrt(h),T=j(i+5,f+3)}var w0=6;function I0(r,e,a){let s=a/w0+r*.025-e*.012+(k(r*.05+11,e*.05,3)-.5)*1.8,o=(k(r*.13+3,e*.13+8,4)-.5)*1.3;_(r*.13+o*.5,e*.16);let h=T-.5;_(r*.34+9,e*.34+o);let i=T-.5;return s+.3*Math.sin(s*2.1+1.3)+o+h*.6+i*.12}function p0(r,e,a,s,o){let h=(r*.82+e*.57)/a+(k(r*.05+o,e*.05,3)-.5)*2.2,i=Math.floor((r*-.57+e*.82)/(a*2.1)+j(Math.floor(h)+o,9)*3),f=j(i,o)*.5,m=Math.floor(h+f),d=h+f-m;return(d<.84?d/.84:1-c(.84,1,d))*s*(.35+.95*j(m*7+o,i*5))-s*.4}function v0({W:r,H:e,K:a,VX:s,VY:o,CX:h,CY:i,MX:f,MY:m,NDW:d,NDH:p,EW:u,EH:L,EA:g,NDG:R,hn:F0,HNEU:L0,IND:$,ACC:n0,KN:r0}){let B=a+3,G=new Float64Array(a);function o0(t,n,v,M,q){M=Math.max(0,Math.min(n-1.001,M)),q=Math.max(0,Math.min(v-1.001,q));let l=M|0,F=q|0,S=M-l,C=q-F,z=F*n+l;return t[z]*(1-S)*(1-C)+t[z+1]*S*(1-C)+t[z+n]*(1-S)*C+t[z+n+1]*S*C}function e0(t,n){return o0(R,d,p,t/r*(d-1),n/e*(p-1))}function J(t,n){let v=o0(F0,s,o,t/h,n/i)*58,M=r0?1-c(24,65,e0(t,n)):1;return M>.999?v:v*M+(L0*58+(k(t*.02+40,n*.02-9,3)-.5)*9)*(1-M)}let K=0;function S0(t,n){let M=(J(t+.6,n)-J(t-.6,n))/1.2,q=(J(t,n+.6)-J(t,n-.6))/(2*.6),l=Math.hypot(M,q),F=e0(t,n),S=r0?1-c(12,28,F):1,C=c(.25,1.1,l),z=l>1e-4?-q/l:1,R0=l>1e-4?M/l:0,C0=t*z+n*R0,z0=(t*M+n*q)/(l||1),B0=(j0(C0*.18+Z(t*.04,n*.04)*2,z0*.025,3)-.4)*1.6*C,a0=J(t,n),s0=Math.min(u-1.001,t/r*(u-1)),h0=Math.min(L-1.001,n/e*(L-1)),c0=s0|0,i0=h0|0,U=s0-c0,V=h0-i0,I=(i0*u+c0)*B+a,l0=u*B,X=w=>g[w]*(1-U)*(1-V)+g[w+B]*U*(1-V)+g[w+l0]*(1-U)*V+g[w+l0+B]*U*V,A=X(I),f0=X(I+1),u0=X(I+2),D=0;if($>=0){let w=Math.min(u-1,Math.round(t/r*(u-1))),P=Math.min(L-1,Math.round(n/e*(L-1))),Q=(b,K0)=>(Math.max(0,Math.min(L-1,K0))*u+Math.max(0,Math.min(u-1,b)))*B,V0=Q(w,P),Y0=Q(w-1,P),Z0=Q(w+1,P),_0=Q(w,P-1),$0=Q(w,P+1),E=0;for(let b=0;b<a;b++)G[b]=(2*g[V0+b]+g[Y0+b]+g[Z0+b]+g[_0+b]+g[$0+b])/6,b!==$&&G[b]>E&&(E=G[b]);let q0=G[$],k0=c(.3,.6,A);D=c(.12,.28,q0)*(1-c(.15,.6,u0))*(1-c(.02,.15,f0))*(1-c(.9,.98,q0)*c(.7,.95,A))*(1-c(.52,.7,E)*k0)*(1-(n0<0?0:c(.2,.4,G[n0]))*k0)*c(7,12,F)}let M0=I0(t,n,a0),O=Math.floor(M0),m0=M0-O,G0=.2+.8*c(.55,.7,j(O+77,31)*.6+Z(t*.035+O*1.7,n*.035-O*.9)*.7),Y=c(.5,1.25,l)*c(.2,.45,k(t*.07+O*3.7,n*.07+5,3)),d0=(1-c(.04,.3,A))*(1-c(.02,.15,Math.max(f0,u0))),b0=(.8+.2*S)*(1-.92*d0)*(1-.8*D),J0=(c(.62,.86,m0)-m0+.29)*w0*1*Y*G0*b0,H=t+(k(t*.3,n*.3,3)-.5)*5,N=n+(k(t*.3+50,n*.3,3)-.5)*5,W=c(.3,1.2,l);_(H*.24,N*.24);let O0=x,P0=y,Q0=T;_(H*.6+4,N*.6);let g0=c(.62,1.05,l)*S*(1-d0)*(1-D)*c(.32,.5,k(t*.045+70,n*.045,2)),T0=g0<.01?0:(p0(t,n,9.5,6.6,3)+p0(t,n,3.8,1.5,17))*g0,U0=(-(1-c(0,.13,P0-O0))*.3+(Q0-.5)*.9-(1-c(0,.14,y-x))*.05+(T-.5)*.16)*W*b0+T0+(j0(H*.07,N*.07,3)-.45)*2.2*W+(k(t*.9,n*.9,4)-.5)*.32*(.25+W);return K=J0+U0,a0+B0*.12*(1-.5*Y)+K*.3+(k(t*.08+3,n*.08+7,4)-.5)*1.1*(1-.8*Y)+(k(t*.35,n*.35,3)-.5)*.3*(1-.6*Y)}return(t,n)=>{let v=new Float32Array((n-t)*f),M=new Float32Array(v.length);for(let q=t,l=0;q<n;q++)for(let F=0;F<f;F++,l++)v[l]=S0(F/(f-1)*r,q/(m-1)*e),M[l]=K;return[v,M]}}var t0=null;onmessage=r=>{if(!t0){t0=v0(r.data);return}let[e,a]=r.data,[s,o]=t0(e,a);postMessage([e,s,o],[s.buffer,o.buffer])};})();
`;function ji(i,t){let e=i*374761393+t*668265263;return e=(e^e>>>13)*1274126177,((e^e>>>16)>>>0)/4294967295}function Xl(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),l=r*r*(3-2*r),u=ji(e,n),h=ji(e+1,n),d=ji(e,n+1),x=ji(e+1,n+1);return u+(h-u)*o+(d-u)*l+(u-h-d+x)*o*l}function $i(i,t,e){let n=0,s=.5,r=1;for(let o=0;o<e;o++)n+=s*Xl(i*r,t*r),r*=2.03,s*=.5;return n}function Lp(i,t,e){let n=0,s=.5,r=1;for(let o=0;o<e;o++){let l=1-Math.abs(Xl(i*r,t*r)*2-1);n+=s*l*l,r*=2.1,s*=.5}return n}function bn(i,t,e){let n=(e-i)/(t-i),s=n>0?n<1?n:1:0;return s*s*(3-2*s)}var Hu=0,zu=0,Co=0;function ql(i,t){let e=Math.floor(i),n=Math.floor(t),s=9,r=9,o=0,l=0;for(let u=-1;u<=1;u++)for(let h=-1;h<=1;h++){let d=e+u,x=n+h,p=d+ji(d,x)-i,g=x+ji(x+71,d+13)-t,_=p*p+g*g;_<s?(r=s,s=_,o=d,l=x):_<r&&(r=_)}Hu=Math.sqrt(s),zu=Math.sqrt(r),Co=ji(o+5,l+3)}var Dp=6;function nx(i,t,e){let n=e/Dp+i*.025-t*.012+($i(i*.05+11,t*.05,3)-.5)*1.8,s=($i(i*.13+3,t*.13+8,4)-.5)*1.3;ql(i*.13+s*.5,t*.16);let r=Co-.5;ql(i*.34+9,t*.34+s);let o=Co-.5;return n+.3*Math.sin(n*2.1+1.3)+s+r*.6+o*.12}function Np(i,t,e,n,s){let r=(i*.82+t*.57)/e+($i(i*.05+s,t*.05,3)-.5)*2.2,o=Math.floor((i*-.57+t*.82)/(e*2.1)+ji(Math.floor(r)+s,9)*3),l=ji(o,s)*.5,u=Math.floor(r+l),h=r+l-u;return(h<.84?h/.84:1-bn(.84,1,h))*n*(.35+.95*ji(u*7+s,o*5))-n*.4}function Fp({W:i,H:t,K:e,VX:n,VY:s,CX:r,CY:o,MX:l,MY:u,NDW:h,NDH:d,EW:x,EH:p,EA:g,NDG:_,hn:L,HNEU:m,IND:y,ACC:E,KN:F}){let z=e+3,k=new Float64Array(e);function M($,it,Y,ut,pt){ut=Math.max(0,Math.min(it-1.001,ut)),pt=Math.max(0,Math.min(Y-1.001,pt));let ct=ut|0,Pt=pt|0,mt=ut-ct,bt=pt-Pt,wt=Pt*it+ct;return $[wt]*(1-mt)*(1-bt)+$[wt+1]*mt*(1-bt)+$[wt+it]*(1-mt)*bt+$[wt+it+1]*mt*bt}function C($,it){return M(_,h,d,$/i*(h-1),it/t*(d-1))}function Z($,it){let Y=M(L,n,s,$/r,it/o)*58,ut=F?1-bn(24,65,C($,it)):1;return ut>.999?Y:Y*ut+(m*58+($i($*.02+40,it*.02-9,3)-.5)*9)*(1-ut)}let q=0;function tt($,it){let ut=(Z($+.6,it)-Z($-.6,it))/1.2,pt=(Z($,it+.6)-Z($,it-.6))/(2*.6),ct=Math.hypot(ut,pt),Pt=C($,it),mt=F?1-bn(12,28,Pt):1,bt=bn(.25,1.1,ct),wt=ct>1e-4?-pt/ct:1,se=ct>1e-4?ut/ct:0,we=$*wt+it*se,yt=($*ut+it*pt)/(ct||1),Kt=(Lp(we*.18+Xl($*.04,it*.04)*2,yt*.025,3)-.4)*1.6*bt,Qt=Z($,it),le=Math.min(x-1.001,$/i*(x-1)),$t=Math.min(p-1.001,it/t*(p-1)),Ut=le|0,jt=$t|0,Ct=le-Ut,fe=$t-jt,Le=(jt*x+Ut)*z+e,xe=x*z,ze=Ft=>g[Ft]*(1-Ct)*(1-fe)+g[Ft+z]*Ct*(1-fe)+g[Ft+xe]*(1-Ct)*fe+g[Ft+xe+z]*Ct*fe,We=ze(Le),pn=ze(Le+1),rn=ze(Le+2),En=0;if(y>=0){let Ft=Math.min(x-1,Math.round($/i*(x-1))),Gt=Math.min(p-1,Math.round(it/t*(p-1))),st=(re,Oe)=>(Math.max(0,Math.min(p-1,Oe))*x+Math.max(0,Math.min(x-1,re)))*z,Mt=st(Ft,Gt),Vt=st(Ft-1,Gt),K=st(Ft+1,Gt),Et=st(Ft,Gt-1),vt=st(Ft,Gt+1),Wt=0;for(let re=0;re<e;re++)k[re]=(2*g[Mt+re]+g[Vt+re]+g[K+re]+g[Et+re]+g[vt+re])/6,re!==y&&k[re]>Wt&&(Wt=k[re]);let Bt=k[y],qt=bn(.3,.6,We);En=bn(.12,.28,Bt)*(1-bn(.15,.6,rn))*(1-bn(.02,.15,pn))*(1-bn(.9,.98,Bt)*bn(.7,.95,We))*(1-bn(.52,.7,Wt)*qt)*(1-(E<0?0:bn(.2,.4,k[E]))*qt)*bn(7,12,Pt)}let Tn=nx($,it,Qt),hn=Math.floor(Tn),Un=Tn-hn,kt=.2+.8*bn(.55,.7,ji(hn+77,31)*.6+Xl($*.035+hn*1.7,it*.035-hn*.9)*.7),Q=bn(.5,1.25,ct)*bn(.2,.45,$i($*.07+hn*3.7,it*.07+5,3)),Yn=(1-bn(.04,.3,We))*(1-bn(.02,.15,Math.max(pn,rn))),un=(.8+.2*mt)*(1-.92*Yn)*(1-.8*En),mn=(bn(.62,.86,Un)-Un+.29)*Dp*1*Q*kt*un,Yt=$+($i($*.3,it*.3,3)-.5)*5,xn=it+($i($*.3+50,it*.3,3)-.5)*5,Ee=bn(.3,1.2,ct);ql(Yt*.24,xn*.24);let Re=Hu,R=zu,S=Co;ql(Yt*.6+4,xn*.6);let ot=bn(.62,1.05,ct)*mt*(1-Yn)*(1-En)*bn(.32,.5,$i($*.045+70,it*.045,2)),Ot=ot<.01?0:(Np($,it,9.5,6.6,3)+Np($,it,3.8,1.5,17))*ot,ft=(-(1-bn(0,.13,R-Re))*.3+(S-.5)*.9-(1-bn(0,.14,zu-Hu))*.05+(Co-.5)*.16)*Ee*un+Ot+(Lp(Yt*.07,xn*.07,3)-.45)*2.2*Ee+($i($*.9,it*.9,4)-.5)*.32*(.25+Ee);return q=mn+ft,Qt+Kt*.12*(1-.5*Q)+q*.3+($i($*.08+3,it*.08+7,4)-.5)*1.1*(1-.8*Q)+($i($*.35,it*.35,3)-.5)*.3*(1-.6*Q)}return($,it)=>{let Y=new Float32Array((it-$)*l),ut=new Float32Array(Y.length);for(let pt=$,ct=0;pt<it;pt++)for(let Pt=0;Pt<l;Pt++,ct++)Y[ct]=tt(Pt/(l-1)*i,pt/(u-1)*t),ut[ct]=q;return[Y,ut]}}var Up=`(()=>{function Y(t,f){t=Math.abs(t),f=Math.abs(f);let r=t>f?t:f;if(r===0)return 0;let e=t/r,l=e*e,n=0,c=l;l=0+c,n=l-0-c,e=f/r;let i=e*e-n,h=l+i;return Math.sqrt(h)*r}function M(t,f,r,e,l,n,c,i,h){let p=i[0],s=n.length,m=e-6,a=l-6;for(let o=0;o<h;o++){p=p*1664525+1013904223>>>0;let u=5+p/4294967296*(e-11);p=p*1664525+1013904223>>>0;let w=5+p/4294967296*(l-11),x=0,j=0,A=1,z=1,F=0,E=u|0,I=w|0,d=u-E,g=w-I,y=I*e+E;for(let U=0;U<70;U++){let K=t[y],N=t[y+1],O=t[y+e],W=t[y+e+1],T=(N-K)*(1-g)+(W-O)*g,D=(O-K)*(1-d)+(W-N)*d,R=K*(1-d)*(1-g)+N*d*(1-g)+O*(1-d)*g+W*d*g;x=x*.25-T*.75,j=j*.25-D*.75;let C=Y(x,j);if(C<1e-6||(x/=C,j/=C,u+=x,w+=j,u<5||w<5||u>m||w>a))break;let H=u|0,J=w|0,k=u-H,v=w-J,B=J*e+H,q=t[B]*(1-k)*(1-v)+t[B+1]*k*(1-v)+t[B+e]*(1-k)*v+t[B+e+1]*k*v-R,P=(-q>.01?-q:.01)*A*z*3.2;if(r[y]+=z,F>P||q>0){let b=q>0?q<F?q:F:(F-P)*.25;F-=b,t[y]+=b*(1-d)*(1-g),t[y+1]+=b*d*(1-g),t[y+e]+=b*(1-d)*g,t[y+e+1]+=b*d*g}else{let b=(P-F)*.22,Z=b<-q?b:-q;for(let L=0;L<s;L++){let Q=y+n[L],_=t[Q],S=2.6+(_-f[Q]);t[Q]=_-Z*c[L]*(S>1?1:S>0?S:0)}F+=Z}let V=A*A-q*3;A=Math.sqrt(V>.05?V:.05),A>3&&(A=3),z*=.975,E=H,I=J,d=k,g=v,y=B}}i[0]=p}async function G(t,f,r,e,l,n,c,i,h){let p=Int32Array.from(n,o=>o[0]),s=Float64Array.from(n,o=>o[1]),m=new Float64Array([c]),a=1024;for(let o=0;o<i;o+=a)M(t,f,r,e,l,p,s,m,Math.min(a,i-o)),await h(Math.min(1,(o+a)/i))}function X(t,f,r,e){for(let l=0;l<e;l++)for(let n=0,c=l*r;n<r;n++,c++){let i=n>1?2:n,h=n<r-2?2:r-1-n;f[c]=(t[c-i]+2*t[c-(i?1:0)]+3*t[c]+2*t[c+(h?1:0)]+t[c+h])/9}for(let l=0;l<e;l++){let n=l>1?2:l,c=l<e-2?2:e-1-l,i=n*r,h=n?r:0,p=c?r:0,s=c*r;for(let m=0,a=l*r;m<r;m++,a++)t[a]=(f[a-i]+2*f[a-h]+3*f[a]+2*f[a+p]+f[a+s])/9}}function tt(t,f,r,e,l,n){let c=2*n+1,i=new Float64Array(e);for(let h=0;h<l;h++){let p=h*e;for(let s=0;s<e;s++){let m=0;if(s>=n&&s<e-n)for(let a=p+s-n,o=p+s+n;a<=o;a++)m+=t[a];else for(let a=-n;a<=n;a++)m+=t[p+Math.max(0,Math.min(e-1,s+a))];f[p+s]=m/c}}for(let h=0;h<l;h++){i.fill(0);for(let s=-n;s<=n;s++){let m=Math.max(0,Math.min(l-1,h+s))*e;for(let a=0;a<e;a++)i[a]+=f[m+a]}let p=h*e;for(let s=0;s<e;s++)r[p+s]=i[s]/c}}async function $(t,f,r,e){let l=t.slice(),n=new Float32Array(r*e),c=[],i=3,h=0;for(let o=-i;o<=i;o++)for(let u=-i;u<=i;u++){let w=Math.max(0,i-Math.hypot(u,o));w>0&&(c.push([o*r+u,w]),h+=w)}c.forEach(o=>o[1]/=h),await G(t,l,n,r,e,c,12345,Math.round(r*e*.26),()=>{});let p=new Float32Array(t.length),s=new Float32Array(t.length);for(let o=0;o<t.length;o++)p[o]=t[o]-l[o];for(let o=0;o<3;o++)X(p,s,r,e);for(let o=0;o<t.length;o++)t[o]=l[o]+p[o]*1.15+f[o]*.85*(1-Math.min(.6,n[o]/60));let m=new Float32Array(t.length),a=new Float32Array(t.length);for(let o=0;o<2;o++){tt(t,m,a,r,e,6);for(let u=0;u<t.length;u++){let w=t[u]-a[u];w>1.5&&(t[u]=a[u]+1.5+(w-1.5)*.3)}}return[t,n]}onmessage=async t=>{let[f,r]=await $(...t.data);postMessage([f,r],[f.buffer,r.buffer])};})();
`;async function Op(i,t,e,n){let{MX:s,MY:r}=i,o=12,l=navigator.hardwareConcurrency||4,u=i.soft?Math.max(2,Math.min(6,l-2)):Math.min(10,l>4?l-1:l),h=[];for(let E=0;E<r;E+=o)h.push(E);let d=h.length,x=0,p="",g=[],_=(E,F,A)=>{t.set(F,E*s),e.set(A,E*s),x++},L=()=>{g.forEach(E=>E.terminate()),g=[]},m=null;try{if(u>1){m=URL.createObjectURL(new Blob([Ip],{type:"text/javascript"}));let E=null,F=new Map,A=C=>{if(!h.length)return;let Z=h.shift();F.set(C,Z),C.postMessage([Z,Math.min(r,Z+o)])},z=(C,Z)=>{p=String(Z||"refused"),C.terminate(),g=g.filter(q=>q!==C),F.has(C)&&h.push(F.get(C)),F.delete(C),E&&E()};for(let C=0;C<u;C++){let Z=new Worker(m);g.push(Z),Z.onerror=q=>{q.preventDefault(),z(Z,q.message)},Z.onmessage=q=>{let[tt,$,it]=q.data;F.delete(Z),_(tt,$,it),A(Z),E&&E()},Z.postMessage(i),A(Z)}let k=x,M=performance.now();for(;x<d&&g.length;)await new Promise(C=>{E=C,setTimeout(C,200)}),E=null,await n(x/d),!F.size&&h.length&&g.forEach(A),x>k?(k=x,M=performance.now()):performance.now()-M>15e3&&[...g].forEach(C=>z(C,"no answer"))}}catch(E){if(/^(stopped|lost)$/.test(E&&E.message))throw L(),E;p=String(E&&E.message||E)}finally{L(),m&&URL.revokeObjectURL(m)}let y=x;if(x<d){let E=Fp(i),F=new Set(h);if(y+F.size<d){F.clear();for(let A=0;A<r;A+=o)F.add(A);x=0}for(let A of F)_(A,...E(A,Math.min(r,A+o))),await n(x/d)}return{by:y===d?u+" cores":"one core",why:y===d?"":p}}function sx(i,t){i=Math.abs(i),t=Math.abs(t);let e=i>t?i:t;if(e===0)return 0;let n=i/e,s=n*n,r=0,o=s;s=0+o,r=s-0-o,n=t/e;let l=n*n-r,u=s+l;return Math.sqrt(u)*e}function rx(i,t,e,n,s,r,o,l,u){let h=l[0],d=r.length,x=n-6,p=s-6;for(let g=0;g<u;g++){h=h*1664525+1013904223>>>0;let _=5+h/4294967296*(n-11);h=h*1664525+1013904223>>>0;let L=5+h/4294967296*(s-11),m=0,y=0,E=1,F=1,A=0,z=_|0,k=L|0,M=_-z,C=L-k,Z=k*n+z;for(let q=0;q<70;q++){let tt=i[Z],$=i[Z+1],it=i[Z+n],Y=i[Z+n+1],ut=($-tt)*(1-C)+(Y-it)*C,pt=(it-tt)*(1-M)+(Y-$)*M,ct=tt*(1-M)*(1-C)+$*M*(1-C)+it*(1-M)*C+Y*M*C;m=m*.25-ut*.75,y=y*.25-pt*.75;let Pt=sx(m,y);if(Pt<1e-6||(m/=Pt,y/=Pt,_+=m,L+=y,_<5||L<5||_>x||L>p))break;let mt=_|0,bt=L|0,wt=_-mt,se=L-bt,we=bt*n+mt,yt=i[we]*(1-wt)*(1-se)+i[we+1]*wt*(1-se)+i[we+n]*(1-wt)*se+i[we+n+1]*wt*se-ct,Kt=(-yt>.01?-yt:.01)*E*F*3.2;if(e[Z]+=F,A>Kt||yt>0){let le=yt>0?yt<A?yt:A:(A-Kt)*.25;A-=le,i[Z]+=le*(1-M)*(1-C),i[Z+1]+=le*M*(1-C),i[Z+n]+=le*(1-M)*C,i[Z+n+1]+=le*M*C}else{let le=(Kt-A)*.22,$t=le<-yt?le:-yt;for(let Ut=0;Ut<d;Ut++){let jt=Z+r[Ut],Ct=i[jt],fe=2.6+(Ct-t[jt]);i[jt]=Ct-$t*o[Ut]*(fe>1?1:fe>0?fe:0)}A+=$t}let Qt=E*E-yt*3;E=Math.sqrt(Qt>.05?Qt:.05),E>3&&(E=3),F*=.975,z=mt,k=bt,M=wt,C=se,Z=we}}l[0]=h}async function Bp(i,t,e,n,s,r,o,l,u){let h=Int32Array.from(r,g=>g[0]),d=Float64Array.from(r,g=>g[1]),x=new Float64Array([o]),p=1024;for(let g=0;g<l;g+=p)rx(i,t,e,n,s,h,d,x,Math.min(p,l-g)),await u(Math.min(1,(g+p)/l))}function kp(i,t,e,n){for(let s=0;s<n;s++)for(let r=0,o=s*e;r<e;r++,o++){let l=r>1?2:r,u=r<e-2?2:e-1-r;t[o]=(i[o-l]+2*i[o-(l?1:0)]+3*i[o]+2*i[o+(u?1:0)]+i[o+u])/9}for(let s=0;s<n;s++){let r=s>1?2:s,o=s<n-2?2:n-1-s,l=r*e,u=r?e:0,h=o?e:0,d=o*e;for(let x=0,p=s*e;x<e;x++,p++)i[p]=(t[p-l]+2*t[p-u]+3*t[p]+2*t[p+h]+t[p+d])/9}}function Hp(i,t,e,n,s,r){let o=2*r+1,l=new Float64Array(n);for(let u=0;u<s;u++){let h=u*n;for(let d=0;d<n;d++){let x=0;if(d>=r&&d<n-r)for(let p=h+d-r,g=h+d+r;p<=g;p++)x+=i[p];else for(let p=-r;p<=r;p++)x+=i[h+Math.max(0,Math.min(n-1,d+p))];t[h+d]=x/o}}for(let u=0;u<s;u++){l.fill(0);for(let d=-r;d<=r;d++){let x=Math.max(0,Math.min(s-1,u+d))*n;for(let p=0;p<n;p++)l[p]+=t[x+p]}let h=u*n;for(let d=0;d<n;d++)e[h+d]=l[d]/o}}async function zp(i,t,e,n,s){let r=null,o=null,l,u=null;try{o=URL.createObjectURL(new Blob([Up],{type:"text/javascript"})),r=new Worker(o);let h=x=>{l=x,u&&u()};r.onmessage=x=>h(x.data),r.onerror=x=>{x.preventDefault(),h(null)},r.postMessage([i,t,e,n]);let d=performance.now();for(;l===void 0;)await new Promise(x=>{u=x,setTimeout(x,100)}),u=null,await s(.5),performance.now()-d>6e4&&(l=null);return l&&l[0].length===i.length?l:null}catch(h){if(/^(stopped|lost)$/.test(h&&h.message))throw h;return null}finally{r&&r.terminate(),o&&URL.revokeObjectURL(o)}}var ax=`#version 300 es
void main(){ vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }`,Gu=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uvec4 hashU(ivec4 x, ivec4 y){ uvec4 a = uvec4(x) * 374761393u + uvec4(y) * 668265263u; a ^= a >> 13;
  uvec4 neg = a >> 31, m = (a ^ (0u - neg)) + neg, al = m & 65535u, ah = m >> 16;
  uvec4 ll = al * 40801u, lh = al * 19441u, hl = ah * 40801u, mid = (ll >> 16) + (lh & 65535u) + (hl & 65535u);
  uvec4 lo = m * 1274126177u, hi = ah * 19441u + (lh >> 16) + (hl >> 16) + (mid >> 16), v = hi >> 21;
  uvec4 k = uvec4(max(ivec4(0), (floatBitsToInt(vec4(v)) >> 23) - 126)), one = uvec4(1u) << k, r = lo & (one - 1u), h2 = r << 1;
  lo -= r; uvec4 odd = (lo >> k) & 1u; lo += one * uvec4(greaterThan(h2 + odd, one)); lo = (lo ^ (0u - neg)) + neg; return lo ^ (lo >> 16); }
vec4 hash4(ivec4 x, ivec4 y){ return vec4(hashU(x, y)) / 4294967295.0; }
float hash(int x, int y){ return hash4(ivec4(x), ivec4(y)).x; }
`,ox=Gu+`uniform highp isampler2D XY; out vec4 o;
void main(){ ivec4 q = texelFetch(XY, ivec2(gl_FragCoord.xy), 0); uint h = hashU(ivec4(q.x), ivec4(q.y)).x; o = vec4(uvec4(h, h >> 8, h >> 16, h >> 24) & 255u) / 255.0; }`,lx=Gu+`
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
  uint D = uint(clamp(mix(dG, dR, rw) + 0.5, 0.0, 1.0) * 16777215.0 + 0.5); oD = vec4(uvec4(D, D >> 8, D >> 16, 255u) & 255u) / 255.0; }`,cx=Gu.split("uvec4 hashU")[0]+`uniform sampler2D DT; uniform ivec2 T; uniform float KS; uniform int Y0, Y1; out vec4 o;
float d(int x, int y){ y = clamp(y, 0, T.y - 1) - Y1; x = clamp(x, 0, T.x - 1); return dot(floor(texelFetch(DT, ivec2(x, y), 0).xyz * 255.0 + 0.5), vec3(1.0, 256.0, 65536.0)) / 16777215.0; }
void main(){ ivec2 P = ivec2(gl_FragCoord.xy) + ivec2(0, Y0); o = vec4(normalize(vec3(-(d(P.x + 1, P.y) - d(P.x - 1, P.y)) * 0.5 * KS, (d(P.x, P.y + 1) - d(P.x, P.y - 1)) * 0.5 * KS, 1.0)) * 0.5 + 0.5, 1.0); }`;async function Gp(i,t){let e=()=>performance.now(),n=e(),{TW:s,TH:r}=i,o=document.createElement("canvas");o.width=o.height=1;let l=o.getContext("webgl2",{antialias:!1,depth:!1,stencil:!1,alpha:!1,powerPreference:"high-performance",failIfMajorPerformanceCaveat:!1});if(!l)throw new Error("no WebGL 2");try{if(i.K>5)throw new Error("more than five emotions");if(l.getParameter(l.MAX_TEXTURE_SIZE)<s)throw new Error("pictures too large");let u=l.getExtension("KHR_parallel_shader_compile"),h=Ut=>{let jt=l.createProgram();for(let[Ct,fe]of[[l.VERTEX_SHADER,ax],[l.FRAGMENT_SHADER,Ut]]){let Le=l.createShader(Ct);l.shaderSource(Le,fe),l.compileShader(Le),l.attachShader(jt,Le),(jt.sh=jt.sh||[]).push(Le)}return l.linkProgram(jt),jt},d=[h(ox),h(lx),h(cx)];if(u)for(let Ut of d)for(;!l.getProgramParameter(Ut,u.COMPLETION_STATUS_KHR)&&!l.isContextLost();)await t(0),await new Promise(jt=>setTimeout(jt,15));for(let Ut of d)if(!l.getProgramParameter(Ut,l.LINK_STATUS))throw new Error("shader: "+(l.getProgramInfoLog(Ut)||Ut.sh.map(jt=>l.getShaderInfoLog(jt)).join(" ")||"did not build").slice(0,300));let[x,p,g]=d,_=(Ut,jt)=>l.getUniformLocation(Ut,jt),L=(Ut,jt,Ct,fe,Le,xe,ze)=>{let We=l.createTexture();l.activeTexture(l.TEXTURE0+Ut),l.bindTexture(l.TEXTURE_2D,We),l.pixelStorei(l.UNPACK_ALIGNMENT,1),l.texImage2D(l.TEXTURE_2D,0,jt,Ct,fe,0,Le,xe,ze);for(let pn of[l.TEXTURE_MIN_FILTER,l.TEXTURE_MAG_FILTER])l.texParameteri(l.TEXTURE_2D,pn,l.NEAREST);for(let pn of[l.TEXTURE_WRAP_S,l.TEXTURE_WRAP_T])l.texParameteri(l.TEXTURE_2D,pn,l.CLAMP_TO_EDGE);return We},m=Ut=>{let jt=l.createFramebuffer();if(l.bindFramebuffer(l.FRAMEBUFFER,jt),Ut.forEach((Ct,fe)=>l.framebufferTexture2D(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+fe,l.TEXTURE_2D,Ct,0)),l.drawBuffers(Ut.map((Ct,fe)=>l.COLOR_ATTACHMENT0+fe)),l.checkFramebufferStatus(l.FRAMEBUFFER)!==l.FRAMEBUFFER_COMPLETE)throw new Error("drawing target");return jt},y=(Ut,jt,Ct)=>L(Ut,l.RGBA8,jt,Ct,l.RGBA,l.UNSIGNED_BYTE,null);l.disable(l.DITHER),l.disable(l.BLEND),l.bindVertexArray(l.createVertexArray());{let jt=new Int32Array(8192),Ct=new Uint8Array(64*64*4);for(let xe=0;xe<64*64;xe++){let ze=xe&3;jt[2*xe]=ze?Math.floor(i.hash(xe,1)*[0,400,12289,4e4][ze])-(ze===3?2e4:9):(xe>>2)%300,jt[2*xe+1]=ze?Math.floor(i.hash(xe,2)*[0,400,19400,4e4][ze])-(ze===3?2e4:9):(xe>>2)/300|0}L(0,l.RG32I,64,64,l.RG_INTEGER,l.INT,jt),l.useProgram(x),l.uniform1i(_(x,"XY"),0),m([y(1,64,64)]),l.viewport(0,0,64,64),l.drawArrays(l.TRIANGLES,0,3),l.readPixels(0,0,64,64,l.RGBA,l.UNSIGNED_BYTE,Ct);let fe=0,Le=new Uint32Array(Ct.buffer);for(let xe=0;xe<64*64;xe++)Le[xe]!==Math.round(i.hash(jt[2*xe],jt[2*xe+1])*4294967295)&&fe++;if(fe)throw new Error("hash differs in "+fe+" of "+64*64)}let E=e(),F=(Ut,jt,Ct,fe)=>L(Ut,l.R32F,Ct,fe,l.RED,l.FLOAT,jt),A=i.EF.w,z=i.EF.h,k=i.K+3,M=new Float32Array(A*z*4),C=new Float32Array(A*z*4);for(let Ut=0;Ut<A*z;Ut++){for(let jt=0;jt<i.K;jt++)(jt<4?M:C)[4*Ut+(jt&3)]=i.EF.a[Ut*k+jt];for(let jt=0;jt<3;jt++)C[4*Ut+1+jt]=i.EF.a[Ut*k+i.K+jt]}F(0,i.hGrid,i.MX,i.MY),F(1,i.FLOW,i.MX,i.MY),F(2,i.HAO,i.AOW,i.AOH),F(3,i.hn instanceof Float32Array?i.hn:new Float32Array(i.hn),i.VX,i.VY),F(4,i.NDG,i.NDW,i.NDH),L(5,l.RGBA32F,A,z,l.RGBA,l.FLOAT,M),L(6,l.RGBA32F,A,z,l.RGBA,l.FLOAT,C);let Z=Math.min(256,r),q=y(7,s,Z+2),tt=y(8,s,Z+2),$=y(9,s,Z+2),it=y(10,s,Z),Y=m([q,tt,$]),ut=m([it]);l.useProgram(p),["HG","FL","AO","HN","ND","E0","E1"].forEach((Ut,jt)=>l.uniform1i(_(p,Ut),jt)),[["T",s,r],["M",i.MX,i.MY],["AS",i.AOW,i.AOH],["VS",i.VX,i.VY],["NS",i.NDW,i.NDH],["ES",A,z]].forEach(([Ut,jt,Ct])=>l.uniform2i(_(p,Ut),jt,Ct)),l.uniform2f(_(p,"S"),i.W,i.H),l.uniform1f(_(p,"HNEU"),i.HNEU),l.uniform1i(_(p,"IND"),i.IND),l.uniform1i(_(p,"ACC"),i.ACC),l.uniform1i(_(p,"KN"),i.KN);let pt=new Float32Array(15);i.EMOC.forEach((Ut,jt)=>pt.set(Ut,3*jt)),l.uniform3fv(_(p,"EC"),pt),l.useProgram(g),l.uniform1i(_(g,"DT"),9),l.uniform2i(_(g,"T"),s,r),l.uniform1f(_(g,"KS"),.5/(i.W/s));let ct=_(p,"Y0"),Pt=_(g,"Y0"),mt=_(g,"Y1"),bt=[i.tcv,i.mcv,i.ncv].map(Ut=>Ut.getContext("2d")),wt=new Uint8Array(4),se=Math.min(16,Z),we=0,yt=0,Kt=0,Qt=null,le=0;for(let Ut=0;Ut<r;){let jt=Math.min(se,r-Ut),Ct=Math.max(0,Ut-1),fe=Math.min(r,Ut+jt+1),Le=e();l.bindFramebuffer(l.FRAMEBUFFER,Y),l.viewport(0,0,s,fe-Ct),l.useProgram(p),l.uniform1i(ct,Ct),l.drawArrays(l.TRIANGLES,0,3),l.bindFramebuffer(l.FRAMEBUFFER,ut),l.viewport(0,0,s,jt),l.useProgram(g),l.uniform1i(Pt,Ut),l.uniform1i(mt,Ct),l.drawArrays(l.TRIANGLES,0,3),l.readPixels(0,0,1,1,l.RGBA,l.UNSIGNED_BYTE,wt);let xe=e();(!Qt||Qt.height!==jt)&&(Qt=new ImageData(s,jt));let ze=(pn,rn)=>{l.readPixels(0,rn,s,jt,l.RGBA,l.UNSIGNED_BYTE,Qt.data),pn.putImageData(Qt,0,Ut)};ze(bt[2],0),l.bindFramebuffer(l.FRAMEBUFFER,Y),l.readBuffer(l.COLOR_ATTACHMENT0),ze(bt[0],Ut-Ct),l.readBuffer(l.COLOR_ATTACHMENT1),ze(bt[1],Ut-Ct);let We=e();if(we+=xe-Le,yt+=We-xe,Kt++||(le=xe-Le),Ut+=jt,Kt>1&&(se=Math.max(4,Math.min(Z,Math.round(jt*Math.max(.25,Math.min(3,60/Math.max(1,xe-Le))))))),l.isContextLost())throw new Error("the graphics chip stopped");await t(Ut/r)}let $t=l.getError();if($t)throw new Error("graphics error "+$t);return{prep:E-n,first:le,draw:we,copy:yt,bands:Kt}}finally{let u=l.getExtension("WEBGL_lose_context");u&&u.loseContext()}}var eh="187",Er={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Tr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},bm=0,Md=1,Sm=2;var $r=1,nh=2,Za=3,xs=0,Qn=1,Gn=2,jr=0,Ka=1,bd=2,Sd=3,wd=4,ih=5;var Qr=100,wm=101,Em=102,Tm=103,Am=104,Rm=200,ta=201,Cm=202,Pm=203,ll=204,cl=205,Im=206,Lm=207,Nm=208,Dm=209,Fm=210,Um=211,Om=212,Bm=213,km=214,_c=0,yc=1,vc=2,Na=3,Mc=4,bc=5,Sc=6,wc=7,Ed=0,Hm=1,zm=2,_s=0,Td=1,Ad=2,Rd=3,hl=4,Cd=5,Pd=6,Id=7;var Ld=300,ea=301,Ja=302,sh=303,rh=304,Da=1e3,ps=1001,Ec=1002,In=1003,Gm=1004;var ul=1005;var $n=1006,ah=1007;var Zs=1008;var Si=1009,Nd=1010,Dd=1011,$a=1012,oh=1013,rs=1014,pi=1015,wi=1016,lh=1017,ch=1018,na=1020,Fd=35902,Ud=35899,Od=1021,Bd=1022,Fi=1023,zs=1026,Ks=1027,hh=1028,uh=1029,Ar=1030,dh=1031;var fh=1033,dl=33776,fl=33777,pl=33778,ml=33779,ph=35840,mh=35841,gh=35842,xh=35843,_h=36196,yh=37492,vh=37496,Mh=37488,bh=37489,gl=37490,Sh=37491,wh=37808,Eh=37809,Th=37810,Ah=37811,Rh=37812,Ch=37813,Ph=37814,Ih=37815,Lh=37816,Nh=37817,Dh=37818,Fh=37819,Uh=37820,Oh=37821,Bh=36492,kh=36494,Hh=36495,zh=36283,Gh=36284,xl=36285,Vh=36286;var Go=2300,Tc=2301,gc=2302,fd=2303,pd=2400,md=2401,gd=2402;var Vm=3200;var Wh=0,Wm=1,Js="",en="srgb",Vo="srgb-linear",Wo="linear",cn="srgb";var xc=7680;var Xm=519,qm=512,Ym=513,Zm=514,kd=515,Km=516,Jm=517,Hd=518,zd=519,$m=35044;var _l="300 es",ki=2e3,Fa=2001;function hx(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ux(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Xo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jm(){let i=Xo("canvas");return i.style.display="block",i}var Vp={},Ua=null;function Gd(...i){let t="THREE."+i.shift();Ua?Ua("log",t,...i):console.log(t,...i)}function Qm(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ce(...i){i=Qm(i);let t="THREE."+i.shift();if(Ua)Ua("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ie(...i){i=Qm(i);let t="THREE."+i.shift();if(Ua)Ua("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Oo(...i){let t=i.join(" ");t in Vp||(Vp[t]=!0,Ce(...i))}function t0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var e0={[_c]:_c,[vc]:Sc,[Mc]:Mc,[Na]:bc,[yc]:yc,[Sc]:vc,[wc]:wc,[bc]:Na},ns=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ii=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wp=1234567,Bo=Math.PI/180,Oa=180/Math.PI;function ja(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ii[i&255]+ii[i>>8&255]+ii[i>>16&255]+ii[i>>24&255]+"-"+ii[t&255]+ii[t>>8&255]+"-"+ii[t>>16&15|64]+ii[t>>24&255]+"-"+ii[e&63|128]+ii[e>>8&255]+"-"+ii[e>>16&255]+ii[e>>24&255]+ii[n&255]+ii[n>>8&255]+ii[n>>16&255]+ii[n>>24&255]).toLowerCase()}function Ye(i,t,e){return Math.max(t,Math.min(e,i))}function Vd(i,t){return(i%t+t)%t}function dx(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function fx(i,t,e){return i!==t?(e-i)/(t-i):0}function ko(i,t,e){return(1-e)*i+e*t}function px(i,t,e,n){return ko(i,t,1-Math.exp(-e*n))}function mx(i,t=1){return t-Math.abs(Vd(i,t*2)-t)}function gx(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function xx(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function _x(i,t){return i+Math.floor(Math.random()*(t-i+1))}function yx(i,t){return i+Math.random()*(t-i)}function vx(i){return i*(.5-Math.random())}function Mx(i){i!==void 0&&(Wp=i);let t=Wp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function bx(i){return i*Bo}function Sx(i){return i*Oa}function wx(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Ex(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Wd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Tx(i,t,e,n,s){let r=Math.cos,o=Math.sin,l=r(e/2),u=o(e/2),h=r((t+n)/2),d=o((t+n)/2),x=r((t-n)/2),p=o((t-n)/2),g=r((n-t)/2),_=o((n-t)/2);switch(s){case"XYX":i.set(l*d,u*x,u*p,l*h);break;case"YZY":i.set(u*p,l*d,u*x,l*h);break;case"ZXZ":i.set(u*x,u*p,l*d,l*h);break;case"XZX":i.set(l*d,u*_,u*g,l*h);break;case"YXY":i.set(u*g,l*d,u*_,l*h);break;case"ZYZ":i.set(u*_,u*g,l*d,l*h);break;default:Ce("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Xd(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function n0(i,t){if(t.constructor===Float32Array)return i;let e=Xd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function i0(i,t){if(t.constructor===Float32Array)return i;let e=Xd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var qd={DEG2RAD:Bo,RAD2DEG:Oa,generateUUID:ja,clamp:Ye,euclideanModulo:Vd,mapLinear:dx,inverseLerp:fx,lerp:ko,damp:px,pingpong:mx,smoothstep:gx,smootherstep:xx,randInt:_x,randFloat:yx,randFloatSpread:vx,seededRandom:Mx,degToRad:bx,radToDeg:Sx,isPowerOfTwo:wx,ceilPowerOfTwo:Ex,floorPowerOfTwo:Wd,setQuaternionFromProperEuler:Tx,normalize:i0,denormalize:n0},ce=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ye(this.x,t.x,e.x),this.y=Ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ye(this.x,t,e),this.y=Ye(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ii=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,l){let u=n[s+0],h=n[s+1],d=n[s+2],x=n[s+3],p=r[o+0],g=r[o+1],_=r[o+2],L=r[o+3];if(x!==L||u!==p||h!==g||d!==_){let m=u*p+h*g+d*_+x*L;m<0&&(p=-p,g=-g,_=-_,L=-L,m=-m);let y=1-l;if(m<.9995){let E=Math.acos(m),F=Math.sin(E);y=Math.sin(y*E)/F,l=Math.sin(l*E)/F,u=u*y+p*l,h=h*y+g*l,d=d*y+_*l,x=x*y+L*l}else{u=u*y+p*l,h=h*y+g*l,d=d*y+_*l,x=x*y+L*l;let E=1/Math.sqrt(u*u+h*h+d*d+x*x);u*=E,h*=E,d*=E,x*=E}}t[e]=u,t[e+1]=h,t[e+2]=d,t[e+3]=x}static multiplyQuaternionsFlat(t,e,n,s,r,o){let l=n[s],u=n[s+1],h=n[s+2],d=n[s+3],x=r[o],p=r[o+1],g=r[o+2],_=r[o+3];return t[e]=l*_+d*x+u*g-h*p,t[e+1]=u*_+d*p+h*x-l*g,t[e+2]=h*_+d*g+l*p-u*x,t[e+3]=d*_-l*x-u*p-h*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,l=Math.cos,u=Math.sin,h=l(n/2),d=l(s/2),x=l(r/2),p=u(n/2),g=u(s/2),_=u(r/2);switch(o){case"XYZ":this._x=p*d*x+h*g*_,this._y=h*g*x-p*d*_,this._z=h*d*_+p*g*x,this._w=h*d*x-p*g*_;break;case"YXZ":this._x=p*d*x+h*g*_,this._y=h*g*x-p*d*_,this._z=h*d*_-p*g*x,this._w=h*d*x+p*g*_;break;case"ZXY":this._x=p*d*x-h*g*_,this._y=h*g*x+p*d*_,this._z=h*d*_+p*g*x,this._w=h*d*x-p*g*_;break;case"ZYX":this._x=p*d*x-h*g*_,this._y=h*g*x+p*d*_,this._z=h*d*_-p*g*x,this._w=h*d*x+p*g*_;break;case"YZX":this._x=p*d*x+h*g*_,this._y=h*g*x+p*d*_,this._z=h*d*_-p*g*x,this._w=h*d*x-p*g*_;break;case"XZY":this._x=p*d*x-h*g*_,this._y=h*g*x-p*d*_,this._z=h*d*_+p*g*x,this._w=h*d*x+p*g*_;break;default:Ce("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],l=e[5],u=e[9],h=e[2],d=e[6],x=e[10],p=n+l+x;if(p>0){let g=.5/Math.sqrt(p+1);this._w=.25/g,this._x=(d-u)*g,this._y=(r-h)*g,this._z=(o-s)*g}else if(n>l&&n>x){let g=2*Math.sqrt(1+n-l-x);this._w=(d-u)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+h)/g}else if(l>x){let g=2*Math.sqrt(1+l-n-x);this._w=(r-h)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(u+d)/g}else{let g=2*Math.sqrt(1+x-n-l);this._w=(o-s)/g,this._x=(r+h)/g,this._y=(u+d)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ye(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=e._x,u=e._y,h=e._z,d=e._w;return this._x=n*d+o*l+s*h-r*u,this._y=s*d+o*u+r*l-n*h,this._z=r*d+o*h+n*u-s*l,this._w=o*d-n*l-s*u-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let u=1-e;if(l<.9995){let h=Math.acos(l),d=Math.sin(h);u=Math.sin(u*h)/d,e=Math.sin(e*h)/d,this._x=this._x*u+n*e,this._y=this._y*u+s*e,this._z=this._z*u+r*e,this._w=this._w*u+o*e,this._onChangeCallback()}else this._x=this._x*u+n*e,this._y=this._y*u+s*e,this._z=this._z*u+r*e,this._w=this._w*u+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,l=t.z,u=t.w,h=2*(o*s-l*n),d=2*(l*e-r*s),x=2*(r*n-o*e);return this.x=e+u*h+o*x-l*d,this.y=n+u*d+l*h-r*x,this.z=s+u*x+r*d-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ye(this.x,t.x,e.x),this.y=Ye(this.y,t.y,e.y),this.z=Ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ye(this.x,t,e),this.y=Ye(this.y,t,e),this.z=Ye(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,l=e.y,u=e.z;return this.x=s*u-r*l,this.y=r*o-n*u,this.z=n*l-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Vu.copy(this).projectOnVector(t),this.sub(Vu)}reflect(t){return this.sub(Vu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vu=new X,Xp=new Ii,Ue=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,l,u,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,u,h)}set(t,e,n,s,r,o,l,u,h){let d=this.elements;return d[0]=t,d[1]=s,d[2]=l,d[3]=e,d[4]=r,d[5]=u,d[6]=n,d[7]=o,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[3],u=n[6],h=n[1],d=n[4],x=n[7],p=n[2],g=n[5],_=n[8],L=s[0],m=s[3],y=s[6],E=s[1],F=s[4],A=s[7],z=s[2],k=s[5],M=s[8];return r[0]=o*L+l*E+u*z,r[3]=o*m+l*F+u*k,r[6]=o*y+l*A+u*M,r[1]=h*L+d*E+x*z,r[4]=h*m+d*F+x*k,r[7]=h*y+d*A+x*M,r[2]=p*L+g*E+_*z,r[5]=p*m+g*F+_*k,r[8]=p*y+g*A+_*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],u=t[6],h=t[7],d=t[8];return e*o*d-e*l*h-n*r*d+n*l*u+s*r*h-s*o*u}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],u=t[6],h=t[7],d=t[8],x=d*o-l*h,p=l*u-d*r,g=h*r-o*u,_=e*x+n*p+s*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let L=1/_;return t[0]=x*L,t[1]=(s*h-d*n)*L,t[2]=(l*n-s*o)*L,t[3]=p*L,t[4]=(d*e-s*u)*L,t[5]=(s*r-l*e)*L,t[6]=g*L,t[7]=(n*u-h*e)*L,t[8]=(o*e-n*r)*L,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,l){let u=Math.cos(r),h=Math.sin(r);return this.set(n*u,n*h,-n*(u*o+h*l)+o+t,-s*h,s*u,-s*(-h*o+u*l)+l+e,0,0,1),this}scale(t,e){return Oo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wu.makeScale(t,e)),this}rotate(t){return Oo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wu.makeRotation(-t)),this}translate(t,e){return Oo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Wu=new Ue,qp=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yp=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ax(){let i={enabled:!0,workingColorSpace:Vo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===cn&&(s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===cn&&(s.r=La(s.r),s.g=La(s.g),s.b=La(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Js?Wo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vo]:{primaries:t,whitePoint:n,transfer:Wo,toXYZ:qp,fromXYZ:Yp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:t,whitePoint:n,transfer:cn,toXYZ:qp,fromXYZ:Yp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}var je=Ax();function Hs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function La(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _a,Ac=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{_a===void 0&&(_a=Xo("canvas")),_a.width=t.width,_a.height=t.height;let s=_a.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=_a}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Xo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Hs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hs(e[n]/255)*255):e[n]=Hs(e[n]);return{data:e,width:t.width,height:t.height}}else return Ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Rx=0,Ba=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rx++}),this.uuid=ja(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(Xu(s[o].image)):r.push(Xu(s[o]))}else r=Xu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Xu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ac.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ce("Texture: Unable to serialize Texture."),{})}var Cx=0,qu=new X,jn=class i extends ns{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ps,s=ps,r=$n,o=Zs,l=Fi,u=Si,h=i.DEFAULT_ANISOTROPY,d=Js){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cx++}),this.uuid=ja(),this.name="",this.source=new Ba(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=u,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qu).x}get height(){return this.source.getSize(qu).y}get depth(){return this.source.getSize(qu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ce(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ce(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ld)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Da:t.x=t.x-Math.floor(t.x);break;case ps:t.x=t.x<0?0:1;break;case Ec:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Da:t.y=t.y-Math.floor(t.y);break;case ps:t.y=t.y<0?0:1;break;case Ec:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=Ld;jn.DEFAULT_ANISOTROPY=1;var Sn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,u=t.elements,h=u[0],d=u[4],x=u[8],p=u[1],g=u[5],_=u[9],L=u[2],m=u[6],y=u[10];if(Math.abs(d-p)<.01&&Math.abs(x-L)<.01&&Math.abs(_-m)<.01){if(Math.abs(d+p)<.1&&Math.abs(x+L)<.1&&Math.abs(_+m)<.1&&Math.abs(h+g+y-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let F=(h+1)/2,A=(g+1)/2,z=(y+1)/2,k=(d+p)/4,M=(x+L)/4,C=(_+m)/4;return F>A&&F>z?F<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(F),s=k/n,r=M/n):A>z?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=k/s,r=C/s):z<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(z),n=M/r,s=C/r),this.set(n,s,r,e),this}let E=Math.sqrt((m-_)*(m-_)+(x-L)*(x-L)+(p-d)*(p-d));return Math.abs(E)<.001&&(E=1),this.x=(m-_)/E,this.y=(x-L)/E,this.z=(p-d)/E,this.w=Math.acos((h+g+y-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ye(this.x,t.x,e.x),this.y=Ye(this.y,t.y,e.y),this.z=Ye(this.z,t.z,e.z),this.w=Ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ye(this.x,t,e),this.y=Ye(this.y,t,e),this.z=Ye(this.z,t,e),this.w=Ye(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rc=class extends ns{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Sn(0,0,t,e),this.scissorTest=!1,this.viewport=new Sn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new jn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:$n,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ba(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ri=class extends Rc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},qo=class extends jn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cc=class extends jn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var nn=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,l,u,h,d,x,p,g,_,L,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,u,h,d,x,p,g,_,L,m)}set(t,e,n,s,r,o,l,u,h,d,x,p,g,_,L,m){let y=this.elements;return y[0]=t,y[4]=e,y[8]=n,y[12]=s,y[1]=r,y[5]=o,y[9]=l,y[13]=u,y[2]=h,y[6]=d,y[10]=x,y[14]=p,y[3]=g,y[7]=_,y[11]=L,y[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ya.setFromMatrixColumn(t,0).length(),r=1/ya.setFromMatrixColumn(t,1).length(),o=1/ya.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),l=Math.sin(n),u=Math.cos(s),h=Math.sin(s),d=Math.cos(r),x=Math.sin(r);if(t.order==="XYZ"){let p=o*d,g=o*x,_=l*d,L=l*x;e[0]=u*d,e[4]=-u*x,e[8]=h,e[1]=g+_*h,e[5]=p-L*h,e[9]=-l*u,e[2]=L-p*h,e[6]=_+g*h,e[10]=o*u}else if(t.order==="YXZ"){let p=u*d,g=u*x,_=h*d,L=h*x;e[0]=p+L*l,e[4]=_*l-g,e[8]=o*h,e[1]=o*x,e[5]=o*d,e[9]=-l,e[2]=g*l-_,e[6]=L+p*l,e[10]=o*u}else if(t.order==="ZXY"){let p=u*d,g=u*x,_=h*d,L=h*x;e[0]=p-L*l,e[4]=-o*x,e[8]=_+g*l,e[1]=g+_*l,e[5]=o*d,e[9]=L-p*l,e[2]=-o*h,e[6]=l,e[10]=o*u}else if(t.order==="ZYX"){let p=o*d,g=o*x,_=l*d,L=l*x;e[0]=u*d,e[4]=_*h-g,e[8]=p*h+L,e[1]=u*x,e[5]=L*h+p,e[9]=g*h-_,e[2]=-h,e[6]=l*u,e[10]=o*u}else if(t.order==="YZX"){let p=o*u,g=o*h,_=l*u,L=l*h;e[0]=u*d,e[4]=L-p*x,e[8]=_*x+g,e[1]=x,e[5]=o*d,e[9]=-l*d,e[2]=-h*d,e[6]=g*x+_,e[10]=p-L*x}else if(t.order==="XZY"){let p=o*u,g=o*h,_=l*u,L=l*h;e[0]=u*d,e[4]=-x,e[8]=h*d,e[1]=p*x+L,e[5]=o*d,e[9]=g*x-_,e[2]=_*x-g,e[6]=l*d,e[10]=L*x+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Px,t,Ix)}lookAt(t,e,n){let s=this.elements;return Ai.subVectors(t,e),Ai.lengthSq()===0&&(Ai.z=1),Ai.normalize(),fr.crossVectors(n,Ai),fr.lengthSq()===0&&(Math.abs(n.z)===1?Ai.x+=1e-4:Ai.z+=1e-4,Ai.normalize(),fr.crossVectors(n,Ai)),fr.normalize(),Yl.crossVectors(Ai,fr),s[0]=fr.x,s[4]=Yl.x,s[8]=Ai.x,s[1]=fr.y,s[5]=Yl.y,s[9]=Ai.y,s[2]=fr.z,s[6]=Yl.z,s[10]=Ai.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[4],u=n[8],h=n[12],d=n[1],x=n[5],p=n[9],g=n[13],_=n[2],L=n[6],m=n[10],y=n[14],E=n[3],F=n[7],A=n[11],z=n[15],k=s[0],M=s[4],C=s[8],Z=s[12],q=s[1],tt=s[5],$=s[9],it=s[13],Y=s[2],ut=s[6],pt=s[10],ct=s[14],Pt=s[3],mt=s[7],bt=s[11],wt=s[15];return r[0]=o*k+l*q+u*Y+h*Pt,r[4]=o*M+l*tt+u*ut+h*mt,r[8]=o*C+l*$+u*pt+h*bt,r[12]=o*Z+l*it+u*ct+h*wt,r[1]=d*k+x*q+p*Y+g*Pt,r[5]=d*M+x*tt+p*ut+g*mt,r[9]=d*C+x*$+p*pt+g*bt,r[13]=d*Z+x*it+p*ct+g*wt,r[2]=_*k+L*q+m*Y+y*Pt,r[6]=_*M+L*tt+m*ut+y*mt,r[10]=_*C+L*$+m*pt+y*bt,r[14]=_*Z+L*it+m*ct+y*wt,r[3]=E*k+F*q+A*Y+z*Pt,r[7]=E*M+F*tt+A*ut+z*mt,r[11]=E*C+F*$+A*pt+z*bt,r[15]=E*Z+F*it+A*ct+z*wt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],l=t[5],u=t[9],h=t[13],d=t[2],x=t[6],p=t[10],g=t[14],_=t[3],L=t[7],m=t[11],y=t[15],E=u*g-h*p,F=l*g-h*x,A=l*p-u*x,z=o*g-h*d,k=o*p-u*d,M=o*x-l*d;return e*(L*E-m*F+y*A)-n*(_*E-m*z+y*k)+s*(_*F-L*z+y*M)-r*(_*A-L*k+m*M)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],l=t[9],u=t[2],h=t[6],d=t[10];return e*(o*d-l*h)-n*(r*d-l*u)+s*(r*h-o*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],u=t[6],h=t[7],d=t[8],x=t[9],p=t[10],g=t[11],_=t[12],L=t[13],m=t[14],y=t[15],E=e*l-n*o,F=e*u-s*o,A=e*h-r*o,z=n*u-s*l,k=n*h-r*l,M=s*h-r*u,C=d*L-x*_,Z=d*m-p*_,q=d*y-g*_,tt=x*m-p*L,$=x*y-g*L,it=p*y-g*m,Y=E*it-F*$+A*tt+z*q-k*Z+M*C;if(Y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ut=1/Y;return t[0]=(l*it-u*$+h*tt)*ut,t[1]=(s*$-n*it-r*tt)*ut,t[2]=(L*M-m*k+y*z)*ut,t[3]=(p*k-x*M-g*z)*ut,t[4]=(u*q-o*it-h*Z)*ut,t[5]=(e*it-s*q+r*Z)*ut,t[6]=(m*A-_*M-y*F)*ut,t[7]=(d*M-p*A+g*F)*ut,t[8]=(o*$-l*q+h*C)*ut,t[9]=(n*q-e*$-r*C)*ut,t[10]=(_*k-L*A+y*E)*ut,t[11]=(x*A-d*k-g*E)*ut,t[12]=(l*Z-o*tt-u*C)*ut,t[13]=(e*tt-n*Z+s*C)*ut,t[14]=(L*F-_*z-m*E)*ut,t[15]=(d*z-x*F+p*E)*ut,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,l=t.y,u=t.z,h=r*o,d=r*l;return this.set(h*o+n,h*l-s*u,h*u+s*l,0,h*l+s*u,d*l+n,d*u-s*o,0,h*u-s*l,d*u+s*o,r*u*u+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,l=e._z,u=e._w,h=r+r,d=o+o,x=l+l,p=r*h,g=r*d,_=r*x,L=o*d,m=o*x,y=l*x,E=u*h,F=u*d,A=u*x,z=n.x,k=n.y,M=n.z;return s[0]=(1-(L+y))*z,s[1]=(g+A)*z,s[2]=(_-F)*z,s[3]=0,s[4]=(g-A)*k,s[5]=(1-(p+y))*k,s[6]=(m+E)*k,s[7]=0,s[8]=(_+F)*M,s[9]=(m-E)*M,s[10]=(1-(p+L))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=ya.set(s[0],s[1],s[2]).length(),l=ya.set(s[4],s[5],s[6]).length(),u=ya.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Qi.copy(this);let h=1/o,d=1/l,x=1/u;return Qi.elements[0]*=h,Qi.elements[1]*=h,Qi.elements[2]*=h,Qi.elements[4]*=d,Qi.elements[5]*=d,Qi.elements[6]*=d,Qi.elements[8]*=x,Qi.elements[9]*=x,Qi.elements[10]*=x,e.setFromRotationMatrix(Qi),n.x=o,n.y=l,n.z=u,this}makePerspective(t,e,n,s,r,o,l=ki,u=!1){let h=this.elements,d=2*r/(e-t),x=2*r/(n-s),p=(e+t)/(e-t),g=(n+s)/(n-s),_,L;if(u)_=r/(o-r),L=o*r/(o-r);else if(l===ki)_=-(o+r)/(o-r),L=-2*o*r/(o-r);else if(l===Fa)_=-o/(o-r),L=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=d,h[4]=0,h[8]=p,h[12]=0,h[1]=0,h[5]=x,h[9]=g,h[13]=0,h[2]=0,h[6]=0,h[10]=_,h[14]=L,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,o,l=ki,u=!1){let h=this.elements,d=2/(e-t),x=2/(n-s),p=-(e+t)/(e-t),g=-(n+s)/(n-s),_,L;if(u)_=1/(o-r),L=o/(o-r);else if(l===ki)_=-2/(o-r),L=-(o+r)/(o-r);else if(l===Fa)_=-1/(o-r),L=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=d,h[4]=0,h[8]=0,h[12]=p,h[1]=0,h[5]=x,h[9]=0,h[13]=g,h[2]=0,h[6]=0,h[10]=_,h[14]=L,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ya=new X,Qi=new nn,Px=new X(0,0,0),Ix=new X(1,1,1),fr=new X,Yl=new X,Ai=new X,Zp=new nn,Kp=new Ii,Gs=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],l=s[8],u=s[1],h=s[5],d=s[9],x=s[2],p=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,g),this._z=Math.atan2(u,h)):(this._y=Math.atan2(-x,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-x,g),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(u,r));break;case"ZYX":this._y=Math.asin(-Ye(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(p,g),this._z=Math.atan2(u,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-x,r)):(this._x=0,this._y=Math.atan2(l,g));break;case"XZY":this._z=Math.asin(-Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-d,g),this._y=0);break;default:Ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Zp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Kp.setFromEuler(this),this.setFromQuaternion(Kp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gs.DEFAULT_ORDER="XYZ";var ka=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Lx=0,Jp=new X,va=new Ii,Fs=new nn,Zl=new X,Po=new X,Nx=new X,Dx=new Ii,$p=new X(1,0,0),jp=new X(0,1,0),Qp=new X(0,0,1),tm={type:"added"},Fx={type:"removed"},Ma={type:"childadded",child:null},Yu={type:"childremoved",child:null},zn=class i extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lx++}),this.uuid=ja(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new Gs,n=new Ii,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nn},normalMatrix:{value:new Ue}}),this.matrix=new nn,this.matrixWorld=new nn,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ka,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return va.setFromAxisAngle(t,e),this.quaternion.multiply(va),this}rotateOnWorldAxis(t,e){return va.setFromAxisAngle(t,e),this.quaternion.premultiply(va),this}rotateX(t){return this.rotateOnAxis($p,t)}rotateY(t){return this.rotateOnAxis(jp,t)}rotateZ(t){return this.rotateOnAxis(Qp,t)}translateOnAxis(t,e){return Jp.copy(t).applyQuaternion(this.quaternion),this.position.add(Jp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($p,t)}translateY(t){return this.translateOnAxis(jp,t)}translateZ(t){return this.translateOnAxis(Qp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Zl.copy(t):Zl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fs.lookAt(Po,Zl,this.up):Fs.lookAt(Zl,Po,this.up),this.quaternion.setFromRotationMatrix(Fs),s&&(Fs.extractRotation(s.matrixWorld),va.setFromRotationMatrix(Fs),this.quaternion.premultiply(va.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ie("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(tm),Ma.child=t,this.dispatchEvent(Ma),Ma.child=null):Ie("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fx),Yu.child=t,this.dispatchEvent(Yu),Yu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fs.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(tm),Ma.child=t,this.dispatchEvent(Ma),Ma.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,t,Nx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,Dx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,u){return l[u.uuid]===void 0&&(l[u.uuid]=u.toJSON(t)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let u=l.shapes;if(Array.isArray(u))for(let h=0,d=u.length;h<d;h++){let x=u[h];r(t.shapes,x)}else r(t.shapes,u)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let u=0,h=this.material.length;u<h;u++)l.push(r(t.materials,this.material[u]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let u=this.animations[l];s.animations.push(r(t.animations,u))}}if(e){let l=o(t.geometries),u=o(t.materials),h=o(t.textures),d=o(t.images),x=o(t.shapes),p=o(t.skeletons),g=o(t.animations),_=o(t.nodes);l.length>0&&(n.geometries=l),u.length>0&&(n.materials=u),h.length>0&&(n.textures=h),d.length>0&&(n.images=d),x.length>0&&(n.shapes=x),p.length>0&&(n.skeletons=p),g.length>0&&(n.animations=g),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(l){let u=[];for(let h in l){let d=l[h];delete d.metadata,u.push(d)}return u}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};zn.DEFAULT_UP=new X(0,1,0);zn.DEFAULT_MATRIX_AUTO_UPDATE=!0;zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pi=class extends zn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ux={type:"move"},Ha=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,l=this._targetRay,u=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let L of t.hand.values()){let m=e.getJointPose(L,n),y=this._getHandJoint(h,L);m!==null&&(y.matrix.fromArray(m.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=m.radius),y.visible=m!==null}let d=h.joints["index-finger-tip"],x=h.joints["thumb-tip"],p=d.position.distanceTo(x.position),g=.02,_=.005;h.inputState.pinching&&p>g+_?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&p<=g-_&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else u!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(u.matrix.fromArray(r.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,r.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(r.linearVelocity)):u.hasLinearVelocity=!1,r.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(r.angularVelocity)):u.hasAngularVelocity=!1,u.eventsEnabled&&u.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Ux)))}return l!==null&&(l.visible=s!==null),u!==null&&(u.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Pi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},s0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pr={h:0,s:0,l:0},Kl={h:0,s:0,l:0};function Zu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Pe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,je.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=je.workingColorSpace){return this.r=t,this.g=e,this.b=n,je.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=je.workingColorSpace){if(t=Vd(t,1),e=Ye(e,0,1),n=Ye(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Zu(o,r,t+1/3),this.g=Zu(o,r,t),this.b=Zu(o,r,t-1/3)}return je.colorSpaceToWorking(this,s),this}setStyle(t,e=en){function n(r){r!==void 0&&parseFloat(r)<1&&Ce("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ce("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ce("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let n=s0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ce("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hs(t.r),this.g=Hs(t.g),this.b=Hs(t.b),this}copyLinearToSRGB(t){return this.r=La(t.r),this.g=La(t.g),this.b=La(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return je.workingToColorSpace(si.copy(this),t),Math.round(Ye(si.r*255,0,255))*65536+Math.round(Ye(si.g*255,0,255))*256+Math.round(Ye(si.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=je.workingColorSpace){je.workingToColorSpace(si.copy(this),e);let n=si.r,s=si.g,r=si.b,o=Math.max(n,s,r),l=Math.min(n,s,r),u,h,d=(l+o)/2;if(l===o)u=0,h=0;else{let x=o-l;switch(h=d<=.5?x/(o+l):x/(2-o-l),o){case n:u=(s-r)/x+(s<r?6:0);break;case s:u=(r-n)/x+2;break;case r:u=(n-s)/x+4;break}u/=6}return t.h=u,t.s=h,t.l=d,t}getRGB(t,e=je.workingColorSpace){return je.workingToColorSpace(si.copy(this),e),t.r=si.r,t.g=si.g,t.b=si.b,t}getStyle(t=en){je.workingToColorSpace(si.copy(this),t);let e=si.r,n=si.g,s=si.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(pr),this.setHSL(pr.h+t,pr.s+e,pr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(pr),t.getHSL(Kl);let n=ko(pr.h,Kl.h,e),s=ko(pr.s,Kl.s,e),r=ko(pr.l,Kl.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},si=new Pe;Pe.NAMES=s0;var za=class extends zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gs,this.environmentIntensity=1,this.environmentRotation=new Gs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ts=new X,Us=new X,Ku=new X,Os=new X,ba=new X,Sa=new X,em=new X,Ju=new X,$u=new X,ju=new X,Qu=new Sn,td=new Sn,ed=new Sn,_r=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ts.subVectors(t,e),s.cross(ts);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ts.subVectors(s,e),Us.subVectors(n,e),Ku.subVectors(t,e);let o=ts.dot(ts),l=ts.dot(Us),u=ts.dot(Ku),h=Us.dot(Us),d=Us.dot(Ku),x=o*h-l*l;if(x===0)return r.set(0,0,0),null;let p=1/x,g=(h*u-l*d)*p,_=(o*d-l*u)*p;return r.set(1-g-_,_,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Os)===null?!1:Os.x>=0&&Os.y>=0&&Os.x+Os.y<=1}static getInterpolation(t,e,n,s,r,o,l,u){return this.getBarycoord(t,e,n,s,Os)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(r,Os.x),u.addScaledVector(o,Os.y),u.addScaledVector(l,Os.z),u)}static getInterpolatedAttribute(t,e,n,s,r,o){return Qu.setScalar(0),td.setScalar(0),ed.setScalar(0),Qu.fromBufferAttribute(t,e),td.fromBufferAttribute(t,n),ed.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Qu,r.x),o.addScaledVector(td,r.y),o.addScaledVector(ed,r.z),o}static isFrontFacing(t,e,n,s){return ts.subVectors(n,e),Us.subVectors(t,e),ts.cross(Us).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ts.subVectors(this.c,this.b),Us.subVectors(this.a,this.b),ts.cross(Us).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,l;ba.subVectors(s,n),Sa.subVectors(r,n),Ju.subVectors(t,n);let u=ba.dot(Ju),h=Sa.dot(Ju);if(u<=0&&h<=0)return e.copy(n);$u.subVectors(t,s);let d=ba.dot($u),x=Sa.dot($u);if(d>=0&&x<=d)return e.copy(s);let p=u*x-d*h;if(p<=0&&u>=0&&d<=0&&u-d>0)return o=u/(u-d),e.copy(n).addScaledVector(ba,o);ju.subVectors(t,r);let g=ba.dot(ju),_=Sa.dot(ju);if(_>=0&&g<=_)return e.copy(r);let L=g*h-u*_;if(L<=0&&h>=0&&_<=0)return l=h/(h-_),e.copy(n).addScaledVector(Sa,l);let m=d*_-g*x;if(m<=0&&x-d>=0&&g-_>=0)return em.subVectors(r,s),l=(x-d)/(x-d+(g-_)),e.copy(s).addScaledVector(em,l);let y=1/(m+L+p);return o=L*y,l=p*y,e.copy(n).addScaledVector(ba,o).addScaledVector(Sa,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ms=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(es.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(es.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=es.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,es):es.fromBufferAttribute(r,o),es.applyMatrix4(t.matrixWorld),this.expandByPoint(es);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Jl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Jl.copy(n.boundingBox)),Jl.applyMatrix4(t.matrixWorld),this.union(Jl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,es),es.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Io),$l.subVectors(this.max,Io),wa.subVectors(t.a,Io),Ea.subVectors(t.b,Io),Ta.subVectors(t.c,Io),mr.subVectors(Ea,wa),gr.subVectors(Ta,Ea),Wr.subVectors(wa,Ta);let e=[0,-mr.z,mr.y,0,-gr.z,gr.y,0,-Wr.z,Wr.y,mr.z,0,-mr.x,gr.z,0,-gr.x,Wr.z,0,-Wr.x,-mr.y,mr.x,0,-gr.y,gr.x,0,-Wr.y,Wr.x,0];return!nd(e,wa,Ea,Ta,$l)||(e=[1,0,0,0,1,0,0,0,1],!nd(e,wa,Ea,Ta,$l))?!1:(jl.crossVectors(mr,gr),e=[jl.x,jl.y,jl.z],nd(e,wa,Ea,Ta,$l))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,es).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(es).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Bs=[new X,new X,new X,new X,new X,new X,new X,new X],es=new X,Jl=new ms,wa=new X,Ea=new X,Ta=new X,mr=new X,gr=new X,Wr=new X,Io=new X,$l=new X,jl=new X,Xr=new X;function nd(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Xr.fromArray(i,r);let l=s.x*Math.abs(Xr.x)+s.y*Math.abs(Xr.y)+s.z*Math.abs(Xr.z),u=t.dot(Xr),h=e.dot(Xr),d=n.dot(Xr);if(Math.max(-Math.max(u,h,d),Math.min(u,h,d))>l)return!1}return!0}var kn=new X,Ql=new ce,Ox=0,fi=class extends ns{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ox++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$m,this.updateRanges=[],this.gpuType=pi,this.version=0,this._normalizationScale=t!==void 0?Xd(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ql.fromBufferAttribute(this,e),Ql.applyMatrix3(t),this.setXY(e,Ql.x,Ql.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)kn.fromBufferAttribute(this,e),kn.applyMatrix3(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)kn.fromBufferAttribute(this,e),kn.applyMatrix4(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)kn.fromBufferAttribute(this,e),kn.applyNormalMatrix(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)kn.fromBufferAttribute(this,e),kn.transformDirection(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):n0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):i0(t,this.array)}};var Yo=class extends fi{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Zo=class extends fi{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ke=class extends fi{constructor(t,e,n){super(new Float32Array(t),e,n)}},Bx=new ms,Lo=new X,id=new X,Vs=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Bx.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lo.subVectors(t,this.center);let e=Lo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Lo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(id.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lo.copy(t.center).add(id)),this.expandByPoint(Lo.copy(t.center).sub(id))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},kx=0,Bi=new nn,sd=new zn,Aa=new X,Ri=new ms,No=new ms,qn=new X,wn=class i extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kx++}),this.uuid=ja(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hx(t)?Zo:Yo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ue().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Bi.makeRotationFromQuaternion(t),this.applyMatrix4(Bi),this}rotateX(t){return Bi.makeRotationX(t),this.applyMatrix4(Bi),this}rotateY(t){return Bi.makeRotationY(t),this.applyMatrix4(Bi),this}rotateZ(t){return Bi.makeRotationZ(t),this.applyMatrix4(Bi),this}translate(t,e,n){return Bi.makeTranslation(t,e,n),this.applyMatrix4(Bi),this}scale(t,e,n){return Bi.makeScale(t,e,n),this.applyMatrix4(Bi),this}lookAt(t){return sd.lookAt(t),sd.updateMatrix(),this.applyMatrix4(sd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Aa).negate(),this.translate(Aa.x,Aa.y,Aa.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ke(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ms);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ri.setFromBufferAttribute(r),this.morphTargetsRelative?(qn.addVectors(this.boundingBox.min,Ri.min),this.boundingBox.expandByPoint(qn),qn.addVectors(this.boundingBox.max,Ri.max),this.boundingBox.expandByPoint(qn)):(this.boundingBox.expandByPoint(Ri.min),this.boundingBox.expandByPoint(Ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(Ri.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let l=e[r];No.setFromBufferAttribute(l),this.morphTargetsRelative?(qn.addVectors(Ri.min,No.min),Ri.expandByPoint(qn),qn.addVectors(Ri.max,No.max),Ri.expandByPoint(qn)):(Ri.expandByPoint(No.min),Ri.expandByPoint(No.max))}Ri.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)qn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(qn));if(e)for(let r=0,o=e.length;r<o;r++){let l=e[r],u=this.morphTargetsRelative;for(let h=0,d=l.count;h<d;h++)qn.fromBufferAttribute(l,h),u&&(Aa.fromBufferAttribute(t,h),qn.add(Aa)),s=Math.max(s,n.distanceToSquared(qn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new fi(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],u=[],h=new Uint8Array(n.count);for(let Z=0;Z<n.count;Z++)l[Z]=new X,u[Z]=new X;let d=new X,x=new X,p=new X,g=new ce,_=new ce,L=new ce,m=new X,y=new X;function E(Z,q,tt){h[Z]=h[q]=h[tt]=1,d.fromBufferAttribute(n,Z),x.fromBufferAttribute(n,q),p.fromBufferAttribute(n,tt),g.fromBufferAttribute(r,Z),_.fromBufferAttribute(r,q),L.fromBufferAttribute(r,tt),x.sub(d),p.sub(d),_.sub(g),L.sub(g);let $=1/(_.x*L.y-L.x*_.y);isFinite($)&&(m.copy(x).multiplyScalar(L.y).addScaledVector(p,-_.y).multiplyScalar($),y.copy(p).multiplyScalar(_.x).addScaledVector(x,-L.x).multiplyScalar($),l[Z].add(m),l[q].add(m),l[tt].add(m),u[Z].add(y),u[q].add(y),u[tt].add(y))}let F=this.groups;F.length===0&&(F=[{start:0,count:t.count}]);for(let Z=0,q=F.length;Z<q;++Z){let tt=F[Z],$=tt.start,it=tt.count;for(let Y=$,ut=$+it;Y<ut;Y+=3)E(t.getX(Y+0),t.getX(Y+1),t.getX(Y+2))}let A=new X,z=new X,k=new X,M=new X;function C(Z){k.fromBufferAttribute(s,Z),M.copy(k);let q=l[Z];A.copy(q),A.sub(k.multiplyScalar(k.dot(q))).normalize(),z.crossVectors(M,q);let $=z.dot(u[Z])<0?-1:1;o.setXYZW(Z,A.x,A.y,A.z,$)}for(let Z=0,q=n.count;Z<q;++Z)h[Z]&&C(Z);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new fi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,g=n.count;p<g;p++)n.setXYZ(p,0,0,0);let s=new X,r=new X,o=new X,l=new X,u=new X,h=new X,d=new X,x=new X;if(t)for(let p=0,g=t.count;p<g;p+=3){let _=t.getX(p+0),L=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,L),o.fromBufferAttribute(e,m),d.subVectors(o,r),x.subVectors(s,r),d.cross(x),l.fromBufferAttribute(n,_),u.fromBufferAttribute(n,L),h.fromBufferAttribute(n,m),l.add(d),u.add(d),h.add(d),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(L,u.x,u.y,u.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let p=0,g=e.count;p<g;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),d.subVectors(o,r),x.subVectors(s,r),d.cross(x),n.setXYZ(p+0,d.x,d.y,d.z),n.setXYZ(p+1,d.x,d.y,d.z),n.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qn.fromBufferAttribute(t,e),qn.normalize(),t.setXYZ(e,qn.x,qn.y,qn.z)}toNonIndexed(){function t(l,u){let h=l.array,d=l.itemSize,x=l.normalized,p=new h.constructor(u.length*d),g=0,_=0;for(let L=0,m=u.length;L<m;L++){l.isInterleavedBufferAttribute?g=u[L]*l.data.stride+l.offset:g=u[L]*d;for(let y=0;y<d;y++)p[_++]=h[g++]}return new fi(p,d,x)}if(this.index===null)return Ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let u=s[l],h=t(u,n);e.setAttribute(l,h)}let r=this.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,x=h.length;d<x;d++){let p=h[d],g=t(p,n);u.push(g)}e.morphAttributes[l]=u}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let u=this.parameters;for(let h in u)u[h]!==void 0&&(t[h]=u[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let u in n){let h=n[u];t.data.attributes[u]=h.toJSON(t.data)}let s={},r=!1;for(let u in this.morphAttributes){let h=this.morphAttributes[u],d=[];for(let x=0,p=h.length;x<p;x++){let g=h[x];d.push(g.toJSON(t.data))}d.length>0&&(s[u]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let d=s[h];this.setAttribute(h,d.clone(e))}let r=t.morphAttributes;for(let h in r){let d=[],x=r[h];for(let p=0,g=x.length;p<g;p++)d.push(x[p].clone(e));this.morphAttributes[h]=d}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,d=o.length;h<d;h++){let x=o[h];this.addGroup(x.start,x.count,x.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let u=t.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var rd=new X,Hx=new X,zx=new Ue,Ci=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=rd.subVectors(n,e).cross(Hx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(rd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||zx.getNormalMatrix(t),s=this.coplanarPoint(rd).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Gx=0,Ws=class extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gx++}),this.uuid=ja(),this.name="",this.type="Material",this.blending=Ka,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ll,this.blendDst=cl,this.blendEquation=Qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=Na,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xc,this.stencilZFail=xc,this.stencilZPass=xc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ce(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ce(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let u=r[l];delete u.metadata,o.push(u)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Pe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ci().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ce().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ce().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ks=new X,ad=new X,tc=new X,ec=new X,yr=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ks)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ks.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ks.copy(this.origin).addScaledVector(this.direction,e),ks.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ad.copy(t).add(e).multiplyScalar(.5),tc.copy(e).sub(t).normalize(),ec.copy(this.origin).sub(ad);let r=t.distanceTo(e)*.5,o=-this.direction.dot(tc),l=ec.dot(this.direction),u=-ec.dot(tc),h=ec.lengthSq(),d=Math.abs(1-o*o),x,p,g,_;if(d>0)if(x=o*u-l,p=o*l-u,_=r*d,x>=0)if(p>=-_)if(p<=_){let L=1/d;x*=L,p*=L,g=x*(x+o*p+2*l)+p*(o*x+p+2*u)+h}else p=r,x=Math.max(0,-(o*p+l)),g=-x*x+p*(p+2*u)+h;else p=-r,x=Math.max(0,-(o*p+l)),g=-x*x+p*(p+2*u)+h;else p<=-_?(x=Math.max(0,-(-o*r+l)),p=x>0?-r:Math.min(Math.max(-r,-u),r),g=-x*x+p*(p+2*u)+h):p<=_?(x=0,p=Math.min(Math.max(-r,-u),r),g=p*(p+2*u)+h):(x=Math.max(0,-(o*r+l)),p=x>0?r:Math.min(Math.max(-r,-u),r),g=-x*x+p*(p+2*u)+h);else p=o>0?-r:r,x=Math.max(0,-(o*p+l)),g=-x*x+p*(p+2*u)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,x),s&&s.copy(ad).addScaledVector(tc,p),g}intersectSphere(t,e){if(t.radius<0)return null;ks.subVectors(t.center,this.origin);let n=ks.dot(this.direction),s=ks.dot(ks)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,u=n+o;return u<0?null:l<0?this.at(u,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,l,u,h=1/this.direction.x,d=1/this.direction.y,x=1/this.direction.z,p=this.origin;return h>=0?(n=(t.min.x-p.x)*h,s=(t.max.x-p.x)*h):(n=(t.max.x-p.x)*h,s=(t.min.x-p.x)*h),d>=0?(r=(t.min.y-p.y)*d,o=(t.max.y-p.y)*d):(r=(t.max.y-p.y)*d,o=(t.min.y-p.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),x>=0?(l=(t.min.z-p.z)*x,u=(t.max.z-p.z)*x):(l=(t.max.z-p.z)*x,u=(t.min.z-p.z)*x),n>u||l>s)||((l>n||n!==n)&&(n=l),(u<s||s!==s)&&(s=u),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ks)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,l=this.direction,u=l.x,h=l.y,d=l.z,x=t.x-o.x,p=t.y-o.y,g=t.z-o.z,_=e.x-o.x,L=e.y-o.y,m=e.z-o.z,y=n.x-o.x,E=n.y-o.y,F=n.z-o.z,A=Math.abs(u),z=Math.abs(h),k=Math.abs(d),M,C,Z,q,tt,$,it,Y,ut,pt,ct,Pt;if(A>=z&&A>=k?(Z=u,$=x,ut=_,Pt=y,u>=0?(M=h,C=d,q=p,tt=g,it=L,Y=m,pt=E,ct=F):(M=d,C=h,q=g,tt=p,it=m,Y=L,pt=F,ct=E)):z>=k?(Z=h,$=p,ut=L,Pt=E,h>=0?(M=d,C=u,q=g,tt=x,it=m,Y=_,pt=F,ct=y):(M=u,C=d,q=x,tt=g,it=_,Y=m,pt=y,ct=F)):(Z=d,$=g,ut=m,Pt=F,d>=0?(M=u,C=h,q=x,tt=p,it=_,Y=L,pt=y,ct=E):(M=h,C=u,q=p,tt=x,it=L,Y=_,pt=E,ct=y)),Z===0)return null;let mt=M/Z,bt=C/Z,wt=1/Z,se=q-mt*$,we=tt-bt*$,yt=it-mt*ut,Kt=Y-bt*ut,Qt=pt-mt*Pt,le=ct-bt*Pt,$t=Qt*Kt-le*yt,Ut=se*le-we*Qt,jt=yt*we-Kt*se;if(s){if($t<0||Ut<0||jt<0)return null}else if(($t<0||Ut<0||jt<0)&&($t>0||Ut>0||jt>0))return null;let Ct=$t+Ut+jt;if(Ct===0)return null;let fe=wt*($t*$+Ut*ut+jt*Pt);return(Ct>0?fe<0:fe>0)?null:this.at(fe/Ct,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ai=class extends Ws{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gs,this.combine=Ed,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},nm=new nn,qr=new yr,nc=new Vs,im=new X,ic=new X,sc=new X,rc=new X,od=new X,ac=new X,sm=new X,oc=new X,be=class extends zn{constructor(t=new wn,e=new ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(r&&l){ac.set(0,0,0);for(let u=0,h=r.length;u<h;u++){let d=l[u],x=r[u];d!==0&&(od.fromBufferAttribute(x,t),o?ac.addScaledVector(od,d):ac.addScaledVector(od.sub(e),d))}e.add(ac)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nc.copy(n.boundingSphere),nc.applyMatrix4(r),qr.copy(t.ray).recast(t.near),!(nc.containsPoint(qr.origin)===!1&&(qr.intersectSphere(nc,im)===null||qr.origin.distanceToSquared(im)>(t.far-t.near)**2))&&(nm.copy(r).invert(),qr.copy(t.ray).applyMatrix4(nm),!(n.boundingBox!==null&&qr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,qr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,l=r.index,u=r.attributes.position,h=r.attributes.uv,d=r.attributes.uv1,x=r.attributes.normal,p=r.groups,g=r.drawRange;if(l!==null)if(Array.isArray(o))for(let _=0,L=p.length;_<L;_++){let m=p[_],y=o[m.materialIndex],E=Math.max(m.start,g.start),F=Math.min(l.count,Math.min(m.start+m.count,g.start+g.count));for(let A=E,z=F;A<z;A+=3){let k=l.getX(A),M=l.getX(A+1),C=l.getX(A+2);s=lc(this,y,t,n,h,d,x,k,M,C),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,g.start),L=Math.min(l.count,g.start+g.count);for(let m=_,y=L;m<y;m+=3){let E=l.getX(m),F=l.getX(m+1),A=l.getX(m+2);s=lc(this,o,t,n,h,d,x,E,F,A),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(u!==void 0)if(Array.isArray(o))for(let _=0,L=p.length;_<L;_++){let m=p[_],y=o[m.materialIndex],E=Math.max(m.start,g.start),F=Math.min(u.count,Math.min(m.start+m.count,g.start+g.count));for(let A=E,z=F;A<z;A+=3){let k=A,M=A+1,C=A+2;s=lc(this,y,t,n,h,d,x,k,M,C),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,g.start),L=Math.min(u.count,g.start+g.count);for(let m=_,y=L;m<y;m+=3){let E=m,F=m+1,A=m+2;s=lc(this,o,t,n,h,d,x,E,F,A),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Vx(i,t,e,n,s,r,o,l){let u;if(t.side===Qn?u=n.intersectTriangle(o,r,s,!0,l):u=n.intersectTriangle(s,r,o,t.side===xs,l),u===null)return null;oc.copy(l),oc.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(oc);return h<e.near||h>e.far?null:{distance:h,point:oc.clone(),object:i}}function lc(i,t,e,n,s,r,o,l,u,h){i.getVertexPosition(l,ic),i.getVertexPosition(u,sc),i.getVertexPosition(h,rc);let d=Vx(i,t,e,n,ic,sc,rc,sm);if(d){let x=new X;_r.getBarycoord(sm,ic,sc,rc,x),s&&(d.uv=_r.getInterpolatedAttribute(s,l,u,h,x,new ce)),r&&(d.uv1=_r.getInterpolatedAttribute(r,l,u,h,x,new ce)),o&&(d.normal=_r.getInterpolatedAttribute(o,l,u,h,x,new X),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let p={a:l,b:u,c:h,normal:new X,materialIndex:0};_r.getNormal(ic,sc,rc,p.normal),d.face=p,d.barycoord=x}return d}var Zr=class extends jn{constructor(t=null,e=1,n=1,s,r,o,l,u,h=In,d=In,x,p){super(null,o,l,u,h,d,s,r,x,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ko=class extends fi{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ra=new nn,rm=new nn,cc=[],am=new ms,Wx=new nn,Do=new be,Fo=new Vs,Xs=class extends be{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ko(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ms),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ra),am.copy(t.boundingBox).applyMatrix4(Ra),this.boundingBox.union(am)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ra),Fo.copy(t.boundingSphere).applyMatrix4(Ra),this.boundingSphere.union(Fo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Do.geometry=this.geometry,Do.material=this.material,Do.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fo.copy(this.boundingSphere),Fo.applyMatrix4(n),t.ray.intersectsSphere(Fo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ra),rm.multiplyMatrices(n,Ra),Do.matrixWorld=rm,Do.raycast(t,cc);for(let o=0,l=cc.length;o<l;o++){let u=cc[o];u.instanceId=r,u.object=this,e.push(u)}cc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ko(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zr(new Float32Array(s*this.count),s,this.count,hh,pi));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let l=this.geometry.morphTargetsRelative?1:1-o,u=s*t;return r[u]=l,r.set(n,u+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Yr=new Vs,Xx=new ce(.5,.5),hc=new X,vr=class{constructor(t=new Ci,e=new Ci,n=new Ci,s=new Ci,r=new Ci,o=new Ci){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ki,n=!1){let s=this.planes,r=t.elements,o=r[0],l=r[1],u=r[2],h=r[3],d=r[4],x=r[5],p=r[6],g=r[7],_=r[8],L=r[9],m=r[10],y=r[11],E=r[12],F=r[13],A=r[14],z=r[15];if(s[0].setComponents(h-o,g-d,y-_,z-E).normalize(),s[1].setComponents(h+o,g+d,y+_,z+E).normalize(),s[2].setComponents(h+l,g+x,y+L,z+F).normalize(),s[3].setComponents(h-l,g-x,y-L,z-F).normalize(),n)s[4].setComponents(u,p,m,A).normalize(),s[5].setComponents(h-u,g-p,y-m,z-A).normalize();else if(s[4].setComponents(h-u,g-p,y-m,z-A).normalize(),e===ki)s[5].setComponents(h+u,g+p,y+m,z+A).normalize();else if(e===Fa)s[5].setComponents(u,p,m,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yr)}intersectsSprite(t){Yr.center.set(0,0,0);let e=Xx.distanceTo(t.center);return Yr.radius=.7071067811865476+e,Yr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(hc.x=s.normal.x>0?t.max.x:t.min.x,hc.y=s.normal.y>0?t.max.y:t.min.y,hc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(hc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},om=new nn,Pc=class i{constructor(){this.coordinateSystem=ki,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];om.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new vr),n[s].setFromProjectionMatrix(om,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new vr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ga=class extends Ws{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ic=new X,Lc=new X,lm=new nn,Uo=new yr,uc=new Vs,ld=new X,cm=new X,Jo=class extends zn{constructor(t=new wn,e=new Ga){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ic.fromBufferAttribute(e,s-1),Lc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ic.distanceTo(Lc);t.setAttribute("lineDistance",new ke(n,1))}else Ce("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uc.copy(n.boundingSphere),uc.applyMatrix4(s),uc.radius+=r,t.ray.intersectsSphere(uc)===!1)return;lm.copy(s).invert(),Uo.copy(t.ray).applyMatrix4(lm);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),u=l*l,h=this.isLineSegments?2:1,d=n.index,p=n.attributes.position;if(d!==null){let g=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let L=g,m=_-1;L<m;L+=h){let y=d.getX(L),E=d.getX(L+1),F=dc(this,t,Uo,u,y,E,L);F&&e.push(F)}if(this.isLineLoop){let L=d.getX(_-1),m=d.getX(g),y=dc(this,t,Uo,u,L,m,_-1);y&&e.push(y)}}else{let g=Math.max(0,o.start),_=Math.min(p.count,o.start+o.count);for(let L=g,m=_-1;L<m;L+=h){let y=dc(this,t,Uo,u,L,L+1,L);y&&e.push(y)}if(this.isLineLoop){let L=dc(this,t,Uo,u,_-1,g,_-1);L&&e.push(L)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function dc(i,t,e,n,s,r,o){let l=i.geometry.attributes.position;if(Ic.fromBufferAttribute(l,s),Lc.fromBufferAttribute(l,r),e.distanceSqToSegment(Ic,Lc,ld,cm)>n)return;ld.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(ld);if(!(h<t.near||h>t.far))return{distance:h,point:cm.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var $o=class extends jn{constructor(t=[],e=ea,n,s,r,o,l,u,h,d){super(t,e,n,s,r,o,l,u,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Li=class extends jn{constructor(t,e,n,s,r,o,l,u,h){super(t,e,n,s,r,o,l,u,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qs=class extends jn{constructor(t,e,n=rs,s,r,o,l=In,u=In,h,d=zs,x=1){if(d!==zs&&d!==Ks)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:x};super(p,s,r,o,l,u,d,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ba(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},jo=class extends qs{constructor(t,e=rs,n=ea,s,r,o=In,l=In,u,h=zs){let d={width:t,height:t,depth:1},x=[d,d,d,d,d,d];super(t,t,e,n,s,r,o,l,u,h),this.image=x,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Qo=class extends jn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},is=class i extends wn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let u=[],h=[],d=[],x=[],p=0,g=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(u),this.setAttribute("position",new ke(h,3)),this.setAttribute("normal",new ke(d,3)),this.setAttribute("uv",new ke(x,2));function _(L,m,y,E,F,A,z,k,M,C,Z){let q=A/M,tt=z/C,$=A/2,it=z/2,Y=k/2,ut=M+1,pt=C+1,ct=0,Pt=0,mt=new X;for(let bt=0;bt<pt;bt++){let wt=bt*tt-it;for(let se=0;se<ut;se++){let we=se*q-$;mt[L]=we*E,mt[m]=wt*F,mt[y]=Y,h.push(mt.x,mt.y,mt.z),mt[L]=0,mt[m]=0,mt[y]=k>0?1:-1,d.push(mt.x,mt.y,mt.z),x.push(se/M),x.push(1-bt/C),ct+=1}}for(let bt=0;bt<C;bt++)for(let wt=0;wt<M;wt++){let se=p+wt+ut*bt,we=p+wt+ut*(bt+1),yt=p+(wt+1)+ut*(bt+1),Kt=p+(wt+1)+ut*bt;u.push(se,we,Kt),u.push(we,yt,Kt),Pt+=6}l.addGroup(g,Pt,Z),g+=Pt,p+=ct}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ss=class i extends wn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,l=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:u};let h=this;s=Math.floor(s),r=Math.floor(r);let d=[],x=[],p=[],g=[],_=0,L=[],m=n/2,y=0;E(),o===!1&&(t>0&&F(!0),e>0&&F(!1)),this.setIndex(d),this.setAttribute("position",new ke(x,3)),this.setAttribute("normal",new ke(p,3)),this.setAttribute("uv",new ke(g,2));function E(){let A=new X,z=new X,k=0,M=(e-t)/n;for(let C=0;C<=r;C++){let Z=[],q=C/r,tt=q*(e-t)+t;for(let $=0;$<=s;$++){let it=$/s,Y=it*u+l,ut=Math.sin(Y),pt=Math.cos(Y);z.x=tt*ut,z.y=-q*n+m,z.z=tt*pt,x.push(z.x,z.y,z.z),A.set(ut,M,pt).normalize(),p.push(A.x,A.y,A.z),g.push(it,1-q),Z.push(_++)}L.push(Z)}for(let C=0;C<s;C++)for(let Z=0;Z<r;Z++){let q=L[Z][C],tt=L[Z+1][C],$=L[Z+1][C+1],it=L[Z][C+1];(t>0||Z!==0)&&(d.push(q,tt,it),k+=3),(e>0||Z!==r-1)&&(d.push(tt,$,it),k+=3)}h.addGroup(y,k,0),y+=k}function F(A){let z=_,k=new ce,M=new X,C=0,Z=A===!0?t:e,q=A===!0?1:-1;for(let $=1;$<=s;$++)x.push(0,m*q,0),p.push(0,q,0),g.push(.5,.5),_++;let tt=_;for(let $=0;$<=s;$++){let Y=$/s*u+l,ut=Math.cos(Y),pt=Math.sin(Y);M.x=Z*pt,M.y=m*q,M.z=Z*ut,x.push(M.x,M.y,M.z),p.push(0,q,0),k.x=ut*.5+.5,k.y=pt*.5*q+.5,g.push(k.x,k.y),_++}for(let $=0;$<s;$++){let it=z+$,Y=tt+$;A===!0?d.push(Y,Y+1,it):d.push(Y+1,Y,it),C+=3}h.addGroup(y,C,A===!0?1:2),y+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Nc=class i extends wn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];l(s),h(n),d(),this.setAttribute("position",new ke(r,3)),this.setAttribute("normal",new ke(r.slice(),3)),this.setAttribute("uv",new ke(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(E){let F=new X,A=new X,z=new X;for(let k=0;k<e.length;k+=3)g(e[k+0],F),g(e[k+1],A),g(e[k+2],z),u(F,A,z,E)}function u(E,F,A,z){let k=z+1,M=[];for(let C=0;C<=k;C++){M[C]=[];let Z=E.clone().lerp(A,C/k),q=F.clone().lerp(A,C/k),tt=k-C;for(let $=0;$<=tt;$++)$===0&&C===k?M[C][$]=Z:M[C][$]=Z.clone().lerp(q,$/tt)}for(let C=0;C<k;C++)for(let Z=0;Z<2*(k-C)-1;Z++){let q=Math.floor(Z/2);Z%2===0?(p(M[C][q+1]),p(M[C+1][q]),p(M[C][q])):(p(M[C][q+1]),p(M[C+1][q+1]),p(M[C+1][q]))}}function h(E){let F=new X;for(let A=0;A<r.length;A+=3)F.x=r[A+0],F.y=r[A+1],F.z=r[A+2],F.normalize().multiplyScalar(E),r[A+0]=F.x,r[A+1]=F.y,r[A+2]=F.z}function d(){let E=new X;for(let F=0;F<r.length;F+=3){E.x=r[F+0],E.y=r[F+1],E.z=r[F+2];let A=m(E)/2/Math.PI+.5,z=y(E)/Math.PI+.5;o.push(A,1-z)}_(),x()}function x(){for(let E=0;E<o.length;E+=6){let F=o[E+0],A=o[E+2],z=o[E+4],k=Math.max(F,A,z),M=Math.min(F,A,z);k>.9&&M<.1&&(F<.2&&(o[E+0]+=1),A<.2&&(o[E+2]+=1),z<.2&&(o[E+4]+=1))}}function p(E){r.push(E.x,E.y,E.z)}function g(E,F){let A=E*3;F.x=t[A+0],F.y=t[A+1],F.z=t[A+2]}function _(){let E=new X,F=new X,A=new X,z=new X,k=new ce,M=new ce,C=new ce;for(let Z=0,q=0;Z<r.length;Z+=9,q+=6){E.set(r[Z+0],r[Z+1],r[Z+2]),F.set(r[Z+3],r[Z+4],r[Z+5]),A.set(r[Z+6],r[Z+7],r[Z+8]),k.set(o[q+0],o[q+1]),M.set(o[q+2],o[q+3]),C.set(o[q+4],o[q+5]),z.copy(E).add(F).add(A).divideScalar(3);let tt=m(z);L(k,q+0,E,tt),L(M,q+2,F,tt),L(C,q+4,A,tt)}}function L(E,F,A,z){z<0&&E.x===1&&(o[F]=E.x-1),A.x===0&&A.z===0&&(o[F]=z/2/Math.PI+.5)}function m(E){return Math.atan2(E.z,-E.x)}function y(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Hi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ce("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let l=0,u=r-1,h;for(;l<=u;)if(s=Math.floor(l+(u-l)/2),h=n[s]-o,h<0)l=s+1;else if(h>0)u=s-1;else{u=s;break}if(s=u,n[s]===o)return s/(r-1);let d=n[s],p=n[s+1]-d,g=(o-d)/p;return(s+g)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),l=this.getPoint(r),u=e||(o.isVector2?new ce:new X);return u.copy(l).sub(o).normalize(),u}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new X,s=[],r=[],o=[],l=new X,u=new nn;for(let g=0;g<=t;g++){let _=g/t;s[g]=this.getTangentAt(_,new X)}r[0]=new X,o[0]=new X;let h=Number.MAX_VALUE,d=Math.abs(s[0].x),x=Math.abs(s[0].y),p=Math.abs(s[0].z);d<=h&&(h=d,n.set(1,0,0)),x<=h&&(h=x,n.set(0,1,0)),p<=h&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),o[0].crossVectors(s[0],r[0]);for(let g=1;g<=t;g++){if(r[g]=r[g-1].clone(),o[g]=o[g-1].clone(),l.crossVectors(s[g-1],s[g]),l.length()>Number.EPSILON){l.normalize();let _=Math.acos(Ye(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(u.makeRotationAxis(l,_))}o[g].crossVectors(s[g],r[g])}if(e===!0){let g=Math.acos(Ye(r[0].dot(r[t]),-1,1));g/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(g=-g);for(let _=1;_<=t;_++)r[_].applyMatrix4(u.makeRotationAxis(s[_],g*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},tl=class extends Hi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,l=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=l,this.aRotation=u}getPoint(t,e=new ce){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,u=this.aX+this.xRadius*Math.cos(l),h=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let d=Math.cos(this.aRotation),x=Math.sin(this.aRotation),p=u-this.aX,g=h-this.aY;u=p*d-g*x+this.aX,h=p*x+g*d+this.aY}return n.set(u,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Dc=class extends tl{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Yd(){let i=0,t=0,e=0,n=0;function s(r,o,l,u){i=r,t=l,e=-3*r+3*o-2*l-u,n=2*r-2*o+l+u}return{initCatmullRom:function(r,o,l,u,h){s(o,l,h*(l-r),h*(u-o))},initNonuniformCatmullRom:function(r,o,l,u,h,d,x){let p=(o-r)/h-(l-r)/(h+d)+(l-o)/d,g=(l-o)/d-(u-o)/(d+x)+(u-l)/x;p*=d,g*=d,s(o,l,p,g)},calc:function(r){let o=r*r,l=o*r;return i+t*r+e*o+n*l}}}var hm=new X,um=new X,cd=new Yd,hd=new Yd,ud=new Yd,Ni=class extends Hi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new X){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,l=Math.floor(o),u=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:u===0&&l===r-1&&(l=r-2,u=1);let h,d;this.closed||l>0?h=s[(l-1)%r]:(um.subVectors(s[0],s[1]).add(s[0]),h=um);let x=s[l%r],p=s[(l+1)%r];if(this.closed||l+2<r?d=s[(l+2)%r]:(hm.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=hm),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,_=Math.pow(h.distanceToSquared(x),g),L=Math.pow(x.distanceToSquared(p),g),m=Math.pow(p.distanceToSquared(d),g);L<1e-4&&(L=1),_<1e-4&&(_=L),m<1e-4&&(m=L),cd.initNonuniformCatmullRom(h.x,x.x,p.x,d.x,_,L,m),hd.initNonuniformCatmullRom(h.y,x.y,p.y,d.y,_,L,m),ud.initNonuniformCatmullRom(h.z,x.z,p.z,d.z,_,L,m)}else this.curveType==="catmullrom"&&(cd.initCatmullRom(h.x,x.x,p.x,d.x,this.tension),hd.initCatmullRom(h.y,x.y,p.y,d.y,this.tension),ud.initCatmullRom(h.z,x.z,p.z,d.z,this.tension));return n.set(cd.calc(u),hd.calc(u),ud.calc(u)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function dm(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,l=i*i,u=i*l;return(2*e-2*n+r+o)*u+(-3*e+3*n-2*r-o)*l+r*i+e}function qx(i,t){let e=1-i;return e*e*t}function Yx(i,t){return 2*(1-i)*i*t}function Zx(i,t){return i*i*t}function Ho(i,t,e,n){return qx(i,t)+Yx(i,e)+Zx(i,n)}function Kx(i,t){let e=1-i;return e*e*e*t}function Jx(i,t){let e=1-i;return 3*e*e*i*t}function $x(i,t){return 3*(1-i)*i*i*t}function jx(i,t){return i*i*i*t}function zo(i,t,e,n,s){return Kx(i,t)+Jx(i,e)+$x(i,n)+jx(i,s)}var Fc=class extends Hi{constructor(t=new ce,e=new ce,n=new ce,s=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ce){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(zo(t,s.x,r.x,o.x,l.x),zo(t,s.y,r.y,o.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Uc=class extends Hi{constructor(t=new X,e=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(zo(t,s.x,r.x,o.x,l.x),zo(t,s.y,r.y,o.y,l.y),zo(t,s.z,r.z,o.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Oc=class extends Hi{constructor(t=new ce,e=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ce){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ce){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bc=class extends Hi{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kc=class extends Hi{constructor(t=new ce,e=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ce){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ho(t,s.x,r.x,o.x),Ho(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},el=class extends Hi{constructor(t=new X,e=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ho(t,s.x,r.x,o.x),Ho(t,s.y,r.y,o.y),Ho(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hc=class extends Hi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ce){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),l=r-o,u=s[o===0?o:o-1],h=s[o],d=s[o>s.length-2?s.length-1:o+1],x=s[o>s.length-3?s.length-1:o+2];return n.set(dm(l,u.x,h.x,d.x,x.x),dm(l,u.y,h.y,d.y,x.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ce().fromArray(s))}return this}},Qx=Object.freeze({__proto__:null,ArcCurve:Dc,CatmullRomCurve3:Ni,CubicBezierCurve:Fc,CubicBezierCurve3:Uc,EllipseCurve:tl,LineCurve:Oc,LineCurve3:Bc,QuadraticBezierCurve:kc,QuadraticBezierCurve3:el,SplineCurve:Hc});var nl=class i extends Nc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ys=class i extends wn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,l=Math.floor(n),u=Math.floor(s),h=l+1,d=u+1,x=t/l,p=e/u,g=[],_=[],L=[],m=[];for(let y=0;y<d;y++){let E=y*p-o;for(let F=0;F<h;F++){let A=F*x-r;_.push(A,-E,0),L.push(0,0,1),m.push(F/l),m.push(1-y/u)}}for(let y=0;y<u;y++)for(let E=0;E<l;E++){let F=E+h*y,A=E+h*(y+1),z=E+1+h*(y+1),k=E+1+h*y;g.push(F,A,k),g.push(A,z,k)}this.setIndex(g),this.setAttribute("position",new ke(_,3)),this.setAttribute("normal",new ke(L,3)),this.setAttribute("uv",new ke(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Mr=class i extends wn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let u=Math.min(o+l,Math.PI),h=0,d=[],x=new X,p=new X,g=[],_=[],L=[],m=[];for(let y=0;y<=n;y++){let E=[],F=y/n,A=o+F*l,z=t*Math.cos(A),k=Math.sqrt(t*t-z*z),M=0;y===0&&o===0?M=.5/e:y===n&&u===Math.PI&&(M=-.5/e);for(let C=0;C<=e;C++){let Z=C/e,q=s+Z*r;x.x=-k*Math.cos(q),x.y=z,x.z=k*Math.sin(q),_.push(x.x,x.y,x.z),p.copy(x).normalize(),L.push(p.x,p.y,p.z),m.push(Z+M,1-F),E.push(h++)}d.push(E)}for(let y=0;y<n;y++)for(let E=0;E<e;E++){let F=d[y][E+1],A=d[y][E],z=d[y+1][E],k=d[y+1][E+1];(y!==0||o>0)&&g.push(F,A,k),(y!==n-1||u<Math.PI)&&g.push(A,z,k)}this.setIndex(g),this.setAttribute("position",new ke(_,3)),this.setAttribute("normal",new ke(L,3)),this.setAttribute("uv",new ke(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Kr=class i extends wn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let u=[],h=[],d=[],x=[],p=new X,g=new X,_=new X;for(let L=0;L<=n;L++){let m=o+L/n*l;for(let y=0;y<=s;y++){let E=y/s*r;g.x=(t+e*Math.cos(m))*Math.cos(E),g.y=(t+e*Math.cos(m))*Math.sin(E),g.z=e*Math.sin(m),h.push(g.x,g.y,g.z),p.x=t*Math.cos(E),p.y=t*Math.sin(E),_.subVectors(g,p).normalize(),d.push(_.x,_.y,_.z),x.push(y/s),x.push(L/n)}}for(let L=1;L<=n;L++)for(let m=1;m<=s;m++){let y=(s+1)*L+m-1,E=(s+1)*(L-1)+m-1,F=(s+1)*(L-1)+m,A=(s+1)*L+m;u.push(y,E,A),u.push(E,F,A)}this.setIndex(u),this.setAttribute("position",new ke(h,3)),this.setAttribute("normal",new ke(d,3)),this.setAttribute("uv",new ke(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var gs=class i extends wn{constructor(t=new el(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let l=new X,u=new X,h=new ce,d=new X,x=[],p=[],g=[],_=[];L(),this.setIndex(_),this.setAttribute("position",new ke(x,3)),this.setAttribute("normal",new ke(p,3)),this.setAttribute("uv",new ke(g,2));function L(){for(let F=0;F<e;F++)m(F);m(r===!1?e:0),E(),y()}function m(F){d=t.getPointAt(F/e,d);let A=o.normals[F],z=o.binormals[F];for(let k=0;k<=s;k++){let M=k/s*Math.PI*2,C=Math.sin(M),Z=-Math.cos(M);u.x=Z*A.x+C*z.x,u.y=Z*A.y+C*z.y,u.z=Z*A.z+C*z.z,u.normalize(),p.push(u.x,u.y,u.z),l.x=d.x+n*u.x,l.y=d.y+n*u.y,l.z=d.z+n*u.z,x.push(l.x,l.y,l.z)}}function y(){for(let F=1;F<=e;F++)for(let A=1;A<=s;A++){let z=(s+1)*(F-1)+(A-1),k=(s+1)*F+(A-1),M=(s+1)*F+A,C=(s+1)*(F-1)+A;_.push(z,k,C),_.push(k,M,C)}}function E(){for(let F=0;F<=e;F++)for(let A=0;A<=s;A++)h.x=F/e,h.y=A/s,g.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Qx[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ia(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(fm(s))s.isRenderTargetTexture?(Ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(fm(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function oi(i){let t={};for(let e=0;e<i.length;e++){let n=ia(i[e]);for(let s in n)t[s]=n[s]}return t}function fm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function t_(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Zd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:je.workingColorSpace}var r0={clone:ia,merge:oi},e_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,n_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zi=class extends Ws{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=e_,this.fragmentShader=n_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ia(t.uniforms),this.uniformsGroups=t_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Pe().setHex(s.value);break;case"v2":this.uniforms[n].value=new ce().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Sn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ue().fromArray(s.value);break;case"m4":this.uniforms[n].value=new nn().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},zc=class extends zi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},sn=class extends Ws{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wh,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Va=class extends Ws{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Gc=class extends Ws{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ca(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function fc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var br=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let u=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Vc=class extends br{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pd,endingEnd:pd}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,l=s[r],u=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case md:r=t,l=2*e-n;break;case gd:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(u===void 0)switch(this.getSettings_().endingEnd){case md:o=t,u=2*n-e;break;case gd:o=1,u=n+s[1]-s[0];break;default:o=t-1,u=e}let h=(n-e)*.5,d=this.valueSize;this._weightPrev=h/(e-l),this._weightNext=h/(u-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,u=t*l,h=u-l,d=this._offsetPrev,x=this._offsetNext,p=this._weightPrev,g=this._weightNext,_=(n-e)/(s-e),L=_*_,m=L*_,y=-p*m+2*p*L-p*_,E=(1+p)*m+(-1.5-2*p)*L+(-.5+p)*_+1,F=(-1-g)*m+(1.5+g)*L+.5*_,A=g*m-g*L;for(let z=0;z!==l;++z)r[z]=y*o[d+z]+E*o[h+z]+F*o[u+z]+A*o[x+z];return r}},Wc=class extends br{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,u=t*l,h=u-l,d=(n-e)/(s-e),x=1-d;for(let p=0;p!==l;++p)r[p]=o[h+p]*x+o[u+p]*d;return r}},Xc=class extends br{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},qc=class extends br{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,u=t*l,h=u-l,d=this.inTangents,x=this.outTangents;if(!d||!x){let _=(n-e)/(s-e),L=1-_;for(let m=0;m!==l;++m)r[m]=o[h+m]*L+o[u+m]*_;return r}let p=l*2,g=t-1;for(let _=0;_!==l;++_){let L=o[h+_],m=o[u+_],y=g*p+_*2,E=x[y],F=x[y+1],A=t*p+_*2,z=d[A],k=d[A+1],M=s_(n,e,E,z,s);r[_]=a0(M,L,F,k,m)}return r}};function a0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function i_(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function s_(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let l=a0(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let u=i_(r,t,e,n,s);if(Math.abs(u)<1e-10)break;r=Math.max(0,Math.min(1,r-l/u))}return r}var Di=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ca(e,this.TimeBufferType),this.values=Ca(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ca(t.times,Array),values:Ca(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),fc(t.settings)&&(n.settings={inTangents:Ca(t.settings.inTangents,Array),outTangents:Ca(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Xc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Vc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new qc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Go:e=this.InterpolantFactoryMethodDiscrete;break;case Tc:e=this.InterpolantFactoryMethodLinear;break;case gc:e=this.InterpolantFactoryMethodSmooth;break;case fd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ce("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Go;case this.InterpolantFactoryMethodLinear:return Tc;case this.InterpolantFactoryMethodSmooth:return gc;case this.InterpolantFactoryMethodBezier:return fd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;fc(this.settings)&&(pm(this.settings.inTangents,t),pm(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;fc(this.settings)&&(mm(this.settings.inTangents,t),mm(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ie("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ie("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==r;l++){let u=n[l];if(typeof u=="number"&&isNaN(u)){Ie("KeyframeTrack: Time is not a valid number.",this,l,u),t=!1;break}if(o!==null&&o>u){Ie("KeyframeTrack: Out of order keys.",this,l,u,o),t=!1;break}o=u}if(s!==void 0&&ux(s))for(let l=0,u=s.length;l!==u;++l){let h=s[l];if(isNaN(h)){Ie("KeyframeTrack: Value is not a valid number.",this,l,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===gc,r=t.length-1,o=1;for(let l=1;l<r;++l){let u=!1,h=t[l],d=t[l+1];if(h!==d&&(l!==1||h!==t[0]))if(s)u=!0;else{let x=l*n,p=x-n,g=x+n;for(let _=0;_!==n;++_){let L=e[x+_];if(L!==e[p+_]||L!==e[g+_]){u=!0;break}}}if(u){if(l!==o){t[o]=t[l];let x=l*n,p=o*n;for(let g=0;g!==n;++g)e[p+g]=e[x+g]}++o}}if(r>0){t[o]=t[r];for(let l=r*n,u=o*n,h=0;h!==n;++h)e[u+h]=e[l+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,fc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pm(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function mm(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Di.prototype.ValueTypeName="";Di.prototype.TimeBufferType=Float32Array;Di.prototype.ValueBufferType=Float32Array;Di.prototype.DefaultInterpolation=Tc;var Sr=class extends Di{constructor(t,e,n){super(t,e,n)}};Sr.prototype.ValueTypeName="bool";Sr.prototype.ValueBufferType=Array;Sr.prototype.DefaultInterpolation=Go;Sr.prototype.InterpolantFactoryMethodLinear=void 0;Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var Yc=class extends Di{constructor(t,e,n,s){super(t,e,n,s)}};Yc.prototype.ValueTypeName="color";var Zc=class extends Di{constructor(t,e,n,s){super(t,e,n,s)}};Zc.prototype.ValueTypeName="number";var Kc=class extends br{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,u=(n-e)/(s-e),h=t*l;for(let d=h+l;h!==d;h+=4)Ii.slerpFlat(r,0,o,h-l,o,h,u);return r}},il=class extends Di{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Kc(this.times,this.values,this.getValueSize(),t)}};il.prototype.ValueTypeName="quaternion";il.prototype.InterpolantFactoryMethodSmooth=void 0;var wr=class extends Di{constructor(t,e,n){super(t,e,n)}};wr.prototype.ValueTypeName="string";wr.prototype.ValueBufferType=Array;wr.prototype.DefaultInterpolation=Go;wr.prototype.InterpolantFactoryMethodLinear=void 0;wr.prototype.InterpolantFactoryMethodSmooth=void 0;var Jc=class extends Di{constructor(t,e,n,s){super(t,e,n,s)}};Jc.prototype.ValueTypeName="vector";var $c=class{constructor(t,e,n){let s=this,r=!1,o=0,l=0,u,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(d){l++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,l),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),u?u(d):d},this.setURLModifier=function(d){return u=d,this},this.addHandler=function(d,x){return h.push(d,x),this},this.removeHandler=function(d){let x=h.indexOf(d);return x!==-1&&h.splice(x,2),this},this.getHandler=function(d){for(let x=0,p=h.length;x<p;x+=2){let g=h[x],_=h[x+1];if(g.global&&(g.lastIndex=0),g.test(d))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},o0=new $c,jc=class{constructor(t){this.manager=t!==void 0?t:o0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};jc.DEFAULT_MATERIAL_NAME="__DEFAULT";var sl=class extends zn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Wa=class extends sl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},dd=new nn,gm=new X,xm=new X,Qc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=Si,this.map=null,this.mapPass=null,this.matrix=new nn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vr,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new Sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;gm.setFromMatrixPosition(t.matrixWorld),e.position.copy(gm),xm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xm),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){dd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(dd,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,l=s?s.w/r.y:1,u=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===Fa||t.reversedDepth?e.set(.5*o,0,0,.5*o+u,0,.5*l,0,.5*l+h,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+u,0,.5*l,0,.5*l+h,0,0,.5,.5,0,0,0,1),e.multiply(dd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},pc=new X,mc=new Ii,fs=new X,rl=class extends zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nn,this.projectionMatrix=new nn,this.projectionMatrixInverse=new nn,this.coordinateSystem=ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(pc,mc,fs),fs.x===1&&fs.y===1&&fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pc,mc,fs.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(pc,mc,fs),fs.x===1&&fs.y===1&&fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pc,mc,fs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},xr=new X,_m=new ce,ym=new ce,di=class extends rl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Oa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Bo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Oa*2*Math.atan(Math.tan(Bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xr.x,xr.y).multiplyScalar(-t/xr.z),xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xr.x,xr.y).multiplyScalar(-t/xr.z)}getViewSize(t,e){return this.getViewBounds(t,_m,ym),e.subVectors(ym,_m)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Bo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let u=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/u,e-=o.offsetY*n/h,s*=o.width/u,n*=o.height/h}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Jr=class extends rl{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,l=s+e,u=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,l-=d*this.view.offsetY,u=l-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xd=class extends Qc{constructor(){super(new Jr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xa=class extends sl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.target=new zn,this.shadow=new xd}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Pa=-90,Ia=1,qa=class extends zn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new di(Pa,Ia,t,e);s.layers=this.layers,this.add(s);let r=new di(Pa,Ia,t,e);r.layers=this.layers,this.add(r);let o=new di(Pa,Ia,t,e);o.layers=this.layers,this.add(o);let l=new di(Pa,Ia,t,e);l.layers=this.layers,this.add(l);let u=new di(Pa,Ia,t,e);u.layers=this.layers,this.add(u);let h=new di(Pa,Ia,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,l,u]=e;for(let h of e)this.remove(h);if(t===ki)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(t===Fa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,u,h,d]=this.children,x=t.getRenderTarget(),p=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let L=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=L,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(x,p,g),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},th=class extends di{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Kd="\\[\\]\\.:\\/",r_=new RegExp("["+Kd+"]","g"),Jd="[^"+Kd+"]",a_="[^"+Kd.replace("\\.","")+"]",o_=/((?:WC+[\/:])*)/.source.replace("WC",Jd),l_=/(WCOD+)?/.source.replace("WCOD",a_),c_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jd),h_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jd),u_=new RegExp("^"+o_+l_+c_+h_+"$"),d_=["material","materials","bones","map"],_d=class{constructor(t,e,n){let s=n||yn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},yn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(r_,"")}static parseTrackName(t){let e=u_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);d_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===e||l.uuid===e)return l;let u=n(l.children);if(u)return u}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){Ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===h){h=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){Ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;Ie("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}u=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(u=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yn.Composite=_d;yn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yn.prototype.GetterByBindingType=[yn.prototype._getValue_direct,yn.prototype._getValue_array,yn.prototype._getValue_arrayElement,yn.prototype._getValue_toArray];yn.prototype.SetterByBindingTypeAndVersioning=[[yn.prototype._setValue_direct,yn.prototype._setValue_direct_setNeedsUpdate,yn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yn.prototype._setValue_array,yn.prototype._setValue_array_setNeedsUpdate,yn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yn.prototype._setValue_arrayElement,yn.prototype._setValue_arrayElement_setNeedsUpdate,yn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yn.prototype._setValue_fromArray,yn.prototype._setValue_fromArray_setNeedsUpdate,yn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ab=new Float32Array(1);var vm=new nn,al=class{constructor(t,e,n=0,s=1/0){this.ray=new yr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ka,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ie("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return vm.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vm),this}intersectObject(t,e=!0,n=[]){return yd(t,this,n,e),n.sort(Mm),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)yd(t[s],this,n,e);return n.sort(Mm),n}};function Mm(i,t){return i.distance-t.distance}function yd(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,l=r.length;o<l;o++)yd(r[o],t,e,!0)}}var Ya=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ye(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ye(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var vd=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var ol=class extends ns{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function $d(i,t,e,n){let s=f_(n);switch(e){case Od:return i*t;case hh:return i*t/s.components*s.byteLength;case uh:return i*t/s.components*s.byteLength;case Ar:return i*t*2/s.components*s.byteLength;case dh:return i*t*2/s.components*s.byteLength;case Bd:return i*t*3/s.components*s.byteLength;case Fi:return i*t*4/s.components*s.byteLength;case fh:return i*t*4/s.components*s.byteLength;case dl:case fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case pl:case ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mh:case xh:return Math.max(i,16)*Math.max(t,8)/4;case ph:case gh:return Math.max(i,8)*Math.max(t,8)/2;case _h:case yh:case Mh:case bh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vh:case gl:case Sh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Eh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Th:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ah:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Rh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ch:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ph:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ih:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Lh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Nh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Dh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Fh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Uh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Oh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Bh:case kh:case Hh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case zh:case Gh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case xl:case Vh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function f_(i){switch(i){case Si:case Nd:return{byteLength:1,components:1};case $a:case Dd:case wi:return{byteLength:2,components:1};case lh:case ch:return{byteLength:2,components:4};case rs:case oh:case pi:return{byteLength:4,components:1};case Fd:case Ud:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:eh}}));typeof window<"u"&&(window.__THREE__?Ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=eh);function C0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function p_(i){let t=new WeakMap;function e(l,u){let h=l.array,d=l.usage,x=h.byteLength,p=i.createBuffer();i.bindBuffer(u,p),i.bufferData(u,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)l.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:x}}function n(l,u,h){let d=u.array,x=u.updateRanges;if(i.bindBuffer(h,l),x.length===0)i.bufferSubData(h,0,d);else{x.sort((g,_)=>g.start-_.start);let p=0;for(let g=1;g<x.length;g++){let _=x[p],L=x[g];L.start<=_.start+_.count+1?_.count=Math.max(_.count,L.start+L.count-_.start):(++p,x[p]=L)}x.length=p+1;for(let g=0,_=x.length;g<_;g++){let L=x[g];i.bufferSubData(h,L.start*d.BYTES_PER_ELEMENT,d,L.start,L.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let u=t.get(l);u&&(i.deleteBuffer(u.buffer),t.delete(l))}function o(l,u){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,u));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,u),h.version=l.version}}return{get:s,remove:r,update:o}}var m_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,g_=`#ifdef USE_ALPHAHASH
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
#endif`,x_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,__=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,y_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,v_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,M_=`#ifdef USE_AOMAP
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
#endif`,b_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,S_=`#ifdef USE_BATCHING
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
#endif`,w_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,E_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,T_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,A_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,R_=`#ifdef USE_IRIDESCENCE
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
#endif`,C_=`#ifdef USE_BUMPMAP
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
#endif`,P_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,I_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,L_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,N_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,D_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,F_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,U_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,O_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,B_=`#define PI 3.141592653589793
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
} // validated`,k_=`vec3 transformedNormal = objectNormal;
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
#endif`,H_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,G_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,V_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,W_="gl_FragColor = linearToOutputTexel( gl_FragColor );",X_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,q_=`#ifdef USE_ENVMAP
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
#endif`,Y_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Z_=`#ifdef USE_ENVMAP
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
#endif`,K_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,J_=`#ifdef USE_ENVMAP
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
#endif`,$_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,j_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Q_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ty=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ey=`#ifdef USE_GRADIENTMAP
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
}`,ny=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,iy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ry=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ay=`#ifdef USE_ENVMAP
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
#endif`,oy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ly=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,uy=`PhysicalMaterial material;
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
#endif`,dy=`uniform sampler2D dfgLUT;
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
}`,fy=`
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
#endif`,py=`#if defined( RE_IndirectDiffuse )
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
#endif`,my=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,xy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_y=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,My=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,by=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wy=`#if defined( USE_POINTS_UV )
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
#endif`,Ey=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ty=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ay=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ry=`#if defined( USE_MORPHCOLORS )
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
#endif`,Cy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Py=`#ifdef USE_MORPHTARGETS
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
#endif`,Iy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ly=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ny=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Oy=`#ifdef USE_NORMALMAP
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
#endif`,By=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ky=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ky=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$y=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qy=`float getShadowMask() {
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
}`,tv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ev=`#ifdef USE_SKINNING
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
#endif`,nv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,iv=`#ifdef USE_SKINNING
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
#endif`,sv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,av=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ov=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lv=`#ifdef USE_TRANSMISSION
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
#endif`,cv=`#ifdef USE_TRANSMISSION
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
#endif`,hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mv=`uniform sampler2D t2D;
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
}`,gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xv=`uniform float backgroundBlurriness;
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
}`,_v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vv=`#include <common>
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
}`,Mv=`#if DEPTH_PACKING == 3200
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
}`,bv=`#define DISTANCE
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
}`,Sv=`#define DISTANCE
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
}`,wv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ev=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tv=`uniform float scale;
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
}`,Av=`uniform vec3 diffuse;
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
}`,Rv=`#include <common>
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
}`,Cv=`uniform vec3 diffuse;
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
}`,Pv=`#define LAMBERT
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
}`,Iv=`#define LAMBERT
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
}`,Lv=`#define MATCAP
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
}`,Nv=`#define MATCAP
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
}`,Dv=`#define NORMAL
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
}`,Fv=`#define NORMAL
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
}`,Uv=`#define PHONG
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
}`,Ov=`#define PHONG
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
}`,Bv=`#define STANDARD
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
}`,kv=`#define STANDARD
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
}`,Hv=`#define TOON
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
}`,zv=`#define TOON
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
}`,Gv=`uniform float size;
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
}`,Vv=`uniform vec3 diffuse;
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
}`,Wv=`#include <common>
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
}`,Xv=`uniform vec3 color;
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
}`,qv=`uniform float rotation;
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
}`,Yv=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:m_,alphahash_pars_fragment:g_,alphamap_fragment:x_,alphamap_pars_fragment:__,alphatest_fragment:y_,alphatest_pars_fragment:v_,aomap_fragment:M_,aomap_pars_fragment:b_,batching_pars_vertex:S_,batching_vertex:w_,begin_vertex:E_,beginnormal_vertex:T_,bsdfs:A_,iridescence_fragment:R_,bumpmap_pars_fragment:C_,clipping_planes_fragment:P_,clipping_planes_pars_fragment:I_,clipping_planes_pars_vertex:L_,clipping_planes_vertex:N_,color_fragment:D_,color_pars_fragment:F_,color_pars_vertex:U_,color_vertex:O_,common:B_,defaultnormal_vertex:k_,displacementmap_pars_vertex:H_,displacementmap_vertex:z_,emissivemap_fragment:G_,emissivemap_pars_fragment:V_,colorspace_fragment:W_,colorspace_pars_fragment:X_,envmap_fragment:q_,envmap_common_pars_fragment:Y_,envmap_pars_fragment:Z_,envmap_pars_vertex:K_,envmap_physical_pars_fragment:ay,envmap_vertex:J_,fog_vertex:$_,fog_pars_vertex:j_,fog_fragment:Q_,fog_pars_fragment:ty,gradientmap_pars_fragment:ey,lightmap_pars_fragment:ny,lights_lambert_fragment:iy,lights_lambert_pars_fragment:sy,lights_pars_begin:ry,lights_toon_fragment:oy,lights_toon_pars_fragment:ly,lights_phong_fragment:cy,lights_phong_pars_fragment:hy,lights_physical_fragment:uy,lights_physical_pars_fragment:dy,lights_fragment_begin:fy,lights_fragment_maps:py,lights_fragment_end:my,lightprobes_pars_fragment:gy,logdepthbuf_fragment:xy,logdepthbuf_pars_fragment:_y,logdepthbuf_pars_vertex:yy,logdepthbuf_vertex:vy,map_fragment:My,map_pars_fragment:by,map_particle_fragment:Sy,map_particle_pars_fragment:wy,metalnessmap_fragment:Ey,metalnessmap_pars_fragment:Ty,morphinstance_vertex:Ay,morphcolor_vertex:Ry,morphnormal_vertex:Cy,morphtarget_pars_vertex:Py,morphtarget_vertex:Iy,normal_fragment_begin:Ly,normal_fragment_maps:Ny,normal_pars_fragment:Dy,normal_pars_vertex:Fy,normal_vertex:Uy,normalmap_pars_fragment:Oy,clearcoat_normal_fragment_begin:By,clearcoat_normal_fragment_maps:ky,clearcoat_pars_fragment:Hy,iridescence_pars_fragment:zy,opaque_fragment:Gy,packing:Vy,premultiplied_alpha_fragment:Wy,project_vertex:Xy,dithering_fragment:qy,dithering_pars_fragment:Yy,roughnessmap_fragment:Zy,roughnessmap_pars_fragment:Ky,shadowmap_pars_fragment:Jy,shadowmap_pars_vertex:$y,shadowmap_vertex:jy,shadowmask_pars_fragment:Qy,skinbase_vertex:tv,skinning_pars_vertex:ev,skinning_vertex:nv,skinnormal_vertex:iv,specularmap_fragment:sv,specularmap_pars_fragment:rv,tonemapping_fragment:av,tonemapping_pars_fragment:ov,transmission_fragment:lv,transmission_pars_fragment:cv,uv_pars_fragment:hv,uv_pars_vertex:uv,uv_vertex:dv,worldpos_vertex:fv,background_vert:pv,background_frag:mv,backgroundCube_vert:gv,backgroundCube_frag:xv,cube_vert:_v,cube_frag:yv,depth_vert:vv,depth_frag:Mv,distance_vert:bv,distance_frag:Sv,equirect_vert:wv,equirect_frag:Ev,linedashed_vert:Tv,linedashed_frag:Av,meshbasic_vert:Rv,meshbasic_frag:Cv,meshlambert_vert:Pv,meshlambert_frag:Iv,meshmatcap_vert:Lv,meshmatcap_frag:Nv,meshnormal_vert:Dv,meshnormal_frag:Fv,meshphong_vert:Uv,meshphong_frag:Ov,meshphysical_vert:Bv,meshphysical_frag:kv,meshtoon_vert:Hv,meshtoon_frag:zv,points_vert:Gv,points_frag:Vv,shadow_vert:Wv,shadow_frag:Xv,sprite_vert:qv,sprite_frag:Yv},ae={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},vs={basic:{uniforms:oi([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:oi([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Pe(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:oi([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:oi([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:oi([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:oi([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:oi([ae.points,ae.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:oi([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:oi([ae.common,ae.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:oi([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:oi([ae.sprite,ae.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:oi([ae.common,ae.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:oi([ae.lights,ae.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};vs.physical={uniforms:oi([vs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Xh={r:0,b:0,g:0},Zv=new nn,P0=new Ue;P0.set(-1,0,0,0,1,0,0,0,1);function Kv(i,t,e,n,s,r){let o=new Pe(0),l=s===!0?0:1,u,h,d=null,x=0,p=null;function g(E){let F=E.isScene===!0?E.background:null;if(F&&F.isTexture){let A=E.backgroundBlurriness>0;F=t.get(F,A)}return F}function _(E){let F=!1,A=g(E);A===null?m(o,l):A&&A.isColor&&(m(A,1),F=!0);let z=i.xr.getEnvironmentBlendMode();z==="additive"?e.buffers.color.setClear(0,0,0,1,r):z==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||F)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function L(E,F){let A=g(F);A&&A.isCubeTexture?(h===void 0&&(h=new be(new is(1,1,1),new zi({name:"BackgroundCubeMaterial",uniforms:ia(vs.backgroundCube.uniforms),vertexShader:vs.backgroundCube.vertexShader,fragmentShader:vs.backgroundCube.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(z,k,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=A,h.material.uniforms.backgroundBlurriness.value=F.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Zv.makeRotationFromEuler(F.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(P0),h.material.toneMapped=je.getTransfer(A.colorSpace)!==cn,(d!==A||x!==A.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=A,x=A.version,p=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(u===void 0&&(u=new be(new Ys(2,2),new zi({name:"BackgroundMaterial",uniforms:ia(vs.background.uniforms),vertexShader:vs.background.vertexShader,fragmentShader:vs.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(u)),u.material.uniforms.t2D.value=A,u.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,u.material.toneMapped=je.getTransfer(A.colorSpace)!==cn,A.matrixAutoUpdate===!0&&A.updateMatrix(),u.material.uniforms.uvTransform.value.copy(A.matrix),(d!==A||x!==A.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,d=A,x=A.version,p=i.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null))}function m(E,F){E.getRGB(Xh,Zd(i)),e.buffers.color.setClear(Xh.r,Xh.g,Xh.b,F,r)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,F=1){o.set(E),l=F,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,m(o,l)},render:_,addToRenderList:L,dispose:y}}function Jv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function l(tt,$,it,Y,ut){let pt=!1,ct=x(tt,Y,it,$);r!==ct&&(r=ct,h(r.object)),pt=g(tt,Y,it,ut),pt&&_(tt,Y,it,ut),ut!==null&&t.update(ut,i.ELEMENT_ARRAY_BUFFER),(pt||o)&&(o=!1,A(tt,$,it,Y),ut!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(ut).buffer))}function u(){return i.createVertexArray()}function h(tt){return i.bindVertexArray(tt)}function d(tt){return i.deleteVertexArray(tt)}function x(tt,$,it,Y){let ut=Y.wireframe===!0,pt=n[$.id];pt===void 0&&(pt={},n[$.id]=pt);let ct=tt.isInstancedMesh===!0?tt.id:0,Pt=pt[ct];Pt===void 0&&(Pt={},pt[ct]=Pt);let mt=Pt[it.id];mt===void 0&&(mt={},Pt[it.id]=mt);let bt=mt[ut];return bt===void 0&&(bt=p(u()),mt[ut]=bt),bt}function p(tt){let $=[],it=[],Y=[];for(let ut=0;ut<e;ut++)$[ut]=0,it[ut]=0,Y[ut]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:it,attributeDivisors:Y,object:tt,attributes:{},index:null}}function g(tt,$,it,Y){let ut=r.attributes,pt=$.attributes,ct=0,Pt=it.getAttributes();for(let mt in Pt)if(Pt[mt].location>=0){let wt=ut[mt],se=pt[mt];if(se===void 0&&(mt==="instanceMatrix"&&tt.instanceMatrix&&(se=tt.instanceMatrix),mt==="instanceColor"&&tt.instanceColor&&(se=tt.instanceColor)),wt===void 0||wt.attribute!==se||se&&wt.data!==se.data)return!0;ct++}return r.attributesNum!==ct||r.index!==Y}function _(tt,$,it,Y){let ut={},pt=$.attributes,ct=0,Pt=it.getAttributes();for(let mt in Pt)if(Pt[mt].location>=0){let wt=pt[mt];wt===void 0&&(mt==="instanceMatrix"&&tt.instanceMatrix&&(wt=tt.instanceMatrix),mt==="instanceColor"&&tt.instanceColor&&(wt=tt.instanceColor));let se={};se.attribute=wt,wt&&wt.data&&(se.data=wt.data),ut[mt]=se,ct++}r.attributes=ut,r.attributesNum=ct,r.index=Y}function L(){let tt=r.newAttributes;for(let $=0,it=tt.length;$<it;$++)tt[$]=0}function m(tt){y(tt,0)}function y(tt,$){let it=r.newAttributes,Y=r.enabledAttributes,ut=r.attributeDivisors;it[tt]=1,Y[tt]===0&&(i.enableVertexAttribArray(tt),Y[tt]=1),ut[tt]!==$&&(i.vertexAttribDivisor(tt,$),ut[tt]=$)}function E(){let tt=r.newAttributes,$=r.enabledAttributes;for(let it=0,Y=$.length;it<Y;it++)$[it]!==tt[it]&&(i.disableVertexAttribArray(it),$[it]=0)}function F(tt,$,it,Y,ut,pt,ct){ct===!0?i.vertexAttribIPointer(tt,$,it,ut,pt):i.vertexAttribPointer(tt,$,it,Y,ut,pt)}function A(tt,$,it,Y){L();let ut=Y.attributes,pt=it.getAttributes(),ct=$.defaultAttributeValues;for(let Pt in pt){let mt=pt[Pt];if(mt.location>=0){let bt=ut[Pt];if(bt===void 0&&(Pt==="instanceMatrix"&&tt.instanceMatrix&&(bt=tt.instanceMatrix),Pt==="instanceColor"&&tt.instanceColor&&(bt=tt.instanceColor)),bt!==void 0){let wt=bt.normalized,se=bt.itemSize,we=t.get(bt);if(we===void 0)continue;let yt=we.buffer,Kt=we.type,Qt=we.bytesPerElement,le=Kt===i.INT||Kt===i.UNSIGNED_INT||bt.gpuType===oh;if(bt.isInterleavedBufferAttribute){let $t=bt.data,Ut=$t.isInterleavedBuffer===!0?$t.stride:$t.itemSize,jt=bt.offset;if($t.isInstancedInterleavedBuffer||$t.isInstancedBufferAttribute){for(let Ct=0;Ct<mt.locationSize;Ct++)y(mt.location+Ct,$t.meshPerAttribute);tt.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=$t.meshPerAttribute*$t.count)}else for(let Ct=0;Ct<mt.locationSize;Ct++)m(mt.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,yt);for(let Ct=0;Ct<mt.locationSize;Ct++)F(mt.location+Ct,se/mt.locationSize,Kt,wt,Ut*Qt,(jt+se/mt.locationSize*Ct)*Qt,le)}else{if(bt.isInstancedBufferAttribute){for(let $t=0;$t<mt.locationSize;$t++)y(mt.location+$t,bt.meshPerAttribute);tt.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let $t=0;$t<mt.locationSize;$t++)m(mt.location+$t);i.bindBuffer(i.ARRAY_BUFFER,yt);for(let $t=0;$t<mt.locationSize;$t++)F(mt.location+$t,se/mt.locationSize,Kt,wt,se*Qt,se/mt.locationSize*$t*Qt,le)}}else if(ct!==void 0){let wt=ct[Pt];if(wt!==void 0)switch(wt.length){case 2:i.vertexAttrib2fv(mt.location,wt);break;case 3:i.vertexAttrib3fv(mt.location,wt);break;case 4:i.vertexAttrib4fv(mt.location,wt);break;default:i.vertexAttrib1fv(mt.location,wt)}}}}E()}function z(){Z();for(let tt in n){let $=n[tt];for(let it in $){let Y=$[it];for(let ut in Y){let pt=Y[ut];for(let ct in pt)d(pt[ct].object),delete pt[ct];delete Y[ut]}}delete n[tt]}}function k(tt){if(n[tt.id]===void 0)return;let $=n[tt.id];for(let it in $){let Y=$[it];for(let ut in Y){let pt=Y[ut];for(let ct in pt)d(pt[ct].object),delete pt[ct];delete Y[ut]}}delete n[tt.id]}function M(tt){for(let $ in n){let it=n[$];for(let Y in it){let ut=it[Y];if(ut[tt.id]===void 0)continue;let pt=ut[tt.id];for(let ct in pt)d(pt[ct].object),delete pt[ct];delete ut[tt.id]}}}function C(tt){for(let $ in n){let it=n[$],Y=tt.isInstancedMesh===!0?tt.id:0,ut=it[Y];if(ut!==void 0){for(let pt in ut){let ct=ut[pt];for(let Pt in ct)d(ct[Pt].object),delete ct[Pt];delete ut[pt]}delete it[Y],Object.keys(it).length===0&&delete n[$]}}}function Z(){q(),o=!0,r!==s&&(r=s,h(r.object))}function q(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:Z,resetDefaultState:q,dispose:z,releaseStatesOfGeometry:k,releaseStatesOfObject:C,releaseStatesOfProgram:M,initAttributes:L,enableAttribute:m,disableUnusedAttributes:E}}function $v(i,t,e){let n;function s(u){n=u}function r(u,h){i.drawArrays(n,u,h),e.update(h,n,1)}function o(u,h,d){d!==0&&(i.drawArraysInstanced(n,u,h,d),e.update(h,n,d))}function l(u,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];e.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function jv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(M){return!(M!==Fi&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(M){let C=M===wi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==Si&&M!==pi&&!C&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function u(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",d=u(h);d!==h&&(Ce("WebGLRenderer:",h,"not supported, using",d,"instead."),h=d);let x=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&x===!1;e.reversedDepthBuffer===!0&&x===!1&&Ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&x===!0&&Ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),L=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),F=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),z=i.getParameter(i.MAX_SAMPLES),k=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:u,textureFormatReadable:o,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:p,reversedDepthBuffer:x,maxTextures:g,maxVertexTextures:_,maxTextureSize:L,maxCubemapSize:m,maxAttributes:y,maxVertexUniforms:E,maxVaryings:F,maxFragmentUniforms:A,maxSamples:z,samples:k}}function Qv(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ci,l=new Ue,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(x,p){let g=x.length!==0||p||n!==0||s;return s=p,n=x.length,g},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(x,p){e=d(x,p,0)},this.setState=function(x,p,g){let _=x.clippingPlanes,L=x.clipIntersection,m=x.clipShadows,y=i.get(x);if(!s||_===null||_.length===0||r&&!m)r?d(null):h();else{let E=r?0:n,F=E*4,A=y.clippingState||null;u.value=A,A=d(_,p,F,g);for(let z=0;z!==F;++z)A[z]=e[z];y.clippingState=A,this.numIntersection=L?this.numPlanes:0,this.numPlanes+=E}};function h(){u.value!==e&&(u.value=e,u.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(x,p,g,_){let L=x!==null?x.length:0,m=null;if(L!==0){if(m=u.value,_!==!0||m===null){let y=g+L*4,E=p.matrixWorldInverse;l.getNormalMatrix(E),(m===null||m.length<y)&&(m=new Float32Array(y));for(let F=0,A=g;F!==L;++F,A+=4)o.copy(x[F]).applyMatrix4(E,l),o.normal.toArray(m,A),m[A+3]=o.constant}u.value=m,u.needsUpdate=!0}return t.numPlanes=L,t.numIntersection=0,m}}var Ml=class extends ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new $o(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new is(5,5,5),r=new zi({name:"CubemapFromEquirect",uniforms:ia(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qn,blending:jr});r.uniforms.tEquirect.value=e;let o=new be(s,r),l=e.minFilter;return e.minFilter===Zs&&(e.minFilter=$n),new qa(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},l0=256,t1=3,e1=20,I0=256,L0=16,n1=3,i1=new X,s1=new Pe,Yh=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new qa(1,10,null),this._boxMesh=new be(new is(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:l=i1}=r,u=this._renderer;this._setSize(o);let h=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let x=u.autoClear,p=u.autoClearColor,g=u.autoClearDepth,_=u.autoClearStencil,L=t.background;u.autoClear=!0,u.autoClearColor=!0,u.autoClearDepth=!0,u.autoClearStencil=!0,L===null&&(t.background=u.getClearColor(s1));let m=new qa(n,s,d);return m.position.copy(l),m.update(u,t),u.autoClear=x,u.autoClearColor=p,u.autoClearDepth=g,u.autoClearStencil=_,t.background=L,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=u0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=h0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(l0,Wd(t))}_fromTexture(t,e){t.mapping===ea||t.mapping===Ja?this._setSize(t.image.length===0?l0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=c0(t,!1,!1),n=Math.log2(t)-t1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=c0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ea||t.mapping===Ja?(this._cubemapMaterial===null&&(this._cubemapMaterial=u0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=h0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=r1(),this._integrationMaterial=a1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/L0);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-n1)r.roughness.value=l,this._renderCube(t,o,this._integrationMaterial);else{let u=l>0?Math.log2(e)+.5*Math.log2(6/(I0*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=u,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=o1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function c0(i,t,e){return new Ml(i,{minFilter:Zs,generateMipmaps:t,type:wi,colorSpace:Vo,depthBuffer:e})}function bl(i,t,e){return new zi({name:i,uniforms:t,vertexShader:Ze.cube_vert,fragmentShader:e,side:Qn,blending:jr,depthTest:!1,depthWrite:!1})}function r1(){return bl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${I0}u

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
	`)}function a1(){return bl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:L0}},`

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
	`)}function o1(){return bl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${e1}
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
	`)}function h0(){return bl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function u0(){return bl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function l1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(p,g=!1){return p==null?null:g?o(p):r(p)}function r(p){if(p&&p.isTexture){let g=p.mapping;if(g===sh||g===rh)if(t.has(p)){let _=t.get(p).texture;return l(_,p.mapping)}else{let _=p.image;if(_&&_.height>0){let L=new Ml(_.height);return L.fromEquirectangularTexture(i,p),t.set(p,L),p.addEventListener("dispose",h),l(L.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let g=p.mapping,_=g===sh||g===rh,L=g===ea||g===Ja;if(_||L){let m=e.get(p),y=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==y)return n===null&&(n=new Yh(i)),m=_?n.fromEquirectangular(p,m):n.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),m.texture;if(m!==void 0)return m.texture;{let E=p.image;return _&&E&&E.height>0||L&&E&&u(E)?(n===null&&(n=new Yh(i)),m=_?n.fromEquirectangular(p):n.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),p.addEventListener("dispose",d),m.texture):null}}}return p}function l(p,g){return g===sh?p.mapping=ea:g===rh&&(p.mapping=Ja),p}function u(p){let g=0,_=6;for(let L=0;L<_;L++)p[L]!==void 0&&g++;return g===_}function h(p){let g=p.target;g.removeEventListener("dispose",h);let _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function d(p){let g=p.target;g.removeEventListener("dispose",d);let _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function x(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:x}}function c1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Oo("WebGLRenderer: "+n+" extension not supported."),s}}}function h1(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(_=>delete s[_]);function l(_){u(_.target)}function u(_){_.index!==null&&t.remove(_.index);for(let m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",l),delete s[_.id],o.unregister(_);let L=r.get(_);L&&(t.remove(L),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function h(_,L){return s[L.id]!==void 0||(L.addEventListener("dispose",l),s[L.id]=new WeakRef(L),o.register(L,L.id,L),e.memory.geometries++),L}function d(_){let L=_.attributes;for(let m in L)t.update(L[m],i.ARRAY_BUFFER)}function x(_){let L=_.index,m=_.attributes.position,y=0;if(m===void 0)return;let E=L!==null?L.array.length:m.array.length/3-1,F=m.count>=65535?Zo:Yo,A=new F(Math.ceil(E/3)*6,1),z=A.array;if(L!==null){let M=L.array;y=L.version;for(let C=0,Z=0;C<E;C+=3){let q=M[C+0],tt=M[C+1],$=M[C+2];z[Z++]=q,z[Z++]=tt,z[Z++]=tt,z[Z++]=$,z[Z++]=$,z[Z++]=q}}else{y=m.version;for(let M=0,C=0;M<E;M+=3){let Z=M+0,q=M+1,tt=M+2;z[C++]=Z,z[C++]=q,z[C++]=q,z[C++]=tt,z[C++]=tt,z[C++]=Z}}A.version=y;let k=r.get(_);k&&t.remove(k),r.set(_,A)}function p(_){let L=r.get(_);if(L){let m=_.index;m!==null&&L.version<m.version&&x(_)}else x(_);return r.get(_)}function g(){for(let _ in s){let L=s[_].deref();L!==void 0&&u(L)}}return{get:h,update:d,getWireframeAttribute:p,dispose:g}}function u1(i,t,e){let n;function s(x){n=x}let r,o;function l(x){r=x.type,o=x.bytesPerElement}function u(x,p){i.drawElements(n,p,r,x*o),e.update(p,n,1)}function h(x,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,x*o,g),e.update(p,n,g))}function d(x,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,x,0,g);let L=0;for(let m=0;m<g;m++)L+=p[m];e.update(L,n,1)}this.setMode=s,this.setIndex=l,this.render=u,this.renderInstances=h,this.renderMultiDraw=d}function d1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:Ie("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function f1(i,t,e){let n=new WeakMap,s=new Sn;function r(o,l,u){let h=o.morphTargetInfluences,d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,x=d!==void 0?d.length:0,p=n.get(l);if(p===void 0||p.count!==x){let Z=function(){M.dispose(),n.delete(l),l.removeEventListener("dispose",Z)};p!==void 0&&p.texture.dispose();let g=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,L=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],y=l.morphAttributes.normal||[],E=l.morphAttributes.color||[],F=0;g===!0&&(F=1),_===!0&&(F=2),L===!0&&(F=3);let A=l.attributes.position.count*F,z=1;A>t.maxTextureSize&&(z=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let k=new Float32Array(A*z*4*x),M=new qo(k,A,z,x);M.type=pi,M.needsUpdate=!0;let C=F*4;for(let q=0;q<x;q++){let tt=m[q],$=y[q],it=E[q],Y=A*z*4*q;for(let ut=0;ut<tt.count;ut++){let pt=ut*C;g===!0&&(s.fromBufferAttribute(tt,ut),k[Y+pt+0]=s.x,k[Y+pt+1]=s.y,k[Y+pt+2]=s.z,k[Y+pt+3]=0),_===!0&&(s.fromBufferAttribute($,ut),k[Y+pt+4]=s.x,k[Y+pt+5]=s.y,k[Y+pt+6]=s.z,k[Y+pt+7]=0),L===!0&&(s.fromBufferAttribute(it,ut),k[Y+pt+8]=s.x,k[Y+pt+9]=s.y,k[Y+pt+10]=s.z,k[Y+pt+11]=it.itemSize===4?s.w:1)}}p={count:x,texture:M,size:new ce(A,z)},n.set(l,p),l.addEventListener("dispose",Z)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let L=0;L<h.length;L++)g+=h[L];let _=l.morphTargetsRelative?1:1-g;u.getUniforms().setValue(i,"morphTargetBaseInfluence",_),u.getUniforms().setValue(i,"morphTargetInfluences",h)}u.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function p1(i,t,e,n,s){let r=new WeakMap;function o(h){let d=s.render.frame,x=h.geometry,p=t.get(h,x);if(r.get(p)!==d&&(t.update(p),r.set(p,d)),h.isInstancedMesh&&(h.hasEventListener("dispose",u)===!1&&h.addEventListener("dispose",u),r.get(h)!==d&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,d))),h.isSkinnedMesh){let g=h.skeleton;r.get(g)!==d&&(g.update(),r.set(g,d))}return p}function l(){r=new WeakMap}function u(h){let d=h.target;d.removeEventListener("dispose",u),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:o,dispose:l}}var m1={[Td]:"LINEAR_TONE_MAPPING",[Ad]:"REINHARD_TONE_MAPPING",[Rd]:"CINEON_TONE_MAPPING",[hl]:"ACES_FILMIC_TONE_MAPPING",[Pd]:"AGX_TONE_MAPPING",[Id]:"NEUTRAL_TONE_MAPPING",[Cd]:"CUSTOM_TONE_MAPPING"};function g1(i,t,e,n,s,r){let o=new ri(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,u=null,h=null,d=new wn;d.setAttribute("position",new ke([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new ke([0,2,0,0,2,0],2));let x=new zc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new be(d,x),g=new Jr(-1,1,1,-1,0,1),_=null,L=null,m=!1,y,E=null,F=[],A=!1;this.setSize=function(z,k){o.setSize(z,k),l!==null&&l.setSize(z,k),u!==null&&u.setSize(z,k);for(let M=0;M<F.length;M++){let C=F[M];C.setSize&&C.setSize(z,k)}},this.setEffects=function(z){F=z,A=F.length>0&&F[0].isRenderPass===!0;let k=o.width,M=o.height;F.length>0&&l===null&&(l=new ri(k,M,{type:wi,depthBuffer:!1,stencilBuffer:!1}),u=new ri(k,M,{type:wi,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&F.some(Z=>Z.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&h===null&&(h=new qs(k,M),r===!0&&(h.format=Ks,h.type=na)),o.dispose(),o.depthTexture=C?h:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let Z=0;Z<F.length;Z++){let q=F[Z];q.setSize&&q.setSize(k,M),C&&q.needsDepthTexture===!0&&q.setDepthTexture&&q.setDepthTexture(h)}},this.begin=function(z,k){if(m||z.toneMapping===_s&&F.length===0)return!1;if(E=k,k!==null){let M=k.width,C=k.height;(o.width!==M||o.height!==C)&&this.setSize(M,C)}return A===!1&&z.setRenderTarget(o),y=z.toneMapping,z.toneMapping=_s,!0},this.hasRenderPass=function(){return A},this.end=function(z,k){z.toneMapping=y,m=!0;let M=o,C=l;for(let Z=0;Z<F.length;Z++){let q=F[Z];q.enabled!==!1&&(q.render(z,C,M,k),q.needsSwap!==!1&&(M=C,C=C===l?u:l))}if(_!==z.outputColorSpace||L!==z.toneMapping){_=z.outputColorSpace,L=z.toneMapping,x.defines={},je.getTransfer(_)===cn&&(x.defines.SRGB_TRANSFER="");let Z=m1[L];Z&&(x.defines[Z]=""),x.needsUpdate=!0}x.uniforms.tDiffuse.value=M.texture,z.setRenderTarget(E),z.render(p,g),E=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),d.dispose(),x.dispose()}}var N0=new jn,D0=new qs(1,1),F0=new jo(1),U0=new qo,O0=new Cc,B0=new $o,d0=[],f0=[],p0=new Float32Array(16),m0=new Float32Array(9),g0=new Float32Array(4);function to(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=d0[s];if(r===void 0&&(r=new Float32Array(s),d0[s]=r),t!==0){n.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(r,l)}return r}function Vn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Wn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Kh(i,t){let e=f0[t];e===void 0&&(e=new Int32Array(t),f0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function x1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function _1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Vn(e,t))return;i.uniform2fv(this.addr,t),Wn(e,t)}}function y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Vn(e,t))return;i.uniform3fv(this.addr,t),Wn(e,t)}}function v1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Vn(e,t))return;i.uniform4fv(this.addr,t),Wn(e,t)}}function M1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Vn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Wn(e,t)}else{if(Vn(e,n))return;g0.set(n),i.uniformMatrix2fv(this.addr,!1,g0),Wn(e,n)}}function b1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Vn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Wn(e,t)}else{if(Vn(e,n))return;m0.set(n),i.uniformMatrix3fv(this.addr,!1,m0),Wn(e,n)}}function S1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Vn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Wn(e,t)}else{if(Vn(e,n))return;p0.set(n),i.uniformMatrix4fv(this.addr,!1,p0),Wn(e,n)}}function w1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function E1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Vn(e,t))return;i.uniform2iv(this.addr,t),Wn(e,t)}}function T1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Vn(e,t))return;i.uniform3iv(this.addr,t),Wn(e,t)}}function A1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Vn(e,t))return;i.uniform4iv(this.addr,t),Wn(e,t)}}function R1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function C1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Vn(e,t))return;i.uniform2uiv(this.addr,t),Wn(e,t)}}function P1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Vn(e,t))return;i.uniform3uiv(this.addr,t),Wn(e,t)}}function I1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Vn(e,t))return;i.uniform4uiv(this.addr,t),Wn(e,t)}}function Jh(i){return i.version===0&&(i.compareFunction=zd,i.needsUpdate=!0),i}function L1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Jh(D0):r=N0,e.setTexture2D(t||r,s)}function N1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||O0,s)}function D1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Jh(F0):r=B0,e.setTextureCube(t||r,s)}function F1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||U0,s)}function U1(i){switch(i){case 5126:return x1;case 35664:return _1;case 35665:return y1;case 35666:return v1;case 35674:return M1;case 35675:return b1;case 35676:return S1;case 5124:case 35670:return w1;case 35667:case 35671:return E1;case 35668:case 35672:return T1;case 35669:case 35673:return A1;case 5125:return R1;case 36294:return C1;case 36295:return P1;case 36296:return I1;case 35678:case 36198:case 36298:case 36306:case 35682:return L1;case 35679:case 36299:case 36307:return N1;case 35680:case 36300:case 36308:case 36293:return D1;case 36289:case 36303:case 36311:case 36292:return F1}}function O1(i,t){i.uniform1fv(this.addr,t)}function B1(i,t){let e=to(t,this.size,2);i.uniform2fv(this.addr,e)}function k1(i,t){let e=to(t,this.size,3);i.uniform3fv(this.addr,e)}function H1(i,t){let e=to(t,this.size,4);i.uniform4fv(this.addr,e)}function z1(i,t){let e=to(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function G1(i,t){let e=to(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function V1(i,t){let e=to(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function W1(i,t){i.uniform1iv(this.addr,t)}function X1(i,t){i.uniform2iv(this.addr,t)}function q1(i,t){i.uniform3iv(this.addr,t)}function Y1(i,t){i.uniform4iv(this.addr,t)}function Z1(i,t){i.uniform1uiv(this.addr,t)}function K1(i,t){i.uniform2uiv(this.addr,t)}function J1(i,t){i.uniform3uiv(this.addr,t)}function $1(i,t){i.uniform4uiv(this.addr,t)}function j1(i,t,e){let n=this.cache,s=t.length,r=Kh(e,s);Vn(n,r)||(i.uniform1iv(this.addr,r),Wn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Jh(D0):o=N0;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||o,r[l])}function Q1(i,t,e){let n=this.cache,s=t.length,r=Kh(e,s);Vn(n,r)||(i.uniform1iv(this.addr,r),Wn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||O0,r[o])}function tM(i,t,e){let n=this.cache,s=t.length,r=Kh(e,s);Vn(n,r)||(i.uniform1iv(this.addr,r),Wn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Jh(F0):o=B0;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||o,r[l])}function eM(i,t,e){let n=this.cache,s=t.length,r=Kh(e,s);Vn(n,r)||(i.uniform1iv(this.addr,r),Wn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||U0,r[o])}function nM(i){switch(i){case 5126:return O1;case 35664:return B1;case 35665:return k1;case 35666:return H1;case 35674:return z1;case 35675:return G1;case 35676:return V1;case 5124:case 35670:return W1;case 35667:case 35671:return X1;case 35668:case 35672:return q1;case 35669:case 35673:return Y1;case 5125:return Z1;case 36294:return K1;case 36295:return J1;case 36296:return $1;case 35678:case 36198:case 36298:case 36306:case 35682:return j1;case 35679:case 36299:case 36307:return Q1;case 35680:case 36300:case 36308:case 36293:return tM;case 36289:case 36303:case 36311:case 36292:return eM}}var tf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=U1(e.type)}},ef=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=nM(e.type)}},nf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},jd=/(\w+)(\])?(\[|\.)?/g;function x0(i,t){i.seq.push(t),i.map[t.id]=t}function iM(i,t,e){let n=i.name,s=n.length;for(jd.lastIndex=0;;){let r=jd.exec(n),o=jd.lastIndex,l=r[1],u=r[2]==="]",h=r[3];if(u&&(l=l|0),h===void 0||h==="["&&o+2===s){x0(e,h===void 0?new tf(l,i,t):new ef(l,i,t));break}else{let x=e.map[l];x===void 0&&(x=new nf(l),x0(e,x)),e=x}}}var Qa=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=t.getActiveUniform(e,o),u=t.getUniformLocation(e,l.name);iM(l,u,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let l=e[r],u=n[l.id];u.needsUpdate!==!1&&l.setValue(t,u.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function _0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var sM=37297,rM=0;function aM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}var y0=new Ue;function oM(i){je._getMatrix(y0,je.workingColorSpace,i);let t=`mat3( ${y0.elements.map(e=>e.toFixed(4))} )`;switch(je.getTransfer(i)){case Wo:return[t,"LinearTransferOETF"];case cn:return[t,"sRGBTransferOETF"];default:return Ce("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function v0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+aM(i.getShaderSource(t),l)}else return r}function lM(i,t){let e=oM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var cM={[Td]:"Linear",[Ad]:"Reinhard",[Rd]:"Cineon",[hl]:"ACESFilmic",[Pd]:"AgX",[Id]:"Neutral",[Cd]:"Custom"};function hM(i,t){let e=cM[t];return e===void 0?(Ce("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var qh=new X;function uM(){je.getLuminanceCoefficients(qh);let i=qh.x.toFixed(4),t=qh.y.toFixed(4),e=qh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vl).join(`
`)}function fM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function pM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function vl(i){return i!==""}function M0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function b0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var mM=/^[ \t]*#include +<([\w\d./]+)>/gm;function sf(i){return i.replace(mM,gM)}function gM(i,t){let e=Ze[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return sf(e)}var xM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function S0(i){return i.replace(xM,_M)}function _M(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function w0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var yM={[$r]:"SHADOWMAP_TYPE_PCF",[Za]:"SHADOWMAP_TYPE_VSM"};function vM(i){return yM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var MM={[Ja]:"ENVMAP_MODE_REFRACTION"};function bM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":MM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var SM={[Ed]:"ENVMAP_BLENDING_MULTIPLY",[Hm]:"ENVMAP_BLENDING_MIX",[zm]:"ENVMAP_BLENDING_ADD"};function wM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":SM[i.combine]||"ENVMAP_BLENDING_NONE"}function EM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,l=e.fragmentShader,u=vM(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=bM(e),x=wM(e),p=dM(e),g=fM(r),_=s.createProgram(),L,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(L=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(vl).join(`
`),L.length>0&&(L+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(vl).join(`
`),m.length>0&&(m+=`
`)):(L=[w0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vl).join(`
`),m=[w0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMap?"#define "+x:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_s?"#define TONE_MAPPING":"",e.toneMapping!==_s?Ze.tonemapping_pars_fragment:"",e.toneMapping!==_s?hM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,lM("linearToOutputTexel",e.outputColorSpace),uM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vl).join(`
`)),o=sf(o),o=M0(o,e),o=b0(o,e),l=sf(l),l=M0(l,e),l=b0(l,e),o=S0(o),l=S0(l),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,L=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+L,m=["#define varying in",e.glslVersion===_l?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_l?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let E=y+L+o,F=y+m+l,A=_0(s,s.VERTEX_SHADER,E),z=_0(s,s.FRAGMENT_SHADER,F);s.attachShader(_,A),s.attachShader(_,z),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function k(q){if(i.debug.checkShaderErrors){let tt=s.getProgramInfoLog(_)||"",$=s.getShaderInfoLog(A)||"",it=s.getShaderInfoLog(z)||"",Y=tt.trim(),ut=$.trim(),pt=it.trim(),ct=!0,Pt=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(ct=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,z);else{let mt=v0(s,A,"vertex"),bt=v0(s,z,"fragment");Ie("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+q.name+`
Material Type: `+q.type+`

Program Info Log: `+Y+`
`+mt+`
`+bt)}else Y!==""?Ce("WebGLProgram: Program Info Log:",Y):(ut===""||pt==="")&&(Pt=!1);Pt&&(q.diagnostics={runnable:ct,programLog:Y,vertexShader:{log:ut,prefix:L},fragmentShader:{log:pt,prefix:m}})}s.deleteShader(A),s.deleteShader(z),M=new Qa(s,_),C=pM(s,_)}let M;this.getUniforms=function(){return M===void 0&&k(this),M};let C;this.getAttributes=function(){return C===void 0&&k(this),C};let Z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Z===!1&&(Z=s.getProgramParameter(_,sM)),Z},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=rM++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=z,this}var TM=0,rf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new af(t),e.set(t,n)),n}},af=class{constructor(t){this.id=TM++,this.code=t,this.usedTimes=0}};function AM(i){return i===Ar||i===gl||i===xl}function RM(i,t,e,n,s,r){let o=new ka,l=new rf,u=new Set,h=[],d=new Map,x=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return u.add(M),M===0?"uv":`uv${M}`}function _(M,C,Z,q,tt,$){let it=q.fog,Y=tt.geometry,ut=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?q.environment:null,pt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,ct=t.get(M.envMap||ut,pt),Pt=p[M.type],mt=n.precision;M.precision!==null&&(mt=n.getMaxPrecision(M.precision),mt!==M.precision&&Ce("WebGLProgram.getParameters:",M.precision,"not supported, using",mt,"instead."));let bt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,wt=bt!==void 0?bt.length:0,se=0;Y.morphAttributes.position!==void 0&&(se=1),Y.morphAttributes.normal!==void 0&&(se=2),Y.morphAttributes.color!==void 0&&(se=3);let we,yt,Kt,Qt;if(Pt){let Zt=vs[Pt];we=Zt.vertexShader,yt=Zt.fragmentShader}else{we=M.vertexShader,yt=M.fragmentShader;let Zt=l.getVertexShaderStage(M),Rt=l.getFragmentShaderStage(M);l.update(M,Zt,Rt),Kt=Zt.id,Qt=Rt.id}let le=i.getRenderTarget(),$t=i.state.buffers.depth.getReversed(),Ut=tt.isInstancedMesh===!0,jt=tt.isBatchedMesh===!0,Ct=!!M.map,fe=!!M.matcap,Le=!!ct,xe=Le&&ct.isPMREMTexture===!0,ze=!!M.aoMap,We=!!M.lightMap,pn=!!M.bumpMap&&M.wireframe===!1,rn=!!M.normalMap,En=!!M.displacementMap,Tn=!!M.emissiveMap,hn=!!M.metalnessMap,Un=!!M.roughnessMap,kt=M.anisotropy>0,Q=M.clearcoat>0,Yn=M.diffuseRoughness>0,un=M.dispersion>0,mn=M.retroreflectivity>0,Yt=M.iridescence>0,xn=M.sheen>0,Ee=M.transmission>0,Re=kt&&!!M.anisotropyMap,R=Q&&!!M.clearcoatMap,S=Q&&!!M.clearcoatNormalMap,ot=Q&&!!M.clearcoatRoughnessMap,Ot=Yn&&!!M.diffuseRoughnessMap,ft=Yt&&!!M.iridescenceMap,Ft=Yt&&!!M.iridescenceThicknessMap,Gt=xn&&!!M.sheenColorMap,st=xn&&!!M.sheenRoughnessMap,Mt=!!M.specularMap,Vt=!!M.specularColorMap,K=!!M.specularIntensityMap,Et=Ee&&!!M.transmissionMap,vt=Ee&&!!M.thicknessMap,Wt=!!M.gradientMap,Bt=!!M.alphaMap,qt=M.alphaTest>0,re=!!M.alphaHash,Oe=!!M.extensions,Nt=_s;M.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Nt=i.toneMapping);let Se=xe?ct.isCompressedCubeTexture?ct.image[0].mipmaps:ct.mipmaps:null,Ge={shaderID:Pt,shaderType:M.type,shaderName:M.name,vertexShader:we,fragmentShader:yt,defines:M.defines,customVertexShaderID:Kt,customFragmentShaderID:Qt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:mt,batching:jt,batchingColor:jt&&tt._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&tt.instanceColor!==null,instancingMorph:Ut&&tt.morphTexture!==null,outputColorSpace:le===null?i.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:je.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Ct,matcap:fe,envMap:Le,envMapMode:Le&&ct.mapping,envMapPMREM:xe,envMapMaxLod:xe?Se.length-1:null,envMapSize:xe?Se[0].width:null,aoMap:ze,lightMap:We,bumpMap:pn,normalMap:rn,displacementMap:En,emissiveMap:Tn,normalMapObjectSpace:rn&&M.normalMapType===Wm,normalMapTangentSpace:rn&&M.normalMapType===Wh,packedNormalMap:rn&&M.normalMapType===Wh&&AM(M.normalMap.format),metalnessMap:hn,roughnessMap:Un,anisotropy:kt,anisotropyMap:Re,clearcoat:Q,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:ot,diffuseRoughness:Yn,diffuseRoughnessMap:Ot,dispersion:un,retroreflection:mn,iridescence:Yt,iridescenceMap:ft,iridescenceThicknessMap:Ft,sheen:xn,sheenColorMap:Gt,sheenRoughnessMap:st,specularMap:Mt,specularColorMap:Vt,specularIntensityMap:K,transmission:Ee,transmissionMap:Et,thicknessMap:vt,gradientMap:Wt,opaque:M.transparent===!1&&M.blending===Ka&&M.alphaToCoverage===!1,alphaMap:Bt,alphaTest:qt,alphaHash:re,combine:M.combine,mapUv:Ct&&g(M.map.channel),aoMapUv:ze&&g(M.aoMap.channel),lightMapUv:We&&g(M.lightMap.channel),bumpMapUv:pn&&g(M.bumpMap.channel),normalMapUv:rn&&g(M.normalMap.channel),displacementMapUv:En&&g(M.displacementMap.channel),emissiveMapUv:Tn&&g(M.emissiveMap.channel),metalnessMapUv:hn&&g(M.metalnessMap.channel),roughnessMapUv:Un&&g(M.roughnessMap.channel),anisotropyMapUv:Re&&g(M.anisotropyMap.channel),clearcoatMapUv:R&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:S&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&g(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ot&&g(M.diffuseRoughnessMap.channel),iridescenceMapUv:ft&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:st&&g(M.sheenRoughnessMap.channel),specularMapUv:Mt&&g(M.specularMap.channel),specularColorMapUv:Vt&&g(M.specularColorMap.channel),specularIntensityMapUv:K&&g(M.specularIntensityMap.channel),transmissionMapUv:Et&&g(M.transmissionMap.channel),thicknessMapUv:vt&&g(M.thicknessMap.channel),alphaMapUv:Bt&&g(M.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(rn||kt),vertexNormals:!!Y.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:tt.isPoints===!0&&!!Y.attributes.uv&&(Ct||Bt),fog:!!it,useFog:M.fog===!0,fogExp2:!!it&&it.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||Y.attributes.normal===void 0&&rn===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:x,reversedDepthBuffer:$t,skinning:tt.isSkinnedMesh===!0,hasPositionAttribute:Y.attributes.position!==void 0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:se,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:$.filter(Zt=>Zt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&Z.length>0,shadowMapType:i.shadowMap.type,toneMapping:Nt,decodeVideoTexture:Ct&&M.map.isVideoTexture===!0&&je.getTransfer(M.map.colorSpace)===cn,decodeVideoTextureEmissive:Tn&&M.emissiveMap.isVideoTexture===!0&&je.getTransfer(M.emissiveMap.colorSpace)===cn,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Gn,flipSided:M.side===Qn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Oe&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&M.extensions.multiDraw===!0||jt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ge.vertexUv1s=u.has(1),Ge.vertexUv2s=u.has(2),Ge.vertexUv3s=u.has(3),u.clear(),Ge}function L(M){let C=[];if(M.shaderID?C.push(M.shaderID):(C.push(M.customVertexShaderID),C.push(M.customFragmentShaderID)),M.defines!==void 0)for(let Z in M.defines)C.push(Z),C.push(M.defines[Z]);return M.isRawShaderMaterial===!1&&(m(C,M),y(C,M),C.push(i.outputColorSpace)),C.push(M.customProgramCacheKey),C.join()}function m(M,C){M.push(C.precision),M.push(C.outputColorSpace),M.push(C.envMapMode),M.push(C.envMapPMREM),M.push(C.envMapMaxLod),M.push(C.envMapSize),M.push(C.mapUv),M.push(C.alphaMapUv),M.push(C.lightMapUv),M.push(C.aoMapUv),M.push(C.bumpMapUv),M.push(C.normalMapUv),M.push(C.displacementMapUv),M.push(C.emissiveMapUv),M.push(C.metalnessMapUv),M.push(C.roughnessMapUv),M.push(C.anisotropyMapUv),M.push(C.clearcoatMapUv),M.push(C.clearcoatNormalMapUv),M.push(C.clearcoatRoughnessMapUv),M.push(C.diffuseRoughnessMapUv),M.push(C.iridescenceMapUv),M.push(C.iridescenceThicknessMapUv),M.push(C.sheenColorMapUv),M.push(C.sheenRoughnessMapUv),M.push(C.specularMapUv),M.push(C.specularColorMapUv),M.push(C.specularIntensityMapUv),M.push(C.transmissionMapUv),M.push(C.thicknessMapUv),M.push(C.combine),M.push(C.fogExp2),M.push(C.sizeAttenuation),M.push(C.morphTargetsCount),M.push(C.numSunLights),M.push(C.numDirLights),M.push(C.numPointLights),M.push(C.numSpotLights),M.push(C.numSpotLightMaps),M.push(C.numHemiLights),M.push(C.numRectAreaLights),M.push(C.numSunLightShadows),M.push(C.numDirLightShadows),M.push(C.numPointLightShadows),M.push(C.numSpotLightShadows),M.push(C.numSpotLightShadowsWithMaps),M.push(C.numLightProbes),M.push(C.numLightProbeGrids),M.push(C.shadowMapType),M.push(C.toneMapping),M.push(C.numClippingPlanes),M.push(C.numClipIntersection),M.push(C.depthPacking)}function y(M,C){o.disableAll(),C.instancing&&o.enable(0),C.instancingColor&&o.enable(1),C.instancingMorph&&o.enable(2),C.matcap&&o.enable(3),C.envMap&&o.enable(4),C.normalMapObjectSpace&&o.enable(5),C.normalMapTangentSpace&&o.enable(6),C.clearcoat&&o.enable(7),C.iridescence&&o.enable(8),C.alphaTest&&o.enable(9),C.vertexColors&&o.enable(10),C.vertexAlphas&&o.enable(11),C.vertexUv1s&&o.enable(12),C.vertexUv2s&&o.enable(13),C.vertexUv3s&&o.enable(14),C.vertexTangents&&o.enable(15),C.anisotropy&&o.enable(16),C.alphaHash&&o.enable(17),C.batching&&o.enable(18),C.dispersion&&o.enable(19),C.retroreflection&&o.enable(24),C.diffuseRoughness&&o.enable(25),C.batchingColor&&o.enable(20),C.gradientMap&&o.enable(21),C.packedNormalMap&&o.enable(22),C.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),C.fog&&o.enable(0),C.useFog&&o.enable(1),C.flatShading&&o.enable(2),C.logarithmicDepthBuffer&&o.enable(3),C.reversedDepthBuffer&&o.enable(4),C.skinning&&o.enable(5),C.morphTargets&&o.enable(6),C.morphNormals&&o.enable(7),C.morphColors&&o.enable(8),C.premultipliedAlpha&&o.enable(9),C.shadowMapEnabled&&o.enable(10),C.doubleSided&&o.enable(11),C.flipSided&&o.enable(12),C.useDepthPacking&&o.enable(13),C.dithering&&o.enable(14),C.transmission&&o.enable(15),C.sheen&&o.enable(16),C.opaque&&o.enable(17),C.pointsUvs&&o.enable(18),C.decodeVideoTexture&&o.enable(19),C.decodeVideoTextureEmissive&&o.enable(20),C.alphaToCoverage&&o.enable(21),C.numLightProbeGrids>0&&o.enable(22),C.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function E(M){let C=p[M.type],Z;if(C){let q=vs[C];Z=r0.clone(q.uniforms)}else Z=M.uniforms;return Z}function F(M,C){let Z=d.get(C);return Z!==void 0?++Z.usedTimes:(Z=new EM(i,C,M,s),h.push(Z),d.set(C,Z)),Z}function A(M){if(--M.usedTimes===0){let C=h.indexOf(M);h[C]=h[h.length-1],h.pop(),d.delete(M.cacheKey),M.destroy()}}function z(M){l.remove(M)}function k(){l.dispose()}return{getParameters:_,getProgramCacheKey:L,getUniforms:E,acquireProgram:F,releaseProgram:A,releaseShaderCache:z,programs:h,dispose:k}}function CM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,u){i.get(o)[l]=u}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function PM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function E0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function T0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(p){let g=0;return p.isInstancedMesh&&(g+=2),p.isSkinnedMesh&&(g+=1),g}function l(p,g,_,L,m,y){let E=i[t];return E===void 0?(E={id:p.id,object:p,geometry:g,material:_,materialVariant:o(p),groupOrder:L,renderOrder:p.renderOrder,z:m,group:y},i[t]=E):(E.id=p.id,E.object=p,E.geometry=g,E.material=_,E.materialVariant=o(p),E.groupOrder=L,E.renderOrder=p.renderOrder,E.z=m,E.group=y),t++,E}function u(p,g,_,L,m,y,E){E.reversedDepth===!0&&(m=-m);let F=l(p,g,_,L,m,y);_.transmission>0?n.push(F):_.transparent===!0?s.push(F):e.push(F)}function h(p,g,_,L,m,y){let E=l(p,g,_,L,m,y);_.transmission>0?n.unshift(E):_.transparent===!0?s.unshift(E):e.unshift(E)}function d(p,g){e.length>1&&e.sort(p||PM),n.length>1&&n.sort(g||E0),s.length>1&&s.sort(g||E0)}function x(){for(let p=t,g=i.length;p<g;p++){let _=i[p];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:u,unshift:h,finish:x,sort:d}}function IM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new T0,i.set(n,[o])):s>=r.length?(o=new T0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function LM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new Pe};break;case"SpotLight":e={position:new X,direction:new X,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":e={color:new Pe,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function NM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var DM=0;function FM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function UM(i){let t=new LM,e=NM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new X);let s=new X,r=new nn,o=new nn;function l(h){let d=0,x=0,p=0;for(let $=0;$<9;$++)n.probe[$].set(0,0,0);let g=0,_=0,L=0,m=0,y=0,E=0,F=0,A=0,z=0,k=0,M=0,C=0,Z=0,q=0;h.sort(FM);for(let $=0,it=h.length;$<it;$++){let Y=h[$],ut=Y.color,pt=Y.intensity,ct=Y.distance,Pt=null;if(Y.shadow&&Y.shadow.map&&(Y.shadow.map.texture.format===Ar?Pt=Y.shadow.map.texture:Pt=Y.shadow.map.depthTexture||Y.shadow.map.texture),Y.isAmbientLight)d+=ut.r*pt,x+=ut.g*pt,p+=ut.b*pt;else if(Y.isLightProbe){for(let mt=0;mt<9;mt++)n.probe[mt].addScaledVector(Y.sh.coefficients[mt],pt);q++}else if(Y.isSunLight){let mt=t.get(Y);if(mt.color.copy(Y.color).multiplyScalar(Y.intensity),Y.castShadow){let bt=Y.shadow,wt=e.get(Y);wt.shadowIntensity=bt.intensity,wt.shadowBias=bt.bias,wt.shadowNormalBias=bt.normalBias,wt.shadowRadius=bt.radius,wt.shadowMapSize.copy(bt.mapSize).multiply(bt.getFrameExtents()),n.sunShadow[_]=wt,n.sunShadowMap[_]=Pt;let se=bt.getViewportCount();for(let we=0;we<se;we++)n.sunShadowMatrix[L+we]=bt.getMatrix(we),n.sunShadowCascade[L+we]=bt._cascadeData[we];L+=se,_++}n.sun[g]=mt,g++}else if(Y.isDirectionalLight){let mt=t.get(Y);if(mt.color.copy(Y.color).multiplyScalar(Y.intensity),Y.castShadow){let bt=Y.shadow,wt=e.get(Y);wt.shadowIntensity=bt.intensity,wt.shadowBias=bt.bias,wt.shadowNormalBias=bt.normalBias,wt.shadowRadius=bt.radius,wt.shadowMapSize=bt.mapSize,n.directionalShadow[m]=wt,n.directionalShadowMap[m]=Pt,n.directionalShadowMatrix[m]=Y.shadow.matrix,z++}n.directional[m]=mt,m++}else if(Y.isSpotLight){let mt=t.get(Y);mt.position.setFromMatrixPosition(Y.matrixWorld),mt.color.copy(ut).multiplyScalar(pt),mt.distance=ct,mt.coneCos=Math.cos(Y.angle),mt.penumbraCos=Math.cos(Y.angle*(1-Y.penumbra)),mt.decay=Y.decay,n.spot[E]=mt;let bt=Y.shadow;if(Y.map&&(n.spotLightMap[C]=Y.map,C++,bt.updateMatrices(Y),Y.castShadow&&Z++),n.spotLightMatrix[E]=bt.matrix,Y.castShadow){let wt=e.get(Y);wt.shadowIntensity=bt.intensity,wt.shadowBias=bt.bias,wt.shadowNormalBias=bt.normalBias,wt.shadowRadius=bt.radius,wt.shadowMapSize=bt.mapSize,n.spotShadow[E]=wt,n.spotShadowMap[E]=Pt,M++}E++}else if(Y.isRectAreaLight){let mt=t.get(Y);mt.color.copy(ut).multiplyScalar(pt),mt.halfWidth.set(Y.width*.5,0,0),mt.halfHeight.set(0,Y.height*.5,0),n.rectArea[F]=mt,F++}else if(Y.isPointLight){let mt=t.get(Y);if(mt.color.copy(Y.color).multiplyScalar(Y.intensity),mt.distance=Y.distance,mt.decay=Y.decay,Y.castShadow){let bt=Y.shadow,wt=e.get(Y);wt.shadowIntensity=bt.intensity,wt.shadowBias=bt.bias,wt.shadowNormalBias=bt.normalBias,wt.shadowRadius=bt.radius,wt.shadowMapSize=bt.mapSize,wt.shadowCameraNear=bt.camera.near,wt.shadowCameraFar=bt.camera.far,n.pointShadow[y]=wt,n.pointShadowMap[y]=Pt,n.pointShadowMatrix[y]=Y.shadow.matrix,k++}n.point[y]=mt,y++}else if(Y.isHemisphereLight){let mt=t.get(Y);mt.skyColor.copy(Y.color).multiplyScalar(pt),mt.groundColor.copy(Y.groundColor).multiplyScalar(pt),n.hemi[A]=mt,A++}}F>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ae.LTC_FLOAT_1,n.rectAreaLTC2=ae.LTC_FLOAT_2):(n.rectAreaLTC1=ae.LTC_HALF_1,n.rectAreaLTC2=ae.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=x,n.ambient[2]=p;let tt=n.hash;(tt.sunLength!==g||tt.directionalLength!==m||tt.pointLength!==y||tt.spotLength!==E||tt.rectAreaLength!==F||tt.hemiLength!==A||tt.numSunShadows!==_||tt.numDirectionalShadows!==z||tt.numPointShadows!==k||tt.numSpotShadows!==M||tt.numSpotMaps!==C||tt.numLightProbes!==q)&&(n.sun.length=g,n.directional.length=m,n.spot.length=E,n.rectArea.length=F,n.point.length=y,n.hemi.length=A,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=L,n.sunShadowCascade.length=L,n.directionalShadow.length=z,n.directionalShadowMap.length=z,n.directionalShadowMatrix.length=z,n.pointShadow.length=k,n.pointShadowMap.length=k,n.pointShadowMatrix.length=k,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+C-Z,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=Z,n.numLightProbes=q,tt.sunLength=g,tt.directionalLength=m,tt.pointLength=y,tt.spotLength=E,tt.rectAreaLength=F,tt.hemiLength=A,tt.numSunShadows=_,tt.numDirectionalShadows=z,tt.numPointShadows=k,tt.numSpotShadows=M,tt.numSpotMaps=C,tt.numLightProbes=q,n.version=DM++)}function u(h,d){let x=0,p=0,g=0,_=0,L=0,m=0,y=d.matrixWorldInverse;for(let E=0,F=h.length;E<F;E++){let A=h[E];if(A.isSunLight){let z=n.sun[x];z.direction.setFromMatrixPosition(A.matrixWorld),z.direction.transformDirection(y),x++}else if(A.isDirectionalLight){let z=n.directional[p];z.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),z.direction.sub(s),z.direction.transformDirection(y),p++}else if(A.isSpotLight){let z=n.spot[_];z.position.setFromMatrixPosition(A.matrixWorld),z.position.applyMatrix4(y),z.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),z.direction.sub(s),z.direction.transformDirection(y),_++}else if(A.isRectAreaLight){let z=n.rectArea[L];z.position.setFromMatrixPosition(A.matrixWorld),z.position.applyMatrix4(y),o.identity(),r.copy(A.matrixWorld),r.premultiply(y),o.extractRotation(r),z.halfWidth.set(A.width*.5,0,0),z.halfHeight.set(0,A.height*.5,0),z.halfWidth.applyMatrix4(o),z.halfHeight.applyMatrix4(o),L++}else if(A.isPointLight){let z=n.point[g];z.position.setFromMatrixPosition(A.matrixWorld),z.position.applyMatrix4(y),g++}else if(A.isHemisphereLight){let z=n.hemi[m];z.direction.setFromMatrixPosition(A.matrixWorld),z.direction.transformDirection(y),m++}}}return{setup:l,setupView:u,state:n}}function A0(i){let t=new UM(i),e=[],n=[],s=[];function r(x){d.camera=x,e.length=0,n.length=0,s.length=0}function o(x){x.isLightProbeGrid?s.push(x):e.push(x)}function l(x){n.push(x)}function u(){t.setup(e),s.sort((x,p)=>x.priority-p.priority||x.id-p.id)}function h(x){t.setupView(e,x)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:u,setupLightsView:h,pushLight:o,pushShadow:l}}function OM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),l;return o===void 0?(l=new A0(i),t.set(s,[l])):r>=o.length?(l=new A0(i),o.push(l)):l=o[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var BM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kM=`uniform sampler2D shadow_pass;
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
}`,HM=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],zM=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],R0=new nn,yl=new X,Qd=new X;function GM(i,t,e){let n=new vr,s=new ce,r=new ce,o=new Sn,l=new Va,u=new Gc,h={},d=e.maxTextureSize,x={[xs]:Qn,[Qn]:xs,[Gn]:Gn},p=new zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:BM,fragmentShader:kM}),g=p.clone();g.defines.HORIZONTAL_PASS=1;let _=new wn;_.setAttribute("position",new fi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let L=new be(_,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$r;let y=this.type;this.render=function(k,M,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||k.length===0)return;this.type===nh&&(Ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$r);let Z=i.getRenderTarget(),q=i.getActiveCubeFace(),tt=i.getActiveMipmapLevel(),$=i.state;$.setBlending(jr),$.buffers.depth.getReversed()===!0?$.buffers.color.setClear(0,0,0,0):$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let it=y!==this.type;it&&M.traverse(function(Y){Y.material&&(Array.isArray(Y.material)?Y.material.forEach(ut=>ut.needsUpdate=!0):Y.material.needsUpdate=!0)});for(let Y=0,ut=k.length;Y<ut;Y++){let pt=k[Y],ct=pt.shadow;if(ct===void 0){Ce("WebGLShadowMap:",pt,"has no shadow.");continue}if(ct.autoUpdate===!1&&ct.needsUpdate===!1)continue;s.copy(ct.mapSize);let Pt=ct.getFrameExtents();s.multiply(Pt),r.copy(ct.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/Pt.x),s.x=r.x*Pt.x,ct.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/Pt.y),s.y=r.y*Pt.y,ct.mapSize.y=r.y));let mt=i.state.buffers.depth.getReversed();if(ct.camera._reversedDepth=mt,ct.map===null||it===!0){if(ct.map!==null&&(ct.map.depthTexture!==null&&(ct.map.depthTexture.dispose(),ct.map.depthTexture=null),ct.map.dispose()),this.type===Za){if(pt.isPointLight){Ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}ct.map=new ri(s.x,s.y,{format:Ar,type:wi,minFilter:$n,magFilter:$n,generateMipmaps:!1}),ct.map.texture.name=pt.name+".shadowMap",ct.map.depthTexture=new qs(s.x,s.y,pi),ct.map.depthTexture.name=pt.name+".shadowMapDepth",ct.map.depthTexture.format=zs,ct.map.depthTexture.compareFunction=null,ct.map.depthTexture.minFilter=In,ct.map.depthTexture.magFilter=In}else pt.isPointLight?(ct.map=new Ml(s.x),ct.map.depthTexture=new jo(s.x,rs)):(ct.map=new ri(s.x,s.y),ct.map.depthTexture=new qs(s.x,s.y,rs)),ct.map.depthTexture.name=pt.name+".shadowMap",ct.map.depthTexture.format=zs,this.type===$r?(ct.map.depthTexture.compareFunction=mt?Hd:kd,ct.map.depthTexture.minFilter=$n,ct.map.depthTexture.magFilter=$n):(ct.map.depthTexture.compareFunction=null,ct.map.depthTexture.minFilter=In,ct.map.depthTexture.magFilter=In);ct.camera.updateProjectionMatrix()}ct.map.isWebGLCubeRenderTarget!==!0&&(ct.map.width!==s.x||ct.map.height!==s.y)&&ct.map.setSize(s.x,s.y);let bt=ct.map.isWebGLCubeRenderTarget?6:ct.getViewportCount();pt.isPointLight!==!0&&ct.updateMatrices(pt,C);let wt=ct.camera.layers.mask&4294967294?ct.camera.layers:C.layers;for(let se=0;se<bt;se++){let we=ct.getCamera(se);if(pt.isPointLight){let yt=ct.camera,Kt=ct.matrix,Qt=pt.distance||yt.far;Qt!==yt.far&&(yt.far=Qt,yt.updateProjectionMatrix()),yl.setFromMatrixPosition(pt.matrixWorld),yt.position.copy(yl),Qd.copy(yt.position),Qd.add(HM[se]),yt.up.copy(zM[se]),yt.lookAt(Qd),yt.updateMatrixWorld(),Kt.makeTranslation(-yl.x,-yl.y,-yl.z),R0.multiplyMatrices(yt.projectionMatrix,yt.matrixWorldInverse),ct._frustum.setFromProjectionMatrix(R0,yt.coordinateSystem,yt.reversedDepth)}if(ct.map.isWebGLCubeRenderTarget)i.setRenderTarget(ct.map,se),i.clear();else{se===0&&(i.setRenderTarget(ct.map),i.clear());let yt=ct.getViewport(se);o.set(r.x*yt.x,r.y*yt.y,r.x*yt.z,r.y*yt.w),$.viewport(o)}n=ct.getFrustum(se),A(M,C,we,pt,wt,this.type)}ct.isPointLightShadow!==!0&&this.type===Za&&E(ct,C),ct.needsUpdate=!1}y=this.type,m.needsUpdate=!1,i.setRenderTarget(Z,q,tt)};function E(k,M){let C=t.update(L);p.defines.VSM_SAMPLES!==k.blurSamples&&(p.defines.VSM_SAMPLES=k.blurSamples,g.defines.VSM_SAMPLES=k.blurSamples,p.needsUpdate=!0,g.needsUpdate=!0),k.mapPass===null?k.mapPass=new ri(s.x,s.y,{format:Ar,type:wi}):(k.mapPass.width!==k.map.width||k.mapPass.height!==k.map.height)&&k.mapPass.setSize(k.map.width,k.map.height),p.uniforms.shadow_pass.value=k.map.depthTexture,p.uniforms.resolution.value.set(k.map.width,k.map.height),p.uniforms.radius.value=k.radius,i.setRenderTarget(k.mapPass),i.clear(),i.renderBufferDirect(M,null,C,p,L,null),g.uniforms.shadow_pass.value=k.mapPass.texture,g.uniforms.resolution.value.set(k.map.width,k.map.height),g.uniforms.radius.value=k.radius,i.setRenderTarget(k.map),i.clear(),i.renderBufferDirect(M,null,C,g,L,null)}function F(k,M,C,Z){let q=null,tt=C.isPointLight===!0?k.customDistanceMaterial:k.customDepthMaterial;if(tt!==void 0)q=tt;else if(q=C.isPointLight===!0?u:l,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let $=q.uuid,it=M.uuid,Y=h[$];Y===void 0&&(Y={},h[$]=Y);let ut=Y[it];ut===void 0&&(ut=q.clone(),Y[it]=ut,M.addEventListener("dispose",z)),q=ut}if(q.visible=M.visible,q.wireframe=M.wireframe,Z===Za?q.side=M.shadowSide!==null?M.shadowSide:M.side:q.side=M.shadowSide!==null?M.shadowSide:x[M.side],q.alphaMap=M.alphaMap,q.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,q.map=M.map,q.clipShadows=M.clipShadows,q.clippingPlanes=M.clippingPlanes,q.clipIntersection=M.clipIntersection,q.displacementMap=M.displacementMap,q.displacementScale=M.displacementScale,q.displacementBias=M.displacementBias,q.wireframeLinewidth=M.wireframeLinewidth,q.linewidth=M.linewidth,C.isPointLight===!0&&q.isMeshDistanceMaterial===!0){let $=i.properties.get(q);$.light=C}return q}function A(k,M,C,Z,q,tt){if(k.visible===!1)return;if(k.layers.test(q)&&(k.isMesh||k.isLine||k.isPoints)&&(k.castShadow||k.receiveShadow&&tt===Za)&&(!k.frustumCulled||k.intersectsFrustum(n))){k.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,k.matrixWorld);let Y=t.update(k),ut=k.material;if(Array.isArray(ut)){let pt=Y.groups;for(let ct=0,Pt=pt.length;ct<Pt;ct++){let mt=pt[ct],bt=ut[mt.materialIndex];if(bt&&bt.visible){let wt=F(k,bt,Z,tt);k.onBeforeShadow(i,k,M,C,Y,wt,mt),i.renderBufferDirect(C,null,Y,wt,k,mt),k.onAfterShadow(i,k,M,C,Y,wt,mt)}}}else if(ut.visible){let pt=F(k,ut,Z,tt);k.onBeforeShadow(i,k,M,C,Y,pt,null),i.renderBufferDirect(C,null,Y,pt,k,null),k.onAfterShadow(i,k,M,C,Y,pt,null)}}let it=k.children;for(let Y=0,ut=it.length;Y<ut;Y++)A(it[Y],M,C,Z,q,tt)}function z(k){k.target.removeEventListener("dispose",z);for(let C in h){let Z=h[C],q=k.target.uuid;q in Z&&(Z[q].dispose(),delete Z[q])}}}function VM(i,t){function e(){let K=!1,Et=new Sn,vt=null,Wt=new Sn(0,0,0,0);return{setMask:function(Bt){vt!==Bt&&!K&&(i.colorMask(Bt,Bt,Bt,Bt),vt=Bt)},setLocked:function(Bt){K=Bt},setClear:function(Bt,qt,re,Oe,Nt){Nt===!0&&(Bt*=Oe,qt*=Oe,re*=Oe),Et.set(Bt,qt,re,Oe),Wt.equals(Et)===!1&&(i.clearColor(Bt,qt,re,Oe),Wt.copy(Et))},reset:function(){K=!1,vt=null,Wt.set(-1,0,0,0)}}}function n(){let K=!1,Et=!1,vt=null,Wt=null,Bt=null;return{setReversed:function(qt){if(Et!==qt){let re=t.get("EXT_clip_control");qt?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT),Et=qt;let Oe=Bt;Bt=null,this.setClear(Oe)}},getReversed:function(){return Et},setTest:function(qt){qt?$t(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(qt){vt!==qt&&!K&&(i.depthMask(qt),vt=qt)},setFunc:function(qt){if(Et&&(qt=e0[qt]),Wt!==qt){switch(qt){case _c:i.depthFunc(i.NEVER);break;case yc:i.depthFunc(i.ALWAYS);break;case vc:i.depthFunc(i.LESS);break;case Na:i.depthFunc(i.LEQUAL);break;case Mc:i.depthFunc(i.EQUAL);break;case bc:i.depthFunc(i.GEQUAL);break;case Sc:i.depthFunc(i.GREATER);break;case wc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Wt=qt}},setLocked:function(qt){K=qt},setClear:function(qt){Bt!==qt&&(Bt=qt,Et&&(qt=1-qt),i.clearDepth(qt))},reset:function(){K=!1,vt=null,Wt=null,Bt=null,Et=!1}}}function s(){let K=!1,Et=null,vt=null,Wt=null,Bt=null,qt=null,re=null,Oe=null,Nt=null;return{setTest:function(Se){K||(Se?$t(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(Se){Et!==Se&&!K&&(i.stencilMask(Se),Et=Se)},setFunc:function(Se,Ge,Zt){(vt!==Se||Wt!==Ge||Bt!==Zt)&&(i.stencilFunc(Se,Ge,Zt),vt=Se,Wt=Ge,Bt=Zt)},setOp:function(Se,Ge,Zt){(qt!==Se||re!==Ge||Oe!==Zt)&&(i.stencilOp(Se,Ge,Zt),qt=Se,re=Ge,Oe=Zt)},setLocked:function(Se){K=Se},setClear:function(Se){Nt!==Se&&(i.clearStencil(Se),Nt=Se)},reset:function(){K=!1,Et=null,vt=null,Wt=null,Bt=null,qt=null,re=null,Oe=null,Nt=null}}}let r=new e,o=new n,l=new s,u={},h=new WeakMap,d={},x={},p={},g=new WeakMap,_=[],L=null,m=!1,y=null,E=null,F=null,A=null,z=null,k=null,M=null,C=new Pe(0,0,0),Z=0,q=!1,tt=null,$=null,it=null,Y=null,ut=null,pt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ct=!1,Pt=0,mt=i.getParameter(i.VERSION);mt.indexOf("WebGL")!==-1?(Pt=parseFloat(/^WebGL (\d)/.exec(mt)[1]),ct=Pt>=1):mt.indexOf("OpenGL ES")!==-1&&(Pt=parseFloat(/^OpenGL ES (\d)/.exec(mt)[1]),ct=Pt>=2);let bt=null,wt={},se=i.getParameter(i.SCISSOR_BOX),we=i.getParameter(i.VIEWPORT),yt=new Sn().fromArray(se),Kt=new Sn().fromArray(we);function Qt(K,Et,vt,Wt){let Bt=new Uint8Array(4),qt=i.createTexture();i.bindTexture(K,qt),i.texParameteri(K,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(K,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let re=0;re<vt;re++)K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?i.texImage3D(Et,0,i.RGBA,1,1,Wt,0,i.RGBA,i.UNSIGNED_BYTE,Bt):i.texImage2D(Et+re,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Bt);return qt}let le={};le[i.TEXTURE_2D]=Qt(i.TEXTURE_2D,i.TEXTURE_2D,1),le[i.TEXTURE_CUBE_MAP]=Qt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[i.TEXTURE_2D_ARRAY]=Qt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),le[i.TEXTURE_3D]=Qt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),$t(i.DEPTH_TEST),o.setFunc(Na),pn(!1),rn(Md),$t(i.CULL_FACE),ze(jr);function $t(K){d[K]!==!0&&(i.enable(K),d[K]=!0)}function Ut(K){d[K]!==!1&&(i.disable(K),d[K]=!1)}function jt(K,Et){return p[K]!==Et?(i.bindFramebuffer(K,Et),p[K]=Et,K===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=Et),K===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=Et),!0):!1}function Ct(K,Et){let vt=_,Wt=!1;if(K){vt=g.get(Et),vt===void 0&&(vt=[],g.set(Et,vt));let Bt=K.textures;if(vt.length!==Bt.length||vt[0]!==i.COLOR_ATTACHMENT0){for(let qt=0,re=Bt.length;qt<re;qt++)vt[qt]=i.COLOR_ATTACHMENT0+qt;vt.length=Bt.length,Wt=!0}}else vt[0]!==i.BACK&&(vt[0]=i.BACK,Wt=!0);Wt&&i.drawBuffers(vt)}function fe(K){return L!==K?(i.useProgram(K),L=K,!0):!1}let Le={[Qr]:i.FUNC_ADD,[wm]:i.FUNC_SUBTRACT,[Em]:i.FUNC_REVERSE_SUBTRACT};Le[Tm]=i.MIN,Le[Am]=i.MAX;let xe={[Rm]:i.ZERO,[ta]:i.ONE,[Cm]:i.SRC_COLOR,[ll]:i.SRC_ALPHA,[Fm]:i.SRC_ALPHA_SATURATE,[Nm]:i.DST_COLOR,[Im]:i.DST_ALPHA,[Pm]:i.ONE_MINUS_SRC_COLOR,[cl]:i.ONE_MINUS_SRC_ALPHA,[Dm]:i.ONE_MINUS_DST_COLOR,[Lm]:i.ONE_MINUS_DST_ALPHA,[Um]:i.CONSTANT_COLOR,[Om]:i.ONE_MINUS_CONSTANT_COLOR,[Bm]:i.CONSTANT_ALPHA,[km]:i.ONE_MINUS_CONSTANT_ALPHA};function ze(K,Et,vt,Wt,Bt,qt,re,Oe,Nt,Se){if(K===jr){m===!0&&(Ut(i.BLEND),m=!1);return}if(m===!1&&($t(i.BLEND),m=!0),K!==ih){if(K!==y||Se!==q){if((E!==Qr||z!==Qr)&&(i.blendEquation(i.FUNC_ADD),E=Qr,z=Qr),Se)switch(K){case Ka:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bd:i.blendFunc(i.ONE,i.ONE);break;case Sd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ie("WebGLState: Invalid blending: ",K);break}else switch(K){case Ka:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bd:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Sd:Ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wd:Ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ie("WebGLState: Invalid blending: ",K);break}F=null,A=null,k=null,M=null,C.set(0,0,0),Z=0,y=K,q=Se}return}Bt=Bt||Et,qt=qt||vt,re=re||Wt,(Et!==E||Bt!==z)&&(i.blendEquationSeparate(Le[Et],Le[Bt]),E=Et,z=Bt),(vt!==F||Wt!==A||qt!==k||re!==M)&&(i.blendFuncSeparate(xe[vt],xe[Wt],xe[qt],xe[re]),F=vt,A=Wt,k=qt,M=re),(Oe.equals(C)===!1||Nt!==Z)&&(i.blendColor(Oe.r,Oe.g,Oe.b,Nt),C.copy(Oe),Z=Nt),y=K,q=!1}function We(K,Et){K.side===Gn?Ut(i.CULL_FACE):$t(i.CULL_FACE);let vt=K.side===Qn;Et&&(vt=!vt),pn(vt),K.blending===Ka&&K.transparent===!1?ze(jr):ze(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),o.setFunc(K.depthFunc),o.setTest(K.depthTest),o.setMask(K.depthWrite),r.setMask(K.colorWrite);let Wt=K.stencilWrite;l.setTest(Wt),Wt&&(l.setMask(K.stencilWriteMask),l.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),l.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),Tn(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?$t(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function pn(K){tt!==K&&(K?i.frontFace(i.CW):i.frontFace(i.CCW),tt=K)}function rn(K){K!==bm?($t(i.CULL_FACE),K!==$&&(K===Md?i.cullFace(i.BACK):K===Sm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),$=K}function En(K){K!==it&&(ct&&i.lineWidth(K),it=K)}function Tn(K,Et,vt){K?($t(i.POLYGON_OFFSET_FILL),(Y!==Et||ut!==vt)&&(Y=Et,ut=vt,o.getReversed()&&(Et=-Et,vt=-vt),i.polygonOffset(Et,vt))):Ut(i.POLYGON_OFFSET_FILL)}function hn(K){K?$t(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function Un(K){K===void 0&&(K=i.TEXTURE0+pt-1),bt!==K&&(i.activeTexture(K),bt=K)}function kt(K,Et,vt){vt===void 0&&(bt===null?vt=i.TEXTURE0+pt-1:vt=bt);let Wt=wt[vt];Wt===void 0&&(Wt={type:void 0,texture:void 0},wt[vt]=Wt),(Wt.type!==K||Wt.texture!==Et)&&(bt!==vt&&(i.activeTexture(vt),bt=vt),i.bindTexture(K,Et||le[K]),Wt.type=K,Wt.texture=Et)}function Q(){let K=wt[bt];K!==void 0&&K.type!==void 0&&(i.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function Yn(){try{i.compressedTexImage2D(...arguments)}catch(K){Ie("WebGLState:",K)}}function un(){try{i.compressedTexImage3D(...arguments)}catch(K){Ie("WebGLState:",K)}}function mn(){try{i.texSubImage2D(...arguments)}catch(K){Ie("WebGLState:",K)}}function Yt(){try{i.texSubImage3D(...arguments)}catch(K){Ie("WebGLState:",K)}}function xn(){try{i.compressedTexSubImage2D(...arguments)}catch(K){Ie("WebGLState:",K)}}function Ee(){try{i.compressedTexSubImage3D(...arguments)}catch(K){Ie("WebGLState:",K)}}function Re(){try{i.texStorage2D(...arguments)}catch(K){Ie("WebGLState:",K)}}function R(){try{i.texStorage3D(...arguments)}catch(K){Ie("WebGLState:",K)}}function S(){try{i.texImage2D(...arguments)}catch(K){Ie("WebGLState:",K)}}function ot(){try{i.texImage3D(...arguments)}catch(K){Ie("WebGLState:",K)}}function Ot(K){return x[K]!==void 0?x[K]:i.getParameter(K)}function ft(K,Et){x[K]!==Et&&(i.pixelStorei(K,Et),x[K]=Et)}function Ft(K){yt.equals(K)===!1&&(i.scissor(K.x,K.y,K.z,K.w),yt.copy(K))}function Gt(K){Kt.equals(K)===!1&&(i.viewport(K.x,K.y,K.z,K.w),Kt.copy(K))}function st(K,Et){let vt=h.get(Et);vt===void 0&&(vt=new WeakMap,h.set(Et,vt));let Wt=vt.get(K);Wt===void 0&&(Wt=i.getUniformBlockIndex(Et,K.name),i.uniformBlockBinding(Et,Wt,Wt),vt.set(K,Wt))}function Mt(K,Et,vt){let Bt=h.get(Et).get(K);u[Bt]!==vt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Bt,vt),u[Bt]=vt)}function Vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},x={},bt=null,wt={},p={},u={},g=new WeakMap,_=[],L=null,m=!1,y=null,E=null,F=null,A=null,z=null,k=null,M=null,C=new Pe(0,0,0),Z=0,q=!1,tt=null,$=null,it=null,Y=null,ut=null,yt.set(0,0,i.canvas.width,i.canvas.height),Kt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:$t,disable:Ut,bindFramebuffer:jt,drawBuffers:Ct,useProgram:fe,setBlending:ze,setMaterial:We,setFlipSided:pn,setCullFace:rn,setLineWidth:En,setPolygonOffset:Tn,setScissorTest:hn,activeTexture:Un,bindTexture:kt,unbindTexture:Q,compressedTexImage2D:Yn,compressedTexImage3D:un,texImage2D:S,texImage3D:ot,pixelStorei:ft,getParameter:Ot,updateUBOMapping:st,uniformBlockBinding:Mt,texStorage2D:Re,texStorage3D:R,texSubImage2D:mn,texSubImage3D:Yt,compressedTexSubImage2D:xn,compressedTexSubImage3D:Ee,scissor:Ft,viewport:Gt,reset:Vt}}function WM(i,t,e,n,s,r,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ce,d=new WeakMap,x=new Set,p,g=new WeakMap,_=new Set,L=new FinalizationRegistry(R=>_.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(R,S){return m?new OffscreenCanvas(R,S):Xo("canvas")}function E(R,S,ot){let Ot=1,ft=Re(R);if((ft.width>ot||ft.height>ot)&&(Ot=ot/Math.max(ft.width,ft.height)),Ot<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Ft=Math.floor(Ot*ft.width),Gt=Math.floor(Ot*ft.height);p===void 0&&(p=y(Ft,Gt));let st=S?y(Ft,Gt):p;return st.width=Ft,st.height=Gt,st.getContext("2d").drawImage(R,0,0,Ft,Gt),Ce("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+Ft+"x"+Gt+")."),st}else return"data"in R&&Ce("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),R;return R}function F(R){return R.generateMipmaps}function A(R){i.generateMipmap(R)}function z(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function k(R,S,ot,Ot,ft,Ft=!1){if(R!==null){if(i[R]!==void 0)return i[R];Ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Gt;Ot&&(Gt=t.get("EXT_texture_norm16"),Gt||Ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=S;if(S===i.RED&&(ot===i.FLOAT&&(st=i.R32F),ot===i.HALF_FLOAT&&(st=i.R16F),ot===i.UNSIGNED_BYTE&&(st=i.R8),ot===i.UNSIGNED_SHORT&&Gt&&(st=Gt.R16_EXT),ot===i.SHORT&&Gt&&(st=Gt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(ot===i.UNSIGNED_BYTE&&(st=i.R8UI),ot===i.UNSIGNED_SHORT&&(st=i.R16UI),ot===i.UNSIGNED_INT&&(st=i.R32UI),ot===i.BYTE&&(st=i.R8I),ot===i.SHORT&&(st=i.R16I),ot===i.INT&&(st=i.R32I)),S===i.RG&&(ot===i.FLOAT&&(st=i.RG32F),ot===i.HALF_FLOAT&&(st=i.RG16F),ot===i.UNSIGNED_BYTE&&(st=i.RG8),ot===i.UNSIGNED_SHORT&&Gt&&(st=Gt.RG16_EXT),ot===i.SHORT&&Gt&&(st=Gt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(ot===i.UNSIGNED_BYTE&&(st=i.RG8UI),ot===i.UNSIGNED_SHORT&&(st=i.RG16UI),ot===i.UNSIGNED_INT&&(st=i.RG32UI),ot===i.BYTE&&(st=i.RG8I),ot===i.SHORT&&(st=i.RG16I),ot===i.INT&&(st=i.RG32I)),S===i.RGB_INTEGER&&(ot===i.UNSIGNED_BYTE&&(st=i.RGB8UI),ot===i.UNSIGNED_SHORT&&(st=i.RGB16UI),ot===i.UNSIGNED_INT&&(st=i.RGB32UI),ot===i.BYTE&&(st=i.RGB8I),ot===i.SHORT&&(st=i.RGB16I),ot===i.INT&&(st=i.RGB32I)),S===i.RGBA_INTEGER&&(ot===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),ot===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),ot===i.UNSIGNED_INT&&(st=i.RGBA32UI),ot===i.BYTE&&(st=i.RGBA8I),ot===i.SHORT&&(st=i.RGBA16I),ot===i.INT&&(st=i.RGBA32I)),S===i.RGB&&(ot===i.UNSIGNED_SHORT&&Gt&&(st=Gt.RGB16_EXT),ot===i.SHORT&&Gt&&(st=Gt.RGB16_SNORM_EXT),ot===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),ot===i.UNSIGNED_INT_10F_11F_11F_REV&&(st=i.R11F_G11F_B10F)),S===i.RGBA){let Mt=Ft?Wo:je.getTransfer(ft);ot===i.FLOAT&&(st=i.RGBA32F),ot===i.HALF_FLOAT&&(st=i.RGBA16F),ot===i.UNSIGNED_BYTE&&(st=Mt===cn?i.SRGB8_ALPHA8:i.RGBA8),ot===i.UNSIGNED_SHORT&&Gt&&(st=Gt.RGBA16_EXT),ot===i.SHORT&&Gt&&(st=Gt.RGBA16_SNORM_EXT),ot===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),ot===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function M(R,S){let ot;return R?S===null||S===rs||S===na?ot=i.DEPTH24_STENCIL8:S===pi?ot=i.DEPTH32F_STENCIL8:S===$a&&(ot=i.DEPTH24_STENCIL8,Ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===rs||S===na?ot=i.DEPTH_COMPONENT24:S===pi?ot=i.DEPTH_COMPONENT32F:S===$a&&(ot=i.DEPTH_COMPONENT16),ot}function C(R,S){return F(R)===!0||R.isFramebufferTexture&&R.minFilter!==In&&R.minFilter!==$n?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function Z(R){let S=new WeakRef(R);n.get(R).__ref=S,_.add(S),L.register(R,S,S)}function q(R){let S=n.get(R).__ref;S!==void 0&&(_.delete(S),L.unregister(S))}function tt(R){it(R.target)}function $(R){Y(R.target)}function it(R){R.removeEventListener("dispose",tt),q(R),pt(R),R.isVideoTexture&&d.delete(R),R.isHTMLTexture&&x.delete(R)}function Y(R){R.removeEventListener("dispose",$),q(R),Pt(R)}function ut(){for(let R of _){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?Y(S):it(S))}_.clear(),x.clear()}function pt(R){let S=n.get(R);if(S.__webglInit===void 0)return;let ot=R.source,Ot=g.get(ot);if(Ot){let ft=Ot[S.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&ct(R),Object.keys(Ot).length===0&&g.delete(ot)}n.remove(R)}function ct(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let ot=R.source,Ot=g.get(ot);delete Ot[S.__cacheKey],o.memory.textures--}function Pt(R){let S=n.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let ot=R.depthTexture;if(ot&&ot.renderTarget===R&&it(ot),R.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(S.__webglFramebuffer[ft]))for(let Ft=0;Ft<S.__webglFramebuffer[ft].length;Ft++)i.deleteFramebuffer(S.__webglFramebuffer[ft][Ft]);else i.deleteFramebuffer(S.__webglFramebuffer[ft]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ft])}else{if(Array.isArray(S.__webglFramebuffer))for(let ft=0;ft<S.__webglFramebuffer.length;ft++)i.deleteFramebuffer(S.__webglFramebuffer[ft]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ft=0;ft<S.__webglColorRenderbuffer.length;ft++)S.__webglColorRenderbuffer[ft]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ft]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let Ot=R.textures;for(let ft=0,Ft=Ot.length;ft<Ft;ft++){let Gt=n.get(Ot[ft]);Gt.__webglTexture&&(i.deleteTexture(Gt.__webglTexture),o.memory.textures--),n.remove(Ot[ft])}n.remove(R)}let mt=0;function bt(){mt=0}function wt(){return mt}function se(R){mt=R}function we(){let R=mt;return R>=s.maxTextures&&Ce("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),mt+=1,R}function yt(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function Kt(R,S){let ot=n.get(R);if(R.isVideoTexture&&xn(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&ot.__version!==R.version){let Ot=R.image;if(Ot===null)Ce("WebGLRenderer: Texture marked for update but no image data found.");else if(Ot.complete===!1)Ce("WebGLRenderer: Texture marked for update but image is incomplete");else{We(ot,R,S);return}}else R.isExternalTexture&&(ot.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture,i.TEXTURE0+S)}function Qt(R,S){let ot=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&ot.__version!==R.version){We(ot,R,S);return}else R.isExternalTexture&&(ot.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,ot.__webglTexture,i.TEXTURE0+S)}function le(R,S){let ot=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&ot.__version!==R.version){We(ot,R,S);return}e.bindTexture(i.TEXTURE_3D,ot.__webglTexture,i.TEXTURE0+S)}function $t(R,S){let ot=n.get(R);if(R.version>0&&ot.__version!==R.version){pn(ot,R,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture,i.TEXTURE0+S)}let Ut={[Da]:i.REPEAT,[ps]:i.CLAMP_TO_EDGE,[Ec]:i.MIRRORED_REPEAT},jt={[In]:i.NEAREST,[Gm]:i.NEAREST_MIPMAP_NEAREST,[ul]:i.NEAREST_MIPMAP_LINEAR,[$n]:i.LINEAR,[ah]:i.LINEAR_MIPMAP_NEAREST,[Zs]:i.LINEAR_MIPMAP_LINEAR},Ct={[qm]:i.NEVER,[zd]:i.ALWAYS,[Ym]:i.LESS,[kd]:i.LEQUAL,[Zm]:i.EQUAL,[Hd]:i.GEQUAL,[Km]:i.GREATER,[Jm]:i.NOTEQUAL};function fe(R,S){if(S.type===pi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===$n||S.magFilter===ah||S.magFilter===ul||S.magFilter===Zs||S.minFilter===$n||S.minFilter===ah||S.minFilter===ul||S.minFilter===Zs)&&Ce("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Ut[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Ut[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Ut[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,jt[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,jt[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Ct[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===In||S.minFilter!==ul&&S.minFilter!==Zs||S.type===pi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let ot=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Le(R,S){let ot=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",tt),Z(S));let Ot=S.source,ft=g.get(Ot);ft===void 0&&(ft={},g.set(Ot,ft));let Ft=yt(S);if(Ft!==R.__cacheKey){ft[Ft]===void 0&&(ft[Ft]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ot=!0),ft[Ft].usedTimes++;let Gt=ft[R.__cacheKey];Gt!==void 0&&(ft[R.__cacheKey].usedTimes--,Gt.usedTimes===0&&ct(S)),R.__cacheKey=Ft,R.__webglTexture=ft[Ft].texture}return ot}function xe(R,S,ot){return Math.floor(Math.floor(R/ot)/S)}function ze(R,S,ot,Ot){let Ft=R.updateRanges;if(Ft.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,ot,Ot,S.data);else{Ft.sort((K,Et)=>K.start-Et.start);let Gt=0;for(let K=1;K<Ft.length;K++){let Et=Ft[Gt],vt=Ft[K],Wt=Et.start+Et.count,Bt=xe(vt.start,S.width,4),qt=xe(Et.start,S.width,4);vt.start<=Wt+1&&Bt===qt&&xe(vt.start+vt.count-1,S.width,4)===Bt?Et.count=Math.max(Et.count,vt.start+vt.count-Et.start):(++Gt,Ft[Gt]=vt)}Ft.length=Gt+1;let st=e.getParameter(i.UNPACK_ROW_LENGTH),Mt=e.getParameter(i.UNPACK_SKIP_PIXELS),Vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let K=0,Et=Ft.length;K<Et;K++){let vt=Ft[K],Wt=Math.floor(vt.start/4),Bt=Math.ceil(vt.count/4),qt=Wt%S.width,re=Math.floor(Wt/S.width),Oe=Bt,Nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,qt),e.pixelStorei(i.UNPACK_SKIP_ROWS,re),e.texSubImage2D(i.TEXTURE_2D,0,qt,re,Oe,Nt,ot,Ot,S.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,st),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Vt)}}function We(R,S,ot){let Ot=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Ot=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Ot=i.TEXTURE_3D);let ft=Le(R,S),Ft=S.source;e.bindTexture(Ot,R.__webglTexture,i.TEXTURE0+ot);let Gt=n.get(Ft);if(Ft.version!==Gt.__version||ft===!0){if(e.activeTexture(i.TEXTURE0+ot),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let Nt=je.getPrimaries(je.workingColorSpace),Se=S.colorSpace===Js?null:je.getPrimaries(S.colorSpace),Ge=S.colorSpace===Js||Nt===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let Mt=E(S.image,!1,s.maxTextureSize);Mt=Ee(S,Mt);let Vt=r.convert(S.format,S.colorSpace),K=r.convert(S.type),Et=k(S.internalFormat,Vt,K,S.normalized,S.colorSpace,S.isVideoTexture);fe(Ot,S);let vt,Wt=S.mipmaps,Bt=S.isVideoTexture!==!0,qt=Gt.__version===void 0||ft===!0,re=Ft.dataReady,Oe=C(S,Mt);if(S.isDepthTexture)Et=M(S.format===Ks,S.type),qt&&(Bt?e.texStorage2D(i.TEXTURE_2D,1,Et,Mt.width,Mt.height):e.texImage2D(i.TEXTURE_2D,0,Et,Mt.width,Mt.height,0,Vt,K,null));else if(S.isDataTexture)if(Wt.length>0){Bt&&qt&&e.texStorage2D(i.TEXTURE_2D,Oe,Et,Wt[0].width,Wt[0].height);for(let Nt=0,Se=Wt.length;Nt<Se;Nt++)vt=Wt[Nt],Bt?re&&e.texSubImage2D(i.TEXTURE_2D,Nt,0,0,vt.width,vt.height,Vt,K,vt.data):e.texImage2D(i.TEXTURE_2D,Nt,Et,vt.width,vt.height,0,Vt,K,vt.data);S.generateMipmaps=!1}else Bt?(qt&&e.texStorage2D(i.TEXTURE_2D,Oe,Et,Mt.width,Mt.height),re&&ze(S,Mt,Vt,K)):e.texImage2D(i.TEXTURE_2D,0,Et,Mt.width,Mt.height,0,Vt,K,Mt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Bt&&qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,Et,Wt[0].width,Wt[0].height,Mt.depth);for(let Nt=0,Se=Wt.length;Nt<Se;Nt++)if(vt=Wt[Nt],S.format!==Fi)if(Vt!==null)if(Bt){if(re)if(S.layerUpdates.size>0){let Ge=$d(vt.width,vt.height,S.format,S.type);for(let Zt of S.layerUpdates){let Rt=vt.data.subarray(Zt*Ge/vt.data.BYTES_PER_ELEMENT,(Zt+1)*Ge/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Nt,0,0,Zt,vt.width,vt.height,1,Vt,Rt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Nt,0,0,0,vt.width,vt.height,Mt.depth,Vt,vt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Nt,Et,vt.width,vt.height,Mt.depth,0,vt.data,0,0);else Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?re&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Nt,0,0,0,vt.width,vt.height,Mt.depth,Vt,K,vt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Nt,Et,vt.width,vt.height,Mt.depth,0,Vt,K,vt.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Bt&&qt&&e.texStorage2D(i.TEXTURE_2D,Oe,Et,Wt[0].width,Wt[0].height);for(let Nt=0,Se=Wt.length;Nt<Se;Nt++)vt=Wt[Nt],S.format!==Fi?Vt!==null?Bt?re&&e.compressedTexSubImage2D(i.TEXTURE_2D,Nt,0,0,vt.width,vt.height,Vt,vt.data):e.compressedTexImage2D(i.TEXTURE_2D,Nt,Et,vt.width,vt.height,0,vt.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?re&&e.texSubImage2D(i.TEXTURE_2D,Nt,0,0,vt.width,vt.height,Vt,K,vt.data):e.texImage2D(i.TEXTURE_2D,Nt,Et,vt.width,vt.height,0,Vt,K,vt.data)}else if(S.isDataArrayTexture)if(Bt){if(qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,Et,Mt.width,Mt.height,Mt.depth),re)if(S.layerUpdates.size>0){let Nt=$d(Mt.width,Mt.height,S.format,S.type);for(let Se of S.layerUpdates){let Ge=Mt.data.subarray(Se*Nt/Mt.data.BYTES_PER_ELEMENT,(Se+1)*Nt/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Se,Mt.width,Mt.height,1,Vt,K,Ge)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Vt,K,Mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Et,Mt.width,Mt.height,Mt.depth,0,Vt,K,Mt.data);else if(S.isData3DTexture)Bt?(qt&&e.texStorage3D(i.TEXTURE_3D,Oe,Et,Mt.width,Mt.height,Mt.depth),re&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Vt,K,Mt.data)):e.texImage3D(i.TEXTURE_3D,0,Et,Mt.width,Mt.height,Mt.depth,0,Vt,K,Mt.data);else if(S.isFramebufferTexture){if(qt)if(Bt)e.texStorage2D(i.TEXTURE_2D,Oe,Et,Mt.width,Mt.height);else{let Nt=Mt.width,Se=Mt.height;for(let Ge=0;Ge<Oe;Ge++)e.texImage2D(i.TEXTURE_2D,Ge,Et,Nt,Se,0,Vt,K,null),Nt>>=1,Se>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let Nt=i.canvas;if(Nt.hasAttribute("layoutsubtree")||Nt.setAttribute("layoutsubtree","true"),Mt.parentNode!==Nt){Nt.appendChild(Mt),x.add(S),Nt.onpaint=Se=>{let Ge=Se.changedElements;for(let Zt of x)Ge.includes(Zt.image)&&(Zt.needsUpdate=!0)},Nt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Mt);else{let Ge=i.RGBA,Zt=i.RGBA,Rt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ge,Zt,Rt,Mt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Wt.length>0){if(Bt&&qt){let Nt=Re(Wt[0]);e.texStorage2D(i.TEXTURE_2D,Oe,Et,Nt.width,Nt.height)}for(let Nt=0,Se=Wt.length;Nt<Se;Nt++)vt=Wt[Nt],Bt?re&&e.texSubImage2D(i.TEXTURE_2D,Nt,0,0,Vt,K,vt):e.texImage2D(i.TEXTURE_2D,Nt,Et,Vt,K,vt);S.generateMipmaps=!1}else if(Bt){if(qt){let Nt=Re(Mt);e.texStorage2D(i.TEXTURE_2D,Oe,Et,Nt.width,Nt.height)}re&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Vt,K,Mt)}else e.texImage2D(i.TEXTURE_2D,0,Et,Vt,K,Mt);F(S)&&S.mipmapsAutoUpdate===!0&&A(Ot),Gt.__version=Ft.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function pn(R,S,ot){if(S.image.length!==6)return;let Ot=Le(R,S),ft=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+ot);let Ft=n.get(ft);if(ft.version!==Ft.__version||Ot===!0){e.activeTexture(i.TEXTURE0+ot);let Gt=je.getPrimaries(je.workingColorSpace),st=S.colorSpace===Js?null:je.getPrimaries(S.colorSpace),Mt=S.colorSpace===Js||Gt===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let Vt=S.isCompressedTexture||S.image[0].isCompressedTexture,K=S.image[0]&&S.image[0].isDataTexture,Et=[];for(let Zt=0;Zt<6;Zt++)!Vt&&!K?Et[Zt]=E(S.image[Zt],!0,s.maxCubemapSize):Et[Zt]=K?S.image[Zt].image:S.image[Zt],Et[Zt]=Ee(S,Et[Zt]);let vt=Et[0],Wt=r.convert(S.format,S.colorSpace),Bt=r.convert(S.type),qt=k(S.internalFormat,Wt,Bt,S.normalized,S.colorSpace),re=S.isVideoTexture!==!0,Oe=Ft.__version===void 0||Ot===!0,Nt=ft.dataReady,Se=C(S,vt);fe(i.TEXTURE_CUBE_MAP,S);let Ge;if(S.isDepthTexture){if(qt=M(S.format===Ks,S.type),Oe)if(re)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,qt,vt.width,vt.height);else for(let Zt=0;Zt<6;Zt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,qt,vt.width,vt.height,0,Wt,Bt,null)}else if(Vt){re&&Oe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Se,qt,vt.width,vt.height);for(let Zt=0;Zt<6;Zt++){Ge=Et[Zt].mipmaps;for(let Rt=0;Rt<Ge.length;Rt++){let ye=Ge[Rt];S.format!==Fi?Wt!==null?re?Nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Rt,0,0,ye.width,ye.height,Wt,ye.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Rt,qt,ye.width,ye.height,0,ye.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):re?Nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Rt,0,0,ye.width,ye.height,Wt,Bt,ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Rt,qt,ye.width,ye.height,0,Wt,Bt,ye.data)}}}else{if(Ge=S.mipmaps,re&&Oe){Ge.length>0&&Se++;let Zt=Re(Et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Se,qt,Zt.width,Zt.height)}for(let Zt=0;Zt<6;Zt++)if(K){re?Nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,0,0,Et[Zt].width,Et[Zt].height,Wt,Bt,Et[Zt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,qt,Et[Zt].width,Et[Zt].height,0,Wt,Bt,Et[Zt].data);for(let Rt=0;Rt<Ge.length;Rt++){let Ke=Ge[Rt].image[Zt].image;re?Nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Rt+1,0,0,Ke.width,Ke.height,Wt,Bt,Ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Rt+1,qt,Ke.width,Ke.height,0,Wt,Bt,Ke.data)}}else{re?Nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,0,0,Wt,Bt,Et[Zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,qt,Wt,Bt,Et[Zt]);for(let Rt=0;Rt<Ge.length;Rt++){let ye=Ge[Rt];re?Nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Rt+1,0,0,Wt,Bt,ye.image[Zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Rt+1,qt,Wt,Bt,ye.image[Zt])}}}F(S)&&S.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),Ft.__version=ft.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function rn(R,S,ot,Ot,ft,Ft){let Gt=r.convert(ot.format,ot.colorSpace),st=r.convert(ot.type),Mt=k(ot.internalFormat,Gt,st,ot.normalized,ot.colorSpace),Vt=n.get(S),K=n.get(ot);if(K.__renderTarget=S,!Vt.__hasExternalTextures){let Et=Math.max(1,S.width>>Ft),vt=Math.max(1,S.height>>Ft);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,Ft,Mt,Et,vt,S.depth,0,Gt,st,null):e.texImage2D(ft,Ft,Mt,Et,vt,0,Gt,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Yt(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ot,ft,K.__webglTexture,0,mn(S)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ot,ft,K.__webglTexture,Ft),e.bindFramebuffer(i.FRAMEBUFFER,null)}function En(R,S,ot){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let Ot=S.depthTexture,ft=Ot&&Ot.isDepthTexture?Ot.type:null,Ft=M(S.stencilBuffer,ft),Gt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Yt(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mn(S),Ft,S.width,S.height):ot?i.renderbufferStorageMultisample(i.RENDERBUFFER,mn(S),Ft,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ft,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Gt,i.RENDERBUFFER,R)}else{let Ot=S.textures;for(let ft=0;ft<Ot.length;ft++){let Ft=Ot[ft],Gt=r.convert(Ft.format,Ft.colorSpace),st=r.convert(Ft.type),Mt=k(Ft.internalFormat,Gt,st,Ft.normalized,Ft.colorSpace);Yt(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mn(S),Mt,S.width,S.height):ot?i.renderbufferStorageMultisample(i.RENDERBUFFER,mn(S),Mt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Tn(R,S,ot){let Ot=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ft=n.get(S.depthTexture);ft.__renderTarget=S;let Ft=Ot?S.depthTexture.image[0]:S.depthTexture.image;(!ft.__webglTexture||Ft.width!==S.width||Ft.height!==S.height)&&(Ft.width=S.width,Ft.height=S.height,S.depthTexture.needsUpdate=!0),Ot?$t(S.depthTexture,0):Kt(S.depthTexture,0);let Gt=ft.__webglTexture,st=mn(S),Mt=Ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+ot:i.TEXTURE_2D,Vt=S.depthTexture.format===Ks?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===zs)Yt(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Vt,Mt,Gt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,Vt,Mt,Gt,0);else if(S.depthTexture.format===Ks)Yt(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Vt,Mt,Gt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,Vt,Mt,Gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function hn(R){let S=n.get(R),ot=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let Ot=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Ot){let ft=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Ot.removeEventListener("dispose",ft)};Ot.addEventListener("dispose",ft),S.__depthDisposeCallback=ft}S.__boundDepthTexture=Ot}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(ot)for(let Ot=0;Ot<6;Ot++)Tn(S.__webglFramebuffer[Ot],R,Ot);else R.texture.mipmaps.length>0?Tn(S.__webglFramebuffer[0],R,0):Tn(S.__webglFramebuffer,R,0);else if(ot){S.__webglDepthbuffer=[];for(let Ot=0;Ot<6;Ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Ot]),S.__webglDepthbuffer[Ot]===void 0)S.__webglDepthbuffer[Ot]=i.createRenderbuffer(),En(S.__webglDepthbuffer[Ot],R,!1);else{let ft=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ft=S.__webglDepthbuffer[Ot];i.bindRenderbuffer(i.RENDERBUFFER,Ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,Ft)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),En(S.__webglDepthbuffer,R,!1);else{let ft=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ft=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,Ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Un(R,S,ot){let Ot=n.get(R);S!==void 0&&rn(Ot.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ot!==void 0&&hn(R)}function kt(R){let S=R.texture,ot=n.get(R),Ot=n.get(S);R.addEventListener("dispose",$),Z(R);let ft=R.textures,Ft=R.isWebGLCubeRenderTarget===!0,Gt=ft.length>1;if(Gt||(Ot.__webglTexture===void 0&&(Ot.__webglTexture=i.createTexture()),Ot.__version=S.version,o.memory.textures++),Ft){ot.__webglFramebuffer=[];for(let st=0;st<6;st++)if(S.mipmaps.length>0){ot.__webglFramebuffer[st]=[];for(let Mt=0;Mt<S.mipmaps.length;Mt++)ot.__webglFramebuffer[st][Mt]=i.createFramebuffer()}else ot.__webglFramebuffer[st]=i.createFramebuffer()}else{if(S.mipmaps.length>0){ot.__webglFramebuffer=[];for(let st=0;st<S.mipmaps.length;st++)ot.__webglFramebuffer[st]=i.createFramebuffer()}else ot.__webglFramebuffer=i.createFramebuffer();if(Gt)for(let st=0,Mt=ft.length;st<Mt;st++){let Vt=n.get(ft[st]);Vt.__webglTexture===void 0&&(Vt.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&Yt(R)===!1){ot.__webglMultisampledFramebuffer=i.createFramebuffer(),ot.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let st=0;st<ft.length;st++){let Mt=ft[st];ot.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ot.__webglColorRenderbuffer[st]);let Vt=r.convert(Mt.format,Mt.colorSpace),K=r.convert(Mt.type),Et=k(Mt.internalFormat,Vt,K,Mt.normalized,Mt.colorSpace,R.isXRRenderTarget===!0),vt=mn(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,Et,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,ot.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(ot.__webglDepthRenderbuffer=i.createRenderbuffer(),En(ot.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ft){e.bindTexture(i.TEXTURE_CUBE_MAP,Ot.__webglTexture),fe(i.TEXTURE_CUBE_MAP,S);for(let st=0;st<6;st++)if(S.mipmaps.length>0)for(let Mt=0;Mt<S.mipmaps.length;Mt++)rn(ot.__webglFramebuffer[st][Mt],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Mt);else rn(ot.__webglFramebuffer[st],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);F(S)?A(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(Gt){for(let st=0,Mt=ft.length;st<Mt;st++){let Vt=ft[st],K=n.get(Vt),Et=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Et=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Et,K.__webglTexture),fe(Et,Vt),rn(ot.__webglFramebuffer,R,Vt,i.COLOR_ATTACHMENT0+st,Et,0),F(Vt)&&A(Et)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(st=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,Ot.__webglTexture),fe(st,S),S.mipmaps.length>0)for(let Mt=0;Mt<S.mipmaps.length;Mt++)rn(ot.__webglFramebuffer[Mt],R,S,i.COLOR_ATTACHMENT0,st,Mt);else rn(ot.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,st,0);F(S)?A(st):S.mipmaps.length>0&&i.texParameteri(st,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&hn(R)}function Q(R){let S=R.textures;for(let ot=0,Ot=S.length;ot<Ot;ot++){let ft=S[ot];if(F(ft)&&ft.mipmapsAutoUpdate===!0){let Ft=z(R),Gt=n.get(ft).__webglTexture;e.bindTexture(Ft,Gt),A(Ft),e.unbindTexture()}}}let Yn=[];function un(R){if(R.samples>0){if(Yt(R)===!1){let S=R.textures,ot=R.width,Ot=R.height,ft=i.COLOR_BUFFER_BIT,Ft=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Gt=n.get(R),st=S.length>1;if(st)for(let Vt=0;Vt<S.length;Vt++)e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let Vt=0;Vt<S.length;Vt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Gt.__webglColorRenderbuffer[Vt]);let K=n.get(S[Vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,K,0)}i.blitFramebuffer(0,0,ot,Ot,0,0,ot,Ot,ft,i.NEAREST),u===!0&&(Yn.length=0,Yn.push(i.COLOR_ATTACHMENT0+Vt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Yn.push(Ft),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Yn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let Vt=0;Vt<S.length;Vt++){e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.RENDERBUFFER,Gt.__webglColorRenderbuffer[Vt]);let K=n.get(S[Vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.TEXTURE_2D,K,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&u){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function mn(R){return Math.min(s.maxSamples,R.samples)}function Yt(R){let S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function xn(R){let S=o.render.frame;d.get(R)!==S&&(d.set(R,S),R.update())}function Ee(R,S){let ot=R.colorSpace,Ot=R.format,ft=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||ot!==Vo&&ot!==Js&&(je.getTransfer(ot)===cn?(Ot!==Fi||ft!==Si)&&Ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ie("WebGLTextures: Unsupported texture color space:",ot)),S}function Re(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=we,this.resetTextureUnits=bt,this.getTextureUnits=wt,this.setTextureUnits=se,this.setTexture2D=Kt,this.setTexture2DArray=Qt,this.setTexture3D=le,this.setTextureCube=$t,this.rebindTextures=Un,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=un,this.setupDepthRenderbuffer=hn,this.setupFrameBufferTexture=rn,this.useMultisampledRTT=Yt,this.dispose=ut}function XM(i,t){function e(n,s=Js){let r,o=je.getTransfer(s);if(n===Si)return i.UNSIGNED_BYTE;if(n===lh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ch)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ud)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nd)return i.BYTE;if(n===Dd)return i.SHORT;if(n===$a)return i.UNSIGNED_SHORT;if(n===oh)return i.INT;if(n===rs)return i.UNSIGNED_INT;if(n===pi)return i.FLOAT;if(n===wi)return i.HALF_FLOAT;if(n===Od)return i.ALPHA;if(n===Bd)return i.RGB;if(n===Fi)return i.RGBA;if(n===zs)return i.DEPTH_COMPONENT;if(n===Ks)return i.DEPTH_STENCIL;if(n===hh)return i.RED;if(n===uh)return i.RED_INTEGER;if(n===Ar)return i.RG;if(n===dh)return i.RG_INTEGER;if(n===fh)return i.RGBA_INTEGER;if(n===dl||n===fl||n===pl||n===ml)if(o===cn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===dl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===dl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ml)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ph||n===mh||n===gh||n===xh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ph)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===mh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_h||n===yh||n===vh||n===Mh||n===bh||n===gl||n===Sh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_h||n===yh)return o===cn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vh)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Mh)return r.COMPRESSED_R11_EAC;if(n===bh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===gl)return r.COMPRESSED_RG11_EAC;if(n===Sh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wh||n===Eh||n===Th||n===Ah||n===Rh||n===Ch||n===Ph||n===Ih||n===Lh||n===Nh||n===Dh||n===Fh||n===Uh||n===Oh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wh)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Eh)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Th)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ah)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rh)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ch)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ph)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ih)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lh)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nh)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dh)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fh)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uh)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Oh)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bh||n===kh||n===Hh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Bh)return o===cn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zh||n===Gh||n===xl||n===Vh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===zh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Gh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===na?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var qM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,YM=`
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

}`,of=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Qo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new zi({vertexShader:qM,fragmentShader:YM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new Ys(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lf=class extends ns{constructor(t,e){super();let n=this,s=null,r=1,o=null,l="local-floor",u=1,h=null,d=null,x=null,p=null,g=null,_=null,L=typeof XRWebGLBinding<"u",m=new of,y={},E=e.getContextAttributes(),F=null,A=null,z=[],k=[],M=new ce,C=null,Z=null,q=new di;q.viewport=new Sn;let tt=new di;tt.viewport=new Sn;let $=[q,tt],it=new th,Y=null,ut=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(yt){let Kt=z[yt];return Kt===void 0&&(Kt=new Ha,z[yt]=Kt),Kt.getTargetRaySpace()},this.getControllerGrip=function(yt){let Kt=z[yt];return Kt===void 0&&(Kt=new Ha,z[yt]=Kt),Kt.getGripSpace()},this.getHand=function(yt){let Kt=z[yt];return Kt===void 0&&(Kt=new Ha,z[yt]=Kt),Kt.getHandSpace()};function pt(yt){let Kt=k.indexOf(yt.inputSource);if(Kt===-1)return;let Qt=z[Kt];Qt!==void 0&&(Qt.update(yt.inputSource,yt.frame,h||o),Qt.dispatchEvent({type:yt.type,data:yt.inputSource}))}function ct(){s.removeEventListener("select",pt),s.removeEventListener("selectstart",pt),s.removeEventListener("selectend",pt),s.removeEventListener("squeeze",pt),s.removeEventListener("squeezestart",pt),s.removeEventListener("squeezeend",pt),s.removeEventListener("end",ct),s.removeEventListener("inputsourceschange",Pt);for(let yt=0;yt<z.length;yt++){let Kt=k[yt];Kt!==null&&(k[yt]=null,z[yt].disconnect(Kt))}Y=null,ut=null,m.reset();for(let yt in y)delete y[yt];if(t.setRenderTarget(F),g=null,p=null,x=null,s=null,A=null,we.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(M.width,M.height,!1),Z!==null){let yt=Z.camera;yt.fov=Z.fov,yt.zoom=Z.zoom,yt.updateProjectionMatrix(),Z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(yt){r=yt,n.isPresenting===!0&&Ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(yt){l=yt,n.isPresenting===!0&&Ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(yt){h=yt},this.getBaseLayer=function(){return p!==null?p:g},this.getBinding=function(){return x===null&&L&&(x=new XRWebGLBinding(s,e)),x},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(yt){if(s=yt,s!==null){if(F=t.getRenderTarget(),s.addEventListener("select",pt),s.addEventListener("selectstart",pt),s.addEventListener("selectend",pt),s.addEventListener("squeeze",pt),s.addEventListener("squeezestart",pt),s.addEventListener("squeezeend",pt),s.addEventListener("end",ct),s.addEventListener("inputsourceschange",Pt),E.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(M),L&&"createProjectionLayer"in XRWebGLBinding.prototype){let Qt=null,le=null,$t=null;E.depth&&($t=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Qt=E.stencil?Ks:zs,le=E.stencil?na:rs);let Ut={colorFormat:e.RGBA8,depthFormat:$t,scaleFactor:r};x=this.getBinding(),p=x.createProjectionLayer(Ut),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),A=new ri(p.textureWidth,p.textureHeight,{format:Fi,type:Si,depthTexture:new qs(p.textureWidth,p.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,Qt),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Qt={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,Qt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),A=new ri(g.framebufferWidth,g.framebufferHeight,{format:Fi,type:Si,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(u),h=null,o=await s.requestReferenceSpace(l),we.setContext(s),we.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Pt(yt){for(let Kt=0;Kt<yt.removed.length;Kt++){let Qt=yt.removed[Kt],le=k.indexOf(Qt);le>=0&&(k[le]=null,z[le].disconnect(Qt))}for(let Kt=0;Kt<yt.added.length;Kt++){let Qt=yt.added[Kt],le=k.indexOf(Qt);if(le===-1){for(let Ut=0;Ut<z.length;Ut++)if(Ut>=k.length){k.push(Qt),le=Ut;break}else if(k[Ut]===null){k[Ut]=Qt,le=Ut;break}if(le===-1)break}let $t=z[le];$t&&$t.connect(Qt)}}function mt(yt,Kt){Kt===null?yt.matrixWorld.copy(yt.matrix):yt.matrixWorld.multiplyMatrices(Kt.matrixWorld,yt.matrix),yt.matrixWorldInverse.copy(yt.matrixWorld).invert()}this.updateCamera=function(yt){if(s===null)return;let Kt=yt.near,Qt=yt.far;m.texture!==null&&(m.depthNear>0&&(Kt=m.depthNear),m.depthFar>0&&(Qt=m.depthFar)),it.near=tt.near=q.near=Kt,it.far=tt.far=q.far=Qt,(Y!==it.near||ut!==it.far)&&(s.updateRenderState({depthNear:it.near,depthFar:it.far}),Y=it.near,ut=it.far),it.layers.mask=yt.layers.mask|6,q.layers.mask=it.layers.mask&-5,tt.layers.mask=it.layers.mask&-3;let le=yt.parent,$t=it.cameras;mt(it,le);for(let Ut=0;Ut<$t.length;Ut++)mt($t[Ut],le);it.projectionMatrix.copy(q.projectionMatrix),it.projectionMatrixInverse.copy(q.projectionMatrixInverse),Z===null&&yt.isPerspectiveCamera&&(Z={camera:yt,fov:yt.fov,zoom:yt.zoom}),bt(yt,it,le)};function bt(yt,Kt,Qt){Qt===null?yt.matrix.copy(Kt.matrixWorld):(yt.matrix.copy(Qt.matrixWorld),yt.matrix.invert(),yt.matrix.multiply(Kt.matrixWorld)),yt.matrix.decompose(yt.position,yt.quaternion,yt.scale),yt.updateMatrixWorld(!0),yt.projectionMatrix.copy(Kt.projectionMatrix),yt.projectionMatrixInverse.copy(Kt.projectionMatrixInverse),yt.isPerspectiveCamera&&(yt.fov=Oa*2*Math.atan(1/yt.projectionMatrix.elements[5]),yt.zoom=1)}this.getCamera=function(){return it},this.getFoveation=function(){if(!(p===null&&g===null))return u},this.setFoveation=function(yt){u=yt,p!==null&&(p.fixedFoveation=yt),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=yt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(it)},this.getCameraTexture=function(yt){return y[yt]};let wt=null;function se(yt,Kt){if(d=Kt.getViewerPose(h||o),_=Kt,d!==null){let Qt=d.views;g!==null&&(t.setRenderTargetFramebuffer(A,g.framebuffer),t.setRenderTarget(A));let le=!1;Qt.length!==it.cameras.length&&(it.cameras.length=0,le=!0);for(let Ct=0;Ct<Qt.length;Ct++){let fe=Qt[Ct],Le=null;if(g!==null)Le=g.getViewport(fe);else{let ze=x.getViewSubImage(p,fe);Le=ze.viewport,Ct===0&&(t.setRenderTargetTextures(A,ze.colorTexture,ze.depthStencilTexture),t.setRenderTarget(A))}let xe=$[Ct];xe===void 0&&(xe=new di,xe.layers.enable(Ct),xe.viewport=new Sn,$[Ct]=xe),xe.matrix.fromArray(fe.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(fe.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(Le.x,Le.y,Le.width,Le.height),Ct===0&&(it.matrix.copy(xe.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale)),le===!0&&it.cameras.push(xe)}let $t=s.enabledFeatures;if($t&&$t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&L){x=n.getBinding();let Ct=x.getDepthInformation(Qt[0]);Ct&&Ct.isValid&&Ct.texture&&m.init(Ct,s.renderState)}if($t&&$t.includes("camera-access")&&L){t.state.unbindTexture(),x=n.getBinding();for(let Ct=0;Ct<Qt.length;Ct++){let fe=Qt[Ct].camera;if(fe){let Le=y[fe];Le||(Le=new Qo,y[fe]=Le);let xe=x.getCameraImage(fe);Le.sourceTexture=xe}}}}for(let Qt=0;Qt<z.length;Qt++){let le=k[Qt],$t=z[Qt];le!==null&&$t!==void 0&&$t.update(le,Kt,h||o)}wt&&wt(yt,Kt),Kt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Kt}),_=null}let we=new C0;we.setAnimationLoop(se),this.setAnimationLoop=function(yt){wt=yt},this.dispose=function(){}}},ZM=new nn,k0=new Ue;k0.set(-1,0,0,0,1,0,0,0,1);function KM(i,t){function e(m,y){m.matrixAutoUpdate===!0&&m.updateMatrix(),y.value.copy(m.matrix)}function n(m,y){y.color.getRGB(m.fogColor.value,Zd(i)),y.isFog?(m.fogNear.value=y.near,m.fogFar.value=y.far):y.isFogExp2&&(m.fogDensity.value=y.density)}function s(m,y,E,F,A){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?r(m,y):y.isMeshLambertMaterial?(r(m,y),y.envMap&&(m.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(r(m,y),x(m,y)):y.isMeshPhongMaterial?(r(m,y),d(m,y),y.envMap&&(m.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(r(m,y),p(m,y),y.isMeshPhysicalMaterial&&g(m,y,A)):y.isMeshMatcapMaterial?(r(m,y),_(m,y)):y.isMeshDepthMaterial?r(m,y):y.isMeshDistanceMaterial?(r(m,y),L(m,y)):y.isMeshNormalMaterial?r(m,y):y.isLineBasicMaterial?(o(m,y),y.isLineDashedMaterial&&l(m,y)):y.isPointsMaterial?u(m,y,E,F):y.isSpriteMaterial?h(m,y):y.isShadowMaterial?(m.color.value.copy(y.color),m.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function r(m,y){m.opacity.value=y.opacity,y.color&&m.diffuse.value.copy(y.color),y.emissive&&m.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(m.map.value=y.map,e(y.map,m.mapTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,e(y.alphaMap,m.alphaMapTransform)),y.bumpMap&&(m.bumpMap.value=y.bumpMap,e(y.bumpMap,m.bumpMapTransform),m.bumpScale.value=y.bumpScale,y.side===Qn&&(m.bumpScale.value*=-1)),y.normalMap&&(m.normalMap.value=y.normalMap,e(y.normalMap,m.normalMapTransform),m.normalScale.value.copy(y.normalScale),y.side===Qn&&m.normalScale.value.negate()),y.displacementMap&&(m.displacementMap.value=y.displacementMap,e(y.displacementMap,m.displacementMapTransform),m.displacementScale.value=y.displacementScale,m.displacementBias.value=y.displacementBias),y.emissiveMap&&(m.emissiveMap.value=y.emissiveMap,e(y.emissiveMap,m.emissiveMapTransform)),y.specularMap&&(m.specularMap.value=y.specularMap,e(y.specularMap,m.specularMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest);let E=t.get(y),F=E.envMap,A=E.envMapRotation;F&&(m.envMap.value=F,m.envMapRotation.value.setFromMatrix4(ZM.makeRotationFromEuler(A)).transpose(),F.isCubeTexture&&F.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(k0),m.reflectivity.value=y.reflectivity,m.ior.value=y.ior,m.refractionRatio.value=y.refractionRatio),y.lightMap&&(m.lightMap.value=y.lightMap,m.lightMapIntensity.value=y.lightMapIntensity,e(y.lightMap,m.lightMapTransform)),y.aoMap&&(m.aoMap.value=y.aoMap,m.aoMapIntensity.value=y.aoMapIntensity,e(y.aoMap,m.aoMapTransform))}function o(m,y){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,y.map&&(m.map.value=y.map,e(y.map,m.mapTransform))}function l(m,y){m.dashSize.value=y.dashSize,m.totalSize.value=y.dashSize+y.gapSize,m.scale.value=y.scale}function u(m,y,E,F){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,m.size.value=y.size*E,m.scale.value=F*.5,y.map&&(m.map.value=y.map,e(y.map,m.uvTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,e(y.alphaMap,m.alphaMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest)}function h(m,y){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,m.rotation.value=y.rotation,y.map&&(m.map.value=y.map,e(y.map,m.mapTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,e(y.alphaMap,m.alphaMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest)}function d(m,y){m.specular.value.copy(y.specular),m.shininess.value=Math.max(y.shininess,1e-4)}function x(m,y){y.gradientMap&&(m.gradientMap.value=y.gradientMap)}function p(m,y){m.metalness.value=y.metalness,y.metalnessMap&&(m.metalnessMap.value=y.metalnessMap,e(y.metalnessMap,m.metalnessMapTransform)),m.roughness.value=y.roughness,y.roughnessMap&&(m.roughnessMap.value=y.roughnessMap,e(y.roughnessMap,m.roughnessMapTransform)),y.envMap&&(m.envMapIntensity.value=y.envMapIntensity)}function g(m,y,E){m.ior.value=y.ior,y.diffuseRoughness>0&&(m.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=y.diffuseRoughnessMap,e(y.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),y.sheen>0&&(m.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),m.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(m.sheenColorMap.value=y.sheenColorMap,e(y.sheenColorMap,m.sheenColorMapTransform)),y.sheenRoughnessMap&&(m.sheenRoughnessMap.value=y.sheenRoughnessMap,e(y.sheenRoughnessMap,m.sheenRoughnessMapTransform))),y.clearcoat>0&&(m.clearcoat.value=y.clearcoat,m.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(m.clearcoatMap.value=y.clearcoatMap,e(y.clearcoatMap,m.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,e(y.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(m.clearcoatNormalMap.value=y.clearcoatNormalMap,e(y.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Qn&&m.clearcoatNormalScale.value.negate())),y.dispersion>0&&(m.dispersion.value=y.dispersion),y.retroreflectivity>0&&(m.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(m.iridescence.value=y.iridescence,m.iridescenceIOR.value=y.iridescenceIOR,m.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(m.iridescenceMap.value=y.iridescenceMap,e(y.iridescenceMap,m.iridescenceMapTransform)),y.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=y.iridescenceThicknessMap,e(y.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),y.transmission>0&&(m.transmission.value=y.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),y.transmissionMap&&(m.transmissionMap.value=y.transmissionMap,e(y.transmissionMap,m.transmissionMapTransform)),m.thickness.value=y.thickness,y.thicknessMap&&(m.thicknessMap.value=y.thicknessMap,e(y.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=y.attenuationDistance,m.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(m.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(m.anisotropyMap.value=y.anisotropyMap,e(y.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=y.specularIntensity,m.specularColor.value.copy(y.specularColor),y.specularColorMap&&(m.specularColorMap.value=y.specularColorMap,e(y.specularColorMap,m.specularColorMapTransform)),y.specularIntensityMap&&(m.specularIntensityMap.value=y.specularIntensityMap,e(y.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,y){y.matcap&&(m.matcap.value=y.matcap)}function L(m,y){let E=t.get(y).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function JM(i,t,e,n){let s={},r={};function o(E,F){let A=F.program;n.uniformBlockBinding(E,A,s[E.id])}function l(E,F){let A=s[E.id];A===void 0&&(_(E),A=u(E),s[E.id]=A,E.addEventListener("dispose",m));let z=F.program;n.updateUBOMapping(E,z);let k=t.render.frame;r[E.id]!==k&&(h(E),r[E.id]=k)}function u(E){let F=i.createBuffer(),A=E.__size,z=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,F),i.bufferData(i.UNIFORM_BUFFER,A,z),i.bindBuffer(i.UNIFORM_BUFFER,null),F}function h(E){let F=s[E.id],A=E.uniforms,z=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,F);for(let k=0,M=A.length;k<M;k++){let C=A[k];if(Array.isArray(C))for(let Z=0,q=C.length;Z<q;Z++)d(C[Z],k,Z,z);else d(C,k,0,z)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(E,F,A,z){if(p(E,F,A,z)===!0){let k=E.__offset,M=E.value;if(Array.isArray(M)){let C=0;for(let Z=0;Z<M.length;Z++){let q=M[Z],tt=L(q,!0);x(q,E.__data,C),C+=tt.storage/Float32Array.BYTES_PER_ELEMENT}}else x(M,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,k,E.__data)}}function x(E,F,A){typeof E=="number"||typeof E=="boolean"?F[A]=E:E.isMatrix3?(F[A]=E.elements[0],F[A+1]=E.elements[1],F[A+2]=E.elements[2],F[A+3]=0,F[A+4]=E.elements[3],F[A+5]=E.elements[4],F[A+6]=E.elements[5],F[A+7]=0,F[A+8]=E.elements[6],F[A+9]=E.elements[7],F[A+10]=E.elements[8],F[A+11]=0):ArrayBuffer.isView(E)?F.set(E.subarray(0,F.length-A),A):E.toArray(F,A)}function p(E,F,A,z){let k=E.value,M=F+"_"+A;if(Array.isArray(k)){z[M]===void 0&&(z[M]=[]);let C=z[M],Z=!1;for(let q=0;q<k.length;q++)g(k[q],C,q)===!0&&(Z=!0);return Z}return g(k,z,M)}function g(E,F,A){if(F[A]===void 0)return typeof E=="number"||typeof E=="boolean"?F[A]=E:ArrayBuffer.isView(E)?F[A]=E.slice():F[A]=E.clone(),!0;{let z=F[A];if(typeof E=="number"||typeof E=="boolean"){if(z!==E)return F[A]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(z.equals(E)===!1)return z.copy(E),!0}}return!1}function _(E){let F=E.uniforms,A=0,z=16;for(let M=0,C=F.length;M<C;M++){let Z=Array.isArray(F[M])?F[M]:[F[M]];for(let q=0,tt=Z.length;q<tt;q++){let $=Z[q],it=Array.isArray($.value)?$.value:[$.value],Y=Array.isArray(F[M])||Array.isArray($.value),ut=A;for(let ct=0,Pt=it.length;ct<Pt;ct++){let mt=it[ct],bt=L(mt,Y),wt=A%z,se=wt%bt.boundary,we=wt+se;A+=se,we!==0&&z-we<bt.storage&&(A+=z-we),ct===0&&(ut=A),A+=bt.storage}let pt=$.type==="int"?Int32Array:$.type==="uint"?Uint32Array:Float32Array;$.__data=new pt((A-ut)/Float32Array.BYTES_PER_ELEMENT),$.__offset=ut}}let k=A%z;return k>0&&(A+=z-k),E.__size=A,E.__cache={},this}function L(E,F){let A={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(A.boundary=4,A.storage=4):E.isVector2?(A.boundary=8,A.storage=8):E.isVector3||E.isColor?(A.boundary=16,A.storage=12):E.isVector4?(A.boundary=16,A.storage=16):E.isMatrix3?(A.boundary=16,A.storage=48):E.isMatrix4?(A.boundary=16,A.storage=64):E.isTexture?Ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(A.boundary=16,A.storage=E.byteLength):Ce("WebGLRenderer: Unsupported uniform value type.",E),F===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function m(E){let F=E.target;F.removeEventListener("dispose",m),i.deleteBuffer(s[F.id]),delete s[F.id],delete r[F.id]}function y(){for(let E in s)i.deleteBuffer(s[E]);s={},r={}}return{bind:o,update:l,dispose:y}}var $M=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ys=null;function jM(){return ys===null&&(ys=new Zr($M,16,16,Ar,wi),ys.name="DFG_LUT",ys.minFilter=$n,ys.magFilter=$n,ys.wrapS=ps,ys.wrapT=ps,ys.generateMipmaps=!1,ys.needsUpdate=!0),ys}var Zh=class{constructor(t={}){let{canvas:e=jm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:x=!1,reversedDepthBuffer:p=!1,outputBufferType:g=Si}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;let L=g,m=new Set([fh,dh,uh]),y=new Set([Si,rs,$a,na,lh,ch]),E=new Uint32Array(4),F=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[]},z=null,k=null,M=[],C=[],Z=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_s,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let q=this,tt=!1,$=null,it=null,Y=null,ut=null;this._outputColorSpace=en;let pt=0,ct=0,Pt=null,mt=-1,bt=null,wt=new Sn,se=new Sn,we=null,yt=new Pe(0),Kt=0,Qt=e.width,le=e.height,$t=1,Ut=null,jt=null,Ct=new Sn(0,0,Qt,le),fe=new Sn(0,0,Qt,le),Le=!1,xe=new vr,ze=new Pc,We=!1,pn=!1,rn=new nn,En=new X,Tn=new Sn,hn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Un=!1;function kt(){return Pt===null?$t:1}let Q=n;function Yn(P,j){return e.getContext(P,j)}let un,mn,Yt,xn,Ee,Re,R,S,ot,Ot,ft,Ft,Gt,st,Mt,Vt,K,Et,vt,Wt,Bt,qt,re;try{let P={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:u,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:x};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${eh}`),e.addEventListener("webglcontextlost",Se,!1),e.addEventListener("webglcontextrestored",Ge,!1),e.addEventListener("webglcontextcreationerror",Zt,!1),Q===null){let j="webgl2";if(Q=Yn(j,P),Q===null)throw Yn(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Oe()}catch(P){throw e.removeEventListener("webglcontextlost",Se,!1),e.removeEventListener("webglcontextrestored",Ge,!1),e.removeEventListener("webglcontextcreationerror",Zt,!1),Ie("WebGLRenderer: "+P.message),P}function Oe(){un=new c1(Q),un.init(),Bt=new XM(Q,un),mn=new jv(Q,un,t,Bt),Yt=new VM(Q,un),mn.reversedDepthBuffer&&p&&Yt.buffers.depth.setReversed(!0),it=Q.createFramebuffer(),Y=Q.createFramebuffer(),ut=Q.createFramebuffer(),xn=new d1(Q),Ee=new CM,Re=new WM(Q,un,Yt,Ee,mn,Bt,xn),R=new l1(q),S=new p_(Q),qt=new Jv(Q,S),ot=new h1(Q,S,xn,qt),Ot=new p1(Q,ot,S,qt,xn),Et=new f1(Q,mn,Re),Mt=new Qv(Ee),ft=new RM(q,R,un,mn,qt,Mt),Ft=new KM(q,Ee),Gt=new IM,st=new OM(un),K=new Kv(q,R,Yt,Ot,_,u),Vt=new GM(q,Ot,mn),re=new JM(Q,xn,mn,Yt),vt=new $v(Q,un,xn),Wt=new u1(Q,un,xn),xn.programs=ft.programs,q.capabilities=mn,q.extensions=un,q.properties=Ee,q.renderLists=Gt,q.shadowMap=Vt,q.state=Yt,q.info=xn}L!==Si&&(Z=new g1(L,e.width,e.height,l,s,r));let Nt=new lf(q,Q);this.xr=Nt,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){let P=un.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=un.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return $t},this.setPixelRatio=function(P){P!==void 0&&($t=P,this.setSize(Qt,le,!1))},this.getSize=function(P){return P.set(Qt,le)},this.setSize=function(P,j,gt=!0){if(Nt.isPresenting){Ce("WebGLRenderer: Can't change size while VR device is presenting.");return}Qt=P,le=j,e.width=Math.floor(P*$t),e.height=Math.floor(j*$t),gt===!0&&(e.style.width=P+"px",e.style.height=j+"px"),Z!==null&&Z.setSize(e.width,e.height),this.setViewport(0,0,P,j)},this.getDrawingBufferSize=function(P){return P.set(Qt*$t,le*$t).floor()},this.setDrawingBufferSize=function(P,j,gt){Qt=P,le=j,$t=gt,e.width=Math.floor(P*gt),e.height=Math.floor(j*gt),this.setViewport(0,0,P,j)},this.setEffects=function(P){if(L===Si){Ie("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let j=0;j<P.length;j++)if(P[j].isOutputPass===!0){Ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Z.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(wt)},this.getViewport=function(P){return P.copy(Ct)},this.setViewport=function(P,j,gt,lt){P.isVector4?Ct.set(P.x,P.y,P.z,P.w):Ct.set(P,j,gt,lt),Yt.viewport(wt.copy(Ct).multiplyScalar(kt()).round())},this.getScissor=function(P){return P.copy(fe)},this.setScissor=function(P,j,gt,lt){P.isVector4?fe.set(P.x,P.y,P.z,P.w):fe.set(P,j,gt,lt),Yt.scissor(se.copy(fe).multiplyScalar(kt()).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(P){Yt.setScissorTest(Le=P)},this.setOpaqueSort=function(P){Ut=P},this.setTransparentSort=function(P){jt=P},this.getClearColor=function(P){return P.copy(K.getClearColor())},this.setClearColor=function(){K.setClearColor(...arguments)},this.getClearAlpha=function(){return K.getClearAlpha()},this.setClearAlpha=function(){K.setClearAlpha(...arguments)},this.clear=function(P=!0,j=!0,gt=!0){let lt=0;if(P){let ht=!1;if(Pt!==null){let Jt=Pt.texture.format;ht=m.has(Jt)}if(ht){let Jt=Pt.texture.type,pe=y.has(Jt),zt=K.getClearColor(),ne=K.getClearAlpha(),me=zt.r,De=zt.g,Ve=zt.b;pe?(E[0]=me,E[1]=De,E[2]=Ve,E[3]=ne,Q.clearBufferuiv(Q.COLOR,0,E)):(F[0]=me,F[1]=De,F[2]=Ve,F[3]=ne,Q.clearBufferiv(Q.COLOR,0,F))}else lt|=Q.COLOR_BUFFER_BIT}j&&(lt|=Q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),gt&&(lt|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),lt!==0&&Q.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),$=P},this.dispose=function(){e.removeEventListener("webglcontextlost",Se,!1),e.removeEventListener("webglcontextrestored",Ge,!1),e.removeEventListener("webglcontextcreationerror",Zt,!1),K.dispose(),Gt.dispose(),st.dispose(),Re.dispose(),Ee.dispose(),R.dispose(),Ot.dispose(),ot.dispose(),qt.dispose(),re.dispose(),ft.dispose(),Nt.dispose(),Nt.removeEventListener("sessionstart",xi),Nt.removeEventListener("sessionend",bs),hi.stop()};function Se(P){P.preventDefault(),Gd("WebGLRenderer: Context Lost."),tt=!0}function Ge(){Gd("WebGLRenderer: Context Restored."),tt=!1;let P=xn.autoReset,j=Vt.enabled,gt=Vt.autoUpdate,lt=Vt.needsUpdate,ht=Vt.type;Oe(),xn.autoReset=P,Vt.enabled=j,Vt.autoUpdate=gt,Vt.needsUpdate=lt,Vt.type=ht}function Zt(P){Ie("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Rt(P){let j=P.target;j.removeEventListener("dispose",Rt),ye(j)}function ye(P){Ke(P),Ee.remove(P)}function Ke(P){let j=Ee.get(P).programs;j!==void 0&&(j.forEach(function(gt){ft.releaseProgram(gt)}),P.isShaderMaterial&&ft.releaseShaderCache(P))}this.renderBufferDirect=function(P,j,gt,lt,ht,Jt){j===null&&(j=hn);let pe=ht.isMesh&&ht.matrixWorld.determinantAffine()<0,zt=eo(P,j,gt,lt,ht);Yt.setMaterial(lt,pe);let ne=gt.index,me=1;if(lt.wireframe===!0){if(ne=ot.getWireframeAttribute(gt),ne===void 0)return;me=2}let De=gt.drawRange,Ve=gt.attributes.position,It=De.start*me,ie=(De.start+De.count)*me;Jt!==null&&(It=Math.max(It,Jt.start*me),ie=Math.min(ie,(Jt.start+Jt.count)*me)),ne!==null?(It=Math.max(It,0),ie=Math.min(ie,ne.count)):Ve!=null&&(It=Math.max(It,0),ie=Math.min(ie,Ve.count));let vn=ie-It;if(vn<0||vn===1/0)return;qt.setup(ht,lt,zt,gt,ne);let dn,tn=vt;if(ne!==null&&(dn=S.get(ne),tn=Wt,tn.setIndex(dn)),ht.isMesh)lt.wireframe===!0?(Yt.setLineWidth(lt.wireframeLinewidth*kt()),tn.setMode(Q.LINES)):tn.setMode(Q.TRIANGLES);else if(ht.isLine){let Je=lt.linewidth;Je===void 0&&(Je=1),Yt.setLineWidth(Je*kt()),ht.isLineSegments?tn.setMode(Q.LINES):ht.isLineLoop?tn.setMode(Q.LINE_LOOP):tn.setMode(Q.LINE_STRIP)}else ht.isPoints?tn.setMode(Q.POINTS):ht.isSprite&&tn.setMode(Q.TRIANGLES);if(ht.isBatchedMesh)if(un.get("WEBGL_multi_draw"))tn.renderMultiDraw(ht._multiDrawStarts,ht._multiDrawCounts,ht._multiDrawCount);else{let Je=ht._multiDrawStarts,ge=ht._multiDrawCounts,An=ht._multiDrawCount,Xe=ne?S.get(ne).bytesPerElement:1,Ti=Ee.get(lt).currentProgram.getUniforms();for(let Ln=0;Ln<An;Ln++)Ti.setValue(Q,"_gl_DrawID",Ln),tn.render(Je[Ln]/Xe,ge[Ln])}else if(ht.isInstancedMesh)tn.renderInstances(It,vn,ht.count);else if(gt.isInstancedBufferGeometry){let Je=gt._maxInstanceCount!==void 0?gt._maxInstanceCount:1/0,ge=Math.min(gt.instanceCount,Je);tn.renderInstances(It,vn,ge)}else tn.render(It,vn)};function gi(P,j,gt,lt){$!==null&&P.isNodeMaterial&&$.setObject(lt,P),We===!0&&Mt.setState(P,gt,!1),P.transparent===!0&&P.side===Gn&&P.forceSinglePass===!1?(P.side=Qn,P.needsUpdate=!0,sa(P,j,lt),P.side=xs,P.needsUpdate=!0,sa(P,j,lt),P.side=Gn):sa(P,j,lt)}this.compile=function(P,j,gt=null){gt===null&&(gt=P),$!==null&&$.renderStart(P,j,gt),k=st.get(gt),k.init(j),C.push(k),gt.traverseVisible(function(ht){ht.isLight&&ht.layers.test(j.layers)&&(k.pushLight(ht),ht.castShadow&&k.pushShadow(ht))}),P!==gt&&P.traverseVisible(function(ht){ht.isLight&&ht.layers.test(j.layers)&&(k.pushLight(ht),ht.castShadow&&k.pushShadow(ht))}),k.setupLights(),$!==null&&$.updateLights(k.state.lightsArray),pn=this.localClippingEnabled,We=Mt.init(this.clippingPlanes,pn),We===!0&&Mt.setGlobalState(this.clippingPlanes,j),$!==null&&Vt.render(k.state.shadowsArray,gt,j);let lt=new Set;return P.traverse(function(ht){if(!(ht.isMesh||ht.isPoints||ht.isLine||ht.isSprite))return;let Jt=ht.material;if(Jt)if(Array.isArray(Jt))for(let pe=0;pe<Jt.length;pe++){let zt=Jt[pe];gi(zt,gt,j,ht),lt.add(zt)}else gi(Jt,gt,j,ht),lt.add(Jt)}),k=C.pop(),$!==null&&$.renderEnd(),lt},this.compileAsync=function(P,j,gt=null){let lt=this.compile(P,j,gt);return new Promise(ht=>{function Jt(){if(lt.forEach(function(pe){let ne=Ee.get(pe).currentProgram;(ne===void 0||ne.isReady())&&lt.delete(pe)}),lt.size===0){ht(P);return}setTimeout(Jt,10)}un.get("KHR_parallel_shader_compile")!==null?Jt():setTimeout(Jt,10)})};let li=null;function ci(P){li&&li(P)}function xi(){hi.stop()}function bs(){hi.start()}let hi=new C0;hi.setAnimationLoop(ci),typeof self<"u"&&hi.setContext(self),this.setAnimationLoop=function(P){li=P,Nt.setAnimationLoop(P),P===null?hi.stop():hi.start()},Nt.addEventListener("sessionstart",xi),Nt.addEventListener("sessionend",bs),this.render=function(P,j){if(j!==void 0&&j.isCamera!==!0){Ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(tt===!0)return;$!==null&&$.renderStart(P,j);let gt=Nt.enabled===!0&&Nt.isPresenting===!0,lt=Z!==null&&(Pt===null||gt)&&Z.begin(q,Pt);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Nt.enabled===!0&&Nt.isPresenting===!0&&(Z===null||Z.isCompositing()===!1)&&(Nt.cameraAutoUpdate===!0&&Nt.updateCamera(j),j=Nt.getCamera()),P.isScene===!0&&P.onBeforeRender(q,P,j,Pt),k=st.get(P,C.length),k.init(j),k.state.textureUnits=Re.getTextureUnits(),C.push(k),rn.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera?ze.setFromArrayCamera(j):xe.setFromProjectionMatrix(rn,ki,j.reversedDepth),pn=this.localClippingEnabled,We=Mt.init(this.clippingPlanes,pn),z=Gt.get(P,M.length),z.init(),M.push(z),this.info.render.frame++,Nt.enabled===!0&&Nt.isPresenting===!0){let pe=q.xr.getDepthSensingMesh();pe!==null&&as(pe,j,-1/0,q.sortObjects)}as(P,j,0,q.sortObjects),z.finish(),$!==null&&$.updateLights(k.state.lightsArray),q.sortObjects===!0&&z.sort(Ut,jt),Un=Nt.enabled===!1||Nt.isPresenting===!1||Nt.hasDepthSensing()===!1,Un&&K.addToRenderList(z,P),this.info.autoReset===!0&&this.info.reset(),We===!0&&Mt.beginShadows();let ht=k.state.shadowsArray;if(Vt.render(ht,P,j),We===!0&&Mt.endShadows(),(lt&&Z.hasRenderPass())===!1){let pe=z.opaque,zt=z.transmissive;if(k.setupLights(),j.isArrayCamera){let ne=j.cameras;if(zt.length>0)for(let me=0,De=ne.length;me<De;me++){let Ve=ne[me];wl(pe,zt,P,Ve)}Un&&K.render(P);for(let me=0,De=ne.length;me<De;me++){let Ve=ne[me];Rr(z,P,Ve,Ve.viewport)}}else zt.length>0&&wl(pe,zt,P,j),Un&&K.render(P),Rr(z,P,j)}Pt!==null&&ct===0&&(Re.updateMultisampleRenderTarget(Pt),Re.updateRenderTargetMipmap(Pt)),lt&&Z.end(q),P.isScene===!0&&P.onAfterRender(q,P,j),qt.resetDefaultState(),mt=-1,bt=null,C.pop(),C.length>0?(k=C[C.length-1],Re.setTextureUnits(k.state.textureUnits),We===!0&&Mt.setGlobalState(q.clippingPlanes,k.state.camera)):k=null,M.pop(),M.length>0?z=M[M.length-1]:z=null,$!==null&&$.renderEnd()};function as(P,j,gt,lt){if(P.visible===!1)return;if(P.layers.test(j.layers)){if(P.isGroup)gt=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(j);else if(P.isLight)k.pushLight(P),P.castShadow&&k.pushShadow(P);else if(P.isSprite){let pe=j.isArrayCamera?ze:xe;if(!P.frustumCulled||P.intersectsFrustum(pe)){lt&&Tn.setFromMatrixPosition(P.matrixWorld).applyMatrix4(rn);let zt=Ot.update(P),ne=P.material;ne.visible&&z.push(P,zt,ne,gt,Tn.z,null,j)}}else if(P.isMesh||P.isLine||P.isPoints){let pe=j.isArrayCamera?ze:xe;if(!P.frustumCulled||P.intersectsFrustum(pe)){let zt=Ot.update(P),ne=P.material;if(lt&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Tn.copy(P.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),Tn.copy(zt.boundingSphere.center)),Tn.applyMatrix4(P.matrixWorld).applyMatrix4(rn)),Array.isArray(ne)){let me=zt.groups;for(let De=0,Ve=me.length;De<Ve;De++){let It=me[De],ie=ne[It.materialIndex];ie&&ie.visible&&z.push(P,zt,ie,gt,Tn.z,It,j)}}else ne.visible&&z.push(P,zt,ne,gt,Tn.z,null,j)}}}let Jt=P.children;for(let pe=0,zt=Jt.length;pe<zt;pe++)as(Jt[pe],j,gt,lt)}function Rr(P,j,gt,lt){let{opaque:ht,transmissive:Jt,transparent:pe}=P;k.setupLightsView(gt),We===!0&&Mt.setGlobalState(q.clippingPlanes,gt),lt&&Yt.viewport(wt.copy(lt)),ht.length>0&&Cr(ht,j,gt),Jt.length>0&&Cr(Jt,j,gt),pe.length>0&&Cr(pe,j,gt),Yt.buffers.depth.setTest(!0),Yt.buffers.depth.setMask(!0),Yt.buffers.color.setMask(!0),Yt.setPolygonOffset(!1)}function wl(P,j,gt,lt){if((gt.isScene===!0?gt.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[lt.id]===void 0){let It=un.has("EXT_color_buffer_half_float")||un.has("EXT_color_buffer_float");k.state.transmissionRenderTarget[lt.id]=new ri(1,1,{generateMipmaps:!0,type:It?wi:Si,minFilter:Zs,samples:Math.max(4,mn.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:je.workingColorSpace})}let Jt=k.state.transmissionRenderTarget[lt.id],pe=lt.viewport||wt;Jt.setSize(pe.z*q.transmissionResolutionScale,pe.w*q.transmissionResolutionScale);let zt=q.getRenderTarget(),ne=q.getActiveCubeFace(),me=q.getActiveMipmapLevel();q.setRenderTarget(Jt),q.getClearColor(yt),Kt=q.getClearAlpha(),Kt<1&&q.setClearColor(16777215,.5),q.clear(),Un&&K.render(gt);let De=q.toneMapping;q.toneMapping=_s;let Ve=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),k.setupLightsView(lt),We===!0&&Mt.setGlobalState(q.clippingPlanes,lt),Cr(P,gt,lt),Re.updateMultisampleRenderTarget(Jt),Re.updateRenderTargetMipmap(Jt),un.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let ie=0,vn=j.length;ie<vn;ie++){let dn=j[ie],{object:tn,geometry:Je,material:ge,group:An}=dn;if(ge.side===Gn&&tn.layers.test(lt.layers)){let Xe=ge.side;ge.side=Qn,ge.needsUpdate=!0,tu(tn,gt,lt,Je,ge,An),ge.side=Xe,ge.needsUpdate=!0,It=!0}}It===!0&&(Re.updateMultisampleRenderTarget(Jt),Re.updateRenderTargetMipmap(Jt))}q.setRenderTarget(zt,ne,me),q.setClearColor(yt,Kt),Ve!==void 0&&(lt.viewport=Ve),q.toneMapping=De}function Cr(P,j,gt){let lt=j.isScene===!0?j.overrideMaterial:null;for(let ht=0,Jt=P.length;ht<Jt;ht++){let pe=P[ht],{object:zt,geometry:ne,group:me}=pe,De=pe.material;De.allowOverride===!0&&lt!==null&&(De=lt),zt.layers.test(gt.layers)&&tu(zt,j,gt,ne,De,me)}}function tu(P,j,gt,lt,ht,Jt){$!==null&&ht.isNodeMaterial&&$.setObject(P,ht),P.onBeforeRender(q,j,gt,lt,ht,Jt),P.modelViewMatrix.multiplyMatrices(gt.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),ht.onBeforeRender(q,j,gt,lt,P,Jt),ht.transparent===!0&&ht.side===Gn&&ht.forceSinglePass===!1?(ht.side=Qn,ht.needsUpdate=!0,q.renderBufferDirect(gt,j,lt,ht,P,Jt),ht.side=xs,ht.needsUpdate=!0,q.renderBufferDirect(gt,j,lt,ht,P,Jt),ht.side=Gn):q.renderBufferDirect(gt,j,lt,ht,P,Jt),P.onAfterRender(q,j,gt,lt,ht,Jt)}function eu(P){let j=0;for(let gt of P)gt.texture!==null&&j++;return j}function sa(P,j,gt){j.isScene!==!0&&(j=hn);let lt=Ee.get(P),ht=k.state.lights,Jt=k.state.shadowsArray,pe=ht.state.version,zt=ft.getParameters(P,ht.state,Jt,j,gt,k.state.lightProbeGridArray),ne=ft.getProgramCacheKey(zt),me=lt.programs;lt.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?j.environment:null,lt.fog=j.fog;let De=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;lt.envMap=R.get(P.envMap||lt.environment,De),lt.envMapRotation=lt.environment!==null&&P.envMap===null?j.environmentRotation:P.envMapRotation,me===void 0&&(P.addEventListener("dispose",Rt),me=new Map,lt.programs=me,lt.programVariants=new Map);let Ve=me.get(ne);if(Ve!==void 0){if(lt.currentProgram===Ve&&lt.lightsStateVersion===pe)return ra(P,zt),Ve}else zt.uniforms=ft.getUniforms(P),$!==null&&P.isNodeMaterial&&$.build(P,gt,zt),P.onBeforeCompile(zt,q),Ve=ft.acquireProgram(zt,ne),me.set(ne,Ve),lt.uniforms=zt.uniforms;let It=lt.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(It.clippingPlanes=Mt.uniform),ra(P,zt),lt.needsLights=he(P),lt.lightsStateVersion=pe,lt.needsLights&&(It.ambientLightColor.value=ht.state.ambient,It.lightProbe.value=ht.state.probe,It.sunLights.value=ht.state.sun,It.sunLightShadows.value=ht.state.sunShadow,It.directionalLights.value=ht.state.directional,It.directionalLightShadows.value=ht.state.directionalShadow,It.spotLights.value=ht.state.spot,It.spotLightShadows.value=ht.state.spotShadow,It.rectAreaLights.value=ht.state.rectArea,It.ltc_1.value=ht.state.rectAreaLTC1,It.ltc_2.value=ht.state.rectAreaLTC2,It.pointLights.value=ht.state.point,It.pointLightShadows.value=ht.state.pointShadow,It.hemisphereLights.value=ht.state.hemi,It.sunShadowMatrix.value=ht.state.sunShadowMatrix,It.sunShadowCascade.value=ht.state.sunShadowCascade,It.directionalShadowMatrix.value=ht.state.directionalShadowMatrix,It.spotLightMatrix.value=ht.state.spotLightMatrix,It.spotLightMap.value=ht.state.spotLightMap,It.pointShadowMatrix.value=ht.state.pointShadowMatrix),lt.numLightProbeGrids=eu(k.state.lightProbeGridArray),lt.currentProgram=Ve,lt.uniformsList=null,Ve}function ff(P,j,gt,lt,ht){let Jt=Ee.get(P),pe=Jt.currentProgram.id+","+lt+","+ht,zt=Jt.programVariants.get(pe);return zt===void 0?(zt=sa(P,j,gt),Jt.programVariants.set(pe,zt)):(Jt.currentProgram=zt,Jt.uniformsList=null,Jt.outputColorSpace=lt,Jt.toneMapping=ht),zt}function ee(P){if(P.uniformsList===null){let j=P.currentProgram.getUniforms();P.uniformsList=Qa.seqWithValue(j.seq,P.uniforms)}return P.uniformsList}function ra(P,j){let gt=Ee.get(P);gt.outputColorSpace=j.outputColorSpace,gt.batching=j.batching,gt.batchingColor=j.batchingColor,gt.instancing=j.instancing,gt.instancingColor=j.instancingColor,gt.instancingMorph=j.instancingMorph,gt.skinning=j.skinning,gt.morphTargets=j.morphTargets,gt.morphNormals=j.morphNormals,gt.morphColors=j.morphColors,gt.morphTargetsCount=j.morphTargetsCount,gt.numClippingPlanes=j.numClippingPlanes,gt.numIntersection=j.numClipIntersection,gt.vertexAlphas=j.vertexAlphas,gt.vertexTangents=j.vertexTangents,gt.toneMapping=j.toneMapping}function eo(P,j,gt,lt,ht){j.isScene!==!0&&(j=hn),Re.resetTextureUnits();let Jt=j.fog,pe=lt.isMeshStandardMaterial||lt.isMeshLambertMaterial||lt.isMeshPhongMaterial?j.environment:null,zt=Pt===null?q.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:je.workingColorSpace,ne=lt.isMeshStandardMaterial||lt.isMeshLambertMaterial&&!lt.envMap||lt.isMeshPhongMaterial&&!lt.envMap,me=R.get(lt.envMap||pe,ne),De=lt.vertexColors===!0&&!!gt.attributes.color&&gt.attributes.color.itemSize===4,Ve=!!gt.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),It=!!gt.morphAttributes.position,ie=!!gt.morphAttributes.normal,vn=!!gt.morphAttributes.color,dn=_s;lt.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(dn=q.toneMapping);let tn=gt.morphAttributes.position||gt.morphAttributes.normal||gt.morphAttributes.color,Je=tn!==void 0?tn.length:0,ge=Ee.get(lt),An=k.state.lights;if(We===!0&&(pn===!0||P!==bt)){let on=P===bt&&lt.id===mt;Mt.setState(lt,P,on)}let Xe=!1,Ti=!1;lt.version===ge.__version?ge.needsLights&&ge.lightsStateVersion!==An.state.version||ht.isBatchedMesh&&ge.batching===!1||!ht.isBatchedMesh&&ge.batching===!0||ht.isBatchedMesh&&ge.batchingColor===!0&&ht._colorsTexture===null||ht.isBatchedMesh&&ge.batchingColor===!1&&ht._colorsTexture!==null||ht.isInstancedMesh&&ge.instancing===!1||!ht.isInstancedMesh&&ge.instancing===!0||ht.isSkinnedMesh&&ge.skinning===!1||!ht.isSkinnedMesh&&ge.skinning===!0||ht.isInstancedMesh&&ge.instancingColor===!0&&ht.instanceColor===null||ht.isInstancedMesh&&ge.instancingColor===!1&&ht.instanceColor!==null||ht.isInstancedMesh&&ge.instancingMorph===!0&&ht.morphTexture===null||ht.isInstancedMesh&&ge.instancingMorph===!1&&ht.morphTexture!==null||ge.envMap!==me||lt.fog===!0&&ge.fog!==Jt||ge.numClippingPlanes!==void 0&&(ge.numClippingPlanes!==Mt.numPlanes||ge.numIntersection!==Mt.numIntersection)||ge.vertexAlphas!==De||ge.vertexTangents!==Ve||ge.morphTargets!==It||ge.morphNormals!==ie||ge.morphColors!==vn||ge.morphTargetsCount!==Je||ge.numLightProbeGrids!==eu(k.state.lightProbeGridArray)?Xe=!0:(ge.outputColorSpace!==zt||ge.toneMapping!==dn)&&(Ti=!0):(Xe=!0,ge.__version=lt.version);let Ln=ge.currentProgram;(Xe===!0||Ti===!0)&&(Ln=Ti===!0?ff(lt,j,ht,zt,dn):sa(lt,j,ht),$&&lt.isNodeMaterial&&$.onUpdateProgram(lt,Ln,ge));let Pr=!1,os=!1,_i=!1,He=Ln.getUniforms(),Nn=ge.uniforms;if(Yt.useProgram(Ln.program)&&(Pr=!0,os=!0,_i=!0),lt.id!==mt&&(mt=lt.id,os=!0),Pr||bt!==P){Yt.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),He.setValue(Q,"projectionMatrix",P.projectionMatrix),He.setValue(Q,"viewMatrix",P.matrixWorldInverse);let Dn=He.map.cameraPosition;Dn!==void 0&&Dn.setValue(Q,En.setFromMatrixPosition(P.matrixWorld)),mn.logarithmicDepthBuffer&&He.setValue(Q,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&He.setValue(Q,"isOrthographic",P.isOrthographicCamera===!0),bt!==P&&(bt=P,os=!0,_i=!0)}if(ge.needsLights&&(An.state.sunShadowMap.length>0&&He.setValue(Q,"sunShadowMap",An.state.sunShadowMap,Re),An.state.directionalShadowMap.length>0&&He.setValue(Q,"directionalShadowMap",An.state.directionalShadowMap,Re),An.state.spotShadowMap.length>0&&He.setValue(Q,"spotShadowMap",An.state.spotShadowMap,Re),An.state.pointShadowMap.length>0&&He.setValue(Q,"pointShadowMap",An.state.pointShadowMap,Re)),ht.isSkinnedMesh){He.setOptional(Q,ht,"bindMatrix"),He.setOptional(Q,ht,"bindMatrixInverse");let on=ht.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),He.setValue(Q,"boneTexture",on.boneTexture,Re))}ht.isBatchedMesh&&(He.setOptional(Q,ht,"batchingTexture"),He.setValue(Q,"batchingTexture",ht._matricesTexture,Re),He.setOptional(Q,ht,"batchingIdTexture"),He.setValue(Q,"batchingIdTexture",ht._indirectTexture,Re),He.setOptional(Q,ht,"batchingColorTexture"),ht._colorsTexture!==null&&He.setValue(Q,"batchingColorTexture",ht._colorsTexture,Re));let yi=gt.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&Et.update(ht,gt,Ln),(os||ge.receiveShadow!==ht.receiveShadow)&&(ge.receiveShadow=ht.receiveShadow,He.setValue(Q,"receiveShadow",ht.receiveShadow)),(lt.isMeshStandardMaterial||lt.isMeshLambertMaterial||lt.isMeshPhongMaterial)&&lt.envMap===null&&j.environment!==null&&(Nn.envMapIntensity.value=j.environmentIntensity),Nn.dfgLUT!==void 0&&(Nn.dfgLUT.value=jM()),os){if(He.setValue(Q,"toneMappingExposure",q.toneMappingExposure),ge.needsLights&&ve(Nn,_i),Jt&&lt.fog===!0&&Ft.refreshFogUniforms(Nn,Jt),Ft.refreshMaterialUniforms(Nn,lt,$t,le,k.state.transmissionRenderTarget[P.id]),ge.needsLights&&ge.numLightProbeGrids>0){let on=A,Dn=0;for(let Ui of k.state.lightProbeGridArray)Ui.texture!==null&&(on.textures[Dn]=Ui.texture,on.min[Dn]=Ui.boundingBox.min,on.max[Dn]=Ui.boundingBox.max,on.resolution[Dn]=Ui.resolution,Dn++);for(let Ui in on)on[Ui].length=Dn;Nn.probesSH.value=on.textures,Nn.probesMin.value=on.min,Nn.probesMax.value=on.max,Nn.probesResolution.value=on.resolution}Qa.upload(Q,ee(ge),Nn,Re)}if(lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(Qa.upload(Q,ee(ge),Nn,Re),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&He.setValue(Q,"center",ht.center),He.setValue(Q,"modelViewMatrix",ht.modelViewMatrix),He.setValue(Q,"normalMatrix",ht.normalMatrix),He.setValue(Q,"modelMatrix",ht.matrixWorld),lt.uniformsGroups!==void 0){let on=lt.uniformsGroups;for(let Dn=0,Ui=on.length;Dn<Ui;Dn++){let El=on[Dn];re.update(El,Ln),re.bind(El,Ln)}}return Ln}function ve(P,j){P.ambientLightColor.needsUpdate=j,P.lightProbe.needsUpdate=j,P.sunLights.needsUpdate=j,P.sunLightShadows.needsUpdate=j,P.directionalLights.needsUpdate=j,P.directionalLightShadows.needsUpdate=j,P.pointLights.needsUpdate=j,P.pointLightShadows.needsUpdate=j,P.spotLights.needsUpdate=j,P.spotLightShadows.needsUpdate=j,P.rectAreaLights.needsUpdate=j,P.hemisphereLights.needsUpdate=j}function he(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return pt},this.getActiveMipmapLevel=function(){return ct},this.getRenderTarget=function(){return Pt},this.setRenderTargetTextures=function(P,j,gt){let lt=Ee.get(P);lt.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),Ee.get(P.texture).__webglTexture=j,Ee.get(P.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:gt,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,j){let gt=Ee.get(P);gt.__webglFramebuffer=j,gt.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(P,j=0,gt=0){Pt=P,pt=j,ct=gt;let lt=null,ht=!1,Jt=!1;if(P){let zt=Ee.get(P);if(zt.__useDefaultFramebuffer!==void 0){Yt.bindFramebuffer(Q.FRAMEBUFFER,zt.__webglFramebuffer),wt.copy(P.viewport),se.copy(P.scissor),we=P.scissorTest,Yt.viewport(wt),Yt.scissor(se),Yt.setScissorTest(we),mt=-1;return}else if(zt.__webglFramebuffer===void 0)Re.setupRenderTarget(P);else if(zt.__hasExternalTextures)Re.rebindTextures(P,Ee.get(P.texture).__webglTexture,Ee.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let De=P.depthTexture;if(zt.__boundDepthTexture!==De){if(De!==null&&Ee.has(De)&&(P.width!==De.image.width||P.height!==De.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Re.setupDepthRenderbuffer(P)}}let ne=P.texture;(ne.isData3DTexture||ne.isDataArrayTexture||ne.isCompressedArrayTexture)&&(Jt=!0);let me=Ee.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(me[j])?lt=me[j][gt]:lt=me[j],ht=!0):P.samples>0&&Re.useMultisampledRTT(P)===!1?lt=Ee.get(P).__webglMultisampledFramebuffer:Array.isArray(me)?lt=me[gt]:lt=me,wt.copy(P.viewport),se.copy(P.scissor),we=P.scissorTest}else wt.copy(Ct).multiplyScalar($t).floor(),se.copy(fe).multiplyScalar($t).floor(),we=Le;if(gt!==0&&(lt=it),Yt.bindFramebuffer(Q.FRAMEBUFFER,lt)&&Yt.drawBuffers(P,lt),Yt.viewport(wt),Yt.scissor(se),Yt.setScissorTest(we),ht){let zt=Ee.get(P.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+j,zt.__webglTexture,gt)}else if(Jt){let zt=j;for(let ne=0;ne<P.textures.length;ne++){let me=Ee.get(P.textures[ne]);Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+ne,me.__webglTexture,gt,zt)}}else if(P!==null&&gt!==0){let zt=Ee.get(P.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,zt.__webglTexture,gt)}mt=-1};function Be(P){let j=Ee.get(P);return(j.__readFormat!==P.format||j.__readType!==P.type)&&(j.__readFormat=P.format,j.__readType=P.type,j.__formatReadable=mn.textureFormatReadable(P.format),j.__typeReadable=mn.textureTypeReadable(P.type)),j}this.readRenderTargetPixels=function(P,j,gt,lt,ht,Jt,pe,zt=0){if(!(P&&P.isWebGLRenderTarget)){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ne=Ee.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&pe!==void 0&&(ne=ne[pe],Array.isArray(ne)&&(ne=ne[0])),ne){Yt.bindFramebuffer(Q.FRAMEBUFFER,ne);try{let me=P.textures[zt],De=me.format,Ve=me.type;P.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+zt);let It=Be(me);if(It.__formatReadable===!1){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(It.__typeReadable===!1){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=P.width-lt&&gt>=0&&gt<=P.height-ht&&Q.readPixels(j,gt,lt,ht,Bt.convert(De),Bt.convert(Ve),Jt)}finally{let me=Pt!==null?Ee.get(Pt).__webglFramebuffer:null;Yt.bindFramebuffer(Q.FRAMEBUFFER,me)}}},this.readRenderTargetPixelsAsync=async function(P,j,gt,lt,ht,Jt,pe,zt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ne=Ee.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&pe!==void 0&&(ne=ne[pe],Array.isArray(ne)&&(ne=ne[0])),ne)if(j>=0&&j<=P.width-lt&&gt>=0&&gt<=P.height-ht){Yt.bindFramebuffer(Q.FRAMEBUFFER,ne);let me=P.textures[zt],De=me.format,Ve=me.type;P.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+zt);let It=Be(me);if(It.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(It.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ie=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,ie),Q.bufferData(Q.PIXEL_PACK_BUFFER,Jt.byteLength,Q.STREAM_READ),Q.readPixels(j,gt,lt,ht,Bt.convert(De),Bt.convert(Ve),0),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null);let vn=Pt!==null?Ee.get(Pt).__webglFramebuffer:null;Yt.bindFramebuffer(Q.FRAMEBUFFER,vn);let dn=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await t0(Q,dn,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,ie),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,Jt),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Q.deleteBuffer(ie),Q.deleteSync(dn),Jt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,j=null,gt=0){let lt=Math.pow(2,-gt),ht=Math.floor(P.image.width*lt),Jt=Math.floor(P.image.height*lt),pe=j!==null?j.x:0,zt=j!==null?j.y:0;Re.setTexture2D(P,0),Q.copyTexSubImage2D(Q.TEXTURE_2D,gt,0,0,pe,zt,ht,Jt),Yt.unbindTexture()},this.copyTextureToTexture=function(P,j,gt=null,lt=null,ht=0,Jt=0){let pe,zt,ne,me,De,Ve,It,ie,vn,dn=P.isCompressedTexture?P.mipmaps[Jt]:P.image;if(gt!==null)pe=gt.max.x-gt.min.x,zt=gt.max.y-gt.min.y,ne=gt.isBox3?gt.max.z-gt.min.z:1,me=gt.min.x,De=gt.min.y,Ve=gt.isBox3?gt.min.z:0;else{let He=Math.pow(2,-ht);pe=Math.floor(dn.width*He),zt=Math.floor(dn.height*He),P.isDataArrayTexture?ne=dn.depth:P.isData3DTexture?ne=Math.floor(dn.depth*He):ne=1,me=0,De=0,Ve=0}lt!==null?(It=lt.x,ie=lt.y,vn=lt.z):(It=0,ie=0,vn=0);let tn=Bt.convert(j.format),Je=Bt.convert(j.type),ge;j.isData3DTexture?(Re.setTexture3D(j,0),ge=Q.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(Re.setTexture2DArray(j,0),ge=Q.TEXTURE_2D_ARRAY):(Re.setTexture2D(j,0),ge=Q.TEXTURE_2D),Yt.activeTexture(Q.TEXTURE0),Yt.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,j.flipY),Yt.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),Yt.pixelStorei(Q.UNPACK_ALIGNMENT,j.unpackAlignment);let An=Yt.getParameter(Q.UNPACK_ROW_LENGTH),Xe=Yt.getParameter(Q.UNPACK_IMAGE_HEIGHT),Ti=Yt.getParameter(Q.UNPACK_SKIP_PIXELS),Ln=Yt.getParameter(Q.UNPACK_SKIP_ROWS),Pr=Yt.getParameter(Q.UNPACK_SKIP_IMAGES);Yt.pixelStorei(Q.UNPACK_ROW_LENGTH,dn.width),Yt.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,dn.height),Yt.pixelStorei(Q.UNPACK_SKIP_PIXELS,me),Yt.pixelStorei(Q.UNPACK_SKIP_ROWS,De),Yt.pixelStorei(Q.UNPACK_SKIP_IMAGES,Ve);let os=P.isDataArrayTexture||P.isData3DTexture,_i=j.isDataArrayTexture||j.isData3DTexture;if(P.isDepthTexture){let He=Ee.get(P),Nn=Ee.get(j),yi=Ee.get(He.__renderTarget),on=Ee.get(Nn.__renderTarget);Yt.bindFramebuffer(Q.READ_FRAMEBUFFER,yi.__webglFramebuffer),Yt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,on.__webglFramebuffer);for(let Dn=0;Dn<ne;Dn++)os&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Ee.get(P).__webglTexture,ht,Ve+Dn),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Ee.get(j).__webglTexture,Jt,vn+Dn)),Q.blitFramebuffer(me,De,me+pe,De+zt,It,ie,It+pe,ie+zt,Q.DEPTH_BUFFER_BIT,Q.NEAREST);Yt.bindFramebuffer(Q.READ_FRAMEBUFFER,null),Yt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(ht!==0||P.isRenderTargetTexture||Ee.has(P)){let He=Ee.get(P),Nn=Ee.get(j);Yt.bindFramebuffer(Q.READ_FRAMEBUFFER,Y),Yt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,ut);for(let yi=0;yi<ne;yi++)os?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,He.__webglTexture,ht,Ve+yi):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,He.__webglTexture,ht),_i?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Nn.__webglTexture,Jt,vn+yi):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Nn.__webglTexture,Jt),ht!==0?Q.blitFramebuffer(me,De,me+pe,De+zt,It,ie,It+pe,ie+zt,Q.COLOR_BUFFER_BIT,Q.NEAREST):_i?Q.copyTexSubImage3D(ge,Jt,It,ie,vn+yi,me,De,pe,zt):Q.copyTexSubImage2D(ge,Jt,It,ie,me,De,pe,zt);Yt.bindFramebuffer(Q.READ_FRAMEBUFFER,null),Yt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else _i?P.isDataTexture||P.isData3DTexture?Q.texSubImage3D(ge,Jt,It,ie,vn,pe,zt,ne,tn,Je,dn.data):j.isCompressedArrayTexture?Q.compressedTexSubImage3D(ge,Jt,It,ie,vn,pe,zt,ne,tn,dn.data):Q.texSubImage3D(ge,Jt,It,ie,vn,pe,zt,ne,tn,Je,dn):P.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,Jt,It,ie,pe,zt,tn,Je,dn.data):P.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,Jt,It,ie,dn.width,dn.height,tn,dn.data):Q.texSubImage2D(Q.TEXTURE_2D,Jt,It,ie,pe,zt,tn,Je,dn);Yt.pixelStorei(Q.UNPACK_ROW_LENGTH,An),Yt.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Xe),Yt.pixelStorei(Q.UNPACK_SKIP_PIXELS,Ti),Yt.pixelStorei(Q.UNPACK_SKIP_ROWS,Ln),Yt.pixelStorei(Q.UNPACK_SKIP_IMAGES,Pr),Jt===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0&&Q.generateMipmap(ge),Yt.unbindTexture()},this.initRenderTarget=function(P){Ee.get(P).__webglFramebuffer===void 0&&Re.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Re.setTextureCube(P,0):P.isData3DTexture?Re.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Re.setTexture2DArray(P,0):Re.setTexture2D(P,0),Yt.unbindTexture()},this.resetState=function(){pt=0,ct=0,Pt=null,Yt.reset(),qt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=je._getDrawingBufferColorSpace(t),e.unpackColorSpace=je._getUnpackColorSpace()}};var H0={type:"change"},hf={type:"start"},G0={type:"end"},$h=new yr,z0=new Ci,tb=Math.cos(70*qd.DEG2RAD),Xn=new X,Ei=2*Math.PI,an={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},cf=1e-6,jh=class extends ol{constructor(t,e=null){super(t,e),this.state=an.NONE,this.target=new X,this.cursor=new X,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Er.ROTATE,MIDDLE:Er.DOLLY,RIGHT:Er.PAN},this.touches={ONE:Tr.ROTATE,TWO:Tr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new X,this._lastQuaternion=new Ii,this._lastTargetPosition=new X,this._quat=new Ii().setFromUnitVectors(t.up,new X(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ya,this._sphericalDelta=new Ya,this._scale=1,this._panOffset=new X,this._rotateStart=new ce,this._rotateEnd=new ce,this._rotateDelta=new ce,this._panStart=new ce,this._panEnd=new ce,this._panDelta=new ce,this._dollyStart=new ce,this._dollyEnd=new ce,this._dollyDelta=new ce,this._dollyDirection=new X,this._mouse=new ce,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=nb.bind(this),this._onPointerDown=eb.bind(this),this._onPointerUp=ib.bind(this),this._onContextMenu=hb.bind(this),this._onMouseWheel=ab.bind(this),this._onKeyDown=ob.bind(this),this._onTouchStart=lb.bind(this),this._onTouchMove=cb.bind(this),this._onMouseDown=sb.bind(this),this._onMouseMove=rb.bind(this),this._interceptControlDown=ub.bind(this),this._interceptControlUp=db.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=an.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(H0),this.update(),this.state=an.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Xn.copy(e).sub(this.target),Xn.applyQuaternion(this._quat),this._spherical.setFromVector3(Xn),this.autoRotate&&this.state===an.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Ei:n>Math.PI&&(n-=Ei),s<-Math.PI?s+=Ei:s>Math.PI&&(s-=Ei),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Xn.setFromSpherical(this._spherical),Xn.applyQuaternion(this._quatInverse),e.copy(this.target).add(Xn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let l=Xn.length();o=this._clampDistance(l*this._scale);let u=l-o;this.object.position.addScaledVector(this._dollyDirection,u),this.object.updateMatrixWorld(),r=!!u}else if(this.object.isOrthographicCamera){let l=new X(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=u!==this.object.zoom;let h=new X(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(l),this.object.updateMatrixWorld(),o=Xn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):($h.origin.copy(this.object.position),$h.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot($h.direction))<tb?this.object.lookAt(this.target):(z0.setFromNormalAndCoplanarPoint(this.object.up,this.target),$h.intersectPlane(z0,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>cf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>cf||this._lastTargetPosition.distanceToSquared(this.target)>cf?(this.dispatchEvent(H0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Ei/60*this.autoRotateSpeed*t:Ei/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Xn.setFromMatrixColumn(e,0),Xn.multiplyScalar(-t),this._panOffset.add(Xn)}_panUp(t,e){this.screenSpacePanning===!0?Xn.setFromMatrixColumn(e,1):(Xn.setFromMatrixColumn(e,0),Xn.crossVectors(this.object.up,Xn)),Xn.multiplyScalar(t),this._panOffset.add(Xn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Xn.copy(s).sub(this.target);let r=Xn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,l=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ei*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ei*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ei*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ei*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,l=(t.pageY+e.y)*.5;this._updateZoomParameters(o,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ce,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function eb(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function nb(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function ib(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(G0),this.state=an.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function sb(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Er.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=an.DOLLY;break;case Er.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=an.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=an.ROTATE}break;case Er.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=an.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=an.PAN}break;default:this.state=an.NONE}this.state!==an.NONE&&this.dispatchEvent(hf)}function rb(i){switch(this.state){case an.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case an.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case an.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function ab(i){this.enabled===!1||this.enableZoom===!1||this.state!==an.NONE||(i.preventDefault(),this.dispatchEvent(hf),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(G0))}function ob(i){this.enabled!==!1&&this._handleKeyDown(i)}function lb(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Tr.ROTATE:if(this.enableRotate===!1){this.state=an.NONE;break}this._handleTouchStartRotate(i),this.state=an.TOUCH_ROTATE;break;case Tr.PAN:if(this.enablePan===!1){this.state=an.NONE;break}this._handleTouchStartPan(i),this.state=an.TOUCH_PAN;break;default:this.state=an.NONE}break;case 2:switch(this.touches.TWO){case Tr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=an.TOUCH_DOLLY_PAN;break;case Tr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=an.TOUCH_DOLLY_ROTATE;break;default:this.state=an.NONE}break;default:this.state=an.NONE}this.state!==an.NONE&&this.dispatchEvent(hf)}function cb(i){switch(this._trackPointer(i),this.state){case an.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case an.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case an.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case an.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=an.NONE}}function hb(i){this.enabled!==!1&&i.preventDefault()}function ub(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function db(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var de={q:null,live:0,fell:{},pc:{}},fb=`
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
.grleg .grlf>summary{cursor:pointer;font-size:12.5px;color:#666;text-decoration:underline;margin:2px 0}`;function oe(i,t){let e=i*374761393+t*668265263;return e=(e^e>>>13)*1274126177,((e^e>>>16)>>>0)/4294967295}function mi(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),l=r*r*(3-2*r),u=oe(e,n),h=oe(e+1,n),d=oe(e,n+1),x=oe(e+1,n+1);return u+(h-u)*o+(d-u)*l+(u-h-d+x)*o*l}function fn(i,t,e=5){let n=0,s=.5,r=1;for(let o=0;o<e;o++)n+=s*mi(i*r,t*r),r*=2.03,s*=.5;return n}function uf(i,t,e=4){let n=0,s=.5,r=1;for(let o=0;o<e;o++){let l=1-Math.abs(mi(i*r,t*r)*2-1);n+=s*l*l,r*=2.1,s*=.5}return n}var te=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},Hn=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e];function pb(i,t){let[e,n,s]=i.map(_=>_/255),r=Math.max(e,n,s),o=Math.min(e,n,s),l=(r+o)/2,u=0,h=0,d=r-o;d>1e-6&&(u=l>.5?d/(2-r-o):d/(r+o),h=r===e?(n-s)/d+(n<s?6:0):r===n?(s-e)/d+2:(e-n)/d+4,h/=6),u=Math.min(1,u*1.5+.08),l=t?Math.min(.36,Math.max(.24,l)):Math.min(.62,Math.max(.42,l));let x=l<.5?l*(1+u):l+u-l*u,p=2*l-x,g=_=>(_=(_+1)%1,_<1/6?p+(x-p)*6*_:_<.5?x:_<2/3?p+(x-p)*(2/3-_)*6:p);return[g(h+1/3)*255,g(h)*255,g(h-1/3)*255]}var $s=new Map;function Qh(i){let t=0;for(let e=0;e<i.hn.length;e+=97)t+=i.hn[e]*(e+1);return(i.dataView&&i.place?"dv|":i.plain&&i.place?"pl|":"")+(i.place&&window.gsmNoRef?"nr|":"")+i.VX+","+i.VY+","+i.notes.length+","+t.toFixed(4)+","+i.notes.map(e=>e.k+":"+e.e+":"+Math.round(e.x)+":"+Math.round(e.y)).join(";")}async function W0(i,t){let e=t.__T||de.T,n=de.OPT||{},s=n.touch;if(!document.getElementById("gsm-relcss")){let a=document.createElement("style");a.id="gsm-relcss",a.textContent=fb,document.head.appendChild(a)}let r=t.VX,o=t.VY,l=t.CX,u=t.CY,h=(r-1)*l,d=(o-1)*u,x=58,p=.45,g=t.place||null,_=g&&!t.dataView?g:null,L=!!(g&&!_),m=document.createElement("div");m.className="grel pnet";{let a=i.querySelector(".grel");m.style.cssText="position:fixed;left:0;top:0;z-index:-1;visibility:hidden;pointer-events:none;box-sizing:content-box;width:"+(a&&a.clientWidth||i.clientWidth)+"px"}let y=!0;m._of=t,i.appendChild(m);let E=document.createElement("div");E.className="lbs",m.appendChild(E);let F=document.createElement("div");F.className="attr",F.style.display="none",F.textContent="Imagery \xA9 Esri, Maxar, Earthstar Geographics, and the GIS User Community \xB7 Powered by Esri",m.appendChild(F);let A=document.createElement("div");A.className="busy",A.textContent="Building the landscape\u2026",m.appendChild(A);let z=document.createElement("div");z.className="grbrand",z.innerHTML="<b>THE BEAR CANYON METHOD</b> \xB7 BY OPERATIONAL COHERENCE",z.style.display="none",z._of=t,i.appendChild(z);let k=document.createElement("div");k.className="grleg",k.style.display="none",k._of=t,i.appendChild(k);function M(a,c,f){let v=Math.max(0,Math.min(r-1.001,c/l)),b=Math.max(0,Math.min(o-1.001,f/u)),w=v|0,T=b|0,N=v-w,D=b-T,I=(U,O)=>a[O*r+U];return I(w,T)*(1-N)*(1-D)+I(w+1,T)*N*(1-D)+I(w,T+1)*(1-N)*D+I(w+1,T+1)*N*D}let C=12,Z=28,q=24,tt=65,$=(t.notes||[]).filter(a=>a.e!=null),it=(a,c)=>{let f=1e9;for(let v of $){let b=(v.x-a)**2+(v.y-c)**2;b<f&&(f=b)}return Math.sqrt(f)},Y=220,ut=Math.max(2,Math.round(Y*d/h)),pt=new Float32Array(Y*ut);if(!_&&$.length)for(let a=0;a<ut;a++)for(let c=0;c<Y;c++)pt[a*Y+c]=it(c/(Y-1)*h,a/(ut-1)*d);let ct=(a,c)=>{let f=Math.max(0,Math.min(Y-1.001,a/h*(Y-1))),v=Math.max(0,Math.min(ut-1.001,c/d*(ut-1))),b=f|0,w=v|0,T=f-b,N=v-w,D=(I,U)=>pt[U*Y+I];return D(b,w)*(1-T)*(1-N)+D(b+1,w)*T*(1-N)+D(b,w+1)*(1-T)*N+D(b+1,w+1)*T*N},Pt=(a,c)=>_||!$.length?1:1-te(C,Z,ct(a,c)),mt=(a,c)=>_||!$.length?1:1-te(q,tt,ct(a,c)),bt=0;if(!_)if(t.__hneu!=null)bt=t.__hneu;else{let a=Array.from(t.hn).sort((c,f)=>c-f);bt=a[a.length>>1]}let wt=(a,c)=>{let f=M(t.hn,a,c)*x;if(_)return f;let v=mt(a,c);return v>.999?f:f*v+(bt*x+(fn(a*.02+40,c*.02-9,3)-.5)*9)*(1-v)},se=_?156543.03392*Math.cos(Math.atan(Math.sinh(Math.PI*(1-2*(_.Y0+d/2/_.k)/256))))/_.k:1,we=_&&_.elev&&_.elev.hi>_.elev.lo?(_.elev.hi-_.elev.lo)/se:0,yt=we?Math.max(1,Math.min(2.5,140/we)):2.5,Kt=yt>1.05?"with heights exaggerated "+Math.round(yt*10)/10+"\xD7 so its slopes and benches show":"true to scale";function Qt(a,c){let f=Math.floor(a),v=Math.floor(c),b=9,w=9,T=0;for(let N=-1;N<=1;N++)for(let D=-1;D<=1;D++){let I=f+N,U=v+D,O=I+oe(I,U)-a,H=U+oe(U+71,I+13)-c,G=O*O+H*H;G<b?(w=b,b=G,T=oe(I+5,U+3)):G<w&&(w=G)}return[Math.sqrt(b),Math.sqrt(w),T]}let le=6,$t=(a,c,f)=>{let v=f/le+a*.025-c*.012+(fn(a*.05+11,c*.05,3)-.5)*1.8,b=(fn(a*.13+3,c*.13+8,4)-.5)*1.3,w=Qt(a*.13+b*.5,c*.16)[2]-.5,T=Qt(a*.34+9,c*.34+b)[2]-.5;return v+.3*Math.sin(v*2.1+1.3)+b+w*.6+T*.12},Ut=(a,c,f)=>{let v=f/le+a*.025-c*.012+(fn(a*.05+11,c*.05,3)-.5)*1.8;return v+.3*Math.sin(v*2.1+1.3)+.12*Math.sin(v*4.7)};function jt(a,c){if(_)return _.elev?_.elev(a,c)/se*yt:0;let f=.6,v=(wt(a+f,c)-wt(a-f,c))/(2*f),b=(wt(a,c+f)-wt(a,c-f))/(2*f),w=Math.hypot(v,b),T=te(.25,1.1,w),N=w>1e-4?-b/w:1,D=w>1e-4?v/w:0,I=a*N+c*D,U=(a*v+c*b)/(w||1),O=(uf(I*.18+mi(a*.04,c*.04)*2,U*.025,3)-.4)*1.6*T,H=wt(a,c),G=Ut(a,c,H),B=Math.floor(G),W=G-B,V=.2+.8*te(.55,.7,oe(B+77,31)*.6+mi(a*.035+B*1.7,c*.035-B*.9)*.7),at=te(.5,1.25,w)*te(.2,.45,fn(I*.07+B*3.7,U*.05+5,3)),et=(te(.68,.9,W)-W+.29)*le*.95*at*V;return H+O*(1-.5*at)+et+(fn(a*.08+3,c*.08+7,4)-.5)*1.1*(1-.8*at)+(fn(a*.35,c*.35,3)-.5)*.3*(1-.6*at)}let Ct=t.emo.length,fe=t.emo.map(a=>/accept/i.test(a[0])?0:/indiff/i.test(a[0])?1:/distrust/i.test(a[0])?2:/aggress/i.test(a[0])?3:4),Le=fe.indexOf(4),xe=t.notes.filter(a=>a.e!=null),ze=t.emo.map((a,c)=>pb(a[1],c===Le)),We=fe.indexOf(1),pn=[];if(We>=0&&!_){let a=xe.filter(b=>b.e===We),c=a.map((b,w)=>w),f=b=>c[b]===b?b:c[b]=f(c[b]),v=[];for(let b=0;b<a.length;b++)for(let w=b+1;w<a.length;w++)v.push([Math.hypot(a[b].x-a[w].x,a[b].y-a[w].y),b,w]);v.sort((b,w)=>b[0]-w[0]).forEach(([b,w,T])=>{b>95||f(w)===f(T)||(c[f(w)]=f(T),pn.push([a[w].x,a[w].y,a[T].x,a[T].y]))})}let rn=(a,c)=>{let f=0;return pn.forEach(([v,b,w,T])=>{let N=w-v,D=T-b,I=Math.max(0,Math.min(1,((a-v)*N+(c-b)*D)/(N*N+D*D||1))),U=(v+I*N-a)**2+(b+I*D-c)**2;f+=2.4*Math.exp(-U/(2*8*8))}),f};await e("land",0);let En=_||t.__ground?"":gb([de.RS||6,n.lander==="js"?1:0,r,o,l,u,h,d,bt,Ct,...fe,$.length,...$.flatMap(a=>[a.x,a.y,a.e])],t.hn),Tn=window.gsmLandGen||0,hn=En?($s.get(Qh(t)+En)||{}).hGrid?null:await Ms.get(En):null,Un=En?hn?hn.ef:($s.get(Qh(t)+En)||{}).ef:null;t.__ground||(de.FROM=hn?"saved":Un?"kept":"fresh"),await e("land",.02);let kt={w:150};if(kt.h=Math.round(kt.w*d/h),kt.a=new Float32Array(kt.w*kt.h*(Ct+3)),Un&&Un.length===kt.a.length)kt.a.set(Un);else for(let a=0;a<kt.h;a++,await e("land",.1*a/kt.h))for(let c=0;c<kt.w;c++){let f=c/(kt.w-1)*h,v=a/(kt.h-1)*d,b=new Float32Array(Ct),w=(a*kt.w+c)*(Ct+3);xe.forEach(W=>{b[W.e]+=Math.exp(-((W.x-f)**2+(W.y-v)**2)/(2*26*26))}),pn.length&&(b[We]+=rn(f,v));let T=0,N=0;for(let W=0;W<Ct;W++){let V=(b[W]*(W===Le?1.6:1))**2.2;kt.a[w+W]=V,N+=V,T+=b[W]}for(let W=0;W<Ct;W++)kt.a[w+W]/=N||1;kt.a[w+Ct]=te(.04,.5,T),kt.a[w+Ct+2]=pn.length?te(.9,2,rn(f,v)):0;let D=[...b.keys()].sort((W,V)=>b[V]-b[W]),I=D[0],U=D[1],O=b[I],H=b[U];kt.a[w+Ct+1]=Math.abs(fe[I]-fe[U])<2||fe[I]===1||fe[U]===1||H<.03?0:te(.22,.42,H/(O+H));let G=-1,B=0;if(xe.forEach(W=>{let V=Math.exp(-((W.x-f)**2+(W.y-v)**2)/128);V>B&&(B=V,G=W.e)}),G>=0){let W=te(.25,.7,B)*(1-kt.a[w+G]);if(W>.001){for(let V=0;V<Ct;V++)kt.a[w+V]=kt.a[w+V]*(1-W)+(V===G?W:0);kt.a[w+Ct+1]*=1-W,G!==We&&(kt.a[w+Ct+2]*=1-W),kt.a[w+Ct]=Math.max(kt.a[w+Ct],W)}}{let W=Pt(f,v);kt.a[w+Ct]*=W,kt.a[w+Ct+1]*=W}}function Q(a,c){let f=Math.min(kt.w-1.001,a/h*(kt.w-1)),v=Math.min(kt.h-1.001,c/d*(kt.h-1)),b=f|0,w=v|0,T=f-b,N=v-w,D=(O,H,G)=>kt.a[(H*kt.w+O)*(Ct+3)+G],I=O=>D(b,w,O)*(1-T)*(1-N)+D(b+1,w,O)*T*(1-N)+D(b,w+1,O)*(1-T)*N+D(b+1,w+1,O)*T*N,U=[0,0,0];for(let O=0;O<Ct;O++){let H=I(O);U=[U[0]+ze[O][0]*H,U[1]+ze[O][1]*H,U[2]+ze[O][2]*H]}return[U,I(Ct),I(Ct+1),I(Ct+2)]}let Yn=(a,c)=>{if(_)return 0;let[,f,v,b]=Q(a,c);return(1-te(.04,.3,f))*(1-te(.02,.15,Math.max(v,b)))},un=(a,c)=>{if(_)return 0;let[,f,v,b]=Q(a,c);return(1-te(.3,.8,f))*(1-te(.02,.15,v))*(1-te(.05,.4,b))},mn=(a,c)=>{let f=Math.min(kt.w-1,Math.round(a/h*(kt.w-1))),v=Math.min(kt.h-1,Math.round(c/d*(kt.h-1))),b=[];for(let w=0;w<Ct;w++){let T=(N,D)=>kt.a[(Math.max(0,Math.min(kt.h-1,D))*kt.w+Math.max(0,Math.min(kt.w-1,N)))*(Ct+3)+w];b.push((2*T(f,v)+T(f-1,v)+T(f+1,v)+T(f,v-1)+T(f,v+1))/6)}return b},Yt=(a,c)=>{if(_||We<0)return 0;let[,f,v,b]=Q(a,c),w=mn(a,c),T=w[We],N=0;w.forEach((U,O)=>{O!==We&&U>N&&(N=U)});let D=fe.indexOf(0),I=te(.3,.6,f);return te(.12,.28,T)*(1-te(.15,.6,b))*(1-te(.02,.15,v))*(1-te(.9,.98,T)*te(.7,.95,f))*(1-te(.52,.7,N)*I)*(1-(D<0?0:te(.2,.4,w[D]))*I)*te(7,12,ct(a,c))},xn=0;function Ee(a,c){if(_){if(!_.elev)return 0;let Tt=0,Ht=0;for(let Lt=-2;Lt<=2;Lt++)for(let _e=-2;_e<=2;_e++){let Me=Math.exp(-(Lt*Lt+_e*_e)/2.4);Tt+=Me*_.elev(Math.max(0,Math.min(h,a+Lt*.36)),Math.max(0,Math.min(d,c+_e*.36))),Ht+=Me}return Tt/Ht/se*yt}let f=.6,v=(wt(a+f,c)-wt(a-f,c))/(2*f),b=(wt(a,c+f)-wt(a,c-f))/(2*f),w=Math.hypot(v,b),T=te(.25,1.1,w),N=w>1e-4?-b/w:1,D=w>1e-4?v/w:0,I=a*N+c*D,U=(a*v+c*b)/(w||1),O=(uf(I*.18+mi(a*.04,c*.04)*2,U*.025,3)-.4)*1.6*T,H=wt(a,c),G=$t(a,c,H),B=Math.floor(G),W=G-B,V=.2+.8*te(.55,.7,oe(B+77,31)*.6+mi(a*.035+B*1.7,c*.035-B*.9)*.7),at=te(.5,1.25,w)*te(.2,.45,fn(a*.07+B*3.7,c*.07+5,3)),et=Yn(a,c),xt=(.8+.2*Pt(a,c))*(1-.92*et)*(1-.8*Yt(a,c)),J=(te(.62,.86,W)-W+.29)*le*1*at*V*xt,rt=a+(fn(a*.3,c*.3,3)-.5)*5,nt=c+(fn(a*.3+50,c*.3,3)-.5)*5,dt=te(.3,1.2,w),_t=Qt(rt*.24,nt*.24),At=Qt(rt*.6+4,nt*.6),St=(-(1-te(0,.13,_t[1]-_t[0]))*.3+(_t[2]-.5)*.9-(1-te(0,.14,At[1]-At[0]))*.05+(At[2]-.5)*.16)*dt*xt+(()=>{let Tt=te(.62,1.05,w)*Pt(a,c)*(1-et)*(1-Yt(a,c))*te(.32,.5,fn(a*.045+70,c*.045,2));if(Tt<.01)return 0;let Ht=(Lt,_e,Me)=>{let Xt=(a*.82+c*.57)/Lt+(fn(a*.05+Me,c*.05,3)-.5)*2.2,Dt=Math.floor((a*-.57+c*.82)/(Lt*2.1)+oe(Math.floor(Xt)+Me,9)*3),Te=Math.floor(Xt+oe(Dt,Me)*.5),Fe=Xt+oe(Dt,Me)*.5-Te;return(Fe<.84?Fe/.84:1-te(.84,1,Fe))*_e*(.35+.95*oe(Te*7+Me,Dt*5))-_e*.4};return(Ht(9.5,6.6,3)+Ht(3.8,1.5,17))*Tt})()+(uf(rt*.07,nt*.07,3)-.45)*2.2*dt+(fn(a*.9,c*.9,4)-.5)*.32*(.25+dt);return xn=J+St,H+O*.12*(1-.5*at)+xn*.3+(fn(a*.08+3,c*.08+7,4)-.5)*1.1*(1-.8*at)+(fn(a*.35,c*.35,3)-.5)*.3*(1-.6*at)}let Re=_?5:de.RS||6,R=Re*(r-1)+1,S=Re*(o-1)+1,ot=Qh(t)+En,Ot=$s.has(ot),ft=$s.get(ot)||(hn&&hn.h.length===R*S&&hn.f.length===R*S&&hn.ef.length===kt.a.length?{hGrid:hn.h,flow:hn.f,raw:hn.r}:{}),Ft=!ft.hGrid&&!t.__ground,Gt=!!t.__ground,st=ft.hGrid||new Float32Array(R*S),Mt=1e9,Vt=new Float32Array(R*S),K=2*(r-1)+1,Et=2*(o-1)+1,vt=()=>{let a=new Float32Array(K*Et);for(let c=0;c<Et;c++)for(let f=0;f<K;f++)a[c*K+f]=wt(f/(K-1)*h,c/(Et-1)*d);return a};if(Gt){let a=t.__base,c=vt(),f=new Float32Array(R*S),v=(K-1)/(R-1),b=(Et-1)/(S-1);for(let w=0;w<c.length;w++)c[w]-=a.r[w];for(let w=0;w<S;w++){let T=Math.min(Et-1.001,w*b),N=T|0,D=T-N;for(let I=0;I<R;I++){let U=Math.min(K-1.001,I*v),O=U|0,H=U-O,G=N*K+O;f[w*R+I]=a.h[w*R+I]+(c[G]*(1-H)+c[G+1]*H)*(1-D)+(c[G+K]*(1-H)+c[G+K+1]*H)*D}}st=f,ft.hGrid=f,ft.flow=a.flow}let Wt=de.LAND={by:"JavaScript"},Bt=!_&&n.lander!=="js",qt=performance.now(),re=a=>{let c=performance.now();Wt[a]=c-qt,qt=c},Oe=0;if(!ft.hGrid&&Bt&&(Object.assign(Wt,await Op({W:h,H:d,K:Ct,VX:r,VY:o,CX:l,CY:u,MX:R,MY:S,NDW:Y,NDH:ut,EW:kt.w,EH:kt.h,EA:kt.a,NDG:pt,hn:t.hn,HNEU:bt,IND:We,ACC:fe.indexOf(0),KN:$.length,soft:de.soft},st,Vt,a=>e("land",.1+.65*a))),Oe=1),!ft.hGrid&&!Oe)for(let a=0;a<S;a++,await e("land",.1+.65*a/S))for(let c=0;c<R;c++){let f=Ee(c/(R-1)*h,a/(S-1)*d);st[a*R+c]=f,Vt[a*R+c]=xn}re("heights"),de.GL&&de.GL({pre:st});let Nt=ft.flow||new Float32Array(R*S);ft.flow=Nt;let Se=!1;if(Bt&&Ft){let a=await zp(st,Vt,R,S,c=>e("land",.75+.2*c));a&&(st.set(a[0]),Nt.set(a[1]),Se=!0),Wt.shape=Se?"worker":"page"}if(!_&&Ft&&!Se){let a=st.slice(),c=st,f=h/(R-1),v=12345,b=()=>(v=v*1664525+1013904223>>>0,v/4294967296),w=[],T=3,N=0;for(let O=-T;O<=T;O++)for(let H=-T;H<=T;H++){let G=Math.max(0,T-Math.hypot(H,O));G>0&&(w.push([O*R+H,G]),N+=G)}w.forEach(O=>O[1]/=N);let D=Math.round(R*S*.26);if(Bt)await Bp(c,a,Nt,R,S,w,v,D,O=>e("land",.75+.2*O));else for(let O=0;O<D;O++,O&1023||await e("land",.75+.2*O/D)){let H=5+b()*(R-11),G=5+b()*(S-11),B=0,W=0,V=1,at=1,et=0;for(let xt=0;xt<70;xt++){let J=H|0,rt=G|0,nt=H-J,dt=G-rt,_t=rt*R+J,At=c[_t],St=c[_t+1],Tt=c[_t+R],Ht=c[_t+R+1],Lt=(St-At)*(1-dt)+(Ht-Tt)*dt,_e=(Tt-At)*(1-nt)+(Ht-St)*nt,Me=At*(1-nt)*(1-dt)+St*nt*(1-dt)+Tt*(1-nt)*dt+Ht*nt*dt;B=B*.25-Lt*.75,W=W*.25-_e*.75;let Xt=Math.hypot(B,W);if(Xt<1e-6||(B/=Xt,W/=Xt,H+=B,G+=W,H<5||G<5||H>R-6||G>S-6))break;let Dt=H|0,Te=G|0,Fe=H-Dt,Qe=G-Te,Ae=Te*R+Dt,Ne=c[Ae]*(1-Fe)*(1-Qe)+c[Ae+1]*Fe*(1-Qe)+c[Ae+R]*(1-Fe)*Qe+c[Ae+R+1]*Fe*Qe-Me,qe=Math.max(-Ne,.01)*V*at*3.2;if(Nt[_t]+=at,et>qe||Ne>0){let ln=Ne>0?Math.min(Ne,et):(et-qe)*.25;et-=ln,c[_t]+=ln*(1-nt)*(1-dt),c[_t+1]+=ln*nt*(1-dt),c[_t+R]+=ln*(1-nt)*dt,c[_t+R+1]+=ln*nt*dt}else{let ln=Math.min((qe-et)*.22,-Ne);for(let[ei,bi]of w){let Bn=2.6+(c[_t+ei]-a[_t+ei]);c[_t+ei]-=ln*bi*Math.max(0,Math.min(1,Bn))}et+=ln}V=Math.sqrt(Math.max(.05,V*V-Ne*3)),V>3&&(V=3),at*=.975}}re("weather");let I=new Float32Array(c.length),U=new Float32Array(c.length);for(let O=0;O<c.length;O++)I[O]=c[O]-a[O];for(let O=0;O<3;O++,await e("land",.96))if(Bt)kp(I,U,R,S);else{for(let H=0;H<S;H++)for(let G=0;G<R;G++){let B=H*R+G,W=G>1?2:G,V=G<R-2?2:R-1-G;U[B]=(I[B-W]+2*I[B-(W&&1)]+3*I[B]+2*I[B+(V&&1)]+I[B+V])/9}for(let H=0;H<S;H++)for(let G=0;G<R;G++){let B=H*R+G,W=H>1?2:H,V=H<S-2?2:S-1-H;I[B]=(U[B-W*R]+2*U[B-(W&&1)*R]+3*U[B]+2*U[B+(V&&1)*R]+U[B+V*R])/9}}for(let O=0;O<c.length;O++)c[O]=a[O]+I[O]*1.15+Vt[O]*.85*(1-Math.min(.6,Nt[O]/60))}if(!_&&Ft&&!Se){let c=new Float32Array(st.length),f=new Float32Array(st.length);for(let v=0;v<2;v++,await e("land",.98)){if(Bt)Hp(st,c,f,R,S,6);else{for(let b=0;b<S;b++)for(let w=0;w<R;w++){let T=0;for(let N=-6;N<=6;N++)T+=st[b*R+Math.max(0,Math.min(R-1,w+N))];c[b*R+w]=T/(2*6+1)}for(let b=0;b<S;b++)for(let w=0;w<R;w++){let T=0;for(let N=-6;N<=6;N++)T+=c[Math.max(0,Math.min(S-1,b+N))*R+w];f[b*R+w]=T/(2*6+1)}}for(let b=0;b<st.length;b++){let w=st[b]-f[b];w>1.5&&(st[b]=f[b]+1.5+(w-1.5)*.3)}}}re("smooth"),de.GL&&de.GL({hGrid:st,FLOW:Nt,raw:Vt});let Ge=(a,c)=>Nt[Math.min(S-1,Math.round(c/d*(S-1)))*R+Math.min(R-1,Math.round(a/h*(R-1)))];for(let a=0;a<st.length;a++)st[a]<Mt&&(Mt=st[a]);if(ft.hGrid=st,Gt)t.__land({hGrid:st,EF:kt});else{ft.raw||(ft.raw=vt()),ft.ef=ft.ef||kt.a.slice(),de.SIG=X0(t),Ft&&En&&Ms.put(En,{ef:ft.ef,h:st,f:Nt,r:ft.raw},Tn);for(let a of[...$s.keys()])a!==ot&&$s.delete(a);$s.set(ot,ft)}let Zt=Mt-7;function Rt(a,c){let f=Math.max(0,Math.min(R-1.001,a/h*(R-1))),v=Math.max(0,Math.min(S-1.001,c/d*(S-1))),b=f|0,w=v|0,T=f-b,N=v-w,D=(I,U)=>st[U*R+I];return D(b,w)*(1-T)*(1-N)+D(b+1,w)*T*(1-N)+D(b,w+1)*(1-T)*N+D(b+1,w+1)*T*N}await e("paint",0);let ye=_?4096:de.TW||4096,Ke=Math.round(ye*d/h),gi=t.__into||null,li=gi?gi.tcv:ft.tcv||document.createElement("canvas");!gi&&!ft.tcv&&(li.width=ye,li.height=Ke);let ci=_?null:gi?gi.ncv:ft.ncv||document.createElement("canvas");ci&&!gi&&!ft.ncv&&(ci.width=ye,ci.height=Ke);let xi=_?null:gi?gi.mcv:ft.mcv||document.createElement("canvas");xi&&!gi&&!ft.mcv&&(xi.width=ye,xi.height=Ke);let bs=Re,hi=Math.floor((R-1)/bs)+1,as=Math.floor((S-1)/bs)+1,Rr=ft.hao||new Float32Array(hi*as);if(!_&&!ft.hao)for(let a=0;a<as;a++,await e("paint",.03*a/as))for(let c=0;c<hi;c++){let f=Math.min(h,c*bs/(R-1)*h),v=Math.min(d,a*bs/(S-1)*d),b=Rt(f,v),w=0;for(let T=0;T<8;T++){let N=T*Math.PI/4+.3,D=Math.cos(N),I=Math.sin(N),U=0;for(let O of[1.5,3,5,8,12,17,24]){let H=f+D*O,G=v+I*O;if(H<0||G<0||H>h||G>d)break;U=Math.max(U,(Rt(H,G)-b)/O)}w+=U/Math.sqrt(1+U*U)}Rr[a*hi+c]=w/8}_||(ft.hao=Rr);let wl=(a,c)=>{let f=Math.max(0,Math.min(hi-1.001,a/h*(R-1)/bs)),v=Math.max(0,Math.min(as-1.001,c/d*(S-1)/bs)),b=f|0,w=v|0,T=f-b,N=v-w,D=(I,U)=>Rr[U*hi+I];return D(b,w)*(1-T)*(1-N)+D(b+1,w)*T*(1-N)+D(b,w+1)*(1-T)*N+D(b+1,w+1)*T*N};async function Cr(a,c,f){c=c||[[0,0,ye,Ke]],f=f||{};let v=li.getContext("2d"),b=f.img||(f.img=v.createImageData(ye,Ke)),w=b.data,T=a&&a.data,N=ci?f.DT||(f.DT=new Float32Array(ye*Ke)):null,D=ci?f.RW||(f.RW=new Uint8Array(ye*Ke)):null,I=f.SWA||(f.SWA=new Uint8Array(ye*Ke)),U=f.EMA||(f.EMA=new Uint8Array(ye*Ke)),O=[98,108,62],H=[140,134,86],G=[124,96,66],B=[86,68,50],W=[122,118,112],V=[168,160,148],at=Lt=>.3*Lt[0]+.59*Lt[1]+.11*Lt[2],et=[184,170,150],xt=[176,144,126],J=[150,146,140],rt=[158,156,108],nt=[104,96,88],dt=[150,138,94],_t=[100,112,64],At=[66,80,50],St=[142,98,70],Tt=[100,74,56],Ht=[170,156,138];for(let Lt of c)for(let _e=Lt[1];_e<Lt[3];_e++,await e("paint",.03+.9*_e/Ke))for(let Me=Lt[0];Me<Lt[2];Me++){let Xt=Me/(ye-1)*h,Dt=_e/(Ke-1)*d,Te=h/ye*1.5,Fe=Rt(Xt,Dt),Qe=(Rt(Xt+Te,Dt)-Rt(Xt-Te,Dt))/(2*Te),Ae=(Rt(Xt,Dt+Te)-Rt(Xt,Dt-Te))/(2*Te),Ne=Math.hypot(Qe,Ae),qe=_?Te:.55,ln=(Rt(Xt+qe,Dt)-Rt(Xt-qe,Dt))/(2*qe),ei=(Rt(Xt,Dt+qe)-Rt(Xt,Dt-qe))/(2*qe),bi=Math.hypot(ln,ei),Bn=Math.min(1,Ge(Xt,Dt)/26),Jn=Rt(Xt+3*Te,Dt)+Rt(Xt-3*Te,Dt)+Rt(Xt,Dt+3*Te)+Rt(Xt,Dt-3*Te)-4*Fe,Ki=fn(Xt*.08,Dt*.08,4),Hr=mi(Xt*1.7,Dt*1.7),ds=oe(Me,_e),ga=fn(Xt*.05+9,Dt*.05,4),wo=te(.55,1.15,bi+(Ki-.5)*.5)*(1-Bn*.45),vp=Yt(Xt,Dt),Eo=Math.max(un(Xt,Dt),vp),Mp=_?1:Pt(Xt,Dt)*(1-Eo),Ls=wo*Mp,Du=(1-.6*Eo)*Math.min(1,te(.25,.55,bi+Bn*.2+(Ki-.5)*.6)*(1-Ls)+wo*(1-Mp)*.85),[Fu,bp,zr,Uu]=Q(Xt,Dt);_&&(zr=0);let ur,Vl,To,Sp=0,Ou=0;if(_)ur=Hn(O,H,te(.35,.75,ga)),Vl=Hn(G,B,te(-.2,-.9,Fe/x)*.8),To=Hn(W,V,Hr*.7).map(Pn=>Pn*(.92+.08*mi(Xt*.6,Dt*.6)));else{let Pn=Math.max(Ls,zr),Ns=Math.min(1,Du+te(-.4,-1,Fe/x)*.5*(1-.75*Eo)*(1-Ls));if(To=Vl=ur=[0,0,0],Pn>.003){let dr=Ne>1e-4?-Ae/Ne:1,Ds=Ne>1e-4?Qe/Ne:0,Gr=Xt*dr+Dt*Ds,Ro=(Xt*Qe+Dt*Ae)/(Ne||1),xa=$t(Xt,Dt,wt(Xt,Dt)),Vr=xa*3,Ji=Math.floor(xa),Ep=Vr-Math.floor(Vr),Tp=oe(Ji+300,17),Zg=te(.45,.6,xa-Ji)*(1-te(.9,.97,xa-Ji)),Kg=Tp<.42?Hn(et,J,oe(Ji+9,4)*.5):Tp<.75?Hn(xt,et,oe(Ji+2,8)*.6):Hn(J,xt,oe(Ji+5,1)*.4),Ap=te(.78,.98,Ep),Rp=1-te(0,.07,Ep),[Jg,$g]=Qt(Xt*.4+Vr*.2,Dt*.4+Vr*.6),ku=1-te(.015,.09,$g-Jg),Cp=(1-te(0,.06,Math.abs(Math.sin(Gr*.55+(mi(Xt*.2,Dt*.2)-.5)*4))))*te(.55,.75,oe(Ji+40,2)),jg=te(.62,.72,fn(Xt*.22+40,Dt*.22,3))*(1-ku)*.4,Qg=0,Pp=fn(Xt*2.2,Dt*2.2,3)-.5;To=Hn(Hn(Kg,rt,jg),nt,Math.max(Qg,ku*.2,Cp*.15,Ap*.2,Zg*.22)).map(tx=>tx*(1+Pp*.1)*(1+Rp*.04)),Sp=(-.32*Ap+.08*Rp-.45*ku-.25*Cp+.36*Pp)*.08}if(Ns>.003&&Ls<.997){let[dr,,Ds]=Qt(Xt*1.6,Dt*1.6),Gr=te(.3,.16,dr)*te(.62,.75,Ds);Vl=Hn(Hn(St,Tt,te(-.2,-.9,Fe/x)*.8+(mi(Xt*.3,Dt*.3)-.5)*.5),Ht.map(Ro=>Ro*(.8+.25*Ds)),0)}if(Ns<.997&&Ls<.997){let dr=mi(Xt*6.5,Dt*6.5)*.65+mi(Xt*13.1,Dt*13.1)*.35,Ds=fn(Xt*.6+7,Dt*.6-3,2);ur=Hn(Hn(_t,dt,te(.3,.7,ga)),At,te(.55,.85,Ds)*.3).map(Ji=>Ji*(.94+.12*dr)),Ou+=(.06*(dr-.5)+.08*(Ds-.5))*(1-Ns);let Gr=mi(Xt*22+mi(Xt*3,Dt*3)*2,Dt*5.5)-.5,Ro=te(.62,.74,fn(Xt*.18-13,Dt*.18+5,3))*(1-te(.4,.75,ga)),xa=te(.5,.72,fn(Xt*.035+21,Dt*.035-4,3)),Vr=te(.55,.8,oe(Me*3+1,_e*7+2));ur=Hn(ur.map(Ji=>Ji*(1+Gr*.14)),Hn(St,Ht,.35+Vr*.35),Ro*.7),ur=Hn(ur,[92,78,58],xa*.35*(.6+.4*mi(Xt*2.5,Dt*2.5))),Ou+=(Gr*.05+Vr*Ro*.08)*(1-Ns)}}let Bu=(_e*ye+Me)*4,ni=T?[T[Bu],T[Bu+1],T[Bu+2]]:Hn(Hn(ur,Vl,Du+te(-.4,-1,Fe/x)*.5*(1-.75*Eo)*(1-Ls)),To,Ls),qg=T?1:_?.93+.14*ds:.96+.08*ds;ni=ni.map(Pn=>Pn*qg);let Ao=Math.max(-.28,Math.min(.18,-Jn*(_?.5:.11)));if(!_){Ao=Math.max(-.3,Ao*.5-wl(Xt,Dt)*.12);let Pn=Rt(Xt+Te,Dt)+Rt(Xt-Te,Dt)+Rt(Xt,Dt+Te)+Rt(Xt,Dt-Te)-4*Fe;Ao+=Math.min(.1,Math.max(0,-Pn-.02)*.6)*te(.15,.5,Ne)}if(ni=ni.map(Pn=>Pn*(1+Ao)),_){let Pn=(Rt(Xt+Te,Dt)-Rt(Xt-Te,Dt))/(2*Te),Ns=(Rt(Xt,Dt+Te)-Rt(Xt,Dt-Te))/(2*Te),dr=Math.hypot(Pn,Ns,1),Ds=((Pn+Ns)*.7071+1)*.7071/dr/.7071-1;ni=ni.map(Gr=>Math.min(255,Gr*(1+Math.max(-.2,Math.min(.12,Ds*.3)))))}zr>.01&&(ni=Hn(ni,To.map(Pn=>Pn*(1+Ao)),zr*.85));let wp=at(ni),Yg=at(Fu)||1;if(ni=Hn(ni,_?Fu:Fu.map(Pn=>Math.min(255,Pn*wp/Yg*1.05)),(_?t.plain?0:.42:p)*bp*(1-zr)),Uu>.01&&!(_&&t.plain)){let Pn=Math.max(.72,Math.min(1.12,.45+.55*wp/122));ni=Hn(ni,ze[We].map(Ns=>Ns*Pn),.8*Uu)}let Wl=(_e*ye+Me)*4;if(w[Wl]=ni[0],w[Wl+1]=ni[1],w[Wl+2]=ni[2],w[Wl+3]=255,N){let Pn=Math.max(Ls,zr);N[_e*ye+Me]=Ou*(1-Pn)+Sp*Pn,D[_e*ye+Me]=Pn*255,I[_e*ye+Me]=255*Math.min(1,Du+te(-.4,-1,Fe/x)*.5*(1-.75*Eo)*(1-Ls)),U[_e*ye+Me]=255*Math.min(1,Math.max(bp*(1-zr)*(1-.5*vp),Uu))}}if(c.forEach(Lt=>v.putImageData(b,0,0,Lt[0],Lt[1],Lt[2]-Lt[0],Lt[3]-Lt[1])),N){let Lt=ci.getContext("2d"),_e=f.ni||(f.ni=Lt.createImageData(ye,Ke)),Me=_e.data,Xt=.5/(h/ye),Dt=c.map(Ae=>[Ae[0]?Ae[0]+1:0,Ae[1]?Ae[1]+1:0,Ae[2]<ye?Ae[2]-1:ye,Ae[3]<Ke?Ae[3]-1:Ke]);for(let Ae of Dt)for(let Ne=Ae[1];Ne<Ae[3];Ne++,await e("paint",.93+.05*Ne/Ke))for(let qe=Ae[0];qe<Ae[2];qe++){let ln=N[Ne*ye+Math.max(0,qe-1)],ei=N[Ne*ye+Math.min(ye-1,qe+1)],bi=N[Math.max(0,Ne-1)*ye+qe],Bn=N[Math.min(Ke-1,Ne+1)*ye+qe],Jn=-(ei-ln)/2*Xt,Ki=(Bn-bi)/2*Xt,Hr=Math.hypot(Jn,Ki,1),ds=(Ne*ye+qe)*4;Me[ds]=(Jn/Hr*.5+.5)*255,Me[ds+1]=(Ki/Hr*.5+.5)*255,Me[ds+2]=(1/Hr*.5+.5)*255,Me[ds+3]=255}Dt.forEach(Ae=>Lt.putImageData(_e,0,0,Ae[0],Ae[1],Ae[2]-Ae[0],Ae[3]-Ae[1]));let Te=xi.getContext("2d"),Fe=f.mi||(f.mi=Te.createImageData(ye,Ke)),Qe=Fe.data;for(let Ae of c)for(let Ne=Ae[1];Ne<Ae[3];Ne++)for(let qe=Ae[0];qe<Ae[2];qe++){let ln=Ne*ye+qe;Qe[4*ln]=D[ln],Qe[4*ln+1]=I[ln],Qe[4*ln+2]=U[ln],Qe[4*ln+3]=255}c.forEach(Ae=>Te.putImageData(Fe,0,0,Ae[0],Ae[1],Ae[2]-Ae[0],Ae[3]-Ae[1]))}}function tu(a){let c=!a||!a.hGrid||a.hGrid.length!==st.length||!a.EF,f=new Float32Array((R+1)*(S+1)),v=Ct+3,b=kt.w,w=kt.h,T=!c&&a.EF.a&&a.EF.a.length===kt.a.length;if(!c)for(let G=0;G<S;G++)for(let B=0;B<R;B++){let W=G*R+B,V=Math.abs(st[W]-a.hGrid[W])>.12?1:0;if(!V)if(!T)V=1;else{let at=(Math.round(G/(S-1)*(w-1))*b+Math.round(B/(R-1)*(b-1)))*v;for(let et=0;et<v;et++)if(Math.abs(kt.a[at+et]-a.EF.a[at+et])>.02){V=1;break}}f[(G+1)*(R+1)+B+1]=V+f[G*(R+1)+B+1]+f[(G+1)*(R+1)+B]-f[G*(R+1)+B]}let N=(G,B,W,V)=>f[(V+1)*(R+1)+W+1]-f[B*(R+1)+W+1]-f[(V+1)*(R+1)+G]+f[B*(R+1)+G],D=48,I=26,U=[],O=G=>Math.max(0,Math.min(R-1,Math.floor(G/h*(R-1)))),H=G=>Math.max(0,Math.min(S-1,Math.floor(G/d*(S-1))));for(let G=0;G<Ke;G+=D)for(let B=0;B<ye;B+=D){let W=B/(ye-1)*h-I,V=Math.min(ye,B+D)/(ye-1)*h+I,at=G/(Ke-1)*d-I,et=Math.min(Ke,G+D)/(Ke-1)*d+I;if(!c&&N(O(W),H(at),Math.min(R-1,O(V)+1),Math.min(S-1,H(et)+1))<=0)continue;let xt=[Math.max(0,B-2),Math.max(0,G-2),Math.min(ye,B+D+2),Math.min(Ke,G+D+2)];xt.k=B+","+G,xt.x=(B+D/2)/(ye-1)*h,xt.y=(G+D/2)/(Ke-1)*d,U.push(xt)}return U}let eu=null,sa={};if(gi||!ft.tcv){let a=0,c=de.PAINT={by:"JavaScript"};if(!_&&n.painter!=="js")try{Object.assign(c,await Gp({TW:ye,TH:Ke,W:h,H:d,K:Ct,VX:r,VY:o,MX:R,MY:S,AOW:hi,AOH:as,NDW:Y,NDH:ut,EF:kt,hGrid:st,FLOW:Nt,HAO:Rr,NDG:pt,hn:t.hn,HNEU:bt,IND:We,ACC:fe.indexOf(0),KN:$.length,EMOC:ze,tcv:li,ncv:ci,mcv:xi,hash:oe},f=>e("paint",.03+.97*f)),{by:"graphics chip"}),a=1}catch(f){let v=String(f&&f.message||f);if(v==="stopped"||v==="lost")throw f;c.why=v}if(!a)throw new Error("the graphics chip could not paint the ground: "+c.why);n.grab&&await n.grab({tcv:li,ncv:ci,mcv:xi,js:()=>Cr(null)})}if(await e("scene",0),gi||(ft.tcv=li,ci&&(ft.ncv=ci,ft.mcv=xi)),Gt)return{hGrid:st,EF:kt};function ff(){if(!_)return;if(ft.placed){F.style.display="";return}let a=h/_.k,c=Math.max(1,Math.min(18,Math.round(Math.log2(ye*1.3/a)))),f,v,b,w,T=()=>{let H=2**c;f=Math.floor(_.X0*H/256),v=Math.floor((_.X0+a)*H/256),b=Math.floor(_.Y0*H/256),w=Math.floor((_.Y0+d/_.k)*H/256)};for(T();(v-f+1)*(w-b+1)>64&&c>1;)c--,T();let N=2**c,D=ye/(a*N),I=Ke/(d/_.k*N),U=(H,G)=>new Promise(B=>{let W=document.createElement("canvas");W.width=ye,W.height=Ke;let V=W.getContext("2d");G&&(V.fillStyle="#c9c4b8",V.fillRect(0,0,ye,Ke));let at=(v-f+1)*(w-b+1),et=0,xt=()=>{--at===0&&B(et?W:null)};setTimeout(()=>{at=1,xt()},2e4);for(let J=f;J<=v;J++)for(let rt=b;rt<=w;rt++){let nt=new Image;nt.crossOrigin="anonymous",nt.onload=()=>{try{V.drawImage(nt,(J*256-_.X0*N)*D,(rt*256-_.Y0*N)*I,256*D+1,256*I+1),et++}catch{}xt()},nt.onerror=xt,nt.src=H.replace("{z}",c).replace("{y}",rt).replace("{x}",J)}}),O="https://server.arcgisonline.com/ArcGIS/rest/services/";Promise.all([U(O+"World_Imagery/MapServer/tile/{z}/{y}/{x}",1),U(O+"Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}"),U(O+"Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}")]).then(([H,G,B])=>{if(!Oi)return;let W=null;try{W=H&&H.getContext("2d").getImageData(0,0,ye,Ke)}catch{W=null}W&&Cr(W);let V=li.getContext("2d");(t.plain||window.gsmNoRef?[]:[G,B]).forEach(at=>{if(at)try{V.drawImage(at,0,0)}catch{}}),(t.plain?[]:_.areas||[]).forEach(at=>{if(!at.pts||at.pts.length<3)return;V.beginPath(),at.pts.forEach((xt,J)=>V[J?"lineTo":"moveTo"](xt[0]/h*ye,xt[1]/d*Ke)),V.closePath();let et=at.e==null?[255,255,255]:ze[at.e];V.fillStyle=`rgba(${et.map(xt=>xt|0).join(",")},0.5)`,V.fill(),V.lineJoin="round",V.lineWidth=10,V.strokeStyle="rgba(255,255,255,0.9)",V.stroke(),V.lineWidth=5,V.strokeStyle=`rgb(${et.map(xt=>xt*.7|0).join(",")})`,V.stroke()}),W&&(ft.placed=1,F.style.display=""),An.needsUpdate=!0,$e=!0})}let ee=new Zh({antialias:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"});de.R=ee;let ra=()=>{let a=ee.getContext();a.readPixels(0,0,1,1,a.RGBA,a.UNSIGNED_BYTE,new Uint8Array(4))};ee.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),ee.shadowMap.enabled=!0,ee.shadowMap.type=_?$r:nh,ee.outputColorSpace=en,ee.toneMapping=hl,ee.toneMappingExposure=1.5;let eo=Math.min(2,window.devicePixelRatio||1);ee.domElement.addEventListener("webglcontextlost",()=>{let a=!0;try{a=Oi}catch{}a&&ee.domElement.isConnected&&de.lost&&de.lost()}),m.insertBefore(ee.domElement,E),A.remove();let ve=new za;ve.background=new Pe("#ffffff");let he=new di(30,1.6,1,5e3),Be=new jh(he,ee.domElement);Be.enableDamping=!0,Be.maxPolarAngle=Math.PI*.47,Be.minDistance=120,Be.maxDistance=1400;let P=new Wa(16777215,16777215,1);P.color.setRGB(1.05,1.2,1.44),P.groundColor.setRGB(.16,.12,.08),ve.add(P);let j=new X(-290,215,-175),gt=a=>{let c=new Xa(16773340,4.1);return c.position.copy(j),c.castShadow=!0,c.shadow.mapSize.set(a,a),c.shadow.bias=-4e-4,c.shadow.normalBias=.14,Object.assign(c.shadow.camera,{left:-260,right:260,top:200,bottom:-200,near:10,far:900}),ve.add(c),c},lt=gt(n.shadow);lt.shadow.autoUpdate=!1,lt.shadow.needsUpdate=!0;let ht=!0,Jt=gt(n.shadow),pe=new Wa(14673646,11569768,.24),zt=new Xa(16777215,1);Jt.shadow.autoUpdate=!1,ve.add(pe),zt.castShadow=!0,zt.shadow.mapSize.set(2048,2048),Object.assign(zt.shadow.camera,{left:-230,right:230,top:230,bottom:-230,near:10,far:1e3}),zt.shadow.bias=-8e-4,zt.shadow.normalBias=.35,ve.add(zt);let ne=a=>{lt.visible=P.visible=!a,Jt.visible=pe.visible=zt.visible=!!a};ne(!1);let me={n:{value:1e5},f:{value:2e5}},De=!0,Ve=()=>{if(!_&&De)me.n.value=1e5,me.f.value=2e5;else if(!_){let a=he.position.distanceTo(Be.target);me.n.value=a*.9,me.f.value=a*1.5}ee.render(ve,he)},It=a=>a-h/2,ie=a=>a-d/2,vn={value:0},dn=a=>{a.uniforms.uMz=vn,a.vertexShader=`attribute float dh; attribute vec3 nn; uniform float uMz;
`+a.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
if (uMz > 0.0) objectNormal = normalize(mix(objectNormal, nn, uMz));`).replace("#include <begin_vertex>",`#include <begin_vertex>
if (uMz > 0.0) transformed.y += dh * uMz;`)},tn=a=>(a.onBeforeCompile=dn,a),Je=new Ys(h,d,R-1,S-1);Je.rotateX(-Math.PI/2);let ge=Je.attributes.position;for(let a=0;a<R*S;a++)ge.setY(a,st[a]);Je.computeVertexNormals();let An=new Li(li);An.colorSpace=en,An.anisotropy=8;let Xe=new sn({map:An,roughness:.95});if(ci){let a=new Li(ci);a.anisotropy=8,Xe.normalMap=a,Xe.normalScale.set(1,1)}await e("bounce",0);let Ti=null;if(xi){let a=hi,c=as,f=document.createElement("canvas");f.width=a,f.height=c;let v=f.getContext("2d");v.imageSmoothingQuality="high",v.drawImage(li,0,0,a,c);let b=v.getImageData(0,0,a,c).data,w=new Float32Array(a*c),T=new Float32Array(a*c*3),N=h/(a-1),D=d/(c-1);for(let et=0;et<c;et++)for(let xt=0;xt<a;xt++)w[et*a+xt]=Rt(xt*N,et*D);let I=Math.hypot(290,175),U=-290/I,O=-175/I,H=215/I,G=Math.hypot(290,215,175),B=(et,xt)=>{let J=Math.round(et/N),rt=Math.round(xt/D);return J<0||rt<0||J>=a||rt>=c?-1:rt*a+J};for(let et=0;et<c;et++)for(let xt=0;xt<a;xt++){let J=et*a+xt,rt=xt*N,nt=et*D,dt=1;for(let Lt=2;Lt<110;Lt+=1.5){let _e=B(rt+U*Lt,nt+O*Lt);if(_e<0)break;if(w[_e]>w[J]+H*Lt+.6){dt=0;break}}let _t=(w[et*a+Math.min(a-1,xt+1)]-w[et*a+Math.max(0,xt-1)])/(2*N),At=(w[Math.min(c-1,et+1)*a+xt]-w[Math.max(0,et-1)*a+xt])/(2*D),St=Math.hypot(_t,1,At),Tt=Math.max(0,(_t*290+215+At*175)/G/St),Ht=[4.1*Tt*dt+1.2,3.85*Tt*dt+1.25,3.4*Tt*dt+1.35];for(let Lt=0;Lt<3;Lt++)T[J*3+Lt]=Ht[Lt]*Math.pow(b[J*4+Lt]/255,2.2)/Math.PI}let W=new Float32Array(a*c*4),V=20;for(let et=0;et<c;et++,await e("bounce",et/c))for(let xt=0;xt<a;xt++){let J=et*a+xt,rt=((c-1-et)*a+xt)*4;W[rt+3]=1;for(let nt=0;nt<V;nt++){let dt=(nt+oe(xt,et))/V*6.28318,_t=Math.cos(dt),At=Math.sin(dt),St=0;for(let Tt=1.6;Tt<90;Tt*=1.16){let Ht=B(xt*N+_t*Tt,et*D+At*Tt);if(Ht<0)break;let Lt=(w[Ht]-w[J])/Tt;if(Lt<=0)continue;let _e=Lt*Lt/(1+Lt*Lt);if(_e>St){let Me=.5*(_e-St)*6.28318/V;for(let Xt=0;Xt<3;Xt++)W[rt+Xt]+=T[Ht*3+Xt]*Me;St=_e}}}}let at=new Float32Array(W.length);for(let et=0;et<c;et++)for(let xt=0;xt<a;xt++)for(let J=0;J<4;J++){let rt=0,nt=0;for(let dt=-1;dt<=1;dt++)for(let _t=-1;_t<=1;_t++){let At=xt+_t,St=et+dt;At<0||St<0||At>=a||St>=c||(rt+=W[(St*a+At)*4+J],nt++)}at[(et*a+xt)*4+J]=rt/nt}Ti=new Zr(at,a,c,Fi,pi),Ti.minFilter=Ti.magFilter=$n,Ti.needsUpdate=!0}let Ln={};if(["cliff","slab","soil","grass","talus"].forEach(a=>{let c=new jn(de.TEX[a]);c.wrapS=c.wrapT=Da,c.colorSpace=en,c.anisotropy=8,c.needsUpdate=!0,Ln[a]=c}),xi){let a=new Li(xi);Xe.userData.mt=a,Xe.onBeforeCompile=c=>{dn(c),c.uniforms.rockMask={value:a},c.uniforms.bncM={value:Ti},["cliff","slab","soil","grass","talus"].forEach(f=>{c.uniforms["p_"+f]={value:Ln[f]}}),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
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
{ float hz = clamp((length(vViewPosition) - hazeN) / max(1.0, hazeF - hazeN), 0.0, 1.0); gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.86, 0.89, 0.93), hz * 0.2); }`).replace("uniform sampler2D rockMask;","uniform sampler2D rockMask; uniform float hazeN; uniform float hazeF;"),c.uniforms.hazeN=me.n,c.uniforms.hazeF=me.f}}let Pr=Je.index,os=(()=>{let a=Re%2?Re===3?3:1:2,c=[];if(a===1)return Pr;for(let f=0;f+a<S;f+=a)for(let v=0;v+a<R;v+=a){let b=f*R+v,w=b+a*R,T=b+a,N=w+a;c.push(b,w,T,w,N,T)}return new fi(new Uint32Array(c),1)})(),_i=new be(Je,Xe);_i.customDepthMaterial=tn(new Va({side:Gn})),_i.castShadow=_i.receiveShadow=!0,_i.userData.fix=1,ve.add(_i);let He=null,Nn=null;if(L){let a=window.gsmNoRef?null:g.ref,c=document.createElement("canvas");c.width=a?a.width:1600,c.height=a?a.height:Math.round(1600*d/h);let f=c.getContext("2d");if(a)try{f.drawImage(a,0,0)}catch{}try{let w=f.getImageData(0,0,c.width,c.height).data,T=new Uint8Array(c.width*c.height),N=0;for(let D=0;D<T.length;D++)T[D]=w[4*D+3],T[D]>60&&(N=1);N&&(He={A:T,w:c.width,h:c.height})}catch{}(g.areas||[]).forEach(w=>{if(!w.pts||w.pts.length<3)return;let T=c.width/h,N=c.height/d;f.beginPath(),w.pts.forEach((I,U)=>f[U?"lineTo":"moveTo"](I[0]*T,I[1]*N)),f.closePath();let D=w.e==null?[255,255,255]:ze[w.e];f.lineJoin="round",f.lineWidth=6,f.strokeStyle="rgba(255,255,255,0.9)",f.stroke(),f.lineWidth=3,f.strokeStyle=`rgb(${D.map(I=>I*.7|0).join(",")})`,f.setLineDash([10,6]),f.stroke(),f.setLineDash([])});let v=new Li(c);v.colorSpace=en,v.anisotropy=8;let b=new be(Je,tn(new sn({map:v,transparent:!0,roughness:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4})));b.renderOrder=1,b.receiveShadow=!0,ve.add(b),Nn=b,F.textContent="Roads and place names \xA9 Esri, HERE, Garmin, \xA9 OpenStreetMap contributors, and the GIS User Community \xB7 Powered by Esri",a&&(F.style.display="")}let yi=[],on=(a,c)=>{if(!He)return 0;let f=Math.max(0,Math.min(He.w-1,Math.round(a/h*(He.w-1)))),v=Math.max(0,Math.min(He.h-1,Math.round(c/d*(He.h-1))));return He.A[v*He.w+f]/255},Dn=[],Ui=[];if(!_){await e("plants",0);let a=[],c=[],f=2,v=[];(t.routes||[]).forEach(T=>T.pts.forEach((N,D)=>{D%3===0&&v.push(N)}));for(let T=3;T<d-3;T+=f,await e("plants",.4*T/d))for(let N=3;N<h-3;N+=f){let D=N+(oe(N*7|0,T*13|0)-.5)*f,I=T+(oe(T*11|0,N*5|0)-.5)*f,[,U,O,H]=Q(D,I);if(O>.03||H>.03||He&&Math.max(on(D,I),on(D+1.5,I),on(D-1.5,I),on(D,I+1.5),on(D,I-1.5))>.2)continue;let G=1e9;for(let _t of t.notes||[]){let At=Math.hypot(_t.x-D,_t.y-I);At<G&&(G=At)}let B=0;if(U>.34||Math.hypot(D-t.GOAL.x,I-t.GOAL.y)<24||Math.hypot(D-t.START.x,I-t.START.y)<12||v.some(_t=>Math.hypot(_t[0]-D,_t[1]-I)<7))continue;let W=.8,V=Math.hypot(jt(D+W,I)-jt(D-W,I),jt(D,I+W)-jt(D,I-W))/(2*W),at=2.4,et=Math.hypot(wt(D+at,I)-wt(D-at,I),wt(D,I+at)-wt(D,I-at))/(2*at),xt=V>.55;if(xt&&et>1.35)continue;let J=xt?1-te(.55,1,et):1,rt=fn(D*.035+21,I*.035-4,3),nt=oe(D*31|0,I*17|0),dt=Math.max(1-te(.04,.34,U),B);nt<Math.min(.95,te(.28,.58,rt)*1.05+.16+.42*te(.46,.6,fn(D*.075+80,I*.075+33,3)))*dt*(xt?J*.85:1)?a.push([D,I,.75+.5*oe(I*3|0,D*9|0),oe(D|0,I*29|0)]):nt>1-(.16+te(.3,.6,rt)*.12)*dt*(xt?.35+.65*J:1)?a.push([D,I,.4+.25*oe(D*5|0,I*3|0),oe(I*7|0,D|0)]):nt>1-.85*dt*(1-.6*te(.55,.75,rt))&&c.push([D,I,.95+.55*oe(D*3|0,I*19|0),oe(I*23|0,D*3|0)])}for(let T=0;T<85e3;T++,T&255||await e("plants",.4+.3*T/85e3)){let N=2+oe(T,1201)*(h-4),D=2+oe(T,1213)*(d-4),[,I,U,O]=Q(N,D),H=Yt(N,D)>.55&&O<.3;if(U>.03||!H&&(I>.34||O>.03)||oe(T,1217)>(H?.8:1-te(.1,.34,I))*(.35+.65*te(.36,.52,fn(N*.06+14,D*.06+3,3)))||Math.hypot(N-t.GOAL.x,D-t.GOAL.y)<24||Math.hypot(N-t.START.x,D-t.START.y)<12||v.some(W=>Math.hypot(W[0]-N,W[1]-D)<7)||He&&on(N,D)>.2)continue;let G=1.6;Math.hypot(Rt(N+G,D)-Rt(N-G,D),Rt(N,D+G)-Rt(N,D-G))/(2*G)>(H?2.3:1.5)||c.push([N,D,.7+.6*oe(T,1223),oe(T,1229)])}{let T=(N,D,I)=>{if(!(D<1))return;let U=0;N.forEach((O,H)=>{oe(H,I)<D&&(N[U++]=O)}),N.length=U};T(a,n.trees,7001),T(c,n.grass,7013);for(let N=c.length-1;N>0;N--){let D=Math.floor(oe(N,7027)*(N+1)),I=c[N];c[N]=c[D],c[D]=I}}let b=new zn,w=(T,N,D)=>{N.forEach((I,U)=>{D(I),b.updateMatrix(),T.setMatrixAt(U,b.matrix)}),T.instanceMatrix.needsUpdate=!0,T.castShadow=!0,T.receiveShadow=!0,ve.add(T)};if(a.forEach(T=>yi.push([T[0],T[1]])),de.CNT={trees:a.length,grass:c.length,treeAt:a.map(T=>[T[0],T[1]])},a.length){let N=Array.from({length:11},()=>[]);a.forEach((V,at)=>{let et=oe(at,5),xt=oe(at,91),J=fn(V[0]*.02+5,V[1]*.02,2);N[et>.965?9:et>.945?10:xt<te(.3,.62,J)*.8+.12?oe(at,7)*5|0:5+(oe(at,7)*4|0)].push(V)});let D=V=>{let at=[],et=[],xt=[],J=(Ht,Lt)=>oe(Ht*17+V*131,Lt*11+V*3),rt=6.6+1.5*J(1,1),nt=rt*(.24+.16*J(1,2)),dt=(nt+rt)/2,_t=(Ht,Lt,_e,Me)=>{[Ht,Lt,_e].forEach((Xt,Dt)=>{at.push(...Xt);let Te=Xt[0]*.55,Fe=(Xt[1]-dt)*.28+.75,Qe=Xt[2]*.55,Ae=Math.hypot(Te,Fe,Qe);xt.push(Te/Ae,Fe/Ae,Qe/Ae),et.push(Me[Dt],Me[Dt],Me[Dt]*.94)})},At=(Ht,Lt,_e,Me,Xt)=>{let Dt=Math.min(1,Math.hypot(Ht,_e)/1.2),Te=.5+.35*Dt+.3*(Lt-nt)/(rt-nt);for(let Fe=0;Fe<15;Fe++){let Qe=J(Xt*31+Fe,1)*6.283,Ae=J(Xt*31+Fe,2)*1.5-.5,Ne=Math.sqrt(Math.max(0,1-Ae*Ae)),qe=Me*(.75+.5*J(Xt*31+Fe,3)),ln=Ne*Math.cos(Qe),ei=Ae,bi=Ne*Math.sin(Qe),Bn=-Math.sin(Qe)*.1,Jn=Math.cos(Qe)*.1;_t([Ht+ln*qe*.15-Bn,Lt+ei*qe*.15,_e+bi*qe*.15-Jn],[Ht+ln*qe*.15+Bn,Lt+ei*qe*.15,_e+bi*qe*.15+Jn],[Ht+ln*qe,Lt+ei*qe,_e+bi*qe],[Te*.6,Te*.6,Te*1.25])}},St=24;for(let Ht=0;Ht<St;Ht++){let Lt=Math.pow(Ht/(St-1),.85),_e=nt+(rt-nt)*Lt*.95,Me=Ht*2.399+J(Ht,4),Xt=(.55+.75*Math.sin(Math.min(1,Lt*1.05+.18)*2.9))*(.65+.7*J(Ht,5)),Dt=Math.max(.25,Xt*1.35),Te=Math.cos(Me),Fe=Math.sin(Me),Qe=.12+.3*J(Ht,6)*(.4+Lt);_t([0,_e-.05,0],[0,_e+.06,0],[Te*Dt,_e+Qe*Dt,Fe*Dt],[.35,.35,.35]);let Ae=Dt>.9?3:2;for(let Ne=0;Ne<Ae;Ne++){let qe=1-Ne*.32,ln=(J(Ht*5+Ne,8)-.5)*.5*(Ne?1:.2);At(Te*Dt*qe-Fe*ln,_e+Qe*Dt*qe+.05,Fe*Dt*qe+Te*ln,.5+.16*J(Ht*5+Ne,9),Ht*5+Ne)}}At(0,rt,0,.5,900),At(.08,rt-.45,.05,.55,901);let Tt=new wn;return Tt.setAttribute("position",new ke(at,3)),Tt.setAttribute("normal",new ke(xt,3)),Tt.setAttribute("color",new ke(et,3)),Tt},I=()=>{let V=[],at=[],et=[];for(let J=0;J<22;J++){let rt=1.6+J*.22,nt=J*2.399,dt=(.9-J*.03)*(.5+oe(J,3)),_t=Math.cos(nt),At=Math.sin(nt);[[0,rt-.04,0],[0,rt+.04,0],[_t*dt,rt+(oe(J,9)-.3)*.4,At*dt]].forEach(St=>{V.push(...St),at.push(0,1,0),et.push(1,1,1)})}let xt=new wn;return xt.setAttribute("position",new ke(V,3)),xt.setAttribute("normal",new ke(at,3)),xt.setAttribute("color",new ke(et,3)),xt},U=V=>{let at=[],et=[],xt=[],J=(St,Tt)=>oe(St*13+V*101,Tt*7+V),rt=7+J(1,1)*.9,nt=V%3===0,dt=(St,Tt)=>{for(let Ht=0;Ht<3;Ht++){at.push(...St[Ht]);let Lt=St[Ht],_e=Math.hypot(Lt[0],Lt[2])||1,Me=Lt[0]/_e*.75,Xt=Lt[2]/_e*.75,Dt=Math.hypot(Me,.8,Xt);xt.push(Me/Dt,.8/Dt,Xt/Dt),et.push(...Tt[Ht])}},_t=17;for(let St=0;St<_t;St++){let Tt=St/(_t-1),Ht=1.15+(rt-1.15)*Math.pow(Tt,.92),Lt=(nt?1.45*Math.sqrt(Math.max(0,1-Tt*Tt*.97))*(.7+.3*Tt):1.6*Math.pow(1-Tt,.82)+.07)*(.82+.36*J(St,2)),_e=Math.max(4,Math.round(9-4*Tt));for(let Me=0;Me<_e;Me++){if(J(St*9+Me,77)<.08)continue;let Xt=(Me+J(St,Me+20)*.7+St*.38)/_e*6.2832,Dt=Lt*(.75+.45*J(St*5+Me,9)),Te=(.18+.32*(1-Tt))*Dt,Fe=Math.cos(Xt),Qe=Math.sin(Xt),Ae=.2*Dt+.1,Ne=(Bn,Jn,Ki)=>[Fe*Bn-Qe*Jn,Ht-Te*(Bn/Dt)*(Bn/Dt)+Ki,Qe*Bn+Fe*Jn],qe=Bn=>{let Jn=Bn*(.88+.24*J(St*3+Me,31));return[Jn,Jn*1,Jn*.95]},ln=qe(.42),ei=qe(.85),bi=qe(1.25);dt([Ne(0,0,.1),Ne(Dt*.55,Ae*.35,.02),Ne(Dt,0,0)],[ln,ei,bi]),dt([Ne(0,0,.1),Ne(Dt,0,0),Ne(Dt*.55,-Ae*.35,.02)],[ln,bi,ei]);for(let Bn of[.35,.6,.82])for(let Jn of[1,-1]){let Ki=Dt*Bn,Hr=Ae*(1.35-Bn*.7)*(.8+.5*J(St*7+Me,Bn*50|0)),ds=Ne(Ki-.1*Dt,0,.05),ga=Ne(Ki+.12*Dt,0,.05),wo=Ne(Ki+.2*Dt,Jn*Hr,-.07);dt(Jn>0?[ds,wo,ga]:[ds,ga,wo],[ei,bi,ei])}}}let At=new wn;return At.setAttribute("position",new ke(at,3)),At.setAttribute("normal",new ke(xt,3)),At.setAttribute("color",new ke(et,3)),At},O=new ss(.04,.2,6.6,6);O.translate(0,3.3,0);let H=new sn({color:16777215,roughness:.8,vertexColors:!0,side:xs,shadowSide:Gn}),G=new sn({color:7031348,roughness:.95}),B=new Pe;H.side=Gn,H.onBeforeCompile=V=>{V.fragmentShader=V.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;")};let W=V=>{b.position.set(It(V[0]),Rt(V[0],V[1])-.2,ie(V[1])),b.rotation.set((V[3]-.5)*.08,V[3]*6.28,(V[2]-1)*.1),b.scale.set(V[2]*(.85+.3*V[3]),V[2]*(.9+.25*oe(V[0]*5|0,V[1]*5|0)),V[2]*(.85+.3*V[3]))};N.forEach((V,at)=>{if(!V.length)return;let et=at<5?D(at):at===9?I():U(at);at!==9&&(El(et),Ui.push([et,et.attributes.position.count]));let xt=new Xs(et,H,V.length);w(xt,V,W),V.forEach((J,rt)=>{let nt=oe(J[0]*9|0,J[1]*3|0),dt=oe(J[1]*9|0,J[0]*3|0)>.8?.05:0;at===9?B.setRGB(.5+.1*nt,.47+.1*nt,.43+.1*nt,en):at===10?B.setRGB(.4+.06*nt,.32+.05*nt,.24,en):at<5?B.setRGB(.4+.1*nt,.46+.08*nt,.27+.05*J[3],en):B.setRGB(.3+.1*nt+dt,.4+.08*nt+dt*.6,.27+.05*J[3],en),xt.setColorAt(rt,B)})}),G.color.set(16777215);{let V=new Xs(O,G,a.length),at=0,et=[];N.forEach((xt,J)=>xt.forEach(rt=>{et.push(rt),J<5?B.setRGB(.55,.36,.25,en):J===9?B.setRGB(.62,.59,.55,en):B.setRGB(.34,.28,.23,en),V.setColorAt(at++,B)})),w(V,et,W)}}{let T=[[],[]];for(let N=0;N<2e4;N++,N&255||await e("plants",.75+.1*N/2e4)){let D=2+oe(N,811)*(h-4),I=2+oe(N,823)*(d-4),[,U,O,H]=Q(D,I),G=Yt(D,I)>.55&&H<.3;if(O>.03||!G&&(U>.3||H>.03)||Math.hypot(D-t.GOAL.x,I-t.GOAL.y)<24||Math.hypot(D-t.START.x,I-t.START.y)<8)continue;let B=1.6,W=Math.hypot(Rt(D+B,I)-Rt(D-B,I),Rt(D,I+B)-Rt(D,I-B))/(2*B);W>(G?2.3:1.5)||oe(N,829)>(G?.12:0)+(.05+.5*te(.42,.62,fn(D*.07+30,I*.07+12,3)))*(.6+.6*te(.4,.8,W))||v.some(V=>Math.hypot(V[0]-D,V[1]-I)<5)||T[N%3?1:0].push([D,I,.6+.75*oe(N,839),oe(N,853)])}T.forEach((N,D)=>{if(!N.length)return;let I=[],U=[],O=[];for(let V=0;V<210;V++){let at=V%4,et=at*1.571+D,xt=at?Math.cos(et)*.42:0,J=at?Math.sin(et)*.42:0,rt=at?.55+.15*oe(at,D):.72,nt=oe(V,3+D)*6.283,dt=-.1+1.1*oe(V,5+D),_t=Math.sqrt(Math.max(0,1-dt*dt)),At=rt*(.72+.33*oe(V,9+D)),St=xt+_t*Math.cos(nt)*At,Tt=.12+Math.max(0,dt*At*.95+(at?.1:.22)),Ht=J+_t*Math.sin(nt)*At,Lt=.13+.06*oe(V,21),_e=.5+.6*Math.min(1,Tt),Me=oe(V,31)*6.283,Xt=oe(V,37)*1.2-.6;for(let Dt=0;Dt<3;Dt++){let Te=Me+Dt*2.094;I.push(St+Math.cos(Te)*Lt,Tt+Math.sin(Te)*Lt*.8+Xt*.05,Ht+Math.sin(Te+Xt*2)*Lt);let Fe=Math.hypot(St,Tt+.5,Ht);U.push(St/Fe,(Tt+.5)/Fe,Ht/Fe);let Qe=_e*(.9+.2*oe(V,41));O.push(Qe,Qe,Qe*.96)}}let H=new wn;H.setAttribute("position",new ke(I,3)),H.setAttribute("normal",new ke(U,3)),H.setAttribute("color",new ke(O,3));let G=new sn({color:16777215,roughness:.95,vertexColors:!0,side:Gn});G.onBeforeCompile=V=>{V.fragmentShader=V.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;")};let B=new Xs(H,G,N.length),W=new Pe;w(B,N,V=>{b.position.set(It(V[0]),Rt(V[0],V[1])-.05,ie(V[1])),b.rotation.set(0,V[3]*6.28,0),b.scale.setScalar(V[2])}),N.forEach((V,at)=>{let et=V[3];D?W.setRGB(.46+.08*et,.48+.07*et,.25,en):W.setRGB(.54+.08*et,.51+.06*et,.33,en),B.setColorAt(at,W)})})}{let T=[[],[],[]];for(let I=0;I<26e3;I++,I&255||await e("plants",.85+.1*I/26e3)){let U=2+oe(I,201)*(h-4),O=2+oe(I,307)*(d-4),[,H,G,B]=Q(U,O);if(B>.03||Math.hypot(U-t.GOAL.x,O-t.GOAL.y)<24||Math.hypot(U-t.START.x,O-t.START.y)<6)continue;let W=1.6,V=(Rt(U+W,O)-Rt(U-W,O))/(2*W),at=(Rt(U,O+W)-Rt(U,O-W))/(2*W),et=Math.hypot(V,at);if(et>1.3)continue;let xt=U+V/(et||1)*6,J=O+at/(et||1)*6,rt=Math.hypot(Rt(xt+W,J)-Rt(xt-W,J),Rt(xt,J+W)-Rt(xt,J-W))/(2*W),nt=fn(U*.09+60,O*.09,3),dt=Math.max(G,Q(Math.max(0,Math.min(h,xt)),Math.max(0,Math.min(d,J)))[2])>.15,_t=H<.34&&!(G>.15)?.012+(dt?.6*te(.7,1.3,rt)*te(.4,.6,nt):0):G>.15?.3*te(.4,.6,nt):0;oe(I,411)>_t||T[I%3].push([U,O,.2+(dt?1.15:.35)*Math.pow(oe(I,503),3.4),oe(I,607)])}let N=new sn({map:Ln.slab,roughness:.95,flatShading:!0}),D=new Pe;T.forEach((I,U)=>{if(!I.length)return;let O=new nl(1,1),H=O.attributes.position;for(let B=0;B<H.count;B++){let W=H.getX(B),V=H.getY(B),at=H.getZ(B),et=.72+.55*oe(Math.round(W*90)+U*7,Math.round(V*90)*3+Math.round(at*90));H.setXYZ(B,W*et*1.15,Math.max(-.4,V*et*.72),at*et)}O.computeVertexNormals();let G=new Xs(O,N,I.length);w(G,I,B=>{b.position.set(It(B[0]),Rt(B[0],B[1])+B[2]*.15,ie(B[1])),b.rotation.set((B[3]-.5)*.7,B[3]*40,(oe(B[0]*9|0,4)-.5)*.7),b.scale.setScalar(B[2])}),I.forEach((B,W)=>{let V=.85+.3*B[3];D.setRGB(.95*V,.93*V,1.05*V),G.setColorAt(W,D)})})}if(c.length){let T=[];for(let O=0;O<20;O++){let H=O*2.399+oe(O,3)*.6,G=.25+.35*oe(O,7),B=1.1+.9*oe(O,11),W=.055,V=Math.cos(H)*(.1+.4*oe(O,17)),at=Math.sin(H)*(.1+.4*oe(O,17)),et=V+Math.cos(H)*G,xt=at+Math.sin(H)*G,J=-Math.sin(H)*W,rt=Math.cos(H)*W;T.push(V-J,0,at-rt,V+J,0,at+rt,et,B,xt)}let D=new wn;D.setAttribute("position",new ke(T,3)),D.computeVertexNormals();for(let O=0;O<D.attributes.normal.count;O++)D.attributes.normal.setXYZ(O,0,1,0);let I=new Xs(D,(()=>{let O=new sn({color:16777215,roughness:1,side:Gn});return O.onBeforeCompile=H=>{H.fragmentShader=H.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;")},O})(),c.length),U=new Pe;w(I,c,O=>{b.position.set(It(O[0]),Rt(O[0],O[1])-.05,ie(O[1])),b.rotation.set(0,O[3]*6.28,0),b.scale.set(O[2]*.85,O[2]*.75*(.9+.4*O[3]),O[2]*.85)}),c.forEach((O,H)=>{let G=O[3];{let B=te(.4,.62,fn(O[0]*.04+7,O[1]*.04+2,2));U.setRGB(.68-.12*G-.14*B,.6-.08*G-.05*B,.38-.08*G-.06*B,en)}I.setColorAt(H,U)}),I.castShadow=!1,Dn.push(I)}}function El(a){let c=a.attributes.position.count/3,f=Array.from({length:c},(v,b)=>b);for(let v=c-1;v>0;v--){let b=Math.floor(oe(v,7039)*(v+1)),w=f[v];f[v]=f[b],f[b]=w}["position","normal","color"].forEach(v=>{let b=a.attributes[v].array,w=new Float32Array(b.length);f.forEach((T,N)=>{for(let D=0;D<9;D++)w[9*N+D]=b[9*T+D]}),a.attributes[v].array.set(w)})}function pf(a){let c=new wn,f=[],v=[];a.forEach(b=>{f.push(It(b[0]),Rt(b[0],b[1]),ie(b[1]),It(b[0]),Zt,ie(b[1]))});for(let b=0;b<a.length-1;b++){let w=2*b;v.push(w,w+1,w+2,w+2,w+1,w+3)}return c.setAttribute("position",new ke(f,3)),c.setIndex(v),c.computeVertexNormals(),c}let q0=new sn({color:g?1710359:3354925,roughness:1,side:Gn}),mf=200,aa={s:[],n:[],w:[],e:[]};for(let a=0;a<=mf;a++){let c=a/mf;aa.s.push([c*h,d]),aa.n.push([h-c*h,0]),aa.w.push([0,c*d]),aa.e.push([h,d-c*d])}Object.values(aa).forEach(a=>{let c=new be(pf(a),q0);c.receiveShadow=!0,c.userData.wall=a,ve.add(c)});{let a=1e9;aa.s.forEach(f=>{a=Math.min(a,Rt(f[0],f[1]))});let c=a-Zt;if(c>1.5){let f=document.createElement("canvas");f.width=2048,f.height=96;let v=f.getContext("2d");v.fillStyle="#d8d4cc",v.textAlign="center",v.textBaseline="middle",v.font="600 52px Helvetica, Arial, sans-serif";let b="The Bear Canyon Method by Operational Coherence";"letterSpacing"in v&&(v.letterSpacing="4px"),v.fillText(b,1024,50);let w=Math.min(2040,v.measureText(b).width+40),T=Math.min(c*.42,9),N=T*f.width/f.height*.98,D=new Li(f);D.colorSpace=en,D.anisotropy=8;let I=new be(new Ys(Math.min(N,h*.9),T),new ai({map:D,transparent:!0,opacity:.85,depthWrite:!1}));N>h*.9&&(I.scale.y=h*.9/N),I.userData.fix=1,I.position.set(0,Zt+c*.5,d/2+.25),T>=4&&ve.add(I)}if(!(c>1.5)||Math.min(c*.42,9)<4){let f=document.createElement("canvas");f.width=2048,f.height=96;let v=f.getContext("2d");v.fillStyle="#55524c",v.textAlign="center",v.textBaseline="middle",v.font="600 52px Helvetica, Arial, sans-serif","letterSpacing"in v&&(v.letterSpacing="4px"),v.fillText("The Bear Canyon Method by Operational Coherence",1024,50);let b=new Li(f);b.colorSpace=en,b.anisotropy=8;let w=7,T=Math.min(w*f.width/f.height*.98,h*.9),N=new ai({map:b,transparent:!0,opacity:.85,depthWrite:!1}),D=new be(new Ys(T,w*T/(w*f.width/f.height*.98)),N);D.rotation.x=-Math.PI/2,D.userData.fix=1,D.position.set(0,Zt+.05,d/2+8),ve.add(D)}}let no=new be(new is(h+30,4,d+30),new sn({color:15658732,roughness:.9}));no.position.y=Zt-2,no.receiveShadow=!0,no.userData.fix=1,ve.add(no);let gf=t.notes.map(a=>[a.x,a.y]).concat([[t.GOAL.x,t.GOAL.y],[t.START.x,t.START.y]]),Y0=[0,Math.PI,.35,Math.PI-.35,-.35,Math.PI+.35,.8,Math.PI-.8,-.8,Math.PI+.8,Math.PI/2,-Math.PI/2];function xf(a,c){let v=(w,T)=>w>=3&&w<=h-3&&T>=3&&T<=d-3&&gf.every(N=>Math.hypot(N[0]-w,N[1]-T)>=15),b=[a,c];if(!v(a,c))t:for(let w=4;w<=40;w+=4)for(let T of Y0){let N=a+Math.cos(T)*w,D=c+Math.sin(T)*w;if(v(N,D)){b=[N,D];break t}}return gf.push(b),b}let _f=(t.qpos||[]).map(a=>{if(!a)return a;let c=xf(a.x,a.y);return Object.assign({},a,{x:c[0],y:c[1]})}),js=(t.read||[]).map(a=>a.at?xf(a.at[0],a.at[1]):a.at),Ss=[],ws=new sn({color:1118481,roughness:.6});function ui(a,c,f,v,b,w,T,N,D){let I=document.createElement("div");I.className="lb "+c+(D?" hit":""),I.textContent=a,E.appendChild(I);let U={el:I,v:new X(It(f),Rt(f,v)+b,ie(v)),pri:w,ax:T||0,ay:N||0,info:D};return Ss.push(U),D&&(I.addEventListener("mouseenter",O=>{gn||tr(U,O)}),I.addEventListener("mouseleave",()=>{gn||ls()}),I.addEventListener("click",O=>{O.stopPropagation(),gn=gn===U?null:U,gn?tr(U,O):ls()})),U}let Tl=[],Z0=new Ga({color:2236962,transparent:!0,opacity:.55}),Gi=t.clusters||null,nu={},yf=[];Gi&&Gi.list.forEach((a,c)=>a.ks.forEach(f=>{nu[f]=c}));let Al={},io=[];Gi&&(t.read||[]).forEach((a,c)=>((a.text||"")+" "+(a.title||"")+" "+(a.cap||"")).replace(new RegExp("\\b"+(t.np||"N")+"(\\d+)\\b","g"),(f,v)=>((Al[+v]=Al[+v]||{})[c]=1,f)));function iu(a){io.forEach(c=>{c.hid=!(a!=null&&c.rds[a]),c.hid&&(c.el.style.display="none")}),$e=!0}let so=!!t.card;t.notes.forEach(a=>{if(so)return;let c=Rt(a.x,a.y);if(Gi){let N=nu[a.k],D=N!=null,I=a.e==null?16777215:new Pe(`rgb(${t.emo[a.e][1].join(",")})`),U=new sn({color:I,roughness:.5,transparent:!0,opacity:D?1:.5}),O=new be(new Mr(D?2.4:1.5,14,10),U);O.position.set(It(a.x),c+(D?7:4.5),ie(a.y)),D&&(O.castShadow=!0),ve.add(O);let H=new ai({color:16777215,side:Qn,transparent:!0,opacity:D?1:.5}),G=new be(new Mr(D?3.1:1.9,14,10),H);G.position.copy(O.position),ve.add(G);let B=null;D&&(B=new be(new ss(.3,.3,7,6),ws),B.position.set(It(a.x),c+3.5,ie(a.y)),ve.add(B)),yf.push({ci:D?N:-1,m:U,rm:H,st:B,base:D?1:.5});let W={el:document.createElement("div")};Al[a.k]&&(W=ui((t.np||"N")+a.k,"nl",a.x,a.y,D?7:4.5,1,6,-8,{head:(t.np||"N")+a.k+" \xB7 "+(a.e==null?"no emotion marked":t.emo[a.e][0].toUpperCase())+(a.q?" \xB7 Q."+a.q:""),body:a.t||""}),W.head=O.position,W.isN=1,W.rds=Al[a.k],W.hid=!0,W.el.style.display="none",io.push(W)),Tl.push({q:a.q,st:G,hd:O,lo:W,sp:null}),B&&Tl.push({q:a.q,st:B,hd:O,lo:{el:document.createElement("div")},sp:null});return}let f=new be(new ss(.4,.4,10,6),ws);f.position.set(It(a.x),c+5,ie(a.y)),f.castShadow=!0,ve.add(f);let v=!String(a.t||"").trim(),b=new be(new Mr(v?2.2:2.8,18,12),new sn({color:a.e==null?16777215:new Pe(`rgb(${t.emo[a.e][1].join(",")})`),roughness:.5}));b.position.set(It(a.x),c+11,ie(a.y)),b.castShadow=!0,ve.add(b);let w=v?ui("","nl nw",a.x,a.y,11,0,6,-8,{head:(t.np||"N")+a.k+" \xB7 "+(a.e==null?"no emotion marked":t.emo[a.e][0].toUpperCase())+(a.q?" \xB7 Q."+a.q:""),body:"No words on this note."}):ui((t.np||"N")+a.k,"nl",a.x,a.y,11,1,6,-8,{head:(t.np||"N")+a.k+" \xB7 "+(a.e==null?"no emotion marked":t.emo[a.e][0].toUpperCase())+(a.q?" \xB7 Q."+a.q:""),body:a.t||""});v&&(w.hid=!0);let T=null;if(t.spokes&&a.q){let N=_f.find(D=>D&&D.q===a.q);if(N){let D=[];for(let I=0;I<=24;I++){let U=I/24,O=N.x+(a.x-N.x)*U,H=N.y+(a.y-N.y)*U;D.push(new X(It(O),Rt(O,H)+1.4,ie(H)))}T=new Jo(new wn().setFromPoints(D),Z0),ve.add(T)}}w.head=b.position,w.isN=1,Tl.push({q:a.q,st:f,hd:b,lo:w,sp:T})});let su=[];_f.forEach(a=>{if(!a||so)return;let c=Rt(a.x,a.y),f=new be(new ss(.55,.55,18,6),ws);f.position.set(It(a.x),c+9,ie(a.y)),f.castShadow=!0,ve.add(f);let v=new be(new is(7,4.2,.6),ws);v.position.set(It(a.x)+3.2,c+16.4,ie(a.y)),v.castShadow=!0,ve.add(v),su.push(f,v),ui("Q."+a.q,"ql",a.x,a.y,16.4,2,-4,-10,{head:"Q."+a.q+(a.title?" \xB7 "+a.title:""),body:a.ans||"No answer written yet.",sm:a.n?"Placed at the middle of its "+a.n+" note"+(a.n>1?"s":"")+".":"No notes yet; placed on the line between present and goal."})});{let a=t.START,c=Rt(a.x,a.y),f=new be(new ss(.6,.6,22,6),ws);f.position.set(It(a.x),c+11,ie(a.y)),f.castShadow=!0,ve.add(f);let v=new be(new is(.5,7,11),new sn({color:3054405,roughness:.55}));v.position.set(It(a.x),c+18.5,ie(a.y)+5.5),v.castShadow=!0,ve.add(v),ui("START","pl",a.x,a.y,24,3,-30,-24,g?{head:"START",body:"The note farthest from the goal. The ways run from here to the goal."}:{head:"START",body:"Where things stand now. The landscape runs from here toward the goal."})}let vf=(a,c,f)=>{let v=[];for(let b=0;b<=64;b++){let w=b/64*Math.PI*2,T=a+Math.cos(w)*f,N=c+Math.sin(w)*f;v.push(new X(It(T),Rt(T,N)+.5,ie(N)))}return v},Mf=[];[22,14,6].forEach(a=>{let c=vf(t.GOAL.x,t.GOAL.y,a);for(let f=0;f<64;f+=a>10?2:4)Mf.push(c[f])}),[22,14,6].forEach(a=>{let c=new Ni(vf(t.GOAL.x,t.GOAL.y,a),!0);ve.add(new be(new gs(c,80,1,6,!0),new sn({color:16777215}))),ve.add(new be(new gs(c,80,.5,6,!0),ws))});{let a=t.GOAL,c=Rt(a.x,a.y),f=new be(new ss(.6,.6,16,6),ws);f.position.set(It(a.x),c+8,ie(a.y)),ve.add(f),f.scale.y=1.5,f.position.y=c+12;let v=document.createElement("canvas");v.width=96,v.height=64;{let T=v.getContext("2d");for(let N=0;N<6;N++)for(let D=0;D<4;D++)T.fillStyle=(N+D)%2?"#111111":"#ffffff",T.fillRect(N*16,D*16,16,16)}let b=new Li(v);b.colorSpace=en,b.magFilter=In;let w=new be(new is(.5,8,12),new sn({map:b,roughness:.6}));w.position.set(It(a.x),c+20,ie(a.y)+6),w.castShadow=!0,ve.add(w),ui("GOAL","pl",a.x,a.y,25,3,-22,-22,{head:"GOAL",body:t.goalText||"No goal written yet."})}if(!g){let a=-1e9;for(let w=0;w<=60;w++)a=Math.max(a,Rt(0,w/60*20));let c=ui("\u2191 HELP","side",0,2,0,4,-104,-10);c.rt=1,c.v.set(It(-6),a+4,ie(2));let f=ui("\u2193 HINDER","side hd",0,d-2,0,4,-128,-10);f.rt=1,f.v.set(It(-6),(Rt(0,d-2)+Zt)/2,ie(d)),ui("\u2190 PRESENT","side ax",0,d,0,4,0,10).v.set(It(0),Zt,ie(d)+4);let b=ui("FUTURE \u2192","side ax",h,d,0,4,-120,10);b.rt=1,b.v.set(It(h),Zt,ie(d)+4)}let Qs=(t.read||[]).map((a,c)=>{let f=ui(String(c+1),"rdm",js[c][0],js[c][1],21,5,-11,-11,{head:c+1+" \xB7 "+(a.title||""),body:a.text||"",rd:c}),v=Rt(js[c][0],js[c][1]),b=new be(new ss(.35,.35,20,6),ws);b.position.set(It(js[c][0]),v+10,ie(js[c][1])),b.castShadow=!0,ve.add(b);let w=new be(new Mr(2.6,16,12),ws);w.position.set(It(js[c][0]),v+21,ie(js[c][1])),w.castShadow=!0,ve.add(w);let T=new be(new Kr(2.7,.35,6,24),new sn({color:16777215}));return T.position.copy(w.position),ve.add(T),su.push(b,w,T),f.rim=T,f.head=w.position,f}),ti=document.createElement("div");ti.className="tip",m.appendChild(ti);let gn=null;function tr(a,c){if(Rn&&Rn.paused==null)return;ti.innerHTML="";let f=document.createElement("b");f.textContent=a.info.head,ti.appendChild(f);let v=String(a.info.body||"");if(ti.appendChild(document.createTextNode(v.length>(a.info.long?900:420)?v.slice(0,400).replace(/\s+\S*$/,"")+"\u2026":v)),a.info.sm){let N=document.createElement("div");N.className="sm",N.textContent=a.info.sm,ti.appendChild(N)}xo=!0,ti.style.display="block";let b=m.getBoundingClientRect(),w=(c?c.clientX:b.left)-b.left,T=(c?c.clientY:b.top)-b.top;ti.style.left=Math.max(4+(parseFloat(E.style.left)||0),Math.min(b.width-ti.offsetWidth-4,w+12))+"px",ti.style.top=Math.max(4,T-10-ti.offsetHeight)+"px",Qs.forEach((N,D)=>N.el.classList.toggle("on",D===a.info.rd)),io.length&&iu(a.info.rd),t.onHL&&t.onHL(a.info.rd==null?null:a.info.rd),a.info.way&&Ts(a.info.way)}function ls(){xo=!0,gn||Ts(null),ti.style.display="none",Qs.forEach(a=>a.el.classList.remove("on")),io.length&&iu(null),t.onHL&&t.onHL(null)}function bf(a){let c=ee.domElement.getBoundingClientRect(),f=a.clientX-c.left,v=a.clientY-c.top,b=null,w=20;return Ss.forEach(T=>{if(!T.info||T.sx==null||T.off)return;let N=Math.hypot(T.sx-f,T.sy-v);N<w&&(w=N,b=T)}),b}let Sf=a=>{gn&&!m.contains(a.target)&&(gn=null,Ts(null),ls())};document.addEventListener("click",Sf,!0);let Rl=null,ro=0,wf=()=>{ro=0};["pointerup","pointercancel"].forEach(a=>window.addEventListener(a,wf,!0)),ee.domElement.addEventListener("pointerdown",()=>{ro=1,kl()},!0),ee.domElement.addEventListener("pointermove",a=>{if(a.buttons||gn)return;let c=bf(a);if(c){tr(c,a);return}let f=Cf(a);if(Ts(f),f){let v=t.routes.find(b=>b.key===f);tr({info:{head:f+" \xB7 "+v.name,body:v.text||""}},a)}else ti.style.display!=="none"&&ls()}),ee.domElement.addEventListener("pointerdown",a=>{Rl=[a.clientX,a.clientY]}),ee.domElement.addEventListener("pointerup",a=>{if(!Rl||Math.hypot(a.clientX-Rl[0],a.clientY-Rl[1])>5)return;let c=bf(a);if(c){gn=c,tr(c,a);return}let f=Cf(a);if(f){let v=t.routes.find(b=>b.key===f);gn={info:{head:f+" \xB7 "+v.name,body:v.text||""}},Ts(f),tr(gn,a)}else{let v=t.onGround&&eg(a),b=v&&t.onGround(v[0],v[1]);b?(gn={info:b},Ts(null),tr(gn,a)):(gn=null,Ts(null),ls())}}),ee.domElement.addEventListener("pointerleave",()=>{gn||(Ts(null),ti.style.display!=="none"&&ls())});let oa={A:"#111111",B:"#f4f4f4",C:"#e0007a"},Es={},ru=[];function Vi(a,c,f,v,b,w,T){b=b||0,w=w??1,v=v||Math.max(60,Math.min(1400,Math.ceil(a.getLength()*(w-b)/.7)));let N=[],D=[],I=[];for(let H=0;H<=v;H++)N.push(a.getPointAt(b+(w-b)*H/v));let U=(H,G)=>Rt(H+h/2,G+d/2);for(let H=0;H<=v;H++){let G=N[Math.max(0,H-1)],B=N[Math.min(v,H+1)],W=B.x-G.x,V=B.z-G.z,at=Math.hypot(W,V)||1,et=-V/at,xt=W/at,J=T?c*(1-H/v):c,rt=U(N[H].x,N[H].z);for(let nt of[-1,1]){let dt=N[H].x+et*J/2*nt,_t=N[H].z+xt*J/2*nt;D.push(dt,Math.max(U(dt,_t),rt,U((dt+N[H].x)/2,(_t+N[H].z)/2))+f,_t)}}for(let H=0;H<v;H++){let G=2*H;I.push(G,G+1,G+2,G+1,G+3,G+2)}let O=new wn;return O.setAttribute("position",new ke(D,3)),O.setIndex(I),O.computeVertexNormals(),O}let Wi=(a,c)=>(a.side=Gn,a.transparent=!0,a.depthWrite=!1,a.polygonOffset=!0,a.polygonOffsetFactor=-c,a.polygonOffsetUnits=-c*2,a),Ef=[];Gi&&Gi.list.forEach((a,c)=>{let f=t.notes.filter(V=>nu[V.k]===c);if(!f.length)return;let v=f.reduce((V,at)=>V+at.x,0)/f.length,b=f.reduce((V,at)=>V+at.y,0)/f.length,w=Math.max(8,Math.min(60,Math.max(...f.map(V=>Math.abs(V.x-v)))+6)),T=Math.max(8,Math.min(45,Math.max(...f.map(V=>Math.abs(V.y-b)))+6)),N=[];for(let V=0;V<72;V++){let at=V/72*Math.PI*2,et=Math.max(1,Math.min(h-1,v+Math.cos(at)*w)),xt=Math.max(1,Math.min(d-1,b+Math.sin(at)*T));N.push(new X(It(et),Rt(et,xt),ie(xt)))}let D=new Ni(N,!0),I=new Pe(`rgb(${t.emo[a.e][1].join(",")})`),U=Wi(new sn({color:I,roughness:.8,opacity:1}),5),O=Wi(new sn({color:16777215,roughness:.9,opacity:.85}),4),H=Math.max(14,Math.round(D.getLength()/7));for(let V=0;V<H;V++){let at=V/H,et=(V+.55)/H,xt=new be(Vi(D,3.4,3.2,12,at,et),O);xt.renderOrder=4,ve.add(xt);let J=new be(Vi(D,2,3.4,12,at,et),U);J.renderOrder=5,ve.add(J)}let G=Math.max(2,b-T),B=ui("","clt",v,G,3,4,0,-30,{head:a.head,body:a.body,long:1});B.cen=1,B.el.textContent="";let W=document.createElement("i");W.textContent=String(a.k),W.style.background=`rgb(${t.emo[a.e][1].join(",")})`,W.style.color=a.ink||"#fff",B.el.appendChild(W),B.el.appendChild(document.createTextNode(a.tag)),B.el.addEventListener("click",()=>{t.onCluster&&t.onCluster(a.k)}),Ef.push({k:a.k,mat:U,wm:O,tg:B})});function K0(a){let c=Gi?Gi.list.findIndex(f=>f.k===a):-1;Ef.forEach((f,v)=>{let b=c<0||Gi.list[c]&&Gi.list[c].k===f.k;f.mat.opacity=b?1:.25,f.wm.opacity=b?.85:.2,f.tg.el.style.opacity=b?"":"0.3"}),yf.forEach(f=>{let v=c<0?f.base:f.ci===c?1:f.ci<0?.15:.22;f.m.opacity=v,f.rm.opacity=v,f.st&&(f.st.visible=c<0||f.ci===c)}),ht=$e=!0}let J0=(t.routes||[]).length,Tf=[],Af=(a,c,f)=>{let v=1e9;return(t.routes||[]).forEach((b,w)=>{if(w!==f)for(let T=0;T<b.pts.length;T+=2)v=Math.min(v,Math.hypot(b.pts[T][0]-a,b.pts[T][1]-c))}),v};(t.routes||[]).forEach((a,c)=>{let f=(c-(J0-1)/2)*2.6,v=a.pts.map((nt,dt,_t)=>{let At=_t[Math.max(0,dt-2)],St=_t[Math.min(_t.length-1,dt+2)],Tt=St[0]-At[0],Ht=St[1]-At[1],Lt=Math.hypot(Tt,Ht)||1;return Af(nt[0],nt[1],c)<4?[nt[0]-Ht/Lt*f,nt[1]+Tt/Lt*f]:nt}),b=v.filter((nt,dt)=>dt%2===0||dt===v.length-1).map(nt=>new X(It(nt[0]),Rt(nt[0],nt[1])+1.6+c*.4,ie(nt[1])));if(b.length<2)return;let w=new Ni(b),T=new sn({color:oa[a.key]||"#111",roughness:.45,emissive:a.key==="B"?"#ffffff":"#000000",emissiveIntensity:a.key==="B"?.35:0,transparent:!0});T.roughness=.8,Wi(T,4+c);let N=new be(Vi(w,3.4,1.1+c*.2),T);N.receiveShadow=!0,N.renderOrder=3+c*2,ve.add(N);let D=new be(Vi(w,4.6,.9+c*.2),Wi(new sn({color:a.key==="B"?"#222":"#f3efe6",roughness:.9,transparent:!0,opacity:.8}),3+c));D.receiveShadow=!0,D.renderOrder=2+c*2,ve.add(D);let I=new be(new gs(w,200,5,6),new ai({transparent:!0,opacity:0,depthWrite:!1}));I.userData.key=a.key,ve.add(I),ru.push(I);let U={head:a.key+" \xB7 "+a.name,body:a.text||"",way:a.key},O=Math.floor(v.length/2),H=-1;for(let nt=.2;nt<=.8;nt+=.04){let dt=Math.floor(v.length*nt),_t=v[dt],At=Math.min(Af(_t[0],_t[1],c),40)+Math.min(40,...Tf.map(St=>Math.hypot(St[0]-_t[0],St[1]-_t[1])),40)-Math.abs(nt-.5)*10;At>H&&(H=At,O=dt)}Tf.push(v[O]);let G=[v[O]].map(nt=>{let dt=ui(a.key,"wl",nt[0],nt[1],5,6,-13,-13,U);return dt.el.style.background=oa[a.key],dt.el.style.color=a.key==="B"?"#111":"#fff",dt.el.style.borderColor=a.key==="B"?"#111":"#fff",dt}),B=Wi(new ai({color:a.key==="B"?"#222222":"#ffffff",transparent:!0,opacity:.95}),3+c),W=[],V=w.getLength(),at=Math.max(2,Math.min(14,Math.round(V/42))),et=new X(0,1,0),xt=new X(It(v[O][0]),0,ie(v[O][1]));for(let nt=0;nt<at;nt++){let dt=(nt+.5)/at,_t=w.getPointAt(dt),At=w.getTangentAt(dt).normalize();if(Math.hypot(_t.x-xt.x,_t.z-xt.z)<9)continue;let St=11/V,Tt=Math.max(0,dt-St*.4),Ht=Math.min(1,dt+St*.6),Lt=new be(Vi(w,9,1.5+c*.2,16,Tt,Ht,!0),T);Lt.renderOrder=4+c*2,ve.add(Lt),W.push(Lt);let _e=new be(Vi(w,12.5,1.5+c*.2,16,Math.max(0,Tt-St*.12),Math.min(1,Ht+St*.12),!0),B);_e.renderOrder=3+c*2,ve.add(_e),W.push(_e)}let J=[],rt=null;(so&&(a.stops||[]).length>14?[]:(a.stops||[]).slice(1,-1)).forEach(nt=>{if(rt&&Math.hypot(nt[0]-rt[0],nt[1]-rt[1])<3)return;rt=nt;let dt=0,_t=1e9;v.forEach((St,Tt)=>{let Ht=Math.hypot(St[0]-nt[0],St[1]-nt[1]);Ht<_t&&(_t=Ht,dt=Tt)});let At=ui(String(J.length+1),"wn",v[dt][0],v[dt][1],4,7,-9,-9,null);At.el.style.background=oa[a.key],At.el.style.color=a.key==="B"?"#111":"#fff",At.el.style.borderColor=a.key==="B"?"#111":"#fff",At.hid=a.key!=="A",J.push(At)}),Es[a.key]={tube:N,edge:D,badges:G,mat:T,arrows:W,shell:B,nums:J,rp:v,ri:c,stops:a.stops||null,name:a.name}});let ao=new Pi;ve.add(ao);let Rf="",$0=new sn({color:3809036,roughness:.5,emissive:2757125,emissiveIntensity:.4}),j0=new sn({color:16777215,roughness:.8});function Q0(a){let c=(a||[]).map(f=>f.w).join("|");if(c!==Rf){for(Rf=c;ao.children.length;)ao.children.pop().geometry.dispose();(a||[]).forEach(f=>(f.lines||[]).forEach(v=>{if(!v||v.length<2)return;let b=v.map(N=>new X(It(N[0]),Rt(N[0],N[1])+1.2,ie(N[1]))),w=new Ni(b),T=Math.max(24,b.length*3);ao.add(new be(new gs(w,T,1.05,6),j0)),ao.add(new be(new gs(w,T,.9,6),$0))})),$e=!0}}let Cl=new Pi;ve.add(Cl);let au=0;function tg(a){for(;Cl.children.length;){let c=Cl.children.pop();c.geometry.dispose(),c.material.dispose()}if(au=0,a&&a.pts&&a.pts.length>1){let c=a.pts,f=!!a.ask;for(let v=1;v<c.length;v++){let b=c[v-1],w=c[v],T=Math.max(8,Math.ceil(Math.hypot(w[0]-b[0],w[1]-b[1])/3)),N=[];for(let U=0;U<=T;U++){let O=U/T,H=b[0]+(w[0]-b[0])*O,G=b[1]+(w[1]-b[1])*O;N.push(new X(It(H),Rt(H,G)+2+Math.sin(Math.PI*O)*4,ie(G)))}let D=new Ni(N),I=f?Math.max(4,Math.round(D.getLength()/6)):1;for(let U=0;U<I;U+=f?2:1){let O=[];for(let H=0;H<=8;H++)O.push(D.getPoint((U+H/8)/I));Cl.add(new be(new gs(new Ni(O),f?8:T*4,.85,6),new sn({color:f?"#b3261e":"#111111",roughness:.5,emissive:f?"#5a0d08":"#000000",emissiveIntensity:f?.35:0})))}au++}}$e=!0}let oo=null,ou=null;function lu(){if(typeof _n<"u"&&_n)return;let a=ou||oo;Object.keys(Es).forEach(c=>{let f=Es[c],v=!a||c===a;f.mat.opacity=v?1:.15,f.edge&&(f.edge.material.opacity=v?.9:.1),f.shell&&(f.shell.opacity=v?.95:.12),(f.nums||[]).forEach(b=>{b.hid=!(a?c===a:c==="A")}),f.badges.forEach(b=>{b.el.style.opacity=v?1:.25})}),$e=!0}let Pl=new al,Il=new ce;function Cf(a){if(!ru.length)return null;let c=ee.domElement.getBoundingClientRect();Il.set((a.clientX-c.left)/c.width*2-1,-(a.clientY-c.top)/c.height*2+1),Pl.setFromCamera(Il,he);let f=Pl.intersectObjects(ru,!1)[0];return f?f.object.userData.key:null}function eg(a){let c=ee.domElement.getBoundingClientRect();Il.set((a.clientX-c.left)/c.width*2-1,-(a.clientY-c.top)/c.height*2+1),Pl.setFromCamera(Il,he);let f=Pl.intersectObject(_i,!1)[0];return f?[f.point.x+h/2,f.point.z+d/2]:null}function Ts(a){a!==ou&&(ou=a,lu(),t.onWay&&t.onWay(a))}let ng=a=>`rgb(${a.map(c=>c|0).join(",")})`,ig=[[0,"the highest ground"],[1,"a ridge"],[2,"low ground"],[3,"lower ground"],[4,"the lowest ground"]];k.innerHTML="<b>LEGEND</b>"+ig.map(([a,c])=>{let f=fe.indexOf(a);return f<0?"":`<div class="r"><i style="background:${ng(ze[f])}"></i><span>${t.emo[f][0]}${_?"":": "+c}</span></div>`}).join("")+(_?'<div class="r"><i style="background:linear-gradient(#cfc8b8,#7d7566)"></i><span>The ground is the real terrain, '+Kt+". Emotion shows only as color.</span></div>":L?'<div class="r"><i style="background:linear-gradient(90deg,rgb(42,157,143),rgb(233,196,106),rgb(178,34,34))"></i><span>Your landscape: the land is built from your notes\u2019 emotions, not from the real land. Each note stays where you pinned it. Roads and place names are kept so you can find your way. Choose Real land to see the ground as it is.</span></div>':"")+(_?'<div class="r"><i style="background:rgba(120,160,120,.45);border:2px solid #2a9d8f"></i><span>Shaded patches: areas you drew on the place map, in their emotion\u2019s color.</span></div><div class="r"><i style="background:#8a8577"></i><span>The hinterlands: satellite image without color. No notes are near, so there is no information here.</span></div>':'<div class="r"><i style="background:rgb(140,135,127)"></i><span>Bare rock face: two distant emotions meet with no ridge of indifference between them, so getting across is a climb. A big move takes energy either way; most moves go through indifference.</span></div><div class="r"><i style="background:linear-gradient(90deg,rgb(42,157,143),rgb(27,42,143))"></i><span>How high or deep a note\u2019s ground goes follows its own words: strong ones (\u201Cnever\u201D, \u201Cfurious\u201D, \u201Ceveryone\u201D) go further, soft ones (\u201Ca little\u201D, \u201Csome\u201D, \u201Cfor now\u201D) less. Each emotion keeps its place in the order above.</span></div><div class="r"><i style="background:rgb(116,122,74)"></i><span>The hinterlands: trees, tall grass, and soil with no color. Your questions and notes are the data set that drives this landscape; no notes are near here, so the data set says nothing about this land.</span></div>')+(t.routes&&t.routes.length?t.routes.map(a=>`<div class="r"><i style="background:${oa[a.key]};border-color:#111;height:6px;margin-top:5px"></i><span><b style="display:inline;letter-spacing:0;font-size:12.5px">${a.key}</b> \xB7 ${a.name.replace(/[<>&]/g,"")}</span></div>`).join(""):"")+(t.spokes?'<div class="r"><i style="background:#222;height:2px;margin-top:7px"></i><span>Thin lines: from each question\u2019s flag to its notes.</span></div>':"")+((t.read||[]).length?'<div class="r"><i style="background:#111;border-radius:50%"></i><span>Numbered: what the landscape says'+(t.spokes?" (from Pattern Synthesis). Hover or tap a number to read it.":", read above the map.")+'</span></div><div class="r"><i style="background:#3a1f0c;height:6px;margin-top:5px;border:1px solid #fff;box-shadow:0 0 0 1px #bbb"></i><span>A brown line: a pattern you ticked under PATTERNS THAT RUN THROUGH IT.</span></div>':"")+(so?'<div class="r"><span>Notes and questions are left off this map: the landscape and the ways only. The green flag is '+(g?"the start":"the present")+"; the checkered flag is the goal. Walk a pathway stop by stop to see what may change along it.</span></div>":g?'<div class="r"><i style="background:#111;border-radius:50%"></i><span>Pins are notes in their emotion\u2019s color, where you placed them; black flags are questions.'+((t.notes||[]).some(a=>!String(a.t||"").trim())?" A pin with no number is a note with an emotion and no words; hover or tap it to see its number and emotion.":"")+" The green flag (START) is the note farthest from the goal; the checkered flag is the goal, at "+(g.name?g.name.replace(/[<>&]/g,""):"your location")+". North is at the back.</span></div>":'<div class="r"><i style="background:#111;border-radius:50%"></i><span>Pins are notes in their emotion\u2019s color; black flags are questions.'+((t.notes||[]).some(a=>!String(a.t||"").trim())?" A pin with no number is a note with an emotion and no words; hover or tap it to see which.":"")+" The green flag is the present; the checkered flag is the goal. \u2190 PRESENT and FUTURE \u2192 run along the front; \u2191 HELP and \u2193 HINDER run back to front.</span></div>")+(Gi?'<div class="r"><i style="background:#fff;border:2px dashed #111;border-radius:50%"></i><span>A dashed ring: a cluster, notes from three or more people with the same emotion about the same thing. A faint dot: a note in no cluster. Tap a tag to read it; the list is under the map.</span></div>':"")+'<div class="r"><span style="color:#666">Drag to turn, scroll or pinch to zoom. '+(so?"Hover or tap the goal or a way to read it.":"Hover or tap a note, question, the goal, a number, or a way to read it.")+"</span></div>",(t.card||t.bare)&&(k.innerHTML='<details class="grlf"><summary>Legend</summary>'+k.innerHTML.replace("<b>LEGEND</b>","")+"</details>");let Zn=document.createElement("div");Zn.className="grfs fsleg";let Xi=document.createElement("button");Xi.type="button",Xi.className="grfs fslb",Xi.textContent="Hide legend";let cu=document.createElement("div");cu.className="grfs brand",cu.innerHTML="<b>THE BEAR CANYON METHOD</b> \xB7 BY OPERATIONAL COHERENCE",Xi.onclick=a=>{a.stopPropagation();let c=!Zn.classList.contains("shut");Zn.classList.toggle("shut",c),Xi.textContent=c?"Legend":"Hide legend",Mi=!1,Fn()},[Zn,Xi,cu].forEach(a=>m.appendChild(a));let hu=()=>{Zn.innerHTML="";let a=k.cloneNode(!0);a.style.display="",a.querySelectorAll("details").forEach(c=>{c.open=!0}),Zn.appendChild(a)},Ll=document.createElement("button"),vi=document.createElement("button");Ll.className=vi.className="bt",Ll.textContent="Reset view",vi.textContent="Full screen";let Kn=document.createElement("button");Kn.className="bt tpb",Kn.textContent="Play the tour",Kn.dataset.st="play";let la=document.createElement("button");la.className="bt tpe",la.textContent="End tour";let Ir=document.createElement("button"),Lr=document.createElement("button");Ir.className=Lr.className="bt tpn",Ir.textContent="\u2039 Back",Lr.textContent="Next \u203A",Ir.title="The stop before",Lr.title="The next stop";let cs=document.createElement("div");cs.className="tourbar",cs.appendChild(Ir),cs.appendChild(Kn),cs.appendChild(Lr),cs.appendChild(la),m.appendChild(cs);let er=(t.intro||[]).concat(t.read||[]),lo=(t.intro||[]).length,As=document.createElement("div");As.style.cssText="position:absolute;top:8px;right:8px;display:flex;gap:6px;z-index:3",[Ll,vi].forEach(a=>{a.style.position="static",As.appendChild(a)});let _b=As;if(As.classList.add("rbar"),t.__tog){let a=document.createElement("div");a.className="bt rtog",a.style.position="static",a.setAttribute("role","group"),a.setAttribute("aria-label","Which land to show"),[["Real land",!1],["Your landscape",!0]].forEach(([c,f])=>{let v=document.createElement("button");v.type="button",v.textContent=c;let b=f===L;v.className=b?"on":"",v.setAttribute("aria-pressed",b?"true":"false"),v.title=f?"The land your notes build: their emotions shape it, as on a problem map. Your pins stay where you put them.":"The real ground at this place, with your notes pinned on it.",v.onclick=w=>{w.stopPropagation(),b||t.__tog(f)},a.appendChild(v)}),As.insertBefore(a,As.firstChild)}(t.card||er.length<2)&&(cs.style.display="none"),t.card&&(vi.style.display="none"),m.appendChild(As);let Rs=document.createElement("button");Rs.type="button",Rs.className="bt",Rs.textContent="Download",Rs.style.position="static",As.insertBefore(Rs,As.firstChild);let sg=!t.card&&er.length>=2&&!!window.MediaRecorder&&!!HTMLCanvasElement.prototype.captureStream,Cs=document.createElement("div");Cs.className="dlm",Cs.style.display="none",Cs.innerHTML='<div class="dlh">DOWNLOAD, WITH THE LEGEND</div><button type="button" data-k="png">Picture of this view (PNG)</button>'+(sg?'<button type="button" data-k="vid">Video of the tour</button>':""),m.appendChild(Cs);let uu=document.createElement("div");uu.className="recb",uu.textContent="\u25CF RECORDING \xB7 the video downloads when the tour ends",m.appendChild(uu),Rs.onclick=a=>{a.stopPropagation(),Cs.style.display=Cs.style.display==="none"?"flex":"none"},m.addEventListener("pointerdown",a=>{a.target.closest&&a.target.closest(".dlm,.bt")||(Cs.style.display="none")}),Cs.onclick=a=>{let c=a.target.closest("button");c&&(a.stopPropagation(),Cs.style.display="none",c.dataset.k==="png"?ag():og())};let du=()=>{if(t.title)return t.title;let a=T=>{let N=T.cloneNode(!0);return N.querySelectorAll("span,button,i,a,.psum,.chev").forEach(D=>D.remove()),N.textContent.replace(/[+\u2212\u25BE\u25B8]\s*$/,"").replace(/\s+/g," ").trim()},c=i.closest&&i.closest(".secb"),f=c&&c.previousElementSibling;if(f&&/plab/.test(f.className)&&a(f))return a(f);let v=i.closest&&i.closest(".coa"),b=v&&v.querySelector(".hd b");if(b&&b.textContent.trim())return b.textContent.trim();let w=i;for(let T=0;T<30&&w;T++){let N=w.previousElementSibling;for(;N;){let D=N.matches&&N.matches(".plab,.gsec,h2,h3")?[N]:N.querySelectorAll?[].slice.call(N.querySelectorAll(".plab,h2,h3")):[],I=O=>!(O.style&&O.style.display==="none")&&getComputedStyle(O).display!=="none",U=D.filter(I)[D.filter(I).length-1];if(U){let O=U.cloneNode(!0);O.querySelectorAll(".psum,.chev,button").forEach(G=>G.remove());let H=O.textContent.replace(/[+\u2212\u25BE\u25B8]\s*$/,"").replace(/\s+/g," ").trim();if(H)return H}N=N.previousElementSibling}w=w.parentElement}return"The landscape"},rg=()=>[].slice.call(k.querySelectorAll(".r")).map(a=>{let c=a.querySelector("i"),f=a.textContent.replace(/\s+/g," ").trim();if(!f||/^Drag to turn/.test(f))return null;let v=null;if(c){let b=getComputedStyle(c);v={bg:b.backgroundColor,img:b.backgroundImage,br:b.borderTopColor,bw:parseFloat(b.borderTopWidth)||0,round:parseFloat(b.borderTopLeftRadius)>4,h:Math.min(12,c.offsetHeight||12)}}return{c:v,t:f}}).filter(Boolean);function Nl(a,c,f){let v=String(c).split(/\s+/),b=[],w="";return v.forEach(T=>{let N=w?w+" "+T:T;a.measureText(N).width>f&&w?(b.push(w),w=T):w=N}),w&&b.push(w),b}function Dl(a,c,f,v){let b=18*c,w=f>760*c?2:1,T=(f-b*2-(w-1)*24*c)/w,N=rg(),D=0;a.font=`${12.5*c}px Helvetica,Arial,sans-serif`;let I=N.map(W=>({r:W,L:Nl(a,W.t,T-36*c)})),U=16*c,O=Math.ceil(I.length/w),H=[0,0];I.forEach((W,V)=>{let at=w===2&&V>=O?1:0,et=b+at*(T+24*c),xt=H[at]+30*c;if(v){if(W.r.c){let J=W.r.c;a.save();let rt=et,nt=xt+2*c,dt=26*c,_t=J.h*c;if(/gradient/.test(J.img)){let At=a.createLinearGradient(0,nt,0,nt+_t);At.addColorStop(0,"#cfc8b8"),At.addColorStop(1,"#7d7566"),a.fillStyle=At}else a.fillStyle=J.bg&&!/rgba\(0, 0, 0, 0\)/.test(J.bg)?J.bg:"#ccc";a.beginPath(),J.round?a.arc(rt+_t/2,nt+_t/2,_t/2,0,7):a.rect(rt,nt,dt,_t),a.fill(),J.bw&&(a.lineWidth=J.bw*c,a.strokeStyle=J.br,a.stroke()),a.restore()}a.fillStyle="#333",a.textBaseline="top",a.font=`${12.5*c}px Helvetica,Arial,sans-serif`,W.L.forEach((J,rt)=>a.fillText(J,et+(W.r.c?36*c:0),xt+rt*U))}H[at]+=W.L.length*U+6*c}),D=Math.max(H[0],H[1])+30*c;let G=[(g?F.textContent+". ":"")+"Landscape after Vigneaux (2026) and Juarrero (2023).","The Bear Canyon Method is free to use; attribution to Operational Coherence is required. operationalcoherence.com/bcm \xB7 "+new Date().toISOString().slice(0,10)];a.font=`${11*c}px Helvetica,Arial,sans-serif`;let B=[];return G.forEach(W=>Nl(a,W,f-b*2).forEach(V=>B.push(V))),v&&(a.fillStyle="#222",a.font=`bold ${11*c}px Helvetica,Arial,sans-serif`,a.textBaseline="top",a.fillText("LEGEND",b,10*c),a.fillStyle="#666",a.font=`${11*c}px Helvetica,Arial,sans-serif`,B.forEach((W,V)=>a.fillText(W,b,D+V*15*c))),D+B.length*15*c+14*c}function Pf(a,c,f,v,b,w,T,N){let D=ee.domElement;a.drawImage(D,f,v,b*c,w*c);let I=E.getBoundingClientRect();if(a.save(),a.beginPath(),a.rect(f,v,b*c,w*c),a.clip(),[].slice.call(E.children).forEach(U=>{let O=getComputedStyle(U);if(O.display==="none"||O.visibility==="hidden"||+O.opacity<.05)return;if(U.classList.contains("ldr")){let dt=/translate\(([-\d.]+)px,\s*([-\d.]+)px\)\s*rotate\(([-\d.]+)rad\)/.exec(U.style.transform||"");if(!dt)return;let _t=+dt[1],At=+dt[2],St=+dt[3],Tt=parseFloat(U.style.width)||0;a.strokeStyle="rgba(255,255,255,.7)",a.lineWidth=3*c,a.beginPath(),a.moveTo(f+_t*c,v+At*c),a.lineTo(f+(_t+Math.cos(St)*Tt)*c,v+(At+Math.sin(St)*Tt)*c),a.stroke(),a.strokeStyle="rgba(20,20,20,.8)",a.lineWidth=1*c,a.stroke();return}let H=U.getBoundingClientRect();if(!H.width)return;let G=f+(H.left-I.left)*c,B=v+(H.top-I.top)*c,W=H.width*c,V=H.height*c,at=U.textContent.trim();if(!at)return;let et=/opacity\(([\d.]+)\)/.exec(U.style.filter||"");a.globalAlpha=(+O.opacity||1)*(et?+et[1]:1);let xt=O.backgroundColor,J=xt&&!/rgba\(0, 0, 0, 0\)|transparent/.test(xt),rt=Math.min(V/2,(parseFloat(O.borderTopLeftRadius)||0)*c);if(J){a.fillStyle=xt,a.beginPath(),a.roundRect?a.roundRect(G,B,W,V,rt):a.rect(G,B,W,V),a.fill();let dt=parseFloat(O.borderTopWidth)||0;dt&&(a.lineWidth=dt*c,a.strokeStyle=O.borderTopColor,a.stroke())}a.font=`${O.fontWeight} ${parseFloat(O.fontSize)*c}px ${O.fontFamily}`,a.textBaseline="middle",a.textAlign="center";let nt=parseFloat(O.letterSpacing)||0;try{a.letterSpacing=nt*c+"px"}catch{}J||(a.strokeStyle="rgba(255,255,255,.95)",a.lineWidth=3.5*c,a.lineJoin="round",a.strokeText(at,G+W/2,B+V/2+.5*c)),a.fillStyle=O.color,a.fillText(at,G+W/2,B+V/2+.5*c);try{a.letterSpacing="0px"}catch{}a.textAlign="left",a.globalAlpha=1}),T&&ue.style.display==="block"){let U=(ue.querySelector(".tt")||{}).textContent||"",O=(ue.querySelector(".tx")||{}).textContent||"",H=Math.min(620,b*.62)*c,G=14*c;a.font=`bold ${17*c}px Helvetica,Arial,sans-serif`;let B=U?Nl(a,U,H-G*2):[];a.font=`${15*c}px Helvetica,Arial,sans-serif`;let W=O?Nl(a,O,H-G*2):[],V=G*2+B.length*22*c+W.length*20*c+(B.length&&W.length?6*c:0),at=f+12*c,et=v+14*c;a.fillStyle="rgba(255,255,255,.96)",a.fillRect(at,et,H,V),a.strokeStyle="#222",a.lineWidth=c,a.strokeRect(at,et,H,V),a.fillStyle="#111",a.textBaseline="top";let xt=et+G;a.font=`bold ${17*c}px Helvetica,Arial,sans-serif`,B.forEach(J=>{a.fillText(J,at+G,xt),xt+=22*c}),B.length&&(xt+=6*c),a.font=`${15*c}px Helvetica,Arial,sans-serif`,a.fillStyle="#333",W.forEach(J=>{a.fillText(J,at+G,xt),xt+=20*c})}N||fu(a,c,f,v,b,w),a.restore()}function If(a,c,f){a.save(),a.font=`bold ${12*c}px Helvetica,Arial,sans-serif`;try{a.letterSpacing="0px"}catch{}let v=a.measureText("THE BEAR CANYON METHOD \xB7 BY OPERATIONAL COHERENCE").width+48*1.4*c;return a.restore(),v<=f*c-36*c}function fu(a,c,f,v,b,w){a.save();let T="THE BEAR CANYON METHOD \xB7 BY OPERATIONAL COHERENCE";a.font=`bold ${12*c}px Helvetica,Arial,sans-serif`;try{a.letterSpacing=1.4*c+"px"}catch{}let N=a.measureText(T).width;if(If(a,c,b))a.fillStyle="rgba(255,255,255,.78)",a.fillRect(f+b*c-N-26*c,v+8*c,N+16*c,22*c),a.fillStyle="#222",a.textBaseline="middle",a.fillText(T,f+b*c-N-18*c,v+19*c);else{let D=["THE BEAR CANYON METHOD","BY OPERATIONAL COHERENCE"],I=Math.max.apply(null,D.map(O=>a.measureText(O).width)),U=f+b*c/2;a.fillStyle="rgba(255,255,255,.78)",a.fillRect(U-I/2-8*c,v+8*c,I+16*c,38*c),a.fillStyle="#222",a.textBaseline="middle",a.textAlign="center",D.forEach((O,H)=>a.fillText(O,U+.7*c,v+(19+16*H)*c)),a.textAlign="left"}try{a.letterSpacing="0px"}catch{}if(!w){a.restore();return}a.globalAlpha=.09,a.translate(f+b*c/2,v+w*c/2),a.rotate(-.32),a.font=`bold ${Math.max(28,b/17)*c}px Helvetica,Arial,sans-serif`,a.textAlign="center",a.fillStyle="#fff",a.fillText("THE BEAR CANYON METHOD",0,0),a.restore()}function Lf(a,c,f,v){a.fillStyle="#111";let b=15,w=v.toUpperCase();for(;b>9;b-=.5){a.font=`bold ${b*c}px Helvetica,Arial,sans-serif`;try{a.letterSpacing="0px"}catch{}if(a.measureText(w).width+w.length*1.6*c*b/15<=f-36*c)break}try{a.letterSpacing=1.6*c*b/15+"px"}catch{}a.textBaseline="middle",a.fillText(v.toUpperCase(),18*c,24*c);try{a.letterSpacing="0px"}catch{}a.strokeStyle="#222",a.lineWidth=c,a.beginPath(),a.moveTo(18*c,44*c),a.lineTo(f-18*c,44*c),a.stroke()}let Nf=a=>"bcm-"+du().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,48)+"-"+new Date().toISOString().slice(0,10)+"."+a;function Df(a,c){let f=document.createElement("a");f.href=URL.createObjectURL(a),f.download=c,document.body.appendChild(f),f.click(),setTimeout(()=>{URL.revokeObjectURL(f.href),f.remove()},4e3)}async function ag(){let a=eo,c=Math.max(2,a);if(bo)return;bo=!0;let f=Rs.textContent;Rs.textContent="Making it\u2026",fa(0),ee.setPixelRatio(c),Fn(),Ve(),yo=!0,_o();try{await xp()}catch{}if(Rs.textContent=f,!Oi)return;bo=!1;let v=ee.domElement,b=v.clientWidth,w=v.clientHeight,T=v.width/b,N=du(),D=document.createElement("canvas").getContext("2d"),I=Dl(D,T,b*T,!1),U=52*T,O=document.createElement("canvas");O.width=Math.round(b*T),O.height=Math.round(w*T);let H=O.getContext("2d");H.fillStyle="#fff",H.fillRect(0,0,O.width,O.height),Pf(H,T,0,0,b,w,!0,!0);let G=0,B=O.height;try{let nt=H.getImageData(0,0,O.width,O.height).data,dt=O.width*4,_t=At=>{for(let St=At*dt;St<At*dt+dt;St+=4)if(nt[St]<238||nt[St+1]<238||nt[St+2]<238)return!0;return!1};for(;G<O.height&&!_t(G);)G++;for(;B>G&&!_t(B-1);)B--;B<=G&&(G=0,B=O.height)}catch{}let W=If(D,T,b),V=W?0:44*T,at=14*T;G=Math.max(0,G-at-(W?34*T:0)),B=Math.min(O.height,B+at);let et=B-G,xt=et/T,J=document.createElement("canvas");J.width=Math.round(b*T),J.height=Math.round(U+V+et+I);let rt=J.getContext("2d");rt.fillStyle="#fff",rt.fillRect(0,0,J.width,J.height),Lf(rt,T,J.width,N),rt.drawImage(O,0,G,O.width,et,0,U+V,O.width,et),W?fu(rt,T,0,U,b,xt):(fu(rt,T,0,U-4*T,b,0),rt.save(),rt.globalAlpha=.09,rt.translate(b*T/2,U+V+et/2),rt.rotate(-.32),rt.font=`bold ${Math.max(28,b/17)*T}px Helvetica,Arial,sans-serif`,rt.textAlign="center",rt.fillStyle="#fff",rt.fillText("THE BEAR CANYON METHOD",0,0),rt.restore()),rt.save(),rt.translate(0,U+V+et),Dl(rt,T,J.width,!0),rt.restore(),ee.setPixelRatio(a),Fn(),$e=!0;try{J.toBlob(nt=>{nt&&Df(nt,Nf("png"))},"image/png")}catch{alert("This picture could not be saved: the map imagery would not allow it.")}}var Nr=null;function og(){if(Nr)return;Rn&&Fr(),mu();let a=!Zn.classList.contains("shut");a&&Xi.onclick({stopPropagation(){}});let c=ee.domElement,f=c.clientWidth,v=c.clientHeight,b=c.width/f,w=du(),T=document.createElement("canvas").getContext("2d"),N=Dl(T,b,f*b,!1),D=52*b,I=document.createElement("canvas");I.width=Math.round(f*b)&-2,I.height=Math.round(D+v*b+N)&-2;let U=document.createElement("canvas");U.width=I.width,U.height=Math.ceil(N),Dl(U.getContext("2d"),b,I.width,!0);let O=["video/mp4;codecs=avc1","video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"],H=O.find(V=>MediaRecorder.isTypeSupported(V))||"",G=I.captureStream(30),B=new MediaRecorder(G,H?{mimeType:H,videoBitsPerSecond:8e6}:void 0),W=[];B.ondataavailable=V=>{V.data&&V.data.size&&W.push(V.data)},B.onstop=()=>{let V=B.mimeType||H||"video/webm";Df(new Blob(W,{type:V}),Nf(/mp4/.test(V)?"mp4":"webm"))},Nr={cv:I,c:I.getContext("2d"),s:b,vw:f,h:v,TOP:D,bandCv:U,title:w,mr:B,legOpen:a,t0:performance.now()},m.classList.add("recording"),B.start(500)}function lg(){let a=Nr;if(!Rn){Nr=null,m.classList.remove("recording");try{a.mr.stop()}catch{}a.legOpen&&Zn.classList.contains("shut")&&Xi.onclick({stopPropagation(){}});return}let c=ee.domElement;if(c.clientWidth!==a.vw||c.clientHeight!==a.h)return;let f=a.c;f.fillStyle="#fff",f.fillRect(0,0,a.cv.width,a.cv.height),Lf(f,a.s,a.cv.width,a.title),Pf(f,a.s,0,a.TOP,a.vw,a.h,!0),f.drawImage(a.bandCv,0,a.TOP+a.h*a.s)}let nr=-1e9;for(let a=0;a<st.length;a++)st[a]>nr&&(nr=st[a]);let Fl=[];[-h/2-16,h/2].forEach(a=>[Zt-30,nr+14].forEach(c=>[-d/2,d/2].forEach(f=>Fl.push(new X(a,c,f)))));function Dr(){let a=new X(0,(Zt+nr)/2-6,8),c=new X(0,290,330).normalize(),f=440;for(let O=0;O<6;O++){he.position.copy(a).addScaledVector(c,f),he.lookAt(a),he.updateMatrixWorld();let H=0;Fl.forEach(G=>{let B=G.clone().project(he);H=Math.max(H,Math.abs(B.x),Math.abs(B.y))}),f*=H/.99}he.position.copy(a).addScaledVector(c,f),he.lookAt(a),he.updateMatrixWorld();let v=1,b=-1,w=1,T=-1;Fl.forEach(O=>{let H=O.clone().project(he);v=Math.min(v,H.y),b=Math.max(b,H.y),w=Math.min(w,H.x),T=Math.max(T,H.x)});let N=new X(0,1,0).applyQuaternion(he.quaternion),D=new X(1,0,0).applyQuaternion(he.quaternion),I=Math.tan(he.fov*Math.PI/360)*f,U=N.multiplyScalar((v+b)/2*I).add(D.multiplyScalar((w+T)/2*I*he.aspect));a.add(U),he.position.copy(a).addScaledVector(c,f),Be.target.copy(a),Be.update(),$e=!0}let ue=document.createElement("div");ue.className="tourcap",ue.setAttribute("aria-live","polite"),m.appendChild(ue);let Rn=null,cg=new ai({color:"#ffffff",transparent:!0,opacity:.95,depthTest:!1,depthWrite:!1}),Ff=new ai({color:"#ffffff",transparent:!0,opacity:.3,depthTest:!1,depthWrite:!1}),ir=new Pi,hg=new be(new Kr(16,.9,8,72),cg),ug=new be(new Kr(16,3.4,8,72),Ff);[hg,ug].forEach(a=>{a.rotation.x=-Math.PI/2,a.renderOrder=999,ir.add(a)}),ir.visible=!1,ve.add(ir);function co(a){if(Ss.forEach(f=>f.el.classList.remove("tfoc")),!a||!a.at){ir.visible=!1,$e=!0;return}ir.position.set(It(a.at[0]),Rt(a.at[0],a.at[1])+2,ie(a.at[1])),ir.visible=!0;let c={};(((a.title||"")+" "+(a.cap||a.text||"")).match(/\b[NP]\d+\b/g)||[]).forEach(f=>{c[f]=1}),Ss.forEach(f=>{/\bnl\b/.test(f.el.className)&&c[f.el.textContent.trim()]&&f.el.classList.add("tfoc")}),$e=!0}function dg(a){if(!ir.visible)return;let c=Math.sin(a/280);ir.scale.setScalar(1+.07*c),Ff.opacity=.26+.14*c}let Uf=a=>a<.5?2*a*a:1-Math.pow(-2*a+2,2)/2;function fg(){let a=he.position.clone(),c=Be.target.clone();Dr();let f=he.position.clone(),v=Be.target.clone();return he.position.copy(a),Be.target.copy(c),he.lookAt(c),[f,v]}function Of(a){let c=er[a];if(a<lo||!c||c.grp==null||!t.actMean)return"";let f=er[a-1];return(a===lo||!f||f.grp!==c.grp)&&t.actMean[c.grp]||""}function pg(a){let c=er[a],f=t.groups||[];ue.innerHTML='<div class="ta"></div><div class="tm"></div><div class="tt"></div><div class="tx"></div><div class="tp"><i></i></div>';let v=Of(a);ue.querySelector(".tm").textContent=v,ue.querySelector(".tm").style.display=v?"":"none",ue.querySelector(".ta").textContent=c.act||f[c.grp]||"",ue.querySelector(".tt").textContent=(a<lo?"":a-lo+1+" \xB7 ")+(c.title||""),ue.querySelector(".tx").textContent=String(c.cap||c.text||"").replace(/\s*\(\s*(?:after\s+)?Vigneaux,?\s*2026\s*\)/g,"").replace(/\s+in Vigneaux \(2026\)/g,"")}let pu=!1;function Fr(){Rn&&(Rn=null,co(null),m.classList.remove("touring"),Be.enabled=!0,ue.style.display="none",Kn.textContent="Play the tour",Kn.dataset.st="play",Kn.title="",la.style.display=Ir.style.display=Lr.style.display="none",pu&&(pu=!1,m.classList.contains("fs")&&vi.onclick()),Qs.forEach(a=>a.el.classList.remove("on")),t.onHL&&t.onHL(null),Mi=!1,Dr(),$e=!0)}function Bf(){let a=Rn;!a||a.paused!=null||(a.paused=(performance.now()-a.start)/1e3,Be.enabled=!0,Kn.textContent="Play",Kn.dataset.st="play",$e=!0)}function mg(){let a=Rn;if(!a||a.paused==null)return;let c=a.legs[0];for(let f of a.legs)a.paused>=f.t0&&(c=f);c.a=[he.position.clone(),Be.target.clone()],a.start=performance.now()-c.t0*1e3,a.paused=null,Be.enabled=!1,Kn.textContent="Pause",Kn.dataset.st="pause",gn=null,ls(),$e=!0}function mu(){if(Rn)return Rn.paused!=null?mg():Bf();!t.card&&!m.classList.contains("fs")&&(pu=!0,vi.onclick());let[a,c]=fg(),f=a.distanceTo(c),v=er.length,b=+window.gsmTourSlow||1,w=1.2*b,T=[],N=(U,O)=>(Math.max(2.4,Math.min(6,((U.title||"")+" "+(U.cap||U.text||"")).split(/\s+/).length/3.3))+Math.min(5,Of(O).split(/\s+/).filter(Boolean).length/3.6))*b,D=[he.position.clone(),Be.target.clone()];er.forEach((U,O)=>{if(!U.at){T.push({i:O,a:D,b:[a.clone(),c.clone()],fly:w,hold:N(U,O)}),D=[a.clone(),c.clone()];return}let H=new X(It(U.at[0]),Rt(U.at[0],U.at[1]),ie(U.at[1])),G=-.55+1.1*(v>1?O/(v-1):.5),B=.74,W=Math.max(Be.minDistance+10,f*.55),V=H.clone().add(new X(Math.sin(B)*Math.sin(G),Math.cos(B),Math.sin(B)*Math.cos(G)).multiplyScalar(W)),at=H.clone().add(new X(0,W*.08,0));T.push({i:O,a:D,b:[V,at],fly:w,hold:N(U,O)}),D=[V,at]}),T.push({i:-1,a:D,b:[a,c],fly:1.4*b,hold:0});let I=0;T.forEach(U=>{U.t0=I,I+=U.fly+U.hold}),m.classList.add("touring"),Rn={legs:T,start:performance.now(),total:I,cur:-2,paused:null},Be.enabled=!1,ue.style.display="block",Kn.textContent="Pause",Kn.dataset.st="pause",Kn.title="Escape also ends the tour",la.style.display=Ir.style.display=Lr.style.display="inline-block",gn=null,ls(),$e=!0}function kf(a){let c=Rn;if(!c)return;let f=c.legs.findIndex(w=>w.i===c.cur);f<0&&(f=0);let v=Math.max(0,Math.min(c.legs.length-1,f+a));if(v===c.legs.length-1&&a>0&&f===c.legs.length-2){Fr();return}let b=c.legs[v];b.a=[he.position.clone(),Be.target.clone()],c.start=performance.now()-b.t0*1e3,c.paused=null,c.cur=-2,Be.enabled=!1,Kn.textContent="Pause",Kn.dataset.st="pause",gn=null,ls(),$e=!0}Ir.onclick=a=>{a.stopPropagation(),kf(-1)},Lr.onclick=a=>{a.stopPropagation(),kf(1)};function gg(a){let c=Rn;if(c.paused!=null){Be.update();return}let f=(a-c.start)/1e3;if(f>=c.total){Fr();return}let v=c.legs[0];for(let T of c.legs)f>=T.t0&&(v=T);if(dg(a),v.i!==c.cur)if(c.cur=v.i,co(v.i>=0?er[v.i]:null),v.i>=0){pg(v.i);let T=v.i-lo;Qs.forEach((N,D)=>N.el.classList.toggle("on",D===T)),t.onHL&&t.onHL(T>=0?T:null)}else ue.style.display="none",Qs.forEach(T=>T.el.classList.remove("on")),t.onHL&&t.onHL(null);let b=Uf(Math.min(1,(f-v.t0)/v.fly));he.position.lerpVectors(v.a[0],v.b[0],b),Be.target.lerpVectors(v.a[1],v.b[1],b),he.lookAt(Be.target);let w=ue.querySelector(".tp i");w&&(w.style.width=(100*f/c.total).toFixed(1)+"%"),$e=!0}var _n=null;let qi=new Pi;ve.add(qi);let ho=new sn({color:"#f2b400",roughness:.4,emissive:"#5a3c00",emissiveIntensity:.35}),uo=new ai({color:"#111111"});Wi(ho,9),Wi(uo,8);let gu=new ai({color:"#f2b400",transparent:!0,opacity:.5,depthTest:!1,depthWrite:!1,side:Gn}),Hf=(a,c,f)=>{if(c===0)return"START";if(c===f-1)return"GOAL";let v=null,b=4.5;return t.notes.forEach(w=>{let T=Math.hypot(w.x-a[0],w.y-a[1]);T<b&&(b=T,v=w)}),v?{k:(t.np||"N")+v.k,n:v}:{k:"a turn",n:null}};function zf(a){let c=Es[a];if(!c||!c.stops||c.stops.length<3)return null;let f=c.rp,v=[],b=[],w=0,T={};c.stops.forEach((I,U)=>{if(U&&Math.hypot(I[0]-c.stops[U-1][0],I[1]-c.stops[U-1][1])<3&&U<c.stops.length-1){(T[v.length-1]=T[v.length-1]||[]).push(I);return}let O=-1,H=1e9;for(let G=w;G<f.length;G++){let B=Math.hypot(f[G][0]-I[0],f[G][1]-I[1]);if(B<4.5){O=G;break}B<H&&(H=B,O=G)}U===c.stops.length-1&&(O=f.length-1),U===0&&(O=0),w=O,v.push(I),b.push(O)});let N=v.map((I,U)=>{let O=Hf(I,U,v.length);if(typeof O=="string"||!T[U])return O;let H=[O.k];return T[U].forEach(G=>{let B=Hf(G,1,3);typeof B!="string"&&B.n&&H.indexOf(B.k)<0&&H.push(B.k)}),{k:H.join(" + "),n:O.n,all:H}}),D=v.length-2;if(D>9){let I=Math.min(7,Math.max(3,Math.round(D/7))),U=et=>typeof N[et]=="string"||!N[et].n?null:N[et].n.e,O=[];for(let et=1;et<D;et++)O.push({at:et,s:Math.hypot(v[et+1][0]-v[et][0],v[et+1][1]-v[et][1])+(U(et)!==U(et+1)?14:0)});let H=O.sort((et,xt)=>xt.s-et.s).slice(0,I-1).map(et=>et.at).sort((et,xt)=>et-xt),G=[],B=1;H.concat([D]).forEach(et=>{let xt=[];for(let J=B;J<=et;J++)xt.push(J);xt.length&&G.push(xt),B=et+1});let W=[v[0]],V=[0],at=[N[0]];return G.forEach((et,xt)=>{let J=et.reduce((St,Tt)=>St+v[Tt][0],0)/et.length,rt=et.reduce((St,Tt)=>St+v[Tt][1],0)/et.length,nt=[],dt={},_t=null,At=1e9;et.forEach(St=>{let Tt=N[St];if(typeof Tt=="string"||!Tt.n)return;(Tt.all||[Tt.k]).forEach(Lt=>{nt.indexOf(Lt)<0&&nt.push(Lt)}),Tt.n.e!=null&&(dt[Tt.n.e]=(dt[Tt.n.e]||0)+(Tt.all?Tt.all.length:1));let Ht=Math.hypot(Tt.n.x-J,Tt.n.y-rt);Ht<At&&(At=Ht,_t=Tt.n)}),W.push([J,rt]),V.push(b[et[et.length-1]]),at.push({k:"Cluster "+(xt+1),n:_t,cl:{i:xt+1,ids:nt,E:dt,pts:et.map(St=>v[St]),cx:J,cy:rt}})}),W.push(v[v.length-1]),V.push(b[b.length-1]),at.push(N[N.length-1]),{k:a,w:c,st:W,idx:V,names:at,ncl:G.length,nstops:D}}return{k:a,w:c,st:v,idx:b,names:N}}let sr=new Pi;ve.add(sr);let ca=[];function xg(a){for(;sr.children.length;)sr.children.pop().geometry.dispose();ca.forEach(c=>{c.hid=!0,c.el.style.display="none"}),ca=[],a.names.forEach(c=>{if(typeof c=="string"||!c.cl)return;let f=c.cl,v=Object.keys(f.E).sort((G,B)=>f.E[B]-f.E[G])[0],b=v!=null?`rgb(${t.emo[v][1].join(",")})`:"#555",w=Math.max(7,Math.min(60,Math.max(...f.pts.map(G=>Math.abs(G[0]-f.cx)))+6)),T=Math.max(7,Math.min(45,Math.max(...f.pts.map(G=>Math.abs(G[1]-f.cy)))+6)),N=[];for(let G=0;G<72;G++){let B=G/72*Math.PI*2,W=Math.max(1,Math.min(h-1,f.cx+Math.cos(B)*w)),V=Math.max(1,Math.min(d-1,f.cy+Math.sin(B)*T));N.push(new X(It(W),Rt(W,V),ie(V)))}let D=new Ni(N,!0),I=Wi(new sn({color:new Pe(b),roughness:.8,opacity:1}),10),U=Wi(new sn({color:16777215,roughness:.9,opacity:.9}),9),O=Math.max(14,Math.round(D.getLength()/7));for(let G=0;G<O;G++){let B=G/O,W=(G+.55)/O,V=new be(Vi(D,3.6,3.4,12,B,W),U);V.renderOrder=23,V.userData.cl=f.i,sr.add(V);let at=new be(Vi(D,2.2,3.6,12,B,W),I);at.renderOrder=24,at.userData.cl=f.i,sr.add(at)}let H=ui(String(f.i),"wl",f.cx,Math.max(2,f.cy-T),4,7,-13,-13);H.el.style.background=b,H.el.style.color="#fff",H.el.style.borderColor="#fff",H.cl=f.i,ca.push(H)})}function Gf(a){sr.children.forEach(c=>{let f=c.userData.cl===a;c.material=c.material,c.visible=!0,c.material.opacity=f?1:.35}),ca.forEach(c=>{c.el.style.opacity=c.cl===a?"1":"0.45"})}let Ul=(a,c,f)=>{let v=a.filter((w,T)=>T%2===0||T===a.length-1).map(w=>new X(It(w[0]),Rt(w[0],w[1])+2+c*.4,ie(w[1])));if(v.length<2)return null;v.length===2&&v.splice(1,0,v[0].clone().lerp(v[1],.5));let b=new Ni(v);return{c:b,g:Vi(b,f*2.4,f>2.5?1.6:f>1.5?1.8:1.6)}};function xu(){for(;qi.children.length;){let a=qi.children.pop();a.geometry.dispose(),a.material!==ho&&a.material!==uo&&a.material!==gu&&a.material.dispose()}}let Vf=0;function Wf(a){let c=window.gsmNav;if(!c)return;let f=Vf;Vf=a,!(c.busy()||a===f)&&(!f&&a?c.push("walk",()=>Ps(),{h:i}):a?a>f?c.push("walkstep",()=>rr(f-1),{h:i,f}):c.dropWhile(v=>v.k==="walkstep"&&v.x&&v.x.h===i&&v.x.f>=a):c.dropLast(v=>v.k==="walk"&&v.x&&v.x.h===i))}let _g=a=>{let c=String(a).slice((t.np||"N").length);return t.notes.find(f=>String(f.k)===c)||null};function _u(a,c){let f=a.names[c],v=a.st.length-1,b={i:c,n:v,k:a.k,goal:c===v,x:a.st[c]?a.st[c][0]:null,y:a.st[c]?a.st[c][1]:null,name:typeof f=="string"?f:f.k,ks:[],E:{},cl:!1};if(typeof f!="string"){let w=f.cl?f.cl.ids:f.n?f.all||[f.k]:[];b.cl=!!f.cl,b.nt=[],w.forEach(T=>{let N=_g(T);N&&(b.ks.push(+N.k),b.nt.push({id:(t.np||"N")+N.k,t:String(N.t||""),e:N.e,emo:N.e!=null&&t.emo[N.e]?t.emo[N.e][0].toLowerCase():null,rgb:N.e!=null&&t.emo[N.e]?"rgb("+t.emo[N.e][1].join(",")+")":null}),N.e!=null&&(b.E[N.e]=(b.E[N.e]||0)+1))})}return b}let Ur=document.createElement("div");Ur.className="wnp",m.appendChild(Ur);let yu=a=>String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");function yg(a){Ur.innerHTML='<div class="wnph">THE NOTES HERE</div>'+a.ks.map(c=>{let f=t.notes.find(v=>String(v.k)===String(c));return f?'<div class="wnr"><b>'+yu((t.np||"N")+f.k)+"</b>"+(f.e!=null?' <span class="wne" style="background:rgb('+t.emo[f.e][1].join(",")+')"></span>'+t.emo[f.e][0].toLowerCase():"")+" \xB7 "+yu(String(f.t||"").replace(/\s+/g," "))+"</div>":""}).join("")}function Xf(a,c,f,v){let b=ue.querySelector(".wk"),w=a.names,T=N=>typeof N=="string"?N:N.k;if(w.forEach((N,D)=>{if(D){let U=document.createElement("i");U.textContent="\u203A",b.appendChild(U)}let I=document.createElement("span");I.textContent=T(N),I.className=f?"dn":D===c?"at":D===c-1?"fr":D<c?"dn":"",I.title=D?"Go to stop "+D:"The start",I.onclick=U=>{U.stopPropagation(),rr(D)},b.appendChild(I)}),t.onAhead){let N=document.createElement("i");N.textContent="\u203A",b.appendChild(N);let D=document.createElement("span");D.textContent="LOOKING AHEAD",D.className=f?v&&v.names&&v.names.length>1?"dn":"at":"",D.title="What the landscape may be disposed to do, if this pathway is followed to the end",D.onclick=I=>{I.stopPropagation(),ha(0)},b.appendChild(D),f&&v&&v.names&&v.names.length>1&&v.names.forEach((I,U)=>{let O=document.createElement("i");O.textContent="\u203A",b.appendChild(O);let H=document.createElement("span");H.textContent=I,H.className=U===v.step?"at":U<v.step?"dn":"",H.onclick=G=>{G.stopPropagation(),ha(U)},b.appendChild(H)})}}function rr(a){let c=_n;if(!c)return;let f=c.st.length;a=Math.max(0,Math.min(f-1,a)),c.i=a,c.ah=null,Wf(a+1),xu();let v=c.w.ri,b=c.idx[Math.max(0,a-1)],w=c.idx[a];if(a&&b>0){let H=Ul(c.w.rp.slice(0,b+1),v,.9);H&&qi.add(new be(H.g,Wi(new sn({color:c.k==="B"?"#666666":oa[c.k]||"#111",roughness:.8}),7)))}let T=a?Ul(c.w.rp.slice(b,Math.max(b+2,w+1)),v,2.1):null;if(T){qi.add(new be(T.g,ho)),qi.add(new be(T.g.clone(),gu));let H=Ul(c.w.rp.slice(b,Math.max(b+2,w+1)),v,3.6);H&&qi.add(new be(H.g,uo));let G=T.c.getLength(),B=Math.max(0,1-13/G);qi.add(new be(Vi(T.c,11,1.9,16,B,1,!0),ho)),qi.add(new be(Vi(T.c,14.5,1.8,16,Math.max(0,B-1.5/G),1,!0),uo))}qi.children.forEach(H=>{H.renderOrder=H.material===ho?22:H.material===uo?21:H.material===gu?19:20});let N=c.names,D=N[a],I=N[Math.max(0,a-1)];co({at:c.st[a],title:(a?[I,D]:[D]).map(H=>typeof H=="string"?"":H.k).join(" ")}),c.ncl&&Gf(D&&D.cl?D.cl.i:-1);let U=_u(c,a),O=null;if(t.onStop)try{O=t.onStop(U)}catch{O=null}else if(t.onWalk)try{t.onWalk(a,f-1)}catch{}qf(c,a,U,O),ue.scrollTop=0,ar.disabled=a<=0,or.textContent=a>=f-1?t.onAhead?"Look ahead \u203A":"Done":"Next \u203A",Kf(a),Mu(),$e=!0}function qf(a,c,f,v){let b=a.st.length,w=a.names[c];if(Jf(!1),Xf(a,c,!1),ue.querySelector(".ta").textContent="PATHWAY "+a.k+(c?" \xB7 STOP "+c+" OF "+(b-1)+" \xB7 "+(f.goal?"THE GOAL":String(f.name).toUpperCase()):" \xB7 START \xB7 THE LANDSCAPE AS IT IS NOW"),v)ue.querySelector(".tx").innerHTML=v.story||"",ue.querySelector(".wbk").innerHTML=(v.blocks||[]).map(T=>'<div class="wb1"><span class="wbl">'+yu(T.lab)+"</span> "+T.html+"</div>").join("");else{let T=typeof w=="string"?null:w.n;ue.querySelector(".tx").textContent=w==="GOAL"?t.goalText||"The goal.":T?String(T.t||"").slice(0,220):""}Ur.classList.remove("on"),lr.classList.toggle("off",!f.ks.length||!!(v&&v.said)),lr.textContent="The notes here",yg(f)}function ha(a){let c=_n;if(!c||!t.onAhead)return;let f=null;try{f=t.onAhead(a)}catch{f=null}if(!f){Ps();return}c.ah=f,xu(),co(null),c.ncl&&Gf(-1);let v=Ul(c.w.rp,c.w.ri,1.2);if(v){let b=new be(v.g,Wi(new sn({color:c.k==="B"?"#666666":oa[c.k]||"#111",roughness:.8}),7));b.renderOrder=20,qi.add(b)}Yf(c,f),ue.scrollTop=0,ar.disabled=!1,or.textContent=f.max&&f.step<f.max?"Next \u203A":"Done",Kf(c.st.length+(f.step||0)),Mu(),$e=!0}function Yf(a,c){Jf(!0),Xf(a,-1,!0,c),ue.querySelector(".ta").textContent="PATHWAY "+a.k+" \xB7 LOOKING AHEAD, IF THIS PATHWAY IS FOLLOWED TO THE END"+(c.label?" \xB7 "+c.label:c.max?" \xB7 STEP "+c.step+" OF "+c.max:""),ue.querySelector(".tx").innerHTML=c.story||"",ue.querySelector(".wbk").innerHTML=c.side||"",Ur.classList.remove("on"),lr.classList.add("off")}function vg(a){if(!t.card)return;ue.style.removeProperty("height"),ue.style.removeProperty("overflow-y");let c=0,f=()=>{c=Math.max(c,ue.offsetHeight)};for(let b=0;b<a.st.length;b++){let w=_u(a,b),T=null;if(t.onStop)try{T=t.onStop(w)}catch{T=null}qf(a,b,w,T),f()}for(let b=0;b<(a.na||0);b++){let w=null;try{w=t.onAhead(b,"text")}catch{w=null}w&&(Yf(a,w),f())}let v=Math.max(160,Math.round(window.innerHeight*.45));c=Math.min(v,c||v),a.capH=c,ue.style.setProperty("height",c+"px","important"),ue.style.setProperty("overflow-y","auto","important")}function Mg(){ue.style.removeProperty("height"),ue.style.removeProperty("overflow-y")}let vu=new X;function Mu(){let a=_n;if(!a)return;if(m.classList.contains("capdock")){ue.style.top="",(m.classList.contains("fs")||m.classList.contains("cfs"))&&Math.abs(ue.offsetHeight+16-(m._capH||0))>2&&Fn();return}let c=ee.domElement.clientWidth,f=ee.domElement.clientHeight,v=parseFloat(ee.domElement.style.marginLeft)||0,b=a.idx[Math.max(0,a.i-1)],w=a.idx[a.i],T=[];for(let V=b;V<=w;V+=Math.max(1,Math.floor((w-b)/12)))T.push(a.w.rp[V]);T.push(a.w.rp[w]);let N=T.map(V=>(vu.set(It(V[0]),Rt(V[0],V[1])+2,ie(V[1])).project(he),[v+(vu.x*.5+.5)*c,(-vu.y*.5+.5)*f])),D=ue.offsetWidth,I=ue.offsetHeight,U=m.clientWidth,O=m.clientHeight,H=18,G=[[v+12,44],[v+12,O-I-12],[U-D-12,O-I-12],[U-D-12,44]],B=G[0],W=1e9;G.forEach(([V,at])=>{let et=N.filter(([xt,J])=>xt>V-H&&xt<V+D+H&&J>at-H&&J<at+I+H).length;et<W&&(W=et,B=[V,at])}),ue.style.left=Math.max(v+4,B[0])+"px",ue.style.right="auto",ue.style.top=Math.max(4,B[1])+"px"}let ua=null;function bg(){!t.card||ua||(ua={fs:!m.classList.contains("fs"),leg:!Zn.classList.contains("shut"),z:Be.enableZoom,p:Be.enablePan},ua.fs&&(hu(),m.classList.add("fs"),document.documentElement.style.overflow="hidden"),m.classList.add("console"),Zn.classList.add("shut"),Xi.textContent="Legend",Be.enableZoom=!1,Be.enablePan=!1,Mi=!1,Fn())}function Sg(){if(!ua)return;let a=ua;ua=null,m.classList.remove("console"),Be.enableZoom=a.z,Be.enablePan=a.p,Ur.classList.remove("on"),a.leg&&(Zn.classList.remove("shut"),Xi.textContent="Hide legend"),a.fs&&(m.classList.remove("fs"),document.documentElement.style.overflow="",vi.textContent="Full screen"),Mi=!1,Fn()}function Zf(a){Rn&&Fr(),a=a||oo||"A";let c=zf(a);if(!c)return;if(t.onWalkStart)try{t.onWalkStart(a,c.names.map((b,w)=>w?_u(c,w):null))}catch{}let f=zf(a)||c;_n=f,m.classList.add("walking"),gn=null,ls(),bg(),Object.keys(Es).forEach(b=>{let w=Es[b];w.mat.opacity=b===f.k?.22:.06,w.edge&&(w.edge.material.opacity=b===f.k?.15:.05),w.shell&&(w.shell.opacity=.05),(w.nums||[]).forEach(T=>{T.hid=!0}),w.badges.forEach(T=>{T.el.style.opacity=.2})}),f.ncl&&xg(f);let v=0;if(t.onAhead)try{let b=t.onAhead(0,!0);v=b?b.names&&b.names.length?b.names.length:1:0}catch{v=0}f.na=v,Mn.min=0,Mn.max=String(f.st.length-1+v),vg(f),Fn(),rr(0)}Be.addEventListener("end",()=>{_n&&Mu()});function Ps(){if(_n){for(Ol(!1),_n=null,Wf(0),xu();sr.children.length;)sr.children.pop().geometry.dispose();if(ca.forEach(a=>{a.hid=!0,a.el.style.display="none"}),ca=[],co(null),m.classList.remove("walking"),ue.style.display="none",Mg(),ue.innerHTML="",ue.style.top="",ue.style.right="",lu(),wu(),t.onWalk)try{t.onWalk(null)}catch{}Sg(),$e=!0}}let fo=document.createElement("div");fo.className="walkbar";let po=document.createElement("button"),ar=document.createElement("button"),or=document.createElement("button"),da=document.createElement("button"),lr=document.createElement("button");po.className="bt wpl",ar.className="bt",da.className="bt wend",or.className="bt wnx",lr.className="bt wnts",ar.textContent="\u2039 Back",or.textContent="Next \u203A",da.textContent="\u2715",da.title="End the walk (Esc)",da.setAttribute("aria-label","End the walk"),lr.textContent="The notes here",[ar,or,da,lr].forEach(a=>{a.type="button",fo.appendChild(a)}),po.type="button";let Mn=document.createElement("input");Mn.type="range",Mn.className="wsld",Mn.step="1",Mn.min="0",Mn.max="2",Mn.value="0",Mn.setAttribute("aria-label","Move along the pathway"),fo.insertBefore(Mn,ar);let bu=0,Su=!1;function Kf(a){Su=!0,Mn.value=String(a);let c=(a-+Mn.min)/Math.max(1,+Mn.max-+Mn.min);Mn.style.setProperty("--p",(100*c).toFixed(1)+"%"),Su=!1}function wg(){bu=0;let a=_n;if(!a)return;let c=+Mn.value,f=a.st.length;if(c<=f-1)(a.ah||a.i!==c)&&rr(c);else{let v=c-f;(!a.ah||a.ah.step!==v)&&ha(v)}}Mn.addEventListener("input",a=>{a.stopPropagation(),!Su&&(Mn.style.setProperty("--p",(100*(+Mn.value-+Mn.min)/Math.max(1,+Mn.max-+Mn.min)).toFixed(1)+"%"),bu||(bu=requestAnimationFrame(wg)))}),["pointerdown","click","keydown"].forEach(a=>Mn.addEventListener(a,c=>c.stopPropagation()));function Jf(a){(fo.parentNode!==ue||!ue.querySelector(":scope > .wrow"))&&(ue.innerHTML='<div class="wk"></div><div class="ta"></div><div class="wrow"><div class="tx"></div><div class="wbk"></div></div>',ue.appendChild(fo)),ue.querySelector(".wk").innerHTML="",ue.querySelector(".ta").textContent="",ue.querySelector(".tx").innerHTML="",ue.querySelector(".wbk").innerHTML="",ue.querySelectorAll(".tx, .wbk").forEach(c=>c.classList.toggle("wah",a))}let cr=!1,mo=null,Or=document.createElement("div");Or.className="wplb",Or.innerHTML="<i></i>";function $f(a){let c=Or.firstChild;if(c.style.transition="none",c.style.width="0%",!a){Or.style.display="none";return}Or.parentNode!==ue&&ue.appendChild(Or),Or.style.display="block",c.offsetWidth,c.style.transition="width "+a+"ms linear",c.style.width="100%"}function Ol(a){cr=!!a,clearTimeout(mo),mo=null,$f(0),po.textContent=cr?"\u275A\u275A Pause":"\u25B6 Play",po.title=cr?"Pause the walk":"Play the walk on its own",m.classList.toggle("wplaying",cr)}function Eg(){if(clearTimeout(mo),mo=null,!cr||!_n)return;let a=_n;if(a.ah&&!(a.ah.max&&a.ah.step<a.ah.max)){Ol(!1);return}let c=ue.querySelector(".tx"),f=c?c.textContent.length:300,v=Math.min(14e3,5e3+f*12);$f(v),mo=setTimeout(()=>{cr&&_n===a&&or.onclick({stopPropagation(){}})},v)}po.onclick=a=>{a.stopPropagation(),_n&&(Ol(!cr),cr&&Eg())},Ol(!1),ar.onclick=a=>{a.stopPropagation();let c=_n;c&&(c.ah?c.ah.max&&c.ah.step>c.ah.min?ha(c.ah.step-1):rr(c.st.length-1):rr(c.i-1))},or.onclick=a=>{a.stopPropagation();let c=_n;c&&(c.ah?c.ah.max&&c.ah.step<c.ah.max?ha(c.ah.step+1):Ps():c.i>=c.st.length-1?t.onAhead?ha(0):Ps():rr(c.i+1))},da.onclick=a=>{a.stopPropagation(),Ps()},lr.onclick=a=>{a.stopPropagation();let c=Ur.classList.toggle("on");lr.textContent=c?"Hide the notes":"The notes here"};let go=document.createElement("div");go.className="wad",go.innerHTML='<span class="wadt">See the dynamics of change in action</span>',m.appendChild(go);let Br=document.createElement("button");Br.type="button",Br.className="bt wgo",Br.style.position="static",Br.textContent="Walk through it and look ahead",go.appendChild(Br);function wu(){let a=oo||"A",c=Es[a]&&Es[a].stops&&Es[a].stops.length>=3;go.style.display=t.card&&c?"":"none",Br.title="Pathway "+a+", stop by stop, then what the landscape may be disposed to do if it is followed to the end"}Br.onclick=a=>{a.stopPropagation(),_n?Ps():Zf()},document.addEventListener("keydown",a=>{!_n||!i.isConnected||a.target!==Mn&&(a.key==="ArrowRight"?(a.preventDefault(),or.onclick(a)):a.key==="ArrowLeft"?(a.preventDefault(),ar.onclick(a)):a.key==="Escape"&&Ps())}),wu(),Kn.onclick=a=>{a.stopPropagation(),mu()},la.onclick=a=>{a.stopPropagation(),Fr()},m.addEventListener("pointerdown",a=>{Rn&&!(a.target.closest&&a.target.closest(".bt,.grfs"))&&Bf()}),Ll.onclick=()=>{Rn&&Fr(),Mi=!1,Dr()},vi.onclick=()=>{let a=!m.classList.contains("fs");a&&hu(),Mi=!1,m.classList.toggle("fs",a),t.onFs&&t.onFs(a,m),vi.textContent=a?"Close full screen":"Full screen",document.documentElement.style.overflow=a?"hidden":"",Fn()};let jf=a=>{if(a.key!=="Escape")return;Rn?Fr():m.classList.contains("fs")&&vi.onclick();let c=m.classList.contains("fs");vi.textContent==="Close full screen"!==c&&(vi.textContent=c?"Close full screen":"Full screen",c||(document.documentElement.style.overflow=""),Mi=!1,Fn())};document.addEventListener("keydown",jf);let $e=!0,Oi=!0,Bl=0,Eu=!1;var xo=!1,Qf=0,Yi=null;function kl(){Yi&&(Yi.el.remove(),Yi=null)}function Fn(){let a=m.classList.contains("fs"),c=a?window.innerWidth:m.clientWidth;if(!c)return;let f=t.card&&i.closest(".gtfs-on"),v=(a||f)&&m.classList.contains("capdock"),b=a?window.innerHeight:Math.round(f?Math.max(v?520:420,window.innerHeight*(v?1:.78)-(v?72:0)):Math.max(c<480&&!t.card?240:300,Math.min(t.card?520:620,c*(t.card?.62:.56))));m.classList.toggle("cfs",!!f),f&&hu(),k.style.display=z.style.display=f||y?"none":"";let w=(a||f)&&!Zn.classList.contains("shut")?Math.min(340,Math.round(c*.86)):0,T=Math.max(200,c-w);typeof ue<"u"&&(ue.style.right=v?"12px":ue.style.right);let N=v&&typeof ue<"u"?ue.offsetHeight+16:0,D=Math.max(240,b-N-(N&&ee.domElement.offsetTop||0));m._capH=N,m.style.height=a?"":b+"px",ee.setSize(T,D),ee.domElement.style.marginLeft=w+"px",E.style.left=w+"px",F.style.left=w+6+"px",typeof ue<"u"&&(ue.style.left=w+12+"px"),typeof cs<"u"&&(cs.style.left=w+T/2+"px",cs.style.bottom=N?N+14+"px":"");let I=m.querySelector(".fslay");I&&(I.style.left=w+12+"px",I.style.maxWidth=Math.max(220,T*.62)+"px"),he.aspect=T/D,he.fov=30,he.updateProjectionMatrix(),Bl=c,typeof Dr=="function"&&!Mi&&Dr(),$e=!0}let Hl=window.ResizeObserver?new ResizeObserver(Fn):null;Hl&&Hl.observe(m),window.addEventListener("resize",Fn);let Mi=!1;Be.addEventListener("start",()=>{Mi=!0,kl()}),Be.addEventListener("change",()=>{$e=!0,gn||(ti.style.display="none")});let zl=new X,hs=new X,Tu=new X;function _o(){let a=ee.domElement.clientWidth,c=ee.domElement.clientHeight,f=[],v=[],b=new X(0,1,0).applyQuaternion(he.quaternion);Ss.forEach(I=>{if(!I.head||I.hid||I.off||(hs.copy(I.head).project(he),hs.z>1))return;Tu.copy(I.head).addScaledVector(b,2.8).project(he);let U=1.5*Math.max(3,Math.hypot((Tu.x-hs.x)*.5*a,(Tu.y-hs.y)*.5*c));v.push({o:I,x:(hs.x*.5+.5)*a,y:(-hs.y*.5+.5)*c,r:U})});let w=[];Mf.forEach(I=>{hs.copy(I).project(he),hs.z<=1&&w.push([(hs.x*.5+.5)*a,(-hs.y*.5+.5)*c])});let T=(I,U,O,H,G)=>{if(I.el.textContent==="GOAL")return 0;let B=0;for(let W of w)W[0]>U-3&&W[0]<U+H+3&&W[1]>O-3&&W[1]<O+G+3&&(B+=30);return B},N=(I,U,O,H)=>{let G=0;for(let B of f)I<B[0]+B[2]&&I+O>B[0]&&U<B[1]+B[3]&&U+H>B[1]&&(G+=Math.min(I+O,B[0]+B[2])-Math.max(I,B[0])+1);return G},D=(I,U,O,H,G)=>{let B=0;if(!I.isN)return 0;for(let W of v){if(W.o===I)continue;let V=Math.max(U,Math.min(W.x,U+H)),at=Math.max(O,Math.min(W.y,O+G));(V-W.x)**2+(at-W.y)**2<(W.r+1)**2&&(B+=40+W.r)}return B};Ss.map(I=>(zl.copy(I.v).project(he),I.sx=(zl.x*.5+.5)*a,I.sy=(-zl.y*.5+.5)*c,{o:I,x:I.sx+(I.rt&&a<560?-(I.el.offsetWidth||0)-6:I.ax)-(I.cen?(I.el.offsetWidth||0)/2:0),y:I.sy+I.ay,off:zl.z>1})).sort((I,U)=>U.o.pri-I.o.pri||I.o.sy-U.o.sy).forEach(I=>{let U=I.o,O=/\bside\b/.test(U.el.className);if(U.hid||I.off||!O&&(I.x<-24||I.x>a+24||I.y<-24||I.y>c+24)){U.el.style.display="none",U.ld&&(U.ld.style.display="none");return}U.el.style.display="";let H=U.el.offsetWidth||30,G=U.el.offsetHeight||16,B=I.x,W=I.y;if(!/\bside\b/.test(U.el.className)&&(N(B,W,H,G)||D(U,B,W,H,G)||T(U,B,W,H,G))){let J=U.sx,rt=U.sy,nt=4,dt=[];[0,1,2,3].forEach(St=>{let Tt=St*(G+2);dt.push([I.x,I.y-Tt-0],[J+nt+Tt,rt-G/2],[J-nt-H-Tt,rt-G/2],[J-H/2,rt-nt-G-Tt],[J-H/2,rt+nt+Tt],[J+nt+Tt*.7,rt-nt-G-Tt*.7],[J-nt-H-Tt*.7,rt-nt-G-Tt*.7],[J+nt+Tt*.7,rt+nt+Tt*.7],[J-nt-H-Tt*.7,rt+nt+Tt*.7])});let _t=null,At=1e9;for(let St=0;St<dt.length;St++){let[Tt,Ht]=dt[St];if(Tt<2||Tt+H>a-2||Ht<2||Ht+G>c-2)continue;let Lt=N(Tt,Ht,H,G)*20+D(U,Tt,Ht,H,G)*20+T(U,Tt,Ht,H,G)*20+St;if(Lt<At&&(At=Lt,_t=dt[St]),Lt===St)break}_t&&(B=_t[0],W=_t[1])}if(U.isN){let J=he.position.distanceTo(U.v),rt=he.position.distanceTo(Be.target),nt=Math.max(0,Math.min(1,(J-rt*.95)/(rt*.4))),dt=(1-.35*nt).toFixed(2);U.el.style.filter=dt==="1.00"?"":"opacity("+dt+")"}B=Math.max(2,Math.min(a-H-2,B)),O&&(W=Math.max(2,Math.min(c-G-2-0,W))),O&&a<560?f.push([B-8,W-6,H+16,G+12]):f.push([B,W,H,G]),U.el.style.transform=`translate(${B.toFixed(1)}px,${W.toFixed(1)}px)`;let V=Math.max(B,Math.min(U.sx,B+H)),at=Math.max(W,Math.min(U.sy,W+G)),et=Math.hypot(V-U.sx,at-U.sy);if(Math.hypot(B-I.x,W-I.y)>3&&et>7&&!O){U.ld||(U.ld=document.createElement("div"),U.ld.className="ldr",E.insertBefore(U.ld,E.firstChild));let J=3.5,rt=et-J;U.ld.style.display="block",U.ld.style.width=rt.toFixed(1)+"px";let nt=Math.atan2(at-U.sy,V-U.sx);U.ld.style.transform=`translate(${(U.sx+Math.cos(nt)*J).toFixed(1)}px,${(U.sy+Math.sin(nt)*J).toFixed(1)}px) rotate(${nt.toFixed(3)}rad)`,U.ld.style.opacity=U.el.style.opacity||""}else U.ld&&(U.ld.style.display="none")})}let Au=null,us=null,Ru={};t.notes.forEach(a=>{Ru[a.k]=a.e});let Is=[],Tg=[[1,1,0,1],[.6,.7,1,1],[.42,.4,1,.8],[.3,.2,1,.6]];de.q==null&&(de.q=s?1:0);let tp=-1;function fa(a){if(a===tp)return;tp=a;let[c,f,v,b]=Tg[a];Ui.forEach(([w,T])=>w.setDrawRange(0,c<1?Math.floor(T/3*c)*3:1/0)),Dn.forEach(w=>{w._n=w._n||w.count,w.count=Math.floor(w._n*f)}),Je.setIndex(v?os:Pr),ee.getPixelRatio()!==eo*b&&ee.setPixelRatio(eo*b)}let On={n:0,ms:0,run:0,w:[]},Ag=()=>{let a=On.w.slice().sort((v,b)=>v-b),c=a.length-3,f=0;for(let v=0;v<c;v++)f+=a[v];return f/c},kr=0,yo=!1,vo=!1,Cu=140;function Mo(a){hp(),ht&&(ht=!1,fa(0),lt.shadow.needsUpdate=!0,ee.shadowMap.needsUpdate=!0),fa(a),Ve(),yo=a===0}function ep(a){if(On.run++,On.run<=3)return;On.n++,On.ms+=a,On.w.push(a),On.w.length>20&&On.w.shift();let c=On.run>17?Ag():30,f=c>38&&de.q<3?1:On.run>34&&c<26&&de.q>0&&(de.fell[de.q-1]||0)<2?-1:0;f&&!us&&(f>0&&(de.fell[de.q]=(de.fell[de.q]||0)+1,de.pc[de.q]=Math.round(c)),de.q+=f,On.run=0,On.w=[],On.n=On.ms=0)}function Rg(a){let c=a-kr,f=vo||ro&&c<1500;vo&&!y?ep(c):(!f||y)&&(On.run=0,On.w=[]),vo=!0,f&&(Cu=Math.max(140,Math.min(1500,c*2.5))),Mo(f||us?de.q:0),kr=a}let Cn=null,Zi=null,pa=null,np=n.passes,Pu=a=>{let c=0,f=.5;for(;a;)c+=f*(a&1),a>>=1,f/=2;return c},ip=a=>{let c=0,f=1/3;for(;a;)c+=f*(a%3),a=a/3|0,f/=3;return c},sp=new za,Cg=new Jr(-1,1,1,-1,0,1),Pg="void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",rp=new wn;rp.setAttribute("position",new ke([-1,-1,0,3,-1,0,-1,3,0],3));let ap=(a,c)=>new zi(Object.assign({glslVersion:_l,vertexShader:Pg,fragmentShader:a,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0,blending:ih},c)),Iu=ap("uniform sampler2D t; out highp vec4 o; void main(){ o = texelFetch(t, ivec2(gl_FragCoord.xy), 0); }",{uniforms:{t:{value:null}},blendSrc:ta,blendDst:ta,blendSrcAlpha:ta,blendDstAlpha:ta}),op=ap(`uniform highp sampler2D t; uniform highp float n, al; uniform vec3 bg; out highp vec4 o; precision highp float;
void main(){ vec4 s = texelFetch(t, ivec2(gl_FragCoord.xy), 0) / n; float a = min(1.0, s.a); vec3 c = a > 0.0 ? s.rgb / a * 2.5 : vec3(0.0);
  c = mat3(0.59719, 0.076, 0.0284, 0.35458, 0.90834, 0.13383, 0.04823, 0.01566, 0.83777) * c; c = (c * (c + 0.0245786) - 0.000090537) / (c * (0.983729 * c + 0.4329510) + 0.238081);
  c = clamp(mat3(1.60475, -0.10208, -0.00327, -0.53108, 1.10813, -0.07276, -0.07367, -0.00605, 1.07602) * c, 0.0, 1.0);
  c = mix(1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, c * 12.92, vec3(lessThanEqual(c, vec3(0.0031308)))); o = vec4(mix(bg, c, a), al); }`,{uniforms:{t:{value:null},n:{value:1},al:{value:1},bg:{value:new X(1,1,1)}},blendSrc:ll,blendDst:cl}),Lu=new be(rp,Iu);Lu.frustumCulled=!1,sp.add(Lu);let lp=(a,c)=>{Lu.material=a,ee.setRenderTarget(c);let f=ee.autoClear,v=ee.shadowMap.enabled;ee.autoClear=!1,ee.render(sp,Cg),ee.autoClear=f,ee.setRenderTarget(null)},cp=(()=>{let a=ee.getContext();return!!(a.getExtension("EXT_color_buffer_float")&&a.getExtension("EXT_float_blend"))})();function hp(){if(Cn){if(Cn.f)try{ee.getContext().deleteSync(Cn.f)}catch{}Cn=null,ne(!1),he.clearViewOffset()}}function up(){hp(),Zi&&(Zi.dispose(),pa.dispose(),Zi=pa=null)}function dp(a){let c=ve.background;ne(!0),ve.background=null,ee.setClearColor(0,0);try{return a()}finally{ve.background=c,ne(!1),he.clearViewOffset()}}function fp(){let a=ee.domElement,c=a.width,f=a.height;if(Zi&&(Zi.width!==c||Zi.height!==f)&&up(),Zi||(Zi=new ri(c,f,{type:wi,samples:0}),pa=new ri(c,f,{type:cp?pi:wi,depthBuffer:!1,samples:0,minFilter:In,magFilter:In})),Cn={i:0,N:cp?np:Math.min(12,np),w:c,h:f,f:null,ready:de.warm===ee,done:!1,t0:performance.now()},ee.setRenderTarget(pa),ee.setClearColor(0,0),ee.clear(),ee.setRenderTarget(null),!Cn.ready){let v=Cn;dp(()=>{ee.setRenderTarget(Zi);let b=ee.compileAsync(ve,he);ee.setRenderTarget(null),b.then(()=>{de.warm=ee,v.ready=!0},()=>{v.ready=!0})})}}function pp(a){let c=Cn,f=ee.getContext();if(!c.ready)return;if(c.f){if(!a&&f.clientWaitSync(c.f,0,0)===f.TIMEOUT_EXPIRED)return;f.deleteSync(c.f),c.f=null}let v=c.i++,b=c.N,w=v*7%b,T=(w+.5)/b,N=Pu(w)*6.28318,D=Math.sqrt(T),I=Math.sqrt(1-T),U=Math.pow(I,.7);if(zt.position.set(D*Math.cos(N)*500,Math.max(.06,I)*500,D*Math.sin(N)*500),zt.color.setRGB(.98-.36*U,.96-.2*U,.92+.08*U),zt.intensity=2.43,v%3===0){let O=ip(v+1)*6.28318,H=Math.sqrt(Pu(v+1))*9;Jt.position.set(j.x+Math.cos(O)*H,j.y+Math.sin(O)*H,j.z-Math.sin(O)*H*.6),Jt.shadow.needsUpdate=!0}if(dp(()=>{he.setViewOffset(c.w,c.h,Pu(v+1)-.5,ip(v+1)-.5,c.w,c.h),ee.setRenderTarget(Zi),ee.render(ve,he),ee.setRenderTarget(null)}),Iu.uniforms.t.value=Zi.texture,lp(Iu,pa),c.done=c.i>=b,c.i>3||c.done){let O=op.uniforms;if(O.t.value=pa.texture,O.n.value=c.i,O.al.value=c.done?1:.3,ve.background){let H=ve.background.getHex(en);O.bg.value.set((H>>16)/255,(H>>8&255)/255,(H&255)/255)}lp(op,null)}c.done?de.still||(de.still=performance.now()-c.t0):(c.f=f.fenceSync(f.SYNC_GPU_COMMANDS_COMPLETE,0),f.flush())}let Ig=()=>{let a=m.getBoundingClientRect();return a.bottom>40&&a.top<window.innerHeight-40&&!document.hidden},mp=0,gp=()=>{mp=performance.now()};["scroll","wheel","touchmove"].forEach(a=>window.addEventListener(a,gp,{passive:!0,capture:!0}));let bo=!1;function Lg(a){if(vo&&!y&&ep(a-kr),vo=!1,!(y||bo||ro||Nr||us||Is.length||!m.clientWidth)){if(!yo&&a-kr>Cu){Mo(0);return}Cn&&Cn.done||a-kr<Math.max(500,Cu)||a-mp<400||!Ig()||(Cn||fp(),pp())}}async function xp(){if(!(Cn&&Cn.done))for(yo||Mo(0),Cn||fp();Oi&&Cn&&!Cn.done;)pp(!0),await new Promise(a=>setTimeout(a,0))}function _p(){if(Oi){if(!i.isConnected){Nu();return}{let a=performance.now();Be.dampingFactor=Math.min(.6,1-Math.pow(.95,Math.min(400,a-(Qf||a))/16.7))||.05,Qf=a}Rn?gg(performance.now()):Be.update(),us&&yp(performance.now()),Is.fade&&Is.fade(performance.now()),!!(t.card&&i.closest(".gtfs-on"))!==Eu&&($e=!0);{let a=ue.style.display==="block"||m.classList.contains("walking");if(a!==m.classList.contains("capdock")&&(m.classList.toggle("capdock",a),ue.style.top=ue.style.right="",Fn(),a&&Fn(),$e=!0),a&&(m.classList.contains("fs")||m.classList.contains("cfs"))&&Math.abs(ue.offsetHeight+16-(m._capH||0))>2&&(Fn(),$e=!0),a){let c=ue.querySelector(".wk .at"),f=ue.querySelector(".wk");c&&f&&f._at!==c&&(f._at=c,f.scrollLeft=Math.max(0,c.offsetLeft-f.clientWidth/2))}}if($e&&m.clientWidth){if(Qs.forEach(a=>a.rim&&a.rim.quaternion.copy(he.quaternion)),(m.clientWidth!==Bl||!!(t.card&&i.closest(".gtfs-on"))!==Eu)&&!m.classList.contains("fs")&&(Eu=!!(t.card&&i.closest(".gtfs-on")),Fn()),Rg(performance.now()),_o(),$e=xo=!1,Yi){let a=performance.now();Yi.t?++Yi.n>4&&a>Yi.t&&kl():Yi.t=a+700}}else xo&&(xo=!1,_o()),Lg(performance.now());Nr&&lg(),requestAnimationFrame(_p)}}function Nu(){if(Oi){try{up()}catch{}Oi=!1,["scroll","wheel","touchmove"].forEach(a=>window.removeEventListener(a,gp,{capture:!0})),Hl&&Hl.disconnect(),window.removeEventListener("resize",Fn),["pointerup","pointercancel"].forEach(a=>window.removeEventListener(a,wf,!0)),document.removeEventListener("keydown",jf),document.removeEventListener("click",Sf,!0),ee.dispose();try{ee.forceContextLoss()}catch{}}}await e("rest",0),Fn(),Dr(),ee.shadowMap.autoUpdate=!0;for(let a of[An,Xe.normalMap,Xe.userData.mt,...Object.values(Ln)])a&&(ee.initTexture(a),await e("rest",.2));await ee.compileAsync(ve,he),await e("first",0),Ve(),ra(),ht=!1,await e("first",.5);{let a=0;for(;;){fa(de.q),Ve(),ra();let c=performance.now();if(Ve(),ra(),a=performance.now()-c,await e("first",.8),a<70||de.q>=3)break;de.q++}if(de.one=a,a>220&&!n.force)throw Nu(),new Error("too slow to turn ("+Math.round(a)+" ms a picture)")}fa(0),Ve(),yo=!0,_o(),$e=!1,_p(),await e("done",1);let hr=null;function Ng(a){if(hr&&(ve.remove(hr),hr.material.alphaMap.dispose(),hr.material.dispose(),hr=null),$e=!0,a==null||a<0||a>=Ct)return;let c=document.createElement("canvas");c.width=kt.w,c.height=kt.h;let f=c.getContext("2d"),v=f.createImageData(kt.w,kt.h);for(let T=0;T<kt.h;T++)for(let N=0;N<kt.w;N++){let D=(T*kt.w+N)*(Ct+3),I=te(.2,.5,kt.a[D+a])*te(.1,.4,kt.a[D+Ct])+(a===We?kt.a[D+Ct+2]:0),U=(T*kt.w+N)*4;v.data[U]=v.data[U+1]=v.data[U+2]=Math.round(255*(1-Math.min(1,I))),v.data[U+3]=255}f.putImageData(v,0,0);let b=new Li(c),w=new ai({color:855309,transparent:!0,opacity:.62,alphaMap:b,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});tn(w),hr=new be(Je,w),hr.renderOrder=1,ve.add(hr)}let Gl=(a,c,f)=>{let v=Math.max(0,Math.min(R-1.001,c/h*(R-1))),b=Math.max(0,Math.min(S-1.001,f/d*(S-1))),w=v|0,T=b|0,N=v-w,D=b-T,I=(U,O)=>a[O*R+U];return I(w,T)*(1-N)*(1-D)+I(w+1,T)*N*(1-D)+I(w,T+1)*(1-N)*D+I(w+1,T+1)*N*D};function Dg(a){let c=new Float32Array(R*S*3),f=h/(R-1),v=d/(S-1),b=f*v,w=(T,N,D)=>{c[3*T]+=N,c[3*T+1]+=b,c[3*T+2]+=D};for(let T=0;T<S-1;T++)for(let N=0;N<R-1;N++){let D=T*R+N,I=D+R,U=I+1,O=D+1,H=-(a[O]-a[D])*v,G=-(a[I]-a[D])*f;w(D,H,G),w(I,H,G),w(O,H,G),H=-(a[U]-a[I])*v,G=-(a[U]-a[O])*f,w(I,H,G),w(U,H,G),w(O,H,G)}for(let T=0;T<c.length;T+=3){let N=Math.sqrt(c[T]*c[T]+c[T+1]*c[T+1]+c[T+2]*c[T+2])||1;c[T]/=N,c[T+1]/=N,c[T+2]/=N}return c}function yp(a){let c=us;if(!c)return;let f=c.dur?Uf(Math.min(1,(a-c.t0)/c.dur)):1,v=f-c.f;if(c.f=f,vn.value=f,ht=!0,c.ops.forEach(b=>b(v)),$e=!0,f>=1){us=null,vn.value=0;for(let b=0;b<R*S;b++)ge.setY(b,st[b]);ge.needsUpdate=!0,Je.attributes.normal.array.set(c.nn),Je.attributes.normal.needsUpdate=!0,Je.computeBoundingSphere(),Je.computeBoundingBox(),c.walls.forEach(b=>{b.geometry.dispose(),b.geometry=pf(b.userData.wall)}),c.done()}}function Fg(a){if(Is.splice(0).forEach(G=>{ve.remove(G),G.material.alphaMap.dispose(),G.material.dispose()}),!a)return;let c=240,f=Math.max(2,Math.round(c*d/h)),v=new Float32Array(c*f);for(let G=0;G<f;G++)for(let B=0;B<c;B++)v[G*c+B]=a(B/(c-1)*h,G/(f-1)*d);let b=new Float32Array(v.length);for(let G=0;G<f;G++)for(let B=0;B<c;B++){let W=0,V=0;for(let at=-2;at<=2;at++)for(let et=-2;et<=2;et++){let xt=B+et,J=G+at;xt>=0&&J>=0&&xt<c&&J<f&&(W+=v[J*c+xt],V++)}b[G*c+B]=W/V}let w=!1,T=G=>{let B=document.createElement("canvas");B.width=c,B.height=f;let W=B.getContext("2d"),V=W.createImageData(c,f);for(let at=0;at<b.length;at++){let et=Math.round(255*Math.max(0,Math.min(1,G(b[at]))));V.data[4*at]=V.data[4*at+1]=V.data[4*at+2]=et,V.data[4*at+3]=255,b[at]>.5&&(w=!0)}return W.putImageData(V,0,0),new Li(B)},N=T(G=>1-te(.3,.55,G)),D=T(G=>1-Math.min(1,Math.abs(G-.45)/.07));if(!w){N.dispose(),D.dispose();return}let I=(G,B,W)=>tn(new ai({color:G,transparent:!0,opacity:0,alphaMap:B,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-W,polygonOffsetUnits:-W*2})),U=new be(Je,I(855309,N,3)),O=new be(Je,I(16777215,D,4));U.renderOrder=2,O.renderOrder=3,ve.add(U),ve.add(O),Is.push(U,O);let H=performance.now();Is.fade=G=>{let B=(G-H)/1e3,W=B<.35?B/.35:B<2.2?1:Math.max(0,1-(B-2.2)/1.2);U.material.opacity=.5*W,O.material.opacity=.95*W,$e=!0,W<=0&&B>1&&(Is.fade=null,Is.splice(0).forEach(V=>{ve.remove(V),V.material.alphaMap.dispose(),V.material.dispose()}))}}function Ug(a,c,f){us&&(us.dur=0,yp(performance.now()));let v=st,b=st,w=kt.a;st=a.hGrid,a.EF&&a.EF.a.length===kt.a.length&&(kt.a=a.EF.a);let T=(B,W)=>Gl(st,B+h/2,W+d/2)-Gl(b,B+h/2,W+d/2),N=new Set,D=new nn,I=[],U=[];ve.traverse(B=>{if(!(B.isMesh||B.isLine||B.isPoints)||B.userData.fix||B.geometry===Je)return;if(B.userData.wall){U.push(B);return}if(B.isInstancedMesh){let et=[];for(let xt=0;xt<B.count;xt++)B.getMatrixAt(xt,D),et.push(T(D.elements[12],D.elements[14]));I.push(xt=>{for(let J=0;J<B.count;J++)B.getMatrixAt(J,D),D.elements[13]+=et[J]*xt,B.setMatrixAt(J,D);B.instanceMatrix.needsUpdate=!0});return}let W=B.position;if(B.geometry&&B.geometry.attributes.position&&W.lengthSq()<1e-9&&B.parent&&B.parent.position.lengthSq()<1e-9){if(N.has(B.geometry))return;N.add(B.geometry);let et=B.geometry.attributes.position,xt=new Float32Array(et.count),J=!1;for(let rt=0;rt<et.count;rt++)xt[rt]=T(et.getX(rt),et.getZ(rt)),Math.abs(xt[rt])>1e-4&&(J=!0);J&&I.push(rt=>{for(let nt=0;nt<et.count;nt++)et.setY(nt,et.getY(nt)+xt[nt]*rt);et.needsUpdate=!0,B.geometry.computeBoundingSphere()});return}let at=T(W.x,W.z);Math.abs(at)>1e-4&&I.push(et=>{W.y+=at*et})}),Ss.forEach(B=>{if(B.el.classList.contains("side"))return;let W=T(B.v.x,B.v.z);Math.abs(W)>1e-4&&I.push(V=>{B.v.y+=W*V})});let O=[];(c.notes||[]).forEach(B=>{B.e!=null&&Ru[B.k]!==B.e&&O.push(B),Ru[B.k]=B.e});let H=Dg(st),G=new Float32Array(R*S);for(let B=0;B<G.length;B++)G[B]=st[B]-v[B];Je.attributes.dh?(Je.attributes.dh.array.set(G),Je.attributes.nn.array.set(H),Je.attributes.dh.needsUpdate=Je.attributes.nn.needsUpdate=!0):(Je.setAttribute("dh",new fi(G,1)),Je.setAttribute("nn",new fi(new Float32Array(H),3))),us={t0:performance.now(),dur:700,f:0,nn:H,ops:I,walls:U,done:()=>Fg(f||!O.length?null:(B,W)=>{let V=Ct+3,at=(Math.round(W/d*(kt.h-1))*kt.w+Math.round(B/h*(kt.w-1)))*V,et=0;if(w!==kt.a)for(let xt=0;xt<Ct;xt++)et=Math.max(et,Math.abs(kt.a[at+xt]-w[at+xt]));return Math.min(1,Math.abs(Gl(st,B,W)-Gl(b,B,W))/1.5+et*4)})},$e=!0}let Og={h:st.slice(),flow:Nt,r:ft.raw};async function Bg(a){if(_||!Oi||!a)return!1;let c=performance.now(),f=async()=>{if(!Oi)throw new Error("stopped");if(!(performance.now()-c<30)&&(await new Promise(v=>setTimeout(v,0)),c=performance.now(),!Oi))throw new Error("stopped")};try{await new Promise(v=>setTimeout(v,30)),await f(),Au||(Au={tcv:li,ncv:ci,mcv:xi},ft.tcv===li&&(ft.tcv=ft.ncv=ft.mcv=null)),await W0(document.createElement("div"),Object.assign({},a,{dataView:t.dataView,__ground:1,__into:Au,__hneu:bt,__base:Og,__T:f,__land:v=>{if(!Oi)throw new Error("stopped");Ug(v,a,a.__quick)}}));for(let v of[An,Xe.normalMap,Xe.userData.mt])v&&(v.needsUpdate=!0,ee.initTexture(v),await f());return $e=!0,!0}catch(v){return Oi&&window.console&&console.warn("walk:",v&&v.message||v),!1}}function kg(a){Tl.forEach(c=>{let f=!a||c.q===a;c.st.visible=c.hd.visible=f,c.sp&&(c.sp.visible=f),c.lo.off=!f,c.lo.el.style.opacity=f?"":"0",c.lo.el.style.pointerEvents=f?"":"none"}),ht=$e=!0}let ma=null,So=null;function Hg(a){a&&a.print&&So==null?(So=Zn.classList.contains("shut")?1:0,Zn.classList.add("shut"),Mi=!0,Fn()):!a&&So!=null&&(So||Zn.classList.remove("shut"),So=null,Fn()),su.forEach(T=>{T.visible=!(a&&a.print)}),no.visible=!(a&&a.bg),Nn&&(Nn.visible=!(a&&a.noref));{let T=a&&a.zoom||1;he.zoom!==T&&(he.zoom=T,he.updateProjectionMatrix())}if(!a){ma&&(ve.background=ma,ma=null),Dr(),Mi=!1;return}Mi=!0,ma=ma||ve.background,ve.background=a.bg?new Pe(a.bg):ma;let c=(a.az||0)*Math.PI/180,f=(a.el||41.3)*Math.PI/180,v=new X(Math.sin(c)*Math.cos(f),Math.sin(f),Math.cos(c)*Math.cos(f)),b=Math.tan(he.fov*Math.PI/360),w=(T,N)=>{he.position.copy(T).addScaledVector(v,N),Be.target.copy(T),he.lookAt(T),he.updateMatrixWorld()};if(a.at){let T=a.at[0],N=a.at[1];w(new X(It(T),Rt(T,N),ie(N)),Math.max(Be.minDistance,(a.span||190)/2/(b*he.aspect)))}else{let T=new X(0,(Zt+nr)/2,0),N=440,D=a.bg?[]:Fl.slice();if(a.bg&&a.band){[-h/2,h/2].forEach(I=>[-d/2,d/2].forEach(U=>D.push(new X(I,Zt,U))));for(let I=0;I<=12;I++)[[I/12*h,0],[I/12*h,d],[0,I/12*d],[h,I/12*d]].forEach(U=>D.push(new X(It(U[0]),Rt(U[0],U[1])+11,ie(U[1]))));[t.START,t.GOAL].forEach(I=>D.push(new X(It(I.x),Rt(I.x,I.y)+40,ie(I.y))))}if(a.bg)for(let I=0;I<=12;I++)[[I/12*h,0],[I/12*h,d/2],[I/12*h,d],[0,I/12*d],[h,I/12*d]].forEach(U=>D.push(new X(It(U[0]),Rt(U[0],U[1])+(U[1]?0:10),ie(U[1]))));for(let I=1;I<16;I++)for(let U=1;U<12;U++){let O=I/16*h,H=U/12*d;D.push(new X(It(O),Rt(O,H),ie(H)))}for(let I=0;I<8;I++){w(T,N);let U=9,O=-9,H=9,G=-9;D.forEach(V=>{let at=V.clone().project(he);U=Math.min(U,at.x),O=Math.max(O,at.x),H=Math.min(H,at.y),G=Math.max(G,at.y)});let B=new X(0,1,0).applyQuaternion(he.quaternion),W=new X(1,0,0).applyQuaternion(he.quaternion);T.add(B.multiplyScalar((H+G)/2*b*N)).add(W.multiplyScalar((U+O)/2*b*N*he.aspect)),N*=Math.max(O-U,(G-H)/(a.band||1))/2/.96}w(T,N)}Be.update(),$e=!0}function zg(){let a=t.notes.map(w=>[w.x,w.y,1]).concat([[t.GOAL.x,t.GOAL.y,Math.max(4,t.notes.length/5)]]),c=null,f=46*Math.PI/180,v=Math.tan(f),b=Math.max(1,nr-Mt);for(let w=0;w<360;w+=15){if(Math.abs(Math.sin(w*Math.PI/180))>.51)continue;let T=w*Math.PI/180,N=Math.sin(T),D=Math.cos(T),I=0,U=0,O=0,H=0;a.forEach(B=>{U+=B[2];let W=Rt(B[0],B[1])+5;for(let V=4;V<420;V+=4){let at=B[0]+N*V,et=B[1]+D*V;if(at<0||et<0||at>h||et>d)break;if(Rt(at,et)>W+V*v)return}I+=B[2]});for(let B=-1;B<=1;B+=.05){let W=h/2+D*B*h/2,V=d/2-N*B*d/2;for(;W>=0&&V>=0&&W<=h&&V<=d;W+=N*3,V+=D*3);O+=Rt(Math.max(0,Math.min(h,W)),Math.max(0,Math.min(d,V)))-Mt,H++}let G=I/U-.75*O/H/b-.4*Math.abs(N)-4e-4*Math.min(w,360-w);(!c||G>c.sc)&&(c={sc:G,az:w,seen:I/U})}return c}function Gg(){if(_)return[];let a=4,c=he.position.x+h/2,f=he.position.z+d/2,v=he.position.y,b=(J,rt)=>{let nt=Math.max(0,Math.min(kt.w-1,Math.round(J/h*(kt.w-1)))),dt=Math.max(0,Math.min(kt.h-1,Math.round(rt/d*(kt.h-1)))),_t=(dt*kt.w+nt)*(Ct+3);return{p:At=>kt.a[_t+At],st:kt.a[_t+Ct],gap:kt.a[_t+Ct+1],rb:kt.a[_t+Ct+2]}},w=(J,rt)=>Math.hypot(Rt(J+2,rt)-Rt(J-2,rt),Rt(J,rt+2)-Rt(J,rt-2))/4,T=(J,rt)=>{let nt=0,dt=0;for(let _t=-1;_t<=1;_t++)for(let At=-1;At<=1;At++)nt+=Rt(J+_t*5,rt+At*5),dt++;return nt/dt},N=(J,rt)=>{let nt=Rt(J,rt)+1.2,dt=c-J,_t=f-rt,At=Math.hypot(dt,_t),St=dt/At,Tt=_t/At,Ht=(v-nt)/At;if((Rt(J+St*3,rt+Tt*3)-Rt(J,rt))/3>Ht*.8)return 0;for(let Lt=3;Lt<At;Lt+=3){let _e=J+St*Lt,Me=rt+Tt*Lt;if(_e<0||Me<0||_e>h||Me>d)return 1;if(Rt(_e,Me)>nt+Lt*Ht)return 0}return 1},D=(J,rt,nt,dt)=>{let _t=0,At=0;for(let St=-2;St<=2;St++)for(let Tt=-2;Tt<=2;Tt++){let Ht=J+St*nt/2,Lt=rt+Tt*nt/2;if(Ht<0||Lt<0||Ht>h||Lt>d){At++;continue}_t+=dt(Ht,Lt),At++}return _t/At},I=Math.max(1,nr-Mt),U=[],O=[[t.GOAL.x,t.GOAL.y,34],[t.START.x,t.START.y,20]],H=(J,rt)=>{let nt=Math.hypot(c-J,f-rt),dt=(c-J)/nt,_t=(f-rt)/nt;return!yi.some(At=>{let St=At[0]-J,Tt=At[1]-rt,Ht=St*dt+Tt*_t;return Ht>-4&&Ht<15&&Math.abs(St*_t-Tt*dt)<4.5})},G=(J,rt,nt,dt)=>{let _t=U.length;J!=="hinter"&&B(J,(At,St)=>{let Tt=rt(At,St);return Tt>nt&&H(At,St)?Tt:0},nt,dt),U.length===_t&&B(J,rt,nt,dt)},B=(J,rt,nt,dt)=>{let _t=null;for(let At=14;At<=d-12;At+=a)for(let St=14;St<=h-14;St+=a){if(O.some(Lt=>Math.hypot(Lt[0]-St,Lt[1]-At)<Lt[2]))continue;let Tt=rt(St,At);if(!(Tt>nt))continue;let Ht=Tt*(.3+.7*te(8,40,Math.min(St,At,h-St,d-At)));_t&&Ht<=_t.v||N(St,At)&&D(St,At,dt||8,N)>(dt?.75:.6)&&(_t={v:Ht,x:St,y:At})}_t&&(U.push({k:J,at:[_t.x,_t.y],v:_t.v}),O.push([_t.x,_t.y,24]))},W=J=>fe.indexOf(J),V=(J,rt,nt)=>{let dt=b(J,rt);return dt.p(nt)>.6&&dt.st>.35?1:0},at=(J,rt,nt,dt)=>{let _t=W(J);return _t<0?()=>0:(At,St)=>V(At,St,_t)&&D(At,St,dt||9,(Tt,Ht)=>V(Tt,Ht,_t))>=(nt||.55)?(rt?(nr-T(At,St))/I:(T(At,St)-Mt)/I)+.2:0},et=(J,rt,nt)=>{for(let dt of[1,0])for(let[_t,At]of[[.9,16],[.95,9],[.75,9],[.55,9]]){let St=rt(_t,At);if(G(J,(Tt,Ht)=>!dt||Tt>34&&Ht>30&&Tt<h-34&&Ht<d-36?St(Tt,Ht):0,.2,nt),U.some(Tt=>Tt.k===J))return}},xt=(J,rt)=>{let nt=T(J,rt),dt=0;for(let _t=0;_t<8;_t++){let At=J+Math.cos(_t*Math.PI/4)*20,St=rt+Math.sin(_t*Math.PI/4)*20;At>0&&St>0&&At<h&&St<d&&Rt(At,St)>nt+2&&dt++}return dt/8};G("rock",(J,rt)=>D(J,rt,6,(nt,dt)=>b(nt,dt).gap>.5?1:0),.3),We>=0&&G("ridge",(J,rt)=>{let nt=D(J,rt,6,(dt,_t)=>b(dt,_t).rb>.6?1:0);return nt>=.6?nt+(T(J,rt)-Mt)/I*.2:0},.5),We>=0&&!U.some(J=>J.k==="ridge")&&G("ridge",at(1,0),.2),et("hole",(J,rt)=>at(4,1,J,rt),12),et("raised",(J,rt)=>at(0,0,J,rt)),et("hollow",(J,rt)=>{let nt=at(2,1,J,rt),dt=at(3,1,J,rt);return(_t,At)=>{let St=Math.max(nt(_t,At),dt(_t,At));return St?St*(.4+.6*xt(_t,At)):0}},16),G("canyon",(J,rt)=>{let nt=T(J,rt),dt=0;for(let _t=0;_t<8;_t++){let At=_t*Math.PI/8,St=Math.cos(At),Tt=Math.sin(At),Ht=Xt=>{let Dt=-1e9;for(let Te=8;Te<=24;Te+=4){let Fe=J+St*Te*Xt,Qe=rt+Tt*Te*Xt;if(Fe<0||Qe<0||Fe>h||Qe>d)break;Dt=Math.max(Dt,Rt(Fe,Qe))}return Dt-nt},Lt=Math.min(Ht(1),Ht(-1));if(Lt<5)continue;let _e=0,Me=0;for(let Xt of[-28,-21,-14,-7,7,14,21,28]){let Dt=J-Tt*Xt,Te=rt+St*Xt,Fe=Dt<0||Te<0||Dt>h||Te>d?12:Rt(Dt,Te)-nt;_e=Math.max(_e,Fe),Me=Math.max(Me,-Fe)}dt=Math.max(dt,Lt-_e*1.2-Math.max(0,Me-16)*.8)}return dt},7);{let J=dt=>(_t,At)=>D(_t,At,8,(St,Tt)=>{let Ht=b(St,Tt),Lt=w(St,Tt);return Ht.st<dt&&Ht.gap<.1&&Ht.rb<.1&&Lt>(dt>.22?.45:.55)?1:0}),rt=O[0][2],nt=(dt,_t)=>{let At=(St,Tt)=>H(St,Tt)?dt(St,Tt):0;U.some(St=>St.k==="scree")||B("scree",At,_t)};nt(J(.22),.5),O[0][2]=25,nt(J(.22),.35),nt(J(.34),.5),nt(J(.34),.3),O[0][2]=rt,U.some(dt=>dt.k==="scree")||B("scree",J(.22),.5)}return G("hinter",(J,rt)=>{let nt=D(J,rt,14,(dt,_t)=>b(dt,_t).st<.04&&ct(dt,_t)>Z&&w(dt,_t)<.5?1:0);return nt>=.7?nt+Math.min(1,ct(J,rt)/80)*.5:0},.6),U.forEach(J=>{let rt=/hole|hollow|canyon/.test(J.k),nt=(dt,_t,At)=>Math.max(_t,Math.min(At,dt));J.el=J.k==="canyon"?58:rt?46:36,J.aim=[nt(J.at[0],48,h-48),nt(J.at[1],rt?40:44,d-(rt?44:50))]}),U}function Vg(a){return he.updateMatrixWorld(),a.map(c=>{let f=new X(It(c[0]),Rt(c[0],c[1])+(c[2]||0),ie(c[1])).project(he);return[(f.x+1)/2,(1-f.y)/2]})}function Wg(){y=!1,m.style.cssText="",z.style.display=k.style.display="",Bl=0,Fn()}function Xg(a){i=a,[m,z,k].forEach(c=>a.appendChild(c))}return{_show:Wg,_adopt:Xg,_now(){Be.update(),m.clientWidth!==Bl&&Fn(),Qs.forEach(a=>a.rim&&a.rim.quaternion.copy(he.quaternion)),he.updateMatrixWorld(),Mo(0),_o(),$e=!1,kr=performance.now()},_finish:xp,_info(){return{q:de.q,fell:de.fell,pc:de.pc,one:de.one,frames:On.n,ms:On.n?On.ms/On.n:0,still:Cn?{i:Cn.i,n:Cn.N,done:Cn.done}:null,stillMs:de.still||0,tris:ee.info.render.triangles,w:ee.domElement.width,h:ee.domElement.height,grid:[R,S],tex:[ye,Ke],paint:de.PAINT,land:de.LAND,painting:null}},emo:Ng,cluster:K0,loops:Q0,hoses:tg,_pose:Hg,_best:zg,_marks:Gg,_see:Vg,_spots(){return{n:t.notes.map(a=>[a.x,a.y,a.e]),start:[t.START.x,t.START.y],goal:[t.GOAL.x,t.GOAL.y]}},hoseCount(){return au},focusQ:kg,tour:mu,touring(){return!!Rn},paused(){return!!Rn&&Rn.paused!=null},hl(a){gn||(Qs.forEach((c,f)=>c.el.classList.toggle("on",f===a)),io.length&&iu(a))},setWay(a){a!==oo&&(oo=a,_n&&Ps(),lu(),wu())},walk(a){Zf(a)},walking(){return _n?{k:_n.k,i:_n.i,n:_n.st.length-1,names:_n.names.map(a=>typeof a=="string"?a:a.k)}:null},walkStep(a){rr(a)},walkEnd(){Ps()},hoverWay(a){Ts(a)},_els(){return[m,z,k]},_busy(){return!!(_n||Rn||Nr||ro||us||Is.length)},_view(){let a=k.querySelector("details"),c=ti.getBoundingClientRect(),f=m.getBoundingClientRect();return{p:he.position.toArray(),t:Be.target.toArray(),moved:Mi,leg:a?a.open:null,shut:Zn.classList.contains("shut"),tip:gn?{i:Ss.indexOf(gn),info:gn.info,x:c.left-f.left-12,y:c.bottom-f.top+10}:null,w:ee.domElement.clientWidth,h:ee.domElement.clientHeight}},_setView(a){let c=k.querySelector("details");if(c&&a.leg!=null&&(c.open=a.leg),a.shut!==Zn.classList.contains("shut")&&m.classList.contains("fs")&&Xi.onclick({stopPropagation(){}}),a.moved&&(he.position.fromArray(a.p),Be.target.fromArray(a.t),he.lookAt(Be.target),Be.update(),Mi=!0),a.tip){let f=m.getBoundingClientRect();gn=a.tip.i>=0?Ss[a.tip.i]:{info:a.tip.info},gn&&tr(gn,{clientX:f.left+a.tip.x,clientY:f.top+a.tip.y})}$e=!0},_cover(a){kl();let c=ee.domElement,f=document.createElement("img");f.alt="",f.src=a,f.className="gcov",f.style.cssText="position:absolute;top:0;left:"+(c.style.marginLeft||0)+";width:"+c.clientWidth+"px;height:"+c.clientHeight+"px;pointer-events:none",m.insertBefore(f,E),Yi={el:f,t:0,n:0}},_covered(){return Yi?Yi.el.src:""},_shot(){let a=ee.domElement,c=document.createElement("canvas");return c.width=a.width,c.height=a.height,c.getContext("2d").drawImage(a,0,0),c.style.cssText="position:absolute;top:0;left:"+(a.style.marginLeft||0)+";width:"+a.clientWidth+"px;height:"+a.clientHeight+"px;pointer-events:none;transition:opacity .5s",c},_fade(a){m.insertBefore(a,E),requestAnimationFrame(()=>requestAnimationFrame(()=>{a.style.opacity="0"})),setTimeout(()=>a.remove(),700)},_isFs(){return m.classList.contains("fs")},_fsClose(){m.classList.contains("fs")&&vi.onclick()},_fsOpen(){m.classList.contains("fs")||vi.click()},repaint:Bg,snap(){return!(Cn&&Cn.i>3)&&!bo&&(fa(0),Mo(0),kr=performance.now()),ee.domElement.toDataURL("image/jpeg",.85)},height(){return m.offsetHeight},dispose:Nu}}var mb="8fa699e8f0dfc8ef";function df(i){let t=2654435769,e=608135816,n=3084996962,s=3735928559;for(let r of i){let o=r.byteLength>>2,l=r.byteOffset%4?new Uint32Array(r.slice().buffer,0,o):new Uint32Array(r.buffer,r.byteOffset,o);t^=o;for(let u=0;u<o;u++){let h=l[u];t=Math.imul(t^h,597399067),t^=t>>>15,e=Math.imul(e^h,2869860233),e^=e>>>13,n=Math.imul(n+h^t,951274213),n^=n>>>16,s=Math.imul(s^h+e,2716044179),s^=s>>>14}}return[t,e,n,s].map(r=>(r>>>0).toString(36)).join("-")}function X0(i){return Qh(i)+"|"+i.notes.map(t=>[t.x,t.y,t.e]).join(";")}function gb(i,t){let e=mb+"|"+navigator.userAgent;return df([Float64Array.from(i,n=>n==null?-1:+n),Float64Array.from(t),Float64Array.from(e,n=>n.charCodeAt(0))])}var Ms={KEEP:4,ok(){return!window.gsmPeek&&!window.gsmRead&&!!window.indexedDB},open(){return new Promise((i,t)=>{let e=indexedDB.open("bcm-land",1);e.onupgradeneeded=()=>e.result.createObjectStore("land",{keyPath:"k"}),e.onerror=()=>t(e.error),e.onblocked=()=>t(new Error("blocked")),e.onsuccess=()=>{let n=e.result;n.onversionchange=()=>n.close(),i(n)}})},async get(i){let t=null;try{if(!Ms.ok())return null;let e=(async()=>(t=await Ms.open(),new Promise((s,r)=>{let o=t.transaction("land").objectStore("land").get(i);o.onsuccess=()=>s(o.result),o.onerror=()=>r(o.error)})))();e.catch(()=>{}).then(()=>{try{t&&t.close()}catch{}});let n=await Promise.race([e,new Promise(s=>setTimeout(s,900))]);return!n||![n.ef,n.h,n.f,n.r].every(s=>s instanceof Float32Array)?null:df([n.ef,n.h,n.f,n.r])===n.s?n:null}catch{return null}},async put(i,t,e){let n=null;try{if(!Ms.ok())return;let s={k:i,at:Date.now(),ef:t.ef.slice(),h:t.h.slice(),f:t.f.slice(),r:t.r.slice()};if(await new Promise(r=>setTimeout(r,50)),s.s=df([s.ef,s.h,s.f,s.r]),n=await Ms.open(),(window.gsmLandGen||0)!==e)return;await new Promise((r,o)=>{let l=n.transaction("land","readwrite"),u=l.objectStore("land");l.oncomplete=r,l.onerror=l.onabort=()=>o(l.error),u.put(s);let h=[],d=u.openCursor();d.onsuccess=()=>{let x=d.result;x?(h.push([x.value.at,x.key]),x.continue()):h.sort((p,g)=>g[0]-p[0]).slice(Ms.KEEP).forEach(p=>u.delete(p[1]))}}),Ms.saved=(Ms.saved||0)+1}catch{}finally{try{n&&n.close()}catch{}}}},Sl=null,V0=["cliff","slab","soil","grass","talus"];async function xb(i,t,e,n){let{stop:s,rest:r,log:o}=n,l=performance.now(),u=l,h="photos",d=e.S,x=new MessageChannel,p=[];x.port1.onmessage=()=>p.shift()(),o.steps={};let g=()=>new Promise(y=>{p.push(y),x.port2.postMessage(0)}),_=()=>new Promise(y=>{let E=setTimeout(y,60);requestAnimationFrame(()=>{clearTimeout(E),setTimeout(y,0)})});de.T=async y=>{let E=performance.now(),F=y!==h;F&&(o.steps[h]=(o.steps[h]||0)+E-u,u=E,h=de.at=y);let A=!!(n.soft&&n.soft()),z=A&&n.moving();if(de.soft=A,de.tick&&de.tick(y,E-l),!(A&&F)&&E-l<(z?6:A?12:24)&&y!=="done")return;s(),await g(),z&&await _();let k=A?(/^(scene|rest|first)$/.test(y)||F&&y==="bounce")&&n.moving:r;if(k&&k()){let M=performance.now();for(;k();)await new Promise(Z=>setTimeout(Z,120)),s();let C=performance.now()-M;o.wait+=C,u+=C}l=performance.now(),s()},de.at="photos",de.FROM="",de.RS=d.rs,de.TW=d.tw,de.lost=n.lost,de.OPT=d,Sl=Sl||Promise.all(V0.map(y=>new Promise((E,F)=>{let A=new Image;A.crossOrigin="anonymous",A.onload=()=>E(A),A.onerror=()=>F(new Error("no photo "+y)),A.src=e.photos+y+".jpg"}))).catch(y=>{throw Sl=null,y});let L=await Sl;s(),de.TEX={},V0.forEach((y,E)=>{de.TEX[y]=L[E]}),await de.T("land");let m;try{m=await W0(i,t)}catch(y){throw[...i.children].forEach(E=>{if(E._of!==t)return;let F=E.querySelector&&E.querySelector("canvas");if(F)try{F.getContext("webgl2").getExtension("WEBGL_lose_context").loseContext()}catch{}E.remove()}),y}return o.land=de.FROM,o.paint=de.PAINT.by,o.one=de.one,o.q=de.q,m}window.gsmLive={open:xb,clear(){$s.clear(),Sl=null},LV:de,LAND:Ms,known:i=>$s.size>0&&de.SIG===X0(i),version:3};})();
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
