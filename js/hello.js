/* © mitsulab. こびっとにふれる。ふれた所から、その子の世界になる。ことばは、いつも一つだけ */
(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],K=window.__KO||[],yasumu=matchMedia('(prefers-reduced-motion: reduce)').matches;
const kw=$('.kawari'),tb=$('#tobira'),st=$('#kobitachi'),yo=st&&$('.yoko',st);let ima=-1,tsugi=0,ba=null,kt=0;
const at=()=>yo?Math.round(yo.scrollLeft/Math.max(1,yo.clientWidth)):0,naka=e=>{if(!e)return 0;const r=e.getBoundingClientRect();return Math.max(0,Math.min(innerHeight,r.bottom)-Math.max(0,r.top))/Math.min(innerHeight,r.height)};
/* 元の景色へ。ことばも消える */
const moto=()=>{if(ima<0)return;ima=-1;ba=null;SANDO.modoru();clearTimeout(kt);kw.classList.remove('on','usui');tb?.classList.remove('koe');st?.classList.remove('koe')};
/* その子の世界：説明は話しかけた章の中に置き、5.5 秒で静かに消える。残るのは景色と「元の景色に戻す」 */
const hello=(i,x,y,e)=>{const k=K[i];if(!k)return;if(ima===i)return moto();damaru();ima=i;ba=e;tsugi=(i+1)%K.length;SANDO.hello(k.m,x,y);if(kw.parentNode!==e)e.append(kw);$('.kn',kw).textContent=k.na+'の世界';$('.ka',kw).textContent=k.a;$('.kb_',kw).innerHTML=k.b+'<small>受けとり方を、絵にした模式図</small>';kw.classList.remove('on','usui');void kw.offsetWidth;kw.classList.add('on');(e===st?tb:st)?.classList.remove('koe');e.classList.add('koe');clearTimeout(kt);kt=setTimeout(()=>kw.classList.add('usui'),5500)};
/* 独り言：一度に一人、2 秒。つぎまで 9 秒あける。ほかの文字に重なる時は、だまっている */
const damaru=()=>$$('.koe1').forEach(e=>e.classList.remove('on')),mieru=e=>{const s=getComputedStyle(e);return s.visibility!=='hidden'&&+s.opacity>.05};
const jama=(r,e,L)=>r.left<8||r.right>innerWidth-8||r.top<(($('.mt-obi')?.getBoundingClientRect().bottom)||0)+4||L.some(q=>r.left<q.right+6&&r.right>q.left-6&&r.top<q.bottom+4&&r.bottom>q.top-2);
const moji=e=>[...$$('h1,h2,h3,p',e).filter(x=>!x.classList.contains('koe1')&&!x.closest('.kawari')&&x.offsetWidth>2&&mieru(x)).map(x=>{const r=document.createRange();r.selectNodeContents(x);return r.getBoundingClientRect()})];
const iu=(e,t,x,y,L)=>{if(!e||ima>=0)return false;e.textContent=t;const w=e.offsetWidth,h=e.offsetHeight,o=e.parentNode.getBoundingClientRect(),X=Math.max(12,Math.min(innerWidth-w-12,x-w/2)),Y=y-h;if(jama({left:X,right:X+w,top:o.top+Y,bottom:o.top+Y+h},e,L))return false;damaru();e.style.transform=`translate(${X.toFixed(1)}px,${Y.toFixed(1)}px)`;e.classList.add('on');clearTimeout(iu.t);iu.t=setTimeout(()=>e.classList.remove('on'),2000);return true};
/* 冒頭 */
const h0=$('#hw0'),k0=tb&&$('.koe1',tb),DARE=[['kiku','葉っぱをかむ音。ごはん中かな。'],['shiraberu','葉っぱのうら、べつの緑だ。'],['aruku','どこから歩く？'],['yomu','きのうより、ひとつ葉が多い！'],['tsukau','つぎは、なにをつくろう。'],['shiraberu','この白、白だけで三つある。']];let dn=0,w=0;
if(h0)h0.onclick=e=>{window.__minna?.();const r=e.detail?window.__dare?.(e.clientX,e.clientY+scrollY):null,p=r?[e.clientX,e.clientY]:window.__koe||[innerWidth/2,innerHeight*.7],i=r?K.findIndex(k=>k.id===r.k):-1;ima>=0&&(i<0||i===ima)?moto():hello(i<0?tsugi:i,p[0],p[1],tb)};
/* ボタン：光の粒が、その子のところへ飛ぶ */
const tobasu=(b,x,y)=>{if(yasumu||!b.animate)return;const r=$('i',b).getBoundingClientRect(),q=document.createElement('i'),X=r.left+3,Y=r.top+3;q.className='tobu1';document.body.append(q);q.animate([{transform:`translate(${X}px,${Y}px)`},{transform:`translate(${(X+x)/2}px,${Math.min(Y,y)-60}px)`,offset:.5},{transform:`translate(${x}px,${y}px)`,opacity:.9},{transform:`translate(${x}px,${y}px) scale(3)`,opacity:0}],{duration:620,easing:'cubic-bezier(.4,0,.4,1)'}).onfinish=()=>q.remove()};
const b0=$('#tobira .hwb'),b1=$('#kobitachi .hwb');if(b0)b0.onclick=()=>{if(ima>=0)return moto();const p=window.__koe||[innerWidth/2,innerHeight*.7];window.__minna?.();tobasu(b0,p[0],p[1]);hello(tsugi,p[0],p[1],tb)};
if(b1)b1.onclick=()=>{const q=window.KOBI?.at(at()),o=st.getBoundingClientRect();if(q?.X)tobasu(b1,q.X,o.top+q.Yf-q.hp*.8);window.__kohito()};
/* ひとりずつ */
if(st){const oku=i=>{const n=(i+K.length)%K.length;yo.scrollTo({left:n*yo.clientWidth,behavior:yasumu||n!==i?'auto':'smooth'})};let mae=0;
 const B=$$('article .fureru',st),kaku=i=>B.forEach((b,j)=>b.tabIndex=i===j?0:-1);$('.mae',st).onclick=()=>oku(at()-1);$('.ato',st).onclick=()=>oku(at()+1);
 yo.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();oku(at()+d)}});
 yo.addEventListener('scroll',()=>{damaru();const i=at();if(i!==mae){mae=i;kaku(i);if(ba===st)moto()}},{passive:true});kaku(0);
 window.__kohito=()=>{const i=at(),q=window.KOBI?.at(i);window.KOBI?.koe(i);if(!q?.X)return;const T=K[i].koto;iu($('.koe1',st),T[w++%T.length],q.X,q.Yf-q.hp*(q.y>0?1.3:1)-10,[...moji(st),...moji($('.towa'))])};B.forEach(b=>b.onclick=window.__kohito)}
