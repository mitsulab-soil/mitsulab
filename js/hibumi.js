/* © mitsulab. 環世界宣言を刻んだ、積み石の碑。こびっとと同じ粒で組む。
   段落ひとつが、石ひとつ。文の長さに合わせて石を切り、みじかい段のわきには、こびっとの居場所をあける。
   石の画は大きさが決まった時に一度だけ描く。動くのは、こびっとだけ（kobito.js の __KB）。文は本物の文字のまま、石の上にある */
(()=>{const hi=document.querySelector('.hi');if(!hi)return;
const SP=matchMedia('(max-width:760px)'),cv=document.createElement('canvas');cv.className='hi_c';cv.setAttribute('aria-hidden','true');hi.prepend(cv);
const h1=(x,y,z=0)=>{const s=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-Math.floor(s)},nami=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g);return(h1(i,j)*(1-u)+h1(i+1,j)*u)*(1-v)+(h1(i,j+1)*(1-u)+h1(i+1,j+1)*u)*v},cl=(v,a,b)=>Math.min(b,Math.max(a,v));
const FU=16,OX=.20,OY=.36;/* 石の厚み（粒）と、奥へのずれ */
let W=0,H=0,g=4,X0=0,Y0=0,DAN=[],DAI=null,seki=null;
/* 文の場所を測り、石の形を決める（単位は粒） */
const hakaru=()=>{const r0=hi.getBoundingClientRect(),sp=SP.matches;g=sp?3:4;const K=[hi.querySelector('header'),...hi.querySelectorAll('.bun>p')],mg=sp?4:14,ue=(sp?30:32),shita=(sp?52:58);
 W=Math.ceil(r0.width/g)+(sp?0:46);X0=sp?0:-12;Y0=-ue;H=Math.ceil(r0.height/g)+ue+shita;
 const k0=hi.querySelector('.bun').getBoundingClientRect(),cl0=Math.round((k0.left-r0.left)/g)-X0,cr0=Math.round((k0.right-r0.left)/g)-X0;
 DAN=K.map((e,i)=>{const r=e.getBoundingClientRect(),R=[],w=document.createTreeWalker(e,4);while(w.nextNode()){const q=document.createRange();q.selectNodeContents(w.currentNode);R.push(...[...q.getClientRects()].filter(a=>a.width>1))}const l=Math.min(...R.map(a=>a.left)),m=Math.max(...R.map(a=>a.right));
  return{e,i,t:Math.round((r.top-r0.top)/g)-Y0,b:Math.round((r.bottom-r0.top)/g)-Y0,tl:Math.round((l-r0.left)/g)-X0,tr:Math.round((m-r0.left)/g)-X0}});
 for(const d of DAN){const j=n=>Math.round((h1(d.i,n)-.3)*(sp?2:13));d.L=cl0-mg-j(3);d.R=cr0+mg+j(7);if(sp){d.L=Math.max(1,d.L);d.R=Math.min(W-5,d.R)}d.ana=[]}
 const n=DAN.length,pad=sp?4:11,mawari=sp?4:9,semai=sp?13:24;
 /* いちばん上は、組みかけ。右へ段々に下がる */
 {const[a,b,c]=DAN;a.R=Math.min(a.tr+pad+(sp?0:6),b.R);b.R=Math.min(b.tr+pad+(sp?0:4),c.R);if(b.R-a.R<semai)b.R=c.R}
 for(const d of DAN)d.R=Math.min(d.R,W-(sp?5:8));
 /* 足もとの台石 */
 {const d=DAN.at(-1);DAI={i:n,t:d.b,b:d.b+(sp?24:25),L:Math.max(1,Math.min(...DAN.map(d=>d.L))-(sp?1:5)),R:Math.min(W-(sp?4:7),Math.max(...DAN.map(d=>d.R))+(sp?1:2)),tl:1e4,tr:0,ana:[]}}
 /* みじかい段：文のわきをあけて、はしに柱を一本のこす */
 for(let i=2;i<n;i++){const d=DAN[i];if(i<n-1&&![3,8,9,11].includes(i)&&i!==n-1)continue;const a=d.R-mawari-(d.tr+pad),b=(d.tl-pad)-(d.L+mawari);if(a>=semai)d.ana.push([d.tr+pad,d.R-mawari,1]);if(b>=semai)d.ana.push([d.L+mawari,d.tl-pad,-1])}
 return{cl0,cr0}};
