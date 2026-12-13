(()=>{
const EN={
'nav.work':'Work','nav.sessions':'Sessions','nav.about':'About','nav.book':'Book',
'theme.l':'Light','theme.d':'Dark','menu.open':'Menu','menu.close':'Close',
'menu.foot':'St. Petersburg, Florida<br>Sessions in English &amp; Ukrainian',
'hero.tag':'Photographs of people, in natural light','hero.loc':'St. Petersburg, Florida','hero.list':'Portraits · Family · Couples · Brands','hero.scroll':'Scroll',
'intro':'Hi, I\u2019m Natalia. I photograph families, kids, couples and small businesses in natural light, here in St. Petersburg and around Tampa Bay. <em>Relaxed sessions, honest pictures, and a gallery you\u2019ll want to look at.</em>',
'work.label':'Recent work','work.all':'View all 17 photographs',
's.label':'Sessions','s.h':'What I photograph','s.note':'Every session is a little different, so I quote each one after we\u2019ve talked. Pick one below and the form will fill itself in.','s.go':'Book',
's.portraits.t':'Portraits','s.portraits.p':'Portraits','s.portraits.d':'Relaxed portraits for you, your work, or just because. A calm hour in good light.',
's.family.t':'Family <i>&amp;</i> Kids','s.family.p':'Family &amp; Kids','s.family.d':'Your people at their own pace: at home, at the park, at the beach.',
's.couples.t':'Couples','s.couples.p':'Couples','s.couples.d':'Engagements, anniversaries, or a quiet walk together. Small weddings and elopements too.',
's.brand.t':'Brand <i>&amp;</i> Commercial','s.brand.p':'Brand &amp; Commercial','s.brand.d':'Photos for your website, menu, products or team, made to be used.',
'st.label':'How booking works','st.1t':'Send a quick note','st.1d':'Tell me who\u2019s in the picture, roughly when, and where.','st.2t':'A relaxed, natural-light shoot','st.2d':'No stiff poses. I\u2019ll gently show you where to stand and where to look.','st.3t':'Your private online gallery','st.3d':'Pick your favorites and download them as soon as they\u2019re ready.',
'about.label':'About','about.h':'Hello, I\u2019m Natalia.',
'about.q':'Because someone said I\u2019m sinful for six days, and on Sunday I skillfully prove to everyone that I\u2019m not.',
'i.label':'Book','i.h':'Write to me','i.p':'A few lines are plenty: who\u2019s in the picture, roughly when, and where. I answer every note myself.','i.dt1':'Based in','i.dt2':'Working','i.dd2':'Tampa Bay and on location','i.dt3':'Languages','i.dd3':'English, Ukrainian',
'f.name':'Your name','f.email':'Email','f.session':'Session','f.contact':'Best way to reach you','f.phone':'Phone or WhatsApp (optional)','f.phoneph':'+1 727 000 0000','f.date':'Date, if you have one','f.msg':'A little about it','f.send':'Send','f.sending':'Sending',
'c.email':'Email','c.text':'Text','c.whatsapp':'WhatsApp',
'f.err':'Could you add your name, an email I can reply to, and the kind of session?','f.act':'Almost there. This form is waiting on a one-time activation email, so please try again a little later.','f.fail':'That didn\u2019t go through. Please try again in a moment.',
'd.label':'Received','d.h':'Thank you, {name}.','d.p':'Your note about {session}{when} is with me. I\u2019ll write back soon, usually within a day or two.','d.when':' on {date}','d.again':'Send another note',
'foot.top':'Back to top','foot.c':'All photographs \u00a9 Natalia Swan, 2026.',
'lb.close':'Close','lb.prevt':'Prev','lb.nextt':'Next','lb.prev':'Previous photograph','lb.next':'Next photograph','lb.label':'Photograph viewer','lb.open':'Open photograph {n}',
'aria.top':'Natalia Swan, back to top','aria.scroll':'Scroll to the work','aria.theme.dark':'Switch to dark','aria.theme.light':'Switch to light','aria.lang':'Switch language to Ukrainian',
'title':'Natalia Swan, Photographer \u00b7 St. Petersburg, Florida','desc':'Natalia Swan photographs people in natural light: portraits, families and kids, couples, and small businesses. Based in St. Petersburg, Florida. Sessions in English and Ukrainian.'
};
const UK={
'nav.work':'Роботи','nav.sessions':'Зйомки','nav.about':'Про мене','nav.book':'Записатися',
'theme.l':'День','theme.d':'Ніч','menu.open':'Меню','menu.close':'Закрити',
'menu.foot':'Сент-Пітерсберг, Флорида<br>Зйомки українською та англійською',
'hero.tag':'Фотографії людей у природному світлі','hero.loc':'Сент-Пітерсберг, Флорида','hero.list':'Портрети · Сім\u2019я · Пари · Бренди','hero.scroll':'Вниз',
'intro':'Привіт, я Наталія. Знімаю сім\u2019ї, дітей, пари та невеликі бізнеси при природному світлі — тут, у Сент-Пітерсберзі, і по всьому Тампа‑Бей. <em>Спокійні зйомки, щирі кадри та галерея, яку приємно переглядати.</em>',
'work.label':'Нові роботи','work.all':'Усі 17 фотографій',
's.label':'Зйомки','s.h':'Що я знімаю','s.note':'Кожна зйомка трохи інша, тому вартість я називаю після того, як ми поговоримо. Оберіть зйомку нижче — і форма заповниться сама.','s.go':'Записатися',
's.portraits.t':'Портрети','s.portraits.p':'Портрети','s.portraits.d':'Невимушені портрети — для себе, для роботи чи просто так. Спокійна година в гарному світлі.',
's.family.t':'Сім\u2019я <i>та</i> діти','s.family.p':'Сім\u2019я та діти','s.family.d':'Ваші рідні у власному темпі: вдома, в парку чи на пляжі.',
's.couples.t':'Пари','s.couples.p':'Пари','s.couples.d':'Заручини, річниці або тиха прогулянка вдвох. Також камерні весілля, навіть лише для двох.',
's.brand.t':'Бренди <i>та</i> бізнес','s.brand.p':'Бренди та бізнес','s.brand.d':'Фото для сайту, меню, товарів чи команди — такі, якими зручно користуватися.',
'st.label':'Як проходить запис','st.1t':'Напишіть кілька слів','st.1d':'Розкажіть, хто буде в кадрі, приблизно коли і де.','st.2t':'Невимушена зйомка при природному світлі','st.2d':'Жодних завчених поз. Я м\u2019яко підкажу, де стати і куди дивитися.','st.3t':'Приватна онлайн-галерея','st.3d':'Оберіть улюблені кадри й завантажте їх, щойно вони будуть готові.',
'about.label':'Про мене','about.h':'Привіт, я Наталія.',
'about.q':'Бо хтось сказав, що я грішний протягом шести днів, а в неділю я вправно доводжу всім, що я не грішний.',
'i.label':'Запис','i.h':'Напишіть мені','i.p':'Достатньо кількох рядків: хто в кадрі, приблизно коли і де. На кожне повідомлення я відповідаю сама.','i.dt1':'Живу в','i.dt2':'Працюю','i.dd2':'Тампа‑Бей і виїзні зйомки','i.dt3':'Мови','i.dd3':'українська, англійська',
'f.name':'Ваше ім\u2019я','f.email':'Електронна пошта','f.session':'Зйомка','f.contact':'Як зручніше зв\u2019язатися','f.phone':'Телефон або WhatsApp (за бажанням)','f.phoneph':'+1 727 000 0000','f.date':'Дата, якщо вже знаєте','f.msg':'Розкажіть коротко','f.send':'Надіслати','f.sending':'Надсилаю',
'c.email':'Пошта','c.text':'SMS','c.whatsapp':'WhatsApp',
'f.err':'Вкажіть, будь ласка, ім\u2019я, електронну пошту для відповіді та тип зйомки.','f.act':'Майже готово. Форма очікує одноразового підтвердження, тож спробуйте, будь ласка, трохи пізніше.','f.fail':'Не вдалося надіслати. Спробуйте, будь ласка, ще раз за хвилинку.',
'd.label':'Отримано','d.h':'Дякую, {name}.','d.p':'Ваше повідомлення щодо зйомки «{session}»{when} дійшло до мене. Відповім найближчим часом — зазвичай за день-два.','d.when':', бажана дата — {date},','d.again':'Написати ще раз',
'foot.top':'Нагору','foot.c':'Усі фотографії © Natalia Swan, 2026.',
'lb.close':'Закрити','lb.prevt':'Назад','lb.nextt':'Далі','lb.prev':'Попереднє фото','lb.next':'Наступне фото','lb.label':'Перегляд фотографій','lb.open':'Відкрити фото {n}',
'aria.top':'Natalia Swan, нагору','aria.scroll':'До робіт','aria.theme.dark':'Увімкнути темну тему','aria.theme.light':'Увімкнути світлу тему','aria.lang':'Switch language to English',
'title':'Natalia Swan — фотограф · Сент-Пітерсберг, Флорида','desc':'Natalia Swan знімає людей при природному світлі: портрети, сім\u2019ї та дітей, пари й невеликий бізнес. Сент-Пітерсберг, Флорида. Зйомки українською та англійською.'
};
const ALT={
'01':['A boy sitting beside a toy barn under a pine tree','Хлопчик сидить біля іграшкової ферми під сосною'],
'02':['A boy crouching on the driveway in front of a white house','Хлопчик присів на під\u2019їзній доріжці перед білим будинком'],
'03':['A boy laughing in a green shark sweater','Хлопчик сміється в зеленому светрі з акулою'],
'04':['A laughing boy mid-jump on a shaded driveway','Хлопчик сміється в стрибку на затіненій доріжці'],
'05':['A boy standing on the lawn, reaching up to a branch','Хлопчик стоїть на галявині й тягнеться до гілки'],
'06':['A boy bending down on the driveway','Хлопчик нахилився на доріжці'],
'07':['A boy kneeling on the driveway, looking at the camera','Хлопчик стоїть навколішки на доріжці й дивиться в камеру'],
'08':['A boy sitting on the lawn with a toy barn','Хлопчик сидить на траві з іграшковою фермою'],
'09':['A boy running across the lawn','Хлопчик біжить по галявині'],
'10':['A soft close detail of a boy\u2019s shoulder and ear','М\u2019яка деталь: плече й вухо хлопчика'],
'11':['A small figure on the driveway in front of a white house','Маленька постать на доріжці перед білим будинком'],
'12':['A boy sitting on the grass with a red toy barn','Хлопчик сидить на траві з червоною іграшковою фермою'],
'13':['A boy crouching on a quiet driveway','Хлопчик присів на тихій доріжці'],
'14':['A boy standing on the lawn, reaching up','Хлопчик стоїть на галявині й тягнеться вгору'],
'15':['A boy running toward the camera','Хлопчик біжить просто на камеру'],
'16':['A boy sitting on the grass with a toy barn','Хлопчик сидить на траві біля іграшкової ферми'],
'17':['A close portrait of a smiling boy','Портрет усміхненого хлопчика зблизька']
};
const DICT={en:EN,uk:UK};
let lang='uk';
const sub=(s,o)=>s.replace(/\{(\w+)\}/g,(m,k)=>o&&k in o?o[k]:m);
const T=(k,o)=>sub((DICT[lang][k]!==undefined?DICT[lang][k]:EN[k])||k,o);
const apply=()=>{
 const d=document;d.documentElement.lang=lang;
 d.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=T(el.dataset.i18n)});
 d.querySelectorAll('[data-i18n-html]').forEach(el=>{el.innerHTML=T(el.dataset.i18nHtml)});
 d.querySelectorAll('[data-i18n-aria]').forEach(el=>{el.setAttribute('aria-label',T(el.dataset.i18nAria))});
 d.querySelectorAll('[data-i18n-ph]').forEach(el=>{el.setAttribute('placeholder',T(el.dataset.i18nPh))});
 d.querySelectorAll('img[data-ph]').forEach(el=>{el.alt=ALT[el.dataset.ph][lang==='uk'?1:0]});
 let n=0;d.querySelectorAll('.work .pl').forEach(b=>{n++;b.setAttribute('aria-label',T('lb.open',{n:n}))});
 d.title=T('title');const m=d.querySelector('meta[name=description]');if(m)m.setAttribute('content',T('desc'));
 const lt=d.getElementById('langToggle');if(lt){lt.setAttribute('aria-label',T('aria.lang'));lt.dataset.lang=lang}
 d.dispatchEvent(new CustomEvent('langchange',{detail:lang}));
};
const set=(l,persist)=>{lang=l==='uk'?'uk':'en';if(persist){try{localStorage.setItem('ns-lang',lang)}catch(e){}}apply()};
window.NSI={t:T,get lang(){return lang},alt:n=>ALT[n][lang==='uk'?1:0],set:set};
let l=null;try{const q=new URLSearchParams(location.search).get('lang');l=(q==='uk'||q==='en')?q:localStorage.getItem('ns-lang')}catch(e){}
set(l==='en'?'en':'uk',false);
document.getElementById('langToggle').addEventListener('click',()=>{set(lang==='uk'?'en':'uk',true);if(new URLSearchParams(location.search).has('lang')){const u=new URL(location.href);u.searchParams.delete('lang');history.replaceState(null,'',u.pathname+u.search+u.hash)}});
})();
