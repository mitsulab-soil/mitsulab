/* © mitsulab. こびっとに「Hello world!」と話しかける。声の届いたところから、その子の世界になる */
(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],R=document.documentElement,K=window.__KO,yasumu=matchMedia('(prefers-reduced-motion: reduce)').matches;
const kw=$('.kawari'),st=$('#kobitachi'),yo=st&&$('.yoko',st),kb=$('.mt-koe');let ima=-1,tsugi=0;const SP=matchMedia('(max-width:760px)').matches;
const at=()=>yo?Math.round(yo.scrollLeft/Math.max(1,yo.clientWidth)):0,naka=()=>{if(!st)return false;const r=st.getBoundingClientRect();return r.top<innerHeight*.5&&r.bottom>innerHeight*.5};
const moto=()=>{ima=-1;SANDO.modoru();kw.classList.remove('on');st?.classList.remove('koe');kb?.setAttribute('aria-pressed',false);$$('.hw span').forEach(e=>e.textContent='Hello world!')};
const hello=(i,x,y)=>{const k=K[i];if(!k)return;if(ima===i)return moto();ima=i;tsugi=(i+1)%K.length;SANDO.hello(k.m,x,y);$('.kn',kw).textContent=k.na+'の世界';$('.ka',kw).textContent=k.a;$('.kb_',kw).innerHTML=k.b+'<small>受けとり方を、絵にした模式図</small>';kw.classList.remove('on');void kw.offsetWidth;kw.classList.add('on');kb?.setAttribute('aria-pressed',true)};
/* 冒頭：みんなが応えて、ひとりの世界がひらく */
addEventListener('scroll',()=>{if(ima>=0&&scrollY>innerHeight*.45&&!naka())moto()},{passive:true});
const h0=$('#hw0');if(h0)h0.onclick=()=>{const A=window.__minna?.()||{},p=window.__koe||[innerWidth/2,innerHeight*.7];hello(tsugi,p[0],p[1]+innerHeight*.12);hanasu('Hello world!')};
/* ひとりずつ */
const h1=$('#hw1'),ko=st&&$('.koe1',st);const iu=(t,ms=3200)=>{if(!ko)return;ko.textContent=t;ko.classList.add('on');clearTimeout(iu.t);iu.t=setTimeout(()=>ko.classList.remove('on'),ms)};
if(st){const T=$$('.namae button',st),oku=i=>{i=Math.max(0,Math.min(K.length-1,i));yo.scrollTo({left:i*yo.clientWidth,behavior:yasumu?'auto':'smooth'})};let mae=0,w=0;
 const kaku=i=>{T.forEach((b,j)=>{b.setAttribute('aria-selected',i===j);b.tabIndex=i===j?0:-1});const n=T[i].parentNode;n.scrollTo({left:T[i].offsetLeft-n.clientWidth/2+T[i].offsetWidth/2,behavior:yasumu?'auto':'smooth'});$('.mae',st).disabled=i===0;$('.ato',st).disabled=i===K.length-1};
 T.forEach((b,i)=>{b.onclick=()=>oku(i);b.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();const n=T[(i+d+T.length)%T.length];n.focus();n.click()}}});$('.mae',st).onclick=()=>oku(at()-1);$('.ato',st).onclick=()=>oku(at()+1);
 yo.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d&&e.target===yo){e.preventDefault();oku(at()+d)}});
 yo.addEventListener('scroll',()=>{const i=at();if(i!==mae){mae=i;w=0;kaku(i);ko.classList.remove('on');if(ima>=0&&naka())moto();st.classList.remove('koe');clearTimeout(iu.s);iu.s=setTimeout(()=>iu(K[i].koto[w++%K[i].koto.length]),700)}},{passive:true});kaku(0);
 h1.onclick=()=>{const i=at(),q=window.KOBI?.at(i),r=st.getBoundingClientRect(),x=ima===i?-1:i;window.KOBI?.koe(i);hello(i,q?q.X:innerWidth*.3,q?r.top+q.Yf:innerHeight*.8);st.classList.toggle('koe',x>=0);h1.querySelector('span').textContent=x>=0?'元の景色に戻す':'Hello world!';if(x>=0){iu('Hello world!',1500);setTimeout(()=>ima===i&&iu(K[i].koto[w++%K[i].koto.length]),1900)}};
 /* 声の場所は、その子の頭の上 */
 const oki=()=>{requestAnimationFrame(oki);if(!naka())return;const q=window.KOBI?.at(at());if(!q||!q.X)return;const r=ko.offsetWidth/2,x=Math.max(r+14,Math.min(innerWidth-r-14,q.X));ko.style.transform=`translate(${(x-r).toFixed(1)}px,${(q.Yf-q.hp*(q.y>0?1.42:1.0)-ko.offsetHeight-10).toFixed(1)}px)`};oki();
 setInterval(()=>{if(naka()&&!document.hidden&&!ko.classList.contains('on')){const i=at();iu(K[i].koto[w++%K[i].koto.length])}},5200)}