const egaku=()=>{hi.style.setProperty('--g',(SP.matches?3:4)+'px');const{cl0,cr0}=hakaru(),sp=SP.matches,n=W*H,M=new Uint8Array(n),T=new Float32Array(n),at=(x,y)=>x<0||y<0||x>=W||y>=H?0:M[y*W+x],ht=(x,y)=>at(x,y)?T[y*W+x]:-6;
 const yuka=DAI.b;
 for(const d of[...DAN,DAI]){for(let y=d.t;y<d.b;y++)for(let x=d.L;x<d.R;x++){if(d.ana.some(([a,b])=>x>=a&&x<b&&y>=d.t+(sp?3:5)&&y<d.b-(sp?2:3)))continue;
   /* 文のある所は磨いた面。まわりは、八粒ずつの粗い積み石 */
   const mg=sp?3:5,me=x>=d.tl-mg&&x<Math.max(d.tr+mg,d.tl)&&y>d.t+2&&y<d.b-3,sx=(d.i*5)%8,bx=Math.floor((x+sx)/8),by=Math.floor((y-d.t)/8),fx=(x+sx)%8,fy=(y-d.t)%8,yo=h1(bx,by,d.i);
   let t=me?1:Math.floor(yo*2.6);if(!me&&(fx===0||fy===0))t-=1;if(y===d.t||y===d.b-1)t=Math.min(t,0);
   /* かどの欠け */
   const kx=Math.min(x-d.L,d.R-1-x),ky=Math.min(y-d.t,d.b-1-y);if(kx+ky<(h1(d.i,x<cl0?1:2,y<d.t+9?3:4)*3.2|0))continue;if(kx===0&&h1(d.i,y>>1,5)>.86)continue;
   M[y*W+x]=1;T[y*W+x]=t}}
 /* 積みかけの石 */
 const oku=(x,y,w,h)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)if((i%(w-1)||j%(h-1))&&y-1-j>=0){M[(y-1-j)*W+x+i]=1;T[(y-1-j)*W+x+i]=i===0||j===0||i===w-1||j===h-1?0:1}};
 const a=DAN[0],c=DAN[1];if(!sp){oku(a.L+2,a.t,12,8);oku(a.L+4,a.t-8,8,8);oku(c.R-9,c.t,8,8)}else{oku(a.L+2,a.t,9,8)}
 {const d=DAI;oku(d.R+(sp?-9:3),yuka+(sp?9:2),8,8);if(!sp)oku(d.R+12,yuka+5,9,8)}
 const dpr=Math.min(2,devicePixelRatio||1),px=W*g,py=H*g;cv.width=px*dpr;cv.height=py*dpr;cv.style.cssText=`left:${X0*g}px;top:${Y0*g}px;width:${px}px;height:${py}px`;const x=cv.getContext('2d');x.scale(dpr,dpr);
 /* 草の生えた所 */
 const KU=[[86,122,58],[112,148,72],[68,100,50]],kusa=new Map;for(let X=0;X<W;X++)for(let Y=DAN[0].t;Y<H;Y++)if(at(X,Y)&&!at(X,Y-1)&&nami(X*.09+3,Y*.31)>.66){const k=1+(h1(X,Y,2)*4|0);for(let j=0;j<k;j++)kusa.set((Y+j)*W+X,KU[h1(X,Y+j)*3|0])}
 const iro=(X,Y,k=1,k2)=>{const u=k2?0:kusa.get(Y*W+X);if(u)return u.map(v=>v*k*(.95+.1*h1(X,Y)));const s=k*(.955+.05*h1(X,Y))*(.93+.11*nami(X*.05,Y*.05)),d=nami(X*.031+7,Y*.04+2);return[240*s,222*s*(1-.02*d),188*s*(1-.07*d)]},css=c=>`rgb(${c.map(v=>cl(v,0,255)|0).join()})`;
 /* 地面の影：左奥へ */
 {const d=DAI,y=yuka*g,l=(d.L-26)*g,r=(d.R+14)*g,m=(l+r)/2;x.save();x.translate(m,y);x.scale(1,.055);const q=x.createRadialGradient(0,0,0,0,0,(r-l)/2);q.addColorStop(0,'rgba(12,16,28,.78)');q.addColorStop(.72,'rgba(12,16,28,.55)');q.addColorStop(1,'rgba(12,16,28,0)');x.fillStyle=q;x.beginPath();x.arc(0,0,(r-l)/2,0,7);x.fill();x.restore()}
 /* 奥の面（上と右）。奥から手前へ */
 const S=[];for(let Y=0;Y<H;Y++)for(let X=0;X<W;X++)if(at(X,Y)){if(!at(X,Y-1)){let o=0;for(let j=2;j<70;j++)if(at(X,Y-j)){o=1;break}S.push([X,Y,0,o])}if(!at(X+1,Y)){let o=0;for(let j=1;j<60;j++)if(at(X+1+j,Y)){o=1;break}S.push([X,Y,1,o])}}
 for(let z=FU-1;z>=0;z--)for(const[X,Y,m,o]of S){const ux=z*OX*g,uy=-z*OY*g,k=m?(o?.52:.80)*(1-.012*z):(o?.64-.012*z:1.08);x.fillStyle=css(m?iro(X-z,Y,k,1):iro(X,Y,k*(.97+.05*h1(X,z,Y))));x.beginPath();if(m){const a=(X+1)*g+ux,b=Y*g+uy;x.moveTo(a-.3,b);x.lineTo(a+OX*g+.3,b-OY*g);x.lineTo(a+OX*g+.3,b-OY*g+g+.4);x.lineTo(a-.3,b+g+.4)}else{const a=X*g+ux,b=Y*g+uy;x.moveTo(a-.2,b+.4);x.lineTo(a+g+.4,b+.4);x.lineTo(a+g+OX*g+.4,b-OY*g);x.lineTo(a+OX*g-.2,b-OY*g)}x.fill()}
 /* 正面 */
 const o=document.createElement('canvas');o.width=W;o.height=H;const p=o.getContext('2d'),im=p.createImageData(W,H);
 for(let Y=0;Y<H;Y++)for(let X=0;X<W;X++){if(!at(X,Y))continue;const t=ht(X,Y),r=ht(X+1,Y),u=ht(X,Y-1),l=ht(X-1,Y),s=ht(X,Y+1);let k=.93;k+=(r<t?.055:r>t?-.10:0)+(u<t?.075:u>t?-.10:0)-(l<t?.05:0)-(s<t?.10:0);
  const c=iro(X,Y,k),q=(Y*W+X)*4;im.data[q]=c[0];im.data[q+1]=c[1];im.data[q+2]=c[2];im.data[q+3]=255}
 p.putImageData(im,0,0);x.imageSmoothingEnabled=false;x.drawImage(o,0,0,px,py);
 /* 参道の木の影が、石の上にも落ちる */
 const f=g*2.2,kw=Math.ceil(px/f),kh=Math.ceil(py/f),w=document.createElement('canvas');w.width=kw;w.height=kh;const e=w.getContext('2d');e.lineCap='round';e.strokeStyle='#1d2438';let sd=5;const R=()=>h1(sd++,3);
 const eda=(X,Y,an,le,hu,n)=>{const nx=X+Math.cos(an)*le,ny=Y+Math.sin(an)*le;e.lineWidth=hu;e.beginPath();e.moveTo(X,Y);e.quadraticCurveTo((X+nx)/2+(R()-.5)*le*.3,(Y+ny)/2+(R()-.5)*le*.3,nx,ny);e.stroke();if(n>0)for(let i=0;i<(R()>.4?3:2);i++)eda(nx,ny,an+(R()-.5)*1.5,le*(.62+.25*R()),hu*.62,n-1)};
 const ko=Math.max(2,Math.round(kh/(kw*.62)));for(let i=0;i<ko;i++)eda(kw*(1.06+.1*R()),kh*(i+.75)/ko,Math.PI*(1.10+.12*R()),kw*.30,sp?7:12,5);
 x.save();x.globalCompositeOperation='source-atop';x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.globalAlpha=.078;for(const[a,b]of[[0,0],[f*.7,0],[-f*.7,0],[0,f*.7],[0,-f*.7]])x.drawImage(w,a,b,kw*f,kh*f);
 const q=x.createLinearGradient(0,0,px,0);x.globalAlpha=1;q.addColorStop(0,'rgba(34,40,62,.20)');q.addColorStop(1,'rgba(255,226,170,.05)');x.fillStyle=q;x.fillRect(0,0,px,py);x.restore();
 seki={yuka,cl0,cr0};hi.classList.add('dekita_')};
