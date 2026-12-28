/* © mitsulab. 参道に立つ「Hello world!」。こびっとと同じ粒で組んだ、白い石の字。
   使い方は 使い方.md。描くのは kobito.js のまま（頂点＝位置3・法線3・色3、置き方＝3×4 の行列）。 */
import DATA from'./moji_data.js?v=1';
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),TAU=Math.PI*2;
const gyo=(x,y,z,rx=0,ry=0,rz=0,s=1)=>{const a=Math.cos(ry),b=Math.sin(ry),c=Math.cos(rz),d=Math.sin(rz),e=Math.cos(rx),f=Math.sin(rx);return[a*c*s,(-a*d*e+b*f)*s,(a*d*f+b*e)*s,x,d*s,c*e*s,-c*f*s,y,-b*c*s,(b*d*e+a*f)*s,(-b*d*f+a*e)*s,z]};
export const KUMI='A';
/* 粒 8 つを 1 として頂点に置く（地の細かなざらつきが、粒より細かくならないように） */
const G8=8,ATSU=12,yasumu=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* 石の色。ひかりの式が朝日をかけるので、ここでは地の色だけ */
const ISHI=[1.0,.915,.775],DAN=[.46,.39,.305];
const h1=(x,y,z=0)=>{const s=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-Math.floor(s)};
const nami=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g);return(h1(i,j)*(1-u)+h1(i+1,j)*u)*(1-v)+(h1(i,j+1)*(1-u)+h1(i+1,j+1)*u)*v};
const toku=b=>{const s=atob(b),o=new Uint8Array(s.length);for(let i=0;i<o.length;i++)o[i]=s.charCodeAt(i);return o};
/* ある字の、粒の有る無し */
const JI={};for(const k in DATA){JI[k]={};for(const c in DATA[k].g){const[w,h,ox,ad,b]=DATA[k].g[c],B=toku(b);JI[k][c]={w,h,ox,ad,aru:(x,y)=>{if(x<0||y<0||x>=w||y>=h)return 0;const i=(h-1-y)*w+x;return B[i>>3]>>(7-(i&7))&1}}}}
/* 形を張る。V・I・kata は kobito.js のもの。使う組だけを張る */
export const haru=(kata,V,I,kumi)=>{for(const k of kumi)for(const c in JI[k])kata('mj_'+k+c,()=>{const{w,h,aru}=JI[k][c],D=ATSU/2,seed=c.charCodeAt(0);
  /* 外へ向かう向き：まわり二粒の有る無しから。段を小さな面取りに見せ、丸い所を丸く照らす */
  const muki=(x,y)=>{let a=0,b=0;for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)if((i||j)&&!aru(x+i,y+j)){const q=1/(i*i+j*j);a+=i*q;b+=j*q}const l=Math.hypot(a,b)||1;return[a/l,b/l]};
  const fuchi=(x,y)=>!(aru(x-1,y)&&aru(x+1,y)&&aru(x,y-1)&&aru(x,y+1));
  const iro=(x,y,z,k=1)=>{const g=(.985+.03*h1(x,y,z+seed))*(.95+.09*nami(x*.09+seed,y*.09+z*.05))*k*(1-.20*Math.exp(-y/3.5)),n=nami(x*.05+9,y*.06+seed);return[ISHI[0]*g,ISHI[1]*g*(1-.02*n),ISHI[2]*g*(1-.07*n)]};
  const men=(p,n,c)=>{const q=V.length/9;for(const r of p)V.push(r[0]/G8,r[1]/G8,r[2]/G8,n[0],n[1],n[2],c[0],c[1],c[2]);I.push(q,q+1,q+2,q,q+2,q+3)};
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(!aru(x,y))continue;const f=fuchi(x,y),z=f?D-1:D,m=f&&muki(x,y),n=f?[m[0]*.74,m[1]*.74,.67]:[0,0,1];
   men([[x,y,z],[x+1,y,z],[x+1,y+1,z],[x,y+1,z]],n,iro(x,y,0));
   for(const[dx,dy,p]of[[1,0,(a,b)=>[[x+1,y,a],[x+1,y+1,a],[x+1,y+1,b],[x+1,y,b]]],[-1,0,(a,b)=>[[x,y,a],[x,y+1,a],[x,y+1,b],[x,y,b]]],[0,1,(a,b)=>[[x,y+1,a],[x+1,y+1,a],[x+1,y+1,b],[x,y+1,b]]],[0,-1,(a,b)=>[[x,y,a],[x+1,y,a],[x+1,y,b],[x,y,b]]]]){
    if(aru(x+dx,y+dy)){if(!f&&fuchi(x+dx,y+dy)){const m2=muki(x+dx,y+dy);men(p(D,D-1),[m2[0]*.8,m2[1]*.8,.6],iro(x,y,1))}continue}
    if(dy<0&&y===0)continue;const s=m||muki(x,y),N=[dx*.45+s[0]*.55,dy*.45+s[1]*.55,.05];
    for(const[a,b]of[[D-1,D-3],[D-3,D-7],[D-7,-D]])men(p(a,b),N,iro(x,y,a+3,.98))}}});
 /* スマホの石の段：幅のちがう切り石。まっすぐにしない */
 kata('mj_dan',()=>{const men=(p,n,c)=>{const q=V.length/9;p.forEach((r,i)=>{const k=c[0].length?c[i]:c;V.push(r[0]/G8,r[1]/G8,r[2]/G8,n[0],n[1],n[2],k[0],k[1],k[2])});I.push(q,q+1,q+2,q,q+2,q+3)};
  for(let t=0;t<DANSU;t++){let x=-DHABA/2-(DANSU-1-t)*DFUKA*.5,e=-x,s=t*31+7;while(x<e-6){let w=Math.round(26+22*h1(s++,3));if(e-x-w<16)w=e-x;const jx=Math.round(h1(s,1)*2),up=(t+1)*DTAKA-(h1(s,2)>.72?1:0),fr=(DANSU-1-t)*DFUKA+(h1(s,4)>.6?1:0),b=.88+.24*h1(s,5),X0=x,X1=x+w-1;
    const co=(x,y,k)=>{const g=b*k*(.9+.2*nami(x*.16+s,y*.21+t*9));return DAN.map((v,i)=>v*g*(i===2?1-.05*b:1))},S=4;
    for(let a=X0;a<X1;a+=S)for(let y=t*DTAKA;y<up-1;y+=S){const a1=Math.min(a+S,X1),y1=Math.min(y+S,up-1),k=y=>.62+.38*clamp((y-t*DTAKA)/5,0,1);men([[a,y,fr],[a1,y,fr],[a1,y1,fr],[a,y1,fr]],[(h1(a,y,s)-.5)*.07,(h1(y,a,s)-.5)*.07,1],[co(a,y,k(y)),co(a1,y,k(y)),co(a1,y1,k(y1)),co(a,y1,k(y1))])}
    men([[X0,up-1,fr],[X1,up-1,fr],[X1,up,fr-1],[X0,up,fr-1]],[0,.75,.66],co(X0,up,1.12));
    for(let a=X0;a<X1;a+=S)for(let z=fr-1;z>-DFUKA*1.5&&z>fr-DFUKA-3-(t===DANSU-1?DFUKA*1.5:0);z-=S){const a1=Math.min(a+S,X1),z1=z-S;men([[a,up,z],[a1,up,z],[a1,up,z1],[a,up,z1]],[(h1(a,z,s)-.5)*.07,1,(h1(z,a,s)-.5)*.07],[co(a,z,1),co(a1,z,1),co(a1,z1,1),co(a,z1,1)])}
    for(const[q,n]of[[X0,-1],[X1,1]])men([[q,t*DTAKA,fr],[q,up,fr],[q,up,fr-DFUKA*2],[q,t*DTAKA,fr-DFUKA*2]],[n,0,0],co(q,3,.8));x+=w}}})};
