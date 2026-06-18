/* ============================================
   AI TOOLCOR FESTIVAL — APP.JS (FINAL)
   Domain: festivalwishes.aitoolcor.com
   ============================================ */
'use strict';

/* ===== FESTIVAL DATA (18 Jun 2026 → Jun 2027) ===== */
const FESTIVALS = {
  'rath-yatra':       { name:'Rath Yatra',         emoji:'🛕', date:'2026-06-28', gradient:'linear-gradient(135deg,#ffb088,#ff8aa8)',  cat:'hindu',     msgs:['Jai Jagannath! May Lord Jagannath\'s chariot bring joy to your life! 🛕✨','Wishing you a blessed Rath Yatra! May all obstacles be removed! 🙏','May Lord Jagannath guide your path with love and wisdom! ❤️','Let the divine journey of Rath Yatra fill your heart with devotion! 🌺','Jai Jagannath Swami! Happy Rath Yatra! 🎊'] },
  'guru-purnima':     { name:'Guru Purnima',       emoji:'🙏', date:'2026-07-10', gradient:'linear-gradient(135deg,#ffd4b8,#ffb088)',  cat:'hindu',     msgs:['Happy Guru Purnima! Gratitude to all teachers who light our way! 🙏✨','A guru shapes our destiny — thank you for your guidance! 📚','Wishing you a Guru Purnima filled with knowledge and wisdom! 🌟','Saluting every teacher who inspires greatness! ❤️','Guru Brahma, Guru Vishnu — Happy Guru Purnima! 🪔'] },
  'muharram':         { name:'Muharram',           emoji:'🌙', date:'2026-07-17', gradient:'linear-gradient(135deg,#b8a4d4,#9b7dc4)',  cat:'muslim',    msgs:['May Allah grant peace and blessings this Muharram. 🌙🤲','Remembering the great sacrifice of Imam Hussain. 🙏','Wishing you a peaceful and blessed Muharram. ✨','May this sacred month bring you closer to Allah. ❤️','Muharram Mubarak — may your faith grow stronger! 🌟'] },
  'independence-day': { name:'Independence Day',   emoji:'🇮🇳', date:'2026-08-15', gradient:'linear-gradient(135deg,#ffb088,#a8e0d4)',  cat:'national',  msgs:['Happy Independence Day! Jai Hind! Proud to be Indian! 🇮🇳✨','Saluting every freedom fighter who gave us liberty! 🙏','May the tricolour always fly high with pride! 🌟','Freedom is our right — let\'s honour it always! ❤️','Vande Mataram! Celebrating free India! 🎊'] },
  'raksha-bandhan':   { name:'Raksha Bandhan',     emoji:'🪢', date:'2026-08-20', gradient:'linear-gradient(135deg,#ffb3c6,#ff8aa8)',  cat:'hindu',     msgs:['Happy Raksha Bandhan! May our bond grow stronger every year! 🪢❤️','Celebrating the beautiful bond of love between siblings! 💕','You are the best sibling anyone could ask for! ✨','May this sacred thread protect you always! 🙏','Wishing you joy and happiness this Rakhi! 🎊'] },
  'janmashtami':      { name:'Janmashtami',        emoji:'🦚', date:'2026-08-25', gradient:'linear-gradient(135deg,#b8a4d4,#ffb088)',  cat:'hindu',     msgs:['Happy Janmashtami! Jai Shri Krishna! 🦚✨','May Lord Krishna fill your life with love, butter and joy! 🙏','Hathi ghoda paalki, jai kanhaiya laal ki! 🎊','Wishing you a Janmashtami full of devotion! ❤️','May Kanha\'s flute melody bring peace to your soul! 🎵'] },
  'ganesh-chaturthi': { name:'Ganesh Chaturthi',   emoji:'🐘', date:'2026-09-05', gradient:'linear-gradient(135deg,#f5915d,#ffb088)',  cat:'hindu',     msgs:['Ganpati Bappa Morya! May Lord Ganesha remove all obstacles! 🐘🙏','Happy Ganesh Chaturthi! Wishing you wisdom and success! ✨','Mangal Murti Morya! May Bappa bless your home! 🌺','Celebrating the arrival of our beloved Vighnaharta! 🎊','May Lord Ganesha guide you to prosperity! 🌟'] },
  'teachers-day':     { name:'Teachers Day',       emoji:'👨‍🏫', date:'2026-09-05', gradient:'linear-gradient(135deg,#b3dcff,#b8a4d4)',  cat:'special',   msgs:['Happy Teachers Day! Thank you for shaping our futures! 🙏✨','A great teacher inspires greatness forever! 📚','Saluting all teachers on Dr. Radhakrishnan\'s birthday! 🌟','You are more than a teacher — you are a life changer! ❤️','Wishing every teacher a wonderful day! 🎊'] },
  'onam':             { name:'Onam',               emoji:'🌸', date:'2026-09-08', gradient:'linear-gradient(135deg,#a8e0d4,#ffb088)',  cat:'hindu',     msgs:['Happy Onam! Wishing you prosperity and joy! 🌸✨','Onam Ashamsakal! May King Mahabali bless your home! 🙏','Celebrating Kerala\'s harvest festival with love! 🌾','May the spirit of Onam fill your heart with happiness! ❤️','Pookalam, Sadya and joy — Happy Onam! 🎊'] },
  'gandhi-jayanti':   { name:'Gandhi Jayanti',     emoji:'🕊️', date:'2026-10-02', gradient:'linear-gradient(135deg,#a8e0d4,#d4f0e7)',  cat:'national',  msgs:['Remembering Bapu on Gandhi Jayanti! 🕊️🙏','Be the change you wish to see — Mahatma Gandhi ✨','Saluting the Father of our Nation! 🌟','Ahimsa and truth — the greatest weapons. Jai Bapu! ❤️','Non-violence is the greatest force! 🎊'] },
  'navratri':         { name:'Navratri',           emoji:'💃', date:'2026-10-11', gradient:'linear-gradient(135deg,#ffb3c6,#ffb088)',  cat:'hindu',     msgs:['Happy Navratri! May Maa Durga bless you with strength! 💃🙏','Wishing you nine nights of devotion and joy! ✨','Jai Mata Di! May all your prayers be answered! 🌺','Let the rhythm of Garba fill your heart! 🎵','May Navratri energy empower your life! ❤️'] },
  'dussehra':         { name:'Dussehra',           emoji:'🏹', date:'2026-10-20', gradient:'linear-gradient(135deg,#ffd4b8,#f5915d)',  cat:'hindu',     msgs:['Happy Dussehra! Victory of good over evil! 🏹✨','May Lord Rama bless you with courage! 🙏','Let truth always triumph in your life! 🌟','Celebrating the triumph of righteousness! ❤️','May you conquer all evil! 🎊'] },
  'karva-chauth':     { name:'Karva Chauth',       emoji:'🌕', date:'2026-10-29', gradient:'linear-gradient(135deg,#ff8aa8,#ffb088)',  cat:'hindu',     msgs:['Happy Karva Chauth! May your love shine like the moon! 🌕❤️','Celebrating the beautiful bond of marriage! 💕','May your married life be blessed forever! ✨','Love that fasts for you lasts forever! 🙏','Wishing every couple a blessed Karva Chauth! 🎊'] },
  'diwali':           { name:'Diwali',             emoji:'🪔', date:'2026-11-08', gradient:'linear-gradient(135deg,#ffb088,#ff8aa8)',  cat:'hindu',     msgs:['Happy Diwali! May the festival of lights fill your home with joy! 🪔✨','Wishing you wealth, health and happiness this Diwali! 🎆','Shubh Deepavali! May Goddess Lakshmi bless your home! 🙏','Let every diya light up hope in your heart! ❤️','May this Diwali bring the brightest sparkle to your life! 🌟'] },
  'bhai-dooj':        { name:'Bhai Dooj',          emoji:'👫', date:'2026-11-10', gradient:'linear-gradient(135deg,#ffb3c6,#ffd4b8)',  cat:'hindu',     msgs:['Happy Bhai Dooj! Celebrating the bond of siblings! 👫❤️','May our brother-sister love grow stronger! 💕','Wishing you happiness and love on Bhai Dooj! ✨','You are the best sibling in the world! 🙏','Happy Bhai Dooj! Stay blessed always! 🎊'] },
  'childrens-day':    { name:'Children\'s Day',    emoji:'🧒', date:'2026-11-14', gradient:'linear-gradient(135deg,#b3dcff,#ffb3c6)',  cat:'special',   msgs:['Happy Children\'s Day! Stay innocent and curious forever! 🧒✨','Kids make the world brighter and more beautiful! 🎈','Wishing all children a magical and joyful day! 🌟','Celebrating childhood on Chacha Nehru\'s birthday! ❤️','Every child is a star — keep shining! 🎊'] },
  'chhath-puja':      { name:'Chhath Puja',        emoji:'🌅', date:'2026-11-15', gradient:'linear-gradient(135deg,#f5915d,#ffe8a3)',  cat:'hindu',     msgs:['Happy Chhath Puja! May Surya Dev bless your family! 🌅🙏','Chhathi Maiya ki kripa aap par bani rahe! ✨','Wishing you a blessed Chhath Puja! 🌟','May the holy sun bring prosperity! ❤️','Celebrating the great festival of faith! 🎊'] },
  'guru-nanak':       { name:'Guru Nanak Jayanti', emoji:'🪯', date:'2026-11-24', gradient:'linear-gradient(135deg,#ffd4b8,#ffe8a3)',  cat:'sikh',      msgs:['Happy Gurpurab! Waheguru bless you always! 🪯🙏','Waheguru Ji Ka Khalsa, Waheguru Ji Ki Fateh! ✨','May Guru Nanak Dev Ji\'s teachings guide your path! 🌟','Celebrating the light of Guru Nanak! ❤️','Nanak Naam Chardhi Kala! 🎊'] },
  'christmas':        { name:'Christmas',          emoji:'🎄', date:'2026-12-25', gradient:'linear-gradient(135deg,#a8e0d4,#ff8aa8)',  cat:'christian', msgs:['Merry Christmas! May your home be filled with love and joy! 🎄✨','Wishing you a Christmas full of warmth and beautiful memories! 🎅','May the spirit of Christmas bring you hope and happiness! ❤️','Ho Ho Ho! Merry Christmas! 🎁','May this Christmas be bright and blessed! 🌟'] },
  'new-year-eve':     { name:'New Year Eve',       emoji:'🎆', date:'2026-12-31', gradient:'linear-gradient(135deg,#b8a4d4,#ffb3c6)',  cat:'special',   msgs:['Happy New Year Eve! Let\'s celebrate the year gone by! 🎆✨','Cheers to amazing memories and new beginnings! 🥂','Goodbye 2026, Welcome 2027! 🌟','May the last night of the year be magical! ❤️','Let\'s welcome the new year! 🎊'] },
  'new-year':         { name:'New Year 2027',      emoji:'🎉', date:'2027-01-01', gradient:'linear-gradient(135deg,#ffb088,#b8a4d4)',  cat:'special',   msgs:['Happy New Year 2027! May it bring endless joy and success! 🎉✨','Cheers to new beginnings and fresh dreams! 🥂','Wishing you a year full of health and prosperity! 🌟','May 2027 be your best year yet! ❤️','New year, new hopes — make it count! 🎊'] },
  'lohri':            { name:'Lohri',              emoji:'🔥', date:'2027-01-13', gradient:'linear-gradient(135deg,#f5915d,#ff8aa8)',  cat:'hindu',     msgs:['Happy Lohri! May the bonfire burn away all sorrows! 🔥✨','Wishing you warmth, joy and a plentiful harvest! 🌾','Lohri di lakh lakh vadhaiyan! 🙏','May the fire of Lohri light up your life! ❤️','Dance around the bonfire! 🎊'] },
  'makar-sankranti':  { name:'Makar Sankranti',    emoji:'🪁', date:'2027-01-14', gradient:'linear-gradient(135deg,#ffe8a3,#b3dcff)',  cat:'hindu',     msgs:['Happy Makar Sankranti! May your life soar like a kite! 🪁✨','Til gud ghya, god god bola! 🍬','May the sun bring warmth and prosperity! ☀️','Wishing you a harvest of happiness! 🌾','Let your dreams fly high! 🎊'] },
  'pongal':           { name:'Pongal',             emoji:'🍚', date:'2027-01-14', gradient:'linear-gradient(135deg,#a8e0d4,#ffe8a3)',  cat:'hindu',     msgs:['Happy Pongal! May your home overflow with abundance! 🍚✨','Pongalo Pongal! Wishing you prosperity! 🌾','May this harvest festival bring joy! 🙏','Celebrating the bounty of nature! ❤️','Sweet Pongal, sweet life! 🎊'] },
  'republic-day':     { name:'Republic Day',       emoji:'🇮🇳', date:'2027-01-26', gradient:'linear-gradient(135deg,#ffb088,#a8e0d4)',  cat:'national',  msgs:['Happy Republic Day! Jai Hind! 🇮🇳✨','Proud to be Indian! Celebrating our Constitution! 📜','Saluting the heroes who built our republic! 🙏','May patriotism guide us always! ❤️','Vande Mataram! Happy Republic Day! 🎊'] },
  'vasant-panchami':  { name:'Vasant Panchami',    emoji:'📚', date:'2027-01-31', gradient:'linear-gradient(135deg,#ffe8a3,#a8e0d4)',  cat:'hindu',     msgs:['Happy Vasant Panchami! May Goddess Saraswati bless you! 📚🙏','Wishing you knowledge, wisdom and success! ✨','May the colors of spring fill your life with joy! 🌼','Saraswati Vandana — celebrate learning! ❤️','Wishing students a blessed Vasant Panchami! 🎊'] },
  'valentines-day':   { name:'Valentine\'s Day',   emoji:'❤️', date:'2027-02-14', gradient:'linear-gradient(135deg,#ffb3c6,#ff8aa8)',  cat:'special',   msgs:['Happy Valentine\'s Day! You make my world brighter! ❤️✨','Love grows stronger every day with you! 💕','You are my forever Valentine! 🌹','Sending all my love to you! 🙏','Together is the most beautiful place to be! 🎊'] },
  'maha-shivratri':   { name:'Maha Shivratri',    emoji:'🕉️', date:'2027-03-01', gradient:'linear-gradient(135deg,#b8a4d4,#9b7dc4)',  cat:'hindu',     msgs:['Har Har Mahadev! May Lord Shiva bless you always! 🕉️🙏','Happy Maha Shivratri! ✨','Om Namah Shivaya! 🌟','May Shiva destroy all negativity! ❤️','Bhole Shankar ki Jai! 🎊'] },
  'holi':             { name:'Holi',               emoji:'🎨', date:'2027-03-14', gradient:'linear-gradient(135deg,#ffb3c6,#b8a4d4)',  cat:'hindu',     msgs:['Happy Holi! May colors of joy fill your life! 🎨✨','Holi hai! Let\'s celebrate with love and laughter! 🌈','May every color bring happiness! 💕','Rang barse! Wishing you a vibrant Holi! 🎊','Let colors wash away worries! ❤️'] },
  'eid-ul-fitr':      { name:'Eid ul-Fitr',        emoji:'🌙', date:'2027-03-21', gradient:'linear-gradient(135deg,#a8e0d4,#ffe8a3)',  cat:'muslim',    msgs:['Eid Mubarak! May Allah bless you with happiness! 🌙✨','Wishing you and your family a blessed Eid! 🤲','May this Eid bring peace and togetherness! ❤️','Eid Saeed! 🌟','Celebrating the spirit of Eid with gratitude! 🎊'] },
  'good-friday':      { name:'Good Friday',        emoji:'✝️', date:'2027-03-26', gradient:'linear-gradient(135deg,#b8a4d4,#9b7dc4)',  cat:'christian', msgs:['Blessings on this Good Friday! ✝️🙏','May the Lord\'s sacrifice bring you peace! ✨','Remembering His love and sacrifice! ❤️','Good Friday reminds us of greatest love! 🌟','May His grace shine upon you! 🎊'] },
  'easter':           { name:'Easter',             emoji:'🐰', date:'2027-03-28', gradient:'linear-gradient(135deg,#ffb3c6,#ffd4b8)',  cat:'christian', msgs:['Happy Easter! He is risen! 🐰✨','May Easter fill your heart with hope! 🌷','Wishing you a blessed Easter! 🙏','Celebrate the miracle of resurrection! ❤️','Easter blessings to your family! 🎊'] },
  'ram-navami':       { name:'Ram Navami',         emoji:'🏹', date:'2027-04-06', gradient:'linear-gradient(135deg,#ffd4b8,#f5915d)',  cat:'hindu',     msgs:['Jai Shri Ram! Happy Ram Navami! 🏹🙏','May Lord Rama bless you with strength! ✨','Wishing you a divine Ram Navami! 🌟','Celebrate the birth of Maryada Purushottam! ❤️','Ram Navami ki shubhkamnayein! 🎊'] },
  'mahavir-jayanti':  { name:'Mahavir Jayanti',    emoji:'🪷', date:'2027-04-10', gradient:'linear-gradient(135deg,#ffe8a3,#a8e0d4)',  cat:'jain',      msgs:['Happy Mahavir Jayanti! May Ahimsa guide your life! 🪷🙏','Wishing you peace and enlightenment! ✨','Jai Mahavir! Live and let live! 🌟','May Lord Mahavir inspire you! ❤️','Non-violence is the greatest dharma! 🎊'] },
  'baisakhi':         { name:'Baisakhi',           emoji:'🌾', date:'2027-04-13', gradient:'linear-gradient(135deg,#ffe8a3,#f5915d)',  cat:'sikh',      msgs:['Happy Baisakhi! May your harvest be plentiful! 🌾✨','Baisakhi diyan lakh lakh vadhaiyan! 🙏','Wishing you joy and prosperity! 🌟','Celebrating the Sikh New Year! ❤️','May Waheguru bless you! 🎊'] },
  'ambedkar-jayanti': { name:'Ambedkar Jayanti',   emoji:'📖', date:'2027-04-14', gradient:'linear-gradient(135deg,#b3dcff,#b8a4d4)',  cat:'national',  msgs:['Jai Bhim! Remembering Babasaheb Ambedkar! 📖🙏','Salute to the architect of our Constitution! ✨','May his ideals guide us always! 🌟','Education is the most powerful weapon! ❤️','Happy Ambedkar Jayanti! 🎊'] },
  'mothers-day':      { name:'Mother\'s Day',      emoji:'👩', date:'2027-05-09', gradient:'linear-gradient(135deg,#ffb3c6,#ffd4b8)',  cat:'special',   msgs:['Happy Mother\'s Day to the most amazing mom! 👩❤️','Love you Mom — you are my whole world! 💐','Thank you for everything, Mom! ✨','No one can replace a mother\'s love! 🙏','Wishing the best mom a beautiful day! 🎊'] },
  'buddha-purnima':   { name:'Buddha Purnima',     emoji:'☸️', date:'2027-05-13', gradient:'linear-gradient(135deg,#ffe8a3,#ffd4b8)',  cat:'buddhist',  msgs:['Happy Buddha Purnima! May peace fill your soul! ☸️🙏','Wishing you wisdom and enlightenment! ✨','Buddham Sharanam Gachhami! 🪷','May Buddha\'s teachings bring inner peace! ❤️','Celebrate compassion and kindness! 🎊'] },
  'eid-ul-adha':      { name:'Eid ul-Adha',        emoji:'🐐', date:'2027-05-28', gradient:'linear-gradient(135deg,#a8e0d4,#ffd4b8)',  cat:'muslim',    msgs:['Eid Mubarak! May Allah accept your sacrifices! 🐐🤲','Wishing you a blessed Eid ul-Adha! 🌙','May this Eid bring peace and prosperity! ✨','Eid Saeed! 🌟','Happy Eid ul-Adha to your family! 🎊'] },
  'fathers-day':      { name:'Father\'s Day',      emoji:'👨', date:'2027-06-20', gradient:'linear-gradient(135deg,#b3dcff,#b8a4d4)',  cat:'special',   msgs:['Happy Father\'s Day, Dad! You are my hero! 👨💙','Thank you for everything, Dad! ✨','A father\'s love is the foundation of strength! 🙏','Wishing the greatest dad a wonderful day! ❤️','No one is stronger than my father! 🎊'] }
};

