/* © mitsulab. こびっとたち。写実の景色の一つ一つに、応えるこびとがいる。見えているあいだだけ動く。
   生き物のこびとは、自分の受けとり方を連れて歩く。変わるのは実在の景色のほうで、こびとは変わらない（2026-12-27） */
import{IKI,kumu}from'./kobito-iki.js?v=1228a';
import{SHU2}from'./kobito-iki2.js?v=1228b';
const D2=Math.PI/180,TAU=Math.PI*2,clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const RT={idx:{},nk:{}};
const {SHU,Tsubu}=await import('./kobito-shu.js?v=1');
const kake=(a,b)=>{const o=new Float32Array(12);for(let r=0;r<3;r++){const p=a[r*4],q=a[r*4+1],s=a[r*4+2];for(let c=0;c<4;c++)o[r*4+c]=p*b[c]+q*b[4+c]+s*b[8+c];o[r*4+3]+=a[r*4+3]}return o};
const gyo=(x,y,z,rx=0,ry=0,rz=0,s=1)=>{const a=Math.cos(ry),b=Math.sin(ry),c=Math.cos(rz),d=Math.sin(rz),e=Math.cos(rx),f=Math.sin(rx);return[a*c*s,(-a*d*e+b*f)*s,(a*d*f+b*e)*s,x,d*s,c*e*s,-c*f*s,y,-b*c*s,(b*d*e+a*f)*s,(-b*d*f+a*e)*s,z]};
const kf=(u,...a)=>{for(let i=1;i<a.length;i++)if(u<=a[i][0]){const[p,q]=a[i-1],[r,s]=a[i],e=(u-p)/(r-p);return q+(s-q)*e*e*(3-2*e)}return a[a.length-1][1]};
Object.assign(SHU,SHU2);
/* 大きさ＝共通データ profile.json の s（大人 1＝24 粒＝約 30cm） */
const OKISA={...Object.fromEntries(Object.entries(SHU).map(([k,q])=>[k,q.s])),mimi:1,inu:0.8,megane:1,ame:0.8,gen:1,kaeru:0.6,kaze:0.94,hachi:0.6,aoi:1,akari:1,toki:1,mayu:0.86,nae:1,tonbo:0.62,tanuki:0.88,koumori:0.58,konomi:1,kame:0.72,fushi:1,chou:0.58,tane:0.86,yuzu:0.76,tsubame:0.62,shijukara:0.6,kumo:0.52,mimizu:0.5,hotaru:0.5,dangomushi:0.6,mamushi:0.72,kinoko:0.7,kitsune:0.86,tsugi:1,shizuku:1,uro:1,zakuro:0.6,fukurou:0.78,gt:1,vc:1};
class Ko{constructor(k){const d=RT.nk[k];kumu(k,d.kind,gl,G);this.k=k;this.kind=d.kind;this.s=OKISA[k]||1;this.hy=d.hy;let pv;if(d.kind==='hito'){const L=this.leg=d.L,h=d.hy;pv={legL:[-1,L,.5],legR:[2,L,.5],armL:[-4,h-1,.5],armR:[5,h-1,.5],body:[.5,L,.5],head:[.5,h,.5]}}
   else if(d.kind==='yotsu'){const b=k==='yuzu'?-5.5:-6.5;pv={legFL:[-2.5,3,3.5],legFR:[2.5,3,3.5],legBL:[-2.5,3,b],legBR:[2.5,3,b],body:[0,3,-1],head:[0,d.hy+2,4],tail:[0,7,-9]}}
   else if(d.fly){const y=k==='hachi'?9:8;pv={legL:[-1.5,2,0],legR:[1.5,2,0],wingL:[-3.5,y,-1],wingR:[4.5,y,-1],body:[0,1,0],head:[0,d.hy,1]}}
   else pv={legL:[-1.5,1,0],legR:[1.5,1,0],wingL:[-5,8,-2],wingR:[5,8,-2],body:[0,1,0],head:[0,7,1]};
   if(d.pv)Object.assign(pv,d.pv);
   this.P=Object.entries(pv).map(([n,p])=>({n,p,ashi:n.startsWith('leg'),r:[0,0,0],w:[0,0,0],x:p[0]-(d.kind==='hito'?.5:0)}));this.Q=Object.fromEntries(this.P.map(p=>[p.n,p]));this.mz=this.mr=this.uz=this.le=this.kt=0}
 r(n,x=0,y=0,z=0){const p=this.Q[n];if(p)p.w=[x*D2,z*D2,-y*D2]}
 pose(dt,a,t,ph,look){const h=this.kind,{sin,cos,abs,max,min,PI}=Math;for(const p of this.P)p.w=[0,0,0];let mz=0,mr=0,uz=0,le=0,kt=0,k=16;const b2=sin(t*PI);this.act=a;
  if(a==='kakeru'){k=70;const[h0,h1,hv]=RT.nk[this.k].hane||(this.k==='hachi'?[24,26,95]:[12,44,13]),f=sin(t*hv);this.r('wingL',0,-h0-h1*f);this.r('wingR',0,h0+h1*f);le=12;uz=.5*sin(t*3);this.r('legL',26);this.r('legR',26);this.r('head',-6,6*sin(t*1.1))}
  else if(a==='kagu'){k=16;const p=ph*TAU,A=sin(p);for(const[n,q]of[['legFL',0],['legBR',0],['legFR',.5],['legBL',.5]])this.r(n,-26*sin(p+q*TAU));this.r('head',34+5*sin(t*9),8*sin(t*1.7));this.r('tail',0,34*sin(t*11));void A}
  else if(a==='aruku'){k=60;const p=ph*TAU,A=sin(p),B=abs(cos(p));if(h==='hito'){this.r('legL',-34*A);this.r('legR',34*A);this.r('armL',26*A);this.r('armR',-26*A);uz=.6*B;this.r('head',0,-4*A,3*A);le=4}
    else if(h==='yotsu'){for(const[n,q]of[['legFL',0],['legBR',0],['legFR',.5],['legBL',.5]])this.r(n,-32*sin(p+q*TAU));uz=.7*B;this.r('head',3*sin(p*2),0,2.5*A);this.r('tail',0,14*A,18*A)}
    else{const j=max(0,A);mz=3.6*j;this.r('wingL',0,-42*j);this.r('wingR',0,42*j);this.r('head',-6*j);this.r('legL',30*j);this.r('legR',30*j)}}
  else if(a==='hiku'){k=22;const b=sin(t*TAU*1.5);this.r('armR',-58+13*b,-10);this.r('armL',-72,-26);this.r('head',7+2*b,-12,5*sin(t*TAU*.75));this.r('legR',-10*max(0,b));uz=.35*abs(b);le=2}
  else if(a==='yumi'){k=14;const b=sin(t*TAU*.42);this.r('armR',-66,-6+20*b);this.r('armL',-118,-12);this.r('head',9,8*b,6*sin(t*TAU*.21));uz=.25*b2;le=3+b}
  else if(a==='tatsu'){uz=.2*b2;this.r('armL',2);this.r('head',0,2.4*b2);this.r('tail',0,20*b2);this.r('wingL',0,-3*b2);this.r('wingR',0,3*b2)}
  else if(a==='tefuri'){const b=sin(t*TAU*1.9);this.r('armR',0,-(150+20*b));this.r('head',0,7);this.r('tail',0,28*b);if(h!=='hito'){this.r('legFR',-70-18*b);this.r('head',-6,8*b)}this.r('wingL',0,-60-30*b);this.r('wingR',0,60+30*b)}
  else if(a==='suwaru'||a==='yomu'){if(h==='hito'){this.r('legL',-88+8*b2);this.r('legR',-88-8*b2);mz=-(this.leg-1.2);this.r('head',0,3*b2);this.r('armL',-24);this.r('armR',-24);if(a==='yomu'){this.r('armL',-66,8);this.r('armR',-66,-8);this.r('head',14+3*b2,0,4*sin(t*1.3))}}else if(h==='yotsu'){const[q,s]=IKI[this.k]?.su||[80,-1.9];this.r('legFL',-q);this.r('legFR',-q);this.r('legBL',q);this.r('legBR',q);mz=s;this.r('head',6+2*b2);this.r('tail',0,0,60)}else mz=-.8}
  else if(a==='tataku'){const u=(t*1.7)%1,e=x=>x*x*(3-2*x),s=u<.55?e(u/.55):1-e(clamp((u-.55)/.18,0,1));this.r('armR',-30-120*s);this.r('armL',-30-40*s);this.r('head',10-12*s);uz=.6*s;k=34}
  else if(a==='tobu'){const j=abs(sin(t*PI*1.9));k=40;mz=7*j;this.r('armL',0,150*j);this.r('armR',0,-150*j);this.r('legL',-20*j);this.r('legR',24*j);for(const n of['legFL','legFR'])this.r(n,-40*j);for(const n of['legBL','legBR'])this.r(n,40*j);this.r('wingL',0,-90*j);this.r('wingR',0,90*j);this.r('head',-8*j)}
  else if(a==='odoru'){const u=sin(t*TAU*1.15),j=abs(cos(t*TAU*1.15));k=30;mz=2.4*j;this.r('armL',0,70+60*u);this.r('armR',0,-70+60*u);this.r('head',0,12*u);this.r('legL',0,10*u);this.r('legR',0,10*u);this.r('tail',0,40*u);this.r('wingL',0,-60*j);this.r('wingR',0,60*j)}
  else if(a==='hashiru'){k=60;const p=ph*TAU,A=sin(p),B=abs(cos(p));if(h==='hito'){this.r('legL',-56*A);this.r('legR',56*A);this.r('armL',62*A-14,14);this.r('armR',-62*A-14,-14);uz=1.7*B;le=13;this.r('head',-7,-5*A,3*A)}else if(h==='yotsu'){const C=sin(p+.9);for(const n of['legFL','legFR'])this.r(n,-52*A);for(const n of['legBL','legBR'])this.r(n,52*C);mr=7*C;mz=2.2*max(0,A);this.r('head',-5*C);this.r('tail',-26,10*A)}else{mz=7+1.4*A;const f=sin(t*34);this.r('wingL',0,-60-44*f);this.r('wingR',0,60+44*f);le=16;this.r('legL',34);this.r('legR',34)}}
  else if(a==='hakobu'||a==='mochiage'){k=40;const p=ph*TAU,A=a==='hakobu'?sin(p):0,B=a==='hakobu'?abs(cos(p)):.5+.5*sin(t*7);this.r('legL',-32*A);this.r('legR',32*A);const f=a==='hakobu'?0:2.5*sin(t*9);this.r('armL',-12,154+f);this.r('armR',-12,-154+f);this.r('head',4,-2*A);uz=.6*B}
  else if(a==='sasage'){k=16;this.r('armL',-12,154+1.6*sin(t*1.7));this.r('armR',-12,-154+1.6*sin(t*1.7));this.r('head',-7,5*sin(t*.8));uz=.3*sin(t*1.7)}
  else if(a==='bon'){k=40;const p=ph*TAU,A=sin(p);this.r('legL',-30*A);this.r('legR',30*A);this.r('armL',-72,7);this.r('armR',-72,-7);uz=.5*abs(cos(p));this.r('head',0,-3*A,2*A)}
  else if(a==='banzai'){k=30;const j=abs(sin(t*PI*2.1));mz=6*j;this.r('armL',-20,168+8*j);this.r('armR',-20,-168-8*j);this.r('head',-12,6*sin(t*PI*2.1));this.r('legL',-16*j);this.r('legR',20*j);for(const n of['legFL','legFR'])this.r(n,-50*j);for(const n of['legBL','legBR'])this.r(n,50*j);this.r('tail',-20*j);this.r('wingL',0,-90*j);this.r('wingR',0,90*j)}
  else if(a==='osu'){k=40;const p=ph*TAU,A=sin(p);this.r('legL',-36*A);this.r('legR',36*A);this.r('armL',-84,5);this.r('armR',-84,-5);le=17;uz=.6*abs(cos(p));this.r('head',-10,0,2*A)}
  else if(a==='noboru'){k=30;const p=ph*TAU,A=sin(p);if(h==='yotsu'){mr=-78;mz=6;for(const n of['legFL','legBR'])this.r(n,-34*A);for(const n of['legFR','legBL'])this.r(n,34*A);this.r('head',24);this.r('tail',-20,12*A)}else{this.r('armL',-146+34*A);this.r('armR',-146-34*A);this.r('legL',-34+30*A);this.r('legR',-34-30*A);this.r('head',-12,4*A)}}
  else if(a==='nuru'){k=26;const u=sin(t*4.6);this.r('armR',-104+42*u,-6);this.r('armL',-34,6);this.r('head',-8+8*u,3*u);uz=.35*(1+u)}
  else if(a==='neru'){k=8;const b=sin(t*1.5);if(h==='hito'){this.r('legL',-86);this.r('legR',-86);mz=-(this.leg-1.2);this.r('armL',-20);this.r('armR',-20);this.r('head',22+6*b,7);le=3+1.4*b}else if(h==='yotsu'){const[q,s]=IKI[this.k]?.su||[84,-1.9];for(const n of['legFL','legFR'])this.r(n,-q);for(const n of['legBL','legBR'])this.r(n,q);mz=s;this.r('head',26+3*b,0,30);this.r('tail',0,0,70)}else{mz=-.8;this.r('head',30+4*b,0,40)}uz=.3*b}
  else if(a==='ashibura'){k=20;this.r('legL',-20+26*sin(t*3.4));this.r('legR',-20-26*sin(t*3.4));mz=-(this.leg-.6);this.r('armL',12,10);this.r('armR',12,-10);this.r('head',0,5*sin(t*1.7))}
  else if(a==='haneru'){k=30;this.r('armL',0,140);this.r('armR',0,-140);this.r('legL',-46);this.r('legR',34);for(const n of['legFL','legFR'])this.r(n,-62);for(const n of['legBL','legBR'])this.r(n,62);this.r('wingL',0,-80);this.r('wingR',0,80);this.r('tail',-30);this.r('head',-8)}
  else if(a==='aizu'){k=26;const u=sin(t*6.2);this.r('armR',0,-(128+34*u));this.r('armL',-122,-16);this.r('head',0,5*u);uz=.4*abs(u)}
  else if(a==='tenohira'){k=14;this.r('armR',0,-(94+1.5*b2));this.r('armL',-6,6);this.r('head',0,24,3*b2);uz=.12*b2}
  else if(a==='bonyari'){k=8;this.r('armL',-150,-12);this.r('head',-16,9);uz=.2*b2}
  else if(a==='nozoku'){k=12;kt=-13-2*b2;le=8;this.r('head',2,-10-6*b2,12*b2);this.r('armR',-60,-20);this.r('armL',-20,14);this.r('tail',0,20*b2)}
  else if(a==='korobu'){k=60;const u=clamp(t/2.5,0,1);mr=kf(u,[0,0],[.12,10],[.26,82],[.32,76],[.38,84],[.62,84],[.78,40],[.92,-5],[1,0]);mz=kf(u,[0,0],[.12,1.4],[.2,2.4],[.26,.2],[.32,.9],[.38,0],[1,0]);const q=kf(u,[0,0],[.12,-60],[.26,-172],[.62,-165],[.82,-60],[1,0]),hd=kf(u,[0,0],[.2,-16],[.38,-8],[.5,-46],[.62,-44],[.82,-10],[1,0]),l=kf(u,[0,0],[.12,34],[.26,14],[.38,0],[.5,-18],[1,0]);if(h==='yotsu')mr*=.4;mz+=(h==='hito'?3:0)*sin(clamp(mr,0,90)*D2);for(const n of['armL','armR','wingL','wingR'])this.r(n,q);this.r('legL',l);this.r('legR',-l*.6);this.r('head',hd)}
  if(this.ude&&(a==='tatsu'||a==='tobu'||a==='aruku'))this.r('armR',this.ude[0]+3*b2,this.ude[1]);
  {const g=IKI[this.k]?.ug?.(this,a,t,ph,dt);if(g)({mz=mz,mr=mr,uz=uz,le=le,kt=kt,k=k}=g)}
  if(this.Q.head)this.Q.head.w[1]+=clamp(look||0,-1.1,1.1);const f=1-Math.exp(-dt*k);for(const p of this.P)for(let i=0;i<3;i++)p.r[i]+=(p.w[i]-p.r[i])*(i===1?min(1,f*.6+.02):f);this.mz+=(mz-this.mz)*f;this.uz+=(uz-this.uz)*f;this.mr+=(mr*D2-this.mr)*f;this.le+=(le*D2-this.le)*f;this.kt+=(kt*D2-this.kt)*f}
 katati(x,z,yaw,u,y=0){const o=[],mid=kake(gyo(x,y,z,0,yaw,0,u*this.s),gyo(0,this.mz,0,this.mr)),up=kake(mid,gyo(0,this.uz,0,this.le,0,this.kt));const M=this.mochi&&{mid,up};for(const p of this.P){if(p.s===0)continue;const[a,b,c]=p.p,j=kake(p.ashi?mid:up,gyo(p.x,p.y??b,p.z??c,p.r[0],p.r[1],p.r[2],p.s??1));if(M)M[p.n]=j;o.push(['n_'+this.k+'_'+p.n,kake(j,[1,0,0,-a,0,1,0,-b,0,0,1,-c])])}if(M)for(const[t,k,m,q]of this.mochi)M[t]&&o.push([k,kake(M[t],m),q]);return o}}

