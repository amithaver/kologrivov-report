{const $=(s,r=document)=>r.querySelector(s),fine=matchMedia('(hover:hover)').matches;
const seen=(el,f,t=.45)=>new IntersectionObserver(x=>x.forEach(i=>f(i.isIntersecting)),{threshold:t}).observe(el);
// 1. перелік: сам іде по колу, доки людина не торкнулася
const s1=$('.s1'),li=$$('.list li'),it=$$('.it'),em=$('.more-b em'),dr=$('.dr'),ar=$$('.dr article'),names=['про вініри','про коронки','про мости','про роботи на імплантатах','про All-on-X','про тотальні реабілітації','про цифровий дизайн'];
let cur=0,tm=0,auto=!RM,vis=false;
const pick=n=>{cur=(n+li.length)%li.length;li.forEach((x,i)=>{x.classList.toggle('on',i===cur);$('button',x).setAttribute('aria-pressed',i===cur)});
  it.forEach((x,i)=>{x.classList.remove('go');x.classList.toggle('on',i===cur)});void it[cur].offsetWidth;
  const im=$('.real',it[cur]),me=$('.mesh',it[cur]),k=cur;im.loading=me.loading='eager';Promise.all([im.decode(),me.decode()]).catch(()=>{}).then(()=>{if(k===cur)it[cur].classList.add('go')});
  em.textContent=names[cur]};
const plan=()=>{clearTimeout(tm);s1.classList.toggle('auto',auto&&vis);if(auto&&vis)tm=setTimeout(()=>{pick(cur+1);plan()},5000)};
const stop=()=>{if(auto){auto=false;plan()}};
seen(s1,v=>{vis=v;plan()});
li.forEach((x,i)=>{const b=$('button',x);
  if(fine)b.addEventListener('pointerenter',()=>{stop();if(cur!==i)pick(i)});
  b.addEventListener('focus',()=>{if(b.matches(':focus-visible')){stop();if(cur!==i)pick(i)}});
  b.addEventListener('click',()=>{stop();cur===i?open(i):pick(i)})});
$('.show').onclick=$('.more-b').onclick=()=>{stop();open(cur)};
pick(0);
// панель послуги збоку
let d=0;const art=n=>{d=(n+ar.length)%ar.length;ar.forEach((x,i)=>x.classList.toggle('on',i===d));$('.sh').scrollTop=0};
function open(n){art(n);dr.showModal();document.documentElement.style.overflow='hidden';requestAnimationFrame(()=>requestAnimationFrame(()=>dr.classList.add('in-v')))}
const shut=()=>{dr.classList.remove('in-v');setTimeout(()=>{dr.close();document.documentElement.style.overflow='';if(d!==cur)pick(d)},RM?0:480)};
dr.addEventListener('cancel',e=>{e.preventDefault();shut()});dr.onclick=e=>{if(e.target===dr)shut()};$('.x',dr).onclick=shut;$$('.nv button',dr).forEach(b=>b.onclick=()=>art(d+ +b.dataset.d));
// 2. точки з карткою
$$('[data-spots]').forEach(r=>{const sp=$$('.sp',r),cd=$$('.cd',r),ph=$('.ph',r);
  const go=k=>[...sp,...cd].forEach(x=>x.classList.toggle('on',x.dataset.p===k));
  sp.forEach(s=>{s.onclick=()=>go(s.dataset.p);s.onfocus=()=>go(s.dataset.p);if(fine)s.onpointerenter=()=>go(s.dataset.p)});
  new ResizeObserver(()=>ph.style.setProperty('--phw',ph.offsetWidth+'px')).observe(ph);
});
// 3. точки на роботі: фрагмент і підпис змінюються, сам кадр стоїть на місці
{const w=$('.ex-w'),pl=$$('.pl',w),t=$$('.t',w),z=$('.zm',w);let n=0;
const go=k=>{n=(k+pl.length)%pl.length;pl.forEach((x,i)=>x.setAttribute('aria-expanded',i===n));t.forEach((x,i)=>x.classList.toggle('on',i===n));
  const zw=z.clientWidth,zh=z.clientHeight;if(zw){const p=$('.ex-ph',w),W=zw*3,H=W*p.offsetHeight/p.offsetWidth,c=(v,m)=>Math.min(0,Math.max(m,v));z.style.backgroundPosition=c(zw/2-W*parseFloat(pl[n].style.left)/100,zw-W)+'px '+c(zh/2-H*parseFloat(pl[n].style.top)/100,zh-H)+'px'}};
pl.forEach((x,i)=>{x.onclick=()=>go(i);if(fine)x.onpointerenter=()=>go(i)});$$('.nv button',w).forEach(b=>b.onclick=()=>go(n+ +b.dataset.d));new ResizeObserver(()=>go(n)).observe(z)}
// 4. межа: один раз сама показує, що її тягнуть
{const c=$('.cmp'),i=$('input',c);let used=false;const set=v=>{c.style.setProperty('--c',v+'%');$('.l1',c).style.opacity=v<16?0:1;$('.l2',c).style.opacity=v>80?0:1};
i.oninput=()=>{used=true;set(+i.value)};i.onpointerdown=()=>{used=true};
seen(c,v=>{if(!v||used||RM)return;used='demo';const t0=performance.now()+500;(function f(t){if(used!=='demo')return;const p=Math.max(0,Math.min(1,(t-t0)/3600)),x=50+Math.sin(p*Math.PI*2)*-34*Math.sin(p*Math.PI);set(x);i.value=x;p<1?requestAnimationFrame(f):used=false||(used=true)})(performance.now())},.6)}
// 5. зразки шкали: світло переходить на вибраний
{const s=$('.s6'),b=$$('.tb-b',s),c=$$('.sc-i',s);const go=i=>{s.style.setProperty('--lx',b[i].dataset.x+'%');s.style.setProperty('--n',b[i].dataset.x);b.forEach((x,k)=>x.classList.toggle('on',k===i));c.forEach((x,k)=>x.classList.toggle('on',k===i))};
b.forEach((x,i)=>{x.onclick=x.onfocus=()=>go(i);if(fine)x.onpointerenter=()=>go(i)})}
// 6. лінза: сама ходить по зубах, доки її не взяли
{const l=$('.ln');let used=false,on=false,x=.58,y=.6,tx=x,ty=y,r=0;
const put=()=>{l.style.setProperty('--mx',x*100+'%');l.style.setProperty('--my',y*100+'%')};
const run=t=>{r=0;if(!on)return;if(!used){tx=.52+.27*Math.sin(t/2600);ty=.62+.05*Math.cos(t/1700)}x+=(tx-x)*.12;y+=(ty-y)*.12;put();if(!used||Math.abs(tx-x)+Math.abs(ty-y)>.0005)r=requestAnimationFrame(run)};
const kick=()=>{if(!r)r=requestAnimationFrame(run)};
const mv=e=>{const q=l.getBoundingClientRect();used=true;tx=(e.clientX-q.left)/q.width;ty=(e.clientY-q.top)/q.height;kick()};
l.onpointermove=mv;l.onpointerdown=mv;seen(l,v=>{on=v;if(v&&!RM)kick()},.4)}
// 7. поділки в шапці: на якому екрані зараз
{const g=$$('.seg a');
const ob=new IntersectionObserver(x=>x.forEach(i=>{if(i.isIntersecting)g.forEach(a=>a.classList.toggle('on',a.hash==='#'+i.target.id))}),{rootMargin:'-50% 0px -49% 0px'});$$('.fr-m').forEach(s=>ob.observe(s))}
}