/* ── こびっとたち。置き場ごとに小さな台をひとつ。見えている間だけ動く */
const kake=(a,b)=>{const o=new Float32Array(12);for(let r=0;r<3;r++){const p=a[r*4],q=a[r*4+1],s=a[r*4+2];for(let c=0;c<4;c++)o[r*4+c]=p*b[c]+q*b[4+c]+s*b[8+c];o[r*4+3]+=a[r*4+3]}return o};
const ie=[];
const sumu=()=>{const Q=window.__KB;if(!Q||ie.length)return;const{dai,Hito,Tobu,Mono,BIT:u}=Q,Z=6,era=(...l)=>l.find(k=>Q.aru(k))||'mimi';
 /* 場所 P()＝粒で [左, 床, 幅, 高さ, 床の下]、L(w)＝出る者。x は粒、z は手前へ粒 */
 const oku=(P,L)=>{const w=document.createElement('div');w.className='hi_k';hi.append(w);const o={w,P};ie.push(o);
  o.oku=()=>{const p=P();w.style.display=p?'':'none';if(!p)return;const[x,y,a,h,s]=p;w.style.cssText=`left:${(x+X0)*g}px;top:${(y+Y0-h)*g}px;width:${a*g}px;height:${(h+s)*g}px`};o.oku();
  dai(w,'left:0;top:0;width:100%;height:100%',(W,H)=>{const f=g*Z/u,p=P()||[0,0,40,30,4],e=OY*Z;return{cam:[W/2,H-p[4]*g-f*e/Z,f,e],Z:0,al:.62,ex:.98,mi:1,hiro:.02,L:p?L(p[2],p):[]}})};
 const H=(k,x,z,dan,o={})=>{const q=a=>[a[0]*u,-Z+a[1]*u];dan=dan.map(d=>d.f?{...d,to:q(d.f)}:d);dan[0].p=q([x,z]);const h=new Hito(k,u,dan,{...o,y:(o.y||0)*u});
  if(o.mochi){const b=h.katati.bind(h);h.katati=()=>{const l=b(),m=l.find(p=>p[0]==='n_'+k+'_armR')?.[1];if(m)l.push([o.mochi,kake(m,[1,0,0,-4.5,0,1,0,3,0,0,1,1.5])]);return l}}return h};
 const ishi=(x,z,y=0,r=0)=>new Mono('tsumiki',0,()=>[x*u,y*u,-Z+z*u,0,r,0,u]);
 /* 二人で石を運び、置いて、また取りにいく */
 const hakobi=(ka,kb,x0,x1,z)=>{const v=17*u,T=(x1-x0)/17,R=Math.PI/2,t1=1.2+T,t2=t1+2.6,t3=t2+T,mk=(k,s)=>H(k,x0+s,z,[{t:0,a:'mochiage',yaw:R*.7},{t:1.2,f:[x1+s,z],v,a:'hakobu',ato:'mochiage'},{t:t1,a:'mochiage',yaw:.2},{t:t2,f:[x0+s,z],v,a:'hakobu',ato:'mochiage',ma:t3-t2+.6}]),a=mk(ka,-6.5),b=mk(kb,6.5);
  return[a,b,new Mono('tsumiki',0,()=>[(a.x+b.x)/2,(22.5+.5*Math.sin((a.tt||0)*9))*u,(a.z+b.z)/2,0,.0,0,u])]};
 const D=i=>DAN[i],na=DAN.length,sp=()=>SP.matches,ana=(i,s)=>()=>{const d=D(i<0?na+i:i),q=d.ana.find(a=>a[2]===s);return q&&[q[0],d.b-(sp()?2:3),q[1]-q[0]+1,d.b-d.t-(sp()?5:8),2]};
 /* いちばん上：ふちに腰かける子と、合図をする子 */
 oku(()=>{const d=D(0);return[d.L-2,d.t,d.R-d.L+6,40,12]},w=>[H('mimi',w*.30,-1.2,[{t:0,a:'ashibura',yaw:.05,ma:9}]),H(era('konomi','ame'),sp()?-w*.06:-w*.10,-4,[{t:0,a:'aizu',yaw:.9},{t:4,a:'tatsu',yaw:1.1},{t:7,a:'tefuri',yaw:.2},{t:9.5,a:'tatsu',yaw:1,ma:3}])]);
 /* 一段おりた所：二人が石を運ぶ */
 oku(()=>{const a=D(0),d=D(1);return d.R-a.R>13?[a.R,d.t,d.R-a.R+4,42,10]:null},w=>w>34?hakobi(era('megane','nae'),era('gen','mimi'),-w/2+15,w/2-20,-6):[H(era('megane','nae'),0,-4,[{t:0,a:'tefuri',yaw:0},{t:3,a:'tatsu',yaw:-.4,ma:4}])]);
 /* もう一段おりた所：本を読む子と、犬 */
 oku(()=>{const a=D(1),d=D(2);return d.R-a.R>13?[a.R,d.t,d.R-a.R+4,40,12]:null},w=>[H(era('tsugi','nae'),w>40?-w*.20:-2,-1.5,[{t:0,a:'yomu',yaw:-.12,ma:12}],{hon:1}),...(w>40?[H('inu',w*.17,-5,[{t:0,a:'suwaru',yaw:-.6},{t:7,a:'tefuri',yaw:-.3},{t:10,a:'suwaru',yaw:-.5,ma:4}])]:[])]);
 /* 荘子の段：夢を見ている子と、蝶 */
 oku(ana(3,1),(w,p)=>[H(era('mayu','mimi'),w>50?-w*.12:0,-6,[{t:0,a:'neru',yaw:.25,ma:20}]),new Tobu(era('chou','hachi'),u,[[-.26,.58,.1],[.05,.70,-.1],[.30,.60,0],[.06,.50,.12]].map(([x,y,z])=>[x*w*u,y*p[3]*u,Z+z]),9)]);
 oku(ana(8,1),w=>[H('mimi',0,-6,[{t:0,a:'bonyari',yaw:-.5},{t:6,a:'tatsu',yaw:-.9,ma:4}])]);
 oku(ana(9,-1),w=>[sp()?H('aoi',0,-7,[{t:0,a:'suwaru',yaw:.35},{t:7,a:'tatsu',yaw:.5},{t:10,a:'suwaru',yaw:.35,ma:3}]):H('aoi',-2,-6,[{t:0,a:'tenohira',yaw:.5},{t:5,a:'tatsu',yaw:.9},{t:8,a:'aizu',yaw:.6,ma:4}])]);
 oku(ana(9,1),w=>[H(era('kaeru','koumori'),0,-5,[{t:0,a:'suwaru',yaw:-.6},{t:5,a:'tobu',yaw:-.4},{t:6.6,a:'suwaru',yaw:-.6,ma:4}])]);
 oku(ana(-1,-1),(w,p)=>[H(era('akari','nae'),-w*.22,-5,[{t:0,a:'tatsu',yaw:.7},{t:5,a:'tefuri',yaw:.2},{t:8,a:'tatsu',yaw:.8,ma:4}]),...(w>60?[H(era('tane','ame'),w*.18,-6,[{t:0,a:'suwaru',yaw:.6},{t:6,a:'tefuri',yaw:.3},{t:9,a:'suwaru',yaw:.6,ma:4}])]:[])]);
 /* 足もと：見上げる子、磨く子、石を押す子、犬 */
 oku(()=>{const d=DAI;return[d.L-(sp()?1:12),d.b+4,d.R-d.L+(sp()?4:26),42,sp()?22:22]},w=>{const s=sp(),L=[H(era('shizuku','mimi'),s?-w*.10:-w*.20,s?-4:4,[{t:0,a:'bonyari',yaw:Math.PI*.96},{t:6,a:'tatsu',yaw:Math.PI*.9},{t:8,a:'bonyari',yaw:Math.PI,ma:6}]),H(era('ame'),s?w*.06:-w*.12,s?0:9,[{t:0,a:'tatsu',yaw:Math.PI*1.05},{t:5,a:'aizu',yaw:Math.PI*.92},{t:9,a:'tatsu',yaw:Math.PI*1.1,ma:4}]),
   H(era('toki','nae'),s?-w*.36:-w*.40,s?-8:-3,[{t:0,a:'nuru',yaw:Math.PI*.98,ma:10}],{mochi:'hake'}),H('inu',s?w*.24:w*.12,s?6:12,[{t:0,a:'suwaru',yaw:-.5},{t:6,a:'tefuri',yaw:-.3},{t:9,a:'suwaru',yaw:-.6,ma:4}])];
   if(!s){const p=H(era('uro','megane'),w*.42,10,[{t:0,f:[w*.27,10],v:5*u,a:'osu',ato:'tatsu'},{t:w*.15/5+2,a:'tefuri',yaw:0},{t:w*.15/5+4.5,f:[w*.42,10],v:14*u,a:'aruku',ato:'tatsu',ma:6}]);let bx=null;L.push(p,new Mono('tsumiki',0,t=>{const T=w*.15/5+4.5;if(bx===null||p.ko&&p.i===0&&p.x/u-10<bx)bx=p.x/u-10.5;if(p.i===2&&Math.abs(p.x/u-w*.42)<1)bx=w*.42-10.5;return[bx*u,0,-Z+10*u,0,0,0,u]}))}return L})};
let t=0,w0=0,h0=0;const nao=()=>{const r=hi.getBoundingClientRect();if(Math.abs(r.width-w0)<1&&Math.abs(r.height-h0)<2)return;w0=r.width;h0=r.height;egaku();ie.forEach(o=>o.oku())};
const go=async()=>{try{await Promise.race([document.fonts.ready,new Promise(f=>setTimeout(f,2500))])}catch{}nao();new ResizeObserver(()=>{clearTimeout(t);t=setTimeout(nao,120)}).observe(hi);
 const s=()=>new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();sumu()}},{rootMargin:'900px'}).observe(hi);window.__KB?s():addEventListener('kobito',s,{once:true})};go()})();
