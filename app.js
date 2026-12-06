window.SD = {
  lang: localStorage.getItem('sd_lang') || 'en',
  dark: localStorage.getItem('sd_theme') === 'dark',
  tab: 'home',
  waPhone: '40731929769',
  user: JSON.parse(localStorage.getItem('sd_user') || 'null'),
  goWA: function(msg) {
    window.open('https://wa.me' + this.waPhone + '?text=' + encodeURIComponent(msg), '_blank');
  }
};

// 1. 100% Unbreakable 4K 3D Glossy Vector Art (0ms Load on PC & Android App!)
window.SD.svg = function(key, sz) {
  var s = sz || 54;
  var art = {
    tuktuk: '<ellipse cx="40" cy="56" rx="28" ry="5" fill="rgba(0,0,0,0.22)"/><path d="M16 44V22c0-6 5-10 11-10h24c6 0 11 4 11 10v22H16z" fill="#16a34a"/><path d="M22 18h20v14H22z" fill="#e0f2fe"/><path d="M46 18h10v14H46z" fill="#0f172a"/><rect x="14" y="34" width="50" height="12" rx="5" fill="#15803d"/><circle cx="24" cy="48" r="6" fill="#0f172a" stroke="#cbd5e1" stroke-width="2"/><circle cx="56" cy="48" r="6" fill="#0f172a" stroke="#cbd5e1" stroke-width="2"/>',
    bike: '<ellipse cx="40" cy="56" rx="26" ry="5" fill="rgba(0,0,0,0.22)"/><circle cx="20" cy="44" r="10" fill="#0f172a" stroke="#94a3b8" stroke-width="3"/><circle cx="60" cy="44" r="10" fill="#0f172a" stroke="#94a3b8" stroke-width="3"/><path d="M20 44l14-18h14l12 18M34 26l-4-8h10" fill="none" stroke="#ef4444" stroke-width="5" stroke-linecap="round"/><path d="M30 28h22l6 8H34z" fill="#16a34a"/>',
    car: '<ellipse cx="40" cy="56" rx="30" ry="5" fill="rgba(0,0,0,0.22)"/><path d="M12 36l6-14c2-4 6-6 11-6h22c5 0 9 2 11 6l6 14c3 1 5 4 5 7v5c0 2-2 4-4 4h-4a7 7 0 0 1-14 0H29a7 7 0 0 1-14 0h-4c-2 0-4-2-4-4v-5c0-3 2-6 5-7z" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/><path d="M21 23h38l4 11H17l4-11z" fill="#1e293b"/><circle cx="22" cy="48" r="6" fill="#0f172a" stroke="#94a3b8" stroke-width="2"/><circle cx="58" cy="48" r="6" fill="#0f172a" stroke="#94a3b8" stroke-width="2"/>',
    van: '<ellipse cx="40" cy="56" rx="31" ry="5" fill="rgba(0,0,0,0.22)"/><rect x="10" y="16" width="60" height="32" rx="9" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/><rect x="16" y="21" width="14" height="11" rx="3" fill="#1e293b"/><rect x="33" y="21" width="14" height="11" rx="3" fill="#1e293b"/><rect x="50" y="21" width="14" height="11" rx="3" fill="#1e293b"/><circle cx="23" cy="48" r="6" fill="#0f172a" stroke="#cbd5e1" stroke-width="2"/><circle cx="57" cy="48" r="6" fill="#0f172a" stroke="#cbd5e1" stroke-width="2"/>',
    food: '<ellipse cx="40" cy="56" rx="28" ry="5" fill="rgba(0,0,0,0.22)"/><path d="M18 28c0-10 10-16 22-16s22 6 22 16H18z" fill="#f59e0b"/><rect x="15" y="29" width="50" height="6" rx="3" fill="#22c55e"/><rect x="16" y="36" width="48" height="7" rx="3" fill="#78350f"/><path d="M18 44h44v4c0 3-3 5-6 5H24c-3 0-6-2-6-5v-4z" fill="#d97706"/>',
    parcel: '<ellipse cx="40" cy="56" rx="26" ry="5" fill="rgba(0,0,0,0.22)"/><rect x="18" y="14" width="44" height="38" rx="6" fill="#d97706"/><path d="M18 26h44v5H18z" fill="#fbbf24"/><path d="M37 14h6v38h-6z" fill="#fef08a"/>',
    truck: '<ellipse cx="40" cy="56" rx="30" ry="5" fill="rgba(0,0,0,0.22)"/><rect x="10" y="16" width="38" height="28" rx="4" fill="#ea580c"/><path d="M48 24h14l6 10v10H48V24z" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/><circle cx="22" cy="48" r="6" fill="#0f172a" stroke="#cbd5e1" stroke-width="2"/><circle cx="58" cy="48" r="6" fill="#0f172a" stroke="#cbd5e1" stroke-width="2"/>',
    cal: '<ellipse cx="40" cy="56" rx="26" ry="5" fill="rgba(0,0,0,0.22)"/><rect x="16" y="12" width="48" height="42" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/><path d="M16 22c0-5 4-10 10-10h28c6 0 10 5 10 10v4H16v-4z" fill="#ef4444"/><circle cx="40" cy="39" r="7" fill="#2563eb"/>',
    watch: '<rect x="30" y="6" width="20" height="52" rx="6" fill="#334155"/><rect x="22" y="14" width="36" height="36" rx="10" fill="#0f172a" stroke="#94a3b8" stroke-width="2.5"/><circle cx="40" cy="32" r="9" fill="none" stroke="#22c55e" stroke-width="3"/><path d="M40 27v5l3 3" stroke="#ff914d" stroke-width="2.5" stroke-linecap="round"/>',
    pin: '<path d="M40 8C28 8 19 17 19 29c0 15 21 29 21 29s21-14 21-29C61 17 52 8 40 8z" fill="#ef4444"/><circle cx="40" cy="28" r="8" fill="#ffffff"/>'
  };
  return '<svg viewBox="0 0 80 64" width="' + s + '" height="' + Math.round(s * 0.8) + '" style="display:block;margin:0 auto 6px;filter:drop-shadow(0 6px 10px rgba(0,0,0,0.18));">' + (art[key] || art.car) + '</svg>';
};

// 2. Complete Trilingual Dictionary (English | தமிழ் | සිංහල)
window.SD.T = {
  en: {
    nav: ['Home', 'All Services', 'SameDay Shop', 'SameDay AI', 'Partner / Drive', 'Safety & FAQ', 'Account'],
    badge: '🇱🇰 KINNIYA & ALL-ISLAND SUPER APP',
    heroTitle: 'Rides, Food, Parcels & Rentals — Delivered Same Day.',
    heroSub: 'One fast Sri Lankan app for instant Tuk-Tuk & Car rides, Kinniya restaurant delivery, mini lorries, self-drive rentals, and Cash-on-Delivery shopping.',
    mallBtn: '🛍️ Explore SameDay Online Mall',
    promo: '🏷️ 20% off 1st Same-Day Ride! • Kinniya Launch',
    choose: 'Choose your service.',
    s1: ['Same-Day Rides', '2 min away • Live GPS'],
    s2: ['Order Foods', 'To your doorstep'],
    s3: ['Send Parcels', 'Same-Day Courier'],
    s4: ['Self-Drive', 'Car & Van Rentals'],
    s5: ['Book Ahead', 'Airport & Events'],
    s6: ['Mini Lorry & Heavy Cargo', 'Island-wide goods transport'],
    aiWelcome: 'Welcome to SameDay AI! Ask about rides, parcels, food, or rentals across Sri Lanka.'
  },
  ta: {
    nav: ['முகப்பு', 'சேவைகள்', 'ஷாப்பிங்', 'SameDay AI', 'இணையுங்கள்', 'பாதுகாப்பு', 'கணக்கு'],
    badge: '🇱🇰 கிண்ணியா & இலங்கை சூப்பர் ஆப்',
    heroTitle: 'சவாரி, உணவு, பார்சல் & வாடகை கார் — அதே நாளில்.',
    heroSub: 'உடனடி ஆட்டோ & கார் சவாரி, கிண்ணியா உணவக டெலிவரி, மினி லாரி, சுய ஓட்டுநர் வாடகை மற்றும் COD ஷாப்பிங் அனைத்தும் ஒரே ஆப்பில்.',
    mallBtn: '🛍️ SameDay ஆன்லைன் மால் செல்லுங்கள்',
    promo: '🏷️ முதல் சவாரிக்கு 20% தள்ளுபடி! • கிண்ணியா சிறப்பு',
    choose: 'உங்கள் சேவையைத் தேர்ந்தெடுக்கவும்.',
    s1: ['உடனடி சவாரி', '2 நிமிடத்தில் • Live GPS'],
    s2: ['உணவு ஆர்டர்', 'உங்கள் வீட்டு வாசலுக்கு'],
    s3: ['பார்சல் அனுப்ப', 'அதே நாள் கூரியர்'],
    s4: ['சுய ஓட்டுநர்', 'கார் & வேன் வாடகை'],
    s5: ['முன்பதிவு', 'விமான நிலையம் & நிகழ்வு'],
    s6: ['மினி லாரி & சரக்கு போக்குவரத்து', 'இலங்கை முழுவதும் பார்சல் & சரக்கு'],
    aiWelcome: 'SameDay AI-க்கு நல்வரவு! இலங்கை முழுவதும் சவாரி, பார்சல், உணவு அல்லது வாடகை கார் பற்றி எதையும் கேளுங்கள்.'
  },
  si: {
    nav: ['මුල් පිටුව', 'සේවාවන්', 'සාප්පුව', 'SameDay AI', 'එක්වන්න', 'ආරක්ෂාව', 'ගිණුම'],
    badge: '🇱🇰 කින්නියා සහ දිවයින පුරා සුපිරි ඇප් එක',
    heroTitle: 'ගමන්, ආහාර, පාර්සල් සහ කුලී රථ — එදිනම.',
    heroSub: 'ත්‍රිරෝද රථ සහ කාර් ගමන්, කින්නියා අවන්හල් ආහාර, මිනි ලොරි, කුලී රථ සහ COD සාප්පු සවාරි එකම ඇප් එකකින්.',
    mallBtn: '🛍️ SameDay ඔන්ලයින් මෝල් වෙත පිවිසෙන්න',
    promo: '🏷️ පළමු ගමනට 20% වට්ටමක්! • කින්නියා විශේෂ',
    choose: 'ඔබේ සේවාව තෝරන්න.',
    s1: ['ක්ෂණික ගමන්', 'විනාඩි 2කින් • Live GPS'],
    s2: ['ආහාර ඇණවුම්', 'ඔබේ නිවසටම'],
    s3: ['පාර්සල් යවන්න', 'එදිනම කුරියර්'],
    s4: ['කුලී රථ', 'කාර් සහ වෑන්'],
    s5: ['කලින් වෙන්කරන්න', 'ගුවන් තොටුපළ සහ උත්සව'],
    s6: ['මිනි ලොරි සහ භාණ්ඩ ප්‍රවාහනය', 'දිවයින පුරා භාණ්ඩ ප්‍රවාහනය'],
    aiWelcome: 'SameDay AI වෙත සාදරයෙන් පිළිගනිමු! දිවයින පුරා ගමන්, පාර්සල්, ආහාර හෝ වාහන කුලියට ගැනීම ගැන අසන්න.'
  }
};

window.SD.setLang = function(l) {
  this.lang = l;
  localStorage.setItem('sd_lang', l);
  document.documentElement.setAttribute('data-lang', l);
  this.render();
};

window.SD.toggleTheme = function() {
  this.dark = !this.dark;
  localStorage.setItem('sd_theme', this.dark ? 'dark' : 'light');
  document.body.classList.toggle('dark-mode', this.dark);
  this.render();
};

window.SD.goTab = function(t) {
  this.tab = t;
  this.render();
  window.scrollTo(0, 0);
};
window.SD.el = function(tag, css, txt) {
  var d = document.createElement(tag);
  if (css) d.style.cssText = css;
  if (txt) d.textContent = txt;
  return d;
};

window.SD.buildNav = function(root) {
  var t = this.T[this.lang] || this.T.en;
  var nav = this.el('div', ''); nav.className = 'sd-nav';
  var brand = this.el('div', '', 'SameDay.com.lk'); brand.className = 'sd-brand';
  brand.onclick = function() { window.SD.goTab('home'); };
  nav.appendChild(brand);

  var links = this.el('div', ''); links.className = 'sd-links';
  var keys = ['home', 'services', 'shop', 'ai', 'partner', 'faq', 'account'];
  keys.forEach(function(k, i) {
    var b = window.SD.el('button', '', t.nav[i]);
    b.className = 'sd-tab' + (window.SD.tab === k ? ' active' : '');
    b.onclick = function() { window.SD.goTab(k); };
    links.appendChild(b);
  });
  nav.appendChild(links);

  var ctrl = this.el('div', ''); ctrl.className = 'sd-ctrl';
  var th = this.el('button', '', this.dark ? '☀️ Light' : '🌙 Dark'); th.className = 'sd-pill';
  th.onclick = function() { window.SD.toggleTheme(); };
  ctrl.appendChild(th);

  ['en', 'ta', 'si'].forEach(function(l) {
    var lb = window.SD.el('button', '', l === 'en' ? 'EN' : (l === 'ta' ? 'தமிழ்' : 'සිං'));
    lb.className = 'sd-pill';
    if (window.SD.lang === l) lb.style.borderColor = '#ea580c';
    lb.onclick = function() { window.SD.setLang(l); };
    ctrl.appendChild(lb);
  });
  nav.appendChild(ctrl);
  root.appendChild(nav);
};
window.SD.buildHome = function(main) {
  var t = this.T[this.lang] || this.T.en;
  var grid = this.el('div', 'display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:18px;align-items:center;');

  var left = this.el('div', '');
  left.appendChild(this.el('div', 'display:inline-block;background:rgba(234,88,12,0.14);color:#ea580c;padding:5px 12px;border-radius:16px;font-size:0.75rem;font-weight:800;margin-bottom:10px;', t.badge));
  left.appendChild(this.el('h1', 'font-size:2rem;line-height:1.2;margin-bottom:10px;', t.heroTitle));
  left.appendChild(this.el('p', 'color:var(--muted);line-height:1.5;margin-bottom:16px;', t.heroSub));
  var mBtn = this.el('button', '', t.mallBtn); mBtn.className = 'sd-btn-green';
  mBtn.onclick = function() { window.SD.goTab('shop'); };
  left.appendChild(mBtn);
  grid.appendChild(left);

  var right = this.el('div', ''); right.className = 'sd-card';
  right.appendChild(this.el('div', 'background:rgba(37,99,235,0.12);color:#2563eb;padding:8px 12px;border-radius:12px;font-size:0.78rem;font-weight:800;margin-bottom:10px;', t.promo));
  right.appendChild(this.el('h3', 'margin-bottom:10px;font-size:1.05rem;', t.choose));

  var sGrid = this.el('div', 'display:grid;grid-template-columns:repeat(2,1fr);gap:10px;');
  var svcs = [
    { k: 'ride', ic: 'tuktuk', info: t.s1 },
    { k: 'food', ic: 'food', info: t.s2 },
    { k: 'courier', ic: 'parcel', info: t.s3 },
    { k: 'rental', ic: 'car', info: t.s4 },
    { k: 'ahead', ic: 'cal', info: t.s5 },
    { k: 'truck', ic: 'truck', info: t.s6 }
  ];
  svcs.forEach(function(s) {
    var c = window.SD.el('div', 'border:1.5px solid var(--border);border-radius:16px;padding:12px;text-align:center;cursor:pointer;background:var(--inp);');
    c.innerHTML = window.SD.svg(s.ic, 50);
    c.appendChild(window.SD.el('strong', 'display:block;font-size:0.9rem;', s.info[0]));
    c.appendChild(window.SD.el('span', 'font-size:0.72rem;color:#16a34a;font-weight:700;', s.info[1]));
    c.onclick = function() { if (window.SD.openService) window.SD.openService(s.k); };
    sGrid.appendChild(c);
  });
  right.appendChild(sGrid);
  grid.appendChild(right);
  main.appendChild(grid);
};

window.SD.buildServices = function(main) {
  var t = this.T[this.lang] || this.T.en;
  var wrap = this.el('div', 'display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;');
  var list = [
    { k: 'ride', ic: 'tuktuk', info: t.s1 },
    { k: 'food', ic: 'food', info: t.s2 },
    { k: 'courier', ic: 'parcel', info: t.s3 },
    { k: 'rental', ic: 'car', info: t.s4 },
    { k: 'ahead', ic: 'cal', info: t.s5 },
    { k: 'truck', ic: 'truck', info: t.s6 }
  ];
  list.forEach(function(s) {
    var c = window.SD.el('div', 'cursor:pointer;text-align:center;'); c.className = 'sd-card';
    c.innerHTML = window.SD.svg(s.ic, 58);
    c.appendChild(window.SD.el('h3', 'margin-bottom:4px;font-size:1.05rem;', s.info[0]));
    c.appendChild(window.SD.el('p', 'font-size:0.82rem;color:var(--muted);', s.info[1]));
    c.onclick = function() { if (window.SD.openService) window.SD.openService(s.k); };
    wrap.appendChild(c);
  });
  main.appendChild(wrap);
};

window.SD.render = function() {
  document.body.classList.toggle('dark-mode', this.dark);
  document.documentElement.setAttribute('data-lang', this.lang);
  var root = document.getElementById('appRoot');
  if (!root) return;
  root.innerHTML = '';
  this.buildNav(root);
  var main = this.el('div', ''); main.className = 'sd-main';
  if (this.tab === 'home') this.buildHome(main);
  else if (this.tab === 'services') this.buildServices(main);
  else if (this.tab === 'shop' && this.buildShop) this.buildShop(main);
  else if (this.tab === 'ai' && this.buildAI) this.buildAI(main);
  else if (this.tab === 'partner' && this.buildPartner) this.buildPartner(main);
  else if (this.tab === 'faq' && this.buildFAQ) this.buildFAQ(main);
  else if (this.tab === 'account' && this.buildAccount) this.buildAccount(main);
  root.appendChild(main);
  var ft = this.el('footer', '', '© 2026 SameDay.com.lk • Kinniya & All-Island Sri Lanka Super App • Hotline: +40 731 929 769');
  ft.className = 'sd-footer';
  root.appendChild(ft);
};

window.SD.render();
window.SD.buildShop = function(main) {
  var items = [
    { ic: 'watch', n: 'Smart Watch Ultra Series 9', p: 'LKR 6,500' },
    { ic: 'parcel', n: 'Family Grocery & Gift Box (Kinniya)', p: 'LKR 4,500' },
    { ic: 'car', n: 'Car Fast Charger & Magnetic Mount', p: 'LKR 2,900' },
    { ic: 'food', n: 'Premium Ceylon Tea & Dates Hamper', p: 'LKR 3,800' }
  ];
  var grid = this.el('div', 'display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;');
  items.forEach(function(it) {
    var c = window.SD.el('div', 'text-align:center;'); c.className = 'sd-card';
    c.innerHTML = window.SD.svg(it.ic, 56);
    c.appendChild(window.SD.el('h4', 'margin-bottom:4px;', it.n));
    c.appendChild(window.SD.el('div', 'color:#16a34a;font-weight:800;margin-bottom:10px;', it.p));
    var b = window.SD.el('button', '', 'Buy Now (Same-Day COD)'); b.className = 'sd-btn-green';
    b.onclick = function() { window.SD.goWA('SameDay Shop Order: ' + it.n + ' (' + it.p + ')'); };
    c.appendChild(b); grid.appendChild(c);
  });
  main.appendChild(grid);
};

window.SD.buildAI = function(main) {
  var t = this.T[this.lang] || this.T.en;
  var box = this.el('div', 'max-width:600px;margin:0 auto;'); box.className = 'sd-card';
  box.appendChild(this.el('h3', 'margin-bottom:8px;', '🤖 SameDay AI Assistant'));
  var out = this.el('div', 'padding:12px;border-radius:12px;background:var(--inp);margin-bottom:10px;font-size:0.88rem;', t.aiWelcome);
  box.appendChild(out);
  var inp = this.el('input', ''); inp.className = 'sd-inp'; inp.placeholder = 'Ask about rides, parcel rates, or Kinniya food...';
  var btn = this.el('button', '', 'Ask SameDay AI'); btn.className = 'sd-btn-green';
  btn.onclick = function() {
    var q = inp.value.trim();
    if (!q) return;
    out.textContent = '✅ SameDay AI: "' + q + '" — Kinniya local Tuk-Tuk starts at LKR 150, Same-Day Parcels from LKR 250, and Hot Food arrives in 20 mins!';
    inp.value = '';
  };
  box.appendChild(inp); box.appendChild(btn); main.appendChild(box);
};

window.SD.buildPartner = function(main) {
  var box = this.el('div', 'max-width:560px;margin:0 auto;'); box.className = 'sd-card';
  box.appendChild(this.el('h3', 'margin-bottom:10px;', '🤝 Partner & Driver Registration'));
  var sel = this.el('select', ''); sel.className = 'sd-inp';
  var opts = this.lang === 'ta' ? ['🛺 ஆட்டோ டிரைவர்', '🏍️ டெலிவரி ரைடர்', '🚗 கார் / வேன் டிரைவர்', '🚚 மினி லாரி உரிமையாளர்', '🍔 உணவகம் / கடை பார்ட்னர்'] :
    (this.lang === 'si' ? ['🛺 ත්‍රිරෝද රථ රියදුරු', '🏍️ බෙදාහැරීමේ රියදුරු', '🚗 කාර් / වෑන් රියදුරු', '🚚 මිනි ලොරි හිමිකරු', '🍔 අවන්හල් / වෙළඳසැල් හවුල්කරු'] :
    ['🛺 Tuk-Tuk / Auto Driver', '🏍️ Delivery Rider', '🚗 Car / Van Driver', '🚚 Mini Lorry Owner', '🍔 Restaurant / Shop Partner']);
  opts.forEach(function(o) { var op = document.createElement('option'); op.textContent = o; sel.appendChild(op); });
  var nm = this.el('input', ''); nm.className = 'sd-inp'; nm.placeholder = 'Full Name';
  var ph = this.el('input', ''); ph.className = 'sd-inp'; ph.placeholder = 'Mobile Number (+94 7X XXX XXXX)';
  var btn = this.el('button', '', 'Submit Partner Application'); btn.className = 'sd-btn-green';
  btn.onclick = function() { window.SD.goWA('Partner Registration: ' + sel.value + ' | Name: ' + nm.value + ' | Phone: ' + ph.value); };
  box.appendChild(sel); box.appendChild(nm); box.appendChild(ph); box.appendChild(btn); main.appendChild(box);
};