let saigo=performance.now()-6500;setInterval(()=>{if(document.hidden||ima>=0||performance.now()-saigo<11000)return;
 if(naka(tb)>.75){const L=[...moji(tb),...(window.__ji?.()||[]).map(q=>({left:q.left,right:q.right,top:q.top-scrollY,bottom:q.bottom-scrollY}))];for(let n=0;n<DARE.length;n++){const[d,t]=DARE[(dn+n)%DARE.length],p=window.__atama?.(d);if(p&&iu(k0,t,p[0],p[1]-6,L)){dn=(dn+n+1)%DARE.length;saigo=performance.now();return}}saigo=performance.now()-8000}
 else if(naka(st)>.75){const i=at(),q=window.KOBI?.at(i);if(!q?.X||Math.abs(yo.scrollLeft-i*yo.clientWidth)>2)return;const T=K[i].koto;for(let n=0;n<T.length;n++)if(iu($('.koe1',st),T[(w+n)%T.length],q.X,q.Yf-q.hp*(q.y>0?1.3:1)-10,[...moji(st),...moji($('.towa'))])){w+=n+1;saigo=performance.now();return}saigo=performance.now()-8000}},500);
if(kw){$('.moto',kw).onclick=moto;$('.tsugi_',kw).onclick=()=>hello(tsugi,innerWidth/2,innerHeight*.85,ba||tb)}
/* 「hello」と打っても、届く */
let ut='';addEventListener('keydown',e=>{if(e.key==='Escape')return moto();if(!tb||e.key.length!==1||e.metaKey||e.ctrlKey||e.target.closest('input,textarea'))return;ut=(ut+e.key.toLowerCase()).slice(-5);if(ut==='hello'){ut='';if(naka(st)>.6)window.__kohito();else if(naka(tb)>.6){window.__minna?.();hello(tsugi,innerWidth/2,innerHeight*.8,tb)}}});
/* 帯：下へ読むときは隠れ、戻ると出る。章を離れたら、景色もことばも元に戻る */
const ob=$('.mt-obi');let sy=scrollY;addEventListener('scroll',()=>{const y=scrollY;if(ba&&naka(ba)<.6)moto();if(Math.abs(y-sy)<6)return;if(y>40)damaru();ob.classList.toggle('kakure',y>sy&&y>140&&!$('#mt-nav').classList.contains('aku'));ob.classList.toggle('ue',y<40);sy=y},{passive:true});ob.classList.toggle('ue',sy<40);
/* 札の動画：見えている間だけ。音なし */
if(!yasumu){const io=new IntersectionObserver(l=>l.forEach(({target:v,isIntersecting:s})=>{if(s){if(!v.src){v.src=v.dataset.v;v.onplaying=()=>v.classList.add('on')}v.play().catch(()=>{})}else if(v.src)v.pause()}),{threshold:.35});$$('video[data-v]').forEach(v=>io.observe(v))}
/* ふちのこびっと：近づいたら読み、見えている間だけ動く */
{const io=new IntersectionObserver(l=>l.forEach(({target:e,isIntersecting:s})=>{if(s&&e.dataset.b){e.style.backgroundImage=`url(${e.dataset.b})`;delete e.dataset.b}e.classList.toggle('iru',s)}),{rootMargin:'240px'});$$('.ko_').forEach(e=>io.observe(e))}
let au,ab;for(const b of $$('[data-a]'))b.onclick=()=>{au||=new Audio();const o=ab===b&&!au.paused;$$('[data-a]').forEach(x=>x.classList.remove('naru'));if(o)return au.pause();if(ab!==b){ab=b;au.src=b.dataset.a}au.onended=()=>b.classList.remove('naru');b.classList.add('naru');au.play().catch(()=>b.classList.remove('naru'))};
})();