const base=new URL('.',import.meta.url),buhinP=document.querySelector('#tobira .e')&&fetch(new URL('buhin.bin?v=1',base));
let b=await(await fetch(new URL('kobito.bin?v=1227d',base))).arrayBuffer();{const h=new Uint8Array(b,0,2);if(h[0]===31&&h[1]===139)b=await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()}
const hn=new DataView(b).getUint32(0,true),J=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,hn))),B=new Uint8Array(b,4+hn);
const V=[],I=[],G={},AO=[.6,.78,.91,1],hex=h=>[0,2,4].map(i=>(parseInt(h.substr(i,2),16)/255)**2.2);
const kata=(n,f)=>{const s=I.length;f();G[n]=[s,I.length-s]};
const yomu=(out,name,iro,flip,futa)=>kata(out,()=>{const[st,m,lx,ly,lz]=J.idx[name],ana=new Set;for(let j=st;j<st+m;j++){const o=j*6,dr=B[o+3],ao=B[o+4],ax=dr>>1,sg=dr&1?0:1,u=(ax+1)%3,t=(ax+2)%3,h=iro(J.pal[B[o+5]],B[o],B[o+1],B[o+2]);if(!h){if(futa&&B[o+1]==11)ana.add(B[o]+','+B[o+2]);continue}const c=hex(h),q=V.length/9,a4=[],f=.97+((B[o]*7+B[o+1]*13+B[o+2]*5)%7)*.01;
  for(let e=0;e<4;e++){const r=[B[o],B[o+1],B[o+2]],a=ao>>(e*2)&3,n=[0,0,0];r[ax]+=sg;r[u]+=e==1||e==2?1:0;r[t]+=e>1?1:0;n[ax]=sg?1:-1;let X=r[0]+lx;if(flip){X=1-X;n[0]*=-1}a4.push(a);const g=AO[a]*f;V.push(X,r[1]+ly,r[2]+lz,...n,c[0]*g,c[1]*g,c[2]*g)}
  I.push(...(a4[0]+a4[2]<a4[1]+a4[3]?[1,2,3,1,3,0]:[0,1,2,0,2,3]).map(e=>q+e))}
  for(const e of ana){const[x,z]=e.split(',').map(Number),q=V.length/9,c=hex(futa);for(const[a,b]of[[0,0],[1,0],[1,1],[0,1]])V.push(x+a+lx,11+ly,z+b+lz,0,1,0,...c);I.push(q,q+1,q+2,q,q+2,q+3)}});
const FC=[[0,1],[0,-1],[1,1],[1,-1],[2,1],[2,-1]];
const hako=(out,l)=>kata(out,()=>{for(const[x,y,z,w,h,d,co]of l){const c=hex(co),p=[x,y,z],s=[w,h,d];for(const[ax,sg]of FC){const u=(ax+1)%3,t=(ax+2)%3,q=V.length/9;for(let e=0;e<4;e++){const r=[...p],n=[0,0,0];if(sg>0)r[ax]+=s[ax];if(e==1||e==2)r[u]+=s[u];if(e>1)r[t]+=s[t];n[ax]=sg;V.push(...r,...n,...c)}I.push(q,q+1,q+2,q,q+2,q+3)}}});
/* ── 四人。碧とおそろいの濃い緑の襟が、手伝いのしるし */
const ERI='1d4a42',KINARI='efe4d0',HADA=new Set(['f6cca2','f09c84','dea87e']),ME='1e2a30';
const HITO={
 aoi:{moto:'shizuku',kami:y=>y>8?'1f5a4e':y>6?'2b7a68':y>3?'3fa087':y>1?'69c19c':'9bd9a0',fuku:KINARI,me:['2f8f78','14413a'],suso:1,musubi:1},
 megane:{moto:'konomi',kami:()=>'2d2a30',fuku:'c99a4a'},
 mimi:{moto:'tsugi',kami:()=>'6b432b',fuku:'44648c'},
 akari:{moto:'tane',kami:()=>'8a5a34',fuku:'c4643f'},
 gt:{moto:'tsugi',kami:()=>'4a2c1d',fuku:'2a4a78'},
 jun:{moto:'nae',kami:()=>'d8b87e',fuku:'f1ece0'},tabi:{moto:'nae',kami:()=>'c9a468',fuku:'3b5a7a'},
 vc:{moto:'shizuku',kami:()=>'4a2c1d',fuku:'c8553d'}};