const DANSU=4,DTAKA=14,DFUKA=13,DHABA=236;
/* 並び：画面の広さとカメラから、置く場所を決める。k＝組の名 */
export function narabe({w,h,sp,cam:[cx,hy,f],Z,BIT},k=KUMI){
 const kaku=(s,n,x0=0)=>{const D=DATA[n],l=[];let x=x0,p='';for(const c of s){if(c===' '){x+=Math.round(D.em*.27);p='';continue}const g=JI[n][c];x+=D.k[p+c]||0;l.push({c,n,w:g.w,h:g.h,x:x+g.ox});x+=g.ad;p=c}const a=l[0].x,b=l.at(-1).x+l.at(-1).w,W=b-a;for(const q of l)q.x-=a+W/2;return[l,W]};
 const o={ji:[],mono:[]};
 /* 碧の足もと Ya と、字の足もとの下限 Yj：碧の頭の上に、小さなボタンの分（58px）を必ずあける */
 const Ya=h*(sp?.925:.978),Yj=Math.min(h*(sp?.775:.795),Ya-(Ya-hy)*.2165-58);
 if(!sp){const[l,W]=kaku('Hello world!',k),D=Math.max(f*BIT*W/(w*.775),f*1.6/(Yj-hy)),z=Z-D,R=D*3.6;
  for(const q of l){const a=(q.x+q.w/2)*BIT/R;o.ji.push({...q,px:R*Math.sin(a),py:0,pz:z+R*(1-Math.cos(a)),yaw:-a})}o.D=D;o.z=z}
 else{const s=k+'s',t=k+'h',[a,Wa]=kaku('world!',s),[b,Wb]=kaku('Hello',t),D=Math.max(f*BIT*Wa/(w*.90),f*1.6/(Yj-hy)),z=Z-D;
  const zd=z-(DFUKA*(DANSU-1)+14)*BIT,zh=zd-9*BIT;for(const q of a)o.ji.push({...q,px:(q.x+q.w/2)*BIT,py:0,pz:z,yaw:0});for(const q of b)o.ji.push({...q,px:(q.x+q.w/2)*BIT,py:DANSU*DTAKA*BIT,pz:zh,yaw:0});
  o.ji=[...o.ji.slice(6),...o.ji.slice(0,6)];o.mono.push(['mj_dan',gyo(0,0,zd,0,0,0,BIT*G8)]);o.D=D;o.z=z}
 /* 碧の場所：手前、まん中からすこし右。Y＝足もとの画面の高さ */
 {const Y=Ya,D=f*1.6/(Y-hy),X=w*(sp?.60:.545);o.aoi={x:(X-cx)*D/f,z:Z-D,X,Y,takasa:f*.303/D};o.botan={X,Y:Y-o.aoi.takasa-(sp?14:12)}}
 return new Moji(o,BIT,w,h,[cx,hy,f],Z)}
