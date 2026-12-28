/* © mitsulab. 頁を貫く、一本の写実の参道。
   こびっとに「Hello world!」と話しかけると、声が奥へ伝わり、届いたところから、その子の受け取り方に変わる */
(()=>{const $=(s,r=document)=>r.querySelector(s),R=document.documentElement,yasumu=matchMedia('(prefers-reduced-motion: reduce)').matches;
const c=document.createElement('canvas');c.id='sando';c.setAttribute('aria-hidden','true');const gl=c.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});
if(!gl){R.classList.add('hira');window.SANDO={hello(){},modoru(){}};return}
document.body.prepend(c);
const SP=matchMedia('(max-width:760px)').matches,HOR=SP?.502:.502;
const vs=`#version 300 es
void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(p,0.,1.);}`;
const fs=`#version 300 es
precision highp float;precision highp int;
uniform vec2 V;uniform float r,T,X,Kg,Yk,Sp,Bk;uniform vec4 A;/* 画の左上と大きさ px */uniform vec3 K;uniform vec4 O;/* 声の元 x,y,z と届いた遠さ */uniform ivec2 M;uniform vec4 Q;/* 灯り x,y */
uniform sampler2D C0,D0,C1,D1;out vec4 o;
const float HO=${HOR.toFixed(3)};
uint hu(uint x){x^=x>>16;x*=0x7feb352du;x^=x>>15;x*=0x846ca68bu;x^=x>>16;return x;}
float h(vec2 p){ivec2 i=ivec2(floor(p));return float(hu(uint(i.x)*73856093u^uint(i.y)*19349663u)>>8)/16777216.;}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float dep(vec2 q){return mix(textureLod(D0,q,0.).r,textureLod(D1,q,0.).r,X);}
vec3 col(vec2 q){q=clamp(q,.001,.999);return mix(textureLod(C0,q,0.).rgb,textureLod(C1,q,0.).rgb,X);}
float oku(float d){return 1./(.075+.925*d);}
float lu(vec3 c){return dot(c,vec3(.3,.59,.11));}
/* 奥行きで、すこしずつ違う動き＝その場で立体に見える */
vec2 yose(vec2 s){vec2 q=s;for(int i=0;i<3;i++){float iz=.075+.925*dep(clamp(q,.001,.999));q=vec2(.5,HO)+(s-vec2(.5,HO)-K.xy*iz)*(1.-K.z*(.10+.9*iz));}return q;}
float haha(vec3 a){return smoothstep(.0,.07,a.g-max(a.b,a.r*.86))*smoothstep(.02,.10,a.g);}
int suji(int n){return n==0?31599:n==1?9362:n==2?31183:n==3?31207:n==4?23524:n==5?29671:n==6?29679:n==7?31012:n==8?31727:31719;}
float ji(int n,vec2 p){ivec2 i=ivec2(floor(p*vec2(3.,5.)));if(p.x<0.||p.y<0.||i.x>2||i.y>4)return 0.;return float((suji(n)>>(14-(i.y*3+i.x)))&1);}
/* 縮尺のない、光だけの空間：同じ参道の色を、形がなくなるまで溶かす。小さな粒だけが漂う */
vec3 boke(vec2 s){vec2 e=s/V;vec2 q=vec2(.5,.40)+(e-.5)*vec2(.62,.52);float as=A.z/A.w;vec3 a=vec3(0.);for(int i=0;i<16;i++){float t=float(i)*2.39996,R=sqrt((float(i)+.5)/16.)*.17;vec2 p=clamp(q+vec2(cos(t),sin(t)*as)*R,.02,.98);a+=textureLod(C0,p,6.).rgb;}a/=16.;a=max(mix(vec3(lu(a)),a,1.7),0.);a=mix(a,vec3(.27,.40,.37)*(1.15-.55*e.y),.62);
 float hi=exp(-dot((e-vec2(.30,.30))*vec2(1.,1.1),(e-vec2(.30,.30))*vec2(1.,1.1))*2.6);vec3 k=a*(.62+.50*hi)+vec3(.17,.135,.07)*hi;
 for(int i=0;i<3;i++){float f=float(i),c=130.+f*90.;vec2 p=s/c+vec2(f*3.7+.10*sin(T*.2+f),T*(.030+.012*f));vec2 g=floor(p);float ra=h(g+f*41.),rb=h(g+f*17.+9.);vec2 l=abs(fract(p)-.25-.5*vec2(ra,rb))*c;float w=(2.2+3.2*rb)*(1.+f*.5);float m=smoothstep(w+1.2+f*1.2,w-.6-f*.6,max(l.x,l.y))*step(.46,ra);k+=m*vec3(1.,.93,.76)*(.16-.03*f)*(.6+.4*sin(T*.7+ra*20.));}return k;}
vec3 sekai(int m,vec2 q,vec2 s){
 float as=A.z/A.w,d=dep(q),z=oku(d);vec2 pc=(q-vec2(.5,HO))*vec2(as,1.);vec3 w=vec3(pc*z,z);float ji_=smoothstep(.30,.42,w.y)*step(HO,q.y);vec3 c0_=col(q);float sora=max(smoothstep(.075,.035,d),smoothstep(.16,.10,d)*smoothstep(-.02,.08,c0_.b-c0_.r)*smoothstep(.34,.5,lu(c0_)))*smoothstep(HO+.01,HO-.03,q.y);
 if(m==1){/* ブン：赤を失い、紫外を得る。三つの受け口を、人の三色へずらす */
  vec3 a=col(q+vec2(.0012,0.))*.5+col(q-vec2(.0012,0.))*.5;float uv=a.b*mix(.22,1.15,sora)*(1.-.6*haha(a))+smoothstep(.55,.9,lu(a))*.12;vec3 k=vec3(a.g*1.12,a.b*.92,uv);k=mix(vec3(lu(k)),k,1.35);return max(k,0.)*vec3(1.08,1.,1.12);}
 if(m==2){/* コウ：声が返るまでの長さで、形がわかる */
  vec2 e=vec2(1.4/A.w,0.);float dx=dep(q+e*2.)-dep(q-e*2.),dy=dep(q+e.yx*2.)-dep(q-e.yx*2.);vec3 a=col(q);float ta=smoothstep(.0,.05,length(vec2(dx,dy))/(d+.05));float mo=.35+.65*smoothstep(.0,.16,abs(lu(a)-lu(col(q+e*3.)))+abs(lu(a)-lu(col(q+e.yx*3.))));
  float L=length(w-vec3(O.xy,O.z)),v=0.;for(int i=0;i<2;i++){float R=fract(T*.36+float(i)*.5)*17.;float b=R-L;v+=step(0.,b)*exp(-b*.62)*.85+exp(-b*b*7.)*1.1;}
  vec3 k=mix(vec3(.62,.74,.80),vec3(1.,.93,.78),exp(-L*.16));return k*(.045+(ta*.9+mo*.55)*v*.72)*(1.-sora*.97)*exp(-max(L-9.,0.)*.12)+vec3(.012,.018,.024);}
 if(m==3){/* クン：低い目、二つの色、地面に残る匂い */
  vec3 a=(col(q)+col(q+vec2(.0022,.0014))+col(q-vec2(.0022,-.0014)))/3.;float y=(a.r+a.g)*.5;vec3 k=vec3(y*.90,y*.86,a.b)*.62;
  float xx=w.x+.10*sin(w.z*1.1+.6),g=0.;for(int i=0;i<3;i++){float f=float(i);float mi=exp(-pow((xx-(f-1.)*.34-.12*sin(w.z*.8+f*2.))*(5.5-f),2.));float n=ns(vec2(w.x*5.+f*7.,w.z*2.6-T*(.35+.1*f)))*.6+ns(vec2(w.x*11.,w.z*6.-T*.7+f*3.))*.4;g+=mi*smoothstep(.28,.85,n);}
  float tatsu=0.;for(int i=1;i<5;i++){float hi=float(i)*.035;vec2 q2=q+vec2(.004*sin(T*1.3+float(i)+w.z*3.),hi/max(z*.55,1.));vec2 p2=(q2-vec2(.5,HO))*vec2(as,1.);float z2=oku(dep(q2));float gy=p2.y*z2;float x2=p2.x*z2+.10*sin(z2*1.1+.6);tatsu+=smoothstep(.30,.42,gy)*exp(-x2*x2*16.)*smoothstep(.45,.9,ns(vec2(p2.x*z2*7.,z2*3.-T*.5)))*.16;}
  return k+(ji_*g*.85+tatsu)*vec3(1.,.70,.26)*smoothstep(12.,3.,z);}
 if(m==4){/* ミミ：幹と枝を伝わるふるえ */
  float mi=smoothstep(.13,.24,d)*(1.-smoothstep(.24,.34,w.y));float fu=sin(q.y*190.-T*15.+w.x*3.)*mi;vec3 a=col(q+vec2(fu*.0022,0.));float n=fract(T*.27+w.x*.13+h(vec2(floor(w.x*2.),1.))*.6);float y=1.-q.y/HO*.82;float na=exp(-pow((y-n*1.25)*7.,2.))+.55*exp(-pow((y-fract(n+.45)*1.25)*9.,2.));
  float sen=smoothstep(.35,1.,sin(q.y*190.-T*15.+w.x*3.)*.5+.5);vec3 k=mix(vec3(lu(a)),a,.45)*.42;float wa=ji_*exp(-w.z*.18)*pow(.5+.5*sin(length(w.xz-vec2(1.2,2.6))*26.-T*11.),6.)*.30;return k+vec3(1.,.84,.52)*(mi*na*(.22+.75*sen)+wa);}
 if(m==5){/* ナエ：葉がはね返す、遠赤の光 */
  vec3 a=col(q);float f=haha(a);float ko=0.;for(int i=0;i<8;i++){float t=float(i)*.785;ko+=haha(col(q+vec2(cos(t),sin(t)*as)*.012));}ko/=8.;float l=lu(a);vec3 k=mix(vec3(l*.72,l*.60,l*.62),vec3(.16,.07,.15)+l*.32,sora);k=mix(k,vec3(1.,.80,.76)*(.34+l*1.9),f);return k+vec3(.62,.12,.16)*ko*.55*(.8+.2*sin(T*1.1+w.x*2.));}
 if(m==6){/* アメ：しずくの行き先 */
  vec2 g=vec2(w.x,w.z)*4.2;float hx=0.;vec2 di=vec2(0.);for(int i=0;i<2;i++){vec2 gg=g*(1.+float(i)*.7)+float(i)*3.7;vec2 c=floor(gg);float ra=h(c+float(i)*17.),t=fract(T*(.55+.3*ra)+ra);vec2 e=fract(gg)-vec2(.3+.4*h(c+5.),.3+.4*h(c+9.));float L=length(e),b=exp(-pow((L-t*.46)*26.,2.))*(1.-t);hx+=b;di+=normalize(e+1e-4)*b;}
  vec3 a=col(q);vec2 q2=vec2(q.x,2.*HO-q.y*1.0+.0)+di*.012+vec2((ns(vec2(q.x*160.,w.z*14.))-.5)*.012,(ns(vec2(q.x*60.,w.z*22.+T*.4))-.5)*.03);vec3 u=col(q2);float mizu=ji_*smoothstep(.25,.6,ns(w.xz*vec2(1.6,.9)+3.)+.25);float fr=clamp(.42+.5*smoothstep(1.,7.,z),0.,.88);
  vec3 b=mix(a,vec3(lu(a)),.45)*vec3(.60,.66,.72);b=mix(b,vec3(.60,.66,.70),sora*.75+(1.-sora)*smoothstep(3.,15.,z)*.38);vec3 uu=mix(u,vec3(lu(u)),.35)*vec3(.80,.87,.94);b=mix(b,uu,mizu*fr)*mix(1.,.94,ji_)+hx*ji_*.42*exp(-z*.16);
  float am=0.;for(int i=0;i<3;i++){float f=float(i),sc=26.+f*22.;vec2 p=vec2(s.x/A.w*sc*2.+q.y*1.4,s.y/A.w*sc*.17-T*(2.6-.4*f));float ra=h(floor(p)+f*31.);am+=step(.70,ra)*smoothstep(.5,.0,abs(fract(p.x)-.5)*(9.-f))*smoothstep(0.,.5,fract(p.y))*step(fract(p.y),.55)*(.30-.07*f);}return b+am*vec3(.85,.92,1.);}
 if(m==7){/* フウ：見えない流れ */
  float yu=(1.-ji_)*(1.-sora)*smoothstep(.10,.5,HO-q.y+.12);vec2 q3=q+vec2(ns(vec2(w.x*1.6-T*1.5,w.y*1.4))-.5,.35*(ns(vec2(w.x*2.-T*1.9,w.y*2.+4.))-.5))*.013*yu;vec3 a=col(q3);vec3 k=mix(vec3(lu(a)),a,.72)*.72;
  float n=0.;for(int i=0;i<4;i++){float f=float(i),zz=1.4+f*1.7;if(zz>z+.4&&f>0.)continue;vec2 p=pc*(1.4+f*.75);p.y+=.13*sin(p.x*2.1-T*.5+f*1.7)+.05*sin(p.x*5.3-T*.9+f);float yy=p.y*(9.+f*2.)+f*5.3,li=floor(yy),ra=h(vec2(li,f*7.));float x=fract(p.x*(.22+.1*ra)-T*(.20+.16*ra)+ra);n+=smoothstep(.34,.0,abs(fract(yy)-.5)*(1.6+4.*ra))*smoothstep(0.,.55,x)*smoothstep(.62,.56,x)*step(.30,ra)*(.62-.11*f);}
  return k+n*vec3(1.,.98,.90);}
 if(m==8){/* ケロ：動くものだけが、きわだつ */
  vec3 a=vec3(0.);for(int i=0;i<8;i++){float t=float(i)*.785;a+=col(q+vec2(cos(t),sin(t)*as)*.0055);}a/=8.;vec3 k=mix(vec3(.23,.27,.25),vec3(lu(a))*vec3(.86,.98,.92),.40);
  for(int i=0;i<4;i++){float f=float(i),sc=3.4+f*1.9;vec2 p=pc*sc+vec2(f*3.1,0.);float cx=floor(p.x),ra=h(vec2(cx,f*13.));float t=T*(.34+.2*ra)+ra*9.;p.y=p.y-t*1.7;float cy=floor(p.y/2.4);float rb=h(vec2(cx,cy+f*5.));vec2 e=vec2(fract(p.x)-.5-.30*sin(t*3.+rb*6.),mod(p.y,2.4)-1.2);for(int j=0;j<3;j++){float g=float(j);vec2 e2=e+vec2(.05*sin(t*3.+rb*6.-g),.20)*g;float an=t*4.+rb*9.;e2=mat2(cos(an),sin(an),-sin(an),cos(an))*e2;float L=length(e2*vec2(1.,2.2+1.2*sin(an*1.3)));k=mix(k,mix(vec3(1.,.77,.30),vec3(1.,.93,.66),rb),smoothstep(.13,.09,L)*step(.45,rb)*(1.-g*.36));}}return k;}
 if(m==9){/* アカリ：灯りのまわりだけ、色が残る */
  vec3 a=col(q);float l=lu(a);vec3 k=mix(vec3(l),a,.12)*vec3(.23,.27,.36)*smoothstep(-.1,.75,l+.12);vec2 e=(q-Q.xy)*vec2(as,1.);float L=dot(e,e);float b=exp(-L*15.)*(.96+.04*sin(T*9.)*sin(T*5.3));float to=smoothstep(.62,.9,l)*step(a.b,a.r)*(1.-ji_)*step(d,.55)*step(.1,d)*0.;k+=a*vec3(1.42,1.02,.62)*b+to;return k;}
 if(m==10){/* 碧：明るさを、数で受けとる */
  float cw=max(17.,V.x/74.);vec2 cc=vec2(cw,cw*1.12),u=floor(s/cc),f=fract(s/cc);vec2 qc=yose(((u+.5)*cc-A.xy)/A.zw);float dc=dep(qc),zc=oku(dc);vec3 a=col(qc);float l=lu(a);int n=int(clamp(l*100.,0.,99.));int kg=int(mod(floor(T*1.6+h(u)*9.),9.));if(kg==0)n=min(99,n+1);vec2 p=(f-vec2(.10,.20))/vec2(.36,.60);float t=ji(n/10,p)+ji(n%10,p-vec2(1.22,0.));float su=exp(-pow((zc-fract(T*.16)*15.)*1.1,2.));
  vec3 k=col(q)*.20;return k+t*mix(vec3(.90,.87,.76)*(.13+.95*l),vec3(1.,.95,.80),su*.75);}
 return col(q);}
void main(){vec2 s=vec2(gl_FragCoord.x,V.y*r-gl_FragCoord.y)/r;vec2 s0=(s-A.xy)/A.zw;float inu=0.;
 vec2 q=yose(s0);float z=oku(dep(q));vec3 w=vec3((q-vec2(.5,HO))*vec2(A.z/A.w,1.)*z,z);
 float L=length((w-O.xyz)*vec3(1.,1.,.92));float ka=h(floor(s/7.)),kb=h(floor(s/7.)+99.);float t=O.w*(1.+.10*(ka-.5))-L;/* 粒の境目で、奥へひろがる */
 int m=t>0.?M.y:M.x;vec3 k=(Bk>.995&&m==0)?vec3(0.):sekai(m,q,s);if(Bk>0.&&m==0)k=mix(k,boke(s),Bk);if(Q.z>0.&&m==0)k*=1.-Q.z*(.42*smoothstep(.62,1.,s.y/V.y)+.20*exp(-pow((s.y/V.y-.32)*7.,2.)));if(m!=0)k*=1.-.45*Q.w*smoothstep(.42,.16,s.y/V.y);
 float hu_=exp(-abs(t)*mix(3.,1.3,smoothstep(2.,12.,L)))*step(.5,O.w)*smoothstep(26.,12.,O.w);if(M.x!=M.y)k+=vec3(1.,.95,.80)*hu_*(.30+.55*step(.62,kb));
 float ga=1.-Kg*(m==0?1.:.55);k*=ga;if(Yk>0.&&m==0){float x=mix(s.x/V.x,1.-s.y/V.y*1.0,Sp);x=Sp>.5?smoothstep(.30,.62,s.y/V.y):smoothstep(.36,.72,s.x/V.x);k*=1.-Yk*x;}
 o=vec4(k,1.);}`;