for(const k in HITO){const h=HITO[k],m='n_'+h.moto+'_',top=J.idx[m+'body'][6]-1;RT.nk[k]=J.nk[h.moto];
 const kc=J.pal.at?null:null,cnt={};{const[s,n]=J.idx[m+'head'];for(let j=s;j<s+n;j++){const c=J.pal[B[j*6+5]];if(!HADA.has(c)&&c!=ME)cnt[c]=(cnt[c]||0)+1}}const kami=Object.entries(cnt).sort((a,b)=>b[1]-a[1])[0][0];
 yomu('n_'+k+'_head',m+'head',(c,x,y)=>(h.musubi&&y>10)||c=='c0543c'||c=='f6f0ea'?null:c==kami?h.kami(y):c==ME?(h.me?h.me[y==4?0:1]:c):HADA.has(c)?c:ERI,false,h.musubi&&h.kami(10));
 yomu('n_'+k+'_body',m+'body',(c,x,y)=>HADA.has(c)?c:y>=top-(top>4?1:0)?ERI:h.fuku);
 const ude=(c,x,y)=>HADA.has(c)?c:(y==1||(k=='aoi'&&y>=5))?ERI:h.fuku;yomu('n_'+k+'_armR',m+'armR',ude);yomu('n_'+k+'_armL',m+'armR',ude,true);
 for(const s of['legL','legR'])yomu('n_'+k+'_'+s,m+s,(c,x,y)=>k=='aoi'?'26282a':y<1?'2a2522':'4a4640')}
/* なかまと、受けとり方を連れてくる生き物。形も色もそのまま */
for(const k of['tsugi','gen','toki','konomi','nae','fushi','tane','mayu','yuzu','zakuro','hachi','koumori','inu','kaeru']){RT.nk[k]=J.nk[k];if(IKI[k])continue;for(const n in J.idx)if(n.startsWith('n_'+k+'_'))yomu(n,n,c=>c);await 0}
/* 足した種類：粒を並べ、見える面だけを、ほかと同じ陰と色むらで張る */
const tsubu=(out,f)=>kata(out,()=>{const t=new Tsubu;f(t);const oc=q=>t.m.has(q.join());for(const[s,co]of t.m){const p=s.split(',').map(Number),c=hex(co),w=.97+(((p[0]*7+p[1]*13+p[2]*5)%7+7)%7)*.01;for(const[ax,sg]of FC){const m=[...p];m[ax]+=sg;if(oc(m))continue;const u=(ax+1)%3,v=(ax+2)%3,q=V.length/9,a4=[],n=[0,0,0];n[ax]=sg;for(let e=0;e<4;e++){const du=e==1||e==2?1:-1,dv=e>1?1:-1,x=[...m],y=[...m],z=[...m],r=[...p];x[u]+=du;y[v]+=dv;z[u]+=du;z[v]+=dv;const A=oc(x),C=oc(y),a=A&&C?0:3-A-C-oc(z),g=AO[a]*w;a4.push(a);if(sg>0)r[ax]++;if(du>0)r[u]++;if(dv>0)r[v]++;V.push(...r,...n,c[0]*g,c[1]*g,c[2]*g)}I.push(...(a4[0]+a4[2]<a4[1]+a4[3]?[1,2,3,1,3,0]:[0,1,2,0,2,3]).map(e=>q+e))}}});
for(const k in SHU){const d=SHU[k],K=d.kata;if(d.moto){const m='n_'+d.moto+'_',top=J.idx[m+'body'][6]-1,i=d.iro,cnt={};RT.nk[k]=J.nk[d.moto];const[s,n]=J.idx[m+'head'];for(let j=s;j<s+n;j++){const c=J.pal[B[j*6+5]];if(!HADA.has(c)&&c!=ME)cnt[c]=(cnt[c]||0)+1}const kami=Object.entries(cnt).sort((a,b)=>b[1]-a[1])[0][0];
  const ue={head:(c,x,y)=>c=='c0543c'||c=='f6f0ea'?null:c==kami?(i.kami?i.kami(y):'4a3a2e'):c==ME||HADA.has(c)?c:y<2?i.eri:'c77a62',body:(c,x,y)=>HADA.has(c)?c:y>=top-(top>4?1:0)?i.eri:i.fuku,arm:(c,x,y)=>HADA.has(c)?c:y==1?i.eri:i.fuku,leg:(c,x,y)=>i.ashi(y)};
  for(const[n,g,u,fl]of[['head','head',ue.head],['body','body',ue.body],['armR','armR',ue.arm],['armL','armR',ue.arm,true],['legL','legL',ue.leg],['legR','legR',ue.leg]])kata('n_'+k+'_'+n,()=>{yomu('_',m+g,u,fl);if(K[n])tsubu('_',K[n])})}
 else{RT.nk[k]=d.nk;if(IKI[k])continue;for(const n of(d.nk.kind==='yotsu'?['legFL','legFR','legBL','legBR','body','head','tail']:['legL','legR','wingL','wingR','body','head']))tsubu('n_'+k+'_'+n,K[n]||(()=>{}))}await new Promise(f=>setTimeout(f))}
hako('suso',[[-3.05,6,-2.05,7.1,1,5.1,KINARI],[-3.6,4.4,-2.6,8.2,1.7,6.2,KINARI],[-4.1,2.9,-3.1,9.2,1.6,7.2,'a9cdb8'],[-4.5,1.4,-3.5,10,1.6,8,'4f9a83']]);
const KU='39434b',kake1=(x,y,z)=>[[x,y,z,3.4,.5,.5,KU],[x,y+2.6,z,3.4,.5,.5,KU],[x,y,z,.5,3.1,.5,KU],[x+2.9,y,z,.5,3.1,.5,KU]];
hako('megane',[...kake1(-3.2,14.6,6.1),...kake1(.8,14.6,6.1),[-.2,16,6.1,1.4,.5,.5,KU],[-5.4,16.6,.5,.5,.6,5.9,KU],[5.9,16.6,.5,.5,.6,5.9,KU]]);
hako('phone',[[-6.2,17,-.6,.9,7,1.6,KINARI],[6.3,17,-.6,.9,7,1.6,KINARI],[-6.2,23.6,-.6,13.4,1,1.6,KINARI],[-7,13.4,-1.9,1.9,5,4.2,KINARI],[6.1,13.4,-1.9,1.9,5,4.2,KINARI],[-7.3,14.6,-.9,.4,2.6,2.2,'3fa087'],[7.9,14.6,-.9,.4,2.6,2.2,'3fa087']]);
hako('lantern',[[-1.5,-6,-1.5,3,.6,3,KU],[-1.1,-5.4,-1.1,2.2,2.8,2.2,'ffd98a'],[-1.5,-2.6,-1.5,3,.6,3,KU],[-.8,-2,-.8,1.6,.6,1.6,KU],[-.2,-1.4,-.2,.4,1.6,.4,KU]]);
kata('ha',()=>{const nx=64,nz=8,q=V.length/9,S=2*nz+1,c=hex('b9835f');for(let i=0;i<=nx;i++)for(let j=-nz;j<=nz;j++){const u=i/nx,v=j/nz,a=Math.abs(v),e=u<.1?0:(u-.1)/.9,h=e<=0?0:Math.pow(Math.sin(Math.PI*Math.pow(e,.68)),.85)*.2,w=(h*(1+.09*((e*15)%1)*(e<.97?1:0)))+.007,f=(e*8-a*1.7+20)%1,m=j===0||e<=0?.62:f<.2&&a<.94?.76:1,s=m*(.93+.12*Math.sin(u*11+v*4)+(a>.85?-.1:0));V.push(u-.5,.07*v*v*(h>0?1:0)-.22*(u-.5)**2+.03*Math.sin(u*7)*v,v*w,-(u-.5)*.4,1,-v*.4,c[0]*s,c[1]*s,c[2]*s)}for(let i=0;i<nx;i++)for(let j=0;j<S-1;j++){const a=q+i*S+j;I.push(a,a+1,a+S,a+1,a+S+1,a+S)}});
const PO='c98a45',PO2='a7682f',KK='5b351f',CE='a4552d',CE2='7d3a1c',GO='f6f3ec',NO='1d2320';
hako('onigiri',[[-3.6,24.2,-1.4,8.2,2,3.8,GO],[-2.6,26.2,-1.4,6.2,2,3.8,GO],[-1.4,28.2,-1.4,3.8,1.8,3.8,GO],[-1.1,24.1,2.2,3.2,2.8,.5,NO]]);
hako('gita',[[-6.6,2.6,4.6,6.4,7,1.9,PO],[-7.4,3.6,4.6,.9,5,1.9,PO2],[-.3,3.6,4.6,2,5,1.9,PO],[1.6,3,4.6,3.8,6.2,1.9,PO],[-1.6,4.7,6.5,2.8,2.8,.25,KK],[-5,5,6.5,1,2.2,.4,KK],[5.3,5.3,5.2,8.6,1.5,1.2,KK],[13.8,4.9,5,2.8,2.4,1.3,PO2]]);
hako('sero',[[-3.4,-2.6,5.2,7.8,6,2.6,CE],[-2.4,3.2,5.2,5.8,2.6,2.6,CE],[-3,5.6,5.2,7,4.4,2.6,CE],[-3.7,-1.6,5.4,.5,4,2.2,CE2],[4.3,-1.6,5.4,.5,4,2.2,CE2],[-1.4,2.8,7.7,4,.6,.9,PO],[0,3.4,7.8,1.1,7.6,.6,NO],[-.1,9.8,6,1.3,9.6,1.2,NO],[-.5,19.2,5.6,2.1,2.4,1.8,CE2],[.2,-4.6,6,.6,2.2,.6,'cfcfcf']]);
hako('yumi',[[-10,0,0,17,.55,.55,KK],[-10,-.8,.1,16.6,.3,.35,'f2ead8'],[6.2,-.9,0,1.2,1.6,.7,NO]]);
hako('hon',[[-4.6,0,0,4.8,.5,6.4,'faf5e8'],[.8,0,0,4.8,.5,6.4,'faf5e8'],[-5,-.5,-.4,10.9,.5,7.2,'b23a2c'],[-3.8,.5,1.2,3.2,.15,.5,'8b8577'],[-3.8,.5,2.6,3.2,.15,.5,'8b8577'],[-3.8,.5,4,2.4,.15,.5,'8b8577'],[1.7,.5,1.2,3,.15,3.4,'4b8a6c']]);
hako('tsumi',[[-5,0,-3.6,10,1.8,7.2,'2f6c93'],[-4.7,.25,-3.3,9.9,1.3,6.7,'faf5e8'],[-4.6,1.8,-3.2,9.4,1.8,6.8,'e08a2e'],[-5.1,3.6,-3.5,9.6,1.6,7,'6d4d92'],[-4.2,5.2,-3,8.8,1.8,6.4,'3f8a58']]);
hako('tsue',[[-.35,-9,-.35,.75,25,.75,'9a6a3e'],[-.6,14,-.6,1.25,2.2,1.25,'c23b2c']]);
hako('hata',[[-.35,-3,-.35,.7,19,.7,'8a5f38'],[.35,9.6,-.15,8.6,5.8,.3,'d2492f'],[2.6,11.4,.15,2.2,2.2,.12,GO]]);
hako('kanban',[[-.5,-.02,-.035,1,.2,.07,'b98550'],[-.46,.02,.035,.92,.12,.006,'f3ead6'],[-.36,.07,.041,.5,.022,.006,'b23a2c'],[.1,.05,.041,.03,.062,.006,'b23a2c'],[.13,.062,.041,.03,.038,.006,'b23a2c'],[.16,.073,.041,.03,.016,.006,'b23a2c'],[-.33,-.3,-.02,.045,.3,.045,'8a5f38'],[.28,-.3,-.02,.045,.3,.045,'8a5f38']]);
/* 題字のブロック：面を一段もりあげて、縁に光が当たる */
const JI={H:['10001','10001','10001','11111','10001','10001','10001'],e:['01110','10001','11111','10000','01110'],l:['10','10','10','10','10','10','01'],o:['01110','10001','10001','10001','01110'],w:['10001','10001','10101','10101','01010'],r:['10110','11001','10000','10000','10000'],d:['00001','00001','01101','10011','10001','10001','01111'],'!':['1','1','1','1','1','','1']},JW={},JB={};
for(const ch in JI){const g=JI[ch],H=g.length;JB[ch]=[];JW[ch]=Math.max(...g.map(a=>a.length));g.forEach((a,r)=>[...a].forEach((v,i)=>{if(v==='1')JB[ch].push([i,H-1-r,(i*7+r*13+ch.charCodeAt(0)*3+i*r)%11%4])}))}
/* 共通部品の束（buhin.bin）：題字の積み木・きのこ・草・落ち葉。1 粒＝1 bit の物差しは、こびっとと同じ */
if(buhinP){let b=await(await buhinP).arrayBuffer();{const h=new Uint8Array(b,0,2);if(h[0]===31&&h[1]===139)b=await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()}
 const hn=new DataView(b).getUint32(0,true),J2=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,hn))),A=new Uint8Array(b,4+hn),n=J2.n,C2=J2.pal.map(hex);
 for(const m in J2.idx)kata(m,()=>{const[s,c,ox,oy,oz,g]=J2.idx[m],ji=m[0]!=='k'?1.30:1;for(let j=s;j<s+c;j++){const D=A[j],hk=D&8,ax=(D&7)>>1,sg=D&1?-1:1,p=[A[3*n+j]+ox,A[n+j]+oy,A[2*n+j]+oz],ao=A[4*n+j],co=C2[A[5*n+j]],u=(ax+1)%3,v=(ax+2)%3,q=V.length/9,nx=ax===0?sg:0,ny=ax===1?sg:0,nz=ax===2?sg:0,f=hk?2.6:ji*(.965+((p[0]*7+p[1]*13+p[2]*5)%7+7)%7*.01),a4=[];
  for(let e=0;e<4;e++){const r=[p[0],p[1],p[2]],a=ao>>(e*2)&3,k=AO[a]*f;a4.push(a);if(sg>0)r[ax]++;if(e===1||e===2)r[u]++;if(e>1)r[v]++;V.push(r[0]*g,r[1]*g,r[2]*g,nx,ny,nz,co[0]*k,co[1]*k,co[2]*k)}
  I.push(...(a4[0]+a4[2]<a4[1]+a4[3]?[1,2,3,1,3,0]:[0,1,2,0,2,3]).map(e=>q+e))}})}