const CATEGORIES = [
  { id:'all',       name:'All',       icon:'fas fa-star' },
  { id:'hindu',     name:'Hindu',     icon:'fas fa-om' },
  { id:'muslim',    name:'Muslim',    icon:'fas fa-mosque' },
  { id:'sikh',      name:'Sikh',      icon:'fas fa-khanda' },
  { id:'christian', name:'Christian', icon:'fas fa-cross' },
  { id:'jain',      name:'Jain',      icon:'fas fa-spa' },
  { id:'buddhist',  name:'Buddhist',  icon:'fas fa-dharmachakra' },
  { id:'national',  name:'National',  icon:'fas fa-flag' },
  { id:'special',   name:'Special',   icon:'fas fa-heart' }
];

const COLOR_THEMES = [
  { name:'Peach',    value:'linear-gradient(135deg,#ffb088,#ff8aa8)' },
  { name:'Lavender', value:'linear-gradient(135deg,#b8a4d4,#9b7dc4)' },
  { name:'Mint',     value:'linear-gradient(135deg,#a8e0d4,#6dc4ae)' },
  { name:'Pink',     value:'linear-gradient(135deg,#ffb3c6,#ff8aa8)' },
  { name:'Sunset',   value:'linear-gradient(135deg,#ffb088,#b8a4d4)' },
  { name:'Ocean',    value:'linear-gradient(135deg,#b3dcff,#b8a4d4)' },
  { name:'Gold',     value:'linear-gradient(135deg,#ffe8a3,#f5915d)' },
  { name:'Royal',    value:'linear-gradient(135deg,#9b7dc4,#5b52e0)' },
  { name:'Forest',   value:'linear-gradient(135deg,#a8e0d4,#138808)' },
  { name:'Rose',     value:'linear-gradient(135deg,#ff8aa8,#ec4899)' }
];

