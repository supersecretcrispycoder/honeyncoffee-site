(()=>{
const EN={
'nav.work':'Work','nav.sessions':'Sessions','nav.studio':'Studio','nav.book':'Book',
'theme.l':'Light','theme.d':'Dark','menu.open':'Menu','menu.close':'Close',
'menu.foot':'St. Petersburg, Florida<br>Sessions in English &amp; Ukrainian',
'hero.tag':'Portrait, family & brand photography','hero.loc':'St. Petersburg, Florida','hero.list':'Portraits · Family · Couples · Brands','hero.scroll':'Scroll',
'intro':'Portrait, family, couples and brand photography in St. Petersburg and around Tampa Bay. <em>Relaxed sessions, honest pictures, and a gallery you\u2019ll want to look at.</em>',
'work.label':'Recent work','work.all':'View all {n} photographs','hero.sr':' \u2014 Portrait & Brand Photographer in St. Petersburg, Florida',
's.label':'Sessions','s.h':'What I photograph','s.note':'Every session is a little different, so I quote each one after we\u2019ve talked. Pick one below and the form will fill itself in.','s.go':'Book',
's.portraits.t':'Portraits','s.portraits.p':'Portraits','s.portraits.d':'Relaxed portraits for you, your work, or just because. A calm hour in good light.',
's.family.t':'Family <i>&amp;</i> Kids','s.family.p':'Family &amp; Kids','s.family.d':'Your people at their own pace: at home, at the park, at the beach.',
's.couples.t':'Couples','s.couples.p':'Couples','s.couples.d':'Engagements, anniversaries, or a quiet walk together. Small weddings and elopements too.',
's.brand.t':'Brand <i>&amp;</i> Commercial','s.brand.p':'Brand &amp; Commercial','s.brand.d':'Photos for your website, menu, products or team, made to be used.',
'st.label':'How booking works','st.1t':'Send a quick note','st.1d':'Tell me who\u2019s in the picture, roughly when, and where.','st.2t':'A relaxed, natural-light shoot','st.2d':'No stiff poses. I\u2019ll gently show you where to stand and where to look.','st.3t':'Your private online gallery','st.3d':'Pick your favorites and download them as soon as they\u2019re ready.',
'st2.label':'Studio','st2.h':'Calm direction, sharp photographs.',
'st2.p':'Natalia Swan Studio is a portrait, family and brand photography studio in St. Petersburg, working across Tampa Bay. Every session is directed calmly from the first minute to the last, so nobody has to guess where to stand or what to do with their hands. You leave with sharp, natural photographs you can actually use, and sessions run in English or Ukrainian.',
'i.label':'Book','i.h':'Write to me','i.p':'A few lines are plenty: who\u2019s in the picture, roughly when, and where. I answer every note myself.','i.dt1':'Based in','i.dt2':'Working','i.dd2':'Tampa Bay and on location','i.dt3':'Languages','i.dd3':'English, Ukrainian',
'f.name':'Your name','f.email':'Email','f.session':'Session','f.contact':'Best way to reach you','f.phone':'Phone or WhatsApp (optional)','f.phoneph':'+1 727 000 0000','f.date':'Date, if you have one','f.msg':'A little about it','f.send':'Send','f.sending':'Sending',
'c.email':'Email','c.text':'Text','c.whatsapp':'WhatsApp',
'f.err':'Could you add your name, an email I can reply to, and the kind of session?','f.act':'Almost there. This form is waiting on a one-time activation email, so please try again a little later.','f.fail':'That didn\u2019t go through. Please try again in a moment.',
'd.label':'Received','d.h':'Thank you, {name}.','d.p':'Your note about {session}{when} is with me. I\u2019ll write back soon, usually within a day or two.','d.when':' on {date}','d.again':'Send another note',
'foot.top':'Back to top','foot.c':'All photographs \u00a9 Natalia Swan, 2026.',
'lb.close':'Close','lb.prevt':'Prev','lb.nextt':'Next','lb.prev':'Previous photograph','lb.next':'Next photograph','lb.label':'Photograph viewer','lb.open':'Open photograph {n}',
'aria.top':'Natalia Swan, back to top','aria.scroll':'Scroll to the work','aria.theme.dark':'Switch to dark','aria.theme.light':'Switch to light','aria.lang':'Switch language to Ukrainian',
'title':'Natalia Swan \u2014 Portrait & Brand Photographer in St. Petersburg & Tampa Bay','desc':'Portrait, family, couples and brand photographer in St. Petersburg, FL, serving Tampa, Clearwater and all of Tampa Bay. Sessions in English and Ukrainian.'
};
const UK={
'nav.work':'Роботи','nav.sessions':'Зйомки','nav.studio':'Студія','nav.book':'Записатися',
'theme.l':'День','theme.d':'Ніч','menu.open':'Меню','menu.close':'Закрити',
'menu.foot':'Сент-Пітерсберг, Флорида<br>Зйомки українською та англійською',
'hero.tag':'Портретна, сімейна та бренд-фотографія','hero.loc':'Сент-Пітерсберг, Флорида','hero.list':'Портрети · Сім\u2019я · Пари · Бренди','hero.scroll':'Вниз',
'intro':'Портретна, сімейна, парна та бренд-фотографія в Сент-Пітерсберзі й по всьому Тампа\u2011Бей. <em>Спокійні зйомки, щирі кадри та галерея, яку приємно переглядати.</em>',
'work.label':'Нові роботи','work.all':'Усі фотографії ({n})','hero.sr':' — фотографка: портрети та бренди в Сент-Пітерсберзі, Флорида',
's.label':'Зйомки','s.h':'Що я знімаю','s.note':'Кожна зйомка трохи інша, тому вартість я називаю після того, як ми поговоримо. Оберіть зйомку нижче — і форма заповниться сама.','s.go':'Записатися',
's.portraits.t':'Портрети','s.portraits.p':'Портрети','s.portraits.d':'Невимушені портрети — для себе, для роботи чи просто так. Спокійна година в гарному світлі.',
's.family.t':'Сім\u2019я <i>та</i> діти','s.family.p':'Сім\u2019я та діти','s.family.d':'Ваші рідні у власному темпі: вдома, в парку чи на пляжі.',
's.couples.t':'Пари','s.couples.p':'Пари','s.couples.d':'Заручини, річниці або тиха прогулянка вдвох. Також камерні весілля, навіть лише для двох.',
's.brand.t':'Бренди <i>та</i> бізнес','s.brand.p':'Бренди та бізнес','s.brand.d':'Фото для сайту, меню, товарів чи команди — такі, якими зручно користуватися.',
'st.label':'Як проходить запис','st.1t':'Напишіть кілька слів','st.1d':'Розкажіть, хто буде в кадрі, приблизно коли і де.','st.2t':'Невимушена зйомка при природному світлі','st.2d':'Жодних завчених поз. Я м\u2019яко підкажу, де стати і куди дивитися.','st.3t':'Приватна онлайн-галерея','st.3d':'Оберіть улюблені кадри й завантажте їх, щойно вони будуть готові.',
'st2.label':'Студія','st2.h':'Спокійна атмосфера, чіткі кадри.',
'st2.p':'Студія Natalia Swan — це портретна, сімейна та бренд-фотографія в Сент-Пітерсберзі й по всьому Тампа\u2011Бей. Кожну зйомку ми ведемо спокійно від першої до останньої хвилини, тож ніхто не гадає, де стати і що робити з руками. Ви отримуєте чіткі, природні фотографії, якими справді можна користуватися, а працювати можна українською або англійською.',
'i.label':'Запис','i.h':'Напишіть мені','i.p':'Достатньо кількох рядків: хто в кадрі, приблизно коли і де. На кожне повідомлення я відповідаю сама.','i.dt1':'Живу в','i.dt2':'Працюю','i.dd2':'Тампа‑Бей і виїзні зйомки','i.dt3':'Мови','i.dd3':'українська, англійська',
'f.name':'Ваше ім\u2019я','f.email':'Електронна пошта','f.session':'Зйомка','f.contact':'Як зручніше зв\u2019язатися','f.phone':'Телефон або WhatsApp (за бажанням)','f.phoneph':'+1 727 000 0000','f.date':'Дата, якщо вже знаєте','f.msg':'Розкажіть коротко','f.send':'Надіслати','f.sending':'Надсилаю',
'c.email':'Пошта','c.text':'SMS','c.whatsapp':'WhatsApp',
'f.err':'Вкажіть, будь ласка, ім\u2019я, електронну пошту для відповіді та тип зйомки.','f.act':'Майже готово. Форма очікує одноразового підтвердження, тож спробуйте, будь ласка, трохи пізніше.','f.fail':'Не вдалося надіслати. Спробуйте, будь ласка, ще раз за хвилинку.',
'd.label':'Отримано','d.h':'Дякую, {name}.','d.p':'Ваше повідомлення щодо зйомки «{session}»{when} дійшло до мене. Відповім найближчим часом — зазвичай за день-два.','d.when':', бажана дата — {date},','d.again':'Написати ще раз',
'foot.top':'Нагору','foot.c':'Усі фотографії © Natalia Swan, 2026.',
'lb.close':'Закрити','lb.prevt':'Назад','lb.nextt':'Далі','lb.prev':'Попереднє фото','lb.next':'Наступне фото','lb.label':'Перегляд фотографій','lb.open':'Відкрити фото {n}',
'aria.top':'Natalia Swan, нагору','aria.scroll':'До робіт','aria.theme.dark':'Увімкнути темну тему','aria.theme.light':'Увімкнути світлу тему','aria.lang':'Switch language to English',
'title':'Natalia Swan — фотографка: портрети та бренди в Сент-Пітерсберзі й Тампа\u2011Бей','desc':'Фотографка в Сент-Пітерсберзі, Флорида: портрети, сім\u2019ї, пари та бренди в Тампі, Клірвотері й усьому Тампа\u2011Бей. Зйомки українською та англійською.'
};
const ALT={
'poodle':['A brown poodle wearing a black turtleneck','Коричневий пудель у чорному гольфі'],
'puppy':['A wet puppy with a spiky mohawk sitting in a sink','Мокре цуценя зі скуйовдженим чубчиком сидить у раковині'],
'action':['A photographer in profile adjusting her camera on a studio set','Фотографка в профіль налаштовує камеру на студійній зйомці'],
'kneel':['A photographer kneeling with her camera beside studio lights','Фотографка стоїть навколішки з камерою біля студійного світла'],
'silhouette':['Silhouette of a photographer holding a long lens','Силует фотографки з довгим об\u2019єктивом'],
'tripod':['A photographer working behind a camera on a tripod in a white studio','Фотографка працює за камерою на штативі у білій студії'],
'blazer':['A woman in a black blazer seated beside a camera on a tripod','Жінка в чорному піджаку сидить біля камери на штативі'],
'smile':['A smiling woman holding her camera, black and white portrait','Усміхнена жінка з камерою, чорно-біле портрет'],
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
let lang='en';
const sub=(s,o)=>s.replace(/\{(\w+)\}/g,(m,k)=>o&&k in o?o[k]:m);
const T=(k,o)=>sub((DICT[lang][k]!==undefined?DICT[lang][k]:EN[k])||k,o);
const apply=()=>{
 const d=document;d.documentElement.lang=lang;
 const N=d.querySelectorAll('.lib span').length;
 d.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=T(el.dataset.i18n,{n:N})});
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
set(l==='uk'?'uk':'en',false);
document.getElementById('langToggle').addEventListener('click',()=>{set(lang==='uk'?'en':'uk',true);if(new URLSearchParams(location.search).has('lang')){const u=new URL(location.href);u.searchParams.delete('lang');history.replaceState(null,'',u.pathname+u.search+u.hash)}});
})();
