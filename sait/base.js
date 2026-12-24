document.documentElement.classList.add('js');
// варіант меню для вибору: ?m=a | b | c
{const m=new URLSearchParams(location.search).get('m');if(/^[abc]$/.test(m||''))document.documentElement.classList.add('m-'+m)}
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const b=document.querySelector('.burger'),n=document.querySelector('.top nav'),bar=document.querySelector('.top');
b.onclick=()=>{const o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)};
n.onclick=()=>{n.classList.remove('open');b.setAttribute('aria-expanded',false)};
// демо: сторінок ще немає, порожні посилання нікуди не ведуть
document.addEventListener('click',e=>{const a=e.target.closest('a[href="#"]');if(a)e.preventDefault()});
const io=new IntersectionObserver(x=>x.forEach(i=>{if(i.isIntersecting){i.target.classList.add('on');io.unobserve(i.target)}}),{threshold:.12});
$$('.rv').forEach(x=>io.observe(x));

// перемикач: кнопки [data-set="k"], показати [data-is="k"]
$$('[data-sw]').forEach(r=>{
  const mine=x=>x.closest('[data-sw]')===r;
  const go=k=>{$$('[data-set]',r).filter(mine).forEach(x=>x.setAttribute('aria-pressed',x.dataset.set===k));
    $$('[data-is]',r).filter(mine).forEach(x=>{const on=x.dataset.is===k;x.classList.toggle('on',on);if(x.tagName==='VIDEO'){on?x.play().catch(()=>{}):x.pause()}})};
  $$('[data-set]',r).filter(mine).forEach(x=>{x.addEventListener('click',()=>go(x.dataset.set));
    if(r.dataset.sw==='hover')x.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')go(x.dataset.set)})});
});

// сцена: картинка безперервно наближається під час прокрутки, сусідні кадри перетікають один в одного
const RM=false,T=.3;
// плавний перехід рахуємо самі: системний вимикається разом з анімацією Windows
let ruhId=0;const ruhStop=()=>{if(ruhId){cancelAnimationFrame(ruhId);ruhId=0;document.documentElement.style.scrollSnapType=''}};
function ruh(top,ms=700){ruhStop();const a=scrollY,z=Math.max(0,Math.min(top,document.documentElement.scrollHeight-innerHeight)),t0=performance.now();document.documentElement.style.scrollSnapType='none';
  const f=t=>{const x=Math.max(0,Math.min(1,(t-t0)/ms)),e=x<.5?4*x*x*x:1-(2-2*x)**3/2;scrollTo({top:a+(z-a)*e,behavior:'instant'});if(x<1)ruhId=requestAnimationFrame(f);else ruhStop()};ruhId=requestAnimationFrame(f)}
addEventListener('touchstart',ruhStop,{passive:true});
document.addEventListener('click',e=>{const l=e.target.closest('a[href^="#"]'),t=l&&l.hash.length>1&&document.getElementById(l.hash.slice(1));if(t){e.preventDefault();ruh(scrollY+t.getBoundingClientRect().top-bar.offsetHeight,900);history.replaceState(null,'',l.hash)}});
const tracks=$$('.track').map(tr=>{const st=tr.querySelector('.stage'),th=st.dataset.themes.split(','),N=th.length,
  md=$$('.media>[data-s]',st).sort((x,y)=>x.dataset.s-y.dataset.s);
  $$('[data-go]',st).forEach(x=>x.onclick=()=>{const r=tr.getBoundingClientRect(),tot=r.height-innerHeight;ruh(scrollY+r.top+tot*(+x.dataset.go+.5)/N,900)});
  return{tr,st,th,N,md,i:-1,f:null}});
function scene(t,f){
  t.md.forEach((m,k)=>{const l=f-k;let o=1;if(k>0)o=Math.min(o,(l+.2)/.2);if(k<t.N-1)o=Math.min(o,(.86-l)/.24);o=Math.max(0,Math.min(1,o));
    m.style.opacity=o.toFixed(3);m.style.visibility=o?'visible':'hidden';
    if(o)m.style.transform='scale('+(1+(RM?0:.085)*(Math.max(-T,Math.min(1,l))+T)).toFixed(4)+')';
    if(m.tagName==='VIDEO'){if(o){if(m.paused)m.play().catch(()=>{})}else if(!m.paused)m.pause()}});
  const i=Math.min(t.N-1,Math.floor(f+.17));
  if(i!==t.i){t.i=i;t.st.dataset.theme=t.th[i];$$('.w[data-s]',t.st).forEach(x=>x.classList.toggle('on',+x.dataset.s===i));$$('[data-go]',t.st).forEach(x=>x.setAttribute('aria-pressed',+x.dataset.go===i))}}
const themed=$$('[data-theme]').filter(x=>x!==document.documentElement);
let q=0;
function tick(snap){let more=false;
  for(const t of tracks){const r=t.tr.getBoundingClientRect(),tot=r.height-innerHeight,p=Math.min(1,Math.max(0,-r.top/tot)),g=Math.min(t.N-.001,p*t.N);
    if(t.f===null||snap===true||RM)t.f=g;else{t.f+=(g-t.f)*.16;if(Math.abs(g-t.f)>.0006)more=true;else t.f=g}
    scene(t,t.f)}
  document.documentElement.classList.toggle('in-scene',tracks.some(t=>{const r=t.tr.getBoundingClientRect();return r.top<=1&&r.bottom>=innerHeight-1}));
  const h=bar.offsetHeight+2;let th=null;
  for(const el of themed){const r=el.getBoundingClientRect();if(r.top<=h&&r.bottom>h)th=el.dataset.theme}
  if(th&&document.documentElement.dataset.theme!==th)document.documentElement.dataset.theme=th;
  if(more&&!q){q=1;requestAnimationFrame(()=>{q=0;tick()})}
}
addEventListener('scroll',()=>{if(!q){q=1;requestAnimationFrame(()=>{q=0;tick()})}},{passive:true});addEventListener('resize',()=>tick(true));tick(true);
// для знімків екрана: ?y=число прокручує сторінку без анімації
const y=new URLSearchParams(location.search).get('y');if(y){document.documentElement.style.scrollBehavior='auto';addEventListener('load',()=>{scrollTo(0,+y);tick(true)})}
