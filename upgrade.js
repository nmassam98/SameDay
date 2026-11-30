(function samedayCleanCorePart1() {
    var vp = document.querySelector('meta[name="viewport"]');
    if (vp) vp.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no');

    var css = `
        html, body, #sdFullScreenOverlay { overscroll-behavior: none !important; }
        .hero-left p { display: none !important; }
        #sdStaticHeroSub { display: block !important; color: #475569; font-size: 0.95rem; margin-bottom: 16px; line-height: 1.55; }
        body:not(.light-mode) #sdStaticHeroSub { color: #cbd5e1; }
        body.light-mode { background: #f1f5f9 !important; color: #0f172a !important; }
        body.light-mode .top-nav { background: rgba(255,255,255,0.97) !important; border-bottom: 1px solid #cbd5e1 !important; }
        body.light-mode .logo, body.light-mode .nav-item { color: #0f172a !important; }
        body.light-mode .app-box, body.light-mode .info-card, body.light-mode .prod-card, body.light-mode .stat-box { background: #ffffff !important; border: 1px solid #cbd5e1 !important; color: #0f172a !important; }
        .nav-links { display: flex !important; gap: 6px !important; flex-wrap: wrap !important; }
        .nav-item { background: rgba(148,163,184,0.16) !important; border: 1px solid rgba(148,163,184,0.35) !important; border-radius: 14px !important; padding: 5px 11px !important; font-weight: 700 !important; }
        .nav-item.active { background: linear-gradient(135deg, #ff914d, #ff5e62) !important; color: #fff !important; border-color: transparent !important; }
        @keyframes sdAuroraGlow { 0%, 100% { box-shadow: 0 6px 18px rgba(255,94,98,0.18); border-color: rgba(255,94,98,0.45); } 50% { box-shadow: 0 8px 24px rgba(34,197,94,0.3); border-color: rgba(34,197,94,0.65); } }
        .sd-top-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 10px; }
        .sd-bot-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
        .sd-adv-card, .sd-veh-card { background: #f8fafc; border: 1.5px solid rgba(255,94,98,0.45); border-radius: 18px; padding: 12px 10px; text-align: center; cursor: pointer; animation: sdAuroraGlow 3s infinite ease-in-out; }
        body:not(.light-mode) .sd-adv-card, body:not(.light-mode) .sd-veh-card { background: #121a2b; }
        .sd-top-2 .sd-adv-card img { width: 56px; height: 56px; margin: 0 auto 6px; display: block; }
        .sd-bot-3 .sd-adv-card img, .sd-veh-card img { width: 44px; height: 44px; margin: 0 auto 5px; display: block; }
        .sd-veh-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; margin: 8px 0; }
        .sd-veh-card.active { border: 2px solid #16a34a !important; background: rgba(34,197,94,0.16) !important; }
        .sd-fs-inp { width: 100%; padding: 11px 12px; border-radius: 12px; border: 1px solid #cbd5e1; margin-bottom: 8px; font-size: 16px !important; }
        body:not(.light-mode) .sd-fs-inp { background: #1e293b; color: #fff; border-color: #334155; }
    `;
    var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
    if (localStorage.getItem('sd_theme') === 'light') document.body.classList.add('light-mode');

    window.sd3D = function(p) { return 'https://raw.githubusercontent.' + 'com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/' + p; };
    window.sdGoWA = function(m) { window.open('https://' + 'wa.me/94770000000?text=' + encodeURIComponent(m), '_blank'); };

    setInterval(function() {
        var h1 = document.querySelector('.hero-left h1');
        if (h1 && !document.getElementById('sdStaticHeroSub')) {
            var sub = document.createElement('div'); sub.id = 'sdStaticHeroSub';
            sub.textContent = 'Sri Lanka’s Fastest Everyday Super App • Book Same-Day Rides, order hot food to your doorstep, send island-wide COD parcels, or hire mini lorries — all in one app!';
            h1.insertAdjacentElement('afterend', sub);
        }
        var nb = document.querySelector('.nav-btns');
        if (nb && !document.getElementById('sdThemeBtnFinal')) {
            var b = document.createElement('button'); b.id = 'sdThemeBtnFinal';
            b.style.cssText = 'padding:5px 11px;border-radius:16px;font-size:0.75rem;font-weight:700;cursor:pointer;background:#ff914d;color:#fff;border:none;white-space:nowrap;';
            b.textContent = document.body.classList.contains('light-mode') ? '🌙 Dark' : '☀️ Light';
            b.onclick = function() { document.body.classList.toggle('light-mode'); var x = document.body.classList.contains('light-mode'); localStorage.setItem('sd_theme', x ? 'light' : 'dark'); b.textContent = x ? '🌙 Dark' : '☀️ Light'; };
            nb.prepend(b);
        }
        var box = document.querySelector('.app-box');
        if (box && !box.dataset.cleanHome) {
            box.dataset.cleanHome = '1';
            var t2 = [{ id: 'ride', title: 'Same-Day Rides', sub: '2 min away • Live GPS', img: window.sd3D('Travel%20and%20places/Auto%20Rickshaw.png') }, { id: 'food', title: 'Order Foods', sub: 'To your doorstep', img: window.sd3D('Food/Hamburger.png') }];
            var b3 = [{ id: 'courier', title: 'Send Parcels', sub: 'Same-Day Courier', img: window.sd3D('Objects/Package.png') }, { id: 'rental', title: 'Self-Drive', sub: 'Rentals', img: window.sd3D('Travel%20and%20places/Automobile.png') }, { id: 'ahead', title: 'Book Ahead', sub: 'Airport & Events', img: window.sd3D('Travel%20and%20places/Airplane.png') }];
            var tr = window.sd3D('Travel%20and%20places/Delivery%20Truck.png');
            box.innerHTML = '<div style="background:rgba(59,130,246,0.12);border-radius:12px;padding:8px 12px;margin-bottom:10px;display:flex;justify-content:space-between;font-size:0.78rem;"><span>🏷️ <strong>20% off</strong> 1st Same-Day Ride!</span><span style="color:#2563eb;font-weight:700;">Kinniya Launch</span></div><h3 style="margin-bottom:10px;font-size:1.1rem;">Choose your service.</h3><div class="sd-top-2">' + t2.map(function(x) { return '<div class="sd-adv-card" onclick="window.openServiceFullScreen(\'' + x.id + '\')"><img src="' + x.img + '"><strong>' + x.title + '</strong><span style="font-size:0.7rem;color:#16a34a;font-weight:700;">' + x.sub + '</span></div>'; }).join('') + '</div><div class="sd-bot-3">' + b3.map(function(x) { return '<div class="sd-adv-card" onclick="window.openServiceFullScreen(\'' + x.id + '\')"><img src="' + x.img + '"><strong>' + x.title + '</strong><span style="font-size:0.7rem;color:#16a34a;font-weight:700;">' + x.sub + '</span></div>'; }).join('') + '</div><div onclick="window.openServiceFullScreen(\'truck\')" class="sd-adv-card" style="margin-top:8px;display:flex;align-items:center;justify-content:center;gap:10px;padding:10px;"><img src="' + tr + '" style="width:38px;height:38px;margin:0;"><div><strong>Mini Lorry & Heavy Cargo</strong><span style="display:block;font-size:0.7rem;color:#16a34a;font-weight:700;">Island-wide goods transport</span></div></div>';
        }
    }, 250);
})();
(function samedayCleanCorePart2A() {
    var ov = document.createElement('div'); ov.id = 'sdFullScreenOverlay'; ov.style.cssText = 'position:fixed;inset:0;z-index:99999;display:none;overflow:hidden;'; document.body.appendChild(ov);
    window.sdLoadLeaflet = function(cb) {
        if (typeof L !== 'undefined') { cb(); return; }
        var c = document.createElement('link'); c.rel = 'stylesheet'; c.href = ['https://cdnjs.cloudflare.', 'com/ajax/libs/leaflet/1.9.4/leaflet.min.css'].join(''); document.head.appendChild(c);
        var s = document.createElement('script'); s.src = ['https://cdnjs.cloudflare.', 'com/ajax/libs/leaflet/1.9.4/leaflet.min.js'].join(''); s.onload = cb; document.head.appendChild(s);
    };
    window.openServiceFullScreen = function(tab) {
        var isL = document.body.classList.contains('light-mode'), bg = isL ? '#ffffff' : '#121a2b', txt = isL ? '#0f172a' : '#f8fafc';
        ov.style.display = 'block';
        if (tab === 'ride') { window.renderCleanRidePage(ov, bg, txt); return; }
        var titles = { food: '🍔 Order Foods to the Door-step', courier: '📦 Send Parcels with Same-Day Courier', rental: '🚗 Self-Drive Rentals', ahead: '✈️ Book Ahead', truck: '🚚 Mini Lorry & Heavy Cargo', activity: '🧾 Activity', account: '👤 Account & Partner' };
        ov.innerHTML = '<div style="position:fixed;inset:0;background:' + bg + ';color:' + txt + ';overflow-y:auto;padding:16px 16px 75px;"><div style="max-width:650px;margin:0 auto;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;"><button onclick="document.getElementById(\'sdFullScreenOverlay\').style.display=\'none\'" style="background:#ff5e62;color:#fff;border:none;padding:8px 14px;border-radius:12px;font-weight:700;cursor:pointer;">← Home</button><h3>' + (titles[tab] || 'SameDay') + '</h3><span></span></div><input id="fsG1" class="sd-fs-inp" placeholder="Pickup / Items / Details"><input id="fsG2" class="sd-fs-inp" placeholder="Delivery Address & Phone"><button onclick="window.sdGoWA(\'' + (titles[tab] || tab) + ': \' + document.getElementById(\'fsG1\').value + \' -> \' + document.getElementById(\'fsG2\').value)" style="width:100%;padding:12px;border-radius:12px;background:#16a34a;color:#fff;border:none;font-weight:700;cursor:pointer;">Confirm via WhatsApp</button></div></div>';
    };
})();
window.renderCleanRidePage = function(ov, bg, txt) {
    var fleet = [{ n: 'Tuk-Tuk', sub: '2 min', b: 150, k: 90, img: window.sd3D('Travel%20and%20places/Auto%20Rickshaw.png') }, { n: 'Moto Bike', sub: '1 min', b: 100, k: 60, img: window.sd3D('Travel%20and%20places/Motor%20Scooter.png') }, { n: 'Mini Car AC', sub: '4 min', b: 300, k: 140, img: window.sd3D('Travel%20and%20places/Automobile.png') }, { n: 'Family Van', sub: '6 min', b: 650, k: 200, img: window.sd3D('Travel%20and%20places/Minibus.png') }];
    var sel = fleet.at(0), km = 3.0, iH = window.sd3D('Travel%20and%20places/House.png'), iA = window.sd3D('Objects/Receipt.png'), iU = window.sd3D('People/Bust%20in%20Silhouette.png');

    ov.innerHTML = '<div id="sdMapCanvas" style="position:fixed;inset:0;width:100vw;height:100vh;z-index:1;"></div><button onclick="document.getElementById(\'sdFullScreenOverlay\').style.display=\'none\'" style="position:fixed;top:14px;left:14px;z-index:10;background:#0f172a;color:#fff;border:none;padding:9px 15px;border-radius:20px;font-weight:700;cursor:pointer;">← Home</button><div style="position:fixed;top:14px;right:14px;z-index:10;background:rgba(15,23,42,0.9);color:#22c55e;padding:7px 12px;border-radius:18px;font-size:0.74rem;font-weight:700;">🟢 4 Partners Live</div><div id="sdRideSheet" style="position:fixed;bottom:58px;left:0;right:0;z-index:20;background:' + bg + ';color:' + txt + ';border-top-left-radius:24px;border-top-right-radius:24px;padding:0 16px 14px;box-shadow:0 -10px 30px rgba(0,0,0,0.35);max-width:650px;margin:0 auto;touch-action:none;"><button id="sdGpsBtn" style="position:absolute;top:-54px;right:14px;width:44px;height:44px;border-radius:50%;background:' + bg + ';color:' + txt + ';border:1px solid #cbd5e1;box-shadow:0 4px 14px rgba(0,0,0,0.25);font-size:1.2rem;cursor:pointer;">🎯</button><div style="padding:14px 0 12px;text-align:center;"><div style="width:52px;height:5px;background:#94a3b8;border-radius:5px;margin:0 auto;"></div></div><input id="fsFrom" class="sd-fs-inp" placeholder="🟢 Pickup Location (Tap 🎯)"><input id="fsTo" class="sd-fs-inp" placeholder="🔍 Where to? (Drop-off)"><div id="fsChips" style="margin-bottom:6px;"></div><div class="sd-veh-grid" id="fsGrid"></div><div style="display:flex;gap:8px;align-items:center;margin:6px 0;"><select id="fsPay" class="sd-fs-inp" style="margin:0;flex:1;"><option>💵 Cash</option><option>💳 Card</option></select><div id="fsFare" style="padding:10px 12px;border-radius:12px;background:rgba(34,197,94,0.16);border:1px solid #16a34a;font-weight:800;color:#16a34a;white-space:nowrap;"></div></div><button id="fsGo" style="width:100%;padding:12px;border-radius:14px;background:#16a34a;color:#fff;border:none;font-weight:700;font-size:1rem;cursor:pointer;"></button></div><div style="position:fixed;bottom:0;left:0;right:0;height:58px;z-index:30;background:' + bg + ';color:' + txt + ';border-top:1px solid rgba(148,163,184,0.35);display:grid;grid-template-columns:repeat(3,1fr);align-items:center;text-align:center;font-size:0.72rem;font-weight:700;"><div onclick="document.getElementById(\'sdFullScreenOverlay\').style.display=\'none\'" style="cursor:pointer;color:#16a34a;"><img src="' + iH + '" width="22" style="display:block;margin:0 auto 2px;">Home</div><div onclick="window.openServiceFullScreen(\'activity\')" style="cursor:pointer;"><img src="' + iA + '" width="22" style="display:block;margin:0 auto 2px;">Activity</div><div onclick="window.openServiceFullScreen(\'account\')" style="cursor:pointer;"><img src="' + iU + '" width="22" style="display:block;margin:0 auto 2px;">Account</div></div>';

    window.sdLoadLeaflet(function() {
        var m = L.map('sdMapCanvas', { zoomControl: false, dragging: true, touchZoom: true }).setView([8.4981, 81.1818], 16);
        L.tileLayer(['https://a.', 'tile.openstreetmap.', 'org/', '{z}/{x}/{y}.png'].join(''), { maxZoom: 19 }).addTo(m);
        var ic = L.divIcon({ className: '', html: '<div style="position:relative;width:54px;height:54px;"><div id="sdBeam" style="position:absolute;inset:0;border-radius:50%;background:conic-gradient(from -25deg at 50% 50%,rgba(37,99,235,0.5) 0deg,rgba(37,99,235,0.5) 50deg,transparent 52deg);transform-origin:50% 50%;"></div><div style="position:absolute;top:19px;left:19px;width:16px;height:16px;background:#2563eb;border:3px solid #fff;border-radius:50%;box-shadow:0 0 10px rgba(37,99,235,0.95);"></div></div>', iconSize: new Array(54, 54), iconAnchor: new Array(27, 27) });
        var mk = L.marker([8.4981, 81.1818], { icon: ic }).addTo(m);
        setTimeout(function() { m.invalidateSize(); }, 150);
        document.getElementById('sdGpsBtn').onclick = function() { this.textContent = '⏳'; navigator.geolocation.getCurrentPosition(function(p) { var la = p.coords.latitude, ln = p.coords.longitude; document.getElementById('fsFrom').value = la.toFixed(5) + ', ' + ln.toFixed(5); m.setView([la, ln], 17); mk.setLatLng([la, ln]); document.getElementById('sdGpsBtn').textContent = '🎯'; }); };
    });

    var sh = document.getElementById('sdRideSheet'), fullH = sh.offsetHeight || 420, pTop = 0, pMid = Math.round(fullH * 0.34), pBot = Math.max(220, fullH - 148);
    var curY = pMid, startY = 0, baseY = pMid, dragging = false, moved = false;
    function snap(y, anim) { curY = y; sh.style.transition = anim ? 'transform 0.24s cubic-bezier(0.22,1,0.36,1)' : 'none'; sh.style.transform = 'translate3d(0,' + curY + 'px,0)'; }
    snap(pMid, false);

    function down(y, t) { if (t.tagName === 'INPUT' || t.tagName === 'SELECT') return; dragging = true; moved = false; startY = y; baseY = curY; sh.style.transition = 'none'; }
    function move(y, e) { if (!dragging) return; var dy = y - startY; if (Math.abs(dy) > 4) moved = true; if (moved) { if (e && e.cancelable) e.preventDefault(); curY = Math.max(pTop, Math.min(pBot, baseY + dy)); sh.style.transform = 'translate3d(0,' + curY + 'px,0)'; } }
    function up() { if (!dragging) return; dragging = false; if (moved) snap(curY < (pTop + pMid) / 2 ? pTop : (curY < (pMid + pBot) / 2 ? pMid : pBot), true); }

    sh.addEventListener('touchstart', function(e) { down(e.touches.at(0).clientY, e.target); }, { passive: true });
    sh.addEventListener('touchmove', function(e) { move(e.touches.at(0).clientY, e); }, { passive: false });
    sh.addEventListener('touchend', up);
    sh.addEventListener('mousedown', function(e) { down(e.clientY, e.target); function mm(ev) { move(ev.clientY, ev); } function mu() { window.removeEventListener('mousemove', mm); window.removeEventListener('mouseup', mu); up(); } window.addEventListener('mousemove', mm); window.addEventListener('mouseup', mu); });

    [['Kinniya Hospital', 2.5], ['Kinniya Bridge', 3.8], ['Trincomalee Town', 18.5]].forEach(function(q) { var ch = document.createElement('span'); ch.textContent = '📍 ' + q.at(0); ch.style.cssText = 'display:inline-block;background:#ffedd5;color:#ea580c;padding:4px 10px;border-radius:12px;font-size:0.74rem;font-weight:700;margin:0 5px 4px 0;cursor:pointer;'; ch.onclick = function() { document.getElementById('fsTo').value = q.at(0); km = q.at(1); calc(); snap(pTop, true); }; document.getElementById('fsChips').appendChild(ch); });
    fleet.forEach(function(v, i) { var card = document.createElement('div'); card.className = 'sd-veh-card' + (i === 0 ? ' active' : ''); card.innerHTML = '<img src="' + v.img + '"><strong>' + v.n + '</strong><span style="color:#16a34a;font-size:0.72rem;font-weight:700;">' + v.sub + '</span>'; card.onclick = function() { if (moved) return; document.querySelectorAll('.sd-veh-card').forEach(function(z) { z.classList.remove('active'); }); card.classList.add('active'); sel = v; calc(); }; document.getElementById('fsGrid').appendChild(card); });
    function calc() { var tot = Math.round(sel.b + km * sel.k); document.getElementById('fsFare').textContent = km + ' km • LKR ' + tot; document.getElementById('fsGo').textContent = 'Request ' + sel.n + ' (LKR ' + tot + ')'; }
    document.getElementById('fsGo').onclick = function() { window.sdGoWA('Same-Day Ride: ' + sel.n + ' | ' + document.getElementById('fsFrom').value + ' -> ' + document.getElementById('fsTo').value); };
    calc();
};