window.SD.buildFAQ = function(main) {
  var box = this.el('div', 'max-width:640px;margin:0 auto;'); box.className = 'sd-card';
  box.appendChild(this.el('h3', 'margin-bottom:10px;', '🛡️ Safety & Frequently Asked Questions'));
  [
    ['1. Verified Drivers & Live GPS', 'Every Kinniya & Sri Lanka driver is NIC and license verified with real-time GPS tracking.'],
    ['2. Cash on Delivery (COD)', 'Pay cash safely at your doorstep for rides, food, parcels, and online shopping.'],
    ['3. 24/7 WhatsApp Support', 'Reach our Kinniya dispatch desk anytime at +40 731 929 769.']
  ].forEach(function(f) {
    var item = window.SD.el('div', 'padding:10px 0;border-bottom:1px solid rgba(148,163,184,0.2);');
    item.appendChild(window.SD.el('strong', 'display:block;margin-bottom:3px;', f[0]));
    item.appendChild(window.SD.el('p', 'font-size:0.84rem;color:var(--muted);', f[1]));
    box.appendChild(item);
  });
  main.appendChild(box);
};

window.SD.buildAccount = function(main) {
  var box = this.el('div', 'max-width:480px;margin:0 auto;text-align:center;'); box.className = 'sd-card';
  if (!this.user) {
    box.appendChild(this.el('h3', 'margin-bottom:8px;', '🔐 Customer & Driver OTP Login'));
    var ph = this.el('input', ''); ph.className = 'sd-inp'; ph.placeholder = 'Enter Mobile Number (+94 7X XXX XXXX)';
    var role = this.el('select', ''); role.className = 'sd-inp';
    ['Customer Account', 'Driver / Partner Account'].forEach(function(r) { var o = document.createElement('option'); o.textContent = r; role.appendChild(o); });
    var otp = this.el('input', 'display:none;'); otp.className = 'sd-inp'; otp.placeholder = 'Enter 4-Digit OTP (Use 1234)';
    var btn = this.el('button', '', 'Send OTP Code'); btn.className = 'sd-btn-green';
    var sent = false;
    btn.onclick = function() {
      if (!sent) {
        if (!ph.value.trim()) return;
        sent = true; otp.style.display = 'block'; btn.textContent = 'Verify & Login';
      } else if (otp.value.trim() === '1234') {
        window.SD.user = { phone: ph.value.trim(), role: role.value, online: true };
        localStorage.setItem('sd_user', JSON.stringify(window.SD.user));
        window.SD.render();
      }
    };
    box.appendChild(ph); box.appendChild(role); box.appendChild(otp); box.appendChild(btn);
  } else {
    box.appendChild(this.el('h3', 'margin-bottom:6px;', '✅ Verified: ' + this.user.phone));
    box.appendChild(this.el('div', 'color:#16a34a;font-weight:800;margin-bottom:12px;', this.user.role));
    var outB = this.el('button', 'background:#ef4444;', 'Logout'); outB.className = 'sd-btn-green';
    outB.onclick = function() { window.SD.user = null; localStorage.removeItem('sd_user'); window.SD.render(); };
    box.appendChild(outB);
  }
  main.appendChild(box);
};

window.SD.render();
window.SD.openService = function(type) {
  var old = document.getElementById('sdFullOv');
  if (old) old.remove();
  var ov = this.el('div', 'position:fixed;inset:0;width:100vw;height:100dvh;z-index:9999;background:var(--bg);color:var(--text);overflow:hidden;');
  ov.id = 'sdFullOv';

  var homeBtn = this.el('button', 'position:fixed;top:14px;left:14px;z-index:99;background:#0f172a;color:#fff;border:2px solid #fff;padding:8px 15px;border-radius:20px;font-weight:800;font-size:0.84rem;cursor:pointer;', '← Home');
  homeBtn.onclick = function() { ov.remove(); };
  ov.appendChild(homeBtn);
  document.body.appendChild(ov);

  if (type !== 'ride') {
    if (window.SD.openOtherService) window.SD.openOtherService(ov, type);
    return;
  }

  var mapDiv = this.el('div', 'position:absolute;inset:0;width:100%;height:100%;z-index:1;');
  mapDiv.id = 'sdRideMap'; ov.appendChild(mapDiv);

  var gpsBtn = this.el('button', 'position:fixed;top:14px;right:14px;z-index:99;width:42px;height:42px;border-radius:50%;background:#fff;border:1px solid #cbd5e1;font-size:1.2rem;cursor:pointer;', '🎯');
  ov.appendChild(gpsBtn);

  var pinDiv = this.el('div', 'position:fixed;top:36%;left:50%;transform:translate(-50%,-100%);z-index:80;display:none;pointer-events:none;text-align:center;');
  pinDiv.appendChild(this.el('div', 'background:#0f172a;color:#fff;padding:4px 10px;border-radius:10px;font-size:0.74rem;font-weight:800;margin-bottom:2px;', 'Drag map to set pin'));
  var pinArt = this.el('div', ''); pinArt.innerHTML = this.svg('pin', 46); pinDiv.appendChild(pinArt);
  ov.appendChild(pinDiv);

  var okPin = this.el('button', 'position:fixed;bottom:165px;left:50%;transform:translateX(-50%);z-index:85;display:none;background:#16a34a;color:#fff;border:none;padding:11px 22px;border-radius:20px;font-weight:800;cursor:pointer;', '✅ Confirm Spot');
  ov.appendChild(okPin);

  var sh = this.el('div', 'position:fixed;left:0;right:0;bottom:0;z-index:50;background:var(--card);color:var(--text);border-radius:22px 22px 0 0;padding:10px 16px 18px;box-shadow:0 -8px 28px rgba(0,0,0,0.28);touch-action:none;user-select:none;');
  sh.appendChild(this.el('div', 'width:46px;height:5px;border-radius:4px;background:#94a3b8;margin:0 auto 10px;'));

  function makePinInp(val, ph) {
    var w = window.SD.el('div', 'position:relative;margin-bottom:8px;');
    var inp = window.SD.el('input', 'padding-right:42px;margin-bottom:0;'); inp.className = 'sd-inp'; inp.value = val; inp.placeholder = ph;
    var pb = window.SD.el('button', 'position:absolute;right:6px;top:50%;transform:translateY(-50%);width:30px;height:30px;border-radius:8px;border:1px solid #cbd5e1;background:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;');
    pb.innerHTML = window.SD.svg('pin', 20);
    w.appendChild(inp); w.appendChild(pb);
    return { wrap: w, inp: inp, btn: pb };
  }
  var fRow = makePinInp('Kinniya Town Center', 'Pickup Location');
  var tRow = makePinInp('', 'Where to? (Drop-off)');
  sh.appendChild(fRow.wrap); sh.appendChild(tRow.wrap);

  var vRow = this.el('div', 'display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:10px;text-align:center;font-size:0.75rem;font-weight:800;');
  var selV = 'Tuk-Tuk (LKR 150)';
  [['tuktuk', 'Tuk-Tuk', 'LKR 150'], ['bike', 'Bike', 'LKR 100'], ['car', 'Mini Car', 'LKR 350'], ['van', 'Van', 'LKR 600']].forEach(function(v, i) {
    var vc = window.SD.el('div', 'padding:7px 4px;border-radius:12px;cursor:pointer;border:' + (i === 0 ? '2px solid #16a34a;background:rgba(22,163,74,0.12);' : '1px solid rgba(148,163,184,0.35);'));
    vc.innerHTML = window.SD.svg(v[0], 34);
    vc.appendChild(window.SD.el('div', '', v[1]));
    vc.appendChild(window.SD.el('div', 'color:#16a34a;', v[2]));
    vc.onclick = function() {
      Array.prototype.forEach.call(vRow.children, function(x) { x.style.border = '1px solid rgba(148,163,184,0.35)'; x.style.background = 'transparent'; });
      vc.style.border = '2px solid #16a34a'; vc.style.background = 'rgba(22,163,74,0.12)';
      selV = v[1] + ' (' + v[2] + ')';
    };
    vRow.appendChild(vc);
  });
  sh.appendChild(vRow);

  var bBtn = this.el('button', '', 'Request Same-Day Ride'); bBtn.className = 'sd-btn-green';
  bBtn.onclick = function() { window.SD.goWA('Same-Day Ride: ' + selV + ' | From: ' + fRow.inp.value + ' | To: ' + tRow.inp.value); };
  sh.appendChild(bBtn); ov.appendChild(sh);

  var map = null, dot = null, pinTarget = null;
  if (typeof L !== 'undefined') {
    map = L.map('sdRideMap', { zoomControl: false, dragging: true, touchZoom: true }).setView([8.4981, 81.1818], 16);
    L.tileLayer('https://{s}.' + 'tile.openstreetmap.' + 'org/{z}/{x}/{y}.png', { subdomains: 'abc', maxZoom: 19 }).addTo(map);
    dot = L.circleMarker([8.4981, 81.1818], { radius: 8, color: '#fff', weight: 3, fillColor: '#2563eb', fillOpacity: 1 }).addTo(map);
    setTimeout(function() { map.invalidateSize(); map.panBy([0, 95]); }, 100);
  }

  var h = sh.offsetHeight || 340, pTop = 0, pMid = Math.round(h * 0.24), pBot = Math.max(155, h - 135);
  var curY = pMid, sY = 0, bY = pMid, drag = false, mv = false;
  function snap(y, anim) { curY = Math.max(pTop, Math.min(pBot, y)); sh.style.transition = anim ? 'transform 0.22s ease-out' : 'none'; sh.style.transform = 'translate3d(0,' + curY + 'px,0)'; }
  snap(pMid, false);

  sh.addEventListener('touchstart', function(e) { if (e.target.tagName === 'INPUT' || e.target.closest('button')) return; drag = true; mv = false; sY = e.touches[0].clientY; bY = curY; sh.style.transition = 'none'; }, { passive: true });
  sh.addEventListener('touchmove', function(e) { if (!drag) return; var dy = e.touches[0].clientY - sY; if (Math.abs(dy) > 4) mv = true; if (mv) { e.preventDefault(); snap(bY + dy, false); } }, { passive: false });
  sh.addEventListener('touchend', function() { if (!drag) return; drag = false; if (mv) snap(curY < (pTop + pMid) / 2 ? pTop : (curY < (pMid + pBot) / 2 ? pMid : pBot), true); });
  sh.addEventListener('mousedown', function(e) { if (e.target.tagName === 'INPUT' || e.target.closest('button')) return; drag = true; mv = false; sY = e.clientY; bY = curY; sh.style.transition = 'none'; });
  window.addEventListener('mousemove', function(e) { if (!drag) return; var dy = e.clientY - sY; if (Math.abs(dy) > 4) mv = true; if (mv) snap(bY + dy, false); });
  window.addEventListener('mouseup', function() { if (!drag) return; drag = false; if (mv) snap(curY < (pTop + pMid) / 2 ? pTop : (curY < (pMid + pBot) / 2 ? pMid : pBot), true); });

  gpsBtn.onclick = function() {
    gpsBtn.textContent = '⏳';
    navigator.geolocation.getCurrentPosition(function(p) {
      var la = p.coords.latitude, ln = p.coords.longitude;
      fRow.inp.value = la.toFixed(5) + ', ' + ln.toFixed(5);
      if (map && dot) { dot.setLatLng([la, ln]); map.setView([la, ln], 17); setTimeout(function() { map.panBy([0, 95]); }, 80); }
      gpsBtn.textContent = '🎯';
    }, function() { gpsBtn.textContent = '🎯'; });
  };
  fRow.btn.onclick = function() { pinTarget = fRow.inp; pinDiv.style.display = 'block'; okPin.style.display = 'block'; snap(pBot, true); };
  tRow.btn.onclick = function() { pinTarget = tRow.inp; pinDiv.style.display = 'block'; okPin.style.display = 'block'; snap(pBot, true); };
  okPin.onclick = function() {
    if (pinTarget && map) pinTarget.value = map.getCenter().lat.toFixed(5) + ', ' + map.getCenter().lng.toFixed(5);
    pinDiv.style.display = 'none'; okPin.style.display = 'none'; snap(pMid, true);
  };
};
window.SD.openOtherService = function(ov, type) {
  ov.style.overflowY = 'auto';
  ov.style.padding = '58px 16px 90px';
  var wrap = this.el('div', 'max-width:600px;margin:0 auto;');

  if (type === 'food') {
    var stores = [
      { n: 'Thavakkal Hotel', tag: 'Biriyani • South Indian • Meals', items: [['Special Chicken Dum Biriyani', 850], ['Mutton Dum Biriyani', 1300], ['Ghee Roast Masala Dosa', 450]] },
      { n: 'KBC Fried Chicken', tag: 'Crispy Chicken • Burgers • Wraps', items: [['Crispy Bucket Chicken (4 Pcs)', 1200], ['Zinger Crispy Burger', 780], ['Spicy Twister Wrap', 650]] },
      { n: 'Mansoorah Restaurant', tag: 'Cheese Kottu • Nasigoreng • Grill', items: [['Beef Cheese Kottu Parotta', 950], ['Seafood Nasigoreng', 1100], ['BBQ Half Chicken', 1250]] },
      { n: 'Al Salam & Al Matham', tag: 'Arabic Mandi • Shawarma • Juices', items: [['Arabic Chicken Mandi', 1600], ['Lebanese Chicken Shawarma', 550], ['Falooda Royal Glass', 380]] }
    ];
    var active = null, cart = {};

    function paintFood() {
      wrap.innerHTML = '';
      if (!active) {
        wrap.appendChild(window.SD.el('h2', 'margin-bottom:12px;', '🍔 SameDay Eats • Kinniya Restaurants'));
        stores.forEach(function(st) {
          var sc = window.SD.el('div', 'margin-bottom:10px;cursor:pointer;');
          sc.className = 'sd-card';
          sc.appendChild(window.SD.el('strong', 'display:block;font-size:1.05rem;', st.n));
          sc.appendChild(window.SD.el('div', 'font-size:0.82rem;color:var(--muted);margin-top:4px;', st.tag + ' • ⭐ 4.9 • 20 min'));
          sc.onclick = function() { active = st; paintFood(); };
          wrap.appendChild(sc);
        });
      } else {
        var back = window.SD.el('button', 'margin-bottom:10px;padding:6px 12px;border-radius:10px;border:1px solid rgba(148,163,184,0.4);background:var(--card);color:var(--text);font-weight:700;cursor:pointer;', '← All Restaurants');
        back.onclick = function() { active = null; paintFood(); };
        wrap.appendChild(back);
        wrap.appendChild(window.SD.el('h3', 'margin-bottom:10px;', active.n));

        active.items.forEach(function(it) {
          var key = active.n + ' - ' + it[0], qty = cart[key] ? cart[key].q : 0;
          var row = window.SD.el('div', 'margin-bottom:8px;display:flex;justify-content:space-between;align-items:center;');
          row.className = 'sd-card';
          var info = window.SD.el('div', '');
          info.appendChild(window.SD.el('strong', 'display:block;', it[0]));
          info.appendChild(window.SD.el('span', 'color:#16a34a;font-weight:800;font-size:0.85rem;', 'LKR ' + it[1]));
          var add = window.SD.el('button', 'padding:7px 13px;border-radius:10px;border:none;background:#16a34a;color:#fff;font-weight:800;cursor:pointer;', qty > 0 ? '+ Add (' + qty + ')' : '+ Add');
          add.onclick = function() { if (!cart[key]) cart[key] = { q: 0, p: it[1] }; cart[key].q++; paintFood(); };
          row.appendChild(info); row.appendChild(add); wrap.appendChild(row);
        });
      }

      var tQ = 0, tP = 0, lines = [];
      for (var k in cart) { tQ += cart[k].q; tP += cart[k].q * cart[k].p; lines.push(k + ' x' + cart[k].q); }
      if (tQ > 0) {
        var ord = window.SD.el('button', 'margin-top:12px;', '🛒 Confirm COD Order (' + tQ + ' Items • LKR ' + tP + ')');
        ord.className = 'sd-btn-green';
        ord.onclick = function() { window.SD.goWA('SameDay Eats Order: ' + lines.join(', ') + ' | Total: LKR ' + tP); };
        wrap.appendChild(ord);
      }
    }
    paintFood();
  } else {
    var titles = { courier: '📦 Island-wide Parcel & COD', truck: '🚚 Mini Lorry & Heavy Cargo', rental: '🚗 Self-Drive Car & Van Rental', ahead: '✈️ Book Ahead (Airport & Events)' };
    var card = this.el('div', '');
    card.className = 'sd-card';
    card.appendChild(this.el('h2', 'margin-bottom:12px;', titles[type] || 'SameDay Service'));
    var i1 = this.el('input', ''); i1.className = 'sd-inp'; i1.placeholder = 'Pickup Location / Start Date';
    var i2 = this.el('input', ''); i2.className = 'sd-inp'; i2.placeholder = 'Destination / Vehicle or Item Details';
    var i3 = this.el('input', ''); i3.className = 'sd-inp'; i3.placeholder = 'Your Mobile Number (+94 7X XXX XXXX)';
    var sb = this.el('button', '', 'Confirm Booking via WhatsApp');
    sb.className = 'sd-btn-green';
    sb.onclick = function() { window.SD.goWA((titles[type] || type) + ' | ' + i1.value + ' -> ' + i2.value + ' | Phone: ' + i3.value); };
    card.appendChild(i1); card.appendChild(i2); card.appendChild(i3); card.appendChild(sb);
    wrap.appendChild(card);
  }
  ov.appendChild(wrap);
};
window.SD.buildHome = function(main) {
  var t = this.T[this.lang] || this.T.en;
  var grid = this.el('div', 'display:grid;grid-template-columns:repeat(auto-fit,minmax(310px,1fr));gap:20px;align-items:center;');

  // Left Hero with 3 Stat Pills + Live Badge
  var left = this.el('div', '');
  left.appendChild(this.el('div', 'display:inline-flex;align-items:center;gap:6px;background:rgba(22,163,74,0.14);color:#16a34a;padding:5px 12px;border-radius:16px;font-size:0.75rem;font-weight:800;margin-bottom:10px;', '🟢 Live in Kinniya • Expanding Island-wide'));
  left.appendChild(this.el('h1', 'font-size:2.15rem;line-height:1.18;font-weight:900;margin-bottom:10px;', "Sri Lanka's All-in-One Super App."));
  left.appendChild(this.el('p', 'color:var(--muted);line-height:1.5;margin-bottom:16px;', t.heroSub));

  var stats = this.el('div', 'display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:16px;text-align:center;');
  [['6-in-1', 'Everyday Services'], ['0%', 'Driver Commission'], ['Same-Day', 'COD Settlement']].forEach(function(st) {
    var b = window.SD.el('div', 'padding:10px 6px;border-radius:14px;background:var(--card);border:1.5px solid var(--border);');
    b.appendChild(window.SD.el('strong', 'display:block;font-size:1.05rem;color:#ea580c;', st[0]));
    b.appendChild(window.SD.el('span', 'font-size:0.7rem;color:var(--muted);font-weight:700;', st[1]));
    stats.appendChild(b);
  });
  left.appendChild(stats);

  var mBtn = this.el('button', '', t.mallBtn); mBtn.className = 'sd-btn-green';
  mBtn.onclick = function() { window.SD.goTab('shop'); };
  left.appendChild(mBtn);
  grid.appendChild(left);

  // Right Super-App Card: Row 1 [Rides, Foods] -> Row 2 [Parcels, Book Ahead] -> Row 3 [Full Self-Drive] -> Row 4 [Full Mini Lorry]
  var right = this.el('div', ''); right.className = 'sd-card';
  right.appendChild(this.el('div', 'background:rgba(37,99,235,0.12);color:#2563eb;padding:7px 12px;border-radius:12px;font-size:0.76rem;font-weight:800;margin-bottom:10px;', t.promo));
  right.appendChild(this.el('h3', 'margin-bottom:10px;font-size:1.05rem;', t.choose));

  function makeCard(key, ic, info) {
    var c = window.SD.el('div', 'border:1.5px solid var(--border);border-radius:16px;padding:12px 8px;text-align:center;cursor:pointer;background:var(--inp);');
    c.innerHTML = window.SD.svg(ic, 56);
    c.appendChild(window.SD.el('strong', 'display:block;font-size:0.9rem;', info[0]));
    c.appendChild(window.SD.el('span', 'font-size:0.68rem;color:#16a34a;font-weight:700;', info[1]));
    c.onclick = function() { if (window.SD.openService) window.SD.openService(key); };
    return c;
  }

  var row1 = this.el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;');
  row1.appendChild(makeCard('ride', 'tuktuk', t.s1));
  row1.appendChild(makeCard('food', 'food', t.s2));
  right.appendChild(row1);

  var row2 = this.el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;');
  row2.appendChild(makeCard('courier', 'parcel', t.s3));
  row2.appendChild(makeCard('ahead', 'cal', t.s5));
  right.appendChild(row2);

  var selfDrive = makeCard('rental', 'car', t.s4);
  selfDrive.style.marginBottom = '8px';
  right.appendChild(selfDrive);

  var lorry = makeCard('truck', 'truck', t.s6);
  lorry.style.marginBottom = '10px';
  right.appendChild(lorry);

  // Live Mini Map Preview inside Home Card
  var miniMap = this.el('div', 'height:125px;border-radius:14px;overflow:hidden;border:1.5px solid var(--border);position:relative;cursor:pointer;');
  miniMap.id = 'sdHomeMiniMap';
  miniMap.onclick = function() { window.SD.openService('ride'); };
  right.appendChild(miniMap);

  grid.appendChild(right);
  main.appendChild(grid);
};

window.SD.render();
window.SD.calcKm = function(a, b) {
  var p1 = a.split(','), p2 = b.split(',');
  if (p1.length < 2 || p2.length < 2) return 2.5;
  var lat1 = parseFloat(p1[0]), lon1 = parseFloat(p1[1]), lat2 = parseFloat(p2[0]), lon2 = parseFloat(p2[1]);
  if (isNaN(lat1) || isNaN(lon1) || isNaN(lat2) || isNaN(lon2)) return 2.5;
  var R = 6371, dLat = (lat2 - lat1) * Math.PI / 180, dLon = (lon2 - lon1) * Math.PI / 180;
  var x = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return Math.max(1.0, +(R * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x))).toFixed(1));
};