const TEMPLATES = [
  { id:'classic',  icon:'💎', name:'Classic' },
  { id:'elegant',  icon:'🌹', name:'Elegant' },
  { id:'festive',  icon:'🎊', name:'Festive' },
  { id:'minimal',  icon:'🤍', name:'Minimal' },
  { id:'royal',    icon:'👑', name:'Royal' }
];

const OCC_MSGS = {
  doctor:'Wishing our healing hero a joyful celebration!',
  engineer:'May your festival be perfectly engineered with happiness!',
  teacher:'Gratitude to the one who shapes futures!',
  student:'May this festival bring you success in life!',
  businessman:'Wishing you prosperity and growth this season!',
  farmer:'May your harvest of joy be abundant!',
  artist:'May your festival be as colorful as your art!',
  software:'May your festival be bug-free and full of joy! 😄',
  homemaker:'Wishing the heart of the family a beautiful festival!'
};

const SITE_URL = 'https://festivalwishes.aitoolcor.com';

/* ===== STATE ===== */
const state = {
  selectedFestival: null,
  selectedTemplate: 'classic',
  selectedColor: null,
  activeFilter: 'all'
};

/* ===== HELPERS ===== */
function daysUntil(d){
  const t=new Date();t.setHours(0,0,0,0);
  const x=new Date(d);x.setHours(0,0,0,0);
  return Math.ceil((x-t)/864e5);
}
function formatDate(d){
  return new Date(d).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});
}
function countdownText(days){
  if(days===0)return'🎉 Today!';
  if(days===1)return'Tomorrow';
  if(days<=30)return`${days} days`;
  return`${Math.ceil(days/30)} mo`;
}
function showToast(msg,type='info'){
  let c=document.querySelector('.toast-box');
  if(!c){c=document.createElement('div');c.className='toast-box';document.body.appendChild(c)}
  const t=document.createElement('div');
  t.className='toast '+type;
  t.innerHTML=`<i class="fas fa-${type==='success'?'check-circle':type==='error'?'times-circle':'info-circle'}"></i> ${msg}`;
  c.appendChild(t);
  setTimeout(()=>{t.style.opacity='0';t.style.transform='translateX(120%)';t.style.transition='all .3s';setTimeout(()=>t.remove(),300)},3000);
}