/* 字は明るく。足もとの灯りは、その文字を八つの 0 と 1 で表す（ASCII） */
const terasu=(n,k)=>{const[s,c]=G[n],m=new Set(I.slice(s,s+c));for(const q of m)for(let i=6;i<9;i++)V[q*9+i]*=k};
JW[' ']=4;for(const ch of[...Object.keys(JI),' ']){const w=JW[ch],p=Math.min(.60,Math.max(.21,w/8)),L=[],M=[],x0=w/2-p*4,c=ch.charCodeAt(0);L.push([x0-.06,0,.98,p*8+.12,.13,.54,'6b5742']);for(let i=0;i<8;i++){const on=c>>(7-i)&1;(on?M:L).push([x0+p*i+p*.2,.13,1.10,p*.6,on?.24:.10,.34,on?'ffa53c':'2c2722'])}hako('tr_'+ch,L);hako('tm_'+ch,M);if(M.length)terasu('tm_'+ch,2.6)}
hako('ita',[[-15.6,0,-1.3,31.2,.5,2.6,'9a7448'],[-15.6,.5,-1.22,31.2,.12,.76,'b98e5c'],[-15.6,.5,-.40,31.2,.12,.78,'ae8453'],[-15.6,.5,.44,31.2,.12,.78,'b98e5c']]);
/* ── 描く */
const cv=document.createElement('canvas'),gl=cv.getContext('webgl2',{antialias:true,alpha:true,premultipliedAlpha:true});
if(!gl)await new Promise(()=>{});
let kire=false;cv.addEventListener('webglcontextlost',e=>{e.preventDefault();kire=true});
const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(x);return x},P=gl.createProgram();
/* 光：景色の朝日（あたたかい）と、空の照り返し（青い）。影は太陽から見た深さの紙で受ける。m＝置く場所 S＝太陽から見た行列 */
gl.attachShader(P,sh(gl.VERTEX_SHADER,`#version 300 es
layout(location=0)in vec3 a;layout(location=1)in vec3 n;layout(location=2)in vec3 c;uniform vec4 m[3],S[3];uniform vec4 cam,s,yu;uniform vec2 pi;uniform float k;out vec3 vc,vn,vw,va;
void main(){vec4 p=vec4(a,1.);vec3 w=k>1.5?vec3(mix(yu.x,yu.y,a.x),0.,mix(yu.z,yu.w,a.y)):vec3(dot(m[0],p),dot(m[1],p),dot(m[2],p));
vn=k>1.5?vec3(0.,1.,0.):vec3(dot(m[0].xyz,n),dot(m[1].xyz,n),dot(m[2].xyz,n));vc=c;vw=w;va=a;
if(k==1.){vec4 q=vec4(w,1.);gl_Position=vec4(dot(S[0],q),dot(S[1],q),dot(S[2],q),1.);return;}
float D=s.w-w.z,Y=w.y-cam.w,y2=Y*pi.x+D*pi.y,Z=D*pi.x-Y*pi.y;/* cam＝中心x,地平y,焦点,目の高さ　pi＝見おろす角度 */vec2 e=vec2(cam.x+cam.z*(w.x-s.z)/Z,cam.y-cam.z*y2/Z);gl_Position=vec4((e.x/s.x*2.-1.)*Z,(1.-e.y/s.y*2.)*Z,(Z*1.003-.1),Z);}`));
gl.attachShader(P,sh(gl.FRAGMENT_SHADER,`#version 300 es
precision highp float;precision highp sampler2D;in vec3 vc,vn,vw,va;uniform vec4 S[3];uniform vec3 L;uniform float k,al,hh,fuka,ex;uniform sampler2D T;out vec4 o;
float h1(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec3 iti(vec3 w){vec4 q=vec4(w,1.);return vec3(dot(S[0],q),dot(S[1],q),dot(S[2],q))*.5+.5;}
const vec2 E[12]=vec2[12](vec2(-.33,-.41),vec2(-.84,-.07),vec2(-.70,.46),vec2(-.20,.62),vec2(.96,-.19),vec2(.47,-.48),vec2(.52,.77),vec2(.19,-.89),vec2(.51,.06),vec2(-.32,-.93),vec2(.09,.12),vec2(-.79,-.60));
void main(){if(k==1.){o=vec4(1.);return;}
if(k>1.5){vec3 q=iti(vw);if(q.x<0.||q.y<0.||q.x>1.||q.y>1.||q.z>1.)discard;float n=0.,d=0.;for(int i=0;i<12;i++){float z=textureLod(T,q.xy+E[i]*.022/hh,0.).r;if(z<q.z-.0002){n++;d+=q.z-z;}}if(n<.5)discard;
 d=d/n*fuka;float R=clamp(d*.035,.0022,.03)/hh,a=0.;for(int i=0;i<12;i++)a+=step(textureLod(T,q.xy+E[i]*R,0.).r,q.z-.0002);a=a/12.*al*(1.+.45*exp(-d/.05));a=min(a,.86);o=vec4(vec3(.035,.062,.125)*a,a);return;}
vec3 N=normalize(vn);float d=max(dot(N,L),0.),g=ns(va*4.3)*.5+ns(va*9.7)*.5;vec3 q=iti(vw+N*.0035);float a=0.;for(int i=0;i<8;i++)a+=step(q.z-.0006,textureLod(T,q.xy+E[i]*.0026/hh,0.).r);d*=a/8.;
float y=N.y*.5+.5,ne=smoothstep(-.01,.09,vw.y)*.45+.55;vec3 c=mix(vec3(dot(vc,vec3(.3,.6,.1))),vc,.93)*mix(1.02,.91,smoothstep(.3,.75,g));
vec3 v=c*(vec3(1.22,.95,.66)*d+(vec3(.23,.29,.39)*(.45+.55*y)+vec3(.09,.07,.05)*(1.-y))*ne);o=vec4(pow(v*ex,vec3(.4545)),1.);}`));gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))throw gl.getProgramInfoLog(P);gl.useProgram(P);
const KG=innerWidth<700?1024:1536,ta=gl.createTexture(),fb=gl.createFramebuffer();gl.bindTexture(gl.TEXTURE_2D,ta);gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,KG,KG,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);for(const[a,v]of[[gl.TEXTURE_MIN_FILTER,gl.NEAREST],[gl.TEXTURE_MAG_FILTER,gl.NEAREST],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,v);
gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,ta,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
kata('yuka',()=>{const q=V.length/9;for(const[x,y]of[[0,0],[1,0],[1,1],[0,1]])V.push(x,y,0,0,1,0,0,0,0);I.push(q,q+1,q+2,q,q+2,q+3)});
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(V),gl.STATIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(I),gl.STATIC_DRAW);
for(let i=0;i<3;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,36,i*12)}
const U=Object.fromEntries(['m','S','pi','cam','s','L','k','al','yu','ex','hh','fuka','T'].map(q=>[q,gl.getUniformLocation(P,q)]));gl.enable(gl.DEPTH_TEST);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
const HI=(x,y,z)=>{const l=Math.hypot(x,y,z);return[x/l,y/l,z/l]},SUN=HI(1.5,1,1.19);
class Hito{constructor(k,u,dan,o={}){Object.assign(this,o);this.k=k;this.u=u;this.dan=dan;this.i=0;this.ko=new Ko(k);[this.x,this.z]=dan[0].p;this.y=o.y||0;this.yaw=dan[0].yaw||0;this.ph=Math.random();if(k=='akari'||this.hata)this.ko.ude=[-66,0];this.tt=0;this.owari=dan.at(-1).t+(dan.at(-1).ma||6)}
 step(t,dt){this.tt=t;const d=this.dan;t%=this.owari;if(t<this.mt){this.i=0}this.mt=t;while(this.i<d.length-1&&t>=d[this.i+1].t)this.i++;const a=d[this.i];let act=a.a||'tatsu',want=a.yaw??this.yaw;
  if(a.to){const v=a.v||.35,dx=a.to[0]-this.x,dz=a.to[1]-this.z,l=Math.hypot(dx,dz);if(l>v*dt*1.5){this.x+=dx/l*v*dt;this.z+=dz/l*v*dt;want=Math.atan2(dx,dz);this.ph+=v*dt/(this.u*(RT.nk[this.k].L||3)*2.5*(this.ko.kind==='hito'?1:1.5))}else act=a.ato||'tatsu'}
  let tt=t-a.t;if(this.yobu){const y=(performance.now()-this.yobu)/1000;if(y>=0&&y<1.5){act=y<.95?'tobu':'tefuri';want=0;tt=y}else if(y>=1.5)this.yobu=0}let dy=want-this.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));this.yaw+=dy*Math.min(1,dt*8);this.ko.pose(dt,act,tt,this.ph,a.look||0)}
 katati(){const l=this.ko.katati(this.x,this.z,this.yaw,this.u,this.y),f=n=>l.find(p=>p[0]=='n_'+this.k+'_'+n)?.[1];if(this.k=='aoi')l.push(['suso',f('body')]);if(this.k=='megane')l.push(['megane',f('head')]);if(this.k=='mimi')l.push(['phone',f('head')]);
  if(this.k=='gt')l.push(['onigiri',f('head')],['gita',kake(f('body'),gyo(0,0,0,0,0,.2))]);if(this.k=='vc')l.push(['onigiri',f('head')],['sero',kake(f('body'),gyo(-.4,1,0,-.1,0,-.09))],['yumi',kake(f('body'),gyo(5*Math.sin(this.tt*TAU*.42)-1,4.2,8.9,0,.1,.12))]);
  if(this.hon)l.push(['hon',kake(f('body'),gyo(0,5.4,6.2,-.5,0,0))]);
  if(this.hata||this.tsue){const m=f('armR'),h=J.idx.n_toki_armR,X=h[2]+h[5]/2,Y=h[3]+.4,Z=h[4]+h[7]/2,p=[0,1,2].map(r=>m[r*4]*X+m[r*4+1]*Y+m[r*4+2]*Z+m[r*4+3]);l.push([this.tsue?'tsue':'hata',gyo(p[0],p[1],p[2],0,this.yaw*.4,-.05,this.u)])}
  if(this.k=='akari'&&!this.te0){const m=f('armR'),h=J.idx.n_tane_armR,X=h[2]+h[5]/2,Y=h[3]+.2,Z=h[4]+h[7]/2,p=[0,1,2].map(r=>m[r*4]*X+m[r*4+1]*Y+m[r*4+2]*Z+m[r*4+3]);l.push(['lantern',gyo(p[0],p[1],p[2],0,this.yaw,0,this.u*.62)])}
  return l}}
