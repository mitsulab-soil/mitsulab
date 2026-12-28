/* © mitsulab. こびっとの形の表（2026-12-28 夜・V28）。どの子も、小物も、粒の一辺は 1。体の大きさの違いは粒の数だけで出す。
   まん中の列は x=0。nk＝骨の種類・付け根　moto＝体を借りる子　iro＝塗りかえ　kata＝部位ごとの粒 */
const ME='1e2a30',HO='f09c84';
export class Tsubu{constructor(){this.m=new Map}
 k(x,y,z){return x+','+y+','+z}
 o(x,y,z,c){c=typeof c==='function'?c(x,y,z):c;c?this.m.set(this.k(x,y,z),c):c===0&&this.m.delete(this.k(x,y,z))}
 b(x,y,z,w,h,d,c){for(let i=0;i<w;i++)for(let j=0;j<h;j++)for(let l=0;l<d;l++)this.o(x+i,y+j,z+l,c);return this}
 s(x,y,z,w,h,d,c){return this.b(x,y,z,w,h,d,c).b(-(x+w-1),y,z,w,h,d,c)}
 /* かどを落とした箱。n＝いくつの面のはしが重なる所を落とすか（2＝ふち・3＝かどだけ） */
 rb(x,y,z,w,h,d,c,n=2){const f=typeof c==='function'?c:()=>c;return this.b(x,y,z,w,h,d,(a,b,e)=>(a===x||a===x+w-1)+(b===y||b===y+h-1)+(e===z||e===z+d-1)>=n?undefined:f(a,b,e))}
 /* 字の並びで面を置く：f(列,行)＝粒の場所 */
 ji(L,P,f){L.forEach((r,j)=>[...r].forEach((ch,i)=>{if(P[ch])this.o(...f(i,j),P[ch])}));return this}
 /* 顔：いちばん手前の粒を塗る */
 f(x,y,w,h,c){for(let i=0;i<w;i++)for(let j=0;j<h;j++)for(let z=24;z>-24;z--)if(this.m.has(this.k(x+i,y+j,z))){this.o(x+i,y+j,z,c);break}return this}
 fs(x,y,w,h,c){return this.f(x,y,w,h,c).f(-(x+w-1),y,w,h,c)}}
const mura=(...c)=>(x,y,z)=>c[(((x+31)*73856093^(y+31)*19349663^(z+31)*83492791)>>>0)%97%c.length];
const AK='c98a4e',AU='bd7c43',SH='f4e8d6';
const KI='eab244',KG='4a3426',KA='f3cb6e',KE=mura('c98f3c','d9a652','c98f3c','be8534');
const BC='b0948a',KC='cdb2a6',HC='efe0d4',MA='d9b3a6',HN='9a786e';
const HANE=['.wwwe..','wwwwwe.','.wwwwwe','..wwwe.','.wwwe..','..ee...'],HP={w:'eef3f2',e:'b4c4ca'};
const TSUBASA=['..hhh....','hhmhmhh..','mmmhmmmh.','mmmhmmmmh','mmmhmm.mh','.mmhm...h','..mh....h'],TP={h:HN,m:MA};
export const SHU={
 ame:{moto:'nae',nk:0,iro:{kami:()=>'4a3a2e',fuku:'e7b737',eri:'d29f28',ashi:y=>y<2?'4d8791':'5f5a52',keshi:1},kata:{
  head:t=>t.rb(-6,7,-5,13,9,9,(x,y,z)=>z===3&&Math.abs(x)<6&&y<14?undefined:'edc046').b(-5,16,-4,11,1,7,'edc046').b(-5,14,4,11,2,2,'edc046').s(6,7,4,1,7,1,'edc046').b(-4,13,5,9,1,2,'d9a52c').b(0,17,-1,1,2,1,'d9a52c')}},
 /* 柴犬：巻き尾、まゆ・頬・胸・腹・足先の白 */
 inu:{nk:{kind:'yotsu',hy:8,L:3,pv:{legFL:[-2,3,2],legFR:[3,3,2],legBL:[-2,3,-4],legBR:[3,3,-4],body:[.5,3,-1],head:[.5,8,2],tail:[.5,8,-5]}},kata:{
  legFL:t=>t.b(-3,0,1,2,3,2,(x,y)=>y<2?SH:AK),legFR:t=>t.b(2,0,1,2,3,2,(x,y)=>y<2?SH:AK),legBL:t=>t.b(-3,0,-5,2,3,2,(x,y)=>y<1?SH:AK),legBR:t=>t.b(2,0,-5,2,3,2,(x,y)=>y<1?SH:AK),
  body:t=>t.rb(-3,3,-6,7,6,9,(x,y,z)=>y===3||z>=1&&y<7&&(z===2||Math.abs(x)<3)?SH:y===8?AU:AK),
  head:t=>t.rb(-4,8,1,9,7,7,(x,y,z)=>z>=4&&(y<=9||Math.abs(x)>=3&&y<=10)?SH:y===14?AU:AK).b(-1,9,8,3,2,1,SH).b(0,10,9,1,1,1,'3a2a22').o_(0,9,8,'8a6650')
   .s(2,15,3,3,1,2,AK).s(3,16,3,2,1,2,AK).s(4,17,3,1,1,2,AK).fs(3,15,1,1,'e6b894').fs(3,16,1,1,'e6b894').fs(2,11,1,2,ME).fs(2,14,1,1,SH).fs(3,10,1,1,HO),
  tail:t=>{for(const x of[-1,0,1])t.ji(['.aaa.','aassa','as.sa','aa...','.aa..'],{a:AK,s:SH},(i,j)=>[x,12-j,-9+i]);return t.b(-1,12,-8,3,1,3,AU)}}},
 /* ミツバチ：頭・胸・しまの腹、四枚の羽、六本の脚、花粉のだんご */
 hachi:{nk:{kind:'tori',hy:4,L:2,fly:1,hane:[20,30,95],pv:{legL:[-.5,2,0],legR:[1.5,2,0],wingL:[-.5,7,-1],wingR:[1.5,7,-1],body:[.5,2,0],head:[.5,4,2]}},kata:{
  legL:t=>t.b(-2,0,1,1,2,1,KG).b(-2,0,-1,1,2,1,KG).b(-2,0,-3,1,2,1,KG).b(-3,1,-3,1,1,1,'f2b13c'),legR:t=>t.b(2,0,1,1,2,1,KG).b(2,0,-1,1,2,1,KG).b(2,0,-3,1,2,1,KG).b(3,1,-3,1,1,1,'f2b13c'),
  body:t=>{t.rb(-2,2,-1,5,5,3,KE);for(let z=-2;z>-7;z--){const r=z===-6?1:2;t.b(-r,4-r,z,r*2+1,r*2+1,1,(x,y)=>r===2&&Math.abs(x)===2&&Math.abs(y-4)===2?undefined:z%2?KG:KI)}return t.b(0,4,-7,1,1,1,KG)},
  head:t=>t.rb(-3,3,2,7,6,4,(x,y,z)=>z===5?KA:KE(x,y,z)).b(0,4,6,1,1,1,'dcae55').s(1,9,4,1,2,1,KG).s(2,11,5,1,1,1,KG).fs(2,5,1,2,ME).fs(3,4,1,1,HO).fs(2,3,1,1,KA),
  wingR:t=>t.ji(HANE,HP,(i,j)=>[1+i,7,-j]),wingL:t=>t.ji(HANE,HP,(i,j)=>[-1-i,7,-j])}},
 /* コウモリ：大きな耳、腕と長い指の骨に張った膜 */
 koumori:{nk:{kind:'tori',hy:6,L:2,fly:1,pv:{legL:[-.5,1,0],legR:[1.5,1,0],wingL:[-1.5,5,-.5],wingR:[2.5,5,-.5],body:[.5,1,0],head:[.5,6,0]}},kata:{
  legL:t=>t.b(-1,0,0,1,1,3,'5a4540'),legR:t=>t.b(1,0,0,1,1,3,'5a4540'),
  body:t=>t.rb(-2,1,-2,5,5,4,(x,y,z)=>z===1&&Math.abs(x)<2?HC:BC),
  head:t=>t.rb(-3,6,-2,7,6,5,(x,y,z)=>z>0?KC:'bda093').b(-1,7,3,3,1,1,'e4d2c8').f(0,7,1,1,'3a2c2a').s(1,12,-1,3,2,2,KC).s(2,14,-1,2,2,2,KC).s(3,16,-1,1,1,1,KC).fs(2,12,1,3,'f0c4b4').fs(2,8,1,2,ME).fs(3,7,1,1,HO),
  wingR:t=>t.ji(TSUBASA,TP,(i,j)=>[3+i,8-j,-1]),wingL:t=>t.ji(TSUBASA,TP,(i,j)=>[-3-i,8-j,-1])}}};