/* ===== NAVBAR ===== */
function initNavbar(){
  const nav=document.querySelector('.navbar');
  const ham=document.querySelector('.hamburger');
  const menu=document.querySelector('.nav-menu');
  if(nav)window.addEventListener('scroll',()=>nav.classList.toggle('scrolled',scrollY>30),{passive:true});
  if(ham&&menu){
    ham.onclick=()=>{ham.classList.toggle('active');menu.classList.toggle('active')};
    document.addEventListener('click',e=>{if(!ham.contains(e.target)&&!menu.contains(e.target)){ham.classList.remove('active');menu.classList.remove('active')}});
  }
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.onclick=e=>{
      const h=a.getAttribute('href');
      if(h.length>1){
        const t=document.querySelector(h);
        if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth',block:'start'});menu?.classList.remove('active');ham?.classList.remove('active')}
      }
    };
  });
}

/* ===== SCROLL TOP & FLOATING PREVIEW ===== */
function initScrollEffects(){
  const scrollBtn=document.querySelector('.scroll-top');
  const miniPreview=document.querySelector('.mini-preview-float');
  const createSection=document.getElementById('create');

  window.addEventListener('scroll',()=>{
    if(scrollBtn)scrollBtn.classList.toggle('show',scrollY>500);
    if(miniPreview&&createSection){
      const createBottom=createSection.offsetTop+createSection.offsetHeight;
      miniPreview.classList.toggle('show',scrollY>createBottom-200);
    }
  },{passive:true});

  if(scrollBtn)scrollBtn.onclick=()=>window.scrollTo({top:0,behavior:'smooth'});
  if(miniPreview)miniPreview.onclick=()=>document.getElementById('create')?.scrollIntoView({behavior:'smooth',block:'start'});
}