/* 冒頭のおしゃべり：ひとりずつ、頭の上で */
const kt=$('#tobira .koe1');const DARE=[['aruku','Hello world!'],['kiku','葉っぱをかむ音。ごはん中かな。'],['tsukau','Hello world!'],['shiraberu','葉っぱのうら、べつの緑だ。'],['aruku','こんにちは。どこから歩く？'],['yomu','きのうより、ひとつ葉が多い！'],['kiku','Hello world!'],['shiraberu','この白、白だけで三つある。']];let dn=0,da=null;
const hanasu=(t,d=SP?'shiraberu':'aruku')=>{if(!kt)return;da=d;kt.textContent=t;kt.classList.add('on');clearTimeout(hanasu.t);hanasu.t=setTimeout(()=>kt.classList.remove('on'),2600)};
if(kt){const o=()=>{requestAnimationFrame(o);if(!da||scrollY>innerHeight)return;const p=window.__atama?.(da);if(!p)return;const r=kt.offsetWidth/2,x=Math.max(r+14,Math.min(innerWidth-r-14,p[0]));kt.style.transform=`translate(${(x-r).toFixed(1)}px,${(p[1]-kt.offsetHeight-6).toFixed(1)}px)`};o();setInterval(()=>{if(scrollY<innerHeight*.6&&!document.hidden){dn=(dn+1)%DARE.length;hanasu(DARE[dn][1],SP&&DARE[dn][0]!=='kiku'?'shiraberu':DARE[dn][0])}},3900)}
/* どの章からでも、帯の声で */
if(kb)kb.onclick=()=>{if(ima>=0)return moto();if(naka())return h1.click();window.__minna?.();hello(tsugi,innerWidth/2,innerHeight*.8)};
$('.moto',kw).onclick=moto;$('.tsugi_',kw).onclick=()=>hello(tsugi,innerWidth/2,innerHeight*.85);
/* 「hello」と打っても、届く */
let ut='';addEventListener('keydown',e=>{if(e.key==='Escape'&&ima>=0)return moto();if(e.key.length!==1||e.metaKey||e.ctrlKey||e.target.closest('input,textarea'))return;ut=(ut+e.key.toLowerCase()).slice(-5);if(ut==='hello'){ut='';naka()?h1.click():(h0||kb).click()}});
/* 帯：下へ読むときは隠れ、戻ると出る */
const ob=$('.mt-obi');let sy=scrollY;addEventListener('scroll',()=>{const y=scrollY;if(Math.abs(y-sy)<6)return;ob.classList.toggle('kakure',y>sy&&y>140&&!$('#mt-nav').classList.contains('aku'));ob.classList.toggle('ue',y<40);sy=y;if(ima>=0&&st?.classList.contains('koe')&&!naka()){st.classList.remove('koe');h1.querySelector('span').textContent='Hello world!'}},{passive:true});ob.classList.toggle('ue',sy<40);
const k=$('#kaeri');if(k){let a;k.onclick=()=>{a||=Object.assign(new Audio(k.dataset.a),{onplay:()=>k.textContent='止める',onpause:()=>k.textContent='「かえりみち」を聴く'});a.paused?a.play():a.pause()}}
})();