class Mono{constructor(n,u,f){this.n=n;this.u=u;this.f=f}step(t){this.t=t}katati(){return[[this.n,gyo(...this.f(this.t||0))]]}}
const DAI=[];
/* 台：置く場所・大きさ・カメラ・出る者 */
function dai(oya,css,fit){const c=document.createElement('canvas');c.className='kb';c.setAttribute('aria-hidden','true');c.style.cssText='position:absolute;pointer-events:none;'+css;oya.append(c);const d={c,x:c.getContext('2d'),fit,on:false,t:0};d.nao=()=>{d.w=c.clientWidth;d.h=c.clientHeight;const r=Math.min(2,devicePixelRatio||1);c.width=Math.round(d.w*r);c.height=Math.round(d.h*r);d.r=r;Object.assign(d,fit(d.w,d.h));for(let i=0;i<40;i++)for(const q of d.L)q.step(i*.05,.05);d.t=2;kaku(d)};
 new IntersectionObserver(e=>{d.on=e[0].isIntersecting},{rootMargin:'60px'}).observe(c);new ResizeObserver(()=>{if(c.clientWidth!==d.w||c.clientHeight!==d.h)d.nao()}).observe(c);d.nao();DAI.push(d);return d}
function kaku(d){if(kire)return;const W=d.c.width,H=d.c.height;if(!W||!H)return;if(cv.width<W)cv.width=W;if(cv.height<H)cv.height=H;
 const N0=d.sun||SUN,l=d.L.flatMap(q=>q.katati()),mi=d.mi??1,al=d.al??.5,A=HI(N0[0]*mi,N0[1],N0[2]*mi),X=HI(A[2],0,-A[0]),Y=[A[1]*X[2]-A[2]*X[1],A[2]*X[0]-A[0]*X[2],A[0]*X[1]-A[1]*X[0]],dot=(a,p)=>a[0]*p[0]+a[1]*p[1]+a[2]*p[2];
 let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9,a0=1e9,a1=-1e9,b0=1e9,b1=-1e9;for(const[,m,z]of l){if(z)continue;const p=[m[3],m[7],m[11]],a=dot(X,p),b=dot(Y,p);x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);z0=Math.min(z0,p[2]);z1=Math.max(z1,p[2]);a0=Math.min(a0,a);a1=Math.max(a1,a);b0=Math.min(b0,b);b1=Math.max(b1,b)}
 const hh=Math.max(a1-a0,b1-b0)/2+.36+(d.hiro||0),ca=(a0+a1)/2,cb=(b0+b1)/2,F=12,g3=(v,c,e)=>[v[0]/e,v[1]/e,v[2]/e,-c/e];
 gl.uniform4fv(U.S,[...g3(X,ca,hh),...g3(Y,cb,hh),...g3(A.map(v=>-v),0,F)]);gl.uniform1f(U.hh,hh*2);gl.uniform1f(U.fuka,F*2);gl.uniform4f(U.cam,...d.cam);gl.uniform2f(U.pi,...(d.pi||[1,0]));gl.uniform4f(U.s,d.w,d.h,d.mx||0,d.Z);gl.uniform3f(U.L,...N0);gl.uniform1f(U.al,al);gl.uniform1f(U.ex,d.ex??1);
 const all=y=>{for(const[n,m,z]of l){const g=G[n];if(!g||y&&z)continue;gl.bindVertexArray(g[2]||null);gl.uniform4fv(U.m,m);gl.drawElements(gl.TRIANGLES,g[1],gl.UNSIGNED_INT,g[0]*4)}gl.bindVertexArray(null)};
 gl.bindTexture(gl.TEXTURE_2D,null);gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.disable(gl.SCISSOR_TEST);gl.viewport(0,0,KG,KG);gl.clear(gl.DEPTH_BUFFER_BIT);gl.uniform1f(U.k,1);all(1);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.bindTexture(gl.TEXTURE_2D,ta);
 gl.viewport(0,0,W,H);gl.enable(gl.SCISSOR_TEST);gl.scissor(0,0,W,H);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 if(al){const e=.55*mi;gl.uniform1f(U.k,2);const hr=d.hiro||0;gl.uniform4f(U.yu,x0-e-.25-hr*1.3,x1+.25+hr*.4,z0-e-.25-hr*1.1,z1+.25+hr*.4);gl.enable(gl.BLEND);gl.disable(gl.DEPTH_TEST);const g=G.yuka;gl.drawElements(gl.TRIANGLES,g[1],gl.UNSIGNED_INT,g[0]*4);gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND)}
 gl.uniform1f(U.k,0);all();d.x.clearRect(0,0,W,H);d.x.drawImage(cv,0,cv.height-H,W,H,0,0,W,H);if(d.ato)d.ato(d)}
const $=s=>document.querySelector(s);
const u=.0135;
/* わちゃわちゃ：二人が葉を運び、途中でひとりが転ぶ。みんなが駆けつけ、持ち上げて万歳、葉のまわりで踊り、また戻す。
   cx,cz＝まん中 w＝半幅 u＝大きさ hata＝運ぶ二人 mawari＝まわりの者 [名, 立つ所x, z] */
function wacha({cx,cz,w,u,hata=['megane','mimi'],mawari=[],ha=1,d=u*26}){
 const g=u*26.5,V=u*24,x0=cx-w,xm=cx-w*.05,x1=cx+w*.8,Ts=.4,Ta=Ts+(xm-x0)/V,Tb=Ta+4.3,Tc=Tb+(x1-xm)/V,Td=Tc+2.4,Te=Td+3.6,T=Te+(x1-x0)/(V*1.5)+.6;
 const ryo=q=>new Hito(hata[q],u,[{t:0,p:[x0-q*g,cz],yaw:1.4,a:'mochiage'},{t:Ts,to:[xm-q*g,cz],v:V,a:'hakobu',ato:'mochiage'},q?{t:Ta,a:'korobu',yaw:1.2}:{t:Ta,a:'tobu',yaw:-1.1},{t:Ta+2.7,a:'mochiage',yaw:q?1.3:-1.3},{t:Tb,to:[x1-q*g,cz],v:V,a:'hakobu',ato:'mochiage'},{t:Tc,a:'mochiage',yaw:.2},{t:Td,a:'odoru',yaw:q?.5:-.5},{t:Te,to:[x0-q*g,cz],v:V*1.5,a:'hakobu',ato:'mochiage',ma:T-Te}]);
 const m=ryo(0),n=ryo(1),L=[m,n];
 if(ha)L.push(new Mono(ha===1?'ha':ha,0,t=>{t%=T;const a=t>Ta&&t<Ta+2.7?clamp((t-Ta)/.3,0,1)*clamp((Ta+2.7-t)/.35,0,1):t>Td&&t<Te?clamp((t-Td)/.4,0,1)*clamp((Te-t)/.4,0,1):0,b=t>Tc&&t<Td?Math.abs(Math.sin((t-Tc)*5.4))*u*4:0;return[(m.x+n.x)/2,u*(24.4-22.6*a)+b,(m.z+n.z)/2+a*u*13,.55*(1-a),a*.5,.04*Math.sin(t*9)*(1-a),u*38]}));
 mawari.forEach(([k,x,z],i)=>{const s=i%2?-1:1,r=w*.55,Z=z??cz,yo=i?xm+g*1.5:xm-g*2.4,F=V*2.6;
  L.push(new Hito(k,u,i?[{t:0,p:[x,Z],yaw:.2,a:'odoru'},{t:1.6,to:[x-r,cz-d],v:F,a:'hashiru',ato:'tobu'},{t:Ta*.62,to:[x,Z],v:F,a:'hashiru',ato:'aizu',yaw:-1},{t:Ta+.3,to:[yo,cz+d*.4],v:F,a:'hashiru',ato:'nozoku'},{t:Ta+2.6,a:'tobu',yaw:-.6},{t:Tb,to:[x1+g*1.1,cz-d*.5],v:F*.55,a:'hashiru',ato:'aizu',yaw:-1.2},{t:Tc,a:'banzai',yaw:0},{t:Td,a:'odoru',yaw:.3},{t:Te+.3,to:[cx-w*.3,cz+d*.8],v:F,a:'hashiru',ato:'haneru'},{t:Te+1.9,to:[x,Z],v:F,a:'hashiru',ato:'tefuri',yaw:0,ma:Math.max(.5,T-Te-1.9)}]
   :[{t:0,p:[x,Z],yaw:.1,a:'tefuri'},{t:2.2,a:'aizu',yaw:-.9},{t:Ta+.2,to:[yo,cz+d*.5],v:F,a:'hashiru',ato:'nozoku',yaw:.9},{t:Ta+2.6,a:'banzai',yaw:.2},{t:Tb,to:[x,Z],v:F*.8,a:'hashiru',ato:'aizu',yaw:-.8},{t:Tc,a:'banzai',yaw:0},{t:Td,a:'odoru',yaw:-.3},{t:Te,a:'tefuri',yaw:.1},{t:Te+2,a:'tobu',yaw:-.5,ma:Math.max(.5,T-Te-2)}]))});
 return L}