/* ===== FADE UP ===== */
function initFadeUp(){
  const els=document.querySelectorAll('.fade-up:not(.visible)');
  if(!els.length)return;
  const io=new IntersectionObserver(en=>{en.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}})},{threshold:.1});
  els.forEach(e=>io.observe(e));
}

/* ===== HERO SHOWCASE ===== */
function initHeroShowcase(){
  const card=document.getElementById('showcaseCard');
  const emoji=document.getElementById('showcaseEmoji');
  const title=document.getElementById('showcaseTitle');
  const date=document.getElementById('showcaseDate');
  const msg=document.getElementById('showcaseMsg');
  const countdown=document.getElementById('countdownStat');
  if(!card)return;
  const list=Object.entries(FESTIVALS).map(([id,f])=>({id,...f,days:daysUntil(f.date)})).filter(f=>f.days>=0).sort((a,b)=>a.days-b.days);
  if(!list.length)return;
  let i=0;
  function show(){
    const f=list[i];
    card.style.background=f.gradient;
    [emoji,title,date,msg].forEach(el=>{if(el){el.style.transition='opacity .3s';el.style.opacity='0'}});
    setTimeout(()=>{
      if(emoji)emoji.textContent=f.emoji;
      if(title)title.textContent=f.name;
      if(date)date.textContent=formatDate(f.date);
      if(msg)msg.textContent=f.msgs[0].slice(0,80)+'...';
      if(countdown){
        countdown.querySelector('strong').textContent=f.days;
        countdown.querySelector('small').textContent=f.days===0?'TODAY!':f.days===1?'DAY':'DAYS';
      }
      [emoji,title,date,msg].forEach(el=>{if(el)el.style.opacity='1'});
    },300);
    i=(i+1)%list.length;
  }
  show();
  setInterval(show,4500);
}

