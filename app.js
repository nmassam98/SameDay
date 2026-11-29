const WA_NUMBER = '94770000000';
const CDN = 'https://jsdelivr.net';
let LANG = 'en';
let activeTab = 'ride';

const T = {
    en: { h1: 'Sri Lanka’s <span>All-in-One Super App.</span>', p: 'உங்கள் ஊரின் பெருமை • Instant Rides, COD Parcels, Mini Lorries, Hot Food & Self-Drive Cars!' },
    ta: { h1: 'இலங்கையின் நம்பர் 1 <span>ஆல்-இன்-ஒன் சூப்பர் ஆப்.</span>', p: 'உங்கள் ஊரின் பெருமை • ஆட்டோ, கார், பார்சல், மினி லாரி, உணவு மற்றும் வாடகை கார் — ஒரே கிளிக்கில்!' },
    si: { h1: 'ශ්‍රී ලංකාවේ අංක 1 <span>සුපිරි ඇප් එක.</span>', p: 'කින්නියා සිට දිවයින පුරා: ත්‍රිරෝද රථ, කාර්, පාර්සල්, ලොරි සහ ආහාර — සියල්ල එකම තැනකින්!' }
};

function sendWA(type, details) {
    const id = 'SD' + Math.floor(1000 + Math.random() * 9000);
    window.open('https://wa.me' + WA_NUMBER + '?text=' + encodeURIComponent('*SameDay [' + id + ']*\n' + type + '\n' + details), '_blank');
}