/* 空を行く者：決めた点をなめらかに回る。[右 m, 高さ m, 奥 m] */
class Tobu{constructor(k,u,ten,T){this.k=k;this.u=u;this.ten=ten;this.T=T;this.ko=new Ko(k);this.yaw=0;this.x=ten[0][0];this.y=ten[0][1];this.z=-ten[0][2];this.act='kakeru'}
 step(t,dt){const n=this.ten.length,q=(t/this.T%1)*n,i=q|0,f=q-i,P=[0,1,2,3].map(j=>this.ten[(i+j-1+n)%n]),c=a=>.5*(2*P[1][a]+(P[2][a]-P[0][a])*f+(2*P[0][a]-5*P[1][a]+4*P[2][a]-P[3][a])*f*f+(3*P[1][a]-P[0][a]-3*P[2][a]+P[3][a])*f*f*f),x=c(0),y=c(1)+.05*Math.sin(t*2.3),z=-c(2),vx=x-this.x,vz=z-this.z;
  if(Math.hypot(vx,vz)>1e-5){let w=Math.atan2(vx,vz);w=clamp(Math.atan2(Math.sin(w),Math.cos(w)),-1.25,1.25);this.yaw+=(w-this.yaw)*Math.min(1,dt*3)}this.x=x;this.y=y;this.z=z;this.ko.pose(dt,'kakeru',t,0,0)}
 katati(){return this.ko.katati(this.x,this.z,this.yaw,this.u,this.y).map(p=>[...p,1])}}
/* 冒頭：いつもの参道に、大勢のこびと。碧は、そのうちの一人として少し奥に立つ */

/* ── 場面 */
const SPq=matchMedia('(max-width:760px)'),g=(x,z)=>[x,-z];
const yo=document.querySelector('#tobira .e');
const kamera=(d,W,H)=>{const p=SPq.matches,c=p?[.98,.502,.508,.5]:[1.0625,.502,.515,1.6],k=Math.max(W/c[3],H),f=c[0]*k;d.cam=[(W-c[3]*k)/2+c[1]*c[3]*k,(H-k)/2+c[2]*k,f,1.6];d.mx=0;d.Z=Math.max(0,1.6*f/Math.max(90,H-26-(H-k)/2-c[2]*k)-3.72);return d};
const BIT=.303/24;let A={},MJ=null;
/* 参道に立つ、ブロックの Hello world!。こびっとの声から飛び出して積み上がり、こびっとたちがのぼって遊ぶ */
const nobi=t=>1-Math.pow(1-clamp(t,0,1),3);
class Moji{constructor(L,b,at,koe){this.L=L;this.b=b;this.at=at;this.koe=koe;this.t=0;this.hop=-9}
 step(t){this.t=still?99:(performance.now()-(MJ0||performance.now()))/1000}
 katati(){const o=[],t=this.t,b=this.b,n=this.L.length,h=(performance.now()-this.hop)/1000;
  this.L.forEach((q,i)=>{const T=t-.25-i*.085;if(T>1.35||t>9){const u=h-i*.055,y=u>0&&u<.42?Math.sin(u/.42*Math.PI)*b*1.9:0,p=this.at(q.x,q.y);if(q.c!==' ')o.push(['ji_'+q.c,gyo(p[0],p[1]+y,p[2],0,p[3],0,b)]);{const g=clamp((T-1.35)/.3,.01,1),p2=this.at(q.x,q.y);o.push(['tr_'+q.c,gyo(p2[0],p2[1],p2[2],0,p2[3],0,b*(t>9?1:g))],['tm_'+q.c,gyo(p2[0],p2[1],p2[2],0,p2[3],0,b*(t>9?1:g))])}o.push(['nashi',gyo(p[0],p[1]+7*b,p[2])]);return}
   for(const[x,y,c]of JB[q.c]||[]){const s=((x*31+y*17+i*7)%10)/10,m=nobi((T-s*.35-y*.05)/.75);if(m<=0)continue;const p=this.at(q.x+x+.5,q.y+y+.5),k=this.koe,e=1-m,a=Math.sin(m*Math.PI)*b*(5+s*5);o.push(['blk'+c,gyo(k[0]+(p[0]-k[0])*m,k[1]+(p[1]-k[1])*m+a,k[2]+(p[2]-k[2])*m+a*.5*(s-.3),e*(3+s*5),p[3]+e*(4-s*6),0,b*(.35+.65*m))])}});return o}}
let MJ0=0;
/* 1 粒＝1 bit＝約 1.26cm。大人のこびっとは 24 粒＝約 30cm */
const d0=yo&&dai(yo,'left:0;top:0;width:100%;height:100%;z-index:1',(w,h)=>{const sp=SPq.matches;A={};const cam=kamera({al:.84,ex:1.05,mi:1,hiro:.5},w,h),[cx,hy,f]=cam.cam,b=BIT*8,u=BIT,D=Math.max(f*b*(sp?28.8:57.5)/(w*(sp?.93:.83)),f*1.6/(h*(sp?.765:.925)-hy)),zt=D-cam.Z,R=sp?1e4:D*2.7;
 /* 字の並び：PC は一列をゆるい弧に、スマホは棚をはさんで二段に。ブロックひとつが 8 粒＝1 byte */
 const L=[],retsu=(s,y)=>{let x=0;const l=[];for(const c of s){if(c===' '){l.push({c,x:x+.3,y});x+=5;continue}if(c==='!')x+=.6;l.push({c,x,y});x+=JW[c]+1}const W=x-1;for(const q of l){q.x-=W/2;L.push(q)}return W};
 const TN=8.55;if(sp){retsu('Hello',TN+.62);retsu('world!',0)}else retsu('Hello world!',0);
 const at=(x,y)=>{const a=x*b/R;return sp?[x*b,y*b,-zt]:[R*Math.sin(a),y*b,-zt+R*(1-Math.cos(a)),-a]},LJ=L.filter(q=>q.c!==' ');
 /* 字の上に置く：n＝何番目の字、x＝字のなかの位置、y＝段 */
 const N=(k,n,x,y,dan,o={})=>{const q=LJ[n],p=at(q.x+x,q.y+y);dan[0].p=[p[0],p[2]+(o.dz||0)*b];return new Hito(k,u,dan,{...o,y:p[1]})},
 M=(k,x,z,dan,o={})=>{dan[0].p=[x*b,-zt+z*b];for(const d of dan)if(d.f)d.to=[d.f[0]*b,-zt+d.f[1]*b];return new Hito(k,u,dan,o)},
 /* 画面の場所で置く：手前の子 */
 S=(k,X,Y,dan,o={})=>{const d=f*1.6/(Y-hy);dan[0].p=[(X-cx)*d/f,cam.Z-d];return new Hito(k,u,dan,o)},
 wai=(yaw,d=0,x='tefuri')=>[{t:0,a:'tatsu',yaw},{t:1+d,a:x,yaw:0},{t:3.6+d,a:'tatsu',yaw},{t:6+d,a:'tobu',yaw:yaw*.4},{t:7.1+d,a:'tatsu',yaw,ma:3.4-d}],
 suwa=(yaw,d=0)=>[{t:0,a:'suwaru',yaw},{t:4+d,a:'tobu',yaw:yaw*.5},{t:5.1+d,a:'suwaru',yaw,ma:5-d}];
 let K;A.tsukau=N('konomi',0,2.5,4,[{t:0,a:'ashibura',yaw:.15},{t:6,a:'suwaru',yaw:.1,ma:5}]);A.kiku=N('mimi',4,2.5,5,[{t:0,a:'tefuri',yaw:.1},{t:3,a:'bonyari',yaw:.2,ma:8}]);A.yomu=N('nae',2,.7,7,[{t:0,a:'yomu',yaw:.2,ma:9}],{hon:1});
 const neko=N('yuzu',1,2.5,5,[{t:0,a:'neru',yaw:.6,ma:12}]),kero=N('kaeru',5,.6,5,suwa(.3,1));
 if(sp){A.aruku=N('toki',6,2.5,5,[{t:0,a:'tefuri',yaw:.1},{t:4,a:'aizu',yaw:.25},{t:7,a:'tatsu',yaw:0,ma:4}]);A.shiraberu=S('megane',w*.90,h*.925,[{t:0,a:'nozoku',yaw:-.5},{t:5,a:'aizu',yaw:-.3},{t:8,a:'nozoku',yaw:-.6,ma:3}]);
  K=[A.aruku,A.kiku,A.tsukau,A.yomu,A.shiraberu,neko,kero,S('inu',w*.10,h*.93,suwa(.3)),N('tane',7,2.5,5,wai(-.3,.5))]}
 else{A.aruku=M('toki',-4.3,.4,[{t:0,a:'tefuri',yaw:.1},{t:3.4,a:'aizu',yaw:.35},{t:6,a:'aizu',yaw:-.35},{t:8.6,a:'tatsu',yaw:0,ma:3}],{hata:1});A.shiraberu=N('megane',7,3,5,[{t:0,a:'nozoku',yaw:-.5},{t:5,a:'aizu',yaw:-.3},{t:8,a:'nozoku',yaw:-.7,ma:3}]);
  K=[A.aruku,A.kiku,A.tsukau,A.shiraberu,A.yomu,neko,kero,M('inu',-1.7,1.6,suwa(-.2,.7)),N('mayu',6,2.5,5,suwa(-.3,2)),N('fukurou'in RT.nk?'fukurou':'zakuro',8,.6,7,[{t:0,a:'tatsu',yaw:-.2},{t:4,a:'tefuri',yaw:0},{t:6,a:'tatsu',yaw:.3,ma:4}]),N('tane',9,2,5,wai(-.3,.4,'banzai')),N('akari',9,4.5,7,[{t:0,a:'tatsu',yaw:-.4},{t:6,a:'banzai',yaw:0},{t:8,a:'tatsu',yaw:-.3,ma:4}]),N('gen',10,.5,7,[{t:0,a:'tenohira',yaw:-.3},{t:5,a:'aizu',yaw:-.2,ma:5}])]}
 K.push(new Tobu('hachi',u,(sp?[[-7,19,1],[2,21,-1],[9,19.5,1],[1,18,2]]:[[-3,10,1],[7,12.5,-1],[17,10.5,0],[10,8.6,2.4],[2,9,2]]).map(([x,y,z])=>[x*b,y*b,zt-z*b]),13));
 const koe=[A.aruku.x,u*17+(A.aruku.y||0),A.aruku.z];MJ=new Moji(L,b,(x,y)=>{const p=at(x,y);return[p[0],p[1],p[2],p[3]||0]},koe);const ita=sp?[new Mono('ita',0,()=>[0,TN*b,-zt,0,0,0,b])]:[];if(sp&&!still){ita[0].f=()=>{const m=nobi(((performance.now()-MJ0)/1000-.7)/.6);return[0,(TN+(1-m)*14)*b,-zt,0,0,0,b*Math.max(.001,m)]}}
 const oku=(n,X,Y,r=0)=>{const d=f*1.6/(Y-hy),p=[(X-cx)*d/f,0,cam.Z-d,0,r,0,BIT];return new Mono(n,0,()=>p)},kusa=sp?[oku('k_ochiba',w*.74,h*.80),oku('k_kinoko',w*.30,h*.795,.4)]:[oku('k_kinoko',w*.043,h*.945,.3),oku('k_kusa',w*.965,h*.93),oku('k_ochiba',w*.30,h*.965),oku('k_ochiba',w*.70,h*.955,1.2),oku('k_ishi_ko',w*.935,h*.965,.6)];
 cam.L=[MJ,...ita,...K,...kusa];cam.K=K;return cam});