/* ===== FILTER BUTTONS ===== */
function renderFilters(){
  const bar=document.getElementById('filterBar');
  if(!bar)return;
  bar.innerHTML=CATEGORIES.map(c=>`<button class="ff-btn ${c.id==='all'?'active':''}" data-cat="${c.id}"><i class="${c.icon}"></i> ${c.name}</button>`).join('');
  bar.querySelectorAll('.ff-btn').forEach(b=>{
    b.onclick=()=>{
      bar.querySelectorAll('.ff-btn').forEach(x=>x.classList.remove('active'));
      b.classList.add('active');
      state.activeFilter=b.dataset.cat;
      renderFestivals();
    };
  });
}

/* ===== FESTIVAL TICKETS ===== */
function renderFestivals(){
  const grid=document.getElementById('festivalGrid');
  if(!grid)return;
  let list=Object.entries(FESTIVALS).map(([id,f])=>({id,...f,days:daysUntil(f.date)})).filter(f=>f.days>=0).sort((a,b)=>a.days-b.days);
  if(state.activeFilter!=='all')list=list.filter(f=>f.cat===state.activeFilter);
  if(!list.length){grid.innerHTML='<p style="text-align:center;color:var(--text-mid);padding:40px;grid-column:1/-1">No festivals found.</p>';return}
  grid.innerHTML=list.map(f=>`
    <div class="festival-ticket fade-up" data-id="${f.id}">
      <span class="ft-category-tag">${f.cat}</span>
      <div class="ft-strip" style="background:${f.gradient}">
        <span class="ft-strip-emoji">${f.emoji}</span>
      </div>
      <div class="ft-perforation"><div class="ft-dashed"></div></div>
      <div class="ft-body">
        <h3 class="ft-name">${f.name}</h3>
        <div class="ft-date-row"><i class="fas fa-calendar-alt"></i><span>${formatDate(f.date)}</span></div>
        <div class="ft-divider"></div>
        <div class="ft-bottom">
          <span class="ft-countdown ${f.days===0?'today':''}"><i class="fas fa-clock"></i> ${countdownText(f.days)}</span>
          <span class="ft-cta">Create <i class="fas fa-arrow-right"></i></span>
        </div>
      </div>
    </div>
  `).join('');
  grid.querySelectorAll('.festival-ticket').forEach(t=>{
    t.onclick=()=>{
      selectFestival(t.dataset.id);
      document.getElementById('create')?.scrollIntoView({behavior:'smooth',block:'start'});
    };
  });
  initFadeUp();
}

