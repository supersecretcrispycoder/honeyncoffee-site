(()=>{
const root=document.documentElement,tg=document.getElementById('themeToggle'),meta=document.querySelector('meta[name=theme-color]');
const apply=t=>{const d=t==='dark';if(d)root.setAttribute('data-theme','dark');else root.removeAttribute('data-theme');tg.setAttribute('aria-pressed',String(d));tg.setAttribute('aria-label',d?'Switch to light':'Switch to dark');meta.setAttribute('content',d?'#080808':'#FAF9F7')};
apply(root.getAttribute('data-theme')==='dark'?'dark':'light');
tg.addEventListener('click',()=>{const t=root.getAttribute('data-theme')==='dark'?'light':'dark';apply(t);try{localStorage.setItem('ns-theme',t)}catch(e){}if(new URLSearchParams(location.search).has('theme')){const u=new URL(location.href);u.searchParams.delete('theme');history.replaceState(null,'',u.pathname+u.search+u.hash)}});

/* nav over hero */
const nav=document.getElementById('nav'),hero=document.querySelector('.hero');
const setNav=()=>{const past=hero.getBoundingClientRect().bottom<=nav.offsetHeight+4;nav.classList.toggle('solid',past);nav.classList.toggle('on-hero',!past)};
addEventListener('scroll',setNav,{passive:true});addEventListener('resize',setNav);setNav();

/* mobile menu */
const mb=document.getElementById('menuBtn'),menu=document.getElementById('menu');
const setMenu=o=>{menu.hidden=!o;mb.setAttribute('aria-expanded',String(o));mb.textContent=o?'Close':'Menu';document.body.classList.toggle('menu-open',o);document.body.style.overflow=o?'hidden':''};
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
const lb=document.getElementById('lb'),im=lb.querySelector('img'),ct=lb.querySelector('.lb-count'),cap=lb.querySelector('.lb-cap');
const pad=n=>String(n).padStart(2,'0');
let i=0,last=null;
const show=n=>{i=(n+plates.length)%plates.length;const s=plates[i];im.style.opacity=0;im.onload=()=>{im.style.opacity=1};im.src=s.dataset.full;im.alt=s.dataset.alt;if(im.complete)im.style.opacity=1;ct.textContent=pad(i+1)+' / '+pad(plates.length);cap.textContent=s.dataset.cap};
const open=n=>{last=document.activeElement;show(n);lb.hidden=false;document.body.style.overflow='hidden';lb.querySelector('.lb-x').focus()};
const close=()=>{lb.hidden=true;document.body.style.overflow='';last&&last.focus()};
[...document.querySelectorAll('.pl')].forEach(b=>b.addEventListener('click',()=>open(+b.dataset.i)));
const va=document.getElementById('viewAll');va.addEventListener('click',()=>open(0));
lb.querySelector('.lb-x').onclick=close;
lb.querySelector('.lb-prev').onclick=()=>show(i-1);
lb.querySelector('.lb-next').onclick=()=>show(i+1);
lb.querySelector('.lb-fig').addEventListener('click',e=>{if(e.target!==im)close()});
document.addEventListener('keydown',e=>{if(!lb.hidden){if(e.key==='Escape')close();if(e.key==='ArrowRight')show(i+1);if(e.key==='ArrowLeft')show(i-1)}else if(e.key==='Escape'&&!menu.hidden)setMenu(false)});
let tx=null;lb.addEventListener('touchstart',e=>{tx=e.touches[0].clientX},{passive:true});
lb.addEventListener('touchend',e=>{if(tx===null)return;const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>40)show(i+(d<0?1:-1));tx=null});

/* inquiry */
const f=document.getElementById('inquiry'),done=document.getElementById('done'),err=f.querySelector('.form-err');
const date=f.elements.date;date.min=new Date().toISOString().slice(0,10);
document.querySelectorAll('[data-session]').forEach(a=>a.addEventListener('click',()=>{f.elements.session.value=a.dataset.session;f.elements.session.setAttribute('aria-invalid','false');setTimeout(()=>{try{f.elements.name.focus({preventScroll:true})}catch(e){}},700)}));
const btn=f.querySelector('button[type=submit]'),bl=btn.querySelector('span');
f.addEventListener('submit',async e=>{e.preventDefault();
 let ok=true;
 ['name','email','session'].forEach(k=>{const el=f.elements[k];const v=k==='email'?/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(el.value.trim()):el.value.trim()!=='';el.setAttribute('aria-invalid',String(!v));if(!v)ok=false});
 err.textContent='Could you add your name, an email I can reply to, and the kind of commission?';err.hidden=ok;if(!ok)return;
 const name=f.elements.name.value.trim(),email=f.elements.email.value.trim(),session=f.elements.session.value;
 btn.disabled=true;bl.textContent='Sending';
 try{
  const res=await fetch(f.action,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({name:name,email:email,session:session,preferred_date:date.value||'Not specified',message:f.elements.message.value.trim(),_subject:'New Photography Inquiry \u2014 Natalia Swan Photography',_replyto:email,_template:'table',_honey:f.elements._honey.value})});
  const data=await res.json().catch(()=>({}));
  if(!res.ok||String(data.success)!=='true')throw new Error(data.message||('HTTP '+res.status));
  done.querySelector('[data-f=name]').textContent=name.split(' ')[0];
  done.querySelector('[data-f=session]').textContent=session.toLowerCase();
  const d=date.value?new Date(date.value+'T12:00').toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'}):'';
  done.querySelector('[data-f=when]').textContent=d?' on '+d:'';
  f.reset();f.hidden=true;done.hidden=false;done.focus();
 }catch(ex){
  err.hidden=false;err.textContent=/activ/i.test(ex.message)?'Almost there. This form is waiting on a one-time activation email, so please try again a little later.':'That didn\'t go through. Please try again in a moment.';
 }finally{btn.disabled=false;bl.textContent='Send'}
});
document.getElementById('again').onclick=()=>{f.reset();f.hidden=false;done.hidden=true};
})();