const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(x));gl.attachShader(p,x)}gl.linkProgram(p);
const u={};for(const n of['V','r','T','X','Kg','Yk','Sp','Bk','A','K','O','M','Q','C0','D0','C1','D1'])u[n]=gl.getUniformLocation(p,n);const va=gl.createVertexArray();gl.bindVertexArray(va);
/* 画と奥行き */
const tex=b=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,b);for(const[a,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,v);gl.generateMipmap(gl.TEXTURE_2D);return t};
const E={};const yomu=async n=>{if(E[n])return;E[n]={};const g=async f=>createImageBitmap(await(await fetch(f)).blob()),k=SP?'sp':'pc';const[a,d]=await Promise.all([g(`img/${n}_${SP?'sp_900.avif':'pc_2160.avif'}`).catch(()=>g(`img/${n}_${SP?'sp_600':'pc_1440'}.webp`)),g(`img/oku/${n}_${k}.webp`)]);E[n]={b:a.width/a.height,c:tex(a),d:tex(d),ok:1};a.close();d.close();ugo=1};
let W=0,H=0,r=1,ugo=1,hi=1;const nao=()=>{const w=innerWidth;if(!SP||w!==W||!H)H=SP?Math.max(innerHeight,c.offsetHeight||0):innerHeight;W=w;r=Math.min(SP?2:1.5,devicePixelRatio||1)*hi;c.width=Math.round(W*r);c.height=Math.round(H*r);gl.viewport(0,0,c.width,c.height);ugo=1};
nao();addEventListener('resize',nao);
gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthFunc(gl.LEQUAL);
/* ── 声 */
let m0=0,m1=0,kt=-1e9,ox=0,oy=.45,oz=1.6,lx=.5,ly=.35,kaeri=0;
const RAD=n=>{const x=Math.max(0,n-kt)/1000;return yasumu?99:x*x*7.5+x*3.2};
const moto=(px,py)=>{const a=ari();const q=[(px-a[0])/a[2],(py-a[1])/a[3]],z=Math.min(6,Math.max(1,.495/Math.max(.08,q[1]-HOR)));ox=(q[0]-.5)*a[2]/a[3]*z;oy=(q[1]-HOR)*z;oz=z};
window.SANDO={hello(m,px,py){if(m===m1)return;const n=performance.now();if(RAD(n)>9||1){m0=m1}m1=m;kt=n;th=n;moto(px??W/2,py??H*.85);ugo=1;R.classList.toggle('kawatta',!!m)},modoru(px,py){this.hello(0,px,py)},get ima(){return m1},yure(){th=performance.now()}};
const ari=()=>{const b=E.hare?.b||(SP?.5:1.6),k=Math.max(W/b,H);return[(W-b*k)/2,(H-k)/2,b*k,k]};
let px=0,py=0,qx=0,qy=0;addEventListener('pointermove',e=>{lx=e.clientX;ly=e.clientY;sawa=performance.now();if(e.pointerType==='touch')return;px=e.clientX/W-.5;py=e.clientY/H-.5},{passive:true});let sawa=-1e9,gx=0,gy=0;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
yomu('hare').catch(e=>console.warn(e));setTimeout(()=>yomu('yuu').catch(()=>{}),900);
const T0=$('#hajime'),T1=$('#tobira'),T2=$('#kobitachi'),T3=$('#kotoba');let bk=0,mae='',mt=0,oso=16,haya=0,ck=0,kage=0,yk=0,xx=0,kz=0;
const wa=n=>{requestAnimationFrame(wa);if(document.hidden){mt=0;return}const dt=mt?Math.min(60,n-mt):16;mt=n;if(!E.hare?.ok)return;if(!R.classList.contains('deta'))R.classList.add('deta');
 qx+=(px-qx)*.06;qy+=(py-qy)*.06;const vh=H,r1=T1?T1.getBoundingClientRect():{top:-9e3,bottom:-9e3},r2=T2?T2.getBoundingClientRect():{top:-9e3,bottom:-9e3};
 const su=cl(-r1.top/vh,0,9),yo=ss(.98,.35,r2.bottom/vh);/* 読むところに入った深さ */const st=1-Math.min(1,Math.abs(r2.top)/vh*1.4);
 if(T1)T1.style.setProperty('--k',ss(.52,.06,su).toFixed(3)),T1.style.setProperty('--y',Math.max(0,-r1.top).toFixed(1)+'px');if(T2){const a=Math.abs(r2.top)/vh;T2.style.setProperty('--k',ss(.42,.05,a).toFixed(3));T2.style.setProperty('--y',(-r2.top).toFixed(1)+'px')}const mo=(a,b,k)=>a+(b-a)*(1-Math.exp(-dt/1000*k));const rh=T0?T0.getBoundingClientRect():{top:9e3,bottom:9e3},ha=ss(.8,.25,rh.top/vh)*ss(.12,.62,rh.bottom/vh);kage=T1?.62*yo+(m1?.40*ha*(1-yo):0):.62;yk=0;bk=T1?ss(.92,.34,rh.top/vh)*(1-yo):0;xx=E.yuu?.ok?yo:0;kz=yasumu?0:yo*(.10+.30*(1-Math.exp(-Math.max(0,scrollY-(T3?.offsetTop||0))/vh*.12)));
 const ta=RAD(n),yu=ta<34&&m0!==m1;if(!yu)m0=m1;const ugoku=yu||m1||(bk>0&&!yasumu);const k=[qx.toFixed(3),qy.toFixed(3),kage.toFixed(3),yk.toFixed(3),xx.toFixed(3),kz.toFixed(3),bk.toFixed(3),W,H,E.yuu?.ok].join();if(!ugoku&&!ugo&&k===mae)return;mae=k;ugo=0;
 const a=ari();if(n-sawa>2600){gx=mo(gx,W*(.5+.30*Math.sin(n/2300)),1.6);gy=mo(gy,H*(.40+.14*Math.sin(n/1700)),1.6)}else{gx=mo(gx,lx,9);gy=mo(gy,ly,9)}
 gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.useProgram(p);gl.bindVertexArray(va);gl.uniform2f(u.V,W,H);gl.uniform1f(u.r,r);gl.uniform1f(u.T,yasumu?3:n/1000%3600);gl.uniform1f(u.X,xx);gl.uniform1f(u.Kg,kage);gl.uniform1f(u.Yk,yk);gl.uniform1f(u.Bk,bk);gl.uniform1f(u.Sp,SP?1:0);gl.uniform4f(u.A,...a);const s=yasumu?0:1;gl.uniform3f(u.K,qx*.022*s,qy*.010*s,kz);gl.uniform4f(u.O,ox,oy,oz,ta);gl.uniform2i(u.M,m0,m1);gl.uniform4f(u.Q,(gx-a[0])/a[2],(gy-a[1])/a[3],1-yo-st*(1-yo),1-st);
 const t=[E.hare,E.yuu?.ok?E.yuu:E.hare];gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t[0].c);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,t[0].d);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,t[1].c);gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,t[1].d);gl.uniform1i(u.C0,0);gl.uniform1i(u.D0,1);gl.uniform1i(u.C1,2);gl.uniform1i(u.D1,3);gl.drawArrays(gl.TRIANGLES,0,3);
 if(ugoku&&n>3500){oso=oso*.95+dt*.05;if(oso>22&&hi>.5&&n-haya>1400){hi*=.82;haya=n;nao()}}};
c.addEventListener('webglcontextlost',()=>{R.classList.add('hira');c.remove()});requestAnimationFrame(wa)})();