/* ===== CREATOR ===== */
function initCreator(){
  const fSel=document.getElementById('festivalSelect');
  if(!fSel)return;

  const list=Object.entries(FESTIVALS).map(([id,f])=>({id,...f,days:daysUntil(f.date)})).filter(f=>f.days>=0).sort((a,b)=>a.days-b.days);
  fSel.innerHTML='<option value="" disabled>Choose a festival...</option>'+list.map(f=>`<option value="${f.id}">${f.emoji} ${f.name} — ${formatDate(f.date)}</option>`).join('');

  const tplGrid=document.getElementById('tplGrid');
  if(tplGrid){
    tplGrid.innerHTML=TEMPLATES.map((t,i)=>`<div class="tpl-btn ${i===0?'active':''}" data-tpl="${t.id}"><span class="tpl-icon">${t.icon}</span><span class="tpl-name">${t.name}</span></div>`).join('');
    tplGrid.querySelectorAll('.tpl-btn').forEach(b=>{
      b.onclick=()=>{
        tplGrid.querySelectorAll('.tpl-btn').forEach(x=>x.classList.remove('active'));
        b.classList.add('active');
        state.selectedTemplate=b.dataset.tpl;
        updatePreview();
      };
    });
  }

  const colorGrid=document.getElementById('colorGrid');
  if(colorGrid){
    colorGrid.innerHTML=COLOR_THEMES.map(c=>`<div class="color-dot" data-color="${c.value}" title="${c.name}" style="background:${c.value}"></div>`).join('');
    colorGrid.querySelectorAll('.color-dot').forEach(d=>{
      d.onclick=()=>{
        colorGrid.querySelectorAll('.color-dot').forEach(x=>x.classList.remove('active'));
        d.classList.add('active');
        state.selectedColor=d.dataset.color;
        updatePreview();
      };
    });
  }

  document.getElementById('aiBtn')?.addEventListener('click',()=>{
    const fid=fSel.value;
    if(!fid){showToast('Please select a festival first!','error');return}
    const f=FESTIVALS[fid];
    const occ=document.getElementById('occInput').value;
    let m=f.msgs[Math.floor(Math.random()*f.msgs.length)];
    if(occ&&OCC_MSGS[occ])m=OCC_MSGS[occ]+' '+m;
    const to=document.getElementById('nameInput').value.trim();
    if(to)m=`Dear ${to}, `+m.charAt(0).toLowerCase()+m.slice(1);
    document.getElementById('msgInput').value=m;
    updatePreview();
    showToast('🤖 AI message generated!','success');
  });

  ['festivalSelect','nameInput','occInput','msgInput','fromInput','fontSelect'].forEach(id=>{
    const el=document.getElementById(id);
    if(!el)return;
    el.addEventListener('input',updatePreview);
    el.addEventListener('change',()=>{
      if(id==='festivalSelect'){
        state.selectedColor=null;
        colorGrid?.querySelectorAll('.color-dot').forEach(d=>d.classList.remove('active'));
        state.selectedFestival=el.value;
        const f=FESTIVALS[el.value];
        const msgIn=document.getElementById('msgInput');
        if(f&&msgIn)msgIn.value=f.msgs[0];
      }
      updatePreview();
    });
  });

  document.getElementById('downloadBtn')?.addEventListener('click',downloadCard);
  document.getElementById('copyBtn')?.addEventListener('click',copyText);
  document.getElementById('whatsappBtn')?.addEventListener('click',shareWhatsApp);
  document.getElementById('shareBtn')?.addEventListener('click',shareNative);

  if(list.length)selectFestival(list[0].id);
}

function selectFestival(id){
  state.selectedFestival=id;
  state.selectedColor=null;
  document.querySelectorAll('.color-dot').forEach(d=>d.classList.remove('active'));
  const fSel=document.getElementById('festivalSelect');
  if(fSel)fSel.value=id;
  const f=FESTIVALS[id];
  const msgIn=document.getElementById('msgInput');
  if(f&&msgIn)msgIn.value=f.msgs[0];
  updatePreview();
}