const TATSU=.62,OKURE=.05;/* 一文字が立つ秒・次の字までの秒。12 文字で 1.17 秒 */
class Moji{constructor(o,b,w,h,cam,Z){Object.assign(this,o);this.b=b;this.W=w;this.H=h;this.cam=cam;this.Z=Z;this.t0=null;this.hop=-9e9;this.maru=null}
 /* 立ち上がりの始まり。何も言わなければ、はじめて描いた時から */
 hajime(t=performance.now()){this.t0=t}
 step(){this.t0??=performance.now()}
 tate(i){return yasumu?1:clamp(((performance.now()-this.t0)/1000-i*OKURE)/TATSU,0,1)}
 /* 話しかけた時：手前（碧）から奥へ、小さく弾む */
 hane(i){const q=this.ji[i],d=Math.hypot(q.px-this.aoi.x,q.pz-this.aoi.z),d0=this.d0??=Math.min(...this.ji.map(q=>Math.hypot(q.px-this.aoi.x,q.pz-this.aoi.z))),u=((performance.now()-this.hop)/1000-(d-d0)*.17)/.46;return u>0&&u<1&&!yasumu?Math.sin(u*Math.PI)*(1-u*.35)*4.2*this.b:0}
 oku(i){const q=this.ji[i],b=this.b,e=1-Math.pow(1-this.tate(i),3),s=q.w/2;const m=gyo(q.px,q.py+this.hane(i),q.pz,-(1-e)*1.45,q.yaw,0,b*G8);for(const k of[3,7,11])m[k]-=m[k-3]*s/G8;return m}
 katati(){if(this.t0==null)this.step();const o=this.mono.map(q=>[...q]);this.ji.forEach((q,i)=>{if(this.tate(i)>0)o.push(['mj_'+q.n+q.c,this.oku(i)])});return o}
 /* 子を字の上に。n＝何番目の字（0＝H … 10＝!）。x,y＝字の左下からの粒、z＝前へ */
 basho(n,x,y,z=0){const q=this.ji[n],b=this.b,c=Math.cos(q.yaw),s=Math.sin(q.yaw),X=(x-q.w/2)*b,Z=z*b;return[q.px+X*c+Z*s,q.py+y*b,q.pz-X*s+Z*c,q.yaw]}
 /* 乗せる：字が立ってから、すっと現れ、字と一緒に弾む */
 noru(ko,n){const f=ko.katati.bind(ko),y0=ko.y||0;ko.katati=()=>{const u=yasumu?1:clamp(((performance.now()-this.t0)/1000-n*OKURE-TATSU*.8)/.3,0,1);if(u<=0)return[];ko.y=y0+this.hane(n)+(1-u)*(1-u)*6*this.b;const r=f();ko.y=y0;return r};return ko}
 suwaru(){return suwari(this.ji)}
 /* 一文字ずつの、画面の枠（__ji のかわり） */
 waku(){const[c,Y,f]=this.cam;return this.ji.map((q,n)=>{const P=(x,y)=>{const p=this.basho(n,x,y),D=this.Z-p[2];return[c+f*p[0]/D,Y+f*(1.6-p[1])/D]},a=P(0,q.h),b=P(q.w,0);return{left:a[0],right:b[0],top:a[1],bottom:b[1]}})}
 /* 足もとの、やわらかい接地の影。描いた絵の下に敷く（d.ato に渡す） */
 kage(d){const x=d.x,r=d.r,[c,Y,f]=this.cam,b=this.b;if(!this.maru){const m=this.maru=document.createElement('canvas');m.width=m.height=64;const g=m.getContext('2d'),q=g.createRadialGradient(32,32,0,32,32,32);for(let i=0;i<=8;i++){const u=i/8;q.addColorStop(u,`rgba(14,17,26,${(Math.pow(1-u*u,2.2)).toFixed(3)})`)}g.fillStyle=q;g.fillRect(0,0,64,64)}
  x.save();x.globalCompositeOperation='destination-over';this.ji.forEach((q,n)=>{const a=this.tate(n)*(1-this.hane(n)/b*.09);if(a<=0||q.py>0)return;const g=JI[q.n][q.c];for(const[s,e]of(q.ashi||=ashi(g))){const p=this.basho(n,(s+e)/2,0,1),D=this.Z-p[2],X=c+f*p[0]/D,y=Y+f*1.6/D,k=f*b/D,W=(e-s)/2+7,H=9*1.6/D*1.5+2.2;x.globalAlpha=.62*a;x.drawImage(this.maru,(X-W*k)*r,(y-H*k)*r,W*2*k*r,H*2*k*r);x.globalAlpha=.5*a;x.drawImage(this.maru,(X-(W-4)*k)*r,(y-1.8*k)*r,(W-4)*2*k*r,3.6*k*r)}});x.restore()}}
/* 地面にふれている所 */
const ashi=g=>{const l=[];let s=-1;for(let x=0;x<=g.w;x++){const a=x<g.w&&(g.aru(x,0)||g.aru(x,1));if(a&&s<0)s=x;if(!a&&s>=0){l.push([s,x]);s=-1}}return l};
/* 腰かけられる平ら：上に何もない、幅 8 粒より広い所（段の差は一粒まで） */
export const suwari=ji=>ji.flatMap((q,n)=>{const g=JI[q.n][q.c],T=[];for(let x=0;x<g.w;x++){let y=g.h-1;while(y>=0&&!g.aru(x,y))y--;T.push(y+1)}const o=[];let s=0;for(let x=1;x<=g.w;x++){let lo=1e9,hi=0;for(let i=s;i<=x&&i<g.w;i++){lo=Math.min(lo,T[i]);hi=Math.max(hi,T[i])}if(x===g.w||hi-lo>1){if(x-s>=8&&T[s]>0)o.push({n,c:q.c,x:+((s+x)/2).toFixed(1),y:Math.max(...T.slice(s,x)),haba:x-s});s=x}}return o});
