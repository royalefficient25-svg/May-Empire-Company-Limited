const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
toggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? '×' : '☰';
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle?.setAttribute('aria-expanded', 'false');
  if (toggle) toggle.textContent = '☰';
}));
document.querySelector('#year').textContent = new Date().getFullYear();
const gallery = document.querySelector('#photo-gallery');
if (gallery) {
  for (let n = 1; n <= 42; n++) {
    const button = document.createElement('button');
    button.className = 'gallery-item';
    button.type = 'button';
    button.setAttribute('aria-label', `Open May Empire photo ${n}`);
    const img = document.createElement('img');
    img.src = `images/may-empire-${String(n).padStart(2, '0')}.webp`;
    img.alt = `May Empire photo ${n}`;
    img.loading = 'lazy';
    const caption = document.createElement('span');
    caption.textContent = `MAY EMPIRE · PHOTO ${String(n).padStart(2, '0')}`;
    button.append(img, caption);
    button.addEventListener('click', () => openLightbox(img.src, img.alt));
    gallery.append(button);
  }
}
const lightbox = document.createElement('div');
lightbox.className = 'lightbox';
lightbox.setAttribute('role', 'dialog');
lightbox.setAttribute('aria-modal', 'true');
lightbox.setAttribute('aria-label', 'Photo preview');
lightbox.innerHTML = '<button type="button" aria-label="Close photo preview">×</button><img alt="">';
document.body.append(lightbox);
const lightboxImage = lightbox.querySelector('img');
function openLightbox(src, alt) { lightboxImage.src = src; lightboxImage.alt = alt; lightbox.classList.add('open'); }
function closeLightbox() { lightbox.classList.remove('open'); lightboxImage.src = ''; }
lightbox.querySelector('button').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

// Lightweight trilingual interface (English, Myanmar, Japanese).
const translations = {
  my: {
    'HOME':'ပင်မစာမျက်နှာ','ABOUT US':'ကုမ္ပဏီအကြောင်း','JAPAN JOB OPPORTUNITIES':'ဂျပန်အလုပ်အကိုင်များ','JAPANESE LANGUAGE SCHOOL':'ဂျပန်စာသင်တန်းကျောင်း','STUDENT VISA':'ကျောင်းသားဗီဇာ','NEWS & UPDATES':'သတင်းနှင့် ကြေညာချက်များ','CONTACT US':'ဆက်သွယ်ရန်',
    'BUILD YOUR':'တည်ဆောက်လိုက်ပါ','FUTURE IN JAPAN':'ဂျပန်နိုင်ငံရှိ သင့်အနာဂတ်','Explore Job Opportunities':'အလုပ်အကိုင်များ ကြည့်ရန်','Learn Japanese':'ဂျပန်စာ လေ့လာရန်',
    'WELCOME TO':'ကြိုဆိုပါတယ်','GET TO KNOW US':'ကျွန်ုပ်တို့အကြောင်း','Trust & Transparency':'ယုံကြည်မှုနှင့် ပွင့်လင်းမြင်သာမှု','Fast & Accurate Services':'မြန်ဆန်တိကျသော ဝန်ဆောင်မှု','Professional Support':'ကျွမ်းကျင်သော ပံ့ပိုးကူညီမှု',
    'EXPLORE JOB':'ရှာဖွေလေ့လာပါ','OPPORTUNITIES IN JAPAN':'ဂျပန်နိုင်ငံရှိ အလုပ်အကိုင်အခွင့်အလမ်းများ','LEARN JAPANESE':'ဂျပန်စာ လေ့လာပါ','WITH US':'ကျွန်ုပ်တို့နှင့်အတူ','OUR PHOTO':'ကျွန်ုပ်တို့၏ ဓာတ်ပုံ','GALLERY':'မှတ်တမ်းဓာတ်ပုံများ','NEWS &':'သတင်းနှင့်','UPDATES':'ကြေညာချက်များ','STUDY IN':'ပညာသင်ကြားပါ','JAPAN':'ဂျပန်နိုင်ငံတွင်','Call Now':'ယခု ဖုန်းဆက်ရန်',
    'Your Trusted Partner for Opportunities in Japan.':'ဂျပန်နိုင်ငံရှိ အခွင့်အလမ်းများအတွက် ယုံကြည်စိတ်ချရသော မိတ်ဖက်။',
    'Latest updates are coming soon.':'နောက်ဆုံးရသတင်းများကို မကြာမီ ဖော်ပြပေးပါမည်။'
  },
  ja: {
    'HOME':'ホーム','ABOUT US':'会社概要','JAPAN JOB OPPORTUNITIES':'日本での仕事','JAPANESE LANGUAGE SCHOOL':'日本語学校','STUDENT VISA':'留学ビザ','NEWS & UPDATES':'お知らせ','CONTACT US':'お問い合わせ',
    'BUILD YOUR':'日本で築こう','FUTURE IN JAPAN':'あなたの未来を','Explore Job Opportunities':'求人情報を見る','Learn Japanese':'日本語を学ぶ',
    'WELCOME TO':'ようこそ','GET TO KNOW US':'私たちについて','Trust & Transparency':'信頼と透明性','Fast & Accurate Services':'迅速で正確なサービス','Professional Support':'専門的なサポート',
    'EXPLORE JOB':'探してみましょう','OPPORTUNITIES IN JAPAN':'日本での仕事の機会','LEARN JAPANESE':'日本語を学ぼう','WITH US':'私たちと一緒に','OUR PHOTO':'フォト','GALLERY':'ギャラリー','NEWS &':'ニュースと','UPDATES':'お知らせ','STUDY IN':'日本で','JAPAN':'学ぼう','Call Now':'電話する',
    'Your Trusted Partner for Opportunities in Japan.':'日本でのチャンスをつなぐ、信頼できるパートナー。',
    'Latest updates are coming soon.':'最新情報を近日公開します。'
  }
};
const originalText = new Map();
function collectTextNodes(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes=[]; while(walker.nextNode()) { const n=walker.currentNode; if(n.nodeValue.trim()) nodes.push(n); }
  return nodes;
}
const translatableNodes = collectTextNodes(document.body);
translatableNodes.forEach(n=>originalText.set(n,n.nodeValue));
function setLanguage(lang) {
  translatableNodes.forEach(n=>{
    const base=originalText.get(n);
    if(lang==='en'){n.nodeValue=base;return;}
    let value=base;
    const dict=translations[lang];
    Object.keys(dict).sort((a,b)=>b.length-a.length).forEach(key=>{ value=value.split(key).join(dict[key]); });
    n.nodeValue=value;
  });
  document.documentElement.lang=lang==='my'?'my':lang;
  document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===lang)));
  try{localStorage.setItem('may-empire-language',lang);}catch(e){}
}
document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>setLanguage(b.dataset.lang)));
let savedLanguage='en'; try{savedLanguage=localStorage.getItem('may-empire-language')||'en';}catch(e){}
setLanguage(savedLanguage);