MJ0=performance.now();
/* 頭の上の線とことば。いつも、その子についていく */
const F=[];
const tsuku=()=>{if(!d0)return;const[c,Y,f,e]=d0.cam;for(const a of F){const q=A[a.dataset.k];if(!q)continue;const Z=d0.Z-q.z,x=c+f*(q.x+(q.dx||0))/Z,y=Y+f*(e-(q.k==='konomi'?1.22:1.04)*q.u*(q.k==='nae'?20:27))/Z;a.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;a.style.opacity=1}const q=A.aruku;if(q){const Z=d0.Z-q.z;window.__koe=[c+f*q.x/Z,Y+f*(e-1.04*q.u*20)/Z]}};
for(const a of F){const y=()=>{const q=A[a.dataset.k];if(q)q.yobu=performance.now()};a.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')y()})}
/* 見おろす机の上：画のなかの割合 (fx,fy) を、机の面の場所にする */
const tsukue=(c,sun)=>(w,h)=>{const sp=SPq.matches,A2=sp?c.sp:c.pc,k=Math.max(w/A2.b,h),W0=A2.b*k,ox=(w-W0)*(A2.ox??.5),oy=(h-k)*(A2.oy??.5),th=A2.th*D2,C=Math.cos(th),S=Math.sin(th),e=3.0,f=1.5*k,cx=ox+W0/2,cy=oy+k/2;
 const oku=(fx,fy)=>{const a=(ox+fx*W0-cx)/f,b=-(oy+fy*k-cy)/f,dy=b*C-S,dz=b*S+C,t=-e/dy;return[a*t,dz*t]};
 const L=c.hito(sp,(k,fx,fy,dan,o)=>{const q=oku(fx,fy);dan[0].p=[q[0],-q[1]];for(const d of dan)if(d.f){const r=oku(...d.f);d.to=[r[0],-r[1]]}return new Hito(k,A2.u,dan,o)});
 return{cam:[cx,cy,f,e],Z:0,pi:[C,S],sun:HI(...sun),al:.82,ex:c.ex||1,mi:1,L}};
const tsuku2=(s,c,sun)=>{const q=document.querySelector(s);if(q)dai(q,'left:0;top:0;width:100%;height:100%;z-index:1',tsukue(c,sun))};
tsuku2('#yomu .e',{ex:1.05,pc:{b:1.6,th:60,u:.0125,oy:.5},sp:{b:.67,th:60,u:.0118,oy:.5},hito:(sp,H)=>sp?[
  H('nae',.36,.53,[{t:0,a:'yomu',yaw:.2,ma:9}],{hon:1}),H('konomi',.60,.175,[{t:0,a:'nozoku',yaw:2.4},{t:5,a:'aizu',yaw:-.3},{t:8,a:'nozoku',yaw:2.4,ma:3}]),H('tane',.60,.90,[{t:0,a:'nozoku',yaw:1.4},{t:4,f:[.62,.78],v:.10,a:'aruku',ato:'nozoku',yaw:1.6},{t:13,f:[.60,.90],v:.12,a:'aruku',ato:'tefuri',yaw:.2,ma:9}])]:[
  H('nae',.215,.245,[{t:0,a:'yomu',yaw:.5,ma:9}],{hon:1}),H('yuzu',.165,.30,[{t:0,a:'suwaru',yaw:.6,ma:9}]),
  H('tane',.30,.20,[{t:0,a:'nozoku',yaw:.6},{t:4,f:[.42,.33],v:.13,a:'aruku',ato:'nozoku',yaw:1},{t:13,a:'tefuri',yaw:.1},{t:16,f:[.30,.20],v:.13,a:'aruku',ato:'nozoku',yaw:.6,ma:9}]),
  H('konomi',.665,.27,[{t:0,a:'nozoku',yaw:-1.4},{t:6,a:'aizu',yaw:-.6},{t:9,a:'nozoku',yaw:-1.6,ma:4}]),
  H('fushi',.875,.31,[{t:0,a:'tatsu',yaw:-.5},{t:5,a:'nozoku',yaw:-.6,ma:6}]),
  H('risu'in RT.nk?'risu':'mayu',.955,.60,[{t:0,a:'suwaru',yaw:-.5},{t:6,a:'tobu',yaw:-.4},{t:7.3,a:'suwaru',yaw:-.5,ma:5}])]},[-1.5,1.5,-.55]);
tsuku2('#shiraberu',{ex:1.05,pc:{b:1.6,th:60,u:.0125},sp:{b:.6356,th:60,u:.0118},hito:(sp,H)=>sp?[
  H('megane',.41,.33,[{t:0,a:'nozoku',yaw:-1.6},{t:6,a:'aizu',yaw:-.3},{t:9,a:'nozoku',yaw:-1.6,ma:4}]),H('mimi',.13,.47,[{t:0,a:'bonyari',yaw:.6,ma:9}]),H('aoi',.57,.60,[{t:0,a:'tenohira',yaw:-.2,ma:9}]),H('gen',.41,.80,[{t:0,a:'nozoku',yaw:-1.4,ma:9}])]:[
  H('megane',.235,.475,[{t:0,a:'nozoku',yaw:-1.5},{t:6,a:'aizu',yaw:-.5},{t:9,a:'nozoku',yaw:-1.5,ma:4}]),H('mimi',.115,.60,[{t:0,a:'bonyari',yaw:.8,ma:9}]),
  H('gen',.50,.36,[{t:0,a:'nozoku',yaw:1.2},{t:5,f:[.50,.56],v:.12,a:'aruku',ato:'nozoku',yaw:1.2},{t:13,f:[.50,.36],v:.12,a:'aruku',ato:'nozoku',yaw:1.2,ma:9}]),
  H('mogura'in RT.nk?'mogura':'mayu',.69,.69,[{t:0,a:'tatsu',yaw:-.8,ma:9}]),
  H('aoi',.775,.44,[{t:0,a:'tenohira',yaw:.3},{t:6,a:'tatsu',yaw:.2,ma:5}]),H('toki',.945,.56,[{t:0,a:'nozoku',yaw:-1.3,ma:9}])]},[-1.5,1.5,-.55]);
/* 四つの世界：おなじ三人が、どの町も歩く。地平の高さだけ、画に合わせる */
const mc=document.querySelector('#aruku');
if(mc){const M={omiya:[.545,.05],kawagoe:[.49,1.15],shibuya:[.52,.05],kochojima:[.415,2.05]};window.__machi=n=>{dm.ima=n;dm.nao()};
 const dm=dai(mc,'left:0;top:0;width:100%;height:100%;z-index:1',(w,h)=>{const n=(typeof dm_!=='undefined'&&dm_?.ima)||'omiya',sp=SPq.matches,[y,x0]=M[n],b=sp?.62:16/9,k=Math.max(w/b,h),f=.98*k,u=.0275,x=sp?0:x0,o=sp?.32:.55,H=(k,X,z,dan,q)=>{dan[0].p=g(X,z);return new Hito(k,u,dan,q)};
  const z=sp?5.6:6.6;return{cam:[w/2,(h-k)/2+y*k,f,1.6],Z:0,al:.7,ex:1.05,mi:1,L:[H('toki',x,z,[{t:0,a:'aruku',yaw:0},{t:.1,to:g(x,z-.7),v:.16,a:'aruku',ato:'tefuri',yaw:0},{t:8,to:g(x,z+.5),v:.2,a:'aruku',ato:'tatsu',yaw:0,ma:9}],{hata:1}),
   H('tane',x+o,z+.5,[{t:0,a:'tatsu',yaw:-.3},{t:.8,to:g(x+o,z-.1),v:.16,a:'aruku',ato:'nozoku',yaw:-.7},{t:9,to:g(x+o,z+.9),v:.2,a:'aruku',ato:'tatsu',yaw:-.3,ma:8}]),
   H('inu',x-o*1.15,z+.4,[{t:0,a:'kagu',yaw:.4},{t:1.4,to:g(x-o*1.1,z-.3),v:.17,a:'kagu',ato:'suwaru',yaw:.4},{t:10,to:g(x-o*1.15,z+.7),v:.22,a:'aruku',ato:'suwaru',yaw:.3,ma:8}])]}});var dm_=dm}
/* 街道と札所：杖をついて、列になって歩く。道の奥から手前へ、また奥から */
const mi=document.querySelector('#michi');
if(mi)dai(mi,'left:0;top:0;width:100%;height:100%;z-index:1',(w,h)=>{const sp=SPq.matches,u=sp?.0235:.0275,N=sp?[['tabi',-.42,0],['toki',.1,1],['jun',.48,2.2],['jun',.18,3.4],['inu',-.34,2.6],['jun',.52,4.6],['tsugi',-.2,5]]:[['tabi',-1.5,0],['toki',-.55,.5],['inu',-1.0,1.3],['tsugi',-1.55,2.2],['jun',1.05,0],['jun',1.7,.9],['jun',.75,1.7],['risu',1.35,2.4],['jun',1.5,3.2],['tane',-.5,3.1]];
 const L=N.map(([k,x,z],i)=>{const v=.2,a=11.5+z,b=(sp?4.1:3.9)+z*(sp?.5:.42);return new Hito(k,u,[{t:0,a:'aruku',yaw:0,p:g(x,5.2+z)},{t:.05,to:g(x,b),v,a:'aruku',ato:'tatsu',yaw:(x>0?-.2:.2)},{t:9+i*.25,a:k==='inu'||k==='risu'?'suwaru':['aizu','nozoku','tefuri'][i%3],yaw:x>0?-.3:.3},{t:13+i*.2,to:g(x*1.05,5.2+z),v:.24,a:'aruku',ato:'tatsu',yaw:0,ma:4}],{tsue:k==='jun'||k==='tabi',hata:k==='toki'})});
 return kamera({al:.78,ex:1.02,mi:1,L},w,h)});
/* 伝える：ひとりがやって見せると、みんながまねる。すこし遅れて、すこし違う */
const tc=document.querySelector('#tsutaeru');
if(tc)dai(tc,'left:0;top:0;width:100%;height:100%;z-index:1',(w,h)=>{const sp=SPq.matches,u=sp?.0215:.0275,H=(k,x,z,yaw,d,o)=>{const D=[{t:0,a:'tatsu',yaw,p:g(x,z)}];for(const[t,a]of[[1,'tefuri'],[4,'tatsu'],[5.2,'banzai'],[7.8,'tatsu'],[9,'nozoku'],[12,'tatsu'],[13,'tobu'],[14.6,'tatsu']])D.push({t:t+d,a,yaw});D.at(-1).ma=3-d;return new Hito(k,u,D,o)};
 const L=sp?[H('konomi',-.05,4.3,.1,0),H('tane',-.62,5.0,.3,.45),H('nae',.52,5.0,-.3,.6),H('gen',-.36,5.9,.2,.8),H('mayu',.30,5.9,-.2,.7)]
  :[H('konomi',.35,4.3,-.25,0),H('tane',-.75,5.0,.35,.5),H('nae',-1.35,5.35,.4,.7),H('gen',-.4,6.0,.2,.6),H('tsugi',1.45,5.4,-.4,.55),H('mayu',2.05,5.0,-.5,.85),H('yuzu',1.1,6.3,-.2,.95)];return kamera({al:.8,ex:1.02,mi:1,L},w,h)});
/* 足もと：相談の前を、みんなで横切る */
const sue=document.querySelector('#sue');
if(sue)dai(sue,'left:0;top:0;width:100%;height:100%',(w,h)=>{const sp=w<760,u=.0275,f=sp?300:440,W2=w/f*2.6/2;const H=(k,x,z,dan,o)=>{dan[0].p=g(x,z);return new Hito(k,u,dan,o)};
 const L=[...wacha({cx:sp?-.35:-1.1,cz:-2.6,w:sp?.35:.8,u,hata:['konomi','akari'],mawari:sp?[]:[['tane',-2.3,3e-9-2.7]]}),H('mayu',sp?W2*.55:W2*.42,2.7,[{t:0,a:'tatsu',yaw:-.4},{t:5,a:'suwaru',yaw:-.4,ma:6}]),H('tsugi',sp?W2*.82:W2*.62,2.75,[{t:0,a:'tefuri',yaw:-.2},{t:3,a:'tatsu',yaw:-.3},{t:7,a:'nozoku',yaw:-.5,ma:4}])];
 if(!sp)L.push(H('fushi',W2*.74,2.8,[{t:0,a:'tatsu',yaw:-.5,ma:9}]));
 return{cam:[w/2,h-24-f*.62/2.6,f,.62],Z:0,al:.6,ex:.9,mi:1,L}});

/* ── こびっとたち：横に送ると、つぎの子が歩いてくる。大きく、よく動く */
const KT=$('#kobitachi');
if(KT){const Y=$('#kobitachi .yoko'),ID=JSON.parse(KT.dataset.k),TOB={hachi:.30,koumori:.34},TK={inu:.60,kaeru:.62,hachi:.62,koumori:.66,kaze:.86,ame:.92},SI={hachi:['tefuri'],mimi:['bonyari','miru','tefuri','tatsu'],koumori:['tefuri'],nae:['nozoku','tefuri','yomu','tatsu'],inu:['kagu','suwaru','tefuri','tobu'],ame:['tenohira','tatsu','odoru','tefuri'],kaze:['odoru','banzai','tatsu','tefuri'],kaeru:['tatsu','tobu','suwaru','tefuri'],akari:['tatsu','tefuri','nozoku','tatsu'],aoi:['aizu','tenohira','tefuri','tatsu']};
 let v0=0,vv=0,W=1,H=1,sp=0;const iti=()=>Y.scrollLeft/Math.max(1,Y.clientWidth);
 class Oki extends Hito{constructor(k,i){super(k,.05,[{t:0,p:[0,0],yaw:0}]);this.n=i;this.r=0;this.tn=1+i*.3;this.w=0;this.h0=0;this.yaw=0}
  step(t,dt){const d=this.n-iti(),kk=Math.max(W/(sp?.5:1.6),H),f=.98*kk,hy=(H-kk)/2+.502*kk,s=this.ko.s,tk=(TK[this.k]||1),on=KT.classList.contains('koe')&&Math.abs(d)<.5;
   this.g=still?+on:clamp((this.g||0)+(on?1:-1)*dt/1.05,0,1);const g=this.g*this.g*(3-2*this.g),se=this.ko.kind==='yotsu'?15:TOB[this.k]?16:24.3,h0=BIT*se*s;
   const hp0=(sp?Math.min(H*.31,270):H*.50)*tk,D0=h0*f/hp0,D1=sp?f*1.6/(H*.80-hy):Math.max(3.9,f*1.6/(H*.90-hy)),D=Math.exp(Math.log(D0)*(1-g)+Math.log(D1)*g),hp=h0*f/D,fu=Math.sin(t*1.25+this.n)*hp0*.018;
   const yf0=(sp?H*.285:H*.50)+hp0/2+fu,yf1=hy+f*1.6/D1-(TOB[this.k]?hp*1.6:0),yf=yf0+(yf1-yf0)*g-Math.sin(g*Math.PI)*H*.05,X=W*(sp?.5:.27+.03*g)+d*W*1.12;
   this.u=BIT;this.z=-D;this.x=(X-W/2)/f*D;this.y=1.6-(yf-hy)*D/f;this.X=X;this.Yf=yf;this.hp=hp;this.d=d;
   let a='tatsu',w=sp?0:.30,tt=t-this.h0;const hayai=Math.abs(vv)>.25&&Math.abs(d)<1.2;if(this.koe&&t-this.koe<2.6){tt=t-this.koe;a=tt<.9?'tobu':'banzai';w=.05}else if(hayai&&!still){a='hashiru';w=vv>0?-1.25:1.25;this.ph+=dt*2.1}
   else{const L=SI[this.k];if(t>this.tn){this.r=(this.r+1)%L.length;this.h0=t;this.tn=t+(L[this.r]==='yomu'||L[this.r]==='suwaru'?5:3.1);this.w=(Math.random()-.5)*.5}a=L[this.r];w+=this.w}
   const mi=a==='miru';if(mi)a='tatsu';if(TOB[this.k]&&a!=='banzai')a='kakeru';let y=w-this.yaw;y=Math.atan2(Math.sin(y),Math.cos(y));this.yaw+=y*Math.min(1,dt*7);this.tt=t;this.ko.pose(dt,a,tt,this.ph,mi?.4:0)}}
 const ALL=ID.map((k,i)=>new Oki(k,i));let dk=null;
 dk=dai(KT,'left:0;top:0;width:100%;height:100%;z-index:1',(w,h)=>{W=w;H=h;sp=SPq.matches;const b=sp?.5:1.6,k=Math.max(w/b,h);return{cam:[w/2,(h-k)/2+.502*k,.98*k,1.6],Z:0,al:0,ex:1.10,mi:1,hiro:.12,L:[ALL[0]]}});
 let l0=0;const mi=()=>{const p=iti();vv=(p-v0)*20;v0+=(p-v0)*.18;if(dk){const L=ALL.filter(q=>Math.abs(q.n-p)<.98);dk.L=L.length?L:[ALL[0]];const g=Math.max(...dk.L.map(q=>q.g||0));dk.al=g>.72?.84*(g-.72)/.28:0}};setInterval(mi,30);
 window.KOBI={at:i=>ALL[i],koe(i){ALL[i].koe=dk.t},get i(){return Math.round(iti())}}}
/* 五つのこと：ひとりずつ、そのしぐさで */
const RT5=$('#hajime .itsutsu');
if(RT5)dai(RT5,'left:0;top:0;width:100%;height:100%;z-index:1',(w,h)=>{const sp=SPq.matches,f=1500,D=6,q=RT5.getBoundingClientRect(),hp=sp?100:Math.min(200,w*.155),Y0=h/2,L=[...RT5.querySelectorAll('.ko5')].map((e,i)=>{const r=e.getBoundingClientRect(),k=e.dataset.k,X=r.left-q.left+r.width/2,Y=r.bottom-q.top-8,u=hp*D/f/24,a={toki:['aruku','aruku'],megane:['nozoku','aizu'],nae:['yomu','yomu'],konomi:['tataku','banzai'],gt:['hiku','hiku']}[k],y=sp?.25:(2-i)*.12;const H=new Hito(k,u,[{t:0,p:[(X-w/2)*D/f,-D],a:a[0],yaw:k==='toki'?.5:y},{t:4+i*.3,a:a[1],yaw:k==='toki'?.5:y*.4},{t:7.2,a:a[0],yaw:k==='toki'?.5:y,ma:3}],{hata:k==='toki'&&!sp,hon:k==='nae',y:(Y0-Y)*D/f});if(k==='toki'){const s=H.step.bind(H);H.step=(t,d)=>{H.ph+=d*.9;s(t,d)}}return H});return{cam:[w/2,Y0,f,0],Z:0,al:0,ex:1.02,mi:1,L}});
/* 冒頭で話しかけると、みんなが応える */
window.__minna=()=>{if(d0){MJ.hop=performance.now();d0.L.forEach((q,i)=>{if(q.ko)q.yobu=performance.now()+i*55})}return A};
window.__atama=n=>{const q=A[n];if(!q||!d0)return;const[c,Y,f,e]=d0.cam,Z=d0.Z-q.z;return[c+f*q.x/Z,Y+f*(e-(q.y||0)-1.16*q.u*({nae:18,konomi:17,tane:15}[q.k]||22))/Z]};
tsuku();document.documentElement.classList.add('dekita');
let la=0;const mawasu=n=>{requestAnimationFrame(mawasu);const dt=Math.min(.05,(n-la)/1000);if(n-la<14)return;la=n;if(document.hidden)return;for(const d of DAI)if(d.on){d.t+=dt;for(const q of d.L)q.step(d.t,dt);kaku(d)}if(d0&&d0.on)tsuku()};if(!still)requestAnimationFrame(mawasu);else addEventListener('resize',()=>setTimeout(tsuku,60));