Tsubu.prototype.o_=function(x,y,z,c){this.o(x,y,z,c);return this};
/* 身につける物・持ち物。これも同じ粒 */
const KN='efe4d0',PO='c98a45',PO2='a7682f',KK='5b351f',CE='a4552d',CE2='7d3a1c',GO='f6f3ec',NO='1d2320';
export const MONO={
 suso:t=>{const m=(y,w,z,d,c)=>t.b(-w,y,z,w*2+1,1,d,(a,_,e)=>Math.abs(a)===w&&(e===z||e===z+d-1)?undefined:c);m(4,4,-2,6,KN);m(3,4,-3,8,'a9cdb8');m(2,5,-3,8,'4f9a83');return t},
 phone:t=>t.s(6,18,0,1,4,1,KN).s(5,22,0,1,1,1,KN).b(-4,23,0,9,1,1,KN).s(6,13,-1,2,5,3,(x,y,z)=>(y===13||y===17)&&z!==0?undefined:KN).s(8,14,0,1,3,1,'3fa087'),
 hon:t=>t.b(-5,-1,-1,11,1,8,'b23a2c').b(-5,0,0,5,1,6,(x,y,z)=>z%2&&x>-5&&x<-1?'c9c2b0':'faf5e8').b(1,0,0,5,1,6,(x,y,z)=>x>1&&x<5&&z>1&&z<5?'6fa287':'faf5e8'),
 onigiri:t=>t.b(-4,24,-1,9,2,4,GO).b(-3,26,-1,7,2,4,GO).b(-1,28,-1,3,2,4,GO).b(-1,24,3,3,3,1,NO),
 gita:t=>t.b(-6,3,5,6,7,2,PO).b(-7,4,5,1,5,2,PO2).b(0,4,5,2,5,2,PO).b(2,3,5,3,6,2,PO).f(-2,5,3,3,KK).f(-5,5,1,3,KK).b(5,6,6,9,1,1,KK).b(14,5,5,3,3,2,PO2),
 sero:t=>t.b(-3,-3,5,7,6,3,CE).b(-2,3,5,5,3,3,CE).b(-3,6,5,7,4,3,CE).fs(3,-1,1,4,CE2).f(-1,3,3,1,PO).b(0,4,8,1,7,1,NO).b(0,11,6,1,9,1,NO).b(-1,20,5,3,3,2,CE2).b(0,-5,6,1,2,1,'cfcfcf'),
 yumi:t=>t.b(-10,0,0,17,1,1,KK).b(-10,-1,0,16,1,1,'f2ead8').b(6,-1,0,1,1,1,NO)};