function updatePreview(){
  const fid=document.getElementById('festivalSelect')?.value||state.selectedFestival;
  if(!fid)return;
  const f=FESTIVALS[fid];
  if(!f)return;

  const name=document.getElementById('nameInput')?.value.trim()||'';
  const msg=document.getElementById('msgInput')?.value.trim()||f.msgs[0];
  const from=document.getElementById('fromInput')?.value.trim()||'';
  const font=document.getElementById('fontSelect')?.value||"'Fraunces',serif";

  const cardEl=document.getElementById('wishCardPreview');
  const bg=document.getElementById('wcpBg');
  const inner=document.getElementById('wcpInner');
  const emoji=document.getElementById('wcpEmoji');
  const toEl=document.getElementById('wcpTo');
  const titleEl=document.getElementById('wcpTitle');
  const msgEl=document.getElementById('wcpMsg');
  const fromEl=document.getElementById('wcpFrom');
  const stampYear=document.getElementById('wcpStampYear');
  const caption=document.getElementById('polCaption');

  if(cardEl)cardEl.setAttribute('data-tpl',state.selectedTemplate||'classic');

  if(titleEl)titleEl.style.fontFamily=font;
  if(msgEl)msgEl.style.fontFamily=font;
  if(inner)inner.style.fontFamily=font;

  if(bg)bg.style.background=state.selectedColor||f.gradient;

  if(emoji)emoji.textContent=f.emoji;
  if(toEl)toEl.textContent=name?`Dear ${name},`:'';
  if(titleEl)titleEl.textContent=`Happy ${f.name}!`;
  if(msgEl)msgEl.textContent=msg;
  if(fromEl)fromEl.textContent=from?`— ${from}`:'— With Love ❤️';
  if(stampYear)stampYear.textContent=new Date(f.date).getFullYear();
  if(caption)caption.textContent=`✨ ${f.name} ${new Date(f.date).getFullYear()} ✨`;

  updateMiniPreview(f,state.selectedColor||f.gradient);
}

function updateMiniPreview(f,bg){
  const mpfCard=document.querySelector('.mpf-card');
  const mpfEmoji=document.querySelector('.mpf-emoji');
  const mpfTitle=document.querySelector('.mpf-title');
  const mpfLabel=document.querySelector('.mpf-label');
  if(mpfCard)mpfCard.style.background=bg;
  if(mpfEmoji)mpfEmoji.textContent=f.emoji;
  if(mpfTitle)mpfTitle.textContent=f.name;
  if(mpfLabel)mpfLabel.textContent='Edit ✏️';
}

/* ===== DOWNLOAD ===== */
async function downloadCard(){
  const btn=document.getElementById('downloadBtn');
  const card=document.getElementById('wishCardPreview');
  if(!card)return;
  const fid=document.getElementById('festivalSelect')?.value;
  if(!fid){showToast('Please select a festival!','error');return}

  const oldHTML=btn.innerHTML;
  btn.innerHTML='<i class="fas fa-spinner fa-spin"></i> Generating...';
  btn.disabled=true;

  try{
    if(typeof html2canvas==='undefined'){
      await new Promise((r,j)=>{
        const s=document.createElement('script');
        s.src='https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
        s.onload=r;s.onerror=j;document.head.appendChild(s);
      });
    }
    const canvas=await html2canvas(card,{backgroundColor:null,scale:3,useCORS:true,allowTaint:true});
    const link=document.createElement('a');
    const f=FESTIVALS[fid];
    const from=document.getElementById('fromInput')?.value.trim()||'wish';
    link.download=`${f.name}-by-${from}.png`;
    link.href=canvas.toDataURL('image/png');
    link.click();
    showToast('✅ Card downloaded!','success');
  }catch(err){
    console.error(err);
    showToast('❌ Download failed','error');
  }finally{
    btn.innerHTML=oldHTML;
    btn.disabled=false;
  }
}

function copyText(){
  const fid=document.getElementById('festivalSelect')?.value;
  if(!fid){showToast('Please select a festival!','error');return}
  const f=FESTIVALS[fid];
  const msg=document.getElementById('msgInput')?.value.trim()||f.msgs[0];
  const from=document.getElementById('fromInput')?.value.trim()||'';
  const text=`✨ Happy ${f.name} ✨\n\n${msg}\n\n${from?`— ${from}\n\n`:''}🎊 Create yours: ${SITE_URL}`;
  navigator.clipboard.writeText(text).then(()=>showToast('📋 Copied!','success')).catch(()=>{
    const ta=document.createElement('textarea');ta.value=text;document.body.appendChild(ta);ta.select();document.execCommand('copy');document.body.removeChild(ta);
    showToast('📋 Copied!','success');
  });
}

function shareWhatsApp(){
  const fid=document.getElementById('festivalSelect')?.value;
  if(!fid){showToast('Please select a festival!','error');return}
  const f=FESTIVALS[fid];
  const msg=document.getElementById('msgInput')?.value.trim()||f.msgs[0];
  const from=document.getElementById('fromInput')?.value.trim()||'';
  const text=`✨ Happy ${f.name} ✨\n\n${msg}\n\n${from?`— ${from}\n\n`:''}🎊 ${SITE_URL}`;
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`,'_blank');
}

async function shareNative(){
  const fid=document.getElementById('festivalSelect')?.value;
  if(!fid){showToast('Please select a festival!','error');return}
  const f=FESTIVALS[fid];
  if(navigator.share){
    try{
      await navigator.share({
        title:`Happy ${f.name}!`,
        text:document.getElementById('msgInput')?.value||f.msgs[0],
        url:SITE_URL
      });
    }catch(e){}
  }else{
    navigator.clipboard.writeText(SITE_URL);
    showToast('🔗 Link copied!','success');
  }
}

/* ===== INIT ===== */
document.addEventListener('DOMContentLoaded',()=>{
  initNavbar();
  initScrollEffects();
  initFadeUp();
  initHeroShowcase();
  initCreator();
  renderFilters();
  renderFestivals();
});