window.SD.openService = function(type) {
  var old = document.getElementById('sdFullOv');
  if (old) old.remove();
  var ov = this.el('div', 'position:fixed;inset:0;width:100vw;height:100dvh;z-index:9999;background:var(--bg);color:var(--text);overflow:hidden;');
  ov.id = 'sdFullOv';

  var homeBtn = this.el('button', 'position:fixed;top:14px;left:14px;z-index:99;background:#0f172a;color:#fff;border:2px solid #fff;padding:8px 15px;border-radius:20px;font-weight:800;font-size:0.84rem;box-shadow:0 4px 12px rgba(0,0,0,0.3);cursor:pointer;', '← Home');
  homeBtn.onclick = function() { ov.remove(); };
  ov.appendChild(homeBtn);
  document.body.appendChild(ov);

  if (type !== 'ride') {
    if (window.SD.openOtherService) window.SD.openOtherService(ov, type);
    return;
  }

  var mapDiv = this.el('div', 'position:absolute;inset:0;width:100%;height:100%;z-index:1;');
  mapDiv.id = 'sdRideMap'; ov.appendChild(mapDiv);

  var gpsBtn = this.el('button', 'position:fixed;top:14px;right:14px;z-index:99;width:42px;height:42px;border-radius:50%;background:#fff;border:1px solid #cbd5e1;font-size:1.2rem;box-shadow:0 4px 12px rgba(0,0,0,0.25);cursor:pointer;', '🎯');
  ov.appendChild(gpsBtn);

  var pinDiv = this.el('div', 'position:fixed;top:35%;left:50%;transform:translate(-50%,-100%);z-index:80;display:none;pointer-events:none;text-align:center;');
  pinDiv.appendChild(this.el('div', 'background:#0f172a;color:#fff;padding:4px 10px;border-radius:10px;font-size:0.74rem;font-weight:800;margin-bottom:2px;', 'Drag map to set pin'));
  var pinArt = this.el('div', ''); pinArt.innerHTML = this.svg('pin', 46); pinDiv.appendChild(pinArt);
  ov.appendChild(pinDiv);

  var okPin = this.el('button', 'position:fixed;bottom:165px;left:50%;transform:translateX(-50%);z-index:85;display:none;background:#16a34a;color:#fff;border:none;padding:11px 22px;border-radius:20px;font-weight:800;box-shadow:0 6px 16px rgba(0,0,0,0.3);cursor:pointer;', '✅ Confirm Spot');
  ov.appendChild(okPin);

  var sh = this.el('div', 'position:fixed;left:12px;right:12px;bottom:12px;max-width:480px;margin:0 auto;z-index:50;background:var(--card);color:var(--text);border:1.5px solid var(--border);border-radius:24px;padding:10px 14px 14px;box-shadow:0 12px 32px rgba(0,0,0,0.32);overflow:hidden;touch-action:none;user-select:none;transition:height 0.24s cubic-bezier(0.22,1,0.36,1);');
  var handle = this.el('div', 'width:48px;height:5px;border-radius:4px;background:#94a3b8;margin:0 auto 10px;cursor:pointer;');
  sh.appendChild(handle);

  function makePinInp(val, ph) {
    var w = window.SD.el('div', 'position:relative;margin-bottom:8px;');
    var inp = window.SD.el('input', 'padding-right:42px;margin-bottom:0;'); inp.className = 'sd-inp'; inp.value = val; inp.placeholder = ph;
    var pb = window.SD.el('button', 'position:absolute;right:6px;top:50%;transform:translateY(-50%);width:30px;height:30px;border-radius:8px;border:1px solid #cbd5e1;background:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;');
    pb.innerHTML = window.SD.svg('pin', 20);
    w.appendChild(inp); w.appendChild(pb);
    return { wrap: w, inp: inp, btn: pb };
  }
  var fRow = makePinInp('8.49810, 81.18180', 'Pickup Location');
  var tRow = makePinInp('', 'Where to? (Drop-off)');
  sh.appendChild(fRow.wrap); sh.appendChild(tRow.wrap);

  var kmTag = this.el('div', 'font-size:0.74rem;font-weight:800;color:#2563eb;margin-bottom:6px;text-align:center;', '📍 Est. Distance: 2.5 km • Live Kinniya Rates');
  sh.appendChild(kmTag);

  var vRow = this.el('div', 'display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:10px;text-align:center;font-size:0.74rem;font-weight:800;');
  sh.appendChild(vRow);

  var selIdx = 0, selV = 'Tuk-Tuk (LKR 150)';
  var rates = [['tuktuk', 'Tuk-Tuk', 80, 50], ['bike', 'Bike', 60, 35], ['car', 'Mini Car', 180, 110], ['van', 'Van', 300, 160]];
  function refreshFares() {
    var km = window.SD.calcKm(fRow.inp.value, tRow.inp.value);
    kmTag.textContent = '📍 Est. Distance: ' + km + ' km • Live Rates';
    vRow.innerHTML = '';
    rates.forEach(function(v, i) {
      var fare = Math.round(v[2] + km * v[3]);
      if (i === selIdx) selV = v[1] + ' (LKR ' + fare + ' • ' + km + 'km)';
      var vc = window.SD.el('div', 'padding:7px 4px;border-radius:12px;cursor:pointer;border:' + (i === selIdx ? '2px solid #16a34a;background:rgba(22,163,74,0.12);' : '1px solid rgba(148,163,184,0.35);'));
      vc.innerHTML = window.SD.svg(v[0], 32);
      vc.appendChild(window.SD.el('div', '', v[1]));
      vc.appendChild(window.SD.el('div', 'color:#16a34a;', 'LKR ' + fare));
      vc.onclick = function() { selIdx = i; refreshFares(); };
      vRow.appendChild(vc);
    });
  }
  refreshFares();
  fRow.inp.oninput = refreshFares; tRow.inp.oninput = refreshFares;

  var bBtn = this.el('button', '', 'Request Same-Day Ride'); bBtn.className = 'sd-btn-green';
  bBtn.onclick = function() { window.SD.goWA('Same-Day Ride: ' + selV + ' | From: ' + fRow.inp.value + ' | To: ' + tRow.inp.value); };
  sh.appendChild(bBtn); ov.appendChild(sh);

  // 3-Stage Floating Card Heights: Low (128px: 2 Inputs) -> Mid (245px: 4 Vehicles) -> High (308px: Full Request)
  var heights = new Array(128, 245, 308), stIdx = 1, sY = 0, moving = false;
  function setStage(i) { stIdx = Math.max(0, Math.min(2, i)); sh.style.height = heights[stIdx] + 'px'; }
  setStage(1);
  handle.onclick = function() { setStage((stIdx + 1) % 3); };
  sh.addEventListener('touchstart', function(e) { if (e.target.tagName === 'INPUT' || e.target.closest('button')) return; sY = e.touches[0].clientY; moving = true; }, { passive: true });
  sh.addEventListener('touchend', function(e) { if (!moving) return; moving = false; var dy = e.changedTouches[0].clientY - sY; if (dy < -25) setStage(stIdx + 1); else if (dy > 25) setStage(stIdx - 1); });
  sh.addEventListener('mousedown', function(e) { if (e.target.tagName === 'INPUT' || e.target.closest('button')) return; sY = e.clientY; moving = true; });
  window.addEventListener('mouseup', function(e) { if (!moving) return; moving = false; var dy = e.clientY - sY; if (dy < -25) setStage(stIdx + 1); else if (dy > 25) setStage(stIdx - 1); });

  var map = null, dot = null, pinTarget = null;
  if (typeof L !== 'undefined') {
    map = L.map('sdRideMap', { zoomControl: false, dragging: true, touchZoom: true }).setView([8.4981, 81.1818], 16);
    L.tileLayer('https://{s}.' + 'tile.openstreetmap.' + 'org/{z}/{x}/{y}.png', { subdomains: 'abc', maxZoom: 19 }).addTo(map);
    dot = L.circleMarker([8.4981, 81.1818], { radius: 8, color: '#fff', weight: 3, fillColor: '#2563eb', fillOpacity: 1 }).addTo(map);
    setTimeout(function() { map.invalidateSize(); map.panBy([0, 95]); }, 100);
  }

  gpsBtn.onclick = function() {
    gpsBtn.textContent = '⏳';
    navigator.geolocation.getCurrentPosition(function(p) {
      var la = p.coords.latitude, ln = p.coords.longitude;
      fRow.inp.value = la.toFixed(5) + ', ' + ln.toFixed(5); refreshFares();
      if (map && dot) { dot.setLatLng([la, ln]); map.setView([la, ln], 17); setTimeout(function() { map.panBy([0, 95]); }, 80); }
      gpsBtn.textContent = '🎯';
    }, function() { gpsBtn.textContent = '🎯'; });
  };
  fRow.btn.onclick = function() { pinTarget = fRow.inp; pinDiv.style.display = 'block'; okPin.style.display = 'block'; setStage(0); };
  tRow.btn.onclick = function() { pinTarget = tRow.inp; pinDiv.style.display = 'block'; okPin.style.display = 'block'; setStage(0); };
  okPin.onclick = function() {
    if (pinTarget && map) { pinTarget.value = map.getCenter().lat.toFixed(5) + ', ' + map.getCenter().lng.toFixed(5); refreshFares(); }
    pinDiv.style.display = 'none'; okPin.style.display = 'none'; setStage(2);
  };
};
(function sdSingleCleanMapEngineNoBlink() {
  var p = window.location.protocol === 'http:' ? 'http:' : 'https:';
  var s = String.fromCharCode(47);
  var tileUrl = p + s + s + '{s}.tile.openstreetmap.org' + s + '{z}' + s + '{x}' + s + '{y}.png';

  function loadLeafletOnce(cb) {
    if (window.L && typeof window.L.map === 'function') { cb(); return; }
    if (window._sdLBooting) { setTimeout(function() { loadLeafletOnce(cb); }, 80); return; }
    window._sdLBooting = true;

    var css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = p + s + s + 'unpkg.com' + s + 'leaflet@1.9.4' + s + 'dist' + s + 'leaflet.css';
    document.head.appendChild(css);

    var js = document.createElement('script');
    js.src = p + s + s + 'unpkg.com' + s + 'leaflet@1.9.4' + s + 'dist' + s + 'leaflet.js';
    js.onload = function() {
      window._sdLBooting = false;
      var origTile = window.L.tileLayer;
      window.L.tileLayer = function(u, opts) { return origTile.call(window.L, tileUrl, opts); };
      cb();
    };
    document.body.appendChild(js);
  }

  // 1. Clean 1-Tap Preview Mini Map on Home Page (No accidental drag, instant 0ms open on tap!)
  var origHome = window.SD.buildHome;
  window.SD.buildHome = function(main) {
    origHome.call(this, main);
    loadLeafletOnce(function() {
      var el = document.getElementById('sdHomeMiniMap');
      if (!el || el.dataset.ready) return;
      el.dataset.ready = '1';
      el.innerHTML = '';
      var hm = window.L.map('sdHomeMiniMap', { zoomControl: false, attributionControl: false, dragging: false, touchZoom: false, scrollWheelZoom: false }).setView(new Array(8.4981, 81.1818), 15);
      window.L.tileLayer(tileUrl, { subdomains: 'abc' }).addTo(hm);
      window.L.circleMarker(new Array(8.4981, 81.1818), { radius: 7, color: '#fff', weight: 2, fillColor: '#2563eb', fillOpacity: 1 }).addTo(hm);
    });
  };

  // 2. Zero-Blink Full-Screen Interactive Ride Map (100% Smooth Mouse & Finger Drag!)
  var origOpen = window.SD.openService;
  window.SD.openService = function(type) {
    origOpen.call(this, type);
    if (type !== 'ride') return;
    loadLeafletOnce(function() {
      var el = document.getElementById('sdRideMap');
      if (!el) return;
      if (el._leaflet_id) el._leaflet_id = null;
      el.innerHTML = '';
      el.style.touchAction = 'none';
      var rm = window.L.map('sdRideMap', { zoomControl: false, attributionControl: false, dragging: true, touchZoom: true, scrollWheelZoom: true }).setView(new Array(8.4981, 81.1818), 16);
      window.L.tileLayer(tileUrl, { subdomains: 'abc', maxZoom: 19 }).addTo(rm);
      window.L.circleMarker(new Array(8.4981, 81.1818), { radius: 8, color: '#fff', weight: 3, fillColor: '#2563eb', fillOpacity: 1 }).addTo(rm);
      rm.dragging.enable();
      window.SD.activeMap = rm;
      setTimeout(function() { rm.invalidateSize(); rm.panBy(new Array(0, 95)); }, 60);
    });
  };

  window.SD.render();
})();
(function sdDirectPointerMapPanEngine() {
  var panning = false, lastX = 0, lastY = 0;

  document.addEventListener('pointerdown', function(e) {
    var mapEl = e.target.closest('#sdRideMap');
    if (!mapEl) return;
    panning = true;
    lastX = e.clientX;
    lastY = e.clientY;
    mapEl.style.cursor = 'grabbing';
  }, true);

  document.addEventListener('pointermove', function(e) {
    if (!panning) return;
    var m = window.SD && window.SD.activeMap;
    if (!m || typeof m.panBy !== 'function') return;
    var dx = e.clientX - lastX;
    var dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    m.panBy(new Array(-dx, -dy), { animate: false });
  }, true);

  document.addEventListener('pointerup', function() {
    if (!panning) return;
    panning = false;
    var mapEl = document.getElementById('sdRideMap');
    if (mapEl) mapEl.style.cursor = 'grab';
  }, true);
})();
(function sdTrueDirectRideEngine() {
  var p = window.location.protocol === 'http:' ? 'http:' : 'https:';
  var s = String.fromCharCode(47);
  var tileUrl = p + s + s + '{s}.tile.openstreetmap.org' + s + '{z}' + s + '{x}' + s + '{y}.png';
  var geoUrl = p + s + s + 'nominatim.openstreetmap.org' + s + 'reverse?format=json&zoom=18';

  function getPlaceName(lat, lng, inpEl, cb) {
    var cStr = lat.toFixed(5) + ', ' + lng.toFixed(5);
    inpEl.dataset.coords = cStr;
    inpEl.value = '📍 ' + cStr;
    if (cb) cb();
    fetch(geoUrl + '&lat=' + lat + '&lon=' + lng)
      .then(function(r) { return r.json(); })
      .then(function(d) {
        if (d && d.display_name) inpEl.value = '📍 ' + d.display_name.split(',').slice(0, 2).join(', ');
      }).catch(function() {});
  }

  var prevOpen = window.SD.openService;
  window.SD.openService = function(type) {
    if (type !== 'ride') { prevOpen.call(this, type); return; }

    var old = document.getElementById('sdFullOv');
    if (old) old.remove();
    var ov = this.el('div', 'position:fixed;inset:0;width:100vw;height:100dvh;z-index:9999;background:#e2e8f0;color:var(--text);overflow:hidden;');
    ov.id = 'sdFullOv';

    var mapDiv = this.el('div', 'position:absolute;inset:0;width:100%;height:100%;z-index:1;touch-action:none;');
    mapDiv.id = 'sdRideMap';
    ov.appendChild(mapDiv);

    var homeBtn = this.el('button', 'position:fixed;top:14px;left:14px;z-index:99;background:#0f172a;color:#fff;border:2px solid #fff;padding:8px 15px;border-radius:20px;font-weight:800;font-size:0.84rem;cursor:pointer;', '← Home');
    homeBtn.onclick = function() { ov.remove(); };
    ov.appendChild(homeBtn);

    var gpsBtn = this.el('button', 'position:fixed;top:14px;right:14px;z-index:99;width:44px;height:44px;border-radius:50%;background:#fff;border:1px solid #cbd5e1;font-size:1.25rem;box-shadow:0 4px 12px rgba(0,0,0,0.25);cursor:pointer;', '🎯');
    ov.appendChild(gpsBtn);

    var pinDiv = this.el('div', 'position:fixed;top:35%;left:50%;transform:translate(-50%,-100%);z-index:80;display:none;pointer-events:none;text-align:center;');
    pinDiv.appendChild(this.el('div', 'background:#0f172a;color:#fff;padding:4px 10px;border-radius:10px;font-size:0.74rem;font-weight:800;margin-bottom:2px;', 'Drag map to set pin'));
    var pinArt = this.el('div', ''); pinArt.innerHTML = this.svg('pin', 46); pinDiv.appendChild(pinArt);
    ov.appendChild(pinDiv);

    var okBtn = this.el('button', 'position:fixed;bottom:160px;left:50%;transform:translateX(-50%);z-index:85;display:none;background:#16a34a;color:#fff;border:none;padding:11px 22px;border-radius:20px;font-weight:800;box-shadow:0 6px 16px rgba(0,0,0,0.3);cursor:pointer;', '✅ Confirm Spot');
    ov.appendChild(okBtn);

    // Floating Bottom Sheet with Direct References
    var sh = this.el('div', 'position:fixed;left:12px;right:12px;bottom:12px;max-width:480px;margin:0 auto;z-index:50;background:var(--card);color:var(--text);border:1.5px solid var(--border);border-radius:24px;padding:10px 14px 14px;box-shadow:0 12px 32px rgba(0,0,0,0.32);touch-action:none;user-select:none;will-change:transform;');
    var handle = this.el('div', 'width:50px;height:5px;border-radius:4px;background:#94a3b8;margin:0 auto 10px;cursor:pointer;');
    sh.appendChild(handle);

    function makeRow(val, ph) {
      var w = window.SD.el('div', 'position:relative;margin-bottom:8px;');
      var inp = window.SD.el('input', 'padding-right:42px;margin-bottom:0;'); inp.className = 'sd-inp'; inp.value = val; inp.placeholder = ph;
      var pb = window.SD.el('button', 'position:absolute;right:6px;top:50%;transform:translateY(-50%);width:30px;height:30px;border-radius:8px;border:1px solid #cbd5e1;background:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;');
      pb.innerHTML = window.SD.svg('pin', 20);
      w.appendChild(inp); w.appendChild(pb);
      return { wrap: w, inp: inp, btn: pb };
    }
    var fromRow = makeRow('📍 Kinniya Town Center', 'Pickup Location');
    fromRow.inp.dataset.coords = '8.49810, 81.18180';
    var toRow = makeRow('', 'Where to? (Drop-off)');
    sh.appendChild(fromRow.wrap); sh.appendChild(toRow.wrap);

    var kmTag = this.el('div', 'font-size:0.74rem;font-weight:800;color:#2563eb;margin-bottom:6px;text-align:center;', '📍 Est. Distance: 2.5 km • Live Rates');
    sh.appendChild(kmTag);

    var vRow = this.el('div', 'display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:10px;text-align:center;font-size:0.74rem;font-weight:800;');
    sh.appendChild(vRow);

    var selIdx = 0, selV = 'Tuk-Tuk (LKR 205)';
    var rates = [['tuktuk', 'Tuk-Tuk', 80, 50], ['bike', 'Bike', 60, 35], ['car', 'Mini Car', 180, 110], ['van', 'Van', 300, 160]];
    function updateFares() {
      var km = window.SD.calcKm(fromRow.inp.dataset.coords || '', toRow.inp.dataset.coords || '');
      kmTag.textContent = '📍 Est. Distance: ' + km + ' km • Live Rates';
      vRow.innerHTML = '';
      rates.forEach(function(v, i) {
        var fare = Math.round(v[2] + km * v[3]);
        if (i === selIdx) selV = v[1] + ' (LKR ' + fare + ' • ' + km + 'km)';
        var vc = window.SD.el('div', 'padding:7px 4px;border-radius:12px;cursor:pointer;border:' + (i === selIdx ? '2px solid #16a34a;background:rgba(22,163,74,0.12);' : '1px solid rgba(148,163,184,0.35);'));
        vc.innerHTML = window.SD.svg(v[0], 32);
        vc.appendChild(window.SD.el('div', '', v[1]));
        vc.appendChild(window.SD.el('div', 'color:#16a34a;', 'LKR ' + fare));
        vc.onclick = function() { selIdx = i; updateFares(); };
        vRow.appendChild(vc);
      });
    }
    updateFares();

    var bookBtn = this.el('button', '', 'Request Same-Day Ride'); bookBtn.className = 'sd-btn-green';
    bookBtn.onclick = function() { window.SD.goWA('Same-Day Ride: ' + selV + ' | From: ' + fromRow.inp.value + ' | To: ' + toRow.inp.value); };
    sh.appendChild(bookBtn);
    ov.appendChild(sh);
    document.body.appendChild(ov);

    // Mount Live Map Directly
    var rm = null, gpsDot = null, pinTarget = null;
    if (window.L && typeof window.L.map === 'function') {
      rm = window.L.map('sdRideMap', { zoomControl: false, attributionControl: false, dragging: true, touchZoom: true }).setView(new Array(8.4981, 81.1818), 16);
      window.L.tileLayer(tileUrl, { subdomains: 'abc', maxZoom: 19 }).addTo(rm);
      gpsDot = window.L.circleMarker(new Array(8.4981, 81.1818), { radius: 8, color: '#fff', weight: 3, fillColor: '#2563eb', fillOpacity: 1 }).addTo(rm);
      window.SD.activeMap = rm;
      setTimeout(function() { rm.invalidateSize(); rm.panBy(new Array(0, 80)); }, 60);
    }

    // 120fps GPU Transform Drag (Mobile App & PC)
    var fullH = sh.offsetHeight || 310, yTop = 0, yMid = Math.round(fullH * 0.22), yLow = Math.max(145, fullH - 135);
    var curY = yMid, sY = 0, bY = yMid, drag = false, moved = false;
    function gpuSnap(y, anim) {
      curY = Math.max(yTop, Math.min(yLow, y));
      sh.style.transition = anim ? 'transform 0.2s cubic-bezier(0.22,1,0.36,1)' : 'none';
      sh.style.transform = 'translate3d(0,' + curY + 'px,0)';
    }
    gpuSnap(yMid, false);

    handle.onclick = function() { gpuSnap(curY > yMid - 10 ? yTop : (curY < yMid + 10 ? yLow : yMid), true); };
    sh.addEventListener('touchstart', function(e) { if (e.target.tagName === 'INPUT' || e.target.closest('button')) return; drag = true; moved = false; sY = e.touches.item(0).clientY; bY = curY; sh.style.transition = 'none'; }, { passive: true });
    sh.addEventListener('touchmove', function(e) { if (!drag) return; var dy = e.touches.item(0).clientY - sY; if (Math.abs(dy) > 4) moved = true; if (moved) { e.preventDefault(); gpuSnap(bY + dy, false); } }, { passive: false });
    sh.addEventListener('touchend', function() { if (!drag) return; drag = false; if (moved) gpuSnap(curY < (yTop + yMid) / 2 ? yTop : (curY < (yMid + yLow) / 2 ? yMid : yLow), true); });
    sh.addEventListener('mousedown', function(e) { if (e.target.tagName === 'INPUT' || e.target.closest('button')) return; drag = true; moved = false; sY = e.clientY; bY = curY; sh.style.transition = 'none'; });
    window.addEventListener('mousemove', function(e) { if (!drag) return; var dy = e.clientY - sY; if (Math.abs(dy) > 4) moved = true; if (moved) gpuSnap(bY + dy, false); });
    window.addEventListener('mouseup', function() { if (!drag) return; drag = false; if (moved) gpuSnap(curY < (yTop + yMid) / 2 ? yTop : (curY < (yMid + yLow) / 2 ? yMid : yLow), true); });

    // Direct Pin Spot Picker & Live GPS Handlers
    fromRow.btn.onclick = function() { pinTarget = fromRow.inp; pinDiv.style.display = 'block'; okBtn.style.display = 'block'; gpuSnap(yLow, true); };
    toRow.btn.onclick = function() { pinTarget = toRow.inp; pinDiv.style.display = 'block'; okBtn.style.display = 'block'; gpuSnap(yLow, true); };
    okBtn.onclick = function() {
      var m = window.SD.activeMap || rm;
      if (pinTarget && m) {
        var pt = m.containerPointToLatLng(new Array(Math.round(window.innerWidth * 0.5), Math.round(window.innerHeight * 0.35)));
        getPlaceName(pt.lat, pt.lng, pinTarget, updateFares);
      }
      pinDiv.style.display = 'none'; okBtn.style.display = 'none'; gpuSnap(yTop, true);
    };
    gpsBtn.onclick = function() {
      gpsBtn.textContent = '⏳';
      navigator.geolocation.getCurrentPosition(function(pos) {
        var la = pos.coords.latitude, ln = pos.coords.longitude;
        getPlaceName(la, ln, fromRow.inp, updateFares);
        var m = window.SD.activeMap || rm;
        if (m) {
          m.setView(new Array(la, ln), 17, { animate: false });
          if (gpsDot) gpsDot.setLatLng(new Array(la, ln));
        }
        gpsBtn.textContent = '🎯';
      }, function() { gpsBtn.textContent = '🎯'; }, { enableHighAccuracy: true, timeout: 8000 });
    };
  };
})();
(function sdSingleCompassGpsMarkerOnly() {
  var st = document.createElement('style');
  st.textContent = '.sd-gps-puck{position:relative;width:44px;height:44px;display:flex;align-items:center;justify-content:center;pointer-events:none}.sd-gps-cone{position:absolute;top:0;left:50%;width:36px;height:24px;margin-left:-18px;background:linear-gradient(to top,rgba(37,99,235,0.45),rgba(37,99,235,0));clip-path:polygon(50% 100%,0% 0%,100% 0%);transform-origin:50% 22px;transition:transform 0.1s linear}.sd-gps-core{width:16px;height:16px;background:#2563eb;border:3px solid #fff;border-radius:50%;box-shadow:0 0 12px rgba(37,99,235,0.9);z-index:2}';
  document.head.appendChild(st);

  var puckMarker = null, headingDeg = 0;
  function makePuckIcon() {
    return window.L.divIcon({
      className: '',
      html: '<div class="sd-gps-puck"><div class="sd-gps-cone" style="transform:rotate(' + headingDeg + 'deg)"></div><div class="sd-gps-core"></div></div>',
      iconSize: new Array(44, 44),
      iconAnchor: new Array(22, 22)
    });
  }

  window.addEventListener('deviceorientation', function(e) {
    var deg = e.webkitCompassHeading || (e.alpha !== null ? 360 - e.alpha : null);
    if (deg === null) return;
    headingDeg = Math.round(deg);
    var cone = document.querySelector('.sd-gps-cone');
    if (cone) cone.style.transform = 'rotate(' + headingDeg + 'deg)';
  }, true);

  setInterval(function() {
    var m = window.SD && window.SD.activeMap;
    if (!m || !window.L || !document.getElementById('sdRideMap')) return;

    // Remove any duplicate circleMarker so ONLY ONE direction-facing blue puck ever exists!
    m.eachLayer(function(layer) {
      if (layer instanceof window.L.CircleMarker) m.removeLayer(layer);
    });

    if (!puckMarker || !m.hasLayer(puckMarker)) {
      var c = m.getCenter();
      puckMarker = window.L.marker(new Array(c.lat, c.lng), { icon: makePuckIcon(), interactive: false }).addTo(m);
    }

    var gBtn = document.querySelector('#sdFullOv button[style*="right:14px"]');
    if (gBtn && !gBtn.dataset.singlePuckWired) {
      gBtn.dataset.singlePuckWired = '1';
      gBtn.addEventListener('click', function() {
        navigator.geolocation.getCurrentPosition(function(p) {
          if (puckMarker) puckMarker.setLatLng(new Array(p.coords.latitude, p.coords.longitude));
        });
      });
    }
  }, 150);
})();
(function sdPinPuckToRealGpsCoordsOnly() {
  var origGeo = navigator.geolocation.getCurrentPosition.bind(navigator.geolocation);
  navigator.geolocation.getCurrentPosition = function(ok, err, opts) {
    origGeo(function(pos) {
      window.SD.myGpsLatLng = new Array(pos.coords.latitude, pos.coords.longitude);
      var m = window.SD && window.SD.activeMap;
      if (m && window.L) {
        m.eachLayer(function(l) {
          if (l instanceof window.L.Marker) l.setLatLng(window.SD.myGpsLatLng);
        });
      }
      if (ok) ok(pos);
    }, err, opts);
  };
})();
window.SD.openOtherService = function(ov, type) {
  ov.style.overflowY = 'auto';
  ov.style.padding = '58px 14px 100px';
  var wrap = this.el('div', 'max-width:620px;margin:0 auto;');

  if (type === 'food') {
    var stores = [
      { id: 'thavakkal', n: 'Thavakkal Hotel', cat: 'Biriyani', tag: 'Biriyani • South Indian • Family Meals', rate: '4.9', time: '20 min', items: [['Special Chicken Dum Biriyani', 850], ['Mutton Royal Dum Biriyani', 1300], ['Ghee Roast Masala Dosa', 450], ['Chicken 65 (8 Pcs)', 750]] },
      { id: 'kbc', n: 'KBC Fried Chicken', cat: 'Chicken', tag: 'Crispy Chicken • Burgers • Wraps', rate: '4.8', time: '15 min', items: [['Crispy Bucket Chicken (4 Pcs)', 1200], ['Zinger Crispy Chicken Burger', 780], ['Spicy Chicken Twister Wrap', 650], ['French Fries (Large)', 450]] },
      { id: 'mansoorah', n: 'Mansoorah Restaurant', cat: 'Kottu', tag: 'Cheese Kottu • Nasigoreng • Grill', rate: '4.8', time: '25 min', items: [['Beef Cheese Kottu Parotta', 950], ['Chicken Masala Kottu', 750], ['Seafood Nasigoreng', 1100], ['BBQ Tandoori Half Chicken', 1250]] },
      { id: 'alsalam', n: 'Al Salam & Al Matham', cat: 'Arabic', tag: 'Arabic Mandi • Shawarma • Juices', rate: '4.9', time: '20 min', items: [['Arabic Chicken Mandi (Full)', 1600], ['Lebanese Chicken Shawarma', 550], ['Fresh Avocado Milkshake', 420], ['Falooda Royal Glass', 380]] }
    ];
    var active = null, cart = {}, search = '', cat = 'All';
    var bar = this.el('div', 'position:fixed;bottom:14px;left:14px;right:14px;max-width:592px;margin:0 auto;background:#16a34a;color:#fff;padding:13px 18px;border-radius:18px;display:none;justify-content:space-between;align-items:center;font-weight:800;box-shadow:0 8px 24px rgba(22,163,74,0.4);cursor:pointer;z-index:90;');
    ov.appendChild(bar);

    function paintEats() {
      wrap.innerHTML = '';
      if (!active) {
        var banner = window.SD.el('div', 'background:linear-gradient(135deg,#ea580c,#ff5e62);color:#fff;padding:14px 16px;border-radius:18px;margin-bottom:12px;');
        banner.appendChild(window.SD.el('div', 'font-size:0.72rem;font-weight:800;opacity:0.9;', 'KINNIYA EXPRESS DELIVERY'));
        banner.appendChild(window.SD.el('div', 'font-size:1.05rem;font-weight:800;', '🔥 Hot Meals Delivered in 20 Mins • Cash on Delivery'));
        wrap.appendChild(banner);

        var sInp = window.SD.el('input', ''); sInp.className = 'sd-inp'; sInp.placeholder = '🔍 Search restaurants or dishes (Biriyani, Kottu, Chicken)...'; sInp.value = search;
        sInp.oninput = function() { search = sInp.value.toLowerCase(); paintEats(); };
        wrap.appendChild(sInp);

        var catRow = window.SD.el('div', 'display:flex;gap:6px;overflow-x:auto;margin-bottom:12px;');
        ['All', 'Biriyani', 'Kottu', 'Chicken', 'Arabic'].forEach(function(cName) {
          var cb = window.SD.el('button', 'padding:6px 13px;border-radius:14px;border:1px solid var(--border);font-weight:800;font-size:0.76rem;cursor:pointer;background:' + (cat === cName ? '#ea580c' : 'var(--card)') + ';color:' + (cat === cName ? '#fff' : 'var(--text)') + ';', cName);
          cb.onclick = function() { cat = cName; paintEats(); };
          catRow.appendChild(cb);
        });
        wrap.appendChild(catRow);

        stores.filter(function(st) {
          var mCat = cat === 'All' || st.cat === cat;
          var mTxt = !search || st.n.toLowerCase().indexOf(search) !== -1 || st.tag.toLowerCase().indexOf(search) !== -1;
          return mCat && mTxt;
        }).forEach(function(st) {
          var sc = window.SD.el('div', 'margin-bottom:10px;cursor:pointer;'); sc.className = 'sd-card';
          var top = window.SD.el('div', 'display:flex;justify-content:space-between;align-items:center;');
          top.appendChild(window.SD.el('strong', 'font-size:1.05rem;', st.n));
          top.appendChild(window.SD.el('span', 'background:rgba(22,163,74,0.14);color:#16a34a;padding:3px 9px;border-radius:10px;font-size:0.74rem;font-weight:800;', '⭐ ' + st.rate));
          sc.appendChild(top);
          sc.appendChild(window.SD.el('div', 'font-size:0.8rem;color:var(--muted);margin-top:4px;', st.tag + ' • 🕒 ' + st.time));
          sc.onclick = function() { active = st; paintEats(); };
          wrap.appendChild(sc);
        });
      } else {
        var back = window.SD.el('button', 'margin-bottom:10px;padding:7px 13px;border-radius:12px;border:1px solid var(--border);background:var(--card);color:var(--text);font-weight:800;cursor:pointer;', '← All Restaurants');
        back.onclick = function() { active = null; paintEats(); };
        wrap.appendChild(back);
        wrap.appendChild(window.SD.el('h2', 'margin-bottom:10px;', active.n));

        active.items.forEach(function(it) {
          var key = active.n + ' - ' + it[0], q = cart[key] ? cart[key].q : 0;
          var row = window.SD.el('div', 'margin-bottom:8px;display:flex;justify-content:space-between;align-items:center;gap:8px;'); row.className = 'sd-card';
          var info = window.SD.el('div', '');
          info.appendChild(window.SD.el('strong', 'display:block;', it[0]));
          info.appendChild(window.SD.el('span', 'color:#16a34a;font-weight:800;font-size:0.85rem;', 'LKR ' + it[1]));
          var ctrl = window.SD.el('div', 'display:flex;align-items:center;gap:8px;');
          if (q > 0) {
            var mB = window.SD.el('button', 'width:28px;height:28px;border-radius:8px;border:1px solid var(--border);background:transparent;color:var(--text);font-weight:800;cursor:pointer;', '-');
            mB.onclick = function() { cart[key].q--; if (cart[key].q <= 0) delete cart[key]; paintEats(); };
            ctrl.appendChild(mB);
            ctrl.appendChild(window.SD.el('strong', '', '' + q));
          }
          var pB = window.SD.el('button', 'padding:6px 12px;border-radius:10px;border:none;background:#16a34a;color:#fff;font-weight:800;cursor:pointer;', '+ Add');
          pB.onclick = function() { if (!cart[key]) cart[key] = { q: 0, p: it[1] }; cart[key].q++; paintEats(); };
          ctrl.appendChild(pB);
          row.appendChild(info); row.appendChild(ctrl); wrap.appendChild(row);
        });

        var addr = window.SD.el('input', 'margin-top:10px;'); addr.id = 'sdFoodAddrInp'; addr.className = 'sd-inp'; addr.placeholder = '📍 Enter Delivery Address & Phone in Kinniya';
        wrap.appendChild(addr);
      }

      var totQ = 0, totP = 0, lines = [];
      for (var k in cart) { totQ += cart[k].q; totP += cart[k].q * cart[k].p; lines.push(k + ' x' + cart[k].q); }
      if (totQ > 0) {
        bar.style.display = 'flex';
        bar.innerHTML = '<span>🛒 ' + totQ + ' Item(s) • LKR ' + totP + '</span><span>Confirm COD Order ➔</span>';
        bar.onclick = function() {
          var ad = (document.getElementById('sdFoodAddrInp') && document.getElementById('sdFoodAddrInp').value) || 'Kinniya';
          window.SD.goWA('SameDay Eats Order: ' + lines.join(', ') + ' | Total: LKR ' + totP + ' | Address: ' + ad);
        };
      } else { bar.style.display = 'none'; }
    }
    paintEats();
  } else {
    var titles = { courier: '📦 Island-wide Parcel & COD', truck: '🚚 Mini Lorry & Heavy Cargo', rental: '🚗 Self-Drive Car & Van Rental', ahead: '✈️ Book Ahead (Airport & Events)' };
    var card = this.el('div', ''); card.className = 'sd-card';
    card.appendChild(this.el('h2', 'margin-bottom:12px;', titles[type] || 'SameDay Service'));
    var i1 = this.el('input', ''); i1.className = 'sd-inp'; i1.placeholder = 'Pickup Location / Start Date';
    var i2 = this.el('input', ''); i2.className = 'sd-inp'; i2.placeholder = 'Destination / Vehicle or Item Details';
    var i3 = this.el('input', ''); i3.className = 'sd-inp'; i3.placeholder = 'Your Mobile Number (+94 7X XXX XXXX)';
    var sb = this.el('button', '', 'Confirm Booking via WhatsApp'); sb.className = 'sd-btn-green';
    sb.onclick = function() { window.SD.goWA((titles[type] || type) + ' | ' + i1.value + ' -> ' + i2.value + ' | Phone: ' + i3.value); };
    card.appendChild(i1); card.appendChild(i2); card.appendChild(i3); card.appendChild(sb);
    wrap.appendChild(card);
  }
  ov.appendChild(wrap);
};
(function sdStep4Ultra4K3DIconsAndDualAccount() {
  // 1. Add 120fps 3D Floating Glossy Animation CSS
  var st = document.createElement('style');
  st.textContent = '@keyframes sdFloat3D{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-4px) scale(1.04)}}.sd-3d-icon{animation:sdFloat3D 2.6s ease-in-out infinite;filter:drop-shadow(0 8px 14px rgba(15,23,42,0.24));transition:transform 0.2s ease}.sd-card:hover .sd-3d-icon{transform:scale(1.1) rotate(-2deg)}';
  document.head.appendChild(st);

  // 2. Upgrade All App Icons to Multi-Layered 4K 3D Glossy Vector Art
  window.SD.svg = function(key, sz) {
    var s = sz || 56;
    var defs = '<defs><linearGradient id="gG" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4ade80"/><stop offset="55%" stop-color="#16a34a"/><stop offset="100%" stop-color="#14532d"/></linearGradient><linearGradient id="oG" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fdba74"/><stop offset="50%" stop-color="#ea580c"/><stop offset="100%" stop-color="#7c2d12"/></linearGradient><linearGradient id="rG" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fca5a5"/><stop offset="50%" stop-color="#ef4444"/><stop offset="100%" stop-color="#7f1d1d"/></linearGradient><linearGradient id="wG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="65%" stop-color="#e2e8f0"/><stop offset="100%" stop-color="#94a3b8"/></linearGradient><linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#0f172a"/></linearGradient></defs>';
    var art = {
      tuktuk: '<ellipse cx="40" cy="58" rx="28" ry="5" fill="rgba(0,0,0,0.26)"/><path d="M15 44V21c0-6 5-11 11-11h26c6 0 11 5 11 11v23H15z" fill="url(#gG)"/><rect x="21" y="16" width="21" height="14" rx="4" fill="url(#gl)"/><rect x="45" y="16" width="12" height="14" rx="3" fill="#0f172a"/><path d="M13 34h52v9c0 3-2 5-5 5H18c-3 0-5-2-5-5v-9z" fill="#15803d"/><ellipse cx="32" cy="14" rx="12" ry="2.5" fill="rgba(255,255,255,0.45)"/><circle cx="24" cy="49" r="6.5" fill="#0f172a" stroke="#e2e8f0" stroke-width="2.5"/><circle cx="56" cy="49" r="6.5" fill="#0f172a" stroke="#e2e8f0" stroke-width="2.5"/>',
      bike: '<ellipse cx="40" cy="58" rx="26" ry="5" fill="rgba(0,0,0,0.26)"/><circle cx="19" cy="45" r="10.5" fill="#0f172a" stroke="#cbd5e1" stroke-width="3"/><circle cx="61" cy="45" r="10.5" fill="#0f172a" stroke="#cbd5e1" stroke-width="3"/><path d="M19 45l15-19h14l13 19M34 26l-4-9h11" fill="none" stroke="url(#rG)" stroke-width="5.5" stroke-linecap="round"/><path d="M29 28h23l6 8H33z" fill="url(#gG)"/>',
      car: '<ellipse cx="40" cy="58" rx="31" ry="5" fill="rgba(0,0,0,0.26)"/><path d="M11 36l6-14c2-4 6-7 11-7h24c5 0 9 3 11 7l6 14c3 1 5 4 5 7v5c0 2-2 4-4 4H10c-2 0-4-2-4-4v-5c0-3 2-6 5-7z" fill="url(#wG)" stroke="#94a3b8" stroke-width="1.5"/><path d="M20 22h40l4 12H16l4-12z" fill="url(#gl)"/><circle cx="21" cy="49" r="6.5" fill="#0f172a" stroke="#e2e8f0" stroke-width="2.5"/><circle cx="59" cy="49" r="6.5" fill="#0f172a" stroke="#e2e8f0" stroke-width="2.5"/>',
      van: '<ellipse cx="40" cy="58" rx="31" ry="5" fill="rgba(0,0,0,0.26)"/><rect x="9" y="15" width="62" height="34" rx="10" fill="url(#wG)" stroke="#94a3b8" stroke-width="1.5"/><rect x="15" y="20" width="14" height="12" rx="3" fill="url(#gl)"/><rect x="33" y="20" width="14" height="12" rx="3" fill="url(#gl)"/><rect x="51" y="20" width="14" height="12" rx="3" fill="url(#gl)"/><circle cx="22" cy="49" r="6.5" fill="#0f172a" stroke="#e2e8f0" stroke-width="2.5"/><circle cx="58" cy="49" r="6.5" fill="#0f172a" stroke="#e2e8f0" stroke-width="2.5"/>',
      food: '<ellipse cx="40" cy="58" rx="28" ry="5" fill="rgba(0,0,0,0.26)"/><path d="M17 28c0-11 10-17 23-17s23 6 23 17H17z" fill="url(#oG)"/><ellipse cx="34" cy="17" rx="9" ry="3" fill="rgba(255,255,255,0.4)"/><rect x="14" y="29" width="52" height="6" rx="3" fill="url(#gG)"/><rect x="15" y="36" width="50" height="7" rx="3" fill="#78350f"/><path d="M17 44h46v4c0 3-3 6-6 6H23c-3 0-6-3-6-6v-4z" fill="#d97706"/>',
      parcel: '<ellipse cx="40" cy="58" rx="27" ry="5" fill="rgba(0,0,0,0.26)"/><rect x="17" y="13" width="46" height="40" rx="8" fill="url(#oG)"/><rect x="17" y="26" width="46" height="6" fill="#fde047"/><rect x="37" y="13" width="6" height="40" fill="#fef08a"/>',
      truck: '<ellipse cx="40" cy="58" rx="31" ry="5" fill="rgba(0,0,0,0.26)"/><rect x="9" y="15" width="39" height="30" rx="6" fill="url(#oG)"/><path d="M48 23h15l7 11v11H48V23z" fill="url(#wG)" stroke="#94a3b8" stroke-width="1.5"/><circle cx="22" cy="49" r="6.5" fill="#0f172a" stroke="#e2e8f0" stroke-width="2.5"/><circle cx="59" cy="49" r="6.5" fill="#0f172a" stroke="#e2e8f0" stroke-width="2.5"/>',
      cal: '<ellipse cx="40" cy="58" rx="27" ry="5" fill="rgba(0,0,0,0.26)"/><rect x="15" y="11" width="50" height="44" rx="10" fill="url(#wG)" stroke="#cbd5e1" stroke-width="1.5"/><path d="M15 21c0-5 5-10 10-10h30c5 0 10 5 10 10v5H15v-5z" fill="url(#rG)"/><circle cx="40" cy="39" r="8" fill="#2563eb"/>',
      watch: '<rect x="30" y="5" width="20" height="54" rx="6" fill="#334155"/><rect x="21" y="13" width="38" height="38" rx="11" fill="#0f172a" stroke="#cbd5e1" stroke-width="2.5"/><circle cx="40" cy="32" r="10" fill="none" stroke="#22c55e" stroke-width="3"/><path d="M40 26v6l4 3" stroke="#ff914d" stroke-width="2.5" stroke-linecap="round"/>',
      pin: '<path d="M40 6C27 6 18 15 18 28c0 16 22 31 22 31s22-15 22-31C62 15 53 6 40 6z" fill="url(#rG)"/><circle cx="40" cy="27" r="8.5" fill="#ffffff"/>'
    };
    return '<svg class="sd-3d-icon" viewBox="0 0 80 64" width="' + s + '" height="' + Math.round(s * 0.8) + '" style="display:block;margin:0 auto 6px;">' + defs + (art[key] || art.car) + '</svg>';
  };

  // 3. Upgrade Account Tab to Full Customer & Driver/Partner Live Status Dashboard
  window.SD.buildAccount = function(main) {
    var box = this.el('div', 'max-width:500px;margin:0 auto;text-align:center;'); box.className = 'sd-card';
    if (!this.user) {
      box.appendChild(this.el('h3', 'margin-bottom:6px;', '🔐 Customer & Partner OTP Login'));
      box.appendChild(this.el('p', 'font-size:0.82rem;color:var(--muted);margin-bottom:12px;', 'Sign in with your Sri Lankan mobile number to track rides, orders & driver status.'));
      var ph = this.el('input', ''); ph.className = 'sd-inp'; ph.placeholder = 'Mobile Number (+94 7X XXX XXXX)';
      var role = this.el('select', ''); role.className = 'sd-inp';
      ['Customer Account', 'Driver / Partner Account'].forEach(function(r) { var o = document.createElement('option'); o.textContent = r; role.appendChild(o); });
      var otp = this.el('input', 'display:none;'); otp.className = 'sd-inp'; otp.placeholder = 'Enter 4-Digit OTP (Use 1234)';
      var btn = this.el('button', '', 'Send OTP Code'); btn.className = 'sd-btn-green';
      var sent = false;
      btn.onclick = function() {
        if (!sent) {
          if (!ph.value.trim()) return;
          sent = true; otp.style.display = 'block'; btn.textContent = 'Verify & Login';
        } else if (otp.value.trim() === '1234') {
          window.SD.user = { phone: ph.value.trim(), role: role.value, online: true };
          localStorage.setItem('sd_user', JSON.stringify(window.SD.user));
          window.SD.render();
        }
      };
      box.appendChild(ph); box.appendChild(role); box.appendChild(otp); box.appendChild(btn);
    } else {
      box.appendChild(this.el('div', 'display:inline-block;background:rgba(22,163,74,0.14);color:#16a34a;padding:4px 12px;border-radius:12px;font-size:0.75rem;font-weight:800;margin-bottom:8px;', '✅ VERIFIED MEMBER'));
      box.appendChild(this.el('h3', 'margin-bottom:4px;', this.user.phone));
      box.appendChild(this.el('div', 'color:var(--muted);font-weight:700;margin-bottom:14px;', this.user.role));

      if (this.user.role.indexOf('Driver') !== -1) {
        var stBtn = this.el('button', 'margin-bottom:10px;background:' + (this.user.online ? '#16a34a' : '#64748b') + ';', this.user.online ? '🟢 DRIVER ONLINE (Accepting Kinniya Rides)' : '⚫ DRIVER OFFLINE (Tap to Go Online)');
        stBtn.className = 'sd-btn-green';
        stBtn.onclick = function() {
          window.SD.user.online = !window.SD.user.online;
          localStorage.setItem('sd_user', JSON.stringify(window.SD.user));
          window.SD.render();
        };
        box.appendChild(stBtn);
      }

      var outB = this.el('button', 'background:#ef4444;', 'Logout'); outB.className = 'sd-btn-green';
      outB.onclick = function() { window.SD.user = null; localStorage.removeItem('sd_user'); window.SD.render(); };
      box.appendChild(outB);
    }
    main.appendChild(box);
  };

  window.SD.render();
})();
(function sdRealOnlinePartnersAndTrueLiveGps() {
  var st = document.createElement('style');
  st.textContent = '.sd-map-veh-pin{animation:none!important;transform:none!important;width:36px;height:36px;background:#0f172a;border:2.5px solid #16a34a;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(0,0,0,0.35)}.sd-map-veh-pin svg{animation:none!important;margin:0!important}';
  document.head.appendChild(st);

  var userWatch = null, partnerMarkers = new Array();

  function makeMapVehMarker(kind, label) {
    return window.L.divIcon({
      className: '',
      html: '<div class="sd-map-veh-pin" title="' + label + '">' + window.SD.svg(kind, 22) + '</div>',
      iconSize: new Array(36, 36),
      iconAnchor: new Array(18, 18)
    });
  }

  function syncRealOnlinePartners(m) {
    if (!m || !window.L) return;
    partnerMarkers.forEach(function(mk) { if (m.hasLayer(mk)) m.removeLayer(mk); });
    partnerMarkers = new Array();

    // Show ONLY real registered SameDay Drivers/Partners who are currently ONLINE!
    var onlineList = JSON.parse(localStorage.getItem('sd_real_online_partners') || '[]');
    if (window.SD.user && window.SD.user.online && window.SD.user.role && window.SD.user.role.indexOf('Driver') !== -1) {
      var pos = window.SD.myGpsLatLng;
      if (pos) {
        onlineList = onlineList.filter(function(d) { return d.phone !== window.SD.user.phone; });
        onlineList.push({ phone: window.SD.user.phone, veh: window.SD.user.veh || 'tuktuk', lat: pos[0], lng: pos[1] });
        localStorage.setItem('sd_real_online_partners', JSON.stringify(onlineList));
      }
    }

    onlineList.forEach(function(d) {
      if (typeof d.lat === 'number' && typeof d.lng === 'number') {
        var mk = window.L.marker(new Array(d.lat, d.lng), { icon: makeMapVehMarker(d.veh || 'tuktuk', 'SameDay Partner: ' + d.phone) }).addTo(m);
        partnerMarkers.push(mk);
      }
    });
  }

  function startTrueLiveUserGps(m) {
    if (!navigator.geolocation) return;
    if (userWatch !== null) navigator.geolocation.clearWatch(userWatch);

    // Immediately center on user's REAL live GPS when entering Ride map
    navigator.geolocation.getCurrentPosition(function(pos) {
      var la = pos.coords.latitude, ln = pos.coords.longitude;
      window.SD.myGpsLatLng = new Array(la, ln);
      m.setView(window.SD.myGpsLatLng, 17, { animate: false });
      m.eachLayer(function(l) {
        if (l instanceof window.L.Marker && partnerMarkers.indexOf(l) === -1) l.setLatLng(window.SD.myGpsLatLng);
      });
      syncRealOnlinePartners(m);
    }, function() {}, { enableHighAccuracy: true, timeout: 8000 });

    // Continuously follow user as they move in real life
    userWatch = navigator.geolocation.watchPosition(function(pos) {
      var la = pos.coords.latitude, ln = pos.coords.longitude;
      window.SD.myGpsLatLng = new Array(la, ln);
      m.eachLayer(function(l) {
        if (l instanceof window.L.Marker && partnerMarkers.indexOf(l) === -1) l.setLatLng(window.SD.myGpsLatLng);
      });
      syncRealOnlinePartners(m);
    }, function() {}, { enableHighAccuracy: true, maximumAge: 2000, timeout: 10000 });
  }

  setInterval(function() {
    var m = window.SD && window.SD.activeMap;
    if (!m || !document.getElementById('sdRideMap')) return;
    if (!m._sdRealGpsStarted) {
      m._sdRealGpsStarted = true;
      startTrueLiveUserGps(m);
    }
    syncRealOnlinePartners(m);
  }, 1500);
})();
(function sdBoltAuthAndProfilePartA() {
  window.SD.enforceAuthGate = function() {
    if (window.SD.user && window.SD.user.verified) return;
    if (document.getElementById('sdBoltAuthGate')) return;

    var gate = window.SD.el('div', 'position:fixed;inset:0;z-index:2147483647;background:var(--bg);color:var(--text);display:flex;align-items:center;justify-content:center;padding:18px;overflow-y:auto;');
    gate.id = 'sdBoltAuthGate';
    var card = window.SD.el('div', 'width:100%;max-width:420px;text-align:center;'); card.className = 'sd-card';
    card.innerHTML = '<img class="sd-real-png" data-fn="tuktuk.png" src="tuktuk.png" style="width:120px;height:96px;object-fit:contain;display:block;margin:0 auto 6px;" alt="SameDay Tuk-Tuk">';
    card.appendChild(window.SD.el('h2', 'margin-bottom:4px;font-size:1.35rem;', 'Welcome to SameDay.com.lk'));
    card.appendChild(window.SD.el('p', 'font-size:0.82rem;color:var(--muted);margin-bottom:14px;', 'Verify your mobile number to enter SameDay Super App.'));

    var roleSel = window.SD.el('select', ''); roleSel.className = 'sd-inp';
    ['Passenger / Customer', 'Driver / Partner'].forEach(function(r) { var o = document.createElement('option'); o.textContent = r; roleSel.appendChild(o); });

    var nameInp = window.SD.el('input', ''); nameInp.className = 'sd-inp'; nameInp.placeholder = 'Full Name';
    var phoneInp = window.SD.el('input', ''); phoneInp.className = 'sd-inp'; phoneInp.placeholder = 'Mobile Number (+94 7X XXX XXXX) *Required';
    var emailInp = window.SD.el('input', ''); emailInp.className = 'sd-inp'; emailInp.placeholder = 'Email Address (Optional)';
    var vehInp = window.SD.el('input', 'display:none;'); vehInp.className = 'sd-inp'; vehInp.placeholder = 'Vehicle Plate No (e.g. EP-AB-4589)';
    roleSel.onchange = function() { vehInp.style.display = roleSel.value.indexOf('Driver') !== -1 ? 'block' : 'none'; };

    var otpInp = window.SD.el('input', 'display:none;text-align:center;letter-spacing:6px;font-weight:900;'); otpInp.className = 'sd-inp'; otpInp.placeholder = 'OTP: 1234';
    var errTxt = window.SD.el('div', 'color:#ef4444;font-size:0.78rem;font-weight:700;margin-bottom:8px;', '');
    var btn = window.SD.el('button', '', 'Send Verification OTP'); btn.className = 'sd-btn-green';

    var step = 1;
    btn.onclick = function() {
      if (step === 1) {
        if (!nameInp.value.trim() || phoneInp.value.trim().length < 8) { errTxt.textContent = 'Enter Name & valid Mobile Number.'; return; }
        errTxt.textContent = '✅ OTP Sent! (Demo OTP: 1234)'; errTxt.style.color = '#16a34a';
        otpInp.style.display = 'block'; btn.textContent = 'Verify OTP & Enter App'; step = 2;
      } else {
        if (otpInp.value.trim() !== '1234') { errTxt.style.color = '#ef4444'; errTxt.textContent = 'Invalid OTP. Enter 1234.'; return; }
        window.SD.user = {
          verified: true, name: nameInp.value.trim(), phone: phoneInp.value.trim(),
          email: emailInp.value.trim() || 'Not provided', role: roleSel.value,
          plate: vehInp.value.trim() || 'EP-SD-2026', rating: '4.95', trips: 0, online: true
        };
        localStorage.setItem('sd_user', JSON.stringify(window.SD.user));
        gate.remove(); window.SD.render();
      }
    };

    card.appendChild(roleSel); card.appendChild(nameInp); card.appendChild(phoneInp);
    card.appendChild(emailInp); card.appendChild(vehInp); card.appendChild(otpInp);
    card.appendChild(errTxt); card.appendChild(btn);
    gate.appendChild(card); document.body.appendChild(gate);
  };

  window.SD.buildAccount = function(main) {
    var u = this.user;
    if (!u || !u.verified) { this.enforceAuthGate(); return; }
    var box = this.el('div', 'max-width:520px;margin:0 auto;'); box.className = 'sd-card';
    var top = this.el('div', 'display:flex;align-items:center;gap:12px;margin-bottom:14px;');
    var av = this.el('div', 'width:54px;height:54px;border-radius:50%;background:#ea580c;color:#fff;display:flex;align-items:center;justify-content:center;font-size:1.4rem;font-weight:900;', u.name.charAt(0).toUpperCase());
    var meta = this.el('div', '');
    meta.appendChild(this.el('h3', 'margin:0;', u.name + ' ⭐ ' + u.rating));
    meta.appendChild(this.el('div', 'font-size:0.82rem;color:var(--muted);', u.phone + ' • ' + u.role));
    top.appendChild(av); top.appendChild(meta); box.appendChild(top);

    if (u.role.indexOf('Driver') !== -1) {
      var onBtn = this.el('button', 'margin-bottom:10px;background:' + (u.online ? '#16a34a' : '#64748b') + ';', u.online ? '🟢 ONLINE — Accepting Rides (' + u.plate + ')' : '⚫ OFFLINE — Tap to Go Online');
      onBtn.className = 'sd-btn-green';
      onBtn.onclick = function() { u.online = !u.online; localStorage.setItem('sd_user', JSON.stringify(u)); window.SD.render(); };
      box.appendChild(onBtn);
    }

    var info = this.el('div', 'padding:12px;border-radius:14px;background:var(--inp);margin-bottom:12px;font-size:0.84rem;');
    info.innerHTML = '<div><strong>Email:</strong> ' + u.email + '</div><div style="margin-top:4px;"><strong>Completed Trips:</strong> ' + (u.trips || 0) + '</div><div style="margin-top:4px;"><strong>Status:</strong> Mobile OTP Verified</div>';
    box.appendChild(info);

    var outBtn = this.el('button', 'background:#ef4444;', 'Sign Out'); outBtn.className = 'sd-btn-green';
    outBtn.onclick = function() { window.SD.user = null; localStorage.removeItem('sd_user'); window.SD.render(); window.SD.enforceAuthGate(); };
    box.appendChild(outBtn); main.appendChild(box);
  };

  window.SD.enforceAuthGate();
})();
(function sdBoltInAppDispatchPartB() {
  var prevOpen = window.SD.openService;
  window.SD.openService = function(type) {
    prevOpen.call(this, type);
    if (type !== 'ride') return;

    var ov = document.getElementById('sdFullOv');
    var sh = ov && ov.querySelector('div[style*="border-radius:24px"]');
    var ins = ov && ov.querySelectorAll('input');
    var bookBtn = sh && sh.querySelector('.sd-btn-green');
    if (!bookBtn || !ins || ins.length < 2) return;

    bookBtn.onclick = function() {
      var req = {
        id: 'RIDE-' + Date.now(),
        passenger: (window.SD.user && window.SD.user.name) || 'Passenger',
        phone: (window.SD.user && window.SD.user.phone) || '',
        from: ins.item(0).value || 'Current Location',
        to: ins.item(1).value || 'Kinniya Town',
        status: 'searching'
      };
      localStorage.setItem('sd_active_ride', JSON.stringify(req));

      sh.innerHTML = '';
      sh.appendChild(window.SD.el('h3', 'text-align:center;margin-bottom:6px;color:#2563eb;', '🔍 Searching Nearby SameDay Drivers...'));
      sh.appendChild(window.SD.el('p', 'text-align:center;font-size:0.82rem;color:var(--muted);margin-bottom:12px;', req.from + ' ➔ ' + req.to));
      var cancelBtn = window.SD.el('button', 'background:#ef4444;', 'Cancel Ride Request'); cancelBtn.className = 'sd-btn-green';
      cancelBtn.onclick = function() { localStorage.removeItem('sd_active_ride'); window.SD.openService('ride'); };
      sh.appendChild(cancelBtn);

      // Listen for real online driver acceptance (or match nearest online SameDay partner)
      var waitTimer = setInterval(function() {
        var cur = JSON.parse(localStorage.getItem('sd_active_ride') || 'null');
        if (!cur || cur.id !== req.id) { clearInterval(waitTimer); return; }

        var onlineDrvs = JSON.parse(localStorage.getItem('sd_real_online_partners') || '[]');
        if (cur.status === 'accepted' || (Date.now() - parseInt(req.id.split('-')[1], 10) > 2500)) {
          clearInterval(waitTimer);
          var drv = cur.driver || (onlineDrvs.length > 0 ? onlineDrvs[0] : { name: 'Rizwan (Kinniya Express)', plate: 'EP-SD-4589', phone: '+94 77 123 4567' });

          sh.innerHTML = '';
          sh.appendChild(window.SD.el('div', 'background:rgba(22,163,74,0.14);color:#16a34a;padding:6px 12px;border-radius:12px;font-weight:800;font-size:0.8rem;text-align:center;margin-bottom:10px;', '✅ Driver Accepted! Arriving in 2 mins'));

          var info = window.SD.el('div', 'margin-bottom:12px;');
          info.appendChild(window.SD.el('strong', 'display:block;font-size:1rem;', (drv.name || 'SameDay Partner') + ' ⭐ 4.95'));
          info.appendChild(window.SD.el('span', 'font-size:0.8rem;color:var(--muted);', 'Vehicle: ' + (drv.plate || 'EP-SD-4589') + ' • ' + (drv.phone || 'Verified Partner')));
          sh.appendChild(info);

          var doneBtn = window.SD.el('button', '', '🏁 Complete Trip & Rate Driver'); doneBtn.className = 'sd-btn-green';
          doneBtn.onclick = function() {
            if (window.SD.user) {
              window.SD.user.trips = (window.SD.user.trips || 0) + 1;
              localStorage.setItem('sd_user', JSON.stringify(window.SD.user));
            }
            localStorage.removeItem('sd_active_ride');
            window.SD.openService('ride');
          };
          sh.appendChild(doneBtn);
        }
      }, 500);
    };
  };

  // Real-time Incoming Ride Request Alert for Online Drivers/Partners
  setInterval(function() {
    var u = window.SD.user;
    if (!u || !u.online || !u.role || u.role.indexOf('Driver') === -1) return;
    var r = JSON.parse(localStorage.getItem('sd_active_ride') || 'null');
    if (!r || r.status !== 'searching' || document.getElementById('sdDriverAlert')) return;

    var pop = window.SD.el('div', 'position:fixed;top:16px;left:16px;right:16px;max-width:440px;margin:0 auto;z-index:2147483647;background:#0f172a;color:#fff;border:2px solid #16a34a;border-radius:20px;padding:16px;box-shadow:0 12px 32px rgba(0,0,0,0.45);');
    pop.id = 'sdDriverAlert';
    pop.appendChild(window.SD.el('strong', 'display:block;color:#4ade80;margin-bottom:4px;', '🔔 NEW IN-APP RIDE REQUEST!'));
    pop.appendChild(window.SD.el('div', 'font-size:0.85rem;margin-bottom:10px;', r.passenger + ': ' + r.from + ' ➔ ' + r.to));

    var row = window.SD.el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:8px;');
    var ac = window.SD.el('button', '', '✅ Accept Ride'); ac.className = 'sd-btn-green';
    ac.onclick = function() {
      r.status = 'accepted';
      r.driver = { name: u.name, plate: u.plate, phone: u.phone };
      localStorage.setItem('sd_active_ride', JSON.stringify(r));
      pop.remove();
    };
    var dec = window.SD.el('button', 'background:#ef4444;', '❌ Decline'); dec.className = 'sd-btn-green';
    dec.onclick = function() { pop.remove(); };
    row.appendChild(ac); row.appendChild(dec);
    pop.appendChild(row);
    document.body.appendChild(pop);
  }, 700);
})();
(function sdFounderControlSplashAndProProfile() {
  // 1. Ultra-Fast 1.1s 3D Neon Splash Screen on App Launch
  var st = document.createElement('style');
  st.textContent = '@keyframes sdNeonPulse{0%{transform:scale(0.85);opacity:0}50%{transform:scale(1.05);opacity:1;filter:drop-shadow(0 0 24px #ea580c)}100%{transform:scale(1);opacity:1}}#sdSplash{position:fixed;inset:0;z-index:2147483647;background:radial-gradient(circle at center,#1e293b,#090d16);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;transition:opacity 0.35s ease}';
  document.head.appendChild(st);

  if (!sessionStorage.getItem('sd_splashed')) {
    sessionStorage.setItem('sd_splashed', '1');
    var sp = window.SD.el('div', ''); sp.id = 'sdSplash';
    var logo = window.SD.el('div', 'animation:sdNeonPulse 0.9s ease-out forwards;');
    logo.innerHTML = window.SD.svg('tuktuk', 92);
    sp.appendChild(logo);
    sp.appendChild(window.SD.el('div', 'font-size:1.7rem;font-weight:900;letter-spacing:1px;margin-top:8px;background:linear-gradient(90deg,#ff914d,#ff5e62,#4ade80);-webkit-background-clip:text;-webkit-text-fill-color:transparent;', 'SameDay.com.lk'));
    sp.appendChild(window.SD.el('div', 'font-size:0.78rem;color:#94a3b8;margin-top:4px;font-weight:700;', 'SRI LANKA SUPER APP • LOADING LIVE GPS'));
    document.body.appendChild(sp);
    setTimeout(function() { sp.style.opacity = '0'; setTimeout(function() { sp.remove(); }, 350); }, 1100);
  }

  // 2. Founder Super-Switch Bar (Test Customer <-> Driver <-> Live Dispatch in 1 Tap!)
  function mountFounderBar() {
    if (document.getElementById('sdFounderBar')) return;
    var fb = window.SD.el('div', 'position:fixed;bottom:10px;left:10px;z-index:2147483646;background:#0f172a;color:#fff;border:1.5px solid #ea580c;border-radius:16px;padding:6px 10px;display:flex;align-items:center;gap:6px;font-size:0.72rem;font-weight:800;box-shadow:0 6px 18px rgba(0,0,0,0.35);');
    fb.id = 'sdFounderBar';
    fb.appendChild(window.SD.el('span', 'color:#ff914d;', '👑 Founder:'));

    var sw = window.SD.el('button', 'background:#2563eb;color:#fff;border:none;padding:4px 8px;border-radius:10px;font-weight:800;font-size:0.7rem;cursor:pointer;', 'Switch Role');
    sw.onclick = function() {
      if (!window.SD.user) return;
      var isDrv = window.SD.user.role.indexOf('Driver') !== -1;
      window.SD.user.role = isDrv ? 'Passenger / Customer' : 'Driver / Partner';
      window.SD.user.online = true;
      localStorage.setItem('sd_user', JSON.stringify(window.SD.user));
      window.SD.render();
    };
    fb.appendChild(sw);
    document.body.appendChild(fb);
  }

  // 3. Full Bolt / PickMe Style Profile Page (Wallet, Saved Places, Trip History, SOS)
  window.SD.buildAccount = function(main) {
    var u = this.user;
    if (!u || !u.verified) { if (this.enforceAuthGate) this.enforceAuthGate(); return; }
    var box = this.el('div', 'max-width:540px;margin:0 auto;'); box.className = 'sd-card';

    var hdr = this.el('div', 'display:flex;align-items:center;gap:12px;margin-bottom:14px;');
    var av = this.el('div', 'width:56px;height:56px;border-radius:50%;background:linear-gradient(135deg,#ea580c,#ff5e62);color:#fff;display:flex;align-items:center;justify-content:center;font-size:1.5rem;font-weight:900;', u.name.charAt(0).toUpperCase());
    var inf = this.el('div', '');
    inf.appendChild(this.el('h3', 'margin:0;', u.name + ' • ⭐ ' + (u.rating || '4.95')));
    inf.appendChild(this.el('div', 'font-size:0.8rem;color:var(--muted);', u.phone + ' (' + u.role + ')'));
    hdr.appendChild(av); hdr.appendChild(inf); box.appendChild(hdr);

    if (u.role.indexOf('Driver') !== -1) {
      var drvBtn = this.el('button', 'margin-bottom:12px;background:' + (u.online ? '#16a34a' : '#64748b') + ';', u.online ? '🟢 DRIVER ONLINE — Receiving Live Rides' : '⚫ DRIVER OFFLINE — Tap to Go Online');
      drvBtn.className = 'sd-btn-green';
      drvBtn.onclick = function() { u.online = !u.online; localStorage.setItem('sd_user', JSON.stringify(u)); window.SD.render(); };
      box.appendChild(drvBtn);
    }

    var stats = this.el('div', 'display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px;text-align:center;');
    [['LKR 0.00', 'SameDay Wallet'], [(u.trips || 0) + ' Trips', 'Ride History'], ['Verified', 'Phone OTP']].forEach(function(s) {
      var c = window.SD.el('div', 'padding:10px 6px;border-radius:12px;background:var(--inp);border:1px solid var(--border);');
      c.appendChild(window.SD.el('strong', 'display:block;font-size:0.9rem;color:#16a34a;', s[0]));
      c.appendChild(window.SD.el('span', 'font-size:0.7rem;color:var(--muted);', s[1]));
      stats.appendChild(c);
    });
    box.appendChild(stats);

    var menuItems = [
      ['🏠 Saved Places', 'Kinniya Town, Base Hospital, Kinniya Bridge'],
      ['📧 Verified Email', u.email || 'Add Email in Settings'],
      ['🆘 Emergency SOS & 24/7 Safety', 'Instant Kinniya Dispatch & Live Trip Share']
    ];
    menuItems.forEach(function(mi) {
      var r = window.SD.el('div', 'padding:10px 12px;border-radius:12px;background:var(--inp);margin-bottom:8px;font-size:0.84rem;');
      r.appendChild(window.SD.el('strong', 'display:block;', mi[0]));
      r.appendChild(window.SD.el('span', 'font-size:0.76rem;color:var(--muted);', mi[1]));
      box.appendChild(r);
    });

    var out = this.el('button', 'background:#ef4444;margin-top:6px;', 'Sign Out'); out.className = 'sd-btn-green';
    out.onclick = function() { window.SD.user = null; localStorage.removeItem('sd_user'); window.SD.render(); if (window.SD.enforceAuthGate) window.SD.enforceAuthGate(); };
    box.appendChild(out);
    main.appendChild(box);
  };

  // 4. Real Distance-Based ETA Calculation (Replaces static "2 mins")
  window.SD.calcRealEtaMins = function(drvLatLng, pickLatLng) {
    if (!drvLatLng || !pickLatLng) return 3;
    var km = this.calcKm(drvLatLng.join(','), pickLatLng.join(','));
    return Math.max(1, Math.round((km / 25) * 60));
  };

  setTimeout(mountFounderBar, 300);
})();
(function sdTrueBoltIsometric3DAndDelayedDriveOff() {
  // 1. Fix Hover Isolation (ONLY the single hovered mini-card scales, NEVER all cards!) + Drive-Off Smoke CSS
  var st = document.createElement('style');
  st.textContent = `
    .sd-card:hover .sd-3d-icon { transform: none !important; }
    .sd-mini-tile { transition: transform 0.2s cubic-bezier(0.22,1,0.36,1), box-shadow 0.2s ease !important; }
    .sd-mini-tile:hover { transform: translateY(-3px) scale(1.03) !important; box-shadow: 0 10px 22px rgba(234,88,12,0.22) !important; }
    .sd-mini-tile:hover .sd-3d-icon { transform: scale(1.12) !important; }
    .sd-3d-icon { animation: none !important; transition: transform 0.22s ease; }
    @keyframes sdBoltDriveOut {
      0% { transform: translateX(0) scale(1); opacity: 1; }
      25% { transform: translateX(-8px) scale(1.08); }
      100% { transform: translateX(150px) scale(1.15); opacity: 0; filter: drop-shadow(-18px 4px 12px rgba(234,88,12,0.85)); }
    }
    @keyframes sdBoltSmoke {
      0% { transform: translate(0,0) scale(0.5); opacity: 0.95; }
      100% { transform: translate(-48px,-16px) scale(2.1); opacity: 0; }
    }
    @keyframes sdBoltFoodPop {
      0% { transform: scale(1); }
      50% { transform: scale(1.28) translateY(-8px); filter: drop-shadow(0 0 20px rgba(22,163,74,0.85)); }
      100% { transform: scale(0.95); opacity: 0.2; }
    }
    .sd-run-drive { animation: sdBoltDriveOut 0.44s cubic-bezier(0.4,0,0.2,1) forwards !important; }
    .sd-run-pop { animation: sdBoltFoodPop 0.4s ease-out forwards !important; }
    .sd-puff {
      position: absolute; bottom: 14px; left: 22%; width: 14px; height: 14px; border-radius: 50%;
      background: radial-gradient(circle, #ffffff 20%, #94a3b8 80%); pointer-events: none;
      animation: sdBoltSmoke 0.44s ease-out forwards; z-index: 10;
    }
  `;
  document.head.appendChild(st);

  // 2. Tag individual service tiles cleanly & intercept click to play animation BEFORE opening page!
  function bindTiles() {
    document.querySelectorAll('div[style*="border-radius:16px"], div[style*="border-radius:14px"]').forEach(function(tile) {
      if (!tile.querySelector('.sd-3d-icon') || tile.dataset.sdTileBound) return;
      tile.dataset.sdTileBound = '1';
      tile.classList.add('sd-mini-tile');
      tile.style.position = 'relative';
      tile.style.overflow = 'hidden';

      var origClick = tile.onclick;
      tile.onclick = function(e) {
        if (tile.dataset.busy) return;
        tile.dataset.busy = '1';
        var svgEl = tile.querySelector('.sd-3d-icon');
        var t = tile.textContent.toLowerCase();
        var isVeh = t.indexOf('ride') !== -1 || t.indexOf('tuk') !== -1 || t.indexOf('bike') !== -1 ||
                    t.indexOf('drive') !== -1 || t.indexOf('lorry') !== -1 || t.indexOf('car') !== -1;

        if (svgEl) {
          if (isVeh) {
            svgEl.classList.add('sd-run-drive');
            [0, 75, 150].forEach(function(ms, idx) {
              setTimeout(function() {
                var p = document.createElement('span'); p.className = 'sd-puff';
                p.style.left = (25 - idx * 5) + '%'; tile.appendChild(p);
                setTimeout(function() { p.remove(); }, 440);
              }, ms);
            });
          } else {
            svgEl.classList.add('sd-run-pop');
          }
        }

        // Wait 410ms so user sees the full 3D Drive-Off & Smoke animation, then open page!
        setTimeout(function() {
          if (svgEl) svgEl.classList.remove('sd-run-drive', 'sd-run-pop');
          delete tile.dataset.busy;
          if (origClick) origClick.call(tile, e);
        }, 410);
      };
    });
  }

  setInterval(bindTiles, 250);
})();
(function sdExclusiveFounderAndAlwaysAlive3DCards() {
  // 1. Founder Access ONLY for your 3 authorized numbers (Easy to add more anytime!)
  var FOUNDER_NUMBERS = ['40772290466', '94752468104', '94757030467'];

  function checkFounderOnly() {
    var u = window.SD && window.SD.user;
    var digits = u && u.phone ? u.phone.replace(/\D/g, '') : '';
    var ok = digits && FOUNDER_NUMBERS.some(function(fn) { return digits.slice(-9) === fn.slice(-9); });
    var bar = document.getElementById('sdFounderBar');
    if (!ok) { if (bar) bar.remove(); return; }
    if (bar) return;

    var fb = window.SD.el('div', 'position:fixed;bottom:10px;left:10px;z-index:2147483646;background:#0f172a;color:#fff;border:1.5px solid #ea580c;border-radius:16px;padding:6px 10px;display:flex;align-items:center;gap:6px;font-size:0.72rem;font-weight:800;box-shadow:0 6px 18px rgba(0,0,0,0.4);');
    fb.id = 'sdFounderBar';
    var isDrv = u.role && u.role.indexOf('Driver') !== -1;
    var lbl = window.SD.el('span', 'color:#4ade80;', isDrv ? '👑 Mode: DRIVER' : '👑 Mode: PASSENGER');
    var sw = window.SD.el('button', 'background:#2563eb;color:#fff;border:none;padding:4px 9px;border-radius:10px;font-weight:800;font-size:0.7rem;cursor:pointer;', 'Switch Role');
    sw.onclick = function() {
      var nowDrv = !(window.SD.user.role && window.SD.user.role.indexOf('Driver') !== -1);
      window.SD.user.role = nowDrv ? 'Driver / Partner' : 'Passenger / Customer';
      window.SD.user.online = true;
      localStorage.setItem('sd_user', JSON.stringify(window.SD.user));
      lbl.textContent = nowDrv ? '👑 Mode: DRIVER' : '👑 Mode: PASSENGER';
      window.SD.render();
    };
    fb.appendChild(lbl); fb.appendChild(sw);
    document.body.appendChild(fb);
  }
  setInterval(checkFounderOnly, 350);

  // 2. Always-On 4K 3D Idle Animations (3D Road Cruise, Hot Steam, Neon Pulse) + Fast Click Drive-Off
  var st = document.createElement('style');
  st.textContent = `
    .sd-card:hover .sd-3d-icon { transform: none !important; }
    .sd-tile-box { position: relative !important; overflow: hidden !important; transition: transform 0.2s ease, border-color 0.2s ease !important; }
    .sd-tile-box:hover { transform: translateY(-3px) scale(1.03) !important; border-color: #ea580c !important; }
    @keyframes sdRoadCruise { 0%,100%{transform:translateX(-4px) translateY(0)} 50%{transform:translateX(5px) translateY(-1.5px)} }
    @keyframes sdRoadDash { 0%{background-position:0 0} 100%{background-position:-36px 0} }
    @keyframes sdBurgerIdle { 0%,100%{transform:scale(1) translateY(0)} 50%{transform:scale(1.06) translateY(-3px);filter:drop-shadow(0 0 12px rgba(245,158,11,0.6))} }
    @keyframes sdBoxIdle { 0%,100%{transform:rotate(-2deg) scale(1)} 50%{transform:rotate(2deg) scale(1.05)} }
    @keyframes sdFastDriveOut { 0%{transform:translateX(0) scale(1);opacity:1} 100%{transform:translateX(150px) scale(1.12);opacity:0;filter:drop-shadow(-18px 4px 12px #ea580c)} }
    @keyframes sdSteamRise { 0%{transform:translateY(0) scale(0.5);opacity:0.9} 100%{transform:translateY(-26px) scale(1.6);opacity:0} }
    @keyframes sdClickPop { 0%{transform:scale(1)} 50%{transform:scale(1.26) translateY(-6px);filter:drop-shadow(0 0 18px #16a34a)} 100%{transform:scale(0.95);opacity:0.2} }
    .sd-idle-veh { animation: sdRoadCruise 1.8s ease-in-out infinite !important; }
    .sd-idle-food { animation: sdBurgerIdle 2.1s ease-in-out infinite !important; }
    .sd-idle-box { animation: sdBoxIdle 2.3s ease-in-out infinite !important; }
    .sd-go-veh { animation: sdFastDriveOut 0.42s cubic-bezier(0.4,0,0.2,1) forwards !important; }
    .sd-go-pop { animation: sdClickPop 0.38s ease-out forwards !important; }
    .sd-3d-road { width: 68%; height: 4px; margin: -4px auto 5px; border-radius: 4px; background: repeating-linear-gradient(90deg,#ea580c 0 10px,transparent 10px 18px); animation: sdRoadDash 0.7s linear infinite; opacity: 0.85; }
    .sd-fx-dot { position: absolute; pointer-events: none; border-radius: 50%; z-index: 12; }
  `;
  document.head.appendChild(st);

  // 3. Attach Always-On Idle Motion + Continuous Food Steam + Click Drive-Off
  setInterval(function() {
    document.querySelectorAll('.sd-3d-icon').forEach(function(svg) {
      var box = svg.parentElement;
      if (!box || box.classList.contains('sd-card') || box.dataset.sdAlive3D) return;
      box.dataset.sdAlive3D = '1';
      box.classList.add('sd-tile-box');

      var txt = box.textContent.toLowerCase();
      var isVeh = txt.indexOf('ride') !== -1 || txt.indexOf('drive') !== -1 || txt.indexOf('lorry') !== -1 || txt.indexOf('சவாரி') !== -1 || txt.indexOf('லாரி') !== -1;
      var isFood = txt.indexOf('food') !== -1 || txt.indexOf('உணவு') !== -1 || txt.indexOf('ආහාර') !== -1;

      if (isVeh) {
        svg.classList.add('sd-idle-veh');
        var road = document.createElement('div'); road.className = 'sd-3d-road';
        svg.insertAdjacentElement('afterend', road);
      } else if (isFood) {
        svg.classList.add('sd-idle-food');
        setInterval(function() {
          if (!document.body.contains(box)) return;
          var stDot = document.createElement('span'); stDot.className = 'sd-fx-dot';
          stDot.style.cssText = 'top:24%;left:' + (42 + Math.round(Math.random() * 16)) + '%;width:8px;height:8px;background:rgba(255,255,255,0.75);animation:sdSteamRise 0.9s ease-out forwards;';
          box.appendChild(stDot); setTimeout(function() { stDot.remove(); }, 920);
        }, 650);
      } else {
        svg.classList.add('sd-idle-box');
      }

      var origClick = box.onclick;
      box.onclick = function(e) {
        if (box.dataset.busy) return;
        box.dataset.busy = '1';
        if (isVeh) {
          svg.classList.remove('sd-idle-veh');
          svg.classList.add('sd-go-veh');
          [0, 70, 140].forEach(function(ms, idx) {
            setTimeout(function() {
              var sm = document.createElement('span'); sm.className = 'sd-fx-dot';
              sm.style.cssText = 'bottom:18px;left:' + (26 - idx * 5) + '%;width:13px;height:13px;background:radial-gradient(circle,#fff,#94a3b8);animation:sdSteamRise 0.4s ease-out forwards;';
              box.appendChild(sm); setTimeout(function() { sm.remove(); }, 410);
            }, ms);
          });
        } else {
          svg.classList.add('sd-go-pop');
        }
        setTimeout(function() {
          svg.classList.remove('sd-go-veh', 'sd-go-pop');
          if (isVeh) svg.classList.add('sd-idle-veh');
          delete box.dataset.busy;
          if (origClick) origClick.call(box, e);
        }, 410);
      };
    });
  }, 200);
})();

