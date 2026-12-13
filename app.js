(()=>{
const I=window.NSI,t=(k,o)=>I.t(k,o);
const root=document.documentElement,tg=document.getElementById('themeToggle'),meta=document.querySelector('meta[name=theme-color]');
const apply=th=>{const d=th==='dark';if(d)root.setAttribute('data-theme','dark');else root.removeAttribute('data-theme');tg.setAttribute('aria-pressed',String(d));tg.setAttribute('aria-label',t(d?'aria.theme.light':'aria.theme.dark'));meta.setAttribute('content',d?'#100E0C':'#F9F6F1')};
apply(root.getAttribute('data-theme')==='dark'?'dark':'light');
tg.addEventListener('click',()=>{const th=root.getAttribute('data-theme')==='dark'?'light':'dark';apply(th);try{localStorage.setItem('ns-theme',th)}catch(e){}if(new URLSearchParams(location.search).has('theme')){const u=new URL(location.href);u.searchParams.delete('theme');history.replaceState(null,'',u.pathname+u.search+u.hash)}});

/* nav over hero */
const nav=document.getElementById('nav'),hero=document.querySelector('.hero');
const setNav=()=>{const past=hero.getBoundingClientRect().bottom<=nav.offsetHeight+4;nav.classList.toggle('solid',past);nav.classList.toggle('on-hero',!past)};
addEventListener('scroll',setNav,{passive:true});addEventListener('resize',setNav);setNav();

/* mobile menu */
const mb=document.getElementById('menuBtn'),menu=document.getElementById('menu');
const setMenu=o=>{menu.hidden=!o;mb.setAttribute('aria-expanded',String(o));mb.textContent=t(o?'menu.close':'menu.open');document.body.classList.toggle('menu-open',o);document.body.style.overflow=o?'hidden':''};
mb.addEventListener('click',()=>setMenu(menu.hidden));
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));

/* reveal */
const rv=[...document.querySelectorAll('.rv')];
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:.06});
 rv.forEach(el=>io.observe(el));
}else rv.forEach(el=>el.classList.add('in'));

/* lightbox */
const plates=[...document.querySelectorAll('.lib span')];
const lb=document.getElementById('lb'),im=lb.querySelector('img'),ct=lb.querySelector('.lb-count');
const pad=n=>String(n).padStart(2,'0');
let i=0,last=null;
const show=n=>{i=(n+plates.length)%plates.length;const s=plates[i];im.style.opacity=0;im.onload=()=>{im.style.opacity=1};im.src=s.dataset.full;im.alt=I.alt(s.dataset.ph);if(im.complete)im.style.opacity=1;ct.textContent=pad(i+1)+' / '+pad(plates.length)};
const open=n=>{last=document.activeElement;show(n);lb.hidden=false;document.body.style.overflow='hidden';lb.querySelector('.lb-x').focus()};
const close=()=>{lb.hidden=true;document.body.style.overflow='';last&&last.focus()};
[...document.querySelectorAll('.pl')].forEach(b=>b.addEventListener('click',()=>open(+b.dataset.i)));
document.getElementById('viewAll').addEventListener('click',()=>open(0));
lb.querySelector('.lb-x').onclick=close;
lb.querySelector('.lb-prev').onclick=()=>show(i-1);
lb.querySelector('.lb-next').onclick=()=>show(i+1);
lb.querySelector('.lb-fig').addEventListener('click',e=>{if(e.target!==im)close()});
document.addEventListener('keydown',e=>{if(!lb.hidden){if(e.key==='Escape')close();if(e.key==='ArrowRight')show(i+1);if(e.key==='ArrowLeft')show(i-1)}else if(e.key==='Escape'&&!menu.hidden)setMenu(false)});
let tx=null;lb.addEventListener('touchstart',e=>{tx=e.touches[0].clientX},{passive:true});
lb.addEventListener('touchend',e=>{if(tx===null)return;const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>40)show(i+(d<0?1:-1));tx=null});

/* inquiry */
const f=document.getElementById('inquiry'),done=document.getElementById('done'),err=f.querySelector('.form-err'),fs=document.getElementById('fs-session');
const date=f.elements.date;date.min=new Date().toISOString().slice(0,10);
const sessionLabel=v=>{const r=[...f.querySelectorAll('input[name=session]')].find(x=>x.value===v);return r?r.nextElementSibling.textContent:v};
document.querySelectorAll('[data-session]').forEach(a=>a.addEventListener('click',()=>{const r=[...f.querySelectorAll('input[name=session]')].find(x=>x.value===a.dataset.session);if(r){r.checked=true;fs.classList.remove('invalid')}}));
fs.addEventListener('change',()=>fs.classList.remove('invalid'));
const btn=f.querySelector('button[type=submit]'),bl=btn.querySelector('span');
let errKey=null,sent=null;
const showErr=k=>{errKey=k;err.hidden=!k;err.textContent=k?t(k):''};
const renderDone=()=>{if(!sent)return;const d=sent.date?new Date(sent.date+'T12:00').toLocaleDateString(I.lang==='uk'?'uk-UA':'en-US',{month:'long',day:'numeric',year:'numeric'}):'';document.getElementById('doneH').textContent=t('d.h',{name:sent.name.split(' ')[0]});document.getElementById('doneP').textContent=t('d.p',{session:sessionLabel(sent.session),when:d?t('d.when',{date:d}):''})};
document.addEventListener('langchange',()=>{if(errKey)err.textContent=t(errKey);renderDone();if(!menu.hidden)mb.textContent=t('menu.close');apply(root.getAttribute('data-theme')==='dark'?'dark':'light')});
f.addEventListener('submit',async e=>{e.preventDefault();
 let ok=true;
 ['name','email'].forEach(k=>{const el=f.elements[k];const v=k==='email'?/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(el.value.trim()):el.value.trim()!=='';el.setAttribute('aria-invalid',String(!v));if(!v)ok=false});
 const sv=f.elements.session.value;fs.classList.toggle('invalid',!sv);if(!sv)ok=false;
 showErr(ok?null:'f.err');if(!ok)return;
 const name=f.elements.name.value.trim(),email=f.elements.email.value.trim();
 btn.disabled=true;bl.textContent=t('f.sending');
 try{
  const res=await fetch(f.action,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({name:name,email:email,session:sv,preferred_contact:f.elements.contact.value,phone:f.elements.phone.value.trim()||'Not provided',preferred_date:date.value||'Not specified',message:f.elements.message.value.trim(),site_language:I.lang,_subject:'New Photography Inquiry \u2014 Natalia Swan Photography',_replyto:email,_template:'table',_honey:f.elements._honey.value})});
  const data=await res.json().catch(()=>({}));
  if(!res.ok||String(data.success)!=='true')throw new Error(data.message||('HTTP '+res.status));
  sent={name:name,session:sv,date:date.value};renderDone();
  f.reset();f.hidden=true;done.hidden=false;done.focus();
 }catch(ex){
  showErr(/activ/i.test(ex.message)?'f.act':'f.fail');
 }finally{btn.disabled=false;bl.textContent=t('f.send')}
});
document.getElementById('again').onclick=()=>{f.reset();f.hidden=false;done.hidden=true;showErr(null)};
})();
