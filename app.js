(()=>{
const root=document.documentElement,tg=document.getElementById('themeToggle'),meta=document.querySelector('meta[name=theme-color]');
const apply=t=>{if(t==='dark')root.setAttribute('data-theme','dark');else root.removeAttribute('data-theme');const d=t==='dark';tg.setAttribute('aria-pressed',String(d));tg.setAttribute('aria-label',d?'Switch to light mode':'Switch to dark mode');meta.setAttribute('content',d?'#0A0A0A':'#ffffff')};
apply(root.getAttribute('data-theme')==='dark'?'dark':'light');
tg.addEventListener('click',()=>{const t=root.getAttribute('data-theme')==='dark'?'light':'dark';apply(t);try{localStorage.setItem('ns-theme',t)}catch(e){}if(new URLSearchParams(location.search).has('theme')){const u=new URL(location.href);u.searchParams.delete('theme');history.replaceState(null,'',u)}});
const btns=[...document.querySelectorAll('.g-item button')];
const lb=document.getElementById('lb'),im=lb.querySelector('img'),ct=lb.querySelector('.lb-count');
let i=0,last=null;
const show=n=>{i=(n+btns.length)%btns.length;const s=btns[i].querySelector('img');im.src=s.dataset.full;im.alt=s.alt;ct.textContent=(i+1)+' / '+btns.length};
const open=n=>{last=document.activeElement;show(n);lb.hidden=false;document.body.style.overflow='hidden';lb.querySelector('.lb-x').focus()};
const close=()=>{lb.hidden=true;document.body.style.overflow='';last&&last.focus()};
btns.forEach((b,n)=>b.addEventListener('click',()=>open(n)));
lb.querySelector('.lb-x').onclick=close;
lb.querySelector('.lb-prev').onclick=()=>show(i-1);
lb.querySelector('.lb-next').onclick=()=>show(i+1);
lb.addEventListener('click',e=>{if(e.target===lb)close()});
document.addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowRight')show(i+1);if(e.key==='ArrowLeft')show(i-1)});
let tx=null;lb.addEventListener('touchstart',e=>{tx=e.touches[0].clientX},{passive:true});
lb.addEventListener('touchend',e=>{if(tx===null)return;const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>40)show(i+(d<0?1:-1));tx=null});
const f=document.getElementById('inquiry'),done=document.getElementById('done'),err=f.querySelector('.form-err');
const date=f.elements.date;date.min=new Date().toISOString().slice(0,10);
document.querySelectorAll('[data-session]').forEach(a=>a.addEventListener('click',()=>{f.elements.session.value=a.dataset.session}));
const btn=f.querySelector('button[type=submit]'),btnText=btn.textContent;
f.addEventListener('submit',async e=>{e.preventDefault();
 const req=['name','email','session'];let ok=true;
 req.forEach(k=>{const el=f.elements[k];const v=k==='email'?/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(el.value.trim()):el.value.trim()!=='';el.setAttribute('aria-invalid',String(!v));if(!v)ok=false});
 err.hidden=ok;err.textContent='Please add your name, a valid email and a session type.';if(!ok)return;
 const name=f.elements.name.value.trim(),email=f.elements.email.value.trim(),session=f.elements.session.value;
 btn.disabled=true;btn.textContent='Sending...';
 try{
  const res=await fetch(f.action,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({name:name,email:email,session:session,preferred_date:f.elements.date.value||'Not specified',message:f.elements.message.value.trim(),_subject:'New Photography Inquiry \u2014 Natalia Swan Photography',_replyto:email,_template:'table',_honey:f.elements._honey.value})});
  const data=await res.json().catch(()=>({}));
  if(!res.ok||String(data.success)!=='true')throw new Error(data.message||('HTTP '+res.status));
  done.querySelector('[data-f=name]').textContent=name.split(' ')[0];
  done.querySelector('[data-f=session]').textContent=session;
  const d=date.value?new Date(date.value+'T12:00').toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'}):'';
  done.querySelector('[data-f=when]').textContent=d?' for '+d:'';
  f.reset();f.hidden=true;done.hidden=false;done.focus();
 }catch(ex){
  err.hidden=false;err.textContent=/activ/i.test(ex.message)?'The form is almost ready: it needs a one-time activation from the confirmation email. Please try again shortly.':'Sorry, your inquiry could not be sent right now. Please try again in a moment.';
 }finally{btn.disabled=false;btn.textContent=btnText}
});
document.getElementById('again').onclick=()=>{f.reset();f.hidden=false;done.hidden=true};
})();