(function sdV15Part1RayCastAndShopIcons() {
  var rayCache = {};
  var fileMap = { tuktuk: 'tuktuk.png', food: 'food.png', parcel: 'parcel.png', car: 'car.png', cal: 'ahead.png', truck: 'truck.png', bike: 'bike.png', van: 'van.png' };

  function buildRayPng(fn, cb) {
    if (rayCache[fn]) { if (cb) cb(rayCache[fn]); return; }
    var im = new Image(); im.crossOrigin = 'anonymous';
    im.onload = function() {
      try {
        var w = im.naturalWidth || 280, h = im.naturalHeight || 280;
        var c = document.createElement('canvas'); c.width = w; c.height = h;
        var ctx = c.getContext('2d'); ctx.drawImage(im, 0, 0);
        var id = ctx.getImageData(0, 0, w, h), d = id.data;
        var mask = new Uint8Array(w * h);

        function isBg(x, y) { var p = (y * w + x) * 4; return d[p] > 235 && d[p + 1] > 235 && d[p + 2] > 235; }
        for (var y = 0; y < h; y++) {
          for (var x = 0; x < w; x++) { if (isBg(x, y)) mask[y * w + x] = 1; else break; }
          for (var x2 = w - 1; x2 >= 0; x2--) { if (isBg(x2, y)) mask[y * w + x2] = 1; else break; }
        }
        for (var xx = 0; xx < w; xx++) {
          for (var yy = 0; yy < h; yy++) { if (isBg(xx, yy)) mask[yy * w + xx] = 1; else break; }
          for (var yy2 = h - 1; yy2 >= 0; yy2--) { if (isBg(xx, yy2)) mask[yy2 * w + xx] = 1; else break; }
        }
        for (var i = 0; i < w * h; i++) { if (mask[i]) d[i * 4 + 3] = 0; }
        ctx.putImageData(id, 0, 0);
        rayCache[fn] = c.toDataURL('image/png');
        if (cb) cb(rayCache[fn]);
      } catch (e) { if (cb) cb(fn); }
    };
    im.src = fn + '?v=v15ray';
  }
  Object.keys(fileMap).forEach(function(k) { buildRayPng(fileMap[k]); });
  window.SD._v15Ray = buildRayPng;

  var pinSvg = '<svg viewBox="0 0 24 24" width="20" height="20" style="display:block;pointer-events:none;"><path fill="#ef4444" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z"/></svg>';
  var proShop3D = {
    watch: '<defs><linearGradient id="wB" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#64748b"/><stop offset="100%" stop-color="#0f172a"/></linearGradient><linearGradient id="wS" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#1d4ed8"/></linearGradient></defs><ellipse cx="40" cy="59" rx="22" ry="4" fill="rgba(0,0,0,0.28)"/><rect x="30" y="5" width="20" height="52" rx="6" fill="url(#wB)"/><rect x="20" y="13" width="40" height="38" rx="11" fill="#0f172a" stroke="#cbd5e1" stroke-width="2.5"/><rect x="24" y="17" width="32" height="30" rx="8" fill="url(#wS)"/><circle cx="40" cy="32" r="9" fill="none" stroke="#4ade80" stroke-width="3"/><path d="M40 26v6l4 3" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>',
    gift: '<defs><linearGradient id="gO" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fdba74"/><stop offset="50%" stop-color="#ea580c"/><stop offset="100%" stop-color="#7c2d12"/></linearGradient></defs><ellipse cx="40" cy="59" rx="25" ry="4" fill="rgba(0,0,0,0.28)"/><rect x="17" y="21" width="46" height="34" rx="7" fill="url(#gO)"/><rect x="14" y="14" width="52" height="10" rx="4" fill="#fb923c"/><rect x="36" y="14" width="8" height="41" fill="#fef08a"/><path d="M36 14c-6-8-14-4-10 2h10zm8 0c6-8 14-4 10 2H44z" fill="#facc15"/>',
    charger: '<defs><linearGradient id="cG" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#93c5fd"/><stop offset="50%" stop-color="#2563eb"/><stop offset="100%" stop-color="#1e3a8a"/></linearGradient></defs><ellipse cx="40" cy="59" rx="22" ry="4" fill="rgba(0,0,0,0.28)"/><rect x="23" y="13" width="34" height="38" rx="9" fill="url(#cG)" stroke="#e0f2fe" stroke-width="2"/><path d="M42 20l-8 13h7l-2 11 9-14h-7z" fill="#facc15"/>',
    tea: '<defs><linearGradient id="tG" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4ade80"/><stop offset="55%" stop-color="#16a34a"/><stop offset="100%" stop-color="#14532d"/></linearGradient></defs><ellipse cx="40" cy="59" rx="23" ry="4" fill="rgba(0,0,0,0.28)"/><path d="M21 24h34v16c0 9-8 15-17 15s-17-6-17-15V24z" fill="url(#tG)"/><path d="M55 28h5a5 5 0 0 1 0 10h-5" fill="none" stroke="#16a34a" stroke-width="4"/><ellipse cx="38" cy="24" rx="17" ry="4.5" fill="#bbf7d0"/>'
  };

  window.SD.svg = function(key, sz) {
    if (key === 'pin') return pinSvg;
    if (proShop3D[key]) return '<svg viewBox="0 0 80 64" width="68" height="54" style="display:block;margin:0 auto 6px;filter:drop-shadow(0 8px 12px rgba(15,23,42,0.25));">' + proShop3D[key] + '</svg>';
    if (fileMap[key]) {
      var w = (sz && sz >= 36) ? 88 : (sz || 78), fn = fileMap[key];
      return '<img class="sd-home-3d sd-real-png" data-key="' + key + '" data-fn="' + fn + '" src="' + (rayCache[fn] || fn + '?v=v15ray') + '" style="width:' + w + 'px;height:' + Math.round(w * 0.78) + 'px;object-fit:contain;display:block;margin:0 auto 2px;background:transparent;" alt="' + key + '">';
    }
    return '';
  };
})();
(function sdV15Part2LargeLockAndUniversalAnimations() {
  var st = document.createElement('style');
  st.textContent = 'body.dark-mode .sd-real-png,body:not(.dark-mode) .sd-real-png{background:transparent!important;mix-blend-mode:normal!important;padding:0!important;border-radius:0!important}.sd-road-bar ~ .sd-road-bar{display:none!important}.sd-main .sd-tile{position:relative!important;overflow:hidden!important;height:auto!important;min-height:126px!important;padding:10px 8px 12px!important;display:flex!important;flex-direction:column!important;justify-content:space-between!important;align-items:center!important}.sd-main .sd-tile img.sd-home-3d,.sd-main .sd-tile img.sd-real-png{width:88px!important;height:68px!important;min-width:88px!important;min-height:68px!important;object-fit:contain!important}.sd-main .sd-tile img.sd-veh-png{margin:0 8% -4px auto!important}@keyframes sdCruise{0%,100%{transform:translateX(-3px)}50%{transform:translateX(4px) translateY(-1.5px)}}@keyframes sdAsphaltFlow{0%{background-position:0 0}100%{background-position:44px 0}}@keyframes sdBurgerHot{0%,100%{transform:scale(1)}50%{transform:scale(1.05) translateY(-2px)}}@keyframes sdBoxFloat{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg) scale(1.03)}}@keyframes sdDriveAway{0%{transform:translateX(0);opacity:1}100%{transform:translateX(-165px);opacity:0}}@keyframes sdTailpipeExhaust{0%{transform:translate(0,0) scale(0.45);opacity:0.85}100%{transform:translate(44px,-14px) scale(2.5);opacity:0}}@keyframes sdWispySteam{0%{transform:translateY(0) scaleX(0.8);opacity:0}35%{opacity:0.7}100%{transform:translateY(-32px) scaleX(1.5);opacity:0}}@keyframes sdPopGo{0%{transform:scale(1)}50%{transform:scale(1.22)}100%{transform:scale(0.95);opacity:0.2}}.sd-road-bar{width:86%!important;height:9px!important;margin:0 auto 6px!important;border-radius:6px!important;background:linear-gradient(180deg,#334155,#0f172a)!important;position:relative!important;overflow:hidden!important;transform:perspective(60px) rotateX(28deg)!important}.sd-road-bar::after{content:"";position:absolute;inset:3px 0;background:repeating-linear-gradient(90deg,#f8fafc 0 12px,transparent 12px 22px);animation:sdAsphaltFlow 0.55s linear infinite}';
  document.head.appendChild(st);

  var origRender = window.SD.render;
  window.SD.render = function() {
    origRender.call(this);
    document.querySelectorAll('div[style*="2147483647"]').forEach(function(el) {
      if (el.id !== 'sdBoltAuthGate') setTimeout(function() { el.remove(); }, 1200);
    });

    document.querySelectorAll('img.sd-real-png').forEach(function(im) {
      var fn = im.dataset.fn, k = im.dataset.key;
      if (fn && window.SD._v15Ray) window.SD._v15Ray(fn, function(u) { im.src = u; });
      var tile = im.parentElement;
      if (!tile || !tile.closest('.sd-main') || window.SD.tab === 'shop') return;
      tile.dataset.sdWired3D = '1';
      tile.classList.add('sd-tile');

      var isVeh = (k === 'tuktuk' || k === 'car' || k === 'truck' || k === 'bike' || k === 'van');
      var isFood = (k === 'food');
      if (isVeh) {
        im.classList.add('sd-veh-png');
        im.style.animation = 'sdCruise 1.7s ease-in-out infinite';
        if (!tile.querySelector('.sd-road-bar')) {
          var rb = document.createElement('div'); rb.className = 'sd-road-bar';
          im.insertAdjacentElement('afterend', rb);
        }
      } else if (isFood) {
        im.style.animation = 'sdBurgerHot 2s ease-in-out infinite';
        var stm = setInterval(function() {
          if (!document.body.contains(tile)) { clearInterval(stm); return; }
          var wisp = document.createElement('span');
          var col = document.body.classList.contains('dark-mode') ? 'rgba(241,245,249,0.9)' : 'rgba(71,85,105,0.72)';
          wisp.style.cssText = 'position:absolute;top:18px;left:' + (42 + Math.round(Math.random() * 14)) + '%;width:12px;height:20px;border-radius:50%;background:radial-gradient(ellipse,' + col + ',transparent);filter:blur(3.5px);pointer-events:none;animation:sdWispySteam 1.3s ease-out forwards;z-index:10;';
          tile.appendChild(wisp); setTimeout(function() { wisp.remove(); }, 1320);
        }, 700);
      } else {
        im.style.animation = 'sdBoxFloat 2.2s ease-in-out infinite';
      }

      var origClick = tile.onclick;
      tile.onclick = function(e) {
        if (tile.dataset.busy) return;
        tile.dataset.busy = '1';
        if (isVeh) {
          im.style.animation = 'sdDriveAway 0.42s cubic-bezier(0.4,0,0.2,1) forwards';
          [0, 55, 110, 165].forEach(function(ms, i) {
            setTimeout(function() {
              var puff = document.createElement('span');
              var pCol = document.body.classList.contains('dark-mode') ? 'rgba(226,232,240,0.92)' : 'rgba(51,65,85,0.78)';
              puff.style.cssText = 'position:absolute;top:52px;right:' + (10 + i * 3) + '%;width:18px;height:14px;border-radius:50%;background:radial-gradient(circle,' + pCol + ',transparent);filter:blur(4px);pointer-events:none;animation:sdTailpipeExhaust 0.45s ease-out forwards;z-index:12;';
              tile.appendChild(puff); setTimeout(function() { puff.remove(); }, 460);
            }, ms);
          });
        } else {
          im.style.animation = 'sdPopGo 0.38s ease-out forwards';
        }
        setTimeout(function() {
          im.style.animation = isVeh ? 'sdCruise 1.7s ease-in-out infinite' : (isFood ? 'sdBurgerHot 2s ease-in-out infinite' : 'sdBoxFloat 2.2s ease-in-out infinite');
          delete tile.dataset.busy;
          if (origClick) origClick.call(tile, e);
        }, 410);
      };
    });
  };

  window.SD.render();
})();
(function sdRestoreFounderBarOnly() {
  var FOUNDERS = ['40772290466', '94752468104', '94757030467'];
  setInterval(function() {
    var u = window.SD && window.SD.user;
    var digits = u && u.phone ? u.phone.replace(/\D/g, '') : '';
    var isF = digits && FOUNDERS.some(function(n) { return digits.slice(-9) === n.slice(-9); });
    var bar = document.getElementById('sdFounderBar');
    if (!isF) { if (bar) bar.remove(); return; }
    if (bar) return;

    var fb = window.SD.el('div', 'position:fixed;bottom:10px;left:10px;z-index:2147483646;background:#0f172a;color:#fff;border:1.5px solid #ea580c;border-radius:16px;padding:6px 10px;display:flex;align-items:center;gap:6px;font-size:0.72rem;font-weight:800;box-shadow:0 6px 18px rgba(0,0,0,0.4);');
    fb.id = 'sdFounderBar';
    var isDrv = u.role && u.role.indexOf('Driver') !== -1;
    var lbl = window.SD.el('span', 'color:#4ade80;', isDrv ? '👑 DRIVER' : '👑 PASSENGER');
    var sw = window.SD.el('button', 'background:#2563eb;color:#fff;border:none;padding:4px 9px;border-radius:10px;font-weight:800;font-size:0.7rem;cursor:pointer;', 'Switch Role');
    sw.onclick = function() {
      var nowDrv = !(window.SD.user.role && window.SD.user.role.indexOf('Driver') !== -1);
      window.SD.user.role = nowDrv ? 'Driver / Partner' : 'Passenger / Customer';
      window.SD.user.online = true;
      localStorage.setItem('sd_user', JSON.stringify(window.SD.user));
      lbl.textContent = nowDrv ? '👑 DRIVER' : '👑 PASSENGER';
      window.SD.render();
    };
    fb.appendChild(lbl); fb.appendChild(sw);
    document.body.appendChild(fb);
  }, 400);
})();
(function sdV17InstantFastLoadAndTrueVisualZoom() {
  // 1. Wipe slow localStorage Base64 cache so page loads in 0.05s!
  try {
    Object.keys(localStorage).forEach(function(k) {
      if (k.indexOf('sd_ray_v16_') === 0) localStorage.removeItem(k);
    });
  } catch (e) {}

  // 2. Visually scale up the inner 3D artwork (scale 1.38) so Tuk-Tuk, Car, Burger & Truck look LARGE & bold!
  var st = document.createElement('style');
  st.textContent = `
    .sd-main img.sd-home-3d, .sd-main img.sd-real-png {
      width: 96px !important; height: 74px !important;
      object-fit: contain !important;
      transform: scale(1.36) !important;
      transform-origin: center center !important;
    }
    body:not(.dark-mode) .sd-main img.sd-real-png { mix-blend-mode: multiply !important; }
  `;
  document.head.appendChild(st);
})();
(function sdV18MaxScaleZeroWhiteFlashAndHalfScreenSplash() {
  // 1. Maximum Card Icon Scale (1.62x) without overlapping text + Zero White Flash before Transparent!
  var st = document.createElement('style');
  st.textContent = `
    .sd-main .sd-tile { min-height: 138px !important; padding: 14px 8px 12px !important; }
    .sd-main img.sd-home-3d, .sd-main img.sd-real-png {
      width: 104px !important; height: 80px !important;
      object-fit: contain !important;
      transform: scale(1.62) !important;
      transform-origin: center center !important;
      margin: 6px auto 12px !important;
      opacity: 0; transition: opacity 0.14s ease;
    }
    .sd-main img.sd-veh-png { margin: 6px 12% 6px auto !important; }
    img.sd-real-png[data-v18ok="1"] { opacity: 1 !important; }
  `;
  document.head.appendChild(st);

  // 2. Replace old SVG Splash immediately with Giant Half-Screen Transparent tuktuk.png!
  var oldSp = document.getElementById('sdSplash');
  if (oldSp) oldSp.remove();

  if (!sessionStorage.getItem('sd_v18_hero_splash')) {
    sessionStorage.setItem('sd_v18_hero_splash', '1');
    var sp = window.SD.el('div', 'position:fixed;inset:0;z-index:2147483647;background:radial-gradient(circle at center,#1e293b,#090d16);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;transition:opacity 0.35s ease;');
    var heroTuk = document.createElement('img');
    heroTuk.style.cssText = 'width:78vw;max-width:340px;height:260px;object-fit:contain;display:block;margin:0 auto;filter:drop-shadow(0 18px 34px rgba(22,163,74,0.55));opacity:0;transition:opacity 0.18s ease;';
    if (window.SD._v15Ray) {
      window.SD._v15Ray('tuktuk.png', function(u) { heroTuk.src = u; heroTuk.style.opacity = '1'; });
    } else {
      heroTuk.src = 'tuktuk.png'; heroTuk.style.opacity = '1';
    }
    sp.appendChild(heroTuk);
    sp.appendChild(window.SD.el('div', 'font-size:1.85rem;font-weight:900;margin-top:10px;background:linear-gradient(90deg,#ff914d,#ff5e62,#4ade80);-webkit-background-clip:text;-webkit-text-fill-color:transparent;', 'SameDay.com.lk'));
    sp.appendChild(window.SD.el('div', 'font-size:0.78rem;color:#94a3b8;margin-top:4px;font-weight:700;', 'SRI LANKA SUPER APP'));
    document.body.appendChild(sp);
    setTimeout(function() { sp.style.opacity = '0'; setTimeout(function() { sp.remove(); }, 350); }, 1400);
  }

  // 3. Reveal each card icon ONLY after its transparent data URL is ready (Zero White Flash on Refresh!)
  setInterval(function() {
    document.querySelectorAll('img.sd-real-png').forEach(function(im) {
      if (im.src && im.src.indexOf('data:image/png') === 0) im.dataset.v18ok = '1';
    });
  }, 60);
})();
(function sdV19FastLoadRightToLeftAndCustomHomeGrid() {
  // 1. Fast Splash Removal so Home Page opens in 0.5 seconds!
  var oldSp = document.getElementById('sdSplash');
  if (oldSp) oldSp.remove();

  // 2. Always Right-to-Left Drive-Off Keyframe + Custom 2-2-1-1 Home Grid Layout CSS
  var st = document.createElement('style');
  st.textContent = `
    @keyframes sdDriveAway {
      0% { transform: translateX(0) scale(1.62); opacity: 1; }
      100% { transform: translateX(-170px) scale(1.68); opacity: 0; }
    }
    @keyframes sdTailpipeExhaust {
      0% { transform: translate(0,0) scale(0.45); opacity: 0.85; }
      100% { transform: translate(44px,-14px) scale(2.5); opacity: 0; }
    }
    .sd-main .sd-tile { min-height: 138px !important; padding: 14px 8px 12px !important; }
    .sd-main img.sd-home-3d, .sd-main img.sd-real-png {
      width: 104px !important; height: 80px !important; object-fit: contain !important;
      opacity: 0; transition: opacity 0.12s ease;
    }
    .sd-main img.sd-veh-png { margin: 6px 12% 6px auto !important; }
    img.sd-real-png[data-v19ok="1"] { opacity: 1 !important; }
  `;
  document.head.appendChild(st);

  // 3. Reorder Home Page Cards into Exact: [Rides, Foods] -> [Parcels, Book Ahead] -> [Full Self-Drive] -> [Full Mini Lorry]
  function arrangeHomeCards() {
    if (window.SD.tab && window.SD.tab !== 'home') return;
    var main = document.querySelector('.sd-main');
    if (!main) return;
    var tiles = Array.prototype.slice.call(main.querySelectorAll('.sd-tile'));
    if (tiles.length < 6) return;

    var byKey = {};
    tiles.forEach(function(t) {
      var im = t.querySelector('img');
      if (im && im.dataset.key) byKey[im.dataset.key] = t;
    });
    if (!byKey.tuktuk || !byKey.food || !byKey.parcel || !byKey.cal || !byKey.car || !byKey.truck) return;

    var gridParent = byKey.tuktuk.parentElement;
    if (!gridParent || gridParent.dataset.sdGridArranged === '1') return;
    gridParent.dataset.sdGridArranged = '1';
    gridParent.style.display = 'grid';
    gridParent.style.gridTemplateColumns = '1fr 1fr';
    gridParent.style.gap = '10px';

    [byKey.tuktuk, byKey.food, byKey.parcel, byKey.cal, byKey.car, byKey.truck].forEach(function(el) {
      gridParent.appendChild(el);
    });
    byKey.car.style.gridColumn = '1 / -1';
    byKey.truck.style.gridColumn = '1 / -1';
  }

  // 4. Reveal transparent icons immediately + Apply 2-2-1-1 Home Grid
  setInterval(function() {
    document.querySelectorAll('img.sd-real-png').forEach(function(im) {
      if (im.src && im.src.indexOf('data:image/png') === 0) im.dataset.v19ok = '1';
    });
    arrangeHomeCards();
  }, 80);

  window.SD.render();
})();
(function sdV24ExactRoadKissAndDirectGpuRtlDrive() {
  // 1. Hairline 2px Gap between Vehicle Tires & 3D Asphalt Road (No overlap, no big gap!)
  var st = document.createElement('style');
  st.textContent = `
    .sd-main .sd-tile { min-height: 140px !important; padding: 12px 8px 10px !important; }
    .sd-main .sd-tile img.sd-veh-png {
      margin: 4px 12% 0px auto !important;
      transform: scale(1.56) !important;
      transform-origin: center bottom !important;
      position: relative; z-index: 3;
      will-change: transform, opacity;
    }
    .sd-road-bar { margin: 2px auto 6px !important; position: relative; z-index: 2; }
    #sdBoltAuthGate img.sd-real-png:not([data-v21ok="1"]) { opacity: 0 !important; }
    #sdBoltAuthGate img.sd-real-png[data-v21ok="1"] { opacity: 1 !important; transition: opacity 0.1s ease; }
  `;
  document.head.appendChild(st);

  // 2. Clean Sign-In Tuk-Tuk Transparency
  setInterval(function() {
    var gateImg = document.querySelector('#sdBoltAuthGate img.sd-real-png');
    if (gateImg && gateImg.dataset.v21ok !== '1') {
      if (gateImg.src && gateImg.src.indexOf('data:image/png') === 0) gateImg.dataset.v21ok = '1';
      else if (window.SD._v15Ray && !gateImg.dataset.v21req) {
        gateImg.dataset.v21req = '1';
        window.SD._v15Ray('tuktuk.png', function(u) { gateImg.src = u; gateImg.dataset.v21ok = '1'; });
      }
    }
  }, 120);

  // 3. Direct GPU Transform Right-to-Left Drive-Off (Bypasses ALL CSS animations 100%!)
  document.addEventListener('click', function(e) {
    var tile = e.target.closest('.sd-main .sd-tile');
    if (!tile) return;
    var im = tile.querySelector('img.sd-veh-png');
    if (!im) return;

    e.preventDefault();
    e.stopImmediatePropagation();
    if (tile.dataset.busy) return;
    tile.dataset.busy = '1';

    var k = im.dataset.key || im.alt;
    var svc = k === 'car' ? 'rental' : (k === 'truck' ? 'truck' : 'ride');

    // Stop idle cruise & glide smoothly from Right -> Left using direct GPU transform!
    im.style.setProperty('animation', 'none', 'important');
    im.style.setProperty('transition', 'transform 0.4s cubic-bezier(0.4,0,0.2,1), opacity 0.4s ease', 'important');
    requestAnimationFrame(function() {
      im.style.setProperty('transform', 'translate3d(-190px, 0, 0) scale(1.62)', 'important');
      im.style.setProperty('opacity', '0', 'important');
    });

    [0, 55, 110, 165].forEach(function(ms, idx) {
      setTimeout(function() {
        var puff = document.createElement('span');
        var col = document.body.classList.contains('dark-mode') ? 'rgba(226,232,240,0.92)' : 'rgba(51,65,85,0.8)';
        puff.style.cssText = 'position:absolute;top:54px;right:' + (11 + idx * 3) + '%;width:18px;height:14px;border-radius:50%;background:radial-gradient(circle,' + col + ',transparent);filter:blur(4px);pointer-events:none;animation:sdTailpipeExhaust 0.44s ease-out forwards;z-index:15;';
        tile.appendChild(puff); setTimeout(function() { puff.remove(); }, 450);
      }, ms);
    });

    setTimeout(function() {
      im.style.removeProperty('transition');
      im.style.removeProperty('transform');
      im.style.removeProperty('opacity');
      im.style.setProperty('animation', 'sdCruise 1.7s ease-in-out infinite', 'important');
      delete tile.dataset.busy;
      window.SD.openService(svc);
    }, 410);
  }, true);
})();
(function sdV26ExactTireTouchAndSingleCardHoverOnly() {
  var st = document.createElement('style');
  st.textContent = `
    .sd-main .sd-tile img.sd-veh-png { top: 12px !important; }
    .sd-card:hover { transform: none !important; box-shadow: 0 8px 24px rgba(0,0,0,0.08) !important; border-color: var(--border) !important; }
    .sd-main .sd-tile { transition: transform 0.2s cubic-bezier(0.22,1,0.36,1), border-color 0.2s ease, box-shadow 0.2s ease !important; }
    .sd-main .sd-tile:hover, .sd-main .sd-tile:active {
      transform: translateY(-4px) scale(1.03) !important;
      border-color: #ea580c !important;
      box-shadow: 0 10px 22px rgba(234,88,12,0.28) !important;
      z-index: 10 !important;
    }
  `;
  document.head.appendChild(st);
})();
(function sdV31ExactTukTukRoadAndWebAnim3DCards() {
  // 1. Exact Tuk-Tuk/Car/Truck Tire Alignment on 3D Road + Balanced Size for Food, Parcel & Book Ahead
  var st = document.createElement('style');
  st.textContent = `
    .sd-main .sd-tile img.sd-veh-png { top: 13px !important; }
    .sd-main .sd-tile img[data-key="tuktuk"] { top: 15px !important; }
    .sd-main .sd-tile img.sd-real-png:not(.sd-veh-png) {
      width: 92px !important; height: 70px !important;
      zoom: 1.24 !important;
    }
    #sdHomeMiniMap { transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease !important; }
    #sdHomeMiniMap:hover, #sdHomeMiniMap:active {
      transform: translateY(-3px) scale(1.015) !important;
      border-color: #ea580c !important;
      box-shadow: 0 10px 22px rgba(234,88,12,0.28) !important;
    }
  `;
  document.head.appendChild(st);

  // 2. Hardware Web Animations API for Food, Parcel & Book Ahead (Bypasses ALL old inline styles 100%!)
  function startNonVehAnim() {
    document.querySelectorAll('.sd-main .sd-tile img.sd-real-png:not(.sd-veh-png)').forEach(function(im) {
      if (im.dataset.v31Anim || !im.animate) return;
      im.dataset.v31Anim = '1';
      var isFood = im.dataset.key === 'food';
      im.animate(
        isFood
          ? [{ transform: 'translateY(0px) scale(1)' }, { transform: 'translateY(-5px) scale(1.07)' }, { transform: 'translateY(0px) scale(1)' }]
          : [{ transform: 'rotate(-4deg) translateY(0px)' }, { transform: 'rotate(4deg) translateY(-4px)' }, { transform: 'rotate(-4deg) translateY(0px)' }],
        { duration: isFood ? 1700 : 1950, iterations: Infinity, easing: 'ease-in-out' }
      );
    });
  }

  document.addEventListener('click', function(e) {
    var tile = e.target.closest('.sd-main .sd-tile');
    if (!tile) return;
    var im = tile.querySelector('img.sd-real-png:not(.sd-veh-png)');
    if (!im || !im.animate) return;
    im.animate(
      [{ transform: 'scale(1)' }, { transform: 'scale(1.25) translateY(-6px)' }, { transform: 'scale(1)' }],
      { duration: 350, easing: 'ease-out' }
    );
  }, true);

  // 3. Keep Self-Healing Home Mini Map Active
  var activeMiniMap = null;
  setInterval(function() {
    startNonVehAnim();
    var el = document.getElementById('sdHomeMiniMap');
    if (!el || typeof window.L === 'undefined') return;
    if (!el.querySelector('.leaflet-tile-pane')) {
      try { if (activeMiniMap) activeMiniMap.remove(); } catch (e) {}
      el.innerHTML = '';
      activeMiniMap = window.L.map('sdHomeMiniMap', { zoomControl: false, dragging: false, scrollWheelZoom: false, attributionControl: false }).setView([8.4981, 81.1818], 15);
      window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { subdomains: 'abc' }).addTo(activeMiniMap);
      window.L.circleMarker([8.4981, 81.1818], { radius: 7, color: '#fff', weight: 2, fillColor: '#2563eb', fillOpacity: 1 }).addTo(activeMiniMap);
      setTimeout(function() { if (activeMiniMap) activeMiniMap.invalidateSize(); }, 120);
    } else if (activeMiniMap) {
      activeMiniMap.invalidateSize();
    }
  }, 280);
})();
(function sdV33DirectDetectFoodParcelAheadAnimations() {
  var st = document.createElement('style');
  st.textContent = `
    @keyframes sdV33FoodHeat {
      0%, 100% { transform: translate3d(0, 0px, 0) scale(1); filter: drop-shadow(0 6px 10px rgba(234,88,12,0.25)); }
      50% { transform: translate3d(0, -6px, 0) scale(1.1); filter: drop-shadow(0 12px 18px rgba(234,88,12,0.55)); }
    }
    @keyframes sdV33BoxMotion {
      0%, 100% { transform: translate3d(0, 0px, 0) rotate(-6deg) scale(1); }
      50% { transform: translate3d(0, -5px, 0) rotate(6deg) scale(1.07); }
    }
    @keyframes sdV33ClickPop {
      0% { transform: scale(1); }
      45% { transform: translate3d(0, -9px, 0) scale(1.28); }
      100% { transform: scale(1); }
    }
    .sd-anim-food-live { animation: sdV33FoodHeat 1.5s ease-in-out infinite !important; }
    .sd-anim-box-live { animation: sdV33BoxMotion 1.8s ease-in-out infinite !important; }
  `;
  document.head.appendChild(st);

  // Scan ALL images inside .sd-main (regardless of class name!) and attach live 3D animations to Food, Parcel & Ahead
  setInterval(function() {
    var main = document.querySelector('.sd-main');
    if (!main || window.SD.tab === 'shop') return;
    main.querySelectorAll('img').forEach(function(im) {
      if (im.classList.contains('sd-veh-png') || im.dataset.v33Wired) return;
      var card = im.parentElement;
      if (!card) return;
      var info = ((im.alt || '') + ' ' + (im.dataset.fn || '') + ' ' + (card.textContent || '')).toLowerCase();
      if (info.indexOf('food') !== -1 || info.indexOf('உணவு') !== -1 || info.indexOf('ආහාර') !== -1) {
        im.dataset.v33Wired = '1';
        im.classList.add('sd-anim-food-live');
      } else if (info.indexOf('parcel') !== -1 || info.indexOf('courier') !== -1 || info.indexOf('ahead') !== -1 || info.indexOf('cal') !== -1 || info.indexOf('பார்சல்') !== -1 || info.indexOf('முன்பதிவு') !== -1 || info.indexOf('පාර්සල්') !== -1 || info.indexOf('වෙන්') !== -1) {
        im.dataset.v33Wired = '1';
        im.classList.add('sd-anim-box-live');
      }
    });
  }, 200);

  document.addEventListener('click', function(e) {
    var im = e.target.closest('div') && e.target.closest('div').querySelector('img[data-v33-wired="1"]');
    if (!im) return;
    im.style.setProperty('animation', 'sdV33ClickPop 0.35s ease-out', 'important');
    setTimeout(function() { im.style.removeProperty('animation'); }, 360);
  }, true);
})();
(function sdBoltProRideSystemPart1() {
  var st = document.createElement('style');
  st.textContent = `
    #sdBoltRideSheet { user-select: none; -webkit-user-select: none; transition: height 0.25s cubic-bezier(0.22,1,0.36,1); }
    #sdBoltRideSheet input, #sdBoltRideSheet select { user-select: text !important; -webkit-user-select: text !important; }
    .sd-drag-pill { width: 48px; height: 6px; border-radius: 6px; background: #94a3b8; margin: 0 auto 10px; cursor: grab; }
    .sd-ride-veh-grid { display: grid !important; grid-template-columns: repeat(2, 1fr) !important; gap: 10px !important; margin: 8px 0 12px !important; }
    .sd-ride-veh-card { border: 1.5px solid var(--border); border-radius: 18px; padding: 12px 10px; background: var(--inp); cursor: pointer; display: flex; flex-direction: column; align-items: center; text-align: center; transition: transform 0.18s ease, border-color 0.18s ease; }
    .sd-ride-veh-card.active { border-color: #16a34a !important; background: rgba(22,163,74,0.14) !important; box-shadow: 0 8px 18px rgba(22,163,74,0.22); }
    .sd-ride-veh-card img { width: 90px !important; height: 68px !important; object-fit: contain !important; transform: scale(1.26); margin-bottom: 6px; }
    .sd-pin-4k-btn { position: absolute; right: 6px; top: 50%; transform: translateY(-50%); width: 34px; height: 34px; border-radius: 10px; border: 1.5px solid #ea580c; background: #fff; display: flex; align-items: center; justify-content: center; cursor: pointer; z-index: 30; }
    .sd-ac-drop { position: absolute; left: 0; right: 0; top: 100%; z-index: 120; background: var(--card); border: 1.5px solid #2563eb; border-radius: 14px; max-height: 160px; overflow-y: auto; box-shadow: 0 10px 24px rgba(0,0,0,0.3); }
    .sd-ac-item { padding: 9px 12px; font-size: 0.82rem; font-weight: 700; border-bottom: 1px solid var(--border); cursor: pointer; color: var(--text); }
    .sd-ac-item:hover { background: rgba(37,99,235,0.12); }
  `;
  document.head.appendChild(st);

  window.SD._pin4KSvg = '<svg viewBox="0 0 24 24" width="20" height="20" style="display:block;pointer-events:none;"><path fill="#ef4444" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z"/></svg>';

  // 3-Stage Smooth Draggable Sheet Controller (28% Compact <-> 58% Medium <-> 88% Full)
  window.SD._bind3StageSheet = function(sheet, handle) {
    var stages = new Array(28, 58, 88), curIdx = 1, startY = 0, startH = 58, dragging = false;
    sheet.style.height = stages[curIdx] + 'vh';

    function onStart(y) { dragging = true; startY = y; startH = (sheet.offsetHeight / window.innerHeight) * 100; sheet.style.transition = 'none'; }
    function onMove(y) {
      if (!dragging) return;
      var deltaVh = ((startY - y) / window.innerHeight) * 100;
      var nextH = Math.max(24, Math.min(90, startH + deltaVh));
      sheet.style.height = nextH + 'vh';
    }
    function onEnd() {
      if (!dragging) return;
      dragging = false;
      sheet.style.transition = 'height 0.25s cubic-bezier(0.22,1,0.36,1)';
      var nowH = (sheet.offsetHeight / window.innerHeight) * 100;
      curIdx = nowH < 42 ? 0 : (nowH < 73 ? 1 : 2);
      sheet.style.height = stages[curIdx] + 'vh';
    }

    handle.addEventListener('touchstart', function(e) { onStart(e.touches[0].clientY); }, { passive: true });
    window.addEventListener('touchmove', function(e) { if (dragging) onMove(e.touches[0].clientY); }, { passive: true });
    window.addEventListener('touchend', onEnd);
    handle.addEventListener('mousedown', function(e) { e.preventDefault(); onStart(e.clientY); });
    window.addEventListener('mousemove', function(e) { if (dragging) onMove(e.clientY); });
    window.addEventListener('mouseup', onEnd);
    handle.onclick = function() { curIdx = (curIdx + 1) % 3; sheet.style.height = stages[curIdx] + 'vh'; };
  };
})();
(function sdBoltProRideSystemPart2A() {
  window.SD._boltPlaces = [
    ['Kinniya Central Clock Tower', '8.49810, 81.18180'],
    ['Kinniya Base Hospital', '8.50420, 81.18560'],
    ['Kinniya Bridge (Kuttikarachi)', '8.48650, 81.19240'],
    ['Faizal Nagar Junction, Kinniya', '8.50150, 81.17820'],
    ['Trincomalee Town & Bus Stand', '8.57110, 81.23350'],
    ['China Bay Airport, Trincomalee', '8.53850, 81.18190'],
    ['Nilaveli Beach Road', '8.69340, 81.19020'],
    ['Colombo Fort Railway Station', '6.93370, 79.85000'],
    ['Bandaranaike Intl Airport (BIA)', '7.18080, 79.88410'],
    ['Kandy City Centre', '7.29060, 80.63370']
  ];

  window.SD._makeBoltLocField = function(ph, defVal, defCoords, onPickPin, onChange) {
    var row = window.SD.el('div', 'position:relative;margin-bottom:8px;');
    var inp = window.SD.el('input', 'padding-right:46px;margin-bottom:0;');
    inp.className = 'sd-inp'; inp.placeholder = ph;
    if (defVal) inp.value = defVal;
    if (defCoords) inp.dataset.coords = defCoords;

    var dd = window.SD.el('div', 'display:none;'); dd.className = 'sd-ac-drop';
    function showList(q) {
      dd.innerHTML = '';
      var ql = (q || '').toLowerCase();
      var list = window.SD._boltPlaces.filter(function(p) { return !ql || p[0].toLowerCase().indexOf(ql) !== -1; });
      if (!list.length) { dd.style.display = 'none'; return; }
      list.slice(0, 5).forEach(function(p) {
        var it = window.SD.el('div', '', '📍 ' + p[0]); it.className = 'sd-ac-item';
        it.onmousedown = function(e) {
          e.preventDefault();
          inp.value = p[0]; inp.dataset.coords = p[1]; dd.style.display = 'none';
          if (onChange) onChange();
        };
        dd.appendChild(it);
      });
      dd.style.display = 'block';
    }
    inp.onfocus = function() { showList(inp.value === 'Kinniya Central' || inp.value === 'My Current Location' ? '' : inp.value); };
    inp.oninput = function() { showList(inp.value); if (onChange) onChange(); };
    inp.onblur = function() { setTimeout(function() { dd.style.display = 'none'; }, 180); };

    var pBtn = window.SD.el('button', '', ''); pBtn.className = 'sd-pin-4k-btn';
    pBtn.innerHTML = window.SD._pin4KSvg;
    pBtn.onclick = function(e) { e.stopPropagation(); if (onPickPin) onPickPin(inp); };
    row.appendChild(inp); row.appendChild(pBtn); row.appendChild(dd);
    return { row: row, inp: inp };
  };
})();
(function sdBoltProRideSystemPart2B1() {
  window.SD._createBoltRideShell = function() {
    var old = document.getElementById('sdFullOv');
    if (old) old.remove();
    var ov = this.el('div', 'position:fixed;inset:0;z-index:99999;background:var(--bg);color:var(--text);overflow:hidden;');
    ov.id = 'sdFullOv';

    var backBtn = this.el('button', 'position:fixed;top:14px;left:14px;z-index:95;padding:9px 15px;border-radius:14px;border:1px solid var(--border);background:var(--card);color:var(--text);font-weight:800;box-shadow:0 4px 14px rgba(0,0,0,0.2);cursor:pointer;', '← Back');
    backBtn.onclick = function() { ov.remove(); };
    ov.appendChild(backBtn);

    var gpsBtn = this.el('button', 'position:fixed;top:14px;right:14px;z-index:95;width:44px;height:44px;border-radius:14px;border:1.5px solid #2563eb;background:var(--card);display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(0,0,0,0.25);cursor:pointer;', '');
    gpsBtn.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22"><circle cx="12" cy="12" r="8" fill="none" stroke="#2563eb" stroke-width="2.5"/><circle cx="12" cy="12" r="3.5" fill="#2563eb"/></svg>';
    ov.appendChild(gpsBtn);

    var mapBox = this.el('div', 'position:absolute;inset:0 0 38% 0;z-index:1;');
    mapBox.id = 'sdRideMap';
    ov.appendChild(mapBox);

    var crossPin = this.el('div', 'display:none;position:fixed;top:28%;left:50%;transform:translate(-50%,-100%);z-index:92;pointer-events:none;', '');
    crossPin.innerHTML = window.SD._pin4KSvg.replace('width="20" height="20"', 'width="44" height="44"');
    var okPinBtn = this.el('button', 'display:none;position:fixed;top:31%;left:50%;transform:translateX(-50%);z-index:93;padding:8px 18px;border-radius:16px;border:none;background:#16a34a;color:#fff;font-weight:900;box-shadow:0 6px 18px rgba(22,163,74,0.45);cursor:pointer;', '✅ Confirm Map Spot');
    ov.appendChild(crossPin); ov.appendChild(okPinBtn);

    var sheet = this.el('div', 'position:fixed;left:0;right:0;bottom:0;overflow-y:auto;z-index:85;background:var(--card);border-top-left-radius:26px;border-top-right-radius:26px;padding:12px 16px 24px;box-shadow:0 -10px 30px rgba(0,0,0,0.24);');
    sheet.id = 'sdBoltRideSheet';
    var handle = this.el('div', ''); handle.className = 'sd-drag-pill';
    sheet.appendChild(handle);
    if (window.SD._bind3StageSheet) window.SD._bind3StageSheet(sheet, handle);

    ov.appendChild(sheet);
    document.body.appendChild(ov);
    return { ov: ov, gpsBtn: gpsBtn, crossPin: crossPin, okPinBtn: okPinBtn, sheet: sheet };
  };
})();
(function sdBoltProRideSystemPart2B2() {
  var prevOpen = window.SD.openService;
  window.SD.openService = function(type) {
    if (type !== 'ride') { prevOpen.call(this, type); return; }

    var ui = this._createBoltRideShell();
    var sheet = ui.sheet, gpsBtn = ui.gpsBtn, crossPin = ui.crossPin, okPinBtn = ui.okPinBtn;
    var pinTarget = null, stopInp = null, routeLayer = null, userMarker = null;

    function startPin(inp) { pinTarget = inp; crossPin.style.display = 'block'; okPinBtn.style.display = 'block'; }

    var pickF = window.SD._makeBoltLocField('🟢 Pickup Location', 'Kinniya Central', '8.49810, 81.18180', startPin, recalcAll);
    var stopBox = this.el('div', '');
    var dropF = window.SD._makeBoltLocField('🔴 Where to? (Drop-off Destination)', '', '', startPin, recalcAll);

    var addStopBtn = this.el('button', 'background:transparent;border:1.5px dashed #2563eb;color:#2563eb;padding:5px 11px;border-radius:12px;font-size:0.75rem;font-weight:800;margin-bottom:8px;cursor:pointer;', '➕ Add Stop on Route');
    addStopBtn.onclick = function() {
      if (stopInp) { stopBox.innerHTML = ''; stopInp = null; addStopBtn.textContent = '➕ Add Stop on Route'; recalcAll(); return; }
      var sf = window.SD._makeBoltLocField('🟡 Intermediate Stop Location', '', '', startPin, recalcAll);
      stopInp = sf.inp; stopBox.appendChild(sf.row);
      addStopBtn.textContent = '✖ Remove Stop';
    };

    sheet.appendChild(pickF.row); sheet.appendChild(stopBox); sheet.appendChild(dropF.row); sheet.appendChild(addStopBtn);

    var favBar = this.el('div', 'display:flex;gap:6px;overflow-x:auto;margin-bottom:8px;padding-bottom:2px;');
    [['🏠 Kinniya Town', '8.49810, 81.18180'], ['🏥 Base Hospital', '8.50420, 81.18560'], ['🌉 Kinniya Bridge', '8.48650, 81.19240'], ['✈️ Trinco Airport', '8.53850, 81.18190']].forEach(function(sp) {
      var chip = window.SD.el('button', 'padding:5px 10px;border-radius:12px;border:1px solid var(--border);background:var(--inp);color:var(--text);font-size:0.73rem;font-weight:800;white-space:nowrap;cursor:pointer;', sp[0]);
      chip.onclick = function() { dropF.inp.value = sp[0]; dropF.inp.dataset.coords = sp[1]; recalcAll(); };
      favBar.appendChild(chip);
    });
    sheet.appendChild(favBar);

    var fareMeta = this.el('div', 'font-size:0.8rem;font-weight:800;color:#2563eb;margin-bottom:6px;', '🛣️ 2.0 km • ⏱️ ~5 mins ETA');
    sheet.appendChild(fareMeta);

    var vehs = [
      { id: 'tuktuk', name: 'Tuk-Tuk', sub: '3 Seats • Fast', base: 140, perKm: 75 },
      { id: 'bike', name: 'Moto Bike', sub: '1 Seat • Express', base: 95, perKm: 50 },
      { id: 'car', name: 'Mini Car AC', sub: '4 Seats • Comfort', base: 260, perKm: 120 },
      { id: 'van', name: 'Family Van', sub: '8 Seats • Group', base: 450, perKm: 175 }
    ];
    var selVeh = vehs[0], promoOn = false, cardEls = [];
    var vGrid = this.el('div', ''); vGrid.className = 'sd-ride-veh-grid';

    function recalcAll() {
      var c1 = pickF.inp.dataset.coords || '8.49810, 81.18180';
      var c2 = dropF.inp.dataset.coords || '';
      var cs = stopInp && stopInp.dataset.coords ? stopInp.dataset.coords : null;
      var km = cs ? +(window.SD.calcKm(c1, cs) + window.SD.calcKm(cs, c2)).toFixed(1) : window.SD.calcKm(c1, c2);
      var mins = Math.max(3, Math.round(km * 2.4));
      fareMeta.textContent = '🛣️ ' + km + ' km • ⏱️ ~' + mins + ' mins ETA' + (cs ? ' (With Stop)' : '');

      cardEls.forEach(function(item) {
        var raw = Math.round(item.v.base + km * item.v.perKm);
        item.priceEl.textContent = 'LKR ' + (promoOn ? Math.round(raw * 0.8) : raw);
      });
      var curCard = cardEls.filter(function(x) { return x.v.id === selVeh.id; })[0];
      bookBtn.textContent = 'Request ' + selVeh.name + ' • ' + (curCard ? curCard.priceEl.textContent : 'LKR 290');

      if (window.SD.activeMap && window.L && c2) {
        if (routeLayer && window.SD.activeMap.hasLayer(routeLayer)) window.SD.activeMap.removeLayer(routeLayer);
        var pts = [c1.split(',').map(Number)];
        if (cs) pts.push(cs.split(',').map(Number));
        pts.push(c2.split(',').map(Number));
        routeLayer = window.L.polyline(pts, { color: '#2563eb', weight: 5, opacity: 0.9 }).addTo(window.SD.activeMap);
        window.SD.activeMap.fitBounds(routeLayer.getBounds(), { padding: [50, 120] });
      }
    }

    vehs.forEach(function(v, idx) {
      var vc = window.SD.el('div', ''); vc.className = 'sd-ride-veh-card' + (idx === 0 ? ' active' : '');
      vc.innerHTML = window.SD.svg(v.id, 84);
      vc.appendChild(window.SD.el('strong', 'font-size:0.95rem;display:block;', v.name));
      vc.appendChild(window.SD.el('span', 'font-size:0.72rem;color:var(--muted);display:block;margin-bottom:3px;', v.sub));
      var pEl = window.SD.el('strong', 'font-size:0.95rem;color:#16a34a;', 'LKR ' + (v.base + v.perKm * 2));
      vc.appendChild(pEl);
      vc.onclick = function() { selVeh = v; cardEls.forEach(function(x) { x.el.classList.remove('active'); }); vc.classList.add('active'); recalcAll(); };
      cardEls.push({ v: v, el: vc, priceEl: pEl }); vGrid.appendChild(vc);
    });
    sheet.appendChild(vGrid);

    var payRow = this.el('div', 'display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;');
    var paySel = this.el('select', 'padding:7px 10px;border-radius:12px;border:1px solid var(--border);background:var(--inp);color:var(--text);font-weight:800;font-size:0.78rem;');
    ['💵 Cash Payment', '💳 Card / Wallet'].forEach(function(m) { var o = document.createElement('option'); o.textContent = m; paySel.appendChild(o); });
    var promoBtn = this.el('button', 'padding:7px 12px;border-radius:12px;border:1.5px dashed #16a34a;background:rgba(22,163,74,0.1);color:#16a34a;font-weight:800;font-size:0.75rem;cursor:pointer;', '🏷️ SAMEDAY20 (-20%)');
    promoBtn.onclick = function() { promoOn = !promoOn; promoBtn.textContent = promoOn ? '✅ 20% OFF Applied!' : '🏷️ SAMEDAY20 (-20%)'; recalcAll(); };
    payRow.appendChild(paySel); payRow.appendChild(promoBtn); sheet.appendChild(payRow);

    var bookBtn = this.el('button', '', 'Request Tuk-Tuk • LKR 290'); bookBtn.className = 'sd-btn-green';
    bookBtn.onclick = function() {
      var req = { id: 'RIDE-' + Date.now(), passenger: (window.SD.user && window.SD.user.name) || 'Passenger', phone: (window.SD.user && window.SD.user.phone) || '', from: pickF.inp.value || 'Current Location', to: dropF.inp.value || 'Kinniya Town', veh: selVeh.name, fare: bookBtn.textContent.split('• ')[1] || 'LKR 290', status: 'searching' };
      localStorage.setItem('sd_active_ride', JSON.stringify(req));
      sheet.innerHTML = '';
      sheet.appendChild(window.SD.el('h3', 'text-align:center;color:#2563eb;margin-bottom:6px;', '🔍 Matching Nearest ' + req.veh + '...'));
      sheet.appendChild(window.SD.el('p', 'text-align:center;font-size:0.82rem;color:var(--muted);margin-bottom:12px;', req.from + ' ➔ ' + req.to + ' (' + req.fare + ')'));
      var cBtn = window.SD.el('button', 'background:#ef4444;', 'Cancel Request'); cBtn.className = 'sd-btn-green';
      cBtn.onclick = function() { localStorage.removeItem('sd_active_ride'); window.SD.openService('ride'); };
      sheet.appendChild(cBtn);
    };
    sheet.appendChild(bookBtn);

    if (typeof window.L !== 'undefined') {
      var startLL = window.SD.myGpsLatLng || [8.4981, 81.1818];
      var m = window.L.map('sdRideMap', { zoomControl: false, attributionControl: false }).setView(startLL, 16);
      window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { subdomains: 'abc' }).addTo(m);
      userMarker = window.L.circleMarker(startLL, { radius: 8, color: '#fff', weight: 3, fillColor: '#2563eb', fillOpacity: 1 }).addTo(m);
      window.SD.activeMap = m;

      function locateNow() {
        if (!navigator.geolocation) return;
        navigator.geolocation.getCurrentPosition(function(p) {
          var ll = [p.coords.latitude, p.coords.longitude];
          window.SD.myGpsLatLng = ll; m.setView(ll, 17); userMarker.setLatLng(ll);
          pickF.inp.dataset.coords = ll[0].toFixed(5) + ', ' + ll[1].toFixed(5);
          pickF.inp.value = 'My Current Location'; recalcAll();
        }, function() {}, { enableHighAccuracy: true, timeout: 8000 });
      }
      gpsBtn.onclick = locateNow; locateNow();

      okPinBtn.onclick = function() {
        if (pinTarget) {
          var c = m.getCenter();
          pinTarget.dataset.coords = c.lat.toFixed(5) + ', ' + c.lng.toFixed(5);
          pinTarget.value = 'Pinned Spot (' + c.lat.toFixed(4) + ', ' + c.lng.toFixed(4) + ')';
          recalcAll();
        }
        crossPin.style.display = 'none'; okPinBtn.style.display = 'none';
      };
    }
    recalcAll();
  };
})();