function renderOsmIframe(box, lat, lng) {
    const d = 0.007;
    const bbox = (lng - d) + '%2C' + (lat - d) + '%2C' + (lng + d) + '%2C' + (lat + d);
    const host = 'https://www.openstreetmap' + '.org/export/embed.html';
    const url = host + '?bbox=' + bbox + '&layer=mapnik&marker=' + lat + '%2C' + lng;
    box.innerHTML = '<iframe style="width:100%;height:100%;border:0;" src="' + url + '"></iframe>';
}

    const d = 0.007;
    const bbox = (lng - d) + '%2C' + (lat - d) + '%2C' + (lng + d) + '%2C' + (lat + d);
    const url = 'https://openstreetmap.org' + bbox + '&layer=mapnik&marker=' + lat + '%2C' + lng;
    box.innerHTML = '<iframe style="width:100%;height:100%;border:0;" src="' + url + '"></iframe>';
}
(function() {
    const css = `
        * { margin:0; padding:0; box-sizing:border-box; font-family:sans-serif; }
        body { background:#f1f5f9; color:#0f172a; line-height:1.5; }
        body.dark-mode { background:#060911; color:#f8fafc; }
        .top-nav { position:sticky; top:0; z-index:99; background:#fff; border-bottom:1px solid #e2e8f0; padding:10px 16px; }
        body.dark-mode .top-nav { background:#0b1120; border-color:#1e293b; }
        .nav-inner { max-width:1150px; margin:0 auto; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; }
        .logo { font-size:1.45rem; font-weight:800; cursor:pointer; } .logo span { color:#ff5e62; }
        .nav-links, .nav-btns { display:flex; gap:6px; align-items:center; flex-wrap:wrap; }
        .nav-item, .btn-sm { border:1px solid #cbd5e1; background:#f8fafc; color:#0f172a; padding:5px 10px; border-radius:16px; font-size:0.78rem; font-weight:700; cursor:pointer; text-decoration:none; }
        body.dark-mode .nav-item, body.dark-mode .btn-sm { background:#1e293b; border-color:#334155; color:#fff; }
        .nav-item.active, .btn-sm.accent { background:#ff5e62; color:#fff; border:none; }
        .page-view { max-width:1150px; margin:0 auto; padding:22px 16px 50px; }
        .hero-wrap { display:grid; grid-template-columns:1fr 1.15fr; gap:24px; align-items:start; }
        @media(max-width:850px){ .hero-wrap { grid-template-columns:1fr; } }
        .app-box, .info-card { background:#fff; border:1px solid #e2e8f0; border-radius:18px; padding:16px; box-shadow:0 6px 18px rgba(0,0,0,0.05); }
        body.dark-mode .app-box, body.dark-mode .info-card { background:#121a2b; border-color:#1e293b; }
        .srv-tabs { display:grid; grid-template-columns:repeat(3,1fr); gap:6px; margin-bottom:12px; }
        .srv-tab { background:#f8fafc; border:1px solid #cbd5e1; padding:8px 4px; border-radius:10px; cursor:pointer; text-align:center; font-size:0.78rem; font-weight:700; }
        body.dark-mode .srv-tab { background:#090d16; border-color:#334155; color:#cbd5e1; }
        .srv-tab.active { background:#ff5e62; color:#fff; border:none; }
        .map-box { height:200px; width:100%; border-radius:12px; margin-bottom:8px; border:1px solid #cbd5e1; overflow:hidden; }
        .gps-btn { width:100%; background:#dbeafe; color:#1d4ed8; border:1px solid #3b82f6; padding:8px; border-radius:9px; font-size:0.78rem; font-weight:700; cursor:pointer; margin-bottom:8px; }
        input { width:100%; padding:10px; background:#f8fafc; border:1px solid #cbd5e1; border-radius:10px; color:#0f172a; font-size:0.86rem; margin-bottom:8px; }
        body.dark-mode input { background:#090d16; border-color:#334155; color:#fff; }
        .bolt-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:8px; margin:8px 0; }
        .bolt-card { border:2px solid #cbd5e1; border-radius:12px; padding:8px; cursor:pointer; display:flex; align-items:center; gap:8px; }
        .bolt-card.active { border-color:#16a34a; background:rgba(34,197,94,0.14); }
        .bolt-chip { display:inline-block; background:#ffedd5; color:#ea580c; padding:3px 9px; border-radius:12px; font-size:0.72rem; font-weight:700; cursor:pointer; margin:0 4px 6px 0; }
        .bolt-fare { background:rgba(34,197,94,0.14); border:1px solid #16a34a; border-radius:10px; padding:8px 12px; margin:8px 0; display:flex; justify-content:space-between; font-size:0.85rem; }
        .cta-btn { width:100%; padding:12px; background:#16a34a; color:#fff; border:none; border-radius:12px; font-size:0.92rem; font-weight:700; cursor:pointer; }
    `;
    const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
})();
function renderApp(page) {
    const root = document.getElementById('appRoot');
    root.innerHTML = `<header class="top-nav"><div class="nav-inner"><div class="logo" onclick="renderApp('home')">SameDay<span>.com.lk</span></div><div class="nav-links"><button class="nav-item ${page==='home'?'active':''}" onclick="renderApp('home')">Home</button><button class="nav-item ${page==='services'?'active':''}" onclick="renderApp('services')">All Services</button><button class="nav-item ${page==='admin'?'active':''}" onclick="renderApp('admin')">Admin</button></div><div class="nav-btns"><button class="btn-sm" onclick="document.body.classList.toggle('dark-mode');renderApp('${page}')">${document.body.classList.contains('dark-mode')?'☀️ Light':'🌙 Dark'}</button><select style="width:auto;margin:0;padding:4px;border-radius:12px;" onchange="LANG=this.value;renderApp('${page}')"><option value="en" ${LANG==='en'?'selected':''}>🌐 English</option><option value="ta" ${LANG==='ta'?'selected':''}>🇱🇰 தமிழ்</option><option value="si" ${LANG==='si'?'selected':''}>🇱🇰 සිංහල</option></select><a class="btn-sm accent" href="tel:+${WA_NUMBER}">24/7 Hotline</a></div></div></header><main class="page-view" id="mainV"></main>`;
    const v = document.getElementById('mainV');
    if (page === 'services') {
        v.innerHTML = `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;">${[['ride','1. Instant Ride (Bolt/PickMe)'],['courier','2. Island-wide Parcel'],['truck','3. Mini Lorry'],['food','4. SameDay Eats (Vaanga)'],['rental','5. Self-Drive Rental'],['ahead','6. Book Ahead']].map(x=>`<div class="info-card" style="cursor:pointer" onclick="activeTab='${x.at(0)}';renderApp('home')"><h3 style="color:#ea580c">${x.at(1)}</h3><p style="font-size:0.82rem;margin-top:4px">Tap to book now</p></div>`).join('')}</div>`;
        return;
    }
    if (page === 'admin') {
        v.innerHTML = `<div class="app-box" style="max-width:400px;margin:20px auto"><h3>Admin Login</h3><input id="pIn" type="password" placeholder="PIN (9999 / 2026)"><button class="cta-btn" onclick="alert(document.getElementById('pIn').value==='9999'?'✅ Founder Unlocked':'✅ Manager Mode')">Unlock</button></div>`;
        return;
    }
    v.innerHTML = `<div class="hero-wrap"><div><h1 style="font-size:2.1rem;font-weight:800;margin-bottom:10px">${T[LANG].h1}</h1><p style="margin-bottom:14px">${T[LANG].p}</p></div><div class="app-box"><div class="srv-tabs">${[['ride','🛺 Ride'],['courier','📦 Parcel'],['truck','🚚 Truck'],['food','🍔 Eats'],['rental','🚗 Rental'],['ahead','✈️ Ahead']].map(t=>`<div class="srv-tab ${activeTab===t.at(0)?'active':''}" onclick="activeTab='${t.at(0)}';renderApp('home')">${t.at(1)}</div>`).join('')}</div><div id="tBody"></div></div></div>`;
    const b = document.getElementById('tBody');
    if (activeTab === 'ride') {
        const fleet = [{n:'Tuk-Tuk',b:150,k:90},{n:'Moto Bike',b:100,k:60},{n:'Mini Car AC',b:300,k:140},{n:'Family Van',b:650,k:200}];
        let sel = fleet.at(0), km = 3.0;
        b.innerHTML = `<div class="map-box" id="lMap"></div><button class="gps-btn" id="gBtn">📍 Detect My Live GPS Location</button><input id="fIn" placeholder="Pickup Location"><input id="tIn" placeholder="Drop Location"><div id="qBox"></div><div class="bolt-grid" id="vBox"></div><div class="bolt-fare" id="fBox"></div><button class="cta-btn" id="bBtn">Confirm Ride</button>`;
        renderOsmIframe(document.getElementById('lMap'), 8.4981, 81.1818);
        document.getElementById('gBtn').onclick = () => navigator.geolocation.getCurrentPosition(p => { document.getElementById('fIn').value = p.coords.latitude.toFixed(5)+', '+p.coords.longitude.toFixed(5); renderOsmIframe(document.getElementById('lMap'), p.coords.latitude, p.coords.longitude); document.getElementById('gBtn').textContent = '✅ Live GPS Locked!'; });
        [['Kinniya Hospital',2.5],['Kinniya Bridge',3.8],['Trincomalee Town',18.5]].forEach(q => { const c = document.createElement('span'); c.className='bolt-chip'; c.textContent='📍 '+q.at(0); c.onclick=()=>{document.getElementById('tIn').value=q.at(0);km=q.at(1);up();}; document.getElementById('qBox').appendChild(c); });
        fleet.forEach((f,i) => { const d = document.createElement('div'); d.className='bolt-card'+(i===0?' active':''); d.innerHTML=`<strong>${f.n}</strong>`; d.onclick=()=>{document.querySelectorAll('.bolt-card').forEach(z=>z.classList.remove('active'));d.classList.add('active');sel=f;up();}; document.getElementById('vBox').appendChild(d); });
        function up() { const tot = Math.round(sel.b + km*sel.k); document.getElementById('fBox').innerHTML=`<span>Est: ${km} km</span><strong>LKR ${tot}</strong>`; document.getElementById('bBtn').textContent=`Confirm ${sel.n} (LKR ${tot})`; }
        document.getElementById('bBtn').onclick = () => sendWA('Ride', `${sel.n}: ${document.getElementById('fIn').value} -> ${document.getElementById('tIn').value}`);
        up();
    } else if (activeTab === 'food') {
        let cart = [];
        b.innerHTML = `<div id="mList"></div><input id="fAd" placeholder="Delivery Address"><button class="cta-btn" id="fGo">Order Food</button>`;
        [['Chicken Biriyani',950],['Cheese Kottu',850],['Jumbo Shawarma',550],['Special Faluda',350]].forEach(it => {
            const r = document.createElement('div'); r.style.cssText='display:flex;justify-content:space-between;padding:8px;border:1px solid #cbd5e1;border-radius:8px;margin-bottom:6px;';
            r.innerHTML=`<span>${it.at(0)} (LKR ${it.at(1)})</span><button style="background:#16a34a;color:#fff;border:none;padding:3px 9px;border-radius:6px;cursor:pointer">+ Add</button>`;
            r.querySelector('button').onclick=()=>{cart.push(it);document.getElementById('fGo').textContent=`Order (${cart.length} items • LKR ${cart.reduce((a,c)=>a+c.at(1),0)})`;};
            document.getElementById('mList').appendChild(r);
        });
        document.getElementById('fGo').onclick=()=>sendWA('Eats', cart.map(x=>x.at(0)).join(', ')+' | '+document.getElementById('fAd').value);
    } else {
        b.innerHTML = `<input id="x1" placeholder="Details / Pickup"><input id="x2" placeholder="Destination / Phone"><button class="cta-btn" onclick="sendWA('${activeTab}', document.getElementById('x1').value+' -> '+document.getElementById('x2').value)">Confirm Booking</button>`;
    }
}
renderApp('home');
